// Custom cursor tracking
const cursor = document.querySelector('.cursor');
let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = (mouseX - 15) + 'px';
    cursor.style.top = (mouseY - 15) + 'px';
});

// Cursor enlargement on hover
const hoverElements = document.querySelectorAll('a, button, .logo, .chaos-item, .broken-meta-item');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '60px';
        cursor.style.height = '60px';
        cursor.style.background = 'rgba(0, 255, 102, 0.3)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '30px';
        cursor.style.height = '30px';
        cursor.style.background = 'transparent';
    });
});

// Random glitch effect on hover for chaos items
document.querySelectorAll('.chaos-item, .broken-meta-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        const glitchAmount = Math.random() * 4 - 2;
        this.style.transform = `rotate(${glitchAmount}deg) scale(1.05)`;
    });
    
    item.addEventListener('mouseleave', function() {
        const originalRotation = parseFloat(this.getAttribute('data-rotation') || 0);
        this.style.transform = `rotate(${originalRotation}deg)`;
    });
});

// Store original rotations for chaos items
document.querySelectorAll('.chaos-item').forEach((item, index) => {
    const rotations = [-1, 1, -2, 0.5, -1, 2];
    item.setAttribute('data-rotation', rotations[index % rotations.length]);
});

// Store original rotations for broken meta items
document.querySelectorAll('.broken-meta-item').forEach((item, index) => {
    const rotations = [-1, 1, -0.5];
    item.setAttribute('data-rotation', rotations[index]);
});

// Parallax scrolling effect for project hero
const projectHero = document.querySelector('.project-hero');
if (projectHero) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        projectHero.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
}

// Interactive typing effect for hero content (only on home page)
const heroMeta = document.querySelector('.hero-meta');
if (heroMeta) {
    const originalText = heroMeta.innerHTML;
    heroMeta.innerHTML = '';
    let charIndex = 0;
    
    function typeWriter() {
        if (charIndex < originalText.length) {
            heroMeta.innerHTML += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 20);
        }
    }
    
    // Start typing effect after page loads
    setTimeout(typeWriter, 500);
}

// Easter egg: Konami code
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    // Change color scheme temporarily
    document.documentElement.style.setProperty('--accent', '#ff00ff');
    document.documentElement.style.setProperty('--accent2', '#00ffff');
    document.documentElement.style.setProperty('--accent3', '#ffff00');
    
    // Add a fun message
    const message = document.createElement('div');
    message.textContent = '🎮 CHEAT CODE ACTIVATED 🎮';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 40px;
        color: var(--accent);
        z-index: 10000;
        animation: fadeOut 3s forwards;
    `;
    document.body.appendChild(message);
    
    // Remove message after animation
    setTimeout(() => {
        message.remove();
        // Reset colors
        document.documentElement.style.setProperty('--accent', '#00ff66');
        document.documentElement.style.setProperty('--accent2', '#ff00ff');
        document.documentElement.style.setProperty('--accent3', '#00ffff');
    }, 3000);
}

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        0% { opacity: 1; }
        70% { opacity: 1; }
        100% { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Click counter for chaos items - shows how many times clicked
document.querySelectorAll('.chaos-item').forEach((item, index) => {
    let clickCount = 0;
    item.addEventListener('click', function() {
        clickCount++;
        
        // Create click feedback
        const feedback = document.createElement('div');
        feedback.textContent = `CLICKED ${clickCount}x`;
        feedback.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            font-size: 10px;
            color: var(--bg);
            opacity: 0;
            transition: opacity 0.3s;
        `;
        this.appendChild(feedback);
        
        setTimeout(() => {
            feedback.style.opacity = '1';
        }, 10);
    });
});

// Smooth scroll to top when clicking logo
const logoElement = document.querySelector('.logo');
if (logoElement) {
    logoElement.addEventListener('click', (e) => {
        if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
}

// Make sure all links work properly
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        // Only prevent default for internal smooth scrolling, not navigation
        if (href && (href.startsWith('#') || href === '')) {
            e.preventDefault();
        }
    });
});

// Add subtle shake effect to images on hover
document.querySelectorAll('.chaos-image').forEach(image => {
    image.addEventListener('mouseenter', function() {
        let shakeCount = 0;
        const shakeInterval = setInterval(() => {
            if (shakeCount >= 10) {
                clearInterval(shakeInterval);
                this.style.transform = '';
                return;
            }
            const x = Math.random() * 4 - 2;
            const y = Math.random() * 4 - 2;
            this.style.transform = `translate(${x}px, ${y}px)`;
            shakeCount++;
        }, 50);
    });
});

// Log page load for debugging
console.log('%c DEV_SRIVASTAVA.EXE LOADED ', 'background: #00ff66; color: #0a0f0a; font-size: 20px; padding: 10px;');
console.log('%c All glitches intentional ', 'color: #00ff66; font-size: 12px;');