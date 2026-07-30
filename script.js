// 1. نبحث عن الزر داخل الصفحة باستخدام الـ id الخاص به
let myButton = document.getElementById("loginBtn");

// 2. نخبر الموقع ماذا يفعل عندما يضغط المستخدم على الزر
myButton.onclick = function() {
    alert("مرحباً بك! تم تفعيل الجافاسكريبت بنجاح 🚀");
}
<a href="#" id="loginBtn" class="sign-in-btn">SIGN IN</a>