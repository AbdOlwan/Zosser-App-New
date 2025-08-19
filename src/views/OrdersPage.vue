<template>
  <v-container fluid class="orders-page pa-4">
    <v-row v-if="isLoading" justify="center" align="center" class="fill-height">
      <v-col cols="12" class="text-center">
        <v-progress-circular
          :size="80"
          :width="6"
          color="accent"
          indeterminate
          class="mb-6"
        ></v-progress-circular>
        <v-card class="loading-card mx-auto" max-width="400" elevation="8">
          <v-card-text class="text-center pa-8">
            <v-icon size="60" color="accent" class="mb-4">mdi-package</v-icon>
            <h3 class="text-h6 mb-2">جاري تحميل طلباتك...</h3>
            <p class="text-body-2 text-medium-emphasis">
              يرجى الانتظار بينما نحضر لك أحدث المعلومات
            </p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row
      v-else-if="error"
      justify="center"
      align="center"
      class="fill-height"
    >
      <v-col cols="12" md="6" lg="4">
        <v-card class="error-card text-center" elevation="12">
          <v-card-text class="pa-8">
            <v-icon size="80" color="error" class="mb-6"
              >mdi-alert-circle</v-icon
            >
            <h3 class="text-h5 mb-4 text-error">حدث خطأ في تحميل الطلبات</h3>
            <p class="text-body-1 mb-6 text-medium-emphasis">{{ error }}</p>
            <v-btn
              color="accent"
              size="large"
              variant="elevated"
              prepend-icon="mdi-refresh"
              @click="loadOrders"
              class="px-8"
            >
              إعادة المحاولة
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row v-else justify="center">
      <v-col cols="12" md="11" lg="10" xl="8">
        <v-card class="header-card mb-8" elevation="8">
          <v-card-text class="text-center pa-8">
            <div class="d-flex justify-center align-center mb-4">
              <v-icon size="60" color="accent" class="me-4">mdi-package</v-icon>
              <h1 class="text-h3 font-weight-bold text-primary">طلباتي</h1>
            </div>
            <p class="text-h6 text-medium-emphasis">
              تتبع حالة طلباتك وتفاصيل الشحن
            </p>
          </v-card-text>
        </v-card>

        <v-row v-if="orders.length > 0" class="mb-8" justify="center">
          <v-col
            cols="12"
            sm="6"
            md="auto"
            v-for="(stat, index) in statsData"
            :key="index"
            style="min-width: 280px"
          >
            <v-card
              class="stat-card h-100"
              elevation="6"
              :class="`stat-${stat.type}`"
            >
              <v-card-text class="pa-6">
                <div class="d-flex align-center">
                  <v-avatar :color="stat.color" size="60" class="me-4">
                    <v-icon size="30" color="white">{{ stat.icon }}</v-icon>
                  </v-avatar>
                  <div>
                    <h3 class="text-h4 font-weight-bold text-primary mb-1">
                      {{ stat.value }}
                    </h3>
                    <p class="text-body-2 text-medium-emphasis mb-0">
                      {{ stat.label }}
                    </p>
                  </div>
                </div>
              </v-card-text>
              <div
                class="stat-accent"
                :style="{ backgroundColor: stat.color }"
              ></div>
            </v-card>
          </v-col>
        </v-row>

        <v-card v-if="orders.length > 0" class="mb-8" elevation="4">
          <v-card-text class="pa-4">
            <v-chip-group
              v-model="selectedFilterIndex"
              selected-class="text-white"
              color="accent"
              mandatory
            >
              <v-chip
                v-for="(filter, index) in statusFilters"
                :key="filter.value"
                :value="index"
                size="large"
                class="ma-1 px-6"
                filter
                variant="outlined"
              >
                <template v-slot:prepend>
                  <v-icon>{{ filter.icon }}</v-icon>
                </template>
                {{ filter.label }}
                <template v-slot:append v-if="getFilterCount(filter.value) > 0">
                  <v-chip
                    size="x-small"
                    color="accent"
                    variant="elevated"
                    class="ms-2"
                  >
                    {{ getFilterCount(filter.value) }}
                  </v-chip>
                </template>
              </v-chip>
            </v-chip-group>
          </v-card-text>
        </v-card>

        <v-card v-if="orders.length > 0" class="mb-6" elevation="2">
          <v-card-text class="pa-4">
            <v-text-field
              v-model="searchQuery"
              prepend-inner-icon="mdi-magnify"
              label="البحث في الطلبات..."
              variant="outlined"
              hide-details
              clearable
              density="comfortable"
              class="search-field"
            ></v-text-field>
          </v-card-text>
        </v-card>

        <div class="orders-list">
          <v-row
            v-if="filteredOrders.length === 0 && orders.length === 0"
            justify="center"
          >
            <v-col cols="12" md="8" lg="6">
              <v-card class="empty-state text-center pa-8" elevation="8">
                <v-card-text>
                  <v-icon size="120" color="accent" class="mb-6 opacity-60">
                    mdi-cart-outline
                  </v-icon>
                  <h3 class="text-h4 mb-4 text-primary">
                    لا توجد طلبات حتى الآن
                  </h3>
                  <p class="text-h6 mb-8 text-medium-emphasis">
                    ابدأ في التسوق واطلب منتجاتك المفضلة
                  </p>
                  <v-btn
                    color="accent"
                    size="x-large"
                    variant="elevated"
                    prepend-icon="mdi-cart"
                    @click="goToShopping"
                    class="px-8"
                  >
                    تسوق الآن
                  </v-btn>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>

          <v-row v-else-if="filteredOrders.length === 0" justify="center">
            <v-col cols="12" md="8" lg="6">
              <v-card class="empty-state text-center pa-8" elevation="8">
                <v-card-text>
                  <v-icon size="120" color="info" class="mb-6 opacity-60">
                    mdi-magnify
                  </v-icon>
                  <h3 class="text-h4 mb-4 text-primary">
                    لا توجد طلبات {{ getFilterLabel(selectedFilter) }}
                  </h3>
                  <p class="text-h6 text-medium-emphasis">
                    جرب فلتر آخر لعرض طلبات مختلفة
                  </p>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>

          <v-row v-else>
            <v-col
              v-for="order in paginatedOrders"
              :key="order.id"
              cols="12"
              sm="6"
              lg="4"
            >
              <v-card
                class="order-card h-100"
                elevation="6"
                @click="viewOrderDetails(order.id)"
                hover
              >
                <v-card-title
                  class="d-flex justify-space-between align-start pa-6 pb-4"
                >
                  <div>
                    <v-chip
                      size="small"
                      color="accent"
                      variant="text"
                      class="mb-2"
                    >
                      طلب رقم
                    </v-chip>
                    <h3 class="text-h5 font-weight-bold text-accent">
                      #{{ order.id }}
                    </h3>
                  </div>
                  <v-chip
                    :color="getStatusColor(order.status)"
                    :variant="
                      order.status === 'Delivered' ? 'elevated' : 'tonal'
                    "
                    size="small"
                    class="font-weight-bold"
                  >
                    <template v-slot:prepend>
                      <v-icon size="16">{{
                        getStatusIcon(order.status)
                      }}</v-icon>
                    </template>
                    {{ getStatusText(order.status) }}
                  </v-chip>
                </v-card-title>

                <v-card-text class="pa-6 pt-0">
                  <v-list class="transparent" density="compact">
                    <v-list-item class="px-0">
                      <template v-slot:prepend>
                        <v-icon color="accent" size="20">mdi-calendar</v-icon>
                      </template>
                      <v-list-item-title class="text-body-2">
                        {{ formatDate(order.orderDate) }}
                      </v-list-item-title>
                    </v-list-item>

                    <v-list-item class="px-0">
                      <template v-slot:prepend>
                        <v-icon color="accent" size="20">mdi-package</v-icon>
                      </template>
                      <v-list-item-title class="text-body-2">
                        {{ order.totalItems }} منتج
                      </v-list-item-title>
                    </v-list-item>

                    <v-list-item class="px-0">
                      <template v-slot:prepend>
                        <v-icon color="accent" size="20">mdi-map-marker</v-icon>
                      </template>
                      <v-list-item-title class="text-body-2">
                        {{ order.shippingCity }}, {{ order.shippingCountry }}
                      </v-list-item-title>
                    </v-list-item>
                  </v-list>

                  <v-card
                    class="total-card mt-4 pa-4"
                    color="accent"
                    variant="tonal"
                    rounded="lg"
                  >
                    <div class="d-flex justify-space-between align-center">
                      <span class="text-subtitle2 font-weight-medium"
                        >الإجمالي:</span
                      >
                      <span class="text-h6 font-weight-bold text-accent">
                        {{ formatPrice(order.totalAmount) }} جنيه
                      </span>
                    </div>
                  </v-card>
                </v-card-text>

                <v-card-actions class="pa-6 pt-0">
                  <v-row dense>
                    <v-col cols="12">
                      <v-btn
                        color="accent"
                        variant="elevated"
                        block
                        prepend-icon="mdi-eye"
                        @click.stop="viewOrderDetails(order.id)"
                      >
                        التفاصيل
                      </v-btn>
                    </v-col>

                    <v-col cols="12" v-if="canCancel(order.status)">
                      <v-btn
                        color="error"
                        variant="outlined"
                        block
                        prepend-icon="mdi-close"
                        @click.stop="cancelOrder(order.id)"
                      >
                        إلغاء
                      </v-btn>
                    </v-col>
                  </v-row>
                </v-card-actions>

                <div class="order-accent"></div>
              </v-card>
            </v-col>
          </v-row>

          <v-row v-if="totalPages > 1" justify="center" class="mt-6">
            <v-col cols="12" class="text-center">
              <v-pagination
                v-model="currentPage"
                :length="totalPages"
                :total-visible="5"
                color="accent"
                class="pagination-custom"
              ></v-pagination>
            </v-col>
          </v-row>
        </div>
      </v-col>
    </v-row>
    <v-dialog v-model="showOrderModal" max-width="900" persistent scrollable>
      <v-card v-if="selectedOrder" class="order-modal" elevation="24">
        <v-card-title
          class="d-flex justify-space-between align-center pa-6 bg-surface"
        >
          <h3 class="text-h5 font-weight-bold text-primary">
            تفاصيل الطلب #{{ selectedOrder?.id }}
          </h3>
          <v-btn
            icon="mdi-close"
            variant="text"
            @click="closeOrderModal"
            size="large"
          ></v-btn>
        </v-card-title>

        <v-divider></v-divider>

        <v-card-text class="pa-0">
          <div class="pa-6">
            <h4
              class="text-h6 font-weight-bold mb-4 text-primary d-flex align-center"
            >
              <v-icon color="accent" class="me-2">mdi-timeline-clock</v-icon>
              حالة الطلب
            </h4>

            <v-timeline direction="vertical" density="compact" side="end">
              <v-timeline-item
                v-for="status in orderStatuses"
                :key="status.value"
                :dot-color="
                  getTimelineColor(status.value, selectedOrder.status)
                "
                size="small"
              >
                <template v-slot:icon>
                  <v-icon size="20" color="white">{{ status.icon }}</v-icon>
                </template>

                <v-card
                  :color="
                    status.value === selectedOrder.status ? 'accent' : 'surface'
                  "
                  :variant="
                    status.value === selectedOrder.status
                      ? 'elevated'
                      : 'outlined'
                  "
                  class="pa-4"
                >
                  <h5
                    class="text-subtitle1 font-weight-bold mb-1"
                    :class="
                      status.value === selectedOrder.status
                        ? 'text-white'
                        : 'text-primary'
                    "
                  >
                    {{ status.label }}
                  </h5>
                  <p
                    v-if="status.value === selectedOrder.status"
                    class="text-body-2 mb-0"
                    :class="
                      status.value === selectedOrder.status
                        ? 'text-white'
                        : 'text-medium-emphasis'
                    "
                  >
                    الحالة الحالية
                  </p>
                </v-card>
              </v-timeline-item>
            </v-timeline>
          </div>

          <v-divider></v-divider>

          <div class="pa-6">
            <h4
              class="text-h6 font-weight-bold mb-4 text-primary d-flex align-center"
            >
              <v-icon color="accent" class="me-2">mdi-package-variant</v-icon>
              تفاصيل المنتج
            </h4>

            <v-card color="surface" variant="outlined" class="pa-4">
              <v-row align="center">
                <v-col cols="12" md="8">
                  <h5 class="text-h6 font-weight-bold mb-3 text-primary">
                    {{ selectedOrder.productName }}
                  </h5>
                  <div class="d-flex flex-wrap gap-2">
                    <v-chip size="small" variant="outlined" color="accent">
                      <template v-slot:prepend>
                        <v-icon size="16">mdi-palette</v-icon>
                      </template>
                      {{ selectedOrder.productColor }}
                    </v-chip>
                    <v-chip size="small" variant="outlined" color="accent">
                      <template v-slot:prepend>
                        <v-icon size="16">mdi-resize</v-icon>
                      </template>
                      {{ selectedOrder.productSize }}
                    </v-chip>
                    <v-chip size="small" variant="outlined" color="accent">
                      <template v-slot:prepend>
                        <v-icon size="16">mdi-numeric</v-icon>
                      </template>
                      الكمية: 1
                    </v-chip>
                  </div>
                </v-col>
                <v-col cols="12" md="4" class="text-center text-md-end">
                  <div class="text-h5 font-weight-bold text-accent">
                    {{ formatPrice(selectedOrder.unitPrice) }} جنيه
                  </div>
                </v-col>
              </v-row>
            </v-card>
          </div>

          <v-divider></v-divider>

          <div class="pa-6">
            <h4
              class="text-h6 font-weight-bold mb-4 text-primary d-flex align-center"
            >
              <v-icon color="accent" class="me-2">mdi-map-marker</v-icon>
              عنوان الشحن
            </h4>

            <v-card color="surface" variant="outlined" class="pa-4">
              <v-list class="transparent" density="comfortable">
                <v-list-item class="px-0">
                  <template v-slot:prepend>
                    <v-icon color="accent" size="20">mdi-home</v-icon>
                  </template>
                  <v-list-item-title class="text-body-1">
                    {{ selectedOrder.addressLine1 }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item v-if="selectedOrder.addressLine2" class="px-0">
                  <template v-slot:prepend>
                    <v-icon color="accent" size="20">mdi-home-outline</v-icon>
                  </template>
                  <v-list-item-title class="text-body-1">
                    {{ selectedOrder.addressLine2 }}
                  </v-list-item-title>
                </v-list-item>
                <v-list-item class="px-0">
                  <template v-slot:prepend>
                    <v-icon color="accent" size="20">mdi-city</v-icon>
                  </template>
                  <v-list-item-title class="text-body-1">
                    {{ selectedOrder.city }}, {{ selectedOrder.state }}
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-card>
          </div>

          <v-divider></v-divider>

          <div class="pa-6">
            <h4
              class="text-h6 font-weight-bold mb-4 text-primary d-flex align-center"
            >
              <v-icon color="accent" class="me-2">mdi-receipt</v-icon>
              ملخص الطلب
            </h4>

            <v-card color="accent" variant="elevated" class="pa-6">
              <v-list class="transparent" density="comfortable">
                <v-list-item class="px-0 text-white">
                  <template v-slot:prepend>
                    <v-icon color="white" size="20">mdi-calendar</v-icon>
                  </template>
                  <v-list-item-title>
                    <div class="d-flex justify-space-between">
                      <span class="text-body-1">تاريخ الطلب:</span>
                      <span class="text-body-1 font-weight-medium">
                        {{ formatDate(selectedOrder.orderDate) }}
                      </span>
                    </div>
                  </v-list-item-title>
                </v-list-item>

                <v-list-item class="px-0 text-white">
                  <template v-slot:prepend>
                    <v-icon color="white" size="20">mdi-package</v-icon>
                  </template>
                  <v-list-item-title>
                    <div class="d-flex justify-space-between">
                      <span class="text-body-1">عدد المنتجات:</span>
                      <span class="text-body-1 font-weight-medium">1 منتج</span>
                    </div>
                  </v-list-item-title>
                </v-list-item>

                <v-divider class="my-2 border-opacity-25"></v-divider>

                <v-list-item class="px-0 text-white">
                  <template v-slot:prepend>
                    <v-icon color="white" size="20">mdi-cash</v-icon>
                  </template>
                  <v-list-item-title>
                    <div class="d-flex justify-space-between">
                      <span class="text-h6 font-weight-bold">الإجمالي:</span>
                      <span class="text-h6 font-weight-bold">
                        {{ formatPrice(selectedOrder.totalAmount) }} جنيه
                      </span>
                    </div>
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-card>
          </div>
        </v-card-text>

        <v-divider></v-divider>
        <v-card-actions class="pa-6">
          <v-spacer></v-spacer>
          <v-btn
            color="grey"
            variant="outlined"
            @click="closeOrderModal"
            class="me-3"
          >
            إغلاق
          </v-btn>
          <v-btn
            v-if="canCancel(selectedOrder.status)"
            color="error"
            variant="elevated"
            @click="cancelOrder(selectedOrder.id)"
          >
            إلغاء الطلب
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-fab
      icon="mdi-plus"
      color="accent"
      size="large"
      location="bottom end"
      @click="goToShopping"
      class="fab-custom"
      app
    ></v-fab>

    <v-overlay
      v-model="actionLoading"
      class="d-flex align-center justify-center"
      persistent
    >
      <v-progress-circular
        color="accent"
        indeterminate
        size="64"
      ></v-progress-circular>
    </v-overlay>
  </v-container>
</template>

<script>
import { apiFetch } from "@/service/api.js";

export default {
  name: "OrdersPage",
  inject: ["showNotification"],
  data() {
    return {
      API_BASE_URL: "https://elzook.runasp.net/api/v1",
      isLoading: true,
      actionLoading: false,
      error: null,
      orders: [],
      selectedOrder: null,
      showOrderModal: false,
      selectedFilter: "all",
      selectedFilterIndex: 0,
      searchQuery: "",
      currentPage: 1,
      itemsPerPage: 9,

      statusFilters: [
        { label: "الكل", value: "all", icon: "mdi-view-list" },
        { label: "قيد الانتظار", value: "Pending", icon: "mdi-clock-outline" },
        { label: "مؤكد", value: "Confirmed", icon: "mdi-check-circle" },
        { label: "قيد التحضير", value: "Preparing", icon: "mdi-cog" },
        { label: "تم الشحن", value: "Shipped", icon: "mdi-truck" },
        { label: "تم التسليم", value: "Delivered", icon: "mdi-check-all" },
        { label: "ملغي", value: "Cancelled", icon: "mdi-close-circle" },
      ],

      orderStatuses: [
        {
          label: "تم تأكيد الطلب",
          value: "Confirmed",
          icon: "mdi-check-circle",
        },
        { label: "قيد التحضير", value: "Preparing", icon: "mdi-cog" },
        { label: "تم الشحن", value: "Shipped", icon: "mdi-truck" },
        { label: "تم التسليم", value: "Delivered", icon: "mdi-gift" },
        { label: "ملغي", value: "Cancelled", icon: "mdi-close-circle" },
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
      let filtered =
        this.selectedFilter === "all"
          ? this.orders
          : this.orders.filter((order) => order.status === this.selectedFilter);

      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        filtered = filtered.filter(
          (order) =>
            order.id.toString().includes(query) ||
            order.productName?.toLowerCase().includes(query) ||
            order.shippingCity?.toLowerCase().includes(query)
        );
      }

      return filtered;
    },

    paginatedOrders() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredOrders.slice(start, end);
    },

    totalPages() {
      return Math.ceil(this.filteredOrders.length / this.itemsPerPage);
    },

    totalSpent() {
      return this.orders.reduce((sum, order) => sum + order.totalAmount, 0);
    },

    pendingOrdersCount() {
      const pendingStatuses = ["Pending", "Confirmed", "Preparing", "Shipped"];
      return this.orders.filter((order) =>
        pendingStatuses.includes(order.status)
      ).length;
    },

    completedOrdersCount() {
      return this.orders.filter((order) => order.status === "Delivered").length;
    },

    statsData() {
      return [
        {
          label: "إجمالي الطلبات",
          value: this.orders.length,
          icon: "mdi-cart",
          color: "#ad8e35",
          type: "total",
        },
        {
          label: "إجمالي المشتريات (EGP)",
          value: this.formatPrice(this.totalSpent) + " جنيه",
          icon: "mdi-cash",
          color: "#27ae60",
          type: "spent",
        },
        {
          label: "قيد التنفيذ",
          value: this.pendingOrdersCount,
          icon: "mdi-truck",
          color: "#3498db",
          type: "pending",
        },
        {
          label: "مكتملة",
          value: this.completedOrdersCount,
          icon: "mdi-check-all",
          color: "#27ae60",
          type: "completed",
        },
      ];
    },
  },

  watch: {
    selectedFilterIndex(newIndex) {
      this.selectedFilter = this.statusFilters[newIndex].value;
      this.currentPage = 1;
    },

    searchQuery() {
      this.currentPage = 1;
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
        const customerId = this.currentUser?.customerId;
        if (!customerId) {
          throw new Error("معرف العميل غير متوفر، يرجى تسجيل الدخول.");
        }

        const result = await apiFetch(`/orders/customer/${customerId}`);

        if (result.isSuccess) {
          this.orders = result.data || [];
        } else {
          throw new Error(result.message || "حدث خطأ غير متوقع");
        }
      } catch (error) {
        if (error.message !== "Unauthorized") {
          console.error("Error loading orders:", error);
          this.error = error.message;
          this.orders = [];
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
            this.showNotification("الطلب المطلوب غير موجود", "error");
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
        this.showNotification(
          "فشل في تحميل تفاصيل الطلب: " + error.message,
          "error"
        );
      }
    },

    closeOrderModal() {
      this.showOrderModal = false;
      this.selectedOrder = null;
    },

    async cancelOrder(orderId) {
      const confirmed =
        (await this.$refs.confirmDialog?.open(
          "تأكيد الإلغاء",
          "هل أنت متأكد من رغبتك في إلغاء هذا الطلب؟"
        )) ?? confirm("هل أنت متأكد من رغبتك في إلغاء هذا الطلب؟");

      if (!confirmed) return;

      this.actionLoading = true;
      try {
        const userData = JSON.parse(
          localStorage.getItem("userData") ||
            sessionStorage.getItem("userData") ||
            "{}"
        );
        if (!userData.authToken) {
          this.showNotification(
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
          this.showNotification("تم إلغاء الطلب بنجاح.", "success");
          await this.loadOrders();
          if (this.showOrderModal) {
            this.closeOrderModal();
          }
        } else {
          const errorData = await response
            .json()
            .catch(() => ({ message: "فشل في إلغاء الطلب" }));
          throw new Error(errorData.message);
        }
      } catch (error) {
        console.error("Error cancelling order:", error);
        this.showNotification(
          error.message || "حدث خطأ ما أثناء الإلغاء.",
          "error"
        );
      } finally {
        this.actionLoading = false;
      }
    },

    canCancel(status) {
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

    getStatusColor(status) {
      const statusColors = {
        Pending: "warning",
        Confirmed: "info",
        Preparing: "info",
        Shipped: "secondary",
        Delivered: "success",
        Cancelled: "error",
      };
      return statusColors[status] || "warning";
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

    getStatusIcon(status) {
      const statusIcons = {
        Pending: "mdi-clock-outline",
        Confirmed: "mdi-check-circle",
        Preparing: "mdi-cog",
        Shipped: "mdi-truck",
        Delivered: "mdi-check-all",
        Cancelled: "mdi-close-circle",
      };
      return statusIcons[status] || "mdi-help-circle";
    },

    getTimelineColor(statusValue, currentStatus) {
      if (statusValue === currentStatus) {
        return "accent";
      }

      const statusOrder = [
        "Pending",
        "Confirmed",
        "Preparing",
        "Shipped",
        "Delivered",
      ];
      const statusIndex = statusOrder.indexOf(statusValue);
      const currentIndex = statusOrder.indexOf(currentStatus);

      if (statusIndex <= currentIndex) {
        return "success";
      }
      return "grey-lighten-1";
    },

    isStatusCompleted(statusValue, currentStatus) {
      const statusOrder = [
        "Pending",
        "Confirmed",
        "Preparing",
        "Shipped",
        "Delivered",
      ];
      const statusIndex = statusOrder.indexOf(statusValue);
      const currentIndex = statusOrder.indexOf(currentStatus);
      return statusIndex <= currentIndex;
    },

    goToShopping() {
      this.$router.push("/");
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
.orders-page {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  min-height: 100vh;
}

.loading-card,
.error-card {
  border-radius: 20px !important;
}

.header-card {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  border-radius: 24px !important;
  border: 1px solid rgba(173, 142, 53, 0.1);
}

.stat-card {
  border-radius: 16px !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.06);
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15) !important;
}

.stat-accent {
  position: absolute;
  top: 0;
  right: 0;
  width: 4px;
  height: 100%;
  transition: width 0.3s ease;
}

.stat-card:hover .stat-accent {
  width: 8px;
}

.search-field {
  max-width: 600px;
  margin: 0 auto;
}

.order-card {
  border-radius: 20px !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.06);
}

.order-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2) !important;
}

.order-accent {
  position: absolute;
  top: 0;
  right: 0;
  width: 5px;
  height: 100%;
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  transition: width 0.3s ease;
}

.order-card:hover .order-accent {
  width: 10px;
}

.total-card {
  border-radius: 12px !important;
}

.empty-state {
  border-radius: 24px !important;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
}

.order-modal {
  border-radius: 24px !important;
}

.order-modal .v-card-title {
  border-radius: 24px 24px 0 0 !important;
}

.pagination-custom {
  margin-top: 24px;
}

.fab-custom {
  box-shadow: 0 8px 24px rgba(173, 142, 53, 0.3) !important;
}

/* Custom timeline styling */
:deep(.v-timeline) {
  padding-right: 0;
}

:deep(.v-timeline-item) {
  padding-bottom: 24px;
}

:deep(.v-timeline-item:last-child) {
  padding-bottom: 0;
}

/* RTL adjustments */
:deep(.v-timeline-item .v-timeline-item__body) {
  margin-right: 24px;
  margin-left: 0;
}

:deep(.v-timeline-item .v-timeline-item__opposite) {
  margin-left: 24px;
  margin-right: 0;
}

/* Chip group styling */
:deep(.v-chip-group) {
  overflow-x: auto;
  flex-wrap: nowrap;
  padding-bottom: 8px;
}

:deep(.v-chip-group::-webkit-scrollbar) {
  height: 4px;
}

:deep(.v-chip-group::-webkit-scrollbar-track) {
  background: #f1f1f1;
  border-radius: 2px;
}

:deep(.v-chip-group::-webkit-scrollbar-thumb) {
  background: #ad8e35;
  border-radius: 2px;
}

/* Progress circular animation */
@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.8;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.loading-card {
  animation: pulse 2s infinite;
}

/* Enhanced card hover effects */
.stat-card,
.order-card {
  will-change: transform, box-shadow;
}

/* Pagination styling */
:deep(.v-pagination) {
  justify-content: center;
}

:deep(.v-pagination .v-btn) {
  margin: 0 4px;
  min-width: 40px;
  height: 40px;
}

/* Search field enhancements */
:deep(.v-field__input) {
  text-align: right;
}

:deep(.v-field__prepend-inner) {
  padding-left: 12px;
}

/* Responsive adjustments */
@media (max-width: 600px) {
  .orders-page {
    padding: 8px !important;
  }

  .stat-card .v-card-text {
    padding: 16px !important;
  }

  .order-card .v-card-title,
  .order-card .v-card-text,
  .order-card .v-card-actions {
    padding: 16px !important;
  }

  .header-card .v-card-text {
    padding: 24px 16px !important;
  }

  :deep(.v-chip-group .v-chip) {
    margin: 2px !important;
    font-size: 0.8rem !important;
    padding: 0 12px !important;
  }

  .empty-state .v-card-text {
    padding: 32px 16px !important;
  }

  .pagination-custom {
    margin-top: 16px;
  }

  :deep(.v-pagination .v-btn) {
    min-width: 36px;
    height: 36px;
    font-size: 0.875rem;
  }

  .search-field {
    max-width: 100%;
  }

  .fab-custom {
    bottom: 80px !important;
  }
}

@media (max-width: 960px) {
  .order-modal {
    margin: 12px;
    max-width: calc(100vw - 24px) !important;
  }

  .stat-card .d-flex {
    flex-direction: column;
    text-align: center;
  }

  .stat-card .v-avatar {
    margin-bottom: 12px;
    margin-right: 0 !important;
  }
}

@media (max-width: 400px) {
  .header-card h1 {
    font-size: 1.75rem !important;
  }

  .stat-card h3 {
    font-size: 1.5rem !important;
  }

  .order-card .text-h5 {
    font-size: 1.25rem !important;
  }
}

/* Animation for filter transitions */
.v-enter-active,
.v-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

/* Focus states for accessibility */
.order-card:focus {
  outline: 2px solid #ad8e35;
  outline-offset: 2px;
}

.search-field:focus-within {
  transform: scale(1.02);
  transition: transform 0.2s ease;
}

/* Print styles */
@media print {
  .orders-page {
    background: white !important;
  }

  .order-card,
  .stat-card {
    break-inside: avoid;
    box-shadow: none !important;
    border: 1px solid #ccc !important;
  }

  .v-btn,
  .fab-custom,
  .pagination-custom {
    display: none !important;
  }
}

/* Dark theme support */
.v-theme--dark .header-card {
  background: linear-gradient(135deg, #1e1e1e 0%, #2d2d2d 100%);
}

.v-theme--dark .empty-state {
  background: linear-gradient(135deg, #1e1e1e 0%, #2d2d2d 100%);
}

.v-theme--dark .order-card,
.v-theme--dark .stat-card {
  border-color: rgba(255, 255, 255, 0.1);
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .order-card,
  .stat-card {
    border: 2px solid #000 !important;
  }

  .order-accent,
  .stat-accent {
    background: #000 !important;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .stat-card,
  .order-card,
  .loading-card,
  * {
    animation: none !important;
    transition: none !important;
  }

  .search-field:focus-within {
    transform: none !important;
  }
}

/* Enhanced scrollbar for webkit browsers */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #ad8e35;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #d4af37;
}

/* Loading states */
.loading-overlay {
  backdrop-filter: blur(4px);
  background-color: rgba(255, 255, 255, 0.8);
}

.v-theme--dark .loading-overlay {
  background-color: rgba(0, 0, 0, 0.8);
}

/* Enhanced button styles */
.v-btn {
  font-weight: 600;
  letter-spacing: 0.5px;
}

.v-btn.v-btn--elevated {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.v-btn.v-btn--elevated:hover {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

/* Custom chip styles */
.v-chip {
  font-weight: 500;
}

.v-chip.v-chip--selected {
  background: linear-gradient(135deg, #ad8e35, #d4af37) !important;
  color: white !important;
}

/* Enhanced dialog styles */
.v-dialog .v-card {
  overflow: hidden;
}

.v-dialog .v-card-title {
  background: linear-gradient(
    135deg,
    rgba(173, 142, 53, 0.1),
    rgba(212, 175, 55, 0.1)
  );
  border-bottom: 1px solid rgba(173, 142, 53, 0.2);
}

/* Improved spacing and typography */
.text-h3 {
  line-height: 1.2;
}

.text-h6 {
  line-height: 1.4;
}

.text-body-1,
.text-body-2 {
  line-height: 1.6;
}

/* Enhanced timeline styles */
:deep(.v-timeline-item__dot) {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

:deep(.v-timeline-item__body .v-card) {
  transition: all 0.3s ease;
}

:deep(.v-timeline-item__body .v-card:hover) {
  transform: translateX(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}
</style>
