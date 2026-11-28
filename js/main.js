// Точка входа: запускает всё из dom.js
// Файлы подключены по порядку: constants.js, service.js, dom.js, main.js

// Класс js включает анимации появления, только когда скрипт точно работает
document.documentElement.classList.replace('no-js', 'js');

initReveal();
initMobileMenu();
initReel();
initWorksFilter();
initReviews();
initGoals();
