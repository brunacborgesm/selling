// Tailwind Configuration
if (typeof tailwind !== 'undefined') {
    tailwind.config = {
        theme: {
            extend: {
                colors: {
                    primary: '#e8304f',
                    nude: '#fdf7f2',
                    rose: '#f5e1da',
                    peach: '#f7dcd1',
                    gold: '#d4af37',
                    softbrown: '#8d776d',
                    darkbrown: '#2d1b15',
                },
                fontFamily: {
                    sans: ['Epilogue', 'sans-serif'],
                },
                borderRadius: {
                    'custom': '12px',
                    '2xl': '24px',
                }
            }
        }
    }
}

// Interactivity Initialization
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('js-enabled');
    const header = document.querySelector('header');
    const mobileMenuBtn = document.querySelector('[aria-label="Open Menu"]');
    const mobileNav = document.querySelector('#mobile-nav');

    // Scroll Header Styling
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('hidden');
            mobileNav.classList.toggle('flex');
        });

        mobileNav.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                mobileNav.classList.add('hidden');
            }
        });
    }

    // Intersection Observer for Reveal Animations
    // Initialize Reveal Animations
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            console.log('Bela Face Observer:', entry.target.tagName, entry.isIntersecting);
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.001 });

    // Mark sections for reveal, excluding Hero which should stay visible
    document.querySelectorAll('section:not(#inicio), .reveal-item, .treatment-card').forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });

    // Handle preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.remove(), 500);
    }
    
    console.log('Bela Face: Scripts Initialized');
});

// Agendamento Logic (Simulated)
function openAgendamento() {
    const msg = "Bela Face: Olá! Gostaria de agendar uma avaliação gratuita. Como funcionam os próximos passos?";
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/5511999999999?text=${encoded}`, '_blank');
}
