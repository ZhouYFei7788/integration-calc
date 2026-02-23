<template>
  <div class="tool-page">
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="container">
        <div class="nav-content">
          <router-link to="/" class="back-link">← 返回</router-link>
          <h1 class="page-title">冷负荷计算</h1>
        </div>
      </div>
    </nav>

    <div class="container">
      <div class="page-layout">
        <!-- 侧边栏 -->
        <aside class="sidebar">
          <div class="sidebar-section">
            <h3 class="sidebar-title">计算类型</h3>
            <div class="calc-types">
              <button
                v-for="type in calcTypes"
                :key="type.id"
                class="calc-type-btn"
                :class="{ active: selectedType === type.id }"
                @click="selectedType = type.id"
              >
                {{ type.name }}
              </button>
            </div>
          </div>

          <div class="sidebar-section">
            <h4 class="sidebar-subtitle">参考值</h4>
            <div class="ref-list">
              <div class="ref-item">
                <span class="ref-label">IT设备功耗系数</span>
                <span class="ref-value">0.8-1.0</span>
              </div>
              <div class="ref-item">
                <span class="ref-label">照明功率密度</span>
                <span class="ref-value">10-15 W/m²</span>
              </div>
              <div class="ref-item">
                <span class="ref-label">人员散热</span>
                <span class="ref-value">100-120 W/人</span>
              </div>
            </div>
          </div>
        </aside>

        <!-- 主内容区 -->
        <main class="main-content">
          <!-- IT设备负荷计算 -->
          <div v-if="selectedType === 'it'" class="calc-section">
            <div class="section-header">
              <h2 class="section-title">IT设备冷负荷计算</h2>
              <p class="section-desc">计算数据中心IT设备产生的热负荷</p>
            </div>

            <div class="input-grid">
              <div class="input-group">
                <label class="input-label">
                  <span class="label-text">IT设备总功率 (kW)</span>
                  <span class="label-hint">服务器、存储、网络设备总功率</span>
                </label>
                <input
                  v-model.number="itPower"
                  type="number"
                  class="input"
                  placeholder="500"
                  min="0"
                  step="10"
                />
              </div>

              <div class="input-group">
                <label class="input-label">
                  <span class="label-text">功耗系数</span>
                  <span class="label-hint">实际功耗与额定功耗的比值</span>
                </label>
                <input
                  v-model.number="powerFactor"
                  type="number"
                  class="input"
                  placeholder="0.85"
                  min="0"
                  max="1"
                  step="0.05"
                />
              </div>

              <div class="input-group">
                <label class="input-label">
                  <span class="label-text">同时使用系数</span>
                  <span class="label-hint">设备同时运行的比例</span>
                </label>
                <input
                  v-model.number="simultaneousFactor"
                  type="number"
                  class="input"
                  placeholder="0.9"
                  min="0"
                  max="1"
                  step="0.05"
                />
              </div>

              <div class="input-group">
                <label class="input-label">
                  <span class="label-text">UPS效率 (%)</span>
                  <span class="label-hint">UPS系统的能效比</span>
                </label>
                <input
                  v-model.number="upsEfficiency"
                  type="number"
                  class="input"
                  placeholder="95"
                  min="0"
                  max="100"
                  step="1"
                />
              </div>
            </div>

            <button class="btn btn-primary" @click="calculateITLoad">
              计算
            </button>

            <!-- 计算结果 -->
            <div v-if="itResult" class="result-section">
              <h3 class="result-title">计算结果</h3>

              <div class="result-grid">
                <div class="result-card">
                  <div class="result-label">IT设备实际功耗</div>
                  <div class="result-value">
                    {{ itResult.actualPower.toFixed(2) }} <span class="result-unit">kW</span>
                  </div>
                </div>

                <div class="result-card">
                  <div class="result-label">UPS损耗</div>
                  <div class="result-value">
                    {{ itResult.upsLoss.toFixed(2) }} <span class="result-unit">kW</span>
                  </div>
                </div>

                <div class="result-card">
                  <div class="result-label">总冷负荷</div>
                  <div class="result-value">
                    {{ itResult.totalLoad.toFixed(2) }} <span class="result-unit">kW</span>
                  </div>
                </div>

                <div class="result-card">
                  <div class="result-label">制冷量</div>
                  <div class="result-value">
                    {{ itResult.tons.toFixed(2) }} <span class="result-unit">RT</span>
                  </div>
                </div>
              </div>

              <!-- 计算详情 -->
              <div class="calc-details">
                <h4 class="details-title">计算过程</h4>
                <div class="details-list">
                  <div class="detail-item">
                    <span class="detail-label">实际功耗</span>
                    <span class="detail-formula">{{ itPower }} × {{ powerFactor }} × {{ simultaneousFactor }} = {{ itResult.actualPower.toFixed(2) }} kW</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">UPS损耗</span>
                    <span class="detail-formula">{{ itResult.actualPower.toFixed(2) }} × (1 - {{ upsEfficiency / 100 }}) / {{ upsEfficiency / 100 }} = {{ itResult.upsLoss.toFixed(2) }} kW</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">总冷负荷</span>
                    <span class="detail-formula">{{ itResult.actualPower.toFixed(2) }} + {{ itResult.upsLoss.toFixed(2) }} = {{ itResult.totalLoad.toFixed(2) }} kW</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-label">制冷量换算</span>
                    <span class="detail-formula">{{ itResult.totalLoad.toFixed(2) }} ÷ 3.517 = {{ itResult.tons.toFixed(2) }} RT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 其他计算类型 -->
          <div v-else class="calc-section">
            <div class="empty-state">
              <p>该功能正在开发中</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface CalcType {
  id: string
  name: string
}

