// Datos de prueba para simular una base de datos de recetas
const recipes = [
    { id: 1, title: "Pollo al Ajillo", description: "Clásica receta de pollo al ajillo, jugoso por dentro y dorado por fuera.", ingredients: ["pollo", "ajo", "aceite", "vino blanco", "perejil"], tags: ["Principal", "Sin Gluten"], time: 40, image: "assets/img/pollo_al_ajillo.jpg" },
    { id: 2, title: "Ensalada Caprese", description: "Refrescante ensalada italiana con tomate, mozzarella y albahaca fresca.", ingredients: ["tomate", "mozzarella", "albahaca", "aceite", "vinagre balsámico"], tags: ["Vegetariano", "Entrante", "Sin Gluten"], time: 10, image: "assets/img/ensalada_caprese.jpg" },
    { id: 3, title: "Tortilla de Patatas", description: "El clásico español. Tortilla de patatas jugosa con o sin cebolla.", ingredients: ["huevo", "patata", "cebolla", "aceite", "sal"], tags: ["Vegetariano", "Principal", "Sin Gluten"], time: 30, image: "assets/img/tortilla_de_patatas.png" },
    { id: 4, title: "Bizcocho de Limón", description: "Un postre esponjoso y fácil de preparar con aroma a cítricos.", ingredients: ["harina", "huevo", "azúcar", "limón", "mantequilla", "levadura"], tags: ["Postres", "Vegetariano"], time: 50, image: "assets/img/bizcocho_de_limón.jpg" },
    { id: 5, title: "Tacos de Lentejas", description: "Deliciosos tacos veganos con relleno de lentejas espaciadas.", ingredients: ["lentejas", "cebolla", "tomate", "tortillas", "especias"], tags: ["Vegano", "Principal"], time: 25, image: "assets/img/tacos_de_lentejas.png" },
    { id: 6, title: "Gazpacho Andaluz", description: "Sopa fría y nutritiva perfecta para los meses de verano.", ingredients: ["tomate", "pimiento", "pepino", "ajo", "aceite", "vinagre", "sal"], tags: ["Vegano", "Entrante", "Sin Gluten"], time: 15, image: "assets/img/gazpacho_andaluz.png" },
    { id: 7, title: "Hummus de Garbanzo", description: "Crema de garbanzos oriental perfecta para un tapeo saludable.", ingredients: ["garbanzo", "tahini", "limón", "ajo", "pimentón"], tags: ["Vegano", "Aperitivo", "Sin Gluten"], time: 10, image: "assets/img/hummus_de_garbanzos.png" },
    { id: 8, title: "Sopa de Fideos Vegana", description: "Sopa caliente reconfortante a base de caldo de verduras y tofu.", ingredients: ["fideos", "tofu", "caldo de verduras", "zanahoria", "salsa de soja"], tags: ["Vegano", "Principal"], time: 20, image: "assets/img/sopa_de_fideos_vegana.png" },
    { id: 9, title: "Risotto de Setas", description: "Arroz cremoso italiano con setas de temporada y toque de parmesano.", ingredients: ["arroz", "setas", "mantequilla", "caldo", "parmesano", "cebolla"], tags: ["Vegetariano", "Principal", "Sin Gluten"], time: 35, image: "assets/img/risoto_de_setas.jpg" },
    { id: 10, title: "Salmón al Horno", description: "Receta rápida y muy proteica con limón y eneldo fresco.", ingredients: ["salmón", "limón", "eneldo", "aceite", "sal"], tags: ["Principal", "Sin Gluten"], time: 25, image: "assets/img/salmon_al_horno.jpg" },
    { id: 11, title: "Guacamole Auténtico", description: "El verdadero sabor mexicano para dipear con totopos.", ingredients: ["aguacate", "tomate", "cebolla", "cilantro", "lima", "chile"], tags: ["Vegano", "Aperitivo", "Sin Gluten"], time: 10, image: "assets/img/guacamole_autentico.png" },
    { id: 12, title: "Tarta de Queso", description: "Clásica cheesecake al horno con base de galleta y cobertura de mermelada.", ingredients: ["queso crema", "huevos", "azúcar", "galleta", "mantequilla", "mermelada"], tags: ["Postres", "Vegetariano"], time: 60, image: "assets/img/tarta_de_queso.jpg" },
    { id: 13, title: "Macarrones con Tomate", description: "Pasta clásica con salsa de tomate casera y albahaca.", ingredients: ["macarrones", "tomate", "cebolla", "ajo", "albahaca"], tags: ["Vegetariano", "Principal"], time: 25, image: "assets/img/macarrones_con_tomate.jpg" },
    { id: 14, title: "Berenjenas Rellenas", description: "Berenjenas asadas rellenas de verduras y queso gratinado.", ingredients: ["berenjena", "queso", "tomate", "pimiento", "cebolla"], tags: ["Vegetariano", "Principal", "Sin Gluten"], time: 45, image: "assets/img/berenjenas_rellenas.jpg" },
    { id: 15, title: "Crema de Calabaza", description: "Suave crema de calabaza con un toque de nata y pipas tostadas.", ingredients: ["calabaza", "nata", "cebolla", "aceite", "pipas"], tags: ["Vegetariano", "Entrante", "Sin Gluten"], time: 30, image: "assets/img/crema_de_calabaza.jpg" },
    { id: 16, title: "Pizza de Champiñones", description: "Pizza casera fina con queso mozzarella y champiñones frescos.", ingredients: ["masa", "tomate", "mozzarella", "champiñones", "orégano"], tags: ["Vegetariano", "Principal"], time: 20, image: "assets/img/pizza_de_champiñones.jpg" },
    { id: 17, title: "Tiramisú Casero", description: "El auténtico postre italiano con mascarpone y café fuerte.", ingredients: ["mascarpone", "café", "bizcochos", "huevo", "cacao", "azúcar"], tags: ["Postres", "Vegetariano"], time: 40, image: "assets/img/tiramisu_casero.jpg" }
];

