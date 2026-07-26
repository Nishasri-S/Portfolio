const loader = document.getElementById('loader');
window.addEventListener('load', () => {
    if (loader) {
        loader.classList.add('loaded');
        setTimeout(() => loader.remove(), 600);
    }
});

const menuBtn = document.getElementById('menu-btn');
const nav = document.querySelector('.main-nav');
menuBtn?.addEventListener('click', () => {
    nav?.classList.toggle('nav-open');
});

document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav?.classList.remove('nav-open');
    });
});

const revealItems = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });
revealItems.forEach(item => revealObserver.observe(item));

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.main-nav a');
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY + 180;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const id = section.getAttribute('id');
        if (sectionTop <= scrollPosition && sectionTop + sectionHeight > scrollPosition) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
        }
    });
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = contactForm.querySelector('input[name="name"]').value.trim();
        const email = contactForm.querySelector('input[name="email"]').value.trim();
        const message = contactForm.querySelector('textarea[name="message"]').value.trim();

        if (!name || !email || !message) {
            alert('Please complete all fields before sending.');
            return;
        }

        alert(`Thanks ${name}! Your message has been sent.`);
        contactForm.reset();
    });
}
