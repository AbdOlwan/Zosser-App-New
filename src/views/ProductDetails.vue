<template>
  <v-container fluid class="product-details-page pa-0">
    <v-row
      v-if="isLoading"
      justify="center"
      align="center"
      class="loading-container"
    >
      <v-col cols="12" class="text-center">
        <v-progress-circular
          :size="70"
          :width="7"
          color="accent"
          indeterminate
          class="mb-4"
        ></v-progress-circular>
        <h3 class="text-h6 font-weight-bold">جاري تحميل تفاصيل المنتج...</h3>
      </v-col>
    </v-row>

    <v-row v-if="showError" justify="center" class="error-container">
      <v-col cols="12" md="6" lg="5">
        <v-card rounded="xl" elevation="10" class="error-card">
          <v-card-text class="text-center py-10">
            <v-icon size="80" color="error" class="mb-4">mdi-wifi-off</v-icon>
            <h2 class="text-h5 font-weight-bold mb-3">عذراً، حدث خطأ</h2>
            <p class="text-body-1 mb-6">
              لم نتمكن من تحميل البيانات. الرجاء التحقق من اتصالك بالإنترنت.
            </p>
            <v-btn
              color="accent"
              size="large"
              rounded="lg"
              @click="loadProduct"
            >
              <v-icon end>mdi-refresh</v-icon>
              إعادة المحاولة
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <div v-if="product && !isLoading" class="product-content">
      <v-container class="py-4">
        <v-row justify="center">
          <v-col cols="12" md="11" lg="10" xl="9">
            <v-breadcrumbs
              :items="breadcrumbItems"
              divider="‹"
              class="pa-0 mb-4 breadcrumbs-rtl"
            ></v-breadcrumbs>

            <v-row>
              <v-col cols="12" lg="7">
                <div class="image-gallery-sticky">
                  <div class="main-image-container position-relative mb-4">
                    <v-img
                      :src="selectedImage"
                      :alt="product.name"
                      aspect-ratio="1"
                      cover
                      class="main-product-image"
                      rounded="xl"
                      elevation="8"
                    >
                      <template v-slot:placeholder>
                        <div
                          class="d-flex align-center justify-center fill-height"
                        >
                          <v-progress-circular
                            color="accent"
                            indeterminate
                          ></v-progress-circular>
                        </div>
                      </template>
                    </v-img>
                    <div
                      class="cashback-badge"
                      v-if="product.cashback && product.cashback > 0"
                    >
                      <v-chip
                        color="success"
                        variant="elevated"
                        size="large"
                        rounded="lg"
                      >
                        كاش باك
                        <strong
                          >{{ formatPrice(product.cashback) }} جنيه</strong
                        >
                        <v-icon end>mdi-cash-refund</v-icon>
                      </v-chip>
                    </div>
                  </div>
                  <v-slide-group
                    v-if="product.images && product.images.length > 1"
                    show-arrows
                  >
                    <v-slide-group-item
                      v-for="image in product.images"
                      :key="image.id"
                    >
                      <v-card
                        :class="{
                          'thumbnail-active': selectedImage === image.url,
                        }"
                        class="thumbnail-card ma-2"
                        rounded="lg"
                        elevation="4"
                        @click="selectedImage = image.url"
                      >
                        <v-img
                          :src="image.url"
                          width="80"
                          height="80"
                          cover
                        ></v-img>
                      </v-card>
                    </v-slide-group-item>
                  </v-slide-group>
                </div>
              </v-col>

              <v-col cols="12" lg="5">
                <v-card rounded="xl" elevation="8" class="pa-4">
                  <v-card-text>
                    <h1 class="text-h4 font-weight-bold mb-2 product-title">
                      {{ product.name }}
                    </h1>
                    <v-chip
                      color="accent"
                      variant="tonal"
                      size="small"
                      class="mb-6"
                    >
                      {{ product.brandName || "زوسر" }}
                      <v-icon end>mdi-tag</v-icon>
                    </v-chip>

                    <div class="price-section pa-4 mb-6" rounded="lg">
                      <div class="d-flex align-baseline">
                        <span class="price-label">السعر:</span>
                        <span class="price-amount">{{
                          formatPrice(Math.round(product.price))
                        }}</span>
                        <span class="price-currency">جنيه</span>
                      </div>
                      <p class="cashback-text mt-1" v-if="product.cashback > 0">
                        + كاش باك يصل حتي
                        <strong
                          >{{ formatPrice(product.cashback) }} جنيه</strong
                        >
                        يضاف لمحفظتك
                      </p>
                    </div>

                    <div class="key-specs mb-6">
                      <h3 class="text-subtitle-1 font-weight-bold mb-3">
                        أهم المواصفات :
                      </h3>
                      <v-row dense>
                        <v-col v-if="product.material" cols="auto">
                          <v-chip variant="outlined" rounded="lg">
                            {{ product.material }}
                            <v-icon end color="accent">mdi-texture</v-icon>
                          </v-chip>
                        </v-col>
                        <v-col v-if="product.color" cols="auto">
                          <v-chip variant="outlined" rounded="lg">
                            {{ product.color }}
                            <v-icon end color="accent">mdi-palette</v-icon>
                          </v-chip>
                        </v-col>
                        <v-col v-if="product.size" cols="auto">
                          <v-chip variant="outlined" rounded="lg">
                            {{ product.size }}
                            <v-icon end color="accent">mdi-ruler</v-icon>
                          </v-chip>
                        </v-col>
                      </v-row>
                    </div>

                    <v-btn
                      color="success"
                      size="x-large"
                      rounded="xl"
                      block
                      :loading="isBuying"
                      @click="buyNow"
                      class="buy-now-btn mb-6"
                      elevation="4"
                    >
                      {{ isBuying ? "جاري التحضير..." : "اشتري الآن" }}
                      <v-icon end size="large">mdi-cart-plus</v-icon>
                    </v-btn>

                    <div class="trust-badges">
                      <div class="trust-item">
                        <span class="text-caption">دفع آمن عند الاستلام</span>
                        <v-icon color="accent">mdi-shield-check</v-icon>
                      </div>
                      <v-divider vertical></v-divider>
                      <div class="trust-item">
                        <span class="text-caption">توصيل سريع</span>
                        <v-icon color="accent">mdi-truck-fast</v-icon>
                      </div>
                      <v-divider vertical></v-divider>
                      <div class="trust-item">
                        <span class="text-caption">كاش باك </span>
                        <v-icon color="accent">mdi-cash-refund</v-icon>
                      </div>
                    </div>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>

            <v-row class="mt-8">
              <v-col cols="12">
                <v-card rounded="xl" elevation="6">
                  <v-tabs v-model="detailsTab" color="accent" grow>
                    <v-tab value="care" v-if="product.careInstructions"
                      >تعليمات العناية
                      <v-icon end>mdi-hand-heart</v-icon></v-tab
                    >
                    <v-tab value="specs" v-if="hasSpecifications"
                      >المواصفات
                      <v-icon end>mdi-format-list-bulleted</v-icon></v-tab
                    >
                    <v-tab value="description"
                      >الوصف <v-icon end>mdi-text-box</v-icon></v-tab
                    >
                  </v-tabs>

                  <v-window v-model="detailsTab" class="pa-6">
                    <v-window-item value="description">
                      <p class="text-body-1 details-text">
                        {{ product.description }}
                      </p>
                    </v-window-item>
                    <v-window-item value="specs" v-if="hasSpecifications">
                      <div class="specifications-grid">
                        <div v-if="product.material" class="spec-item">
                          <span class="spec-label">الخامة</span
                          ><span class="spec-value">{{
                            product.material
                          }}</span>
                        </div>
                        <div v-if="product.color" class="spec-item">
                          <span class="spec-label">اللون</span
                          ><span class="spec-value">{{ product.color }}</span>
                        </div>
                        <div v-if="product.size" class="spec-item">
                          <span class="spec-label">المقاس</span
                          ><span class="spec-value">{{ product.size }}</span>
                        </div>
                        <div v-if="product.fitType" class="spec-item">
                          <span class="spec-label">نوع القصة</span
                          ><span class="spec-value">{{ product.fitType }}</span>
                        </div>
                        <div v-if="product.targetGender" class="spec-item">
                          <span class="spec-label">مناسب لـ</span
                          ><span class="spec-value">{{
                            product.targetGender
                          }}</span>
                        </div>
                        <div v-if="product.countryOfOrigin" class="spec-item">
                          <span class="spec-label">بلد المنشأ</span
                          ><span class="spec-value">{{
                            product.countryOfOrigin
                          }}</span>
                        </div>
                      </div>
                    </v-window-item>
                    <v-window-item value="care" v-if="product.careInstructions">
                      <v-alert
                        type="info"
                        variant="tonal"
                        border="start"
                        border-color="accent"
                        class="details-text"
                        >{{ product.careInstructions }}</v-alert
                      >
                    </v-window-item>
                  </v-window>
                </v-card>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </v-container>
