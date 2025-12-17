// Navigation mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fermer le menu mobile quand on clique sur un lien
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Filtres de produits
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Retirer la classe active de tous les boutons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Ajouter la classe active au bouton cliqué
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        productCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.6s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Animation au scroll
const observerOptions = {
    threshold: 0.1,
     threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
    
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('loaded');
            entry.target.classList.remove('loading'); 
        }
    });
}, observerOptions);

// Observer tous les éléments à animer
document.querySelectorAll(
    '.service-card, .product-card, .about-text, .contact-info, .service-card1, .service-card2'
).forEach(el => {
    el.classList.add('loading');
    observer.observe(el);
});

// Smooth scrolling pour les liens de navigation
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

// Effet de parallaxe sur le hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Animation de la navbar au scroll avec effets améliorés
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Animation des liens de navigation au survol avec effet de particules
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        // Effet de particules au survol
        link.addEventListener('mouseenter', function() {
            // Créer des particules lumineuses
            for (let i = 0; i < 5; i++) {
                createNavParticle(this);
            }
        });
        
        // Effet de vibration légère au clic
        link.addEventListener('click', function(e) {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'navLinkPulse 0.3s ease';
            }, 10);
        });
    });
});

// Fonction pour créer des particules autour des liens de navigation
function createNavParticle(element) {
    const particle = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    particle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 4px;
        height: 4px;
        background: radial-gradient(circle, #FF3D3D, #3b82f6);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: navParticleFloat 1s ease-out forwards;
        box-shadow: 0 0 10px rgba(59, 130, 246, 0.8);
    `;
    
    document.body.appendChild(particle);
    
    // Direction aléatoire
    const angle = Math.random() * Math.PI * 2;
    const distance = 30 + Math.random() * 20;
    const endX = x + Math.cos(angle) * distance;
    const endY = y + Math.sin(angle) * distance;
    
    particle.style.setProperty('--end-x', `${endX}px`);
    particle.style.setProperty('--end-y', `${endY}px`);
    
    setTimeout(() => particle.remove(), 1000);
}

// Ajouter l'animation CSS pour les particules
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes navParticleFloat {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(var(--end-x) - 50%), calc(var(--end-y) - 50%)) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// Compteur animé pour les statistiques
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 16);
}

// Observer pour les compteurs
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.stat h3');
            counters.forEach(counter => {
                const target = parseInt(counter.textContent);
                counter.textContent = '0';
                animateCounter(counter, target);
            });
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    counterObserver.observe(statsSection);
}

// ====== GESTION DU FORMULAIRE DE CONTACT (REDIRECTION VERS PAGE MAILTO) ======
// Gestion du formulaire de contact avec redirection vers TEST_MAILTO.html
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupérer les valeurs du formulaire
        const name = this.querySelector('#name').value;
        const email = this.querySelector('#email').value;
        const subject = this.querySelector('#subject').value;
        const message = this.querySelector('#message').value;
        
        // Sauvegarder les données dans localStorage pour les pré-remplir sur la page suivante
        localStorage.setItem('contact_name', name);
        localStorage.setItem('contact_email', email);
        localStorage.setItem('contact_subject', subject);
        localStorage.setItem('contact_message', message);
        
        // Afficher une notification
        showContactNotification('📧 Redirection vers la page d\'envoi...', 'success');
        
        // Rediriger vers la page TEST_MAILTO.html après 1 seconde
        setTimeout(() => {
            window.location.href = 'TEST_MAILTO.html';
        }, 1000);
    });
}

// Fonction pour afficher les notifications du formulaire de contact
function showContactNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `contact-notification ${type}`;
    
    const icon = type === 'success' ? 'envelope' : 'exclamation-triangle';
    const bgColor = type === 'success' ? '#10b981' : '#ef4444';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1.2rem 1.8rem;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 0.8rem;
        z-index: 3000;
        animation: slideInRight 0.4s ease;
        box-shadow: 0 10px 40px rgba(0,0,0,0.4);
        max-width: 400px;
        font-size: 1rem;
        border: 2px solid rgba(255,255,255,0.2);
    `;
    
    notification.querySelector('i').style.cssText = `
        font-size: 1.5rem;
    `;
    
    document.body.appendChild(notification);
        
        setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 5000);
}

// Animation des cartes de produits au survol
productCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Animation des boutons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Effet de typing pour le titre principal
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Appliquer l'effet de typing au titre principal
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 80);
    }
});

// Lazy loading pour les images
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// Animation de chargement de la page
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Masquer l'écran de chargement s'il existe
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }
});

// Gestion des erreurs d'images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5YTNhZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vbiBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg==';
    });
});

// ====== SYSTÈME DE PANIER ======
let cart = [];
const WHATSAPP_NUMBER = '+212770327609';

// Charger le panier depuis localStorage
function loadCart() {
    const savedCart = localStorage.getItem('ebdigital_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Sauvegarder le panier dans localStorage
function saveCart() {
    localStorage.setItem('ebdigital_cart', JSON.stringify(cart));
}

// Ajouter au panier
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: parseFloat(price),
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    showNotification('Produit ajouté au panier !');
}

// Retirer du panier
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    updateCartUI();
    showNotification('Produit retiré du panier', 'warning');
}

