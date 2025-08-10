<template>
  <div class="product-card" @click="viewDetails">
    <!-- شارة الكاش باك المحدثة -->
    <div class="cashback-badge" v-if="product && product.cashbackAmount">
      <div class="cashback-icon">💰</div>
      <div class="cashback-text">
        <span>كاش باك</span>
        <strong>{{ formatPrice(product.cashbackAmount) }} جنيه</strong>
      </div>
    </div>

    <!-- صورة المنتج -->
    <div class="card-image-container">
      <img
        v-if="product.primaryImageUrl"
        :src="product.primaryImageUrl"
        :alt="product.name"
        @error="handleImageError"
        class="product-card-image"
      />
      <div v-else class="placeholder-image">
        <p>صورة المنتج</p>
      </div>
    </div>

    <!-- محتوى البطاقة -->
    <div class="card-content">
      <div class="brand-name">{{ product.brandName || "زوسر" }}</div>
      <div class="product-name">{{ product.name }}</div>

      <!-- قسم السعر -->
      <div class="price-section">
        <div class="price">
          <span class="current"
            >{{ formatPrice(Math.round(product.price)) }}
          </span>
          <span class="currency"> جنيه </span>
        </div>
        : السعر
      </div>

      <!-- أزرار العمليات -->
      <div class="card-actions">
        <button
          class="btn btn-buy-now"
          @click.stop="onBuyNow"
          :disabled="isBuying"
        >
          <span class="btn-icon">🛍️</span>
          {{ isBuying ? "جاري التحضير..." : "اشتري الآن" }}
        </button>
        <!-- <button class="btn btn-details" @click.stop="viewDetails">
          <span class="btn-icon">👁️</span>
          التفاصيل
        </button> -->
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProductCard",
  props: {
    product: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      isBuying: false,
    };
  },
  methods: {
    formatPrice(price) {
      if (!price) return "0";
      return new Intl.NumberFormat("ar-EG").format(price);
    },

    viewDetails() {
      this.$router.push({
        name: "product-details",
        params: { id: this.product.id },
      });
    },

    async onBuyNow() {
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
      } catch (error) {
        console.error("Error navigating to checkout:", error);
        this.showNotification("حدث خطأ أثناء الانتقال لصفحة الشراء", "error");
      } finally {
        this.isBuying = false;
      }
    },

    showNotification(message, type = "info") {
      console.log(`Notification (${type}): ${message}`);
      // يمكنك إضافة نظام إشعارات أكثر تطوراً هنا
    },

    handleImageError(event) {
      event.target.src =
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjhmOWZhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM2Yzc1N2QiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Ot9mI2LHYqSDYp9mE2YXZhtiq2KwgPC90ZXh0Pjwvc3ZnPg==";
    },
  },
};
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 90%;
  border: 1px solid #f0f0f0;
}

.product-card:hover {
  transform: translateY(-12px) scale(1.02);
  box-shadow: 0 25px 60px rgba(46, 204, 113, 0.15);
  border-color: #27ae60;
}

/* شارة الكاش باك المحسنة */
.cashback-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: linear-gradient(135deg, #16a085 0%, #27ae60 50%, #2ecc71 100%);
  color: white;
  padding: 0.7rem 1.1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 700;
  z-index: 15;
  box-shadow: 0 8px 25px rgba(22, 160, 133, 0.25);
  border: 2px solid rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  animation: subtle-glow 3s ease-in-out infinite;
  transform-origin: center;
}

@keyframes subtle-glow {
  0%,
  100% {
    box-shadow: 0 8px 25px rgba(22, 160, 133, 0.25);
    transform: scale(1);
    opacity: 1;
  }
  50% {
    box-shadow: 0 12px 35px rgba(22, 160, 133, 0.35);
    transform: scale(1.02);
    opacity: 0.95;
  }
}

.cashback-icon {
  font-size: 1.2rem;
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
  font-size: 0.75rem;
  opacity: 0.9;
  font-weight: 600;
  letter-spacing: 0.2px;
}

.cashback-text strong {
  font-size: 0.88rem;
  font-weight: 800;
  letter-spacing: 0.1px;
}

/* صورة المنتج */
.card-image-container {
  width: 100%;
  height: 250px;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid #f5f5f5;
  background: linear-gradient(135deg, #fafafa, #f0f0f0);
}

.product-card-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: all 0.4s ease;
  padding: 10px;
}

.product-card:hover .product-card-image {
  transform: scale(1.08);
}

.placeholder-image {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  color: #adb5bd;
  font-size: 1rem;
  font-weight: 600;
}

/* محتوى البطاقة */
.card-content {
  padding: 1.8rem 1.5rem 1.5rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #ffffff, #fefefe);
}

