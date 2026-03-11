// WhatsApp Base Number (Replace with your actual number)
const WHATSAPP_NUMBER = '+2348105664501'; // Format: country code + number (no + symbol)

// Product data
const products = [
    {
        name: 'Velvet Lip',
        price: '$48',
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop',
        description: 'Experience the ultimate in elegance with our signature Velvet Lip collection. Each shade is meticulously crafted to provide rich, luxurious color that lasts all day.',
        features: ['12-hour wear', 'Matte finish', 'Cruelty-free', 'Made in France']
    },
    {
        name: 'Flawless Base',
        price: '$2',
        image: 'https://images.unsplash.com/photo-1565958011504-e8f8dd3c2b3a?w=500&h=500&fit=crop',
        description: 'Our signature foundation blends seamlessly for a second-skin finish. Perfect for all skin tones and types.',
        features: ['Lightweight formula', 'Buildable coverage', 'Long-lasting', 'SPF 15 protection']
    },
    {
        name: 'Radiant Eyes',
        price: '$54',
        image: 'https://images.unsplash.com/photo-1597318972214-ae3a641e129b?w=500&h=500&fit=crop',
        description: 'Twelve carefully curated shades from matte to shimmer for endless eye-makeup possibilities.',
        features: ['12 richly pigmented shades', 'Blendable formula', 'Long-lasting wear', 'Professional quality']
    },
    {
        name: 'Volume Lash',
        price: '$38',
        image: 'https://images.unsplash.com/photo-1599643478818-b3cffb9798e9?w=500&h=500&fit=crop',
        description: 'Award-winning mascara delivers dramatic volume without clumping. Water-resistant formula lasts all day.',
        features: ['Buildable volume', 'Waterproof', 'Defines lashes', 'Smudge-proof']
    },
    {
        name: 'Flush Glow',
        price: '$42',
        image: 'https://images.unsplash.com/photo-1552168324-d612d080c3fd?w=500&h=500&fit=crop',
        description: 'Create a naturally flushed look with our bestselling blush. Blends seamlessly for a soft, airbrushed finish.',
        features: ['Natural finish', 'Highly pigmented', 'Long-lasting', 'Easy to blend']
    },
    {
        name: 'Forever Fix',
        price: '$36',
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&h=500&fit=crop',
        description: 'Professional-grade setting spray keeps makeup flawless for 24 hours. Lightweight, non-sticky formula.',
        features: ['24-hour wear', 'Lightweight feel', 'Humidity-resistant', 'Works with all foundations']
    }
];

function openModal(name, price, type, description, features) {
    const modal = document.getElementById('productModal');
    const product = products.find(p => p.name === name);
    
    if (product) {
        document.getElementById('modalImage').src = product.image;
    }
    
    document.getElementById('modalName').textContent = name;
    document.getElementById('modalPrice').textContent = price;
    document.getElementById('modalDescription').textContent = description;
    
    const featuresList = document.getElementById('modalFeatures');
    featuresList.innerHTML = '';
    features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });

    // WhatsApp link with pre-filled message
    const message = `Hi Mayor Cosmetics, I am interested in the ${name} (${price}). Can you provide more information?`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    document.getElementById('modalWhatsappBtn').href = whatsappUrl;

    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.scroll-reveal');

const reveal = () => {
    revealElements.forEach(element => {
        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            element.classList.add('is-visible');
        }
    });
};

window.addEventListener('scroll', reveal);
// Initial check on page load
reveal();

// Smooth scroll offset for sticky navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href') !== '#') {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});
