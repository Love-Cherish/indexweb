<template>
  <div id="app">
    <nav class="navbar">
      <div class="navbar-content">
        <h1>{{ appTitle }}</h1>
        <span v-if="showEnvBadge" :class="['env-badge', envClass]">{{ currentEnv }}</span>
      </div>
    </nav>
    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getAppTitle, getEnv, isDev } from '@/utils/env'

const appTitle = getAppTitle()
const currentEnv = getEnv().toUpperCase()
const showEnvBadge = isDev() || getEnv() === 'sit' || getEnv() === 'uat'

const envClass = computed(() => {
  const env = getEnv()
  return `env-${env}`
})
</script>

<style scoped>
#app {
  min-height: 100vh;
}

.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.navbar-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 12px;
}

.navbar h1 {
  margin: 0;
  font-size: 24px;
}

.env-badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
  background: rgba(255, 255, 255, 0.2);
}

.env-development {
  background: #52c41a;
}

.env-sit {
  background: #faad14;
}

.env-uat {
  background: #1890ff;
}

.env-production {
  background: #f5222d;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}
</style>
