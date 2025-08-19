<!-- HeroSection.vue المحسن -->
<template>
  <v-section class="hero-section">
    <!-- الخلفية المتدرجة مع التأثير البصري -->
    <v-container fluid class="hero-container pa-0">
      <v-row no-gutters class="hero-row">
        <v-col cols="12" class="hero-content-wrapper">
          <!-- الطبقة العلوية للمحتوى -->
          <div class="hero-overlay"></div>

          <!-- المحتوى الرئيسي - محاذاة مثالية -->
          <v-container class="hero-content">
            <v-row justify="center" align="center" class="fill-height">
              <v-col cols="12" sm="10" md="8" lg="6" xl="5" class="text-center">
                <!-- التسلسل الهرمي المحسن -->
                <div class="hero-content-inner">
                  <!-- العنوان الرئيسي -->
                  <v-fade-transition appear>
                    <h1 class="hero-title">مرحباً بك في زوسر</h1>
                  </v-fade-transition>

                  <!-- العنوان الفرعي -->
                  <v-slide-y-transition appear delay="100">
                    <p class="hero-subtitle">
                      اكتشف أفضل المنتجات بأسعار لا تُقاوم
                    </p>
                  </v-slide-y-transition>

                  <!-- زر الدعوة للعمل الرئيسي -->
                  <v-slide-y-transition appear delay="200">
                    <div class="cta-section">
                      <v-btn
                        color="white"
                        size="x-large"
                        rounded="pill"
                        elevation="8"
                        class="hero-cta-btn"
                        @click="scrollToProducts"
                      >
                        <v-icon start icon="mdi-store-search"></v-icon>
                        استكشف المنتجات
                      </v-btn>

                      <!-- عرض الكاش باك كنص تابع للزر -->
                      <v-slide-y-transition appear delay="300">
                        <div class="cashback-offer">
                          <v-icon class="cashback-icon" color="white"
                            >mdi-cash-multiple</v-icon
                          >
                          <span class="cashback-text"
                            >مع كاش باك يصل حتى إلى حتي 150% من سعر المنتج</span
                          >
                        </div>
                      </v-slide-y-transition>
                    </div>
                  </v-slide-y-transition>

                  <!-- مؤشر التمرير للأسفل -->
                  <v-slide-y-transition appear delay="400">
                    <div class="scroll-indicator">
                      <v-btn
                        icon
                        variant="text"
                        color="white"
                        size="large"
                        class="scroll-arrow"
                        @click="scrollToProducts"
                      >
                        <v-icon icon="mdi-chevron-down" size="x-large"></v-icon>
                      </v-btn>
                    </div>
                  </v-slide-y-transition>
                </div>
              </v-col>
            </v-row>
          </v-container>
        </v-col>
      </v-row>
    </v-container>

    <!-- تأثيرات بصرية إضافية -->
    <div class="hero-decoration">
      <div class="floating-shape shape-1"></div>
      <div class="floating-shape shape-2"></div>
      <div class="floating-shape shape-3"></div>
    </div>
  </v-section>
</template>

<script>
export default {
  name: "HeroSection",
  methods: {
    scrollToProducts() {
      const element = document.getElementById("products");
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    },
  },
};
</script>

<style scoped lang="scss">
.hero-section {
  position: relative;
  min-height: 100vh;
  background: linear-gradient(135deg, #ad8e35 0%, #d4af37 50%, #f4d03f 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-container {
  height: 100vh;
  position: relative;
}

.hero-row {
  height: 100%;
}

.hero-content-wrapper {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.1);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  height: 100%;
}

/* المحتوى الداخلي - محاذاة مثالية */
.hero-content-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

/* العناوين */
.hero-title {
  font-size: clamp(2.5rem, 8vw, 4.5rem);
  font-weight: 800;
  color: white;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.3);
  line-height: 1.2;
  margin-bottom: 1.5rem;
  text-align: center;
}

.hero-subtitle {
  font-size: clamp(1.2rem, 4vw, 2rem);
  font-weight: 600;
  color: rgba(255, 255, 255, 0.95);
  text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.2);
  line-height: 1.4;
  margin-bottom: 3rem;
  text-align: center;
}

/* قسم الدعوة للعمل */
.cta-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 3rem;
}

.hero-cta-btn {
  font-size: 1.3rem !important;
  font-weight: 700;
  color: #ad8e35 !important;
  padding: 18px 36px !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  margin-bottom: 1rem;
  min-width: 280px;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.2) !important;
  }

  .v-icon {
    margin-left: 8px;
  }
}

/* عرض الكاش باك المحسن */
.cashback-offer {
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 25px;
  padding: 12px 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.cashback-icon {
  margin-left: 8px;
  font-size: 1.2rem;
}

.cashback-text {
  color: white;
  font-weight: 600;
  font-size: 1rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
}

/* مؤشر التمرير */
.scroll-indicator {
  display: flex;
  justify-content: center;
  align-items: center;

  .scroll-arrow {
    animation: bounce 2s infinite;
    transition: all 0.3s ease;

    &:hover {
      transform: scale(1.1);
    }
  }
}

// التأثيرات البصرية المتحركة
.hero-decoration {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 1;
}

.floating-shape {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 120px;
  height: 120px;
  top: 20%;
  right: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 80px;
  height: 80px;
  bottom: 30%;
  left: 15%;
  animation-delay: 2s;
}

.shape-3 {
  width: 60px;
  height: 60px;
  top: 60%;
  right: 20%;
  animation-delay: 4s;
}

// الرسوم المتحركة
@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
  }
}

