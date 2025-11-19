/* Модальные окна */

/* Находим элементы для модального окна */

// Все кнопки, которые могут открывать модальные окна, по data атрибуту [data-action="modal"]
const openModalBtns = document.querySelectorAll("[data-action='modal']");

const modal = document.querySelector(".modal"); // Модальное окно
const closeModalBtn = document.querySelector("#closeModal"); // Кнопка закрытия модального окна
const modalBody = document.querySelector(".modal__body"); // Блок с контентом модального окна

function openModal () {
    // Обращаемся к модалке и отображаем её, добавляя к ней класс modal--open
    modal.classList.add("modal--open");

    // Добавляем к body класс no-scroll, чтобы запретить скролл на странице
    document.body.classList.add("no-scroll");
}

function closeModal () {
    // Закрываем модальное окно, удаляя у него класс modal--open
    modal.classList.remove("modal--open");

    // Возвращаем скролл на страницу
    document.body.classList.remove("no-scroll");
}

/* Открываем модальное окно при клике по кнопкам */
openModalBtns.forEach(function (item) {

    // Вешаем на них прослушку по клику
    item.addEventListener("click", openModal);
});

/* Закрытие модалки на кнопку закрытия */
closeModalBtn.addEventListener("click", closeModal);

/* Закрытие модалки при клике на оверлее */

// Слушаем клик по модальному окну
modal.addEventListener("click", closeModal);

// Слушаем клик непосредственно внутри модального окна
modalBody.addEventListener("click", function (event) {
    // Запрещаем кликам из содержимого модального окна "всплывать наверх"
    // Чтобы они не доходили до элемента modal и не закрывали модальное окно
    event.stopPropagation();
})

// Закрываем модалку нажатием Escape
document.addEventListener("keydown", function (event) {
    if (event.key == 'Escape') {
        closeModal ();
    }
})