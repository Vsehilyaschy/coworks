/* Аккордеон. Для блока ответы на вопросы */

// Находим все блоки для аккордеона
const topics = document.querySelectorAll(".topic");

// Обходим все блоки аккордеона
topics.forEach(function (topic) {
    // На каждый блок вешаем прослушку по клику
    topic.addEventListener("click", function (event) {
        // Проверяем, был клик внутри кнопки или нет
        // Проверка идёт на то, что клик был совершён на элементе, который размещён внутри кнопки,
        // то есть внутри блока с классом .topic__btn, в нашем случае - это кнопка
        if (event.target.closest(".topic__btn")) {

            // Добавляем/Убираем у блока класс topic--open
            // Если был добавлен - вернётся true, если был убран - вернётся false
            // Возвращаемое значение записываем в константу isOpened
            const isOpened = topic.classList.toggle("topic--open");

            // Находим картинку
            const content = topic.querySelector(".topic__content");
            const img = topic.querySelector(".topic__icon");

            // Проверяем, если мы добавили класс, то блок надо открыть
            // тогда открываем его, отображаем на странице
            if (isOpened) {
                img.src = "./img/icons/btn-minus.svg";
                content.style.maxHeight = content.scrollHeight + "px"; // 260px
            } else {
                img.src = "./img/icons/btn-plus.svg";
                content.style.maxHeight = "0px";
            }
        }
    })
})