.brand-name {
  font-size: 0.85rem;
  color: #ad8e35;
  font-weight: 700;
  margin-bottom: 0.6rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.product-name {
  font-size: 1.2rem;
  font-weight: 700;
  color: #2c3e50;
  line-height: 1.4;
  min-height: 3.4rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 1rem;
}

/* قسم السعر */
.price-section {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: linear-gradient(135deg, #f8f9fa, #ffffff);
  border-radius: 15px;
  border: 2px solid #ad8e35;
  box-shadow: inset 0 2px 10px rgba(173, 142, 53, 0.1);
}

.price .current {
  font-size: 1.6rem;
  font-weight: 900;
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.price .currency {
  font-size: 1rem;
  font-weight: 600;
  color: #6c757d;
}

/* أزرار العمليات */
.card-actions {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin-top: auto;
}

.btn {
  padding: 1rem 1.5rem;
  border-radius: 16px;
  font-weight: 700;
  font-size: 1.05rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  position: relative;
  overflow: hidden;
  letter-spacing: 0.3px;
}

.btn::before {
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

.btn:hover::before {
  left: 100%;
}

/* زر اشتري الآن بلون الكاش باك */
.btn-buy-now {
  background: linear-gradient(135deg, #16a085 0%, #27ae60 50%, #2ecc71 100%);
  color: white;
  box-shadow: 0 6px 20px rgba(22, 160, 133, 0.25);
  border: 2px solid rgba(255, 255, 255, 0.1);
  font-size: 1.08rem;
  font-weight: 700;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-buy-now:hover:not(:disabled) {
  background: linear-gradient(135deg, #138d7a 0%, #229954 50%, #27ae60 100%);
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(22, 160, 133, 0.3);
  border-color: rgba(255, 255, 255, 0.2);
}

.btn-buy-now:active:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 8px 25px rgba(22, 160, 133, 0.25);
}

.btn-buy-now:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  transform: none;
  background: linear-gradient(135deg, #95a5a6, #7f8c8d);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.btn-details {
  background: linear-gradient(135deg, #a0956b, #ad8e35);
  color: white;
  box-shadow: 0 5px 18px rgba(173, 142, 53, 0.2);
  border: 2px solid rgba(255, 255, 255, 0.1);
}

.btn-details:hover {
  background: linear-gradient(135deg, #b8a66f, #c4a942);
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(173, 142, 53, 0.25);
}

.btn-icon {
  font-size: 1.15rem;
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

/* الاستجابة للشاشات المختلفة */
@media (max-width: 1200px) {
  .card-image-container {
    height: 220px;
  }

  .card-content {
    padding: 1.5rem 1.2rem;
  }

  .cashback-badge {
    padding: 0.6rem 1rem;
    font-size: 0.8rem;
  }
}

@media (max-width: 992px) {
  .card-image-container {
    height: 200px;
  }

  .product-name {
    font-size: 1.15rem;
    min-height: 3.2rem;
  }

  .price .current {
    font-size: 1.4rem;
  }

  .cashback-badge {
    padding: 0.5rem 0.9rem;
  }
}

@media (max-width: 768px) {
  .card-image-container {
    height: 180px;
  }

  .product-name {
    font-size: 1.1rem;
    min-height: 3rem;
  }

  .price .current {
    font-size: 1.3rem;
  }

  .btn {
    font-size: 0.95rem;
    padding: 0.9rem 1.3rem;
  }

  .cashback-badge {
    padding: 0.5rem 0.8rem;
    font-size: 0.75rem;
    top: 10px;
    right: 10px;
  }
}

@media (max-width: 576px) {
  .card-actions {
    flex-direction: column;
  }

  .cashback-badge {
    position: relative;
    top: auto;
    right: auto;
    margin: 0.8rem auto 0;
    align-self: center;
    animation: none;
    transform: scale(1.1);
  }

  .btn {
    font-size: 0.9rem;
    padding: 0.8rem 1.2rem;
  }
}

/* تحسينات الإمكانية الوصول */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* دعم الوضع الداكن */
@media (prefers-color-scheme: dark) {
  .product-card {
    background: #2d3748;
    border-color: #4a5568;
    color: #e2e8f0;
  }

  .card-content {
    background: linear-gradient(180deg, #2d3748, #2a3441);
  }

  .product-name {
    color: #e2e8f0;
  }

  .placeholder-image {
    background: linear-gradient(135deg, #4a5568, #2d3748);
    color: #a0aec0;
  }

  .price-section {
    background: linear-gradient(135deg, #4a5568, #2d3748);
    border-color: #ad8e35;
  }
}
</style>
