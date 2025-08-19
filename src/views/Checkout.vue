<template>
  <div class="checkout-page">
    <!-- Header الفخم -->
    <v-container fluid class="checkout-header pa-0">
      <v-row no-gutters>
        <v-col cols="12">
          <div class="header-content text-center">
            <h1 class="page-title text-white">
              <v-icon size="large" class="ms-3">mdi-star-circle</v-icon>
              إتمام عملية الشراء
              <v-icon size="large" class="me-3">mdi-star-circle</v-icon>
            </h1>
            <p class="page-subtitle text-white text-opacity-90">
              خطوة واحدة تفصلك عن الحصول على منتجك المميز
            </p>
          </div>
        </v-col>
      </v-row>
    </v-container>

    <v-container class="mt-6" style="max-width: 1400px">
      <!-- Loading State -->
      <v-row v-if="isLoading" justify="center" class="my-12">
        <v-col cols="12" class="text-center">
          <v-progress-circular
            indeterminate
            size="80"
            width="6"
            color="accent"
            class="mb-6"
          ></v-progress-circular>
          <h3 class="text-h5 text-grey-darken-1">
            جاري تحميل بيانات المنتج...
          </h3>
        </v-col>
      </v-row>

      <!-- Error State -->
      <v-row v-else-if="error" justify="center" class="my-12">
        <v-col cols="12" md="8" lg="6">
          <v-alert
            type="error"
            variant="tonal"
            border="start"
            elevation="4"
            rounded="lg"
            class="text-center pa-8"
          >
            <template v-slot:prepend>
              <v-icon size="x-large">mdi-alert-circle</v-icon>
            </template>
            <v-alert-title class="text-h5 mb-3">عذراً، حدث خطأ!</v-alert-title>
            <div class="text-body-1 mb-4">{{ error }}</div>
            <v-btn
              @click="loadCheckoutData"
              color="error"
              variant="flat"
              size="large"
              rounded="pill"
              prepend-icon="mdi-refresh"
            >
              المحاولة مرة أخرى
            </v-btn>
          </v-alert>
        </v-col>
      </v-row>

      <!-- Main Content - Centered -->
      <v-row v-else-if="product" justify="center" class="checkout-content">
        <v-col cols="12" md="11" lg="10" xl="8">
          <v-row class="flex-md-row-reverse">
            <!-- Order Form -->
            <v-col cols="12" lg="7" xl="8">
              <v-card elevation="8" rounded="xl" class="order-form-card">
                <v-card-title class="pa-6 pb-0">
                  <h2
                    class="text-h4 font-weight-bold text-primary d-flex align-center justify-center w-100"
                  >
                    معلومات التوصيل
                    <v-icon size="large" class="ms-3"
                      >mdi-clipboard-list</v-icon
                    >
                  </h2>
                </v-card-title>

                <v-card-text class="pa-6">
                  <v-form @submit.prevent="processOrder" ref="orderForm">
                    <!-- Personal Info Section -->
                    <div class="form-section mb-8">
                      <h3
                        class="text-h5 font-weight-bold text-secondary mb-4 section-header text-right"
                      >
                        المعلومات الشخصية
                        <v-icon class="ms-2">mdi-account</v-icon>
                      </h3>

                      <v-row>
                        <v-col cols="12" md="6">
                          <v-text-field
                            v-model="orderData.contactName"
                            label="اسم جهة الاتصال"
                            prepend-inner-icon="mdi-account"
                            placeholder="أدخل الاسم الكامل"
                            variant="outlined"
                            color="accent"
                            maxlength="150"
                            counter="150"
                            :error-messages="errors.contactName"
                            required
                            class="elegant-input rtl-input"
                            hide-details="auto"
                            dir="rtl"
                          ></v-text-field>
                        </v-col>

                        <v-col cols="12" md="6">
                          <v-text-field
                            v-model="orderData.phoneNumber"
                            label="رقم الهاتف"
                            prepend-inner-icon="mdi-phone"
                            placeholder="01xxxxxxxxx"
                            variant="outlined"
                            color="accent"
                            maxlength="20"
                            :error-messages="errors.phoneNumber"
                            required
                            class="elegant-input rtl-input"
                            hide-details="auto"
                            dir="rtl"
                          ></v-text-field>
                        </v-col>
                      </v-row>
                    </div>

                    <!-- Address Section -->
                    <div class="form-section mb-8">
                      <h3
                        class="text-h5 font-weight-bold text-secondary mb-4 section-header text-right"
                      >
                        عنوان التوصيل
                        <v-icon class="ms-2">mdi-map-marker</v-icon>
                      </h3>

                      <v-row>
                        <v-col cols="12">
                          <v-text-field
                            v-model="orderData.addressLine1"
                            label="العنوان التفصيلي"
                            prepend-inner-icon="mdi-home"
                            placeholder="الشارع، رقم المبنى، الشقة"
                            variant="outlined"
                            color="accent"
                            maxlength="200"
                            counter="200"
                            :error-messages="errors.addressLine1"
                            required
                            class="elegant-input rtl-input"
                            hide-details="auto"
                            dir="rtl"
                          ></v-text-field>
                        </v-col>

                        <v-col cols="12">
                          <v-text-field
                            v-model="orderData.addressLine2"
                            label="تفاصيل إضافية (اختياري)"
                            prepend-inner-icon="mdi-map"
                            placeholder="علامات مميزة، أقرب نقطة معروفة"
                            variant="outlined"
                            color="accent"
                            maxlength="200"
                            class="elegant-input rtl-input"
                            hide-details="auto"
                            dir="rtl"
                          ></v-text-field>
                        </v-col>

                        <v-col cols="12" md="6">
                          <v-text-field
                            v-model="orderData.city"
                            label="المدينة"
                            prepend-inner-icon="mdi-city"
                            placeholder="اسم المدينة"
                            variant="outlined"
                            color="accent"
                            maxlength="100"
                            :error-messages="errors.city"
                            required
                            class="elegant-input rtl-input"
                            hide-details="auto"
                            dir="rtl"
                          ></v-text-field>
                        </v-col>

                        <v-col cols="12" md="6">
                          <v-text-field
                            v-model="orderData.state"
                            label="المحافظة"
                            prepend-inner-icon="mdi-map-marker-outline"
                            placeholder="اسم المحافظة"
                            variant="outlined"
                            color="accent"
                            maxlength="100"
                            :error-messages="errors.state"
                            required
                            class="elegant-input rtl-input"
                            hide-details="auto"
                            dir="rtl"
                          ></v-text-field>
                        </v-col>
                      </v-row>
                    </div>

                    <!-- Payment Section -->
                    <div class="form-section mb-6">
                      <h3
                        class="text-h5 font-weight-bold text-secondary mb-4 section-header text-right"
                      >
                        اختر طريقة الدفع
                        <v-icon class="ms-2">mdi-credit-card</v-icon>
                      </h3>

                      <v-radio-group
                        v-model="selectedPaymentMethod"
                        class="payment-methods"
                        hide-details
                      >
                        <!-- ZosserWallet Option -->
                        <v-card
                          :class="[
                            'payment-card ma-2',
                            {
                              'payment-card-active':
                                selectedPaymentMethod === 'ZosserWallet',
                              'payment-card-disabled':
                                walletBalance !== null &&
                                walletBalance < totalAmount,
                            },
                          ]"
                          elevation="2"
                          rounded="xl"
                          @click="selectPaymentMethod('ZosserWallet')"
                        >
                          <v-card-text class="pa-4">
                            <div
                              class="d-flex align-center payment-option-content"
                            >
                              <v-radio
                                value="ZosserWallet"
                                :disabled="
                                  walletBalance !== null &&
                                  walletBalance < totalAmount
                                "
                                color="accent"
                                hide-details
                              ></v-radio>

                              <div class="payment-icon-container ms-4">
                                <v-avatar size="60" color="info">
                                  <v-icon size="30" color="white"
                                    >mdi-wallet</v-icon
                                  >
                                </v-avatar>
                              </div>

                              <div
                                class="flex-grow-1 text-right payment-option-details"
                              >
                                <h4
                                  class="text-h6 font-weight-bold text-primary mb-1"
                                >
                                  محفظة زوسر
                                </h4>
                                <p class="text-body-2 text-grey-darken-1 mb-0">
                                  ادفع من محفظتك الإلكترونية بأمان تام
                                </p>
                              </div>

                              <div class="payment-status me-auto">
                                <v-progress-circular
                                  v-if="walletBalance === null"
                                  indeterminate
                                  size="24"
                                  width="3"
                                  color="accent"
                                ></v-progress-circular>

                                <v-chip
                                  v-else-if="walletBalance >= totalAmount"
                                  color="success"
                                  variant="flat"
                                  size="small"
                                  prepend-icon="mdi-check"
                                >
                                  متاح
                                </v-chip>

                                <v-chip
                                  v-else
                                  color="error"
                                  variant="flat"
                                  size="small"
                                  prepend-icon="mdi-close"
                                >
                                  رصيد غير كافي
                                </v-chip>
                              </div>
                            </div>

                            <!-- Wallet Details -->
                            <div v-if="walletBalance !== null" class="mt-4">
                              <v-divider class="mb-3"></v-divider>
                              <div class="wallet-details">
                                <div
                                  class="d-flex justify-space-between align-center mb-2 wallet-detail-row"
                                >
                                  <span
                                    class="text-body-2 font-weight-medium text-grey-darken-1 wallet-label"
                                  >
                                    <v-icon size="small" class="ms-2"
                                      >mdi-cash</v-icon
                                    >
                                    الرصيد المتاح:
                                  </span>
                                  <span
                                    class="text-body-1 font-weight-bold text-info wallet-balance"
                                  >
                                    {{ formatPrice(walletBalance) }} جنيه
                                  </span>
                                </div>

                                <v-alert
                                  v-if="walletBalance < totalAmount"
                                  type="warning"
                                  variant="tonal"
                                  density="compact"
                                  rounded="lg"
                                  class="text-center"
                                >
                                  نحتاج إلى
                                  {{ formatPrice(totalAmount - walletBalance) }}
                                  جنيه إضافي
                                </v-alert>
                              </div>
                            </div>
                          </v-card-text>
                        </v-card>

                        <!-- Cash on Delivery Option -->
                        <v-card
                          :class="[
                            'payment-card ma-2',
                            {
                              'payment-card-active':
                                selectedPaymentMethod === 'CashOnDelivery',
                            },
                          ]"
                          elevation="2"
                          rounded="xl"
                          @click="selectPaymentMethod('CashOnDelivery')"
                        >
                          <v-card-text class="pa-4">
                            <div
                              class="d-flex align-center payment-option-content"
                            >
                              <v-radio
                                value="CashOnDelivery"
                                color="accent"
                                hide-details
                              ></v-radio>

                              <div class="payment-icon-container ms-4">
                                <v-avatar size="60" color="success">
                                  <v-icon size="30" color="white"
                                    >mdi-cash</v-icon
                                  >
                                </v-avatar>
                              </div>

                              <div
                                class="flex-grow-1 text-right payment-option-details"
                              >
                                <h4
                                  class="text-h6 font-weight-bold text-primary mb-1"
                                >
                                  الدفع عند الاستلام
                                </h4>
                                <p class="text-body-2 text-grey-darken-1 mb-0">
                                  ادفع نقداً عند وصول الطلب إليك
                                </p>
                              </div>

                              <v-chip
                                color="success"
                                variant="flat"
                                size="small"
                                prepend-icon="mdi-check"
                                class="me-auto"
                              >
                                متاح
                              </v-chip>
                            </div>

                            <div class="mt-4">
                              <v-divider class="mb-3"></v-divider>
                              <v-alert
                                type="info"
                                variant="tonal"
                                density="compact"
                                rounded="lg"
                                icon="mdi-truck"
                                class="text-center"
                              >
                                يمكنك فحص المنتج قبل الدفع
                              </v-alert>
                            </div>
                          </v-card-text>
                        </v-card>
                      </v-radio-group>

                      <v-alert
                        v-if="errors.paymentMethod"
                        type="error"
                        variant="tonal"
                        density="compact"
                        rounded="lg"
                        class="mt-3"
                      >
                        {{ errors.paymentMethod }}
                      </v-alert>
                    </div>

                    <!-- Submit Section -->
                    <div class="submit-section text-center">
                      <v-btn
                        type="submit"
                        :loading="isProcessing"
                        :disabled="!canSubmitOrder"
                        color="accent"
                        size="x-large"
                        variant="flat"
                        rounded="pill"
                        elevation="4"
                        class="submit-btn px-12 py-3 mb-4"
                      >
                        <template v-slot:prepend>
                          <v-icon size="large">mdi-cart-check</v-icon>
                        </template>

                        <span class="text-h6 font-weight-bold">
                          {{
                            isProcessing ? "جاري المعالجة..." : "تأكيد الطلب"
                          }}
                        </span>
                      </v-btn>

                      <div>
                        <v-btn
                          :to="'/'"
                          variant="text"
                          color="grey-darken-1"
                          size="large"
                          append-icon="mdi-arrow-left"
                          class="back-link"
                        >
                          العودة للتسوق
                        </v-btn>
                      </div>
                    </div>
                  </v-form>
                </v-card-text>
              </v-card>
            </v-col>

            <!-- Product Preview Card -->
            <v-col cols="12" lg="5" xl="4">
              <v-card
                elevation="8"
                rounded="xl"
                class="product-preview-card sticky-card"
              >
                <!-- Product Image -->
                <div class="position-relative">
                  <v-img
                    :src="getProductImage()"
                    @error="handleImageError"
                    alt="صورة المنتج"
                    height="300"
                    cover
                    class="product-image"
                  >
                    <template v-slot:placeholder>
                      <div
                        class="d-flex align-center justify-center fill-height"
                      >
                        <v-progress-circular
                          indeterminate
                          color="accent"
                          size="64"
                        ></v-progress-circular>
                      </div>
                    </template>
                  </v-img>

                  <v-chip
                    color="accent"
                    variant="flat"
                    size="large"
                    class="product-badge"
                    prepend-icon="mdi-star"
                  >
                    منتج مميز
                  </v-chip>
                </div>

                <v-card-text class="pa-6">
                  <!-- Product Name -->
                  <h3
                    class="text-h5 font-weight-bold text-primary mb-3 text-right"
                  >
                    {{ product.name }}
                  </h3>

                  <!-- Product Description -->
                  <p class="text-body-1 text-grey-darken-1 mb-4 text-right">
                    {{ product.description }}
                  </p>

                  <!-- Product Details -->
                  <v-card
                    variant="tonal"
                    color="surface"
                    rounded="lg"
                    class="mb-4"
                  >
                    <v-card-text class="pa-4">
                      <v-row no-gutters>
                        <v-col
                          cols="12"
                          class="d-flex justify-space-between align-center mb-2 product-detail-row"
                        >
                          <span
                            class="text-body-2 font-weight-medium text-grey-darken-1 product-detail-label"
                          >
                            اللون:
                            <v-icon size="small" class="ms-2"
                              >mdi-palette</v-icon
                            >
                          </span>
                          <span
                            class="font-weight-bold text-primary product-detail-value"
                          >
                            {{ product.color || "غير محدد" }}
                          </span>
                        </v-col>

                        <v-col
                          cols="12"
                          class="d-flex justify-space-between align-center mb-2 product-detail-row"
                        >
                          <span
                            class="text-body-2 font-weight-medium text-grey-darken-1 product-detail-label"
                          >
                            المقاس:
                            <v-icon size="small" class="ms-2"
                              >mdi-resize</v-icon
                            >
                          </span>
                          <span
                            class="font-weight-bold text-primary product-detail-value"
                          >
                            {{ product.size || "غير محدد" }}
                          </span>
                        </v-col>

                        <v-col
                          cols="12"
                          class="d-flex justify-space-between align-center product-detail-row"
                        >
                          <span
                            class="text-body-2 font-weight-medium text-grey-darken-1 product-detail-label"
                          >
                            الماركة:
                            <v-icon size="small" class="ms-2">mdi-tag</v-icon>
                          </span>
                          <span
                            class="font-weight-bold text-primary product-detail-value"
                          >
                            {{ product.brandName }}
                          </span>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>

                  <!-- Pricing Info -->
                  <v-divider class="mb-4"></v-divider>

                  <div class="pricing-section">
                    <div
                      class="d-flex justify-space-between align-center mb-2 pricing-row"
                    >
                      <span
                        class="text-body-1 font-weight-medium pricing-label"
                      >
                        السعر:
                        <v-icon size="small" class="ms-2">mdi-cash</v-icon>
                      </span>
                      <span
                        class="text-h6 font-weight-bold text-primary pricing-value"
                      >
                        {{ formatPrice(Math.round(product.price)) }} جنيه
                      </span>
                    </div>

                    <div
                      v-if="product.cashback > 0"
                      class="d-flex justify-space-between align-center mb-2 pricing-row"
                    >
                      <span
                        class="text-body-1 font-weight-medium pricing-label"
                      >
                        كاش باك:
                        <v-icon size="small" class="ms-2"
                          >mdi-cash-refund</v-icon
                        >
                      </span>
                      <span
                        class="text-body-1 font-weight-bold text-success pricing-value"
                      >
                        {{ formatPrice(Math.round(product.cashback)) }} جنيه
                      </span>
                    </div>

                    <div
                      class="d-flex justify-space-between align-center mb-2 pricing-row"
                    >
                      <span
                        class="text-body-1 font-weight-medium pricing-label"
                      >
                        الشحن:
                        <v-icon size="small" class="ms-2">mdi-truck</v-icon>
                      </span>
                      <span
                        class="text-body-1 font-weight-bold text-info pricing-value"
                        >مجاني</span
                      >
                    </div>

                    <v-divider class="my-3"></v-divider>

                    <div
                      class="d-flex justify-space-between align-center pricing-row"
                    >
                      <span class="text-h6 font-weight-bold pricing-label">
                        الإجمالي:
                        <v-icon size="small" class="ms-2"
                          >mdi-cash-multiple</v-icon
                        >
                      </span>
                      <span
                        class="text-h5 font-weight-black text-accent pricing-value"
                      >
                        {{ formatPrice(Math.round(totalAmount)) }} جنيه
                      </span>
                    </div>
                  </div>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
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
    };
  },

  computed: {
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

    selectPaymentMethod(method) {
      if (
        method === "ZosserWallet" &&
        this.walletBalance !== null &&
        this.walletBalance < this.totalAmount
      ) {
        return; // Don't allow selection if wallet balance is insufficient
      }
      this.selectedPaymentMethod = method;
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
        this.$emit(
          "show-notification",
          "يرجى تصحيح الأخطاء في النموذج",
          "error"
        );
        return;
      }

      if (!this.currentUser) {
        console.error("User is not logged in.");
        this.$emit("show-notification", "يجب تسجيل الدخول أولاً", "error");
        this.$router.push("/login");
        return;
      }

      if (!this.product) {
        console.log("❌ لا يوجد منتج محدد");
        this.$emit("show-notification", "خطأ: لا يوجد منتج محدد", "error");
        return;
      }

      if (
        this.selectedPaymentMethod === "ZosserWallet" &&
        this.walletBalance < this.totalAmount
      ) {
        console.log("❌ رصيد المحفظة غير كافي");
        this.$emit(
          "show-notification",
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
          shippingCost: 30,
          codFee: 0,
          totalAmount: this.totalAmount,
          totalCashback: this.product.cashback,
        };

        console.log("📋 بيانات الطلب المرسلة:", payload);

        if (!this.userData || !this.userData.authToken) {
          console.log("❌ لا يوجد token");
          this.$router.push("/login");
          return;
        }

        const response = await fetch(`${this.API_BASE_URL}/orders`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${this.userData.authToken}`,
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
        this.$emit("show-notification", "تم تأكيد طلبك بنجاح! 🎉", "success");

        if (result.data && result.data.id) {
          setTimeout(() => {
            this.$router.push(`/order-confirmation/${result.data.id}`);
          }, 2000);
        } else {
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
        this.$emit("show-notification", userMessage, "error");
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
  },
};
</script>

<style scoped>
/* تحسينات RTL */
.checkout-page {
  direction: rtl;
}

/* تعديلات على ترتيب الأقسام */
.flex-md-row-reverse {
  flex-direction: row-reverse;
}

/* تحسينات الشكل العام */
.text-right {
  text-align: right;
}

/* تعديلات على بطاقة المنتج */
.product-detail-row {
  direction: rtl;
}

.product-detail-label {
  text-align: right;
}

.product-detail-value {
  text-align: left;
}

/* تعديلات على بطاقات الدفع */
.payment-option-content {
  flex-direction: row-reverse;
  align-items: center;
}

.payment-icon-container {
  margin-left: 1rem;
  margin-right: 0;
}

.wallet-details {
  direction: rtl;
}
.pricing-section {
  direction: rtl;
}

/* تعديلات على التسميات والأسعار */
.pricing-label {
  text-align: right;
}

.pricing-value {
  text-align: left;
}

/* تعديلات على الأزرار */
.back-link {
  flex-direction: row-reverse;
}

/* تحسينات إضافية للتصميم */
.section-header .v-icon {
  margin-left: 0.5rem;
  margin-right: 0;
}

.elegant-input :deep(.v-field__input) {
  text-align: right;
}

.elegant-input :deep(.v-field__prepend-inner) {
  margin-inline-end: 0;
  margin-inline-start: 8px;
}

/* تحسين الـ alerts للـ RTL */
.v-alert :deep(.v-alert__prepend) {
  margin-inline-end: 12px;
  margin-inline-start: 0;
}

.v-alert :deep(.v-alert__content) {
  text-align: right;
}
</style>
