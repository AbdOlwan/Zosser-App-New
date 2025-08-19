<template>
  <v-app-bar app color="white" elevation="4" height="70" class="main-header">
    <v-container fluid class="px-4">
      <v-row align="center" no-gutters class="fill-height">
        <v-col cols="auto" class="logo-section order-3">
          <v-btn variant="text" class="logo-btn" @click="goToHome" size="large">
            <span class="logo-text">زوسر</span>
          </v-btn>
        </v-col>

        <v-col cols="auto" class="header-actions-section order-1">
          <div class="header-actions">
            <v-btn
              v-if="userName"
              @click="goToWallet"
              variant="outlined"
              color="success"
              class="wallet-btn"
              size="small"
            >
              <v-icon start>mdi-wallet</v-icon>
              <span v-if="walletBalance !== null" class="wallet-balance">
                {{ formatCurrency(walletBalance) }} جنيه
              </span>
              <span v-else>المحفظة</span>
            </v-btn>

            <v-btn
              v-if="userName"
              @click="goToOrders"
              variant="tonal"
              color="primary"
              icon="mdi-package-variant"
              class="action-btn"
            >
              <v-icon>mdi-package-variant</v-icon>
              <v-tooltip activator="parent" location="bottom">
                طلباتي
              </v-tooltip>
            </v-btn>

            <v-menu
              v-model="showUserMenu"
              location="bottom end"
              transition="slide-y-transition"
            >
              <template v-slot:activator="{ props }">
                <v-btn
                  v-bind="props"
                  variant="tonal"
                  color="primary"
                  class="user-menu-btn"
                >
                  <v-icon start>mdi-account</v-icon>
                  <span v-if="truncatedUserName" class="user-name">{{
                    truncatedUserName
                  }}</span>
                  <span v-else class="login-text">تسجيل الدخول</span>
                  <v-icon end>mdi-chevron-down</v-icon>
                </v-btn>
              </template>

              <v-card min-width="200" class="user-menu-card">
                <v-list density="compact" nav>
                  <template v-if="userName">
                    <v-list-item
                      to="/profile"
                      prepend-icon="mdi-account-circle"
                      title="الملف الشخصي"
                      @click="showUserMenu = false"
                    ></v-list-item>

                    <v-list-item
                      to="/wallet"
                      prepend-icon="mdi-wallet"
                      title="المحفظة الإلكترونية"
                      @click="showUserMenu = false"
                    ></v-list-item>

                    <v-list-item
                      to="/orders"
                      prepend-icon="mdi-package-variant"
                      title="طلباتي"
                      @click="showUserMenu = false"
                    ></v-list-item>

                    <v-divider></v-divider>

                    <v-list-item
                      @click="logout"
                      prepend-icon="mdi-logout"
                      title="تسجيل الخروج"
                      class="logout-item"
                    ></v-list-item>
                  </template>

                  <template v-else>
                    <v-list-item
                      to="/login"
                      prepend-icon="mdi-login"
                      title="تسجيل الدخول"
                      @click="showUserMenu = false"
                    ></v-list-item>
                  </template>
                </v-list>
              </v-card>
            </v-menu>
          </div>
        </v-col>

        <v-col cols="12" md="6" lg="5" class="search-section order-2">
          <v-text-field
            v-model="searchQuery"
            @input="handleSearchInput"
            placeholder="ابحث عن المنتجات..."
            variant="outlined"
            density="compact"
            hide-details
            class="search-field"
            dir="rtl"
            single-line
          >
            <template v-slot:prepend-inner>
              <v-icon color="primary">mdi-magnify</v-icon>
            </template>
          </v-text-field>
        </v-col>
      </v-row>
    </v-container>
  </v-app-bar>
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
      walletBalance: null,
      API_BASE_URL: "https://elzook.runasp.net/api/v1",
    };
  },
  computed: {
    truncatedUserName() {
      if (!this.userName) return "";
      return this.userName.length > 10
        ? this.userName.substring(0, 10) + "..."
        : this.userName;
    },
  },
  mounted() {
    this.updateUserButton();
    window.addEventListener("userStateChanged", this.updateUserButton);
  },
  beforeUnmount() {
    window.removeEventListener("userStateChanged", this.updateUserButton);
  },
  methods: {
    logout() {
      this.userName = "";
      this.walletBalance = null;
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
        this.fetchWalletBalance();
      } else {
        this.userName = "";
        this.walletBalance = null;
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
.main-header {
  direction: rtl !important;
  font-family: "Cairo", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

/* Container محسن للمحاذاة المثالية */
.main-header .v-container {
  max-width: 100% !important;
}

.fill-height {
  height: 100% !important;
}

/* ترتيب العناصر للتخطيط العربي */
.v-row {
  justify-content: space-between !important;
}

.order-1 {
  order: 1 !important; /* الشعار في البداية (يمين) */
}

.order-2 {
  order: 2 !important; /* البحث في الوسط */
}

.order-3 {
  order: 3 !important; /* الأزرار في النهاية (يسار) */
}

/* Logo Section - منطقة الشعار */
.logo-section {
  flex-shrink: 0;
  margin-right: auto; /* تغيير من margin-left إلى margin-right */
}

.logo-btn {
  padding: 0 !important;
  min-width: auto !important;
  height: auto !important;
}

.logo-text {
  font-size: 2.4rem;
  font-weight: 900;
  background: linear-gradient(135deg, #1976d2 0%, #42a5f5 50%, #ad8e35 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  transition: all 0.3s ease;
  line-height: 1;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  font-family: "Cairo", sans-serif;
  letter-spacing: 1px;
}

.logo-btn:hover .logo-text {
  transform: scale(1.05) translateY(-1px);
  filter: brightness(1.1);
}

/* Search Section - منطقة البحث */
.search-section {
  flex-grow: 1;
  max-width: 600px;
  margin: 0 20px;
  position: relative;
}

.search-field {
  direction: rtl;
  width: 100%;
}

.search-field :deep(.v-field) {
  min-height: 44px !important;
  border-radius: 25px;
  background: linear-gradient(145deg, #f8faff, #ffffff);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.search-field :deep(.v-field__outline) {
  border-radius: 25px;
  border: 2px solid transparent;
  background: linear-gradient(white, white) padding-box,
    linear-gradient(135deg, #e3f2fd, #bbdefb) border-box;
}

.search-field :deep(.v-field--focused .v-field__outline) {
  border: 2px solid transparent;
  background: linear-gradient(white, white) padding-box,
    linear-gradient(135deg, #1976d2, #42a5f5) border-box;
  box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.1);
}

.search-field :deep(.v-field__input) {
  text-align: right;
  padding-right: 20px;
  padding-left: 20px;
  padding-top: 0;
  padding-bottom: 0;
  min-height: 44px;
  align-items: center;
  font-size: 1rem;
  font-weight: 500;
  color: #2c3e50;
}

.search-field :deep(.v-field__input)::placeholder {
  color: #7c8db5;
  font-weight: 400;
}

.search-field :deep(.v-field__prepend-inner) {
  padding-top: 0;
  align-items: center;
  padding-left: 4px;
}

.search-field :deep(.mdi-magnify) {
  color: #1976d2 !important;
  font-size: 1.4rem;
  transition: transform 0.3s ease;
}

.search-field:hover :deep(.mdi-magnify) {
  transform: scale(1.1);
}

/* Header Actions Section - منطقة الأزرار */
.header-actions-section {
  flex-shrink: 0;
  margin-left: auto; /* تغيير من margin-right إلى margin-left */
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 100%;
}

/* Wallet Button */
.wallet-btn {
  border-radius: 25px;
  font-weight: 600;
  text-transform: none;
  height: 40px !important;
  font-size: 0.9rem;
  background: linear-gradient(135deg, #4caf50, #66bb6a) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 3px 10px rgba(76, 175, 80, 0.3);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 0 16px;
  font-family: "Cairo", sans-serif;
}

.wallet-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(76, 175, 80, 0.4);
  background: linear-gradient(135deg, #45a049, #5cb85c) !important;
}

.wallet-balance {
  font-weight: bold;
  margin-right: 6px;
  font-size: 0.85rem;
}

/* Action Buttons */
.action-btn {
  border-radius: 50%;
  width: 40px !important;
  height: 40px !important;
  min-width: 40px !important;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb) !important;
  border: 1px solid rgba(25, 118, 210, 0.2) !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.action-btn:hover {
  transform: translateY(-2px) scale(1.05);
  background: linear-gradient(135deg, #1976d2, #42a5f5) !important;
  box-shadow: 0 6px 20px rgba(25, 118, 210, 0.3);
}

.action-btn:hover :deep(.v-icon) {
  color: white !important;
}

/* User Menu Button */
.user-menu-btn {
  border-radius: 25px;
  text-transform: none;
  font-weight: 600;
  height: 40px !important;
  font-size: 0.9rem;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb) !important;
  border: 1px solid rgba(25, 118, 210, 0.2) !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 0 16px;
  font-family: "Cairo", sans-serif;
}

.user-menu-btn:hover {
  transform: translateY(-2px);
  background: linear-gradient(135deg, #1976d2, #42a5f5) !important;
  box-shadow: 0 6px 20px rgba(25, 118, 210, 0.3);
}

.user-menu-btn:hover .user-name,
.user-menu-btn:hover .login-text,
.user-menu-btn:hover :deep(.v-icon) {
  color: white !important;
}

.user-name,
.login-text {
  white-space: nowrap;
  font-weight: 600;
  color: #1976d2;
  transition: color 0.3s ease;
}

/* User Menu Card */
.user-menu-card {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(25, 118, 210, 0.1);
  background: linear-gradient(135deg, #ffffff 0%, #f8faff 100%);
}

.user-menu-card :deep(.v-list) {
  background: transparent !important;
}

.user-menu-card :deep(.v-list-item) {
  direction: rtl;
  text-align: right;
  border-radius: 8px;
  margin: 4px 8px;
  font-family: "Cairo", sans-serif;
  transition: all 0.3s ease;
}

.user-menu-card :deep(.v-list-item:hover) {
  background: linear-gradient(135deg, #e3f2fd, #bbdefb) !important;
  transform: translateX(-4px);
}

.user-menu-card :deep(.v-list-item-title) {
  font-weight: 600;
  color: #2c3e50;
}

.logout-item :deep(.v-list-item-title) {
  color: #e53e3e !important;
  font-weight: 600;
}

.logout-item:hover {
  background: linear-gradient(135deg, #ffebee, #ffcdd2) !important;
}

.logout-item:hover :deep(.v-list-item-title) {
  color: #c62828 !important;
}

/* Responsive Design - التصميم المتجاوب */

/* الشاشات المتوسطة */
@media (max-width: 1024px) {
  .search-section {
    margin: 0 16px;
    max-width: 400px;
  }

  .logo-text {
    font-size: 2.1rem;
  }
}

@media (max-width: 960px) {
  .logo-text {
    font-size: 1.9rem;
  }

  .search-section {
    margin: 0 12px;
  }

  .header-actions {
    gap: 8px;
  }

  .wallet-btn,
  .user-menu-btn {
    font-size: 0.8rem;
    height: 36px !important;
    padding: 0 12px;
  }
}

/* الشاشات الصغيرة */
@media (max-width: 768px) {
  .main-header .v-container {
    padding-left: 12px !important;
    padding-right: 12px !important;
  }

  .logo-text {
    font-size: 1.7rem;
  }

  .search-section {
    margin: 0 8px;
  }

  .search-field :deep(.v-field) {
    min-height: 40px !important;
  }
}

/* الشاشات الصغيرة جداً */
@media (max-width: 600px) {
  .main-header .v-container {
    padding-left: 8px !important;
    padding-right: 8px !important;
  }

  .v-row {
    flex-wrap: nowrap !important;
  }

  .logo-text {
    font-size: 1.5rem;
  }

  .search-section {
    margin: 0 6px;
    min-width: 0;
    flex: 1;
  }

  .header-actions {
    gap: 6px;
  }

  /* تحويل الأزرار لأيقونات فقط في الشاشات الصغيرة */
  .wallet-btn .wallet-balance,
  .wallet-btn span:not(.v-icon) {
    display: none;
  }

  .wallet-btn {
    min-width: 36px !important;
    width: 36px !important;
    height: 36px !important;
    padding: 0 !important;
    border-radius: 50% !important;
  }

  .user-menu-btn .user-name,
  .user-menu-btn .login-text {
    display: none;
  }

  .user-menu-btn {
    min-width: 36px !important;
    width: 36px !important;
    height: 36px !important;
    padding: 0 !important;
    border-radius: 50% !important;
  }

  .user-menu-btn .v-icon:last-child {
    display: none;
  }

  .action-btn {
    width: 36px !important;
    height: 36px !important;
    min-width: 36px !important;
  }
}

/* الشاشات الصغيرة للغاية */
@media (max-width: 400px) {
  .logo-text {
    font-size: 1.3rem;
  }

  .search-section {
    margin: 0 4px;
  }

  .search-field :deep(.v-field__input) {
    font-size: 0.85rem;
  }

  .search-field :deep(.v-field__input)::placeholder {
    font-size: 0.8rem;
  }
}

/* تحسينات إضافية للأداء */
@media (prefers-reduced-motion: reduce) {
  .logo-text,
  .wallet-btn,
  .action-btn,
  .user-menu-btn,
  .search-field :deep(.v-field),
  .search-field :deep(.mdi-magnify) {
    transition: none;
  }
}

/* تحسينات للطباعة */
@media print {
  .main-header {
    background: white !important;
    color: #333 !important;
    box-shadow: none !important;
  }

  .header-actions,
  .search-section {
    display: none !important;
  }

  .logo-text {
    background: none !important;
    -webkit-text-fill-color: #333 !important;
    color: #333 !important;
  }
}

/* تحسينات لوضع الظلام */
@media (prefers-color-scheme: dark) {
  .main-header {
    background: #1a1a1a !important;
  }

  .search-field :deep(.v-field) {
    background: linear-gradient(145deg, #2a2a2a, #333333);
    color: #ffffff;
  }

  .search-field :deep(.v-field__input) {
    color: #ffffff;
  }

  .search-field :deep(.v-field__input)::placeholder {
    color: #b0b0b0;
  }
}

/* تحسين التركيز للوصولية */
.logo-btn:focus-visible,
.wallet-btn:focus-visible,
.action-btn:focus-visible,
.user-menu-btn:focus-visible {
  outline: 3px solid #1976d2;
  outline-offset: 2px;
}

.search-field :deep(.v-field--focused) {
  outline: 2px solid #1976d2;
  outline-offset: 2px;
}

/* تحسينات للخطوط العربية */
@import url("https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;900&display=swap");

.main-header,
.main-header * {
  font-family: "Cairo", "Segoe UI", -apple-system, BlinkMacSystemFont,
    sans-serif;
}

/* تحسين عرض الأرقام العربية */
.wallet-balance {
  font-feature-settings: "lnum" 1;
  font-variant-numeric: lining-nums;
}
</style>
