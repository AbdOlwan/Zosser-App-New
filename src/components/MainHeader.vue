<template>
  <header>
    <div class="logo-nav-container">
      <div class="logo" @click="goToHome">زوسر</div>
    </div>

    <div class="search-bar">
      <div class="search-container">
        <input
          type="text"
          placeholder="ابحث عن المنتجات..."
          v-model="searchQuery"
          @input="handleSearchInput"
        />
        <div class="search-icon">🔍</div>
      </div>
    </div>

    <div class="header-actions">
      <div
        class="action-btn wallet-container"
        @click="goToWallet"
        v-if="userName"
      >
        <div class="icon-wrapper">💰</div>
        <span v-if="walletBalance > 0" class="wallet-balance">{{
          formatCurrency(walletBalance)
        }}</span>
      </div>

      <div class="action-btn" @click="goToOrders" v-if="userName">
        <div class="icon-wrapper">📦</div>
      </div>
      <div class="user-menu-container">
        <div class="action-btn" @click="toggleUserMenu">
          <span v-if="truncatedUserName">{{ truncatedUserName }}</span>
          <div class="icon-wrapper">👤</div>
        </div>
        <div class="user-menu" v-if="showUserMenu">
          <div v-if="userName">
            <router-link to="/profile" @click="showUserMenu = false"
              >الملف الشخصي</router-link
            >
            <router-link to="/wallet" @click="showUserMenu = false"
              >المحفظة الإلكترونية</router-link
            >
            <router-link to="/orders" @click="showUserMenu = false"
              >طلباتي</router-link
            >
            <a href="#" @click.prevent="logout">تسجيل الخروج</a>
          </div>
          <div v-else>
            <router-link to="/login" @click="showUserMenu = false"
              >تسجيل الدخول</router-link
            >
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: "MainHeader",
  props: {
    cartCount: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      searchQuery: "",
      searchTimeout: null,
      userName: "",
      showUserMenu: false,
      walletBalance: null, // تمت إضافة هذا المتغير لتخزين الرصيد
      API_BASE_URL: "https://elzook.runasp.net/api/v1", // تعريف رابط الـ API
    };
  },
  computed: {
    truncatedUserName() {
      if (!this.userName) return "";
      return this.userName.length > 5
        ? this.userName.substring(0, 5) + "..."
        : this.userName;
    },
  },
  mounted() {
    this.updateUserButton();
    document.addEventListener("click", this.closeMenuOnClickOutside);
    window.addEventListener("userStateChanged", this.updateUserButton);
  },
  beforeUnmount() {
    document.removeEventListener("click", this.closeMenuOnClickOutside);
    window.removeEventListener("userStateChanged", this.updateUserButton);
  },
  methods: {
    toggleUserMenu() {
      this.showUserMenu = !this.showUserMenu;
    },
    closeMenuOnClickOutside(event) {
      if (this.$el.contains(event.target)) return;
      this.showUserMenu = false;
    },
    logout() {
      this.userName = "";
      this.walletBalance = null; // إعادة تعيين الرصيد عند الخروج
      this.showUserMenu = false;
      localStorage.removeItem("userData");
      window.dispatchEvent(new CustomEvent("userStateChanged"));
      this.$router.push("/");
    },
    loadUserData() {
      const savedData = localStorage.getItem("userData");
      return savedData ? JSON.parse(savedData) : null;
    },
    updateUserButton() {
      const userData = this.loadUserData();
      if (userData && userData.currentUser) {
        this.userName = userData.currentUser.fullName;
        this.fetchWalletBalance(); // جلب الرصيد عند تحديث بيانات المستخدم
      } else {
        this.userName = "";
        this.walletBalance = null; // مسح الرصيد إذا لم يكن هناك مستخدم
      }
    },
    async fetchWalletBalance() {
      const userData = this.loadUserData();
      if (!userData || !userData.currentUser || !userData.authToken) {
        this.walletBalance = null;
        return;
      }
      try {
        const response = await fetch(
          `${this.API_BASE_URL}/wallets/${userData.currentUser.customerId}`,
          {
            headers: {
              Authorization: `Bearer ${userData.authToken}`,
            },
          }
        );
        const result = await response.json();
        if (result.isSuccess) {
          this.walletBalance = result.data.balance;
        } else {
          this.walletBalance = null;
        }
      } catch (error) {
        console.error("Error fetching wallet balance:", error);
        this.walletBalance = null;
      }
    },
    formatCurrency(value) {
      if (typeof value !== "number") return "";
      // تنسيق الرقم مع فاصل للآلاف وإضافة "جنيه"
      return value.toLocaleString("ar-EG", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    },
    handleSearchInput() {
      clearTimeout(this.searchTimeout);
      this.searchTimeout = setTimeout(() => {
        if (this.searchQuery.length >= 2) {
          this.searchProducts(this.searchQuery);
        }
      }, 500);
    },
    searchProducts(query) {
      console.log(`Searching for: ${query}`);
    },

    goToWallet() {
      this.$router.push("/wallet");
    },
    goToOrders() {
      this.$router.push("/orders");
    },
    goToHome() {
      this.$router.push("/");
    },
  },
};
</script>

