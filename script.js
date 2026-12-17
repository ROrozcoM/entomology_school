document.documentElement.classList.add("js");

// ---------- Menú móvil ----------
const cabecera = document.getElementById("cabecera");
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

function cerrarMenu() {
    cabecera.classList.remove("abierta");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Abrir menú");
}

menuBtn.addEventListener("click", () => {
    const abierto = cabecera.classList.toggle("abierta");
    menuBtn.setAttribute("aria-expanded", String(abierto));
    menuBtn.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) cerrarMenu();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarMenu();
});

document.addEventListener("click", (e) => {
    if (cabecera.classList.contains("abierta") && !cabecera.contains(e.target)) cerrarMenu();
});

// ---------- Cabecera con fondo al hacer scroll ----------
function actualizarCabecera() {
    cabecera.classList.toggle("con-fondo", window.scrollY > 40);
}
window.addEventListener("scroll", actualizarCabecera, { passive: true });
actualizarCabecera();

// ---------- Número de colegiado automático (los fundadores son 001-003) ----------
document.querySelectorAll("#lista-colegiados .carnet").forEach((carnet, i) => {
    const num = carnet.querySelector(".carnet__num");
    if (num && !num.textContent.trim()) {
        num.textContent = "Colegiado nº " + String(i + 4).padStart(3, "0");
    }
});

// ---------- "Leer más" en biografías largas ----------
document.querySelectorAll(".carnet__bio").forEach((bio) => {
    bio.classList.add("recortada");
    // Solo añadimos el botón si de verdad el texto no cabe
    if (bio.scrollHeight - bio.clientHeight < 4) {
        bio.classList.remove("recortada");
        return;
    }
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "leer-mas";
    boton.textContent = "Leer más";
    boton.setAttribute("aria-expanded", "false");
    boton.addEventListener("click", () => {
        const recortada = bio.classList.toggle("recortada");
        boton.textContent = recortada ? "Leer más" : "Leer menos";
        boton.setAttribute("aria-expanded", String(!recortada));
    });
    bio.after(boton);
});

// ---------- Enlace activo en el menú ----------
const enlaces = [...nav.querySelectorAll("a[href^='#']")];
const secciones = enlaces.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

if ("IntersectionObserver" in window) {
    const obsSecciones = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            enlaces.forEach((a) => a.classList.toggle("activo", a.getAttribute("href") === "#" + entrada.target.id));
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secciones.forEach((s) => obsSecciones.observe(s));

    // ---------- Aparición suave al hacer scroll ----------
    const animables = document.querySelectorAll(".seccion__cabecera, .carnet, .historia h2, .grito, .formulario");
    const obsAparece = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            entrada.target.classList.add("visible");
            obsAparece.unobserve(entrada.target);
        });
    }, { rootMargin: "0px 0px -8% 0px" });
    animables.forEach((el) => {
        el.classList.add("aparece");
        obsAparece.observe(el);
    });
}

// ---------- Año del pie ----------
const anio = document.getElementById("anio");
if (anio) anio.textContent = new Date().getFullYear();