/* التصميم المتجاوب - الشاشات الكبيرة */
@media (min-width: 1200px) {
  .hero-content-inner {
    max-width: 700px;
  }

  .hero-cta-btn {
    min-width: 320px;
  }
}

/* الشاشات المتوسطة */
@media (max-width: 960px) {
  .hero-section {
    min-height: 90vh;
  }

  .hero-container {
    height: 90vh;
  }

  .hero-title {
    margin-bottom: 1.2rem;
  }

  .hero-subtitle {
    margin-bottom: 2.5rem;
  }

  .cta-section {
    margin-bottom: 2.5rem;
  }

  .hero-cta-btn {
    font-size: 1.15rem !important;
    padding: 16px 32px !important;
    min-width: 260px;
  }

  .cashback-offer {
    padding: 10px 18px;
  }

  .cashback-text {
    font-size: 0.9rem;
  }
}

/* الشاشات الصغيرة */
@media (max-width: 768px) {
  .hero-section {
    min-height: 85vh;
  }

  .hero-container {
    height: 85vh;
  }

  .hero-content {
    padding: 0 20px;
  }

  .hero-title {
    margin-bottom: 1rem;
  }

  .hero-subtitle {
    margin-bottom: 2rem;
  }

  .cta-section {
    margin-bottom: 2rem;
  }

  .hero-cta-btn {
    font-size: 1.1rem !important;
    padding: 14px 28px !important;
    min-width: 240px;
  }
}

/* الشاشات الصغيرة جداً */
@media (max-width: 600px) {
  .hero-section {
    min-height: 80vh;
    padding: 2rem 0;
  }

  .hero-container {
    height: 80vh;
  }

  .hero-content {
    padding: 0 16px;
  }

  .hero-content-inner {
    max-width: 100%;
  }

  .hero-title {
    margin-bottom: 1rem;
  }

  .hero-subtitle {
    margin-bottom: 1.8rem;
  }

  .cta-section {
    margin-bottom: 1.8rem;
  }

  .hero-cta-btn {
    font-size: 1rem !important;
    padding: 12px 24px !important;
    min-width: 220px;
    width: 100%;
    max-width: 280px;
  }

  .cashback-offer {
    padding: 8px 16px;
    border-radius: 20px;
  }

  .cashback-text {
    font-size: 0.85rem;
  }

  .cashback-icon {
    font-size: 1rem;
  }

  .scroll-indicator {
    margin-top: 1.5rem;
  }

  // إخفاء الأشكال المتحركة على الشاشات الصغيرة لتحسين الأداء
  .floating-shape {
    display: none;
  }
}

/* الشاشات الصغيرة للغاية */
@media (max-width: 480px) {
  .hero-section {
    min-height: 75vh;
  }

  .hero-container {
    height: 75vh;
  }

  .hero-content {
    padding: 0 12px;
  }

  .hero-title {
    margin-bottom: 0.8rem;
  }

  .hero-subtitle {
    margin-bottom: 1.5rem;
  }

  .cta-section {
    margin-bottom: 1.5rem;
  }

  .hero-cta-btn {
    font-size: 0.95rem !important;
    padding: 11px 22px !important;
    min-width: 200px;
  }

  .cashback-offer {
    padding: 7px 14px;
  }

  .cashback-text {
    font-size: 0.8rem;
  }

  .scroll-indicator {
    margin-top: 1rem;
  }
}

/* الشاشات الضيقة جداً */
@media (max-width: 400px) {
  .hero-section {
    min-height: 70vh;
  }

  .hero-container {
    height: 70vh;
  }

  .hero-content {
    padding: 0 10px;
  }

  .hero-cta-btn {
    font-size: 0.9rem !important;
    padding: 10px 20px !important;
    min-width: 180px;
  }

  .cashback-offer {
    padding: 6px 12px;
    border-radius: 18px;
  }

  .cashback-text {
    font-size: 0.75rem;
  }

  .cashback-icon {
    font-size: 0.9rem;
    margin-left: 6px;
  }
}

/* تحسينات إضافية للأداء والوصولية */
@media (prefers-reduced-motion: reduce) {
  .floating-shape,
  .scroll-arrow {
    animation: none;
  }

  .hero-cta-btn {
    transition: none;
  }

  .v-fade-transition,
  .v-slide-y-transition {
    transition: none;
  }
}

/* تحسينات للأجهزة ذات الدقة العالية */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .hero-title {
    text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.3);
  }

  .hero-subtitle {
    text-shadow: 0.5px 0.5px 2px rgba(0, 0, 0, 0.2);
  }

  .cashback-text {
    text-shadow: 0.5px 0.5px 1px rgba(0, 0, 0, 0.2);
  }
}

