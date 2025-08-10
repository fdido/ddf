const products = [
    { id: 1, name: 'Red Shirt', price: 25, image: 'https://via.placeholder.com/200x150/ff6f61/ffffff?text=Red+Shirt' },
    { id: 2, name: 'Blue Jeans', price: 40, image: 'https://via.placeholder.com/200x150/2196f3/ffffff?text=Blue+Jeans' },
    { id: 3, name: 'Green Hat', price: 15, image: 'https://via.placeholder.com/200x150/4caf50/ffffff?text=Green+Hat' },
    { id: 4, name: 'Yellow Jacket', price: 60, image: 'https://via.placeholder.com/200x150/ffeb3b/333333?text=Yellow+Jacket' },
    { id: 5, name: 'Black Shoes', price: 80, image: 'https://via.placeholder.com/200x150/000000/ffffff?text=Black+Shoes' }
];

const productsContainer = document.getElementById('products');
const searchInput = document.getElementById('search');
const cartToggle = document.getElementById('cart-toggle');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout');

let cart = [];

function renderProducts(items) {
    productsContainer.innerHTML = '';
    items.forEach(p => {
        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <div class="product-details">
                <h3>${p.name}</h3>
                <p>$${p.price}</p>
                <button data-id="${p.id}">Add to Cart</button>
            </div>
        `;
        productsContainer.appendChild(div);
    });
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = count;
}

function renderCart() {
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `
            ${item.name} x${item.quantity} - $${item.price * item.quantity}
            <button class="remove" data-id="${item.id}">Remove</button>
        `;
        cartItems.appendChild(li);
    });
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
    updateCartCount();
}

productsContainer.addEventListener('click', e => {
    if (e.target.tagName === 'BUTTON') {
        const id = parseInt(e.target.dataset.id);
        const product = products.find(p => p.id === id);
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        renderCart();
    }
});

cartItems.addEventListener('click', e => {
    if (e.target.classList.contains('remove')) {
        const id = parseInt(e.target.dataset.id);
        cart = cart.filter(item => item.id !== id);
        renderCart();
    }
});

searchInput.addEventListener('input', () => {
    const term = searchInput.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(term));
    renderProducts(filtered);
});

cartToggle.addEventListener('click', () => {
    cartModal.classList.remove('hidden');
});

closeCart.addEventListener('click', () => {
    cartModal.classList.add('hidden');
});

checkoutBtn.addEventListener('click', () => {
    alert('Checkout is not implemented in this demo.');
});

renderProducts(products);
renderCart();
