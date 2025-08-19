<template>
  <div>
    <HeroSection />

    <v-container fluid class="py-8">
      <!-- توسيط المحتوى الرئيسي -->
      <v-row justify="center">
        <v-col cols="12" md="11" lg="10" xl="8">
          <!-- العنوان الرئيسي -->
          <v-row justify="center" class="mb-8">
            <v-col cols="12" class="text-center">
              <h2
                class="display-1 font-weight-bold primary--text mb-4"
                id="products"
              >
                المنتجات الأكثر تميزاً
              </h2>
              <v-divider
                class="mx-auto accent"
                :width="80"
                :thickness="3"
                color="accent"
              ></v-divider>
            </v-col>
          </v-row>

          <!-- حالة التحميل -->
          <v-row
            v-if="isLoading && currentPage === 1"
            justify="center"
            class="my-12"
          >
            <v-col cols="12" class="text-center">
              <v-progress-circular
                indeterminate
                color="accent"
                size="60"
                width="4"
                class="mb-4"
              ></v-progress-circular>
              <p class="text-h6 grey--text text--darken-1">
                جاري تحضير أفضل المنتجات لك...
              </p>
            </v-col>
          </v-row>

          <!-- رسالة الخطأ -->
          <v-row v-if="showError" justify="center" class="my-8">
            <v-col cols="12" md="8" lg="6">
              <v-alert
                type="error"
                prominent
                border="left"
                elevation="2"
                class="text-center"
              >
                <v-alert-title class="text-h6 mb-2">
                  عذراً، حدث خطأ!
                </v-alert-title>
                عذرًا، حدث خطأ أثناء تحميل المنتجات. الرجاء المحاولة مرة أخرى
                لاحقًا.
              </v-alert>
            </v-col>
          </v-row>

          <!-- قائمة المنتجات -->
          <v-row
            v-show="!isLoading || currentPage > 1"
            class="products-container"
          >
            <v-col
              v-for="product in products"
              :key="product.id"
              cols="12"
              sm="6"
              md="4"
              lg="3"
              xl="3"
              class="d-flex"
            >
              <ProductCard
                :product="product"
                @view-details="goToProductDetails"
                @add-to-cart="onAddToCart"
                class="flex-grow-1"
              />
            </v-col>
          </v-row>

          <!-- زر تحميل المزيد -->
          <v-row
            v-if="currentPage < totalPages && !showError"
            justify="center"
            class="my-8"
          >
            <v-col cols="12" class="text-center">
              <v-btn
                @click="loadMoreProducts"
                :loading="isLoading"
                :disabled="isLoading"
                color="accent"
                size="large"
                rounded="pill"
                elevation="4"
                class="px-8 py-3 text-h6 font-weight-bold"
              >
                <template v-slot:prepend>
                  <v-icon>mdi-plus-circle</v-icon>
                </template>
                {{ isLoading ? "جاري التحضير..." : "المزيد من المنتجات" }}
              </v-btn>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>

    <!-- قسم الثقة والأمان -->
    <v-container fluid class="trust-section py-12">
      <v-row justify="center">
        <v-col cols="12" lg="10" xl="8">
          <v-card elevation="8" rounded="xl" class="pa-8" color="white">
            <v-row>
              <v-col
                v-for="(item, index) in trustItems"
                :key="index"
                cols="6"
                sm="3"
                class="text-center"
              >
                <v-hover v-slot="{ isHovering, props }">
                  <div
                    v-bind="props"
                    class="trust-item pa-4 rounded-lg transition-all"
                    :class="{ 'trust-item-hover': isHovering }"
                  >
                    <v-icon
                      :icon="item.icon"
                      size="48"
                      color="accent"
                      class="mb-3"
                    ></v-icon>
                    <h4 class="text-h6 font-weight-bold primary--text mb-2">
                      {{ item.title }}
                    </h4>
                    <p class="text-body-2 grey--text text--darken-1">
                      {{ item.description }}
                    </p>
                  </div>
                </v-hover>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import { nextTick } from "vue";
import HeroSection from "@/components/HeroSection.vue";
import ProductCard from "@/components/ProductCard.vue";

