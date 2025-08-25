// MainMenu/script.js

// Единая функция для обновления времени
function updateTime() {
    const options = { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric',
        hour: '2-digit', 
        minute: '2-digit'
    };
    
    const timeElement = document.querySelector('.time-info span');
    if(timeElement) {
        timeElement.textContent = new Date().toLocaleString('ru-RU', options);
    }
}

// Инициализация обновления времени
function initTimeUpdater() {
    updateTime();
    setInterval(updateTime, 1000);
}

// Функция загрузки контента
function loadContent(path) {
    const iframe = document.getElementById('content-frame');
    const basePath = '../../public/Menu/';
    
    iframe.src = basePath + path;
    iframe.onerror = () => {
        console.error('Ошибка загрузки:', path);
        iframe.srcdoc = `<h1>Ошибка загрузки</h1><p>Страница ${path} не найдена</p>`;
    };
}

// Обработка кликов в меню
function handleMenuClick() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            // Удаляем активный класс
            document.querySelectorAll('.menu-item').forEach(i => 
                i.classList.remove('active'));
            
            // Добавляем активный класс
            this.classList.add('active');
            
            // Загружаем контент
            const target = this.dataset.target;
            if(target) {
                loadContent(target);
                console.log(`Выбрано: ${this.querySelector('span').textContent}`);
            }
        });
    });
}

// Инициализация iframe
function initIframe() {
    const defaultPage = 'Lessons/index.html';
    loadContent(defaultPage);
    
    // Отмечаем активный пункт по умолчанию
    document.querySelector(`[data-target="${defaultPage}"]`)?.classList.add('active');
}

// Общая инициализация
function init() {
    initTimeUpdater();
    handleMenuClick();
    initIframe();
    
    // Инициализация кнопки выхода
    const exitButton = document.getElementById('ExitBtn');
    if(exitButton) {
        exitButton.addEventListener('click', () => {
            window.location.href = '../public/Authorization/index.html';
        });
    }
}

// Запуск при полной загрузке DOM
document.addEventListener('DOMContentLoaded', init);

// Обновление размеров iframe
function updateIframeSize() {
    const iframe = document.querySelector('.responsive-iframe');
    if(iframe) {
        iframe.contentWindow.postMessage({
            type: 'resize',
            width: iframe.offsetWidth,
            height: iframe.offsetHeight
        }, '*');
    }
}

window.addEventListener('resize', updateIframeSize);
updateIframeSize();