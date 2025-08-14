import router from "@/router"; // <-- هذا السطر يبحث عن الراوتر من بداية مجلد src
// دالة لتسجيل الخروج بشكل مركزي
const logoutUser = () => {
  localStorage.removeItem("userData");
  sessionStorage.removeItem("userData");
  window.dispatchEvent(new CustomEvent("userStateChanged")); // لإعلام باقي المكونات
  router.push({ path: "/login", query: { session: "expired" } }); // توجيه لصفحة الدخول مع رسالة
};

// الدالة الرئيسية للتعامل مع طلبات الـ API
export const apiFetch = async (endpoint, options = {}) => {
  const API_BASE_URL = "https://elzook.runasp.net/api/v1";
  const userData = JSON.parse(
    localStorage.getItem("userData") ||
      sessionStorage.getItem("userData") ||
      "{}"
  );

  // إعداد الهيدرز الافتراضية
  const headers = {
    "Content-Type": "application/json",
    ...options.headers, // دمج أي هيدرز إضافية من الخيارات
  };

  // إضافة رمز المصادقة إذا كان موجوداً
  if (userData.authToken) {
    headers["Authorization"] = `Bearer ${userData.authToken}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    // -- الجزء الأهم: معالجة الأخطاء --

    // إذا كان الرمز غير صالح أو منتهي الصلاحية
    if (response.status === 401) {
      console.error("Authentication error: Token is invalid or expired.");
      logoutUser(); // قم بتسجيل الخروج تلقائياً
      // إيقاف التنفيذ ومنع الكود اللاحق من العمل
      return Promise.reject(new Error("Unauthorized"));
    }

    const result = await response.json();

    if (!response.ok) {
      // رمي خطأ يحتوي على الرسالة من الخادم إذا كانت موجودة
      throw new Error(
        result.message || `HTTP error! status: ${response.status}`
      );
    }

    return result; // إرجاع النتيجة في حالة النجاح
  } catch (error) {
    console.error(`API Fetch Error (${endpoint}):`, error);
    // إعادة رمي الخطأ ليتم التعامل معه في المكون الذي استدعى الدالة
    throw error;
  }
};
