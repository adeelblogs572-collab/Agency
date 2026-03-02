// Custom Cursor Movement
const cursor = document.getElementById('cursor');
const cursorBlur = document.getElementById('cursor-blur');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    cursorBlur.animate({
        left: `${e.clientX}px`,
        top: `${e.clientY}px`
    }, { duration: 500, fill: "forwards" });
});

// Veloce Style Split-Text Reveal
const splitTextElements = document.querySelectorAll('.split-text');

splitTextElements.forEach(element => {
    const text = element.innerText;
    element.innerHTML = '';

    text.split(' ').forEach((word, index) => {
        const span = document.createElement('span');
        span.className = 'word';
        span.innerText = word;
        span.style.transitionDelay = `${index * 0.1}s`;
        element.appendChild(span);
        // Add space after word
        element.appendChild(document.createTextNode(' '));
    });
});

// Reveal Animation (General & Words)
const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 150;

    // Word reveal
    document.querySelectorAll('.word').forEach(word => {
        const rect = word.getBoundingClientRect();
        if (rect.top < windowHeight - 50) {
            word.classList.add('visible');
        }
    });

    // General reveal
    document.querySelectorAll('.reveal, .service-card, .innovation-item').forEach(reveal => {
        const revealTop = reveal.getBoundingClientRect().top;
        if (revealTop < windowHeight - revealPoint) {
            reveal.classList.add('revealed');
            reveal.style.opacity = '1';
            reveal.style.transform = 'translateY(0)';
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Interaction Hover Effects
const interactive = document.querySelectorAll('.glass, .btn-primary, .btn-secondary, .innovation-item');
interactive.forEach(elem => {
    elem.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2.5)';
        cursor.style.backgroundColor = 'transparent';
        cursor.style.border = '1px solid #00f2ff';
    });
    elem.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.backgroundColor = '#00f2ff';
        cursor.style.border = 'none';
    });
});

// Magnetic Effect for Buttons
interactive.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = `translate(0px, 0px) scale(1)`;
    });
});

// Veloce Style Hero Image Cycle
const heroImages = document.querySelectorAll('.hero-display-img');
let currentHeroImg = 0;

function nextHeroImg() {
    if (!heroImages.length) return;
    heroImages[currentHeroImg].classList.remove('active');
    currentHeroImg = (currentHeroImg + 1) % heroImages.length;
    heroImages[currentHeroImg].classList.add('active');
}

setInterval(nextHeroImg, 5000);
