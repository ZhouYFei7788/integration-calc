<template>
  <div class="page">
    <nav class="navbar glass">
      <div class="container">
        <div class="nav-content">
          <router-link to="/" class="back-link">← 返回首页</router-link>
          <h1 class="page-title gradient-text">🔢 数学计算</h1>
        </div>
      </div>
    </nav>

    <div class="container">
      <div class="page-content">
        <div class="tools-list">
          <div
            v-for="tool in tools"
            :key="tool.id"
            class="tool-item card-glass"
            @click="selectTool(tool.id)"
            :class="{ active: selectedTool === tool.id }"
          >
            <div class="tool-item-icon">{{ tool.icon }}</div>
            <div class="tool-item-info">
              <h3>{{ tool.name }}</h3>
              <p>{{ tool.description }}</p>
            </div>
          </div>
        </div>

        <div class="tool-workspace card-glass">
          <component :is="currentToolComponent" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, defineAsyncComponent } from 'vue'

const selectedTool = ref('calculator')

const tools = [
  { id: 'calculator', name: '科学计算器', icon: '🧮', description: '基础和科学计算功能' },
  { id: 'unit', name: '单位转换', icon: '📏', description: '长度、重量、温度等单位转换' },
  { id: 'equation', name: '方程求解', icon: '📐', description: '一元二次方程求解' },
  { id: 'percentage', name: '百分比计算', icon: '📊', description: '百分比、折扣计算' },
  { id: 'average', name: '平均值计算', icon: '📈', description: '平均数、中位数、众数' }
]

const currentToolComponent = computed(() => {
  return defineAsyncComponent(() => 
    import(`../components/math/${selectedTool.value}.vue`)
  )
})

const selectTool = (toolId: string) => {
  selectedTool.value = toolId
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: var(--bg-primary);
}

.navbar {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--border-primary);
}

.nav-content {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.back-link {
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 500;
  transition: color var(--transition-base);
}

.back-link:hover {
  color: var(--color-primary);
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
}

.page-content {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: var(--spacing-lg);
  padding: var(--spacing-xl) 0;
  min-height: calc(100vh - 80px);
}

.tools-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.tool-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  cursor: pointer;
  transition: all var(--transition-base);
}

.tool-item:hover {
  transform: translateX(4px);
}

.tool-item.active {
  border-color: var(--color-primary);
  background: hsla(250, 84%, 54%, 0.1);
}

.tool-item-icon {
  font-size: 2rem;
}

.tool-item-info h3 {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: var(--spacing-xs);
}

.tool-item-info p {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin: 0;
}

.tool-workspace {
  padding: var(--spacing-xl);
  min-height: 500px;
}

@media (max-width: 768px) {
  .page-content {
    grid-template-columns: 1fr;
  }

  .tools-list {
    flex-direction: row;
    overflow-x: auto;
  }

  .tool-item {
    flex-direction: column;
    min-width: 150px;
    text-align: center;
  }
}
</style>
