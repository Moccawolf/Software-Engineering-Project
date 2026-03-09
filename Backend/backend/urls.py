"""
URL configuration for backend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/4.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from rest_framework import routers
from update import views as update_views
from notifier import views as notifier_views
from django.conf import settings
from django.conf.urls.static import static

router = routers.DefaultRouter()
router.register(r'updates', update_views.UpdateView, 'update')
router.register(r'updatelinks', update_views.UpdateLinkView, 'updatelink')
router.register(r'updateimages', update_views.UpdateImageView, 'updateimage')
router.register(r'updatevideos', update_views.UpdateVideoView, 'updatevideo')
router.register(r'notifiers', notifier_views.NotifierView, 'notifier')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path('call-export-script/', update_views.call_export_script, name='call-export-script'),
    path('call-import-script/', update_views.call_import_script, name='call-import-script'),
    path('api/updates/handle-update', update_views.handle_form_data, name='handle_form_data'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)