// FIFA Project - Main Page JavaScript

// ==================== Scroll Animation ====================
document.addEventListener('DOMContentLoaded', function() {
    
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    });

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    // ==================== Mobile Menu Toggle ====================
    const menuButton = document.querySelector('.menu-toggle');
    const sliderContent = document.querySelector('.slider-content');
    const overlay = document.querySelector('.overlay');
    const closeButton = document.querySelector('.slider_clossingLogo button');

    if (menuButton && sliderContent && overlay) {
        // Open menu
        menuButton.addEventListener('click', () => {
            sliderContent.classList.add('open');
            overlay.classList.add('visible');
        });

        // Close menu
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                sliderContent.classList.remove('open');
                overlay.classList.remove('visible');
            });
        }

        // Close menu when clicking overlay
        overlay.addEventListener('click', () => {
            sliderContent.classList.remove('open');
            overlay.classList.remove('visible');
        });
    }
});

// ==================== Smooth Scroll for Navigation ====================
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}
