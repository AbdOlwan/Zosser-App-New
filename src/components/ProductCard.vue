<template>
  <v-card
    class="product-card"
    :elevation="isHovered ? 12 : 2"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    @click="viewDetails"
    hover
    rounded="lg"
    variant="flat"
  >
    <div class="cashback-badge" v-if="product && product.cashbackAmount">
      <v-chip
        color="success"
        variant="elevated"
        size="small"
        class="cashback-chip"
        label
        prepend-icon="mdi-cash-refund"
      >
        <span class="font-weight-bold">
          كاش باك {{ formatPrice(product.cashbackAmount) }} جنيه
        </span>
      </v-chip>
    </div>

    <v-card-item class="pa-3 pb-0">
      <div class="image-container">
        <v-img
          v-if="product.primaryImageUrl"
          :src="product.primaryImageUrl"
          :alt="product.name"
          height="220"
          cover
          class="product-image"
          :style="imageStyle"
        >
          <template v-slot:placeholder>
            <div class="d-flex align-center justify-center fill-height">
              <v-progress-circular
                color="grey-lighten-1"
                indeterminate
              ></v-progress-circular>
            </div>
          </template>
        </v-img>

        <div v-else class="placeholder-container">
          <v-icon size="56" color="grey-lighten-2"
            >mdi-image-off-outline</v-icon
          >
        </div>
      </div>
    </v-card-item>

    <div class="card-content pa-3 d-flex flex-column text-right">
      <div>
        <div class="text-caption text-grey-darken-1 mb-1">
          {{ product.brandName || "زوسر" }}
        </div>

        <div class="product-title mb-2">
          <h3 class="text-subtitle-1 font-weight-bold text-primary">
            {{ product.name }}
          </h3>
        </div>
      </div>

      <v-spacer></v-spacer>

      <div class="mt-2">
        <div class="price-section d-flex align-baseline ga-2 justify-end">
          <span class="currency text-body-2 text-accent">جنيه</span>

          <span class="current-price text-h6 font-weight-black text-accent">
            {{ formatPrice(Math.round(product.price)) }}
          </span>
        </div>
        <div
          v-if="product.cashbackAmount && product.cashbackAmount > 0"
          class="text-right text-caption mt-1"
          style="min-height: 18px"
        >
          <span class="text-success font-weight-bold">
            كاش باك يصل حتي {{ formatPrice(product.cashbackAmount) }} جنيه يضاف
            لمحفظتك
          </span>
        </div>
      </div>
    </div>

    <v-card-actions class="pa-3 pt-0">
      <v-btn
        block
        variant="elevated"
        size="large"
        rounded="lg"
        :loading="isBuying"
        :disabled="isBuying"
        @click.stop="onBuyNow"
        class="buy-btn font-weight-bold"
        prepend-icon="mdi-cart-plus"
      >
        {{ isBuying ? "لحظات..." : "اشترِ الآن" }}
      </v-btn>
    </v-card-actions>
  </v-card>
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
      isHovered: false,
    };
  },
  computed: {
    imageStyle() {
      return {
        transform: this.isHovered ? "scale(1.05)" : "scale(1)",
        transition: "transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)",
      };
    },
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
      const userData = JSON.parse(localStorage.getItem("userData"));
      if (!userData || !userData.authToken) {
        this.$router.push("/login");
        return;
      }
      this.isBuying = true;
      try {
        await this.$router.push({
          name: "checkout",
          params: { productId: this.product.id },
        });
      } catch (error) {
        console.error("Error navigating to checkout:", error);
      } finally {
        this.isBuying = false;
      }
    },
    // eslint-disable-next-line no-unused-vars
    handleImageError(event) {
      console.warn("Failed to load product image:", this.product.name);
    },
  },
};
</script>

<style scoped>
.product-card {
  border: 1px solid #e0e0e0; /* لون بوردر أهدأ */
  transition: all 0.3s ease-out; /* انتقال ناعم لكل الخصائص */
  height: 100%;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.06) !important;
}

.product-card:hover {
  transform: translateY(-5px); /* تأثير الرفع عند التمرير */
  border-color: rgba(var(--v-theme-success), 0.6);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12) !important;
}

.image-container {
  overflow: hidden;
  /* تم تعديل الـ border-radius ليكون متناسقاً مع الكارت */
  border-radius: 8px;
}

.product-image {
  border-radius: inherit; /* لضمان أن الصورة تأخذ نفس التدوير */
}

.placeholder-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 220px;
  background-color: #f5f5f5;
  border-radius: 8px;
}

.cashback-badge {
  position: absolute;
  top: 18px; /* تم تعديل المسافات لتناسب الـ padding الجديد */
  left: 18px;
  z-index: 2;
}

.cashback-chip {
  color: white !important;
  backdrop-filter: blur(4px);
  background-color: rgba(var(--v-theme-success), 0.9) !important;
}

.card-content {
  flex-grow: 1; /* خاصية ضرورية لعمل الـ v-spacer بشكل صحيح */
}

.product-title {
  /* تم إزالة الطول الأدنى الثابت */
  min-height: calc(
    1.4em * 2
  ); /* نحافظ على مساحة لسطرين لتوحيد التصميم في حالة الشبكة */
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.buy-btn {
  letter-spacing: normal;
  text-transform: none;
  color: white !important;
  backdrop-filter: blur(4px);
  background-color: rgba(var(--v-theme-success), 0.9) !important;
  transition: all 0.2s ease-in-out;
}

.buy-btn:hover {
  transform: scale(1.03); /* تأثير تكبير بسيط عند التمرير */
  filter: brightness(1.1); /* زيادة الإشراق */
}
</style>
