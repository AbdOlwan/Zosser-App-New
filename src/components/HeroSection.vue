<!-- HeroSection.vue -->
<template>
  <section class="hero">
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <h1>مرحباً بك في زوسر</h1>
      <p class="hero-subtitle">اكتشف أفضل المنتجات بأسعار لا تُقاوم</p>
      <p>مع كاش باك حتى يصل إلى 150%</p>
      <a href="#products" class="hero-cta" @click.prevent="scrollToProducts">
        استكشف المنتجات
      </a>
    </div>
  </section>
</template>

<script>
export default {
  name: "HeroSection",
  methods: {
    scrollToProducts() {
      const element = document.getElementById("products");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    },
  },
};
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, #ad8e35 0%, #d4af37 100%);
  position: relative;
  text-align: center;
  padding: 6rem 2rem;
  margin-bottom: 4rem;
  overflow: hidden;
  color: white;
}
.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.1);
}
.hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  margin: 0 auto;
}
.hero h1 {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}
.hero-subtitle {
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 1rem;
}
.hero p {
  font-size: 1.3rem;
  margin-bottom: 2.5rem;
}
.hero-cta {
  background: white;
  color: #ad8e35;
  padding: 1.2rem 2.5rem;
  border-radius: 50px;
  font-weight: 700;
  font-size: 1.2rem;
  display: inline-block;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}
.hero-cta:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
}
</style>
