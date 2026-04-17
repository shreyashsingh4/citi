import json
from pymongo import MongoClient

client = MongoClient("YOUR_MONGO_URI")
db = client["employee_db"]
collection = db["employees"]

def lambda_handler(event, context):
    method = event["requestContext"]["http"]["method"]

    if method == "GET":
        data = []
        for doc in collection.find():
            doc["_id"] = str(doc["_id"])
            data.append(doc)

        return {
            "statusCode": 200,
            "body": json.dumps(data)
        }

    return {
        "statusCode": 200,
        "body": json.dumps({"message": "Lambda working"})
    }