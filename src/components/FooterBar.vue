<template>
  <footer class="footer">
    <div class="footer-inner container">
      <div class="footer-brand">
        <span class="footer-logo">🗺 武汉文旅地图</span>
        <p class="footer-desc">发现武汉的美，从这里开始</p>
      </div>
      <div class="footer-links">
        <router-link to="/" class="footer-link">首页</router-link>
        <router-link to="/about" class="footer-link">关于</router-link>
      </div>
      <p class="footer-copy">© 2026 武汉文旅地图</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-primary);
  color: rgba(255, 255, 255, 0.85);
  padding: 32px 0;
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.footer-logo {
  font-weight: 700;
  font-size: 1rem;
  color: #fff;
}

.footer-desc {
  font-size: 0.82rem;
  opacity: 0.7;
}

.footer-links {
  display: flex;
  gap: 24px;
}

.footer-link {
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.7);
  transition: color var(--transition);
}

.footer-link:hover {
  color: #fff;
}

.footer-copy {
  font-size: 0.78rem;
  opacity: 0.5;
  width: 100%;
  text-align: center;
  margin-top: 8px;
}

@media (max-width: 640px) {
  .footer-inner {
    flex-direction: column;
    text-align: center;
  }
}
</style>
