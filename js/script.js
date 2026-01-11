
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(e){
        e.preventDefault();
        const formMsg = document.getElementById("formMsg");
        if (formMsg) formMsg.classList.remove("d-none");
        this.reset();
    });
}


/* ================= ACTIVE NAVBAR ================= */
document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll(".nav-link");
    const currentPage = window.location.href;

    links.forEach(link => {
        if (link.href === currentPage) {
            link.classList.add("active");
        }
    });
});

/* ================= SCROLL ANIMATION ================= */
document.addEventListener("DOMContentLoaded", () => {
    const fades = document.querySelectorAll(".fade");
    const handleFades = () => {
        fades.forEach(section => {
            if (section.getBoundingClientRect().top < window.innerHeight - 100) {
                section.classList.add("show");
            }
        });
    };

    window.addEventListener("scroll", handleFades);
    // Run once on load to show elements already in view
    handleFades();
});

/* ================= DARK MODE ================= */
document.addEventListener("DOMContentLoaded", () => {
    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
        themeBtn.onclick = () => {
            document.body.classList.toggle("dark");
        };
    }
});

/* ================= EVENT FILTERING ================= */

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".filter").forEach(btn => {
        btn.addEventListener("click", () => {
            const type = btn.dataset.type;
            document.querySelectorAll(".event").forEach(card => {
                card.style.display = (type === "all" || card.classList.contains(type)) ? "block" : "none";
            });
        });
    });

    // Simple image slider for gallery
    const slider = document.querySelector('.slider');
    if (slider) {
        const slidesContainer = slider.querySelector('.slides');
        const slides = Array.from(slidesContainer.querySelectorAll('.slide'));
        const prevBtn = slider.querySelector('.prev');
        const nextBtn = slider.querySelector('.next');
        const indicators = slider.querySelector('.indicators');
        let current = 0;
        let autoplayInterval = null;
        const AUTO_DELAY = 4000;

        const goTo = (n) => {
            current = (n + slides.length) % slides.length;
            slidesContainer.style.transform = `translateX(-${current * 100}%)`;
            // update dots
            indicators.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
        };

        // build indicators
        slides.forEach((s, i) => {
            const dot = document.createElement('button');
            dot.className = 'dot';
            dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
            dot.addEventListener('click', () => goTo(i));
            indicators.appendChild(dot);
        });

        if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

        const startAutoplay = () => {
            stopAutoplay();
            autoplayInterval = setInterval(() => goTo(current + 1), AUTO_DELAY);
        };
        const stopAutoplay = () => { if (autoplayInterval) { clearInterval(autoplayInterval); autoplayInterval = null; } };

        slider.addEventListener('mouseenter', stopAutoplay);
        slider.addEventListener('mouseleave', startAutoplay);

        // keyboard support
        slider.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') goTo(current - 1);
            if (e.key === 'ArrowRight') goTo(current + 1);
        });

        // init
        goTo(0);
        startAutoplay();
    }
});
