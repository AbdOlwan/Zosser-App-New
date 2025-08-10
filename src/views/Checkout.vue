<template>
  <div class="checkout-page">
    <!-- Header الفخم -->
    <div class="checkout-header">
      <div class="container">
        <div class="header-content">
          <h1 class="page-title">
            <span class="icon">✨</span>
            إتمام عملية الشراء
            <span class="icon">✨</span>
          </h1>
          <p class="page-subtitle">
            خطوة واحدة تفصلك عن الحصول على منتجك المميز
          </p>
        </div>
      </div>
    </div>

    <div class="container">
      <!-- Loading State -->
      <div v-if="isLoading" class="loading-state">
        <div class="elegant-spinner">
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
        </div>
        <p class="loading-text">جاري تحميل بيانات المنتج...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="error-state">
        <div class="error-icon">⚠️</div>
        <h2>عذراً، حدث خطأ!</h2>
        <p>{{ error }}</p>
        <button @click="loadProductData" class="retry-btn">
          المحاولة مرة أخرى
        </button>
      </div>

      <!-- Main Content -->
      <div v-else-if="product" class="checkout-content">
        <!-- Product Preview Card -->
        <div class="product-preview-card">
          <div class="product-showcase">
            <div class="product-image-container">
              <img
                :src="getProductImage()"
                @error="handleImageError"
                alt="صورة المنتج"
                class="product-image"
              />
              <div class="image-overlay">
                <div class="product-badge">منتج مميز</div>
              </div>
            </div>

            <div class="product-summary">
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-description">{{ product.description }}</p>

              <div class="product-details">
                <div class="detail-item">
                  <span class="detail-label">اللون:</span>
                  <span class="detail-value">{{
                    product.color || "غير محدد"
                  }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">المقاس:</span>
                  <span class="detail-value">{{
                    product.size || "غير محدد"
                  }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">الماركة:</span>
                  <span class="detail-value">{{ product.brandName }}</span>
                </div>
              </div>

              <div class="pricing-info">
                <div class="price-row main-price">
                  <span class="price-label">السعر:</span>
                  <span class="price-value"
                    >{{ formatPrice(Math.round(product.price)) }} جنيه</span
                  >
                </div>
                <div class="price-row cashback" v-if="product.cashback > 0">
                  <span class="price-label">كاش باك:</span>
                  <span class="price-value"
                    >{{ formatPrice(Math.round(product.cashback)) }} جنيه</span
                  >
                </div>
                <div class="price-row shipping">
                  <span class="price-label">الشحن:</span>
                  <span class="price-value">مجاني</span>
                </div>
                <div class="price-row total">
                  <span class="price-label">الإجمالي:</span>
                  <span class="price-value"
                    >{{ formatPrice(Math.round(totalAmount)) }} جنيه</span
                  >
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Form -->
        <div class="order-form-card">
          <h2 class="form-title">
            <span class="form-icon">📋</span>
            معلومات التوصيل
          </h2>

          <form @submit.prevent="processOrder" class="elegant-form">
            <!-- Personal Info Section -->
            <div class="form-section">
              <h3 class="section-header">المعلومات الشخصية</h3>

              <div class="input-group">
                <div class="input-container">
                  <label for="contactName" class="input-label">
                    <span class="label-icon">👤</span>
                    اسم جهة الاتصال
                    <span class="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="contactName"
                    v-model="orderData.contactName"
                    :class="['elegant-input', { error: errors.contactName }]"
                    placeholder="أدخل الاسم الكامل"
                    maxlength="150"
                    required
                  />
                  <div v-if="errors.contactName" class="error-message">
                    {{ errors.contactName }}
                  </div>
                </div>

                <div class="input-container">
                  <label for="phoneNumber" class="input-label">
                    <span class="label-icon">📱</span>
                    رقم الهاتف
                    <span class="required">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    v-model="orderData.phoneNumber"
                    :class="['elegant-input', { error: errors.phoneNumber }]"
                    placeholder="01xxxxxxxxx"
                    maxlength="20"
                    required
                  />
                  <div v-if="errors.phoneNumber" class="error-message">
                    {{ errors.phoneNumber }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Address Section -->
            <div class="form-section">
              <h3 class="section-header">عنوان التوصيل</h3>

              <div class="input-container">
                <label for="addressLine1" class="input-label">
                  <span class="label-icon">🏠</span>
                  العنوان التفصيلي
                  <span class="required">*</span>
                </label>
                <input
                  type="text"
                  id="addressLine1"
                  v-model="orderData.addressLine1"
                  :class="['elegant-input', { error: errors.addressLine1 }]"
                  placeholder="الشارع، رقم المبنى، الشقة"
                  maxlength="200"
                  required
                />
                <div v-if="errors.addressLine1" class="error-message">
                  {{ errors.addressLine1 }}
                </div>
              </div>

              <div class="input-container">
                <label for="addressLine2" class="input-label">
                  <span class="label-icon">📍</span>
                  تفاصيل إضافية (اختياري)
                </label>
                <input
                  type="text"
                  id="addressLine2"
                  v-model="orderData.addressLine2"
                  class="elegant-input"
                  placeholder="علامات مميزة، أقرب نقطة معروفة"
                  maxlength="200"
                />
              </div>

              <div class="input-group">
                <div class="input-container">
                  <label for="city" class="input-label">
                    <span class="label-icon">🏙️</span>
                    المدينة
                    <span class="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="city"
                    v-model="orderData.city"
                    :class="['elegant-input', { error: errors.city }]"
                    placeholder="اسم المدينة"
                    maxlength="100"
                    required
                  />
                  <div v-if="errors.city" class="error-message">
                    {{ errors.city }}
                  </div>
                </div>

                <div class="input-container">
                  <label for="state" class="input-label">
                    <span class="label-icon">🗺️</span>
                    المحافظة
                    <span class="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="state"
                    v-model="orderData.state"
                    :class="['elegant-input', { error: errors.state }]"
                    placeholder="اسم المحافظة"
                    maxlength="100"
                    required
                  />
                  <div v-if="errors.state" class="error-message">
                    {{ errors.state }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Payment Section -->
            <div class="form-section">
              <h3 class="section-header">اختر طريقة الدفع</h3>

              <div class="payment-methods">
                <!-- ZosserWallet Option -->
                <label
                  for="zosser_wallet"
                  :class="[
                    'payment-card',
                    {
                      active: selectedPaymentMethod === 'ZosserWallet',
                      disabled:
                        walletBalance !== null && walletBalance < totalAmount,
                    },
                  ]"
                >
                  <input
                    type="radio"
                    id="zosser_wallet"
                    value="ZosserWallet"
                    v-model="selectedPaymentMethod"
                    :disabled="
                      walletBalance !== null && walletBalance < totalAmount
                    "
                  />
                  <div class="payment-content">
                    <div class="payment-header">
                      <div class="payment-icon wallet-icon">💳</div>
                      <div class="payment-info">
                        <h4 class="payment-title">ZosserWallet</h4>
                        <p class="payment-description">
                          ادفع من محفظتك الإلكترونية بأمان تام
                        </p>
                      </div>
                      <div class="payment-status">
                        <div
                          v-if="walletBalance === null"
                          class="loading-balance"
                        >
                          <div class="mini-spinner"></div>
                        </div>
                        <div
                          v-else-if="walletBalance >= totalAmount"
                          class="available-badge"
                        >
                          متاح
                        </div>
                        <div v-else class="insufficient-badge">
                          رصيد غير كافي
                        </div>
                      </div>
                    </div>
                    <div class="wallet-details" v-if="walletBalance !== null">
                      <div class="balance-info">
                        <span class="balance-label">الرصيد المتاح:</span>
                        <span class="balance-amount"
                          >{{ formatPrice(walletBalance) }} جنيه</span
                        >
                      </div>
                      <div
                        v-if="walletBalance < totalAmount"
                        class="insufficient-warning"
                      >
                        نحتاج إلى
                        {{ formatPrice(totalAmount - walletBalance) }} جنيه
                        إضافي
                      </div>
                    </div>
                  </div>
                </label>

                <!-- Cash on Delivery Option -->
                <label
                  for="cash_on_delivery"
                  :class="[
                    'payment-card',
                    { active: selectedPaymentMethod === 'CashOnDelivery' },
                  ]"
                >
                  <input
                    type="radio"
                    id="cash_on_delivery"
                    value="CashOnDelivery"
                    v-model="selectedPaymentMethod"
                  />
                  <div class="payment-content">
                    <div class="payment-header">
                      <div class="payment-icon cod-icon">💰</div>
                      <div class="payment-info">
                        <h4 class="payment-title">الدفع عند الاستلام</h4>
                        <p class="payment-description">
                          ادفع نقداً عند وصول الطلب إليك
                        </p>
                      </div>
                      <div class="payment-status">
                        <div class="available-badge">متاح</div>
                      </div>
                    </div>
                    <div class="cod-details">
                      <div class="cod-info">
                        <span class="cod-icon-small">🚚</span>
                        <span>يمكنك فحص المنتج قبل الدفع</span>
                      </div>
                    </div>
                  </div>
                </label>
              </div>

              <div v-if="errors.paymentMethod" class="error-message">
                {{ errors.paymentMethod }}
              </div>
            </div>

            <!-- Submit Section -->
            <div class="submit-section">
              <button
                type="submit"
                :disabled="isProcessing || !canSubmitOrder"
                class="submit-btn"
              >
                <span v-if="isProcessing" class="processing-text">
                  <div class="mini-spinner"></div>
                  جاري المعالجة...
                </span>
                <span v-else class="submit-text">
                  <span class="submit-icon">🛍️</span>
                  تأكيد الطلب
                </span>
              </button>

              <router-link to="/" class="back-link">
                <span class="back-icon">↩️</span>
                العودة للتسوق
              </router-link>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Success/Error Notifications -->
    <div v-if="notification.show" :class="['notification', notification.type]">
      <div class="notification-content">
        <span class="notification-icon">
          {{ notification.type === "success" ? "✅" : "❌" }}
        </span>
        <span class="notification-text">{{ notification.message }}</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CheckoutPage",
  props: {
    productId: {
      type: [String, Number],
      required: true,
    },
  },

  data() {
    return {
      isLoading: true,
      isProcessing: false,
      error: null,
      product: null,
      walletBalance: null,
      shippingCost: 0,

      API_BASE_URL: "https://elzook.runasp.net/api/v1",
      defaultImage:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjhmOWZhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Ot9mI2LHYqSDYp9mE2YXZhtiq2KwgPC90ZXh0Pjwvc3ZnPg==",

      orderData: {
        contactName: "",
        phoneNumber: "",
        addressLine1: "",
        addressLine2: "",
        city: "ميت غمر",
        state: "الدقهلية",
        country: "مصر",
        paymentMethod: "CashOnDelivery",
      },

      selectedPaymentMethod: "CashOnDelivery",
      errors: {},

      notification: {
        show: false,
        type: "info",
        message: "",
      },
    };
  },

  // في ملف Checkout.vue، داخل export default

  computed: {
    // هذا الجزء مهم جداً لجلب بيانات المستخدم
    userData() {
      const data =
        localStorage.getItem("userData") || sessionStorage.getItem("userData");
      return data ? JSON.parse(data) : null;
    },
    currentUser() {
      return this.userData ? this.userData.currentUser : null;
    },

    totalAmount() {
      if (!this.product) return 0;
      return this.product.price + this.shippingCost;
    },

    canSubmitOrder() {
      this.validateForm();
      const hasNoErrors = Object.keys(this.errors).length === 0;
      if (!hasNoErrors) return false;
      if (this.selectedPaymentMethod === "ZosserWallet") {
        return (
          this.walletBalance !== null && this.walletBalance >= this.totalAmount
        );
      }
      return true;
    },
  },

  watch: {
    selectedPaymentMethod(newValue) {
      this.orderData.paymentMethod = newValue;
    },
  },

  async created() {
    await this.loadCheckoutData();
    this.loadUserInfo();
  },

  methods: {
    async loadCheckoutData() {
      this.isLoading = true;
      this.error = null;

      try {
        await Promise.all([this.loadProductData(), this.loadWalletBalance()]);
      } catch (error) {
        console.error("خطأ في تحميل البيانات:", error);
        this.error = "حدث خطأ أثناء تحميل البيانات. يرجى المحاولة مرة أخرى.";
      } finally {
        this.isLoading = false;
      }
    },

    async loadProductData() {
      try {
        const response = await fetch(
          `${this.API_BASE_URL}/products/${this.productId}`
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();
        this.product = result.data;
        console.log("✅ تم تحميل بيانات المنتج:", this.product);
      } catch (error) {
        console.error("خطأ في تحميل بيانات المنتج:", error);
        throw new Error("فشل في تحميل بيانات المنتج");
      }
    },

    async loadWalletBalance() {
      const userData = JSON.parse(localStorage.getItem("userData"));
      if (!userData || !userData.authToken) return;

      try {
        const response = await fetch(
          `${this.API_BASE_URL}/wallets/${userData.currentUser.customerId}`,
          {
            headers: { Authorization: `Bearer ${userData.authToken}` },
          }
        );

        if (response.ok) {
          const result = await response.json();
          this.walletBalance = result.data?.balance || 0;
        } else {
          this.walletBalance = 0;
        }
      } catch (error) {
        console.error("خطأ في تحميل رصيد المحفظة:", error);
        this.walletBalance = 0;
      }
    },

    loadUserInfo() {
      const userData = JSON.parse(localStorage.getItem("userData"));
      if (userData && userData.currentUser) {
        this.orderData.contactName = userData.currentUser.fullName || "";
        this.orderData.phoneNumber = userData.currentUser.phoneNumber || "";
      }
    },

    validateForm() {
      this.errors = {};

      if (!this.orderData.contactName.trim()) {
        this.errors.contactName = "اسم جهة الاتصال مطلوب";
      } else if (this.orderData.contactName.length > 150) {
        this.errors.contactName = "اسم جهة الاتصال طويل جداً";
      }

      if (!this.orderData.phoneNumber.trim()) {
        this.errors.phoneNumber = "رقم الهاتف مطلوب";
      } else if (!/^01[0-9]{9}$/.test(this.orderData.phoneNumber)) {
        this.errors.phoneNumber =
          "رقم الهاتف غير صحيح (يجب أن يبدأ بـ 01 ويتكون من 11 رقم)";
      }

      if (!this.orderData.addressLine1.trim()) {
        this.errors.addressLine1 = "العنوان الأساسي مطلوب";
      } else if (this.orderData.addressLine1.length > 200) {
        this.errors.addressLine1 = "العنوان الأساسي طويل جداً";
      }

      if (!this.orderData.city.trim()) {
        this.errors.city = "اسم المدينة مطلوب";
      }

      if (!this.orderData.state.trim()) {
        this.errors.state = "اسم المحافظة مطلوب";
      }

      if (!this.orderData.paymentMethod) {
        this.errors.paymentMethod = "يجب اختيار طريقة الدفع";
      }

      return Object.keys(this.errors).length === 0;
    },

    async processOrder() {
      console.log("🚀 بدء معالجة الطلب...");

      if (!this.validateForm()) {
        console.log("❌ فشل التحقق من صحة البيانات:", this.errors);
        this.showNotification("يرجى تصحيح الأخطاء في النموذج", "error");
        return;
      }

      // الآن التحقق يعمل بشكل صحيح لأن currentUser موجود
      if (!this.currentUser) {
        console.error("User is not logged in.");
        this.showNotification("يجب تسجيل الدخول أولاً", "error");
        this.$router.push("/login");
        return;
      }

      if (!this.product) {
        console.log("❌ لا يوجد منتج محدد");
        this.showNotification("خطأ: لا يوجد منتج محدد", "error");
        return;
      }

      if (
        this.selectedPaymentMethod === "ZosserWallet" &&
        this.walletBalance < this.totalAmount
      ) {
        console.log("❌ رصيد المحفظة غير كافي");
        this.showNotification(
          "رصيد المحفظة غير كافي لإتمام هذا الطلب",
          "error"
        );
        return;
      }

      this.isProcessing = true;

      try {
        const payload = {
          customerId: this.currentUser.customerId,
          productId: this.product.id,
          unitPrice: this.product.price,
          productName: this.product.name,
          productColor: this.product.color || "غير محدد",
          productSize: this.product.size || "غير محدد",
          contactName: this.orderData.contactName.trim(),
          phoneNumber: this.orderData.phoneNumber.trim(),
          addressLine1: this.orderData.addressLine1.trim(),
          addressLine2: this.orderData.addressLine2?.trim() || "",
          city: this.orderData.city.trim(),
          state: this.orderData.state.trim(),
          paymentMethod: this.selectedPaymentMethod,
          shippingCost: 30, // قيمة مبدئية، يمكن تطويرها لاحقاً
          codFee: 0, // قيمة مبدئية
          totalAmount: this.totalAmount,
          totalCashback: this.product.cashback,
        };

        console.log("📋 بيانات الطلب المرسلة:", payload);

        // تم التعديل هنا لاستخدام this.userData
        if (!this.userData || !this.userData.authToken) {
          console.log("❌ لا يوجد token");
          this.$router.push("/login");
          return;
        }

        const response = await fetch(`${this.API_BASE_URL}/orders`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${this.userData.authToken}`, // استخدام this.userData
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        console.log("📡 استجابة الخادم:", {
          status: response.status,
          ok: response.ok,
        });

        let result;
        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
          result = await response.json();
        } else {
          const textResponse = await response.text();
          console.error("استجابة غير متوقعة (ليست JSON):", textResponse);
          throw new Error(`خطأ في الخادم: ${response.status}`);
        }

        if (!response.ok) {
          const errorMessage =
            result.message ||
            (result.errors ? result.errors.join(", ") : "فشل في معالجة الطلب");
          throw new Error(errorMessage);
        }

        console.log("✅ تم إنشاء الطلب بنجاح:", result.data);
        console.log("Total Amount:", this.totalAmount);
        console.log("Cashback:", this.product.cashback);
        console.log("Wallet Balance:", this.walletBalance);
        this.showNotification("تم تأكيد طلبك بنجاح! 🎉", "success");

        // تحقق من وجود بيانات الطلب قبل التوجيه
        if (result.data && result.data.id) {
          // إذا أرسل الخادم البيانات، توجه لصفحة التأكيد
          setTimeout(() => {
            this.$router.push(`/order-confirmation/${result.data.id}`);
          }, 2000);
        } else {
          // إذا لم يرسل الخادم البيانات، توجه لصفحة "طلباتي" كبديل آمن
          console.warn(
            "لم يتم إرجاع بيانات الطلب من الخادم، سيتم التوجيه لصفحة الطلبات."
          );
          setTimeout(() => {
            this.$router.push("/orders");
          }, 2000);
        }
      } catch (error) {
        console.error("❌ خطأ في معالجة الطلب:", error);
        let userMessage = "حدث خطأ أثناء معالجة الطلب";
        if (error.message.includes("Failed to fetch")) {
          userMessage = "مشكلة في الاتصال. يرجى التحقق من الإنترنت.";
        } else if (error.message.includes("401")) {
          userMessage = "انتهت صلاحية الجلسة. يرجى تسجيل الدخول مرة أخرى.";
          setTimeout(() => {
            this.logoutUser();
            this.$router.push("/login");
          }, 2000);
        } else {
          userMessage = error.message;
        }
        this.showNotification(userMessage, "error");
      } finally {
        this.isProcessing = false;
      }
    },

    logoutUser() {
      localStorage.removeItem("userData");
      sessionStorage.removeItem("userData");
      window.dispatchEvent(new CustomEvent("userStateChanged"));
    },

    getProductImage() {
      if (!this.product) return this.defaultImage;

      const imageUrl =
        this.product.images && this.product.images.length > 0
          ? this.product.images[0].url
          : this.product.primaryImageUrl;

      return imageUrl || this.defaultImage;
    },

    handleImageError(event) {
      event.target.src = this.defaultImage;
    },

    formatPrice(price) {
      if (price === null || price === undefined) return "0";
      return new Intl.NumberFormat("ar-EG").format(price);
    },

    showNotification(message, type = "info") {
      this.notification = {
        show: true,
        type: type,
        message: message,
      };

      // إخفاء الإشعار تلقائياً بعد 5 ثوان
      setTimeout(() => {
        this.notification.show = false;
      }, 5000);

      console.log(`[${type.toUpperCase()}] ${message}`);
    },
  },
};
</script>

<style scoped>
/* إعدادات أساسية */
.checkout-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  direction: rtl;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

/* Header فخم */
.checkout-header {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #2c3e50 100%);
  color: white;
  padding: 2rem 0;
  position: relative;
  overflow: hidden;
}

.checkout-header::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="rgba(255,255,255,0.05)"/><circle cx="75" cy="75" r="1" fill="rgba(255,255,255,0.05)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>')
    repeat;
  opacity: 0.3;
}

.header-content {
  position: relative;
  z-index: 1;
  text-align: center;
}

.page-title {
  font-size: 3rem;
  font-weight: 900;
  margin: 0 0 1rem 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.page-title .icon {
  font-size: 2.5rem;
  margin: 0 1rem;
  animation: sparkle 2s infinite alternate;
}

@keyframes sparkle {
  0% {
    opacity: 0.6;
    transform: scale(0.9);
  }
  100% {
    opacity: 1;
    transform: scale(1.1);
  }
}

.page-subtitle {
  font-size: 1.3rem;
  opacity: 0.9;
  font-weight: 300;
  margin: 0;
}

/* Container */
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

/* Loading State */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  color: #555;
}

.elegant-spinner {
  position: relative;
  width: 80px;
  height: 80px;
  margin-bottom: 2rem;
}

.spinner-ring {
  position: absolute;
  border: 3px solid transparent;
  border-top: 3px solid #ad8e35;
  border-radius: 50%;
  animation: spin 1.5s linear infinite;
}

.spinner-ring:nth-child(1) {
  width: 80px;
  height: 80px;
  animation-delay: 0s;
}

.spinner-ring:nth-child(2) {
  width: 60px;
  height: 60px;
  top: 10px;
  left: 10px;
  animation-delay: -0.5s;
}

.spinner-ring:nth-child(3) {
  width: 40px;
  height: 40px;
  top: 20px;
  left: 20px;
  animation-delay: -1s;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.loading-text {
  font-size: 1.2rem;
  font-weight: 600;
  color: #ad8e35;
}

/* Error State */
.error-state {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  margin: 3rem 0;
}

.error-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
}

.error-state h2 {
  font-size: 2rem;
  color: #e74c3c;
  margin-bottom: 1rem;
}

.retry-btn {
  background: linear-gradient(45deg, #e74c3c, #c0392b);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.retry-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(231, 76, 60, 0.3);
}

/* Main Content */
.checkout-content {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 3rem;
  align-items: flex-start;
  margin: 3rem 0;
}

/* Product Preview Card */
.product-preview-card {
  background: white;
  border-radius: 25px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 2rem;
}

.product-showcase {
  padding: 2rem;
}

.product-image-container {
  position: relative;
  margin-bottom: 2rem;
}

.product-image {
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 20px;
  transition: transform 0.3s ease;
}

.product-image:hover {
  transform: scale(1.02);
}

.image-overlay {
  position: absolute;
  top: 1rem;
  right: 1rem;
}

.product-badge {
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(173, 142, 53, 0.3);
}

.product-name {
  font-size: 1.8rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.product-description {
  color: #666;
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.product-details {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 15px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.detail-label {
  font-weight: 600;
  color: #555;
}

.detail-value {
  font-weight: 700;
  color: #2c3e50;
}

.pricing-info {
  border-top: 2px solid #e9ecef;
  padding-top: 1.5rem;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.price-row.main-price .price-value {
  color: #2c3e50;
  font-weight: 700;
}

.price-row.cashback .price-value {
  color: #27ae60;
  font-weight: 700;
}

.price-row.shipping .price-value {
  color: #3498db;
  font-weight: 600;
}

.price-row.total {
  font-size: 1.4rem;
  font-weight: 900;
  border-top: 2px solid #ad8e35;
  padding-top: 1rem;
  margin-top: 1rem;
}

.price-row.total .price-value {
  color: #ad8e35;
}

/* Order Form Card */
.order-form-card {
  background: white;
  border-radius: 25px;
  padding: 3rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
}

.form-title {
  font-size: 2rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 2rem;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.form-icon {
  font-size: 1.8rem;
}

/* Form Sections */
.form-section {
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #e9ecef;
}

.form-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.section-header {
  font-size: 1.4rem;
  font-weight: 700;
  color: #34495e;
  margin-bottom: 1.5rem;
  position: relative;
  padding-bottom: 0.5rem;
}

.section-header::after {
  content: "";
  position: absolute;
  bottom: 0;
  right: 0;
  width: 50px;
  height: 3px;
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  border-radius: 2px;
}

/* Input Groups */
.input-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.input-container {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.input-label {
  font-weight: 600;
  color: #2c3e50;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.label-icon {
  font-size: 1.2rem;
}

.required {
  color: #e74c3c;
  font-weight: 700;
}

.elegant-input {
  padding: 1.2rem;
  border: 2px solid #e9ecef;
  border-radius: 15px;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s ease;
  background: #fafafa;
}

.elegant-input:focus {
  outline: none;
  border-color: #ad8e35;
  background: white;
  box-shadow: 0 0 0 4px rgba(173, 142, 53, 0.1);
  transform: translateY(-1px);
}

.elegant-input.error {
  border-color: #e74c3c;
  background: #fdf2f2;
}

.error-message {
  color: #e74c3c;
  font-size: 0.9rem;
  font-weight: 500;
  margin-top: -0.3rem;
}

/* Payment Methods */
.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.payment-card {
  border: 2px solid #e9ecef;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  position: relative;
}

.payment-card:hover {
  border-color: #ad8e35;
  box-shadow: 0 8px 25px rgba(173, 142, 53, 0.15);
  transform: translateY(-2px);
}

.payment-card.active {
  border-color: #ad8e35;
  background: linear-gradient(
    135deg,
    rgba(173, 142, 53, 0.05) 0%,
    rgba(212, 175, 55, 0.05) 100%
  );
  box-shadow: 0 8px 25px rgba(173, 142, 53, 0.2);
}

.payment-card.disabled {
  opacity: 0.6;
  cursor: not-allowed;
  background: #f8f9fa;
}

.payment-card input[type="radio"] {
  display: none;
}

.payment-content {
  padding: 2rem;
}

.payment-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1rem;
}

.payment-icon {
  font-size: 2.5rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 15px;
}

.wallet-icon {
  background: linear-gradient(45deg, #3498db, #2980b9);
}

.cod-icon {
  background: linear-gradient(45deg, #27ae60, #229954);
}

.payment-info {
  flex-grow: 1;
}

.payment-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.payment-description {
  color: #666;
  font-size: 0.95rem;
  line-height: 1.4;
}

.payment-status {
  display: flex;
  align-items: center;
}

.available-badge {
  background: linear-gradient(45deg, #27ae60, #2ecc71);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
}

.insufficient-badge {
  background: linear-gradient(45deg, #e74c3c, #c0392b);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
}

.wallet-details {
  background: rgba(52, 152, 219, 0.1);
  padding: 1rem;
  border-radius: 10px;
  margin-top: 1rem;
}

.balance-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.balance-label {
  color: #666;
  font-weight: 500;
}

.balance-amount {
  color: #3498db;
  font-weight: 700;
  font-size: 1.1rem;
}

.insufficient-warning {
  color: #e74c3c;
  font-size: 0.9rem;
  font-weight: 600;
  margin-top: 0.5rem;
}

.cod-details {
  background: rgba(39, 174, 96, 0.1);
  padding: 1rem;
  border-radius: 10px;
  margin-top: 1rem;
}

.cod-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #27ae60;
  font-weight: 600;
}

.cod-icon-small {
  font-size: 1.2rem;
}

/* Submit Section */
.submit-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 2px solid #e9ecef;
}

.submit-btn {
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  color: white;
  border: none;
  padding: 1.5rem 4rem;
  border-radius: 50px;
  font-size: 1.2rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 250px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(173, 142, 53, 0.4);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.processing-text,
.submit-text {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.submit-icon {
  font-size: 1.3rem;
}

.back-link {
  color: #666;
  text-decoration: none;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.back-link:hover {
  color: #ad8e35;
  transform: translateX(-3px);
}

.back-icon {
  font-size: 1.2rem;
}

/* Mini Spinner */
.mini-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loading-balance .mini-spinner {
  border: 2px solid rgba(173, 142, 53, 0.3);
  border-top: 2px solid #ad8e35;
}

/* Notifications */
.notification {
  position: fixed;
  top: 6rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  padding: 1.5rem 2rem;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(-100%);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

.notification.success {
  background: linear-gradient(
    45deg,
    rgba(39, 174, 96, 0.95),
    rgba(46, 204, 113, 0.95)
  );
  color: white;
}

.notification.error {
  background: linear-gradient(
    45deg,
    rgba(231, 76, 60, 0.95),
    rgba(192, 57, 43, 0.95)
  );
  color: white;
}

.notification-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.notification-icon {
  font-size: 1.5rem;
}

.notification-text {
  font-weight: 600;
  font-size: 1rem;
}

/* Responsive Design */
@media (max-width: 1200px) {
  .checkout-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .product-preview-card {
    position: static;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2.2rem;
  }

  .page-subtitle {
    font-size: 1.1rem;
  }

  .container {
    padding: 0 1rem;
  }

  .order-form-card {
    padding: 2rem;
  }

  .input-group {
    grid-template-columns: 1fr;
  }

  .payment-header {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }

  .payment-icon {
    margin: 0 auto;
  }

  .submit-btn {
    width: 100%;
    min-width: auto;
  }
}

@media (max-width: 480px) {
  .checkout-header {
    padding: 1.5rem 0;
  }

  .page-title {
    font-size: 1.8rem;
  }

  .page-title .icon {
    font-size: 1.5rem;
    margin: 0 0.5rem;
  }

  .page-subtitle {
    font-size: 1rem;
  }

  .product-showcase {
    padding: 1.5rem;
  }

  .order-form-card {
    padding: 1.5rem;
  }

  .form-title {
    font-size: 1.6rem;
  }

  .payment-content {
    padding: 1.5rem;
  }
}
</style>
