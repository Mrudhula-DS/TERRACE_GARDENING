from django.apps import AppConfig

class DashboardConfig(AppConfig):
    name = 'dashboard'

    def ready(self):
        from core.mqtt_client import start_mqtt
        start_mqtt()
