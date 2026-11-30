import json
from copy import deepcopy
from datetime import datetime
from decimal import Decimal, InvalidOperation
from functools import wraps

from django.conf import settings
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.db import IntegrityError
from django.db.models import Avg, Count, Q
from django.http import FileResponse, Http404, JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_http_methods

from .models import (
    CasePlan,
    CaseRating,
    CompletionOption,
    EventPreview,
    GameMeta,
    OptionRating,
    UserProfile,
)
from .services import (
    EVENT_MYSTERIOUS_SALE,
    EVENT_RNG_CELEBRATION,
    MAX_CHARM_COST,
    case_payload,
    compute_option_stats,
    compute_rng_stats,
    normalize_case_slots,
    normalize_picks,
    normalize_rng_shop,
    option_payload,
)

VALID_SCORES = {Decimal(str(x / 2)) for x in range(0, 11)}
EVENT_EDITOR_USERNAME = "Ramulica"
EVENT_RESOURCE_TYPES = ("PO", "Scrolls", "Wishing Coins")


def _json_body(request):
    if not request.body:
        return {}
    return json.loads(request.body.decode("utf-8"))


def _meta():
    meta = GameMeta.objects.first()
    if not meta:
        return GameMeta(floors=[], sg_table=[], notes=[])
    return meta


def _visible_options_qs(user):
    if getattr(user, "is_authenticated", False):
        qs = CompletionOption.objects.filter(
            Q(created_by__isnull=True) | Q(created_by=user)
        )
    else:
        qs = CompletionOption.objects.filter(created_by__isnull=True)
    return qs.annotate(
        rating_avg=Avg("ratings__score"),
        rating_count=Count("ratings", distinct=True),
    ).order_by("created_by_id", "sort_order", "id")


def _options_map(user=None):
    if user is None:
        qs = CompletionOption.objects.filter(created_by__isnull=True)
    elif getattr(user, "is_authenticated", False):
        qs = CompletionOption.objects.filter(
            Q(created_by__isnull=True) | Q(created_by=user)
        )
    else:
        qs = CompletionOption.objects.filter(created_by__isnull=True)
    return {opt.id: opt for opt in qs}


def _get_visible_option(user, option_id):
    try:
        option = CompletionOption.objects.get(pk=option_id)
    except CompletionOption.DoesNotExist:
        return None
    if option.created_by_id is None:
        return option
    if getattr(user, "is_authenticated", False) and option.created_by_id == user.id:
        return option
    return None


def _can_edit_option(user, option):
    return bool(
        getattr(user, "is_authenticated", False)
        and option.created_by_id
        and option.created_by_id == user.id
    )


def _ensure_user_cases(user):
    profile = _profile(user)
    if profile.cases_initialized:
        return
    templates = list(
        CasePlan.objects.filter(owner__isnull=True).order_by("sort_order", "id")
    )
    CasePlan.objects.bulk_create(
        [
            CasePlan(
                owner=user,
                name=template.name,
                slots=deepcopy(list(template.slots or [])),
                period_weeks=max(1, int(template.period_weeks or 6)),
                sort_order=template.sort_order,
            )
            for template in templates
        ]
    )
    profile.cases_initialized = True
    profile.save(update_fields=["cases_initialized"])


def _case_rating_maps(user):
    _ensure_user_cases(user)
    cases = CasePlan.objects.filter(owner=user).annotate(
        rating_avg=Avg("ratings__score"),
        rating_count=Count("ratings", distinct=True),
    )
    mine = {
        row.case_id: row.score
        for row in CaseRating.objects.filter(user=user, case__owner=user)
    }
    return cases, mine


def _case_json(case, options_by_id, mine):
    return case_payload(
        case,
        options_by_id,
        rating_avg=getattr(case, "rating_avg", None),
        rating_count=int(getattr(case, "rating_count", 0) or 0),
        my_rating=mine.get(case.id),
    )


def _user_case(user, case_id):
    return CasePlan.objects.get(pk=case_id, owner=user)


def _period_weeks(value, fallback=6):
    try:
        weeks = int(value)
    except (TypeError, ValueError):
        weeks = fallback
    return max(1, min(weeks, 260))


