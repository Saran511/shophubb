// Main App Router
class Router {
    constructor() {
        this.routes = {
            '/': 'home',
            '/products': 'products',
            '/product': 'productDetail',
            '/seller': 'sellerProfile',
            '/cart': 'cart',
            '/checkout': 'checkout',
            '/login': 'login',
            '/register': 'register',
            '/profile': 'profile',
            '/orders': 'orders',
            '/order-detail': 'orderDetail',
            '/wishlist': 'wishlist',
            '/seller-dashboard': 'sellerDashboard',
            '/seller/products': 'sellerProducts',
            '/seller/products/new': 'sellerProductForm',
            '/seller/profile': 'sellerProfilePage',
            '/admin': 'adminDashboard',
            '/admin/products': 'adminProducts',
            '/admin/orders': 'adminOrders',
            '/admin/users': 'adminUsers'
        };

        window.addEventListener('hashchange', () => this.route());
        this.route();
    }

    route() {
        const hash = window.location.hash.slice(1).split('?')[0] || '/';
        const page = this.routes[hash] || 'home';
        
        // Check if user is authenticated
        const token = localStorage.getItem('token');
        const requiresAuth = ['cart', 'checkout', 'profile', 'orders', 'order-detail', 'wishlist'].includes(page);
        
        if (requiresAuth && !token) {
            window.location.hash = '/login';
            return;
        }

        // Render the page
        this.renderPage(page, hash);
    }

    renderPage(page, hash) {
        const app = document.getElementById('app');
        app.innerHTML = '';

        switch(page) {
            case 'home':
                renderHomePage();
                break;
            case 'products':
                renderProductsPage();
                break;
            case 'productDetail':
                renderProductDetailPage();
                break;
            case 'sellerProfile':
                renderSellerProfilePage();
                break;
            case 'cart':
                renderCartPage();
                break;
            case 'checkout':
                renderCheckoutPage();
                break;
            case 'login':
                renderLoginPage();
                break;
            case 'register':
                renderRegisterPage();
                break;
            case 'profile':
                renderProfilePage();
                break;
            case 'orders':
                renderOrdersPage();
                break;
            case 'orderDetail':
                renderOrderDetailPage();
                break;
            case 'wishlist':
                renderWishlistPage();
                break;
            case 'sellerDashboard':
                renderSellerDashboard();
                break;
            case 'sellerProducts':
                renderSellerProducts();
                break;
            case 'sellerProfilePage':
                renderSellerProfilePage();
                break;
            case 'sellerProductForm':
                renderSellerProductForm();
                break;
            case 'adminDashboard':
                renderAdminDashboard();
                break;
            case 'adminProducts':
                renderAdminProducts();
                break;
            case 'adminOrders':
                renderAdminOrders();
                break;
            case 'adminUsers':
                renderAdminUsers();
                break;
            default:
                renderHomePage();
        }
    }
}

// API Helper
class API {
    static async request(method, endpoint, data = null) {
        const token = localStorage.getItem('token');
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        if (data) {
            options.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(`/api${endpoint}`, options);
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'An error occurred');
            }

            return result;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    static get(endpoint) {
        return this.request('GET', endpoint);
    }

    static post(endpoint, data) {
        return this.request('POST', endpoint, data);
    }

    static put(endpoint, data) {
        return this.request('PUT', endpoint, data);
    }

    static delete(endpoint) {
        return this.request('DELETE', endpoint);
    }
}

// Utility Functions
function showAlert(message, type = 'success', duration = 3000) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    const container = document.getElementById('alertContainer') || document.getElementById('app');
    container.insertBefore(alertDiv, container.firstChild);

    setTimeout(() => {
        alertDiv.remove();
    }, duration);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

function getQueryParam(param) {
    const params = new URLSearchParams(window.location.hash.split('?')[1]);
    return params.get(param);
}

function generateStars(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        html += `<i class="bi bi-star${i <= rating ? '-fill' : ''} text-warning"></i>`;
    }
    return html;
}

// Apply nav visibility based on a user object
function applyAuthUI(user) {
    const authLink = document.getElementById('authLink');
    const accountDropdown = document.getElementById('accountDropdown');
    const wishlistLink = document.getElementById('wishlistLink');
    const adminLink = document.getElementById('adminLink');
    const sellerLink = document.getElementById('sellerLink');

    if (!authLink) return; // DOM not ready

    if (user && (user.id || user._id)) {
        authLink.style.display = 'none';
        accountDropdown.style.display = 'block';
        wishlistLink.style.display = 'block';
        adminLink.style.display  = 'block'; // Always show for development
        sellerLink.style.display = 'block'; // Always show for development
    } else {
        authLink.style.display = 'block';
        accountDropdown.style.display = 'none';
        wishlistLink.style.display = 'none';
        adminLink.style.display = 'none';
        sellerLink.style.display = 'none';
    }
}

// Update Auth UI based on login status
// First applies cached data instantly, then fetches fresh data from server
function updateAuthUI() {
    const token = localStorage.getItem('token');

    // Apply cached user data immediately (fast path)
    const cachedUser = JSON.parse(localStorage.getItem('user') || 'null');
    applyAuthUI(cachedUser);

    // If logged in, fetch fresh user data from server and re-apply
    // This ensures stale localStorage data never hides Admin/Seller links
    if (token) {
        fetch('/api/auth/me', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        .then(res => res.ok ? res.json() : null)
        .then(data => {
            if (data && data.user) {
                // Merge server data with the user object format
                const freshUser = {
                    ...cachedUser,
                    id:       data.user._id || data.user.id || (cachedUser && cachedUser.id),
                    _id:      data.user._id || data.user.id || (cachedUser && cachedUser._id),
                    name:     data.user.name,
                    email:    data.user.email,
                    isAdmin:  data.user.isAdmin  === true,
                    isSeller: data.user.isSeller === true
                };
                // Update localStorage with fresh data
                localStorage.setItem('user', JSON.stringify(freshUser));
                applyAuthUI(freshUser);
            }
        })
        .catch(() => {
            // Network error - keep cached data, already applied above
        });
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    new Router();
    updateAuthUI();
    updateCartCount();
    updateWishlistCount();

    // Logout functionality
    document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        applyAuthUI(null);
        window.location.hash = '/';
    });
});

// Update cart count
async function updateCartCount() {
    try {
        const token = localStorage.getItem('token');
        const cartCountBadge = document.getElementById('cartCount');
        
        if (!token) {
            cartCountBadge.style.display = 'none';
            return;
        }

        const response = await API.get('/cart');
        const count = response.cart?.items?.length || 0;
        
        if (count > 0) {
            cartCountBadge.textContent = count;
            cartCountBadge.style.display = 'inline-block';
        } else {
            cartCountBadge.style.display = 'none';
        }
    } catch (error) {
        console.error('Error updating cart count:', error);
        document.getElementById('cartCount').style.display = 'none';
    }
}

// Update wishlist count
async function updateWishlistCount() {
    try {
        const token = localStorage.getItem('token');
        const wishlistBadge = document.getElementById('wishlistCount');
        
        if (!token || !wishlistBadge) return;

        const response = await API.get('/users/wishlist');
        const count = response.wishlist?.length || 0;
        
        if (count > 0) {
            wishlistBadge.textContent = count;
            wishlistBadge.style.display = 'inline-block';
        } else {
            wishlistBadge.style.display = 'none';
        }
    } catch (error) {
        console.error('Error updating wishlist count:', error);
    }
}

// Get current user from localStorage
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('user') || 'null') || {};
}
