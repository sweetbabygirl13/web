// В localStorage храним только ID выбранных блюд.
const ORDER_STORAGE_KEY = 'foodConstructSelectedDishIds';

function getSelectedDishIds() {
    try {
        const savedIds = JSON.parse(localStorage.getItem(ORDER_STORAGE_KEY) || '[]');

        if (!Array.isArray(savedIds)) {
            return [];
        }

        return savedIds
            .map(function (id) { return Number(id); })
            .filter(function (id) { return Number.isFinite(id); });
    } catch (error) {
        return [];
    }
}

function saveSelectedDishIds(ids) {
    const validIds = ids
        .map(function (id) { return Number(id); })
        .filter(function (id) { return Number.isFinite(id); });

    const uniqueIds = Array.from(new Set(validIds));

    if (uniqueIds.length === 0) {
        localStorage.removeItem(ORDER_STORAGE_KEY);
    } else {
        localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(uniqueIds));
    }
}

function getSelectedDishMap() {
    const selected = {
        soup: null,
        main: null,
        salad: null,
        drink: null,
        dessert: null
    };

    const savedIds = getSelectedDishIds();

    savedIds.forEach(function (id) {
        const dish = dishes.find(function (item) {
            return Number(item.id) === id;
        });

        if (dish && Object.prototype.hasOwnProperty.call(selected, dish.category)) {
            selected[dish.category] = dish;
        }
    });

    return selected;
}

function saveSelectedDishMap(selected) {
    const categories = ['soup', 'main', 'salad', 'drink', 'dessert'];
    const ids = [];

    categories.forEach(function (category) {
        if (selected[category]) {
            ids.push(selected[category].id);
        }
    });

    saveSelectedDishIds(ids);
}
