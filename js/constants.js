// Статичные данные и настройки, без работы с DOM

const SELECTORS = {
  reveal: '.reveal, .board',
  burger: '.header__burger',
  mobileMenu: '#mobile-menu',
  reel: '.reel',
  reelCard: '.reel__card',
  filter: '.works__filter',
  workItem: '.works__item',
  reviewsTrack: '.reviews__track',
  reviewsItem: '.reviews__item',
  reviewsArrow: '.reviews__arrow',
  telegramLink: 'a[href*="t.me/pixelforge_web"]',
};

const CLASSES = {
  visible: 'is-in',
  active: 'is-active',
  dragging: 'is-drag',
};

const REVEAL_THRESHOLD = 0.15;

const REEL = {
  speed: 0.0016, // на сколько карточек сдвигается карусель за кадр
  gap: 1.12, // расстояние между карточками в ширинах карточки
  squeeze: 0.05, // насколько сближаются дальние карточки
  depth: 110, // на сколько пикселей уходит вглубь каждая следующая карточка
  angle: 16, // поворот карточки на каждый шаг от центра, в градусах
  maxStep: 3.2, // дальше этого шага карточки не уходят вглубь
  fadeFrom: 3.4, // с этого шага карточка начинает исчезать
  dragThreshold: 4, // сколько пикселей нужно протянуть, чтобы это считалось перетаскиванием
};

// Номер счётчика Яндекс.Метрики и цель для кликов по кнопкам Telegram
const METRIKA = {
  id: 114746813,
  telegramGoal: 'telegram',
};
