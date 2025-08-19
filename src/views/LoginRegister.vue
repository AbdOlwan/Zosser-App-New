<template>
  <v-container fluid class="auth-container pa-0">
    <!-- زر العودة للرئيسية -->
    <v-btn
      icon
      class="back-home-btn"
      @click="goHome"
      variant="text"
      size="large"
    >
      <v-icon>mdi-home</v-icon>
    </v-btn>

    <!-- بطاقة تسجيل الدخول -->
    <v-card
      v-show="activeForm === 'login'"
      class="auth-card mx-auto"
      elevation="12"
      rounded="xl"
    >
      <!-- رأس البطاقة -->
      <v-card-title class="auth-header pa-0">
        <div class="header-content">
          <div class="logo-section">
            <h1 class="logo-text">زوسر</h1>
            <p class="subtitle-text">تسجيل الدخول</p>
          </div>
        </div>
      </v-card-title>

      <!-- محتوى البطاقة -->
      <v-card-text class="auth-body">
        <!-- رسالة النجاح -->
        <v-alert
          v-if="loginSuccess"
          type="success"
          variant="tonal"
          class="mb-4"
          border="start"
          rounded="lg"
        >
          {{ loginSuccess }}
          <div v-if="redirectPath" class="mt-2 text-caption">
            سيتم توجيهك إلى {{ redirectPathName }} خلال لحظات...
          </div>
        </v-alert>

        <!-- نموذج تسجيل الدخول -->
        <v-form @submit.prevent="handleLogin" ref="loginForm">
          <!-- حقل رقم الموبايل -->
          <v-text-field
            ref="loginPhoneInput"
            v-model="loginPhone"
            label="رقم الموبايل"
            placeholder="01xxxxxxxxx"
            type="tel"
            variant="outlined"
            color="accent"
            class="mb-3"
            :error-messages="loginPhoneError"
            :loading="loginLoading"
            prepend-inner-icon="mdi-phone"
            dir="ltr"
            hide-details="auto"
            maxlength="11"
          ></v-text-field>

          <!-- حقل كلمة المرور -->
          <v-text-field
            ref="loginPasswordInput"
            v-model="loginPassword"
            label="كلمة المرور"
            placeholder="••••••••"
            :type="showLoginPassword ? 'text' : 'password'"
            variant="outlined"
            color="accent"
            class="mb-3"
            :error-messages="loginPasswordError"
            :loading="loginLoading"
            prepend-inner-icon="mdi-lock"
            :append-inner-icon="showLoginPassword ? 'mdi-eye' : 'mdi-eye-off'"
            @click:append-inner="showLoginPassword = !showLoginPassword"
            hide-details="auto"
            autocomplete="current-password"
          ></v-text-field>

          <!-- خيار تذكرني -->
          <v-checkbox
            v-model="loginRemember"
            label="تذكرني"
            color="accent"
            class="mb-4"
            hide-details
          ></v-checkbox>

          <!-- زر تسجيل الدخول -->
          <v-btn
            type="submit"
            color="accent"
            variant="flat"
            size="large"
            block
            class="submit-btn mb-4"
            :loading="loginLoading"
            :disabled="loginLoading"
            rounded="lg"
          >
            <template v-if="!loginLoading">
              <v-icon start>mdi-login</v-icon>
              تسجيل الدخول
            </template>
            <template v-else> جاري التحميل... </template>
          </v-btn>

          <!-- رابط نسيت كلمة المرور -->
          <div class="text-center mb-4">
            <v-btn
              variant="text"
              color="accent"
              @click="showForgotPassword"
              size="small"
            >
              نسيت كلمة المرور؟
            </v-btn>
          </div>

          <!-- التبديل للتسجيل -->
          <v-divider class="mb-4"></v-divider>
          <div class="text-center">
            <span class="text-body-2 text-medium-emphasis me-2">
              ليس لديك حساب؟
            </span>
            <v-btn
              variant="text"
              color="accent"
              @click="switchForm('register')"
              size="small"
              class="font-weight-bold"
            >
              إنشاء حساب جديد
            </v-btn>
          </div>
        </v-form>
      </v-card-text>
    </v-card>

    <!-- بطاقة التسجيل -->
    <v-card
      v-show="activeForm === 'register'"
      class="auth-card mx-auto"
      elevation="12"
      rounded="xl"
    >
      <!-- رأس البطاقة -->
      <v-card-title class="auth-header pa-0">
        <div class="header-content">
          <div class="logo-section">
            <h1 class="logo-text">زوسر</h1>
            <p class="subtitle-text">إنشاء حساب جديد</p>
          </div>
        </div>
      </v-card-title>

      <!-- محتوى البطاقة -->
      <v-card-text class="auth-body">
        <!-- رسالة النجاح -->
        <v-alert
          v-if="registerSuccess"
          type="success"
          variant="tonal"
          class="mb-4"
          border="start"
          rounded="lg"
        >
          {{ registerSuccess }}
        </v-alert>

        <!-- نموذج التسجيل -->
        <v-form @submit.prevent="handleRegister" ref="registerForm">
          <!-- حقل الاسم الكامل -->
          <v-text-field
            ref="registerNameInput"
            v-model="registerName"
            label="الاسم كاملاً"
            placeholder="أدخل اسمك الكامل"
            type="text"
            variant="outlined"
            color="accent"
            class="mb-3"
            :error-messages="registerNameError"
            :loading="registerLoading"
            prepend-inner-icon="mdi-account"
            hide-details="auto"
          ></v-text-field>

          <!-- حقل رقم الموبايل -->
          <v-text-field
            ref="registerPhoneInput"
            v-model="registerPhone"
            label="رقم الموبايل"
            placeholder="01xxxxxxxxx"
            type="tel"
            variant="outlined"
            color="accent"
            class="mb-3"
            :error-messages="registerPhoneError"
            :loading="registerLoading"
            prepend-inner-icon="mdi-phone"
            dir="ltr"
            hide-details="auto"
            maxlength="11"
          ></v-text-field>

          <!-- حقل كلمة المرور -->
          <v-text-field
            ref="registerPasswordInput"
            v-model="registerPassword"
            label="كلمة المرور"
            placeholder="••••••••"
            :type="showRegisterPassword ? 'text' : 'password'"
            variant="outlined"
            color="accent"
            class="mb-3"
            :error-messages="registerPasswordError"
            :loading="registerLoading"
            prepend-inner-icon="mdi-lock"
            :append-inner-icon="
              showRegisterPassword ? 'mdi-eye' : 'mdi-eye-off'
            "
            @click:append-inner="showRegisterPassword = !showRegisterPassword"
            hide-details="auto"
            autocomplete="new-password"
          ></v-text-field>

          <!-- حقل تأكيد كلمة المرور -->
          <v-text-field
            ref="registerConfirmPasswordInput"
            v-model="registerConfirmPassword"
            label="تأكيد كلمة المرور"
            placeholder="••••••••"
            :type="showRegisterConfirmPassword ? 'text' : 'password'"
            variant="outlined"
            color="accent"
            class="mb-3"
            :error-messages="registerConfirmPasswordError"
            :loading="registerLoading"
            prepend-inner-icon="mdi-lock-check"
            :append-inner-icon="
              showRegisterConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'
            "
            @click:append-inner="
              showRegisterConfirmPassword = !showRegisterConfirmPassword
            "
            hide-details="auto"
            autocomplete="new-password"
          ></v-text-field>

          <!-- خيار تذكرني -->
          <v-checkbox
            v-model="registerRemember"
            label="تذكرني"
            color="accent"
            class="mb-4"
            hide-details
          ></v-checkbox>

          <!-- زر إنشاء الحساب -->
          <v-btn
            type="submit"
            color="accent"
            variant="flat"
            size="large"
            block
            class="submit-btn mb-4"
            :loading="registerLoading"
            :disabled="registerLoading"
            rounded="lg"
          >
            <template v-if="!registerLoading">
              <v-icon start>mdi-account-plus</v-icon>
              إنشاء الحساب
            </template>
            <template v-else> جاري التحميل... </template>
          </v-btn>

          <!-- التبديل لتسجيل الدخول -->
          <v-divider class="mb-4"></v-divider>
          <div class="text-center">
            <span class="text-body-2 text-medium-emphasis me-2">
              لديك حساب بالفعل؟
            </span>
            <v-btn
              variant="text"
              color="accent"
              @click="switchForm('login')"
              size="small"
              class="font-weight-bold"
            >
              تسجيل الدخول
            </v-btn>
          </div>
        </v-form>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script>
