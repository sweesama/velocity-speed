import type { AppLanguage } from '../types'

export const APK_VERSION = 'v1.0.1'
export const APK_SIZE_LABEL = '7.5 MB'
export const APK_SHA256 =
  '1bdb1fb6ea07356fd54493d9335f9d88a4ddd9a8cf711a340706141b42e5e8fd'

export const APK_CLOUDFLARE_PATH = '/downloads/Velocity-Android.apk'
export const APK_CLOUDFLARE_FULL_URL =
  'https://velocitygps.dev/downloads/Velocity-Android.apk'

export const APK_LANZOU_URL = 'https://wwbui.lanzouv.com/ieztl4khd3ib'
export const APK_LANZOU_PWD = 'ewmu'

export function getApkDownloadUrl(lang: AppLanguage): string {
  return lang === 'zh' ? APK_LANZOU_URL : APK_CLOUDFLARE_PATH
}

export function getApkCopyText(lang: AppLanguage): string {
  return lang === 'zh'
    ? `${APK_LANZOU_URL} 提取码：${APK_LANZOU_PWD}`
    : APK_CLOUDFLARE_FULL_URL
}
