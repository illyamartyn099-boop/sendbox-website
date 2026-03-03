// === МОБІЛЬНЕ МЕНЮ ===
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger?.addEventListener('click', (e) => {
    e.stopPropagation();
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        navMenu.classList.remove('active');
    }
});

// === КАЛЬКУЛЯТОР ЦІНИ ===
const BASE_PRICE = 150;
const DISCOUNT_PER_ITEM = 50;
const EXTRA_WEIGHT_PRICE = 5;

function updatePrice() {
    const length = parseInt(document.getElementById('length').value) || 0;
    const width = parseInt(document.getElementById('width').value) || 0;
    const height = parseInt(document.getElementById('height').value) || 0;
    const weight = parseFloat(document.getElementById('weight').value) || 0;
    const quantity = parseInt(document.getElementById('quantity').value) || 1;

    document.getElementById('sizeResult').textContent = `${length}×${width}×${height} см`;
    document.getElementById('weightResult').textContent = `${weight} кг`;
    document.getElementById('serviceResult').textContent = getServiceName(document.getElementById('service').value);

    let price = BASE_PRICE;

    if (weight > 40) {
        const extraWeight = weight - 40;
        price += extraWeight * EXTRA_WEIGHT_PRICE;
    }

    document.getElementById('basePrice').textContent = `${price} грн`;

    let totalPrice = price * quantity;
    let discount = 0;

    if (quantity >= 3) {
        discount = DISCOUNT_PER_ITEM * (quantity - 1);
        document.getElementById('discountItem').style.display = 'flex';
        document.getElementById('discount').textContent = `-${discount} грн`;
    } else {
        document.getElementById('discountItem').style.display = 'none';
    }

    totalPrice -= discount;
    document.getElementById('finalPrice').textContent = `${totalPrice} грн`;
}

function getServiceName(service) {
    const services = {
        'nova-poshta': 'Нова Пошта',
        'ukr-poshta': 'УкрПошта',
        'poshta-mist': 'Міст Експрес'
    };
    return services[service] || 'Невідомо';
}

// === СЛУХАЧІ ПОДІЙ ===
document.getElementById('length')?.addEventListener('input', updatePrice);
document.getElementById('width')?.addEventListener('input', updatePrice);
document.getElementById('height')?.addEventListener('input', updatePrice);
document.getElementById('weight')?.addEventListener('input', updatePrice);
document.getElementById('quantity')?.addEventListener('input', updatePrice);
document.getElementById('service')?.addEventListener('change', updatePrice);

// === РЕЙТИНГ ===
const ratingInputs = document.querySelectorAll('.rating-input input');
const ratingValue = document.getElementById('ratingValue');

ratingInputs.forEach(input => {
    input.addEventListener('change', () => {
        const rating = input.value;
        ratingValue.textContent = `${rating} ⭐`;
    });
});

// === ВІДГУКИ ===
let reviews = JSON.parse(localStorage.getItem('reviews')) || [];

function submitReview(event) {
    event.preventDefault();

    const name = document.getElementById('reviewName').value;
    const rating = document.querySelector('.rating-input input:checked');
    const text = document.getElementById('reviewText').value;

    if (!name || !rating || !text) {
        alert('❌ Заповніть усі поля!');
        return;
    }

    const review = {
        id: Date.now(),
        name,
        rating: parseInt(rating.value),
        text,
        date: new Date().toLocaleDateString('uk-UA')
    };

    reviews.unshift(review);
    localStorage.setItem('reviews', JSON.stringify(reviews));

    document.getElementById('reviewName').value = '';
    document.getElementById('reviewText').value = '';
    document.querySelectorAll('.rating-input input').forEach(input => input.checked = false);
    document.getElementById('ratingValue').textContent = '0 ⭐';

    displayReviews();
    alert('✅ Дякуємо за відгук!');
}

function displayReviews() {
    const reviewsList = document.getElementById('reviewsList');
    reviewsList.innerHTML = '';

    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p style="text-align: center; color: #999; padding: 1rem;">Відгуків поки немає</p>';
        return;
    }

    reviews.slice(0, 10).forEach((review, index) => {
        const stars = '⭐'.repeat(review.rating);
        const reviewHTML = `
            <div class="review-item" style="animation-delay: ${index * 0.05}s;">
                <div class="review-header">
                    <div>
                        <div class="review-name">${review.name}</div>
                        <div style="font-size: 0.8rem; color: #999;">${review.date}</div>
                    </div>
                    <div class="review-rating">${stars}</div>
                </div>
                <div class="review-text">${review.text}</div>
            </div>
        `;
        reviewsList.innerHTML += reviewHTML;
    });
}

// === ІНІЦІАЛІЗАЦІЯ ===
document.addEventListener('DOMContentLoaded', () => {
    updatePrice();
    displayReviews();
});