
/* =================================
   KONFIGURASI WHATSAPP
================================= */

// Ganti dengan nomor WhatsApp Ethania Attire.
// Format: 62 + nomor tanpa angka 0 di depan.
const nomorWhatsApp = "6285382920804";

function kirimWhatsApp(pesan) {
    const url = `https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank");
}

function orderProduct(namaProduk) {
    const pesan = `Halo Ethania Attire, saya tertarik untuk menyewa ${namaProduk}. Boleh saya mendapatkan informasi harga, ukuran, dan ketersediaannya? Terima kasih.`;
    kirimWhatsApp(pesan);
}

function orderGeneral() {
    const pesan = "Halo Ethania Attire, saya ingin bertanya mengenai koleksi kebaya dan informasi penyewaan. Mohon informasi lebih lanjut. Terima kasih.";
    kirimWhatsApp(pesan);
}


/* =================================
   NAVBAR MOBILE
================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const header = document.getElementById("header");

menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("show");

    const icon = menuToggle.querySelector("i");

    if (navMenu.classList.contains("show")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function() {
        navMenu.classList.remove("show");

        menuToggle.querySelector("i").classList.replace(
            "fa-xmark",
            "fa-bars"
        );
    });
});


/* =================================
   NAVBAR SCROLL
================================= */

window.addEventListener("scroll", function() {
    if (window.scrollY > 60) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


/* =================================
   NAVBAR AKTIF BERDASARKAN SECTION
================================= */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNav() {
    let current = "home";

    sections.forEach(section => {
        const top = section.offsetTop - 150;
        const bottom = top + section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNav);


/* =================================
   FILTER KOLEKSI
================================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {
    button.addEventListener("click", function() {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const filter = this.dataset.filter;

        productCards.forEach(card => {
            const category = card.dataset.category;

            if (filter === "all" || category === filter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });

    });
});


/* =================================
   GALERI LIGHTBOX
================================= */

const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxCount = document.getElementById("lightboxCount");

const galleryImages = Array.from(galleryItems).map(item => {
    return item.querySelector("img").src;
});

let currentImage = 0;

function showGalleryImage(index) {

    if (index < 0) {
        currentImage = galleryImages.length - 1;
    } else if (index >= galleryImages.length) {
        currentImage = 0;
    } else {
        currentImage = index;
    }

    lightboxImage.src = galleryImages[currentImage];

    lightboxCount.textContent =
        `${currentImage + 1} / ${galleryImages.length}`;
}

galleryItems.forEach((item, index) => {
    item.addEventListener("click", function() {

        currentImage = index;

        showGalleryImage(currentImage);

        lightbox.classList.add("show");
        document.body.classList.add("no-scroll");

    });
});

function closeLightbox() {
    lightbox.classList.remove("show");
    document.body.classList.remove("no-scroll");
}

lightboxClose.addEventListener("click", closeLightbox);

lightboxNext.addEventListener("click", function() {
    showGalleryImage(currentImage + 1);
});

lightboxPrev.addEventListener("click", function() {
    showGalleryImage(currentImage - 1);
});

lightbox.addEventListener("click", function(e) {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", function(e) {

    if (!lightbox.classList.contains("show")) return;

    if (e.key === "Escape") {
        closeLightbox();
    }

    if (e.key === "ArrowRight") {
        showGalleryImage(currentImage + 1);
    }

    if (e.key === "ArrowLeft") {
        showGalleryImage(currentImage - 1);
    }

});


/* =================================
   TESTIMONI OTOMATIS
================================= */

const testimonialSlides = document.querySelectorAll(".testimonial-slide");
const testimonialDots = document.getElementById("testimonialDots");

const testiPrev = document.getElementById("testiPrev");
const testiNext = document.getElementById("testiNext");

let currentTestimonial = 0;
let testimonialTimer;

testimonialSlides.forEach((slide, index) => {

    const dot = document.createElement("span");

    dot.addEventListener("click", function() {
        showTestimonial(index);
        restartTestimonial();
    });

    testimonialDots.appendChild(dot);

});

const dots = testimonialDots.querySelectorAll("span");

function showTestimonial(index) {

    if (index >= testimonialSlides.length) {
        currentTestimonial = 0;
    } else if (index < 0) {
        currentTestimonial = testimonialSlides.length - 1;
    } else {
        currentTestimonial = index;
    }

    testimonialSlides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    testimonialSlides[currentTestimonial].classList.add("active");
    dots[currentTestimonial].classList.add("active");
}

function nextTestimonial() {
    showTestimonial(currentTestimonial + 1);
}

function prevTestimonial() {
    showTestimonial(currentTestimonial - 1);
}

function restartTestimonial() {
    clearInterval(testimonialTimer);

    testimonialTimer = setInterval(nextTestimonial, 5000);
}

testiNext.addEventListener("click", function() {
    nextTestimonial();
    restartTestimonial();
});

testiPrev.addEventListener("click", function() {
    prevTestimonial();
    restartTestimonial();
});

showTestimonial(0);
restartTestimonial();


/* =================================
   ANIMASI SAAT SCROLL
================================= */

const revealElements = document.querySelectorAll(
    ".section-heading, .about-visual, .about-content, .product-card, .feature-card, .step-card, .gallery-item, .testimonial-box, .opening-box, .location-grid"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* =================================
   TAHUN OTOMATIS FOOTER
================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
