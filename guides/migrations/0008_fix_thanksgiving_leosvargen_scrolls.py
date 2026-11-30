from django.db import migrations


def fix_thanksgiving_resource(apps, schema_editor):
    EventPreview = apps.get_model("guides", "EventPreview")
    EventPreview.objects.filter(
        date="2026-11-20",
        name="Thanksgiving / Leosvargen Release",
    ).update(resource_type="Scrolls")


def noop(apps, schema_editor):
    pass


class Migration(migrations.Migration):

    dependencies = [
        ("guides", "0007_userprofile_auction_house"),
    ]

    operations = [
        migrations.RunPython(fix_thanksgiving_resource, noop),
    ]
