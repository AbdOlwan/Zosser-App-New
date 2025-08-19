import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
// استيراد Vuetify
import "vuetify/styles";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
// استيراد أيقونات Material Design
import "@mdi/font/css/materialdesignicons.css";

const vuetify = createVuetify({
  components,
  directives,
  // تخصيص الألوان لتناسب هوية مشروعك (اللون الذهبي)
  theme: {
    defaultTheme: "light",
    themes: {
      light: {
        colors: {
          primary: "#333333", // اللون الأساسي للنصوص والعناوين
          secondary: "#424242", // اللون الثانوي
          accent: "#ad8e35", // اللون الذهبي للأزرار والتفاصيل المهمة
          "accent-lighten-1": "#d4af37", // درجة أفتح من الذهبي
          error: "#e74c3c", // لون الأخطاء
          success: "#27ae60", // لون النجاح
          warning: "#f39c12", // لون التحذير
          info: "#3498db", // لون المعلومات
          background: "#ffffff", // خلفية الصفحة
          surface: "#f8f9fa", // خلفية البطاقات
        },
      },
      dark: {
        colors: {
          primary: "#ffffff",
          secondary: "#757575",
          accent: "#d4af37",
          "accent-lighten-1": "#f4d03f",
          error: "#ff5252",
          success: "#4caf50",
          warning: "#ff9800",
          info: "#2196f3",
          background: "#121212",
          surface: "#1e1e1e",
        },
      },
    },
  },
  // إعدادات RTL للغة العربية
  rtl: true,
  // إعدادات الخط
  display: {
    mobileBreakpoint: "sm",
    thresholds: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1264,
      xl: 1904,
    },
  },
});

createApp(App).use(router).use(vuetify).mount("#app");