def _profile(user):
    profile, _ = UserProfile.objects.get_or_create(user=user)
    return profile


def _user_payload(user):
    return {
        "id": user.id,
        "username": user.username,
        "isCreator": getattr(user, "username", "") == EVENT_EDITOR_USERNAME,
    }


def login_required_json(view):
    @wraps(view)
    def wrapped(request, *args, **kwargs):
        if not request.user.is_authenticated:
            return JsonResponse({"error": "Please log in."}, status=401)
        return view(request, *args, **kwargs)

    return wrapped


def _rating_maps(user):
    options = _visible_options_qs(user)
    mine = {}
    if getattr(user, "is_authenticated", False):
        mine = {
            row.option_id: row.score
            for row in OptionRating.objects.filter(user=user)
        }
    return options, mine


def _option_json(option, mine):
    return option_payload(
        option,
        rating_avg=getattr(option, "rating_avg", None),
        rating_count=int(getattr(option, "rating_count", 0) or 0),
        my_rating=mine.get(option.id),
    )


@ensure_csrf_cookie
@require_http_methods(["GET"])
def me(request):
    if not request.user.is_authenticated:
        return JsonResponse({"user": None})
    return JsonResponse({"user": _user_payload(request.user)})


@ensure_csrf_cookie
@require_http_methods(["POST"])
def register(request):
    data = _json_body(request)
    username = (data.get("username") or "").strip()
    password = data.get("password") or ""
    if len(username) < 3:
        return JsonResponse({"error": "Username must be at least 3 characters."}, status=400)
    if len(password) < 4:
        return JsonResponse({"error": "Password must be at least 4 characters."}, status=400)
    if username.lower() in {"guest", "admin"}:
        return JsonResponse({"error": "That username is already taken."}, status=400)
    if User.objects.filter(username__iexact=username).exists():
        return JsonResponse(
            {"error": "That username is already taken. Log in, or pick another."},
            status=400,
        )
    try:
        user = User.objects.create_user(username=username, password=password)
    except IntegrityError:
        return JsonResponse(
            {"error": "That username is already taken. Log in, or pick another."},
            status=400,
        )
    _profile(user)
    login(request, user)
    return JsonResponse({"user": _user_payload(user)}, status=201)


@ensure_csrf_cookie
@require_http_methods(["POST"])
def login_view(request):
    data = _json_body(request)
    username = (data.get("username") or "").strip()
    password = data.get("password") or ""
    user = authenticate(request, username=username, password=password)
    if not user:
        return JsonResponse({"error": "Wrong username or password."}, status=400)
    login(request, user)
    _profile(user)
    return JsonResponse({"user": _user_payload(user)})


@require_http_methods(["POST"])
def logout_view(request):
    logout(request)
    return JsonResponse({"ok": True})


@ensure_csrf_cookie
@require_GET
def bootstrap(request):
    meta = _meta()
    options, mine = _rating_maps(request.user)
    options = list(options)
    options_by_id = {opt.id: opt for opt in options}
    if request.user.is_authenticated:
        cases, case_mine = _case_rating_maps(request.user)
        cases = [_case_json(case, options_by_id, case_mine) for case in cases]
        user = _user_payload(request.user)
    else:
        templates = (
            CasePlan.objects.filter(owner__isnull=True)
            .annotate(
                rating_avg=Avg("ratings__score"),
                rating_count=Count("ratings", distinct=True),
            )
            .order_by("sort_order", "id")
        )
        cases = [_case_json(case, options_by_id, {}) for case in templates]
        user = None
    events = [
        {
            "id": event.id,
            "event_number": event.event_number,
            "date": event.date.isoformat() if event.date else None,
            "name": event.name,
            "resource_type": event.resource_type,
            "sort_order": event.sort_order,
        }
        for event in EventPreview.objects.order_by("-date", "-id")
    ]
    return JsonResponse(
        {
            "user": user,
            "floors": meta.floors,
            "sg_table": meta.sg_table,
            "notes": meta.notes,
            "max_charm_cost": MAX_CHARM_COST,
            "options": [_option_json(opt, mine) for opt in options],
            "cases": cases,
            "events": events,
        }
    )


