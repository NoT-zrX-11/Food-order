// JavaScript for the cart page

// Import cart functions from cart-utils.js
import { getCart, updateItemQuantity, removeFromCart, getCartTotal } from './cart-utils.js';

document.addEventListener('DOMContentLoaded', function() {
    // Load cart items
    loadCartItems();
    
    // Update order summary
    updateOrderSummary();
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            const cart = getCart();
            if (cart.length === 0) {
                alert('Your cart is empty. Please add items to your cart before checkout.');
                return;
            }
            
            window.location.href = 'checkout.html';
        });
    }
});

// Load cart items
function loadCartItems() {
    const cartItemsTable = document.getElementById('cart-items-table');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    
    if (!cartItemsTable || !emptyCartMessage) return;
    
    const cart = getCart();
    
    if (cart.length === 0) {
        cartItemsTable.innerHTML = '';
        emptyCartMessage.style.display = 'block';
        return;
    }
    
    emptyCartMessage.style.display = 'none';
    cartItemsTable.innerHTML = '';
    
    cart.forEach(item => {
        const row = document.createElement('tr');
        
        // Use placeholder image if the actual image is not available
        const imageSrc = item.image || 'images/placeholder.jpg';
        
        row.innerHTML = `
            <td>
                <img src="${imageSrc}" alt="${item.name}">
            </td>
            <td>${item.name}</td>
            <td>Rs. ${item.price}</td>
            <td>
                <div class="item-quantity">
                    <button class="quantity-btn decrease-btn" data-id="${item.id}">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn increase-btn" data-id="${item.id}">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </td>
            <td>Rs. ${item.price * item.quantity}</td>
            <td>
                <button class="remove-btn" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        
        cartItemsTable.appendChild(row);
        
        // Add event listeners to buttons
        const decreaseBtn = row.querySelector('.decrease-btn');
        const increaseBtn = row.querySelector('.increase-btn');
        const removeBtn = row.querySelector('.remove-btn');
        
        decreaseBtn.addEventListener('click', function() {
            updateItemQuantity(item.id, item.quantity - 1);
            loadCartItems();
            updateOrderSummary();
        });
        
        increaseBtn.addEventListener('click', function() {
            updateItemQuantity(item.id, item.quantity + 1);
            loadCartItems();
            updateOrderSummary();
        });
        
        removeBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to remove this item from your cart?')) {
                removeFromCart(item.id);
                loadCartItems();
                updateOrderSummary();
            }
        });
    });
}

// Update order summary
function updateOrderSummary() {
    const subtotalElement = document.getElementById('subtotal');
    const serviceChargeElement = document.getElementById('service-charge');
    const totalElement = document.getElementById('total');
    
    if (!subtotalElement || !serviceChargeElement || !totalElement) return;
    
    const subtotal = getCartTotal();
    const serviceCharge = Math.round(subtotal * 0.05); // 5% service charge
    const total = subtotal + serviceCharge;
    
    subtotalElement.textContent = `Rs. ${subtotal}`;
    serviceChargeElement.textContent = `Rs. ${serviceCharge}`;
    totalElement.textContent = `Rs. ${total}`;
}