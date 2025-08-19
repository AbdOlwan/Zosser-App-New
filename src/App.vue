<template>
  <v-app dir="rtl">
    <MainHeader />
    <v-main class="app-main">
      <router-view @buy-product-now="handleBuyNow" />
    </v-main>
    <AppFooter />

    <!-- نظام الإشعارات باستخدام Vuetify -->
    <v-snackbar
      v-model="showSnackbar"
      :color="snackbarType"
      :timeout="4000"
      location="top"
      rounded="pill"
      elevation="6"
      class="ma-2"
    >
      <div class="d-flex align-center">
        <v-icon :icon="getSnackbarIcon(snackbarType)" class="me-3"></v-icon>
        <span class="text-body-1 font-weight-medium">
          {{ snackbarMessage }}
        </span>
      </div>

      <template v-slot:actions>
        <v-btn
          variant="text"
          icon="mdi-close"
          size="small"
          @click="showSnackbar = false"
        ></v-btn>
      </template>
    </v-snackbar>
  </v-app>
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
      showSnackbar: false,
      snackbarMessage: "",
      snackbarType: "info",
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
        this.showNotification("يجب تسجيل الدخول لشراء المنتجات", "warning");
      }
    },

    handleUserChange() {
      // عند تغيير حالة المستخدم، يمكن إضافة منطق إضافي هنا
      console.log("تم تغيير حالة المستخدم");
      // إعادة تحميل بيانات المستخدم أو تحديث الواجهة
      this.$forceUpdate();
    },

    // نظام إشعارات محسن باستخدام Vuetify Snackbar
    showNotification(message, type = "info") {
      this.snackbarMessage = message;
      this.snackbarType = type;
      this.showSnackbar = true;
    },

    getSnackbarIcon(type) {
      const icons = {
        success: "mdi-check-circle",
        error: "mdi-alert-circle",
        warning: "mdi-alert",
        info: "mdi-information",
      };
      return icons[type] || "mdi-information";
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
      this.showNotification("تم تسجيل الخروج بنجاح", "success");
    },
  },

  // إضافة الدالة لجميع المكونات الفرعية لاستخدام نظام الإشعارات
  provide() {
    return {
      showNotification: this.showNotification,
    };
  },
};
</script>

<style lang="scss">
#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

// تحسينات عامة لـ RTL
.v-application {
  direction: rtl;
  text-align: right;
}

.v-application--is-ltr {
  direction: rtl !important;
}

// تحسين المظهر العام
.app-main {
  min-height: calc(100vh - 160px);
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

// تحسين الخطوط العربية
.v-application {
  font-family: "Segoe UI", "Roboto", "Arial", sans-serif;
}

// تحسين الأزرار
.v-btn {
  text-transform: none !important;
  letter-spacing: normal !important;
  font-weight: 500;
}

// تحسين البطاقات
.v-card {
  border-radius: 12px !important;
}

// تحسين الانتقالات
.v-main {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

// تحسينات للشاشات الصغيرة
@media (max-width: 600px) {
  .app-main {
    min-height: calc(100vh - 120px);
  }
}
</style>