def _hero_upgrade_progress(hu):
    if not isinstance(hu, dict):
        return False
    if hu.get("have") or hu.get("want"):
        return True
    other = hu.get("otherSources") or {}
    if not isinstance(other, dict):
        return False
    return any(float(value or 0) > 0 for value in other.values())


def _merge_sg_state(existing, incoming):
    existing = existing if isinstance(existing, dict) else {}
    incoming = incoming if isinstance(incoming, dict) else {}
    merged = {**existing, **incoming}
    old_hu = existing.get("heroUpgrade")
    new_hu = incoming.get("heroUpgrade")
    if "heroUpgrade" not in incoming:
        if isinstance(old_hu, dict):
            merged["heroUpgrade"] = old_hu
        return merged
    if not _hero_upgrade_progress(new_hu) and _hero_upgrade_progress(old_hu):
        merged["heroUpgrade"] = old_hu
        return merged
    if isinstance(old_hu, dict) and isinstance(new_hu, dict):
        merged["heroUpgrade"] = {**old_hu, **new_hu}
    return merged


@require_http_methods(["GET", "PUT", "PATCH"])
def sg_calculator(request):
    if not request.user.is_authenticated:
        if request.method == "GET":
            return JsonResponse({"state": {}})
        return JsonResponse({"error": "Please log in to save."}, status=401)
    profile = _profile(request.user)
    if request.method == "GET":
        return JsonResponse({"state": profile.sg_calculator or {}})
    data = _json_body(request)
    profile.sg_calculator = _merge_sg_state(
        profile.sg_calculator or {}, data.get("state") or {}
    )
    profile.save(update_fields=["sg_calculator"])
    return JsonResponse({"state": profile.sg_calculator})


def _stat_calculator_progress(state):
    if not isinstance(state, dict):
        return False
    if state.get("lineups"):
        return True
    board = state.get("board") or {}
    if not isinstance(board, dict):
        return False
    if board.get("monster"):
        return True
    slots = board.get("slots") or []
    if not isinstance(slots, list):
        return False
    return any(
        isinstance(slot, dict) and slot.get("heroId") for slot in slots
    )


def _stat_calculator_hero_count(state):
    if not isinstance(state, dict):
        return 0
    board = state.get("board") or {}
    if not isinstance(board, dict):
        return 0
    slots = board.get("slots") or []
    if not isinstance(slots, list):
        return 0
    return sum(
        1
        for slot in slots
        if isinstance(slot, dict) and slot.get("heroId")
    )


@require_http_methods(["GET", "PUT", "PATCH"])
def stat_calculator(request):
    if not request.user.is_authenticated:
        if request.method == "GET":
            return JsonResponse({"state": {}})
        return JsonResponse({"error": "Please log in to save."}, status=401)
    profile = _profile(request.user)
    if request.method == "GET":
        return JsonResponse({"state": profile.stat_calculator or {}})
    data = _json_body(request)
    incoming = data.get("state") or {}
    existing = profile.stat_calculator or {}
    force_clear = bool(data.get("forceClear"))
    existing_heroes = _stat_calculator_hero_count(existing)
    incoming_heroes = _stat_calculator_hero_count(incoming)
    # Never clobber a real lineup with an empty / near-empty board unless
    # the client explicitly confirmed Clear board (forceClear).
    if _stat_calculator_progress(existing) and not force_clear:
        if not _stat_calculator_progress(incoming):
            return JsonResponse({"state": existing})
        if existing_heroes >= 4 and incoming_heroes <= 1:
            return JsonResponse({"state": existing})
    profile.stat_calculator = incoming if isinstance(incoming, dict) else {}
    profile.save(update_fields=["stat_calculator"])
    return JsonResponse({"state": profile.stat_calculator})


def _auction_house_progress(state):
    if not isinstance(state, dict):
        return False
    if state.get("heroPrefs"):
        return True
    setups = state.get("heroSetups")
    if isinstance(setups, list) and len(setups) > 0:
        return True
    presets = state.get("catalogPresets")
    if isinstance(presets, list) and len(presets) > 0:
        return True
    for key in ("biddings", "bag", "listings", "history"):
        rows = state.get(key)
        if isinstance(rows, list) and len(rows) > 0:
            return True
    return False


