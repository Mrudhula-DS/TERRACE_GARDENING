from django.urls import path
from .views import (
    latest_readings,
    irrigate,
    solar_water,
    humidity_sensor_on, humidity_sensor_off,
    moisture_sensor_on, moisture_sensor_off,
    plant_status,
)

urlpatterns = [
    path("readings/", latest_readings),
    path("irrigate/", irrigate),
    path("solar/", solar_water),

    # Sensor Controls
    path("humidity/on/", humidity_sensor_on),
    path("humidity/off/", humidity_sensor_off),
    path("moisture/on/", moisture_sensor_on),
    path("moisture/off/", moisture_sensor_off),

    # Plant Status
    path("plant-status/", plant_status),
]
