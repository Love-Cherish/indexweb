import { defineStore } from 'pinia'
import { ref } from 'vue'
import { userApi } from '@/api/user'

export const useUserStore = defineStore('user', () => {
  const users = ref([])
  const loading = ref(false)
  const total = ref(0)

  async function fetchUsers(params = {}) {
    console.log('[Store] fetchUsers 被调用')
    console.log('[Store] 请求参数:', params)
    console.log('[Store] 设置 loading = true')
    loading.value = true

    try {
      console.log('[Store] 调用 userApi.getList...')
      const result = await userApi.getList(params)

      console.log('\n[Store] ✅ API 返回成功')
      console.log('[Store] 完整返回数据:', result)
      console.log('[Store] result.data:', result.data)
      console.log('[Store] result.data 类型:', typeof result.data)
      console.log('[Store] result.data 长度:', result.data?.length)
      console.log('[Store] result.total:', result.total)

      users.value = result.data || []
      total.value = result.total || 0

      console.log('\n[Store] 📝 更新 Store 后:')
      console.log('[Store] users.value:', users.value)
      console.log('[Store] users.value.length:', users.value.length)
      console.log('[Store] total.value:', total.value)

      return result
    } catch (error) {
      console.error('\n[Store] ❌ fetchUsers 失败:', error)
      console.error('[Store] 错误详情:', error.message)
      throw error
    } finally {
      console.log('[Store] 设置 loading = false')
      loading.value = false
    }
  }


  async function fetchUserById(id) {
    try {
      const result = await userApi.getById(id)
      return result.data
    } catch (error) {
      console.error('获取用户详情失败:', error)
      throw error
    }
  }

  async function createUser(userData) {
    try {
      const result = await userApi.create(userData)
      await fetchUsers()
      return result
    } catch (error) {
      console.error('创建用户失败:', error)
      throw error
    }
  }

  async function updateUser(id, userData) {
    try {
      const result = await userApi.update(id, userData)
      await fetchUsers()
      return result
    } catch (error) {
      console.error('更新用户失败:', error)
      throw error
    }
  }

  async function deleteUser(id) {
    try {
      await userApi.delete(id)
      await fetchUsers()
    } catch (error) {
      console.error('删除用户失败:', error)
      throw error
    }
  }

  return {
    users,
    loading,
    total,
    fetchUsers,
    fetchUserById,
    createUser,
    updateUser,
    deleteUser
  }
})
