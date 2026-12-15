
const names = ["лимон", "гранат", "банан", "яблоко"];

let pairs = JSON.parse(
    localStorage.getItem("santaPairs")
);

let used = JSON.parse(
    localStorage.getItem("santaUsed")
) || [];

const person = document.getElementById("person");
const result = document.getElementById("result");
const drawButton = document.getElementById("drawButton");
const hideButton = document.getElementById("hideButton");
const counter = document.getElementById("counter");

// Случайное распределение имён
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

    pairs = Object.fromEntries(
        names.map((name, i) => [name, shuffled[i]])
    );

    localStorage.setItem(
        "santaPairs", JSON.stringify(pairs)
    );
}

// Показать результат
function showGift() {
    const name = person.value;

    if (!name) {
        alert("Сначала выбери своё имя!");
        return;
    }

    if (used.includes(name)) {
        return;
    }

    result.textContent =
        "Ты даришь подарок: " + pairs[name] + " 🎁";

    used.push(name);

    localStorage.setItem(
        "santaUsed", JSON.stringify(used)
    );

    person.disabled = true;
    drawButton.disabled = true;
    hideButton.hidden = false;
}

// Скрыть результат
function hideGift() {
    result.textContent = "";
    hideButton.hidden = true;

    updateGame();
}

// Обновить список участников
function updateGame() {
    for (const option of person.options) {
        option.disabled = used.includes(option.value);
    }

    person.value = "";
    person.disabled = used.length === names.length;
    drawButton.disabled = used.length === names.length;

    counter.textContent =
        "Прошли жеребьёвку: " + used.length + " из 4";

    if (used.length === names.length) {
        result.textContent =
            "Все подарки распределены! 🎄";
    }
}

// Начать новую жеребьёвку
function resetGame() {
    const answer = confirm(
        "Начать новую жеребьёвку? Старые результаты будут удалены."
    );

    if (!answer) {
        return;
    }

    used = [];

    localStorage.removeItem("santaPairs");
    localStorage.removeItem("santaUsed");

    generatePairs();
    hideGift();
}

// Запуск программы
if (!pairs) {
    generatePairs();
}

updateGame();
