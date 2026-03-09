from django.db import models

# Create your models here.

class Notifier(models.Model):
    date = models.DateField(auto_now=True)
    description = models.TextField()
    type = models.CharField(max_length=8, choices=(
        ('critical', 'Critical'), ('warning', 'Warning'), ('info', 'Info')
    )
    )