// Mettre à jour la quantité
function updateQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(name);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

// Calculer le total
function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Mettre à jour l'interface du panier
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    // Mettre à jour le compteur
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Mettre à jour les items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Votre panier est vide</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${formatPrice(item.price * item.quantity)} MAD</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity('${item.name}', -1)">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart('${item.name}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
    
    // Mettre à jour le total
    cartTotal.textContent = formatPrice(calculateTotal()) + ' MAD';
}

// Formater le prix
function formatPrice(price) {
    return price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$& ').replace('.', ',');
}

// Afficher notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#f59e0b'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Événements des boutons "Ajouter au panier"
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    
    // Ajouter les événements aux boutons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const name = button.getAttribute('data-name');
            const price = button.getAttribute('data-price');
            addToCart(name, price);
        });
    });
    
    // Ouvrir/Fermer le panier
    const cartIcon = document.getElementById('cartIcon');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    
    cartIcon.addEventListener('click', () => {
        cartModal.classList.add('active');
    });
    
    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });
    
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });
    
    // Checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutModal = document.getElementById('checkoutModal');
    const closeCheckout = document.getElementById('closeCheckout');
    
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Votre panier est vide !', 'warning');
            return;
        }
        cartModal.classList.remove('active');
        checkoutModal.classList.add('active');
    });
    
    closeCheckout.addEventListener('click', () => {
        checkoutModal.classList.remove('active');
    });
    
    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            checkoutModal.classList.remove('active');
        }
    });
    
    // Soumettre la commande
    const checkoutForm = document.getElementById('checkoutForm');
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        sendWhatsAppOrder();
    });
});

// Envoyer la commande via WhatsApp
function sendWhatsAppOrder() {
    const name = document.getElementById('customerName').value;
    const phone = document.getElementById('customerPhone').value;
    const email = document.getElementById('customerEmail').value;
    const address = document.getElementById('customerAddress').value;
    const city = document.getElementById('customerCity').value;
    const notes = document.getElementById('customerNotes').value;
    
    // Construire le message
    let message = `🛒 *NOUVELLE COMMANDE - EB DIGITAL SERVICES*\n\n`;
    message += `👤 *INFORMATIONS CLIENT*\n`;
    message += `Nom: ${name}\n`;
    message += `Téléphone: ${phone}\n`;
    if (email) message += `Email: ${email}\n`;
    message += `Adresse: ${address}\n`;
    message += `Ville: ${city}\n`;
    if (notes) message += `Notes: ${notes}\n`;
    
    message += `\n📦 *DÉTAILS DE LA COMMANDE*\n\n`;
    
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name}\n`;
        message += `   Prix unitaire: ${formatPrice(item.price)} MAD\n`;
        message += `   Quantité: ${item.quantity}\n`;
        message += `   Sous-total: ${formatPrice(item.price * item.quantity)} MAD\n\n`;
    });
    
    message += `💰 *TOTAL: ${formatPrice(calculateTotal())} MAD*\n\n`;
    message += `📅 Date: ${new Date().toLocaleString('fr-FR')}\n`;
    message += `\n✅ Merci pour votre commande !`;
    
    // Encoder le message pour l'URL
    const encodedMessage = encodeURIComponent(message);
    
    // Ouvrir WhatsApp
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
    
    // Vider le panier et fermer les modals
    setTimeout(() => {
        cart = [];
        saveCart();
        updateCartUI();
        document.getElementById('checkoutModal').classList.remove('active');
        document.getElementById('checkoutForm').reset();
        showNotification('Commande envoyée ! Merci pour votre confiance 🎉');
    }, 1000);
}

// Ajouter les styles pour les notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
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
`;
document.head.appendChild(notificationStyles);

// ====== ANIMATIONS AVANCÉES ======

// 1. Effet de particules dans le hero
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
        z-index: 0;
    `;
    hero.appendChild(particlesContainer);
    
    // Créer 50 particules
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 2;
        const left = Math.random() * 100;
        const duration = Math.random() * 20 + 15;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(37, 99, 235, 0.8), rgba(37, 99, 235, 0));
            border-radius: 50%;
            left: ${left}%;
            bottom: -10px;
            animation: floatUp ${duration}s linear ${delay}s infinite;
            box-shadow: 0 0 10px rgba(37, 99, 235, 0.5);
        `;
        
        particlesContainer.appendChild(particle);
    }
}

