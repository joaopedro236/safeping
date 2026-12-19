from fastapi import APIRouter, Body
from Database.Conn.user import connect_database, poolUser
from Database.Conn.release_database import release_database
from Schema.User.searchProfile import SearchPayload

router = APIRouter()


@router.post("/searchProfile/{quantityProfile}")
def searchProfile(quantityProfile: int, data: SearchPayload):
    conn = None
    cursor = None
    try:
        conn, cursor = connect_database()
        cursor.execute(
            """
    SELECT id, name, image_url
    FROM users
    WHERE name ILIKE %s
    LIMIT %s
    """,
            (f"%{data.message}%", quantityProfile),
        )
        rows = cursor.fetchall()
        profiles = [{"id":row[0], "name": row[1], "image_url": row[2]} for row in rows]

        return {"Status": True, "profiles": profiles}
    except Exception as e:
        return {"Status": False, "Error": str(e)}
    finally:
        release_database(conn, cursor, poolUser)
