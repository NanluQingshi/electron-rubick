<!--
 * @Author: NanluQingshi
 * @Date: 2026-01-30 18:31:14
 * @LastEditors: NanluQingshi
 * @LastEditTime: 2026-01-31 22:36:07
 * @Description: 系统菜单
-->
<template>
  <div :class="[platform, 'detach']">
    <div class="info">
      <img :src="plugInfo.logo" width="" />
      <span>rubick 系统菜单</span>
    </div>
    <div class="handle-container">
      <div class="handle">
        <div class="devtool" title="开发者工具" @click="openDevTool"></div>
      </div>
      <div v-if="platform !== 'darwin'" class="window-handle">
        <div class="minimize" @click="minimize"></div>
        <div class="maximize" @click="maximize"></div>
        <div class="close" @click="close"></div>
      </div>
    </div>
  </div>

  <!-- 实现插件的方式1： webview -->
  <!-- <webview class="webview" src="https://www.baidu.com"></webview> -->

  <!-- 实现插件的方式2： iframe，需要将 index.html 中的 meta 标签给去除 -->
  <!-- <iframe class="webview" src="https://www.baidu.com"></iframe> -->
</template>

<script setup>
import infoIcon from './assets/info.svg'

// 插件信息
const plugInfo = {
  logo: infoIcon
}

// 获取平台信息
const platform = window.electron.process.platform
const ipcRenderer = window.electron.ipcRenderer

// 最小化
const minimize = () => {
  ipcRenderer.send('detach:service', { type: 'minimize' })
}

// 最大化
const maximize = () => {
  ipcRenderer.send('detach:service', { type: 'maximize' })
}

// 关闭
const close = () => {
  ipcRenderer.send('detach:service', { type: 'close' })
}

// 打开开发者工具
const openDevTool = () => {
  ipcRenderer.send('detach:service', { type: 'devtool' })
}
</script>

<style scoped>
html,
body {
  margin: 0;
  padding: 0;
  font-family: system-ui, 'PingFang SC', 'Helvetica Neue', 'Microsoft Yahei', sans-serif;
  user-select: none;
  overflow: hidden;
}

.detach {
  width: 100%;
  height: 40px;
  display: flex;
  align-items: center;
  color: var(--color-text-primary);
}

.detach {
  flex: 1;
  display: flex;
  align-items: center;
  font-size: 18px;
  padding-left: 10px;
  font-weight: 500;
  box-sizing: border-box;
  justify-content: space-between;
}

.detach.darwin {
  padding-left: 80px;
  -webkit-app-region: drag;
}

.detach.win32 {
  -webkit-app-region: drag;
}

.detach img {
  width: 18px;
  height: 18px;
  margin-right: 10px;
}

.detach input {
  background-color: var(--color-body-bg);
  color: var(--color-text-primary);
  width: 360px;
  height: 36px;
  line-height: 36px;
  border-radius: 4px;
  font-size: 14px;
  border: none;
  padding: 0 10px;
  outline: none;
  -webkit-app-region: no-drag;
}

.detach input::-webkit-input-placeholder {
  color: #aaa;
  user-select: none;
}

.detach .info {
  display: flex;
  align-items: center;
}

.handle {
  display: flex;
  -webkit-app-region: no-drag;
}

.handle > div {
  width: 36px;
  height: 36px;
  border-radius: 18px;
  cursor: pointer;
  margin-right: 6px;
}

.handle > div:hover {
  background-color: #dee2e6;
}

.handle .devtool {
  background: center no-repeat url('./assets/tool.svg');
}

.handle-container {
  display: flex;
  align-items: center;
}

.window-handle {
  display: flex;
  align-items: center;
  -webkit-app-region: no-drag;
}

.window-handle > div {
  width: 48px;
  height: 56px;
  cursor: pointer;
}

.window-handle > div:hover {
  background-color: #dee2e6;
}

.window-handle .minimize {
  background: center / 20px no-repeat url('./assets/minimize.svg');
}

.window-handle .maximize {
  background: center / 20px no-repeat url('./assets/maximize.svg');
}

.window-handle .unmaximize {
  background: center / 20px no-repeat url('./assets/unmaximize.svg');
}

.window-handle .close {
  background: center / 20px no-repeat url('./assets/close.svg');
}

.window-handle .close:hover {
  background-color: #e53935 !important;
  background-image: url('./assets/close-hover.svg') !important;
}

.webview {
  width: 100%;
  height: calc(100vh - 40px);
}
</style>
