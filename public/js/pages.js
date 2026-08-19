// Pages Handler
const API_URL = '/api';

// HOME PAGE
async function renderHomePage() {
    const app = document.getElementById('app');
    const user = getCurrentUser();
    
    app.innerHTML = `

            <!-- Hero Section -->
        <div class="hero-section position-relative overflow-hidden">
            <div class="container position-relative" style="z-index: 2;">
                <div class="row align-items-center">
                    <div class="col-lg-7">
                        <div style="display: inline-block; background: rgba(108, 99, 255, 0.15); padding: 6px 18px; border-radius: 50px; margin-bottom: 24px; border: 1px solid rgba(108, 99, 255, 0.25);">
                            <small style="color: rgba(255,255,255,0.9); font-weight: 600; letter-spacing: 0.05em; font-size: 0.78rem;">✨ NEW ARRIVALS — UP TO 50% OFF</small>
                        </div>
                        <h1 class="display-4 fw-bold mb-4">
                            ${user?.name ? `<span class="d-block mb-2 greeting-text" style="font-size: 1.5rem; font-weight: 500; color: rgba(255,255,255,0.8);">Hi, ${user.name}! 👋</span>` : ''}
                            Discover <span style="background: linear-gradient(135deg, #6C63FF, #FF6B9D); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">Premium</span> Products
                        </h1>
                        <p class="lead mb-4" style="color: rgba(255,255,255,0.65); max-width: 520px; line-height: 1.8;">Shop from thousands of trusted sellers with secure payments, fast delivery, and exceptional quality guaranteed.</p>
                        <div class="d-flex gap-3 flex-wrap mb-4">
                            <a href="#/products" class="btn btn-light btn-lg">
                                <i class="bi bi-bag"></i> Start Shopping
                            </a>
                            <a href="#/products" class="btn btn-outline-light btn-lg">
                                <i class="bi bi-compass"></i> Explore Categories
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Featured Products Section -->
        <div class="featured-section py-5">
            <div class="container">
                <h2 class="section-title text-center mb-5">Featured Products</h2>
                <div id="featuredProducts" class="row g-4">
                    <div class="col-12 text-center">
                        <div class="spinner-border text-primary" role="status">
                            <span class="visually-hidden">Loading...</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Features Section -->
        <div class="features-section py-5 bg-light">
            <div class="container">
                <h2 class="section-title text-center mb-5">Why Choose ShopHub?</h2>
                <div class="row">
                    <div class="col-lg-3 col-md-6 mb-4">
                        <div class="feature-card h-100 text-center p-4">
                            <div class="feature-icon mb-3">
                                <i class="bi bi-lightning-charge"></i>
                            </div>
                            <h5 class="fw-bold">Fast Shipping</h5>
                            <p class="text-muted">Quick and reliable delivery to your doorstep within 3-5 business days</p>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 mb-4">
                        <div class="feature-card h-100 text-center p-4">
                            <div class="feature-icon mb-3">
                                <i class="bi bi-shield-check"></i>
                            </div>
                            <h5 class="fw-bold">Secure Payment</h5>
                            <p class="text-muted">Your transactions are protected with advanced encryption technology</p>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 mb-4">
                        <div class="feature-card h-100 text-center p-4">
                            <div class="feature-icon mb-3">
                                <i class="bi bi-arrow-counterclockwise"></i>
                            </div>
                            <h5 class="fw-bold">Easy Returns</h5>
                            <p class="text-muted">30-day return policy with free return shipping on all eligible items</p>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 mb-4">
                        <div class="feature-card h-100 text-center p-4">
                            <div class="feature-icon mb-3">
                                <i class="bi bi-headset"></i>
                            </div>
                            <h5 class="fw-bold">24/7 Support</h5>
                            <p class="text-muted">Customer support team available anytime to help you</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Promotional Banner -->
        <div class="promo-banner py-5" style="background: linear-gradient(90deg, #f093fb 0%, #f5576c 100%); color: white;">
            <div class="container text-center">
                <h2 class="display-5 fw-bold mb-3">Special Offers & Deals</h2>
                <p class="lead mb-4">Save up to 50% on selected items. Limited time offer!</p>
                <a href="#/products?sort=price-low" class="btn btn-light btn-lg">
                    <i class="bi bi-tag"></i> View All Deals
                </a>
            </div>
        </div>

        <!-- Testimonials Section -->
        <div class="testimonials-section py-5 bg-light">
            <div class="container">
                <h2 class="section-title text-center mb-5">What Our Customers Say</h2>
                <div class="row">
                    <div class="col-lg-4 col-md-6 mb-4">
                        <div class="testimonial-card p-4">
                            <div class="mb-3">
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                            </div>
                            <p class="mb-3">"Great quality products and super fast delivery. Highly recommended!"</p>
                            <div class="d-flex align-items-center">
                                <div class="avatar me-3">
                                    <i class="bi bi-person-circle" style="font-size: 2rem; color: #667eea;"></i>
                                </div>
                                <div>
                                    <h6 class="mb-0">John Doe</h6>
                                    <small class="text-muted">Verified Buyer</small>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6 mb-4">
                        <div class="testimonial-card p-4">
                            <div class="mb-3">
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                            </div>
                            <p class="mb-3">"Love the variety of products available. Customer service is amazing!"</p>
                            <div class="d-flex align-items-center">
                                <div class="avatar me-3">
                                    <i class="bi bi-person-circle" style="font-size: 2rem; color: #667eea;"></i>
                                </div>
                                <div>
                                    <h6 class="mb-0">Sarah Smith</h6>
                                    <small class="text-muted">Verified Buyer</small>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6 mb-4">
                        <div class="testimonial-card p-4">
                            <div class="mb-3">
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                                <i class="bi bi-star-fill text-warning"></i>
                            </div>
                            <p class="mb-3">"Best prices I've found online. Will definitely shop here again!"</p>
                            <div class="d-flex align-items-center">
                                <div class="avatar me-3">
                                    <i class="bi bi-person-circle" style="font-size: 2rem; color: #667eea;"></i>
                                </div>
                                <div>
                                    <h6 class="mb-0">Mike Johnson</h6>
                                    <small class="text-muted">Verified Buyer</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Seller Promo Section -->
        ${!user?.isSeller ? `
        <div class="seller-promo-section py-5" style="background: linear-gradient(135deg, #27ae60 0%, #229954 100%); color: white;">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-lg-6">
                        <h2 class="display-5 fw-bold mb-4"><i class="bi bi-shop"></i> Become a Seller</h2>
                        <p class="lead mb-4">Reach millions of customers and grow your business with ShopHub</p>
                        <ul class="seller-benefits list-unstyled">
                            <li class="mb-2"><i class="bi bi-check-circle-fill"></i> Easy product management dashboard</li>
                            <li class="mb-2"><i class="bi bi-check-circle-fill"></i> Secure payment processing</li>
                            <li class="mb-2"><i class="bi bi-check-circle-fill"></i> Built-in analytics and reports</li>
                            <li class="mb-2"><i class="bi bi-check-circle-fill"></i> 24/7 customer support</li>
                            <li class="mb-2"><i class="bi bi-check-circle-fill"></i> Competitive commission rates</li>
                        </ul>
                        ${user ? `
                            <a href="#/profile" class="btn btn-light btn-lg me-2">
                                <i class="bi bi-star"></i> Become a Seller Today
                            </a>
                        ` : `
                            <a href="#/login" class="btn btn-light btn-lg me-2">
                                <i class="bi bi-star"></i> Become a Seller Today
                            </a>
                        `}
                    </div>
                    <div class="col-lg-6 text-center">
                        <i class="bi bi-shop-window" style="font-size: 12rem; opacity: 0.2;"></i>
                    </div>
                </div>
            </div>
        </div>
        ` : ''}

        <!-- Newsletter Section -->
        <div class="newsletter-section py-5 bg-light">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-lg-6">
                        <h3 class="text-center mb-3 fw-bold">Subscribe to Our Newsletter</h3>
                        <p class="text-center text-muted mb-4">Get exclusive deals, new product launches, and special offers delivered to your inbox</p>
                        <form id="newsletterForm" class="newsletter-form">
                            <div class="input-group input-group-lg">
                                <input type="email" class="form-control" placeholder="Enter your email address" required>
                                <button class="btn btn-primary" type="submit">
                                    <i class="bi bi-send"></i> Subscribe
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>

        <!-- Stats Section -->
        <div class="stats-section py-5">
            <div class="container">
                <div class="row text-center">
                    <div class="col-lg-3 col-md-6 mb-4">
                        <h3 class="display-6 fw-bold text-primary">10K+</h3>
                        <p class="text-muted">Active Sellers</p>
                    </div>
                    <div class="col-lg-3 col-md-6 mb-4">
                        <h3 class="display-6 fw-bold text-primary">1M+</h3>
                        <p class="text-muted">Products Listed</p>
                    </div>
                    <div class="col-lg-3 col-md-6 mb-4">
                        <h3 class="display-6 fw-bold text-primary">100K+</h3>
                        <p class="text-muted">Daily Active Users</p>
                    </div>
                    <div class="col-lg-3 col-md-6 mb-4">
                        <h3 class="display-6 fw-bold text-primary">99%</h3>
                        <p class="text-muted">Customer Satisfaction</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Load featured products
    try {
        const response = await API.get('/products?featured=true&limit=8');
        const productsContainer = document.getElementById('featuredProducts');

        if (response.products && response.products.length > 0) {
            productsContainer.innerHTML = response.products.map(product => renderProductCard(product)).join('');
        } else {
            // Fallback to getting some products if featured endpoint doesn't work
            try {
                const allProducts = await API.get('/products?limit=8');
                if (allProducts.products && allProducts.products.length > 0) {
                    productsContainer.innerHTML = allProducts.products.map(product => renderProductCard(product)).join('');
                } else {
                    productsContainer.innerHTML = '<div class="col-12 text-center"><p class="text-muted">No products available at the moment</p></div>';
                }
            } catch {
                productsContainer.innerHTML = '<div class="col-12 text-center"><p class="text-muted">No products available at the moment</p></div>';
            }
        }
    } catch (error) {
        try {
            const allProducts = await API.get('/products?limit=8');
            if (allProducts.products && allProducts.products.length > 0) {
                document.getElementById('featuredProducts').innerHTML = allProducts.products.map(product => renderProductCard(product)).join('');
            }
        } catch {
            document.getElementById('featuredProducts').innerHTML = '<div class="col-12 text-center"><p class="text-muted">Unable to load products</p></div>';
        }
    }

    // Newsletter form handler
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showAlert('Thank you for subscribing! Check your email for confirmation.', 'success', 4000);
        e.target.reset();
    });
}

// PRODUCTS PAGE
async function renderProductsPage() {
    const app = document.getElementById('app');
    const page = parseInt(getQueryParam('page')) || 1;
    const category = getQueryParam('category') || 'all';
    const search = getQueryParam('search') || '';
    const sort = getQueryParam('sort') || 'newest';

    app.innerHTML = `
        <div class="container my-5">
            <div class="row">
                <div class="col-lg-3 mb-4">
                    <div class="card filter-sidebar border-0 shadow-sm">
                        <div class="card-body">
                            <h5 class="card-title">Filters</h5>
                            <div class="mb-3">
                                <label class="form-label">Search</label>
                                <input type="text" class="form-control" id="searchInput" value="${search}" placeholder="Search products...">
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Category</label>
                                <select class="form-select" id="categoryFilter">
                                    <option value="all">All Categories</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Clothing">Clothing</option>
                                    <option value="Home">Home</option>
                                    <option value="Sports">Sports</option>
                                    <option value="Books">Books</option>
                                    <option value="Toys">Toys</option>
                                    <option value="Beauty">Beauty</option>
                                    <option value="Food">Food</option>
                                </select>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Sort By</label>
                                <select class="form-select" id="sortFilter">
                                    <option value="newest">Newest</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="rating">Highest Rated</option>
                                </select>
                            </div>
                            <button class="btn btn-primary w-100" onclick="applyFilters()">Apply Filters</button>
                        </div>
                    </div>
                </div>

                <div class="col-lg-9">
                    <h2 class="section-title">Products</h2>
                    <div id="productsList" class="row">
                        <div class="col-12 text-center"><div class="spinner-border" role="status"></div></div>
                    </div>
                    <nav id="pagination" class="d-flex justify-content-center mt-4"></nav>
                </div>
            </div>
        </div>
    `;

    // Set filter values
    document.getElementById('categoryFilter').value = category;
    document.getElementById('sortFilter').value = sort;

    try {
        let endpoint = `/products?page=${page}&limit=12`;
        if (category !== 'all') endpoint += `&category=${category}`;
        if (search) endpoint += `&search=${search}`;
        if (sort) endpoint += `&sort=${sort}`;

        const response = await API.get(endpoint);
        const productsList = document.getElementById('productsList');

        if (response.products.length > 0) {
            productsList.innerHTML = response.products.map(product => renderProductCard(product)).join('');
        } else {
            productsList.innerHTML = '<div class="col-12 empty-state"><i class="bi bi-inbox"></i><h3>No products found</h3></div>';
        }

        // Pagination
        if (response.pages > 1) {
            let paginationHTML = '<ul class="pagination">';
            for (let i = 1; i <= response.pages; i++) {
                paginationHTML += `
                    <li class="page-item ${i === page ? 'active' : ''}">
                        <a class="page-link" href="#/products?page=${i}${category !== 'all' ? '&category=' + category : ''}${search ? '&search=' + search : ''}${sort ? '&sort=' + sort : ''}">${i}</a>
                    </li>
                `;
            }
            paginationHTML += '</ul>';
            document.getElementById('pagination').innerHTML = paginationHTML;
        }
    } catch (error) {
        document.getElementById('productsList').innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
    }
}

function applyFilters() {
    const search = document.getElementById('searchInput').value;
    const category = document.getElementById('categoryFilter').value;
    const sort = document.getElementById('sortFilter').value;

    let url = '#/products?page=1';
    if (category !== 'all') url += `&category=${category}`;
    if (search) url += `&search=${search}`;
    if (sort) url += `&sort=${sort}`;

    window.location.hash = url;
}

// PRODUCT DETAIL PAGE
async function renderProductDetailPage() {
    const productId = getQueryParam('id');
    if (!productId || productId === 'undefined') {
        window.location.hash = '/products';
        return;
    }

    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';

    try {
        const response = await API.get(`/products/${productId}`);
        const product = response.product;

        const reviewsResponse = await API.get(`/reviews/product/${productId}`);
        const reviews = reviewsResponse.reviews || [];

        let images = (product.images && product.images.length > 0) ? product.images : [{ url: '/images/placeholder.jpg', alt: product.name }];

        const carouselId = `productCarousel-${productId}`;

        const indicators = images.map((img, idx) => `
            <button type="button" data-bs-target="#${carouselId}" data-bs-slide-to="${idx}" class="${idx === 0 ? 'active' : ''}" aria-current="${idx === 0 ? 'true' : 'false'}" aria-label="Slide ${idx + 1}"></button>
        `).join('');

        const slides = images.map((img, idx) => `
            <div class="carousel-item ${idx === 0 ? 'active' : ''}">
                <img src="${img.url}" class="d-block w-100" alt="${img.alt || product.name}">
            </div>
        `).join('');

        const thumbs = images.map((img, idx) => `
            <div class="col-auto">
                <img src="${img.url}" class="img-fluid img-thumbnail product-thumb" data-bs-target="#${carouselId}" data-bs-slide-to="${idx}" style="max-width:88px; cursor:pointer;">
            </div>
        `).join('');

        app.innerHTML = `
            <div class="container my-5">
                <div class="row">
                    <div class="col-lg-6 mb-4">
                        <div id="${carouselId}" class="carousel slide" data-bs-ride="false">
                            <div class="carousel-indicators">
                                ${indicators}
                            </div>
                            <div class="carousel-inner">
                                ${slides}
                            </div>
                            <button class="carousel-control-prev" type="button" data-bs-target="#${carouselId}" data-bs-slide="prev">
                                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                                <span class="visually-hidden">Previous</span>
                            </button>
                            <button class="carousel-control-next" type="button" data-bs-target="#${carouselId}" data-bs-slide="next">
                                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                                <span class="visually-hidden">Next</span>
                            </button>
                        </div>

                        <div class="row mt-3 gx-2 align-items-center product-thumbs-row">
                            ${thumbs}
                        </div>
                    </div>
                    <div class="col-lg-6">
                        <h1>${product.name}</h1>
                        <div class="mb-3">
                            ${generateStars(product.rating)}
                            <small class="text-muted">(${product.numReviews} reviews)</small>
                        </div>

                        <div class="mb-3">
                            <span class="text-muted text-decoration-line-through">${product.salePrice ? formatCurrency(product.price) : ''}</span>
                            <h3 class="d-inline-block ms-2">${formatCurrency(product.salePrice || product.price)}</h3>
                            ${product.salePrice ? `<span class="badge bg-danger ms-2">Sale</span>` : ''}
                        </div>

                        <p class="text-muted">SKU: ${product.sku}</p>
                        <p class="text-muted">Stock: <strong>${product.stock > 0 ? product.stock + ' in stock' : 'Out of Stock'}</strong></p>

                        <div class="mb-4">
                            <p>${product.description}</p>
                        </div>

                        <div class="mb-4">
                            <button class="btn btn-primary btn-lg me-2" onclick="addToCart('${productId}', 1)" ${product.stock === 0 ? 'disabled' : ''}>
                                <i class="bi bi-bag"></i> Add to Cart
                            </button>
                            <button class="btn btn-outline-danger btn-lg" onclick="toggleWishlist(event, '${productId}')">
                                <i class="bi bi-heart"></i>
                            </button>
                        </div>

                        ${product.specifications ? `
                            <div class="product-specs mt-4">
                                <h5 class="spec-label">Specifications</h5>
                                <div class="row g-3">
                                    ${product.specifications.material ? `
                                        <div class="col-6 col-md-4">
                                            <div class="spec-box">
                                                <small class="text-muted d-block">Material</small>
                                                <strong>${product.specifications.material}</strong>
                                            </div>
                                        </div>
                                    ` : ''}
                                    ${product.specifications.weight ? `
                                        <div class="col-6 col-md-4">
                                            <div class="spec-box">
                                                <small class="text-muted d-block">Weight</small>
                                                <strong>${product.specifications.weight}</strong>
                                            </div>
                                        </div>
                                    ` : ''}
                                    ${product.specifications.dimensions ? `
                                        <div class="col-6 col-md-4">
                                            <div class="spec-box">
                                                <small class="text-muted d-block">Dimensions</small>
                                                <strong>${product.specifications.dimensions}</strong>
                                            </div>
                                        </div>
                                    ` : ''}
                                    ${product.specifications.color && product.specifications.color.length > 0 ? `
                                        <div class="col-12">
                                            <div class="spec-box">
                                                <small class="text-muted d-block mb-2">Available Colors</small>
                                                <div class="d-flex gap-2">
                                                    ${product.specifications.color.map(c => `<span class="spec-badge">${c}</span>`).join('')}
                                                </div>
                                            </div>
                                        </div>
                                    ` : ''}
                                    ${product.specifications.size && product.specifications.size.length > 0 ? `
                                        <div class="col-12">
                                            <div class="spec-box">
                                                <small class="text-muted d-block mb-2">Available Sizes</small>
                                                <div class="d-flex gap-2">
                                                    ${product.specifications.size.map(s => `<span class="spec-badge">${s}</span>`).join('')}
                                                </div>
                                            </div>
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                </div>

                <hr class="my-5">

                <div class="row">
                    <div class="col-lg-8">
                        <h3>Customer Reviews</h3>
                        ${reviews.length > 0 ? `
                            ${reviews.map(review => `
                                <div class="card mb-3">
                                    <div class="card-body">
                                        <h5 class="card-title">
                                            ${generateStars(review.rating)}
                                        </h5>
                                        <h6>${review.title}</h6>
                                        <p class="card-text">${review.comment}</p>
                                        <small class="text-muted">By ${review.user.name} on ${formatDate(review.createdAt)}</small>
                                    </div>
                                </div>
                            `).join('')}
                        ` : '<p class="text-muted">No reviews yet. Be the first to review!</p>'}

                        ${isLoggedIn() ? `
                            <h4 class="mt-4">Add Your Review</h4>
                            <form id="reviewForm">
                                <div class="mb-3">
                                    <label class="form-label">Rating</label>
                                    <select class="form-select" name="rating" required>
                                        <option value="">Select rating</option>
                                        <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                                        <option value="4">⭐⭐⭐⭐ Good</option>
                                        <option value="3">⭐⭐⭐ Average</option>
                                        <option value="2">⭐⭐ Poor</option>
                                        <option value="1">⭐ Very Poor</option>
                                    </select>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Title</label>
                                    <input type="text" class="form-control" name="title" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Comment</label>
                                    <textarea class="form-control" name="comment" rows="4" required></textarea>
                                </div>
                                <button type="submit" class="btn btn-primary">Submit Review</button>
                            </form>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;

        if (isLoggedIn()) {
            document.getElementById('reviewForm')?.addEventListener('submit', async (e) => {
                e.preventDefault();
                const formData = new FormData(e.target);

                try {
                    await API.post('/reviews', {
                        productId,
                        rating: parseInt(formData.get('rating')),
                        title: formData.get('title'),
                        comment: formData.get('comment')
                    });

                    showAlert('Review submitted successfully!', 'success');
                    setTimeout(() => renderProductDetailPage(), 1500);
                } catch (error) {
                    showAlert(error.message, 'danger');
                }
            });
        }
    } catch (error) {
        app.innerHTML = `
            <div class="container my-5">
                <div class="alert alert-danger">${error.message}</div>
                <a href="#/products" class="btn btn-primary">Back to Products</a>
            </div>
        `;
    }
}

// PROFILE PAGE
async function renderProfilePage() {
    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';

    try {
        const response = await API.get('/auth/me');
        const user = response.user;

        app.innerHTML = `
            <div class="container my-5">
                <div class="row">
                    <div class="col-lg-3">
                        <div class="profile-card text-center">
                            <img src="${user.profileImage || '/images/default-avatar.png'}" alt="${user.name}" class="profile-image">
                            <h3>${user.name}</h3>
                            <p class="text-muted">${user.email}</p>
                        </div>
                    </div>
                    <div class="col-lg-9">
                        <div class="profile-card">
                            <h3>Edit Profile</h3>
                            <form id="profileForm">
                                <div class="row mb-3">
                                    <div class="col-md-6">
                                        <label class="form-label">Full Name</label>
                                        <input type="text" class="form-control" name="name" value="${user.name}" required>
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label">Phone</label>
                                        <input type="tel" class="form-control" name="phone" value="${user.phone || ''}">
                                    </div>
                                </div>

                                <h5 class="mt-4 mb-3">Billing Address</h5>
                                <div class="row mb-3">
                                    <div class="col-md-6">
                                        <label class="form-label">Street</label>
                                        <input type="text" class="form-control" name="address.street" value="${user.address?.street || ''}">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label">City</label>
                                        <input type="text" class="form-control" name="address.city" value="${user.address?.city || ''}">
                                    </div>
                                </div>
                                <div class="row mb-3">
                                    <div class="col-md-6">
                                        <label class="form-label">State/Province</label>
                                        <input type="text" class="form-control" name="address.state" value="${user.address?.state || ''}">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label">ZIP Code</label>
                                        <input type="text" class="form-control" name="address.zipCode" value="${user.address?.zipCode || ''}">
                                    </div>
                                </div>

                                <button type="submit" class="btn btn-primary">Save Changes</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('profileForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);

            const profileData = {
                name: formData.get('name'),
                phone: formData.get('phone'),
                address: {
                    street: formData.get('address.street'),
                    city: formData.get('address.city'),
                    state: formData.get('address.state'),
                    zipCode: formData.get('address.zipCode')
                }
            };

            try {
                await API.put('/auth/update-profile', profileData);
                showAlert('Profile updated successfully!', 'success');
            } catch (error) {
                showAlert(error.message, 'danger');
            }
        });
    } catch (error) {
        app.innerHTML = `
            <div class="container my-5">
                <div class="alert alert-danger">${error.message}</div>
            </div>
        `;
    }
}

