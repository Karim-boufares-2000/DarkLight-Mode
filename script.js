// الحصول على مرجع لزر التبديل
const themeToggle = document.getElementById('theme-toggle');

// الحصول على مرجع لعنصر body
const body = document.body;

// مفتاح التخزين المحلي (LocalStorage Key) لتذكر اختيار المستخدم
const localStorageKey = 'theme-mode';

// ----------------------------------------------------
// 1. وظيفة تطبيق الثيم بناءً على القيمة المخزنة أو القيمة الافتراضية
// ----------------------------------------------------
function applyTheme() {
    // التحقق من القيمة المخزنة في التخزين المحلي
    const currentTheme = localStorage.getItem(localStorageKey);

    // إذا كانت القيمة المخزنة هي 'dark'، نطبق الثيم الداكن
    if (currentTheme === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.textContent = 'تبديل إلى الفاتح';
    } else {
        // إذا كانت 'light' أو لم يتم تعيينها، نطبق الثيم الفاتح (افتراضياً)
        body.classList.remove('dark-theme');
        themeToggle.textContent = 'تبديل إلى الداكن';
    }
}

// ----------------------------------------------------
// 2. وظيفة التبديل الفعلي عند الضغط على الزر
// ----------------------------------------------------
function toggleTheme() {
    // تبديل الفئة 'dark-theme' على عنصر body
    body.classList.toggle('dark-theme');

    // التحقق مما إذا كان الثيم الداكن مطبقاً الآن
    const isDark = body.classList.contains('dark-theme');

    // تحديث النص على الزر
    if (isDark) {
        themeToggle.textContent = 'تبديل إلى الفاتح';
        // حفظ اختيار المستخدم في التخزين المحلي
        localStorage.setItem(localStorageKey, 'dark');
    } else {
        themeToggle.textContent = 'تبديل إلى الداكن';
        // حفظ اختيار المستخدم في التخزين المحلي
        localStorage.setItem(localStorageKey, 'light');
    }
}

// ----------------------------------------------------
// 3. ربط الأحداث وتشغيل التطبيق
// ----------------------------------------------------

// عند تحميل الصفحة، قم بتطبيق الثيم المخزن
applyTheme();

// عند الضغط على الزر، قم بتبديل الثيم
themeToggle.addEventListener('click', toggleTheme);