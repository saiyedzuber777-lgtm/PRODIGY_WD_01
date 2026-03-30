// Simple script for interactive nav
// Changes nav style on scroll and adds hover effects (though CSS handles most hover)

// Get the nav element
const nav = document.getElementById('main-nav');

// Scroll event listener for nav change and active section
let sections = document.querySelectorAll('section');
window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }

    // Highlight active section
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    // Update active link
    document.querySelectorAll('#main-nav a').forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${current}`) {
            a.classList.add('active');
        }
    });
});

// Optional: Add click to highlight active section (bonus interactivity)
// But keeping it simple as per task

console.log('Nav script loaded! Scroll or hover to see effects.');

