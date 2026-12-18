from fastapi import APIRouter, Request
from Database.Conn.user import connect_database, poolUser
from Database.Conn.release_database import release_database
from Services.session_cookie import delete_session_cookie
router = APIRouter()


@router.get("/checkUser")
def checkUser(request: Request):
    conn = None
    cursor = None
    try:
        session_token = request.cookies.get("user_session_token")
        if not session_token:
            return {"Status": False}
        
        conn, cursor = connect_database()
        cursor.execute('select id from users where session_token = %s', (session_token,))
        response = cursor.fetchall()
        if not response:
            delete_session_cookie()
            return {'Status': False}
        return {'Status': True}
    except Exception as e:
        return {"Status": False, "Error": str(e)}
    finally:
        release_database(conn, cursor, poolUser)
