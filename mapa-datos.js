/*
    DATOS DEL MAPA "Dónde se mueven"
    ---------------------------------
    1) LUGARES: cada sitio una sola vez, con un nombre corto (clave) y sus coordenadas [latitud, longitud].
       Para sacar coordenadas: Google Maps → clic derecho en el pueblo → copia los dos números.
    2) ENTOMOLOGOS: cada persona con su "origen" (una clave de LUGARES) y la lista de sitios
       donde "practica" su entomología. "nota" es opcional y solo sale en el mapa.
       Si alguien no tiene foto, deja foto: "" y saldrán sus iniciales.
*/

const LUGARES = {
    cordoba:   { nombre: "Córdoba",              coords: [37.8882, -4.7794] },
    rabanales: { nombre: "Campus de Rabanales",  coords: [37.9147, -4.7230] },
    alcolea:   { nombre: "Alcolea",              coords: [37.9417, -4.6669] },
    madrid:    { nombre: "Madrid",               coords: [40.4168, -3.7038] },
    jerez:     { nombre: "Jerez de la Frontera", coords: [36.6850, -6.1261] },
};

const ENTOMOLOGOS = [
    // ⚠️ DATOS DE EJEMPLO: se sustituirán por los reales
    { nombre: "Rafa Orozco",     foto: "img/web/rafda2.jpg",  origen: "cordoba", practica: [{ lugar: "rabanales", nota: "Donde empezó todo" }] },
    { nombre: "Javier Matala",   foto: "img/web/matsala.jpg", origen: "cordoba", practica: [{ lugar: "alcolea" }] },
    { nombre: "Juanele Millán",  foto: "img/web/juenele.jpg", origen: "cordoba", practica: [{ lugar: "rabanales" }] },
    { nombre: "Álvaro González", foto: "img/web/gonza.jpg",   origen: "cordoba", practica: [{ lugar: "madrid" }, { lugar: "cordoba" }] },
    { nombre: "César Navarro",   foto: "img/web/cesar.jpg",   origen: "jerez",   practica: [{ lugar: "cordoba" }, { lugar: "jerez" }] },
    { nombre: "Fernando Soto",   foto: "",                    origen: "cordoba", practica: [{ lugar: "cordoba" }] },
];
