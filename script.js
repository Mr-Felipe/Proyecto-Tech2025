document.addEventListener("DOMContentLoaded", function() {
    const menuButton = document.querySelector('.menu-button');
    const menu = document.querySelector('.menu');
    
    // Verifica si los elementos existen antes de agregar eventos
    if (menuButton && menu) {
        menuButton.addEventListener('click', function() {
            // Alternar la clase 'show' en el menú
            menu.classList.toggle('show'); 
            
            // Actualizar el estado accesible
            menuButton.setAttribute('aria-pressed', menu.classList.contains('show')); 
            
            // Cambiar opacidad de los iconos
            const hamburgerIcon = menuButton.querySelector('.hamburger');
            const closeIcon = menuButton.querySelector('.close');

            if (menu.classList.contains('show')) {
                hamburgerIcon.style.opacity = '0'; // Ocultar icono hamburguesa
                closeIcon.style.opacity = '1'; // Mostrar icono cerrar
            } else {
                hamburgerIcon.style.opacity = '1'; // Mostrar icono hamburguesa
                closeIcon.style.opacity = '0'; // Ocultar icono cerrar
            }
        });

        // Cerrar el menú si se hace clic fuera de él
        document.addEventListener('click', function(event) {
            if (!menuButton.contains(event.target) && !menu.contains(event.target)) {
                menu.classList.remove('show'); // Ocultar el menú
                menuButton.setAttribute('aria-pressed', 'false'); // Actualizar estado accesible
                const hamburgerIcon = menuButton.querySelector('.hamburger');
                const closeIcon = menuButton.querySelector('.close');
                hamburgerIcon.style.opacity = '1'; // Restablecer icono hamburguesa
                closeIcon.style.opacity = '0'; // Ocultar icono cerrar
            }
        });
    }

    // Reproducción automática del video al hacer scroll
    const video = document.getElementById("miVideo");

    document.addEventListener("scroll", function() {
        if (video) {
            const rect = video.getBoundingClientRect();

            // Verifica si el video está en la vista (al menos parcialmente)
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                video.play(); // Reproduce el video si está visible
            } else {
                video.pause(); // Pausa el video si no está visible
            }
        }
    });
});