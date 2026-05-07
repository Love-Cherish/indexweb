/**
 * 环境配置工具
 */

// 获取当前环境
export const getEnv = () => {
  return import.meta.env.VITE_APP_ENV || 'development'
}

// 判断是否为开发环境
export const isDev = () => {
  return getEnv() === 'development'
}

// 判断是否为 SIT 环境
export const isSIT = () => {
  return getEnv() === 'sit'
}

// 判断是否为 UAT 环境
export const isUAT = () => {
  return getEnv() === 'uat'
}

// 判断是否为生产环境
export const isProd = () => {
  return getEnv() === 'production'
}

// 获取 API 基础地址
export const getApiBaseUrl = () => {
  return import.meta.env.VITE_API_BASE_URL
}

// 获取应用标题
export const getAppTitle = () => {
  return import.meta.env.VITE_APP_TITLE || '用户管理系统'
}

// 根据环境启用调试日志
export const enableDebugLog = () => {
  if (isDev()) {
    console.log('🔧 调试模式已启用')
    console.log('环境配置:', envConfig)
    return true
  }
  return false
}

// 根据环境启用性能监控
export const enablePerformanceMonitor = () => {
  if (isProd()) {
    console.log('📊 生产环境 - 启用性能监控')
    // 这里可以初始化性能监控工具
    // initPerformanceMonitor()
    return true
  }
  return false
}

// 环境配置信息
export const envConfig = {
  env: getEnv(),
  isDev: isDev(),
  isSIT: isSIT(),
  isUAT: isUAT(),
  isProd: isProd(),
  apiBaseUrl: getApiBaseUrl(),
  appTitle: getAppTitle()
}

// 初始化环境配置
console.log('=== 环境配置 ===', envConfig)

// 自动启用调试日志
enableDebugLog()

// 自动启用性能监控
enablePerformanceMonitor()