@require_http_methods(["GET", "PUT", "PATCH"])
def auction_house(request):
    """Each logged-in user only reads/writes their own auction house state."""
    if not request.user.is_authenticated:
        if request.method == "GET":
            return JsonResponse({"state": {}})
        return JsonResponse({"error": "Please log in to save."}, status=401)
    profile = _profile(request.user)
    if request.method == "GET":
        return JsonResponse({"state": profile.auction_house or {}})
    data = _json_body(request)
    incoming = data.get("state") or {}
    existing = profile.auction_house or {}
    if not _auction_house_progress(incoming) and _auction_house_progress(existing):
        return JsonResponse({"state": existing})
    profile.auction_house = incoming if isinstance(incoming, dict) else {}
    profile.save(update_fields=["auction_house"])
    return JsonResponse({"state": profile.auction_house})


@login_required_json
@require_http_methods(["GET"])
def auction_house_all(request):
    """Creator-only dump of every user's auction house row."""
    if not _can_edit_events(request.user):
        return JsonResponse(
            {"error": "Only the creator can view the full auction database."},
            status=403,
        )
    users = []
    for profile in UserProfile.objects.select_related("user").order_by(
        "user__username"
    ):
        users.append(
            {
                "userId": profile.user_id,
                "username": profile.user.username,
                "state": profile.auction_house or {},
            }
        )
    return JsonResponse({"users": users})


@login_required_json
@require_http_methods(["GET", "POST"])
def options_collection(request):
    meta = _meta()
    if request.method == "GET":
        options, mine = _rating_maps(request.user)
        return JsonResponse({"options": [_option_json(opt, mine) for opt in options]})

    data = _json_body(request)
    name = (data.get("name") or "").strip()
    if not name:
        return JsonResponse({"error": "Name is required."}, status=400)
    event_type = data.get("event_type") or EVENT_MYSTERIOUS_SALE
    if event_type not in {EVENT_MYSTERIOUS_SALE, EVENT_RNG_CELEBRATION}:
        event_type = EVENT_MYSTERIOUS_SALE
    if event_type == EVENT_RNG_CELEBRATION:
        floors = normalize_rng_shop(data.get("floors") or {})
        total, sg_cost, counts, floors, _spent_limited = compute_rng_stats(floors)
    else:
        picks = normalize_picks(data.get("floors") or {}, meta.floors)
        floor_12_discount = bool(data.get("floor_12_discount"))
        total, sg_cost, counts = compute_option_stats(
            picks, meta.floors, meta.sg_table, floor_12_discount
        )
        floors = picks
        if total > MAX_CHARM_COST:
            return JsonResponse(
                {"error": f"Charm total cannot go above {MAX_CHARM_COST}."},
                status=400,
            )
    last = (
        CompletionOption.objects.filter(created_by=request.user)
        .order_by("-sort_order")
        .first()
    )
    option = CompletionOption.objects.create(
        name=name,
        event_type=event_type,
        floors=floors,
        floor_12_discount=bool(data.get("floor_12_discount"))
        if event_type != EVENT_RNG_CELEBRATION
        else False,
        total_cost=total,
        sg_cost=sg_cost,
        reward_counts=counts,
        sort_order=(last.sort_order + 1) if last else 1,
        created_by=request.user,
    )
    return JsonResponse(_option_json(option, {}), status=201)


