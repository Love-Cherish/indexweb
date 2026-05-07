import axios from 'axios'
import { isDev, isSIT, isUAT, isProd } from '@/utils/env'

const request = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
    timeout: 5000
})

// 开发环境启用详细日志
if (isDev()) {
    console.log('🔧 API 调试模式已启用')
}

request.interceptors.request.use(
    config => {
        // 开发环境打印请求信息
        if (isDev()) {
            console.log('📤 请求:', config.method.toUpperCase(), config.url)
            console.log('参数:', config.params || config.data)
        }

        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    error => {
        return Promise.reject(error)
    }
)

request.interceptors.response.use(
    response => {
        // 开发环境打印响应信息
        if (isDev()) {
            console.log('📥 响应:', response.config.url, response.data)
        }

        return response.data
    },
    error => {
        // SIT/UAT 环境显示详细错误信息
        if (isSIT() || isUAT()) {
            console.error('❌ API 错误详情:', {
                url: error.config?.url,
                status: error.response?.status,
                data: error.response?.data
            })
        }

        console.error('请求错误:', error.message)
        return Promise.reject(error)
    }
)

export default request
