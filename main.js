const { app, BrowserWindow, Menu, ipcMain, shell } = require("electron");
const { spawn } = require("child_process");
const path = require("path");

let mainWindow;
let devServer;

const DEV_PORT = 3000;

function startDevServer() {
  return new Promise((resolve, reject) => {
    devServer = spawn("npx", ["next", "dev", "-p", String(DEV_PORT)], {
      cwd: __dirname,
      stdio: ["pipe", "pipe", "pipe"],
      env: { ...process.env },
    });

    let resolved = false;

    devServer.stdout.on("data", (data) => {
      const output = data.toString();
      console.log("[Next.js]", output.trim());
      if (!resolved && output.includes("http://localhost:" + DEV_PORT)) {
        resolved = true;
        resolve();
      }
    });

    devServer.stderr.on("data", (data) => {
      console.error("[Next.js]", data.toString().trim());
    });

    devServer.on("error", (err) => {
      if (!resolved) reject(err);
    });

    devServer.on("exit", (code) => {
      console.log("[Next.js] exited with code", code);
      if (!resolved) reject(new Error("Dev server exited with code " + code));
    });

    setTimeout(() => {
      if (!resolved) {
        resolved = true;
        resolve();
      }
    }, 15000);
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    title: "Internship Hunter",
    icon: path.join(__dirname, "public", "icon.svg"),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
    titleBarStyle: "hiddenInset",
    show: false,
  });

  const menu = Menu.buildFromTemplate([
    {
      label: "Internship Hunter",
      submenu: [
        { role: "about" },
        { type: "separator" },
        { role: "hide" },
        { role: "hideOthers" },
        { role: "unhide" },
        { type: "separator" },
        { role: "quit" },
      ],
    },
    {
      label: "Edit",
      submenu: [
        { role: "undo" },
        { role: "redo" },
        { type: "separator" },
        { role: "cut" },
        { role: "copy" },
        { role: "paste" },
        { role: "selectAll" },
      ],
    },
    {
      label: "View",
      submenu: [
        { role: "reload" },
        { role: "forceReload" },
        { role: "toggleDevTools" },
        { type: "separator" },
        { role: "resetZoom" },
        { role: "zoomIn" },
        { role: "zoomOut" },
        { type: "separator" },
        { role: "togglefullscreen" },
      ],
    },
    {
      label: "Window",
      submenu: [
        { role: "minimize" },
        { role: "close" },
      ],
    },
  ]);

  Menu.setApplicationMenu(menu);

  mainWindow.loadURL(`http://localhost:${DEV_PORT}`);

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

ipcMain.handle("open-external", async (_event, url) => {
  if (typeof url === "string") { await shell.openExternal(url); }
});
ipcMain.handle("get-app-version", () => app.getVersion());
ipcMain.on("minimize-window", () => mainWindow?.minimize());
ipcMain.on("maximize-window", () => { if (mainWindow?.isMaximized()) mainWindow.unmaximize(); else mainWindow?.maximize(); });
ipcMain.on("close-window", () => mainWindow?.close());

app.whenReady().then(async () => {
  try {
    await startDevServer();
    createWindow();
  } catch (err) {
    console.error("Failed to start:", err);
    app.quit();
  }
});

app.on("window-all-closed", () => {
  if (devServer) {
    devServer.kill();
  }
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (mainWindow === null) {
    createWindow();
  }
});

app.on("before-quit", () => {
  if (devServer) {
    devServer.kill();
  }
});