// Elementos del DOM
const recipesContainer = document.getElementById('recipesContainer');
const searchForm = document.getElementById('searchForm');
const nameInput = document.getElementById('nameInput');
const ingredientInput = document.getElementById('ingredientInput');
const filterTags = document.querySelectorAll('.filter-tag');
const filterTimes = document.querySelectorAll('.filter-time');
const activeFiltersContainer = document.getElementById('activeFiltersContainer');

// Estado global de filtros y paginación
let currentName = "";
let currentIng = "";
let currentTag = "";
let currentTime = null;
let currentPage = 1;
const ITEMS_PER_PAGE = 15; // Mostrar 15 tarjetas por página (3 filas de 5 en resoluciones grandes)

// Función para renderizar una card de receta
function createRecipeCard(recipe) {
    // Generación de Badges para tags (Colores cálidos pastel)
    const badgesHtml = recipe.tags.map(tag => {
        let bgClass = "badge-pastel-blue";
        if (tag.toLowerCase() === "vegano") bgClass = "badge-pastel-green";
        else if (tag.toLowerCase() === "vegetariano") bgClass = "badge-pastel-yellow";
        else if (tag.toLowerCase() === "sin gluten") bgClass = "badge-pastel-orange";
        else if (tag.toLowerCase() === "postres") bgClass = "badge-pastel-pink";

        return `<span class="badge ${bgClass} me-1 mb-2 fw-normal">${tag}</span>`;
    }).join("");

    // Se crea la columna para la grid (Gestalt: Similitud y Proximidad)
    const col = document.createElement('div');
    col.className = 'col';

    // COMPONENTE 4: Card
    col.innerHTML = `
        <div class="card h-100 shadow-sm border-0 recipe-card transition-hover" tabindex="0" aria-label="Receta: ${recipe.title}">
            <img src="${recipe.image}" class="card-img-top" alt="Fotografía de ${recipe.title}" style="height: 200px; object-fit: cover;">
            <div class="card-body d-flex flex-column">
                <h3 class="card-title h5 fw-bold">${recipe.title}</h3>
                <div class="mb-2">
                    ${badgesHtml}
                </div>
                <p class="card-text text-muted small flex-grow-1">${recipe.description}</p>
                <div class="d-flex justify-content-between align-items-center mt-3">
                    <span class="text-secondary small fw-bold">🕒 ${recipe.time} min</span>
                    <button class="btn btn-outline-primary btn-sm rounded-pill" onclick="openRecipeModal(${recipe.id})" aria-label="Ver detalles de la receta ${recipe.title}">Ver Receta</button>
                </div>
            </div>
        </div>
    `;
    return col;
}

