// لكل قسم فيه أحاديث، نفذ التنقّل الخاص فيه
document.querySelectorAll(".hadith-category").forEach(section => {
  const hadiths = section.querySelectorAll(".hadith-box");
  const prevBtn = section.querySelector(".prev");
  const nextBtn = section.querySelector(".next");
  let currentIndex = 0;

  // إظهار الحديث الحالي فقط
  function showHadith(index) {
    hadiths.forEach((hadith, i) => {
      hadith.style.display = i === index ? "block" : "none";
    });
  }

  // البداية
  showHadith(currentIndex);

  // التنقل للأمام
  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % hadiths.length;
    showHadith(currentIndex);
  });

  // التنقل للخلف
  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + hadiths.length) % hadiths.length;
    showHadith(currentIndex);
  });
});
