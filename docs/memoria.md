# Memoria de Desarrollo: Proyecto "ReceYa"

## 1. Uso y Finalidad del Proyecto
**ReceYa** es una aplicación Web interactiva desarrollada como "Buscador Inteligente de Recetas basado en Ingredientes".  
Su finalidad es combatir el desperdicio de comida, permitiendo al usuario introducir qué alimentos tiene en ese momento en su nevera y ofreciendo de inmediato un listado de recetas viables. El enfoque principal del proyecto es ser **completamente responsivo** e **inclusivo**, respetando de forma estricta las normativas de accesibilidad **WCAG** y garantizando un diseño visual fluido y estético estructurado mediante los **Principios de la Gestalt**.

## 2. Descripción de Componentes y su Función Web
Para el desarrollo y maquetación se han utilizado 11 componentes web estructurando el esqueleto lógico y la interfaz:

1. **Navbars (Barra de Navegación):** Sirve como elemento de anclaje visual persistente. Permite desplazarse entre secciones y facilita el reconocimiento de la marca. Totalmente blanca y minimalista.



2. **Breadcrumbs (Migas de pan):** Integrado justo encima de las tarjetas para dotar de una navegabilidad semántica. Varía dinámicamente ("Búsqueda de recetas > Resultados para X") según qué se haya filtrado.



3. **Buttons (Botones):** Disparan las interacciones lógicas usando la acción secundaria del componente (botones de "Buscar", "Cerrar" y "Ver Receta").



4. **Dropdowns (Menú Desplegable):** Incorporado dentro del buscador principal ("Filtros rápidos") para no saturar la vista inicial y agrupar filtros densos por categoría, tiempo y dieta.


5. **Cards (Tarjetas):** Las recetas recomendadas se encapsulan aquí. Cumplen con la Ley de Gestalt de Similitud (todas las recetas tienen el mismo formato visual) y Figura/Fondo (la sombra destaca sutilmente la tarjeta frente al fondo blanco).



6. **Badges (Insignias):** Utilizados para marcar el tipo de receta. Se han utilizado variables de color *Cálidas y Pastel* programadas sobre Bootstrap para categorizar e informar visualmente.



7. **Modals (Ventanales modales):** Al solicitar detalles de una receta, carga un Modal evitando cambiar de pantalla (arquitectura SPA). Oscurece el fondo atrayendo fuertemente la lectura hacia la receta.



8. **Group Lists (List Groups):** Listas semánticas incrustadas dentro del Modal para organizar estéticamente y línea por línea todos los ingredientes de la receta ampliada.



9. **Spinners (Estado de Carga):** Incluido programáticamente al hacer búsquedas. Un Spinner se muestra durante unos instantes para aportar feedback visual de carga al usuario mientras simula la búsqueda de datos.



10. **Pagination (Paginación Inferior):** Cierra el final de la lista de tarjetas dinámicamente. Permite dividir las recetas en páginas de hasta 15 elementos para facilitar la legibilidad sin hacer scroll infinito.



11. **Alerts (Alertas):** Se muestra dinámicamente un mensaje de tipo `alert-warning` estructurado cuando la búsqueda del usuario no arroja ningún resultado, aportando feedback inmediato de error.



## 3. Códigos de Colores y Tipografías Empleadas
La paleta se ha diseñado siguiendo un enfoque minimalista y cálido.
* **Colores Principales:**
  * **Fondo Principal (`#ffffff`):** Blanco puro que aporta limpieza y funcionalidad minimalista.
  * **Primary (Rosa Pastel - `#f48fb1` / `#f06292`):** Extraído directamente del logotipo, reservado exclusivamente para botones principales y la marca, asegurando un contraste distintivo.
  * **Secundarios (Tonos Pastel para Badges):** 
    * Verde Menta (`#e8f5e9`, color `#2e7d32`) para etiquetas "Vegano".
    * Amarillo Crema (`#fffdf0`, color `#d84315`) para "Vegetariano".
    * Naranja Suave (`#fff3e0`, color `#e65100`) para "Sin Gluten".
    * Rosa Palo (`#fce4ec`, color `#c2185b`) para "Postres".
  * **Texto (`#212529` / `#6c757d`):** Uso de grises oscuros y mitigados para no fatigar la vista manteniendo contraste WCAG.
