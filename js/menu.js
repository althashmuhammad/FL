/**
 * Menu Filtering and Search Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const menuGrid = document.getElementById('menu-grid');
    const searchInput = document.getElementById('menu-search');
    const filterBtns = document.querySelectorAll('.filter-btn');

    if (!menuGrid) return;

    // Menu Data
    const menuItems = [
        { id: 1, name: "Chicken Mandi", category: "arabian", price: 320, rating: 4.8, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=600&auto=format&fit=crop" },
        { id: 2, name: "Shawarma Plate", category: "arabian", price: 180, rating: 4.5, image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=600&auto=format&fit=crop" },
        { id: 3, name: "Chicken Biryani", category: "kerala", price: 280, rating: 4.9, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop" },
        { id: 4, name: "Beef Roast", category: "kerala", price: 220, rating: 4.7, image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop" },
        { id: 5, name: "Chinese Fried Rice", category: "chinese", price: 180, rating: 4.2, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=600&auto=format&fit=crop" },
        { id: 6, name: "Chilli Chicken", category: "chinese", price: 210, rating: 4.4, image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=600&auto=format&fit=crop" },
        { id: 7, name: "Zinger Burger", category: "fastfood", price: 150, rating: 4.6, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop" },
        { id: 8, name: "Margherita Pizza", category: "fastfood", price: 290, rating: 4.3, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop" }
    ];

    const renderMenu = (items) => {
        menuGrid.innerHTML = '';
        
        if (items.length === 0) {
            menuGrid.innerHTML = '<div class="no-results"><h3>No dishes found.</h3><p>Try a different search term.</p></div>';
            return;
        }

        items.forEach((item, index) => {
            const html = `
                <div class="dish-card fade-in-scale" style="animation-delay: ${index * 0.1}s">
                    <div class="dish-image-wrap">
                        <img src="${item.image}" alt="${item.name}" loading="lazy">
                        <div class="dish-price">₹${item.price}</div>
                    </div>
                    <div class="dish-content">
                        <h3 class="dish-title">${item.name}</h3>
                        <div class="dish-rating">
                            <span class="star">★</span>
                            <span>${item.rating}</span>
                        </div>
                        <button class="btn btn-primary w-100" onclick="alert('Added ${item.name} to cart!')">
                            ORDER NOW
                        </button>
                    </div>
                </div>
            `;
            menuGrid.insertAdjacentHTML('beforeend', html);
        });
    };

    // Initial render
    renderMenu(menuItems);

    // Filter functionality
    let currentFilter = 'all';
    let searchQuery = '';

    const updateDisplay = () => {
        let filtered = menuItems;
        
        if (currentFilter !== 'all') {
            filtered = filtered.filter(item => item.category === currentFilter);
        }
        
        if (searchQuery) {
            filtered = filtered.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
        }
        
        renderMenu(filtered);
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            updateDisplay();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            updateDisplay();
        });
    }
});
