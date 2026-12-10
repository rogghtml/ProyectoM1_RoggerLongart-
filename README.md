# Picktals

Aplicación web estática e interactiva. Se trata de un MVP pensado para **Colorfly Studio**, con el fin de acelerar y estandarizar las propuestas de paletas de colores. Picktals está inspirada en la turmalinas sandías. Estas piedras preciosas se originan en cavidades internas de rocas ígneas (como las pegmatitas), donde el magma se enfría lentamente en presencia de fluidos ricos en agua y minerales, permitiendo que los cristales crezcan con notable tamaño y claridad. Los antiguos egipcios creían que, al viajar desde el centro de la Tierra hasta la superficie, la piedra atravesaba un arcoíris y absorbía todos sus colores. Su composición química y la dinámica de los fluidos hidrotermales permiten que el cristal exprese distintos matices según su crecimiento y el ángulo desde el que se observe. Picktals acelera la exploración cromática para interfaces y productos digitales, entregando cada paleta como una joya en bruto a quienes aman recolectar sistemas de colores únicos.

- **Demo en vivo (GitHub Pages):** `[https://rogghtml.github.io/ProyectoM1_RoggerLongart-/]`

---

## 1. Descripción del proyecto

**Picktals** presenta una portada en cuadrícula 2x2 con efecto *glassmorphism* y una ventana modal (`<dialog>`) donde se generan paletas basadas en esquemas cromáticos en **HSL** y se visualizan junto a sus valores **HEX**, **RGB** y **HSL**. Permite bloquear tonos, regular el brillo general, copiar códigos con un clic, guardar hasta 3 paletas ("joyas") en `localStorage` y adaptarse a pantallas móviles.

---

## 2. Funcionalidades

- **Selección de tamaño de paleta (6, 8 y 10 colores):** Cada gema interactiva en la portada abre el generador con la cantidad de colores correspondiente.
- **Generación aleatoria de esquemas cromáticos:** El gema de 6 colores crea paleta de colores con técnicas de Escala tonal / Tríada. La de 8 usa de Análogos + Acento escalonada complementario y la gema de 10 colores de Doble complementario / Tetráda. Cada color se puede controlar con variaciones de saturación y luminosidad.
- **Visualización de formatos:** Cada muestra de color exhibe su código **HEX**, su valor **RGB** y su valor **HSL**, adaptando el color del texto según la luminosidad.
- **Control de brillo:** Barra deslizante (`#brillo`) para ajustar la luminosidad de los colores visibles en tiempo real.
- **Bloqueo y regeneración:** Permite bloquear/desbloquear colores individuales (`lock.svg` / `lock-open.svg`) para protegerlos al regenerar, regenerar un color puntual o regenerar toda la paleta activa.
- **Copia al portapapeles y `toast`:** Copia el código HEX al hacer clic en copiar y muestra avisos flotantes (`#toast`) en cada acción.
- **Guardado de joyas en `localStorage`:** Guarda hasta 3 paletas bajo la clave `picktals-joyas-v2`, con opciones para restaurarlas o borrarlas.
- **Diseño responsive:** Pasa de cuadrícula 2x2 en escritorio a una sola columna en móvil (`max-width: 768px`).

---

## 3. Demostraciones de funcionamiento

### Portada y cuadrícula 2x2
![Portada de Picktals](img/portada.png)

### Generador de colores y formatos HEX / RGB / HSL
![Ventana modal con paleta generada](img/ventanageneradoradecolores.png)

### Bloqueo, copia, notificaciones `toast` y joyas guardadas en `localStorage`
![Joyas guardadas y notificaciones](img/toast.png)

### Vista responsive en móvil (una columna)
![Vista de Picktals en dispositivo móvil](img/responsive.png)

## 4. Tecnologías

- **HTML5:** Estructura del documento y ventana modal `<dialog>`.
- **CSS3:** CSS Grid, Flexbox, `backdrop-filter`, animaciones (`@keyframes`) y *media queries*.
- **JavaScript (Vanilla ES6+):** Manipulación del DOM, eventos, conversión HSL a RGB/HEX, `localStorage`, `navigator.clipboard` y control de `toast`.
- **Git y GitHub:** Control de versiones y repositorio remoto.
- **GitHub Pages:** Despliegue web estático.

---

## 5. Estructura del proyecto (DOM y semántica)

```text
ProyectoM1_RoggerLongart/
├── index.html          → estructura principal y ventana modal (<dialog>)
├── styles.css          → estilos, cuadrícula 2x2, animaciones y responsive
├── script.js           → lógica de paletas, bloqueo, brillo, localStorage y toast
├── README.md           → documentación completa del proyecto
├── .gitignore          → archivos excluidos del control de versiones
├── fonts/              → tipografías del proyecto (Nimbus Sans Extd / Light)
├── img/                → logo, gemas PNG y carpeta de evidencias
│   └── recursos/       → capturas de funcionamiento y proceso con IA (1.png a 18.png)
└── svg/                → íconos vectoriales de acciones (copiar, candado, generar, guardar)