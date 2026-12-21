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

// Пример: добавляем новый пункт в список при клике на кнопку
// (закомментировано, чтобы не мешал — раскомментируй, когда захочешь)
// button.addEventListener('click', function () {
//     const newItem = document.createElement('li');
//     newItem.textContent = 'Новое дело №' + clicks;
//     list.appendChild(newItem);
// });
