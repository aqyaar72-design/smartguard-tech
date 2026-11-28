from flask import Flask, render_template, request, jsonify
from pathlib import Path

app = Flask(__name__, static_folder="static", template_folder="templates")

@app.get("/")
def home():
    return render_template("index.html")

@app.get("/health")
def health():
    return jsonify({"status": "ok", "service": "SmartGuard Tech website"})

if __name__ == "__main__":
    # Development server. For production, deploy with a WSGI server.
    app.run(host="127.0.0.1", port=5000, debug=True)
