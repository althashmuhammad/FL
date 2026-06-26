/**
 * Slider and Carousel Logic for FoodLounge
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Data Models --- //

    const heroDishes = [
        {
            name: "Chicken Biryani",
            image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1000&auto=format&fit=crop"
        },
        {
            name: "Beef Peri Peri",
            image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1000&auto=format&fit=crop"
        },
        {
            name: "Paneer Butter Masala",
            image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?q=80&w=1000&auto=format&fit=crop"
        }
    ];

    const categories = [
        { name: "Arabian", icon: "https://cdn-icons-png.flaticon.com/512/3063/3063822.png", bg: "#FDF3E1" },
        { name: "Kerala", icon: "https://cdn-icons-png.flaticon.com/512/10312/10312151.png", bg: "#EAF6E3" },
        { name: "Chinese", icon: "https://cdn-icons-png.flaticon.com/512/3225/3225501.png", bg: "#E3F2FD" },
        { name: "Fast Food", icon: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png", bg: "#FDF3E1" },
        { name: "Indian", icon: "https://cdn-icons-png.flaticon.com/512/3468/3468088.png", bg: "#FCE4EC" },
        { name: "Beverages", icon: "https://cdn-icons-png.flaticon.com/512/2405/2405461.png", bg: "#E0F2F1" }
    ];

    const signatureDishes = [
        { name: "Chicken Mandi", price: 320, rating: 4.8, reviews: 1205, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=600&auto=format&fit=crop" },
        { name: "Shawarma", price: 150, rating: 4.5, reviews: 840, image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=600&auto=format&fit=crop" },
        { name: "Chicken Biryani", price: 280, rating: 4.9, reviews: 2314, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop" },
        { name: "Beef Peri Peri", price: 290, rating: 4.7, reviews: 630, image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=600&auto=format&fit=crop" },
        { name: "Paneer Butter Masala", price: 240, rating: 4.4, reviews: 934, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?q=80&w=600&auto=format&fit=crop" },
        { name: "Chinese Fried Rice", price: 180, rating: 4.2, reviews: 742, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=600&auto=format&fit=crop" }
    ];


    // --- Hero Plate Slider --- //

    const heroPlate = document.getElementById('hero-plate');
    const heroFoodLabel = document.getElementById('hero-food-label');
    const heroPagination = document.getElementById('hero-pagination');
    let currentHeroIndex = 0;

    if (heroPlate && heroFoodLabel) {
        // Initialize Pagination Dots
        heroDishes.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (idx === 0) dot.classList.add('active');
            dot.addEventListener('click', () => updateHeroSlider(idx));
            heroPagination.appendChild(dot);
        });

        const updateHeroSlider = (index) => {
            if (index === currentHeroIndex) return;
            
            // Animation out
            heroPlate.classList.remove('rotate-anim');
            heroPlate.classList.add('plate-switching');
            
            setTimeout(() => {
                currentHeroIndex = index;
                const dish = heroDishes[index];
                
                heroPlate.src = dish.image;
                heroFoodLabel.textContent = dish.name;
                
                // Update dots
                document.querySelectorAll('.hero-pagination .dot').forEach((dot, idx) => {
                    dot.classList.toggle('active', idx === index);
                });

                // Animation in
                heroPlate.classList.remove('plate-switching');
                heroPlate.classList.add('plate-switched');
                
                setTimeout(() => {
                    heroPlate.classList.remove('plate-switched');
                    heroPlate.classList.add('rotate-anim');
                }, 400);

            }, 300);
        };

        document.getElementById('hero-prev')?.addEventListener('click', () => {
            const newIndex = currentHeroIndex === 0 ? heroDishes.length - 1 : currentHeroIndex - 1;
            updateHeroSlider(newIndex);
        });

        document.getElementById('hero-next')?.addEventListener('click', () => {
            const newIndex = currentHeroIndex === heroDishes.length - 1 ? 0 : currentHeroIndex + 1;
            updateHeroSlider(newIndex);
        });
    }

    // --- Featured Categories Slider --- //

    const catTrack = document.getElementById('categories-track');
    
    if (catTrack) {
        categories.forEach(cat => {
            const html = `
                <div class="category-card reveal">
                    <div class="category-icon-wrap" style="background-color: ${cat.bg}">
                        <img src="${cat.icon}" alt="${cat.name}">
                    </div>
                    <h3>${cat.name}</h3>
                </div>
            `;
            catTrack.insertAdjacentHTML('beforeend', html);
        });

        setupCarousel(catTrack, 'cat-prev', 'cat-next', 200);
    }

    // --- Signature Dishes Slider --- //

    const dishesTrack = document.getElementById('dishes-track');

    if (dishesTrack) {
        signatureDishes.forEach((dish, idx) => {
            const html = `
                <div class="dish-card reveal delay-${(idx % 3) + 1}">
                    <div class="dish-image-wrap">
                        <img src="${dish.image}" alt="${dish.name}" loading="lazy">
                        <div class="dish-price">₹${dish.price}</div>
                    </div>
                    <div class="dish-content">
                        <h3 class="dish-title">${dish.name}</h3>
                        <div class="dish-rating">
                            <span class="star">★</span>
                            <span>${dish.rating} (${dish.reviews})</span>
                        </div>
                        <a href="#order" class="btn btn-primary w-100">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                            ORDER NOW
                        </a>
                    </div>
                </div>
            `;
            dishesTrack.insertAdjacentHTML('beforeend', html);
        });

        setupCarousel(dishesTrack, 'dish-prev', 'dish-next', 320);
    }

    // --- Generic Carousel Setup --- //
    
    function setupCarousel(trackElement, prevBtnId, nextBtnId, itemWidth) {
        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);
        let currentTranslate = 0;
        
        if (!prevBtn || !nextBtn) return;

        const getMaxTranslate = () => {
            const trackWidth = trackElement.scrollWidth;
            const containerWidth = trackElement.parentElement.offsetWidth;
            return Math.max(0, trackWidth - containerWidth);
        };

        const updateTransform = () => {
            trackElement.style.transform = `translateX(-${currentTranslate}px)`;
        };

        nextBtn.addEventListener('click', () => {
            const max = getMaxTranslate();
            if (currentTranslate < max) {
                currentTranslate += itemWidth;
                if (currentTranslate > max) currentTranslate = max;
                updateTransform();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentTranslate > 0) {
                currentTranslate -= itemWidth;
                if (currentTranslate < 0) currentTranslate = 0;
                updateTransform();
            }
        });

        // Touch support (simple implementation)
        let startX;
        let isDragging = false;
        let initialTranslate;

        trackElement.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
            initialTranslate = currentTranslate;
            trackElement.style.transition = 'none';
        }, { passive: true });

        trackElement.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const currentX = e.touches[0].clientX;
            const diff = startX - currentX;
            currentTranslate = initialTranslate + diff;
            
            // Constrain
            const max = getMaxTranslate();
            if (currentTranslate < 0) currentTranslate = 0;
            if (currentTranslate > max) currentTranslate = max;
            
            updateTransform();
        }, { passive: true });

        trackElement.addEventListener('touchend', () => {
            isDragging = false;
            trackElement.style.transition = 'transform 0.4s ease';
            // Snap to nearest item (optional enhancement)
        });
        
        // Handle Resize recalculation
        window.addEventListener('resize', () => {
            const max = getMaxTranslate();
            if (currentTranslate > max) {
                currentTranslate = max;
                updateTransform();
            }
        });
    }
});
