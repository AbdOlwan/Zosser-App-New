<template>
  <v-container fluid class="wallet-page pa-4">
    <v-row justify="center">
      <v-col cols="12" md="11" lg="10" xl="8">
        <v-card
          class="wallet-header-card mb-6"
          elevation="4"
          rounded="lg"
          color="surface"
        >
          <v-card-text class="pa-6">
            <v-row align="center" justify="space-between">
              <v-col cols="12" sm="8" md="6">
                <div class="balance-section">
                  <v-chip
                    color="primary"
                    variant="tonal"
                    size="small"
                    class="mb-3"
                  >
                    <v-icon start icon="mdi-wallet"></v-icon>
                    رصيدك الحالي
                  </v-chip>
                  <h2 class="balance-amount text-h3 font-weight-bold">
                    {{ formatCurrency(walletData.balance) }}
                  </h2>
                </div>
              </v-col>
              <v-col cols="12" sm="4" md="6" class="text-left">
                <v-btn
                  @click="openWithdrawModal"
                  color="accent"
                  size="large"
                  variant="elevated"
                  rounded="lg"
                  class="withdraw-btn"
                  :block="$vuetify.display.smAndDown"
                >
                  <v-icon start icon="mdi-cash-minus"></v-icon>
                  طلب سحب الرصيد
                </v-btn>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>

        <v-card elevation="4" rounded="lg" color="surface">
          <v-card-title class="pa-6 pb-4">
            <v-icon icon="mdi-history" class="me-3 text-accent"></v-icon>
            سجل الحركات
          </v-card-title>

          <v-divider></v-divider>

          <v-card-text class="pa-0">
            <div v-if="isLoading" class="text-center pa-8">
              <v-progress-circular
                indeterminate
                color="accent"
                size="64"
                width="4"
              ></v-progress-circular>
              <p class="mt-4 text-body-1">جاري تحميل البيانات...</p>
            </div>

            <v-list
              v-else-if="
                walletData.transactions && walletData.transactions.length > 0
              "
              class="pa-0"
            >
              <template
                v-for="(tx, index) in walletData.transactions"
                :key="tx.id"
              >
                <v-list-item class="px-6 py-4">
                  <template v-slot:prepend>
                    <v-avatar
                      :color="
                        tx.type.toLowerCase() === 'deposit'
                          ? 'success'
                          : 'error'
                      "
                      variant="tonal"
                      size="40"
                    >
                      <v-icon
                        :icon="
                          tx.type.toLowerCase() === 'deposit'
                            ? 'mdi-plus'
                            : 'mdi-minus'
                        "
                      ></v-icon>
                    </v-avatar>
                  </template>

                  <v-list-item-title class="font-weight-medium text-body-1">
                    {{ tx.description }}
                  </v-list-item-title>

                  <v-list-item-subtitle class="mt-1">
                    <v-icon
                      icon="mdi-clock-outline"
                      size="small"
                      class="me-1"
                    ></v-icon>
                    {{ formatDate(tx.transactionDate) }}
                  </v-list-item-subtitle>

                  <template v-slot:append>
                    <v-chip
                      :color="
                        tx.type.toLowerCase() === 'deposit'
                          ? 'success'
                          : 'error'
                      "
                      variant="tonal"
                      size="small"
                    >
                      {{ tx.type.toLowerCase() === "deposit" ? "+" : "-" }}
                      {{ formatCurrency(tx.amount) }}
                    </v-chip>
                  </template>
                </v-list-item>

                <v-divider
                  v-if="index < walletData.transactions.length - 1"
                  class="mx-6"
                ></v-divider>
              </template>
            </v-list>

            <div v-else class="text-center pa-8">
              <v-icon
                icon="mdi-file-document-outline"
                size="64"
                color="grey-lighten-1"
                class="mb-4"
              ></v-icon>
              <p class="text-body-1 text-medium-emphasis">
                لا يوجد حركات مالية لعرضها حالياً.
              </p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-dialog
      v-model="showWithdrawModal"
      max-width="500"
      persistent
      class="withdrawal-dialog"
    >
      <v-card rounded="lg" elevation="8">
        <v-card-title class="pa-6 pb-4">
          <div class="d-flex align-center justify-space-between w-100">
            <div class="d-flex align-center">
              <v-icon icon="mdi-cash-minus" class="me-3 text-accent"></v-icon>
              <span class="text-h6">طلب سحب الرصيد</span>
            </div>
            <v-btn
              @click="closeModal"
              icon="mdi-close"
              variant="text"
              size="small"
              color="grey"
            ></v-btn>
          </div>
        </v-card-title>

        <v-divider></v-divider>

        <v-card-text class="pa-6">
          <v-alert
            type="info"
            variant="tonal"
            rounded="lg"
            class="mb-6"
            border="start"
          >
            <div class="d-flex align-center">
              <v-icon icon="mdi-information" class="me-2"></v-icon>
              <div>
                <strong>رصيدك المتاح للسحب:</strong>
                <span class="text-h6 font-weight-bold text-accent ms-2">
                  {{ formatCurrency(walletData.balance) }}
                </span>
              </div>
            </div>
          </v-alert>

          <v-form @submit.prevent="submitWithdrawal">
            <v-text-field
              v-model.number="withdrawalForm.amount"
              label="المبلغ المطلوب سحبه"
              placeholder="مثال: 500"
              type="number"
              variant="outlined"
              color="accent"
              class="mb-4"
              :error-messages="formErrors.amount"
              prepend-inner-icon="mdi-cash"
              suffix="جنيه"
              clearable
            ></v-text-field>

            <v-text-field
              v-model="withdrawalForm.eWalletNumber"
              label="رقم المحفظة الإلكترونية (مثل فودافون كاش)"
              placeholder="01xxxxxxxxx"
              type="tel"
              variant="outlined"
              color="accent"
              class="mb-4"
              :error-messages="formErrors.eWalletNumber"
              prepend-inner-icon="mdi-cellphone"
              maxlength="11"
              clearable
            ></v-text-field>

            <v-text-field
              v-model="withdrawalForm.whatsAppNumber"
              label="رقم الواتساب (لإرسال إثبات التحويل)"
              placeholder="01xxxxxxxxx"
              type="tel"
              variant="outlined"
              color="accent"
              class="mb-4"
              :error-messages="formErrors.whatsAppNumber"
              prepend-inner-icon="mdi-whatsapp"
              maxlength="11"
              clearable
            ></v-text-field>
          </v-form>
        </v-card-text>

        <v-divider></v-divider>

        <v-card-actions class="pa-6 pt-4">
          <v-spacer></v-spacer>
          <v-btn
            @click="closeModal"
            variant="outlined"
            color="grey"
            class="me-3"
            :disabled="isSubmitting"
          >
            إلغاء
          </v-btn>
          <v-btn
            @click="submitWithdrawal"
            color="accent"
            variant="elevated"
            :loading="isSubmitting"
            :disabled="!isFormValid"
          >
            {{ isSubmitting ? "جاري الإرسال..." : "تأكيد الطلب" }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
import { apiFetch } from "@/service/api.js";

export default {
  name: "WalletPage",
  inject: ["showNotification"],

  data() {
    return {
      isLoading: true,
      walletData: {
        balance: 0,
        transactions: [],
      },
      showWithdrawModal: false,
      isSubmitting: false,
      withdrawalForm: {
        amount: null,
        eWalletNumber: "",
        whatsAppNumber: "",
      },
      formErrors: {},
      API_BASE_URL: "https://elzook.runasp.net/api/v1",
    };
  },

  computed: {
    currentUser() {
      const userData = localStorage.getItem("userData");
      return userData ? JSON.parse(userData).currentUser : null;
    },

    isFormValid() {
      this.validateForm();
      return Object.keys(this.formErrors).length === 0;
    },
  },

  methods: {
    // ---- دوال جلب البيانات من السيرفر ----
    async fetchWalletData() {
      if (!this.currentUser) return;

      this.isLoading = true;
      try {
        const result = await apiFetch(
          `/wallets/${this.currentUser.customerId}`
        );
        if (result.isSuccess) {
          this.walletData = result.data;
        } else {
          console.error("Failed to fetch wallet data:", result.message);
          this.showNotification("فشل في تحميل بيانات المحفظة", "error");
        }
      } catch (error) {
        if (error.message !== "Unauthorized") {
          console.error("Error fetching wallet data:", error);
          this.showNotification("خطأ في الاتصال بالخادم", "error");
        }
      } finally {
        this.isLoading = false;
      }
    },

    // ---- دوال التحكم في المودال ----
    openWithdrawModal() {
      this.showWithdrawModal = true;
    },

    closeModal() {
      this.showWithdrawModal = false;
      // إعادة تعيين الحقول والأخطاء عند الإغلاق
      this.withdrawalForm = {
        amount: null,
        eWalletNumber: "",
        whatsAppNumber: "",
      };
      this.formErrors = {};
    },

    // ---- دوال التعامل مع طلب السحب ----
    validateForm() {
      const errors = {};
      const egyptianPhoneRegex = /^01[0125][0-9]{8}$/;

      // التحقق من المبلغ
      if (!this.withdrawalForm.amount) {
        errors.amount = "الرجاء إدخال المبلغ.";
      } else if (this.withdrawalForm.amount <= 0) {
        errors.amount = "المبلغ يجب أن يكون أكبر من صفر.";
      } else if (this.withdrawalForm.amount > this.walletData.balance) {
        errors.amount = "المبلغ المطلوب أكبر من رصيدك المتاح.";
      }

      // التحقق من رقم المحفظة
      if (!this.withdrawalForm.eWalletNumber) {
        errors.eWalletNumber = "الرجاء إدخال رقم المحفظة.";
      } else if (!egyptianPhoneRegex.test(this.withdrawalForm.eWalletNumber)) {
        errors.eWalletNumber = "صيغة الرقم غير صحيحة (مطلوب 11 رقم).";
      }

      // التحقق من رقم الواتساب
      if (!this.withdrawalForm.whatsAppNumber) {
        errors.whatsAppNumber = "الرجاء إدخال رقم الواتساب.";
      } else if (!egyptianPhoneRegex.test(this.withdrawalForm.whatsAppNumber)) {
        errors.whatsAppNumber = "صيغة الرقم غير صحيحة (مطلوب 11 رقم).";
      }

      this.formErrors = errors;
    },

    async submitWithdrawal() {
      this.validateForm();
      if (Object.keys(this.formErrors).length > 0) {
        return;
      }

      this.isSubmitting = true;
      try {
        const userData = JSON.parse(localStorage.getItem("userData"));
        const response = await fetch(
          `${this.API_BASE_URL}/wallets/withdrawals`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${userData.authToken}`,
            },
            body: JSON.stringify({
              amount: this.withdrawalForm.amount,
              eWalletNumber: this.withdrawalForm.eWalletNumber,
              whatsAppNumber: this.withdrawalForm.whatsAppNumber,
            }),
          }
        );

        const result = await response.json();
        if (response.ok && result.isSuccess) {
          this.showNotification("تم تقديم طلب السحب بنجاح!", "success");
          this.closeModal();
          await this.fetchWalletData();
        } else {
          this.showNotification(
            `فشل: ${result.message || "حدث خطأ غير متوقع"}`,
            "error"
          );
        }
      } catch (error) {
        console.error("Error submitting withdrawal:", error);
        this.showNotification("فشل في الاتصال بالخادم", "error");
      } finally {
        this.isSubmitting = false;
      }
    },

    // ---- دوال مساعدة للتنسيق ----
    formatCurrency(value) {
      if (typeof value !== "number") return "0.00 جنيه";
      return value.toFixed(2) + " جنيه";
    },

    formatDate(dateString) {
      const options = {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      };
      return new Date(dateString).toLocaleDateString("ar-EG", options);
    },
  },

  created() {
    this.fetchWalletData();
  },
};
</script>

<style scoped>
.wallet-page {
  min-height: calc(100vh - 160px);
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.wallet-header-card {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  border: 1px solid rgba(173, 142, 53, 0.1);
}

.balance-section {
  text-align: center;
}

.balance-amount {
  color: #ad8e35 !important;
  text-shadow: 0 2px 4px rgba(173, 142, 53, 0.1);
}

.withdraw-btn {
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 12px rgba(173, 142, 53, 0.3);
}

.withdraw-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(173, 142, 53, 0.4);
}

/* Responsive adjustments */
@media (max-width: 960px) {
  .balance-section {
    text-align: center;
    margin-bottom: 1rem;
  }
}

@media (max-width: 600px) {
  .wallet-page {
    padding: 0.5rem;
  }

  .balance-amount {
    font-size: 1.8rem !important;
  }

  .v-card-text {
    padding: 1rem !important;
  }
}

/* Custom scrollbar for transactions */
.v-list {
  max-height: 400px;
  overflow-y: auto;
}

.v-list::-webkit-scrollbar {
  width: 6px;
}

.v-list::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.v-list::-webkit-scrollbar-thumb {
  background: #ad8e35;
  border-radius: 3px;
}

.v-list::-webkit-scrollbar-thumb:hover {
  background: #8b7129;
}

/* Enhanced modal styling */
.withdrawal-dialog .v-dialog {
  margin: 1rem;
}

/* Improved form styling */
.v-text-field .v-field {
  border-radius: 12px;
}

.v-text-field--focused .v-field {
  box-shadow: 0 0 0 2px rgba(173, 142, 53, 0.2);
}

/* Loading animation enhancement */
.v-progress-circular {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

/* List item hover effect */
.v-list-item {
  transition: all 0.2s ease;
}

.v-list-item:hover {
  background-color: rgba(173, 142, 53, 0.05);
}

/* Enhanced chip styling */
.v-chip {
  font-weight: 600;
}

/* Alert styling */
.v-alert {
  border-left-width: 4px !important;
}
</style>