@login_required_json
@require_http_methods(["PATCH", "PUT", "DELETE"])
def option_detail(request, option_id):
    option = _get_visible_option(request.user, option_id)
    if not option:
        return JsonResponse({"error": "Option not found."}, status=404)
    if not _can_edit_option(request.user, option):
        return JsonResponse(
            {"error": "Default completions cannot be changed. Add your own instead."},
            status=403,
        )

    if request.method == "DELETE":
        option.delete()
        return JsonResponse({"ok": True})

    data = _json_body(request)
    meta = _meta()
    if "name" in data:
        name = (data.get("name") or "").strip()
        if not name:
            return JsonResponse({"error": "Name is required."}, status=400)
        option.name = name
    event_type = option.event_type or EVENT_MYSTERIOUS_SALE
    if event_type == EVENT_RNG_CELEBRATION:
        if "floors" in data:
            option.floors = normalize_rng_shop(data.get("floors") or {})
        else:
            option.floors = normalize_rng_shop(option.floors)
        total, sg_cost, counts, shop, _spent_limited = compute_rng_stats(option.floors)
        option.floors = shop
        option.floor_12_discount = False
    else:
        if "floors" in data:
            option.floors = normalize_picks(data.get("floors") or {}, meta.floors)
        else:
            option.floors = normalize_picks(option.floors, meta.floors)
        if "floor_12_discount" in data:
            option.floor_12_discount = bool(data.get("floor_12_discount"))
        total, sg_cost, counts = compute_option_stats(
            option.floors, meta.floors, meta.sg_table, option.floor_12_discount
        )
        if total > MAX_CHARM_COST:
            return JsonResponse(
                {"error": f"Charm total cannot go above {MAX_CHARM_COST}."},
                status=400,
            )
    option.total_cost = total
    option.sg_cost = sg_cost
    option.reward_counts = counts
    option.save()
    options, mine = _rating_maps(request.user)
    option = options.get(pk=option.id)
    return JsonResponse(_option_json(option, mine))


@login_required_json
@require_http_methods(["PUT", "POST", "DELETE"])
def option_rate(request, option_id):
    option = _get_visible_option(request.user, option_id)
    if not option:
        return JsonResponse({"error": "Option not found."}, status=404)

    if request.method == "DELETE":
        OptionRating.objects.filter(user=request.user, option=option).delete()
    else:
        data = _json_body(request)
        try:
            score = Decimal(str(data.get("score")))
        except (InvalidOperation, TypeError):
            return JsonResponse({"error": "Score must be 0 to 5 in half-stars."}, status=400)
        if score not in VALID_SCORES:
            return JsonResponse({"error": "Score must be 0 to 5 in half-stars."}, status=400)
        OptionRating.objects.update_or_create(
            user=request.user,
            option=option,
            defaults={"score": score},
        )

    options, mine = _rating_maps(request.user)
    option = options.get(pk=option_id)
    return JsonResponse(_option_json(option, mine))


@login_required_json
@require_http_methods(["GET", "POST"])
def cases_collection(request):
    options_by_id = _options_map(request.user)
    cases, mine = _case_rating_maps(request.user)
    if request.method == "GET":
        return JsonResponse(
            {"cases": [_case_json(case, options_by_id, mine) for case in cases]}
        )

    data = _json_body(request)
    name = (data.get("name") or "").strip()
    if not name:
        return JsonResponse({"error": "Name is required."}, status=400)
    period_weeks = _period_weeks(data.get("period_weeks"), 6)
    slots = normalize_case_slots(data.get("slots") or [], options_by_id, period_weeks)
    last = CasePlan.objects.filter(owner=request.user).order_by("-sort_order").first()
    case = CasePlan.objects.create(
        owner=request.user,
        name=name,
        slots=slots,
        period_weeks=period_weeks,
        sort_order=(last.sort_order + 1) if last else 1,
    )
    cases, mine = _case_rating_maps(request.user)
    case = cases.get(pk=case.id)
    return JsonResponse(_case_json(case, options_by_id, mine), status=201)


@login_required_json
@require_http_methods(["PATCH", "PUT", "DELETE"])
def case_detail(request, case_id):
    try:
        case = _user_case(request.user, case_id)
    except CasePlan.DoesNotExist:
        return JsonResponse({"error": "Case not found."}, status=404)

    if request.method == "DELETE":
        case.delete()
        return JsonResponse({"ok": True})

    data = _json_body(request)
    options_by_id = _options_map(request.user)
    if "name" in data:
        name = (data.get("name") or "").strip()
        if not name:
            return JsonResponse({"error": "Name is required."}, status=400)
        case.name = name
    if "period_weeks" in data:
        case.period_weeks = _period_weeks(data.get("period_weeks"), case.period_weeks)
    if "slots" in data:
        case.slots = normalize_case_slots(
            data.get("slots") or [], options_by_id, case.period_weeks
        )
    else:
        case.slots = normalize_case_slots(case.slots, options_by_id, case.period_weeks)
    case.save()
    cases, mine = _case_rating_maps(request.user)
    case = cases.get(pk=case.id)
    return JsonResponse(_case_json(case, options_by_id, mine))