import { ref, nextTick, inject } from "vue";
import { useRouter } from "vue-router";

export default {
  name: "LoginRegister",
  setup() {
    const router = useRouter();
    const showNotification = inject("showNotification");

    // المراجع للحقول
    const loginPhoneInput = ref(null);
    const loginPasswordInput = ref(null);
    const registerNameInput = ref(null);
    const registerPhoneInput = ref(null);
    const registerPasswordInput = ref(null);
    const registerConfirmPasswordInput = ref(null);
    const loginForm = ref(null);
    const registerForm = ref(null);

    // حالات نموذج تسجيل الدخول
    const activeForm = ref("login");
    const loginPhone = ref("");
    const loginPassword = ref("");
    const loginRemember = ref(true);
    const loginPhoneError = ref("");
    const loginPasswordError = ref("");
    const loginSuccess = ref("");
    const loginLoading = ref(false);
    const showLoginPassword = ref(false);

    // حالات نموذج التسجيل
    const registerName = ref("");
    const registerPhone = ref("");
    const registerPassword = ref("");
    const registerConfirmPassword = ref("");
    const registerRemember = ref(true);
    const registerNameError = ref("");
    const registerPhoneError = ref("");
    const registerPasswordError = ref("");
    const registerConfirmPasswordError = ref("");
    const registerSuccess = ref("");
    const registerLoading = ref(false);
    const showRegisterPassword = ref(false);
    const showRegisterConfirmPassword = ref(false);

    // إعدادات API
    const API_BASE_URL = "https://elzook.runasp.net/api/v1/auth";

    // بيانات المستخدم
    const userData = ref({
      currentUser: null,
      authToken: null,
      refreshToken: null,
    });

    const redirectAfterAuth = () => {
      const redirectPath = router.currentRoute.value.query.redirect;
      if (redirectPath) {
        router.push(redirectPath);
      } else {
        router.push("/");
      }
    };

    // دالة التمرير إلى أول خطأ
    const scrollToFirstError = (errorChecks) => {
      nextTick(() => {
        for (const check of errorChecks) {
          if (check.error.value) {
            check.ref.value?.$el?.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
            break;
          }
        }
      });
    };

    const saveUserData = (authData, rememberMe) => {
      userData.value = {
        currentUser: {
          userId: authData.userId,
          fullName: authData.fullName,
          phoneNumber: authData.phoneNumber,
          email: authData.email,
          customerId: authData.customerId,
          roles: authData.roles,
        },
        authToken: authData.token,
        refreshToken: authData.refreshToken,
      };

      if (rememberMe) {
        sessionStorage.removeItem("userData");
        localStorage.setItem("userData", JSON.stringify(userData.value));
      } else {
        localStorage.removeItem("userData");
        sessionStorage.setItem("userData", JSON.stringify(userData.value));
      }

      window.dispatchEvent(new CustomEvent("userStateChanged"));
    };

    const loginUser = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phoneNumber: loginPhone.value,
            password: loginPassword.value,
          }),
        });

        const result = await response.json();

        if (result.isSuccess) {
          saveUserData(result.data, loginRemember.value);
          loginSuccess.value = result.message || "تم تسجيل الدخول بنجاح!";
          if (showNotification) {
            showNotification("تم تسجيل الدخول بنجاح!", "success");
          }
          return { success: true };
        } else {
          loginPasswordError.value =
            result.message || "بيانات الدخول غير صحيحة";
          if (showNotification) {
            showNotification("بيانات الدخول غير صحيحة", "error");
          }
          return { success: false };
        }
      } catch (error) {
        console.error("Login error:", error);
        loginPasswordError.value = "حدث خطأ في الاتصال بالخادم.";
        if (showNotification) {
          showNotification("حدث خطأ في الاتصال بالخادم", "error");
        }
        return { success: false };
      }
    };

    const registerUser = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: registerName.value,
            phoneNumber: registerPhone.value,
            password: registerPassword.value,
          }),
        });

        const result = await response.json();

        if (result.isSuccess) {
          saveUserData(result.data, registerRemember.value);
          registerSuccess.value = result.message || "تم إنشاء الحساب بنجاح!";
          if (showNotification) {
            showNotification("تم إنشاء الحساب بنجاح!", "success");
          }
          return { success: true };
        } else {
          if (result.errors && result.errors.length > 0) {
            result.errors.forEach((error) => {
              const lowerCaseError = error.toLowerCase();
              if (
                lowerCaseError.includes("phone") ||
                lowerCaseError.includes("هاتف")
              ) {
                registerPhoneError.value = error;
              } else if (
                lowerCaseError.includes("name") ||
                lowerCaseError.includes("اسم")
              ) {
                registerNameError.value = error;
              } else if (lowerCaseError.includes("pass")) {
                registerPasswordError.value = error;
              } else {
                registerPasswordError.value = error;
              }
            });
          } else {
            registerPasswordError.value = result.message || "فشل إنشاء الحساب";
          }
          if (showNotification) {
            showNotification("حدث خطأ أثناء إنشاء الحساب", "error");
          }
          return { success: false };
        }
      } catch (error) {
        console.error("Register error:", error);
        registerPhoneError.value = "حدث خطأ في الاتصال بالخادم.";
        if (showNotification) {
          showNotification("حدث خطأ في الاتصال بالخادم", "error");
        }
        return { success: false };
      }
    };

    const handleLogin = async () => {
      clearErrors();
      let isValid = true;

      const phoneRegex = /^(010|011|012|015)[0-9]{8}$/;
      if (!loginPhone.value) {
        loginPhoneError.value = "رقم الموبايل مطلوب";
        isValid = false;
      } else if (!phoneRegex.test(loginPhone.value)) {
        loginPhoneError.value = "الرجاء إدخال رقم هاتف مصري صالح (11 رقم)";
        isValid = false;
      }

      if (!loginPassword.value) {
        loginPasswordError.value = "كلمة المرور مطلوبة";
        isValid = false;
      } else if (loginPassword.value.length < 6) {
        loginPasswordError.value = "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
        isValid = false;
      }

      if (!isValid) {
        scrollToFirstError([
          { ref: loginPhoneInput, error: loginPhoneError },
          { ref: loginPasswordInput, error: loginPasswordError },
        ]);
        return;
      }

      loginLoading.value = true;
      const result = await loginUser();
      if (result.success) {
        setTimeout(redirectAfterAuth, 1500);
      } else {
        scrollToFirstError([
          { ref: loginPhoneInput, error: loginPhoneError },
          { ref: loginPasswordInput, error: loginPasswordError },
        ]);
      }
      loginLoading.value = false;
    };

    const handleRegister = async () => {
      clearErrors();
      let isValid = true;

      if (!registerName.value) {
        registerNameError.value = "الاسم الكامل مطلوب";
        isValid = false;
      } else if (registerName.value.length < 3) {
        registerNameError.value = "الاسم يجب أن يكون 3 أحرف على الأقل";
        isValid = false;
      }

      const phoneRegex = /^(010|011|012|015)[0-9]{8}$/;
      if (!registerPhone.value) {
        registerPhoneError.value = "رقم الموبايل مطلوب";
        isValid = false;
      } else if (!phoneRegex.test(registerPhone.value)) {
        registerPhoneError.value = "الرجاء إدخال رقم هاتف مصري صالح (11 رقم)";
        isValid = false;
      }

      if (!registerPassword.value) {
        registerPasswordError.value = "كلمة المرور مطلوبة";
        isValid = false;
      } else if (registerPassword.value.length < 6) {
        registerPasswordError.value =
          "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
        isValid = false;
      }

      if (registerPassword.value !== registerConfirmPassword.value) {
        registerConfirmPasswordError.value = "كلمتا المرور غير متطابقتين";
        isValid = false;
      }

      if (!isValid) {
        scrollToFirstError([
          { ref: registerNameInput, error: registerNameError },
          { ref: registerPhoneInput, error: registerPhoneError },
          { ref: registerPasswordInput, error: registerPasswordError },
          {
            ref: registerConfirmPasswordInput,
            error: registerConfirmPasswordError,
          },
        ]);
        return;
      }

      registerLoading.value = true;
      const result = await registerUser();
      if (result.success) {
        setTimeout(redirectAfterAuth, 1500);
      } else {
        scrollToFirstError([
          { ref: registerNameInput, error: registerNameError },
          { ref: registerPhoneInput, error: registerPhoneError },
          { ref: registerPasswordInput, error: registerPasswordError },
          {
            ref: registerConfirmPasswordInput,
            error: registerConfirmPasswordError,
          },
        ]);
      }
      registerLoading.value = false;
    };

    const switchForm = (formType) => {
      activeForm.value = formType;
      clearErrors();
    };

    const goHome = () => {
      router.push("/");
    };

    const showForgotPassword = () => {
      if (showNotification) {
        showNotification("سيتم توجيهك لصفحة استعادة كلمة المرور", "info");
      }
      // يمكنك إضافة التوجيه لصفحة استعادة كلمة المرور هنا
    };

    const clearErrors = () => {
      loginPhoneError.value = "";
      loginPasswordError.value = "";
      loginSuccess.value = "";

      registerNameError.value = "";
      registerPhoneError.value = "";
      registerPasswordError.value = "";
      registerConfirmPasswordError.value = "";
      registerSuccess.value = "";
    };

    return {
      // الحالات
      activeForm,
      loginPhone,
      loginPassword,
      loginRemember,
      loginPhoneError,
      loginPasswordError,
      loginSuccess,
      loginLoading,
      showLoginPassword,

      registerName,
      registerPhone,
      registerPassword,
      registerConfirmPassword,
      registerRemember,
      registerNameError,
      registerPhoneError,
      registerPasswordError,
      registerConfirmPasswordError,
      registerSuccess,
      registerLoading,
      showRegisterPassword,
      showRegisterConfirmPassword,

      // المراجع
      loginPhoneInput,
      loginPasswordInput,
      registerNameInput,
      registerPhoneInput,
      registerPasswordInput,
      registerConfirmPasswordInput,
      loginForm,
      registerForm,

      // الطرق
      switchForm,
      goHome,
      showForgotPassword,
      handleLogin,
      handleRegister,
    };
  },
};
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 1rem;
}

