# Memoria de Desarrollo: Proyecto "ReceYa"

**(Nota para el estudiante: Cuando hayas insertado las capturas de pantalla, exporta este documento a `.pdf` usando VSCode (con la extensión Markdown PDF), Typora, o simplemente ábrelo en Google Docs/Word y guárdalo como PDF).**

## 1. Uso y Finalidad del Proyecto
**ReceYa** es una aplicación Web interactiva desarrollada como "Buscador Inteligente de Recetas basado en Ingredientes".  
Su finalidad es combatir el desperdicio de comida, permitiendo al usuario introducir qué alimentos tiene en ese momento en su nevera y ofreciendo de inmediato un listado de recetas viables. El enfoque principal del proyecto es ser **completamente responsivo** e **inclusivo**, respetando de forma estricta las normativas de accesibilidad **WCAG** y garantizando un diseño visual fluido mediante los **Principios de la Gestalt**.

## 2. Descripción de Componentes y su Función Web
Para el desarrollo se han utilizado de forma activa y personalizada más de 10 componentes web, estructurando el esqueleto lógico y aplicando Principios de la Gestalt:

1. **Navbar (Barra de Navegación):** Sirve como elemento de anclaje visual persistente. Permite al usuario desplazarse entre secciones y facilita el reconocimiento.
2. **Breadcrumbs (Migas de pan):** Integrado justo encima de las tarjetas para dotar de una navegabilidad semántica. Varía dinámicamente ("Búsqueda de recetas > Resultados para X") según qué haga el usuario.
3. **Navbars (Barra de Navegación):** Totalmente blanca, con un isotipo del logo (Cerezas cálidas) y texto que respira minimalismo.
4. **Buttons (Botones):** Disparan las interacciones lógicas usando la acción secundaria del componente (click y submit). Pintados en el color cálido primario de las cerezas (`#f06292`).
5. **Dropdowns (Menú Desplegable):** Incorporado dentro del buscador de Airbnb ("Filtros rápidos") para no saturar la vista inicial y agrupar filtros densos.
6. **Cards (Tarjetas):** Las recetas recomendadas se encapsulan aquí. Cumplen Gestalt de Similitud (todas las recetas tienen el mismo formato visual) y Figura/Fondo (la sombra arroja destaque sutil frente al fondo blanco).
7. **Badges (Insignias):** Utilizados para marcar el tipo de receta. Se han utilizado variables de color *Cálidas y Pastel* programadas sobre Bootstrap (`badge-pastel-green` para Vegano, `badge-pastel-orange` para Sin gluten, etc.) que respetan estrictamente la paleta exigida.
8. **Modals (Ventanales modales):** Al solicitar detalles de una receta, carga un Modal evitando cambiar de pantalla (arquitectura SPA). Oscurece el fondo atrayendo fuertemente la lectura.
9. **Group Lists (List Groups):** Listas semánticas (clase `.list-group`) incrustadas dentro del Modal precisamente para organizar estéticamente y línea por línea todos los ingredientes para la receta ampliada.
10. **Spinners (Estado de Carga):** Incluido programáticamente al hacer búsquedas. Un *Spinner* de Bootstrap se incrusta durante ~400ms entre pulsación de botones y redibujado web para aportar *feedback visual valioso de carga* al usuario (Principio de visibilidad del estado de sistema).
11. **Pagination (Paginación Inferior):** Cierra el final de la lista de tarjetas y prevé hipotéticas escalabilidades del contenido con el fin de avanzar de a grupos entre listas de búsqueda interminables de recetas. Suma 11 componentes exactos listados.

## 3. Códigos de Colores y Tipografías Empleadas
La paleta se ha diseñado siguiendo un enfoque minimalista y cálido basado en el logotipo del proyecto ("ReceYa").
* **Colores Principales:**
  * **Fondo Principal (`#fdf5f6`):** Rosa ultra claro cálido pastel que aporta limpieza y minimalismo al fondo.
  * **Primary (Rosa Pastel - `#f48fb1`):** Extraído directamente del logotipo, usado para la barra de navegación y cabeceras de elementos fuertes.
  * **Acentos (Rosa Fuerte - `#d81b60`):** Utilizado para botones (`btn-primary`) y textos destacados para asegurar un buen contraste visual mínimo frente a los tonos pastel.
  * **Dark (Marrón Muy Oscuro - `#3e2723`):** Tipografía principal que aporta un toque más cálido que el negro absoluto pero es totalmente legible y contrastable para WCAG.
* **Tipografías:**
  * Se ha importado la fuente **'Lora', serif** de Google Fonts.
  * Siguiendo un enfoque de diseño editorial elegante y distintivo, todo el contenido base de la web está forzado estéticamente a renderizarse en **cursiva** (`font-style: italic`), dándole una personalidad sofisticada y única, que casa perfectamente con el tono cálido.