@login_required_json
@require_http_methods(["PUT", "POST", "DELETE"])
def case_rate(request, case_id):
    try:
        case = _user_case(request.user, case_id)
    except CasePlan.DoesNotExist:
        return JsonResponse({"error": "Case not found."}, status=404)

    if request.method == "DELETE":
        CaseRating.objects.filter(user=request.user, case=case).delete()
    else:
        data = _json_body(request)
        try:
            score = Decimal(str(data.get("score")))
        except (InvalidOperation, TypeError):
            return JsonResponse({"error": "Score must be 0 to 5 in half-stars."}, status=400)
        if score not in VALID_SCORES:
            return JsonResponse({"error": "Score must be 0 to 5 in half-stars."}, status=400)
        CaseRating.objects.update_or_create(
            user=request.user,
            case=case,
            defaults={"score": score},
        )

    options_by_id = _options_map(request.user)
    cases, mine = _case_rating_maps(request.user)
    case = cases.get(pk=case_id)
    return JsonResponse(_case_json(case, options_by_id, mine))


def _can_edit_events(user):
    return (
        getattr(user, "is_authenticated", False)
        and getattr(user, "username", "") == EVENT_EDITOR_USERNAME
    )


def _event_json(event):
    return {
        "id": event.id,
        "event_number": event.event_number,
        "date": event.date.isoformat() if event.date else None,
        "name": event.name,
        "resource_type": event.resource_type,
        "sort_order": event.sort_order,
    }


@login_required_json
@require_http_methods(["POST"])
def events_collection(request):
    if not _can_edit_events(request.user):
        return JsonResponse({"error": "Only Ramulica can add events."}, status=403)
    data = _json_body(request)
    name = (data.get("name") or "").strip()
    if not name:
        return JsonResponse({"error": "Name is required."}, status=400)
    resource_type = (data.get("resource_type") or "").strip()
    if resource_type not in EVENT_RESOURCE_TYPES:
        return JsonResponse(
            {"error": "Pick PO, Scrolls, or Wishing Coins."}, status=400
        )
    raw_date = (data.get("date") or "").strip()
    try:
        event_date = datetime.strptime(raw_date, "%Y-%m-%d").date()
    except ValueError:
        return JsonResponse({"error": "Pick a valid date."}, status=400)
    event = EventPreview.objects.create(
        date=event_date,
        name=name,
        resource_type=resource_type,
    )
    return JsonResponse(_event_json(event), status=201)


@login_required_json
@require_http_methods(["PATCH", "PUT"])
def event_detail(request, event_id):
    if not _can_edit_events(request.user):
        return JsonResponse({"error": "Only Ramulica can edit events."}, status=403)
    try:
        event = EventPreview.objects.get(pk=event_id)
    except EventPreview.DoesNotExist:
        return JsonResponse({"error": "Event not found."}, status=404)

    data = _json_body(request)
    if "name" in data:
        name = (data.get("name") or "").strip()
        if not name:
            return JsonResponse({"error": "Name is required."}, status=400)
        event.name = name
    if "resource_type" in data:
        resource_type = (data.get("resource_type") or "").strip()
        if resource_type not in EVENT_RESOURCE_TYPES:
            return JsonResponse(
                {"error": "Pick PO, Scrolls, or Wishing Coins."}, status=400
            )
        event.resource_type = resource_type
    if "date" in data:
        raw_date = (data.get("date") or "").strip()
        try:
            event.date = datetime.strptime(raw_date, "%Y-%m-%d").date()
        except ValueError:
            return JsonResponse({"error": "Pick a valid date."}, status=400)
    event.save()
    return JsonResponse(_event_json(event))


@ensure_csrf_cookie
def spa_index(request, path=None):
    index = settings.FRONTEND_DIST / "index.html"
    if not index.exists():
        return JsonResponse(
            {
                "error": "Frontend is not built yet. Run npm install && npm run build in the frontend folder."
            },
            status=503,
        )
    return FileResponse(index.open("rb"), content_type="text/html")


def spa_assets(request, path):
    asset = settings.FRONTEND_DIST / "assets" / path
    if not asset.exists() or not asset.is_file():
        raise Http404("Asset not found")
    return FileResponse(asset.open("rb"))
