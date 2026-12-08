const abrir = document.getElementById("abrir-colores");
const ventana = document.getElementById("ventana-colores");
const cerrar = document.getElementById("cerrar-colores");
const generar = document.getElementById("generar-colores");
const colores = document.querySelectorAll("#paleta .color");

const brillo = document.getElementById("brillo");

const toast = document.getElementById("toast");
let toastTimeout;
const guardar = document.getElementById("guardar-colores");
const contenedorJoyas = document.getElementById("joyas");
const MAX_JOYAS = 3;
const CLAVE = "picktals-joyas-v2";

let joyas = JSON.parse(localStorage.getItem(CLAVE)) || [];

function guardarJoyas() {
    localStorage.setItem(CLAVE, JSON.stringify(joyas));
}

function restaurarJoya(joya) {
    brillo.value = 50; // brillo neutro para ver los colores guardados
    colores.forEach(function (div, i) {
        div.dataset.tono = joya[i].h;
        div.dataset.saturacion = joya[i].s;
        div.dataset.luz = joya[i].l;
        aplicarColor(div);
    });
    mostrarToast("Paleta restaurada");
}

function mostrarJoyas() {
    contenedorJoyas.innerHTML = "";

    joyas.forEach(function (joya, i) {
        const caja = document.createElement("div");
        caja.className = "joya";

        const usar = document.createElement("button");
        usar.type = "button";
        usar.className = "joya-usar";
        usar.setAttribute("aria-label", "Usar joya " + (i + 1));
        usar.addEventListener("click", function () {
            restaurarJoya(joya);
        });

        const img = document.createElement("img");
        img.src = "img/JOYA.png";
        img.alt = "";
        usar.appendChild(img);

        const puntos = document.createElement("div");
        puntos.className = "joya-colores";
        joya.forEach(function (c) {
            const punto = document.createElement("span");
            punto.style.backgroundColor = `hsl(${c.h}, ${c.s}%, ${c.l}%)`;
            puntos.appendChild(punto);
        });

        const borrar = document.createElement("button");
        borrar.type = "button";
        borrar.className = "joya-borrar";
        borrar.textContent = "Borrar";
        borrar.addEventListener("click", function () {
            joyas.splice(i, 1);
            guardarJoyas();
            mostrarJoyas();
            mostrarToast("Joya borrada");
        });

        caja.append(usar, puntos, borrar);
        contenedorJoyas.appendChild(caja);
    });
}

guardar.addEventListener("click", function () {
    if (joyas.length >= MAX_JOYAS) {
        mostrarToast("Máximo 3 joyas, borra una");
        return;
    }
    const paleta = Array.from(colores).map(function (div) {
        const desfase = Number(brillo.value) - 50;
        return {
            h: Number(div.dataset.tono),
            s: Number(div.dataset.saturacion),
            l: Math.max(5, Math.min(95, Number(div.dataset.luz) + desfase)),
        };
    });
    joyas.push(paleta);
    guardarJoyas();
    mostrarJoyas();
    mostrarToast("Joya guardada");
});

mostrarJoyas();
// Colorimetría: escala tonal + tríada controlada (6 colores)
function crearEsquema() {
    const base = Math.floor(Math.random() * 360);
    return [
        { h: base, s: 35, l: 90 },
        { h: base, s: 55, l: 74 },
        { h: base, s: 70, l: 55 },
        { h: base, s: 65, l: 38 },
        { h: (base + 120) % 360, s: 60, l: 52 },
        { h: (base + 240) % 360, s: 45, l: 22 },
    ];
}

function generarColores() {
    const esquema = crearEsquema();
    colores.forEach(function (div, i) {
        if (div.classList.contains("bloqueado")) return;
        div.dataset.tono = esquema[i].h;
        div.dataset.saturacion = esquema[i].s;
        div.dataset.luz = esquema[i].l;
        aplicarColor(div);
    });
}

// Convierte HSL a RGB
function hslARgb(h, s, l) {
    s /= 100;
    l /= 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

function aplicarColor(div) {
    const h = Number(div.dataset.tono);
    const s = Number(div.dataset.saturacion);
    // la barra de brillo mueve la luz base (50 = sin cambio)
    const desfase = brillo ? Number(brillo.value) - 50 : 0;
    const l = Math.max(5, Math.min(95, Number(div.dataset.luz) + desfase));

    const [r, g, b] = hslARgb(h, s, l);
    const hex =
        "#" + [r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("").toUpperCase();

    div.style.backgroundColor = `hsl(${h}, ${s}%, ${l}%)`;
    div.style.color = l > 58 ? "#18181b" : "#ffffff";
    div.dataset.hex = hex;

    let info = div.querySelector(".info-color");
    if (!info) {
        info = document.createElement("div");
        info.className = "info-color";
        div.appendChild(info);
    }
    info.innerHTML =
        `<span>${hex}</span>` +
        `<span>rgb(${r}, ${g}, ${b})</span>` +
        `<span>hsl(${h}, ${s}%, ${Math.round(l)}%)</span>`;
}

function mostrarToast(mensaje) {
    toast.textContent = mensaje;
    toast.classList.add("visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
        toast.classList.remove("visible");
    }, 2000);
}

// Botón copiar de cada color
colores.forEach(function (div) {
    const botonCopiar = div.querySelector('[aria-label="copiar-color"]');
    botonCopiar.addEventListener("click", async function () {
        const hex = div.dataset.hex;
        try {
            await navigator.clipboard.writeText(hex);
            mostrarToast(`Copiado ${hex}`);
        } catch {
            mostrarToast(`Color: ${hex}`);
        }
    });
});

brillo.addEventListener("input", function () {
    colores.forEach(aplicarColor);
});
// Candado: alterna bloqueado y cambia el icono
colores.forEach(function (div) {
    const botonCandado = div.querySelector('[aria-label="bloquear-color"]');
    const icono = botonCandado.querySelector("img");

    botonCandado.addEventListener("click", function () {
        div.classList.toggle("bloqueado");
        const bloqueado = div.classList.contains("bloqueado");
        icono.src = bloqueado ? "svg/lock.svg" : "svg/lock-open.svg";

        mostrarToast(
            bloqueado
                ? `Color ${div.dataset.hex} bloqueado`
                : `Color ${div.dataset.hex} desbloqueado`
        );
    });
});
colores.forEach(function (div) {
    const botonRegenerar = div.querySelector('[aria-label="regenerar-colores"]');

    botonRegenerar.addEventListener("click", function () {
        if (div.classList.contains("bloqueado")) {
            mostrarToast("Color bloqueado");
            return;
        }
        div.dataset.tono = Math.floor(Math.random() * 360);
        aplicarColor(div);
    });
});

abrir.addEventListener("click", function () {
    generarColores();
    ventana.showModal();
});

generar.addEventListener("click", generarColores);

cerrar.addEventListener("click", function () {
    ventana.close();
});