// Authentication Handler

async function renderLoginPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="auth-page">
            <!-- Left Side - Brand -->
            <div class="auth-brand-section d-none d-lg-flex">
                <div class="auth-brand-content">
                    <div class="auth-brand-logo mb-4">
                        <i class="bi bi-shop" style="font-size: 4rem; color: white;"></i>
                    </div>
                    <h1 class="display-5 fw-bold text-white mb-3">Welcome Back to ShopHub</h1>
                    <p class="lead text-white-50 mb-4">Your trusted destination for quality products at great prices. Sign in to continue shopping.</p>
                    
                    <div class="auth-benefits">
                        <div class="benefit-item mb-3">
                            <i class="bi bi-check-circle-fill text-success"></i>
                            <span class="text-white ms-2">Fast & Secure Checkout</span>
                        </div>
                        <div class="benefit-item mb-3">
                            <i class="bi bi-check-circle-fill text-success"></i>
                            <span class="text-white ms-2">Track Your Orders</span>
                        </div>
                        <div class="benefit-item mb-3">
                            <i class="bi bi-check-circle-fill text-success"></i>
                            <span class="text-white ms-2">Personalized Recommendations</span>
                        </div>
                        <div class="benefit-item">
                            <i class="bi bi-check-circle-fill text-success"></i>
                            <span class="text-white ms-2">Exclusive Member Offers</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Side - Form -->
            <div class="auth-form-section">
                <div class="auth-form-wrapper">
                    <div class="auth-form-header mb-4">
                        <h2 class="h3 fw-bold mb-2">Sign In</h2>
                        <p class="text-muted">Enter your credentials to access your account</p>
                    </div>

                    <form id="loginForm" class="auth-form">
                        <div class="form-group mb-3">
                            <label for="loginEmail" class="form-label fw-500">Email Address</label>
                            <div class="input-group input-group-lg">
                                <span class="input-group-text bg-light border-0">
                                    <i class="bi bi-envelope text-primary"></i>
                                </span>
                                <input 
                                    type="email" 
                                    class="form-control border-start-0" 
                                    id="loginEmail" 
                                    placeholder="your@email.com"
                                    required>
                            </div>
                            <small class="text-muted d-block mt-2">We'll never share your email with anyone.</small>
                        </div>

                        <div class="form-group mb-3">
                            <label for="loginPassword" class="form-label fw-500">Password</label>
                            <div class="input-group input-group-lg position-relative">
                                <span class="input-group-text bg-light border-0">
                                    <i class="bi bi-lock text-primary"></i>
                                </span>
                                <input 
                                    type="password" 
                                    class="form-control border-start-0" 
                                    id="loginPassword" 
                                    placeholder="Enter your password"
                                    required>
                                <button type="button" class="btn btn-light border-0" id="togglePassword">
                                    <i class="bi bi-eye" id="eyeIcon"></i>
                                </button>
                            </div>
                        </div>

                        <div class="d-flex justify-content-between align-items-center mb-4">
                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" id="rememberMe">
                                <label class="form-check-label" for="rememberMe">
                                    Remember me
                                </label>
                            </div>
                            <a href="#" class="text-primary small text-decoration-none">Forgot password?</a>
                        </div>

                        <button type="submit" class="btn btn-primary btn-lg w-100 fw-bold mb-3">
                            <span id="btnText">Sign In</span>
                            <span id="btnSpinner" class="spinner-border spinner-border-sm ms-2" style="display:none;"></span>
                        </button>
                    </form>

                    <div class="divider my-4">
                        <span class="text-muted">or continue with</span>
                    </div>

                    <div class="social-login mb-4">
                        <button type="button" class="btn btn-outline-secondary btn-lg w-100 mb-2">
                            <i class="bi bi-google"></i> Google
                        </button>
                        <button type="button" class="btn btn-outline-secondary btn-lg w-100">
                            <i class="bi bi-facebook"></i> Facebook
                        </button>
                    </div>

                    <div class="auth-footer text-center">
                        <p class="text-muted">
                            Don't have an account? 
                            <a href="#/register" class="text-primary fw-bold text-decoration-none">Create one now</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Toggle password visibility
    document.getElementById('togglePassword')?.addEventListener('click', function() {
        const input = document.getElementById('loginPassword');
        const icon = document.getElementById('eyeIcon');
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('bi-eye');
            icon.classList.add('bi-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('bi-eye-slash');
            icon.classList.add('bi-eye');
        }
    });

    document.getElementById('loginForm').addEventListener('submit', handleLogin);
}

