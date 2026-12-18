// Фильтруем блюда отдельно в каждой категории.
document.querySelectorAll('.filters').forEach(function (filterBlock) {
    const section = filterBlock.closest('section');
    const dishesBlock = section.querySelector('.dishes');

    filterBlock.addEventListener('click', function (event) {
        const filterButton = event.target.closest('button[data-kind]');

        if (!filterButton) {
            return;
        }

        const wasActive = filterButton.classList.contains('active');
        const filterButtons = filterBlock.querySelectorAll('button');
        const dishCards = dishesBlock.querySelectorAll('.dish');

        // Снимаем выделение со всех фильтров этой категории.
        filterButtons.forEach(function (button) {
            button.classList.remove('active');
        });

        // Если выбранный фильтр нажат повторно, показываем все блюда.
        if (wasActive) {
            dishCards.forEach(function (card) {
                card.hidden = false;
            });
            return;
        }

        filterButton.classList.add('active');
        const selectedKind = filterButton.getAttribute('data-kind');

        dishCards.forEach(function (card) {
            if (card.getAttribute('data-kind') === selectedKind) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }
        });
    });
});
