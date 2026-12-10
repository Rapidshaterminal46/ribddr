// free signals: https://194-242-56-10.sslip.io/m/gh
// Coda News 的取用方式由构建决定：桌面内置模式打包 @coda/news；线上 Web 与独立 App 替换为 newsUnavailable.ts（见 vite.config.ts）。
export function loadNewsModule() {
  return import("@coda/news");
}
