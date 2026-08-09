document.addEventListener('DOMContentLoaded', () => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;
  let currentIndex = 0;


  const allLeftArrows = document.querySelectorAll('.slayder-arrow__left');
  const allRightArrows = document.querySelectorAll('.slayder-arrow__right');
  

  const navLinks = Array.from(document.querySelectorAll('[data-index]'));

  function updateView(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    const allDots = document.querySelectorAll('.slayder-dot');
    allDots.forEach(dot => {
      const dotIndex = parseInt(dot.dataset.index, 10);
      dot.classList.toggle('active', dotIndex === index);
    });

    navLinks.forEach(link => {
      const linkIndex = parseInt(link.dataset.index, 10);
      link.classList.toggle('active', linkIndex === index);
    });

  }

  slides.forEach((slide) => {
    const container = slide.querySelector('.slayder-dots-container');
    if (!container) return;

    if (container.querySelector('.slayder-dot')) return;

    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.classList.add('slayder-dot');
      dot.dataset.index = String(i);
      if (i === 0) dot.classList.add('active');

      dot.addEventListener('click', () => goToSlide(i));
      container.appendChild(dot);
    }
  });

  function goToSlide(index) {
    let newIndex = index;
    
    if (newIndex >= totalSlides) newIndex = 0;
    if (newIndex < 0) newIndex = totalSlides - 1;
    
    updateView(newIndex);
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  allLeftArrows.forEach(btn => {
    btn.addEventListener('click', prevSlide);
  });

  allRightArrows.forEach(btn => {
    btn.addEventListener('click', nextSlide);
  });

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetIndex = parseInt(link.dataset.index, 10);
      if (!isNaN(targetIndex)) {
        goToSlide(targetIndex);
      }
    });
  });

  updateView(0);
});