// Renderizar tarjetas iniciales
function renderRecipes(recipesToRender, page = 1) {
    currentPage = page;
    recipesContainer.innerHTML = ""; // Limpiar

    // COMPONENTE 10: Spinner (Simular obtención de datos)
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.classList.remove('d-none');
        recipesContainer.classList.add('d-none');
    }

    setTimeout(() => {
        if (spinner) spinner.classList.add('d-none');
        recipesContainer.classList.remove('d-none');

        if (recipesToRender.length === 0) {
            // COMPONENTE 7: Alert
            recipesContainer.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-warning text-center" role="alert">
                        <h4 class="alert-heading">¡Vaya!</h4>
                        <p>No hemos encontrado ninguna receta con esos ingredientes.</p>
                        <hr>
                        <p class="mb-0">Prueba con términos más generales como "pollo", "tomate" o "huevo".</p>
                    </div>
                </div>
            `;
            renderPagination(0, 0);
            return;
        }

        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        const end = start + ITEMS_PER_PAGE;
        const maxPages = Math.ceil(recipesToRender.length / ITEMS_PER_PAGE);
        const paginatedRecipes = recipesToRender.slice(start, end);

        paginatedRecipes.forEach(recipe => {
            recipesContainer.appendChild(createRecipeCard(recipe));
        });

        // Ejecutar paginación visual
        renderPagination(recipesToRender.length, maxPages);
    }, 400); // 400ms delay to simulate loading
}

// Dibujar números de página dinámicos
function renderPagination(totalItems, maxPages) {
    const nav = document.getElementById('paginationNav');
    const list = document.getElementById('paginationList');
    if (!nav || !list) return;

    list.innerHTML = ""; // Limpiar números viejos

    if (totalItems === 0 || maxPages <= 1) {
        nav.classList.add('d-none');
        return;
    }

    nav.classList.remove('d-none');

    // Botón Anterior
    list.innerHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link ${currentPage === 1 ? 'text-muted' : 'text-primary'}" href="#" onclick="changePage(event, ${currentPage - 1})" tabindex="-1" style="border-radius: 20px 0 0 20px;">Anterior</a>
        </li>
    `;

    // Numeraciones centrales
    for (let i = 1; i <= maxPages; i++) {
        if (i === currentPage) {
            list.innerHTML += `
                <li class="page-item active" aria-current="page">
                    <a class="page-link text-white fw-bold" href="#" style="background-color: #f06292; border-color: #f06292;">${i}</a>
                </li>
            `;
        } else {
            list.innerHTML += `
                <li class="page-item"><a class="page-link text-primary fw-bold" href="#" onclick="changePage(event, ${i})">${i}</a></li>
            `;
        }
    }

    // Botón Siguiente
    list.innerHTML += `
        <li class="page-item ${currentPage === maxPages ? 'disabled' : ''}">
            <a class="page-link ${currentPage === maxPages ? 'text-muted' : 'text-primary'}" href="#" onclick="changePage(event, ${currentPage + 1})" style="border-radius: 0 20px 20px 0;">Siguiente</a>
        </li>
    `;
}

// Hook global para cambio de página desde el HTML
window.changePage = function (e, page) {
    e.preventDefault();
    applyFilters(page); // re-filtrar manteniendo params, pero en nueva pág
    document.getElementById('recetas').scrollIntoView({ behavior: 'smooth' }); // Llevar al usuario al top de las cartas
};

// Renderizar los filtros activos (Pills con botón de cerrar) en tema ultra blanco
function renderActiveFilters() {
    activeFiltersContainer.innerHTML = "";

    const pillStyle = "badge bg-white text-dark border rounded-pill py-2 px-3 fs-6 d-flex align-items-center mb-2 me-2 shadow-sm font-monospace";
    const closeBtnStyle = "btn-close btn-close-dark ms-2 opacity-50";

    if (currentName) {
        activeFiltersContainer.innerHTML += `
            <span class="${pillStyle}">
                Receta: ${currentName}
                <button type="button" class="${closeBtnStyle}" style="font-size: 0.6em;" aria-label="Limpiar receta" onclick="clearName()"></button>
            </span>
        `;
    }

    if (currentIng) {
        activeFiltersContainer.innerHTML += `
            <span class="${pillStyle}">
                Ingrediente: ${currentIng}
                <button type="button" class="${closeBtnStyle}" style="font-size: 0.6em;" aria-label="Limpiar ingrediente" onclick="clearIng()"></button>
            </span>
        `;
    }

    if (currentTag) {
        activeFiltersContainer.innerHTML += `
            <span class="${pillStyle}">
                🏷️ ${currentTag}
                <button type="button" class="${closeBtnStyle}" style="font-size: 0.6em;" aria-label="Limpiar categoría" onclick="clearTag()"></button>
            </span>
        `;
    }

    if (currentTime) {
        activeFiltersContainer.innerHTML += `
            <span class="${pillStyle}">
                🕒 < ${currentTime} min
                <button type="button" class="${closeBtnStyle}" style="font-size: 0.6em;" aria-label="Limpiar tiempo" onclick="clearTime()"></button>
            </span>
        `;
    }
}

// Funciones para limpiar filtros individuales
window.clearName = function () {
    currentName = "";
    nameInput.value = "";
    applyFilters();
};

window.clearIng = function () {
    currentIng = "";
    ingredientInput.value = "";
    applyFilters();
};

window.clearTag = function () {
    currentTag = "";
    applyFilters();
};

window.clearTime = function () {
    currentTime = null;
    applyFilters();
};

// Aplicar todos los filtros (AND logic)
function applyFilters(pageTarget = 1) {
    let filtered = recipes;

    if (currentName) {
        filtered = filtered.filter(r => r.title.toLowerCase().includes(currentName));
    }

    if (currentIng) {
        filtered = filtered.filter(r => r.ingredients.some(ing => ing.toLowerCase().includes(currentIng)));
    }

    if (currentTag) {
        filtered = filtered.filter(r => r.tags.includes(currentTag));
    }

    if (currentTime) {
        filtered = filtered.filter(r => r.time <= currentTime);
    }

    renderRecipes(filtered, pageTarget);
    renderActiveFilters();

    // Anunciar de manera simplificada al screen reader
    document.getElementById('breadcrumb-active').textContent = `Recetas encontradas: ${filtered.length}`;
}

// Evento: Envío del formulario central (Actualiza Nombre e Ingrediente a la vez)
searchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    currentName = nameInput.value.toLowerCase().trim();
    currentIng = ingredientInput.value.toLowerCase().trim();
    applyFilters();
});

