<!-- TermsOfUse.vue -->
<template>
  <div class="terms-page">
    <!-- Hero Section -->
    <v-container fluid class="hero-section py-12">
      <v-row justify="center">
        <v-col cols="12" md="10" lg="8" xl="6" class="text-center">
          <v-icon
            icon="mdi-file-document-outline"
            size="80"
            class="hero-icon mb-4"
            color="accent"
          ></v-icon>
          <h1 class="display-1 font-weight-bold primary--text mb-4">
            شروط الاستخدام
          </h1>
          <p class="text-h6 grey--text text--darken-1 mb-6">
            رحلة تسوق استثنائية مع "زوسر"
          </p>
          <v-divider
            class="mx-auto accent"
            :width="80"
            :thickness="3"
            color="accent"
          ></v-divider>
        </v-col>
      </v-row>
    </v-container>

    <!-- Main Content -->
    <v-container fluid class="py-8">
      <v-row justify="center">
        <v-col cols="12" md="11" lg="10" xl="8">
          <!-- مقدمة ترحيبية -->
          <v-card elevation="4" rounded="xl" class="mb-8 overflow-hidden">
            <div class="welcome-gradient pa-8">
              <v-row align="center">
                <v-col cols="12" md="8">
                  <h2 class="text-h4 font-weight-bold white--text mb-4">
                    مرحباً بك في عالم زوسر
                  </h2>
                  <p class="text-body-1 white--text opacity-90 mb-0">
                    أهلاً بك في عالم "زوسر"، حيث يتجاوز التسوق مجرد شراء منتجات!
                    نحن لا نقدم لك فقط أفضل المنتجات بأسعار تنافسية، بل نمنحك
                    فرصة فريدة لتحويل كل عملية شراء إلى فرصة ربح. تُعد هذه
                    الشروط بمثابة عقد الثقة بيننا، مصممة لضمان تجربة شفافة،
                    عادلة، ومثمرة لك.
                  </p>
                </v-col>
                <v-col cols="12" md="4" class="text-center">
                  <v-icon
                    icon="mdi-handshake"
                    size="120"
                    class="white--text opacity-20"
                  ></v-icon>
                </v-col>
              </v-row>
            </div>
          </v-card>

          <!-- نظام الكاش باك -->
          <v-card elevation="4" rounded="xl" class="mb-8">
            <v-card-title class="section-header pa-6">
              <v-icon
                icon="mdi-cash-multiple"
                size="40"
                class="me-3"
                color="accent"
              ></v-icon>
              <div>
                <h3 class="text-h5 font-weight-bold primary--text">
                  1. نظام الكاش باك الفريد
                </h3>
                <p class="text-subtitle-1 accent--text mb-0">
                  استرجع أكثر مما دفعت!
                </p>
              </div>
            </v-card-title>

            <v-card-text class="pa-6 pt-0">
              <p class="text-body-1 mb-4 text--primary">
                بمجرد إتمامك لأي عملية شراء على "زوسر"، فإنك تنضم تلقائيًا إلى
                نظامنا الحصري للكاش باك. هذا النظام مصمم لمكافأتك بشكل لم يسبق
                له مثيل، حيث:
              </p>

              <v-row class="mb-4">
                <v-col cols="12" md="4" class="d-flex">
                  <v-card
                    class="cashback-feature pa-4 text-center flex-grow-1"
                    elevation="2"
                    rounded="lg"
                    color="accent"
                  >
                    <v-icon
                      icon="mdi-trending-up"
                      size="48"
                      class="mb-3"
                      color="white"
                    ></v-icon>
                    <h4 class="text-h6 font-weight-bold white--text mb-2">
                      فرصة مضاعفة
                    </h4>
                    <p class="text-body-2 white--text mb-0">
                      كاش باك يصل إلى 150% من قيمة المنتج
                    </p>
                  </v-card>
                </v-col>

                <v-col cols="12" md="4" class="d-flex">
                  <v-card
                    class="cashback-feature pa-4 text-center flex-grow-1"
                    elevation="2"
                    rounded="lg"
                    color="primary"
                  >
                    <v-icon
                      icon="mdi-calculator"
                      size="48"
                      class="mb-3"
                      color="white"
                    ></v-icon>
                    <h4 class="text-h6 font-weight-bold white--text mb-2">
                      مثال توضيحي
                    </h4>
                    <p class="text-body-2 white--text mb-0">
                      منتج بـ100 جنيه = كاش باك قد يصل حتي 150 جنيه
                    </p>
                  </v-card>
                </v-col>

                <v-col cols="12" md="4" class="d-flex">
                  <v-card
                    class="cashback-feature pa-4 text-center flex-grow-1"
                    elevation="2"
                    rounded="lg"
                    color="success"
                  >
                    <v-icon
                      icon="mdi-refresh"
                      size="48"
                      class="mb-3"
                      color="white"
                    ></v-icon>
                    <h4 class="text-h6 font-weight-bold white--text mb-2">
                      فرصة متجددة
                    </h4>
                    <p class="text-body-2 white--text mb-0">
                      كل عملية شراء = فرصة كاش باك جديدة
                    </p>
                  </v-card>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>

          <!-- سياسة الاسترجاع -->
          <v-card elevation="4" rounded="xl" class="mb-8">
            <v-card-title class="section-header pa-6">
              <v-icon
                icon="mdi-swap-horizontal"
                size="40"
                class="me-3"
                color="warning"
              ></v-icon>
              <div>
                <h3 class="text-h5 font-weight-bold primary--text">
                  2. سياسة الاسترجاع
                </h3>
                <p class="text-subtitle-1 warning--text mb-0">
                  فرصة واحدة لاختيارك
                </p>
              </div>
            </v-card-title>

            <v-card-text class="pa-6 pt-0">
              <v-alert
                type="info"
                prominent
                border="start"
                class="mb-4"
                color="primary"
              >
                <v-alert-title class="text-h6 mb-2"> تنبيه هام </v-alert-title>
                بمجرد إتمام عملية الشراء بنجاح ووصول المنتج إليك، فإنك تدخل
                تلقائيًا في نظام الكاش باك.
              </v-alert>

              <v-list lines="two" class="bg-transparent">
                <v-list-item>
                  <template v-slot:prepend>
                    <v-avatar color="warning" size="40">
                      <v-icon icon="mdi-alert-circle" color="white"></v-icon>
                    </v-avatar>
                  </template>
                  <v-list-item-title class="text-h6 font-weight-bold">
                    الكاش باك مقابل الاسترجاع
                  </v-list-item-title>
                  <v-list-item-subtitle>
                    دخولك إلى نظام الكاش باك يعني اختيارك لفرصة الكاش باك
                    الكبيرة، وعليه لا يحق لك طلب استرجاع أو استبدال المنتج.
                  </v-list-item-subtitle>
                </v-list-item>

                <v-list-item>
                  <template v-slot:prepend>
                    <v-avatar color="success" size="40">
                      <v-icon icon="mdi-chart-line" color="white"></v-icon>
                    </v-avatar>
                  </template>
                  <v-list-item-title class="text-h6 font-weight-bold">
                    الاستفادة المزدوجة
                  </v-list-item-title>
                  <v-list-item-subtitle>
                    نمنحك فرصة استعادة جزء كبير من قيمة مشترياتك، أو حتى الحصول
                    على أكثر مما دفعت، في مقابل التزامك بعملية الشراء النهائية.
                  </v-list-item-subtitle>
                </v-list-item>
              </v-list>
            </v-card-text>
          </v-card>

          <!-- محفظة زوسر -->
          <v-card elevation="4" rounded="xl" class="mb-8">
            <v-card-title class="section-header pa-6">
              <v-icon
                icon="mdi-wallet"
                size="40"
                class="me-3"
                color="success"
              ></v-icon>
              <div>
                <h3 class="text-h5 font-weight-bold primary--text">
                  3. محفظة "زوسر"
                </h3>
                <p class="text-subtitle-1 success--text mb-0">
                  سيطرة كاملة على مكافآتك!
                </p>
              </div>
            </v-card-title>

            <v-card-text class="pa-6 pt-0">
              <p class="text-body-1 mb-4 text--primary">
                يتم تحويل رصيد الكاش باك فورًا إلى محفظتك الشخصية على الموقع،
                التي تسمى "محفظة زوسر". تمنحك هذه المحفظة مرونة وراحة لا مثيل
                لها:
              </p>

              <v-row>
                <v-col cols="12" md="6">
                  <v-card
                    class="wallet-feature pa-4 h-100"
                    elevation="2"
                    rounded="lg"
                    color="light-blue lighten-5"
                  >
                    <v-icon
                      icon="mdi-shopping"
                      size="48"
                      class="mb-3"
                      color="primary"
                    ></v-icon>
                    <h4 class="text-h6 font-weight-bold primary--text mb-2">
                      إعادة الشراء بسهولة
                    </h4>
                    <p class="text-body-2 text--primary mb-0">
                      استخدم رصيدك المتاح في محفظة "زوسر" لإتمام عمليات شراء
                      جديدة على الموقع، شريطة أن يكون الرصيد كافيًا لتغطية قيمة
                      المشتريات.
                    </p>
                  </v-card>
                </v-col>

                <v-col cols="12" md="6">
                  <v-card
                    class="wallet-feature pa-4 h-100"
                    elevation="2"
                    rounded="lg"
                    color="green lighten-5"
                  >
                    <v-icon
                      icon="mdi-bank-transfer"
                      size="48"
                      class="mb-3"
                      color="success"
                    ></v-icon>
                    <h4 class="text-h6 font-weight-bold success--text mb-2">
                      سحب الأرباح
                    </h4>
                    <p class="text-body-2 text--primary mb-0">
                      يمكنك طلب سحب رصيدك في أي وقت. قم بتقديم طلب سحب مع إرفاق
                      رقم محفظة إلكترونية أخرى خاصة بك (مثل فودافون كاش).
                    </p>
                  </v-card>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>

          <!-- التزامنا بالشفافية -->
          <v-card elevation="4" rounded="xl" class="mb-8">
            <v-card-title class="section-header pa-6">
              <v-icon
                icon="mdi-shield-check"
                size="40"
                class="me-3"
                color="info"
              ></v-icon>
              <div>
                <h3 class="text-h5 font-weight-bold primary--text">
                  4. التزامنا بالشفافية والمسؤولية
                </h3>
              </div>
            </v-card-title>

            <v-card-text class="pa-6 pt-0">
              <p class="text-body-1 text--primary">
                باستخدامك لموقع "زوسر"، فإنك توافق على الالتزام بهذه الشروط
                والأحكام. نحن نلتزم من جانبنا بتطبيق النظام بمنتهى الدقة
                والشفافية لضمان وصول مكافآتك إليك في أسرع وقت ممكن.
              </p>
            </v-card-text>
          </v-card>

          <!-- النصيحة القانونية -->
          <v-card
            elevation="6"
            rounded="xl"
            class="mb-8 legal-notice"
            color="warning lighten-4"
          >
            <v-card-title class="pa-6">
              <v-icon
                icon="mdi-gavel"
                size="40"
                class="me-3"
                color="warning darken-2"
              ></v-icon>
              <h3 class="text-h5 font-weight-bold warning--text text--darken-2">
                نصيحة قانونية
              </h3>
            </v-card-title>

            <v-card-text class="pa-6 pt-0">
              <v-alert type="warning" prominent class="mb-0" color="warning">
                <v-alert-title class="text-h6 mb-3">
                  إقرار وموافقة
                </v-alert-title>
                "يقر العميل ويوافق على جميع الشروط والأحكام المذكورة أعلاه،
                ويعتبر إتمامه لعملية الشراء بمثابة موافقة صريحة وغير قابلة للنقض
                على سياسة الكاش باك، بما في ذلك شرط عدم إمكانية استرجاع المنتج
                بعد الحصول على الكاش باك."
              </v-alert>
            </v-card-text>
          </v-card>

          <!-- الخاتمة -->
          <v-card elevation="4" rounded="xl" class="conclusion-card">
            <div class="conclusion-gradient pa-8 text-center">
              <v-icon
                icon="mdi-star-circle"
                size="80"
                class="mb-4"
                color="white"
              ></v-icon>
              <h3 class="text-h4 font-weight-bold white--text mb-4">
                انضم إلينا اليوم!
              </h3>
              <p class="text-h6 white--text opacity-90 mb-6">
                نحن في زوسر نؤمن أن التسوق يجب أن يكون تجربة ممتعة ومجزية. انضم
                إلينا اليوم واستفد من فرص الكاش باك التي لا تنتهي
              </p>
              <v-btn
                color="white"
                variant="elevated"
                size="large"
                rounded="pill"
                class="px-8 py-3"
                :to="{ name: 'home' }"
              >
                <v-icon icon="mdi-shopping" class="me-2"></v-icon>
                ابدأ التسوق الآن
              </v-btn>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: "TermsOfUse",
  mounted() {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  },
};
</script>