.back-home-btn {
  position: fixed !important;
  top: 1rem;
  right: 1rem;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.9) !important;
  backdrop-filter: blur(10px);
  color: rgb(var(--v-theme-accent)) !important;
  border: 1px solid rgba(173, 142, 53, 0.2);
}

.back-home-btn:hover {
  background: rgba(173, 142, 53, 0.1) !important;
  transform: scale(1.05);
}

.auth-card {
  width: 100%;
  max-width: 440px;
  background: rgba(255, 255, 255, 0.95) !important;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  animation: slideUp 0.6s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.auth-header {
  background: linear-gradient(135deg, #ad8e35 0%, #d4af37 100%);
  position: relative;
  overflow: hidden;
}

.auth-header::before {
  content: "";
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.1) 0%,
    transparent 70%
  );
  animation: shimmer 4s ease-in-out infinite;
}

@keyframes shimmer {
  0%,
  100% {
    transform: translateX(-100%) translateY(-100%) rotate(0deg);
  }
  50% {
    transform: translateX(0%) translateY(0%) rotate(180deg);
  }
}

.header-content {
  padding: 3rem 2rem;
  text-align: center;
  position: relative;
  z-index: 2;
}

.logo-section {
  color: white;
}

.logo-text {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  letter-spacing: 2px;
}

