<template>
  <div class="orders-page">
    <!-- Loading State -->
    <div v-if="isLoading" class="loading-container">
      <div class="loading-spinner">
        <div class="spinner"></div>
      </div>
      <p class="loading-text">جاري تحميل طلباتك...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-container">
      <div class="error-card">
        <div class="error-icon">❌</div>
        <h3>حدث خطأ في تحميل الطلبات</h3>
        <p>{{ error }}</p>
        <button class="retry-btn" @click="loadOrders">
          <span class="btn-icon">🔄</span>
          إعادة المحاولة
        </button>
      </div>
    </div>

    <!-- Main Content -->
    <div v-else class="orders-container">
      <!-- Page Header -->
      <div class="page-header">
        <div class="header-content">
          <h1 class="page-title">
            <span class="title-icon">📦</span>
            طلباتي
          </h1>
          <p class="page-subtitle">تتبع حالة طلباتك وتفاصيل الشحن</p>
        </div>
      </div>

      <!-- Orders Stats -->
      <div class="stats-section" v-if="orders.length > 0">
        <div class="stats-grid">
          <div class="stat-card total">
            <div class="stat-icon">🛍️</div>
            <div class="stat-info">
              <h3>{{ orders.length }}</h3>
              <p>إجمالي الطلبات</p>
            </div>
          </div>

          <div class="stat-card spent">
            <div class="stat-icon">💰</div>
            <div class="stat-info">
              <h3>{{ formatPrice(totalSpent) }}</h3>
              <p>إجمالي المشتريات</p>
            </div>
          </div>

          <div class="stat-card pending">
            <div class="stat-icon">🚚</div>
            <div class="stat-info">
              <h3>{{ pendingOrdersCount }}</h3>
              <p>قيد التنفيذ</p>
            </div>
          </div>

          <div class="stat-card completed">
            <div class="stat-icon">✅</div>
            <div class="stat-info">
              <h3>{{ completedOrdersCount }}</h3>
              <p>مكتملة</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Filter Tabs -->
      <div class="filter-section" v-if="orders.length > 0">
        <div class="filter-tabs">
          <button
            v-for="filter in statusFilters"
            :key="filter.value"
            :class="['filter-tab', { active: selectedFilter === filter.value }]"
            @click="selectedFilter = filter.value"
          >
            <span class="filter-icon">{{ filter.icon }}</span>
            {{ filter.label }}
            <span class="filter-count" v-if="getFilterCount(filter.value) > 0">
              {{ getFilterCount(filter.value) }}
            </span>
          </button>
        </div>
      </div>

      <!-- Orders List -->
      <div class="orders-list">
        <!-- Empty State -->
        <div
          v-if="filteredOrders.length === 0 && orders.length === 0"
          class="empty-state"
        >
          <div class="empty-icon">🛒</div>
          <h3>لا توجد طلبات حتى الآن</h3>
          <p>ابدأ في التسوق واطلب منتجاتك المفضلة</p>
          <button class="shop-now-btn" @click="goToShopping">
            <span class="btn-icon">🛍️</span>
            تسوق الآن
          </button>
        </div>

        <!-- No Results for Filter -->
        <div v-else-if="filteredOrders.length === 0" class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3>لا توجد طلبات {{ getFilterLabel(selectedFilter) }}</h3>
          <p>جرب فلتر آخر لعرض طلبات مختلفة</p>
        </div>

        <!-- Orders Cards -->
        <div v-else class="orders-grid">
          <div
            v-for="order in filteredOrders"
            :key="order.id"
            class="order-card"
            @click="viewOrderDetails(order.id)"
          >
            <!-- Order Header -->
            <div class="order-header">
              <div class="order-number">
                <span class="order-label">طلب رقم</span>
                <span class="order-id">#{{ order.id }}</span>
              </div>
              <div class="order-status">
                <span :class="['status-badge', getStatusClass(order.status)]">
                  {{ getStatusText(order.status) }}
                </span>
              </div>
            </div>

            <!-- Order Info -->
            <div class="order-info">
              <div class="info-row">
                <span class="info-icon">📅</span>
                <span class="info-text">{{ formatDate(order.orderDate) }}</span>
              </div>
              <div class="info-row">
                <span class="info-icon">📦</span>
                <span class="info-text">{{ order.totalItems }} منتج</span>
              </div>
              <div class="info-row">
                <span class="info-icon">🏠</span>
                <span class="info-text"
                  >{{ order.shippingCity }}, {{ order.shippingCountry }}</span
                >
              </div>
            </div>

            <!-- Order Total -->
            <div class="order-total">
              <span class="total-label">الإجمالي:</span>
              <span class="total-amount"
                >{{ formatPrice(order.totalAmount) }} جنيه</span
              >
            </div>

            <!-- Order Actions -->
            <div class="order-actions">
              <button
                class="action-btn primary"
                @click.stop="viewOrderDetails(order.id)"
              >
                <span class="btn-icon">👁️</span>
                التفاصيل
              </button>

              <!-- <button
                v-if="canReorder(order.status)"
                class="action-btn secondary"
                @click.stop="reorderItems(order.id)"
              >
                <span class="btn-icon">🔁</span>
                إعادة طلب
              </button> -->

              <button
                v-if="canCancel(order.status)"
                class="action-btn danger"
                @click.stop="cancelOrder(order.id)"
              >
                <span class="btn-icon">❌</span>
                إلغاء
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Order Details Modal -->
    <div v-if="showOrderModal" class="modal-overlay" @click="closeOrderModal">
      <div class="modal-container">
        <div class="modal-content order-modal" @click.stop>
          <div class="modal-header">
            <h3>تفاصيل الطلب #{{ selectedOrder?.id }}</h3>
            <button class="close-btn" @click="closeOrderModal">&times;</button>
          </div>

          <div class="modal-body" v-if="selectedOrder">
            <!-- Status Timeline -->
            <div class="status-section">
              <h4 class="section-title">حالة الطلب</h4>
              <div class="timeline">
                <div
                  v-for="status in orderStatuses"
                  :key="status.value"
                  :class="[
                    'timeline-item',
                    {
                      completed: isStatusCompleted(
                        status.value,
                        selectedOrder.status
                      ),
                      current: status.value === selectedOrder.status,
                    },
                  ]"
                >
                  <div class="timeline-icon">{{ status.icon }}</div>
                  <div class="timeline-content">
                    <h5>{{ status.label }}</h5>
                    <p v-if="status.value === selectedOrder.status">
                      الحالة الحالية
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Order Items -->
            <div class="items-section">
              <h4 class="section-title">تفاصيل المنتج</h4>
              <div class="product-card">
                <div class="product-info">
                  <h5>{{ selectedOrder.productName }}</h5>
                  <div class="product-details">
                    <span class="detail-tag">{{
                      selectedOrder.productColor
                    }}</span>
                    <span class="detail-tag">{{
                      selectedOrder.productSize
                    }}</span>
                    <span class="detail-tag">الكمية: 1</span>
                  </div>
                </div>
                <div class="product-price">
                  {{ formatPrice(selectedOrder.unitPrice) }} جنيه
                </div>
              </div>
            </div>

            <!-- Shipping Address -->
            <div class="address-section">
              <h4 class="section-title">عنوان الشحن</h4>
              <div class="address-card">
                <p>{{ selectedOrder.addressLine1 }}</p>
                <p v-if="selectedOrder.addressLine2">
                  {{ selectedOrder.addressLine2 }}
                </p>
                <p>{{ selectedOrder.city }}, {{ selectedOrder.state }}</p>
              </div>
            </div>

            <!-- Order Summary -->
            <div class="summary-section">
              <h4 class="section-title">ملخص الطلب</h4>
              <div class="summary-card">
                <div class="summary-row">
                  <span>تاريخ الطلب:</span>
                  <span>{{ formatDate(selectedOrder.orderDate) }}</span>
                </div>
                <div class="summary-row">
                  <span>عدد المنتجات:</span>
                  <span>1 منتج</span>
                </div>
                <div class="summary-row total">
                  <span>الإجمالي:</span>
                  <span>{{ formatPrice(selectedOrder.totalAmount) }} جنيه</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Success/Error Messages -->
    <div v-if="message" :class="['message-toast', message.type]">
      {{ message.text }}
    </div>
  </div>
