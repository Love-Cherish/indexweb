<template>
  <div class="user-list">
    <div class="header">
      <h2>用户列表</h2>
      <button @click="goToCreate" class="btn btn-primary">新增用户</button>
    </div>

    <div v-if="loading" class="loading">加载中...</div>

    <table v-else class="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>姓名</th>
          <th>邮箱</th>
          <th>电话</th>
          <th>创建时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.username }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.phone }}</td>
          <td>{{ formatDate(user.createTime) }}</td>
          <td>
            <button @click="goToEdit(user.id)" class="btn btn-sm btn-edit">编辑</button>
            <button @click="handleDelete(user.id, user.name)" class="btn btn-sm btn-delete">删除</button>
          </td>
        </tr>
        <tr v-if="users.length === 0">
          <td colspan="6" class="empty">暂无数据</td>
        </tr>
      </tbody>
    </table>

    <div v-if="total > 0" class="pagination">
      <span>共 {{ total }} 条记录</span>
    </div>
  </div>
</template><script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/userStore'
import { storeToRefs } from 'pinia'
import { formatDate, showMessage } from '@/utils/helpers'
import { isDev, isSIT, isUAT } from '@/utils/env'

const router = useRouter()
const userStore = useUserStore()

const { users, loading, total } = storeToRefs(userStore)

onMounted(() => {
  console.log('=== UserList 组件已挂载 ===')

  // SIT/UAT 环境可以加载一些测试数据
  if (isSIT() || isUAT()) {
    console.log('🧪 测试环境 - 可以加载测试数据')
    // 可以在这里添加测试数据的逻辑
  }

  loadUsers()
})

async function loadUsers() {
  try {
    await userStore.fetchUsers()
    console.log('数据加载完成')
    console.log('users.value:', users.value)
    console.log('users.value.length:', users.value.length)
  } catch (error) {
    console.error('加载失败:', error)
    showMessage('加载用户列表失败', 'error')
  }
}

function goToCreate() {
  router.push('/users/create')
}

function goToEdit(id) {
  router.push(`/users/edit/${id}`)
}

async function handleDelete(id, name) {
  if (!confirm(`确定要删除用户 "${name}" 吗？`)) {
    return
  }

  try {
    await userStore.deleteUser(id)
    showMessage('删除成功', 'success')
  } catch (error) {
    showMessage('删除失败', 'error')
  }
}
</script>



<style scoped>
.user-list {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.header h2 {
  margin: 0;
  color: #333;
}

.table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 16px;
}

.table thead {
  background: #f5f5f5;
}

.table th,
.table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e8e8e8;
}

.table th {
  font-weight: 600;
  color: #333;
}

.table tbody tr:hover {
  background: #fafafa;
}

.empty {
  text-align: center;
  color: #999;
  padding: 40px !important;
}

.loading {
  text-align: center;
  padding: 40px;
  color: #666;
}

.pagination {
  margin-top: 16px;
  text-align: right;
  color: #666;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover {
  background: #5568d3;
}

.btn-sm {
  padding: 4px 12px;
  font-size: 12px;
  margin-right: 8px;
}

.btn-edit {
  background: #1890ff;
  color: white;
}

.btn-edit:hover {
  background: #40a9ff;
}

.btn-delete {
  background: #ff4d4f;
  color: white;
}

.btn-delete:hover {
  background: #ff7875;
}
</style>
