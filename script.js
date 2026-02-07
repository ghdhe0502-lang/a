let currentLang = 'en';
let baseBalance = 1.00;

const translations = {
    en: {
        logTitle: "Member Login", empty: "Fields cannot be empty!",
        badEmail: "Must be a valid @gmail.com address", shortPass: "Password too short (min 6)",
        balLabel: "Available Balance", welcome: "Welcome back! +$0.50 Bonus added.",
        wError: "Minimum threshold ($10.00) not reached.", lang: "العربية"
    },
    ar: {
        logTitle: "تسجيل دخول الأعضاء", empty: "لا يمكن ترك الحقول فارغة!",
        badEmail: "يجب إدخال بريد جيميل صحيح", shortPass: "كلمة المرور قصيرة (6 أحرف+)",
        balLabel: "الرصيد المتاح", welcome: "مرحباً بعودتك! تم إضافة 0.50$ بونص ولاء.",
        wError: "لم يتم الوصول للحد الأدنى (10.00$).", lang: "English"
    }
};

// العداد المعدل ليظهر المئات فقط
function updateUsersCount() {
    let count = Math.floor(Math.random() * (950 - 420) + 420); // رقم بين 420 و 950
    document.getElementById('userCount').innerText = count;
}
setInterval(updateUsersCount, 5000);

// إشعارات السحب
const users = ["010****23", "011****92", "Amir_G**", "User_92x", "012****11"];
function showToast() {
    const toast = document.getElementById('payoutToast');
    document.getElementById('toastUser').innerText = "User " + users[Math.floor(Math.random() * users.length)];
    document.getElementById('toastAmount').innerText = "Withdrew $" + (Math.random() * 20 + 10).toFixed(2);
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
}
setInterval(showToast, 18000);

function validateAndStart() {
    const email = document.getElementById('userEmail').value.trim().toLowerCase();
    const pass = document.getElementById('userPass').value.trim();
    const errBox = document.getElementById('authError');

    if (!email || !pass) {
        errBox.innerText = translations[currentLang].empty;
        errBox.style.display = "block"; return;
    }
    if (!email.includes("@gmail.com")) {
        errBox.innerText = translations[currentLang].badEmail;
        errBox.style.display = "block"; return;
    }
    if (pass.length < 6) {
        errBox.innerText = translations[currentLang].shortPass;
        errBox.style.display = "block"; return;
    }

    // مكافأة العودة
    if (localStorage.getItem('savedEmail') === email) {
        baseBalance = 1.50;
        alert(translations[currentLang].welcome);
    }
    localStorage.setItem('savedEmail', email);

    document.getElementById('authPage').style.display = 'none';
    document.getElementById('mainApp').style.display = 'block';
    document.getElementById('balanceVal').innerText = "$" + baseBalance.toFixed(2);
    document.getElementById('welcomeUser').innerText = email.split('@')[0];
}

function switchTab(name, btn) {
    document.getElementById('tasksTab').style.display = name === 'tasks' ? 'block' : 'none';
    document.getElementById('withdrawTab').style.display = name === 'withdraw' ? 'block' : 'none';
    document.querySelectorAll('.t-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

function triggerWithdrawError() {
    document.getElementById('wError').style.display = 'block';
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('langName').innerText = translations[currentLang].lang;
}

function toggleTheme() { document.body.classList.toggle('light-mode'); }