</template>

<script>
export default {
  name: "OrdersPage",
  data() {
    return {
      API_BASE_URL: "https://elzook.runasp.net/api/v1",
      isLoading: true,
      error: null,
      orders: [],
      selectedOrder: null,
      showOrderModal: false,
      selectedFilter: "all",
      message: null,

      // ... داخل data() في OrdersPage.vue
      // في OrdersPage.vue داخل data()
      statusFilters: [
        { label: "الكل", value: "all", icon: "📋" },
        { label: "قيد الانتظار", value: "Pending", icon: "⏳" },
        { label: "مؤكد", value: "Confirmed", icon: "👍" },
        { label: "قيد التحضير", value: "Preparing", icon: "⚙️" },
        { label: "تم الشحن", value: "Shipped", icon: "🚚" },
        { label: "تم التسليم", value: "Delivered", icon: "✅" },
        { label: "ملغي", value: "Cancelled", icon: "❌" },
      ],

      orderStatuses: [
        { label: "تم تأكيد الطلب", value: 1, icon: "✅" },
        { label: "قيد التحضير", value: 2, icon: "⚙️" },
        { label: "تم الشحن", value: 3, icon: "🚚" },
        { label: "تم التسليم", value: 3, icon: "🎉" },
        { label: "ملغي", value: 4, icon: "❌" },
      ],
    };
  },

  computed: {
    currentUser() {
      try {
        const userData = JSON.parse(
          localStorage.getItem("userData") ||
            sessionStorage.getItem("userData") ||
            "{}"
        );
        return userData.currentUser || null;
      } catch (error) {
        console.error("Error parsing user data:", error);
        return null;
      }
    },

    filteredOrders() {
      if (this.selectedFilter === "all") {
        return this.orders;
      }
      return this.orders.filter(
        (order) => order.status === this.selectedFilter
      );
    },

    totalSpent() {
      return this.orders.reduce((sum, order) => sum + order.totalAmount, 0);
    },

    // في OrdersPage.vue داخل computed:
    pendingOrdersCount() {
      const pendingStatuses = ["Pending", "Confirmed", "Preparing", "Shipped"];
      return this.orders.filter((order) =>
        pendingStatuses.includes(order.status)
      ).length;
    },

    completedOrdersCount() {
      return this.orders.filter((order) => order.status === "Delivered").length;
    },
  },

  async mounted() {
    if (!this.currentUser) {
      this.$router.push("/login");
      return;
    }
    await this.loadOrders();
  },

  methods: {
    async loadOrders() {
      this.isLoading = true;
      this.error = null;

      try {
        const userData = JSON.parse(
          localStorage.getItem("userData") ||
            sessionStorage.getItem("userData") ||
            "{}"
        );

        if (!userData.currentUser) {
          throw new Error("لا يوجد مستخدم مسجل دخول");
        }

        const customerId =
          userData.currentUser.customerId ||
          userData.currentUser.id ||
          userData.currentUser.userId;

        if (!customerId) {
          throw new Error("معرف العميل غير متوفر");
        }

        if (!userData.authToken) {
          throw new Error("رمز المصادقة غير متوفر");
        }

        const response = await fetch(
          `${this.API_BASE_URL}/orders/customer/${customerId}`,
          {
            headers: {
              Authorization: `Bearer ${userData.authToken}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          if (response.status === 401) {
            this.$router.push("/login?redirect=" + this.$route.path);
            return;
          } else if (response.status === 404) {
            this.orders = [];
            return;
          } else {
            throw new Error(`خطأ في الخادم: ${response.status}`);
          }
        }

        const result = await response.json();
        if (result.isSuccess) {
          this.orders = result.data || [];
        } else {
          throw new Error(result.message || "حدث خطأ غير متوقع");
        }
      } catch (error) {
        console.error("Error loading orders:", error);
        this.error = error.message;

        if (error.message.includes("مستخدم") || error.message.includes("رمز")) {
          setTimeout(() => {
            this.$router.push("/login?redirect=" + this.$route.path);
          }, 2000);
        }
      } finally {
        this.isLoading = false;
      }
    },

    async viewOrderDetails(orderId) {
      try {
        const userData = JSON.parse(
          localStorage.getItem("userData") ||
            sessionStorage.getItem("userData") ||
            "{}"
        );

        if (!userData.authToken) {
          this.$router.push("/login");
          return;
        }

        const response = await fetch(`${this.API_BASE_URL}/orders/${orderId}`, {
          headers: {
            Authorization: `Bearer ${userData.authToken}`,
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          if (response.status === 404) {
            this.showMessage("الطلب المطلوب غير موجود", "error");
            return;
          }
          throw new Error(`خطأ في الخادم: ${response.status}`);
        }

        const result = await response.json();
        if (result.isSuccess) {
          this.selectedOrder = result.data;
          this.showOrderModal = true;
        } else {
          throw new Error(result.message || "فشل في تحميل تفاصيل الطلب");
        }
      } catch (error) {
        console.error("Error loading order details:", error);
        this.showMessage(
          "فشل في تحميل تفاصيل الطلب: " + error.message,
          "error"
        );
      }
    },

    closeOrderModal() {
      this.showOrderModal = false;
      this.selectedOrder = null;
    },

    // eslint-disable-next-line no-unused-vars
    async reorderItems(orderId) {
      this.showMessage("سيتم إضافة المنتجات للسلة قريباً", "info");
    },

    async cancelOrder(orderId) {
      if (!confirm("هل أنت متأكد من رغبتك في إلغاء هذا الطلب؟")) {
        return;
      }

      try {
        const userData = JSON.parse(
          localStorage.getItem("userData") ||
            sessionStorage.getItem("userData") ||
            "{}"
        );
        if (!userData.authToken) {
          this.showMessage(
            "رمز المصادقة غير متوفر، يرجى تسجيل الدخول.",
            "error"
          );
          this.$router.push("/login");
          return;
        }

        const newStatus = "Cancelled";

        const response = await fetch(
          `${this.API_BASE_URL}/orders/${orderId}/status`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${userData.authToken}`,
            },

            body: JSON.stringify(newStatus),
          }
        );

        if (response.ok) {
          this.showMessage("تم إلغاء الطلب بنجاح.", "success");
          await this.loadOrders();
        } else {
          const errorData = await response
            .json()
            .catch(() => ({ message: "فشل في إلغاء الطلب" }));
          throw new Error(errorData.message);
        }
      } catch (error) {
        console.error("Error cancelling order:", error);
        this.showMessage(error.message || "حدث خطأ ما أثناء الإلغاء.", "error");
      }
    },

    canReorder(status) {
      const reorderableStatuses = ["Delivered", "Cancelled"];
      return reorderableStatuses.includes(status);
    },

    canCancel(status) {
      // هذا التعديل سيعيد زر "إلغاء" للظهور
      const cancellableStatuses = ["Pending", "Confirmed", "Preparing"];
      return cancellableStatuses.includes(status);
    },

    getFilterCount(filterValue) {
      if (filterValue === "all") return this.orders.length;
      return this.orders.filter((order) => order.status === filterValue).length;
    },

    getFilterLabel(filterValue) {
      const filter = this.statusFilters.find((f) => f.value === filterValue);
      return filter ? filter.label.toLowerCase() : "";
    },

    getStatusClass(status) {
      // استخدمنا الحالات النصية (lowercase) كأسماء للكلاسات
      const statusClasses = {
        pending: "pending",
        confirmed: "processing", // يمكنك استخدام processing أو إنشاء كلاس جديد
        preparing: "processing",
        shipped: "shipped",
        delivered: "delivered",
        cancelled: "cancelled",
      };
      // toLowerCase() لجعلها متوافقة مع أسماء الكلاسات
      return statusClasses[status.toLowerCase()] || "pending";
    },

    getStatusText(status) {
      const statusTexts = {
        Pending: "قيد الانتظار",
        Confirmed: "مؤكد",
        Preparing: "قيد التحضير",
        Shipped: "تم الشحن",
        Delivered: "تم التسليم",
        Cancelled: "ملغي",
      };
      return statusTexts[status] || "حالة غير معروفة";
    },

    isStatusCompleted(statusValue, currentStatus) {
      const statusOrder = ["Pending", "Processing", "Shipped", "Delivered"];
      const statusIndex = statusOrder.indexOf(statusValue);
      const currentIndex = statusOrder.indexOf(currentStatus);
      return statusIndex <= currentIndex;
    },

    goToShopping() {
      this.$router.push("/");
    },

    showMessage(text, type = "info") {
      this.message = { text, type };
      setTimeout(() => {
        this.message = null;
      }, 4000);
    },

    formatPrice(price) {
      return new Intl.NumberFormat("ar-EG", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(price || 0);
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
  },
};
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.orders-page {
  font-family: "Cairo", -apple-system, BlinkMacSystemFont, "Segoe UI",
    sans-serif;
  direction: rtl;
  min-height: 100vh;
  background: #f8f9fa;
  color: #333;
  padding: 1rem;
}

.orders-container {
  max-width: 1400px;
  margin: 0 auto;
}

/* Page Header */
.page-header {
  text-align: center;
  margin-bottom: 2rem;
}

.header-content {
  background: #ffffff;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  border: 1px solid #e0e0e0;
}

.page-title {
  font-size: 2.75rem;
  font-weight: 800;
  color: #333;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}

.title-icon {
  font-size: 2.5rem;
}

.page-subtitle {
  font-size: 1.125rem;
  color: #666;
  font-weight: 500;
  margin: 0;
}

/* Stats Section */
.stats-section {
  margin-bottom: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 2rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease;
  border: 1px solid #e0e0e0;
  position: relative;
}

.stat-card:hover {
  transform: translateY(-2px);
}

.stat-card::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 4px;
  height: 100%;
}

.stat-card.total::before {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
}
.stat-card.spent::before {
  background: linear-gradient(135deg, #27ae60, #2ecc71);
}
.stat-card.pending::before {
  background: linear-gradient(135deg, #3498db, #2980b9);
}
.stat-card.completed::before {
  background: linear-gradient(135deg, #27ae60, #229954);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  color: white;
  flex-shrink: 0;
}

.stat-card.total .stat-icon {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
}
.stat-card.spent .stat-icon {
  background: linear-gradient(135deg, #27ae60, #2ecc71);
}
.stat-card.pending .stat-icon {
  background: linear-gradient(135deg, #3498db, #2980b9);
}
.stat-card.completed .stat-icon {
  background: linear-gradient(135deg, #27ae60, #229954);
}

.stat-info h3 {
  font-size: 2rem;
  font-weight: 800;
  color: #333;
  margin: 0 0 0.25rem 0;
  line-height: 1;
}

.stat-info p {
  font-size: 1rem;
  color: #666;
  margin: 0;
  font-weight: 600;
}

/* Filter Section */
.filter-section {
  margin-bottom: 2rem;
}

.filter-tabs {
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  padding: 0.5rem;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  border: 1px solid #e0e0e0;
}

.filter-tab {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.25rem;
  border-radius: 12px;
  border: none;
  background: transparent;
  color: #666;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  font-size: 0.95rem;
}

.filter-tab.active,
.filter-tab:hover {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  color: white;
}

.filter-icon {
  font-size: 1.125rem;
}

.filter-count {
  background: rgba(255, 255, 255, 0.25);
  padding: 0.2rem 0.5rem;
  border-radius: 10px;
  font-size: 0.8rem;
  font-weight: 700;
  min-width: 22px;
  text-align: center;
}

.filter-tab:not(.active) .filter-count {
  background: rgba(173, 142, 53, 0.1);
  color: #ad8e35;
}

/* Orders Grid */
.orders-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

.order-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
  border: 1px solid #e0e0e0;
  position: relative;
}

.order-card::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 5px;
  height: 100%;
  background: linear-gradient(135deg, #ad8e35, #d4af37);
}

.order-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

/* Order Header */
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid #e0e0e0;
}

.order-number {
  flex: 1;
}

.order-label {
  font-size: 0.85rem;
  color: #999;
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.order-id {
  font-size: 1.375rem;
  font-weight: 800;
  color: #ad8e35;
}

.status-badge {
  padding: 0.5rem 1rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.status-badge.pending {
  background: rgba(243, 156, 18, 0.15);
  color: #f39c12;
  border: 1px solid rgba(243, 156, 18, 0.3);
}
.status-badge.processing {
  background: rgba(52, 152, 219, 0.15);
  color: #3498db;
  border: 1px solid rgba(52, 152, 219, 0.3);
}
.status-badge.shipped {
  background: rgba(155, 89, 182, 0.15);
  color: #9b59b6;
  border: 1px solid rgba(155, 89, 182, 0.3);
}
.status-badge.delivered {
  background: rgba(39, 174, 96, 0.15);
  color: #27ae60;
  border: 1px solid rgba(39, 174, 96, 0.3);
}
.status-badge.cancelled {
  background: rgba(231, 76, 60, 0.15);
  color: #e74c3c;
  border: 1px solid rgba(231, 76, 60, 0.3);
}

/* Order Info */
.order-info {
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.info-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.9rem;
}

.info-icon {
  font-size: 1rem;
  width: 20px;
  flex-shrink: 0;
  opacity: 0.8;
}

.info-text {
  color: #666;
  font-weight: 500;
}

/* Order Total */
.order-total {
  background: rgba(173, 142, 53, 0.08);
  padding: 1.25rem;
  border-radius: 14px;
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid rgba(173, 142, 53, 0.15);
}

.total-label {
  font-size: 1rem;
  color: #666;
  font-weight: 600;
}

.total-amount {
  font-size: 1.5rem;
  font-weight: 800;
  color: #ad8e35;
}

/* Order Actions */
.order-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.action-btn {
  flex: 1;
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-width: 110px;
  white-space: nowrap;
}

.action-btn.primary {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  color: white;
  border: 1px solid transparent;
}

.action-btn.secondary {
  background: #ffffff;
  color: #ad8e35;
  border: 1px solid #ad8e35;
}

.action-btn.danger {
  background: #ffffff;
  color: #e74c3c;
  border: 1px solid #e74c3c;
}

.action-btn:hover {
  transform: translateY(-1px);
}

.action-btn.primary:hover {
  box-shadow: 0 4px 15px rgba(173, 142, 53, 0.3);
}

.action-btn.secondary:hover {
  background: #ad8e35;
  color: white;
}

.action-btn.danger:hover {
  background: #e74c3c;
  color: white;
}

.btn-icon {
  font-size: 1rem;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid #e0e0e0;
}

.empty-icon {
  font-size: 5rem;
  margin-bottom: 1.5rem;
  opacity: 0.6;
}

.empty-state h3 {
  font-size: 1.75rem;
  color: #333;
  margin-bottom: 1rem;
  font-weight: 700;
}

.empty-state p {
  font-size: 1.125rem;
  color: #666;
  margin-bottom: 2.5rem;
  line-height: 1.6;
}

.shop-now-btn {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  color: white;
  border: none;
  padding: 1rem 2.5rem;
  border-radius: 30px;
  font-weight: 700;
  font-size: 1.125rem;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
}

.shop-now-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(173, 142, 53, 0.3);
}

/* Loading & Error States */
.loading-container,
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
  text-align: center;
}

.loading-spinner {
  width: 60px;
  height: 60px;
  margin-bottom: 2rem;
}

.spinner {
  width: 60px;
  height: 60px;
  border: 4px solid rgba(173, 142, 53, 0.1);
  border-top: 4px solid #ad8e35;
  border-radius: 50%;
  animation: spin 1s linear infinite;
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
  font-size: 1.25rem;
  color: #666;
  font-weight: 600;
}

.error-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 3rem;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  max-width: 450px;
  width: 100%;
  border: 1px solid #e0e0e0;
}

.error-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
}

.error-card h3 {
  color: #e74c3c;
  font-size: 1.5rem;
  margin-bottom: 1.25rem;
  font-weight: 700;
}

.error-card p {
  color: #666;
  margin-bottom: 2.5rem;
  line-height: 1.6;
  font-size: 1.125rem;
}

.retry-btn {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 auto;
  font-size: 1.125rem;
}

.retry-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(173, 142, 53, 0.3);
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.modal-container {
  width: 100%;
  max-width: 900px;
  max-height: 95vh;
  display: flex;
  flex-direction: column;
}

.modal-content {
  background: #ffffff;
  border-radius: 24px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #e0e0e0;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem;
  border-bottom: 1px solid #e0e0e0;
  background: #f8f9fa;
  flex-shrink: 0;
}

.modal-header h3 {
  font-size: 1.75rem;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  color: #999;
  cursor: pointer;
  padding: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.08);
  color: #333;
}

.modal-body {
  padding: 2rem;
  overflow-y: auto;
  flex: 1;
}

/* Modal Sections */
.section-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.section-title::before {
  content: "";
  width: 4px;
  height: 24px;
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  border-radius: 2px;
}

/* Status Timeline */
.status-section {
  margin-bottom: 2.5rem;
}

.timeline {
  position: relative;
  padding-right: 2.5rem;
}

.timeline::before {
  content: "";
  position: absolute;
  right: 22px;
  top: 0;
  bottom: 0;
  width: 3px;
  background: #e0e0e0;
  border-radius: 2px;
}

.timeline-item {
  position: relative;
  padding-bottom: 2rem;
  padding-right: 4rem;
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-icon {
  position: absolute;
  right: 12px;
  top: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.125rem;
  z-index: 2;
  color: #999;
  border: 3px solid #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.timeline-item.completed .timeline-icon {
  background: linear-gradient(135deg, #27ae60, #229954);
  color: white;
}

.timeline-item.current .timeline-icon {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  color: white;
}

.timeline-content h5 {
  font-size: 1.125rem;
  font-weight: 700;
  color: #333;
  margin: 0 0 0.5rem 0;
}

.timeline-content p {
  font-size: 0.9rem;
  color: #666;
  margin: 0;
  font-weight: 500;
}

.timeline-item.current .timeline-content h5 {
  color: #ad8e35;
  font-weight: 800;
}

/* Product Section */
.items-section {
  margin-bottom: 2.5rem;
}

.product-card {
  background: #f8f9fa;
  border-radius: 16px;
  padding: 1.75rem;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border: 1px solid #e0e0e0;
  gap: 1rem;
}

.product-info h5 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #333;
  margin: 0 0 1rem 0;
}

.product-details {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.detail-tag {
  background: #ffffff;
  color: #666;
  padding: 0.375rem 0.875rem;
  border-radius: 10px;
  font-size: 0.8rem;
  font-weight: 600;
  border: 1px solid #e0e0e0;
}

.product-price {
  font-size: 1.375rem;
  font-weight: 800;
  color: #ad8e35;
  flex-shrink: 0;
}

/* Address Section */
.address-section {
  margin-bottom: 2.5rem;
}

.address-card {
  background: #f8f9fa;
  padding: 1.75rem;
  border-radius: 16px;
  border-right: 4px solid #ad8e35;
  border: 1px solid #e0e0e0;
}

.address-card p {
  margin: 0.5rem 0;
  color: #555;
  line-height: 1.6;
  font-size: 1rem;
  font-weight: 500;
}

/* Summary Section */
.summary-section {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  border-radius: 16px;
  overflow: hidden;
}

.summary-card {
  padding: 2rem;
  color: white;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  font-size: 1rem;
  font-weight: 500;
}

.summary-row:not(:last-child) {
  border-bottom: 1px solid rgba(255, 255, 255, 0.25);
}

.summary-row.total {
  font-size: 1.25rem;
  font-weight: 800;
  padding-top: 1.25rem;
  border-top: 2px solid rgba(255, 255, 255, 0.4);
  margin-top: 0.75rem;
}

/* Message Toast */
.message-toast {
  position: fixed;
  top: 2rem;
  right: 2rem;
  left: 2rem;
  max-width: 500px;
  margin: 0 auto;
  padding: 1.25rem 1.75rem;
  border-radius: 16px;
  font-weight: 600;
  z-index: 1001;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  font-size: 1.125rem;
}

.message-toast.success {
  background: linear-gradient(135deg, #27ae60, #229954);
  color: white;
}

.message-toast.error {
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  color: white;
}

.message-toast.info {
  background: linear-gradient(135deg, #3498db, #2980b9);
  color: white;
}

/* Responsive Design */
@media (max-width: 1200px) {
  .orders-container {
    max-width: 1200px;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 992px) {
  .orders-page {
    padding: 0.75rem;
  }

  .header-content {
    padding: 1.75rem;
  }

  .page-title {
    font-size: 2.25rem;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }

  .orders-grid {
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1.5rem;
  }

  .modal-container {
    max-height: 90vh;
  }
}

@media (max-width: 768px) {
  .orders-page {
    padding: 0.5rem;
  }

  .page-title {
    font-size: 2rem;
    flex-direction: column;
    gap: 0.5rem;
  }

  .title-icon {
    font-size: 2rem;
  }

  .stats-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .stat-card {
    padding: 1.5rem;
  }

  .filter-tabs {
    justify-content: flex-start;
    padding: 0.75rem;
    gap: 0.5rem;
  }

  .filter-tab {
    padding: 0.75rem 1rem;
    font-size: 0.9rem;
  }

  .orders-grid {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .order-card {
    padding: 1.5rem;
  }

  .order-header {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
    text-align: center;
  }

  .order-actions {
    flex-direction: column;
    gap: 0.75rem;
  }

  .action-btn {
    min-width: unset;
  }

  .modal-overlay {
    padding: 0.5rem;
    align-items: flex-start;
    padding-top: 2rem;
  }

  .modal-container {
    max-height: calc(100vh - 4rem);
  }

  .modal-header,
  .modal-body {
    padding: 1.5rem;
  }

  .modal-header h3 {
    font-size: 1.5rem;
  }

  .timeline {
    padding-right: 2rem;
  }

  .timeline-item {
    padding-right: 3rem;
  }

  .timeline-icon {
    right: 10px;
    width: 32px;
    height: 32px;
    font-size: 1rem;
  }

  .timeline::before {
    right: 20px;
  }

  .product-card {
    flex-direction: column;
    gap: 1.25rem;
    text-align: center;
  }

  .product-details {
    justify-content: center;
  }

  .section-title {
    font-size: 1.125rem;
  }

  .message-toast {
    top: 1rem;
    right: 0.5rem;
    left: 0.5rem;
    font-size: 1rem;
    padding: 1rem 1.5rem;
  }
}

@media (max-width: 480px) {
  .orders-page {
    padding: 0.25rem;
  }

  .header-content {
    padding: 1.25rem;
  }

  .page-title {
    font-size: 1.75rem;
  }

  .page-subtitle {
    font-size: 1rem;
  }

  .stat-card {
    padding: 1.25rem;
    gap: 1rem;
  }

  .stat-icon {
    width: 50px;
    height: 50px;
    font-size: 1.5rem;
  }

  .stat-info h3 {
    font-size: 1.75rem;
  }

  .order-card {
    padding: 1.25rem;
  }

  .order-id {
    font-size: 1.25rem;
  }

  .total-amount {
    font-size: 1.375rem;
  }

  .timeline-icon {
    width: 28px;
    height: 28px;
    font-size: 0.9rem;
    right: 8px;
  }

  .timeline::before {
    right: 18px;
    width: 2px;
  }

  .timeline-item {
    padding-right: 2.5rem;
  }

  .filter-tab {
    padding: 0.625rem 0.875rem;
    font-size: 0.85rem;
  }

  .modal-container {
    max-height: calc(100vh - 2rem);
  }

  .modal-header,
  .modal-body {
    padding: 1.25rem;
  }

  .modal-header h3 {
    font-size: 1.375rem;
  }

  .section-title {
    font-size: 1rem;
  }

  .product-card {
    padding: 1.25rem;
  }

  .summary-card {
    padding: 1.5rem;
  }

  .summary-row {
    font-size: 0.9rem;
  }

  .summary-row.total {
    font-size: 1.125rem;
  }
}

/* Very small screens */
@media (max-width: 360px) {
  .modal-overlay {
    padding: 0.25rem;
    padding-top: 1rem;
  }

  .modal-container {
    max-height: calc(100vh - 2rem);
  }

  .modal-header,
  .modal-body {
    padding: 1rem;
  }

  .timeline {
    padding-right: 1.5rem;
  }

  .timeline-item {
    padding-right: 2rem;
  }
}

/* Focus States for accessibility */
.filter-tab:focus,
.action-btn:focus,
.shop-now-btn:focus,
.retry-btn:focus,
.close-btn:focus {
  outline: 2px solid #ad8e35;
  outline-offset: 2px;
}

.order-card:focus {
  outline: 2px solid #ad8e35;
  outline-offset: 2px;
}

/* Reduced motion for accessibility */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  .spinner {
    animation: none !important;
  }
}

/* Print styles */
@media print {
  .orders-page {
    background: white;
    color: black;
  }

  .modal-overlay,
  .message-toast,
  .action-btn,
  .filter-section {
    display: none !important;
  }

  .order-card {
    break-inside: avoid;
    box-shadow: none;
    border: 1px solid #ccc;
  }

  .page-title {
    font-size: 24pt;
    color: black;
  }
}
/* أنماط الصفحة الرئيسية */
.orders-page {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  min-height: 100vh;
  padding: 1rem;
  direction: rtl;
  font-family: "Cairo", sans-serif;
}

/* الحاويات والعناصر الرئيسية */
.orders-container {
  max-width: 1400px;
  margin: 0 auto;
}

/* الترويسة */
.page-header {
  background: #ffffff;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  border: 1px solid #e2e8f0;
  text-align: center;
  margin-bottom: 2rem;
}

.page-title {
  font-size: 2.75rem;
  font-weight: 800;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}

.title-icon {
  font-size: 2.5rem;
  color: #ad8e35;
}

.page-subtitle {
  font-size: 1.125rem;
  color: #64748b;
  font-weight: 500;
  margin: 0;
}

/* إحصائيات الطلبات */
.stats-section {
  margin-bottom: 2.5rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 2rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid #e2e8f0;
  position: relative;
  overflow: hidden;
}

.stat-card::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 4px;
  height: 100%;
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  transition: all 0.3s ease;
}

.stat-card:hover::before {
  width: 6px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  color: white;
  flex-shrink: 0;
  background: linear-gradient(135deg, #ad8e35, #d4af37);
}

.stat-info h3 {
  font-size: 2rem;
  font-weight: 800;
  color: #2c3e50;
  margin: 0 0 0.25rem 0;
  line-height: 1;
}

.stat-info p {
  font-size: 1rem;
  color: #64748b;
  margin: 0;
  font-weight: 600;
}

/* التبويبات */
.filter-section {
  margin-bottom: 2rem;
}

.filter-tabs {
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  padding: 0.5rem;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  border: 1px solid #e2e8f0;
}

.filter-tab {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.25rem;
  border-radius: 12px;
  border: none;
  background: transparent;
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  font-size: 0.95rem;
}

.filter-tab.active,
.filter-tab:hover {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  color: white;
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(173, 142, 53, 0.3);
}

.filter-icon {
  font-size: 1.125rem;
}

.filter-count {
  background: rgba(255, 255, 255, 0.25);
  padding: 0.2rem 0.5rem;
  border-radius: 10px;
  font-size: 0.8rem;
  font-weight: 700;
  min-width: 22px;
  text-align: center;
}

/* بطاقات الطلبات */
.orders-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

.order-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  border: 1px solid #e2e8f0;
  position: relative;
  overflow: hidden;
}

.order-card::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 5px;
  height: 100%;
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  transition: width 0.3s ease;
}

.order-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}

.order-card:hover::before {
  width: 8px;
}

/* ترويسة البطاقة */
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid #e2e8f0;
}

.order-number {
  flex: 1;
}

.order-label {
  font-size: 0.85rem;
  color: #94a3b8;
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.order-id {
  font-size: 1.375rem;
  font-weight: 800;
  color: #ad8e35;
}

.status-badge {
  padding: 0.5rem 1rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.status-badge.pending {
  background: rgba(245, 158, 11, 0.15);
  color: #f59e0b;
  border: 1px solid rgba(245, 158, 11, 0.3);
}

.status-badge.processing {
  background: rgba(59, 130, 246, 0.15);
  color: #3b82f6;
  border: 1px solid rgba(59, 130, 246, 0.3);
}

.status-badge.shipped {
  background: rgba(139, 92, 246, 0.15);
  color: #8b5cf6;
  border: 1px solid rgba(139, 92, 246, 0.3);
}

.status-badge.delivered {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.status-badge.cancelled {
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

/* معلومات الطلب */
.order-info {
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.info-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.9rem;
}

.info-icon {
  font-size: 1rem;
  width: 20px;
  flex-shrink: 0;
  opacity: 0.8;
}

.info-text {
  color: #64748b;
  font-weight: 500;
}

/* الإجمالي */
.order-total {
  background: linear-gradient(
    135deg,
    rgba(173, 142, 53, 0.08),
    rgba(212, 175, 55, 0.08)
  );
  padding: 1.25rem;
  border-radius: 14px;
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid rgba(173, 142, 53, 0.15);
}

.total-label {
  font-size: 1rem;
  color: #64748b;
  font-weight: 600;
}

.total-amount {
  font-size: 1.5rem;
  font-weight: 800;
  color: #ad8e35;
}

/* أزرار الإجراءات */
.order-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.action-btn {
  flex: 1;
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-width: 110px;
  white-space: nowrap;
}

.action-btn.primary {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  color: white;
  border: 1px solid transparent;
}

.action-btn.secondary {
  background: #ffffff;
  color: #ad8e35;
  border: 1px solid #ad8e35;
}

.action-btn.danger {
  background: #ffffff;
  color: #ef4444;
  border: 1px solid #ef4444;
}

.action-btn:hover {
  transform: translateY(-2px);
}

.action-btn.primary:hover {
  box-shadow: 0 6px 20px rgba(173, 142, 53, 0.4);
}

.action-btn.secondary:hover {
  background: #ad8e35;
  color: white;
  box-shadow: 0 4px 15px rgba(173, 142, 53, 0.3);
}

.action-btn.danger:hover {
  background: #ef4444;
  color: white;
  box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3);
}

.btn-icon {
  font-size: 1rem;
}

/* الحالات الفارغة */
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid #e2e8f0;
}

.empty-icon {
  font-size: 5rem;
  margin-bottom: 1.5rem;
  opacity: 0.6;
  color: #ad8e35;
}

.empty-state h3 {
  font-size: 1.75rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  font-weight: 700;
}

.empty-state p {
  font-size: 1.125rem;
  color: #64748b;
  margin-bottom: 2.5rem;
  line-height: 1.6;
}

.shop-now-btn {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  color: white;
  border: none;
  padding: 1rem 2.5rem;
  border-radius: 30px;
  font-weight: 700;
  font-size: 1.125rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
}

.shop-now-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(173, 142, 53, 0.4);
}

/* حالات التحميل والخطأ */
.loading-container,
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
  text-align: center;
}

.loading-spinner {
  width: 60px;
  height: 60px;
  margin-bottom: 2rem;
}

.spinner {
  width: 60px;
  height: 60px;
  border: 4px solid rgba(173, 142, 53, 0.1);
  border-top: 4px solid #ad8e35;
  border-radius: 50%;
  animation: spin 1s linear infinite;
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
  font-size: 1.25rem;
  color: #64748b;
  font-weight: 600;
}

.error-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 3rem;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  max-width: 450px;
  width: 100%;
  border: 1px solid #e2e8f0;
}

.error-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
  color: #e74c3c;
}

.error-card h3 {
  color: #e74c3c;
  font-size: 1.5rem;
  margin-bottom: 1.25rem;
  font-weight: 700;
}

.error-card p {
  color: #64748b;
  margin-bottom: 2.5rem;
  line-height: 1.6;
  font-size: 1.125rem;
}

.retry-btn {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 auto;
  font-size: 1.125rem;
}

.retry-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(173, 142, 53, 0.4);
}

/* النافذة المنبثقة */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
  backdrop-filter: blur(8px);
}

