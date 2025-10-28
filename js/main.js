// =====================================================
// ALBERTO GUERRERO - PORTAFOLIO SEO & DESARROLLO WEB
// JavaScript para interactividad y efectos
// =====================================================

// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
    
    // Inicializar funcionalidades
    initNavigation();
    initScrollEffects();
    initContactForm();
    initScrollTop();
    initSmoothScroll();
});

// ==================== NAVEGACIÓN ====================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Efecto scroll en navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Toggle menú móvil
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Cerrar menú al hacer click en un link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Resaltar sección activa en navegación
    highlightActiveSection();
    window.addEventListener('scroll', highlightActiveSection);
}

function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    const scrollPosition = window.scrollY + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ==================== EFECTOS DE SCROLL ====================
function initScrollEffects() {
    // Animación de números en estadísticas
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumbers();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const targetText = stat.textContent;
        const targetNumber = parseInt(targetText.replace(/\D/g, ''));
        const suffix = targetText.replace(/[0-9]/g, '');
        
        if (!isNaN(targetNumber)) {
            let current = 0;
            const increment = targetNumber / 50;
            const duration = 1500;
            const stepTime = duration / 50;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= targetNumber) {
                    stat.textContent = targetNumber + suffix;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + suffix;
                }
            }, stepTime);
        }
    });
}

// ==================== SCROLL SUAVE ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Evitar scroll si es solo "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==================== BOTÓN SCROLL TO TOP ====================
function initScrollTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (!scrollTopBtn) return;
    
    // Mostrar/ocultar botón según scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll al inicio al hacer click
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==================== FORMULARIO DE CONTACTO ====================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener valores del formulario
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Validar formulario
        if (!validateForm(formData)) {
            return;
        }
        
        // Crear enlace mailto
        const mailtoLink = createMailtoLink(formData);
        
        // Abrir cliente de correo
        window.location.href = mailtoLink;
        
        // Mostrar mensaje de éxito
        showSuccessMessage();
        
        // Resetear formulario
        contactForm.reset();
    });
}

function validateForm(data) {
    const errors = [];
    
    // Validar nombre
    if (data.name.trim().length < 2) {
        errors.push('Por favor, ingresa un nombre válido');
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        errors.push('Por favor, ingresa un correo electrónico válido');
    }
    
    // Validar asunto
    if (data.subject.trim().length < 3) {
        errors.push('Por favor, ingresa un asunto válido');
    }
    
    // Validar mensaje
    if (data.message.trim().length < 10) {
        errors.push('Por favor, ingresa un mensaje de al menos 10 caracteres');
    }
    
    // Mostrar errores si existen
    if (errors.length > 0) {
        showErrorMessages(errors);
        return false;
    }
    
    return true;
}

function createMailtoLink(data) {
    const to = 'albertomtq@hotmail.com';
    const subject = encodeURIComponent(data.subject);
    const body = encodeURIComponent(
        `Nombre: ${data.name}\n` +
        `Email: ${data.email}\n\n` +
        `Mensaje:\n${data.message}`
    );
    
    return `mailto:${to}?subject=${subject}&body=${body}`;
}

function showSuccessMessage() {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'notification success';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <p>¡Gracias por tu mensaje! Se abrirá tu cliente de correo para enviar el mensaje.</p>
    `;
    
    // Agregar estilos inline
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: linear-gradient(135deg, #00d4ff 0%, #0066ff 100%);
        color: white;
        padding: 20px 30px;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(0, 102, 255, 0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 15px;
        animation: slideInRight 0.5s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 5 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 5000);
}

function showErrorMessages(errors) {
    // Crear elemento de notificación de error
    const notification = document.createElement('div');
    notification.className = 'notification error';
    notification.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <div>
            <p><strong>Por favor, corrige los siguientes errores:</strong></p>
            <ul style="margin-top: 10px; padding-left: 20px;">
                ${errors.map(error => `<li>${error}</li>`).join('')}
            </ul>
        </div>
    `;
    
    // Agregar estilos inline
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: linear-gradient(135deg, #ff6b35 0%, #ff8c61 100%);
        color: white;
        padding: 20px 30px;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(255, 107, 53, 0.3);
        z-index: 10000;
        display: flex;
        align-items: start;
        gap: 15px;
        animation: slideInRight 0.5s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 7 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 7000);
}

// ==================== ANIMACIONES ADICIONALES ====================
// Agregar animaciones CSS para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .notification i {
        font-size: 1.5rem;
        flex-shrink: 0;
    }
    
    .notification ul {
        list-style: disc;
    }
    
    .notification li {
        margin-bottom: 5px;
    }
`;
document.head.appendChild(style);

// ==================== EFECTOS DE HOVER EN TARJETAS ====================
// Agregar efecto de parallax sutil en las tarjetas
document.querySelectorAll('.skill-category, .value-card, .education-card, .contact-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ==================== PERFORMANCE ====================
// Lazy loading para imágenes (si se agregan en el futuro)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== UTILIDADES ====================
// Función para detectar si el usuario está en móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Función para throttle (limitar ejecución de funciones)
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimizar eventos de scroll
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Aquí van las funciones optimizadas de scroll
            ticking = false;
        });
        ticking = true;
    }
});

// ==================== CONSOLE MESSAGE ====================
console.log('%c👋 ¡Hola! Soy Alberto Guerrero', 'font-size: 20px; color: #0066ff; font-weight: bold;');
console.log('%c🚀 Especialista en SEO & Desarrollo Web', 'font-size: 14px; color: #00d4ff;');
console.log('%c📧 Contacto: albertomtq@hotmail.com', 'font-size: 12px; color: #8892a6;');
console.log('%c💼 +21 años de experiencia en TI', 'font-size: 12px; color: #8892a6;');

// ==================== EASTER EGG ====================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join('') === konamiSequence.join('')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    const notification = document.createElement('div');
    notification.innerHTML = `
        <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                    background: linear-gradient(135deg, #0066ff 0%, #00d4ff 100%); 
                    padding: 40px; border-radius: 20px; box-shadow: 0 20px 60px rgba(0, 102, 255, 0.5); 
                    z-index: 10001; text-align: center; animation: pulse 1s ease-in-out;">
            <h2 style="color: white; margin-bottom: 15px; font-size: 2rem;">🎉 ¡Easter Egg Desbloqueado!</h2>
            <p style="color: white; font-size: 1.2rem;">Código Konami activado</p>
            <p style="color: white; margin-top: 15px;">¡Gracias por explorar mi portafolio!</p>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Agregar confetti effect
    for (let i = 0; i < 50; i++) {
        createConfetti();
    }
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${['#0066ff', '#00d4ff', '#ff6b35'][Math.floor(Math.random() * 3)]};
        top: -10px;
        left: ${Math.random() * 100}%;
        animation: fall ${2 + Math.random() * 3}s linear;
        z-index: 10002;
        border-radius: 50%;
    `;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        confetti.remove();
    }, 5000);
}

// Agregar animación de caída para confetti
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: translate(-50%, -50%) scale(1);
        }
        50% {
            transform: translate(-50%, -50%) scale(1.05);
        }
    }
`;
document.head.appendChild(confettiStyle);