// 1.导入app和browserWindowmokuai
const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('path');

// 2.创建一个创建窗口的函数
const createWindow = () => {
    // 创建浏览器窗口
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            nodeIntegration: true,
            preload: path.join(__dirname, 'preload.js')
        }
    })
    // 加载应用的index.html文件
    win.loadFile('index.html')
}
// 3.当electron完成初始化并准备创建浏览器窗口的时候调用创建函数
app.whenReady().then(
    ipcMain.handle('ping', () => 'pong is this best world'),
  createWindow,
  app.on('activate', () => {
      // 在macOS上，当点击dock图标并且没有其他窗口打开时，重新创建一个窗口
      if (BrowserWindow.getAllWindows().length === 0) {
          createWindow();
      }
  })
);

// 4.当所有窗口关闭时退出应用
app.on('window-all-closed', () => {
    // 在macOS上，除非用户用Cmd + Q明确退出，否则绝大部分应用及其菜单栏会保持激活
    if (process.platform !== 'darwin') {
        app.quit();
    }
});



