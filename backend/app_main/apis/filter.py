from typing import Optional
from fastapi import APIRouter
from app_main.database.database import get_connection

router = APIRouter(
    prefix="/listings",
    tags=["Listings"]
)

@router.get("/filter")
async def filter_listings(
    category: Optional[str] = None,
    city: Optional[str] = None,
    source: Optional[str] = None
):
    conn = get_connection()
    cursor = conn.cursor()

    try:
        query = """
            SELECT *
            FROM listing_master
            WHERE 1 = 1
        """

        params = []

        if category:
            query += " AND category = %s"
            params.append(category)

        if city:
            query += " AND city = %s"
            params.append(city)

        if source:
            query += " AND source = %s"
            params.append(source)

        cursor.execute(query, tuple(params))
        data = cursor.fetchall()

    finally:
        cursor.close()
        conn.close()

    return data