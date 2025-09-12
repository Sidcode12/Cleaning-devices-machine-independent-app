from flask import Flask, render_template_string, request, redirect, url_for, flash
import subprocess

app = Flask(__name__)
app.secret_key = "supersecretkey"  # needed for flash messages

# HTML template
TEMPLATE = """
<!doctype html>
<title>USB Crypto Erase</title>
<h2>Select a Drive to Encrypt, Erase Keys, and Quick Format</h2>
<form method="POST">
  <label for="drive">Choose a drive:</label>
  <select name="drive" id="drive">
    {% for dev in drives %}
      <option value="{{ dev }}">{{ dev }}</option>
    {% endfor %}
  </select>
  <button type="submit">Erase & Format</button>
</form>
{% with messages = get_flashed_messages() %}
  {% if messages %}
    <ul>
    {% for msg in messages %}
      <li>{{ msg }}</li>
    {% endfor %}
    </ul>
  {% endif %}
{% endwith %}
"""

def list_drives():
    """List available block devices (ignoring loop & rom)."""
    result = subprocess.run(
        ["lsblk", "-ndo", "NAME,TYPE"],
        stdout=subprocess.PIPE,
        text=True
    )
    drives = []
    for line in result.stdout.splitlines():
        name, devtype = line.split()
        if devtype == "disk":
            drives.append(f"/dev/{name}")
    return drives

@app.route("/", methods=["GET", "POST"])
def index():
    if request.method == "POST":
        drive = request.form.get("drive")
        if not drive:
            flash("No drive selected")
            return redirect(url_for("index"))

        try:
            # Run luksFormat with YES + passphrase 1234
            subprocess.run(
                f"echo YES | cryptsetup luksFormat --type luks2 {drive} --batch-mode --key-file=-",
                input="1234\n", text=True, shell=True, check=True
            )

            # Erase headers (crypto erase) with auto-confirm
            subprocess.run(
                f"echo YES | cryptsetup luksErase {drive}",
                shell=True,
                check=True
            )

            # Quick format (FAT32 so Windows can read it)
            subprocess.run(
                ["mkfs.vfat", "-F", "32", drive],
                check=True
            )

            # Eject drive
            subprocess.run(
                ["udisksctl", "power-off", "-b", drive],
                check=True
            )

            flash(f"Drive {drive} encrypted, keys erased, quick formatted (FAT32), and ejected.")
        except subprocess.CalledProcessError as e:
            flash(f"Error processing {drive}: {e}")

        return redirect(url_for("index"))

    return render_template_string(TEMPLATE, drives=list_drives())

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
