from django.contrib import admin
from .models import Update
from .models import UpdateLink, UpdateImage, UpdateVideo

# For easier review of objects currently in database when accessed through backend UI

class UpdateAdmin(admin.ModelAdmin):
    list_display = ('id', 'date', 'description', 'get_links', 'get_images', 'get_videos')
    def get_links(self, obj):
        return ', '.join([link.link for link in obj.links.all()])
    def get_images(self, obj):
        return ', '.join([str(image.image) for image in obj.images.all()])
    def get_videos(self, obj):
        return ', '.join([str(video.video) for video in obj.videos.all()])
    get_links.short_description = 'Links'
    get_images.short_description = 'Images'
    get_videos.short_description = 'Videos'

class UpdateLinkAdmin(admin.ModelAdmin):
    list_display = ('id', 'link', 'get_updates')
    def get_updates(self, obj):
        if Update.objects.filter(links=obj).exists():
            updates_with_link = Update.objects.filter(links=obj)
            return ', '.join([str(update.id) for update in updates_with_link])
    get_updates.short_description = 'Updates'

class UpdateImageAdmin(admin.ModelAdmin):
    list_display = ('id', 'image', 'get_updates')
    def get_updates(self, obj):
        if Update.objects.filter(images=obj).exists():
            updates_with_image = Update.objects.filter(images=obj)
            return ', '.join([str(update.id) for update in updates_with_image])
    get_updates.short_description = 'Updates'

class UpdateVideoAdmin(admin.ModelAdmin):
    list_display =('id', 'video', 'get_updates')
    def get_updates(self, obj):
        if Update.objects.filter(videos=obj).exists():
            updates_with_video = Update.objects.filter(videos=obj)
            return ', '.join([str(update.id) for update in updates_with_video])
    get_updates.short_description = 'Updates'

# Register your models here.

admin.site.register(Update, UpdateAdmin)
admin.site.register(UpdateLink, UpdateLinkAdmin)
admin.site.register(UpdateImage, UpdateImageAdmin)
admin.site.register(UpdateVideo, UpdateVideoAdmin)