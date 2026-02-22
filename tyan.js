// --- 1. FITUR GELAP/TERANG (DARK MODE) ---
const setupDarkMode = () => {
    // Membuat tombol toggle secara dinamis
    const toggleBtn = document.createElement('button');
    toggleBtn.id = "dark-mode-toggle";
    toggleBtn.innerHTML = "🌙"; // Default icon
    document.body.appendChild(toggleBtn);

    // Cek preferensi di LocalStorage
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        toggleBtn.innerHTML = "☀️";
    }

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        
        // Simpan pilihan ke LocalStorage
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        
        // Ganti icon
        toggleBtn.innerHTML = isDark ? "☀️" : "🌙";
    });
};

// --- 2. FITUR TYPING EFFECT ---
const setupTypingEffect = () => {
    const textElement = document.querySelector('header p');
    const phrases = [
        "Junior Programmer",
        "Game Development Student"
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 150;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            textElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            textElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 150;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typeSpeed = 2000; // Jeda saat selesai mengetik satu kalimat
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    if (textElement) type();
};

// --- 3. FITUR LAZY LOAD (INTERSECTION OBSERVER) ---
const setupLazyLoad = () => {
    const images = document.querySelectorAll('img');
    
    const options = {
        threshold: 0,
        rootMargin: "0px 0px 50px 0px"
    };

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // Jika kamu menggunakan data-src, aktifkan baris bawah:
                // if (img.dataset.src) img.src = img.dataset.src;
                
                img.style.opacity = "1";
                img.style.transition = "opacity 0.5s ease-in-out";
                observer.unobserve(img);
            }
        });
    }, options);

    images.forEach(img => {
        img.style.opacity = "0"; // Mulai dengan transparan untuk efek muncul
        imageObserver.observe(img);
    });
};

// Jalankan semua fungsi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    setupDarkMode();
    setupTypingEffect();
    setupLazyLoad();
});
