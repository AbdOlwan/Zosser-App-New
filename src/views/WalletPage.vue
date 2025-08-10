<template>
  <div class="wallet-page">
    <div class="wallet-header card">
      <div class="balance-section">
        <span class="balance-label">رصيدك الحالي</span>
        <h2 class="balance-amount">{{ formatCurrency(walletData.balance) }}</h2>
      </div>
      <div class="actions-section">
        <button @click="openWithdrawModal" class="btn btn-primary">
          طلب سحب الرصيد
        </button>
      </div>
    </div>

    <div class="transactions-section card">
      <h3>سجل الحركات</h3>
      <div v-if="isLoading" class="loader">جاري تحميل البيانات...</div>
      <div
        v-else-if="
          walletData.transactions && walletData.transactions.length > 0
        "
      >
        <ul class="transactions-list">
          <li
            v-for="tx in walletData.transactions"
            :key="tx.id"
            class="transaction-item"
            :class="tx.type.toLowerCase()"
          >
            <div class="tx-info">
              <span class="tx-description">{{ tx.description }}</span>
              <span class="tx-date">{{ formatDate(tx.transactionDate) }}</span>
            </div>
            <div
              class="tx-amount"
              :class="
                tx.type.toLowerCase() === 'deposit'
                  ? 'text-success'
                  : 'text-danger'
              "
            >
              {{ tx.type.toLowerCase() === "deposit" ? "+" : "-" }}
              {{ formatCurrency(tx.amount) }}
            </div>
          </li>
        </ul>
      </div>
      <div v-else class="no-data">لا يوجد حركات مالية لعرضها حاليًا.</div>
    </div>

    <div
      v-if="showWithdrawModal"
      class="modal-overlay"
      @click.self="closeModal"
    >
      <div class="modal-content">
        <div class="modal-header">
          <h4>طلب سحب الرصيد</h4>
          <button @click="closeModal" class="close-button">&times;</button>
        </div>
        <div class="modal-body">
          <div class="available-balance">
            <strong>رصيدك المتاح للسحب:</strong>
            {{ formatCurrency(walletData.balance) }}
          </div>

          <div class="form-group">
            <label for="withdrawalAmount">المبلغ المطلوب سحبه</label>
            <input
              id="withdrawalAmount"
              type="number"
              v-model.number="withdrawalForm.amount"
              placeholder="مثال: 500"
              class="form-control"
            />
            <div v-if="formErrors.amount" class="input-error">
              {{ formErrors.amount }}
            </div>
          </div>

          <div class="form-group">
            <label for="eWalletNumber"
              >رقم المحفظة الإلكترونية (مثل فودافون كاش)</label
            >
            <input
              id="eWalletNumber"
              type="tel"
              v-model="withdrawalForm.eWalletNumber"
              placeholder="01xxxxxxxxx"
              class="form-control"
              maxlength="11"
            />
            <div v-if="formErrors.eWalletNumber" class="input-error">
              {{ formErrors.eWalletNumber }}
            </div>
          </div>

          <div class="form-group">
            <label for="whatsAppNumber"
              >رقم الواتساب (لإرسال إثبات التحويل)</label
            >
            <input
              id="whatsAppNumber"
              type="tel"
              v-model="withdrawalForm.whatsAppNumber"
              placeholder="01xxxxxxxxx"
              class="form-control"
              maxlength="11"
            />
            <div v-if="formErrors.whatsAppNumber" class="input-error">
              {{ formErrors.whatsAppNumber }}
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button @click="closeModal" class="btn btn-secondary">إلغاء</button>
          <button
            @click="submitWithdrawal"
            class="btn btn-primary"
            :disabled="isSubmitting || !isFormValid"
          >
            {{ isSubmitting ? "جاري الإرسال..." : "تأكيد الطلب" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "WalletPage",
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
      // افترض أن لديك متغير للـ API URL في مكان ما
      API_BASE_URL: "https://elzook.runasp.net/api/v1",
    };
  },
  computed: {
    currentUser() {
      // هذه الدالة تجلب بيانات المستخدم المسجل حالياً
      const userData = localStorage.getItem("userData");
      return userData ? JSON.parse(userData).currentUser : null;
    },
    isFormValid() {
      // يتحقق من صحة البيانات في كل مرة تتغير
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
        const userData = JSON.parse(localStorage.getItem("userData"));
        const response = await fetch(
          `${this.API_BASE_URL}/wallets/${this.currentUser.customerId}`,
          {
            headers: {
              Authorization: `Bearer ${userData.authToken}`,
            },
          }
        );
        const result = await response.json();
        if (result.isSuccess) {
          this.walletData = result.data;
        } else {
          console.error("Failed to fetch wallet data:", result.message);
        }
      } catch (error) {
        console.error("Error fetching wallet data:", error);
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
        return; // لا ترسل الطلب إذا كانت هناك أخطاء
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
          alert("تم تقديم طلب السحب بنجاح!");
          this.closeModal();
          await this.fetchWalletData(); // تحديث بيانات المحفظة
        } else {
          alert(`فشل: ${result.message || "حدث خطأ غير متوقع"}`);
        }
      } catch (error) {
        console.error("Error submitting withdrawal:", error);
        alert("فشل في الاتصال بالخادم.");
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
    // جلب البيانات أول ما تفتح الصفحة
    this.fetchWalletData();
  },
};
</script>