// Evento: Etiquetas (Tags)
filterTags.forEach(item => {
    item.addEventListener('click', function (e) {
        e.preventDefault();
        currentTag = this.textContent.trim();
        applyFilters();
    });
});

// Evento: Tiempos
filterTimes.forEach(item => {
    item.addEventListener('click', function (e) {
        e.preventDefault();
        currentTime = parseInt(this.getAttribute('data-time'));
        applyFilters();
    });
});

// COMPONENTE 6: Lógica del Modal
function openRecipeModal(id) {
    const recipe = recipes.find(r => r.id === id);
    if (!recipe) return;

    // Actualizar contenido del modal
    document.getElementById('recipeModalTitle').textContent = recipe.title;
    document.getElementById('recipeModalImage').src = recipe.image;
    document.getElementById('recipeModalImage').alt = `Imagen de ${recipe.title}`;
    document.getElementById('recipeModalDescription').textContent = recipe.description;
    document.getElementById('recipeModalTime').textContent = recipe.time + " min";

    const ingredientsList = document.getElementById('recipeModalIngredients');
    ingredientsList.innerHTML = "";
    recipe.ingredients.forEach(ing => {
        const li = document.createElement('li');
        li.textContent = ing.charAt(0).toUpperCase() + ing.slice(1);
        li.className = "list-group-item";
        ingredientsList.appendChild(li);
    });

    // Mostrar el Modal usando la librería de Bootstrap local
    const myModal = new bootstrap.Modal(document.getElementById('recipeModal'));
    myModal.show();
}

// Carga Inicial
document.addEventListener("DOMContentLoaded", () => {
    renderRecipes(recipes);
});
