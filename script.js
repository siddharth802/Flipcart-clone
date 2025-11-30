const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicators span');
let currentIndex = 0;

function showSlide(index) {
    const slidesContainer = document.querySelector('.slides');
    slidesContainer.style.transform = `translateX(-${index * 100}%)`;

    // Update indicators
    indicators.forEach(dot => dot.classList.remove('active'));
    indicators[index].classList.add('active');
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
}

// Click on indicators
indicators.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        currentIndex = i;
        showSlide(currentIndex);
    });
});

// Auto slide every 5 seconds
setInterval(nextSlide, 5000);

// Show first slide
showSlide(currentIndex);