<style scoped>
/* نفس الأنماط الموجودة مع إضافة تأثير hover للطلبات */
header {
  direction: rtl;
  background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%);
  padding: 0.75rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border-bottom: 1px solid #e0e0e0;
}

.logo {
  font-size: 2.5rem;
  font-weight: 1000;
  background: linear-gradient(45deg, #ad8e35, #d4af37);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  cursor: pointer;
}

.logo:hover {
  transform: scale(1.2);
}

.search-bar {
  flex-grow: 0.6;
  min-width: 120px;
}

.search-container {
  position: relative;
}

.search-container input {
  width: 100%;
  padding: 0.8rem 1.2rem;
  padding-left: 3rem;
  border: 2px solid #e0e0e0;
  border-radius: 50px;
  font-size: 1rem;
  font-family: inherit;
  background: white;
  color: #333;
  transition: all 0.3s ease;
}

.search-container input:focus {
  outline: none;
  border-color: #ad8e35;
  box-shadow: 0 0 0 4px rgba(173, 142, 53, 0.1);
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.3rem;
  color: #ad8e35;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}

.action-btn {
  position: relative;
  padding: 0.6rem;
  border-radius: 50%;
  background: rgba(173, 142, 53, 0.1);
  color: #ad8e35;
  font-size: 0.8rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
}

.action-btn:hover {
  background: #ad8e35;
  color: white;
  transform: scale(1.1);
}
/* ---- بداية التعديلات الجديدة ---- */
.wallet-container {
  border-radius: 30px; /* يجعل الحاوية بيضاوية لتناسب المحتوى */
  padding: 0.6rem 0.8rem; /* تعديل الحشو */
}
.wallet-container:hover .wallet-balance {
  color: white; /* تغيير لون النص عند الـ hover */
}

.wallet-balance {
  font-size: 1rem; /* حجم خط واضح */
  font-weight: bold; /* خط عريض */
  color: #27ae60; /* لون أخضر جذاب */
  margin-right: 0.4rem; /* مسافة بين الأيقونة والرصيد */
  transition: color 0.3s ease;
}
/* ---- نهاية التعديلات الجديدة ---- */
.icon-wrapper {
  font-size: 1.4rem;
}

.cart-badge {
  position: absolute;
  top: -5px;
  left: -5px;
  background: #e74c3c;
  color: white;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-menu-container {
  position: relative;
}

.user-menu {
  position: absolute;
  top: 110%;
  left: 0;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  z-index: 1001;
  min-width: 160px;
  text-align: right;
  padding: 0.5rem 0;
}

.user-menu a {
  display: block;
  padding: 12px 18px;
  color: #333;
  text-decoration: none;
}

.user-menu a:hover {
  background-color: rgba(173, 142, 53, 0.1);
  color: #ad8e35;
}

@media (max-width: 768px) {
  header {
    padding: 0.5rem 1rem;
    flex-wrap: wrap;
  }

  .search-bar {
    order: 3;
    flex-basis: 100%;
    min-width: unset;
  }

  .logo-nav-container {
    order: 1;
  }

  .header-actions {
    order: 2;
  }

  .logo {
    font-size: 1.5rem;
  }

  .action-btn {
    padding: 0.6rem;
    gap: 0.3rem;
  }

  .wallet-container {
    padding: 0.6rem;
  }

  .wallet-balance {
    font-size: 0.85rem;
    margin-right: 0.2rem;
  }

  .action-btn span {
    font-size: 0.8rem;
  }

  .icon-wrapper {
    font-size: 1.2rem;
  }

  .cart-badge {
    width: 18px;
    height: 18px;
    font-size: 0.7rem;
    left: -4px;
    top: -4px;
  }

  .search-container input {
    font-size: 0.9rem;
    padding: 0.6rem 1rem;
    padding-left: 2.5rem;
  }

  .search-icon {
    font-size: 1.1rem;
    left: 1rem;
  }
}
</style>
