import request from './request'

export const userApi = {
  getList(params) {
    console.log('[API] 调用 getList, 参数:', params)
    console.log('[API] 请求 URL: /users')
    return request.get('/users', { params })
        .then(result => {
          console.log('[API] ✅ getList 成功返回')
          console.log('[API] 返回数据:', result)
          return result
        })
        .catch(error => {
          console.error('[API] ❌ getList 失败:', error.message)
          throw error
        })
  },

  getById(id) {
    return request.get(`/users/${id}`)
  },

  create(data) {
    return request.post('/users', data)
  },

  update(id, data) {
    return request.put(`/users/${id}`, data)
  },

  delete(id) {
    return request.delete(`/users/${id}`)
  }
}
