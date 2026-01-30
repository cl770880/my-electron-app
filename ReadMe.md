// electron的核心模块

// 1.主进程main.js

 const { app, BrowserWindow} = require('electron');
 const path = require('path')

 // 创建创建窗口的函数
  function createWindow() {
    const window = new BrowserWindow({
      width:800,
      height:600,
      webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      preload: path.join(__dirname, preload.js)

    }

    })
    window.loadFile('index.html')
  }

  // 监听app的ready时间
  app.on('ready',() => {
    createWindow();
    if(process.getAllProcesses().length ===0){
      createWindow();
    }

  })

  app.on('window-all-closed', () => {
    if(process.platform !== 'drawin) {
      app.quit();
    }
  })


// 核心模块2:渲染进程index.html
渲染进程就是一个独立的html页面；
<!-- index.html - 渲染进程示例 -->
<!DOCTYPE html>
<html>
<head>
    <title>我的 Electron 应用</title>
</head>
<body>
    <h1>Hello Electron!</h1>
    <button id="btn">点击我</button>
    
    <script>
        // 渲染进程中的 JavaScript
        document.getElementById('btn').addEventListener('click', () => {
            alert('按钮被点击了！');
        });
    </script>
</body>
</html>