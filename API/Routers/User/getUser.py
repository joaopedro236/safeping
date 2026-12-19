from fastapi import APIRouter, Request
from Database.Conn.user import connect_database,poolUser
from Database.Conn.release_database import release_database
router = APIRouter()
@router.get('/getUser')
def getUser(request:Request):
    conn = None
    cursor = None
    try:
        session_token = request.cookies.get('user_session_token')
        if not session_token:
            return {"Status": False}
        conn,cursor = connect_database()
        cursor.execute('''
        SELECT id,name, image_url from users where session_token = %s''', (session_token,))
        response = cursor.fetchone()
        if not response :
            return {'Status': False}
        return {'Status': True, 'id': response[0], 'name': response[1], 'image_url': response[2]}
    except Exception as e:
        return {"Status": False, 'Error': str(e)}
    finally:
        release_database(conn,cursor,poolUser)