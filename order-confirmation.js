// JavaScript for the order confirmation page

document.addEventListener('DOMContentLoaded', function() {
    // Load order details
    loadOrderDetails();
});

// Load order details
function loadOrderDetails() {
    const orderData = localStorage.getItem('currentOrder');
    if (!orderData) {
        window.location.href = 'menu.html';
        return;
    }
    
    const order = JSON.parse(orderData);
    
    // Set order number
    const orderNumber = document.getElementById('order-number');
    if (orderNumber) {
        orderNumber.textContent = order.orderId;
    }
    
    // Set order date
    const orderDate = document.getElementById('order-date');
    if (orderDate) {
        const date = new Date(order.orderDate);
        orderDate.textContent = date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }
    
    // Set pickup time
    const pickupTime = document.getElementById('pickup-time');
    if (pickupTime) {
        pickupTime.textContent = formatTime(order.pickup.time);
    }
    
    // Set payment method
    const paymentMethod = document.getElementById('payment-method');
    if (paymentMethod) {
        paymentMethod.textContent = order.payment.method;
    }
    
    // Set transaction ID
    const transactionId = document.getElementById('transaction-id');
    if (transactionId) {
        transactionId.textContent = order.payment.transactionId;
    }
    
    // Load order items
    const confirmationItems = document.getElementById('confirmation-items');
    if (confirmationItems) {
        confirmationItems.innerHTML = '';
        
        order.items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'order-item';
            itemElement.innerHTML = `
                <span>${item.name} x${item.quantity}</span>
                <span>Rs. ${item.price * item.quantity}</span>
            `;
            
            confirmationItems.appendChild(itemElement);
        });
    }
    
    // Set total
    const confirmationTotal = document.getElementById('confirmation-total');
    if (confirmationTotal) {
        confirmationTotal.textContent = `Rs. ${order.total}`;
    }
    
    // Save order to order history
    saveOrderToHistory(order);
}

// Format time from 24-hour to 12-hour format
function formatTime(time24) {
    const [hours, minutes] = time24.split(':');
    const period = hours >= 12 ? 'PM' : 'AM';
    const hours12 = hours % 12 || 12;
    
    return `${hours12}:${minutes} ${period}`;
}

// Save order to order history
function saveOrderToHistory(order) {
    const orderHistory = localStorage.getItem('orderHistory');
    const orders = orderHistory ? JSON.parse(orderHistory) : [];
    
    orders.push(order);
    
    localStorage.setItem('orderHistory', JSON.stringify(orders));
}