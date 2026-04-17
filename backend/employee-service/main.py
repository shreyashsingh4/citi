from fastapi import FastAPI
from pymongo import MongoClient
from bson import ObjectId

app = FastAPI()

client = MongoClient("mongodb://localhost:27017/")
db = client["employee_db"]
collection = db["employees"]

@app.get("/api/employee-service")
def get_employees():
    data = []
    for emp in collection.find():
        emp["_id"] = str(emp["_id"])
        data.append(emp)
    return data

@app.post("/api/employee-service")
def add_employee(emp: dict):
    result = collection.insert_one(emp)
    return {"message": "added", "id": str(result.inserted_id)}

@app.delete("/api/employee-service/{id}")
def delete_employee(id: str):
    collection.delete_one({"_id": ObjectId(id)})
    return {"message": "deleted"}

@app.put("/api/employee-service/{id}")
def update_employee(id: str, emp: dict):
    collection.update_one({"_id": ObjectId(id)}, {"$set": emp})
    return {"message": "updated"}