document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Mobil Menü Toggle İşlemi
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // 2. Dinamik Yıl Güncellemesi
    const yearSpan = document.getElementById("year");
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    // 3. Scroll Duyarlı Akıcı Sayaç Animasyonu
    const counters = document.querySelectorAll('.counter');
    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const suffix = counter.getAttribute('data-suffix') || '';
            const prefix = counter.getAttribute('data-prefix') || '';
            
            const duration = 2000;
            const increment = target / (duration / 16); 
            let currentCount = 0;

            const updateCount = () => {
                currentCount += increment;
                if (currentCount < target) {
                    counter.innerText = prefix + Math.ceil(currentCount) + suffix;
                    requestAnimationFrame(updateCount); 
                } else {
                    counter.innerText = prefix + target + suffix;
                }
            };
            updateCount();
        });
    };

    const observerOptions = { threshold: 0.5 }; 
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    counters.forEach(c => observer.observe(c));

    // 4. Smooth Scroll ve Mobil Menü Otomatik Kapanma
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                if(mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});