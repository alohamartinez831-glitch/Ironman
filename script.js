/* =========================================
   1. SISTEMA DE NAVEGACIÓN (PESTAÑAS/TABS)
   ========================================= */

function openTab(tabName) {
    // 1. Ocultar todos los contenidos de las secciones
    const allTabs = document.querySelectorAll('.tab-content');
    allTabs.forEach(tab => {
        tab.style.display = 'none';
        tab.classList.remove('active-content');
    });

    // 2. Desactivar la clase 'active' de todos los botones del menú
    const allBtns = document.querySelectorAll('.nav-btn');
    allBtns.forEach(btn => {
        btn.classList.remove('active-btn');
    });

    // 3. Mostrar la sección que el usuario ha clicado
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.style.display = 'block';
        // Pequeño timeout para permitir que el navegador procese el cambio antes de la animación
        setTimeout(() => selectedTab.classList.add('active-content'), 10);
    }

    // 4. Marcar el botón del menú como activo
    // Buscamos el botón que tenga el onclick apuntando a esta tab
    const activeBtn = document.querySelector(`button[onclick="openTab('${tabName}')"]`);
    if (activeBtn) {
        activeBtn.classList.add('active-btn');
    }
    
    // 5. Llevar la pantalla arriba del todo (útil en móviles)
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


/* =========================================
   2. CURSOR PERSONALIZADO (PRECISIÓN)
   ========================================= */

const cursor = document.getElementById("cursor");

// Solo ejecutamos esto si el cursor existe en el HTML (y no es un dispositivo táctil)
if (cursor && window.matchMedia("(pointer: fine)").matches) {
    
    // Movimiento del ratón: Asignación directa para CERO LAG
    document.addEventListener("mousemove", function(e) {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });

    // Detectar elementos interactivos para el efecto "Hover" (Hacerse grande)
    // Seleccionamos enlaces, botones, inputs, videos y elementos con la clase hover-target
    const interactiveElements = document.querySelectorAll('a, button, .hover-target, input, video, iframe, .nav-btn');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('is-hovering');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('is-hovering');
        });
    });

    // Ocultar el cursor cuando el ratón sale de la ventana del navegador
    document.addEventListener('mouseout', () => {
        cursor.style.opacity = '0';
    });
    document.addEventListener('mouseover', () => {
        cursor.style.opacity = '1';
    });
}


/* =========================================
   3. CARRUSEL DE IMÁGENES (OBRAS)
   ========================================= */

let slideIndex = 0;

// Inicializar el carrusel cuando la página haya cargado
document.addEventListener('DOMContentLoaded', () => {
    // Verificamos si existen slides para evitar errores en otras páginas
    if(document.getElementsByClassName("carousel-slide").length > 0){
        showSlides(slideIndex);
    }
});

// Función para avanzar o retroceder (n es +1 o -1)
function moveSlide(n) {
    showSlides(slideIndex += n);
}

// Lógica principal del carrusel
function showSlides(n) {
    let slides = document.getElementsByClassName("carousel-slide");
    
    // Protección por si no hay slides
    if (!slides || slides.length === 0) return;

    // Si llegamos al final, volvemos al principio
    if (n >= slides.length) { slideIndex = 0; }
    
    // Si estamos al principio y damos atrás, vamos al final
    if (n < 0) { slideIndex = slides.length - 1; }
    
    // 1. Ocultar todas las diapositivas
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    
    // 2. Mostrar la diapositiva actual
    slides[slideIndex].style.display = "block";  
}