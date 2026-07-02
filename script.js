// ==============================
// TACOS 420
// ==============================


// NAVBAR AL HACER SCROLL

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "rgba(8,8,8,.92)";
        navbar.style.backdropFilter = "blur(15px)";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.35)";

    } else {

        navbar.style.background = "transparent";
        navbar.style.backdropFilter = "none";
        navbar.style.boxShadow = "none";

    }

});



// ANIMACIONES AL HACER SCROLL

const elementos = document.querySelectorAll(
    ".card, .menu-placeholder, .sucursal-card, .contacto-card"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

elementos.forEach((elemento) => {

    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(60px)";
    elemento.style.transition = ".8s ease";

    observer.observe(elemento);

});



// APARICIÓN DEL HERO

window.addEventListener("load", () => {

    const hero = document.querySelector(".hero-content");

    hero.style.opacity = "0";
    hero.style.transform = "translateY(40px)";

    setTimeout(() => {

        hero.style.transition = "1.2s";
        hero.style.opacity = "1";
        hero.style.transform = "translateY(0)";

    }, 300);

});



// SCROLL SUAVE

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

    anchor.addEventListener("click", function (e) {

        const destino = document.querySelector(this.getAttribute("href"));

        if (destino) {

            e.preventDefault();

            destino.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});



// EFECTO EN BOTONES

const botones = document.querySelectorAll(".btn");

botones.forEach((boton) => {

    boton.addEventListener("mouseenter", () => {

        boton.style.transform = "translateY(-5px) scale(1.03)";

    });

    boton.addEventListener("mouseleave", () => {

        boton.style.transform = "translateY(0) scale(1)";

    });

});