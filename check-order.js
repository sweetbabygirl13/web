// Проверяем, соответствует ли выбранный заказ одному из пяти комбо.
function getOrderValidationMessage(selected) {
    const hasSoup = selected.soup !== null;
    const hasMain = selected.main !== null;
    const hasSalad = selected.salad !== null;
    const hasDrink = selected.drink !== null;
    const hasDessert = selected.dessert !== null;

    const hasAnyDish = hasSoup || hasMain || hasSalad || hasDrink || hasDessert;

    if (!hasAnyDish) {
        return 'Ничего не выбрано. Выберите блюда для заказа';
    }

    if (!hasSoup && !hasMain && !hasSalad) {
        return 'Выберите главное блюдо';
    }

    if (hasSalad && !hasSoup && !hasMain) {
        return 'Выберите суп или главное блюдо';
    }

    if (hasSoup && !hasMain && !hasSalad) {
        return 'Выберите главное блюдо/салат/стартер';
    }

    if (!hasDrink) {
        return 'Выберите напиток';
    }

    // Разрешены: главное блюдо + напиток либо суп + салат + напиток.
    if (hasMain || (hasSoup && hasSalad)) {
        return '';
    }

    return 'Выберите главное блюдо или салат/стартер';
}

function showOrderNotification(message) {
    // Не открываем несколько уведомлений одновременно.
    if (document.querySelector('.notification-overlay')) {
        return;
    }

    const overlay = document.createElement('div');
    overlay.className = 'notification-overlay';

    const windowBlock = document.createElement('div');
    windowBlock.className = 'notification-window';
    windowBlock.setAttribute('role', 'dialog');
    windowBlock.setAttribute('aria-modal', 'true');

    const messageBlock = document.createElement('p');
    messageBlock.className = 'notification-message';
    messageBlock.textContent = message;

    const okButton = document.createElement('button');
    okButton.type = 'button';
    okButton.className = 'notification-button';
    okButton.textContent = 'Окей 👌';
    okButton.addEventListener('click', function () {
        overlay.remove();
    });

    windowBlock.appendChild(messageBlock);
    windowBlock.appendChild(okButton);
    overlay.appendChild(windowBlock);
    document.body.appendChild(overlay);
}
