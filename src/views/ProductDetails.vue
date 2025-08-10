<template>
  <div class="product-details">
    <!-- Loading State -->
    <div class="loading-container" v-if="isLoading">
      <div class="loading-spinner">
        <div class="spinner"></div>
      </div>
      <p class="loading-text">جاري تحميل تفاصيل المنتج...</p>
    </div>

    <!-- Error State -->
    <div class="error-message" v-if="showError">
      <div class="error-icon">⚠️</div>
      <h3>عذرًا، حدث خطأ</h3>
      <p>لم نتمكن من تحميل تفاصيل المنتج. الرجاء المحاولة مرة أخرى.</p>
      <button class="retry-btn" @click="loadProduct">إعادة المحاولة</button>
    </div>

    <!-- Product Content -->
    <div class="container" v-if="product && !isLoading">
      <!-- Breadcrumb -->
      <nav class="breadcrumb">
        <router-link to="/">الرئيسية</router-link>
        <span class="separator">›</span>
        <span class="current">{{ product.name }}</span>
      </nav>

      <div class="product-wrapper">
        <!-- Product Images Section -->
        <div class="product-images">
          <div class="main-image">
            <img
              :src="selectedImage"
              :alt="product.name"
              @error="handleImageError"
              class="main-product-image"
            />
            <!-- شارة الكاش باك المطورة -->
            <div class="cashback-badge" v-if="product.cashback">
              <div class="cashback-icon">💰</div>
              <div class="cashback-text">
                <span>كاش باك</span>
                <strong>{{ formatPrice(product.cashback) }} جنيه</strong>
              </div>
            </div>
          </div>

          <div
            class="image-thumbnails"
            v-if="product.images && product.images.length > 1"
          >
            <div
              v-for="image in product.images"
              :key="image.id"
              class="thumbnail"
              :class="{ active: selectedImage === image.url }"
              @click="selectedImage = image.url"
            >
              <img :src="image.url" :alt="image.altText" />
            </div>
          </div>
        </div>

        <!-- Product Info Section -->
        <div class="product-info">
          <!-- Product Header -->
          <div class="product-header">
            <h1 class="product-title">{{ product.name }}</h1>
            <!-- <div class="rating-section" v-if="product.averageRating > 0">
              <div class="stars">
                <span
                  v-for="star in 5"
                  :key="star"
                  :class="star <= product.averageRating ? 'filled' : 'empty'"
                >
                  ⭐
                </span>
              </div>
              <span class="rating-text">({{ product.reviewCount }} تقييم)</span>
            </div> -->
          </div>

          <!-- Price Section -->
          <div class="price-section">
            <div class="main-price">
              <span class="price">{{ formatPrice(product.price) }}</span>
              <span class="currency">جنيه</span>
            </div>
            <div class="quantity-info">
              <span class="quantity-label">الكمية:</span>
              <span class="quantity-value">قطعة واحدة</span>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="action-buttons">
            <button class="btn-buy-now" @click="buyNow" :disabled="isBuying">
              <span class="btn-icon">⚡</span>
              {{ isBuying ? "جاري التحضير..." : "اشتري الآن" }}
            </button>
          </div>

          <!-- Trust Badges -->
          <div class="trust-badges">
            <div class="badge">
              <span class="badge-icon">🔒</span>
              <span>دفع آمن</span>
            </div>
            <div class="badge">
              <span class="badge-icon">🚚</span>
              <span>توصيل سريع</span>
            </div>
            <div class="badge">
              <span class="badge-icon">💰</span>
              <span>كاش باك مضمون</span>
            </div>
          </div>

          <!-- Payment Methods Preview -->
          <div class="payment-preview">
            <h4>طرق الدفع المتاحة:</h4>
            <div class="payment-methods">
              <div class="payment-method">
                <span class="method-icon">💳</span>
                <span>ZosserWallet</span>
              </div>
              <div class="payment-method">
                <span class="method-icon">💰</span>
                <span>الدفع عند الاستلام</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Product Details Sections -->
      <div class="product-details-sections">
        <!-- Description Section -->
        <div class="details-section">
          <h3 class="section-title">وصف المنتج</h3>
          <div class="section-content">
            <p class="description">{{ product.description }}</p>
          </div>
        </div>

        <!-- Specifications Section -->
        <div class="details-section" v-if="hasSpecifications">
          <h3 class="section-title">المواصفات</h3>
          <div class="section-content">
            <div class="spec-grid">
              <div class="spec-item" v-if="product.material">
                <span class="spec-label">الخامة:</span>
                <span class="spec-value">{{ product.material }}</span>
              </div>
              <div class="spec-item" v-if="product.color">
                <span class="spec-label">اللون:</span>
                <span class="spec-value">{{ product.color }}</span>
              </div>
              <div class="spec-item" v-if="product.size">
                <span class="spec-label">المقاس:</span>
                <span class="spec-value">{{ product.size }}</span>
              </div>
              <div class="spec-item" v-if="product.fitType">
                <span class="spec-label">نوع القصة:</span>
                <span class="spec-value">{{ product.fitType }}</span>
              </div>
              <div class="spec-item" v-if="product.targetGender">
                <span class="spec-label">مناسب لـ:</span>
                <span class="spec-value">{{ product.targetGender }}</span>
              </div>
              <div class="spec-item" v-if="product.countryOfOrigin">
                <span class="spec-label">بلد المنشأ:</span>
                <span class="spec-value">{{ product.countryOfOrigin }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Care Instructions Section -->
        <div class="details-section" v-if="product.careInstructions">
          <h3 class="section-title">تعليمات العناية</h3>
          <div class="section-content">
            <div class="care-instructions">
              <p class="care-text">{{ product.careInstructions }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProductDetails",
  data() {
    return {
      API_BASE_URL: "https://elzook.runasp.net/api/v1",
      isLoading: false,
      isBuying: false,
      showError: false,
      product: null,
      selectedImage: null,
    };
  },
  computed: {
    hasSpecifications() {
      return (
        this.product &&
        (this.product.material ||
          this.product.color ||
          this.product.size ||
          this.product.fitType ||
          this.product.targetGender ||
          this.product.countryOfOrigin)
      );
    },
  },
  mounted() {
    this.loadProduct();
  },
  watch: {
    $route() {
      this.loadProduct();
    },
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
        console.error("Error loading product:", error);
        this.showError = true;
      } finally {
        this.isLoading = false;
      }
    },

    setDefaultImage() {
      if (
        this.product &&
        this.product.images &&
        this.product.images.length > 0
      ) {
        const primaryImage = this.product.images.find((img) => img.isPrimary);
        this.selectedImage = primaryImage
          ? primaryImage.url
          : this.product.images[0].url;
      }
    },

    formatPrice(price) {
      return new Intl.NumberFormat("ar-EG").format(price);
    },

    handleImageError(event) {
      event.target.src =
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjhmOWZhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Ot9mI2LHYqSDYp9mE2YXZhtiq2KwgPC90ZXh0Pjwvc3ZnPg==";
    },

    async buyNow() {
      // التحقق من تسجيل الدخول
      const userData = JSON.parse(localStorage.getItem("userData"));
      if (!userData || !userData.authToken) {
        this.$router.push("/login");
        this.showNotification("يجب تسجيل الدخول لشراء المنتجات", "info");
        return;
      }

      this.isBuying = true;

      try {
        // الانتقال إلى صفحة الشراء مع معرف المنتج
        await this.$router.push({
          name: "checkout",
          params: { productId: this.product.id },
        });

        this.showNotification("جاري تحضير طلبك...", "success");
      } catch (error) {
        console.error("Error navigating to checkout:", error);
        this.showNotification("حدث خطأ أثناء الانتقال لصفحة الشراء", "error");
      } finally {
        this.isBuying = false;
      }
    },

    showNotification(message, type = "info") {
      console.log(`Notification (${type}): ${message}`);
      // يمكنك استبدال هذا بنظام إشعارات أكثر تطوراً
      if (type === "error") {
        alert(`خطأ: ${message}`);
      } else if (type === "success") {
        // alert(`نجح: ${message}`);
      }
    },
  },
};
</script>

