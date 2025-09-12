#!/usr/bin/env python3
import os
import json
import threading
import subprocess
from flask import Flask, render_template, jsonify, send_file, url_for
from sanitize_core import NISTSanitizer   # keep your class in sanitize_core.py

app = Flask(__name__)
jobs = {}  # session_id -> sanitizer object

def list_drives():
    """Return all block devices with details"""
    try:
        result = subprocess.run(
            ["lsblk", "-J", "-o", "NAME,SIZE,MODEL,SERIAL,TYPE,MOUNTPOINT"],
            capture_output=True, text=True, check=True
        )
        data = json.loads(result.stdout)
        devices = []

        for dev in data.get("blockdevices", []):
            devices.append({
                "name": f"/dev/{dev['name']}",
                "size": dev.get("size", "UNKNOWN"),
                "model": dev.get("model", "UNKNOWN"),
                "serial": dev.get("serial", "UNKNOWN"),
                "type": dev.get("type", "UNKNOWN"),
                "mountpoint": dev.get("mountpoint", "")
            })

            # Include partitions or child devices
            for child in dev.get("children", []):
                devices.append({
                    "name": f"/dev/{child['name']}",
                    "size": child.get("size", "UNKNOWN"),
                    "model": child.get("model", dev.get("model", "UNKNOWN")),
                    "serial": child.get("serial", dev.get("serial", "UNKNOWN")),
                    "type": child.get("type", "UNKNOWN"),
                    "mountpoint": child.get("mountpoint", "")
                })

        return devices
    except Exception as e:
        return [{"error": str(e)}]

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/drives")
def drives():
    return jsonify(list_drives())

@app.route("/start/<path:device>", methods=["POST"])
def start(device):
    if not device.startswith("/dev/"):
        device = "/" + device.lstrip("/")   # normalize
    sanitizer = NISTSanitizer(device, asset_tag="AUTO", data_classification="INTERNAL")
    jobs[sanitizer.session_id] = sanitizer

    thread = threading.Thread(target=sanitizer.run_full_sanitization, daemon=True)
    thread.start()

    return jsonify({"session_id": sanitizer.session_id})

@app.route("/status/<session_id>")
def status(session_id):
    sanitizer = jobs.get(session_id)
    if not sanitizer:
        return jsonify({"error": "Invalid session"}), 404

    status_data = dict(sanitizer.audit_data)  # copy so we don't mutate live data
    status_data["certificate_url"] = url_for("certificate", session_id=session_id, _external=True)
    status_data["audit_url"] = url_for("audit", session_id=session_id, _external=True)

    return jsonify(status_data)

@app.route("/certificate/<session_id>")
def certificate(session_id):
    sanitizer = jobs.get(session_id)
    if not sanitizer:
        return "Not found", 404

    return send_file(
        sanitizer.cert_file,
        as_attachment=True,
        download_name=f"CERT-{session_id}.json",
        mimetype="application/json"
    )

@app.route("/audit/<session_id>")
def audit(session_id):
    sanitizer = jobs.get(session_id)
    if not sanitizer:
        return "Not found", 404

    return send_file(
        sanitizer.json_file,
        as_attachment=True,
        download_name=f"AUDIT-{session_id}.json",
        mimetype="application/json"
    )

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