// 2. Effet 3D sur les cartes au survol
function init3DCardEffect() {
    const cards = document.querySelectorAll('.service-card, .product-card, .service-card1, .service-card2');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

// 3. Curseur personnalisé avec effet
function createCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid #2563eb;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.1s ease;
        transform: translate(-50%, -50%);
    `;
    document.body.appendChild(cursor);
    
    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    cursorFollower.style.cssText = `
        position: fixed;
        width: 40px;
        height: 40px;
        border: 2px solid rgba(37, 99, 235, 0.3);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        transition: all 0.3s ease;
        transform: translate(-50%, -50%);
    `;
    document.body.appendChild(cursorFollower);
    
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });
    
    function animateFollower() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
        requestAnimationFrame(animateFollower);
    }
    animateFollower();
    
    // Effet sur les liens et boutons
    const interactiveElements = document.querySelectorAll('a, button, .btn');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = '40px';
            cursor.style.height = '40px';
            cursor.style.background = 'rgba(37, 99, 235, 0.2)';
            cursorFollower.style.width = '60px';
            cursorFollower.style.height = '60px';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
            cursor.style.background = 'transparent';
            cursorFollower.style.width = '40px';
            cursorFollower.style.height = '40px';
        });
    });
}

// 4. Effet de révélation au scroll avec animations
function initScrollReveal() {
    const reveals = document.querySelectorAll('.service-card, .product-card, .about-text, .contact-item, .service-card1, .service-card2');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    reveals.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px) scale(0.9)';
        element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        revealObserver.observe(element);
    });
}

// 5. Effet de parallaxe avancé
function initAdvancedParallax() {
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                
                // Parallaxe sur le hero
                const hero = document.querySelector('.hero');
                if (hero) {
                    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
                }
                
                // Parallaxe sur les graphiques
                const graphics = document.querySelectorAll('.hero-graphic, .about-graphic');
                graphics.forEach(graphic => {
                    const rect = graphic.getBoundingClientRect();
                    const speed = 0.3;
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        const yPos = -(window.pageYOffset - graphic.offsetTop) * speed;
                        graphic.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.05}deg)`;
                    }
                });
                
                ticking = false;
            });
            
            ticking = true;
        }
    });
}

// 6. Effet de vague sur les boutons
function initWaveEffect() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const x = e.clientX - e.target.offsetLeft;
            const y = e.clientY - e.target.offsetTop;
            
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                left: ${x}px;
                top: ${y}px;
                width: 0;
                height: 0;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                transform: translate(-50%, -50%);
                animation: ripple 0.6s ease-out;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// 7. Effet de glitch sur le titre
function initGlitchEffect() {
    const title = document.querySelector('.hero-title');
    if (!title) return;
    
    const originalText = title.textContent;
    
    setInterval(() => {
        if (Math.random() > 0.95) {
            title.style.textShadow = `
                ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 #ff0000,
                ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 #00ff00,
                ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 #0000ff
            `;
            
            setTimeout(() => {
                title.style.textShadow = 'none';
            }, 50);
        }
    }, 100);
}

// 8. Compteur animé pour les statistiques amélioré
function initEnhancedCounters() {
    const stats = document.querySelectorAll('.stat h3');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent);
                let current = 0;
                const increment = target / 100;
                const duration = 2000;
                const stepTime = duration / 100;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        entry.target.textContent = target + '+';
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = Math.floor(current) + '+';
                    }
                }, stepTime);
                
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => counterObserver.observe(stat));
}

// 9. Effet de rotation infinie sur les icônes
function initIconRotation() {
    const icons = document.querySelectorAll('.service-icon i, .contact-item i');
    
    icons.forEach(icon => {
        icon.parentElement.addEventListener('mouseenter', () => {
            icon.style.animation = 'spin 0.5s ease-in-out';
        });
        
        icon.parentElement.addEventListener('mouseleave', () => {
            icon.style.animation = '';
        });
    });
}

// 10. Loading screen animé
function createLoadingScreen() {
    const loader = document.createElement('div');
    loader.className = 'loader-screen';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-spinner"></div>
            <h2 class="loader-text">EB DIGITAL SERVICES</h2>
            <div class="loader-progress">
                <div class="loader-bar"></div>
            </div>
        </div>
    `;
    
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #1e40af 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        transition: opacity 0.5s ease;
    `;
    
    document.body.appendChild(loader);
    
    // Simuler le chargement
    const progressBar = loader.querySelector('.loader-bar');
    let progress = 0;
    
    const loadInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadInterval);
            
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => loader.remove(), 500);
            }, 500);
        }
        progressBar.style.width = progress + '%';
    }, 100);
}

// Initialiser toutes les animations
document.addEventListener('DOMContentLoaded', () => {
    createLoadingScreen();
    
    setTimeout(() => {
        createParticles();
        init3DCardEffect();
        createCustomCursor();
        initScrollReveal();
        initAdvancedParallax();
        initWaveEffect();
        initGlitchEffect();
        initEnhancedCounters();
        initIconRotation();
    }, 100);
});

// Console log pour le développeur
console.log('🚀 EB DIGITAL SERVICES - Site web chargé avec succès !');
console.log('💻 Développé avec HTML5, CSS3 et JavaScript vanilla');
console.log('📱 Design responsive et moderne');
console.log('🛒 Système de panier avec WhatsApp activé');
console.log('✨ Animations avancées activées !');
