from pymongo import MongoClient
import os

MONGO_URI = os.getenv("MONGO_URI", "mongodb://admin:password123@localhost:27017/")
DB_NAME = "django_db"

class MongoDB:
    client = MongoClient(MONGO_URI)
    db = client[DB_NAME]

def get_db():
    return MongoDB.db
