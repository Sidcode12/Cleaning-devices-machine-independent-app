from flask import Flask, render_template, request, jsonify
import subprocess
import platform
import os
import shutil

app = Flask(__name__)

# ---------------- DRIVE LISTING ----------------
@app.route("/get-drives", methods=["GET"])
def get_drives():
    system = platform.system().lower()
    drives = []

    try:
        if system == "windows":
            cmd = 'powershell "Get-PhysicalDisk | Select FriendlyName, Size, DeviceId"'
            result = subprocess.check_output(cmd, shell=True, text=True)
            lines = result.strip().split("\n")[2:]  # skip headers
            for line in lines:
                parts = line.strip().split()
                if parts:
                    drives.append({
                        "name": parts[0],
                        "size": parts[1] if len(parts) > 1 else "Unknown",
                        "deviceId": parts[2] if len(parts) > 2 else ""
                    })

        elif system == "linux":
            result = subprocess.check_output("lsblk -o NAME,SIZE,MODEL", shell=True, text=True)
            lines = result.strip().split("\n")[1:]  # skip header
            for line in lines:
                parts = line.strip().split()
                if parts:
                    drives.append({
                        "name": parts[0],
                        "size": parts[1],
                        "model": " ".join(parts[2:])
                    })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

    return jsonify(drives)


# ---------------- ATA SECURE ERASE ----------------
@app.route("/secure-erase", methods=["POST"])
def secure_erase():
    data = request.json
    drive = data.get("drive")
    system = platform.system().lower()

    # 🚨 Block system drive
    if system == "windows" and "c" in drive.lower():
        return jsonify({"success": False, "error": "Refusing to erase system drive (C:)"})
    if system == "linux" and drive == "sda":
        return jsonify({"success": False, "error": "Refusing to erase system drive (/dev/sda)"})

    password = "tempPass123"
    try:
        subprocess.check_call(f"hdparm --user-master u --security-set-pass {password} {drive}", shell=True)
        subprocess.check_call(f"hdparm --user-master u --security-erase {password} {drive}", shell=True)
        return jsonify({"success": True})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)})


# ---------------- BASIC DRIVE WIPE ----------------
@app.route("/wipe-drive", methods=["POST"])
def wipe_drive():
    data = request.json
    drive = data.get("drive")
    system = platform.system().lower()

    try:
        if system == "windows":
            subprocess.check_call(f"cipher /w:{drive}", shell=True)
        elif system == "linux":
            subprocess.check_call(f"sudo dd if=/dev/zero of=/dev/{drive} bs=1M status=progress", shell=True)
        else:
            return jsonify({"success": False, "error": "Unsupported OS"})
        return jsonify({"success": True})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)})


# ---------------- WIPE FOLDER ----------------
@app.route("/wipe-folder", methods=["POST"])
def wipe_folder():
    data = request.json
    folder_path = data.get("folder")

    if not folder_path or not os.path.exists(folder_path):
        return jsonify({"success": False, "error": "Invalid path"})

    try:
        for root, _, files in os.walk(folder_path):
            for f in files:
                file_path = os.path.join(root, f)
                try:
                    size = os.path.getsize(file_path)
                    with open(file_path, "wb") as file:
                        file.write(os.urandom(size))
                except:
                    pass
        shutil.rmtree(folder_path)
        return jsonify({"success": True})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)})


# ---------------- UI ROUTE ----------------
@app.route("/")
def index():
    return render_template("index.html")


if __name__ == "__main__":
    app.run(debug=True)
