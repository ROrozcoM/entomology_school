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
    cordoba:       { nombre: "Córdoba",               coords: [37.8882, -4.7794] },
    alcolea:       { nombre: "Alcolea",               coords: [37.9417, -4.6669] },
    majaneque:     { nombre: "Majaneque",             coords: [37.8380, -4.8826] },
    benameji:      { nombre: "Benamejí",              coords: [37.2681, -4.5408] },
    lucena:        { nombre: "Lucena",                coords: [37.4088, -4.4852] },
    pedroabad:     { nombre: "Pedro Abad",            coords: [37.9667, -4.4569] },
    adamuz:        { nombre: "Adamuz",                coords: [38.0275, -4.5222] },
    villaharta:    { nombre: "Villaharta",            coords: [38.1401, -4.9038] },
    cardenchosa:   { nombre: "La Cardenchosa",        coords: [38.1463, -5.3485] },
    pozoblanco:    { nombre: "Pozoblanco",            coords: [38.3786, -4.8483] },
    villanueva:    { nombre: "Villanueva de Córdoba", coords: [38.3253, -4.6292] },
    cardena:       { nombre: "Cardeña",               coords: [38.2703, -4.3227] },
    sevilla:       { nombre: "Sevilla",               coords: [37.3891, -5.9845] },
    jerez:         { nombre: "Jerez de la Frontera",  coords: [36.6850, -6.1261] },
    barbate:       { nombre: "Barbate",               coords: [36.1924, -5.9220] },
    estepona:      { nombre: "Estepona",              coords: [36.4256, -5.1462] },
    costadelsol:   { nombre: "Costa del Sol",         coords: [36.5101, -4.8825] },
    fuengirola:    { nombre: "Fuengirola",            coords: [36.5398, -4.6247] },
    motril:        { nombre: "Motril",                coords: [36.7458, -3.5179] },
    caceres:       { nombre: "Cáceres",               coords: [39.4753, -6.3724] },
    portugal:      { nombre: "Portugal",              coords: [39.5500, -8.0000] },
    madrid:        { nombre: "Madrid",                coords: [40.4168, -3.7038] },
    valencia:      { nombre: "Valencia",              coords: [39.4699, -0.3763] },
    soria:         { nombre: "Soria",                 coords: [41.7666, -2.4790] },
    logrono:       { nombre: "Logroño",               coords: [42.4627, -2.4450] },
    vaticano:      { nombre: "El Vaticano",           coords: [41.9029, 12.4534] },
};

const ENTOMOLOGOS = [
    // Fundadores
    { nombre: "Rafa Orozco",          foto: "img/web/rafda2.jpg",              origen: "cordoba",   practica: [{ lugar: "cordoba" }, { lugar: "benameji" }] },
    { nombre: "Javier Matala",        foto: "img/web/matsala.jpg",             origen: "cordoba",   practica: [{ lugar: "cordoba" }, { lugar: "alcolea" }, { lugar: "costadelsol" }] },
    { nombre: "Juanele Millán",       foto: "img/web/juenele.jpg",             origen: "cordoba",   practica: [{ lugar: "cordoba" }, { lugar: "cardenchosa" }, { lugar: "motril" }] },

    // Colegiados
    { nombre: "Miguel García",        foto: "img/web/migue.jpg",               origen: "cordoba",   practica: [{ lugar: "cordoba" }, { lugar: "valencia" }, { lugar: "pozoblanco" }, { lugar: "villanueva" }, { lugar: "soria" }] },
    { nombre: "Alejandro Rodríguez",  foto: "img/web/alex2.jpg",               origen: "cordoba",   practica: [{ lugar: "sevilla" }] },
    { nombre: "Antonio Montilla",     foto: "img/web/IMG-20240610-WA0015.jpg", origen: "majaneque", practica: [{ lugar: "caceres" }, { lugar: "portugal" }] },
    { nombre: "Sergio Bellido",       foto: "img/web/sergio.jpg",              origen: "cordoba",   practica: [{ lugar: "pedroabad" }] },
    { nombre: "Álvaro González",      foto: "img/web/gonza.jpg",               origen: "cordoba",   practica: [{ lugar: "madrid" }] },
    { nombre: "El tito Floren",       foto: "img/web/floren.jpg",              origen: "madrid",    practica: [{ lugar: "madrid" }] },
    { nombre: "Pepillo de la Peña",   foto: "img/web/pepiu.jpg",               origen: "cordoba",   practica: [{ lugar: "adamuz" }, { lugar: "lucena" }, { lugar: "cordoba" }] },
    { nombre: "César Navarro",        foto: "img/web/cesar.jpg",               origen: "jerez",     practica: [{ lugar: "cordoba" }, { lugar: "jerez" }, { lugar: "vaticano" }] },
    { nombre: "Juanito Moreno",       foto: "img/web/juanitomoreno.jpg",       origen: "cordoba",   practica: [{ lugar: "cordoba" }, { lugar: "cardena" }, { lugar: "villanueva" }, { lugar: "logrono" }] },
    { nombre: "Nacho Cañete",         foto: "img/web/nacho1.jpg",              origen: "cordoba",   practica: [{ lugar: "cordoba" }, { lugar: "alcolea" }, { lugar: "sevilla" }] },
    { nombre: "Juanito Sánchez",      foto: "img/web/juanitosanchez.jpg",      origen: "cordoba",   practica: [{ lugar: "estepona" }, { lugar: "barbate" }, { lugar: "fuengirola" }] },
    { nombre: "Agustín Calvo",        foto: "img/web/agus2.jpg",               origen: "cordoba",   practica: [{ lugar: "villaharta" }] },
    { nombre: "Manuel Moyano",        foto: "img/web/manuel2.jpg",             origen: "cordoba",   practica: [{ lugar: "alcolea" }, { lugar: "sevilla" }] },
    { nombre: "Pablo Ruiz",           foto: "img/web/pablo.jpg",               origen: "cordoba",   practica: [{ lugar: "cordoba" }] },
    { nombre: "Isaías López",         foto: "img/web/isaias.jpg",              origen: "cordoba",   practica: [{ lugar: "valencia" }, { lugar: "cordoba", nota: "Colegio Sansueña" }] },
    { nombre: "Ricardo López-Crespo", foto: "img/web/riki.jpg",                origen: "cordoba",   practica: [{ lugar: "cordoba" }] },
    { nombre: "Guillermo Polonio",    foto: "img/web/polonio2.jpg",            origen: "cordoba",   practica: [{ lugar: "cordoba" }, { lugar: "sevilla" }] },
    { nombre: "Fernando Soto",        foto: "",                                origen: "cordoba",   practica: [{ lugar: "cordoba" }, { lugar: "sevilla" }] },
];
