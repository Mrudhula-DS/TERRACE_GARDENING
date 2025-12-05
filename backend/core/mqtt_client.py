import paho.mqtt.client as mqtt
from django.conf import settings
from dashboard.models import SensorReading

def on_connect(client, userdata, flags, rc):
    client.subscribe("sensors/#")
    print("MQTT connected!")

def on_message(client, userdata, msg):
    SensorReading.objects.create(
        topic=msg.topic,
        value=msg.payload.decode()
    )

def start_mqtt():
    client = mqtt.Client()
    client.on_connect = on_connect
    client.on_message = on_message

    client.connect(settings.MQTT_HOST, 1883, 60)
    client.loop_start()
