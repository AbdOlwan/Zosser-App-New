<!-- AppFooter.vue -->
<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-logo">زوسر</div>
      <nav class="footer-links">
        <router-link to="/">الصفحة الرئيسية</router-link>
      </nav>
      <div class="footer-copyright">
        © {{ new Date().getFullYear() }} زوسر. جميع الحقوق محفوظة.
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "AppFooter",
};
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%);
  color: #333;
  padding: 3rem 2rem;
  margin-top: 5rem;
  border-top: 1px solid #e0e0e0;
}
.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}
.footer-logo {
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1.5rem;
}
.footer-links {
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}
.footer-links a {
  color: #333;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}
.footer-links a:hover,
.footer-links .router-link-exact-active {
  color: #ad8e35;
}
.footer-copyright {
  font-size: 0.9rem;
  color: #666;
}
</style>
