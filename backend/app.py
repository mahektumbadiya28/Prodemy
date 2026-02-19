from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from pymongo import MongoClient
import datetime
import os
from bson import ObjectId

app = Flask(__name__)
CORS(app) 
bcrypt = Bcrypt(app)

# 1. MongoDB Connection
uri = "mongodb+srv://Prodemy_db:B1X4sOeiIJpHTUVp@prodemy.riumkyp.mongodb.net/?appName=Prodemy"
client = MongoClient(uri)
db = client["prodemy_db"] 
users_collection = db["users"]
profiles_collection = db["profiles"]
roadmaps_collection = db["roadmaps"]
user_roadmaps_collection = db["user_roadmaps"]
tasks_collection = db["tasks"]
habits_collection = db["habits"]
posts_collection = db["posts"]
comments_collection = db["comments"]
events_collection = db["events"]
contact_collection = db["contact_requests"]

# Helper to convert MongoDB documents to JSON serializable dictionaries
def mongo_to_json(data):
    if isinstance(data, list):
        for item in data:
            if '_id' in item:
                item['_id'] = str(item['_id'])
            if 'user_id' in item:
                item['user_id'] = str(item['user_id'])
            if 'roadmap_id' in item:
                item['roadmap_id'] = str(item['roadmap_id'])
            if 'post_id' in item:
                item['post_id'] = str(item['post_id'])
    elif isinstance(data, dict):
        if '_id' in data:
            data['_id'] = str(data['_id'])
        if 'user_id' in data:
            data['user_id'] = str(data['user_id'])
        if 'roadmap_id' in data:
            data['roadmap_id'] = str(data['roadmap_id'])
        if 'post_id' in data:
            data['post_id'] = str(data['post_id'])
    return data

@app.route('/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')

        if not email or not password:
            return jsonify({"message": "Email and password are required"}), 400

        user = users_collection.find_one({"email": email})
        
        if user and bcrypt.check_password_hash(user['password'], password):
            return jsonify({
                "message": "Login successful!",
                "user_id": str(user['_id']),
                "username": user.get('username', 'User')
            }), 200
        else:
            return jsonify({"message": "Invalid email or password"}), 401

    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"message": "Server error"}), 500

@app.route('/signup', methods=['POST'])
def signup():
    try:
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        password = data.get('password')

        if not name or not email or not password:
            return jsonify({"message": "All fields are required"}), 400

        if users_collection.find_one({"email": email}):
            return jsonify({"message": "Email already registered"}), 409

        hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')

        user_data = {
            "username": name,
            "email": email,
            "password": hashed_password,
            "role": "user",
            "points": 0,
            "created_at": datetime.datetime.utcnow()
        }
        result = users_collection.insert_one(user_data)
        
        # Create an empty profile for the user
        profiles_collection.insert_one({
            "user_id": result.inserted_id,
            "full_name": name,
            "college": "",
            "bio": "",
            "avatar": ""
        })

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

@app.route('/leaderboard', methods=['GET'])
def get_leaderboard():
    try:
        top_users = list(users_collection.find().sort("points", -1).limit(10))
        return jsonify(mongo_to_json(top_users))
    except Exception as e:
        return jsonify({"message": str(e)}), 500

# PROFILE ENDPOINTS
@app.route('/profile/<user_id>', methods=['GET'])
def get_profile(user_id):
    try:
        profile = profiles_collection.find_one({"user_id": ObjectId(user_id)})
        if profile:
            return jsonify(mongo_to_json(profile))
        return jsonify({"message": "Profile not found"}), 404
    except Exception as e:
        return jsonify({"message": str(e)}), 500

# DASHBOARD ENDPOINTS
@app.route('/dashboard/<user_id>', methods=['GET'])
def get_dashboard(user_id):
    try:
        user_oid = ObjectId(user_id)
        tasks = list(tasks_collection.find({"user_id": user_oid}))
        habits = list(habits_collection.find({"user_id": user_oid}))
        roadmaps = list(user_roadmaps_collection.find({"user_id": user_oid}))
        
        dashboard_data = {
            "tasks": mongo_to_json(tasks),
            "habits": mongo_to_json(habits),
            "roadmaps": mongo_to_json(roadmaps)
        }
        return jsonify(dashboard_data)
    except Exception as e:
        return jsonify({"message": str(e)}), 500

# COMMUNITY ENDPOINTS
@app.route('/community/posts', methods=['GET'])
def get_posts():
    try:
        all_posts = list(posts_collection.find().sort("created_at", -1))
        return jsonify(mongo_to_json(all_posts))
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@app.route('/community/posts', methods=['POST'])
def create_post():
    try:
        data = request.get_json()
        post_data = {
            "user_id": ObjectId(data.get('user_id')),
            "content": data.get('content'),
            "likes": 0,
            "created_at": datetime.datetime.utcnow()
        }
        posts_collection.insert_one(post_data)
        return jsonify({"message": "Post created!"}), 201
    except Exception as e:
        return jsonify({"message": str(e)}), 500

# ROADMAP ENDPOINTS
@app.route('/roadmaps', methods=['GET'])
def get_all_roadmaps():
    try:
        all_roadmaps = list(roadmaps_collection.find())
        return jsonify(mongo_to_json(all_roadmaps))
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@app.route('/roadmaps/user/<user_id>', methods=['GET'])
def get_user_roadmaps(user_id):
    try:
        user_roadmaps = list(user_roadmaps_collection.find({"user_id": ObjectId(user_id)}))
        return jsonify(mongo_to_json(user_roadmaps))
    except Exception as e:
        return jsonify({"message": str(e)}), 500

# HACKATHON ENDPOINTS
@app.route('/hackathons', methods=['GET'])
def get_hackathons():
    try:
        all_hackathons = list(events_collection.find().sort("date", 1))
        return jsonify(mongo_to_json(all_hackathons))
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@app.route('/contact', methods=['POST'])
def handle_contact():
    try:
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        message = data.get('message')

        if not name or not email or not message:
            return jsonify({"message": "All fields are required"}), 400

        contact_entry = {
            "name": name,
            "email": email,
            "message": message,
            "created_at": datetime.datetime.utcnow()
        }
        contact_collection.insert_one(contact_entry)
        
        return jsonify({"message": "Thank you! Your message has been sent successfully."}), 201
    except Exception as e:
        print(f"Error in /contact: {e}")
        return jsonify({"message": "Server error"}), 500

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    app.run(port=port, debug=True)