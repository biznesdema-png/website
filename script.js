const observerOptions = { threshold: 0.1 };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .about-flex, .section-title, .project-card').forEach(el => {
    el.classList.add('fade-element');
    observer.observe(el);
});