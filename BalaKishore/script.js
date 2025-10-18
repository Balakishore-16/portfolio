document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Simple scroll animation for sections (example - more complex animations can use Intersection Observer API)
    const sections = document.querySelectorAll('section');
    const options = {
        threshold: 0.4 // When 40% of the section is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            } else {
                // Optional: reset on scroll out for repeated animation, or keep it for one-time animation
                // entry.target.style.opacity = '0';
                // entry.target.style.transform = 'translateY(20px)';
            }
        });
    }, options);

    sections.forEach(section => {
        section.style.opacity = '0'; // Start invisible
        section.style.transform = 'translateY(20px)'; // Start slightly below
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });

    // Form submission (client-side basic example)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! Bala Kishore will get back to you soon.');
            contactForm.reset(); // Clear the form
            // In a real application, you'd send this data to a backend server.
        });
    }

    // You can add more complex animations or interactions here, like
    // dynamically loading project details or interactive skill bars.
});