## 4. Librerías Empleadas
Durante este proceso **NO se han utilizado librerías pesadas en frameworks de SPA como React/Angular**. Las utilizadas son:
- **Bootstrap v5.3.8:** Usada localmente (`bootstrap.css` y `bootstrap.bundle.js`). Se descartó la versión por CDN para asegurar consistencia del proyecto local en caso de cortes offline y para agruparlo todo para su despliegue en GitHub Pages.
- **Vanilla JavaScript (ES6+):** Programación imperativa base para manipular el DOM (buscar, mapear HTML y añadir "EventListeners" simples) y almacenar el mock de la Base de Datos.

## 5. Normativas WCAG que se cumplen a lo largo del proceso
1. **Atributos Semánticos HTML5:** El proyecto utiliza `nav`, `main`, `section`, y `footer`. El lector de pantalla (Screen Reader) sabe exactamente cuál es el bloque de navegación y cuál el contenido principal.
2. **Atributos ARIA (Accessible Rich Internet Applications):** Utilización de `aria-label` en la mayoría de botones ("Ver detalles de receta X", "Cerrar ventana"), así como `aria-expanded` para el flujo del Dropdown.
3. **Tabulación Activa e Índices (Teclado):** Ningún elemento accionable está excluido de ser navegado usando el teclado. Los botones tienen contorno focal visible (foco azul por defecto CSS) y a las tarjetas (`Cards`) les hemos otorgado el atributo `tabindex="0"`.
4. **Contraste Mínimo Visual:** El texto nunca pasa de umbrales bajos en su relación fondo/letra, ni siquiera los subtítulos (`text-muted`), manteniéndose legibles en pantallas con baja iluminación.
5. **Avisos dinámicos accesibles:** Cuando un usuario filtra una receta con JavaScript, la ruta en el **Breadcrumb** se actualiza programáticamente, lo cual sirve a los lectores de pantalla a anunciar que la página ha reaccionado (ya que al no recargar el HTML, los usuarios invidentes podrían no ser conscientes de ello).

## 6. Enlaces y Referencias de Uso
- Componentes Base de Bootstrap 5: [https://getbootstrap.com/docs/5.3/components](https://getbootstrap.com/docs/5.3/components)
- Imágenes de Recetas de Stock ("Unsplash" abiertas): [https://unsplash.com/es](https://unsplash.com/es)
- Guidelines oficiales WCAG y Mozilla MDN (Atributos Aria): [https://developer.mozilla.org/](https://developer.mozilla.org/)

## 7. Problemas Encontrados y Soluciones Planteadas
A lo largo de la concepción arquitectónica e implementación del código surgieron varios obstáculos de interés:

**Problema 1: Despliegue de estructura y copia estática de dependencias JS.**  
*Contexto:* Al inicio decidimos descargar físicamente Bootstrap (`bootstrap-5.3.8-dist`) en lugar de usar un enlace a internet (CDN) para asegurar que el proyecto final incluyera sus archivos directamente de forma estática, tal como exigen algunas directivas.  
Al arrancar el entorno usando intérpretes de comandos de Windows, se intentó copiar el archivo `.js` hacia una subcarpeta en `ReceYa/js/`. El problema residió en que el comando falló silenciosamente porque los comandos en cadena y la anidación de creación de carpetas previas no habían construido los directorios requeridos (`js` y `assets`).
*Solución:* Se detuvo el escalado, volvimos al directorio base, y procedimos a ejecutar explícitamente y en orden los procesos: primero creación de directorios en el repositorio nuevo de la aplicación, y luego las sentencias de copia verificando que la ruta existiera, incluyendo los JS fundamentales.

**Problema 2: Conflicto de JavaScript entre los *Template Literals* e inyección de memoria de Cadenas.**  
*Contexto:* A mitad del código de lógica (en la manipulación del DOM), construimos lógicas para renderizar cadenas dinámicamente insertando variables, por ejemplo: \`Resultados para: "${query}"\`. Un error de sintaxis en el código generó una excepción del lado del linter: "Unterminated template literal / Invalid character", ya que accidentalmente se escaparon los "backticks" (\`) haciendo que el navegador detectase un string común con una barra invertida innecesaria que rompía la lógica de JS.  
*Solución:* Validar concretamente a través del depurador en las líneas `142` y `191` de `app.js`. Intervenimos el archivo, retiramos las barras invertidas en las interpolaciones del literal `query`, asegurándonos no mezclar comillas estáticas con *backticks* modernos (` `), salvando y probando la ejecución localmente con éxito.
