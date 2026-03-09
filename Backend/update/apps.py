from django.apps import AppConfig
import os
from django.conf import settings

class UpdateConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'update'

    def ready(self):
        media_root = settings.MEDIA_ROOT
        directories = ['images', 'videos', 'data']
        for directory in directories:
            path = os.path.join(media_root, directory)
            if not os.path.exists(path):
                os.makedirs(path)