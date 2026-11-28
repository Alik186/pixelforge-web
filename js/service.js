// Чистая логика без DOM: расчёты для карусели и фильтра

// Смещение карточки от центра, всегда в пределах от -n/2 до n/2
const wrapOffset = (offset, count) => {
  let result = offset % count;
  if (result < -count / 2) result += count;
  if (result >= count / 2) result -= count;
  return result;
};

// Положение карточки по дуге: сдвиг, глубина, поворот, слой и прозрачность
const getCardPosition = (offset, cardWidth) => {
  const distance = Math.abs(offset);
  const step = Math.min(distance, REEL.maxStep);
  const limited = Math.max(-3, Math.min(3, offset));

  return {
    x: offset * cardWidth * REEL.gap * (1 - step * REEL.squeeze),
    z: -step * REEL.depth,
    rotate: limited * REEL.angle,
    layer: 100 - Math.round(distance * 10),
    opacity: distance > REEL.fadeFrom ? Math.max(0, 1 - (distance - REEL.fadeFrom) * 1.5) : 1,
  };
};

// Подходит ли работа под выбранный фильтр
const matchesFilter = (kind, filter) => filter === 'all' || kind === filter;

// Куда прокрутить ленту отзывов: на одну карточку вперёд или назад, не выходя за края
const getReviewsScroll = (current, step, direction, max) => Math.max(0, Math.min(max, current + step * direction));

// Можно ли ещё листать в эту сторону
const canScroll = (current, direction, max) => (direction < 0 ? current > 1 : current < max - 1);
