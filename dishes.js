const dishes = [
    // Супы
    {
        keyword: 'gaspacho',
        name: 'Гаспачо',
        price: 195,
        category: 'soup',
        count: '350 г',
        image: 'images/soups/gazpacho.png',
        kind: 'veg'
    },
    {
        keyword: 'mushroom_soup',
        name: 'Грибной суп-пюре',
        price: 185,
        category: 'soup',
        count: '330 г',
        image: 'images/soups/mushroom_soup.png',
        kind: 'veg'
    },
    {
        keyword: 'norwegian_soup',
        name: 'Норвежский суп',
        price: 270,
        category: 'soup',
        count: '330 г',
        image: 'images/soups/norwegian_soup.png',
        kind: 'fish'
    },
    {
        keyword: 'ramen',
        name: 'Рамен',
        price: 375,
        category: 'soup',
        count: '425 г',
        image: 'images/soups/ramen.png',
        kind: 'meat'
    },
    {
        keyword: 'tom_yam_with_shrimps',
        name: 'Том ям с креветками',
        price: 650,
        category: 'soup',
        count: '500 г',
        image: 'images/soups/tom_yam.png',
        kind: 'fish'
    },
    {
        keyword: 'chicken_soup',
        name: 'Куриный суп',
        price: 330,
        category: 'soup',
        count: '350 г',
        image: 'images/soups/chicken_soup.png',
        kind: 'meat'
    },

    // Главные блюда
    {
        keyword: 'fried_potatoes_with_mushrooms',
        name: 'Жареная картошка с грибами',
        price: 150,
        category: 'main',
        count: '250 г',
        image: 'images/main_dishes/fried_potatoes_with_mushrooms.png',
        kind: 'veg'
    },
    {
        keyword: 'lasagna',
        name: 'Лазанья',
        price: 385,
        category: 'main',
        count: '310 г',
        image: 'images/main_dishes/lasagna.png',
        kind: 'meat'
    },
    {
        keyword: 'chicken_cutlets_with_mashed_potatoes',
        name: 'Котлеты из курицы с картофельным пюре',
        price: 225,
        category: 'main',
        count: '280 г',
        image: 'images/main_dishes/chicken_cutlets_with_mashed_potatoes.png',
        kind: 'meat'
    },
    {
        keyword: 'fish_cutlet_with_rice_and_asparagus',
        name: 'Рыбная котлета с рисом и спаржей',
        price: 320,
        category: 'main',
        count: '270 г',
        image: 'images/main_dishes/fish_cutlet_with_rice_and_asparagus.png',
        kind: 'fish'
    },
    {
        keyword: 'pizza_margherita',
        name: 'Пицца Маргарита',
        price: 450,
        category: 'main',
        count: '470 г',
        image: 'images/main_dishes/pizza_margherita.png',
        kind: 'veg'
    },
    {
        keyword: 'shrimp_pasta',
        name: 'Паста с креветками',
        price: 340,
        category: 'main',
        count: '280 г',
        image: 'images/main_dishes/shrimp_pasta.png',
        kind: 'fish'
    },

    // Салаты и стартеры
    {
        keyword: 'korean_salad_with_vegetables_and_egg',
        name: 'Корейский салат с овощами и яйцом',
        price: 330,
        category: 'salad',
        count: '250 г',
        image: 'images/salads/korean_salad.png',
        kind: 'veg'
    },
    {
        keyword: 'caesar_with_chicken',
        name: 'Цезарь с цыпленком',
        price: 370,
        category: 'salad',
        count: '220 г',
        image: 'images/salads/caesar_salad.png',
        kind: 'meat'
    },
    {
        keyword: 'caprese_with_mozzarella',
        name: 'Капрезе с моцареллой',
        price: 350,
        category: 'salad',
        count: '235 г',
        image: 'images/salads/caprese.png',
        kind: 'veg'
    },
    {
        keyword: 'tuna_salad',
        name: 'Салат с тунцом',
        price: 480,
        category: 'salad',
        count: '250 г',
        image: 'images/salads/tuna_salad.png',
        kind: 'fish'
    },
    {
        keyword: 'fries_with_caesar_sauce',
        name: 'Картофель фри с соусом Цезарь',
        price: 280,
        category: 'salad',
        count: '235 г',
        image: 'images/salads/fries_with_caesar_sauce.png',
        kind: 'veg'
    },
    {
        keyword: 'fries_with_ketchup',
        name: 'Картофель фри с кетчупом',
        price: 260,
        category: 'salad',
        count: '235 г',
        image: 'images/salads/fries_with_ketchup.png',
        kind: 'veg'
    },

    // Напитки
    {
        keyword: 'orange_juice',
        name: 'Апельсиновый сок',
        price: 120,
        category: 'drink',
        count: '300 мл',
        image: 'images/drinks/orange_juice.png',
        kind: 'cold'
    },
    {
        keyword: 'apple_juice',
        name: 'Яблочный сок',
        price: 90,
        category: 'drink',
        count: '300 мл',
        image: 'images/drinks/apple_juice.png',
        kind: 'cold'
    },
    {
        keyword: 'carrot_juice',
        name: 'Морковный сок',
        price: 110,
        category: 'drink',
        count: '300 мл',
        image: 'images/drinks/carrot_juice.png',
        kind: 'cold'
    },
    {
        keyword: 'cappuccino',
        name: 'Капучино',
        price: 180,
        category: 'drink',
        count: '300 мл',
        image: 'images/drinks/cappuccino.png',
        kind: 'hot'
    },
    {
        keyword: 'green_tea',
        name: 'Зеленый чай',
        price: 100,
        category: 'drink',
        count: '300 мл',
        image: 'images/drinks/green_tea.png',
        kind: 'hot'
    },
    {
        keyword: 'black_tea',
        name: 'Черный чай',
        price: 90,
        category: 'drink',
        count: '300 мл',
        image: 'images/drinks/black_tea.png',
        kind: 'hot'
    },

    // Десерты
    {
        keyword: 'baklava',
        name: 'Пахлава',
        price: 220,
        category: 'dessert',
        count: '300 г',
        image: 'images/desserts/baklava.png',
        kind: 'small'
    },
    {
        keyword: 'cheesecake',
        name: 'Чизкейк',
        price: 240,
        category: 'dessert',
        count: '125 г',
        image: 'images/desserts/cheesecake.png',
        kind: 'small'
    },
    {
        keyword: 'chocolate_cheesecake',
        name: 'Шоколадный чизкейк',
        price: 260,
        category: 'dessert',
        count: '125 г',
        image: 'images/desserts/chocolate_cheesecake.png',
        kind: 'small'
    },
    {
        keyword: 'chocolate_cake',
        name: 'Шоколадный торт',
        price: 270,
        category: 'dessert',
        count: '140 г',
        image: 'images/desserts/chocolate_cake.png',
        kind: 'medium'
    },
    {
        keyword: 'donuts_three_pieces',
        name: 'Пончики (3 штуки)',
        price: 410,
        category: 'dessert',
        count: '350 г',
        image: 'images/desserts/donuts_3.png',
        kind: 'medium'
    },
    {
        keyword: 'donuts_six_pieces',
        name: 'Пончики (6 штук)',
        price: 650,
        category: 'dessert',
        count: '700 г',
        image: 'images/desserts/donuts_6.png',
        kind: 'large'
    }
];
