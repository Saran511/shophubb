// Cart Handler

async function renderCartPage() {
    const app = document.getElementById('app');
    app.innerHTML = '<div class="container my-5"><div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div></div></div>';

    try {
        const cartData = await API.get('/cart');
        const cart = cartData.cart;

        if (!cart.items || cart.items.length === 0) {
            app.innerHTML = `
                <div class="container my-5">
                    <div class="empty-state">
                        <i class="bi bi-bag"></i>
                        <h3>Your Cart is Empty</h3>
                        <p class="text-muted">Add some products to get started!</p>
                        <a href="#/products" class="btn btn-primary mt-3">Continue Shopping</a>
                    </div>
                </div>
            `;
            return;
        }

        let cartItemsHTML = '';
        for (const item of cart.items) {
            const product = item.product;
            cartItemsHTML += `
                <div class="cart-item d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center flex-grow-1">
                        <img src="${product.thumbnail || '/images/placeholder.jpg'}" alt="${product.name}" class="cart-item-image me-3">
                        <div>
                            <h6 class="mb-1">${product.name}</h6>
                            <small class="text-muted">SKU: ${product.sku}</small>
                        </div>
                    </div>
                    <div class="text-end">
                        <p class="mb-2">${formatCurrency(item.price)}</p>
                        <div class="input-group mb-2" style="width: 120px;">
                            <button class="btn btn-outline-secondary btn-sm" onclick="updateCartQty('${product._id}', ${item.quantity - 1})">-</button>
                            <input type="text" class="form-control form-control-sm text-center" value="${item.quantity}" readonly>
                            <button class="btn btn-outline-secondary btn-sm" onclick="updateCartQty('${product._id}', ${item.quantity + 1})">+</button>
                        </div>
                        <button class="btn btn-sm btn-danger" onclick="removeFromCart('${product._id}')">Remove</button>
                    </div>
                </div>
            `;
        }

        app.innerHTML = `
            <div class="container my-5">
                <h2 class="mb-4">Shopping Cart</h2>
                <div class="row">
                    <div class="col-lg-8">
                        <div class="cart-container">
                            ${cartItemsHTML}
                        </div>
                        <a href="#/products" class="btn btn-outline-primary mt-4">Continue Shopping</a>
                    </div>
                    <div class="col-lg-4">
                        <div class="cart-summary">
                            <h5 class="mb-3">Order Summary</h5>
                            <div class="summary-row">
                                <span>Subtotal:</span>
                                <span>${formatCurrency(cart.totalPrice)}</span>
                            </div>
                            <div class="summary-row">
                                <span>Tax (10%):</span>
                                <span>${formatCurrency(cart.taxAmount || 0)}</span>
                            </div>
                            <div class="summary-row">
                                <span>Shipping:</span>
                                <span>${formatCurrency(cart.shippingCost || 0)}</span>
                            </div>
                            ${cart.discount > 0 ? `
                                <div class="summary-row text-success">
                                    <span>Discount:</span>
                                    <span>-${formatCurrency(cart.discount)}</span>
                                </div>
                            ` : ''}
                            <div class="summary-row summary-total">
                                <span>Total:</span>
                                <span>${formatCurrency(cart.finalPrice || cart.totalPrice)}</span>
                            </div>

                            <div class="mt-4">
                                <div class="input-group mb-3">
                                    <input type="text" class="form-control" id="couponCode" placeholder="Enter coupon code">
                                    <button class="btn btn-outline-secondary" type="button" onclick="applyCoupon()">Apply</button>
                                </div>
                            </div>

                            <a href="#/checkout" class="btn btn-primary w-100">Proceed to Checkout</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        app.innerHTML = `
            <div class="container my-5">
                <div class="alert alert-danger">
                    <i class="bi bi-exclamation-triangle"></i> ${error.message}
                </div>
                <a href="#/" class="btn btn-primary">Go Home</a>
            </div>
        `;
    }
}

async function renderCheckoutPage() {
    const app = document.getElementById('app');

    try {
        const cartData = await API.get('/cart');
        const userData = await API.get('/auth/me');

        app.innerHTML = `
            <div class="container my-5">
                <h2 class="mb-4">Checkout</h2>
                <form id="checkoutForm" class="checkout-form">
                    <div class="row">
                        <div class="col-lg-8">
                            <!-- Shipping Address -->
                            <div class="form-section">
                                <h4><i class="bi bi-geo-alt"></i> Shipping Address</h4>
                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Full Name</label>
                                        <input type="text" class="form-control" name="shippingAddress.fullName" required value="${userData.user.name || ''}">
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Phone</label>
                                        <input type="tel" class="form-control" name="shippingAddress.phone" required value="${userData.user.phone || ''}">
                                    </div>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Street Address</label>
                                    <input type="text" class="form-control" name="shippingAddress.street" required value="${userData.user.address?.street || ''}">
                                </div>
                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">City</label>
                                        <input type="text" class="form-control" name="shippingAddress.city" required value="${userData.user.address?.city || ''}">
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">State/Province</label>
                                        <input type="text" class="form-control" name="shippingAddress.state" required value="${userData.user.address?.state || ''}">
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">ZIP/Postal Code</label>
                                        <input type="text" class="form-control" name="shippingAddress.zipCode" required value="${userData.user.address?.zipCode || ''}">
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Country</label>
                                        <input type="text" class="form-control" name="shippingAddress.country" required value="${userData.user.address?.country || ''}">
                                    </div>
                                </div>
                            </div>

                            <!-- Payment Method -->
                            <div class="form-section">
                                <h4><i class="bi bi-credit-card"></i> Payment Method</h4>
                                <div class="form-check">
                                    <input class="form-check-input" type="radio" name="paymentMethod" id="paymentCard" value="credit-card" checked>
                                    <label class="form-check-label" for="paymentCard">Credit/Debit Card</label>
                                </div>
                                <div class="form-check">
                                    <input class="form-check-input" type="radio" name="paymentMethod" id="paymentPaypal" value="paypal">
                                    <label class="form-check-label" for="paymentPaypal">PayPal</label>
                                </div>
                            </div>

                            <button type="submit" class="btn btn-primary btn-lg w-100">Place Order</button>
                        </div>

                        <div class="col-lg-4">
                            <div class="cart-summary">
                                <h5 class="mb-3">Order Summary</h5>
                                ${cartData.cart.items.map(item => `
                                    <div class="summary-row">
                                        <span>${item.product.name} x${item.quantity}</span>
                                        <span>${formatCurrency(item.price * item.quantity)}</span>
                                    </div>
                                `).join('')}
                                <hr>
                                <div class="summary-row">
                                    <span>Subtotal:</span>
                                    <span>${formatCurrency(cartData.cart.totalPrice)}</span>
                                </div>
                                <div class="summary-row">
                                    <span>Tax:</span>
                                    <span>${formatCurrency(cartData.cart.taxAmount || 0)}</span>
                                </div>
                                <div class="summary-row">
                                    <span>Shipping:</span>
                                    <span>${formatCurrency(cartData.cart.shippingCost || 0)}</span>
                                </div>
                                ${cartData.cart.discount > 0 ? `
                                    <div class="summary-row text-success">
                                        <span>Discount:</span>
                                        <span>-${formatCurrency(cartData.cart.discount)}</span>
                                    </div>
                                ` : ''}
                                <div class="summary-row summary-total mt-3">
                                    <span>Total:</span>
                                    <span>${formatCurrency(cartData.cart.finalPrice || cartData.cart.totalPrice)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        `;

        document.getElementById('checkoutForm').addEventListener('submit', handleCheckout);
    } catch (error) {
        app.innerHTML = `
            <div class="container my-5">
                <div class="alert alert-danger">${error.message}</div>
            </div>
        `;
    }
}

async function updateCartQty(productId, newQty) {
    if (newQty < 1) {
        removeFromCart(productId);
        return;
    }

    try {
        await API.put(`/cart/update/${productId}`, { quantity: newQty });
        updateCartCount();
        renderCartPage();
        showAlert('Cart updated', 'success', 2000);
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

async function removeFromCart(productId) {
    try {
        await API.delete(`/cart/remove/${productId}`);
        updateCartCount();
        renderCartPage();
        showAlert('Item removed from cart', 'success', 2000);
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

async function applyCoupon() {
    const couponCode = document.getElementById('couponCode').value;

    if (!couponCode) {
        showAlert('Please enter a coupon code', 'warning');
        return;
    }

    try {
        const response = await API.post('/cart/apply-coupon', { couponCode });
        showAlert(`Coupon applied! You saved ${formatCurrency(response.discount)}`, 'success');
        renderCartPage();
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

async function handleCheckout(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const shippingAddress = {
        fullName: formData.get('shippingAddress.fullName'),
        street: formData.get('shippingAddress.street'),
        city: formData.get('shippingAddress.city'),
        state: formData.get('shippingAddress.state'),
        zipCode: formData.get('shippingAddress.zipCode'),
        country: formData.get('shippingAddress.country'),
        phone: formData.get('shippingAddress.phone')
    };

    const paymentMethod = formData.get('paymentMethod');

    try {
        const response = await API.post('/orders', {
            shippingAddress,
            billingAddress: shippingAddress,
            paymentMethod
        });

        updateCartCount();
        showAlert('Order placed successfully!', 'success');

        setTimeout(() => {
            window.location.hash = `/order-detail?id=${response.order._id}`;
        }, 1500);
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

async function addToCart(productId, quantity = 1, goToCart = true) {
    if (!isLoggedIn()) {
        showAlert('Please login to add items to cart', 'warning');
        window.location.hash = '/login';
        return;
    }

    try {
        await API.post('/cart/add', { productId, quantity });
        updateCartCount();
        showAlert('Product added to cart!', 'success', 1200);

        // Navigate to the cart page immediately if goToCart is true
        if (goToCart) {
            window.location.hash = '/cart';
        }
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}
