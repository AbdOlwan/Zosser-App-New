<template>
  <v-container fluid class="profile-page pa-2 pa-sm-4">
    <!-- Loading State -->
    <v-row
      v-if="isLoading"
      justify="center"
      align="center"
      style="min-height: 60vh"
    >
      <v-col cols="12" class="text-center">
        <v-progress-circular
          :size="60"
          :width="6"
          color="accent"
          indeterminate
          class="mb-4"
        ></v-progress-circular>
        <v-card-text class="text-h6">
          جاري تحميل بيانات الملف الشخصي...
        </v-card-text>
      </v-col>
    </v-row>

    <!-- Error State -->
    <v-row
      v-else-if="error"
      justify="center"
      align="center"
      style="min-height: 60vh"
    >
      <v-col cols="12" md="6">
        <v-alert type="error" prominent variant="elevated" class="text-center">
          <template v-slot:prepend>
            <v-icon size="large">mdi-alert-circle</v-icon>
          </template>
          <v-card-title class="text-h6 mb-2">
            حدث خطأ في تحميل البيانات
          </v-card-title>
          <v-card-text class="mb-4">
            {{ error }}
          </v-card-text>
          <v-btn
            color="error"
            variant="elevated"
            @click="loadInitialData"
            prepend-icon="mdi-refresh"
          >
            إعادة المحاولة
          </v-btn>
        </v-alert>
      </v-col>
    </v-row>

    <!-- Main Content - Centered -->
    <v-row v-else justify="center">
      <v-col cols="12" md="11" lg="10" xl="8">
        <!-- Profile Header -->
        <v-card class="mb-6" elevation="8" rounded="xl">
          <v-card-text class="pa-6">
            <v-row align="center" class="mb-4">
              <v-col cols="auto">
                <v-avatar
                  size="120"
                  class="elevation-6"
                  style="background: linear-gradient(135deg, #ad8e35, #d4af37)"
                >
                  <span class="text-h4 font-weight-black text-white">
                    {{ getInitials(userProfile.fullName) }}
                  </span>
                </v-avatar>
                <div class="text-center mt-2">
                  <v-chip
                    color="success"
                    variant="elevated"
                    size="small"
                    prepend-icon="mdi-circle"
                  >
                    نشط
                  </v-chip>
                </div>
              </v-col>
              <v-col>
                <v-card-title class="text-h4 font-weight-bold pa-0 mb-2">
                  {{ userProfile.fullName }}
                </v-card-title>
                <v-card-subtitle class="text-h6 pa-0 mb-4">
                  {{ userProfile.email }}
                </v-card-subtitle>

                <v-row class="mt-4" no-gutters>
                  <v-col cols="12" sm="4" class="mb-2 mb-sm-0">
                    <div class="d-flex align-center">
                      <v-icon color="accent" class="ml-2">mdi-cart</v-icon>
                      <div>
                        <div class="text-h6 font-weight-bold text-accent">
                          {{ userStats.totalOrders }}
                        </div>
                        <div class="text-body-2 text-medium-emphasis">طلب</div>
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="12" sm="4" class="mb-2 mb-sm-0">
                    <div class="d-flex align-center">
                      <v-icon color="success" class="ml-2">mdi-cash</v-icon>
                      <div>
                        <div class="text-h6 font-weight-bold text-success">
                          {{ formatPrice(userStats.totalCashback) }} جنيه
                        </div>
                        <div class="text-body-2 text-medium-emphasis">
                          كاش باك
                        </div>
                      </div>
                    </div>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <!-- Profile Sections -->
        <v-row>
          <v-col cols="12">
            <!-- Personal Information Section -->
            <v-card class="mb-6" elevation="4" rounded="lg">
              <v-card-title
                class="d-flex align-center justify-space-between bg-surface-variant"
              >
                <div class="d-flex align-center">
                  <v-icon color="accent" class="ml-2">mdi-account</v-icon>
                  <span>المعلومات الشخصية</span>
                </div>
                <div>
                  <v-btn
                    v-if="!editMode.personal"
                    color="accent"
                    variant="outlined"
                    size="small"
                    @click="enterEditMode('personal')"
                    prepend-icon="mdi-pencil"
                  >
                    تعديل
                  </v-btn>
                  <div v-else class="d-flex ga-2">
                    <v-btn
                      color="success"
                      variant="elevated"
                      size="small"
                      @click="saveChanges('personal')"
                      prepend-icon="mdi-content-save"
                    >
                      حفظ
                    </v-btn>
                    <v-btn
                      color="error"
                      variant="outlined"
                      size="small"
                      @click="cancelEdit('personal')"
                      prepend-icon="mdi-close"
                    >
                      إلغاء
                    </v-btn>
                  </div>
                </div>
              </v-card-title>

              <v-card-text class="pa-6">
                <v-row>
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-if="editMode.personal"
                      v-model="editedProfile.fullName"
                      label="الاسم الكامل"
                      variant="outlined"
                      prepend-inner-icon="mdi-account"
                      density="comfortable"
                    />
                    <v-list-item v-else class="px-0">
                      <template v-slot:prepend>
                        <v-icon color="accent">mdi-account</v-icon>
                      </template>
                      <v-list-item-title
                        class="text-body-2 text-medium-emphasis"
                      >
                        الاسم الكامل
                      </v-list-item-title>
                      <v-list-item-subtitle class="text-h6 font-weight-medium">
                        {{ userProfile.fullName }}
                      </v-list-item-subtitle>
                    </v-list-item>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field
                      v-if="editMode.personal"
                      v-model="editedProfile.email"
                      label="البريد الإلكتروني"
                      type="email"
                      variant="outlined"
                      prepend-inner-icon="mdi-email"
                      density="comfortable"
                    />
                    <v-list-item v-else class="px-0">
                      <template v-slot:prepend>
                        <v-icon color="primary">mdi-email</v-icon>
                      </template>
                      <v-list-item-title
                        class="text-body-2 text-medium-emphasis"
                      >
                        البريد الإلكتروني
                      </v-list-item-title>
                      <v-list-item-subtitle class="text-h6 font-weight-medium">
                        {{ userProfile.email }}
                      </v-list-item-subtitle>
                    </v-list-item>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-list-item class="px-0">
                      <template v-slot:prepend>
                        <v-icon color="success">mdi-phone</v-icon>
                      </template>
                      <v-list-item-title
                        class="text-body-2 text-medium-emphasis"
                      >
                        رقم الهاتف
                      </v-list-item-title>
                      <v-list-item-subtitle class="text-h6 font-weight-medium">
                        {{ userProfile.phoneNumber }}
                      </v-list-item-subtitle>
                      <template v-slot:append>
                        <v-chip size="x-small" color="info" variant="elevated">
                          غير قابل للتعديل
                        </v-chip>
                      </template>
                    </v-list-item>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field
                      v-if="editMode.personal"
                      v-model="editedProfile.dateOfBirth"
                      label="تاريخ الميلاد"
                      type="date"
                      variant="outlined"
                      prepend-inner-icon="mdi-calendar"
                      density="comfortable"
                    />
                    <v-list-item v-else class="px-0">
                      <template v-slot:prepend>
                        <v-icon color="info">mdi-calendar</v-icon>
                      </template>
                      <v-list-item-title
                        class="text-body-2 text-medium-emphasis"
                      >
                        تاريخ الميلاد
                      </v-list-item-title>
                      <v-list-item-subtitle class="text-h6 font-weight-medium">
                        {{
                          userProfile.dateOfBirth
                            ? formatDate(userProfile.dateOfBirth, "YYYY-MM-DD")
                            : "لم يتم إدخاله"
                        }}
                      </v-list-item-subtitle>
                    </v-list-item>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-select
                      v-if="editMode.personal"
                      v-model="editedProfile.gender"
                      :items="[
                        { title: 'ذكر', value: 'Male' },
                        { title: 'أنثى', value: 'Female' },
                      ]"
                      label="الجنس"
                      variant="outlined"
                      prepend-inner-icon="mdi-human-male-female"
                      density="comfortable"
                    />
                    <v-list-item v-else class="px-0">
                      <template v-slot:prepend>
                        <v-icon color="purple">mdi-human-male-female</v-icon>
                      </template>
                      <v-list-item-title
                        class="text-body-2 text-medium-emphasis"
                      >
                        الجنس
                      </v-list-item-title>
                      <v-list-item-subtitle class="text-h6 font-weight-medium">
                        {{ getGenderText(userProfile.gender) }}
                      </v-list-item-subtitle>
                    </v-list-item>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-list-item class="px-0">
                      <template v-slot:prepend>
                        <v-icon color="accent">mdi-calendar-clock</v-icon>
                      </template>
                      <v-list-item-title
                        class="text-body-2 text-medium-emphasis"
                      >
                        تاريخ التسجيل
                      </v-list-item-title>
                      <v-list-item-subtitle class="text-h6 font-weight-medium">
                        {{ formatDate(userProfile.registrationDate) }}
                      </v-list-item-subtitle>
                      <template v-slot:append>
                        <v-chip size="x-small" color="info" variant="elevated">
                          غير قابل للتعديل
                        </v-chip>
                      </template>
                    </v-list-item>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>

            <!-- Password Change Section -->
            <v-card class="mb-6" elevation="4" rounded="lg">
              <v-card-title
                class="d-flex align-center justify-space-between bg-surface-variant"
              >
                <div class="d-flex align-center">
                  <v-icon color="warning" class="ml-2">mdi-lock</v-icon>
                  <span>تغيير كلمة المرور</span>
                </div>
                <v-btn
                  :color="editMode.password ? 'error' : 'warning'"
                  :variant="editMode.password ? 'outlined' : 'elevated'"
                  size="small"
                  @click="togglePasswordEditMode"
                  :prepend-icon="
                    editMode.password ? 'mdi-close' : 'mdi-lock-reset'
                  "
                >
                  {{ editMode.password ? "إلغاء" : "تغيير كلمة المرور" }}
                </v-btn>
              </v-card-title>

              <v-expand-transition>
                <v-card-text v-if="editMode.password" class="pa-6">
                  <v-form @submit.prevent="changePassword">
                    <v-row>
                      <v-col cols="12">
                        <v-text-field
                          v-model="passwordForm.currentPassword"
                          label="كلمة المرور الحالية"
                          type="password"
                          variant="outlined"
                          prepend-inner-icon="mdi-lock"
                          density="comfortable"
                          :rules="[(v) => !!v || 'كلمة المرور الحالية مطلوبة']"
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="passwordForm.newPassword"
                          label="كلمة المرور الجديدة"
                          type="password"
                          variant="outlined"
                          prepend-inner-icon="mdi-lock-plus"
                          density="comfortable"
                          :rules="[
                            (v) => !!v || 'كلمة المرور الجديدة مطلوبة',
                            (v) =>
                              (v && v.length >= 6) ||
                              'كلمة المرور يجب أن تكون 6 أحرف على الأقل',
                          ]"
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field
                          v-model="passwordForm.confirmNewPassword"
                          label="تأكيد كلمة المرور"
                          type="password"
                          variant="outlined"
                          prepend-inner-icon="mdi-lock-check"
                          density="comfortable"
                          :rules="[
                            (v) => !!v || 'تأكيد كلمة المرور مطلوب',
                            (v) =>
                              v === passwordForm.newPassword ||
                              'كلمة المرور غير متطابقة',
                          ]"
                        />
                      </v-col>
                      <v-col cols="12" class="text-center">
                        <v-btn
                          type="submit"
                          color="warning"
                          variant="elevated"
                          size="large"
                          :disabled="!isPasswordFormValid || isChangingPassword"
                          :loading="isChangingPassword"
                          prepend-icon="mdi-lock-reset"
                          class="px-8"
                        >
                          {{
                            isChangingPassword
                              ? "جاري التغيير..."
                              : "تأكيد التغيير"
                          }}
                        </v-btn>
                      </v-col>
                    </v-row>
                  </v-form>
                </v-card-text>
              </v-expand-transition>
            </v-card>

            <!-- Account Settings Section -->
            <v-card elevation="4" rounded="lg">
              <v-card-title class="bg-surface-variant">
                <div class="d-flex align-center">
                  <v-icon color="info" class="ml-2">mdi-cog</v-icon>
                  <span>إعدادات الحساب</span>
                </div>
              </v-card-title>

              <v-card-text class="pa-0">
                <v-list>
                  <v-list-item>
                    <template v-slot:prepend>
                      <v-icon color="success">mdi-shield-check</v-icon>
                    </template>
                    <v-list-item-title>حالة الحساب</v-list-item-title>
                    <v-list-item-subtitle
                      >حالة نشاط حسابك الحالية</v-list-item-subtitle
                    >
                    <template v-slot:append>
                      <v-chip
                        :color="userProfile.isActive ? 'success' : 'error'"
                        variant="elevated"
                        size="small"
                      >
                        {{ userProfile.isActive ? "نشط" : "غير نشط" }}
                      </v-chip>
                    </template>
                  </v-list-item>
                </v-list>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- Success/Error Snackbar will be handled by parent App.vue -->
  </v-container>
