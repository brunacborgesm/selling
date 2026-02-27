// Tailwind Configuration
if (typeof tailwind !== 'undefined') {
    tailwind.config = {
        darkMode: "class",
        theme: {
            extend: {
                colors: {
                    "primary": "#f4c025",
                    "background-light": "#f8f8f5",
                    "background-dark": "#221e10",
                    "accent-teal": "#134e4a",
                    "accent-blue": "#e0f2fe"
                },
                fontFamily: {
                    "display": ["Plus Jakarta Sans", "sans-serif"]
                },
                borderRadius: {
                    "DEFAULT": "0.5rem",
                    "lg": "1rem",
                    "xl": "1.5rem",
                    "full": "9999px"
                },
            },
        },
    };
}

// Interactive Elements
document.addEventListener('DOMContentLoaded', () => {
    console.log('PetzCare script loaded');

    // Smooth scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple reveal animation on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Button interactions
    const agendarButtons = ['btn-agendar-header', 'btn-agendar-hero', 'btn-agendar-spa', 'btn-agendar-cta'];
    agendarButtons.forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', () => {
                alert('Obrigado pelo interesse! Nossa equipe entrará em contato em breve para confirmar seu agendamento.');
            });
        }
    });
});
