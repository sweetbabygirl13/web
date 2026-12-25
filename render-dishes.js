// Создаем карточки блюд после получения данных с API.
function renderDishes() {
    // Сортируем блюда по алфавиту перед отображением.
    dishes.sort(function (firstDish, secondDish) {
        return firstDish.name.localeCompare(secondDish.name, 'ru');
    });

    const categories = ['soup', 'main', 'salad', 'drink', 'dessert'];

    categories.forEach(function (category) {
        const dishesBlock = document.querySelector('.dishes[data-category="' + category + '"]');

        if (!dishesBlock) {
            return;
        }

        dishesBlock.innerHTML = '';

        const categoryDishes = dishes.filter(function (dish) {
            return dish.category === category;
        });

        categoryDishes.forEach(function (dish) {
            const dishBlock = document.createElement('div');
            dishBlock.className = 'dish';
            dishBlock.setAttribute('data-dish', dish.keyword);
            dishBlock.setAttribute('data-kind', dish.kind);

            const image = document.createElement('img');
            image.src = dish.image;
            image.alt = dish.name;

            // Если локального PNG нет, пробуем загрузить изображение с API-сервера.
            let fallbackImageUsed = false;
            image.addEventListener('error', function () {
                if (dish.apiImage && !fallbackImageUsed) {
                    fallbackImageUsed = true;
                    image.src = new URL(dish.apiImage, API_BASE_URL + '/').href;
                }
            });

            const price = document.createElement('p');
            price.className = 'price';
            price.textContent = dish.price + '₽';

            const name = document.createElement('p');
            name.className = 'name';
            name.textContent = dish.name;

            const weight = document.createElement('p');
            weight.className = 'weight';
            weight.textContent = dish.count;

            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = 'Добавить';

            dishBlock.appendChild(image);
            dishBlock.appendChild(price);
            dishBlock.appendChild(name);
            dishBlock.appendChild(weight);
            dishBlock.appendChild(button);

            dishesBlock.appendChild(dishBlock);
        });
    });

    // Если фильтр успели выбрать до загрузки меню, применяем его к новым карточкам.
    if (typeof applyActiveFilters === 'function') {
        applyActiveFilters();
    }
}
