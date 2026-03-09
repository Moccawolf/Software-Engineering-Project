from django.shortcuts import render
from rest_framework import viewsets
from .serializers import NotifierSerializer
from .models import Notifier

# Create your views here.

class NotifierView(viewsets.ModelViewSet):
    serializer_class = NotifierSerializer
    queryset = Notifier.objects.all()