</template>

<script>
export default {
  name: "ProfilePage",
  inject: ["showNotification"],
  data() {
    return {
      API_BASE_URL: "https://elzook.runasp.net/api/v1",
      isLoading: true,
      error: null,

      // User data
      userProfile: {},
      editedProfile: {},

      // User stats
      userStats: { totalOrders: 0, totalSpent: 0, totalCashback: 0 },

      // Edit modes
      editMode: {
        personal: false,
        password: false,
      },

      // Password form
      passwordForm: {
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      },
      isChangingPassword: false,
    };
  },

  computed: {
    currentUser() {
      const userData = JSON.parse(localStorage.getItem("userData") || "{}");
      return userData.currentUser || null;
    },
    authToken() {
      const userData = JSON.parse(localStorage.getItem("userData") || "{}");
      return userData.authToken || null;
    },
    isPasswordFormValid() {
      return (
        this.passwordForm.currentPassword &&
        this.passwordForm.newPassword &&
        this.passwordForm.newPassword.length >= 6 &&
        this.passwordForm.newPassword === this.passwordForm.confirmNewPassword
      );
    },
  },

  async mounted() {
    if (!this.currentUser) {
      this.$router.push("/login");
      return;
    }
    await this.loadInitialData();
  },

  methods: {
    // ---- DATA LOADING ---- //
    async loadInitialData() {
      this.isLoading = true;
      this.error = null;
      try {
        const [profileResult] = await Promise.all([
          this.fetchUserProfile(),
          this.loadUserStats(),
        ]);

        this.userProfile = profileResult;
        this.resetEditedData();
      } catch (error) {
        console.error("Error loading initial data:", error);
        this.error = "حدث خطأ أثناء تحميل البيانات الرئيسية. " + error.message;
      } finally {
        this.isLoading = false;
      }
    },

    async fetchUserProfile() {
      const response = await fetch(
        `${this.API_BASE_URL}/customers/${this.currentUser.customerId}`,
        {
          headers: { Authorization: `Bearer ${this.authToken}` },
        }
      );
      if (!response.ok) throw new Error("فشل تحميل بيانات الملف الشخصي.");
      const result = await response.json();
      if (result.isSuccess) return result.data;
      throw new Error(
        result.message || "خطأ غير متوقع في بيانات الملف الشخصي."
      );
    },

    async loadUserStats() {
      if (!this.currentUser?.customerId) return;

      const headers = { Authorization: `Bearer ${this.authToken}` };

      try {
        const [ordersResponse, walletResponse] = await Promise.all([
          fetch(
            `${this.API_BASE_URL}/orders/customer/${this.currentUser.customerId}`,
            { headers }
          ),
          fetch(`${this.API_BASE_URL}/wallets/${this.currentUser.customerId}`, {
            headers,
          }),
        ]);

        if (ordersResponse.ok) {
          const ordersResult = await ordersResponse.json();
          if (ordersResult.isSuccess && Array.isArray(ordersResult.data)) {
            const orders = ordersResult.data;
            this.userStats.totalOrders = orders.length;
            this.userStats.totalSpent = orders.reduce(
              (sum, order) => sum + (order.totalAmount || 0),
              0
            );
          }
        }

        if (walletResponse.ok) {
          const walletResult = await walletResponse.json();
          if (walletResult.isSuccess && walletResult.data) {
            this.userStats.totalCashback = walletResult.data.balance || 0;
          }
        }
      } catch (error) {
        console.error("Error loading user stats:", error);
        this.showNotification("حدث خطأ في تحميل إحصائيات الحساب", "error");
      }
    },

    // ---- EDIT MODE & SAVING ---- //
    enterEditMode(section) {
      this.resetEditedData();
      this.editMode[section] = true;
    },

    cancelEdit(section) {
      this.editMode[section] = false;
      this.resetEditedData();
    },

    async saveChanges(section) {
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.authToken}`,
      };

      try {
        if (section === "personal") {
          const payload = {
            id: this.userProfile.id,
            fullName: this.editedProfile.fullName,
            email: this.editedProfile.email,
            gender: this.editedProfile.gender,
            dateOfBirth: this.editedProfile.dateOfBirth,
          };

          const response = await fetch(`${this.API_BASE_URL}/customers`, {
            method: "PUT",
            headers,
            body: JSON.stringify(payload),
          });

          if (!response.ok) {
            const errorResult = await response.json();
            throw new Error(errorResult.message || "فشل حفظ التغييرات.");
          }

          const result = await response.json();
          if (result.isSuccess) {
            this.userProfile = { ...this.userProfile, ...result.data };
            this.editMode[section] = false;
            this.showNotification("تم حفظ التغييرات بنجاح.", "success");
          } else {
            throw new Error(result.message || "فشل حفظ التغييرات.");
          }
        }
      } catch (error) {
        console.error(`Error saving ${section}:`, error);
        this.showNotification(error.message, "error");
      }
    },

    // ---- PASSWORD CHANGE ---- //
    togglePasswordEditMode() {
      this.editMode.password = !this.editMode.password;
      this.passwordForm = {
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      };
    },

    async changePassword() {
      if (!this.isPasswordFormValid) return;
      this.isChangingPassword = true;

      try {
        const payload = {
          userId: this.currentUser.userId,
          currentPassword: this.passwordForm.currentPassword,
          newPassword: this.passwordForm.newPassword,
          confirmNewPassword: this.passwordForm.confirmNewPassword,
        };

        const response = await fetch(
          `${this.API_BASE_URL}/customers/change-password`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${this.authToken}`,
            },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "فشل تغيير كلمة المرور.");
        }

        this.editMode.password = false;
        this.passwordForm = {
          currentPassword: "",
          newPassword: "",
          confirmNewPassword: "",
        };
        this.showNotification("تم تغيير كلمة المرور بنجاح.", "success");
      } catch (error) {
        console.error("Error changing password:", error);
        this.showNotification(error.message, "error");
      } finally {
        this.isChangingPassword = false;
      }
    },

    // ---- HELPERS & UTILS ---- //
    resetEditedData() {
      this.editedProfile = JSON.parse(JSON.stringify(this.userProfile));

      if (this.editedProfile.dateOfBirth) {
        this.editedProfile.dateOfBirth = this.formatDate(
          this.editedProfile.dateOfBirth,
          "YYYY-MM-DD"
        );
      }
    },

    getInitials(fullName) {
      if (!fullName) return "";
      const names = fullName.split(" ");
      return names.length > 1
        ? `${names[0][0]}${names[1][0]}`.toUpperCase()
        : `${names[0][0]}`.toUpperCase();
    },

    getGenderText(gender) {
      const genderMap = { Male: "ذكر", Female: "أنثى" };
      return genderMap[gender] || "لم يتم تحديده";
    },

    formatDate(dateString, format = "long") {
      if (!dateString) return "غير محدد";
      const date = new Date(dateString);
      if (format === "YYYY-MM-DD") {
        const year = date.getFullYear();
        const month = ("0" + (date.getMonth() + 1)).slice(-2);
        const day = ("0" + date.getDate()).slice(-2);
        return `${year}-${month}-${day}`;
      }
      return date.toLocaleDateString("ar-EG", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },

    formatPrice(price) {
      return new Intl.NumberFormat("ar-EG", { style: "decimal" }).format(
        price || 0
      );
    },
  },
};
</script>

