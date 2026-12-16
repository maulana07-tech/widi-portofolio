
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Membuka dan menutup menu navigasi
menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Menutup menu setelah link diklik
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

console.log("Website Portfolio Widi berhasil dijalankan!");
