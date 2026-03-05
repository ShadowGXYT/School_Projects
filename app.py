from datetime import datetime

from flask import Flask, jsonify, render_template, request

app = Flask(__name__)


@app.get("/")
def home() -> str:
    return render_template("index.html")


@app.post("/api/contact")
def contact() -> tuple:
    payload = request.get_json(silent=True) or {}
    name = str(payload.get("name", "")).strip()
    email = str(payload.get("email", "")).strip()
    message = str(payload.get("message", "")).strip()

    if not name or not email or not message:
        return jsonify({"ok": False, "error": "All fields are required."}), 400

    return (
        jsonify(
            {
                "ok": True,
                "reply": f"Thanks, {name}. Message received at {datetime.utcnow().strftime('%H:%M UTC')}."
            }
        ),
        200,
    )


if __name__ == "__main__":
    app.run(debug=True)
