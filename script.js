document.addEventListener("DOMContentLoaded", function () {
    // Inisialisasi AOS dengan animasi berulang dua arah
    AOS.init({ 
        once: false,   /* Animasi berulang setiap kali di-scroll */
        mirror: true,  /* Efek berlaku saat scroll ke atas dan ke bawah */
        offset: 80,    
        duration: 800  
    });

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    // Efek menu otomatis aktif saat di-scroll
    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 250) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });
    
    // Auto tutup menu hamburger di HP setelah diklik
    const navBar = document.querySelector(".navbar-collapse");
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if(navBar.classList.contains('show')) {
                var bsCollapse = new bootstrap.Collapse(navBar);
                bsCollapse.hide();
            }
        });
    });
});