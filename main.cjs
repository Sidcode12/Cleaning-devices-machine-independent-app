const { app, BrowserWindow, ipcMain } = require("electron");
const { exec, execSync } = require("child_process");
const path = require("path");
const os = require("os");
const fs = require("fs");
const rimraf = require("rimraf"); // safer recursive deletion
const { dialog } = require("electron");

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (process.env.NODE_ENV === "development") {
    const pollServer = () => {
      require("http")
        .get("http://localhost:5173", () => {
          mainWindow.loadURL("http://localhost:5173");
          mainWindow.webContents.openDevTools();
        })
        .on("error", () => setTimeout(pollServer, 100));
    };
    pollServer();
  } else {
    mainWindow.loadFile(path.join(__dirname, "dist", "index.html"));
  }
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

// ---------------- IPC HANDLERS ----------------

// Detect drives depending on OS
ipcMain.handle("get-drives", async () => {
  return new Promise((resolve) => {
    if (process.platform === "win32") {
      // Use PowerShell instead of deprecated wmic
      exec('powershell "Get-PhysicalDisk | Select FriendlyName, Size"', (err, stdout) => {
        if (err) return resolve([]);
        const drives = stdout
          .trim()
          .split("\n")
          .slice(2) // skip headers
          .map(line => {
            const parts = line.trim().split(/\s+/);
            return {
              name: parts[0],
              size: parts[1] || "Unknown",
            };
          });
        resolve(drives);
      });
    } else if (process.platform === "linux") {
      exec("lsblk -o NAME,SIZE,MODEL", (err, stdout) => {
        if (err) return resolve([]);
        const lines = stdout.trim().split("\n").slice(1);
        const drives = lines.map((line) => {
          const parts = line.trim().split(/\s+/);
          return {
            name: parts[0],
            size: parts[1],
            model: parts.slice(2).join(" "),
          };
        });
        resolve(drives);
      });
    } else {
      resolve([]);
    }
  });
});


// ---------------- FOLDER LISTING ----------------
ipcMain.handle("get-folders", async (event, folderPath) => {
  return new Promise((resolve) => {
    try {
      const items = fs.readdirSync(folderPath, { withFileTypes: true });
      const folders = items
        .filter((item) => item.isDirectory())
        .map((dir) => ({
          name: dir.name,
          path: path.join(folderPath, dir.name),
        }));
      resolve(folders);
    } catch (err) {
      console.error("Error reading folder:", err);
      resolve([]);
    }
  });
});

// ---------------- WIPE DRIVE ----------------
ipcMain.handle("wipe-drive", async (event, drive) => {
  return new Promise((resolve) => {
    const platform = os.platform();

    if (platform === "win32") {
      exec(`cipher /w:${drive}`, (err) => {
        resolve(!err);
      });
    } else if (platform === "linux") {
      exec(`sudo dd if=/dev/zero of=/dev/${drive} bs=1M status=progress`, (err) => {
        resolve(!err);
      });
    } else if (platform === "android") {
      exec(`adb shell "dd if=/dev/zero of=${drive} bs=1M"`, (err) => {
        resolve(!err);
      });
    } else {
      resolve(false);
    }
  });
});

// ---------------- WIPE FOLDER ----------------
ipcMain.handle("wipe-folder", async (event, folderPath) => {
  return new Promise((resolve) => {
    try {
      if (!fs.existsSync(folderPath)) return resolve(false);

      // Overwrite files before deletion (basic wipe)
      const files = fs.readdirSync(folderPath);
      files.forEach((file) => {
        const fullPath = path.join(folderPath, file);
        if (fs.lstatSync(fullPath).isFile()) {
          try {
            const stats = fs.statSync(fullPath);
            const randomData = Buffer.alloc(stats.size, Math.random() * 255);
            fs.writeFileSync(fullPath, randomData);
          } catch {}
        }
      });

      // Remove folder completely
      rimraf(folderPath, (err) => {
        resolve(!err);
      });
    } catch (err) {
      console.error("Error wiping folder:", err);
      resolve(false);
    }
  });
});

ipcMain.handle("select-folder", async () => {
  const result = await dialog.showOpenDialog({
    properties: ["openDirectory"],
  });

  if (result.canceled || result.filePaths.length === 0) {
    return null;
  }

  return result.filePaths[0];
});