export default {
  name: "HomePage",
  components: {
    HeroSection,
    ProductCard,
  },
  emits: ["add-product-to-cart"],
  data() {
    return {
      API_BASE_URL: "https://elzook.runasp.net/api/v1",
      currentPage: 1,
      totalPages: 1,
      isLoading: false,
      products: [],
      showError: false,
      imageObserver: null,
      trustItems: [
        {
          icon: "mdi-truck-fast",
          title: "شحن سريع",
          description: "توصيل خلال 2 - 5 أيام",
        },
        {
          icon: "mdi-shield-check",
          title: "ضمان الجودة",
          description: "منتجات أصلية ومضمونة",
        },
        {
          icon: "mdi-cash",
          title: "دفع آمن",
          description: "حماية كاملة للمدفوعات",
        },
        {
          icon: "mdi-headset",
          title: "دعم على مدار اليوم",
          description: "خدمة عملاء متواصلة",
        },
      ],
    };
  },
  mounted() {
    this.setupIntersectionObserver();
    this.loadProducts();
  },
  beforeUnmount() {
    if (this.imageObserver) {
      this.imageObserver.disconnect();
    }
  },
  methods: {
    setupIntersectionObserver() {
      this.imageObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute("data-src");
              }
              this.imageObserver.unobserve(img);
            }
          });
        },
        { rootMargin: "0px 0px 200px 0px" }
      );
    },
    observeNewImages() {
      if (!this.imageObserver) return;
      const images = this.$el.querySelectorAll(".product-card-image[data-src]");
      images.forEach((img) => this.imageObserver.observe(img));
    },
    async loadProducts(page = 1, reset = true) {
      if (this.isLoading) return;
      this.isLoading = true;
      if (reset) {
        this.currentPage = 1;
        this.showError = false;
        this.products = [];
      }
      try {
        const response = await fetch(
          `${this.API_BASE_URL}/products/paged?pageNumber=${page}&pageSize=10`
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        if (result.isSuccess && result.data) {
          this.handleProductsData(result.data, reset);
        } else {
          throw new Error(result.message || "Failed to load products");
        }
      } catch (error) {
        console.error("Error loading products:", error);
        this.showError = true;
      } finally {
        this.isLoading = false;
      }
    },
    handleProductsData(data, reset) {
      const newItems = data.items.map((item) => ({
        ...item,
        primaryImageUrl:
          item.primaryImageUrl && item.primaryImageUrl !== "string"
            ? item.primaryImageUrl
            : null,
      }));
      if (reset) {
        this.products = newItems;
      } else {
        this.products = [...this.products, ...newItems];
      }
      this.currentPage = data.pageNumber;
      this.totalPages = data.totalPages;
      nextTick(() => {
        this.observeNewImages();
      });
    },
    loadMoreProducts() {
      if (this.currentPage < this.totalPages) {
        this.loadProducts(this.currentPage + 1, false);
      }
    },
    goToProductDetails(productId) {
      this.$router.push({
        name: "product-details",
        params: { id: productId },
      });
    },
    onAddToCart(product) {
      this.$emit("add-product-to-cart", product);
      this.showNotification(`تم إضافة ${product.name} للسلة بنجاح!`, "success");
    },
    showNotification(message, type = "info") {
      console.log(`Notification (${type}): ${message}`);
    },
  },
};
</script>

<style scoped>
.products-container {
  min-height: 400px;
}

.trust-section {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.trust-item {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.trust-item-hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

/* تخصيص الألوان */
.primary--text {
  color: #333 !important;
}

.accent {
  background: linear-gradient(45deg, #ad8e35, #d4af37) !important;
}

/* تحسينات للتجاوب */
@media (max-width: 960px) {
  .display-1 {
    font-size: 2.2rem !important;
  }
}

@media (max-width: 600px) {
  .display-1 {
    font-size: 2rem !important;
  }

  .trust-item h4 {
    font-size: 1rem !important;
  }

  .trust-item p {
    font-size: 0.8rem !important;
  }
}

@media (max-width: 400px) {
  .display-1 {
    font-size: 1.8rem !important;
  }
}

/* تحسينات إضافية للـ RTL */
[dir="rtl"] .v-btn__prepend {
  margin-inline-end: 8px;
  margin-inline-start: 0;
}

/* تحسين مظهر البطاقات */
.v-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.v-card:hover {
  transform: translateY(-2px);
}

/* تحسين الأزرار */
.v-btn {
  text-transform: none !important;
  letter-spacing: normal !important;
}

/* تحسين الـ divider */
.v-divider {
  border-radius: 2px;
}
</style>