<style scoped>
.profile-page {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
}

/* Custom Vuetify theme adjustments */
:deep(.v-card-title) {
  font-weight: 700 !important;
}

:deep(.v-list-item-title) {
  font-size: 0.875rem !important;
}

:deep(.v-list-item-subtitle) {
  font-size: 1rem !important;
  opacity: 1 !important;
}

/* Avatar gradient animation */
.v-avatar {
  position: relative;
  overflow: hidden;
}

.v-avatar::before {
  content: "";
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(
    45deg,
    transparent,
    rgba(255, 255, 255, 0.1),
    transparent
  );
  transform: rotate(45deg);
  animation: shimmer 3s infinite;
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%) translateY(-100%) rotate(45deg);
  }
  100% {
    transform: translateX(100%) translateY(100%) rotate(45deg);
  }
}

/* Responsive adjustments */
@media (max-width: 960px) {
  :deep(.v-avatar) {
    width: 80px !important;
    height: 80px !important;
  }

  :deep(.v-avatar .text-h4) {
    font-size: 1.5rem !important;
  }
}

@media (max-width: 600px) {
  :deep(.v-card-title) {
    font-size: 1.25rem !important;
  }

  :deep(.v-card-subtitle) {
    font-size: 1rem !important;
  }
}
</style>
