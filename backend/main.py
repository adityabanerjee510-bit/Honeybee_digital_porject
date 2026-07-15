from fastapi import FastAPI,Depends
from sqlalchemy.orm import session
from app_main.database.database import base , engine,get_db
from app_main.models.models import Listing
from app_main.apis.summery import router as dashboard_router
from app_main.apis.query import router as query_api
from app_main.apis.filter import router as filter_api
from app_main.apis.csv_download import router as download_api
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # or ["*"] for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def root():
    return {
        "message":"hello"
    }


@app.get("/sql-connection")
def user(db : session = Depends(get_db)):
    return {
        "message":"database is active and healthy"
    }

app.include_router(dashboard_router)
app.include_router(query_api)
app.include_router(filter_api)
app.include_router(download_api)
