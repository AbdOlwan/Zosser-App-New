<template>
  <div>
    <HeroSection />

    <div class="container">
      <h2 class="section-title" id="products">المنتجات الأكثر تميزاً</h2>

      <div class="loading-container" v-if="isLoading && currentPage === 1">
        <div class="loading-spinner">
          <div class="spinner"></div>
        </div>
        <p class="loading-text">جاري تحضير أفضل المنتجات لك...</p>
      </div>

      <div class="error-message" v-if="showError">
        <p>
          عذرًا، حدث خطأ أثناء تحميل المنتجات. الرجاء المحاولة مرة أخرى لاحقًا.
        </p>
      </div>

      <section class="products" v-show="!isLoading || currentPage > 1">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          @view-details="goToProductDetails"
          @add-to-cart="onAddToCart"
        />
      </section>

      <div
        class="load-more-container"
        v-if="currentPage < totalPages && !showError"
      >
        <button
          class="load-more-btn"
          @click="loadMoreProducts"
          :disabled="isLoading"
        >
          {{ isLoading ? "جاري التحضير..." : "المزيد من المنتجات" }}
        </button>
      </div>
    </div>

    <div class="trust-section">
      <!-- ... -->
    </div>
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
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}
.section-title {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 3rem;
  position: relative;
}
.section-title::after {
  content: "";
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 3px;
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  border-radius: 2px;
}
.products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
}
.loading-spinner {
  position: relative;
  width: 50px;
  height: 50px;
  margin-bottom: 1.5rem;
}
.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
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
  font-size: 1.2rem;
  color: #333;
}
.error-message {
  text-align: center;
  color: #e74c3c;
  font-size: 1.5rem;
  margin-top: 50px;
  padding: 20px;
  border: 1px solid #e74c3c;
  background-color: rgba(231, 76, 60, 0.1);
  border-radius: 10px;
}
.load-more-container {
  text-align: center;
  margin: 3rem 0;
}
.load-more-btn {
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
}
.load-more-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(173, 142, 53, 0.3);
}
.load-more-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.trust-section {
  background: white;
  margin: 4rem auto;
  padding: 2rem;
  border-radius: 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  max-width: 1000px;
}
.trust-item {
  text-align: center;
  color: #555;
  padding: 1rem;
  transition: transform 0.3s ease;
}
.trust-item:hover {
  transform: translateY(-5px);
}
.trust-item .icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  display: block;
}
.trust-item h4 {
  font-size: 1.1rem;
  font-weight: 700;
  color: #ad8e35;
  margin-bottom: 0.5rem;
}

@media (max-width: 992px) {
  .section-title {
    font-size: 2.2rem;
    margin-bottom: 2.5rem;
  }
  .products {
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }
  .container {
    padding: 0 1.5rem;
  }
}

@media (max-width: 576px) {
  .section-title {
    font-size: 1.8rem;
    margin-bottom: 2rem;
  }
  .container {
    padding: 0 1rem;
  }
  .products {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.2rem;
  }
  .trust-section {
    padding: 1.5rem;
    gap: 1.5rem;
  }
  .trust-item .icon {
    font-size: 2.5rem;
  }
}

@media (max-width: 400px) {
  .section-title {
    font-size: 1.6rem;
  }
  .products {
    grid-template-columns: 1fr;
    max-width: 320px;
    margin: 0 auto;
  }
}
</style>
