from flask import Flask, jsonify, request, render_template
from flask_cors import CORS
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

# Sample in-memory data for demonstration
SAMPLE_ITEMS = [
    {
        "id": 1,
        "name": "Bananas",
        "category": "Fruit",
        "best_by": (datetime.utcnow() + timedelta(days=3)).isoformat(),
        "storage_tip": "Keep at room temperature until ripe, then refrigerate to extend life."
    },
    {
        "id": 2,
        "name": "Milk",
        "category": "Dairy",
        "best_by": (datetime.utcnow() + timedelta(days=5)).isoformat(),
        "storage_tip": "Store in the coldest part of the fridge, not the door."
    },
    {
        "id": 3,
        "name": "Lettuce",
        "category": "Vegetable",
        "best_by": (datetime.utcnow() + timedelta(days=4)).isoformat(),
        "storage_tip": "Wrap in paper towel and keep in a sealed container in the fridge."
    }
]

# --- Simple in-memory community/chat storage ---
COMMUNITY_ROOMS = {}
NEXT_ROOM_ID = 1


@app.route('/', methods=["GET"])
def index():
    """Serve the static single-page site converted from React."""
    return render_template('index.html')

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})


@app.route("/api/items", methods=["GET"])
def get_items():
    """Return sample food items. Frontend can call /api/items."""
    return jsonify(SAMPLE_ITEMS)


@app.route("/api/items/<int:item_id>", methods=["GET"])
def get_item(item_id: int):
    item = next((i for i in SAMPLE_ITEMS if i["id"] == item_id), None)
    if not item:
        return jsonify({"error": "not found"}), 404
    return jsonify(item)


@app.route("/api/feedback", methods=["POST"])
def post_feedback():
    data = request.get_json(silent=True) or {}
    # In a real app you'd validate and persist this
    return jsonify({"received": True, "data": data}), 201


# Community endpoints: create/join rooms and send/receive messages
@app.route('/api/community/rooms', methods=['POST'])
def create_room():
    """Create a room for exactly two members. Body: {"members": [email1, email2]}"""
    global NEXT_ROOM_ID
    payload = request.get_json(silent=True) or {}
    members = payload.get('members') or []
    if not isinstance(members, list) or len(members) != 2:
        return jsonify({'error': 'members must be a list of two emails'}), 400
    # normalize
    members = [m.strip().lower() for m in members]
    # check if room exists (members unordered)
    for r in COMMUNITY_ROOMS.values():
        if set(r['members']) == set(members):
            return jsonify(r), 200
    room = {
        'id': NEXT_ROOM_ID,
        'members': members,
        'messages': []
    }
    COMMUNITY_ROOMS[NEXT_ROOM_ID] = room
    NEXT_ROOM_ID += 1
    return jsonify(room), 201


@app.route('/api/community/rooms', methods=['GET'])
def list_rooms():
    """List rooms for a given email: /api/community/rooms?email=alice@example.com"""
    email = (request.args.get('email') or '').strip().lower()
    if not email:
        # return all rooms (for debugging)
        return jsonify(list(COMMUNITY_ROOMS.values()))
    matches = [r for r in COMMUNITY_ROOMS.values() if email in r['members']]
    return jsonify(matches)


@app.route('/api/community/rooms/<int:room_id>/messages', methods=['GET'])
def get_room_messages(room_id: int):
    room = COMMUNITY_ROOMS.get(room_id)
    if not room:
        return jsonify({'error': 'room not found'}), 404
    return jsonify(room['messages'])


@app.route('/api/community/rooms/<int:room_id>/messages', methods=['POST'])
def post_room_message(room_id: int):
    room = COMMUNITY_ROOMS.get(room_id)
    if not room:
        return jsonify({'error': 'room not found'}), 404
    data = request.get_json(silent=True) or {}
    sender = (data.get('from') or '').strip().lower()
    text = (data.get('text') or '').strip()
    if not sender or not text:
        return jsonify({'error': 'from and text are required'}), 400
    if sender not in room['members']:
        return jsonify({'error': 'sender not a member of room'}), 403
    msg = {'from': sender, 'text': text, 'ts': datetime.utcnow().isoformat()}
    room['messages'].append(msg)
    return jsonify(msg), 201


if __name__ == "__main__":
    # For local development. Use a WSGI server for production.
    app.run(host="0.0.0.0", port=5000, debug=True)