async function renderRegisterPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="auth-page">
            <!-- Left Side - Brand -->
            <div class="auth-brand-section d-none d-lg-flex">
                <div class="auth-brand-content">
                    <div class="auth-brand-logo mb-4">
                        <i class="bi bi-shop" style="font-size: 4rem; color: white;"></i>
                    </div>
                    <h1 class="display-5 fw-bold text-white mb-3">Join ShopHub Today</h1>
                    <p class="lead text-white-50 mb-4">Create an account to access exclusive deals, track orders, and enjoy a personalized shopping experience.</p>
                    
                    <div class="auth-benefits">
                        <div class="benefit-item mb-3">
                            <i class="bi bi-gift text-warning"></i>
                            <span class="text-white ms-2">Welcome Bonus on First Order</span>
                        </div>
                        <div class="benefit-item mb-3">
                            <i class="bi bi-lightning text-warning"></i>
                            <span class="text-white ms-2">Fast Checkout & Delivery</span>
                        </div>
                        <div class="benefit-item mb-3">
                            <i class="bi bi-shield-check text-warning"></i>
                            <span class="text-white ms-2">Secure & Protected</span>
                        </div>
                        <div class="benefit-item">
                            <i class="bi bi-star text-warning"></i>
                            <span class="text-white ms-2">Rewards & Loyalty Program</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Side - Form -->
            <div class="auth-form-section">
                <div class="auth-form-wrapper">
                    <div class="auth-form-header mb-4">
                        <h2 class="h3 fw-bold mb-2">Create Account</h2>
                        <p class="text-muted">Join millions of happy shoppers on ShopHub</p>
                    </div>

                    <form id="registerForm" class="auth-form">
                        <div class="form-group mb-3">
                            <label for="fullName" class="form-label fw-500">Full Name</label>
                            <div class="input-group input-group-lg">
                                <span class="input-group-text bg-light border-0">
                                    <i class="bi bi-person text-primary"></i>
                                </span>
                                <input 
                                    type="text" 
                                    class="form-control border-start-0" 
                                    id="fullName" 
                                    placeholder="John Doe"
                                    required>
                            </div>
                        </div>

                        <div class="form-group mb-3">
                            <label for="registerEmail" class="form-label fw-500">Email Address</label>
                            <div class="input-group input-group-lg">
                                <span class="input-group-text bg-light border-0">
                                    <i class="bi bi-envelope text-primary"></i>
                                </span>
                                <input 
                                    type="email" 
                                    class="form-control border-start-0" 
                                    id="registerEmail" 
                                    placeholder="your@email.com"
                                    required>
                            </div>
                            <small class="text-muted d-block mt-2">We'll send a confirmation link to your email.</small>
                        </div>

                        <div class="form-group mb-3">
                            <label for="registerPassword" class="form-label fw-500">
                                Password 
                                <span id="passwordStrength" class="badge bg-secondary float-end">Weak</span>
                            </label>
                            <div class="input-group input-group-lg position-relative">
                                <span class="input-group-text bg-light border-0">
                                    <i class="bi bi-lock text-primary"></i>
                                </span>
                                <input 
                                    type="password" 
                                    class="form-control border-start-0" 
                                    id="registerPassword" 
                                    placeholder="Min. 8 characters"
                                    required
                                    minlength="8">
                                <button type="button" class="btn btn-light border-0" id="toggleRegPassword">
                                    <i class="bi bi-eye" id="eyeIconReg"></i>
                                </button>
                            </div>
                            <div id="passwordRequirements" class="small text-muted mt-2">
                                <div id="pwdLength" class="mb-1"><i class="bi bi-dash"></i> At least 8 characters</div>
                                <div id="pwdNumber" class="mb-1"><i class="bi bi-dash"></i> At least 1 number</div>
                                <div id="pwdUppercase" class="mb-1"><i class="bi bi-dash"></i> At least 1 uppercase letter</div>
                            </div>
                        </div>

                        <div class="form-group mb-4">
                            <label for="confirmPassword" class="form-label fw-500">Confirm Password</label>
                            <div class="input-group input-group-lg">
                                <span class="input-group-text bg-light border-0">
                                    <i class="bi bi-lock text-primary"></i>
                                </span>
                                <input 
                                    type="password" 
                                    class="form-control border-start-0" 
                                    id="confirmPassword" 
                                    placeholder="Re-enter password"
                                    required>
                            </div>
                            <small id="passwordMatch" class="text-danger d-block mt-2" style="display:none;">Passwords do not match</small>
                        </div>

                        <div class="form-check mb-4">
                            <input class="form-check-input" type="checkbox" id="agreeTerms" required>
                            <label class="form-check-label" for="agreeTerms">
                                I agree to the <a href="#" class="text-primary text-decoration-none">Terms of Service</a> and <a href="#" class="text-primary text-decoration-none">Privacy Policy</a>
                            </label>
                        </div>

                        <button type="submit" class="btn btn-primary btn-lg w-100 fw-bold mb-3">
                            <span id="btnTextReg">Create Account</span>
                            <span id="btnSpinnerReg" class="spinner-border spinner-border-sm ms-2" style="display:none;"></span>
                        </button>
                    </form>

                    <div class="divider my-4">
                        <span class="text-muted">or sign up with</span>
                    </div>

                    <div class="social-login mb-4">
                        <button type="button" class="btn btn-outline-secondary btn-lg w-100 mb-2">
                            <i class="bi bi-google"></i> Google
                        </button>
                        <button type="button" class="btn btn-outline-secondary btn-lg w-100">
                            <i class="bi bi-facebook"></i> Facebook
                        </button>
                    </div>

                    <div class="auth-footer text-center">
                        <p class="text-muted">
                            Already have an account? 
                            <a href="#/login" class="text-primary fw-bold text-decoration-none">Sign in here</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Toggle password visibility
    document.getElementById('toggleRegPassword')?.addEventListener('click', function() {
        const input = document.getElementById('registerPassword');
        const icon = document.getElementById('eyeIconReg');
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('bi-eye');
            icon.classList.add('bi-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('bi-eye-slash');
            icon.classList.add('bi-eye');
        }
    });

    // Password strength checker
    const passwordInput = document.getElementById('registerPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    
    passwordInput?.addEventListener('input', function() {
        const password = this.value;
        const strengthBadge = document.getElementById('passwordStrength');
        let strength = 0;

        if (password.length >= 8) {
            document.getElementById('pwdLength').innerHTML = '<i class="bi bi-check-circle-fill text-success"></i> At least 8 characters';
            strength++;
        } else {
            document.getElementById('pwdLength').innerHTML = '<i class="bi bi-dash"></i> At least 8 characters';
        }

        if (/\d/.test(password)) {
            document.getElementById('pwdNumber').innerHTML = '<i class="bi bi-check-circle-fill text-success"></i> At least 1 number';
            strength++;
        } else {
            document.getElementById('pwdNumber').innerHTML = '<i class="bi bi-dash"></i> At least 1 number';
        }

        if (/[A-Z]/.test(password)) {
            document.getElementById('pwdUppercase').innerHTML = '<i class="bi bi-check-circle-fill text-success"></i> At least 1 uppercase letter';
            strength++;
        } else {
            document.getElementById('pwdUppercase').innerHTML = '<i class="bi bi-dash"></i> At least 1 uppercase letter';
        }

        if (strength === 1) {
            strengthBadge.textContent = 'Weak';
            strengthBadge.className = 'badge bg-danger float-end';
        } else if (strength === 2) {
            strengthBadge.textContent = 'Medium';
            strengthBadge.className = 'badge bg-warning float-end';
        } else if (strength === 3) {
            strengthBadge.textContent = 'Strong';
            strengthBadge.className = 'badge bg-success float-end';
        } else {
            strengthBadge.textContent = 'Weak';
            strengthBadge.className = 'badge bg-secondary float-end';
        }

        // Check if passwords match
        if (confirmPasswordInput.value && password !== confirmPasswordInput.value) {
            document.getElementById('passwordMatch').style.display = 'block';
        } else {
            document.getElementById('passwordMatch').style.display = 'none';
        }
    });

    confirmPasswordInput?.addEventListener('input', function() {
        const password = document.getElementById('registerPassword').value;
        if (password && this.value !== password) {
            document.getElementById('passwordMatch').style.display = 'block';
        } else {
            document.getElementById('passwordMatch').style.display = 'none';
        }
    });

    document.getElementById('registerForm').addEventListener('submit', handleRegister);
}

