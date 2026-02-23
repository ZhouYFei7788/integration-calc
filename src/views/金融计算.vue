<template>
  <div class="page">
    <nav class="navbar glass">
      <div class="container">
        <div class="nav-content">
          <router-link to="/" class="back-link">← 返回首页</router-link>
          <h1 class="page-title gradient-text">💰 金融计算</h1>
        </div>
      </div>
    </nav>
    <div class="container">
      <div class="coming-soon">
        <div class="icon">💰</div>
        <h2>金融计算工具</h2>
        <p>贷款计算、投资回报、复利计算等功能即将上线...</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page { min-height: 100vh; }
.navbar { position: sticky; top: 0; z-index: var(--z-sticky); padding: var(--spacing-md) 0; border-bottom: 1px solid var(--border-primary); }
.nav-content { display: flex; align-items: center; gap: var(--spacing-lg); }
.back-link { color: var(--text-secondary); text-decoration: none; font-weight: 500; transition: color var(--transition-base); }
.back-link:hover { color: var(--color-primary); }
.page-title { font-size: 1.5rem; font-weight: 700; margin: 0; }
.coming-soon { text-align: center; padding: var(--spacing-2xl); }
.icon { font-size: 5rem; margin-bottom: var(--spacing-lg); }
.coming-soon h2 { font-size: 2rem; margin-bottom: var(--spacing-md); }
.coming-soon p { color: var(--text-secondary); font-size: 1.125rem; }
</style>
