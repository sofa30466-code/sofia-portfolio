
// 1. ПОЯВЛЕНИЕ РАЗДЕЛОВ ПРИ ПРОКРУТКЕ

const sections = document.querySelectorAll(".section");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.1
});

sections.forEach((section) => {
    section.classList.add("reveal");
    revealObserver.observe(section);
});


// 2. НАВИГАЦИЯ И ПОДСВЕТКА АКТИВНОГО РАЗДЕЛА

const navLinks = document.querySelectorAll(".site-header nav a");

const pageSections = [...sections];

const dots = document.querySelectorAll(".slide-dots span");

let currentSlide = 0;

function setActiveSlide(index) {
    currentSlide = index;

    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${pageSections[index].id}`
        );
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("selected", i === index);
        dot.setAttribute("aria-current", i === index ? "true" : "false");
    });
}

// Определяем текущий раздел при прокрутке

const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const index = pageSections.indexOf(entry.target);

            if (index !== -1) {
                setActiveSlide(index);
            }
        }
    });
}, {
    threshold: 0.45
});

pageSections.forEach((section) => {
    activeObserver.observe(section);
});


// 3. ПЕРЕКЛЮЧЕНИЕ РАЗДЕЛОВ ПО ТОЧКАМ

function goToSlide(index) {
    if (index < 0 || index >= pageSections.length) return;

    pageSections[index].scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    setActiveSlide(index);
}

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        goToSlide(index);
    });

    dot.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            goToSlide(index);
        }
    });
});


// 4. КНОПКА NEXT

const nextButton = document.querySelector(".slide-next");

if (nextButton) {
    nextButton.addEventListener("click", () => {
        const nextIndex = (currentSlide + 1) % pageSections.length;
        goToSlide(nextIndex);
    });
}


// 5. КНОПКА ВОЗВРАТА НАВЕРХ

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// 6. АВТОМАТИЧЕСКИЙ ГОД В FOOTER

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// 7. ДВИЖЕНИЕ ДЕКОРА ЗА КУРСОРОМ

const heroVisual = document.querySelector(".hero-visual");

if (
    heroVisual &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
    heroVisual.addEventListener("pointermove", (event) => {
        const rect = heroVisual.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        heroVisual.style.setProperty("--star-x", `${x * 18}px`);
        heroVisual.style.setProperty("--star-y", `${y * 18}px`);

        heroVisual.style.setProperty("--sphere-x", `${x * -12}px`);
        heroVisual.style.setProperty("--sphere-y", `${y * -12}px`);
    });

    heroVisual.addEventListener("pointerleave", () => {
        heroVisual.style.setProperty("--star-x", "0px");
        heroVisual.style.setProperty("--star-y", "0px");
        heroVisual.style.setProperty("--sphere-x", "0px");
        heroVisual.style.setProperty("--sphere-y", "0px");
    });
}

/* ABOUT — 3D MOUSE INTERACTION */


/* ABOUT — 3D MOUSE INTERACTION */

document.addEventListener("DOMContentLoaded", () => {

    const panel = document.querySelector(".about-text");

    if (!panel) return;

    panel.addEventListener("mousemove", (event) => {

        const rect = panel.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        // Положение блика на стекле
        panel.style.setProperty("--light-x", `${x}px`);
        panel.style.setProperty("--light-y", `${y}px`);

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 6;
        const rotateX = ((centerY - y) / centerY) * 6;

        panel.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    panel.addEventListener("mouseleave", () => {

        panel.style.transform = "";
        panel.style.setProperty("--light-x", "50%");
        panel.style.setProperty("--light-y", "50%");

    });

});


/* =================================
   SKILLS — 3D CAROUSEL INTERACTION
================================= */

document.addEventListener("DOMContentLoaded", () => {

    const stage = document.querySelector(".skills-stage");
    const slides = document.querySelectorAll(".skill-slide");
    const prevButton = document.querySelector(".skills-prev");
    const nextButton = document.querySelector(".skills-next");
    const dots = document.querySelectorAll(".skill-dot");

    if (!stage || slides.length === 0) return;

    let currentIndex = 0;
    let startX = 0;
    let isDragging = false;
    let hasMoved = false;

    function updateCarousel() {

        slides.forEach((slide, index) => {

            slide.classList.remove(
                "is-active",
                "is-prev",
                "is-next",
                "is-hidden"
            );

            if (index === currentIndex) {
                slide.classList.add("is-active");
            }
            else if (
                index === (currentIndex - 1 + slides.length) % slides.length
            ) {
                slide.classList.add("is-prev");
            }
            else if (
                index === (currentIndex + 1) % slides.length
            ) {
                slide.classList.add("is-next");
            }
            else {
                slide.classList.add("is-hidden");
            }
        });

        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentIndex);
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex =
            (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    }

    nextButton.addEventListener("click", nextSlide);
    prevButton.addEventListener("click", prevSlide);

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            currentIndex = index;
           
updateCarousel();

/* 3D НАКЛОН ЦЕНТРАЛЬНОЙ КАРТОЧКИ */

const activeCard = () =>
    document.querySelector(".skill-slide.is-active");

stage.addEventListener("pointermove", (event) => {

    if (event.pointerType === "touch") return;

    const card = activeCard();
    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 10;

    card.style.setProperty("--card-rotate-y", `${rotateY}deg`);
    card.style.setProperty("--card-rotate-x", `${rotateX}deg`);

});

stage.addEventListener("pointerleave", () => {

    const card = activeCard();
    if (!card) return;

    card.style.setProperty("--card-rotate-y", "0deg");
    card.style.setProperty("--card-rotate-x", "0deg");

});

        });
    });

    /* ПЕРЕКЛЮЧЕНИЕ ПРИ НАЖАТИИ НА БОКОВУЮ КАРТОЧКУ */

    slides.forEach((slide, index) => {
        slide.addEventListener("click", () => {

            if (hasMoved) return;

            if (slide.classList.contains("is-prev")) {
                prevSlide();
            }

            if (slide.classList.contains("is-next")) {
                nextSlide();
            }
        });
    });

    /* ПЕРЕТАСКИВАНИЕ МЫШЬЮ И ПАЛЬЦЕМ */

    stage.addEventListener("pointerdown", (event) => {
        startX = event.clientX;
        isDragging = true;
        hasMoved = false;
    });

    stage.addEventListener("pointerup", (event) => {

        if (!isDragging) return;

        const difference = event.clientX - startX;

        if (Math.abs(difference) > 50) {
            hasMoved = true;

            if (difference < 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }

        isDragging = false;

        setTimeout(() => {
            hasMoved = false;
        }, 100);
    });

    stage.addEventListener("pointercancel", () => {
        isDragging = false;
    });

    updateCarousel();

});
