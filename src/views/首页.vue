<template>
  <div class="home-page">
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="container">
        <div class="nav-content">
          <h1 class="logo">数据中心暖通计算</h1>
          <div class="nav-links">
            <router-link to="/" class="nav-link">首页</router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- 英雄区域 -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h2 class="hero-title">专业的暖通计算工具</h2>
          <p class="hero-subtitle">
            为数据中心提供精准的冷负荷计算、气流组织分析、能效评估等专业工具
          </p>
        </div>
      </div>
    </section>

    <!-- 工具列表 -->
    <section class="tools-section">
      <div class="container">
        <div class="tools-grid">
          <router-link
            v-for="tool in tools"
            :key="tool.path"
            :to="tool.path"
            class="tool-card card"
          >
            <div class="tool-header">
              <h3 class="tool-title">{{ tool.name }}</h3>
              <span class="tool-arrow">→</span>
            </div>
            <p class="tool-description">{{ tool.description }}</p>
            <div class="tool-tags">
              <span
                v-for="tag in tool.tags"
                :key="tag"
                class="tool-tag"
              >
                {{ tag }}
              </span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- 页脚 -->
    <footer class="footer">
      <div class="container">
        <p class="footer-text">© 2025 数据中心暖通计算平台</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Tool {
  name: string
  path: string
  description: string
  tags: string[]
}

const tools = ref<Tool[]>([
  {
    name: '冷负荷计算',
    path: '/冷负荷计算',
    description: '计算数据中心机房冷负荷，包括IT设备、照明、人员等热源',
    tags: ['IT设备', '围护结构', '新风负荷']
  },
  {
    name: '气流组织',
    path: '/气流组织',
    description: '分析机房气流分布，优化送风方案，确保温度均匀性',
    tags: ['送风计算', '温度场', '气流模拟']
  },
  {
    name: '能效分析',
    path: '/能效分析',
    description: '评估数据中心能效指标，计算PUE、COP等关键参数',
    tags: ['PUE', 'COP', '节能优化']
  },
  {
    name: '制冷系统',
    path: '/制冷系统',
    description: '制冷系统设计与选型，包括冷水机组、冷却塔等设备',
    tags: ['设备选型', '管路设计', '水力计算']
  },
  {
    name: '通风设计',
    path: '/通风设计',
    description: '机房通风系统设计，计算风量、风管尺寸和阻力损失',
    tags: ['风量计算', '风管设计', '阻力分析']
  }
])
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* ==================== 导航栏 ==================== */
.navbar {
  border-bottom: 1px solid var(--border-primary);
  padding: var(--spacing-lg) 0;
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.nav-links {
  display: flex;
  gap: var(--spacing-lg);
}

.nav-link {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 0.9375rem;
  transition: color var(--transition-base);
}

.nav-link:hover {
  color: var(--text-primary);
}

/* ==================== 英雄区域 ==================== */
.hero {
  padding: var(--spacing-3xl) 0;
  border-bottom: 1px solid var(--border-primary);
}

.hero-content {
  max-width: 700px;
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 600;
  line-height: 1.2;
  margin-bottom: var(--spacing-md);
  color: var(--text-primary);
}

.hero-subtitle {
  font-size: 1.125rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

/* ==================== 工具区域 ==================== */
.tools-section {
  padding: var(--spacing-3xl) 0;
  flex: 1;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: var(--spacing-lg);
}

.tool-card {
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.tool-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.tool-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
}

.tool-arrow {
  color: var(--text-tertiary);
  font-size: 1.25rem;
  transition: transform var(--transition-base);
}

.tool-card:hover .tool-arrow {
  transform: translateX(4px);
}

.tool-description {
  color: var(--text-secondary);
  font-size: 0.9375rem;
  line-height: 1.6;
}

.tool-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.tool-tag {
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--bg-secondary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-sm);
  font-size: 0.8125rem;
  color: var(--text-tertiary);
}

/* ==================== 页脚 ==================== */
.footer {
  padding: var(--spacing-xl) 0;
  border-top: 1px solid var(--border-primary);
  margin-top: auto;
}

.footer-text {
  text-align: center;
  color: var(--text-tertiary);
  font-size: 0.875rem;
}

/* ==================== 响应式 ==================== */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }

  .tools-grid {
    grid-template-columns: 1fr;
  }
}
</style>
