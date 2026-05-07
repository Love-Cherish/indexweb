import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './assets/styles/main.css'
import { isDev, isProd, envConfig } from '@/utils/env'

// 开发环境启用调试日志
if (isDev()) {
    console.log('🔧 调试模式已启用')
    console.log('环境配置:', envConfig)
}

// 生产环境启用性能监控
if (isProd()) {
    console.log('📊 生产环境 - 启用性能监控')
    // 这里可以初始化性能监控工具
    // 例如: initPerformanceMonitor()
}

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.mount('#app')
