/*
 * @Author: NanluQingshi
 * @Date: 2026-01-30 18:31:14
 * @LastEditors: NanluQingshi
 * @LastEditTime: 2026-01-31 23:16:41
 * @Description:
 */
import { app, shell, BrowserWindow, ipcMain, WebContentsView } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  createWindow()

  function createWindow() {
    // Create the browser window.
    const mainWindow = new BrowserWindow({
      width: 900,
      height: 670,
      show: false,
      // 无边框
      frame: false,
      // 无标题
      titleBarStyle: 'hidden',
      // 设置 macOS 下红绿灯的位置
      trafficLightPosition: { x: 12, y: 21 },
      autoHideMenuBar: true,
      ...(process.platform === 'linux' ? { icon } : {}),
      webPreferences: {
        preload: join(__dirname, '../preload/index.js'),
        sandbox: false,
        webviewTag: true
      }
    })

    // 实现插件的方式3：BrowserView（已被废弃，官方推荐用 WebContentsView）
    const view = new WebContentsView()
    mainWindow.contentView.addChildView(view)

    function updateWebContentsViewBounds() {
      const { width, height } = mainWindow.getBounds()
      // 全屏显示
      view.setBounds({ x: 0, y: 40, width, height })
    }

    // 初始设置边界
    updateWebContentsViewBounds()

    // 监听窗口大小变化
    mainWindow.on('resize', updateWebContentsViewBounds)

    // 加载 url
    view.webContents.loadURL('https://juejin.cn')

    mainWindow.on('ready-to-show', () => {
      mainWindow.show()
    })

    mainWindow.webContents.setWindowOpenHandler((details) => {
      shell.openExternal(details.url)
      return { action: 'deny' }
    })

    // HMR for renderer base on electron-vite cli.
    // Load the remote URL for development or the local html file for production.
    if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
      mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
    } else {
      mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
    }

    const operation = {
      minimize: () => {
        mainWindow.focus()
        mainWindow.minimize()
      },
      maximize: () => {
        mainWindow.isMaximized() ? mainWindow.unmaximize() : mainWindow.maximize()
      },
      close: () => {
        mainWindow.close()
      },
      devtool: () => {
        if (mainWindow.isDevToolsOpened()) {
          mainWindow.webContents.closeDevTools()
        } else {
          mainWindow.webContents.openDevTools()
        }
      }
    }

    ipcMain.on('detach:service', async (event, args) => {
      console.log('args', args)
      operation[args.type]()
    })
  }

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
