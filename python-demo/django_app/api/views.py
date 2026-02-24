from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from bson import ObjectId
from ..db import get_db

class TaskListView(APIView):
    def get(self, request):
        db = get_db()
        tasks = list(db.tasks.find())
        for task in tasks:
            task['_id'] = str(task['_id'])
        return Response(tasks)

    def post(self, request):
        db = get_db()
        data = request.data
        if not data.get('title'):
            return Response({"error": "Title is required"}, status=status.HTTP_400_BAD_REQUEST)
        
        result = db.tasks.insert_one({
            "title": data['title'],
            "completed": data.get('completed', False),
            "description": data.get('description', "")
        })
        return Response({"id": str(result.inserted_id)}, status=status.HTTP_201_CREATED)

class TaskDetailView(APIView):
    def get(self, request, pk):
        db = get_db()
        task = db.tasks.find_one({"_id": ObjectId(pk)})
        if task:
            task['_id'] = str(task['_id'])
            return Response(task)
        return Response(status=status.HTTP_404_NOT_FOUND)

    def put(self, request, pk):
        db = get_db()
        data = request.data
        result = db.tasks.update_one(
            {"_id": ObjectId(pk)},
            {"$set": data}
        )
        if result.matched_count:
            return Response({"msg": "updated"})
        return Response(status=status.HTTP_404_NOT_FOUND)

    def delete(self, request, pk):
        db = get_db()
        result = db.tasks.delete_one({"_id": ObjectId(pk)})
        if result.deleted_count:
            return Response(status=status.HTTP_204_NO_CONTENT)
        return Response(status=status.HTTP_404_NOT_FOUND)
