from Database.Conn.user import connect_database, poolUser
from Database.Conn.release_database import release_database
from Services.session_cookie import set_session_cookie

from fastapi import APIRouter, Request, Response
from google.oauth2 import id_token
from google.auth.transport import requests
from argon2 import PasswordHasher
import os
import uuid

ph = PasswordHasher()
router = APIRouter()


@router.post("/login/google")
async def login_google(
    data: dict,
    request: Request,
    responseCookie: Response
):
    conn = None
    cursor = None

    try:
        credential = data.get("credential")

        if not credential:
            return {
                "Status": False,
                "Error": "Token Google não informado."
            }

        client_id = os.getenv("GOOGLE_CLIENT_ID")

        if not client_id:
            return {
                "Status": False,
                "Error": "Configuração do Google ausente."
            }

        try:
            google_user = id_token.verify_oauth2_token(
                credential,
                requests.Request(),
                client_id
            )
        except ValueError:
            return {
                "Status": False,
                "Error": "Token Google inválido."
            }

        if not google_user.get("email_verified"):
            return {
                "Status": False,
                "Error": "Email Google não verificado."
            }

        email = google_user.get("email")

        if not email:
            return {
                "Status": False,
                "Error": "Email Google não encontrado."
            }

        conn, cursor = connect_database()

        cursor.execute("""
            SELECT id
            FROM public.users
            WHERE email = %s
        """, (email,))

        user = cursor.fetchone()

        if not user:
            return {
                "Status": False,
                "Error": "Conta não encontrada. Cadastre-se primeiro."
            }

        session_token = str(uuid.uuid4())

        cursor.execute("""
            UPDATE public.users
            SET session_token = %s
            WHERE id = %s
        """, (session_token, user[0]))

        conn.commit()

        set_session_cookie(
            request,
            responseCookie,
            session_token
        )

        return {
            "Status": True
        }

    except Exception:
        if conn:
            conn.rollback()

        return {
            "Status": False,
            "Error": "Erro interno ao realizar login com Google."
        }

    finally:
        release_database(conn, cursor, poolUser)