<template>
  <div class="auth-container">
    <button class="back-home" @click="goHome">🏠</button>

    <!-- Login Form -->
    <div v-show="activeForm === 'login'" class="form-page">
      <div class="auth-header">
        <div class="logo">زوسر</div>
        <div class="subtitle">تسجيل الدخول</div>
      </div>

      <div class="auth-body">
        <div v-if="loginSuccess" class="success-message">
          {{ loginSuccess }}
          <div v-if="redirectPath" class="redirect-message">
            سيتم توجيهك إلى {{ redirectPathName }} خلال لحظات...
          </div>
        </div>

        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label class="form-label">رقم الموبايل</label>
            <input
              type="tel"
              class="form-input"
              v-model="loginPhone"
              placeholder="01xxxxxxxxx"
              :class="{ error: loginPhoneError }"
            />
            <div v-if="loginPhoneError" class="error-message">
              {{ loginPhoneError }}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">كلمة المرور</label>
            <div class="password-input-container">
              <input
                :type="showLoginPassword ? 'text' : 'password'"
                class="form-input password-input"
                v-model="loginPassword"
                placeholder="••••••••"
                :class="{ error: loginPasswordError }"
              />
              <button
                type="button"
                class="password-toggle"
                @click="showLoginPassword = !showLoginPassword"
              >
                <span v-if="showLoginPassword">👁️</span>
                <span v-else>👁️‍🗨️</span>
              </button>
            </div>
            <div v-if="loginPasswordError" class="error-message">
              {{ loginPasswordError }}
            </div>
          </div>

          <div class="checkbox-group">
            <div
              class="checkbox"
              :class="{ checked: loginRemember }"
              @click="loginRemember = !loginRemember"
            ></div>
            <label
              class="checkbox-label"
              @click="loginRemember = !loginRemember"
              >تذكرني</label
            >
          </div>

          <button type="submit" class="submit-btn" :disabled="loginLoading">
            <span v-if="!loginLoading">تسجيل الدخول</span>
            <span v-else>جاري التحميل...</span>
          </button>
        </form>

        <div class="forgot-password">
          <a href="#" @click.prevent="showForgotPassword">نسيت كلمة المرور؟</a>
        </div>

        <div class="switch-form">
          <span>ليس لديك حساب؟ </span>
          <a href="#" @click.prevent="switchForm('register')"
            >إنشاء حساب جديد</a
          >
        </div>
      </div>
    </div>

    <!-- Register Form -->
    <div v-show="activeForm === 'register'" class="form-page">
      <div class="auth-header">
        <div class="logo">زوسر</div>
        <div class="subtitle">إنشاء حساب جديد</div>
      </div>

      <div class="auth-body">
        <div v-if="registerSuccess" class="success-message">
          {{ registerSuccess }}
        </div>

        <form @submit.prevent="handleRegister">
          <div class="form-group">
            <label class="form-label">الاسم كاملاً</label>
            <input
              type="text"
              class="form-input"
              v-model="registerName"
              placeholder="أدخل اسمك الكامل"
              :class="{ error: registerNameError }"
            />
            <div v-if="registerNameError" class="error-message">
              {{ registerNameError }}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">رقم الموبايل</label>
            <input
              type="tel"
              class="form-input"
              v-model="registerPhone"
              placeholder="01xxxxxxxxx"
              :class="{ error: registerPhoneError }"
            />
            <div v-if="registerPhoneError" class="error-message">
              {{ registerPhoneError }}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">كلمة المرور</label>
            <div class="password-input-container">
              <input
                :type="showRegisterPassword ? 'text' : 'password'"
                class="form-input password-input"
                v-model="registerPassword"
                placeholder="••••••••"
                :class="{ error: registerPasswordError }"
              />
              <button
                type="button"
                class="password-toggle"
                @click="showRegisterPassword = !showRegisterPassword"
              >
                <span v-if="showRegisterPassword">👁️</span>
                <span v-else>👁️‍🗨️</span>
              </button>
            </div>
            <div v-if="registerPasswordError" class="error-message">
              {{ registerPasswordError }}
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">تأكيد كلمة المرور</label>
            <div class="password-input-container">
              <input
                :type="showRegisterConfirmPassword ? 'text' : 'password'"
                class="form-input password-input"
                v-model="registerConfirmPassword"
                placeholder="••••••••"
                :class="{ error: registerConfirmPasswordError }"
              />
              <button
                type="button"
                class="password-toggle"
                @click="
                  showRegisterConfirmPassword = !showRegisterConfirmPassword
                "
              >
                <span v-if="showRegisterConfirmPassword">👁️</span>
                <span v-else>👁️‍🗨️</span>
              </button>
            </div>
            <div v-if="registerConfirmPasswordError" class="error-message">
              {{ registerConfirmPasswordError }}
            </div>
          </div>

          <div class="checkbox-group">
            <div
              class="checkbox"
              :class="{ checked: registerRemember }"
              @click="registerRemember = !registerRemember"
            ></div>
            <label
              class="checkbox-label"
              @click="registerRemember = !registerRemember"
              >تذكرني</label
            >
          </div>

          <button type="submit" class="submit-btn" :disabled="registerLoading">
            <span v-if="!registerLoading">إنشاء الحساب</span>
            <span v-else>جاري التحميل...</span>
          </button>
        </form>

        <div class="switch-form">
          <span>لديك حساب بالفعل؟ </span>
          <a href="#" @click.prevent="switchForm('login')">تسجيل الدخول</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from "vue";
