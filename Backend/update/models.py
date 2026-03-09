from django.db import models
from django.db.models.signals import pre_delete
from django.dispatch import receiver

# Create your models here.

class UpdateLink(models.Model):
    link = models.URLField()
    def __str__(self):
        return self.link

class UpdateImage(models.Model):
    image = models.ImageField(upload_to='images/')
    def __str__(self):
        return str(self.image)

#to delete associated file when updateimage instance is deleted (these instances will not delete automatically if an update is deleted for import functionality)
@receiver(pre_delete, sender=UpdateImage)
def updateimage_delete(sender, instance, **kwargs):
    if instance.image:
        storage, name = instance.image.storage, instance.image.name
        storage.delete(name)

class UpdateVideo(models.Model):
    video = models.FileField(upload_to='videos/')
    def __str__(self):
        return str(self.video)

#to delete associated file when updatevideo instance is deleted (these instances will not delete automatically if an update is deleted for import functionality)
@receiver(pre_delete, sender=UpdateVideo)
def updatevideo_delete(sender, instance, **kwargs):
    if instance.video:
        storage, name = instance.video.storage, instance.video.name
        storage.delete(name)

class Update(models.Model):
    date = models.DateField()
    description = models.TextField()
    links = models.ManyToManyField(UpdateLink, blank=True)
    images = models.ManyToManyField(UpdateImage, blank=True)
    videos = models.ManyToManyField(UpdateVideo, blank=True)

    def _str_(self):
        return "id:"+self.id.__str__()+" date:"+self.date.__str__()+" description:"+self.description.__str__()+" link:"+self.links.__str__()+" image:"+self.images.__str__()+" video:"+self.videos.__str__()
