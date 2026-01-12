// Дополнительные интерактивные эффекты
document.addEventListener('DOMContentLoaded', function() {
    
    // Создание дополнительных частиц при движении мыши
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Создаем след из частиц за курсором
        createMouseParticle(mouseX, mouseY);
    });
    
    function createMouseParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'mouse-particle';
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 6px;
            height: 6px;
            background: radial-gradient(circle, rgba(255,255,255,0.8), transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: mouseParticleFade 1s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        // Удаляем частицу через 1 секунду
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }
    
    // Добавляем CSS анимацию для частиц мыши
    const style = document.createElement('style');
    style.textContent = `
        @keyframes mouseParticleFade {
            0% {
                opacity: 1;
                transform: scale(1);
            }
            100% {
                opacity: 0;
                transform: scale(0) translateY(-50px);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Параллакс эффект для кубов
    document.addEventListener('mousemove', function(e) {
        const cubes = document.querySelectorAll('.cube');
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        cubes.forEach((cube, index) => {
            const speed = (index + 1) * 0.02;
            const x = (e.clientX - centerX) * speed;
            const y = (e.clientY - centerY) * speed;
            
            cube.style.transform += ` translate(${x}px, ${y}px)`;
        });
    });
    
    // Интерактивность для сферы
    const sphere = document.querySelector('.sphere');
    if (sphere) {
        sphere.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
            this.style.transform = 'scale(1.2) rotateX(45deg) rotateY(45deg)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        sphere.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
            this.style.transform = 'scale(1)';
        });
    }
    
    // Создание дополнительных плавающих элементов
    function createFloatingElements() {
        const container = document.querySelector('.container');
        
        for (let i = 0; i < 10; i++) {
            const element = document.createElement('div');
            element.className = 'floating-element';
            element.style.cssText = `
                position: absolute;
                width: ${Math.random() * 20 + 10}px;
                height: ${Math.random() * 20 + 10}px;
                background: linear-gradient(45deg, 
                    hsl(${Math.random() * 360}, 70%, 60%), 
                    hsl(${Math.random() * 360}, 70%, 80%));
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                opacity: 0.7;
                animation: floatingElement ${Math.random() * 10 + 5}s ease-in-out infinite;
                animation-delay: ${Math.random() * 5}s;
                pointer-events: none;
                box-shadow: 0 0 20px rgba(255,255,255,0.3);
            `;
            
            container.appendChild(element);
        }
    }
    
    // Добавляем CSS для плавающих элементов
    const floatingStyle = document.createElement('style');
    floatingStyle.textContent = `
        @keyframes floatingElement {
            0%, 100% {
                transform: translateY(0px) translateX(0px) rotate(0deg);
            }
            25% {
                transform: translateY(-30px) translateX(20px) rotate(90deg);
            }
            50% {
                transform: translateY(-60px) translateX(-10px) rotate(180deg);
            }
            75% {
                transform: translateY(-30px) translateX(-30px) rotate(270deg);
            }
        }
    `;
    document.head.appendChild(floatingStyle);
    
    createFloatingElements();
    
    // Эффект свечения при клике
    document.addEventListener('click', function(e) {
        const glow = document.createElement('div');
        glow.className = 'click-glow';
        glow.style.cssText = `
            position: fixed;
            left: ${e.clientX - 50}px;
            top: ${e.clientY - 50}px;
            width: 100px;
            height: 100px;
            background: radial-gradient(circle, rgba(255,255,255,0.6), transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: clickGlow 0.6s ease-out forwards;
        `;
        
        document.body.appendChild(glow);
        
        setTimeout(() => {
            if (glow.parentNode) {
                glow.parentNode.removeChild(glow);
            }
        }, 600);
    });
    
    // CSS для эффекта свечения при клике
    const clickStyle = document.createElement('style');
    clickStyle.textContent = `
        @keyframes clickGlow {
            0% {
                opacity: 1;
                transform: scale(0);
            }
            100% {
                opacity: 0;
                transform: scale(2);
            }
        }
    `;
    document.head.appendChild(clickStyle);
    
    // Автоматическое изменение цветов
    setInterval(() => {
        const particles = document.querySelectorAll('.particle');
        particles.forEach(particle => {
            const hue = Math.random() * 360;
            particle.style.background = `radial-gradient(circle, hsl(${hue}, 70%, 70%), transparent)`;
        });
    }, 3000);
    
    // Добавляем звездное небо
    function createStars() {
        const starsContainer = document.createElement('div');
        starsContainer.className = 'stars-container';
        starsContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;
        
        for (let i = 0; i < 100; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: white;
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: twinkle ${Math.random() * 3 + 1}s ease-in-out infinite alternate;
                animation-delay: ${Math.random() * 3}s;
            `;
            
            starsContainer.appendChild(star);
        }
        
        document.body.appendChild(starsContainer);
    }
    
    // CSS для звезд
    const starsStyle = document.createElement('style');
    starsStyle.textContent = `
        @keyframes twinkle {
            0% { opacity: 0.3; transform: scale(1); }
            100% { opacity: 1; transform: scale(1.5); }
        }
    `;
    document.head.appendChild(starsStyle);
    
    createStars();
});