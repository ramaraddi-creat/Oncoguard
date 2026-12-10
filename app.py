from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "online",
        "message": "ONCOGUARD AI backend is running"
    })


@app.route("/api/analyze", methods=["POST"])
def analyze():
    data = request.get_json()

    if not data:
        return jsonify({
            "success": False,
            "message": "No sensor data received"
        }), 400

    try:
        sensor1 = float(data.get("sensor1", 0))
        sensor2 = float(data.get("sensor2", 0))
        sensor3 = float(data.get("sensor3", 0))
    except (ValueError, TypeError):
        return jsonify({
            "success": False,
            "message": "Invalid sensor values"
        }), 400

    average = (sensor1 + sensor2 + sensor3) / 3

    if average < 0.70:
        risk = "Lower Prototype Range"
        description = "Sensor values are currently within the lower prototype range."

    elif average < 1.40:
        risk = "Intermediate Prototype Range"
        description = "Sensor values are currently within the intermediate prototype range."

    else:
        risk = "Higher Prototype Range"
        description = "Sensor values are currently within the higher prototype range."

    return jsonify({
        "success": True,
        "sensor1": sensor1,
        "sensor2": sensor2,
        "sensor3": sensor3,
        "average": round(average, 2),
        "risk": risk,
        "description": description,
        "disclaimer": "This is an academic research prototype and not a medical diagnosis."
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)