.modal-container {
  width: 100%;
  max-width: 900px;
  max-height: 95vh;
  display: flex;
  flex-direction: column;
}

.modal-content {
  background: #ffffff;
  border-radius: 24px;
  width: 100%;
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #e2e8f0;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem;
  border-bottom: 1px solid #e2e8f0;
  background: linear-gradient(135deg, #f8fafc, #f1f5f9);
  flex-shrink: 0;
}

.modal-header h3 {
  font-size: 1.75rem;
  font-weight: 700;
  color: #2c3e50;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  color: #94a3b8;
  cursor: pointer;
  padding: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.08);
  color: #1e293b;
}

.modal-body {
  padding: 2rem;
  overflow-y: auto;
  flex: 1;
  scroll-behavior: smooth;
}

/* الرسائل المنبثقة */
.message-toast {
  position: fixed;
  top: rem;
  right: 2rem;
  left: 2rem;
  max-width: 500px;
  margin: 0 auto;
  padding: 1.25rem 1.75rem;
  border-radius: 16px;
  font-weight: 600;
  z-index: 1001;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  animation: slideInDown 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(12px);
  font-size: 1.125rem;
}

.message-toast.success {
  background: linear-gradient(135deg, #27ae60, #2ecc71);
  color: white;
}

.message-toast.error {
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  color: white;
}

.message-toast.info {
  background: linear-gradient(135deg, #3498db, #2980b9);
  color: white;
}

@keyframes slideInDown {
  from {
    transform: translateY(-100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* التكيف مع الشاشات الصغيرة */
@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .orders-grid {
    grid-template-columns: 1fr;
  }

  .order-card {
    padding: 1.5rem;
  }

  .order-header {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
    text-align: center;
  }

  .order-actions {
    flex-direction: column;
    gap: 0.75rem;
  }

  .action-btn {
    min-width: unset;
  }
}
</style>
