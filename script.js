// Находим элементы на странице
const button = document.getElementById('myButton');
const counter = document.getElementById('counter');
const list = document.getElementById('todoList');

// Счётчик нажатий
let clicks = 0;

// Когда нажали кнопку — увеличиваем счётчик
button.addEventListener('click', function () {
    clicks = clicks + 10;
    counter.textContent = clicks;
});
// --- Меню ---
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');

menuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  menu.classList.toggle('open');
});

// Клик мимо меню — закрыть его
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target) && e.target !== menuBtn) {
    menu.classList.remove('open');
  }
});

// --- Переключение новогодней темы ---
const themeToggle = document.getElementById('themeToggle');

function applyTheme(on) {
  document.body.classList.toggle('new-year', on);
  themeToggle.textContent = on ? '🎄 Выключить новогоднюю тему' : '🎄 Новогодняя тема';
  localStorage.setItem('nyTheme', on ? '1' : '0');
}

themeToggle.addEventListener('click', () => {
  applyTheme(!document.body.classList.contains('new-year'));
});

// Восстановить выбор после перезагрузки страницы
if (localStorage.getItem('nyTheme') === '1') {
  applyTheme(true);
}
// === РЕЖИМ ЧТЕНИЯ ===
const readModeBtn = document.getElementById('readModeBtn');

readModeBtn.addEventListener('click', () => {
    const isOn = document.body.classList.toggle('reading-mode');
    readModeBtn.textContent = isOn
        ? '🚪 Обычный режим'
        : '📖 Режим чтения';

    if (isOn) {
        // Прячем декор и снег
        document.querySelectorAll('.snowflake').forEach(f => f.remove());
        document.querySelector('.garland').style.display = 'none';

        // Светлый фон для чтения
        document.body.style.background = '#f8f8f8';
        document.body.style.color = '#222';
        document.body.style.filter = 'none';
    } else {
        // Возвращаем всё как было
        document.querySelector('.garland').style.display = 'flex';
        if (snowEnabled()) createSnow();
        document.body.style.background = '';
        document.body.style.color = '';
    }

    menu.classList.remove('open'); // меню закрывается после выбора
});

// --- Выход ---
document.getElementById('exitBtn').addEventListener('click', () => {
  window.close(); // сработает, если браузер разрешает

  // Если вкладку закрыть нельзя — показываем прощальный экран
  if (!window.closed) {
    const screen = document.createElement('div');
    screen.className = 'exit-screen';
    screen.innerHTML = `
      <p>Спасибо, что были с нами! ❄️</p>
      <button onclick="location.reload()">Вернуться на сайт</button>`;
    document.body.appendChild(screen);
  }
});
document.getElementById('readModeBtn').addEventListener('click', () => {
    const isOn = document.body.classList.toggle('reading-mode');
    document.getElementById('readModeBtn').textContent = isOn 
        ? '🚪 Обычный режим' 
        : '📖 Режим чтения';
    
    // Если включили режим чтения — выключаем снег и убираем декор
    if(isOn) {
        document.querySelectorAll('.snowflake').forEach(f => f.remove());
        document.querySelector('.garland').style.display = 'none';
        document.querySelector('.menu-btn').style.display = 'none';
        // Делаем фон белым, текст черным для контраста
        document.body.style.background = '#fff';
        document.body.style.color = '#333';
        document.body.style.filter = 'none';
    } else {
        // Возвращаем всё как было (снег придется создать заново)
        document.querySelector('.garland').style.display = 'flex';
        document.querySelector('.menu-btn').style.display = 'block';
        if(document.body.classList.contains('new-year')) createSnow();
    }
});


// Пример: добавляем новый пункт в список при клике на кнопку
// (закомментировано, чтобы не мешал — раскомментируй, когда захочешь)
// button.addEventListener('click', function () {
//     const newItem = document.createElement('li');
//     newItem.textContent = 'Новое дело №' + clicks;
//     list.appendChild(newItem);
// });
