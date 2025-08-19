import { createRouter, createWebHashHistory } from "vue-router";
import Home from "@/views/Home.vue";
import LoginRegister from "@/views/LoginRegister.vue";
import ProductDetails from "@/views/ProductDetails.vue";
import ProfilePage from "@/views/ProfilePage.vue";
import Checkout from "@/views/Checkout.vue";
import OrderConfirmation from "@/views/OrderConfirmation.vue";
import WalletPage from "@/views/WalletPage.vue";
import OrdersPage from "@/views/OrdersPage.vue";
import TermsOfUse from "@/views/staticPages/TermsOfUse.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: Home,
  },
  {
    path: "/login",
    name: "login",
    component: LoginRegister,
  },
  {
    path: "/product/:id",
    name: "product-details",
    component: ProductDetails,
    props: true,
  },
  {
    path: "/TermsOfUse", // يمكنك اختيار أي مسار URL مناسب
    name: "TermsOfUse",
    component: TermsOfUse, // يوجه إلى نفس مكون الصفحة الرئيسية الذي يعرض المنتجات
  },
  {
    path: "/products", // يمكنك اختيار أي مسار URL مناسب
    name: "products",
    component: Home, // يوجه إلى نفس مكون الصفحة الرئيسية الذي يعرض المنتجات
  },
  {
    path: "/checkout/:productId", // تعديل: الآن نمرر معرف المنتج
    name: "checkout",
    component: Checkout,
    props: true,
    meta: { requiresAuth: true },
  },
  {
    path: "/profile",
    name: "profile",
    component: ProfilePage,
    meta: { requiresAuth: true },
  },
  {
    path: "/wallet",
    name: "wallet",
    component: WalletPage,
    meta: { requiresAuth: true },
  },
  {
    path: "/orders",
    name: "orders",
    component: OrdersPage,
    meta: { requiresAuth: true },
  },
  {
    path: "/order-confirmation/:orderId",
    name: "order-confirmation",
    component: OrderConfirmation,
    props: true,
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

// في ملف router/index.js

router.beforeEach((to, from, next) => {
  const userData = JSON.parse(
    localStorage.getItem("userData") || sessionStorage.getItem("userData")
  );

  if (to.meta.requiresAuth && !userData) {
    // احفظ المسار الذي كان المستخدم متجهاً إليه
    // حتى نتمكن من العودة إليه بعد تسجيل الدخول
    next({ path: "/login", query: { redirect: to.fullPath } });
  } else {
    next();
  }
});

export default router;
