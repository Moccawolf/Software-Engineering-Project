from rest_framework import serializers
from .models import Notifier

class NotifierSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notifier
        fields = ('id', 'date', 'description', 'type')
