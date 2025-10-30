// ===== CONFIGURACIÓN GLOBAL =====
const CONFIG = {
    particlesCount: 80,
    animationSpeed: {
        typing: 50,
        ripple: 600,
        counter: 20
    },
    effects: {
        parallax: true,
        tilt3D: true,
        particles: true
    }
};

// ===== UTILIDADES =====
const Utils = {
    // Verificar si un elemento existe
    exists: (selector) => document.querySelector(selector) !== null,
    
    // Verificar si es dispositivo móvil
    isMobile: () => window.innerWidth <= 768,
    
    // Throttle para optimizar eventos de scroll
    throttle: (func, delay) => {
        let lastCall = 0;
        return function(...args) {
            const now = new Date().getTime();
            if (now - lastCall < delay) return;
            lastCall = now;
            return func(...args);
        }
    },
    
    // Debounce para optimizar eventos de resize
    debounce: (func, delay) => {
        let timeoutId;
        return function(...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        }
    }
};

// ===== ANIMACIÓN DE CARGA =====
function initPageLoad() {
    // Agregar clase loaded al body cuando cargue
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        console.log('✅ Página cargada');
    });
}

// ===== PARTÍCULAS DE FONDO ANIMADAS =====
function createParticles() {
    if (!CONFIG.effects.particles) return;
    
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        overflow: hidden;
    `;
    
    // Agregar CSS para la animación
    if (!document.querySelector('#particles-style')) {
        const style = document.createElement('style');
        style.id = 'particles-style';
        style.textContent = `
            @keyframes float {
                0%, 100% {
                    transform: translateY(0) translateX(0);
                    opacity: 0.3;
                }
                25% {
                    transform: translateY(-20px) translateX(10px);
                    opacity: 0.6;
                }
                50% {
                    transform: translateY(-40px) translateX(-10px);
                    opacity: 0.8;
                }
                75% {
                    transform: translateY(-20px) translateX(5px);
                    opacity: 0.6;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.insertBefore(particlesContainer, document.body.firstChild);

    // Menos partículas en móviles
    const particleCount = Utils.isMobile() ? 40 : CONFIG.particlesCount;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 4 + 2;
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(13, 110, 253, ${Math.random() * 0.6 + 0.3});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 8 + 8}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
            box-shadow: 0 0 ${size * 2}px rgba(13, 110, 253, 0.5);
        `;
        particlesContainer.appendChild(particle);
    }
    
    console.log('✨ Partículas creadas');
}

// ===== EFECTO DE TEXTO ANIMADO EN CAROUSEL =====
function animateCarouselText() {
    if (!Utils.exists('#carouselE')) return;
    
    const carouselItems = document.querySelectorAll('.carousel-item');
    
    carouselItems.forEach(item => {
        const h5 = item.querySelector('h5');
        const p = item.querySelector('p');
        const btn = item.querySelector('.btn');
        
        if (h5) {
            h5.style.cssText = `
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.8s ease 0.2s;
            `;
        }
        if (p) {
            p.style.cssText = `
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.8s ease 0.4s;
            `;
        }
        if (btn) {
            btn.style.cssText += `
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.8s ease 0.6s;
            `;
        }
    });
    
    const carousel = document.querySelector('#carouselE');
    
    // Función para animar elementos
    const animateElements = (item) => {
        const h5 = item.querySelector('h5');
        const p = item.querySelector('p');
        const btn = item.querySelector('.btn');
        
        if (h5) h5.style.cssText += 'opacity: 1; transform: translateY(0);';
        if (p) p.style.cssText += 'opacity: 1; transform: translateY(0);';
        if (btn) btn.style.cssText += 'opacity: 1; transform: translateY(0);';
    };
    
    // Animar cuando el slide cambia
    carousel.addEventListener('slide.bs.carousel', function(e) {
        setTimeout(() => animateElements(e.relatedTarget), 100);
    });
    
    // Activar la primera slide
    const firstItem = carousel.querySelector('.carousel-item.active');
    if (firstItem) {
        setTimeout(() => animateElements(firstItem), 500);
    }
    
    console.log('🎬 Animación de carousel activada');
}

// ===== EFECTO DE ONDAS AL HACER CLICK =====
function createRippleEffect() {
    // Agregar CSS para ripple
    if (!document.querySelector('#ripple-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-style';
        style.textContent = `
            @keyframes ripple-effect {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.querySelectorAll('.btn, .card').forEach(element => {
        element.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple-effect ${CONFIG.animationSpeed.ripple}ms ease-out;
                pointer-events: none;
                z-index: 10;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), CONFIG.animationSpeed.ripple);
        });
    });
    
    console.log('💧 Efecto ripple activado');
}

