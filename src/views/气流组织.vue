<template>
  <div class="tool-page">
    <nav class="navbar glass-strong">
      <div class="container">
        <div class="nav-content">
          <router-link to="/" class="back-link">
            <span class="back-icon">←</span>
            <span>返回首页</span>
          </router-link>
          <h1 class="page-title">
            <span class="title-icon">🌀</span>
            <span class="gradient-text">气流组织</span>
          </h1>
        </div>
      </div>
    </nav>
    <div class="container">
      <div class="coming-soon">
        <div class="icon">🌀</div>
        <h2>气流组织计算工具</h2>
        <p>送风量计算、温度场分析、CFD模拟等功能正在开发中...</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tool-page { min-height: 100vh; }
.navbar { position: sticky; top: 0; z-index: var(--z-sticky); padding: var(--spacing-md) 0; border-bottom: 1px solid var(--border-primary); }
.nav-content { display: flex; align-items: center; gap: var(--spacing-xl); }
.back-link { display: flex; align-items: center; gap: var(--spacing-sm); color: var(--text-secondary); text-decoration: none; font-weight: 500; transition: all var(--transition-base); padding: var(--spacing-sm) var(--spacing-md); border-radius: var(--radius-md); }
.back-link:hover { color: var(--color-primary); background: var(--bg-tertiary); }
.back-icon { font-size: 1.25rem; transition: transform var(--transition-base); }
.back-link:hover .back-icon { transform: translateX(-4px); }
.page-title { display: flex; align-items: center; gap: var(--spacing-sm); font-size: 1.5rem; font-weight: 700; margin: 0; }
.title-icon { font-size: 1.75rem; filter: drop-shadow(0 0 10px var(--color-primary-glow)); }
.coming-soon { text-align: center; padding: var(--spacing-3xl); }
.icon { font-size: 6rem; margin-bottom: var(--spacing-xl); filter: drop-shadow(0 0 30px var(--color-primary-glow)); animation: float 3s ease-in-out infinite; }
.coming-soon h2 { font-size: 2.5rem; margin-bottom: var(--spacing-md); background: linear-gradient(135deg, var(--color-primary), var(--color-accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.coming-soon p { color: var(--text-secondary); font-size: 1.25rem; }
</style>
