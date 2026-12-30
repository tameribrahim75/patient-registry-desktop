const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

const APP_INDEX = path.join(__dirname, 'app', 'index.html');
const APP_URL = pathToFileURL(APP_INDEX).href;

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 800,
    minWidth: 380,
    minHeight: 520,
    backgroundColor: '#f4f6f9',
    title: 'سجل المرضى',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  win.loadFile(APP_INDEX);

  // links that leave the app open in the real browser, never inside the window
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//i.test(url)) shell.openExternal(url);   // https only, never file:// or custom schemes
    return { action: 'deny' };
  });
  // Only the app's own page may load in this window. Any other file:// URL used
  // to be allowed, so a dropped HTML file could read the page and the device.
  win.webContents.on('will-navigate', (e, url) => {
    if (url === APP_URL) return;
    e.preventDefault();
    if (/^https:\/\//i.test(url)) shell.openExternal(url);
  });
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
