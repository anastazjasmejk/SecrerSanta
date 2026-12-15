
const names = ["Настя", "Катя", "Наташа", "Лиза"];

// Загружаем сохранённые данные
let registrations = JSON.parse(
    localStorage.getItem("secretRegistrations")
) || {};

let pairs = JSON.parse(
    localStorage.getItem("secretPairs")
) || {};

let used = JSON.parse(
    localStorage.getItem("secretUsed")
) || [];

// Элементы страницы
const registration = document.getElementById("registration");
const lottery = document.getElementById("lottery");

const regName = document.getElementById("regName");
const regFruit = document.getElementById("regFruit");
const regMessage = document.getElementById("regMessage");
const regCounter = document.getElementById("regCounter");

const drawName = document.getElementById("drawName");
const drawButton = document.getElementById("drawButton");
const hideButton = document.getElementById("hideButton");
const drawCounter = document.getElementById("drawCounter");
const result = document.getElementById("result");

// Сохранение данных
function saveData() {
    localStorage.setItem(
        "secretRegistrations",
        JSON.stringify(registrations)
    );

    localStorage.setItem(
        "secretPairs",
        JSON.stringify(pairs)
    );

    localStorage.setItem(
        "secretUsed",
        JSON.stringify(used)
    );
}

// Заполнение списка имён
function fillNames(select, excluded) {
    select.innerHTML =
        '<option value="">Выбрать имя</option>';

    names.forEach(name => {
        if (!excluded.includes(name)) {
            const option = document.createElement("option");

            option.value = name;
            option.textContent = name;

            select.appendChild(option);
        }
    });
}

// ЭТАП 1: регистрация подарка
function registerGift() {
    const name = regName.value;
    const fruit = regFruit.value;

    if (!name || !fruit) {
        alert("Выбери своё имя и фрукт!");
        return;
    }

    if (registrations[name]) {
        alert("Ты уже зарегистрировала подарок!");
        return;
    }

    if (Object.values(registrations).includes(fruit)) {
        alert("Этот фрукт уже зарегистрирован!");
        return;
    }

    registrations[name] = fruit;

    saveData();

    // Скрываем введённую информацию
    regName.value = "";
    regFruit.value = "";

    regMessage.textContent =
        "Подарок зарегистрирован! Передай телефон следующей.";

    // Когда все зарегистрировались
    if (Object.keys(registrations).length === names.length) {
        generatePairs();
    }

    updatePage();
}

// Случайное распределение подарков
function generatePairs() {
    let shuffled;

    do {
        shuffled = [...names];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];
        }

    } while (
        names.some((name, i) => name === shuffled[i])
    );

    pairs = {};

    names.forEach((name, i) => {
        pairs[name] = registrations[shuffled[i]];
    });

    saveData();
}

// ЭТАП 2: показать подарок
function showGift() {
    const name = drawName.value;

    if (!name) {
        alert("Сначала выбери своё имя!");
        return;
    }

    if (used.includes(name)) {
        return;
    }

    if (!pairs[name]) {
        return;
    }

    result.textContent =
        "Тебе достался подарок:\n" + pairs[name];

    used.push(name);

    saveData();

    drawName.disabled = true;
    drawButton.hidden = true;
    hideButton.hidden = false;

    drawCounter.textContent =
        "Получили результат: " + used.length + " из 4";
}

// Скрыть результат
function hideGift() {
    result.textContent = "";

    hideButton.hidden = true;
    drawButton.hidden = false;

    updatePage();
}

// Обновление страницы
function updatePage() {
    const registeredNames = Object.keys(registrations);

    // Если зарегистрировались не все
    if (registeredNames.length < names.length) {
        registration.hidden = false;
        lottery.hidden = true;

        fillNames(regName, registeredNames);

        regCounter.textContent =
            "Зарегистрировано: " +
            registeredNames.length + " из 4";

    } else {
        // Все подарки зарегистрированы
        registration.hidden = true;
        lottery.hidden = false;

        fillNames(drawName, used);

        drawName.disabled = false;
        drawButton.disabled = false;

        drawCounter.textContent =
            "Получили результат: " +
            used.length + " из 4";

        // Все получили подарки
        if (used.length === names.length) {
            result.textContent =
                "Все подарки распределены! 🎉";

            drawName.hidden = true;
            drawButton.hidden = true;
        }
    }
}

// Полный сброс игры
function resetGame() {
    const answer = confirm(
        "Удалить все результаты и начать заново?"
    );

    if (!answer) {
        return;
    }

    localStorage.removeItem("secretRegistrations");
    localStorage.removeItem("secretPairs");
    localStorage.removeItem("secretUsed");

    location.reload();
}

// Восстановление жеребьёвки при необходимости
if (
    Object.keys(registrations).length === names.length &&
    Object.keys(pairs).length !== names.length
) {
    generatePairs();
}

// Запуск программы
updatePage();
