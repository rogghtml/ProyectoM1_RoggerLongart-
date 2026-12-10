# 🌈 Picktals

Aplicación web estática e interactiva. Se trata de un MVP pensado para **Colorfly Studio**, con el fin de acelerar y estandarizar las propuestas de paletas de colores. **Picktals** está inspirada en las turmalinas sandía: estas piedras preciosas se originan en cavidades internas de rocas ígneas (como las pegmatitas), donde el magma se enfría lentamente en presencia de fluidos ricos en agua y minerales, permitiendo que los cristales crezcan con notable tamaño y claridad. Los antiguos egipcios creían que, al viajar desde el centro de la Tierra hasta la superficie, la piedra atravesaba un arcoíris y absorbía todos sus colores. Su composición química y la dinámica de los fluidos hidrotermales permiten que el cristal exprese distintos matices según su crecimiento y el ángulo desde el que se observe. Picktals acelera la exploración cromática para interfaces y productos digitales, entregando cada paleta como una joya en bruto a quienes aman recolectar sistemas de colores únicos.

- **Demo en vivo (GitHub Pages):** [https://rogghtml.github.io/ProyectoM1_RoggerLongart-/](https://rogghtml.github.io/ProyectoM1_RoggerLongart-/)

---

## 💎 1. Descripción del proyecto

**Picktals** presenta una portada en cuadrícula 2x2 con efecto *glassmorphism* y una ventana modal (`<dialog>`) donde se generan paletas basadas en esquemas cromáticos en **HSL** y se visualizan junto a sus valores **HEX**, **RGB** y **HSL**. Permite bloquear tonos, regular el brillo general, copiar códigos con un clic, guardar hasta 3 paletas ("joyas") en `localStorage` y adaptarse a pantallas móviles.

---

## ⚙️ 2. Funcionalidades

- **Selección de tamaño de paleta (6, 8 y 10 colores):** Cada gema interactiva en la portada abre el generador con la cantidad de colores correspondiente.
- **Generación aleatoria de esquemas cromáticos:** La gema de **6 colores** crea paletas con técnicas de escala tonal / tríada; la de **8 colores** usa análogos + acento complementario escalonado; y la de **10 colores** trabaja con doble complementario / tétrada. Cada color se ajusta mediante variaciones de saturación y luminosidad.
- **Visualización de formatos:** Cada muestra de color exhibe su código **HEX**, su valor **RGB** y su valor **HSL**, adaptando el color del texto según la luminosidad.
- **Control de brillo:** Barra deslizante (`#brillo`) para ajustar la luminosidad de los colores visibles en tiempo real.
- **Bloqueo y regeneración:** Permite bloquear o desbloquear colores individuales (`lock.svg` / `lock-open.svg`) para protegerlos al regenerar, regenerar un color puntual o regenerar toda la paleta activa.
- **Copia al portapapeles y `toast`:** Copia el código HEX al hacer clic en copiar y muestra avisos flotantes (`#toast`) en cada acción.
- **Guardado de joyas en `localStorage`:** Guarda hasta 3 paletas bajo la clave `picktals-joyas-v2`, con opciones para restaurarlas o borrarlas.
- **Diseño responsive:** Pasa de cuadrícula 2x2 en escritorio a una sola columna en móvil (`max-width: 768px`).

---

## 🖥️ 3. Demostraciones de funcionamiento

### Portada y cuadrícula 2x2
![Portada de Picktals](img/portada.png)

### Generador de colores y formatos HEX / RGB / HSL
![Ventana modal con paleta generada](img/ventanageneradoradecolores.png)

### Bloqueo, copia, notificaciones `toast` y joyas guardadas en `localStorage`
![Joyas guardadas y notificaciones](img/toast.png)

### Vista responsive en móvil (una columna)
![Vista de Picktals en dispositivo móvil](img/responsive.png)

---

## 🛠️ 4. Tecnologías

- **HTML5:** Estructura del documento y ventana modal `<dialog>`.
- **CSS3:** CSS Grid, Flexbox, `backdrop-filter`, animaciones (`@keyframes`) y *media queries*.
- **JavaScript (Vanilla ES6+):** Manipulación del DOM, eventos, conversión HSL a RGB/HEX, `localStorage`, `navigator.clipboard` y control de `toast`.
- **Git y GitHub:** Control de versiones y repositorio remoto.
- **GitHub Pages:** Despliegue web estático.

---

## 📂 5. Estructura del proyecto (DOM y semántica)

```text
ProyectoM1_RoggerLongart/
├── index.html          → estructura principal y ventana modal (<dialog>)
├── styles.css          → estilos, cuadrícula 2x2, animaciones y responsive
├── script.js           → lógica de paletas, bloqueo, brillo, localStorage y toast
├── README.md           → documentación completa del proyecto
├── .gitignore          → archivos excluidos del control de versiones
├── fonts/              → tipografías del proyecto (Nimbus Sans Extd / Light)
├── img/                → logo, gemas PNG y capturas del proyecto (1.png a 18.png)
└── svg/                → íconos vectoriales de acciones (copiar, candado, generar, guardar)
```

## 🎯 6. ¿Cómo usar Picktals?

1. Ingresa a la aplicación desde GitHub Pages o desde tu servidor local.
2. En la portada, pasa el cursor sobre los cuadrantes para leer su descripción y haz clic en la gema de 6, 8 o 10 colores.
3. Mueve la barra superior de brillo (`#brillo`) para ajustar la luminosidad de la paleta.
4. Usa los íconos de cada barra de color para bloquear un tono, regenerar un color individual o copiar su código HEX.
5. Pulsa el botón de regenerar general para actualizar todos los colores no bloqueados.
6. Haz clic en guardar para almacenar la paleta como joya (hasta 3), o haz clic sobre una joya guardada para restaurarla o en **Borrar** para eliminarla.


## 💻 7. Cómo ejecutar Picktals localmente

1. Clona el repositorio:

```bash
git clone [https://github.com/rogghtml/ProyectoM1_RoggerLongart-.git](https://github.com/rogghtml/ProyectoM1_RoggerLongart-.git)
```

2. Entra a la carpeta del proyecto e inicia un servidor local (por ejemplo, con Live Server en VS Code o con Python):
cd ProyectoM1_RoggerLongart-
python3 -m http.server 5500

3. Abre http://localhost:5500 en tu navegador.

## 🚀 8. Despliegue

El proyecto se encuentra desplegado en GitHub Pages desde la rama principal y la carpeta raíz (`/ (root)`).

- **Demo desplegada:** [https://rogghtml.github.io/ProyectoM1_RoggerLongart-/](https://rogghtml.github.io/ProyectoM1_RoggerLongart-/)

---

## 🧠 9. Decisiones técnicas

- **Generación en HSL y conversión a HEX y RGB:** Calcular los colores a partir de tono (`h`), saturación (`s`) y luminosidad (`l`) permite aplicar el ajuste de brillo de forma coherente y obtener los valores `rgb(...)` y `#RRGGBB`.
- **Uso de `<dialog>`:** Permite abrir y cerrar el generador con `showModal()` y `close()` de forma nativa.
- **Visibilidad dinámica sobre 10 bloques `.color`:** Alternar la visibilidad según `cantidadActual` (6, 8 o 10) mantiene la estructura estable y conserva los eventos de cada botón.
- **Persistencia en `localStorage` (`picktals-joyas-v2`):** Guarda hasta 3 joyas sin necesidad de backend.
- **Principios de usabilidad, UX/UI y diseño responsive:** Picktals está pensado para facilitar la lectura y navegación de la aplicación, permitiendo generar paletas de colores basándose en la empatía, el minimalismo, la legibilidad y principios heurísticos. Está configurado en modo responsivo, pasando de 2 columnas en escritorio a 1 columna en `max-width: 768px`.

---

## ♿ 10. Accesibilidad

- Botones con `aria-label` descriptivos y `:focus-visible` visible en controles interactivos.
- `#toast` con `role="status"` y `aria-live="polite"` para anunciar notificaciones de estado.
- Adaptación del color del texto (`#18181b` o `#ffffff`) según la luminosidad y soporte para `@media (prefers-reduced-motion: reduce)`.
- *(Pendiente de mejora: agregar `<label>` explícito a `#brillo` y revisar contrastes en tonos intermedios.)*

---

## 🤖 11. Uso de IA

Durante el desarrollo y la documentación de Picktals se utilizó asistencia de IA como apoyo iterativo, revisando y probando cada cambio en el navegador antes de incorporarlo:

- **Alineación del logo en portada:** Ajuste de `.logo-titulo` con `margin-left` negativo para alinear visualmente la imagen con el texto sin afectar la animación `pulsoCristal` ni el escalado en `:hover`.
- **Notificaciones `toast`:** Revisión de selectores `aria-label` y conexión de `mostrarToast(...)` al copiar, bloquear, regenerar un color y regenerar toda la paleta, manteniendo el mismo comportamiento que al guardar.
- **Paletas de 6, 8 y 10 colores y vista mobile:** Incorporación de los botones de 8 y 10 colores, las 10 muestras en `#paleta`, el control de la cantidad activa al regenerar o guardar y la adaptación a una columna en `max-width: 768px`.
- **Redacción de documentación:** Organización de este `README.md` según los 13 puntos y la rúbrica.

Adicional, se realizó un entrenamiento a la IA, en puntos estratégicos que permitieron potenciar la maquetación y localización de códigos antes, durante y después de la actividad. Ya que se trata del primer proyecto usando Visual Studio Code, HTML, CSS y JAVA en conjunto. A continuación se detallan algunos hitos importantes:

### Generar punto de inicio, entrenando a la IA que los prompts, las indicaciones y usos son realizados por un estudiante principiante del Bootcamp de SoyHenry Full Stack Development:

![Gemini prompts:](img/1.png)

### El proyecto está inspirado en las Turmalinas por lo que comenzamos a realizar la creación de imágenes en base a referencias:

![](img/2.png)

### Esta parte aporta a las decisiones funcionales, ya que se tomó como inspiración los principios heurísticos en usabilidad y navegación del sitio. Tratando de descartar ideas muy complejas y reemplazándolas por soluciones más efectivas a la hora de ejecutar la ventana generadora de colores aleatorios en cada sección de color:

![](img/3.png)

### Picktals usa un criterio lógico basado en técnicas de recolección de colores. Esto permite una coherencia visual al momento de generar nuevas paletas de colores. Esto por un lado facilita la navegación y permite a que los usuarios encuentren respuestas óptimas para usar en sus proyectos digitales:

![](img/4.png)

### Seleccionando y depurando triadas de colores para cada gema:

![](img/5.png)


![](img/6.png)

### Este proyecto tambien significa un primer uso de la plataforma GitHub, por lo que era neceserio crear un nuevo repositorio, crear token y hacer vinculaciones entre el código y la web con evidencias de versiones:

![](img/7.png)

![](img/8.png)

![](img/9.png)

![](img/10.png)

![](img/11.png)

![](img/12.png)

![](img/13.png)

### Después de varias iteraciones y desarrollo de la actividad, el código cada vez iba tomando más líneas de códigos por lo que localizar cada estructura, tomaba mucho más tiempo. Es por eso que tomando como inspiración la estructura ordenada y limpia de los principios del HTML raíz, se procedió a limpiar líneas, ordenarlas, renombrar algunas que estaban difíciles de entender y agregar comentarios en donde fuese necesario:

![](img/14.png)

![](img/15.png)

![](img/16.png)

![](img/17.png)

![](img/18.png)

### Para este ejercicio decidí trabajar desactivando la opción de predicción automática, ya que era necesario comprender el uso de las etiquetas y ver dentro de Visual Studio ¿cómo funcionaba? ¿para qué podía usar cada código?. De esta forma no solamente me ayudó a memorizar algunas funciones esenciales sino que tambien me motivó a navegar en primera persona el uso de los botones y la interfaz de VSC.
Ahora puedo entender mejor ¿cómo está estructurado un archivo entregable de VSC?, ¿cómo linkearlo con GitHub?, ¿cómo hacer mejoras dentro del código?, ¿cómo atreverme a darle forma a nuevos MVPs usando herramienta de la IA, principios de usabilidad y diseño de interfaces, y lógica de programación.

Por otro lado, como aprendizaje principal sobre GitHub:
Aprendí a subir ajustes en la medida en que realizo modificaciones dentro de mi línea de código. Considero que es una herramienta potente que permite ir por versiones anteriores en caso de que suceda algo al proyecto en el que se trabaja. Así que de ahora en más lo tomaré en cuenta para proyectos futuros, no solo para guardar los ajustes dentro de VSC sino de subirlos y asegurarme de que el ajuste esté dentro de los commits -.-! Esto se llama: #CosasDePrincipiantesSiendoPrincipiante jaja Gracias a proyectos como estos, aprendí el valor de la iteración documentada ¡Gracias bootcamp!

---

## 🌱 12. Mejoras futuras

- Mostrar en cada joya guardada un indicador con la cantidad de colores (6, 8 o 10) y ajustar el diseño de las miniaturas en paletas de 8 o 10 tonos.
- Añadir `<label for="brillo">` explícito y auditar contrastes en todos los rangos de luminosidad.
- Agregar exportación de paletas a formatos como CSS o JSON.
- Incorporar botones para compartir, descargar y exportar colores o la paleta completa dentro de la ventana generadora de colores.
- Y como último, pero no menos importante: como estudiante de esta disciplina, crear, prototpiar, practicar, encontrar nuevas inspiraciones a lo largo del camino es clave, es súper importante para reforzar conocimientos y transformar una carrera sólida en estilo de vida diario.

---

## ✍️ 13. Autor

- **Autor:** Rogger Longart
- **Rol:** Estudiante del Bootcamp Full Stack de SoyHenry — Noviembre 2026
- **GitHub / Demo:** [https://rogghtml.github.io/ProyectoM1_RoggerLongart-/](https://rogghtml.github.io/ProyectoM1_RoggerLongart-/)

## ✍️ 13. Video:
https://drive.google.com/drive/folders/1tPzixq_KEJjTEqiFLbTNZltcIfBpsr2f?usp=drive_link