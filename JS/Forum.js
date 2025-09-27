// 🔍 البحث في المواضيع
document.getElementById("searchInput").addEventListener("input", function () {
  const searchTerm = this.value.toLowerCase();
  const posts = document.querySelectorAll(".forum-post");

  posts.forEach(post => {
    const title = post.dataset.title.toLowerCase();
    post.style.display = title.includes(searchTerm) ? "block" : "none";
  });
});

// ⬆️ زر العودة لأعلى
const scrollBtn = document.getElementById("scrollTopBtn");

window.onscroll = function () {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
};

scrollBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};



document.querySelectorAll(".like-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const countSpan = this.nextElementSibling;
    let current = parseInt(countSpan.textContent);
    countSpan.textContent = current + 1;
  });
});

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function filterPosts() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  document.querySelectorAll(".forum-post").forEach(post => {
    const title = post.dataset.title?.toLowerCase() || "";
    const category = post.dataset.category || "";

    const matchesSearch = title.includes(searchTerm);
    const matchesCategory = selectedCategory === "" || selectedCategory === category;

    post.style.display = matchesSearch && matchesCategory ? "block" : "none";
  });
}

searchInput.addEventListener("input", filterPosts);
categoryFilter.addEventListener("change", filterPosts);




document.querySelectorAll(".like-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const countSpan = this.querySelector(".like-count");
    let current = parseInt(countSpan.textContent);

    if (this.classList.contains("liked")) {
      // تم إلغاء الإعجاب
      countSpan.textContent = current - 1;
      this.classList.remove("liked");
    } else {
      // تم الإعجاب
      countSpan.textContent = current + 1;
      this.classList.add("liked");
    }
  });
});
