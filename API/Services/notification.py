import os
import requests
from dotenv import load_dotenv

load_dotenv(encoding="utf-8")

VITE_ID_ONESIGNAL = os.getenv("VITE_ID_ONESIGNAL")
ONESIGNAL_KEY = os.getenv("ONESIGNAL_KEY")


def notification(message: str, user_id: str | int):
    if not VITE_ID_ONESIGNAL or not ONESIGNAL_KEY:
        return {"Status": False, "Error": "Variáveis de ambiente do OneSignal ausentes"}

    try:
        api_key = ONESIGNAL_KEY.strip()
        if api_key.lower().startswith("key "):
            api_key = api_key[4:].strip()

        response = requests.post(
            "https://onesignal.com",
            headers={
                "Authorization": f"Key {api_key}",
                "Content-Type": "application/json"
            },
            json={
                "app_id": VITE_ID_ONESIGNAL,
                "include_aliases": {
                    "external_id": [f"safeping_user_{user_id}"]
                },
                "target_channel": "push",
                "headings": {"en": "SafePing", "pt": "SafePing"},
                "contents": {"en": message, "pt": message}
            },
            timeout=10
        )

        if not response.ok:
            return {
                "Status": False,
                "HTTPStatus": response.status_code,
                "Error": response.text
            }

        result = response.json()
        if result.get("errors") or not result.get("id"):
            return {
                "Status": False,
                "Error": result.get("errors", "OneSignal did not create a notification"),
                "Response": result
            }

        return {"Status": True, "Response": result}
    except requests.RequestException as e:
        return {"Status": False, "Error": str(e)}
