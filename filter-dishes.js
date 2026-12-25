// Применяем активные фильтры отдельно в каждой категории.
function applyActiveFilters() {
    document.querySelectorAll('.filters').forEach(function (filterBlock) {
        const section = filterBlock.closest('section');
        const dishesBlock = section.querySelector('.dishes');
        const activeButton = filterBlock.querySelector('button.active');
        const dishCards = dishesBlock.querySelectorAll('.dish');

        dishCards.forEach(function (card) {
            if (!activeButton || card.getAttribute('data-kind') === activeButton.getAttribute('data-kind')) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }
        });
    });
}

// Обрабатываем нажатия на кнопки фильтров.
document.querySelectorAll('.filters').forEach(function (filterBlock) {
    filterBlock.addEventListener('click', function (event) {
        const filterButton = event.target.closest('button[data-kind]');

        if (!filterButton) {
            return;
        }

        const wasActive = filterButton.classList.contains('active');
        const filterButtons = filterBlock.querySelectorAll('button');

        // Снимаем выделение со всех фильтров этой категории.
        filterButtons.forEach(function (button) {
            button.classList.remove('active');
        });

        // Повторное нажатие отключает фильтр.
        if (!wasActive) {
            filterButton.classList.add('active');
        }

        applyActiveFilters();
    });
});
