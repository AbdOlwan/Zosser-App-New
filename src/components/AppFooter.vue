<!-- AppFooter.vue -->
<template>
  <v-footer class="footer" elevation="4">
    <v-container fluid>
      <!-- تطبيق التوسيط على المحتوى الرئيسي -->
      <v-row justify="center">
        <v-col cols="12" md="11" lg="10" xl="8">
          <v-row justify="center" align="center" class="footer-main">
            <!-- قسم الشعار -->
            <v-col cols="12" md="4" class="text-center text-md-start">
              <div class="footer-logo mb-3">
                <v-icon
                  icon="mdi-store"
                  size="large"
                  class="me-2 footer-logo-icon"
                ></v-icon>
                زوسر
              </div>
              <p class="footer-description text-body-2 mb-0">
                متجرك الموثوق للتسوق الإلكتروني بأفضل الأسعار
              </p>
            </v-col>

            <!-- قسم الروابط -->
            <v-col cols="12" md="4" class="text-center">
              <h3 class="footer-section-title mb-3">الروابط السريعة</h3>
              <nav class="footer-links">
                <v-btn
                  variant="text"
                  color="accent"
                  class="footer-link"
                  :to="{ name: 'home' }"
                  exact
                >
                  <v-icon icon="mdi-home" class="me-1"></v-icon>
                  الصفحة الرئيسية
                </v-btn>

                <v-btn
                  variant="text"
                  color="accent"
                  class="footer-link"
                  :to="{ name: 'products' }"
                >
                  <v-icon icon="mdi-shopping" class="me-1"></v-icon>
                  المنتجات
                </v-btn>

                <!-- <v-btn
                  variant="text"
                  color="accent"
                  class="footer-link"
                  :to="{ name: 'about' }"
                >
                  <v-icon icon="mdi-information" class="me-1"></v-icon>
                  من نحن
                </v-btn> -->

                <!-- <v-btn
                  variant="text"
                  color="accent"
                  class="footer-link"
                  :to="{ name: 'contact' }"
                >
                  <v-icon icon="mdi-phone" class="me-1"></v-icon>
                  اتصل بنا
                </v-btn> -->
              </nav>
            </v-col>

            <!-- قسم وسائل التواصل -->
            <v-col cols="12" md="4" class="text-center text-md-end">
              <h3 class="footer-section-title mb-3">تواصل معنا</h3>
              <div class="social-links mb-3">
                <v-btn
                  icon
                  variant="outlined"
                  size="small"
                  color="accent"
                  class="social-btn ma-1"
                  href="https://facebook.com"
                  target="_blank"
                >
                  <v-icon icon="mdi-facebook"></v-icon>
                </v-btn>

                <v-btn
                  icon
                  variant="outlined"
                  size="small"
                  color="accent"
                  class="social-btn ma-1"
                  href="https://twitter.com"
                  target="_blank"
                >
                  <v-icon icon="mdi-twitter"></v-icon>
                </v-btn>

                <v-btn
                  icon
                  variant="outlined"
                  size="small"
                  color="accent"
                  class="social-btn ma-1"
                  href="https://instagram.com"
                  target="_blank"
                >
                  <v-icon icon="mdi-instagram"></v-icon>
                </v-btn>

                <v-btn
                  icon
                  variant="outlined"
                  size="small"
                  color="accent"
                  class="social-btn ma-1"
                  href="https://whatsapp.com"
                  target="_blank"
                >
                  <v-icon icon="mdi-whatsapp"></v-icon>
                </v-btn>
              </div>

              <!-- معلومات الاتصال -->
              <div class="contact-info">
                <div class="contact-item mb-1">
                  <v-icon icon="mdi-email" size="small" class="me-2"></v-icon>
                  <span class="text-body-2">info@zoser.com</span>
                </div>
                <div class="contact-item">
                  <v-icon icon="mdi-phone" size="small" class="me-2"></v-icon>
                  <span class="text-body-2">+20 123 456 7890</span>
                </div>
                <div class="contact-item mt-1">
                  <v-icon icon="mdi-cash" size="small" class="me-2"></v-icon>
                  <span class="text-body-2">الأسعار بالجنيه المصري</span>
                </div>
              </div>
            </v-col>
          </v-row>

          <!-- قسم حقوق الطبع والنشر -->
          <v-divider class="my-4"></v-divider>

          <v-row justify="center">
            <v-col cols="12" class="text-center">
              <div class="footer-bottom">
                <p class="footer-copyright text-body-2 mb-2">
                  © {{ new Date().getFullYear() }} زوسر. جميع الحقوق محفوظة.
                </p>

                <!-- روابط السياسات -->
                <div class="policy-links">
                  <v-btn
                    variant="text"
                    size="small"
                    color="accent"
                    class="policy-link"
                  >
                    سياسة الخصوصية
                  </v-btn>

                  <v-divider vertical class="mx-2"></v-divider>

                  <v-btn
                    variant="text"
                    size="small"
                    color="accent"
                    class="policy-link"
                    :to="{ name: 'TermsOfUse' }"
                  >
                    شروط الاستخدام
                  </v-btn>

                  <v-divider vertical class="mx-2"></v-divider>

                  <v-btn
                    variant="text"
                    size="small"
                    color="accent"
                    class="policy-link"
                    :to="{ name: 'TermsOfUse' }"
                  >
                    سياسة الإرجاع والاستبدال
                  </v-btn>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

