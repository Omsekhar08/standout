/* =====================================================
   MOBILE MENU
===================================================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}


/* =====================================================
   CLOSE MOBILE MENU AFTER CLICK
===================================================== */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(".reveal");

const observer =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                }

            });

        },

        {
            threshold: 0.12
        }

    );

revealElements.forEach(element => {

    observer.observe(element);

});


/* =====================================================
   QUESTION WALL
===================================================== */

const questions =
    document.querySelectorAll(".question");

questions.forEach(question => {

    question.addEventListener("click", () => {

        questions.forEach(item => {

            if (item !== question) {

                item.classList.remove("active");

            }

        });

        question.classList.toggle("active");

    });

});


/* =====================================================
   FAQ
===================================================== */

const faqItems =
    document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const button =
        item.querySelector(".faq-question");

    button.addEventListener("click", () => {

        faqItems.forEach(other => {

            if (other !== item) {

                other.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});


/* =====================================================
   HERO MOUSE MOVEMENT
===================================================== */




/* =====================================================
   JOURNEY SCROLL EFFECT
===================================================== */

const journeyDays =
    document.querySelectorAll(".journey-day");

const journeyObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("journey-visible");

                }

            });

        },

        {
            threshold: .2
        }

    );

journeyDays.forEach(day => {

    journeyObserver.observe(day);

});


/* =====================================================
   NAVBAR SHADOW ON SCROLL
===================================================== */

const navbar =
    document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        navbar.style.boxShadow =
            "0 5px 25px rgba(0,0,0,.06)";

    } else {

        navbar.style.boxShadow =
            "none";

    }

});


/* =====================================================
   SMOOTH CTA BUTTON
===================================================== */

document.querySelectorAll('a[href="#register"]').forEach(button => {

    button.addEventListener("click", (e) => {

        const target =
            document.querySelector("#register");

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});




const testimonialSwiper = new Swiper(".testimonialSwiper", {

    spaceBetween: 20,

    loop: true,
    autoHeight: true,

    autoplay: {
        delay: 4500,
        disableOnInteraction: false,
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    breakpoints: {

        // Mobile
        0: {
            slidesPerView: 1,
            spaceBetween: 15
        },

        // Tablet
        576: {
            slidesPerView: 1,
            spaceBetween: 20
        },

        // Laptop / Desktop
        992: {
            slidesPerView: 1,
            spaceBetween: 25
        }

    },

    effect: "slide"

});