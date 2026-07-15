from fastapi import APIRouter, Query
from typing import Optional
from app_main.database.database import get_connection

router = APIRouter(
    prefix="/listings",
    tags=["Listings"]
)


@router.get("/")
async def get_listings(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1)
):
    conn = get_connection()
    cursor = conn.cursor()

    try:
        offset = (page - 1) * limit

        cursor.execute(
            "SELECT COUNT(*) AS total FROM listing_master"
        )
        total = cursor.fetchone()["total"]

        cursor.execute(
            """
            SELECT *
            FROM listing_master
            LIMIT %s OFFSET %s
            """,
            (limit, offset)
        )
        data = cursor.fetchall()

    finally:
        cursor.close()
        conn.close()

    return {
        "total": total,
        "page": page,
        "data": data
    }


@router.get("/query")
async def get_listings_(
    page: int = 1,
    limit: int = 20,
    q: Optional[str] = None
):
    conn = get_connection()
    cursor = conn.cursor()

    try:
        offset = (page - 1) * limit

        if q:
            search = f"%{q}%"

            cursor.execute(
                """
                SELECT COUNT(*) AS total
                FROM listing_master
                WHERE business_name LIKE %s
                """,
                (search,)
            )
            total = cursor.fetchone()["total"]

            cursor.execute(
                """
                SELECT *
                FROM listing_master
                WHERE business_name LIKE %s
                LIMIT %s OFFSET %s
                """,
                (search, limit, offset)
            )

        else:
            cursor.execute(
                "SELECT COUNT(*) AS total FROM listing_master"
            )
            total = cursor.fetchone()["total"]

            cursor.execute(
                """
                SELECT *
                FROM listing_master
                LIMIT %s OFFSET %s
                """,
                (limit, offset)
            )

        data = cursor.fetchall()

    finally:
        cursor.close()
        conn.close()

    return {
        "total": total,
        "page": page,
        "data": data
    }