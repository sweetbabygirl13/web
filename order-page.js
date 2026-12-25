// Страница «Оформить заказ».
function initializeOrderPage() {
    const form = document.getElementById('checkout-form');
    const composition = document.getElementById('composition-list');

    if (!form || !composition) {
        return;
    }

    renderOrderPage();

    composition.addEventListener('click', function (event) {
        const removeButton = event.target.closest('.remove-dish');

        if (!removeButton) {
            return;
        }

        const dishId = Number(removeButton.getAttribute('data-id'));
        const updatedIds = getSelectedDishIds().filter(function (id) {
            return id !== dishId;
        });

        saveSelectedDishIds(updatedIds);
        renderOrderPage();
    });

    const submitButton = form.querySelector('button[type="submit"]');

    // Сначала проверяем состав комбо, даже если пользователь еще не заполнил поля.
    submitButton.addEventListener('click', function (event) {
        const message = getOrderValidationMessage(getSelectedDishMap());

        if (message !== '') {
            event.preventDefault();
            showOrderNotification(message);
        }
    });

    form.addEventListener('submit', submitOrder);
    form.addEventListener('reset', function () {
        window.setTimeout(setDeliveryTimeRules, 0);
    });

    form.querySelectorAll('input[name="delivery_type"]').forEach(function (radio) {
        radio.addEventListener('change', setDeliveryTimeRules);
    });

    setDeliveryTimeRules();
}

function renderOrderPage() {
    renderComposition();
    renderOrderSummary();
}

function getSelectedDishesInOrder() {
    const selectedIds = getSelectedDishIds();
    const selectedDishes = [];
    const validIds = [];

    selectedIds.forEach(function (id) {
        const dish = dishes.find(function (item) {
            return Number(item.id) === id;
        });

        if (dish) {
            selectedDishes.push(dish);
            validIds.push(dish.id);
        }
    });

    // Удаляем из localStorage ID, которых уже нет в ответе API.
    if (validIds.length !== selectedIds.length) {
        saveSelectedDishIds(validIds);
    }

    return selectedDishes;
}

function renderComposition() {
    const composition = document.getElementById('composition-list');
    const selectedDishes = getSelectedDishesInOrder();

    composition.innerHTML = '';

    if (selectedDishes.length === 0) {
        const message = document.createElement('p');
        message.className = 'empty-composition';
        message.appendChild(document.createTextNode('Ничего не выбрано. Чтобы добавить блюда в заказ, перейдите на страницу '));

        const link = document.createElement('a');
        link.href = 'lunch.html';
        link.textContent = 'Собрать ланч';

        message.appendChild(link);
        message.appendChild(document.createTextNode('.'));
        composition.appendChild(message);
        return;
    }

    selectedDishes.forEach(function (dish) {
        const card = document.createElement('div');
        card.className = 'dish composition-card';

        const image = document.createElement('img');
        image.src = dish.image;
        image.alt = dish.name;
        image.addEventListener('error', function () {
            if (dish.apiImage) {
                image.src = new URL(dish.apiImage, API_BASE_URL + '/').href;
            }
        }, { once: true });

        const price = document.createElement('p');
        price.className = 'price';
        price.textContent = dish.price + '₽';

        const name = document.createElement('p');
        name.className = 'name';
        name.textContent = dish.name;

        const weight = document.createElement('p');
        weight.className = 'weight';
        weight.textContent = dish.count;

        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.className = 'remove-dish';
        removeButton.setAttribute('data-id', dish.id);
        removeButton.textContent = 'Удалить';

        card.appendChild(image);
        card.appendChild(price);
        card.appendChild(name);
        card.appendChild(weight);
        card.appendChild(removeButton);

        composition.appendChild(card);
    });
}

function renderOrderSummary() {
    const summary = document.getElementById('order-summary');
    const totalBlock = document.getElementById('summary-total');
    const totalPrice = document.getElementById('summary-total-price');
    const selected = getSelectedDishMap();

    const categories = [
        { key: 'soup', title: 'Суп', empty: 'Не выбран' },
        { key: 'main', title: 'Главное блюдо', empty: 'Не выбрано' },
        { key: 'salad', title: 'Салат/стартер', empty: 'Не выбран' },
        { key: 'drink', title: 'Напиток', empty: 'Не выбран' },
        { key: 'dessert', title: 'Десерт', empty: 'Не выбран' }
    ];

    summary.innerHTML = '';
    let sum = 0;
    let count = 0;

    categories.forEach(function (category) {
        const item = document.createElement('div');
        item.className = 'summary-item';

        const title = document.createElement('h4');
        title.textContent = category.title;

        const description = document.createElement('p');

        if (selected[category.key]) {
            const dish = selected[category.key];
            description.textContent = dish.name + ' ' + dish.price + '₽';
            sum += Number(dish.price);
            count += 1;
        } else {
            description.textContent = category.empty;
        }

        item.appendChild(title);
        item.appendChild(description);
        summary.appendChild(item);
    });

    totalPrice.textContent = sum + '₽';
    totalBlock.hidden = count === 0;
}