// ORDERS PAGE
async function renderOrdersPage() {
    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';

    try {
        const response = await API.get('/orders');
        const orders = response.orders || [];

        app.innerHTML = `
            <div class="container my-5">
                <h2 class="section-title">My Orders</h2>
                ${orders.length > 0 ? `
                    <div class="table-responsive">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Order Number</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Total</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${orders.map(order => `
                                    <tr>
                                        <td>${order.orderNumber}</td>
                                        <td>${formatDate(order.createdAt)}</td>
                                        <td><span class="badge bg-info">${order.orderStatus}</span></td>
                                        <td>${formatCurrency(order.totalPrice)}</td>
                                        <td><a href="#/order-detail?id=${order._id}" class="btn btn-sm btn-primary">View</a></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : `
                    <div class="empty-state">
                        <i class="bi bi-box-seam"></i>
                        <h3>No Orders Yet</h3>
                        <p class="text-muted">Start shopping to place your first order!</p>
                        <a href="#/products" class="btn btn-primary mt-3">Continue Shopping</a>
                    </div>
                `}
            </div>
        `;
    } catch (error) {
        app.innerHTML = `
            <div class="container my-5">
                <div class="alert alert-danger">${error.message}</div>
            </div>
        `;
    }
}

// ORDER DETAIL PAGE
async function renderOrderDetailPage() {
    const orderId = getQueryParam('id');
    if (!orderId) {
        window.location.hash = '/orders';
        return;
    }

    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';

    try {
        const response = await API.get(`/orders/${orderId}`);
        const order = response.order;

        const statusSteps = ['pending', 'processing', 'shipped', 'delivered'];
        const currentStep = statusSteps.indexOf(order.orderStatus);

        app.innerHTML = `
            <div class="container my-5">
                <h2>Order Details</h2>
                <p class="text-muted">Order #${order.orderNumber}</p>

                <div class="order-status">
                    ${statusSteps.map((step, idx) => `
                        <div class="status-step ${idx <= currentStep ? 'completed' : ''}">
                            <div class="step-circle">${idx + 1}</div>
                            <p class="mt-2">${step.charAt(0).toUpperCase() + step.slice(1)}</p>
                        </div>
                    `).join('')}
                </div>

                <div class="row mt-5">
                    <div class="col-lg-8">
                        <div class="card mb-4">
                            <div class="card-body">
                                <h5>Items Ordered</h5>
                                ${order.items.map(item => `
                                    <div class="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                                        <div>
                                            <h6>${item.name}</h6>
                                            <small class="text-muted">Qty: ${item.quantity}</small>
                                        </div>
                                        <div>${formatCurrency(item.price * item.quantity)}</div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <div class="card">
                            <div class="card-body">
                                <h5>Shipping Address</h5>
                                <p>
                                    ${order.shippingAddress.fullName}<br>
                                    ${order.shippingAddress.street}<br>
                                    ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}<br>
                                    ${order.shippingAddress.country}
                                </p>
                                ${order.trackingNumber ? `<p><strong>Tracking:</strong> ${order.trackingNumber}</p>` : ''}
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-4">
                        <div class="cart-summary">
                            <h5>Order Summary</h5>
                            <div class="summary-row">
                                <span>Subtotal:</span>
                                <span>${formatCurrency(order.itemsPrice)}</span>
                            </div>
                            <div class="summary-row">
                                <span>Tax:</span>
                                <span>${formatCurrency(order.taxAmount)}</span>
                            </div>
                            <div class="summary-row">
                                <span>Shipping:</span>
                                <span>${formatCurrency(order.shippingCost)}</span>
                            </div>
                            <div class="summary-row summary-total mt-3">
                                <span>Total:</span>
                                <span>${formatCurrency(order.totalPrice)}</span>
                            </div>

                            <div class="mt-4">
                                <p><strong>Status:</strong> <span class="badge bg-info">${order.orderStatus}</span></p>
                                <p><strong>Payment:</strong> <span class="badge bg-success">${order.paymentStatus}</span></p>
                            </div>

                            ${order.orderStatus !== 'delivered' && order.orderStatus !== 'cancelled' ? `
                                <button class="btn btn-outline-danger w-100" onclick="cancelOrder('${order._id}')">Cancel Order</button>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        app.innerHTML = `
            <div class="container my-5">
                <div class="alert alert-danger">${error.message}</div>
                <a href="#/orders" class="btn btn-primary">Back to Orders</a>
            </div>
        `;
    }
}

// WISHLIST PAGE
async function renderWishlistPage() {
    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';

    try {
        const response = await API.get('/users/wishlist');
        const wishlist = response.wishlist || [];

        app.innerHTML = `
            <div class="container my-5">
                <div class="d-flex justify-content-between align-items-center mb-5">
                    <div>
                        <h2 class="section-title">❤️ My Wishlist</h2>
                        <p class="text-muted">You have ${wishlist.length} item${wishlist.length !== 1 ? 's' : ''} in your wishlist</p>
                    </div>
                    ${wishlist.length > 0 ? `<a href="#/products" class="btn btn-outline-primary">Continue Shopping</a>` : ''}
                </div>

                ${wishlist.length > 0 ? `
                    <div class="row">
                        ${wishlist.map(product => renderProductCard(product)).join('')}
                    </div>
                ` : `
                    <div class="empty-state text-center py-5">
                        <i class="bi bi-heart" style="font-size: 4rem; color: #ccc;"></i>
                        <h3 class="mt-4">Your Wishlist is Empty</h3>
                        <p class="text-muted">Add products to your wishlist to save them for later!</p>
                        <a href="#/products" class="btn btn-primary mt-4 btn-lg">
                            <i class="bi bi-bag"></i> Start Shopping
                        </a>
                    </div>
                `}
            </div>
        `;
    } catch (error) {
        app.innerHTML = `
            <div class="container my-5">
                <div class="alert alert-danger"><i class="bi bi-exclamation-circle"></i> ${error.message}</div>
                <a href="#/products" class="btn btn-primary">Back to Products</a>
            </div>
        `;
    }
}

// SELLER PROFILE PAGE
async function renderSellerProfilePage() {
    const sellerId = getQueryParam('id');
    if (!sellerId) {
        window.location.hash = '/products';
        return;
    }

    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';

    try {
        // Get seller profile (using users profile endpoint - reuse existing)
        const sellerResponse = await API.get(`/users/profile`);
        
        // Get seller's products
        const productsResponse = await API.get(`/products?page=1&limit=12`);
        const sellerProducts = productsResponse.products || [];

        app.innerHTML = `
            <div class="container my-5">
                <!-- Seller Header -->
                <div class="row mb-5">
                    <div class="col-lg-8">
                        <div class="card seller-profile-card">
                            <div class="card-body">
                                <div class="d-flex align-items-center mb-4">
                                    <img src="${sellerResponse.user?.profileImage || '/images/default-avatar.png'}" 
                                         alt="${sellerResponse.user?.name}" class="rounded-circle me-4" 
                                         style="width: 100px; height: 100px; object-fit: cover;">
                                    <div>
                                        <h2>${sellerResponse.user?.name || 'Seller'}</h2>
                                        <p class="text-muted mb-2">
                                            <i class="bi bi-geo-alt"></i> 
                                            ${sellerResponse.user?.address?.city || 'Location not specified'}, 
                                            ${sellerResponse.user?.address?.country || ''}
                                        </p>
                                        <p class="text-muted mb-2">
                                            <i class="bi bi-envelope"></i> ${sellerResponse.user?.email}
                                        </p>
                                        <p class="text-muted mb-2">
                                            <i class="bi bi-telephone"></i> ${sellerResponse.user?.phone || 'Phone not provided'}
                                        </p>
                                    </div>
                                </div>
                                <hr>
                                <div class="seller-stats">
                                    <div class="stat-item">
                                        <h6>Member Since</h6>
                                        <p>${formatDate(sellerResponse.user?.createdAt)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Seller Products -->
                <div class="row">
                    <div class="col-12">
                        <h3 class="section-title mb-4">Products by This Seller</h3>
                        ${sellerProducts.length > 0 ? `
                            <div class="row">
                                ${sellerProducts.map(product => renderProductCard(product)).join('')}
                            </div>
                        ` : `
                            <div class="empty-state">
                                <i class="bi bi-shop"></i>
                                <h4>No Products Available</h4>
                                <p class="text-muted">This seller hasn't listed any products yet.</p>
                            </div>
                        `}
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        app.innerHTML = `
            <div class="container my-5">
                <div class="alert alert-danger">
                    <h4>Error Loading Seller</h4>
                    <p>${error.message}</p>
                    <a href="#/products" class="btn btn-primary mt-3">Back to Products</a>
                </div>
            </div>
        `;
    }
}

// Helper to render product card
function renderProductCard(product) {
    if (!product) return '';
    const productId = product._id || product.id;
    if (!productId || productId === 'undefined') return '';

    const stockColor = product.stock > 10 ? '#00D4AA' : product.stock > 0 ? '#F59E0B' : '#EF4444';
    const stockText = product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock';
    return `
        <div class="col-md-6 col-lg-3 mb-4">
            <div class="product-card">
                ${product.salePrice ? `<div class="product-badge">Sale</div>` : ''}
                <div class="product-image-container">
                    <img src="${product.thumbnail || '/images/placeholder.jpg'}" alt="${product.name}" class="product-image">
                    <button class="btn-wishlist" onclick="toggleWishlist(event, '${productId}')" title="Add to wishlist">
                        <i class="bi bi-heart"></i>
                    </button>
                </div>
                <div class="card-body">
                    <h6 class="product-title"><a href="#/product?id=${productId}">${product.name}</a></h6>
                    <div class="product-rating">
                        ${generateStars(product.rating)}
                        <small>(${product.numReviews})</small>
                    </div>
                    <div class="product-price">
                        ${product.salePrice ? `<span class="product-sale-price">${formatCurrency(product.price)}</span>` : ''}
                        ${formatCurrency(product.salePrice || product.price)}
                    </div>
                    <p class="small mb-3" style="color: ${stockColor}; font-weight: 600; font-size: 0.78rem;"><i class="bi bi-circle-fill" style="font-size: 0.45rem; vertical-align: 2px; margin-right: 4px;"></i>${stockText}</p>
                    <div class="d-flex gap-2">
                        <button class="btn btn-primary btn-add-cart btn-sm flex-grow-1" onclick="addToCart('${productId}', 1)" ${product.stock === 0 ? 'disabled' : ''}>
                            <i class="bi bi-bag-plus"></i> Add to Cart
                        </button>
                        <a href="#/product?id=${productId}" class="btn btn-outline-secondary btn-sm" title="View Details">
                            <i class="bi bi-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Toggle wishlist
async function toggleWishlist(e, productId) {
    if (!isLoggedIn()) {
        showAlert('Please login to add items to wishlist', 'warning');
        window.location.hash = '/login';
        return;
    }

    try {
        const checkResponse = await API.get(`/users/wishlist/check/${productId}`);
        const btn = (e && e.target) ? e.target.closest('.btn-wishlist') : null;
        
        if (checkResponse.inWishlist) {
            await API.delete(`/users/wishlist/${productId}`);
            if (btn) {
                btn.classList.remove('active');
                btn.style.color = '#999';
            }
            showAlert('Removed from wishlist', 'success', 2000);
            updateWishlistCount();
        } else {
            await API.post('/users/wishlist/add', { productId });
            if (btn) {
                btn.classList.add('active');
                btn.style.color = 'var(--danger)';
            }
            showAlert('Added to wishlist!', 'success', 2000);
            updateWishlistCount();
            // Navigate to wishlist page after adding
            window.location.hash = '/wishlist';
        }
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

// Cancel order
async function cancelOrder(orderId) {
    if (!confirm('Are you sure you want to cancel this order?')) return;

    try {
        await API.put(`/orders/${orderId}/cancel`, {});
        showAlert('Order cancelled successfully', 'success');
        setTimeout(() => renderOrderDetailPage(), 1500);
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

// ADMIN DASHBOARD
async function renderAdminDashboard() {
    const user = getCurrentUser();
    if (!user) {
        window.location.hash = '/';
        return;
    }

    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';

    try {
        const response = await API.get('/admin/dashboard/stats');
        const stats = response.stats;

        app.innerHTML = `
            <div class="admin-sidebar">
                <ul class="nav flex-column">
                    <li class="nav-item">
                        <a class="nav-link active" href="#/admin">Dashboard</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#/admin/products">Products</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#/admin/orders">Orders</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#/admin/users">Users</a>
                    </li>
                </ul>
            </div>

            <div class="admin-content">
                <h2>Dashboard</h2>

                <div class="row">
                    <div class="col-md-3 mb-4">
                        <div class="dashboard-stat">
                            <i class="bi bi-bag text-primary" style="font-size: 2rem;"></i>
                            <h3>${stats.totalOrders}</h3>
                            <p>Total Orders</p>
                        </div>
                    </div>
                    <div class="col-md-3 mb-4">
                        <div class="dashboard-stat">
                            <i class="bi bi-people text-success" style="font-size: 2rem;"></i>
                            <h3>${stats.totalUsers}</h3>
                            <p>Total Users</p>
                        </div>
                    </div>
                    <div class="col-md-3 mb-4">
                        <div class="dashboard-stat">
                            <i class="bi bi-box text-info" style="font-size: 2rem;"></i>
                            <h3>${stats.totalProducts}</h3>
                            <p>Total Products</p>
                        </div>
                    </div>
                    <div class="col-md-3 mb-4">
                        <div class="dashboard-stat">
                            <i class="bi bi-cash-coin text-warning" style="font-size: 2rem;"></i>
                            <h3>${formatCurrency(stats.totalRevenue)}</h3>
                            <p>Total Revenue</p>
                        </div>
                    </div>
                </div>

                <h4 class="mt-4 mb-3">Recent Orders</h4>
                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Order #</th>
                                <th>Customer</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${stats.recentOrders.map(order => `
                                <tr>
                                    <td>${order.orderNumber}</td>
                                    <td>${order.user.name}</td>
                                    <td>${formatCurrency(order.totalPrice)}</td>
                                    <td><span class="badge bg-info">${order.orderStatus}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    } catch (error) {
        app.innerHTML = `
            <div class="container my-5">
                <div class="alert alert-danger">${error.message}</div>
            </div>
        `;
    }
}

// ADMIN PRODUCTS
async function renderAdminProducts() {
    const user = getCurrentUser();
    if (!user) {
        window.location.hash = '/';
        return;
    }

    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';

    try {
        const response = await API.get('/admin/products');
        const products = response.products || [];

        app.innerHTML = `
            <div class="admin-sidebar">
                <ul class="nav flex-column">
                    <li class="nav-item"><a class="nav-link" href="#/admin">Dashboard</a></li>
                    <li class="nav-item"><a class="nav-link active" href="#/admin/products">Products</a></li>
                    <li class="nav-item"><a class="nav-link" href="#/admin/orders">Orders</a></li>
                    <li class="nav-item"><a class="nav-link" href="#/admin/users">Users</a></li>
                </ul>
            </div>

            <div class="admin-content">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2>Products Management</h2>
                    <button class="btn btn-primary" onclick="window.location.hash='#/product-add'">Add Product</button>
                </div>

                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${products.map(product => `
                                <tr>
                                    <td>${product.name}</td>
                                    <td>${product.category}</td>
                                    <td>${formatCurrency(product.price)}</td>
                                    <td>${product.stock}</td>
                                    <td><span class="badge ${product.isActive ? 'bg-success' : 'bg-danger'}">${product.isActive ? 'Active' : 'Inactive'}</span></td>
                                    <td>
                                        <button class="btn btn-sm btn-warning" onclick="toggleProductStatus('${product._id}')">Toggle</button>
                                        <button class="btn btn-sm btn-danger" onclick="deleteProduct('${product._id}')">Delete</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    } catch (error) {
        app.innerHTML = `<div class="container my-5"><div class="alert alert-danger">${error.message}</div></div>`;
    }
}

// ADMIN ORDERS
async function renderAdminOrders() {
    const user = getCurrentUser();
    if (!user) {
        window.location.hash = '/';
        return;
    }

    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';

    try {
        const response = await API.get('/admin/orders');
        const orders = response.orders || [];

        app.innerHTML = `
            <div class="admin-sidebar">
                <ul class="nav flex-column">
                    <li class="nav-item"><a class="nav-link" href="#/admin">Dashboard</a></li>
                    <li class="nav-item"><a class="nav-link" href="#/admin/products">Products</a></li>
                    <li class="nav-item"><a class="nav-link active" href="#/admin/orders">Orders</a></li>
                    <li class="nav-item"><a class="nav-link" href="#/admin/users">Users</a></li>
                </ul>
            </div>

            <div class="admin-content">
                <h2>Orders Management</h2>

                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Order #</th>
                                <th>Customer</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Payment</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${orders.map(order => `
                                <tr>
                                    <td>${order.orderNumber}</td>
                                    <td>${order.user?.name || 'N/A'}</td>
                                    <td>${formatCurrency(order.totalPrice)}</td>
                                    <td><span class="badge bg-info">${order.orderStatus}</span></td>
                                    <td><span class="badge bg-${order.paymentStatus === 'completed' ? 'success' : 'warning'}">${order.paymentStatus}</span></td>
                                    <td>${formatDate(order.createdAt)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    } catch (error) {
        app.innerHTML = `<div class="container my-5"><div class="alert alert-danger">${error.message}</div></div>`;
    }
}

// ADMIN USERS
async function renderAdminUsers() {
    const user = getCurrentUser();
    if (!user) {
        window.location.hash = '/';
        return;
    }

    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';

    try {
        const response = await API.get('/admin/users');
        const users = response.users || [];

        app.innerHTML = `
            <div class="admin-sidebar">
                <ul class="nav flex-column">
                    <li class="nav-item"><a class="nav-link" href="#/admin">Dashboard</a></li>
                    <li class="nav-item"><a class="nav-link" href="#/admin/products">Products</a></li>
                    <li class="nav-item"><a class="nav-link" href="#/admin/orders">Orders</a></li>
                    <li class="nav-item"><a class="nav-link active" href="#/admin/users">Users</a></li>
                </ul>
            </div>

            <div class="admin-content">
                <h2>Users Management</h2>

                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Joined</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${users.map(u => `
                                <tr>
                                    <td>${u.name}</td>
                                    <td>${u.email}</td>
                                    <td><span class="badge bg-${u.isAdmin ? 'success' : 'secondary'}">${u.isAdmin ? 'Admin' : 'User'}</span></td>
                                    <td>${formatDate(u.createdAt)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    } catch (error) {
        app.innerHTML = `<div class="container my-5"><div class="alert alert-danger">${error.message}</div></div>`;
    }
}

// Toggle product status
async function toggleProductStatus(productId) {
    try {
        await API.put(`/admin/products/${productId}/toggle`, {});
        renderAdminProducts();
        showAlert('Product status updated', 'success', 2000);
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

// Delete product
async function deleteProduct(productId) {
    if (!confirm('Are you sure?')) return;

    try {
        await API.delete(`/products/${productId}`);
        renderAdminProducts();
        showAlert('Product deleted', 'success', 2000);
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

// SELLER DASHBOARD
async function renderSellerDashboard() {
    const user = getCurrentUser();
    if (!user) {
        window.location.hash = '/';
        return;
    }

    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';

    try {
        const statsResponse = await API.get('/seller/dashboard/stats');
        const stats = statsResponse.stats;

        app.innerHTML = `
            <div class="seller-sidebar">
                <ul class="nav flex-column">
                    <li class="nav-item">
                        <a class="nav-link active" href="#/seller">Dashboard</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#/seller/products">Products</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#/seller/profile">Profile</a>
                    </li>
                </ul>
            </div>

            <div class="seller-content">
                <h2>Seller Dashboard</h2>

                <div class="row mb-4">
                    <div class="col-md-3 mb-4">
                        <div class="dashboard-stat">
                            <i class="bi bi-boxes text-primary" style="font-size: 2rem;"></i>
                            <h3>${stats.totalProducts}</h3>
                            <p>Total Products</p>
                        </div>
                    </div>
                    <div class="col-md-3 mb-4">
                        <div class="dashboard-stat">
                            <i class="bi bi-check-circle text-success" style="font-size: 2rem;"></i>
                            <h3>${stats.activeProducts}</h3>
                            <p>Active Products</p>
                        </div>
                    </div>
                    <div class="col-md-3 mb-4">
                        <div class="dashboard-stat">
                            <i class="bi bi-exclamation-circle text-warning" style="font-size: 2rem;"></i>
                            <h3>${stats.lowStockProducts}</h3>
                            <p>Low Stock</p>
                        </div>
                    </div>
                    <div class="col-md-3 mb-4">
                        <div class="dashboard-stat">
                            <i class="bi bi-currency-dollar text-info" style="font-size: 2rem;"></i>
                            <h3>$${stats.totalValue.toFixed(2)}</h3>
                            <p>Inventory Value</p>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="card-header bg-primary text-white">
                        <h5 class="mb-0">Quick Actions</h5>
                    </div>
                    <div class="card-body">
                        <a href="#/seller/products/new" class="btn btn-primary me-2">
                            <i class="bi bi-plus-circle"></i> Add New Product
                        </a>
                        <a href="#/seller/products" class="btn btn-outline-primary">
                            <i class="bi bi-list"></i> View All Products
                        </a>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        app.innerHTML = `<div class="container my-5"><div class="alert alert-danger">${error.message}</div></div>`;
    }
}

// SELLER PRODUCTS PAGE
async function renderSellerProducts() {
    const user = getCurrentUser();
    if (!user) {
        window.location.hash = '/';
        return;
    }

    const app = document.getElementById('app');
    const page = parseInt(getQueryParam('page')) || 1;
    const search = getQueryParam('search') || '';
    const status = getQueryParam('status') || 'all';

    app.innerHTML = `
        <div class="seller-sidebar">
            <ul class="nav flex-column">
                <li class="nav-item"><a class="nav-link" href="#/seller">Dashboard</a></li>
                <li class="nav-item"><a class="nav-link active" href="#/seller/products">Products</a></li>
                <li class="nav-item"><a class="nav-link" href="#/seller/profile">Profile</a></li>
            </ul>
        </div>

        <div class="seller-content">
            <div class="d-flex justify-content-between align-items-center mb-4">
                <h2>My Products</h2>
                <a href="#/seller/products/new" class="btn btn-primary">
                    <i class="bi bi-plus-circle"></i> Add Product
                </a>
            </div>

            <div class="card mb-4">
                <div class="card-body">
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <input type="text" id="searchInput" class="form-control" value="${search}" placeholder="Search products...">
                        </div>
                        <div class="col-md-6 mb-3">
                            <select class="form-select" id="statusFilter">
                                <option value="all" ${status === 'all' ? 'selected' : ''}>All Products</option>
                                <option value="active" ${status === 'active' ? 'selected' : ''}>Active</option>
                                <option value="inactive" ${status === 'inactive' ? 'selected' : ''}>Inactive</option>
                            </select>
                        </div>
                    </div>
                    <button class="btn btn-primary" onclick="applySellerFilters()">Search</button>
                </div>
            </div>

            <div id="productsContainer" class="table-responsive">
                <div class="text-center"><div class="spinner-border" role="status"></div></div>
            </div>

            <nav id="paginationContainer" class="mt-4"></nav>
        </div>
    `;

    try {
        const response = await API.get(`/seller/products?page=${page}&search=${search}&status=${status}`);
        const products = response.products || [];
        const total = response.total;
        const pages = response.pages;

        let html = `
            <table class="table table-hover">
                <thead class="table-light">
                    <tr>
                        <th>Product Name</th>
                        <th>SKU</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
        `;

        if (products.length > 0) {
            products.forEach(product => {
                html += `
                    <tr>
                        <td>
                            <div class="d-flex align-items-center">
                                ${product.thumbnail ? `<img src="${product.thumbnail}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; margin-right: 10px; border-radius: 4px;">` : ''}
                                <div>
                                    <strong>${product.name}</strong>
                                    <br>
                                    <small class="text-muted">${product.category}</small>
                                </div>
                            </div>
                        </td>
                        <td>${product.sku}</td>
                        <td>$${product.price.toFixed(2)}</td>
                        <td>
                            <span class="badge bg-${product.stock > 10 ? 'success' : 'warning'}">
                                ${product.stock}
                            </span>
                        </td>
                        <td>
                            <span class="badge bg-${product.isActive ? 'success' : 'secondary'}">
                                ${product.isActive ? 'Active' : 'Inactive'}
                            </span>
                        </td>
                        <td>
                            <a href="#/seller/products/${product._id}" class="btn btn-sm btn-info" title="Edit">
                                <i class="bi bi-pencil"></i>
                            </a>
                            <button onclick="toggleSellerProductStatus('${product._id}')" class="btn btn-sm btn-warning" title="Toggle">
                                <i class="bi bi-toggle-off"></i>
                            </button>
                            <button onclick="deleteSellerProduct('${product._id}')" class="btn btn-sm btn-danger" title="Delete">
                                <i class="bi bi-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
            });
        } else {
            html += `
                <tr>
                    <td colspan="6" class="text-center text-muted py-4">
                        No products found. <a href="#/seller/products/new">Create your first product</a>
                    </td>
                </tr>
            `;
        }

        html += `</tbody></table>`;
        document.getElementById('productsContainer').innerHTML = html;

        // Pagination
        if (pages > 1) {
            let paginationHtml = '<ul class="pagination justify-content-center">';
            for (let i = 1; i <= pages; i++) {
                paginationHtml += `
                    <li class="page-item ${i === page ? 'active' : ''}">
                        <a class="page-link" href="#/seller/products?page=${i}${search ? `&search=${search}` : ''}${status !== 'all' ? `&status=${status}` : ''}">${i}</a>
                    </li>
                `;
            }
            paginationHtml += '</ul>';
            document.getElementById('paginationContainer').innerHTML = paginationHtml;
        }
    } catch (error) {
        document.getElementById('productsContainer').innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
    }
}

// ADD/EDIT SELLER PRODUCT
async function renderSellerProductForm() {
    const user = getCurrentUser();
    if (!user) {
        window.location.hash = '/';
        return;
    }

    const productId = window.location.hash.split('/')[3];
    const app = document.getElementById('app');

    let product = null;
    if (productId && productId !== 'new') {
        app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';
        try {
            const response = await API.get(`/seller/products/${productId}`);
            product = response.product;
        } catch (error) {
            app.innerHTML = `<div class="container my-5"><div class="alert alert-danger">${error.message}</div></div>`;
            return;
        }
    }

    app.innerHTML = `
        <div class="seller-sidebar">
            <ul class="nav flex-column">
                <li class="nav-item"><a class="nav-link" href="#/seller">Dashboard</a></li>
                <li class="nav-item"><a class="nav-link active" href="#/seller/products">Products</a></li>
                <li class="nav-item"><a class="nav-link" href="#/seller/profile">Profile</a></li>
            </ul>
        </div>

        <div class="seller-content">
            <h2>${product ? 'Edit Product' : 'Add New Product'}</h2>

            <form id="productForm" enctype="multipart/form-data" class="form-layout">
                <div class="form-section">
                    <h5>Basic Information</h5>
                    
                    <div class="mb-3">
                        <label class="form-label">Product Name *</label>
                        <input type="text" class="form-control" id="productName" value="${product?.name || ''}" required>
                    </div>

                    <div class="mb-3">
                        <label class="form-label">SKU *</label>
                        <input type="text" class="form-control" id="productSku" value="${product?.sku || ''}" required ${product ? 'disabled' : ''}>
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Description *</label>
                        <textarea class="form-control" id="productDescription" rows="4" required>${product?.description || ''}</textarea>
                    </div>

                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label class="form-label">Category *</label>
                            <select class="form-select" id="productCategory" required>
                                <option value="">Select Category</option>
                                <option value="Electronics" ${product?.category === 'Electronics' ? 'selected' : ''}>Electronics</option>
                                <option value="Clothing" ${product?.category === 'Clothing' ? 'selected' : ''}>Clothing</option>
                                <option value="Home" ${product?.category === 'Home' ? 'selected' : ''}>Home</option>
                                <option value="Sports" ${product?.category === 'Sports' ? 'selected' : ''}>Sports</option>
                                <option value="Books" ${product?.category === 'Books' ? 'selected' : ''}>Books</option>
                                <option value="Toys" ${product?.category === 'Toys' ? 'selected' : ''}>Toys</option>
                                <option value="Beauty" ${product?.category === 'Beauty' ? 'selected' : ''}>Beauty</option>
                                <option value="Food" ${product?.category === 'Food' ? 'selected' : ''}>Food</option>
                            </select>
                        </div>

                        <div class="col-md-6 mb-3">
                            <label class="form-label">Sub Category</label>
                            <input type="text" class="form-control" id="productSubCategory" value="${product?.subCategory || ''}">
                        </div>
                    </div>
                </div>

                <div class="form-section">
                    <h5>Pricing & Stock</h5>

                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label class="form-label">Regular Price *</label>
                            <input type="number" class="form-control" id="productPrice" step="0.01" value="${product?.price || ''}" required>
                        </div>

                        <div class="col-md-6 mb-3">
                            <label class="form-label">Sale Price</label>
                            <input type="number" class="form-control" id="productSalePrice" step="0.01" value="${product?.salePrice || ''}">
                        </div>
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Stock Quantity *</label>
                        <input type="number" class="form-control" id="productStock" value="${product?.stock || ''}" required>
                    </div>
                </div>

                <div class="form-section">
                    <h5>Product Images</h5>
                    
                    <div class="mb-3">
                        <label class="form-label">Upload Images (Max 5)</label>
                        <input type="file" class="form-control" id="productImages" multiple accept="image/*">
                        <small class="text-muted">Supported formats: JPG, PNG, GIF, WebP</small>
                    </div>

                    ${product?.images?.length > 0 ? `
                        <div class="mb-3">
                            <label class="form-label">Current Images</label>
                            <div class="row">
                                ${product.images.map(img => `
                                    <div class="col-md-2 mb-2">
                                        <img src="${img.url}" alt="${img.alt}" class="img-fluid rounded" style="max-height: 100px; object-fit: cover;">
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>

                <div class="form-section">
                    <h5>Product Details</h5>

                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label class="form-label">Weight</label>
                            <input type="text" class="form-control" id="productWeight" value="${product?.specifications?.weight || ''}" placeholder="e.g., 1.5kg">
                        </div>

                        <div class="col-md-6 mb-3">
                            <label class="form-label">Dimensions</label>
                            <input type="text" class="form-control" id="productDimensions" value="${product?.specifications?.dimensions || ''}" placeholder="e.g., 10x10x10cm">
                        </div>
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Material</label>
                        <input type="text" class="form-control" id="productMaterial" value="${product?.specifications?.material || ''}">
                    </div>

                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label class="form-label">Colors (comma-separated)</label>
                            <input type="text" class="form-control" id="productColors" value="${product?.specifications?.color?.join(', ') || ''}">
                        </div>

                        <div class="col-md-6 mb-3">
                            <label class="form-label">Sizes (comma-separated)</label>
                            <input type="text" class="form-control" id="productSizes" value="${product?.specifications?.size?.join(', ') || ''}">
                        </div>
                    </div>

                    <div class="mb-3">
                        <label class="form-label">Tags (comma-separated)</label>
                        <input type="text" class="form-control" id="productTags" value="${product?.tags?.join(', ') || ''}">
                    </div>
                </div>

                <div class="form-section">
                    <button type="submit" class="btn btn-primary btn-lg">
                        <i class="bi bi-check-circle"></i> ${product ? 'Update Product' : 'Add Product'}
                    </button>
                    <a href="#/seller/products" class="btn btn-secondary btn-lg">Cancel</a>
                </div>
            </form>
        </div>
    `;

    document.getElementById('productForm').addEventListener('submit', (e) => submitSellerProductForm(e, productId));
}

// SELLER PROFILE PAGE
async function renderSellerProfilePage() {
    const user = getCurrentUser();
    if (!user) {
        window.location.hash = '/';
        return;
    }

    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"></div></div></div>';

    try {
        const response = await API.get('/seller/profile');
        const seller = response.seller;

        app.innerHTML = `
            <div class="seller-sidebar">
                <ul class="nav flex-column">
                    <li class="nav-item"><a class="nav-link" href="#/seller">Dashboard</a></li>
                    <li class="nav-item"><a class="nav-link" href="#/seller/products">Products</a></li>
                    <li class="nav-item"><a class="nav-link active" href="#/seller/profile">Profile</a></li>
                </ul>
            </div>

            <div class="seller-content">
                <h2>Seller Profile</h2>

                <form id="sellerProfileForm" enctype="multipart/form-data" class="form-layout">
                    <div class="form-section">
                        <h5>Basic Information</h5>
                        
                        <div class="mb-3">
                            <label class="form-label">Store Name</label>
                            <input type="text" class="form-control" value="${seller.name}" disabled>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-control" value="${seller.email}" disabled>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Phone</label>
                            <input type="text" class="form-control" value="${seller.phone || ''}" disabled>
                        </div>
                    </div>

                    <div class="form-section">
                        <h5>Store Information</h5>

                        <div class="mb-3">
                            <label class="form-label">Store Description</label>
                            <textarea class="form-control" id="storeDescription" rows="4">${seller.storeDescription || ''}</textarea>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Store Image</label>
                            ${seller.storeImage ? `
                                <div class="mb-2">
                                    <img src="${seller.storeImage}" alt="Store" style="max-width: 200px; max-height: 200px; border-radius: 4px;">
                                </div>
                            ` : ''}
                            <input type="file" class="form-control" id="storeImage" accept="image/*">
                        </div>
                    </div>

                    <div class="form-section">
                        <button type="submit" class="btn btn-primary btn-lg">
                            <i class="bi bi-check-circle"></i> Update Profile
                        </button>
                    </div>
                </form>
            </div>
        `;

        document.getElementById('sellerProfileForm').addEventListener('submit', submitSellerProfileForm);
    } catch (error) {
        app.innerHTML = `<div class="container my-5"><div class="alert alert-danger">${error.message}</div></div>`;
    }
}

// Submit seller product form
async function submitSellerProductForm(e, productId) {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', document.getElementById('productName').value);
    formData.append('sku', document.getElementById('productSku').value);
    formData.append('description', document.getElementById('productDescription').value);
    formData.append('price', document.getElementById('productPrice').value);
    formData.append('salePrice', document.getElementById('productSalePrice').value);
    formData.append('category', document.getElementById('productCategory').value);
    formData.append('subCategory', document.getElementById('productSubCategory').value);
    formData.append('stock', document.getElementById('productStock').value);
    formData.append('weight', document.getElementById('productWeight').value);
    formData.append('dimensions', document.getElementById('productDimensions').value);
    formData.append('material', document.getElementById('productMaterial').value);
    formData.append('colors', document.getElementById('productColors').value);
    formData.append('sizes', document.getElementById('productSizes').value);
    formData.append('tags', document.getElementById('productTags').value);

    const imageInput = document.getElementById('productImages');
    if (imageInput.files.length > 0) {
        Array.from(imageInput.files).forEach(file => {
            formData.append('images', file);
        });
    }

    try {
        const url = productId && productId !== 'new' ? `/seller/products/${productId}` : '/seller/products';
        const method = productId && productId !== 'new' ? 'PUT' : 'POST';

        const response = await fetch(`${API_URL}${url}`, {
            method: method,
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Error saving product');
        }

        showAlert(data.message, 'success', 2000);
        setTimeout(() => {
            window.location.hash = '#/seller/products';
        }, 1500);
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

// Submit seller profile form
async function submitSellerProfileForm(e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append('storeDescription', document.getElementById('storeDescription').value);

    const storeImageInput = document.getElementById('storeImage');
    if (storeImageInput.files.length > 0) {
        formData.append('storeImage', storeImageInput.files[0]);
    }

    try {
        const response = await fetch(`${API_URL}/seller/profile`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Error updating profile');
        }

        showAlert(data.message, 'success', 2000);
        setTimeout(() => {
            renderSellerProfilePage();
        }, 1500);
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

// Toggle seller product status
async function toggleSellerProductStatus(productId) {
    try {
        await API.put(`/seller/products/${productId}/toggle`, {});
        renderSellerProducts();
        showAlert('Product status updated', 'success', 2000);
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

// Delete seller product
async function deleteSellerProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
        await API.delete(`/seller/products/${productId}`);
        renderSellerProducts();
        showAlert('Product deleted', 'success', 2000);
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

// Apply seller filters
function applySellerFilters() {
    const search = document.getElementById('searchInput').value;
    const status = document.getElementById('statusFilter').value;
    
    let hash = '#/seller/products';
    if (search) hash += `?search=${encodeURIComponent(search)}`;
    if (status && status !== 'all') {
        hash += search ? '&' : '?';
        hash += `status=${status}`;
    }
    
    window.location.hash = hash;
}

