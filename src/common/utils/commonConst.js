/*
 * @Author: NanluQingshi
 * @Date: 2026-01-31 20:42:31
 * @LastEditors: NanluQingshi
 * @LastEditTime: 2026-01-31 20:42:36
 * @Description:
 */
export default {
  linux() {
    return process.platform === 'linux'
  },
  macOS() {
    return process.platform === 'darwin'
  },
  windows() {
    return process.platform === 'win32'
  },
  production() {
    return process.env.NODE_ENV !== 'development'
  },
  dev() {
    return process.env.NODE_ENV === 'development'
  }
}
