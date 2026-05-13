// Desplazamiento suave para los links de la navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

let currentIndex = 0;
const slides = document.querySelectorAll('.slide');
const slider = document.getElementById('slider');
const totalSlides = slides.length;

function nextSlide() {
    currentIndex++;
    
    // Si llega al final, vuelve al inicio
    if (currentIndex >= totalSlides) {
        currentIndex = 0;
    }
    
    updateSlider();
}

function updateSlider() {
    const offset = -currentIndex * 100;
    slider.style.transform = `translateX(${offset}%)`;
}

const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.nav-links');

// Función para abrir/cerrar el menú
menu.addEventListener('click', function() {
    menuLinks.classList.toggle('active');
    
    // Animación opcional para el icono (opcional)
    menu.classList.toggle('is-active');
});

// Cerrar el menú automáticamente al hacer clic en un enlace
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        menuLinks.classList.remove('active');
    });
});

// Configura el intervalo de tiempo (5000ms = 5 segundos)
setInterval(nextSlide, 5000);

// Ejemplo: Mostrar una alerta al cargar (opcional)
console.log("Página de Pinturas Profesionales - Desarrollada por Giselle Ferrari");