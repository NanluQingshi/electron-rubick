import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// 发布消息到主线程
const ipcSend = (type, data) => {
  ipcRenderer.send('msg-trigger', {
    type,
    data
  })
}

// 定义 rubick 的 openAPI
const rubickAPI = {
  showNotification(body, clickFeatureCode) {
    ipcSend('showNotification', { body, clickFeatureCode })
  }
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('rubickAPI', rubickAPI)
  } catch (error) {
    console.error(error)
  }
} else {
  window.electron = electronAPI
  window.rubickAPI = rubickAPI
}
