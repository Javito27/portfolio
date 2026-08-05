document.addEventListener("DOMContentLoaded", () => {
    const menu = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav-links");

    menu.addEventListener("click", (e) => {
        e.stopPropagation();
        nav.classList.toggle("active");
    });

    nav.addEventListener("click", (e) => {
        e.stopPropagation();
    });

    document.addEventListener("click", () => {
        nav.classList.remove("active");
    });

    const enlaces = nav.querySelectorAll("a");

    enlaces.forEach(enlace => {
        enlace.addEventListener("click", () => {
            nav.classList.remove("active");
        });
    });
});