function setDeliveryTimeRules() {
    const form = document.getElementById('checkout-form');

    if (!form) {
        return;
    }

    const byTime = form.querySelector('input[name="delivery_type"][value="by_time"]');
    const timeInput = document.getElementById('delivery-time');

    if (!byTime || !timeInput) {
        return;
    }

    timeInput.required = byTime.checked;
    timeInput.min = getMinimumDeliveryTime();
    timeInput.max = '23:00';
    timeInput.step = '300';
}

function getMinimumDeliveryTime() {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const roundedMinutes = Math.ceil(currentMinutes / 5) * 5;
    const earliestMinutes = Math.max(7 * 60, roundedMinutes);

    if (earliestMinutes > 23 * 60) {
        return '23:05';
    }

    const hours = Math.floor(earliestMinutes / 60);
    const minutes = earliestMinutes % 60;

    return String(hours).padStart(2, '0') + ':' + String(minutes).padStart(2, '0');
}

function isDeliveryTimeValid() {
    const form = document.getElementById('checkout-form');
    const byTime = form.querySelector('input[name="delivery_type"][value="by_time"]');

    if (!byTime.checked) {
        return true;
    }

    const timeInput = document.getElementById('delivery-time');
    const selectedTime = timeInput.value;

    if (!selectedTime) {
        showOrderNotification('Укажите время доставки.');
        return false;
    }

    setDeliveryTimeRules();

    if (selectedTime < timeInput.min || selectedTime > '23:00') {
        showOrderNotification('Выберите время доставки не раньше текущего времени, с 7:00 до 23:00.');
        return false;
    }

    return true;
}

async function submitOrder(event) {
    event.preventDefault();

    const selected = getSelectedDishMap();
    const message = getOrderValidationMessage(selected);

    if (message !== '') {
        showOrderNotification(message);
        return;
    }

    if (!isDeliveryTimeValid()) {
        return;
    }

    if (typeof API_KEY === 'undefined' || typeof API_BASE_URL === 'undefined' || !API_KEY || API_KEY === 'ВСТАВЬТЕ_СВОЙ_API_KEY') {
        showOrderNotification('Не найден API-ключ. Проверьте файл api-config.js.');
        return;
    }

    const form = document.getElementById('checkout-form');
    const submitButton = form.querySelector('button[type="submit"]');
    const deliveryType = form.querySelector('input[name="delivery_type"]:checked').value;
    const subscribe = document.getElementById('subscribe').checked;

    const orderData = {
        full_name: document.getElementById('customer-name').value.trim(),
        email: document.getElementById('customer-email').value.trim(),
        subscribe: subscribe ? 1 : 0,
        phone: document.getElementById('customer-phone').value.trim(),
        delivery_address: document.getElementById('delivery-address').value.trim(),
        delivery_type: deliveryType,
        comment: document.getElementById('comment').value.trim(),
        drink_id: Number(selected.drink.id)
    };

    if (selected.soup) {
        orderData.soup_id = Number(selected.soup.id);
    }
    if (selected.main) {
        orderData.main_course_id = Number(selected.main.id);
    }
    if (selected.salad) {
        orderData.salad_id = Number(selected.salad.id);
    }
    if (selected.dessert) {
        orderData.dessert_id = Number(selected.dessert.id);
    }
    if (deliveryType === 'by_time') {
        orderData.delivery_time = document.getElementById('delivery-time').value;
    }

    const apiAddress = API_BASE_URL + '/labs/api/orders?api_key=' + encodeURIComponent(API_KEY);

    submitButton.disabled = true;
    submitButton.textContent = 'Отправка...';

    try {
        const response = await fetch(apiAddress, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });

        const responseText = await response.text();
        let result = {};

        if (responseText) {
            try {
                result = JSON.parse(responseText);
            } catch (error) {
                result = {};
            }
        }

        if (!response.ok || result.error) {
            const errorText = result.error || result.detail || result.message || 'Ошибка сервера: ' + response.status;
            throw new Error(errorText);
        }

        // Удаляем выбранные ID только после успешного ответа сервера.
        localStorage.removeItem(ORDER_STORAGE_KEY);
        renderOrderPage();
        form.reset();
        setDeliveryTimeRules();

        let successMessage = 'Заказ успешно оформлен!';
        if (result.id) {
            successMessage += ' Номер заказа: ' + result.id;
        }
        showOrderNotification(successMessage);
    } catch (error) {
        console.error('Ошибка оформления заказа:', error);
        showOrderNotification('Не удалось оформить заказ. ' + error.message + '. Выбранные блюда сохранены.');
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Отправить';
    }
}