<style scoped>
/* ===== BASE STYLES ===== */
.product-details {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8f9fa, #ffffff);
  direction: rtl;
  font-family: "Cairo", "Segoe UI", sans-serif;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1rem;
}

/* ===== LOADING & ERROR STATES ===== */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  padding: 2rem;
}

.loading-spinner {
  position: relative;
  width: 60px;
  height: 60px;
  margin-bottom: 1.5rem;
}

.spinner {
  width: 100%;
  height: 100%;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #ad8e35;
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
  font-weight: 600;
  text-align: center;
}

.error-message {
  text-align: center;
  padding: 3rem 2rem;
  max-width: 500px;
  margin: 2rem auto;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}

.error-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.error-message h3 {
  color: #e74c3c;
  font-size: 1.8rem;
  margin-bottom: 1rem;
}

.error-message p {
  color: #666;
  font-size: 1.1rem;
  margin-bottom: 2rem;
  line-height: 1.6;
}

.retry-btn {
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 30px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.retry-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(173, 142, 53, 0.3);
}

/* ===== BREADCRUMB ===== */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2rem;
  padding: 1rem;
  background: white;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  font-size: 1rem;
  color: #666;
  flex-wrap: wrap;
}

.breadcrumb a {
  color: #ad8e35;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.breadcrumb a:hover {
  color: #d4af37;
  text-decoration: underline;
}