.subtitle-text {
  font-size: 1.1rem;
  opacity: 0.95;
  font-weight: 500;
  margin: 0;
}

.auth-body {
  padding: 2.5rem 2rem !important;
}

.submit-btn {
  font-weight: 700 !important;
  letter-spacing: 0.5px;
  height: 56px !important;
  position: relative;
  overflow: hidden;
}

.submit-btn::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.2),
    transparent
  );
  transition: left 0.6s;
}

.submit-btn:hover::before {
  left: 100%;
}

/* تحسينات للحقول */
:deep(.v-field) {
  border-radius: 12px !important;
}

:deep(.v-field--focused) {
  box-shadow: 0 0 0 3px rgba(173, 142, 53, 0.1) !important;
}

:deep(.v-field--error) {
  animation: shake 0.4s ease-in-out;
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-5px);
  }
  75% {
    transform: translateX(5px);
  }
}

/* تحسينات للرسائل */
:deep(.v-alert) {
  border-radius: 12px !important;
}

/* تحسينات للشاشات الصغيرة */
@media (max-width: 600px) {
  .auth-container {
    padding: 0.5rem;
  }

  .auth-card {
    max-width: 100%;
    margin: 0;
    border-radius: 0 !important;
    min-height: 100vh;
  }

  .header-content {
    padding: 2rem 1.5rem;
  }

  .logo-text {
    font-size: 2rem;
  }

  .subtitle-text {
    font-size: 1rem;
  }

  .auth-body {
    padding: 2rem 1.5rem !important;
  }

  .back-home-btn {
    top: 0.75rem;
    right: 0.75rem;
  }
}