import { useRouter } from "vue-router";

export default {
  name: "LoginRegister",
  setup() {
    const router = useRouter();

    // States for login form
    const activeForm = ref("login");
    const loginPhone = ref("");
    const loginPassword = ref("");
    const loginRemember = ref(true);
    const loginPhoneError = ref("");
    const loginPasswordError = ref("");
    const loginSuccess = ref("");
    const loginLoading = ref(false);
    const showLoginPassword = ref(false); // جديد: لإظهار/إخفاء كلمة المرور في تسجيل الدخول

    // States for register form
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
    const showRegisterPassword = ref(false); // جديد: لإظهار/إخفاء كلمة المرور في التسجيل
    const showRegisterConfirmPassword = ref(false); // جديد: لإظهار/إخفاء تأكيد كلمة المرور

    // API Configuration
    const API_BASE_URL = "https://elzook.runasp.net/api/v1/auth";

    // User data
    const userData = ref({
      currentUser: null,
      authToken: null,
      refreshToken: null,
    });

    // الدالة التي تقوم بالتوجيه بعد النجاح
    const redirectAfterAuth = () => {
      const redirectPath = router.currentRoute.value.query.redirect;
      if (redirectPath) {
        router.push(redirectPath); // التوجه للمسار المحفوظ
      } else {
        router.push("/"); // التوجه للرئيسية كخيار افتراضي
      }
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
          return { success: true };
        } else {
          loginPasswordError.value =
            result.message || "بيانات الدخول غير صحيحة";
          return { success: false };
        }
      } catch (error) {
        console.error("Login error:", error);
        loginPasswordError.value = "حدث خطأ في الاتصال بالخادم.";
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
          return { success: true };
        } else {
          // *** الجزء الجديد والمهم ***
          // توزيع رسائل الأخطاء القادمة من الخادم على الحقول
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
              } else if (
                lowerCaseError.includes("password") ||
                lowerCaseError.includes("مرور")
              ) {
                registerPasswordError.value = error;
              } else {
                // رسالة خطأ عامة في حال لم يتم تحديد الحقل
                registerPhoneError.value = error;
              }
            });
          } else {
            registerPhoneError.value = result.message || "فشل إنشاء الحساب";
          }
          return { success: false };
        }
      } catch (error) {
        console.error("Register error:", error);
        registerPhoneError.value = "حدث خطأ في الاتصال بالخادم.";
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

      if (!isValid) return;

      loginLoading.value = true;
      const result = await loginUser();
      if (result.success) {
        setTimeout(redirectAfterAuth, 500);
      }
      loginLoading.value = false;
    };

    const handleRegister = async () => {
      clearErrors(); // لمسح الأخطاء القديمة
      let isValid = true;

      // 1. التحقق من الاسم الكامل
      if (!registerName.value) {
        registerNameError.value = "الاسم الكامل مطلوب";
        isValid = false;
      } else if (registerName.value.length < 3) {
        registerNameError.value = "الاسم يجب أن يكون 3 أحرف على الأقل";
        isValid = false;
      }

      // 2. التحقق من رقم الموبايل (أكثر تفصيلاً)
      const phoneRegex = /^(010|011|012|015)[0-9]{8}$/;
      if (!registerPhone.value) {
        registerPhoneError.value = "رقم الموبايل مطلوب";
        isValid = false;
      } else if (!phoneRegex.test(registerPhone.value)) {
        registerPhoneError.value = "الرجاء إدخال رقم هاتف مصري صالح (11 رقم)";
        isValid = false;
      }

      // 3. التحقق من كلمة المرور
      if (!registerPassword.value) {
        registerPasswordError.value = "كلمة المرور مطلوبة";
        isValid = false;
      } else if (registerPassword.value.length < 6) {
        registerPasswordError.value =
          "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
        isValid = false;
      }

      // 4. التحقق من تطابق كلمتي المرور
      if (registerPassword.value !== registerConfirmPassword.value) {
        registerConfirmPasswordError.value = "كلمتا المرور غير متطابقتين";
        isValid = false;
      }

      if (!isValid) return; // إذا كانت البيانات غير صالحة، لا ترسل الطلب

      registerLoading.value = true;
      const result = await registerUser();
      if (result.success) {
        setTimeout(redirectAfterAuth, 500);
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
      alert("سيتم توجيهك لصفحة استعادة كلمة المرور");
    };

    const clearErrors = () => {
      // مسح أخطاء تسجيل الدخول
      loginPhoneError.value = "";
      loginPasswordError.value = "";
      loginSuccess.value = "";

      // مسح أخطاء التسجيل
      registerNameError.value = "";
      registerPhoneError.value = "";
      registerPasswordError.value = "";
      registerConfirmPasswordError.value = "";
      registerSuccess.value = "";
    };

    return {
      // States
      activeForm,
      loginPhone,
      loginPassword,
      loginRemember,
      loginPhoneError,
      loginPasswordError,
      loginSuccess,
      loginLoading,
      showLoginPassword, // جديد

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
      showRegisterPassword, // جديد
      showRegisterConfirmPassword, // جديد

      // Methods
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
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "Cairo", sans-serif;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
}

.auth-container {
  background: white;
  border-radius: 25px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  width: 100%;
  max-width: 450px;
  position: relative;
  left: 35%;
}

.auth-header {
  background: linear-gradient(135deg, #ad8e35 0%, #d4af37 100%);
  color: white;
  text-align: center;
  padding: 3rem 2rem 2rem;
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
  animation: shimmer 3s ease-in-out infinite;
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

.logo {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  position: relative;
  z-index: 2;
}

.subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  position: relative;
  z-index: 2;
}

.auth-body {
  padding: 2.5rem 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
  position: relative;
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
  font-size: 0.95rem;
}

.form-input {
  width: 100%;
  padding: 1rem 1.5rem;
  border: 2px solid #e9ecef;
  border-radius: 15px;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s ease;
  background: #f8f9fa;
}

/* تنسيق خاص لحقول كلمة المرور */
.password-input-container {
  position: relative;
}

.password-input {
  padding-left: 4rem; /* مساحة لزر العين */
}

.password-toggle {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  color: #666;
  padding: 0.5rem;
  border-radius: 50%;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
}

.password-toggle:hover {
  background: rgba(173, 142, 53, 0.1);
  color: #ad8e35;
}

.password-toggle:focus {
  outline: none;
  background: rgba(173, 142, 53, 0.15);
}

.form-input:focus {
  outline: none;
  border-color: #ad8e35;
  background: white;
  box-shadow: 0 0 0 4px rgba(173, 142, 53, 0.1);
  transform: translateY(-2px);
}

.form-input.error {
  border-color: #e74c3c;
  background: #fff5f5;
}

.error-message {
  color: #e74c3c;
  font-size: 0.85rem;
  margin-top: 0.5rem;
  display: block;
  animation: slideIn 0.3s ease-out;
}

.success-message {
  background: #d4edda;
  color: #155724;
  padding: 1rem;
  border-radius: 10px;
  margin-bottom: 1rem;
  border: 1px solid #c3e6cb;
  display: block;
  animation: slideIn 0.3s ease-out;
}

.redirect-message {
  font-size: 0.9rem;
  margin-top: 0.5rem;
  opacity: 0.8;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.checkbox-group {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.5rem 0;
}

.checkbox {
  width: 20px;
  height: 20px;
  border: 2px solid #ddd;
  border-radius: 6px;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;
}

.checkbox.checked {
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  border-color: #ad8e35;
}

.checkbox.checked::after {
  content: "✓";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-weight: bold;
  font-size: 0.85rem;
}

.checkbox-label {
  font-size: 0.95rem;
  color: #666;
  cursor: pointer;
}

.submit-btn {
  width: 100%;
  padding: 1.25rem;
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  color: white;
  border: none;
  border-radius: 15px;
  font-size: 1.1rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.3s ease;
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
  transition: left 0.5s;
}

.submit-btn:hover::before {
  left: 100%;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(173, 142, 53, 0.3);
}

.submit-btn:active {
  transform: translateY(0);
}

.submit-btn:disabled {
  opacity: 0.8;
  pointer-events: none;
}

.forgot-password {
  text-align: center;
  margin-top: 1.5rem;
}

.forgot-password a {
  color: #ad8e35;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.forgot-password a:hover {
  color: #8b7129;
  text-decoration: underline;
}

.switch-form {
  text-align: center;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #eee;
}

.switch-form a {
  color: #ad8e35;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  padding: 0.5rem 1rem;
  border-radius: 10px;
}

.switch-form a:hover {
  background: rgba(173, 142, 53, 0.1);
  color: #8b7129;
}

.back-home {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.25rem;
  z-index: 3;
}

.back-home:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.1);
}

@media (max-width: 576px) {
  .auth-container {
    margin: 1rem;
    border-radius: 20px;
    left: 0;
  }

  .auth-header {
    padding: 2rem 1.5rem 1.5rem;
  }

  .logo {
    font-size: 2rem;
  }

  .auth-body {
    padding: 2rem 1.5rem;
  }

  .form-input {
    padding: 0.8rem 1.2rem;
  }

  .password-input {
    padding-left: 3.5rem;
  }

  .password-toggle {
    left: 0.5rem;
    width: 2rem;
    height: 2rem;
    font-size: 1rem;
  }

  .submit-btn {
    padding: 1rem;
  }
}
</style>
