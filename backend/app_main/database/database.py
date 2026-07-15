from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
import pymysql
from contextlib import contextmanager
import os
from dotenv import load_dotenv

load_dotenv()

username = os.getenv("DB_USER")
password = os.getenv("DB_PASSWORD")
host = os.getenv("DB_HOST")
port = int(os.getenv("DB_PORT", 3306))
db_name = os.getenv("DB_NAME")
database_url = f"mysql+pymysql://{username}:{password}@{host}:{port}/{db_name}"

engine = create_engine(database_url)
local_session = sessionmaker(bind=engine, autoflush=False)
base = declarative_base()

@contextmanager
def get_db():
    db = local_session()
    try:
        yield db
    finally:
        db.close()


# Raw PyMySQL config for your API endpoints
DB_CONFIG = {
    "host": host,
    "user": username,
    "password": password,
    "database": db_name,
    "charset": "utf8mb4",
}

def get_connection():
    """Create a fresh database connection for each request."""
    return pymysql.connect(
        cursorclass=pymysql.cursors.DictCursor,
        **DB_CONFIG
    )