@media (max-width: 400px) {
  .auth-container {
    padding: 0;
  }

  .header-content {
    padding: 1.5rem 1rem;
  }

  .auth-body {
    padding: 1.5rem 1rem !important;
  }

  .logo-text {
    font-size: 1.8rem;
  }
}

/* تحسينات للتحريك السلس */
.auth-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* تحسين ألوان Vuetify للموضوع */
:deep(.v-theme--light) {
  --v-theme-accent: 173, 142, 53;
  --v-theme-accent-lighten-1: 212, 175, 55;
}

/* تخصيص ألوان الحقول */
:deep(.v-field--variant-outlined.v-field--focused .v-field__outline) {
  color: rgb(var(--v-theme-accent)) !important;
  border-width: 2px !important;
}

:deep(.v-field--variant-outlined .v-field__outline) {
  border-radius: 12px !important;
}

/* تحسين الأيقونات */
:deep(.v-field__prepend-inner) {
  color: rgb(var(--v-theme-accent)) !important;
  opacity: 0.8;
}

:deep(.v-field__append-inner) {
  color: rgb(var(--v-theme-accent)) !important;
  opacity: 0.8;
}

/* تحسين الـ checkbox */
:deep(.v-selection-control__wrapper) {
  color: rgb(var(--v-theme-accent)) !important;
}

