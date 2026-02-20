document.addEventListener('DOMContentLoaded', () => {
    console.log('Velira Website Loaded');

    // Header Scroll Effect
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Fade-In Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });

    // Embla Carousel Initialization
    const initEmbla = () => {
        // Categories: Loop, 4 visible (css handled)
        const categoriesNode = document.querySelector('.categories-embla');
        if (categoriesNode) {
            EmblaCarousel(categoriesNode, { loop: true });
        }

        // Best Selling: Loop, 4 visible (css handled)
        const bestSellingNode = document.querySelector('.bestselling-embla');
        if (bestSellingNode) {
            const emblaApi = EmblaCarousel(bestSellingNode, { loop: true });

            // Navigation Buttons
            const prevBtn = document.querySelector('.nav-btn.prev');
            const nextBtn = document.querySelector('.nav-btn.next');

            if (prevBtn && nextBtn) {
                prevBtn.addEventListener('click', () => emblaApi.scrollPrev());
                nextBtn.addEventListener('click', () => emblaApi.scrollNext());
            }
        }

        // Engagement: 2.5 visible (css handled), align start
        const engagementNode = document.querySelector('.engagement-embla');
        if (engagementNode) {
            EmblaCarousel(engagementNode, { align: 'start', loop: false });
        }
    };

    // Run initialization if Embla is loaded
    if (typeof EmblaCarousel !== 'undefined') {
        initEmbla();
    } else {
        // Retry/Wait for script load if needed, or assume defer loads it
        window.addEventListener('load', initEmbla);
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navCenter = document.querySelector('.nav-center');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navCenter.classList.toggle('active');
            document.body.style.overflow = navCenter.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Expandable Search Logic
    const searchInput = document.getElementById('product-search');
    const searchButton = document.querySelector('.search-icon-btn');
    const searchResults = document.getElementById('search-results');
    const searchForm = document.querySelector('.search-form');

    let searchTimeout;
    let isExpanded = false;

    if (searchButton && searchInput) {
        // Toggle search expansion
        searchButton.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            if (!isExpanded) {
                // Expand the search
                searchInput.classList.add('expanded');
                searchInput.focus();
                isExpanded = true;
            } else if (searchInput.value.trim() === '') {
                // Collapse if empty
                collapseSearch();
            } else {
                // Perform search if has value
                performSearch(searchInput.value.trim());
            }
        });

        // Collapse search function
        function collapseSearch() {
            searchInput.classList.remove('expanded');
            searchInput.value = '';
            searchResults.classList.remove('show');
            searchResults.innerHTML = '';
            isExpanded = false;
        }

        // Click outside to close
        document.addEventListener('click', function (e) {
            if (
                isExpanded &&
                !searchForm.contains(e.target) &&
                !searchResults.contains(e.target)
            ) {
                collapseSearch();
            }
        });

        // ESC key to close
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && isExpanded) {
                collapseSearch();
            }
        });

        // Live search on input
        searchInput.addEventListener('input', function () {
            const query = this.value.trim();

            clearTimeout(searchTimeout);

            if (query.length < 2) {
                searchResults.classList.remove('show');
                searchResults.innerHTML = '';
                return;
            }

            searchResults.classList.add('show');
            searchResults.innerHTML = '<div class="search-loading">Searching...</div>';

            searchTimeout = setTimeout(() => {
                performSearch(query);
            }, 300);
        });

        // Perform search (Mock for now as backend is not connected)
        function performSearch(query) {
            // For WooCommerce, this would fetch from /wp-json/wc/store/products
            // Keeping it empty/mock as requested for static site
            console.log('Searching for:', query);

            // Mock result to show UI
            /* 
            const mockProducts = [
                { name: "Silver Ring", price: 1500, images: [{src: "assets/cat/rings.webp"}] },
                { name: "Silver Necklace", price: 2500, images: [{src: "assets/cat/Necklaces.webp"}] }
            ];
            displayResults(mockProducts);
            */

            searchResults.innerHTML = '<div class="search-no-results">No products found (Backend not connected)</div>';
        }

        // Display search results
        function displayResults(products) {
            if (!products || products.length === 0) {
                searchResults.innerHTML =
                    '<div class="search-no-results">No products found</div>';
                return;
            }

            let html = '';

            products.forEach((product) => {
                const image =
                    product.images && product.images[0] ? product.images[0].src : '';
                const title = product.name;
                const price = product.price ? product.price + ' DZD' : '';  // Simplified for mock
                const url = '#'; // product.permalink;

                html += `
                <a href="${url}" class="search-result-item">
                    ${image ? `<img src="${image}" alt="${title}" class="search-result-image">` : ''}
                    <div class="search-result-info">
                        <h4 class="search-result-title">${title}</h4>
                        ${price ? `<div class="search-result-price">${price}</div>` : ''}
                    </div>
                </a>
            `;
            });

            searchResults.innerHTML = html;
        }
    }

    // Leaflet Map Initialization
    const mapElement = document.getElementById('map');
    if (mapElement) {
        // Init map, set view to Algeria (placeholder coords, center of Algier roughly 36.75, 3.05)
        // Adjust these coords to the specific "Restaurant Refaa" location from the image or generic Algier
        // Image shows coordinates near text "Restaurant Refaa"
        const center = [36.752887, 3.042048]; // Approx Algiers Center
        const map = L.map('map').setView(center, 15);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        L.marker(center).addTo(map)
            .bindPopup('Velira Accessories<br>Home of Silver')
            .openPopup();
    }
    // Product Page Accordion Logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector('.icon');

            // Close other items (Optional - user design image shows one open, others closed)
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    otherHeader.classList.remove('active');
                    otherHeader.nextElementSibling.style.display = 'none';
                    if (otherHeader.querySelector('.icon')) {
                        otherHeader.querySelector('.icon').textContent = '+';
                    }
                }
            });

            // Toggle current
            if (content.style.display === 'block') {
                content.style.display = 'none';
                header.classList.remove('active');
                if (icon) icon.textContent = '+';
            } else {
                content.style.display = 'block';
                header.classList.add('active');
                if (icon) icon.textContent = '-';
            }
        });
    });
});
