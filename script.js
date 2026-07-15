/**
 * Madras Premium Coffee Custom Controller
 */

document.addEventListener('DOMContentLoaded', () => {
    initializeLoaderEngine();
    initializeNavigationSubsystem();
    initializeLiveTimelineStatus();
    initializeCategoryFilters();
    initializeScrollRevealEngine();
});

/* 5. LOADING SCREENS ENGINE DISMISS SEQUENCE */
function initializeLoaderEngine() {
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 500);
            }, 600); // Elegant screen presentation delay hold
        });
    }
}

/* NAVIGATION SYSTEM */
function initializeNavigationSubsystem() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 40) {
            navbar.style.padding = '5px 0';
        } else {
            navbar.style.padding = '12px 0';
        }
    });
}

/* 5:30 AM - 9:30 PM LIVE TIMELINE EVALUATOR */
function initializeLiveTimelineStatus() {
    const badge = document.getElementById('liveStatus');
    const txt = document.getElementById('statusText');
    
    function calculateIST() {
        const d = new Date();
        const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
        const ist = new Date(utc + (3600000 * 5.5));
        
        const hrs = ist.getHours();
        const mins = ist.getMinutes();
        const currentTime = hrs + (mins / 60);
        
        if (currentTime >= 5.5 && currentTime < 21.5) {
            badge.classList.replace('closed', 'open');
            txt.textContent = "We're Open • Welcome for Coffee";
        } else {
            badge.classList.replace('open', 'closed');
            txt.textContent = "We're Closed • Opens at 5:30 AM";
        }
    }
    calculateIST();
    setInterval(calculateIST, 30000);
}

/* MENU CARD SYSTEM FILTERS */
function initializeCategoryFilters() {
    const tabs = document.querySelectorAll('.tab-btn');
    const cards = document.querySelectorAll('.menu-card');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const filter = tab.getAttribute('data-filter');
            
            cards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* 6. INTERACTIVE SMOOTH SCROLL REVEAL ENGINE */
function initializeScrollRevealEngine() {
    const elements = document.querySelectorAll('.reveal');
    
    function triggerReveal() {
        const bottomTrigger = window.innerHeight * 0.88;
        elements.forEach(el => {
            const topLocation = el.getBoundingClientRect().top;
            if (topLocation < bottomTrigger) {
                el.classList.add('visible');
            }
        });
    }
    window.addEventListener('scroll', triggerReveal);
    triggerReveal(); // Dynamic bootstrap execution check
}
