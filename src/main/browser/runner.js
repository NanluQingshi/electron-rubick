/*
 * @Author: NanluQingshi
 * @Date: 2026-02-03 22:37:58
 * @LastEditors: NanluQingshi
 * @LastEditTime: 2026-02-03 22:48:50
 * @Description:
 */

import { WebContentsView } from 'electron'
import { WINDOW_HEIGHT, WINDOW_PLUGIN_HEIGHT, WINDOW_WIDTH } from '@/main/common/constants/common'

export default () => {
  let view

  const init = (plugin, window) => {
    if (view === null || view === undefined || view.inDetach) {
      createView(plugin, window)
      require('@electron/remote/main').enable(view.webContents)
    }
  }
  const createView = (plugin, window) => {
    const {
      // plugin 的入口 html 路径
      indexPath,
      // plugin 的预加载脚本路径
      preload
    } = plugin
    // 构造 WebContentsView 对象
    view = new WebContentsView({
      webPreferences: {
        webSecurity: false,
        nodeIntegration: true,
        contextIsolation: false,
        // 加载 preload
        preload
      }
    })
    // 挂载 WebContentsView 到 browserWindow 对象上
    window.contentView.addChildView(view)
    // WebContentsView 中加载插件入口 html
    view.webContents.loadURL(indexPath)
    // 监听 dom-ready 事件
    view.webContents.once('dom-ready', () => {
      // 设置 WebContentsView 窗口的尺寸和位置
      view.setBounds({
        x: 0,
        y: WINDOW_HEIGHT,
        width: WINDOW_WIDTH,
        height: WINDOW_PLUGIN_HEIGHT - WINDOW_HEIGHT
      })
    })
  }

  return {
    init
  }
}
