const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("winAPI", {
  control: (cmd) => ipcRenderer.send("window-control", cmd)
});
