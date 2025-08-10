<template>
  <div id="app">
    <MainHeader />
    <main>
      <router-view @buy-product-now="handleBuyNow" />
    </main>
    <AppFooter />
  </div>
</template>

<script>
import MainHeader from "./components/MainHeader.vue";
import AppFooter from "./components/AppFooter.vue";

export default {
  name: "App",
  components: {
    MainHeader,
    AppFooter,
  },
  data() {
    return {
      API_BASE_URL: "https://elzook.runasp.net/api/v1",
    };
  },
  created() {
    // يستمع لأي تغيير في حالة المستخدم (تسجيل دخول/خروج)
    window.addEventListener("userStateChanged", this.handleUserChange);
  },
  beforeUnmount() {
    window.removeEventListener("userStateChanged", this.handleUserChange);
  },
  computed: {
    currentUser() {
      return this.getCurrentUser();
    },
  },
  methods: {
    async handleBuyNow(product) {
      const userData = JSON.parse(localStorage.getItem("userData"));

      // التحقق من وجود المستخدم والتكن الخاص به
      if (userData && userData.authToken) {
        // الانتقال مباشرة لصفحة الشراء مع بيانات المنتج
        this.$router.push({
          name: "checkout",
          params: { productId: product.id },
        });
      } else {
        // إذا لم يكن المستخدم مسجلاً، يتم توجيهه لصفحة تسجيل الدخول
        this.$router.push("/login");
        this.showNotification("يجب تسجيل الدخول لشراء المنتجات", "info");
      }
    },

    handleUserChange() {
      // عند تغيير حالة المستخدم، يمكن إضافة منطق إضافي هنا
      console.log("تم تغيير حالة المستخدم");
    },

    // يمكنك تفعيل الإشعارات هنا إذا أردت
    showNotification(message, type = "info") {
      console.log(`(${type.toUpperCase()}) ${message}`);
    },

    getCurrentUser() {
      const userData = JSON.parse(
        localStorage.getItem("userData") || sessionStorage.getItem("userData")
      );
      return userData ? userData.currentUser : null;
    },

    logoutUser() {
      localStorage.removeItem("userData");
      sessionStorage.removeItem("userData");
      window.dispatchEvent(new CustomEvent("userStateChanged"));
    },
  },
};
</script>

<style lang="scss">
body {
  font-family: "Cairo", sans-serif;
  background: #f8f9fa;
  color: #333;
  margin: 0;
  min-height: 100vh;
}

#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  position: relative;
}

main {
  min-height: 60vh;
  position: relative;
  z-index: 1;
  padding-top: 10px;
}

@media (max-width: 768px) {
  main {
    padding-top: 140px;
  }
}
</style>
