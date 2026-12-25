// Загружаем блюда с API и передаем их скрипту отображения.
async function loadDishes() {
    if (typeof API_KEY === 'undefined' || typeof API_BASE_URL === 'undefined' || !API_KEY || API_KEY === 'ВСТАВЬТЕ_СВОЙ_API_KEY' || API_KEY.trim() === '') {
        showDishesError('Сначала укажите свой API-ключ в файле api-config.js.');
        return;
    }

    const apiAddress = API_BASE_URL + '/labs/api/dishes/default?api_key=' + encodeURIComponent(API_KEY);

    try {
        const response = await fetch(apiAddress);

        if (!response.ok) {
            throw new Error('Ошибка запроса: ' + response.status);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error('Сервер вернул данные в неправильном формате.');
        }

        // Подготавливаем данные API к структуре, которая используется на сайте.
        dishes = data.map(function (dish) {
            return {
                ...dish,
                category: getLocalCategory(dish.category),
                // Оставляем исходный путь API на случай, если локальной картинки нет.
                apiImage: dish.image,
                // Для каждого блюда выбираем правильное локальное PNG по keyword.
                image: getLocalImageByKeyword(dish.keyword, dish.image, dish.name)
            };
        });

        if (document.body.dataset.page === 'lunch') {
            renderDishes();
            initializeLunchOrder();
        } else if (document.body.dataset.page === 'order') {
            initializeOrderPage();
        } else if (document.body.dataset.page === 'orders') {
            initializeOrdersHistoryPage();
        }
    } catch (error) {
        console.error('Не удалось загрузить блюда:', error);
        showDishesError('Не удалось загрузить меню. Проверьте API-ключ и подключение к интернету.');
    }
}

// Приводим названия категорий API к названиям, используемым в HTML и order.js.
function getLocalCategory(category) {
    if (category === 'main-course' || category === 'main_course') {
        return 'main';
    }

    if (category === 'salads-starters' || category === 'salads_starters') {
        return 'salad';
    }

    return category;
}

