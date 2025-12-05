from django.db import models

class SensorReading(models.Model):
    timestamp = models.DateTimeField(auto_now_add=True)
    topic = models.CharField(max_length=255)
    value = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.topic} = {self.value}"