</template>

<script>
// The script section remains unchanged as the logic is the same.
export default {
  name: "ProductDetails",
  inject: ["showNotification"],
  data() {
    return {
      API_BASE_URL: "https://elzook.runasp.net/api/v1",
      isLoading: false,
      isBuying: false,
      showError: false,
      product: null,
      selectedImage: null,
      detailsTab: "description",
    };
  },
  computed: {
    hasSpecifications() {
      if (!this.product) return false;
      return (
        this.product.material ||
        this.product.color ||
        this.product.size ||
        this.product.fitType ||
        this.product.targetGender ||
        this.product.countryOfOrigin
      );
    },
    breadcrumbItems() {
      return [
        { title: "الرئيسية", to: "/", disabled: false },
        { title: this.product?.name || "تفاصيل المنتج", disabled: true },
      ];
    },
  },
  mounted() {
    this.loadProduct();
  },
  methods: {
    async loadProduct() {
      const productId = this.$route.params.id;
      if (!productId) {
        this.showError = true;
        return;
      }
      this.isLoading = true;
      this.showError = false;
      try {
        const response = await fetch(
          `${this.API_BASE_URL}/products/${productId}`
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        if (result.isSuccess && result.data) {
          this.product = result.data;
          this.setDefaultImage();
        } else {
          throw new Error(result.message || "Failed to load product");
        }
      } catch (error) {
        this.showError = true;
        this.showNotification("حدث خطأ في تحميل المنتج", "error");
      } finally {
        this.isLoading = false;
      }
    },
    setDefaultImage() {
      if (this.product?.images?.length > 0) {
        const primaryImage = this.product.images.find((img) => img.isPrimary);
        this.selectedImage = primaryImage
          ? primaryImage.url
          : this.product.images[0].url;
      }
    },
    formatPrice(price) {
      if (price === null || price === undefined) return "0";
      return new Intl.NumberFormat("ar-EG").format(price);
    },
    async buyNow() {
      const userData = JSON.parse(localStorage.getItem("userData"));
      if (!userData?.authToken) {
        this.$router.push("/login");
        this.showNotification("يجب تسجيل الدخول أولاً للمتابعة", "warning");
        return;
      }
      this.isBuying = true;
      try {
        await this.$router.push({
          name: "checkout",
          params: { productId: this.product.id },
        });
      } catch (error) {
        this.showNotification("حدث خطأ أثناء الانتقال لصفحة الشراء", "error");
      } finally {
        this.isBuying = false;
      }
    },
  },
};
</script>

<style scoped>
/* Ensuring the entire component respects RTL */
.product-details-page {
  direction: rtl;
  background-color: #f4f6f9;
  min-height: 100vh;
}

.loading-container,
.error-container {
  min-height: 80vh;
}

.product-content {
  animation: fadeIn 0.6s ease-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ==================== RTL Fixes ==================== */
.breadcrumbs-rtl {
  direction: rtl;
  justify-content: flex-start; /* Aligns breadcrumbs to the right in RTL */
}

.cashback-badge .v-chip strong {
  margin-inline-start: 6px; /* Correct spacing for icon */
}
.trust-item {
  gap: 8px; /* Correct spacing for icon */
}

/* ==================== Image Gallery ==================== */
.image-gallery-sticky {
  position: sticky;
  top: 2rem;
}
.main-product-image {
  border: 1px solid rgba(0, 0, 0, 0.05);
}
.cashback-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  right: auto;
  z-index: 1;
}
.thumbnail-card {
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  border: 3px solid transparent;
}
.thumbnail-card:hover {
  transform: scale(1.05);
}
.thumbnail-active {
  border-color: rgba(var(--v-theme-accent));
}

/* ==================== Action Zone ==================== */
.product-title {
  color: #2c3e50;
  line-height: 1.3;
}

.price-section {
  direction: rtl;
  background-color: rgba(var(--v-theme-accent), 0.05);
  border: 1px solid rgba(var(--v-theme-accent), 0.1);
  border-radius: 12px;
}
.price-section .d-flex {
  gap: 0.5rem;
}
.price-label {
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
}
.price-amount {
  font-size: 2.5rem;
  font-weight: 900;
  color: rgba(var(--v-theme-accent));
}
.price-currency {
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  align-self: flex-end;
  margin-bottom: 5px;
}
.cashback-text {
  color: #27ae60;
  font-weight: 500;
}

.key-specs {
  direction: rtl;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.buy-now-btn {
  font-size: 1.1rem !important;
  font-weight: 700 !important;
  transition: all 0.2s ease;
}
.buy-now-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(var(--v-theme-success), 0.3) !important;
}

.trust-badges {
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: #f8f9fa;
  border-radius: 8px;
  padding: 12px 8px;
  border: 1px solid #e0e0e0;
}
.trust-item {
  display: flex;
  align-items: center;
  color: #555;
  font-weight: 500;
}

/* ==================== Details Section (Tabs) ==================== */
.details-text {
  line-height: 1.8;
  color: #34495e;
  font-size: 1.05rem;
}

.specifications-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}

/* This is the key style for the specifications layout */
.spec-item {
  display: flex;
  direction: rtl;
  align-items: center; /* Ensures vertical alignment */
  justify-content: space-between; /* Pushes label to right, value to left */
  padding: 12px;
  background-color: #f8f9fa;
  border-radius: 8px;
  border-bottom: 2px solid rgba(var(--v-theme-accent), 0.2);
}

.spec-label {
  font-weight: 600;
  color: #555;
}
.spec-value {
  font-weight: 500;
  color: #2c3e50;
}

/* ==================== Responsive Design ==================== */
@media (max-width: 1279px) {
  .image-gallery-sticky {
    position: static;
  }
}
@media (max-width: 600px) {
  .v-container {
    padding: 8px !important;
  }
  .product-title {
    font-size: 1.5rem !important;
  }
  .price-amount {
    font-size: 2rem;
  }
  .price-label,
  .price-currency {
    font-size: 1rem;
  }
  .trust-item span {
    font-size: 0.7rem;
  }
  .trust-item .v-icon {
    font-size: 1rem;
  }
  .v-tabs .v-tab {
    font-size: 0.8rem;
  }
}
</style>
