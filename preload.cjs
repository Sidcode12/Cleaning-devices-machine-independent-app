const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  // Drives
  getDrives: () => ipcRenderer.invoke("get-drives"),
  wipeDrive: (drive) => ipcRenderer.invoke("wipe-drive", drive),

  // Folders
  getFolders: (path) => ipcRenderer.invoke("get-folders", path),
  wipeFolder: (folderPath) => ipcRenderer.invoke("wipe-folder", folderPath),
  selectFolder: () => ipcRenderer.invoke("select-folder"),
});
