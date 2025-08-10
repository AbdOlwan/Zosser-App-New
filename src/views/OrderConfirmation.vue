// في OrderConfirmation.vue - الحل المحسّن

<template>
  <div class="order-confirmation-page">
    <div class="container">
      <div v-if="isLoading" class="loading-state">
        <div class="spinner"></div>
        <p>جاري تحميل تفاصيل الطلب...</p>
      </div>

      <div v-else-if="order" class="confirmation-content">
        <!-- باقي المحتوى يبقى كما هو -->
        <div class="success-section">
          <div class="success-icon">✅</div>
          <h1 class="success-title">تم تأكيد طلبك بنجاح!</h1>
          <p class="success-message">
            شكراً لك على ثقتك في زوسر. سيتم التواصل معك قريباً لتأكيد الطلب
            وترتيب التوصيل.
          </p>
        </div>
        <!-- باقي المحتوى... -->
      </div>

      <div v-else class="error-state">
        <div class="error-icon">❌</div>
        <h2>لم يتم العثور على الطلب</h2>
        <p>الطلب المطلوب غير موجود أو تم حذفه.</p>
        <router-link to="/" class="btn btn-primary">
          العودة للصفحة الرئيسية
        </router-link>
      </div>
    </div>
  </div>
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

    getStatusClass(status) {
      const classMap = {
        pending: "pending",
        confirmed: "confirmed",
        preparing: "preparing",
        shipped: "shipped",
        delivered: "delivered",
        cancelled: "cancelled",
      };
      return classMap[status] || "";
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
/* أنماط CSS تبقى كما هي بدون تغيير */
</style>

<style scoped>
.order-confirmation-page {
  background-color: #f8f9fa;
  min-height: 80vh;
  padding: 3rem 0;
  direction: rtl;
}

.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.loading-state,
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 40vh;
  text-align: center;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #ad8e35;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.success-section {
  text-align: center;
  background: white;
  border-radius: 20px;
  padding: 3rem 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.success-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.success-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #27ae60;
  margin-bottom: 1rem;
}

.success-message {
  font-size: 1.2rem;
  color: #666;
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;
}

.order-details-card {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.section-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 1.5rem;
  text-align: center;
  border-bottom: 2px solid #ad8e35;
  padding-bottom: 1rem;
}

.order-info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 10px;
}

.label {
  font-weight: 600;
  color: #666;
}

.value {
  font-weight: 700;
  color: #333;
}

.status {
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
  color: white;
}

.status.pending {
  background: #f39c12;
}
.status.confirmed {
  background: #3498db;
}
.status.preparing {
  background: #9b59b6;
}
.status.shipped {
  background: #2980b9;
}
.status.delivered {
  background: #27ae60;
}
.status.cancelled {
  background: #e74c3c;
}

.delivery-info,
.order-items {
  margin-bottom: 2rem;
}

.delivery-info h3,
.order-items h3 {
  font-size: 1.4rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 1rem;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 0.5rem;
}

.delivery-details p {
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
  color: #555;
}

.items-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.order-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
}

.item-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
  background-color: #f0f0f0;
}

.item-details {
  flex-grow: 1;
}

.item-name {
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.5rem;
}

.item-quantity {
  font-size: 1rem;
  color: #666;
  margin-bottom: 0.3rem;
}

.item-price {
  font-size: 1rem;
  color: #ad8e35;
  font-weight: 600;
}

.item-total {
  font-size: 1.2rem;
  font-weight: 700;
  color: #333;
}

.order-summary {
  border-top: 2px solid #e0e0e0;
  padding-top: 1rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 1.1rem;
  color: #555;
  margin-bottom: 0.5rem;
}

.summary-row.cashback {
  color: #27ae60;
  font-weight: 600;
}

.summary-row.total {
  font-size: 1.4rem;
  font-weight: 700;
  color: #333;
  border-top: 1px solid #e0e0e0;
  padding-top: 1rem;
  margin-top: 1rem;
}

.actions-section {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.btn {
  padding: 1rem 2rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  text-align: center;
  text-decoration: none;
  display: inline-block;
}

.btn-primary {
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(173, 142, 53, 0.3);
}

.btn-secondary {
  background: #3498db;
  color: white;
}

.btn-secondary:hover {
  background: #2980b9;
  transform: translateY(-3px);
}

.btn-outline {
  background: white;
  color: #ad8e35;
  border: 2px solid #ad8e35;
}

.btn-outline:hover {
  background: #ad8e35;
  color: white;
  transform: translateY(-3px);
}

.additional-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.info-card {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
}

.info-card h4 {
  font-size: 1.3rem;
  font-weight: 700;
  color: #ad8e35;
  margin-bottom: 1rem;
}

.info-card ul {
  list-style: none;
  padding: 0;
}

.info-card li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #f0f0f0;
  color: #555;
}

.info-card li:last-child {
  border-bottom: none;
}

.info-card li::before {
  content: "✓";
  color: #27ae60;
  font-weight: bold;
  margin-left: 0.5rem;
}

.error-state {
  background: white;
  border-radius: 20px;
  padding: 3rem 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.error-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.error-state h2 {
  font-size: 2rem;
  color: #e74c3c;
  margin-bottom: 1rem;
}

.error-state p {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
}

@media (max-width: 768px) {
  .order-info-grid {
    grid-template-columns: 1fr;
  }

  .order-item {
    flex-direction: column;
    text-align: center;
  }

  .actions-section {
    flex-direction: column;
    align-items: center;
  }

  .btn {
    width: 100%;
    max-width: 300px;
  }

  .container {
    padding: 0 1rem;
  }
}

@media print {
  .actions-section {
    display: none;
  }

  .order-confirmation-page {
    background: white;
  }

  .success-section,
  .order-details-card,
  .info-card {
    box-shadow: none;
    border: 1px solid #ddd;
  }
}
</style>
