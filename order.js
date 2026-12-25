// Работа выбора блюд на странице «Собрать ланч».
function initializeLunchOrder() {
    const menu = document.querySelector('main');
    const orderPanel = document.getElementById('order-panel');
    const total = document.getElementById('panel-total');
    const orderLink = document.getElementById('order-link');

    if (!menu || !orderPanel || !total || !orderLink) {
        return;
    }

    // Восстанавливаем выбранные блюда после обновления страницы.
    restoreSelectedCards();
    updateLunchOrderPanel();

    menu.addEventListener('click', function (event) {
        const card = event.target.closest('.dish[data-dish]');

        if (!card) {
            return;
        }

        const keyword = card.getAttribute('data-dish');
        const dish = dishes.find(function (item) {
            return item.keyword === keyword;
        });

        if (!dish) {
            return;
        }

        const selected = getSelectedDishMap();
        selected[dish.category] = dish;
        saveSelectedDishMap(selected);

        restoreSelectedCards();
        updateLunchOrderPanel();
    });

    orderLink.addEventListener('click', function (event) {
        if (orderLink.getAttribute('aria-disabled') === 'true') {
            event.preventDefault();
        }
    });
}

function restoreSelectedCards() {
    const availableIds = dishes.map(function (dish) { return Number(dish.id); });
    const savedIds = getSelectedDishIds();
    const validIds = savedIds.filter(function (id) { return availableIds.includes(id); });

    if (validIds.length !== savedIds.length) {
        saveSelectedDishIds(validIds);
    }

    const selected = getSelectedDishMap();

    document.querySelectorAll('.dish.selected').forEach(function (card) {
        card.classList.remove('selected');
    });

    Object.keys(selected).forEach(function (category) {
        const dish = selected[category];

        if (!dish) {
            return;
        }

        const card = document.querySelector('.dish[data-dish="' + dish.keyword + '"]');

        if (card) {
            card.classList.add('selected');
        }
    });
}

function updateLunchOrderPanel() {
    const orderPanel = document.getElementById('order-panel');
    const total = document.getElementById('panel-total');
    const orderLink = document.getElementById('order-link');

    const selected = getSelectedDishMap();
    const selectedIds = getSelectedDishIds();

    if (selectedIds.length === 0) {
        orderPanel.hidden = true;
        return;
    }

    let sum = 0;

    Object.values(selected).forEach(function (dish) {
        if (dish) {
            sum += Number(dish.price);
        }
    });

    total.textContent = sum + '₽';
    orderPanel.hidden = false;

    const message = getOrderValidationMessage(selected);

    if (message !== '') {
        orderLink.setAttribute('aria-disabled', 'true');
        orderLink.setAttribute('tabindex', '-1');
        orderLink.classList.add('disabled');
    } else {
        orderLink.setAttribute('aria-disabled', 'false');
        orderLink.removeAttribute('tabindex');
        orderLink.classList.remove('disabled');
    }
}
