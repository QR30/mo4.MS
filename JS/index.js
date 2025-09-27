function animateText(selector) {
  const el = document.querySelector(selector);
  const text = el.innerText;
  const words = text.split(" ");
  el.innerHTML = ""; // تفريغ المحتوى

  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.textContent = word + " ";
    span.style.animationDelay = `${index * 0.15}s`;
    el.appendChild(span);
  });

  el.classList.add("animated-text");
}

// عند تحميل الصفحة شغّل الأنيميشن
document.addEventListener("DOMContentLoaded", () => {
  animateText(".main-title");
  animateText(".main-subtitle");
});