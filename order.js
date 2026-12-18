const selectedDishes = {
    soup: null,
    main: null,
    salad: null,
    drink: null,
    dessert: null
};

const selectedCards = {
    soup: null,
    main: null,
    salad: null,
    drink: null,
    dessert: null
};

const orderItems = document.getElementById('order-items');
const orderTotal = document.getElementById('order-total');
const totalPrice = document.getElementById('total-price');

const soupInput = document.getElementById('selected-soup');
const mainDishInput = document.getElementById('selected-main-dish');
const saladInput = document.getElementById('selected-salad');
const drinkInput = document.getElementById('selected-drink');
const dessertInput = document.getElementById('selected-dessert');

// При нажатии на карточку добавляем блюдо в заказ.
document.querySelector('main').addEventListener('click', function (event) {
    const dishCard = event.target.closest('.dish');

    if (!dishCard) {
        return;
    }

    const keyword = dishCard.getAttribute('data-dish');

    const selectedDish = dishes.find(function (dish) {
        return dish.keyword === keyword;
    });

    if (!selectedDish) {
        return;
    }

    const category = selectedDish.category;

    // Новое блюдо заменяет предыдущее блюдо той же категории.
    if (selectedCards[category] !== null) {
        selectedCards[category].classList.remove('selected');
    }

    selectedDishes[category] = selectedDish;
    selectedCards[category] = dishCard;
    dishCard.classList.add('selected');

    updateOrder();
});

function addOrderItem(titleText, dish, emptyText) {
    const item = document.createElement('div');
    item.className = 'order-item';

    const title = document.createElement('h4');
    title.textContent = titleText;

    const description = document.createElement('p');

    if (dish) {
        description.textContent = dish.name + ' ' + dish.price + '₽';
    } else {
        description.textContent = emptyText;
    }

    item.appendChild(title);
    item.appendChild(description);
    orderItems.appendChild(item);
}

function updateOrder() {
    const hasSelectedDishes = selectedDishes.soup !== null ||
        selectedDishes.main !== null ||
        selectedDishes.salad !== null ||
        selectedDishes.drink !== null ||
        selectedDishes.dessert !== null;

    orderItems.innerHTML = '';

    if (!hasSelectedDishes) {
        const emptyMessage = document.createElement('p');
        emptyMessage.className = 'empty-order';
        emptyMessage.textContent = 'Ничего не выбрано';
        orderItems.appendChild(emptyMessage);

        orderTotal.hidden = true;
        soupInput.value = '';
        mainDishInput.value = '';
        saladInput.value = '';
        drinkInput.value = '';
        dessertInput.value = '';
        return;
    }

    addOrderItem('Суп', selectedDishes.soup, 'Блюдо не выбрано');
    addOrderItem('Главное блюдо', selectedDishes.main, 'Блюдо не выбрано');
    addOrderItem('Салат/стартер', selectedDishes.salad, 'Блюдо не выбрано');
    addOrderItem('Напиток', selectedDishes.drink, 'Напиток не выбран');
    addOrderItem('Десерт', selectedDishes.dessert, 'Блюдо не выбрано');

    let sum = 0;

    if (selectedDishes.soup) {
        sum += selectedDishes.soup.price;
        soupInput.value = selectedDishes.soup.keyword;
    } else {
        soupInput.value = '';
    }

    if (selectedDishes.main) {
        sum += selectedDishes.main.price;
        mainDishInput.value = selectedDishes.main.keyword;
    } else {
        mainDishInput.value = '';
    }

    if (selectedDishes.salad) {
        sum += selectedDishes.salad.price;
        saladInput.value = selectedDishes.salad.keyword;
    } else {
        saladInput.value = '';
    }

    if (selectedDishes.drink) {
        sum += selectedDishes.drink.price;
        drinkInput.value = selectedDishes.drink.keyword;
    } else {
        drinkInput.value = '';
    }

    if (selectedDishes.dessert) {
        sum += selectedDishes.dessert.price;
        dessertInput.value = selectedDishes.dessert.keyword;
    } else {
        dessertInput.value = '';
    }

    totalPrice.textContent = sum + '₽';
    orderTotal.hidden = false;
}

// Кнопка сброса очищает также выбранные карточки.
document.querySelector('.order-form').addEventListener('reset', function () {
    selectedDishes.soup = null;
    selectedDishes.main = null;
    selectedDishes.salad = null;
    selectedDishes.drink = null;
    selectedDishes.dessert = null;

    selectedCards.soup = null;
    selectedCards.main = null;
    selectedCards.salad = null;
    selectedCards.drink = null;
    selectedCards.dessert = null;

    document.querySelectorAll('.dish.selected').forEach(function (card) {
        card.classList.remove('selected');
    });

    updateOrder();
});
