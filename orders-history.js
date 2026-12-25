// История заказов пользователя.
let ordersList = [];
let currentOrder = null;
let noticeTimer = null;

function initializeOrdersHistoryPage() {
    const tableBody = document.getElementById('orders-table-body');
    const editForm = document.getElementById('edit-order-form');
    const deleteButton = document.getElementById('confirm-delete');

    if (!tableBody || !editForm || !deleteButton) {
        return;
    }

    loadOrdersHistory();

    tableBody.addEventListener('click', function (event) {
        const actionButton = event.target.closest('button[data-action]');

        if (!actionButton) {
            return;
        }

        const orderId = Number(actionButton.getAttribute('data-id'));
        const order = ordersList.find(function (item) {
            return Number(item.id) === orderId;
        });

        if (!order) {
            return;
        }

        if (actionButton.dataset.action === 'view') {
            openViewModal(order);
        } else if (actionButton.dataset.action === 'edit') {
            openEditModal(order);
        } else if (actionButton.dataset.action === 'delete') {
            openDeleteModal(order);
        }
    });

    document.querySelectorAll('[data-close]').forEach(function (button) {
        button.addEventListener('click', function () {
            closeModal(button.dataset.close);
        });
    });

    document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
        overlay.addEventListener('click', function (event) {
            if (event.target === overlay) {
                overlay.hidden = true;
            }
        });
    });

    editForm.addEventListener('submit', saveEditedOrder);
    editForm.querySelectorAll('input[name="delivery_type"]').forEach(function (radio) {
        radio.addEventListener('change', updateEditTimeRules);
    });
    deleteButton.addEventListener('click', deleteCurrentOrder);
}

function getOrdersApiUrl(orderId) {
    let url = API_BASE_URL + '/labs/api/orders';

    if (orderId !== undefined && orderId !== null) {
        url += '/' + encodeURIComponent(orderId);
    }

    return url + '?api_key=' + encodeURIComponent(API_KEY);
}

async function getApiResponse(url, options) {
    const response = await fetch(url, options || {});
    const responseText = await response.text();
    let data = {};

    if (responseText) {
        try {
            data = JSON.parse(responseText);
        } catch (error) {
            data = { message: responseText };
        }
    }

    if (!response.ok || data.error) {
        throw new Error(data.error || data.detail || data.message || 'Ошибка сервера: ' + response.status);
    }

    return data;
}

async function loadOrdersHistory() {
    const message = document.getElementById('orders-message');
    const tableWrap = document.getElementById('orders-table-wrap');

    if (typeof API_KEY === 'undefined' || typeof API_BASE_URL === 'undefined' || !API_KEY || API_KEY === 'ВСТАВЬТЕ_СВОЙ_API_KEY') {
        message.textContent = 'Не найден API-ключ. Проверьте файл api-config.js.';
        return;
    }

    message.hidden = false;
    message.textContent = 'Загружаем заказы...';
    tableWrap.hidden = true;

    try {
        const data = await getApiResponse(getOrdersApiUrl());
        if (Array.isArray(data)) {
            ordersList = data;
        } else if (Array.isArray(data.orders)) {
            ordersList = data.orders;
        } else if (Array.isArray(data.items)) {
            ordersList = data.items;
        } else {
            throw new Error('Сервер вернул список заказов в неизвестном формате.');
        }

        ordersList.sort(function (first, second) {
            return new Date(second.created_at).getTime() - new Date(first.created_at).getTime();
        });

        renderOrdersTable();
        message.hidden = true;
        tableWrap.hidden = ordersList.length === 0;
        if (ordersList.length === 0) {
            message.hidden = false;
            message.textContent = 'У вас пока нет оформленных заказов.';
        }
    } catch (error) {
        console.error('Не удалось загрузить историю заказов:', error);
        message.hidden = false;
        message.textContent = 'Не удалось загрузить заказы. ' + error.message;
    }
}

function formatOrderDate(dateValue) {
    if (!dateValue) {
        return '—';
    }

    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) {
        return String(dateValue);
    }

    return date.toLocaleString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function getOrderDishList(order) {
    const fields = [
        { key: 'soup_id', label: 'Суп' },
        { key: 'main_course_id', label: 'Основное блюдо' },
        { key: 'salad_id', label: 'Салат/стартер' },
        { key: 'drink_id', label: 'Напиток' },
        { key: 'dessert_id', label: 'Десерт' }
    ];

    const result = [];

    fields.forEach(function (field) {
        const dishId = Number(order[field.key]);
        if (!dishId) {
            return;
        }

        const dish = dishes.find(function (item) {
            return Number(item.id) === dishId;
        });

        if (dish) {
            result.push({
                field: field.key,
                label: field.label,
                dish: dish
            });
        } else {
            result.push({
                field: field.key,
                label: field.label,
                dish: { id: dishId, name: 'Блюдо #' + dishId, price: 0 }
            });
        }
    });

    return result;
}

