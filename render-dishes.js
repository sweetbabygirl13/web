// Сначала сортируем все блюда по алфавиту.
dishes.sort(function (firstDish, secondDish) {
    return firstDish.name.localeCompare(secondDish.name, 'ru');
});

// Выводим блюда в разделы по их категориям.
const categories = ['soup', 'main', 'salad', 'drink', 'dessert'];

categories.forEach(function (category) {
    const dishesBlock = document.querySelector('.dishes[data-category="' + category + '"]');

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
