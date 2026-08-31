from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return "Flask backend is running!"

@app.route("/submit", methods=["POST"])
def submit():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    return jsonify({
        "success": True,
        "message": f"Hello {name}! Your form was successfully processed.",
        "email": email,
        "user_message": message
    })

@app.route("/health")
def health():
    return {"status": "healthy"}, 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)