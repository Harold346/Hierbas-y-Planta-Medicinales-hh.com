// ===== NATURAPLANTAS - SCRIPT PRINCIPAL =====
// Funcionalidades para todas las páginas del sitio

class NaturaPlantas {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupAnimations();
        this.setupSearch();
        this.setupFilters();
        this.setupBackToTop();
        this.setupImageLoading();
    }

    // ===== CONFIGURACIÓN DE NAVEGACIÓN =====
    setupNavigation() {
        // Resaltar enlace activo en la navegación
        this.highlightActiveNav();
        
        // Smooth scroll para enlaces internos
        this.setupSmoothScroll();
        
        // Mobile menu toggle (para futura implementación)
        this.setupMobileMenu();
    }

    highlightActiveNav() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('nav a');
        
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref === currentPage || 
                (currentPage === '' && linkHref === 'index.html') ||
                (currentPage.includes('index.html') && linkHref === currentPage)) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupMobileMenu() {
        // Para futura implementación de menú móvil
        console.log('Mobile menu setup ready for implementation');
    }

    // ===== ANIMACIONES =====
    setupAnimations() {
        // Animación de aparición para elementos
        this.setupScrollAnimations();
        
        // Animaciones hover para tarjetas
        this.setupHoverEffects();
        
        // Contador animado (para estadísticas futuras)
        this.setupCounters();
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observar elementos para animación
        document.querySelectorAll('.plant-card, .feature-card, .content-section').forEach(el => {
            observer.observe(el);
        });
    }

    setupHoverEffects() {
        // Efectos hover mejorados para tarjetas
        document.querySelectorAll('.plant-card, .feature-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    setupCounters() {
        // Para futuras implementaciones de contadores
        console.log('Counter animations ready for implementation');
    }

    // ===== BÚSQUEDA Y FILTROS =====
    setupSearch() {
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        
        if (searchInput && searchBtn) {
            searchBtn.addEventListener('click', () => this.performSearch());
            searchInput.addEventListener('keyup', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch();
                }
            });
        }
    }

    performSearch() {
        const searchInput = document.getElementById('searchInput');
        const plantsGrid = document.getElementById('plantsGrid');
        
        if (!searchInput || !plantsGrid) return;

        const searchTerm = searchInput.value.toLowerCase().trim();
        const plantCards = plantsGrid.querySelectorAll('.plant-card');
        let resultsFound = false;

        plantCards.forEach(card => {
            const plantName = card.querySelector('.plant-name').textContent.toLowerCase();
            const plantScientific = card.querySelector('.plant-scientific').textContent.toLowerCase();
            const plantDescription = card.querySelector('.plant-description').textContent.toLowerCase();
            const plantProperties = Array.from(card.querySelectorAll('.property-tag'))
                .map(tag => tag.textContent.toLowerCase())
                .join(' ');

            const searchContent = plantName + ' ' + plantScientific + ' ' + plantDescription + ' ' + plantProperties;
            
            if (searchContent.includes(searchTerm) || searchTerm === '') {
                card.style.display = 'block';
                card.classList.add('fade-in');
                resultsFound = true;
            } else {
                card.style.display = 'none';
            }
        });

        this.showSearchResults(!resultsFound && searchTerm !== '');
    }

    showSearchResults(noResults) {
        let resultsElement = document.getElementById('searchResults');
        
        if (!resultsElement) {
            resultsElement = document.createElement('div');
            resultsElement.id = 'searchResults';
            resultsElement.style.cssText = `
                text-align: center;
                padding: 2rem;
                color: #666;
                font-size: 1.1rem;
            `;
            document.getElementById('plantsGrid').parentNode.insertBefore(resultsElement, document.getElementById('plantsGrid'));
        }

        if (noResults) {
            resultsElement.innerHTML = `
                <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 1.5rem; border-radius: 8px;">
                    <h3 style="color: #856404; margin-bottom: 0.5rem;">🔍 No se encontraron resultados</h3>
                    <p style="color: #856404; margin: 0;">Intenta con otros términos de búsqueda.</p>
                </div>
            `;
        } else {
            resultsElement.innerHTML = '';
        }
    }

    setupFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remover clase active de todos los botones
                filterBtns.forEach(b => b.classList.remove('active'));
                // Añadir clase active al botón clickeado
                btn.classList.add('active');
                
                const filter = btn.getAttribute('data-filter');
                this.filterPlants(filter);
            });
        });
    }

    filterPlants(filter) {
        const plantsGrid = document.getElementById('plantsGrid');
        if (!plantsGrid) return;
        
        const plantCards = plantsGrid.querySelectorAll('.plant-card');

        plantCards.forEach(card => {
            if (filter === 'all') {
                card.style.display = 'block';
                card.classList.add('fade-in');
                return;
            }
            
            const properties = Array.from(card.querySelectorAll('.property-tag'))
                .map(tag => tag.textContent.toLowerCase());
            
            if (properties.includes(filter)) {
                card.style.display = 'block';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
            }
        });
    }

    // ===== BOTÓN VOLVER ARRIBA =====
    setupBackToTop() {
        const backToTopBtn = document.createElement('button');
        backToTopBtn.innerHTML = '↑';
        backToTopBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: var(--secondary-color);
            color: white;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            font-size: 1.2rem;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            transition: all 0.3s ease;
            z-index: 1000;
            opacity: 0;
            transform: translateY(20px);
        `;
        
        document.body.appendChild(backToTopBtn);

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.style.opacity = '1';
                backToTopBtn.style.transform = 'translateY(0)';
            } else {
                backToTopBtn.style.opacity = '0';
                backToTopBtn.style.transform = 'translateY(20px)';
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ===== MANEJO DE IMÁGENES =====
    setupImageLoading() {
        // Lazy loading para imágenes
        const images = document.querySelectorAll('img[data-src]');
        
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

        images.forEach(img => imageObserver.observe(img));
    }

    // ===== UTILIDADES =====
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        const bgColor = type === 'error' ? '#e74c3c' : type === 'success' ? '#27ae60' : '#3498db';
        
        notification.innerHTML = `
            <div style="
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${bgColor};
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 10000;
                animation: slideInRight 0.3s ease-out;
                max-width: 300px;
            ">
                ${message}
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Formatear texto
    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    const app = new NaturaPlantas();
    
    // Añadir estilos para animaciones
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .fade-in {
            animation: fadeIn 0.6s ease-in;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .plant-card, .feature-card {
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
});

// ===== POLYFILLS PARA COMPATIBILIDAD =====
// Intersection Observer polyfill para navegadores antiguos
if (!window.IntersectionObserver) {
    console.warn('IntersectionObserver not supported, loading polyfill...');
    // Aquí iría la carga del polyfill en un proyecto real
}

// ===== MANEJO DE ERRORES =====
window.addEventListener('error', function(e) {
    console.error('Error capturado:', e.error);
});

// ===== OFFLINE SUPPORT =====
window.addEventListener('online', function() {
    console.log('Conexión restaurada');
});

window.addEventListener('offline', function() {
    console.log('Sin conexión');
});