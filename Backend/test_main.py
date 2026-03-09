# Import the necessary Django settings to configure the Django environment.
import os
import django

# Set the DJANGO_SETTINGS_MODULE to your project's settings module.
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend.settings")

# Initialize the Django application.
django.setup()

# Import the functions you want to test from your Django app.
from update import models
from update import update_export
from update import update_import

if __name__ == '__main__':
    # Code in this block will only run when the script is executed directly

    # Test your functions
    """
    testiesti = models.Update(
        id=2,
        date='2023-02-13',
        description="description",
        image="mediaaaa",
        video="linkuu"
    )
    print(testiesti._str_())
    testiesti.save()
    """
    exporter=update_export.UpdateExport("update_data.csv")
    exporter.export_updates()

    #importer=update_import.UpdateImport("update_data.csv")
    #importer.import_updates()
