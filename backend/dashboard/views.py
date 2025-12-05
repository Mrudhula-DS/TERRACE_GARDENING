from rest_framework.decorators import api_view
from rest_framework.response import Response
from dashboard.models import SensorReading
import paho.mqtt.publish as publish
from django.conf import settings
import random   # For plant status example


# 📌 Fetch latest readings
@api_view(["GET"])
def latest_readings(request):
    readings = SensorReading.objects.order_by("-timestamp")[:20]
    data = {r.topic: r.value for r in readings}
    return Response(data)


# 📌 Irrigation button
@api_view(["POST"])
def irrigate(request):
    publish.single("control/irrigation", "ON", hostname=settings.MQTT_HOST)
    return Response({"status": "Irrigation ON"})


# 📌 Solar watering button
@api_view(["POST"])
def solar_water(request):
    publish.single("control/solar", "ON", hostname=settings.MQTT_HOST)
    return Response({"status": "Solar watering activated"})


# 📌 Sensor Toggles (Separate ON/OFF)
@api_view(["POST"])
def humidity_sensor_on(request):
    publish.single("control/humidity_sensor", "ON", hostname=settings.MQTT_HOST)
    return Response({"status": "Humidity sensor turned ON"})


@api_view(["POST"])
def humidity_sensor_off(request):
    publish.single("control/humidity_sensor", "OFF", hostname=settings.MQTT_HOST)
    return Response({"status": "Humidity sensor turned OFF"})


@api_view(["POST"])
def moisture_sensor_on(request):
    publish.single("control/moisture_sensor", "ON", hostname=settings.MQTT_HOST)
    return Response({"status": "Moisture sensor turned ON"})


@api_view(["POST"])
def moisture_sensor_off(request):
    publish.single("control/moisture_sensor", "OFF", hostname=settings.MQTT_HOST)
    return Response({"status": "Moisture sensor turned OFF"})


# 📌 Plant Status Button
@api_view(["GET"])
def plant_status(request):
    # Later you can compute based on real sensor data
    dummy_status = random.choice([
        "Plant is healthy 🌱",
        "Plant needs water 🚰",
        "Soil is dry, irrigation recommended 💧",
        "Humidity is low 🌤️"
    ])
    return Response({"plant_status": dummy_status})
