from fastapi import APIRouter, Request, Response
from Schema.User.createAccount import createAccountSchema
from Database.Conn.release_database import release_database
from Database.Conn.user import connect_database, poolUser
from Validation.createAccountValidation import createAccountValidation
import httpx
import uuid
from Services.session_cookie import set_session_cookie
from argon2 import PasswordHasher
import os
router = APIRouter()
ph = PasswordHasher()


@router.post("/createAccount")
async def createAccount(data: createAccountSchema, request: Request, responseCookie: Response):
    conn = None
    cursor = None

    try:
        secret = os.getenv('KEY_RECAPTCHA')
        if not secret:
            return {
                "Status": False,
                "Error": "Configuração do reCAPTCHA ausente."
            }
        async with httpx.AsyncClient(timeout=10) as client:
            captcha_response = await client.post(
                "https://www.google.com/recaptcha/api/siteverify",
                data={
                    "secret": secret,
                    "response": data.recaptcha_token
                }
            )

        captcha_result = captcha_response.json()

        if not captcha_result.get("success"):
            print("ERRO RECAPTCHA:", captcha_result.get("error-codes"))

            return {
                    "Status": False,
                    "Error": "Verificação reCAPTCHA inválida. Tente novamente."
                }
        conn, cursor = connect_database()
        validation = createAccountValidation(data, cursor)
        if validation.get("Status") == False:
            return validation
        session_token = str(uuid.uuid4())
        hashPassword = ph.hash(data.password)
        cursor.execute(
            """
            INSERT INTO users(
     name, email, password, session_token) values(%s, %s,%s,%s)""",
            (data.name, data.email, hashPassword, session_token),
        )
        conn.commit()
        set_session_cookie(request, responseCookie, session_token)
        return {"Status": True}
    except Exception as e:
        return {"Status": False, "Error": str(e)}
    finally:
        release_database(conn, cursor, poolUser)