// Названия файлов PNG в проекте могут отличаться от имен файлов на сервере.
// Поэтому используем keyword блюда, а не только путь image из API.
function getLocalImageByKeyword(keyword, apiImage, dishName) {
    const localImages = {
        // Супы
        gazpacho: 'images/soups/gazpacho.png',
        gaspacho: 'images/soups/gazpacho.png',
        mushroom_soup: 'images/soups/mushroom_soup.png',
        norwegian_soup: 'images/soups/norwegian_soup.png',
        ramen: 'images/soups/ramen.png',
        tom_yam: 'images/soups/tom_yam.png',
        tom_yam_with_shrimps: 'images/soups/tom_yam.png',
        chicken_soup: 'images/soups/chicken_soup.png',

        // Основные блюда
        fried_potatoes_with_mushrooms: 'images/main_dishes/fried_potatoes_with_mushrooms.png',
        lasagna: 'images/main_dishes/lasagna.png',
        chicken_cutlets_with_mashed_potatoes: 'images/main_dishes/chicken_cutlets_with_mashed_potatoes.png',
        fish_cutlet_with_rice_and_asparagus: 'images/main_dishes/fish_cutlet_with_rice_and_asparagus.png',
        pizza_margherita: 'images/main_dishes/pizza_margherita.png',
        shrimp_pasta: 'images/main_dishes/shrimp_pasta.png',

        // Салаты и стартеры
        korean_salad: 'images/salads/korean_salad.png',
        korean_salad_with_vegetables_and_egg: 'images/salads/korean_salad.png',
        caesar_with_chicken: 'images/salads/caesar_salad.png',
        caesar_chicken: 'images/salads/caesar_salad.png',
        caesar_salad: 'images/salads/caesar_salad.png',
        caprese: 'images/salads/caprese.png',
        caprese_with_mozzarella: 'images/salads/caprese.png',
        tuna_salad: 'images/salads/tuna_salad.png',
        fries_with_caesar_sauce: 'images/salads/fries_with_caesar_sauce.png',
        fries_with_ketchup: 'images/salads/fries_with_ketchup.png',

        // Напитки
        orange_juice: 'images/drinks/orange_juice.png',
        apple_juice: 'images/drinks/apple_juice.png',
        carrot_juice: 'images/drinks/carrot_juice.png',
        cappuccino: 'images/drinks/cappuccino.png',
        green_tea: 'images/drinks/green_tea.png',
        black_tea: 'images/drinks/black_tea.png',

        // Десерты
        baklava: 'images/desserts/baklava.png',
        cheesecake: 'images/desserts/cheesecake.png',
        chocolate_cheesecake: 'images/desserts/chocolate_cheesecake.png',
        chocolate_cake: 'images/desserts/chocolate_cake.png',
        donuts_three_pieces: 'images/desserts/donuts_3.png',
        donuts_six_pieces: 'images/desserts/donuts_6.png',
        donuts_3: 'images/desserts/donuts_3.png',
        donuts_6: 'images/desserts/donuts_6.png'
    };

    if (localImages[keyword]) {
        return localImages[keyword];
    }

    // Дополнительная проверка по названию: у разных версий API keyword может отличаться.
    const localImagesByName = {
        'том ям с креветками': 'images/soups/tom_yam.png',
        'жареная картошка с грибами': 'images/main_dishes/fried_potatoes_with_mushrooms.png',
        'котлеты из курицы с картофельным пюре': 'images/main_dishes/chicken_cutlets_with_mashed_potatoes.png',
        'пицца маргарита': 'images/main_dishes/pizza_margherita.png',
        'рыбная котлета с рисом и спаржей': 'images/main_dishes/fish_cutlet_with_rice_and_asparagus.png',
        'картофель фри с кетчупом': 'images/salads/fries_with_ketchup.png',
        'картофель фри с соусом цезарь': 'images/salads/fries_with_caesar_sauce.png',
        'цезарь с цыпленком': 'images/salads/caesar_salad.png',
        'пончики (3 штуки)': 'images/desserts/donuts_3.png',
        'пончики (6 штук)': 'images/desserts/donuts_6.png',
        'апельсиновый сок': 'images/drinks/orange_juice.png',
        'яблочный сок': 'images/drinks/apple_juice.png',
        'морковный сок': 'images/drinks/carrot_juice.png',
        'капучино': 'images/drinks/cappuccino.png',
        'зеленый чай': 'images/drinks/green_tea.png',
        'зелёный чай': 'images/drinks/green_tea.png',
        'черный чай': 'images/drinks/black_tea.png',
        'чёрный чай': 'images/drinks/black_tea.png'
    };

    const normalizedName = (dishName || '').trim().toLowerCase();
    if (localImagesByName[normalizedName]) {
        return localImagesByName[normalizedName];
    }

    // Для неизвестного keyword и названия оставляем преобразование исходного пути API.
    return getLocalImagePath(apiImage);
}

// Запасное преобразование пути API в локальный PNG.
function getLocalImagePath(imagePath) {
    if (!imagePath) {
        return '';
    }

    let path = imagePath;

    if (path.indexOf('http://') === 0 || path.indexOf('https://') === 0) {
        path = new URL(path).pathname;
    }

    path = path.replace(/^\/?images\/default\//i, '');
    path = path.replace(/^\/?images\//i, '');
    path = path.replace(/^\/+/, '');

    const pathParts = path.split('/');
    const folderNames = {
        main_course: 'main_dishes',
        'main-course': 'main_dishes',
        main_dishes: 'main_dishes',
        salads_starters: 'salads',
        salads: 'salads'
    };

    if (pathParts.length > 1 && folderNames[pathParts[0]]) {
        pathParts[0] = folderNames[pathParts[0]];
    }

    let fileName = pathParts[pathParts.length - 1];
    fileName = fileName.replace(/\.(jpg|jpeg)$/i, '.png');
    pathParts[pathParts.length - 1] = fileName;

    return 'images/' + pathParts.join('/');
}

function showDishesError(message) {
    const main = document.querySelector('main');
    const errorMessage = document.createElement('p');
    errorMessage.className = 'api-error';
    errorMessage.textContent = message;
    main.insertBefore(errorMessage, main.firstChild);
}