<style scoped>
/* التنسيقات العامة للصفحة */
.wallet-page {
  max-width: 800px;
  margin: 2rem auto;
  padding: 1rem;
  font-family: "Cairo", sans-serif;
  direction: rtl;
}

.card {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 1.5rem;
  margin-bottom: 2rem;
}

/* قسم الهيدر (الرصيد والزر) */
.wallet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}
.balance-label {
  color: #666;
  font-size: 1rem;
}
.balance-amount {
  color: #2c3e50;
  font-size: 2.2rem;
  margin: 0.5rem 0 0 0;
}
.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.2s ease-in-out;
}
.btn-primary {
  background-color: #3498db;
  color: white;
}
.btn-primary:hover {
  background-color: #2980b9;
}
.btn-secondary {
  background-color: #f0f0f0;
  color: #333;
}
.btn:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
}

/* قسم سجل الحركات */
.transactions-section h3 {
  margin-top: 0;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 0.5rem;
}
.transactions-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.transaction-item {
  display: flex;
  justify-content: space-between;
  padding: 1rem 0.5rem;
  border-bottom: 1px solid #f2f2f2;
}
.transaction-item:last-child {
  border-bottom: none;
}
.tx-description {
  display: block;
  font-weight: 500;
  color: #333;
}
.tx-date {
  font-size: 0.8rem;
  color: #777;
}
.tx-amount {
  font-weight: bold;
  font-size: 1.1rem;
}
.text-success {
  color: #2ecc71;
}
.text-danger {
  color: #e74c3c;
}
.no-data,
.loader {
  text-align: center;
  padding: 2rem;
  color: #777;
}

/* تنسيق المودال (النافذة المنبثقة) */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.modal-content {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding-bottom: 1rem;
  margin-bottom: 1rem;
}
.close-button {
  background: none;
  border: none;
  font-size: 1.8rem;
  cursor: pointer;
  color: #aaa;
}
.available-balance {
  background-color: #ecf0f1;
  padding: 0.75rem;
  border-radius: 5px;
  margin-bottom: 1.5rem;
  text-align: center;
}
.form-group {
  margin-bottom: 1.25rem;
}
.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}
.form-control {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-sizing: border-box;
}
.input-error {
  color: #e74c3c;
  font-size: 0.85rem;
  margin-top: 0.25rem;
}
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
  margin-top: 1.5rem;
  border-top: 1px solid #eee;
  padding-top: 1rem;
}
</style>
