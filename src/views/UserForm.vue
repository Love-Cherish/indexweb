<template>
  <div class="user-form">
    <h2>{{ isEdit ? '编辑用户' : '新增用户' }}</h2>

    <form @submit.prevent="handleSubmit" class="form">
      <div class="form-item">
        <label for="name">姓名 <span class="required">*</span></label>
        <input
          id="name"
          v-model="formData.name"
          type="text"
          placeholder="请输入姓名"
          required
        />
      </div>

      <div class="form-item">
        <label for="email">邮箱 <span class="required">*</span></label>
        <input
          id="email"
          v-model="formData.email"
          type="email"
          placeholder="请输入邮箱"
          required
        />
        <span v-if="errors.email" class="error">{{ errors.email }}</span>
      </div>

      <div class="form-item">
        <label for="phone">电话 <span class="required">*</span></label>
        <input
          id="phone"
          v-model="formData.phone"
          type="tel"
          placeholder="请输入手机号"
          required
        />
        <span v-if="errors.phone" class="error">{{ errors.phone }}</span>
      </div>

      <div class="form-item">
        <label for="address">地址</label>
        <textarea
          id="address"
          v-model="formData.address"
          placeholder="请输入地址"
          rows="3"
        ></textarea>
      </div>

      <div class="form-actions">
        <button type="button" @click="handleCancel" class="btn btn-cancel">取消</button>
        <button type="submit" :disabled="submitting" class="btn btn-submit">
          {{ submitting ? '提交中...' : '提交' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/userStore'

import { validateEmail, validatePhone, showMessage } from '@/utils/helpers'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const isEdit = computed(() => !!route.params.id)

const formData = reactive({
  name: '',
  email: '',
  phone: '',
  address: ''
})

const errors = reactive({
  email: '',
  phone: ''
})

const submitting = ref(false)

onMounted(async () => {
  if (isEdit.value) {
    try {
      const user = await userStore.fetchUserById(route.params.id)
      Object.assign(formData, user)
    } catch (error) {
      showMessage('获取用户信息失败', 'error')
      router.back()
    }
  }
})

function validate() {
  let isValid = true
  errors.email = ''
  errors.phone = ''

  if (!validateEmail(formData.email)) {
    errors.email = '请输入有效的邮箱地址'
    isValid = false
  }

  if (!validatePhone(formData.phone)) {
    errors.phone = '请输入有效的手机号'
    isValid = false
  }

  return isValid
}

async function handleSubmit() {
  if (!validate()) {
    return
  }

  submitting.value = true

  try {
    if (isEdit.value) {
      await userStore.updateUser(route.params.id, formData)
      showMessage('更新成功', 'success')
    } else {
      await userStore.createUser(formData)
      showMessage('创建成功', 'success')
    }
    router.push('/users')
  } catch (error) {
    showMessage(isEdit.value ? '更新失败' : '创建失败', 'error')
  } finally {
    submitting.value = false
  }
}

function handleCancel() {
  router.back()
}
</script>

<style scoped>
.user-form {
  background: white;
  border-radius: 8px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  margin: 0 auto;
}

.user-form h2 {
  margin: 0 0 24px 0;
  color: #333;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-item label {
  font-weight: 500;
  color: #333;
}

.required {
  color: #ff4d4f;
}

.form-item input,
.form-item textarea {
  padding: 10px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  transition: all 0.3s;
}

.form-item input:focus,
.form-item textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
}

.error {
  color: #ff4d4f;
  font-size: 12px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
}

.btn {
  padding: 10px 24px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.btn-cancel {
  background: #f5f5f5;
  color: #666;
}

.btn-cancel:hover {
  background: #e8e8e8;
}

.btn-submit {
  background: #667eea;
  color: white;
}

.btn-submit:hover:not(:disabled) {
  background: #5568d3;
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
