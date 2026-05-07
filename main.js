const { app, BrowserWindow, Tray, Menu } = require('electron');
const path = require('path');

let win;
let tray;

function createWindow() {
  win = new BrowserWindow({
    width: 480,
    height: 620,
    resizable: false,
    title: '番茄钟',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  win.loadFile('pomodoro.html');

  // Minimize to tray instead of closing
  win.on('close', (e) => {
    if (!app.isQuitting) {
      e.preventDefault();
      win.hide();
    }
  });
}

app.whenReady().then(() => {
  createWindow();

  // System tray
  tray = new Tray(path.join(__dirname, 'icon.png')); // 可选图标
  const contextMenu = Menu.buildFromTemplate([
    { label: '显示番茄钟', click: () => win.show() },
    { type: 'separator' },
    { label: '退出', click: () => { app.isQuitting = true; app.quit(); } },
  ]);
  tray.setToolTip('番茄钟');
  tray.setContextMenu(contextMenu);
  tray.on('double-click', () => win.show());

  app.on('activate', () => win.show());
});

app.on('before-quit', () => { app.isQuitting = true; });