<script>
export default {
  name: "AppFooter",
  data() {
    return {
      currentYear: new Date().getFullYear(),
    };
  },
};
</script>

<style lang="scss" scoped>
.footer {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%) !important;
  color: #333 !important;
  border-top: 3px solid #ad8e35;
  margin-top: auto;
}

.footer-main {
  padding: 2rem 0;
}

.footer-logo {
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (min-width: 960px) {
    justify-content: flex-start;
  }
}

.footer-logo-icon {
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.footer-description {
  color: #666 !important;
  max-width: 280px;
  margin: 0 auto;
  line-height: 1.4;

  @media (min-width: 960px) {
    margin: 0;
  }
}

.footer-section-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 1rem;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;
}

.footer-link {
  text-transform: none !important;
  font-weight: 500;
  justify-content: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background-color: rgba(173, 142, 53, 0.1);
    transform: translateY(-1px);
  }
}

.social-links {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;

  @media (min-width: 960px) {
    justify-content: flex-end;
  }
}

.social-btn {
  border: 2px solid #ad8e35 !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background-color: #ad8e35 !important;
    color: white !important;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(173, 142, 53, 0.3);
  }
}

.contact-info {
  text-align: center;

  @media (min-width: 960px) {
    text-align: left;
  }
}

.contact-item {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  transition: color 0.3s ease;

  @media (min-width: 960px) {
    justify-content: flex-end;
  }

  &:hover {
    color: #ad8e35;
  }

  .v-icon {
    color: #ad8e35;
  }
}

.footer-bottom {
  padding-top: 1rem;
}

.footer-copyright {
  color: #666 !important;
  font-weight: 500;
}

.policy-links {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.policy-link {
  text-transform: none !important;
  font-size: 0.85rem;
  font-weight: 400;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background-color: rgba(173, 142, 53, 0.1);
    transform: translateY(-1px);
  }
}

// تحسينات للشاشات الصغيرة
@media (max-width: 599px) {
  .footer {
    padding: 1rem 0 !important;
  }

  .footer-main {
    padding: 1rem 0;
  }

  .footer-logo {
    font-size: 2rem;
    margin-bottom: 1rem;
  }

  .footer-section-title {
    font-size: 1.1rem;
    margin-bottom: 0.8rem;
  }

  .social-links {
    margin-bottom: 1rem;
  }

  .social-btn {
    margin: 0.2rem;
  }

  .policy-links {
    flex-direction: column;
    gap: 0.2rem;
  }

  .policy-links .v-divider {
    display: none;
  }

  .contact-item {
    font-size: 0.9rem;
  }
}

// تحسينات للشاشات المتوسطة
@media (min-width: 600px) and (max-width: 959px) {
  .footer-logo {
    font-size: 2.2rem;
  }

  .footer-links {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
  }
}

// تأثيرات الحركة المحسنة
.v-btn {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.v-icon {
  transition: all 0.3s ease;
}

// تحسين RTL
.v-footer {
  direction: rtl;
  text-align: right;
}

// تحسين الألوان في الوضع المظلم
.v-theme--dark {
  .footer {
    background: linear-gradient(135deg, #1e1e1e 0%, #2d2d2d 100%) !important;
    border-top-color: #d4af37;
  }

  .footer-section-title {
    color: #ffffff;
  }

  .footer-description {
    color: #cccccc !important;
  }

  .contact-item {
    color: #cccccc;

    &:hover {
      color: #d4af37;
    }

    .v-icon {
      color: #d4af37;
    }
  }

  .footer-copyright {
    color: #aaaaaa !important;
  }

  .social-btn {
    border-color: #d4af37 !important;

    &:hover {
      background-color: #d4af37 !important;
    }
  }
}

// تحسينات إضافية للتناسق
.footer-link,
.policy-link {
  border-radius: 8px;
  padding: 8px 16px;
}

.social-btn {
  border-radius: 50%;
}

// تأثير التمرير السلس
html {
  scroll-behavior: smooth;
}
</style>
