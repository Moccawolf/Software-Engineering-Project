from django.contrib import admin
from .models import Notifier

class NotifierAdmin(admin.ModelAdmin):
    list_display = ('id', 'date', 'description', 'type')

# Register your models here.

admin.site.register(Notifier, NotifierAdmin)