/* تحسين الفواصل */
:deep(.v-divider) {
  opacity: 0.12;
  border-color: rgb(var(--v-theme-accent));
}

/* تحسين النصوص */
.text-medium-emphasis {
  color: rgba(0, 0, 0, 0.6) !important;
}

/* تأثيرات التركيز */
:deep(.v-btn:focus-visible) {
  box-shadow: 0 0 0 3px rgba(173, 142, 53, 0.2) !important;
}

/* تحسين مظهر التحميل */
:deep(.v-progress-linear) {
  border-radius: 4px;
}

/* تخصيص الرسائل التحذيرية */
:deep(.v-alert--border-start) {
  border-left-width: 4px !important;
}

/* تحسين المظهر العام للنماذج */
:deep(.v-form) {
  width: 100%;
}

/* إضافة تأثيرات hover للأزرار النصية */
:deep(.v-btn--variant-text:hover) {
  background-color: rgba(173, 142, 53, 0.08) !important;
}

/* تحسين مظهر الأزرار المعطلة */
:deep(.v-btn--disabled) {
  opacity: 0.6 !important;
}

/* تحسين التباعد في الشاشات الصغيرة جداً */
@media (max-width: 360px) {
  .header-content {
    padding: 1.25rem 0.75rem;
  }

  .auth-body {
    padding: 1.25rem 0.75rem !important;
  }

  .logo-text {
    font-size: 1.6rem;
  }

  .subtitle-text {
    font-size: 0.9rem;
  }
}

/* تحسين الانتقالات */
:deep(.v-btn) {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

:deep(.v-field) {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

/* تحسين مظهر الحقول عند التركيز */
:deep(.v-field--focused) {
  transform: translateY(-1px);
}

/* تحسين مظهر العناصر التفاعلية */
:deep(.v-checkbox) {
  transition: all 0.3s ease !important;
}

:deep(.v-checkbox:hover) {
  transform: scale(1.02);
}

/* إضافة تأثيرات للأزرار المخصصة */
:deep(.v-btn--size-large) {
  min-height: 56px !important;
}

/* تحسين مظهر الحقول في حالة الخطأ */
:deep(.v-field--error .v-field__outline) {
  animation: errorPulse 0.5s ease-in-out;
}

@keyframes errorPulse {
  0% {
    border-color: #e74c3c;
  }
  50% {
    border-color: #c0392b;
  }
  100% {
    border-color: #e74c3c;
  }
}

/* تحسين مظهر رسائل الخطأ */
:deep(.v-messages__message) {
  font-size: 0.875rem;
  font-weight: 500;
}

/* تحسين الظلال */
.auth-card {
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.12), 0 4px 25px rgba(0, 0, 0, 0.08) !important;
}

/* تحسين التدرجات اللونية */
.submit-btn {
  background: linear-gradient(45deg, #ad8e35, #d4af37) !important;
}

.submit-btn:hover {
  background: linear-gradient(45deg, #8b7129, #b8941f) !important;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(173, 142, 53, 0.3) !important;
}
</style>