/* تحسينات للوضع الأفقي على الهواتف */
@media (max-height: 500px) and (orientation: landscape) {
  .hero-section {
    min-height: 100vh;
  }

  .hero-container {
    height: 100vh;
  }

  .hero-title {
    font-size: clamp(1.8rem, 6vw, 2.5rem);
    margin-bottom: 0.8rem;
  }

  .hero-subtitle {
    font-size: clamp(1rem, 3vw, 1.3rem);
    margin-bottom: 1.2rem;
  }

  .cta-section {
    margin-bottom: 1.2rem;
  }

  .scroll-indicator {
    margin-top: 0.8rem;
  }

  .floating-shape {
    display: none;
  }
}

/* تحسينات للطباعة */
@media print {
  .hero-section {
    background: #f8f9fa !important;
    color: #333 !important;
    min-height: auto !important;
    page-break-inside: avoid;
    padding: 2rem 0;
  }

  .hero-overlay,
  .floating-shape,
  .scroll-indicator {
    display: none !important;
  }

  .hero-title,
  .hero-subtitle,
  .cashback-text {
    color: #333 !important;
    text-shadow: none !important;
  }

  .hero-cta-btn {
    display: none !important;
  }

  .cashback-offer {
    background: #f0f0f0 !important;
    border: 1px solid #ddd !important;
    color: #333 !important;
  }
}

/* تحسينات للشاشات الكبيرة جداً */
@media (min-width: 1600px) {
  .hero-content-inner {
    max-width: 800px;
  }

  .hero-title {
    font-size: clamp(3.5rem, 6vw, 5rem);
  }

  .hero-subtitle {
    font-size: clamp(1.5rem, 3vw, 2.2rem);
  }

  .hero-cta-btn {
    font-size: 1.4rem !important;
    padding: 20px 40px !important;
    min-width: 360px;
  }
}

/* تحسينات للأجهزة اللوحية في الوضع العمودي */
@media (min-width: 768px) and (max-width: 1024px) and (orientation: portrait) {
  .hero-content-inner {
    max-width: 500px;
  }

  .hero-cta-btn {
    min-width: 280px;
  }
}

/* تحسينات للأجهزة اللوحية في الوضع الأفقي */
@media (min-width: 768px) and (max-width: 1024px) and (orientation: landscape) {
  .hero-section {
    min-height: 100vh;
  }

  .hero-container {
    height: 100vh;
  }

  .hero-content-inner {
    max-width: 600px;
  }
}

/* تحسينات خاصة للشاشات فائقة الصغر */
@media (max-width: 320px) {
  .hero-title {
    font-size: 1.8rem;
    margin-bottom: 0.6rem;
  }

  .hero-subtitle {
    font-size: 1rem;
    margin-bottom: 1.2rem;
  }

  .hero-cta-btn {
    font-size: 0.85rem !important;
    padding: 9px 18px !important;
    min-width: 160px;
  }

  .cashback-offer {
    padding: 5px 10px;
    border-radius: 15px;
  }

  .cashback-text {
    font-size: 0.7rem;
  }

  .cashback-icon {
    font-size: 0.8rem;
    margin-left: 4px;
  }
}

/* تحسينات للشاشات الطويلة (مثل هواتف 21:9) */
@media (min-aspect-ratio: 2/1) {
  .hero-section {
    min-height: 90vh;
  }

  .hero-container {
    height: 90vh;
  }
}

/* تحسينات لوضع المناظر الطبيعية على الشاشات الصغيرة */
@media (max-height: 600px) and (orientation: landscape) {
  .hero-title {
    font-size: clamp(1.5rem, 5vw, 2.2rem);
    margin-bottom: 0.5rem;
  }

  .hero-subtitle {
    font-size: clamp(0.9rem, 2.5vw, 1.2rem);
    margin-bottom: 1rem;
  }

  .cta-section {
    margin-bottom: 1rem;
  }

  .hero-cta-btn {
    padding: 8px 16px !important;
    font-size: 0.9rem !important;
  }

  .cashback-offer {
    padding: 4px 8px;
  }

  .scroll-indicator {
    margin-top: 0.5rem;
  }
}

/* تحسينات لـ Dark Mode (إذا كان مدعوماً) */
@media (prefers-color-scheme: dark) {
  .hero-section {
    background: linear-gradient(135deg, #8a7129 0%, #b8942e 50%, #d4af37 100%);
  }

  .cashback-offer {
    background: rgba(255, 255, 255, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.3);
  }
}

/* تحسينات للاتصال البطيء */
@media (prefers-reduced-data) {
  .floating-shape {
    display: none;
  }

  .hero-section {
    background: #ad8e35;
  }
}

/* تحسينات خاصة لـ iPhone SE والهواتف الصغيرة جداً */
@media only screen and (device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) {
  .hero-cta-btn {
    min-width: 200px;
    font-size: 0.95rem !important;
  }
}

/* تحسينات لـ iPhone 12 mini والهواتف المشابهة */
@media only screen and (device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) {
  .hero-section {
    min-height: 85vh;
  }

  .hero-container {
    height: 85vh;
  }
}
</style>
