// JavaScript for the home page

document.addEventListener('DOMContentLoaded', function() {
    // Load featured items
    loadFeaturedItems();
    
    // Testimonial slider
    setupTestimonialSlider();
});

// Featured items data
const featuredItems = [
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
        name: 'Milk Tea',
        description: 'Classic milk tea with the perfect blend of tea and milk',
        price: 40,
        image: 'images/milk-tea.jpg',
        category: 'beverages'
    }
];

// Dummy addToCart function (replace with your actual implementation)
function addToCart(item) {
    console.log('Item added to cart:', item);
    // You would typically send this data to a cart management system
}

// Load featured items
function loadFeaturedItems() {
    const featuredItemsContainer = document.getElementById('featured-items');
    if (!featuredItemsContainer) return;
    
    featuredItemsContainer.innerHTML = '';
    
    featuredItems.forEach(item => {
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
                    <a href="menu.html" class="btn btn-outline btn-sm">Details</a>
                    <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${item.id}">
                        <i class="fas fa-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        
        featuredItemsContainer.appendChild(foodCard);
        
        // Add event listener to the Add to Cart button
        const addToCartBtn = foodCard.querySelector('.add-to-cart-btn');
        addToCartBtn.addEventListener('click', function() {
            addToCart(item);
        });
    });
}

// Testimonial slider
function setupTestimonialSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    
    if (!slides.length || !prevBtn || !nextBtn) return;
    
    let currentSlide = 0;
    
    // Show the first slide
    slides[currentSlide].classList.add('active');
    
    // Function to show a specific slide
    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => slide.classList.remove('active'));
        
        // Show the selected slide
        slides[index].classList.add('active');
    }
    
    // Previous button click
    prevBtn.addEventListener('click', function() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });
    
    // Next button click
    nextBtn.addEventListener('click', function() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });
    
    // Auto slide every 5 seconds
    setInterval(function() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
}