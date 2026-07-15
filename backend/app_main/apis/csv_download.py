import pandas as pd
from fastapi.responses import FileResponse
from app_main.database.database import get_connection
from fastapi import APIRouter

router = APIRouter()

@router.get("/export/csv")
async def export_csv():
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("SELECT * FROM listing_master")
        data = cursor.fetchall()
    finally:
        cursor.close()
        conn.close()

    df = pd.DataFrame(data)

    filename = "business.csv"

    df.to_csv(filename, index=False)

    return FileResponse(
        filename,
        media_type="text/csv",
        filename="business.csv"
    )