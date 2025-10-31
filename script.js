const lollipopWrapper = document.getElementById('lollipopWrapper');
const card = document.getElementById('card');
let isOpened = false;

if (lollipopWrapper) {
    lollipopWrapper.addEventListener('click', function() {
        if (isOpened) return;
        isOpened = true;
        lollipopWrapper.classList.add('opened');

        // mostrar la tarjeta después de la animación
        if (card) {
            setTimeout(() => {
                card.classList.add('show');
            }, 900);
        }
    });
} else {
    console.warn('#lollipopWrapper no encontrado');
}

// Efecto de ojos que siguen al cursor
document.addEventListener('mousemove', (e) => {
    if (!isOpened) {
        const pupils = document.querySelectorAll('.pupil');
        const eyes = document.querySelectorAll('.eye');
        
        eyes.forEach((eye, index) => {
            const rect = eye.getBoundingClientRect();
            const eyeX = rect.left + rect.width / 2;
            const eyeY = rect.top + rect.height / 2;
            
            // Calcular ángulo y distancia
            const angle = Math.atan2(e.clientY - eyeY, e.clientX - eyeX);
            const distance = Math.min(6, Math.hypot(e.clientX - eyeX, e.clientY - eyeY) / 30);
            
            // Mover la pupila
            const pupilX = Math.cos(angle) * distance;
            const pupilY = Math.sin(angle) * distance;
            
            pupils[index].style.transform = `translate(${pupilX}px, ${pupilY}px)`;
        });
    }
});

// Efecto de brillo aleatorio en la envoltura
setInterval(() => {
    if (!isOpened) {
        const wrapper = document.querySelector('.wrapper');
        wrapper.style.animation = 'none';
        setTimeout(() => {
            wrapper.style.animation = '';
        }, 10);
    }
}, 3000);