<style lang="scss" scoped>
.terms-page {
  direction: rtl;
  min-height: 100vh;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.hero-section {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  border-bottom: 3px solid #ad8e35;
  direction: rtl;
}

.hero-icon {
  animation: float 3s ease-in-out infinite;
  direction: rtl;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.welcome-gradient {
  background: linear-gradient(135deg, #ad8e35 0%, #d4af37 100%);
}

.conclusion-gradient {
  background: linear-gradient(135deg, #ad8e35 0%, #d4af37 100%);
}

.section-header {
  border-bottom: 2px solid #f0f0f0;
  background: linear-gradient(
    90deg,
    rgba(173, 142, 53, 0.05) 0%,
    transparent 100%
  );
}

.cashback-feature,
.wallet-feature {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  direction: rtl;
}

.cashback-feature:hover,
.wallet-feature:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.legal-notice {
  direction: rtl;
  border: 2px solid #ff9800;
}

.conclusion-card {
  overflow: hidden;
  direction: rtl;
}

/* تخصيص الألوان */
.primary--text {
  direction: rtl;

  color: #333 !important;
}

.accent {
  background: linear-gradient(45deg, #ad8e35, #d4af37) !important;
}

.accent--text {
  color: #ad8e35 !important;
}

/* تحسينات للتجاوب */
@media (max-width: 960px) {
  .display-1 {
    font-size: 2.2rem !important;
  }

  .hero-section {
    padding: 3rem 0 !important;
  }

  .hero-icon {
    width: 60px !important;
    height: 60px !important;
  }
}

@media (max-width: 600px) {
  .display-1 {
    font-size: 2rem !important;
  }

  .text-h4 {
    font-size: 1.5rem !important;
  }

  .text-h5 {
    font-size: 1.25rem !important;
  }

  .section-header {
    flex-direction: column;
    text-align: center;

    .v-icon {
      margin-bottom: 1rem !important;
      margin-right: 0 !important;
      direction: rtl;
    }
  }

  .cashback-feature,
  .wallet-feature {
    margin-bottom: 1rem;
  }
}

/* تحسينات إضافية للـ RTL */
[dir="rtl"] .v-list-item__prepend {
  margin-inline-end: 16px;
  margin-inline-start: 0;
}

/* تحسين مظهر البطاقات */
.v-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  direction: rtl;
}

.v-card:hover {
  transform: translateY(-2px);
}

/* تحسين الأزرار */
.v-btn {
  text-transform: none !important;
  letter-spacing: normal !important;
  direction: rtl;
}

/* تحسين الـ divider */
.v-divider {
  border-radius: 2px;
}

/* تأثيرات الحركة */
.v-card,
.v-btn,
.v-alert {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  direction: rtl;
}

/* تحسين الـ scrolling */
html {
  scroll-behavior: smooth;
}

/* تحسين النصوص */
.text-body-1,
.text-body-2 {
  line-height: 1.6;
}

/* تحسين الأيقونات */
.v-icon {
  transition: all 0.3s ease;
}

/* تحسين المسافات */
.pa-4 {
  padding: 1.5rem !important;
}
.pa-6 {
  padding: 2rem !important;
}
.pa-8 {
  padding: 2.5rem !important;
}

/* تحسين الظلال */
.elevation-4 {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
}

.elevation-6 {
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.15) !important;
}
</style>