.separator {
  color: #999;
  margin: 0 0.5rem;
  font-weight: bold;
}

.current {
  color: #333;
  font-weight: 600;
}

/* ===== PRODUCT WRAPPER ===== */
.product-wrapper {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  background: white;
  border-radius: 25px;
  padding: 2.5rem;
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.1);
  margin-bottom: 3rem;
  border: 1px solid #f0f0f0;
}

/* ===== PRODUCT IMAGES ===== */
.product-images {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.main-image {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  background: linear-gradient(135deg, #fafafa, #ffffff);
  aspect-ratio: 1;
  max-height: 500px;
  border: 3px solid #f5f5f5;
}

.main-product-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.4s ease;
  padding: 20px;
}

.main-image:hover .main-product-image {
  transform: scale(1.05);
}

.cashback-badge {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: linear-gradient(135deg, #16a085, #27ae60, #2ecc71);
  color: white;
  border-radius: 20px;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.7rem;
  box-shadow: 0 10px 30px rgba(22, 160, 133, 0.25);
  font-size: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  animation: subtle-glow 3s ease-in-out infinite;
  z-index: 10;
}

@keyframes subtle-glow {
  0%,
  100% {
    box-shadow: 0 10px 30px rgba(22, 160, 133, 0.25);
    transform: scale(1);
    opacity: 1;
  }
  50% {
    box-shadow: 0 15px 40px rgba(22, 160, 133, 0.35);
    transform: scale(1.02);
    opacity: 0.95;
  }
}
.cashback-icon {
  font-size: 1.4rem;
  animation: gentle-rotation 4s ease-in-out infinite;
  filter: drop-shadow(0 2px 4px rgba(255, 255, 255, 0.3));
}

@keyframes gentle-rotation {
  0%,
  80%,
  100% {
    transform: rotateY(0deg);
  }
  40% {
    transform: rotateY(180deg);
  }
}

.cashback-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.cashback-text span {
  font-size: 0.9rem;
  opacity: 0.9;
  font-weight: 600;
  letter-spacing: 0.2px;
}

.cashback-text strong {
  font-size: 1.05rem;
  font-weight: 800;
  letter-spacing: 0.1px;
}

.image-thumbnails {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding: 1rem 0;
  justify-content: center;
}

.thumbnail {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  border: 3px solid transparent;
  transition: all 0.3s ease;
}

.thumbnail:hover,
.thumbnail.active {
  border-color: #ad8e35;
  transform: scale(1.1);
  box-shadow: 0 8px 25px rgba(173, 142, 53, 0.3);
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ===== PRODUCT INFO ===== */
.product-info {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.product-header h1 {
  font-size: 2.2rem;
  font-weight: 800;
  color: #2c3e50;
  line-height: 1.3;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #cbe5ff, #b8d1ea);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.rating-section {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.stars {
  display: flex;
  gap: 0.2rem;
}

.stars .filled {
  color: #ffc107;
  text-shadow: 0 0 10px rgba(255, 193, 7, 0.5);
}

.stars .empty {
  color: #e9ecef;
}

.rating-text {
  color: #666;
  font-size: 1rem;
  font-weight: 500;
}

/* قسم السعر المطور */
.price-section {
  background: linear-gradient(135deg, #f8f9fa, #ffffff);
  padding: 2rem;
  border-radius: 20px;
  border: 3px solid #ad8e35;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.price-section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #ad8e35, #d4af37, #ad8e35);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.main-price {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.8rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.price {
  font-size: 2.8rem;
  font-weight: 900;
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 30px rgba(173, 142, 53, 0.3);
}

.currency {
  font-size: 1.4rem;
  color: #666;
  font-weight: 700;
}

.quantity-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem 1.5rem;
  background: linear-gradient(45deg, #e8f5e8, #f0f8f0);
  border-radius: 15px;
  border: 2px solid #27ae60;
}

.quantity-label {
  font-weight: 700;
  color: #27ae60;
}

.quantity-value {
  font-weight: 800;
  color: #2c3e50;
  font-size: 1.1rem;
}

/* ===== ACTION BUTTONS ===== */
.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.btn-buy-now {
  width: 100%;
  padding: 1.4rem 2rem;
  border: none;
  border-radius: 16px;
  font-size: 1.25rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  background: linear-gradient(135deg, #16a085 0%, #27ae60 50%, #2ecc71 100%);
  color: white;
  box-shadow: 0 8px 25px rgba(22, 160, 133, 0.25);
  border: 2px solid rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
  letter-spacing: 0.3px;
}

.btn-buy-now::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.15),
    transparent
  );
  transition: left 0.6s ease;
}

.btn-buy-now:hover::before {
  left: 100%;
}

.btn-buy-now:hover:not(:disabled) {
  background: linear-gradient(135deg, #138d7a 0%, #229954 50%, #27ae60 100%);
  transform: translateY(-4px);
  box-shadow: 0 15px 40px rgba(22, 160, 133, 0.3);
  border-color: rgba(255, 255, 255, 0.2);
}

.btn-buy-now:active:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(22, 160, 133, 0.25);
}

.btn-buy-now:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  transform: none;
  background: linear-gradient(135deg, #95a5a6, #7f8c8d);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
}

.btn-icon {
  font-size: 1.4rem;
  animation: subtle-bounce 3s ease-in-out infinite;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1));
}

@keyframes subtle-bounce {
  0%,
  60%,
  100% {
    transform: translateY(0) scale(1);
  }
  30% {
    transform: translateY(-2px) scale(1.05);
  }
}

/* ===== TRUST BADGES ===== */
.trust-badges {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  background: linear-gradient(135deg, #f8f9fa, #ffffff);
  border-radius: 20px;
  padding: 2rem;
  border: 2px solid #e9ecef;
}

.badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  color: #2c3e50;
  font-size: 1rem;
  font-weight: 700;
  text-align: center;
  padding: 1rem;
  border-radius: 15px;
  background: white;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.badge:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.badge-icon {
  font-size: 2rem;
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ===== PAYMENT PREVIEW ===== */
.payment-preview {
  background: linear-gradient(135deg, #e8f4f8, #f0f8ff);
  border: 2px solid #3498db;
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
}

.payment-preview h4 {
  font-size: 1.3rem;
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-weight: 700;
}

.payment-methods {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.payment-method {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 1.5rem;
  background: white;
  border-radius: 15px;
  font-weight: 600;
  color: #2c3e50;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.payment-method:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.method-icon {
  font-size: 1.5rem;
}

/* ===== PRODUCT DETAILS SECTIONS ===== */
.product-details-sections {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.details-section {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f0f0;
}

.section-title {
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  color: white;
  padding: 1.5rem 2rem;
  margin: 0;
  font-size: 1.5rem;
  font-weight: 800;
  text-align: center;
  position: relative;
}

.section-title::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 2px;
}

.section-content {
  padding: 2rem;
}

.description {
  font-size: 1.2rem;
  line-height: 1.8;
  color: #ccd7e2;
  text-align: right;
}

.spec-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.2rem;
}

.spec-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: linear-gradient(135deg, #ffffff, #f8f9fa);
  border-radius: 15px;
  border-right: 5px solid #ad8e35;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.spec-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(173, 142, 53, 0.2);
}

.spec-label {
  font-weight: 800;
  color: #2c3e50;
  font-size: 1.1rem;
}

.spec-value {
  color: #495057;
  font-weight: 700;
  font-size: 1.1rem;
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 10px;
}

.care-instructions {
  background: linear-gradient(135deg, #e3f2fd, #f0f8ff);
  border: 2px solid #2196f3;
  border-radius: 15px;
  padding: 1.8rem;
}

.care-text {
  color: #1976d2;
  font-size: 1.1rem;
  line-height: 1.7;
  margin: 0;
  font-weight: 600;
}

/* ===== RESPONSIVE BREAKPOINTS ===== */

/* Large Desktop (1441px+) */
@media (min-width: 1441px) {
  .container {
    padding: 2.5rem;
  }

  .product-wrapper {
    grid-template-columns: 1.2fr 1fr;
    gap: 4rem;
    padding: 3rem;
  }

  .product-header h1 {
    font-size: 2.8rem;
  }

  .price {
    font-size: 3.2rem;
  }

  .main-image {
    max-height: 600px;
  }
}

/* Desktop (1025px - 1440px) */
@media (min-width: 1025px) and (max-width: 1440px) {
  .product-wrapper {
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
  }

  .main-image {
    max-height: 500px;
  }

  .product-details-sections {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 2rem;
  }

  .details-section:first-child {
    grid-column: 1 / -1;
  }
}

/* Tablet (769px - 1024px) */
@media (min-width: 769px) and (max-width: 1024px) {
  .product-wrapper {
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem;
  }

  .main-image {
    max-height: 400px;
  }

  .trust-badges {
    grid-template-columns: repeat(3, 1fr);
  }

  .payment-methods {
    flex-direction: column;
    align-items: center;
  }
}

/* Large Mobile (481px - 768px) */
@media (min-width: 481px) and (max-width: 768px) {
  .container {
    padding: 1rem;
  }

  .product-wrapper {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 1.5rem;
  }

  .trust-badges {
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }

  .badge {
    font-size: 0.9rem;
  }
}

/* Small Mobile (320px - 480px) */
@media (max-width: 480px) {
  .container {
    padding: 0.75rem;
  }

  .product-wrapper {
    padding: 1rem;
    gap: 1.5rem;
  }

  .product-header h1 {
    font-size: 1.8rem;
  }

  .price {
    font-size: 2.2rem;
  }

  .currency {
    font-size: 1.1rem;
  }

  .cashback-badge {
    position: relative;
    top: auto;
    right: auto;
    margin: 1rem auto;
    align-self: center;
    transform: scale(1.1);
  }

  .trust-badges {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .badge {
    flex-direction: row;
    justify-content: center;
  }

  .payment-methods {
    flex-direction: column;
    gap: 1rem;
  }

  .spec-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.8rem;
    text-align: right;
  }

  .spec-value {
    align-self: stretch;
    text-align: center;
    padding: 0.8rem 1.2rem;
  }
}

/* Print Styles */
@media print {
  .action-buttons,
  .trust-badges,
  .payment-preview,
  .loading-container,
  .error-message {
    display: none !important;
  }

  .product-wrapper {
    box-shadow: none;
    border: 1px solid #ddd;
  }
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
  .product-details {
    background: #1a1a1a;
    color: #fff;
  }

  .product-wrapper,
  .details-section {
    background: #2d2d2d;
    border: 1px solid #404040;
  }

  .product-header h1 {
    color: #fff;
  }
}
</style>
