  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    item.addEventListener('click', () => {
      // إغلاق البقية
      faqItems.forEach(i => {
        if (i !== item) i.classList.remove('active');
      });
      // فتح الحالي
      item.classList.toggle('active');
    });
  });