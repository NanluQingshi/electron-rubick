/*
 * @Author: NanluQingshi
 * @Date: 2026-01-31 17:55:32
 * @LastEditors: NanluQingshi
 * @LastEditTime: 2026-01-31 17:57:15
 * @Description: 获取 macOS 下已安装的应用
 */
import { spawn } from 'child_process'
import plist from 'plist'

export default function getApps(resolve, reject, filterByAppName = false) {
  let resultBuffer = new Buffer.from([])

  const profileInstalledApps = spawn('/usr/sbin/system_profiler', [
    '-xml',
    '-detailLevel',
    'mini',
    'SPApplicationsDataType'
  ])

  profileInstalledApps.stdout.on('data', (chunckBuffer) => {
    resultBuffer = Buffer.concat([resultBuffer, chunckBuffer])
  })

  profileInstalledApps.on('exit', (exitCode) => {
    if (exitCode !== 0) {
      reject([])
      return
    }

    try {
      const [installedApps] = plist.parse(resultBuffer.toString())
      if (!filterByAppName) return resolve(installedApps._items)
      return resolve(
        installedApps._items.filter((apps) => apps._name === filterByAppName).length !== 0
      )
    } catch (err) {
      reject(err)
    }
  })

  profileInstalledApps.on('error', (err) => {
    reject(err)
  })
}
