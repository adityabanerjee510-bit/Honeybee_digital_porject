from fastapi import APIRouter
from app_main.database.database import get_connection

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/summary")
def dashboard_summary():
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("SELECT COUNT(*) AS total FROM listing_master")
        total_listings = cursor.fetchone()["total"]

        cursor.execute("SELECT COUNT(DISTINCT category) AS total FROM listing_master")
        total_categories = cursor.fetchone()["total"]

        cursor.execute("SELECT COUNT(DISTINCT source) AS total FROM listing_master")
        total_sources = cursor.fetchone()["total"]

        cursor.execute("SELECT COUNT(phone) AS total FROM listing_master")
        phone_available = cursor.fetchone()["total"]

        cursor.execute("SELECT COUNT(*)-COUNT(phone) AS total FROM listing_master")
        phone_missing = cursor.fetchone()["total"]

        cursor.execute("SELECT source FROM listing_master LIMIT 1")
        source_row = cursor.fetchone()
        source_name = {"source": source_row["source"]} if source_row else {"source": "Unknown"}

    finally:
        cursor.close()
        conn.close()

    return {
        "total_listings": total_listings,
        "total_categories": total_categories,
        "total_sources": total_sources,
        "Sources_Name": source_name,
        "phone_available": phone_available,
        "phone_missing": phone_missing
    }


@router.get("/category-wise")
async def category_distribution():
    conn = get_connection()
    cursor = conn.cursor()

    try:
        query = """
            SELECT category, COUNT(*) AS count
            FROM listing_master
            GROUP BY category
            ORDER BY count DESC;
        """
        cursor.execute(query)
        result = cursor.fetchall()
    finally:
        cursor.close()
        conn.close()

    return result


@router.get("/top-category")
async def top_category_distribution():
    conn = get_connection()
    cursor = conn.cursor()

    try:
        query = """
            SELECT category, COUNT(*) AS count
            FROM listing_master
            GROUP BY category
            ORDER BY count DESC LIMIT 10;
        """
        cursor.execute(query)
        result = cursor.fetchall()
    finally:
        cursor.close()
        conn.close()

    return result