interface ITResult {
  actualPower: number
  upsLoss: number
  totalLoad: number
  tons: number
}

const selectedType = ref('it')

const calcTypes: CalcType[] = [
  { id: 'it', name: 'IT设备负荷' },
  { id: 'lighting', name: '照明负荷' },
  { id: 'people', name: '人员负荷' },
  { id: 'envelope', name: '围护结构' },
  { id: 'fresh', name: '新风负荷' }
]

const itPower = ref(500)
const powerFactor = ref(0.85)
const simultaneousFactor = ref(0.9)
const upsEfficiency = ref(95)
const itResult = ref<ITResult | null>(null)

const calculateITLoad = () => {
  const actualPower = itPower.value * powerFactor.value * simultaneousFactor.value
  const upsLoss = actualPower * (1 - upsEfficiency.value / 100) / (upsEfficiency.value / 100)
  const totalLoad = actualPower + upsLoss
  const tons = totalLoad / 3.517
  
  itResult.value = {
    actualPower,
    upsLoss,
    totalLoad,
    tons
  }
}
</script>

<style scoped>
.tool-page {
  min-height: 100vh;
  background: var(--bg-primary);
}

/* ==================== 导航栏 ==================== */
.navbar {
  border-bottom: 1px solid var(--border-primary);
  padding: var(--spacing-lg) 0;
}

.nav-content {
  display: flex;
  align-items: center;
  gap: var(--spacing-xl);
}

.back-link {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 0.9375rem;
  transition: color var(--transition-base);
}

.back-link:hover {
  color: var(--text-primary);
}

.page-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
}

/* ==================== 页面布局 ==================== */
.page-layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: var(--spacing-2xl);
  padding: var(--spacing-2xl) 0;
}

/* ==================== 侧边栏 ==================== */
.sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.sidebar-section {
  padding-bottom: var(--spacing-xl);
  border-bottom: 1px solid var(--border-secondary);
}

.sidebar-section:last-child {
  border-bottom: none;
}

.sidebar-title {
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: var(--spacing-md);
  color: var(--text-primary);
}

.sidebar-subtitle {
  font-size: 0.8125rem;
  font-weight: 600;
  margin-bottom: var(--spacing-md);
  color: var(--text-secondary);
}

.calc-types {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.calc-type-btn {
  padding: var(--spacing-sm) var(--spacing-md);
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 0.9375rem;
  cursor: pointer;
  transition: all var(--transition-base);
  text-align: left;
}

.calc-type-btn:hover {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.calc-type-btn.active {
  background: var(--bg-secondary);
  border-color: var(--border-primary);
  color: var(--text-primary);
}

.ref-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.ref-item {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.ref-label {
  font-size: 0.8125rem;
  color: var(--text-tertiary);
}

.ref-value {
  font-size: 0.875rem;
  color: var(--text-primary);
  font-family: var(--font-mono);
}

/* ==================== 主内容区 ==================== */
.calc-section {
  max-width: 800px;
}

.section-header {
  margin-bottom: var(--spacing-2xl);
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--border-secondary);
}

.section-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: var(--spacing-sm);
}

.section-desc {
  color: var(--text-secondary);
  font-size: 0.9375rem;
}

.input-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.input-label {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.label-text {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-primary);
}

.label-hint {
  font-size: 0.8125rem;
  color: var(--text-tertiary);
}

/* ==================== 计算结果 ==================== */
.result-section {
  margin-top: var(--spacing-2xl);
  padding-top: var(--spacing-2xl);
  border-top: 1px solid var(--border-secondary);
}

.result-title {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: var(--spacing-lg);
}

.result-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
}

.result-card {
  padding: var(--spacing-lg);
  background: var(--bg-secondary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-md);
}

.result-label {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  margin-bottom: var(--spacing-sm);
}

.result-value {
  font-size: 1.75rem;
  font-weight: 600;
  color: var(--text-primary);
  font-family: var(--font-mono);
}

.result-unit {
  font-size: 1rem;
  font-weight: 500;
  color: var(--text-secondary);
  margin-left: var(--spacing-xs);
}

.calc-details {
  padding: var(--spacing-lg);
  background: var(--bg-secondary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-md);
}

.details-title {
  font-size: 0.9375rem;
  font-weight: 600;
  margin-bottom: var(--spacing-md);
}

.details-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-md);
  font-size: 0.875rem;
}

.detail-label {
  font-weight: 500;
  color: var(--text-secondary);
  white-space: nowrap;
}

.detail-formula {
  font-family: var(--font-mono);
  color: var(--text-tertiary);
  text-align: right;
}

.empty-state {
  padding: var(--spacing-3xl);
  text-align: center;
  color: var(--text-tertiary);
}

/* ==================== 响应式 ==================== */
@media (max-width: 1024px) {
  .page-layout {
    grid-template-columns: 1fr;
  }

  .sidebar {
    flex-direction: row;
    overflow-x: auto;
  }

  .sidebar-section {
    min-width: 200px;
    border-bottom: none;
    border-right: 1px solid var(--border-secondary);
    padding-right: var(--spacing-xl);
  }

  .sidebar-section:last-child {
    border-right: none;
  }
}

@media (max-width: 768px) {
  .input-grid {
    grid-template-columns: 1fr;
  }

  .result-grid {
    grid-template-columns: 1fr;
  }

  .detail-item {
    flex-direction: column;
    align-items: flex-start;
  }

  .detail-formula {
    text-align: left;
  }
}
</style>