// ===== NÚMEROS CONTADORES ANIMADOS =====
function createStatsCounter() {
    if (Utils.exists('.stats-section')) return; // Ya existe
    
    const statsHTML = `
        <section class="stats-section section-padding" style="background: linear-gradient(135deg, #000000 0%, #0d1b2a 100%);">
            <div class="container">
                <div class="row text-center">
                    <div class="col-md-3 col-6 mb-4">
                        <div class="stat-item">
                            <i class="bi bi-truck" style="font-size: 50px; color: #0d6efd;"></i>
                            <h2 class="counter text-white mt-3" data-target="500">0</h2>
                            <p class="text-white">Entregas Realizadas</p>
                        </div>
                    </div>
                    <div class="col-md-3 col-6 mb-4">
                        <div class="stat-item">
                            <i class="bi bi-people" style="font-size: 50px; color: #0d6efd;"></i>
                            <h2 class="counter text-white mt-3" data-target="150">0</h2>
                            <p class="text-white">Clientes Satisfechos</p>
                        </div>
                    </div>
                    <div class="col-md-3 col-6 mb-4">
                        <div class="stat-item">
                            <i class="bi bi-geo-alt" style="font-size: 50px; color: #0d6efd;"></i>
                            <h2 class="counter text-white mt-3" data-target="50">0</h2>
                            <p class="text-white">Ciudades Cubiertas</p>
                        </div>
                    </div>
                    <div class="col-md-3 col-6 mb-4">
                        <div class="stat-item">
                            <i class="bi bi-star-fill" style="font-size: 50px; color: #0d6efd;"></i>
                            <h2 class="counter text-white mt-3" data-target="98">0</h2>
                            <p class="text-white">% Satisfacción</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
    
    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
        aboutSection.insertAdjacentHTML('afterend', statsHTML);
        
        const counters = document.querySelectorAll('.counter');
        const statsSection = document.querySelector('.stats-section');
        
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    counters.forEach(counter => {
                        const target = +counter.getAttribute('data-target');
                        const increment = target / 100;
                        let current = 0;
                        
                        const updateCounter = () => {
                            current += increment;
                            if (current < target) {
                                counter.textContent = Math.ceil(current);
                                setTimeout(updateCounter, CONFIG.animationSpeed.counter);
                            } else {
                                counter.textContent = target;
                            }
                        };
                        updateCounter();
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        if (statsSection) statsObserver.observe(statsSection);
        
        console.log('📊 Contador de estadísticas activado');
    }
}

// ===== EFECTO TILT 3D EN CARDS (OPCIONAL) =====
function add3DTiltEffect() {
    if (!CONFIG.effects.tilt3D || Utils.isMobile()) return; // Desactivar en móviles
    
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20; // Reducido para menos intensidad
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
        
        card.style.transition = 'transform 0.3s ease';
    });
    
    console.log('🎲 Efecto 3D Tilt activado');
}

// ===== EFECTO DE TYPING EN EL LOGO =====
function addTypingEffect() {
    const title = document.querySelector('.navbar-brand');
    if (!title) return;
    
    const originalText = title.innerHTML;
    title.innerHTML = '';
    title.style.opacity = '1';
    
    let tempDiv = document.createElement('div');
    tempDiv.innerHTML = originalText;
    
    const span = tempDiv.querySelector('span');
    const spanText = span ? span.textContent : '';
    const restText = tempDiv.textContent.replace(spanText, '');
    
    let i = 0;
    let fullText = spanText + restText;
    
    function type() {
        if (i < fullText.length) {
            if (i < spanText.length) {
                if (i === 0) {
                    title.innerHTML = '<span class="text-primary"></span>';
                }
                title.querySelector('span').textContent += fullText.charAt(i);
            } else {
                title.innerHTML = title.innerHTML + fullText.charAt(i);
            }
            i++;
            setTimeout(type, CONFIG.animationSpeed.typing);
        }
    }
    
    setTimeout(type, 300);
    console.log('⌨️ Efecto typing activado');
}

// ===== EFECTO DE PARALLAX EN CAROUSEL =====
function enhancedParallax() {
    if (!CONFIG.effects.parallax || Utils.isMobile()) return; // Desactivar en móviles por performance
    
    const carouselInner = document.querySelector('.carousel-inner');
    if (!carouselInner) return;
    
    const handleScroll = Utils.throttle(() => {
        const scrolled = window.pageYOffset;
        const speed = 0.3;
        carouselInner.style.transform = `translateY(${scrolled * speed}px)`;
    }, 10);
    
    window.addEventListener('scroll', handleScroll);
    console.log('🌊 Efecto parallax activado');
}

// ===== EFECTO DE HOVER EN NAVBAR ITEMS =====
function enhanceNavbar() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.style.position = 'relative';
        
        const underline = document.createElement('span');
        underline.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 50%;
            width: 0;
            height: 2px;
            background: #0d6efd;
            transition: all 0.3s ease;
            transform: translateX(-50%);
        `;
        link.appendChild(underline);
        
        link.addEventListener('mouseenter', () => {
            underline.style.width = '80%';
        });
        
        link.addEventListener('mouseleave', () => {
            underline.style.width = '0';
        });
    });
    
    console.log('🔗 Efectos de navbar activados');
}

// ===== NAVBAR SCROLL EFFECT =====
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    const handleScroll = Utils.throttle(() => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    }, 10);
    
    window.addEventListener('scroll', handleScroll);
    console.log('📜 Scroll de navbar activado');
}

// ===== SMOOTH SCROLL PARA LINKS =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 70; // Compensar navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    console.log('🎯 Smooth scroll activado');
}

// ===== ANIMACIÓN DE SCROLL REVEAL =====
function initScrollReveal() {
    const elements = document.querySelectorAll('.card, .about-img, .section-header');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(el => {
        el.classList.add('fade-out');
        revealObserver.observe(el);
    });
    
    console.log('👁️ Scroll reveal activado');
}

// ===== INICIALIZAR TODO =====
function init() {
    console.log('🚀 Inicializando efectos CSL...');
    
    // Core
    initPageLoad();
    initNavbarScroll();
    initSmoothScroll();
    initScrollReveal();
    
    // Efectos visuales
    setTimeout(() => {
        createParticles();
        animateCarouselText();
        createRippleEffect();
        createStatsCounter();
        add3DTiltEffect();
        addTypingEffect();
        enhancedParallax();
        enhanceNavbar();
        
        console.log('✅ Todos los efectos activados');
    }, 100);
}

// ===== EJECUTAR =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}