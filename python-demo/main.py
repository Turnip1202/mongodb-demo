import os
from typing import List, Optional
from datetime import datetime
from pymongo import MongoClient
from pydantic import BaseModel, Field, ConfigDict
from bson import ObjectId

# 配置
MONGO_URI = "mongodb://admin:password123@localhost:27017/"
DB_NAME = "demo_db"
COLLECTION_NAME = "users"

class PyObjectId(ObjectId):
    @classmethod
    def __get_pydantic_core_schema__(cls, source_type, handler):
        from pydantic_core import core_schema
        return core_schema.json_or_python_schema(
            json_schema=core_schema.str_schema(),
            python_schema=core_schema.union_schema([
                core_schema.is_instance_schema(ObjectId),
                core_schema.chain_schema([
                    core_schema.str_schema(),
                    core_schema.no_info_plain_validator_function(cls.validate),
                ]),
            ]),
            serialization=core_schema.plain_serializer_function_wrap_handler(
                lambda data, handler: str(data)
            ),
        )

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

class User(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    username: str
    email: str
    age: int
    created_at: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )

class UserRepo:
    def __init__(self):
        self.client = MongoClient(MONGO_URI)
        self.db = self.client[DB_NAME]
        self.collection = self.db[COLLECTION_NAME]

    def create_user(self, user: User) -> str:
        # Pydantic 转换为 dict，注意处理 _id
        user_dict = user.model_dump(by_alias=True, exclude_none=True)
        result = self.collection.insert_one(user_dict)
        return str(result.inserted_id)

    def get_user_by_id(self, user_id: str) -> Optional[User]:
        data = self.collection.find_one({"_id": ObjectId(user_id)})
        if data:
            return User(**data)
        return None

    def list_users(self) -> List[User]:
        cursor = self.collection.find()
        return [User(**u) for u in cursor]

    def update_user(self, user_id: str, update_data: dict) -> bool:
        result = self.collection.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": update_data}
        )
        return result.modified_count > 0

    def delete_user(self, user_id: str) -> bool:
        result = self.collection.delete_one({"_id": ObjectId(user_id)})
        return result.deleted_count > 0

def run_demo():
    repo = UserRepo()
    
    # 1. 清空集合以保持演示干净
    repo.collection.delete_many({})
    print("--- 已清空用户数据 ---")

    # 2. 创建用户
    new_user = User(username="alice", email="alice@example.com", age=25)
    user_id = repo.create_user(new_user)
    print(f"创建用户成功: {user_id}")

    # 3. 查询用户
    user = repo.get_user_by_id(user_id)
    print(f"查询到用户: {user.username} ({user.email})")

    # 4. 更新用户
    repo.update_user(user_id, {"age": 26})
    print(f"更新用户年龄为 26")

    # 5. 列表显示
    users = repo.list_users()
    print(f"当前用户列表: {[u.username for u in users]}")

    # 6. 删除用户
    repo.delete_user(user_id)
    print(f"删除用户: {user_id}")

if __name__ == "__main__":
    try:
        run_demo()
    except Exception as e:
        print(f"Demo 运行出错 (请确保 MongoDB 已通过 docker-compose 启动): {e}")
