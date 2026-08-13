/* ==========================================================================
   LÓGICA JAVASCRIPTS PERSONALIZADA (script.js)
   Manejo de Modo Oscuro, Cambio de Idioma (ES/EN), Menú Móvil y Formulario.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Elementos DOM principales
    const themeToggleBtn = document.getElementById('theme-toggle');
    const langToggleBtn = document.getElementById('lang-toggle');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const currentYearSpan = document.getElementById('current-year');

    // Asignar año actual en Footer
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // 2. Modo Oscuro (Dark Mode Toggle)
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        updateThemeIcon(true);
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateThemeIcon(isDark);
    });

    function updateThemeIcon(isDark) {
        const icon = themeToggleBtn.querySelector('i');
        if (isDark) {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    }

    // 3. Cambio de Idioma (Español / Inglés)
    let currentLang = localStorage.getItem('lang') || 'es';
    setLanguage(currentLang);

    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'es' ? 'en' : 'es';
        localStorage.setItem('lang', currentLang);
        setLanguage(currentLang);
    });

    function setLanguage(lang) {
        const elementsToTranslate = document.querySelectorAll('[data-es][data-en]');
        elementsToTranslate.forEach(el => {
            if (lang === 'en') {
                el.textContent = el.getAttribute('data-en');
            } else {
                el.textContent = el.getAttribute('data-es');
            }
        });

        // Actualizar etiqueta del botón
        const langCodeSpan = langToggleBtn.querySelector('.lang-code');
        if (langCodeSpan) {
            langCodeSpan.textContent = lang === 'es' ? 'EN' : 'ES';
        }

        // Traducir Placeholders del Formulario
        if (lang === 'en') {
            document.getElementById('name').placeholder = "Your full name...";
            document.getElementById('email').placeholder = "youremail@example.com";
            document.getElementById('subject').placeholder = "Message subject...";
            document.getElementById('message').placeholder = "Write your message here...";
        } else {
            document.getElementById('name').placeholder = "Tu nombre...";
            document.getElementById('email').placeholder = "tuemail@ejemplo.com";
            document.getElementById('subject').placeholder = "Asunto del mensaje...";
            document.getElementById('message').placeholder = "Escribe tu mensaje aquí...";
        }
    }

    // 4. Menú de Navegación Responsivo (Móvil)
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Cerrar menú al hacer clic en un enlace de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenuToggle.querySelector('i').className = 'fa-solid fa-bars';
            }
        });
    });

    // Highlighting activo al hacer Scroll
    window.addEventListener('scroll', () => {
        let currentSection = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // 5. Simulación de Envío del Formulario de Contacto
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const successMsg = currentLang === 'en' 
            ? 'Thank you! Your message has been sent successfully.' 
            : '¡Gracias! Tu mensaje se ha enviado con éxito.';

        formStatus.textContent = successMsg;
        formStatus.className = 'form-status success';

        contactForm.reset();

        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    });
});
