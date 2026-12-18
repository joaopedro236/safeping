from fastapi import APIRouter, Request, Response
from google.oauth2 import id_token
from google.auth.transport import requests
from Schema.User.createAccountGoogle import createAccountGoogleSchema
from Database.Conn.release_database import release_database
from Database.Conn.user import connect_database, poolUser
import uuid
import os
from Validation.createAccountGoogleValidation import createAccountGoogleValidation
from Services.session_cookie import set_session_cookie



router = APIRouter()
GOOGLE_CLIENT_ID = os.getenv("VITE_ID_GOOGLE")


@router.post("/createAccount/googleAuth")
async def googleLogin(data: createAccountGoogleSchema, request: Request, responseCookie: Response):
    conn = None
    cursor = None

    try:
        print("GOOGLE CLIENT ID:", GOOGLE_CLIENT_ID)
        credential = data.credential

        if not credential:
            return {"Status": False, "Error": "Token ausente"}

        google_data = id_token.verify_oauth2_token(
            credential, requests.Request(), GOOGLE_CLIENT_ID,clock_skew_in_seconds=60  
        )
        
        email = google_data["email"]
        name = google_data["name"]
        validation = createAccountGoogleValidation(google_data, email, name)
        if validation.get("Status") == False:
            return validation
        picture = google_data.get("picture")
        conn, cursor = connect_database()

        cursor.execute("SELECT id FROM users WHERE email = %s", (email,))
        session_token = str(uuid.uuid4())
        user = cursor.fetchone()
        if not google_data.get("email_verified"):
            return {
                "Status": False,
                "Error": "E-mail do Google não verificado."
            }
        if not user:

            cursor.execute(
                """
                INSERT INTO users (name, email, session_token, image_url)
                VALUES (%s, %s, %s, %s)
                RETURNING id
                """,
                (name, email, session_token, picture),
            )
            user = cursor.fetchone()
        else:
            cursor.execute(
                'select session_token from users where email = %s', (email,)
            )
            session_token = cursor.fetchone()[0]
        if not user:
            raise Exception("Error creating user")

        conn.commit()
        set_session_cookie(
            request,
            responseCookie,
            session_token,
            max_age=60 * 60 * 24 * 14,
        )

        return {"Status": True}

    except Exception as e:
        if conn:
            conn.rollback()
        return {"Status": False, "Error": str(e)}

    finally:
        release_database(conn, cursor, poolUser)