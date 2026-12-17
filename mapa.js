(function () {
    const contenedor = document.getElementById("mapa");
    if (!contenedor || typeof L === "undefined") return;

    const MIEL = "#e6a83e";

    const iniciales = (nombre) =>
        nombre.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

    const escapar = (t) =>
        String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    function avatar(p, clase = "") {
        return p.foto
            ? `<img class="avatar ${clase}" src="${escapar(p.foto)}" alt="">`
            : `<span class="avatar avatar--iniciales ${clase}">${escapar(iniciales(p.nombre))}</span>`;
    }

    // ---------- Índice por lugar ----------
    const personas = ENTOMOLOGOS.filter((p) => LUGARES[p.origen]);
    const porLugar = {};
    const anotar = (clave, persona, tipo, nota) => {
        if (!LUGARES[clave]) return;
        (porLugar[clave] ||= { origen: [], practica: [] })[tipo].push({ persona, nota });
    };
    personas.forEach((p) => {
        anotar(p.origen, p, "origen");
        (p.practica || []).forEach((s) => anotar(s.lugar, p, "practica", s.nota));
    });

    // ---------- Mapa ----------
    const mapa = L.map(contenedor, {
        scrollWheelZoom: false,
        zoomControl: true,
        attributionControl: true,
        tap: false,
    });
    // Teselas de OpenStreetMap (gratis, sin clave); se oscurecen por CSS para encajar con la web
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(mapa);

    const capa = L.layerGroup().addTo(mapa);

    function popupLugar(clave) {
        const d = porLugar[clave];
        const lista = (arr) =>
            arr.map(({ persona, nota }) =>
                `<li>${avatar(persona, "avatar--mini")}<span><strong>${escapar(persona.nombre)}</strong>${nota ? `<em>${escapar(nota)}</em>` : ""}</span></li>`
            ).join("");
        return `<div class="pop">
            <p class="pop__lugar">${escapar(LUGARES[clave].nombre)}</p>
            ${d.origen.length ? `<p class="pop__tit">Son de aquí</p><ul>${lista(d.origen)}</ul>` : ""}
            ${d.practica.length ? `<p class="pop__tit">Practican la entomología aquí</p><ul>${lista(d.practica)}</ul>` : ""}
        </div>`;
    }

    function linea(desde, hasta, opciones) {
        // Curva suave entre dos puntos (para que no parezcan líneas de metro)
        const [a1, o1] = desde, [a2, o2] = hasta;
        const pts = [];
        const dx = o2 - o1, dy = a2 - a1;
        const cx = (o1 + o2) / 2 - dy * 0.2, cy = (a1 + a2) / 2 + dx * 0.2;
        for (let t = 0; t <= 1.001; t += 0.05) {
            const lat = (1 - t) * (1 - t) * a1 + 2 * (1 - t) * t * cy + t * t * a2;
            const lng = (1 - t) * (1 - t) * o1 + 2 * (1 - t) * t * cx + t * t * o2;
            pts.push([lat, lng]);
        }
        return L.polyline(pts, opciones);
    }

    // Vista general: un marcador por lugar con las caras de quien tiene relación con él
    function vistaTodos() {
        capa.clearLayers();
        contenedor.classList.add("mapa--todos");
        const limites = [];

        personas.forEach((p) => {
            (p.practica || []).forEach((s) => {
                if (!LUGARES[s.lugar] || s.lugar === p.origen) return;
                linea(LUGARES[p.origen].coords, LUGARES[s.lugar].coords, {
                    color: MIEL, weight: 1.5, opacity: 0.35, dashArray: "4 6", interactive: false,
                }).addTo(capa);
            });
        });

        Object.keys(porLugar).forEach((clave) => {
            const d = porLugar[clave];
            const gente = [...new Map([...d.origen, ...d.practica].map((x) => [x.persona.nombre, x.persona])).values()];
            const caras = gente.slice(0, 3).map((p) => avatar(p)).join("");
            const extra = gente.length > 3 ? `<span class="pin__mas">+${gente.length - 3}</span>` : "";
            const ancho = 34 + Math.min(gente.length, 3) * 16 + (extra ? 26 : 0);
            const icono = L.divIcon({
                className: "pin",
                html: `<div class="pin__caras">${caras}${extra}</div><span class="pin__nombre">${escapar(LUGARES[clave].nombre)}</span>`,
                iconSize: [ancho, 40],
                iconAnchor: [ancho / 2, 20],
            });
            L.marker(LUGARES[clave].coords, { icon: icono, riseOnHover: true, zIndexOffset: gente.length * 20 })
                .bindPopup(popupLugar(clave), { maxWidth: 280, className: "pop-wrap" })
                .addTo(capa);
            // La vista general se centra en la península; lo de fuera (el Vaticano…) se ve al alejar o al elegir a alguien
            const [lat, lng] = LUGARES[clave].coords;
            if (lat > 35.5 && lat < 44 && lng > -10 && lng < 4) limites.push(LUGARES[clave].coords);
        });

        if (limites.length) mapa.fitBounds(limites, { padding: [40, 40], maxZoom: 9 });
        ficha.hidden = true;
    }

    // Vista de una persona: su origen, sus zonas y las rutas
    function vistaPersona(p) {
        capa.clearLayers();
        contenedor.classList.remove("mapa--todos");
        const origen = LUGARES[p.origen];
        const limites = [origen.coords];

        (p.practica || []).forEach((s) => {
            const lugar = LUGARES[s.lugar];
            if (!lugar) return;
            limites.push(lugar.coords);
            if (s.lugar === p.origen) return; // ya lo marca su foto
            linea(origen.coords, lugar.coords, { color: MIEL, weight: 2.5, opacity: 0.9, dashArray: "6 6", interactive: false }).addTo(capa);
            L.marker(lugar.coords, {
                icon: L.divIcon({
                    className: "pin pin--zona",
                    html: `<span class="pin__punto"></span><span class="pin__nombre">${escapar(lugar.nombre)}</span>`,
                    iconSize: [18, 18],
                    iconAnchor: [9, 9],
                }),
            })
                .bindPopup(`<div class="pop"><p class="pop__lugar">${escapar(lugar.nombre)}</p>${s.nota ? `<p>${escapar(s.nota)}</p>` : ""}</div>`, { className: "pop-wrap" })
                .addTo(capa);
        });

        L.marker(origen.coords, {
            zIndexOffset: 1000,
            icon: L.divIcon({
                className: "pin pin--origen",
                html: `${avatar(p, "avatar--grande")}<span class="pin__nombre">${escapar(origen.nombre)} · ${(p.practica || []).some((s) => s.lugar === p.origen) ? "origen y zona" : "origen"}</span>`,
                iconSize: [52, 52],
                iconAnchor: [26, 26],
            }),
        })
            .bindPopup(() => {
                const aqui = (p.practica || []).find((s) => s.lugar === p.origen);
                return `<div class="pop"><p class="pop__lugar">${escapar(origen.nombre)}</p><p>${aqui ? "Su tierra y su zona de entomología" : "Su tierra"}${aqui && aqui.nota ? `: ${escapar(aqui.nota)}` : ""}</p></div>`;
            }, { className: "pop-wrap" })
            .addTo(capa);

        mapa.fitBounds(limites, { padding: [60, 60], maxZoom: 10 });

        ficha.innerHTML = `
            ${avatar(p, "avatar--grande")}
            <div>
                <p class="ficha__nombre">${escapar(p.nombre)}</p>
                <p><span>De</span> ${escapar(origen.nombre)}</p>
                <p><span>Practica la entomología en</span> ${(p.practica || []).filter((s) => LUGARES[s.lugar]).map((s) => escapar(LUGARES[s.lugar].nombre) + (s.nota ? ` (${escapar(s.nota)})` : "")).join(" · ") || "Paradero desconocido"}</p>
            </div>`;
        ficha.hidden = false;
    }

    // ---------- Selector de personas ----------
    const selector = document.getElementById("mapa-selector");
    const ficha = document.getElementById("mapa-ficha");

    function chip(texto, html, alPulsar) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip";
        b.setAttribute("aria-pressed", "false");
        b.innerHTML = html + `<span>${escapar(texto)}</span>`;
        b.addEventListener("click", () => {
            selector.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
            b.setAttribute("aria-pressed", "true");
            b.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
            alPulsar();
        });
        selector.appendChild(b);
        return b;
    }

    chip("Todos", "", vistaTodos).setAttribute("aria-pressed", "true");
    personas.forEach((p) => chip(p.nombre, avatar(p, "avatar--mini"), () => vistaPersona(p)));

    window.addEventListener("load", () => mapa.invalidateSize());

    vistaTodos();
})();
