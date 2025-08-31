import React, { useEffect, useState } from "react";

function App() {
  const [drives, setDrives] = useState([]);
  const [folders, setFolders] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Load drives from backend on startup
    if (window.api?.getDrives) {
      window.api.getDrives().then(setDrives).catch(() => setDrives([]));
    }
  }, []);

  // Handle drive wipe
  const handleWipeDrive = async (drive) => {
    if (!window.api?.wipeDrive) return;
    const success = await window.api.wipeDrive(drive);
    setMessage(success ? `Drive ${drive} wiped successfully!` : `❌ Failed to wipe ${drive}`);
  };

  // Handle folder wipe
  const handleWipeFolder = async (folder) => {
    if (!window.api?.wipeFolder) return;
    const success = await window.api.wipeFolder(folder);
    setMessage(success ? `Folder ${folder} wiped successfully!` : `❌ Failed to wipe ${folder}`);
  };

  // Select folder using dialog
  const handleSelectFolder = async () => {
    if (!window.api?.selectFolder) return;
    const folder = await window.api.selectFolder();
    if (folder) setFolders((prev) => [...prev, folder]);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>🔒 Secure Drive & Folder Wiper</h1>

      {/* DRIVE SECTION */}
      <section style={{ marginBottom: "30px" }}>
        <h2 style={{ fontSize: "18px" }}>Available Drives</h2>
        {drives.length === 0 ? (
          <p>No drives detected.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {drives.map((drive, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  marginTop: "6px",
                }}
              >
                <span>
                  {drive.DeviceID || drive.name} ({drive.Model || drive.model || "Unknown"}) —{" "}
                  {drive.Size || drive.size || "Unknown Size"}
                </span>
                <button
                  onClick={() => handleWipeDrive(drive.DeviceID || drive.name)}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "#dc2626",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Wipe Drive
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* FOLDER SECTION */}
      <section>
        <h2 style={{ fontSize: "18px" }}>Folders</h2>
        <button
          onClick={handleSelectFolder}
          style={{
            padding: "8px 14px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginBottom: "10px",
          }}
        >
          Select Folder
        </button>
        {folders.length === 0 ? (
          <p>No folders selected.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {folders.map((folder, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  marginTop: "6px",
                }}
              >
                <span>{folder}</span>
                <button
                  onClick={() => handleWipeFolder(folder)}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "#dc2626",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Wipe Folder
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* MESSAGE SECTION */}
      {message && (
        <div
          style={{
            marginTop: "20px",
            padding: "10px",
            borderRadius: "6px",
            backgroundColor: "#f0fdf4",
            border: "1px solid #4ade80",
            color: "#166534",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}

export default App;