async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const btnText = document.getElementById('btnText');
    const btnSpinner = document.getElementById('btnSpinner');
    const submitBtn = document.querySelector('#loginForm button[type="submit"]');
    
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnSpinner.style.display = 'inline-block';

    try {
        const response = await API.post('/auth/login', { email, password });

        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        updateAuthUI();
        updateCartCount();
        showAlert('Login successful! Redirecting...', 'success', 2000);

        setTimeout(() => {
            window.location.hash = '/';
        }, 1500);
    } catch (error) {
        showAlert(error.message || 'Login failed. Please try again.', 'danger');
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnSpinner.style.display = 'none';
    }
}

async function handleRegister(e) {
    e.preventDefault();

    const name = document.getElementById('fullName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;

    if (!agreeTerms) {
        showAlert('Please agree to the Terms of Service and Privacy Policy', 'warning');
        return;
    }

    if (password !== confirmPassword) {
        showAlert('Passwords do not match', 'danger');
        return;
    }

    if (password.length < 8) {
        showAlert('Password must be at least 8 characters long', 'danger');
        return;
    }

    const btnText = document.getElementById('btnTextReg');
    const btnSpinner = document.getElementById('btnSpinnerReg');
    const submitBtn = document.querySelector('#registerForm button[type="submit"]');
    
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnSpinner.style.display = 'inline-block';

    try {
        const response = await API.post('/auth/register', {
            name,
            email,
            password,
            confirmPassword
        });

        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        updateAuthUI();
        updateCartCount();
        showAlert('Account created successfully! Redirecting...', 'success', 2000);

        setTimeout(() => {
            window.location.hash = '/';
        }, 1500);
    } catch (error) {
        showAlert(error.message || 'Registration failed. Please try again.', 'danger');
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnSpinner.style.display = 'none';
    }
}

// Check if user is logged in
function isLoggedIn() {
    return !!localStorage.getItem('token');
}

// Get current user
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('user') || '{}');
}