function getOrderTotal(order) {
    return getOrderDishList(order).reduce(function (sum, item) {
        return sum + Number(item.dish.price || 0);
    }, 0);
}

function getDeliveryText(order) {
    if (order.delivery_type === 'now') {
        return 'Как можно скорее (с 7:00 до 23:00)';
    }

    return order.delivery_time ? String(order.delivery_time).slice(0, 5) : '—';
}

function renderOrdersTable() {
    const tableBody = document.getElementById('orders-table-body');
    tableBody.innerHTML = '';

    ordersList.forEach(function (order, index) {
        const row = document.createElement('tr');

        addTableCell(row, String(index + 1), 'number-cell');
        addTableCell(row, formatOrderDate(order.created_at), 'date-cell');

        const compositionCell = document.createElement('td');
        compositionCell.className = 'composition-cell';
        const dishNames = getOrderDishList(order).map(function (item) {
            return item.dish.name;
        });
        compositionCell.textContent = dishNames.length ? dishNames.join(', ') : 'Состав заказа не указан';
        row.appendChild(compositionCell);

        addTableCell(row, getOrderTotal(order) + '₽', 'price-cell');
        addTableCell(row, getDeliveryText(order), 'delivery-cell');

        const actionsCell = document.createElement('td');
        actionsCell.className = 'actions-cell';
        actionsCell.appendChild(createActionButton('view', order.id, 'Подробнее', 'Просмотреть заказ'));
        actionsCell.appendChild(createActionButton('edit', order.id, 'Редактирование', 'Редактировать заказ'));
        actionsCell.appendChild(createActionButton('delete', order.id, 'Удаление', 'Удалить заказ'));
        row.appendChild(actionsCell);

        tableBody.appendChild(row);
    });
}

function addTableCell(row, text, className) {
    const cell = document.createElement('td');
    cell.className = className || '';
    cell.textContent = text;
    row.appendChild(cell);
}

function createActionButton(action, orderId, text, title) {
    const button = document.createElement('button');
    const icons = {
        view: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
        edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16.5-.8 4.3 4.3-.8L20 7.5 16.5 4 4 16.5Z"></path><path d="m14.8 5.7 3.5 3.5"></path></svg>',
        delete: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m-9 0 1 14h10l1-14M10 10v7m4-7v7"></path></svg>'
    };

    button.type = 'button';
    button.className = 'table-action ' + action + '-action';
    button.dataset.action = action;
    button.dataset.id = orderId;
    button.title = title;
    button.setAttribute('aria-label', title);
    button.innerHTML = icons[action] || text;
    return button;
}

async function getFullOrder(order) {
    try {
        return await getApiResponse(getOrdersApiUrl(order.id));
    } catch (error) {
        console.warn('Не удалось получить подробности заказа, используем данные списка:', error);
        return order;
    }
}

async function openViewModal(order) {
    currentOrder = await getFullOrder(order);
    const content = document.getElementById('view-modal-content');
    content.innerHTML = '';

    addDetailRow(content, 'Дата оформления', formatOrderDate(currentOrder.created_at));
    addDetailHeading(content, 'Доставка');
    addDetailRow(content, 'Имя получателя', currentOrder.full_name || '—');
    addDetailRow(content, 'Адрес доставки', currentOrder.delivery_address || '—');
    addDetailRow(content, 'Время доставки', getDeliveryText(currentOrder));
    addDetailRow(content, 'Телефон', currentOrder.phone || '—');
    addDetailRow(content, 'Email', currentOrder.email || '—');

    addDetailHeading(content, 'Комментарий');
    const comment = document.createElement('p');
    comment.className = 'detail-comment';
    comment.textContent = currentOrder.comment || 'Без комментария';
    content.appendChild(comment);

    addDetailHeading(content, 'Состав заказа');
    getOrderDishList(currentOrder).forEach(function (item) {
        addDetailRow(content, item.label, item.dish.name + ' (' + item.dish.price + '₽)');
    });

    addDetailHeading(content, 'Стоимость: ' + getOrderTotal(currentOrder) + '₽');
    openModal('view-modal');
}

function addDetailHeading(parent, text) {
    const heading = document.createElement('h4');
    heading.textContent = text;
    parent.appendChild(heading);
}

function addDetailRow(parent, label, value) {
    const row = document.createElement('div');
    row.className = 'detail-row';
    const name = document.createElement('span');
    name.textContent = label;
    const text = document.createElement('span');
    text.textContent = value;
    row.appendChild(name);
    row.appendChild(text);
    parent.appendChild(row);
}

