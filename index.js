document.addEventListener('DOMContentLoaded', () => {
    const slideData = [
        {
            city: 'Rostov-on-Don<br>LCD Admiral',
            repairTime: '3.5 months',
            area: '81 m2',
            image: './images/image (1).png',
            imageAlt: 'Rostov-on-Don, LCD Admiral'
        },
        {
            city: 'Sochi<br>Thieves',
            repairTime: '4 months',
            area: '105 m2',
            image: './images/image (2).png',
            imageAlt: 'Sochi, Thieves'
        },
        {
            city: 'Rostov-on-Don<br>Patriotic',
            repairTime: '3 months',
            area: '93 m2',
            image: './images/image (3).png',
            imageAlt: 'Rostov-on-Don, Patriotic'
        }
    ];

    const city = document.querySelector('#city');
    const repairTime = document.querySelector('#repair-time');
    const area = document.querySelector('#area');
    const image = document.querySelector('#slide-image');

    const leftArrow = document.querySelector('.slayder-arrow__left');
    const rightArrow = document.querySelector('.slayder-arrow__right');
    const dotsContainer = document.querySelector('.slayder-dots-container');
    const navLinks = document.querySelectorAll('.slayder-links [data-index]');

    const requiredElements = {
        city,
        repairTime,
        area,
        image,
        leftArrow,
        rightArrow,
        dotsContainer
    };

    const missingElements = Object.entries(requiredElements)
        .filter(([, element]) => !element)
        .map(([name]) => name);

        if (missingElements.length > 0) {
            console.error(
                'Слайдер не запущен. В HTML отсутствуют элементы:',
                missingElements.join(', ')
            );
        return;
        }

        if (slideData.length === 0) {
            console.error('Слайдер не запущен: массив slideData пуст.');
            return;
        }

    let currentIndex = 0;

      // Удаляем точки, если слайдер был инициализирован повторно.
      dotsContainer.replaceChildren();

    // Создаём по одной точке для каждого слайда.
    slideData.forEach((_, index) => {
        const dot = document.createElement('button');

        dot.type = 'button';
        dot.classList.add('slayder-dot');
        dot.dataset.index = String(index);
        dot.setAttribute('aria-label', `Перейти к слайду ${index + 1}`);

        dot.addEventListener('click', () => {
            goToSlide(index);
        });

        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.slayder-dot');

    function updateView() {
        const slide = slideData[currentIndex];

        city.innerHTML = slide.city;
        repairTime.textContent = slide.repairTime;
        area.textContent = slide.area;
        image.src = slide.image;
        image.alt = slide.imageAlt;

        navLinks.forEach(link => {
            const isActive = Number(link.dataset.index) === currentIndex;
            link.classList.toggle('active', isActive);

            if (isActive) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
        });

      dots.forEach((dot, index) => {
          const isActive = index === currentIndex;
          dot.classList.toggle('active', isActive);

          if (isActive) {
            dot.setAttribute('aria-current', 'true');
          } else {
            dot.removeAttribute('aria-current');
          }
      });
    }

    function goToSlide(index) {
        // Циклический переход: с последнего слайда на первый и обратно.
        currentIndex = (index + slideData.length) % slideData.length;
        updateView();
    }

    leftArrow.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
    });

    rightArrow.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
    });

    navLinks.forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();

            const index = Number(link.dataset.index);

            if (
                Number.isInteger(index) &&
                index >= 0 &&
                index < slideData.length
            ) {
            goToSlide(index);
            }
        });
    });

    // Показываем первый слайд при загрузке страницы.
    updateView();
});