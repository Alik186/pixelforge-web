// Вся работа с DOM и обработчики событий

// Блоки плавно появляются, когда попадают в экран
const initReveal = () => {
  const elements = document.querySelectorAll(SELECTORS.reveal);

  if (!('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add(CLASSES.visible));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add(CLASSES.visible);
      observer.unobserve(entry.target);
    });
  }, { threshold: REVEAL_THRESHOLD });

  elements.forEach((element) => observer.observe(element));
};

// Меню-бургер на планшетах и телефонах
const initMobileMenu = () => {
  const burger = document.querySelector(SELECTORS.burger);
  const menu = document.querySelector(SELECTORS.mobileMenu);
  if (!burger || !menu) return;

  const setOpen = (isOpen) => {
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    menu.hidden = !isOpen;
  };

  burger.addEventListener('click', () => setOpen(menu.hidden));

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
};

// Карусель скринов по дуге
const initReel = () => {
  const reel = document.querySelector(SELECTORS.reel);
  if (!reel) return;

  const cards = [...reel.querySelectorAll(SELECTORS.reelCard)];
  const count = cards.length;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const speed = reduceMotion ? 0 : REEL.speed;

  let position = 0;
  let isHover = false;
  let drag = null;
  let wasDragged = false;

  const getCardWidth = () => cards[0].offsetWidth;

  const render = () => {
    const cardWidth = getCardWidth();

    cards.forEach((card, index) => {
      const offset = wrapOffset(index - position, count);
      const { x, z, rotate, layer, opacity } = getCardPosition(offset, cardWidth);

      card.style.transform = `translate(-50%, -50%) translateX(${x.toFixed(1)}px) translateZ(${z.toFixed(1)}px) rotateY(${rotate.toFixed(2)}deg)`;
      card.style.zIndex = String(layer);
      card.style.opacity = String(opacity);
    });
  };

  const tick = () => {
    if (!isHover && !drag) position += speed;
    render();
    requestAnimationFrame(tick);
  };

  reel.addEventListener('mouseenter', () => { isHover = true; });
  reel.addEventListener('mouseleave', () => { isHover = false; });

  reel.addEventListener('pointerdown', (event) => {
    drag = { startX: event.clientX, startPosition: position };
    wasDragged = false;
    reel.classList.add(CLASSES.dragging);
  });

  window.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const shift = event.clientX - drag.startX;
    if (Math.abs(shift) > REEL.dragThreshold) wasDragged = true;
    position = drag.startPosition - shift / (getCardWidth() * REEL.gap);
  });

  window.addEventListener('pointerup', () => {
    if (!drag) return;
    drag = null;
    reel.classList.remove(CLASSES.dragging);
  });

  // После перетаскивания клик по карточке не должен открывать ссылку
  reel.addEventListener('click', (event) => {
    if (!wasDragged) return;
    event.preventDefault();
    wasDragged = false;
  }, true);

  window.addEventListener('resize', render);
  render();
  requestAnimationFrame(tick);
};

// Фильтр в блоке "Все работы"
const initWorksFilter = () => {
  const buttons = document.querySelectorAll(SELECTORS.filter);
  const items = document.querySelectorAll(SELECTORS.workItem);

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const { filter } = button.dataset;

      buttons.forEach((item) => item.classList.toggle(CLASSES.active, item === button));
      items.forEach((item) => {
        item.hidden = !matchesFilter(item.dataset.kind, filter);
      });
    });
  });
};

// Карусель отзывов: стрелки листают по одной карточке, крайние стрелки гаснут
const initReviews = () => {
  const track = document.querySelector(SELECTORS.reviewsTrack);
  const arrows = document.querySelectorAll(SELECTORS.reviewsArrow);
  if (!track || !arrows.length) return;

  const getMax = () => track.scrollWidth - track.clientWidth;

  const getStep = () => {
    const [first, second] = track.querySelectorAll(SELECTORS.reviewsItem);
    return second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
  };

  const updateArrows = () => {
    // Если все карточки помещаются, листать нечего и стрелки прячутся
    arrows.forEach((arrow) => {
      arrow.hidden = getMax() <= 1;
      arrow.disabled = !canScroll(track.scrollLeft, Number(arrow.dataset.direction), getMax());
    });
  };

  arrows.forEach((arrow) => {
    arrow.addEventListener('click', () => {
      const direction = Number(arrow.dataset.direction);
      track.scrollTo({ left: getReviewsScroll(track.scrollLeft, getStep(), direction, getMax()) });
    });
  });

  track.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  updateArrows();
};

// Цель в Метрике, когда человек нажимает любую кнопку "Написать в Telegram"
const initGoals = () => {
  document.querySelectorAll(SELECTORS.telegramLink).forEach((link) => {
    link.addEventListener('click', () => {
      if (typeof window.ym === 'function') window.ym(METRIKA.id, 'reachGoal', METRIKA.telegramGoal);
    });
  });
};