async function openEditModal(order) {
    currentOrder = await getFullOrder(order);
    const form = document.getElementById('edit-order-form');

    form.elements.full_name.value = currentOrder.full_name || '';
    form.elements.delivery_address.value = currentOrder.delivery_address || '';
    form.elements.delivery_time.value = currentOrder.delivery_time ? String(currentOrder.delivery_time).slice(0, 5) : '';
    form.elements.phone.value = currentOrder.phone || '';
    form.elements.email.value = currentOrder.email || '';
    form.elements.comment.value = currentOrder.comment || '';

    form.querySelectorAll('input[name="delivery_type"]').forEach(function (radio) {
        radio.checked = radio.value === currentOrder.delivery_type;
    });

    document.getElementById('edit-order-date').textContent = 'Дата оформления: ' + formatOrderDate(currentOrder.created_at);
    renderEditOrderSummary(currentOrder);
    updateEditTimeRules();
    openModal('edit-modal');
}

function renderEditOrderSummary(order) {
    const summary = document.getElementById('edit-order-summary');
    summary.innerHTML = '';
    getOrderDishList(order).forEach(function (item) {
        const line = document.createElement('p');
        line.textContent = item.label + ': ' + item.dish.name + ' (' + item.dish.price + '₽)';
        summary.appendChild(line);
    });
    const total = document.createElement('strong');
    total.textContent = 'Стоимость: ' + getOrderTotal(order) + '₽';
    summary.appendChild(total);
}

function updateEditTimeRules() {
    const form = document.getElementById('edit-order-form');
    if (!form) {
        return;
    }

    const byTime = form.querySelector('input[name="delivery_type"][value="by_time"]');
    const timeInput = form.elements.delivery_time;
    timeInput.required = byTime.checked;
    timeInput.disabled = !byTime.checked;
    timeInput.min = getEditMinimumTime();
    timeInput.max = '23:00';
    timeInput.step = '300';
}

function getEditMinimumTime() {
    const now = new Date();
    const minutes = Math.ceil((now.getHours() * 60 + now.getMinutes()) / 5) * 5;
    const result = Math.min(23 * 60, Math.max(7 * 60, minutes));
    const hours = Math.floor(result / 60);
    const rest = result % 60;
    return String(hours).padStart(2, '0') + ':' + String(rest).padStart(2, '0');
}

async function saveEditedOrder(event) {
    event.preventDefault();

    if (!currentOrder) {
        return;
    }

    const form = document.getElementById('edit-order-form');
    const deliveryType = form.elements.delivery_type.value;
    const updateData = {
        full_name: form.elements.full_name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim(),
        delivery_address: form.elements.delivery_address.value.trim(),
        delivery_type: deliveryType,
        comment: form.elements.comment.value.trim()
    };

    if (deliveryType === 'by_time') {
        updateData.delivery_time = form.elements.delivery_time.value;
        if (!updateData.delivery_time || updateData.delivery_time < form.elements.delivery_time.min || updateData.delivery_time > '23:00') {
            showOrdersNotice('Выберите корректное время доставки.', true);
            return;
        }
    }

    const saveButton = form.querySelector('button[type="submit"]');
    saveButton.disabled = true;

    try {
        await getApiResponse(getOrdersApiUrl(currentOrder.id), {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updateData)
        });
        closeModal('edit-modal');
        showOrdersNotice('Заказ успешно изменён.');
        await loadOrdersHistory();
    } catch (error) {
        console.error('Ошибка редактирования заказа:', error);
        showOrdersNotice('Не удалось изменить заказ. ' + error.message, true);
    } finally {
        saveButton.disabled = false;
    }
}

function openDeleteModal(order) {
    currentOrder = order;
    openModal('delete-modal');
}

async function deleteCurrentOrder() {
    if (!currentOrder) {
        return;
    }

    const deleteButton = document.getElementById('confirm-delete');
    deleteButton.disabled = true;

    try {
        await getApiResponse(getOrdersApiUrl(currentOrder.id), { method: 'DELETE' });
        closeModal('delete-modal');
        showOrdersNotice('Заказ успешно удалён.');
        currentOrder = null;
        await loadOrdersHistory();
    } catch (error) {
        console.error('Ошибка удаления заказа:', error);
        showOrdersNotice('Не удалось удалить заказ. ' + error.message, true);
    } finally {
        deleteButton.disabled = false;
    }
}

function openModal(id) {
    document.getElementById(id).hidden = false;
}

function closeModal(id) {
    document.getElementById(id).hidden = true;
    if (id === 'view-modal' || id === 'edit-modal' || id === 'delete-modal') {
        currentOrder = null;
    }
}

function showOrdersNotice(message, isError) {
    const notice = document.getElementById('orders-notice');
    notice.textContent = message;
    notice.classList.toggle('error', Boolean(isError));
    notice.hidden = false;

    if (noticeTimer) {
        clearTimeout(noticeTimer);
    }

    noticeTimer = setTimeout(function () {
        notice.hidden = true;
    }, 4000);
}
