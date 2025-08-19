<template>
  <v-container fluid class="order-confirmation-page pa-4">
    <!-- Loading State -->
    <v-row
      v-if="isLoading"
      justify="center"
      align="center"
      class="loading-section"
    >
      <v-col cols="12" class="text-center">
        <v-progress-circular
          indeterminate
          size="60"
          width="6"
          color="accent"
          class="mb-4"
        ></v-progress-circular>
        <v-card class="mx-auto" max-width="400" elevation="4" rounded="lg">
          <v-card-text class="text-center pa-6">
            <h3 class="text-h6 mb-2">جاري تحميل تفاصيل الطلب...</h3>
            <p class="text-body-2 text-medium-emphasis">يرجى الانتظار قليلاً</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Order Details -->
    <div v-else-if="order">
      <!-- Success Header -->
      <v-row justify="center" class="mb-6">
        <v-col cols="12" md="8">
          <v-card elevation="8" rounded="xl" class="success-card">
            <v-card-text class="text-center pa-8">
              <v-avatar size="80" color="success" class="mb-4">
                <v-icon size="40" color="white">mdi-check-circle</v-icon>
              </v-avatar>
              <h1 class="text-h4 text-success font-weight-bold mb-4">
                تم تأكيد طلبك بنجاح!
              </h1>
              <p class="text-h6 text-medium-emphasis mb-0">
                شكراً لك على ثقتك في زوسر. سيتم التواصل معك قريباً لتأكيد الطلب
                وترتيب التوصيل.
              </p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <!-- Order Information -->
      <v-row justify="center" class="mb-6">
        <v-col cols="12" lg="10">
          <v-card elevation="4" rounded="lg">
            <v-card-title class="text-center bg-accent white--text pa-4">
              <v-icon left color="white" class="me-2"
                >mdi-receipt-text-outline</v-icon
              >
              تفاصيل الطلب
            </v-card-title>

            <v-card-text class="pa-6">
              <v-row>
                <v-col cols="12" sm="6" md="3">
                  <v-card
                    variant="tonal"
                    color="primary"
                    class="text-center pa-4"
                  >
                    <v-icon size="24" color="primary" class="mb-2"
                      >mdi-identifier</v-icon
                    >
                    <p class="text-caption text-medium-emphasis mb-1">
                      رقم الطلب
                    </p>
                    <p class="text-h6 font-weight-bold">
                      {{ order.orderNumber || order.id }}
                    </p>
                  </v-card>
                </v-col>

                <v-col cols="12" sm="6" md="3">
                  <v-card variant="tonal" color="info" class="text-center pa-4">
                    <v-icon size="24" color="info" class="mb-2"
                      >mdi-calendar-clock</v-icon
                    >
                    <p class="text-caption text-medium-emphasis mb-1">
                      تاريخ الطلب
                    </p>
                    <p class="text-body-1 font-weight-medium">
                      {{ formatDate(order.orderDate || order.createdAt) }}
                    </p>
                  </v-card>
                </v-col>

                <v-col cols="12" sm="6" md="3">
                  <v-card
                    variant="tonal"
                    :color="getStatusColor(order.status)"
                    class="text-center pa-4"
                  >
                    <v-icon
                      size="24"
                      :color="getStatusColor(order.status)"
                      class="mb-2"
                      >mdi-truck-delivery-outline</v-icon
                    >
                    <p class="text-caption text-medium-emphasis mb-1">
                      حالة الطلب
                    </p>
                    <v-chip
                      :color="getStatusColor(order.status)"
                      variant="flat"
                      size="small"
                      class="font-weight-bold"
                    >
                      {{ getStatusText(order.status) }}
                    </v-chip>
                  </v-card>
                </v-col>

                <v-col cols="12" sm="6" md="3">
                  <v-card
                    variant="tonal"
                    color="warning"
                    class="text-center pa-4"
                  >
                    <v-icon size="24" color="warning" class="mb-2"
                      >mdi-credit-card-outline</v-icon
                    >
                    <p class="text-caption text-medium-emphasis mb-1">
                      طريقة الدفع
                    </p>
                    <p class="text-body-1 font-weight-medium">
                      {{ getPaymentMethodText(order.paymentMethod) }}
                    </p>
                  </v-card>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <v-row justify="center">
        <v-col cols="12" lg="10">
          <v-row>
            <!-- Order Items -->
            <v-col cols="12" md="8">
              <v-card elevation="4" rounded="lg" class="mb-4">
                <!-- <v-card-title class="bg-surface pa-4">
                  <v-icon left class="me-2">mdi-package-variant</v-icon>
                  المنتجات المطلوبة
                </v-card-title> -->

                <v-card-text class="pa-4">
                  <v-list class="transparent">
                    <v-list-item
                      v-for="(item, index) in order.orderItems || order.items"
                      :key="index"
                      class="mb-3"
                    >
                      <template v-slot:prepend>
                        <v-avatar size="80" rounded="lg" class="me-4">
                          <v-img
                            :src="getProductImage(item)"
                            :alt="item.productName || item.name"
                            @error="handleImageError"
                            cover
                          >
                            <template v-slot:placeholder>
                              <div
                                class="d-flex align-center justify-center fill-height"
                              >
                                <v-progress-circular
                                  indeterminate
                                  size="24"
                                  color="accent"
                                ></v-progress-circular>
                              </div>
                            </template>
                          </v-img>
                        </v-avatar>
                      </template>

                      <v-list-item-title class="text-h6 font-weight-bold mb-2">
                        {{ item.productName || item.name }}
                      </v-list-item-title>

                      <v-list-item-subtitle>
                        <v-row no-gutters class="align-center">
                          <v-col>
                            <v-chip
                              size="small"
                              color="primary"
                              variant="tonal"
                              class="me-2"
                            >
                              <v-icon start size="16">mdi-package</v-icon>
                              الكمية: {{ item.quantity }}
                            </v-chip>
                          </v-col>
                        </v-row>

                        <v-row no-gutters class="align-center mt-2">
                          <v-col>
                            <span class="text-body-2 text-medium-emphasis me-2"
                              >سعر القطعة:</span
                            >
                            <span class="text-accent font-weight-bold"
                              >{{
                                formatPrice(item.unitPrice || item.price)
                              }}
                              جنيه</span
                            >
                          </v-col>
                        </v-row>
                      </v-list-item-subtitle>

                      <template v-slot:append>
                        <div class="text-center">
                          <p class="text-caption text-medium-emphasis mb-1">
                            الإجمالي
                          </p>
                          <p class="text-h6 font-weight-bold text-accent">
                            {{
                              formatPrice(
                                (item.unitPrice || item.price) * item.quantity
                              )
                            }}
                            جنيه
                          </p>
                        </div>
                      </template>

                      <v-divider
                        v-if="
                          index < (order.orderItems || order.items).length - 1
                        "
                        class="mt-3"
                      ></v-divider>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>
            </v-col>

            <!-- Order Summary & Delivery Info -->
            <v-col cols="12" md="4">
              <!-- Order Summary -->
              <v-card elevation="4" rounded="lg" class="mb-4">
                <v-card-title class="bg-accent white--text pa-4">
                  <v-icon left color="white" class="me-2"
                    >mdi-calculator</v-icon
                  >
                  ملخص الطلب
                </v-card-title>

                <v-card-text class="pa-4">
                  <v-list class="transparent">
                    <v-list-item>
                      <v-list-item-title>المجموع الفرعي</v-list-item-title>
                      <template v-slot:append>
                        <span class="font-weight-bold"
                          >{{
                            formatPrice(order.subtotal || order.totalAmount)
                          }}
                          جنيه</span
                        >
                      </template>
                    </v-list-item>

                    <v-list-item v-if="order.deliveryFee">
                      <v-list-item-title>رسوم التوصيل</v-list-item-title>
                      <template v-slot:append>
                        <span class="font-weight-bold"
                          >{{ formatPrice(order.deliveryFee) }} جنيه</span
                        >
                      </template>
                    </v-list-item>

                    <v-list-item v-if="order.tax">
                      <v-list-item-title>الضرائب</v-list-item-title>
                      <template v-slot:append>
                        <span class="font-weight-bold"
                          >{{ formatPrice(order.tax) }} جنيه</span
                        >
                      </template>
                    </v-list-item>

                    <v-list-item v-if="order.discount && order.discount > 0">
                      <v-list-item-title class="text-success"
                        >الخصم</v-list-item-title
                      >
                      <template v-slot:append>
                        <span class="font-weight-bold text-success"
                          >-{{ formatPrice(order.discount) }} جنيه</span
                        >
                      </template>
                    </v-list-item>

                    <v-list-item v-if="order.cashback && order.cashback > 0">
                      <v-list-item-title class="text-success">
                        <v-icon size="16" color="success" class="me-1"
                          >mdi-cash-refund</v-icon
                        >
                        الكاش باك
                      </v-list-item-title>
                      <template v-slot:append>
                        <span class="font-weight-bold text-success"
                          >+{{ formatPrice(order.cashback) }} جنيه</span
                        >
                      </template>
                    </v-list-item>

                    <v-divider class="my-3"></v-divider>

                    <v-list-item class="bg-accent-lighten-5 rounded">
                      <v-list-item-title class="text-h6 font-weight-bold"
                        >الإجمالي النهائي</v-list-item-title
                      >
                      <template v-slot:append>
                        <span class="text-h6 font-weight-bold text-accent"
                          >{{ formatPrice(order.totalAmount) }} جنيه
                        </span>
                      </template>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>

              <!-- Delivery Information -->
              <v-card elevation="4" rounded="lg" class="mb-4">
                <v-card-title class="bg-info white--text pa-4">
                  <v-icon left color="white" class="me-2"
                    >mdi-map-marker</v-icon
                  >
                  معلومات التوصيل
                </v-card-title>

                <v-card-text class="pa-4">
                  <v-list class="transparent">
                    <v-list-item v-if="order.customerName">
                      <v-list-item-title>
                        <v-icon size="18" class="me-2">mdi-account</v-icon>
                        الاسم
                      </v-list-item-title>
                      <v-list-item-subtitle class="mt-1">{{
                        order.customerName
                      }}</v-list-item-subtitle>
                    </v-list-item>

                    <v-list-item v-if="order.customerPhone">
                      <v-list-item-title>
                        <v-icon size="18" class="me-2">mdi-phone</v-icon>
                        رقم الهاتف
                      </v-list-item-title>
                      <v-list-item-subtitle class="mt-1">{{
                        order.customerPhone
                      }}</v-list-item-subtitle>
                    </v-list-item>

                    <v-list-item v-if="order.deliveryAddress">
                      <v-list-item-title>
                        <v-icon size="18" class="me-2"
                          >mdi-home-map-marker</v-icon
                        >
                        عنوان التوصيل
                      </v-list-item-title>
                      <v-list-item-subtitle class="mt-1">{{
                        order.deliveryAddress
                      }}</v-list-item-subtitle>
                    </v-list-item>

                    <v-list-item v-if="order.notes">
                      <v-list-item-title>
                        <v-icon size="18" class="me-2">mdi-note-text</v-icon>
                        ملاحظات
                      </v-list-item-title>
                      <v-list-item-subtitle class="mt-1">{{
                        order.notes
                      }}</v-list-item-subtitle>
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>

          <!-- Action Buttons -->
          <v-row justify="center" class="mb-6">
            <v-col cols="12" class="text-center">
              <v-btn
                color="accent"
                size="large"
                rounded="pill"
                elevation="4"
                class="me-3 mb-2"
                @click="printOrder"
              >
                <v-icon left>mdi-printer</v-icon>
                طباعة الطلب
              </v-btn>

              <v-btn
                color="info"
                variant="outlined"
                size="large"
                rounded="pill"
                class="me-3 mb-2"
                :to="'/orders'"
              >
                <v-icon left>mdi-format-list-bulleted</v-icon>
                طلباتي
              </v-btn>

              <v-btn
                color="primary"
                variant="outlined"
                size="large"
                rounded="pill"
                class="mb-2"
                :to="'/'"
              >
                <v-icon left>mdi-home</v-icon>
                الصفحة الرئيسية
              </v-btn>
            </v-col>
          </v-row>

          <!-- Additional Information -->
          <v-row>
            <v-col cols="12" md="6">
              <v-card elevation="2" rounded="lg" height="100%">
                <v-card-title class="bg-success white--text pa-4">
                  <v-icon left color="white" class="me-2"
                    >mdi-information</v-icon
                  >
                  معلومات مهمة
                </v-card-title>

                <v-card-text class="pa-4">
                  <v-list class="transparent">
                    <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="success" size="20"
                          >mdi-check-circle</v-icon
                        >
                      </template>
                      <v-list-item-title class="text-body-2">
                        تمتع بفرصة الحصول علي كاش باك غير مسبوق
                      </v-list-item-title>
                    </v-list-item>

                    <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="success" size="20"
                          >mdi-check-circle</v-icon
                        >
                      </template>
                      <v-list-item-title class="text-body-2"
                        >التوصيل خلال 2-5 أيام عمل</v-list-item-title
                      >
                    </v-list-item>

                    <!-- <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="success" size="20"
                          >mdi-check-circle</v-icon
                        >
                      </template>
                      <v-list-item-title class="text-body-2"
                        >إمكانية إرجاع المنتج خلال 14 يوم</v-list-item-title
                      >
                    </v-list-item> -->

                    <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="success" size="20"
                          >mdi-check-circle</v-icon
                        >
                      </template>
                      <v-list-item-title class="text-body-2"
                        >ضمان جودة المنتج 100%</v-list-item-title
                      >
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>
            </v-col>

            <v-col cols="12" md="6">
              <v-card elevation="2" rounded="lg" height="100%">
                <v-card-title class="bg-warning white--text pa-4">
                  <v-icon left color="white" class="me-2"
                    >mdi-phone-in-talk</v-icon
                  >
                  تحتاج مساعدة؟
                </v-card-title>

                <v-card-text class="pa-4">
                  <v-list class="transparent">
                    <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="warning" size="20">mdi-whatsapp</v-icon>
                      </template>
                      <v-list-item-title>
                        <span class="text-body-2">واتساب: </span>
                        <a
                          href="tel:+201234567890"
                          class="text-accent font-weight-bold"
                          >+20 123 456 7890</a
                        >
                      </v-list-item-title>
                    </v-list-item>

                    <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="warning" size="20">mdi-email</v-icon>
                      </template>
                      <v-list-item-title>
                        <span class="text-body-2">البريد الإلكتروني: </span>
                        <a
                          href="mailto:support@zosser.com"
                          class="text-accent font-weight-bold"
                          >support@zosser.com</a
                        >
                      </v-list-item-title>
                    </v-list-item>

                    <v-list-item>
                      <template v-slot:prepend>
                        <v-icon color="warning" size="20"
                          >mdi-clock-outline</v-icon
                        >
                      </template>
                      <v-list-item-title class="text-body-2"
                        >ساعات العمل: 9 صباحاً - 9 مساءً</v-list-item-title
                      >
                    </v-list-item>
                  </v-list>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </div>

    <!-- Error State -->
    <v-row v-else justify="center" align="center" class="error-section">
      <v-col cols="12" sm="8" md="6">
        <v-card elevation="8" rounded="xl" class="text-center">
          <v-card-text class="pa-8">
            <v-avatar size="80" color="error" class="mb-4">
              <v-icon size="40" color="white">mdi-alert-circle</v-icon>
            </v-avatar>
            <h2 class="text-h5 text-error font-weight-bold mb-4">
              لم يتم العثور على الطلب
            </h2>
            <p class="text-body-1 text-medium-emphasis mb-6">
              الطلب المطلوب غير موجود أو تم حذفه. يرجى التأكد من رقم الطلب
              والمحاولة مرة أخرى.
            </p>
            <v-btn
              color="accent"
              size="large"
              rounded="pill"
              elevation="4"
              :to="'/'"
            >
              <v-icon left>mdi-home</v-icon>
              العودة للصفحة الرئيسية
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "OrderConfirmation",
  props: ["orderId"],
  data() {
    return {
      isLoading: true,
      order: null,
      API_BASE_URL: "https://elzook.runasp.net/api/v1",
      defaultImage:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjhmOWZhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Ot9mI2LHYqSDYp9mE2YXZhtiq2KwgPC90ZXh0Pjwvc3ZnPg==",
    };
  },

  created() {
    this.loadOrderDetails();
  },

  methods: {
    async loadOrderDetails() {
      console.log("🔍 بدء تحميل تفاصيل الطلب - ID:", this.orderId);

      if (!this.orderId) {
        console.error("❌ لا يوجد معرف للطلب");
        this.isLoading = false;
        return;
      }

      try {
        const userData = this.getUserData();

        if (!userData || !userData.authToken) {
          console.error("❌ لا يوجد بيانات مستخدم أو token");
          this.$router.push("/login");
          return;
        }

        console.log("📡 إرسال طلب لجلب بيانات الطلب...");
        console.log(
          "🔗 الرابط:",
          `${this.API_BASE_URL}/orders/${this.orderId}`
        );

        const response = await fetch(
          `${this.API_BASE_URL}/orders/${this.orderId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${userData.authToken}`,
              "Content-Type": "application/json",
              Accept: "application/json",
            },
          }
        );

        console.log("📊 استجابة الخادم:", {
          status: response.status,
          ok: response.ok,
          statusText: response.statusText,
        });

        // فحص نوع المحتوى
        const contentType = response.headers.get("content-type");
        console.log("📄 نوع المحتوى:", contentType);

        if (!response.ok) {
          if (response.status === 401) {
            console.error("❌ انتهت صلاحية الجلسة");
            this.logoutUser();
            this.$router.push("/login");
            return;
          } else if (response.status === 404) {
            console.error("❌ الطلب غير موجود");
            this.order = null;
            this.isLoading = false;
            return;
          } else {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
          }
        }

        let result;
        if (contentType && contentType.includes("application/json")) {
          result = await response.json();
          console.log("✅ تم استلام البيانات:", result);
        } else {
          const textResponse = await response.text();
          console.log("📄 استجابة نصية:", textResponse);
          throw new Error("الخادم لم يرسل بيانات JSON صالحة");
        }

        if (result.isSuccess && result.data) {
          this.order = result.data;
          console.log("✅ تم تحميل بيانات الطلب بنجاح:", this.order);
        } else {
          console.error("❌ بيانات الطلب غير صالحة:", result);
          this.order = null;
        }
      } catch (error) {
        console.error("❌ خطأ في تحميل بيانات الطلب:", error);

        // في حالة خطأ الشبكة، جرب الحصول على البيانات من طلبات العميل
        await this.tryLoadFromCustomerOrders();
      } finally {
        this.isLoading = false;
      }
    },

    // طريقة بديلة لتحميل الطلب من خلال طلبات العميل
    async tryLoadFromCustomerOrders() {
      console.log("🔄 محاولة تحميل الطلب من قائمة طلبات العميل...");

      try {
        const userData = this.getUserData();
        if (!userData || !userData.currentUser) return;

        const response = await fetch(
          `${this.API_BASE_URL}/orders/customer/${userData.currentUser.customerId}`,
          {
            headers: {
              Authorization: `Bearer ${userData.authToken}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const result = await response.json();
          if (result.success && result.data) {
            // البحث عن الطلب المطلوب في قائمة الطلبات
            const foundOrder = result.data.find(
              (order) =>
                order.id == this.orderId || order.orderNumber == this.orderId
            );

            if (foundOrder) {
              this.order = foundOrder;
              console.log("✅ تم العثور على الطلب في قائمة طلبات العميل");
              return;
            }
          }
        }

        console.log("⚠️ لم يتم العثور على الطلب في قائمة طلبات العميل");
      } catch (error) {
        console.error("❌ خطأ في تحميل طلبات العميل:", error);
      }
    },

    // دالة مساعدة للحصول على بيانات المستخدم
    getUserData() {
      const localData = localStorage.getItem("userData");
      const sessionData = sessionStorage.getItem("userData");

      const userData = localData || sessionData;
      return userData ? JSON.parse(userData) : null;
    },

    // دالة تسجيل الخروج
    logoutUser() {
      localStorage.removeItem("userData");
      sessionStorage.removeItem("userData");
      window.dispatchEvent(new CustomEvent("userStateChanged"));
    },

    getProductImage(item) {
      return item.productImageUrl || item.primaryImageUrl || this.defaultImage;
    },

    handleImageError(event) {
      event.target.src = this.defaultImage;
    },

    formatPrice(price) {
      if (price === null || price === undefined) return "0";
      return new Intl.NumberFormat("ar-EG").format(price);
    },

    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleDateString("ar-EG", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    },

    getStatusText(status) {
      const statusMap = {
        pending: "في انتظار التأكيد",
        confirmed: "مؤكد",
        preparing: "قيد التحضير",
        shipped: "تم الشحن",
        delivered: "تم التوصيل",
        cancelled: "ملغى",
      };
      return statusMap[status] || status;
    },

    getStatusColor(status) {
      const colorMap = {
        pending: "warning",
        confirmed: "info",
        preparing: "purple",
        shipped: "primary",
        delivered: "success",
        cancelled: "error",
      };
      return colorMap[status] || "grey";
    },

    getPaymentMethodText(method) {
      const methodMap = {
        ZosserWallet: "ZosserWallet",
        CashOnDelivery: "الدفع عند الاستلام",
        zosser_wallet: "ZosserWallet",
        cash_on_delivery: "الدفع عند الاستلام",
      };
      return methodMap[method] || method;
    },

    printOrder() {
      window.print();
    },
  },
};
</script>

<style scoped>
.order-confirmation-page {
  min-height: 80vh;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.loading-section,
.error-section {
  min-height: 60vh;
}

.success-card {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  border: 1px solid rgba(173, 142, 53, 0.1);
}

/* تحسينات للطباعة */
@media print {
  .v-btn,
  .v-app-bar,
  .v-footer {
    display: none !important;
  }

  .order-confirmation-page {
    background: white !important;
  }

  .v-card {
    box-shadow: none !important;
    border: 1px solid #ddd !important;
  }

  .bg-accent,
  .bg-info,
  .bg-success,
  .bg-warning {
    background-color: #f5f5f5 !important;
    color: #333 !important;
  }
}

/* تحسينات للشاشات الصغيرة */
@media (max-width: 600px) {
  .v-card-title {
    font-size: 1.1rem !important;
    padding: 12px 16px !important;
  }

  .text-h4 {
    font-size: 1.8rem !important;
  }

  .text-h6 {
    font-size: 1.1rem !important;
  }
}

/* تحسين ألوان Vuetify للهوية البصرية */
.bg-accent {
  background-color: #ad8e35 !important;
}

.bg-accent-lighten-5 {
  background-color: rgba(173, 142, 53, 0.05) !important;
}

.text-accent {
  color: #ad8e35 !important;
}

/* تحسين تباعد العناصر */
.v-list-item {
  padding: 8px 16px !important;
}

.v-list-item__prepend {
  margin-inline-end: 12px !important;
}

/* تحسين شكل الشيبس */
.v-chip {
  font-weight: 600 !important;
}

/* تحسين الأزرار */
.v-btn {
  text-transform: none !important;
  letter-spacing: normal !important;
  font-weight: 600 !important;
}

.v-btn:hover {
  transform: translateY(-2px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* تحسين الصور */
.v-avatar .v-img {
  border-radius: 8px;
}

/* تحسين التباعد في البطاقات */
.v-card-text {
  line-height: 1.6;
}

/* تحسين الألوان للروابط */
a {
  text-decoration: none;
  transition: color 0.3s ease;
}

a:hover {
  color: #d4af37 !important;
}

/* تحسين مؤشر التحميل */
.v-progress-circular {
  margin: 20px;
}

/* تحسين الفاصل */
.v-divider {
  opacity: 0.3;
}

/* تحسين العناوين */
.v-card-title {
  font-weight: 700 !important;
  letter-spacing: 0.5px;
}

/* تحسين للشاشات المتوسطة */
@media (max-width: 960px) {
  .v-container {
    padding: 12px !important;
  }

  .v-card-text {
    padding: 16px !important;
  }

  .success-card .v-card-text {
    padding: 24px 16px !important;
  }
}

/* تحسين للشاشات الكبيرة */
@media (min-width: 1264px) {
  .v-container {
    max-width: 1200px;
  }
}

/* تحسين الانتقالات */
.v-card,
.v-btn,
.v-chip {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

/* تحسين الظلال */
.v-card {
  transition: box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

.v-card:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15) !important;
}

/* تحسين الألوان الثانوية */
.text-medium-emphasis {
  color: rgba(0, 0, 0, 0.6) !important;
}

/* تحسين الخطوط العربية */
.v-application {
  font-family: "Segoe UI", "Roboto", "Arial", "Tahoma", sans-serif;
}

/* تحسين المساحات البيضاء */
.v-list-item-title,
.v-list-item-subtitle {
  white-space: normal !important;
  line-height: 1.5 !important;
}
</style>
