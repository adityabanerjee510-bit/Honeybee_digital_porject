from app_main.database.database import base
from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func


class Listing(base):

    __tablename__ = "listing_master"

    id = Column(Integer, primary_key=True, index=True)

    business_name = Column(String(255), nullable=False)

    category = Column(String(255), nullable=False)

    city = Column(String(100), nullable=False)

    address = Column(String(500), nullable=True)

    phone = Column(String(255), nullable=True)

    source = Column(String(100), nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())