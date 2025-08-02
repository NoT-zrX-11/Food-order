// JavaScript for the orders page

document.addEventListener('DOMContentLoaded', function() {
    // Order tabs
    const orderTabs = document.querySelectorAll('.order-tab');
    orderTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            orderTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Show the corresponding tab content
            const tabId = this.getAttribute('data-tab');
            const tabContents = document.querySelectorAll('.orders-content');
            
            tabContents.forEach(content => {
                content.classList.remove('active');
            });
            
            document.getElementById(`${tabId}-orders`).classList.add('active');
        });
    });
    
    // Load order history
    loadOrderHistory();
});

// Load order history
function loadOrderHistory() {
    const orderHistory = localStorage.getItem('orderHistory');
    if (!orderHistory) return;
    
    const orders = JSON.parse(orderHistory);
    
    // Sort orders by date (newest first)
    orders.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
    
    // Load active orders (most recent order)
    const activeOrders = document.getElementById('active-orders');
    if (activeOrders && orders.length > 0) {
        activeOrders.innerHTML = '';
        
        // For demo purposes, we'll show the most recent order as active
        const recentOrder = orders[0];
        
        const orderCard = createOrderCard(recentOrder, true);
        activeOrders.appendChild(orderCard);
    }
    
    // Load completed orders (all except the most recent)
    const completedOrders = document.getElementById('completed-orders');
    if (completedOrders && orders.length > 1) {
        completedOrders.innerHTML = '';
        
        // Skip the first (most recent) order
        for (let i = 1; i < orders.length; i++) {
            const orderCard = createOrderCard(orders[i], false);
            completedOrders.appendChild(orderCard);
        }
    } else if (completedOrders && orders.length <= 1) {
        completedOrders.innerHTML = `
            <div class="empty-orders">
                <i class="fas fa-clipboard-check"></i>
                <h3>No completed orders</h3>
                <p>Your completed orders will appear here.</p>
            </div>
        `;
    }
}

// Create order card
function createOrderCard(order, isActive) {
    const orderCard = document.createElement('div');
    orderCard.className = 'order-card';
    
    const orderDate = new Date(order.orderDate);
    const formattedDate = orderDate.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    const formattedTime = orderDate.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
    
    let orderItems = '';
    order.items.forEach(item => {
        orderItems += `
            <div class="order-item">
                <span>${item.name} x${item.quantity}</span>
                <span>Rs. ${item.price * item.quantity}</span>
            </div>
        `;
    });
    
    orderCard.innerHTML = `
        <div class="order-header">
            <div>
                <h3>${order.orderId}</h3>
                <p>Placed on ${formattedDate} at ${formattedTime}</p>
            </div>
            <div class="order-status ${isActive ? 'preparing' : 'completed'}">
                ${isActive ? 'Preparing' : 'Completed'}
            </div>
        </div>
        <div class="order-details">
            <div class="order-items">
                ${orderItems}
                <div class="order-total">
                    <span>Total</span>
                    <span>Rs. ${order.total}</span>
                </div>
            </div>
            ${isActive ? `
                <div class="order-progress">
                    <h4>Order Status</h4>
                    <div class="progress-steps">
                        <div class="progress-step completed">
                            <div class="step-icon">
                                <i class="fas fa-clipboard-check"></i>
                            </div>
                            <div class="step-content">
                                <h5>Order Received</h5>
                                <p>${formattedTime}</p>
                            </div>
                        </div>
                        <div class="progress-step completed">
                            <div class="step-icon">
                                <i class="fas fa-utensils"></i>
                            </div>
                            <div class="step-content">
                                <h5>Preparing</h5>
                                <p>${getTimeAfterMinutes(orderDate, 5)}</p>
                            </div>
                        </div>
                        <div class="progress-step">
                            <div class="step-icon">
                                <i class="fas fa-check-circle"></i>
                            </div>
                            <div class="step-content">
                                <h5>Ready for Pickup</h5>
                                <p>Estimated: ${getTimeAfterMinutes(orderDate, 45)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            ` : ''}
        </div>
        <div class="order-actions">
            ${isActive ? 
                `<a href="order-confirmation.html" class="btn btn-outline">View Details</a>` : 
                `<button class="btn btn-outline order-again-btn">Order Again</button>`
            }
        </div>
    `;
    
    // Add event listener to Order Again button
    if (!isActive) {
        const orderAgainBtn = orderCard.querySelector('.order-again-btn');
        orderAgainBtn.addEventListener('click', function() {
            // Add all items from this order to the cart
            const cart = getCart();
            
            order.items.forEach(item => {
                const existingItem = cart.find(cartItem => cartItem.id === item.id);
                
                if (existingItem) {
                    existingItem.quantity += item.quantity;
                } else {
                    cart.push({...item});
                }
            });
            
            saveCart(cart);
            
            // Redirect to cart page
            window.location.href = 'cart.html';
        });
    }
    
    return orderCard;
}

// Get time after specified minutes
function getTimeAfterMinutes(date, minutes) {
    const newDate = new Date(date);
    newDate.setMinutes(newDate.getMinutes() + minutes);
    
    return newDate.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}

// Mock functions for getCart and saveCart (replace with your actual implementation)
function getCart() {
    // Retrieve cart data from localStorage or any other storage mechanism
    const cartData = localStorage.getItem('cart');
    return cartData ? JSON.parse(cartData) : [];
}

function saveCart(cart) {
    // Save cart data to localStorage or any other storage mechanism
    localStorage.setItem('cart', JSON.stringify(cart));
}