* **Tipografías:**
  * Tipografía base: **'Lora', serif** obtenida de Google Fonts.
  * Títulos e interfaces: Se ha usado cursiva (`font-style: italic`) y pesos en negrita (`fw-bold`) de la familia Lora en títulos corporativos para dar un tono editorial y clásico muy elegante que contrasta de modo interesante con el minimalismo general.

## 4. Librerías Empleadas
Las tecnologías base y librerías utilizadas en este proyecto son:
- **HTML5 y CSS3 (Vanilla):** Para la estructuración y personalización del diseño.
- **JavaScript (ES6):** Manipulación dinámica del DOM, simulación de una base de datos de recetas (fichero JSON local), filtros y eventos.
- **Bootstrap v5.3.8:** Se han integrado sus archivos estáticos locales (`bootstrap.css` y `bootstrap.bundle.js` importados en el proyecto) para garantizar consistencia offline. Usado extensivamente para su robusto sistema de Rejilla (Grid System) y componentes preestilizados accesibles.

## 5. Normativas WCAG que se cumplen
En materia de cumplimiento de Accesibilidad Web (WCAG), el proyecto implementa:
1. **Atributos Semánticos HTML5:** Uso de etiquetas correctas como `<nav>`, `<main>`, `<section>` y `<footer>`. Esto permite a los lectores de pantalla interpretar con claridad las zonas clave.
2. **Atributos ARIA:** Inclusión de etiquetas como `aria-label`, `aria-hidden` y `aria-current="page"` para dotar de contexto a botones o iconos que visualmente se entienden pero que un lector de texto ignoraría (ej. `<button aria-label="Cerrar ventana"></button>`).
3. **Navegación por Teclado:** Integración activa del atributo `tabindex="0"` en las tarjetas de receta y mantenimiento de los estados `:focus` por defecto del navegador en enlaces y componentes accionables (ítems interactivos).
4. **Contraste de Colores (Ratio de Legibilidad):** Los textos principales y modales cumplen con el estándar mínimo de WCAG AA para contrastes sobre fondo claro.
5. **Feedback de Estado Dinámico (`aria-live="polite"`):** Implementado en el contenedor de resultados y etiquetas activas para notificar asíncronamente qué cambios se han modificado sin forzar una recarga visual molesta.

## 6. Enlaces y Referencias de Uso
- **Bootstrap 5.3 Framework:** [https://getbootstrap.com/docs/5.3/components](https://getbootstrap.com/docs/5.3/components)
- **Documentación MDN (JavaScript & ARIA):** [https://developer.mozilla.org/](https://developer.mozilla.org/)
- **Google Fonts (Lora):** [https://fonts.google.com/specimen/Lora](https://fonts.google.com/specimen/Lora)

## 7. Problemas Encontrados y Soluciones Planteadas
Durante el desarrollo se plantearon ciertos desafíos técnicos y de diseño:

**Problema 1: Incompatibilidad inicial al enlazar la versión local de Bootstrap.**  
*Contexto:* Al inicio se intentó trabajar con el diseño descargando la librería de Bootstrap 5.3.8, pero los estilos predefinidos no se estaban aplicando y la consola del navegador mostraba errores `404 Not Found`.  
*Solución:* Se corrigieron las rutas absolutas a rutas relativas dentro de la etiqueta `<link>` y `<script>`, y se unificó la estructura de carpetas moviendo `bootstrap.css` dentro de `/css` y `bootstrap.bundle.js` dentro de `/js`.

**Problema 2: Conflicto de JavaScript en los filtros múltiples.**  
*Contexto:* Surgió un problema de lógica al pulsar varios filtros (ej. buscar por ingrediente y seleccionar tipo "Vegano"). La aplicación validaba sólo el último parámetro, reiniciando o ignorando los anteriores sobreescribiendo el array base.  
*Solución:* Se reescribió la arquitectura de la función de filtrado (`applyFilters()`) introduciendo variables de estado globales nulas que actúan como "memoria". Ahora la función toma los `recipes` generales y aplica condiciones en cadena (lógica secuencial AND) filtrando el array resultante hasta mostrar al DOM los datos deseados mediante una paginación que recalcula.
