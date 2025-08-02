// JavaScript for the checkout page

document.addEventListener('DOMContentLoaded', function() {
    // Load checkout items
    loadCheckoutItems();
    
    // Update order summary
    updateCheckoutSummary();
    
    // Payment tabs
    const paymentTabs = document.querySelectorAll('.payment-tab');
    paymentTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            paymentTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Show the corresponding tab content
            const tabId = this.getAttribute('data-tab');
            const tabContents = document.querySelectorAll('.payment-tab-content');
            
            tabContents.forEach(content => {
                content.classList.remove('active');
            });
            
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
    
    // E-wallet selection
    const esewaRadio = document.getElementById('esewa');
    const khaltiRadio = document.getElementById('khalti');
    const esewaFields = document.getElementById('esewa-fields');
    const khaltiFields = document.getElementById('khalti-fields');
    
    if (esewaRadio && khaltiRadio && esewaFields && khaltiFields) {
        esewaRadio.addEventListener('change', function() {
            if (this.checked) {
                esewaFields.style.display = 'block';
                khaltiFields.style.display = 'none';
            }
        });
        
        khaltiRadio.addEventListener('change', function() {
            if (this.checked) {
                esewaFields.style.display = 'none';
                khaltiFields.style.display = 'block';
            }
        });
    }
    
    // Checkout form submission
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (!validateCheckoutForm()) {
                return;
            }
            
            // Save order details to localStorage
            saveOrderDetails();
            
            // Redirect to order confirmation page
            window.location.href = 'order-confirmation.html';
        });
    }
});

// Mock functions for cart management (replace with your actual implementation)
function getCart() {
    // Replace with your actual cart retrieval logic (e.g., from localStorage)
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function getCartTotal() {
    // Replace with your actual cart total calculation logic
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function clearCart() {
    // Replace with your actual cart clearing logic (e.g., clearing localStorage)
    localStorage.removeItem('cart');
}

// Load checkout items
function loadCheckoutItems() {
    const checkoutItems = document.getElementById('checkout-items');
    if (!checkoutItems) return;
    
    const cart = getCart();
    
    checkoutItems.innerHTML = '';
    
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'summary-item';
        itemElement.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>Rs. ${item.price * item.quantity}</span>
        `;
        
        checkoutItems.appendChild(itemElement);
    });
}

// Update checkout summary
function updateCheckoutSummary() {
    const subtotalElement = document.getElementById('checkout-subtotal');
    const serviceChargeElement = document.getElementById('checkout-service-charge');
    const totalElement = document.getElementById('checkout-total');
    
    if (!subtotalElement || !serviceChargeElement || !totalElement) return;
    
    const subtotal = getCartTotal();
    const serviceCharge = Math.round(subtotal * 0.05); // 5% service charge
    const total = subtotal + serviceCharge;
    
    subtotalElement.textContent = `Rs. ${subtotal}`;
    serviceChargeElement.textContent = `Rs. ${serviceCharge}`;
    totalElement.textContent = `Rs. ${total}`;
}

// Validate checkout form
function validateCheckoutForm() {
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const pickupTime = document.getElementById('pickup-time').value;
    
    if (!firstName || !lastName || !email || !phone || !pickupTime) {
        alert('Please fill in all required fields.');
        return false;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    // Validate phone number (simple validation)
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
        alert('Please enter a valid 10-digit phone number.');
        return false;
    }
    
    return true;
}

// Save order details to localStorage
function saveOrderDetails() {
    const orderDetails = {
        orderId: generateOrderId(),
        orderDate: new Date().toISOString(),
        customer: {
            firstName: document.getElementById('first-name').value,
            lastName: document.getElementById('last-name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value
        },
        pickup: {
            time: document.getElementById('pickup-time').value,
            note: document.getElementById('pickup-note').value
        },
        payment: {
            method: getSelectedPaymentMethod(),
            status: 'Completed',
            transactionId: generateTransactionId()
        },
        items: getCart(),
        subtotal: getCartTotal(),
        serviceCharge: Math.round(getCartTotal() * 0.05),
        total: getCartTotal() + Math.round(getCartTotal() * 0.05)
    };
    
    localStorage.setItem('currentOrder', JSON.stringify(orderDetails));
    
    // Clear the cart
    clearCart();
}

// Get selected payment method
function getSelectedPaymentMethod() {
    const activeTab = document.querySelector('.payment-tab.active');
    if (!activeTab) return 'Cash on Pickup';
    
    const tabId = activeTab.getAttribute('data-tab');
    
    if (tabId === 'mobile') {
        return document.getElementById('global').checked ? 'Global IME Bank' : 'Nabil Bank';
    } else if (tabId === 'wallet') {
        return document.getElementById('esewa').checked ? 'eSewa' : 'Khalti';
    } else {
        return 'Cash on Pickup';
    }
}

// Generate a random order ID
function generateOrderId() {
    return 'ORD' + Math.floor(10000 + Math.random() * 90000);
}

// Generate a random transaction ID
function generateTransactionId() {
    const prefix = getSelectedPaymentMethod() === 'eSewa' ? 'ESW' : 
                  getSelectedPaymentMethod() === 'Khalti' ? 'KHL' : 
                  getSelectedPaymentMethod().includes('Bank') ? 'BNK' : 'CSH';
    
    return prefix + Math.floor(100000000 + Math.random() * 900000000);
}