from http.server import BaseHTTPRequestHandler, HTTPServer
import json
from pymongo import MongoClient
from bson import ObjectId

client = MongoClient("mongodb://localhost:27017/")
db = client["employee_db"]
collection = db["employees"]

class Handler(BaseHTTPRequestHandler):

    def _set_headers(self, status=200):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        self.end_headers()

    def do_OPTIONS(self):
        self._set_headers()

    # ✅ FIXED GET (SEARCH WORKS PROPERLY)
    def do_GET(self):
        if self.path.startswith("/api/employee-service"):

            query = None

            # ONLY extract if ?q= exists
            if "?q=" in self.path:
                query = self.path.split("?q=")[-1].lower()

            data = []
            for doc in collection.find():
                doc["_id"] = str(doc["_id"])

                # apply search filter
                if query:
                    if query not in doc["name"].lower() and query not in doc["role"].lower():
                        continue

                data.append(doc)

            self._set_headers(200)
            self.wfile.write(json.dumps(data).encode())

        else:
            self.send_response(404)
            self.end_headers()

    def do_POST(self):
        if self.path == "/api/employee-service":
            length = int(self.headers['Content-Length'])
            body = json.loads(self.rfile.read(length))

            collection.insert_one({
                "name": body["name"],
                "role": body["role"],
                "rating": int(body["rating"])
            })

            self._set_headers(201)
            self.wfile.write(json.dumps({"message": "added"}).encode())

    # ✅ UPDATE
    def do_PUT(self):
        if self.path.startswith("/api/employee-service/"):
            emp_id = self.path.split("/")[-1]

            try:
                length = int(self.headers['Content-Length'])
                body = json.loads(self.rfile.read(length))

                collection.update_one(
                    {"_id": ObjectId(emp_id)},
                    {"$set": {
                        "name": body["name"],
                        "role": body["role"],
                        "rating": int(body["rating"])
                    }}
                )

                self._set_headers(200)
                self.wfile.write(json.dumps({"message": "updated"}).encode())

            except Exception as e:
                self._set_headers(500)
                self.wfile.write(json.dumps({"error": str(e)}).encode())
        else:
            self.send_response(404)
            self.end_headers()

    # ✅ DELETE
    def do_DELETE(self):
        if self.path.startswith("/api/employee-service/"):
            emp_id = self.path.split("/")[-1]

            try:
                collection.delete_one({"_id": ObjectId(emp_id)})
                self._set_headers(200)
                self.wfile.write(json.dumps({"message": "deleted"}).encode())
            except Exception as e:
                self._set_headers(500)
                self.wfile.write(json.dumps({"error": str(e)}).encode())
        else:
            self.send_response(404)
            self.end_headers()

def run():
    server = HTTPServer(('', 3001), Handler)
    print("Backend running on http://localhost:3001")
    server.serve_forever()

run()