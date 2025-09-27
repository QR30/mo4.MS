window.onload = function () {
  const savedMode = localStorage.getItem('theme');
  const toggleBtn = document.querySelector('.mode-toggle');

  if (savedMode === 'dark') {
    document.body.classList.add('dark-mode');
    toggleBtn.textContent = '☀️';  // أيقونة الشمس للوضع الليلي
  } else {
    document.body.classList.add('light-mode');
    toggleBtn.textContent = '🌙';  // أيقونة القمر للوضع النهاري
  }
};

function toggleMode() {
  const body = document.body;
  const toggleBtn = document.querySelector('.mode-toggle');
  const isDark = body.classList.toggle('dark-mode');
  body.classList.toggle('light-mode', !isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  toggleBtn.textContent = isDark ? '☀️' : '🌙';
}


const bubblesContainer = document.querySelector('.bubbles');
const bubbleCount = 20; // عدد الفقاعات اللي تبيها

for (let i = 0; i < bubbleCount; i++) {
  const bubble = document.createElement('div');
  bubble.classList.add('bubble');
  
  // تحديد موقع عشوائي أفقي (من 0% إلى 100%)
  bubble.style.left = Math.random() * 100 + '%';
  
  // تأخير عشوائي في الحركة بين 0 و 12 ثانية (مطابق للـ animation-duration)
  bubble.style.setProperty('--delay', Math.random() * 12 + 's');
  
  // حجم عشوائي بين 10 و 30 بيكسل (تقدر تعدل حسب رغبتك)
  const size = 10 + Math.random() * 20;
  bubble.style.width = size + 'px';
  bubble.style.height = size + 'px';
  
  bubblesContainer.appendChild(bubble);
}



  function toggleMode() {
    const body = document.body;
    const logo = document.getElementById("site-logo");
    body.classList.toggle("dark-mode");
    body.classList.toggle("light-mode");

    // تبديل الشعار
    if (body.classList.contains("light-mode")) {
      logo.src = "Images/٨.png";
    } else {
      logo.src = "Images/mo4.png";
    }
  }

  // عند تحميل الصفحة تأكد من الشعار المناسب حسب الوضع المبدئي
  document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const logo = document.getElementById("site-logo");
    if (body.classList.contains("light-mode")) {
      logo.src = "Images/٨.png";
    } else {
      logo.src = "Images/mo4.png";
    }
  });
