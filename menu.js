// JavaScript for the menu page

// Import or declare addToCart, getCart, and getCartTotal
// Assuming these functions are defined in cart.js
import { addToCart, getCart, getCartTotal } from './cart.js';

document.addEventListener('DOMContentLoaded', function() {
    // Load menu items
    loadMenuItems('all');
    
    // Menu tabs
    const menuTabs = document.querySelectorAll('.menu-tab');
    menuTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            menuTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Load menu items for the selected category
            const category = this.getAttribute('data-category');
            loadMenuItems(category);
        });
    });
    
    // Update cart summary
    updateCartSummary();
});

// Menu items data
const menuItems = [
    {
        id: '1',
        name: 'Chicken Biryani',
        description: 'Fragrant basmati rice cooked with tender chicken and aromatic spices',
        price: 180,
        image: 'images/biryani.jpg',
        category: 'lunch'
    },
    {
        id: '2',
        name: 'Veg Momo',
        description: 'Steamed dumplings filled with mixed vegetables and spices',
        price: 120,
        image: 'images/momo.jpg',
        category: 'snacks'
    },
    {
        id: '3',
        name: 'Chowmein',
        description: 'Stir-fried noodles with vegetables and your choice of protein',
        price: 150,
        image: 'images/chowmein.jpg',
        category: 'lunch'
    },
    {
        id: '4',
        name: 'Samosa',
        description: 'Crispy pastry filled with spiced potatoes and peas',
        price: 30,
        image: 'images/samosa.jpg',
        category: 'snacks'
    },
    {
        id: '5',
        name: 'Milk Tea',
        description: 'Classic milk tea with the perfect blend of tea and milk',
        price: 40,
        image: 'images/milk-tea.jpg',
        category: 'beverages'
    },
    {
        id: '6',
        name: 'Coffee',
        description: 'Freshly brewed coffee to kickstart your day',
        price: 60,
        image: 'images/coffee.jpg',
        category: 'beverages'
    },
    {
        id: '7',
        name: 'Aloo Paratha',
        description: 'Whole wheat flatbread stuffed with spiced potatoes',
        price: 80,
        image: 'images/paratha.jpg',
        category: 'breakfast'
    },
    {
        id: '8',
        name: 'Omelette',
        description: 'Fluffy omelette with vegetables and cheese',
        price: 70,
        image: 'images/omelette.jpg',
        category: 'breakfast'
    }
];

// Load menu items
function loadMenuItems(category) {
    const menuItemsContainer = document.getElementById('menu-items');
    if (!menuItemsContainer) return;
    
    menuItemsContainer.innerHTML = '';
    
    // Filter items by category
    const filteredItems = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);
    
    filteredItems.forEach(item => {
        const foodCard = document.createElement('div');
        foodCard.className = 'food-card';
        
        // Use placeholder image if the actual image is not available
        const imageSrc = item.image || 'images/placeholder.jpg';
        
        foodCard.innerHTML = `
            <div class="food-image">
                <img src="${imageSrc}" alt="${item.name}">
            </div>
            <div class="food-info">
                <div class="food-category">${item.category}</div>
                <h3 class="food-title">${item.name}</h3>
                <p class="food-description">${item.description}</p>
                <div class="food-price">Rs. ${item.price}</div>
                <div class="food-actions">
                    <a href="#" class="btn btn-outline btn-sm">Details</a>
                    <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${item.id}">
                        <i class="fas fa-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        
        menuItemsContainer.appendChild(foodCard);
        
        // Add event listener to the Add to Cart button
        const addToCartBtn = foodCard.querySelector('.add-to-cart-btn');
        addToCartBtn.addEventListener('click', function() {
            addToCart(item);
            updateCartSummary();
        });
    });
}

// Update cart summary
function updateCartSummary() {
    const cartSummaryCount = document.getElementById('cart-summary-count');
    const cartSummaryTotal = document.getElementById('cart-summary-total');
    
    if (!cartSummaryCount || !cartSummaryTotal) return;
    
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const total = getCartTotal();
    
    cartSummaryCount.textContent = count;
    cartSummaryTotal.textContent = total;
}