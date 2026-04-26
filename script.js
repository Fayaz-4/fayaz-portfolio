// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
    icon.classList.replace('fa-sun', 'fa-moon');
}

themeToggle.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'dark');
    }
});

// Skills Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const skillCards = document.querySelectorAll('.skill-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        skillCards.forEach(card => {
            if (filterValue === 'all') {
                card.style.display = 'block';
                // Trigger animation reflow
                const progress = card.querySelector('.progress');
                const width = progress.style.width;
                progress.style.width = '0';
                setTimeout(() => { progress.style.width = width; }, 50);
            } else {
                if (card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    // Trigger animation reflow
                    const progress = card.querySelector('.progress');
                    const width = progress.style.width;
                    progress.style.width = '0';
                    setTimeout(() => { progress.style.width = width; }, 50);
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

// Smooth Scrolling for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Remove active class from all nav links
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to clicked link
        this.classList.add('active');

        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // offset for fixed nav
                behavior: 'smooth'
            });
        }
    });
});

// Animate skills on scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progresses = entry.target.querySelectorAll('.progress');
            progresses.forEach(p => {
                const width = p.style.width;
                p.style.width = '0';
                setTimeout(() => {
                    p.style.width = width;
                }, 100);
            });
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const skillsSection = document.querySelector('.skills');
if(skillsSection) {
    observer.observe(skillsSection);
}

// Typing Effect
const textToType = "Full Stack Web Developer";
let charIndex = 0;
let isDeleting = false;
const typewriterElement = document.getElementById("typewriter");

function type() {
    if(!typewriterElement) return;

    if (!isDeleting && charIndex <= textToType.length) {
        typewriterElement.textContent = textToType.substring(0, charIndex);
        charIndex++;
        setTimeout(type, 100);
    } else if (isDeleting && charIndex >= 0) {
        typewriterElement.textContent = textToType.substring(0, charIndex);
        charIndex--;
        setTimeout(type, 50);
    } else {
        isDeleting = !isDeleting;
        const pauseTime = isDeleting ? 2000 : 500;
        setTimeout(type, pauseTime);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    setTimeout(type, 500);
});
