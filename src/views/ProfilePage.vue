<template>
  <div class="profile-page">
    <!-- Loading State -->
    <div v-if="isLoading" class="loading-container">
      <div class="loading-spinner">
        <div class="spinner"></div>
      </div>
      <p class="loading-text">جاري تحميل بيانات الملف الشخصي...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-container">
      <div class="error-card">
        <div class="error-icon">❌</div>
        <h3>حدث خطأ في تحميل البيانات</h3>
        <p>{{ error }}</p>
        <button class="retry-btn" @click="loadInitialData">
          <span class="btn-icon">🔄</span>
          إعادة المحاولة
        </button>
      </div>
    </div>

    <!-- Main Content -->
    <div v-else class="profile-container">
      <!-- Profile Header -->
      <div class="page-header">
        <div class="profile-avatar">
          <div class="avatar-circle">
            <span class="avatar-text">{{
              getInitials(userProfile.fullName)
            }}</span>
          </div>
          <div class="avatar-status">
            <span class="status-dot active"></span>
            نشط
          </div>
        </div>
        <div class="profile-info">
          <h1 class="profile-name">{{ userProfile.fullName }}</h1>
          <p class="profile-email">{{ userProfile.email }}</p>
          <div class="profile-stats">
            <div class="stat-item">
              <span class="stat-icon">🛍️</span>
              <span class="stat-value">{{ userStats.totalOrders }}</span>
              <span class="stat-label">طلب</span>
            </div>
            <!-- <div class="stat-item">
              المصروفات
              <span class="stat-icon">💰</span>
              <span class="stat-value">{{
                formatPrice(userStats.totalSpent)
              }}</span>
              <span class="stat-label">جنيه</span>
            </div> -->
            <div class="stat-item">
              <span class="stat-icon">🎁</span>
              <span class="stat-value">{{
                formatPrice(userStats.totalCashback)
              }}</span>
              <span class="stat-label">كاش باك</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Profile Sections -->
      <div class="profile-sections">
        <!-- Personal Information Section -->
        <div class="profile-section personal-info">
          <div class="section-header">
            <h2 class="section-title">
              <span class="title-icon">👤</span>
              المعلومات الشخصية
            </h2>
            <div class="action-buttons">
              <button
                v-if="!editMode.personal"
                class="btn-edit"
                @click="enterEditMode('personal')"
              >
                <span class="btn-icon">✏️</span>
                تعديل
              </button>
              <template v-else>
                <button class="btn-save" @click="saveChanges('personal')">
                  <span class="btn-icon">💾</span>
                  حفظ
                </button>
                <button class="btn-cancel" @click="cancelEdit('personal')">
                  <span class="btn-icon">❌</span>
                  إلغاء
                </button>
              </template>
            </div>
          </div>

          <div class="section-content">
            <div class="info-grid">
              <div class="info-item">
                <label class="info-label">الاسم الكامل</label>
                <input
                  v-if="editMode.personal"
                  v-model="editedProfile.fullName"
                  type="text"
                  class="info-input"
                  placeholder="أدخل الاسم الكامل"
                />
                <div v-else class="info-value">{{ userProfile.fullName }}</div>
              </div>

              <div class="info-item">
                <label class="info-label">البريد الإلكتروني</label>
                <input
                  v-if="editMode.personal"
                  v-model="editedProfile.email"
                  type="email"
                  class="info-input"
                  placeholder="أدخل البريد الإلكتروني"
                />
                <div v-else class="info-value">{{ userProfile.email }}</div>
              </div>

              <div class="info-item">
                <label class="info-label">رقم الهاتف</label>
                <div class="info-value readonly">
                  {{ userProfile.phoneNumber }}
                </div>
              </div>

              <div class="info-item">
                <label class="info-label">تاريخ الميلاد</label>
                <input
                  v-if="editMode.personal"
                  v-model="editedProfile.dateOfBirth"
                  type="date"
                  class="info-input"
                />
                <div v-else class="info-value">
                  {{
                    userProfile.dateOfBirth
                      ? formatDate(userProfile.dateOfBirth, "YYYY-MM-DD")
                      : "لم يتم إدخاله"
                  }}
                </div>
              </div>

              <div class="info-item">
                <label class="info-label">الجنس</label>
                <select
                  v-if="editMode.personal"
                  v-model="editedProfile.gender"
                  class="info-input"
                >
                  <option value="" disabled>اختر الجنس</option>
                  <option value="Male">ذكر</option>
                  <option value="Female">أنثى</option>
                </select>
                <div v-else class="info-value">
                  {{ getGenderText(userProfile.gender) }}
                </div>
              </div>

              <div class="info-item">
                <label class="info-label">تاريخ التسجيل</label>
                <div class="info-value readonly">
                  {{ formatDate(userProfile.registrationDate) }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Addresses Section -->
        <!-- <div class="profile-section addresses-section">
          <div class="section-header">
            <h2 class="section-title">
              <span class="title-icon">🏠</span>
              العناوين المسجلة
            </h2>
            <div class="action-buttons">
              <button class="btn-add" @click="openAddressModal()">
                <span class="btn-icon">➕</span>
                إضافة عنوان جديد
              </button>
            </div>
          </div>

          <div class="section-content">
            <div v-if="!addresses || !addresses.length" class="empty-state">
              <div class="empty-icon">🏠</div>
              <p>لم تقم بإضافة أي عناوين بعد</p>
              <button class="btn-add-first" @click="openAddressModal()">
                إضافة أول عنوان
              </button>
            </div>

            <div v-else class="addresses-grid">
              <div
                v-for="address in sortedAddresses"
                :key="address.id"
                class="address-card"
                :class="{ 'is-primary': address.isPrimary }"
              >
                <div class="address-header">
                  <div class="address-title">
                    <h4>{{ address.addressLine1 }}</h4>
                    <span v-if="address.isPrimary" class="primary-badge"
                      >العنوان الرئيسي</span
                    >
                  </div>
                  <div class="address-actions">
                    <button
                      v-if="!address.isPrimary"
                      class="action-btn set-primary"
                      @click="setAsPrimary(address.id)"
                      title="جعله العنوان الرئيسي"
                    >
                      ⭐
                    </button>
                    <button
                      class="action-btn edit"
                      @click="openAddressModal(address)"
                      title="تعديل العنوان"
                    >
                      ✏️
                    </button>
                    <button
                      class="action-btn delete"
                      @click="deleteAddress(address.id)"
                      :disabled="address.isPrimary && addresses.length === 1"
                      title="حذف العنوان"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                <div class="address-details">
                  <p v-if="address.addressLine2" class="address-line2">
                    {{ address.addressLine2 }}
                  </p>
                  <p class="address-location">
                    {{ address.city }}, {{ address.state }},
                    {{ address.country }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div> -->

        <!-- Password Change Section -->
        <div class="profile-section password-section">
          <div class="section-header">
            <h2 class="section-title">
              <span class="title-icon">🔒</span>
              تغيير كلمة المرور
            </h2>
            <div class="action-buttons">
              <button class="btn-edit" @click="togglePasswordEditMode">
                <span class="btn-icon">{{
                  editMode.password ? "❌" : "🔑"
                }}</span>
                {{ editMode.password ? "إلغاء" : "تغيير كلمة المرور" }}
              </button>
            </div>
          </div>

          <div v-if="editMode.password" class="section-content">
            <div class="password-form">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">كلمة المرور الحالية</label>
                  <input
                    v-model="passwordForm.currentPassword"
                    type="password"
                    class="form-input"
                    placeholder="أدخل كلمة المرور الحالية"
                  />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">كلمة المرور الجديدة</label>
                  <input
                    v-model="passwordForm.newPassword"
                    type="password"
                    class="form-input"
                    placeholder="أدخل كلمة المرور الجديدة"
                  />
                </div>
                <div class="form-group">
                  <label class="form-label">تأكيد كلمة المرور</label>
                  <input
                    v-model="passwordForm.confirmNewPassword"
                    type="password"
                    class="form-input"
                    placeholder="أكد كلمة المرور الجديدة"
                  />
                </div>
              </div>

              <div class="form-actions">
                <button
                  class="btn-submit-password"
                  @click="changePassword"
                  :disabled="!isPasswordFormValid || isChangingPassword"
                >
                  <span class="btn-icon">🔒</span>
                  {{ isChangingPassword ? "جاري التغيير..." : "تأكيد التغيير" }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Account Settings Section -->
        <div class="profile-section settings-section">
          <div class="section-header">
            <h2 class="section-title">
              <span class="title-icon">⚙️</span>
              إعدادات الحساب
            </h2>
          </div>

          <div class="section-content">
            <div class="settings-list">
              <div class="setting-item">
                <div class="setting-info">
                  <div class="setting-title">حالة الحساب</div>
                  <div class="setting-description">حالة نشاط حسابك الحالية</div>
                </div>
                <span
                  :class="[
                    'status-badge',
                    userProfile.isActive ? 'active' : 'inactive',
                  ]"
                >
                  {{ userProfile.isActive ? "نشط" : "غير نشط" }}
                </span>
              </div>

              <!-- <div class="setting-item">
                <div class="setting-info">
                  <div class="setting-title">رقم العميل</div>
                  <div class="setting-description">الرقم التعريفي الخاص بك</div>
                </div>
                <div class="setting-value">#{{ userProfile.id }}</div>
              </div> -->
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Address Modal -->
    <!-- <div
      v-if="isAddressModalVisible"
      class="modal-overlay"
      @click="closeAddressModal"
    >
      <div class="modal-content" @click.stop>
        <h3 class="modal-title">
          {{ isAddressEditMode ? "تعديل العنوان" : "إضافة عنوان جديد" }}
        </h3>

        <div class="modal-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">العنوان الأول *</label>
              <input
                v-model="editedAddress.addressLine1"
                type="text"
                class="form-input"
                placeholder="أدخل العنوان الأول"
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">العنوان الثاني</label>
              <input
                v-model="editedAddress.addressLine2"
                type="text"
                class="form-input"
                placeholder="أدخل العنوان الثاني (اختياري)"
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">المدينة *</label>
              <input
                v-model="editedAddress.city"
                type="text"
                class="form-input"
                placeholder="أدخل المدينة"
              />
            </div>
            <div class="form-group">
              <label class="form-label">المحافظة *</label>
              <input
                v-model="editedAddress.state"
                type="text"
                class="form-input"
                placeholder="أدخل المحافظة"
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">الدولة *</label>
              <input
                v-model="editedAddress.country"
                type="text"
                class="form-input"
                placeholder="أدخل الدولة"
              />
            </div>
          </div>

          <div
            v-if="!isAddressEditMode || !editedAddress.isPrimary"
            class="form-row"
          >
            <div class="form-group checkbox-group">
              <label class="checkbox-label">
                <input
                  v-model="editedAddress.isPrimary"
                  type="checkbox"
                  class="form-checkbox"
                />
                <span class="checkbox-text">جعل هذا العنوان الرئيسي</span>
              </label>
            </div>
          </div>
        </div>

        <div class="modal-actions">
          <button class="btn-cancel" @click="closeAddressModal">إلغاء</button>
          <button class="btn-save" @click="handleSaveAddress">
            {{ isAddressEditMode ? "حفظ التعديلات" : "إضافة العنوان" }}
          </button>
        </div>
      </div>
    </div> -->

    <!-- Toast Message -->
    <div v-if="message" :class="['message-toast', message.type]">
      {{ message.text }}
    </div>
  </div>
</template>

<script>
export default {
  name: "ProfilePage",
  data() {
    return {
      API_BASE_URL: "https://elzook.runasp.net/api/v1",
      isLoading: true,
      error: null,

      // User data
      userProfile: {},
      addresses: [],
      editedProfile: {},
      editedAddress: {},

      // Modal state
      isAddressModalVisible: false,
      isAddressEditMode: false,

      // -- تم تعديل الحالة الأولية --
      userStats: { totalOrders: 0, totalSpent: 0, totalCashback: 0 },
      editMode: {
        personal: false,
        password: false,
      },
      passwordForm: {
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      },
      isChangingPassword: false,
      message: null,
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
    sortedAddresses() {
      if (!this.addresses) return [];
      return [...this.addresses].sort((a, b) => b.isPrimary - a.isPrimary);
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
        // eslint-disable-next-line no-unused-vars
        const [profileResult, addressesResult, _] = await Promise.all([
          this.fetchUserProfile(),
          this.loadUserStats(), // استدعاء دالة الإحصائيات
        ]);

        this.userProfile = profileResult;
        this.addresses = addressesResult;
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

    async fetchAllAddresses() {
      try {
        const response = await fetch(
          `${this.API_BASE_URL}/customer-addresses/customers/${this.currentUser.customerId}/all`,
          {
            headers: { Authorization: `Bearer ${this.authToken}` },
          }
        );
        if (response.status === 404) return []; // No addresses found
        if (!response.ok) throw new Error("فشل تحميل العناوين.");
        const result = await response.json();
        if (result.isSuccess) return result.data || [];
        return [];
      } catch (error) {
        console.error("Error fetching addresses:", error);
        return [];
      }
    },

    async loadUserStats() {
      if (!this.currentUser?.customerId) return;

      const headers = { Authorization: `Bearer ${this.authToken}` };

      try {
        // استدعاء الطلبات بالتوازي لتحسين الأداء
        const [ordersResponse, walletResponse] = await Promise.all([
          fetch(
            `${this.API_BASE_URL}/orders/customer/${this.currentUser.customerId}`,
            { headers }
          ),
          fetch(`${this.API_BASE_URL}/wallets/${this.currentUser.customerId}`, {
            headers,
          }),
        ]);

        // معالجة نتيجة الطلبات
        if (ordersResponse.ok) {
          const ordersResult = await ordersResponse.json();
          if (ordersResult.isSuccess && Array.isArray(ordersResult.data)) {
            const orders = ordersResult.data;
            this.userStats.totalOrders = orders.length;
            // افتراض أن كل طلب يحتوي على `totalAmount`
            this.userStats.totalSpent = orders.reduce(
              (sum, order) => sum + (order.totalAmount || 0),
              0
            );
          }
        } else {
          console.warn("Could not fetch user orders stats.");
        }

        // معالجة نتيجة المحفظة
        if (walletResponse.ok) {
          const walletResult = await walletResponse.json();
          if (walletResult.isSuccess && walletResult.data) {
            // افتراض أن نتيجة المحفظة تحتوي على `balance`
            this.userStats.totalCashback = walletResult.data.balance || 0;
          }
        } else {
          console.warn("Could not fetch user wallet balance.");
        }
      } catch (error) {
        console.error("Error loading user stats:", error);
        // يمكنك اختيار عرض رسالة خطأ للمستخدم إذا لزم الأمر
        this.showMessage("حدث خطأ في تحميل إحصائيات الحساب", "error");
      }
    },

    // ---- ADDRESS MODAL & ACTIONS ---- //
    getEmptyAddress() {
      return {
        id: 0,
        addressLine1: "",
        addressLine2: "",
        city: "ميت غمر",
        state: "DK",
        country: "Egypt",
        isPrimary: false,
      };
    },

    openAddressModal(address = null) {
      if (address) {
        this.isAddressEditMode = true;
        this.editedAddress = JSON.parse(JSON.stringify(address));
      } else {
        this.isAddressEditMode = false;
        this.editedAddress = this.getEmptyAddress();
        // If no addresses exist, make this the primary
        if (!this.addresses || this.addresses.length === 0) {
          this.editedAddress.isPrimary = true;
        }
      }
      this.isAddressModalVisible = true;
    },

    closeAddressModal() {
      this.isAddressModalVisible = false;
      this.editedAddress = this.getEmptyAddress();
    },

    async handleSaveAddress() {
      if (
        !this.editedAddress.addressLine1 ||
        !this.editedAddress.city ||
        !this.editedAddress.state
      ) {
        this.showMessage("يرجى ملء جميع الحقول المطلوبة", "error");
        return;
      }

      try {
        const headers = {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.authToken}`,
        };
        let response;

        if (this.isAddressEditMode) {
          // UPDATE Address
          response = await fetch(
            `${this.API_BASE_URL}/customer-addresses/customers/${this.currentUser.customerId}/addresses/${this.editedAddress.id}`,
            {
              method: "PUT",
              headers,
              body: JSON.stringify(this.editedAddress),
            }
          );
        } else {
          // CREATE Address
          response = await fetch(
            `${this.API_BASE_URL}/customer-addresses/customers/${this.currentUser.customerId}`,
            {
              method: "POST",
              headers,
              body: JSON.stringify(this.editedAddress),
            }
          );
        }

        if (!response.ok) {
          const errorResult = await response.json();
          throw new Error(errorResult.message || "فشل حفظ العنوان.");
        }

        const result = await response.json();
        this.showMessage(result.message || "تم حفظ العنوان بنجاح", "success");
        this.closeAddressModal();
        this.addresses = await this.fetchAllAddresses();
      } catch (error) {
        this.showMessage(error.message, "error");
      }
    },

    async deleteAddress(addressId) {
      const addressToDelete = this.addresses.find(
        (addr) => addr.id === addressId
      );

      // Check if this is the primary address and there are other addresses
      if (addressToDelete?.isPrimary && this.addresses.length > 1) {
        if (
          !confirm(
            "هذا هو العنوان الرئيسي. سيتم تعيين عنوان آخر كعنوان رئيسي. هل تريد المتابعة؟"
          )
        ) {
          return;
        }
      } else if (!confirm("هل أنت متأكد من رغبتك في حذف هذا العنوان؟")) {
        return;
      }

      try {
        const response = await fetch(
          `${this.API_BASE_URL}/customer-addresses/customers/${this.currentUser.customerId}/addresses/${addressId}`,
          {
            method: "DELETE",
            headers: { Authorization: `Bearer ${this.authToken}` },
          }
        );

        if (!response.ok) {
          const errorResult = await response.json();
          throw new Error(errorResult.message || "فشل حذف العنوان.");
        }

        this.showMessage("تم حذف العنوان بنجاح.", "success");

        // If we deleted the primary address and there are other addresses,
        // the backend should automatically set another as primary
        this.addresses = await this.fetchAllAddresses();
      } catch (error) {
        this.showMessage(error.message, "error");
      }
    },

    async setAsPrimary(addressId) {
      try {
        const response = await fetch(
          `${this.API_BASE_URL}/customer-addresses/customers/${this.currentUser.customerId}/set-primary/${addressId}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${this.authToken}`,
            },
          }
        );

        if (!response.ok) {
          const errorResult = await response.json();
          throw new Error(errorResult.message || "فشل تعيين العنوان الرئيسي.");
        }

        const result = await response.json();
        this.showMessage(result.message, "success");
        this.addresses = await this.fetchAllAddresses();
      } catch (error) {
        this.showMessage(error.message, "error");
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
            this.showMessage("تم حفظ التغييرات بنجاح.", "success");
          } else {
            throw new Error(result.message || "فشل حفظ التغييرات.");
          }
        }
      } catch (error) {
        console.error(`Error saving ${section}:`, error);
        this.showMessage(error.message, "error");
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

        // الحل الأول: استخدام POST بدلاً من PATCH
        const response = await fetch(
          `${this.API_BASE_URL}/customers/change-password`,
          {
            method: "POST", // تغيير من PATCH إلى POST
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
        this.showMessage("تم تغيير كلمة المرور بنجاح.", "success");
      } catch (error) {
        console.error("Error changing password:", error);

        // إضافة معالجة خاصة لأخطاء CORS
        if (
          error.message.includes("CORS") ||
          error.message.includes("Failed to fetch")
        ) {
          this.showMessage(
            "مشكلة في الاتصال بالخادم. يرجى المحاولة مرة أخرى لاحقاً.",
            "error"
          );
        } else {
          this.showMessage(error.message, "error");
        }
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

    showMessage(text, type = "info") {
      this.message = { text, type };
      setTimeout(() => {
        this.message = null;
      }, 4000);
    },
  },
};
</script>

<style scoped>
/* ======================================= */
/* ============ GENERAL STYLES ============ */
/* ======================================= */
.profile-page {
  font-family: "Cairo", sans-serif;
  direction: rtl;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
  padding: 1rem;
}

.profile-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* ======================================= */
/* =========== LOADING & ERROR ============ */
/* ======================================= */
.loading-container,
.error-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}

.loading-spinner {
  margin-bottom: 1rem;
}

.spinner {
  width: 40px;
  height: 40px;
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
  color: #666;
  font-size: 1.1rem;
}

.error-card {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.error-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.retry-btn {
  background: #ad8e35;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1rem auto 0;
  transition: background-color 0.3s ease;
}

.retry-btn:hover {
  background: #9c7d2e;
}

/* ======================================= */
/* ============= PAGE HEADER ============== */
/* ======================================= */
.page-header {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  gap: 2rem;
}

.profile-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.avatar-circle {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ad8e35, #d4af37);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 25px rgba(173, 142, 53, 0.3);
}

.avatar-text {
  color: white;
  font-size: 2rem;
  font-weight: 700;
}

.avatar-status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: #27ae60;
  font-weight: 600;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #27ae60;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(39, 174, 96, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(39, 174, 96, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(39, 174, 96, 0);
  }
}

.profile-info {
  flex: 1;
}

.profile-name {
  font-size: 2rem;
  font-weight: 800;
  color: #333;
  margin: 0 0 0.25rem 0;
}

.profile-email {
  font-size: 1rem;
  color: #666;
  margin: 0 0 1.25rem 0;
}

.profile-stats {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.stat-icon {
  font-size: 1.25rem;
}

.stat-value {
  font-size: 1.1rem;
  font-weight: 700;
  color: #ad8e35;
}

.stat-label {
  font-size: 0.85rem;
  color: #666;
}

/* ======================================= */
/* =========== PROFILE SECTIONS =========== */
/* ======================================= */
.profile-sections {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.profile-section {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #f0f0f0;
  background: #fafbfc;
}

.section-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: #333;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
}

.title-icon {
  color: #ad8e35;
  font-size: 1.3rem;
}

.section-content {
  padding: 1.5rem;
}

/* ======================================= */
/* ============== BUTTONS ================ */
/* ======================================= */
.action-buttons {
  display: flex;
  gap: 0.5rem;
}

.btn-edit,
.btn-save,
.btn-cancel,
.btn-add,
.btn-add-first,
.btn-submit-password {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1rem;
  border: none;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: inherit;
}

.btn-icon {
  font-size: 0.9rem;
}

.btn-edit {
  background: #f8f4e6;
  color: #ad8e35;
  border: 1px solid #ad8e35;
}

.btn-edit:hover {
  background: #ad8e35;
  color: white;
}

.btn-save {
  background: #27ae60;
  color: white;
}

.btn-save:hover {
  background: #229954;
}

.btn-cancel {
  background: #e74c3c;
  color: white;
}

.btn-cancel:hover {
  background: #c0392b;
}

.btn-add,
.btn-add-first {
  background: #3498db;
  color: white;
}

.btn-add:hover,
.btn-add-first:hover {
  background: #2980b9;
}

.btn-submit-password {
  background: #ad8e35;
  color: white;
  width: 100%;
  padding: 0.8rem;
  font-size: 1rem;
}

.btn-submit-password:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.btn-submit-password:hover:not(:disabled) {
  background: #9c7d2e;
}

/* ======================================= */
/* ======== PERSONAL INFO SECTION ======== */
/* ======================================= */
.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.info-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #555;
}

.info-value {
  font-size: 0.95rem;
  color: #333;
  background-color: #f8f9fa;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  min-height: 20px;
  display: flex;
  align-items: center;
  border: 1px solid #e9ecef;
}

.info-value.readonly {
  background-color: #f1f3f4;
  color: #666;
}

.info-input {
  font-size: 0.95rem;
  padding: 0.75rem 1rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  transition: border-color 0.2s;
  background: white;
  font-family: inherit;
}

.info-input:focus {
  outline: none;
  border-color: #ad8e35;
}

/* ======================================= */
/* ======== ADDRESSES SECTION ============ */
/* ======================================= */
.empty-state {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.addresses-grid {
  display: grid;
  gap: 1rem;
}

.address-card {
  border: 2px solid #e9ecef;
  border-radius: 12px;
  padding: 1.25rem;
  transition: all 0.3s ease;
  background: white;
}

.address-card.is-primary {
  border-color: #ad8e35;
  background: linear-gradient(135deg, #fefdf8 0%, #f9f6ed 100%);
  box-shadow: 0 4px 15px rgba(173, 142, 53, 0.15);
}

.address-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.75rem;
}

.address-title {
  flex: 1;
}

.address-title h4 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 0.5rem 0;
}

.primary-badge {
  background: #ad8e35;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
}

.address-actions {
  display: flex;
  gap: 0.5rem;
}

.action-btn {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.action-btn.set-primary {
  background: #fff3cd;
  color: #856404;
}

.action-btn.set-primary:hover {
  background: #ffeaa7;
}

.action-btn.edit {
  background: #d1ecf1;
  color: #0c5460;
}

.action-btn.edit:hover {
  background: #bee5eb;
}

.action-btn.delete {
  background: #f8d7da;
  color: #721c24;
}

.action-btn.delete:hover:not(:disabled) {
  background: #f5c6cb;
}

.action-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.address-details {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
}

.address-line2 {
  margin: 0 0 0.25rem 0;
}

.address-location {
  margin: 0;
  font-weight: 500;
}

/* ======================================= */
/* ======== PASSWORD SECTION ============= */
/* ======================================= */
.password-form {
  max-width: 600px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #555;
}

.form-input {
  font-size: 0.95rem;
  padding: 0.75rem 1rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  transition: border-color 0.2s;
  background: white;
  font-family: inherit;
}

.form-input:focus {
  outline: none;
  border-color: #ad8e35;
}

.form-actions {
  margin-top: 1.5rem;
}

/* ======================================= */
/* ======== SETTINGS SECTION ============= */
/* ======================================= */
.settings-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.25rem;
  background: #f8f9fa;
  border-radius: 10px;
  border: 1px solid #e9ecef;
}

.setting-info {
  flex: 1;
}

.setting-title {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.25rem;
}

.setting-description {
  font-size: 0.85rem;
  color: #666;
}

.setting-value {
  font-size: 0.95rem;
  font-weight: 600;
  color: #ad8e35;
}

.status-badge {
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.8rem;
}

.status-badge.active {
  background: #d4edda;
  color: #155724;
}

.status-badge.inactive {
  background: #f8d7da;
  color: #721c24;
}

/* ======================================= */
/* ============== MODAL ================== */
/* ======================================= */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(2px);
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.modal-title {
  text-align: right;
  font-size: 1.4rem;
  font-weight: 700;
  margin: 0 0 1.5rem 0;
  color: #333;
}

.modal-form {
  margin-bottom: 2rem;
}

.checkbox-group {
  flex-direction: row !important;
  align-items: center;
  gap: 0.75rem;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.9rem;
  color: #555;
}

.form-checkbox {
  width: 18px;
  height: 18px;
  accent-color: #ad8e35;
}

.checkbox-text {
  user-select: none;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}

/* ======================================= */
/* =========== TOAST MESSAGE ============= */
/* ======================================= */
.message-toast {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  padding: 1rem 2rem;
  border-radius: 10px;
  color: white;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  z-index: 1001;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.message-toast.success {
  background: linear-gradient(135deg, #27ae60, #2ecc71);
}

.message-toast.error {
  background: linear-gradient(135deg, #e74c3c, #c0392b);
}

.message-toast.info {
  background: linear-gradient(135deg, #3498db, #2980b9);
}

/* ======================================= */
/* ============ RESPONSIVE =============== */
/* ======================================= */
@media (max-width: 768px) {
  .profile-page {
    padding: 0.5rem;
  }

  .page-header {
    flex-direction: column;
    text-align: center;
    padding: 1.5rem;
  }

  .profile-stats {
    justify-content: center;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .section-header {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }

  .action-buttons {
    justify-content: center;
  }

  .modal-content {
    margin: 1rem;
    width: calc(100% - 2rem);
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .addresses-grid {
    grid-template-columns: 1fr;
  }

  .address-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .address-actions {
    align-self: flex-end;
  }
}

@media (max-width: 480px) {
  .profile-name {
    font-size: 1.5rem;
  }

  .avatar-circle {
    width: 80px;
    height: 80px;
  }

  .avatar-text {
    font-size: 1.5rem;
  }

  .section-content {
    padding: 1rem;
  }

  .modal-content {
    padding: 1.5rem;
  }
}
</style>
