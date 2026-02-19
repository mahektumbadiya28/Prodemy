from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from pymongo import MongoClient
import datetime
import os

app = Flask(__name__)
CORS(app) 
bcrypt = Bcrypt(app)

# 1. MongoDB Connection (Atlas URI provided by user)
uri = "mongodb+srv://Prodemy_db:B1X4sOeiIJpHTUVp@prodemy.riumkyp.mongodb.net/?appName=Prodemy"
client = MongoClient(uri)
db = client["prodemy_db"] 
users_collection = db["users"]

@app.route('/signup', methods=['POST'])
def signup():
    try:
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        password = data.get('password')

        if not name or not email or not password:
            return jsonify({"message": "All fields are required"}), 400

        # Check if user already exists
        if users_collection.find_one({"email": email}):
            return jsonify({"message": "Email already registered"}), 409

        # 2. HASH THE PASSWORD
        hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')

        # 3. Store in MongoDB
        user_data = {
            "name": name,
            "email": email,
            "password": hashed_password,
            "created_at": datetime.datetime.now()
        }
        users_collection.insert_one(user_data)

        return jsonify({"message": "Account created successfully!"}), 201

    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"message": "Server error"}), 500

@app.route('/ping', methods=['GET'])
def ping():
    try:
        client.admin.command('ping')
        return jsonify({"message": "Pinged your deployment. You successfully connected to MongoDB!"}), 200
    except Exception as e:
        return jsonify({"message": str(e)}), 500

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    app.run(port=port, debug=True)
