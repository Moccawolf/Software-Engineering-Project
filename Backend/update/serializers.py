from rest_framework import serializers
from .models import Update, UpdateLink, UpdateImage, UpdateVideo

class UpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Update
        fields = ('id', 'date', 'description', 'links', 'images', 'videos')

class UpdateLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = UpdateLink
        fields = ('id', 'link')

class UpdateImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = UpdateImage
        fields = ('id', 'image')

class UpdateVideoSerializer(serializers.ModelSerializer):
    class Meta:
        model = UpdateVideo
        fields = ('id', 'video')