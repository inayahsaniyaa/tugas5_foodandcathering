// Initialize Animations
AOS.init({
    duration: 1000,
    once: true
});

// Interactive Hero Image (Parallax)
const heroImg = document.getElementById('hero-img');
document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 1024) {
        const x = (window.innerWidth / 2 - e.clientX) / 40;
        const y = (window.innerHeight / 2 - e.clientY) / 40;
        heroImg.style.transform = `translate(${x}px, ${y}px) rotate(${x/2}deg)`;
    }
});

// Navbar change on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.classList.add('shadow-xl', 'py-2');
        nav.classList.remove('py-4');
    } else {
        nav.classList.remove('shadow-xl', 'py-2');
        nav.classList.add('py-4');
    }
});

// 3. Efek Sticky Navbar Background Change
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('shadow-2xl', 'py-4');
        nav.style.backgroundColor = '#B71C1C'; // Warna merah lebih gelap saat scroll
    } else {
        nav.classList.remove('shadow-2xl', 'py-4');
        nav.style.backgroundColor = '#D32F2F';
    }
});


// Data State
let currentTestimonial = 0;
const cards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
    // Reset classes
    cards.forEach(card => card.classList.remove('active-card'));
    dots.forEach(dot => dot.classList.remove('active-dot'));

    // Set active
    currentTestimonial = index;
    cards[currentTestimonial].classList.add('active-card');
    dots[currentTestimonial].classList.add('active-dot');
}

// Auto-play Testimonial
function nextTestimonial() {
    let nextIndex = (currentTestimonial + 1) % cards.length;
    showTestimonial(nextIndex);
}

let testimonialInterval = setInterval(nextTestimonial, 5000);

// Pause auto-play when user clicks a dot
function handleDotClick(index) {
    clearInterval(testimonialInterval);
    showTestimonial(index);
    // Restart interval after a delay
    testimonialInterval = setInterval(nextTestimonial, 5000);
}

// Tambahkan event listener untuk dots (jika ingin lebih rapi dari inline HTML)
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => handleDotClick(index));
});

// Efek Hover pada Kartu (Scale up slightly)
cards.forEach(card => {
    card.addEventListener('mouseenter', () => clearInterval(testimonialInterval));
    card.addEventListener('mouseleave', () => {
        clearInterval(testimonialInterval);
        testimonialInterval = setInterval(nextTestimonial, 5000);
    });
});

// Inisialisasi Lucide Icons
lucide.createIcons();

// Memastikan script berjalan setelah seluruh elemen HTML selesai dimuat
document.addEventListener("DOMContentLoaded", function() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    } else {
        console.error("Lucide library belum terunduh dengan benar.");
    }
});