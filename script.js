document.addEventListener("DOMContentLoaded", function () {
  /**
   * Logika untuk Menu Mobile (Hamburger)
   */
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      // Toggle class 'active' untuk menampilkan/menyembunyikan menu
      navLinks.classList.toggle("active");

      // Mengubah ikon (opsional: dari 'menu' ke 'close' dan sebaliknya)
      const icon = menuToggle.querySelector(".material-icons-outlined");
      if (navLinks.classList.contains("active")) {
        icon.textContent = "close";
      } else {
        icon.textContent = "menu";
      }
    });
  }
});
