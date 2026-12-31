from Database.Conn.user import connect_database, poolUser
from Database.Conn.release_database import release_database
from Schema.User.login import loginSchema
from fastapi import APIRouter,Request, Response
import os
import httpx
import uuid
from Services.session_cookie import set_session_cookie

router = APIRouter()


@router.post("/login")
async def login(data: loginSchema,request: Request, responseCookie: Response):
    conn = None
    cursor = None
    try:
        conn, cursor = connect_database()
        secret = os.getenv("KEY_RECAPTCHA")
        if not secret:
            return {"Status": False, "Error": "Configuração do reCAPTCHA ausente."}
        async with httpx.AsyncClient(timeout=10) as client:
            captcha_response = await client.post(
                "https://www.google.com/recaptcha/api/siteverify",
                data={"secret": secret, "response": data.recaptcha_token},
            )

        captcha_result = captcha_response.json()

        if not captcha_result.get("success"):
            print("ERRO RECAPTCHA:", captcha_result.get("error-codes"))

            return {
                "Status": False,
                "Error": "Verificação reCAPTCHA inválida. Tente novamente.",
            }
        session_token = str(uuid.uuid4())
                
        cursor.execute("""
            UPDATE public.users
            SET session_token = %s
            WHERE email = %s
            AND password = %s
            RETURNING id
        """, (session_token, data.email, data.password))

        user = cursor.fetchone()
        if not user:
            return {    
                "Status": False,
                "Error": "Email ou senha incorretos."
                }     
        set_session_cookie(request, responseCookie, session_token)
        return {"Status": True}           
    except Exception as e:
        return {"Status": False, "Error": str(e)}
    finally:
        release_database(conn, cursor, poolUser)
