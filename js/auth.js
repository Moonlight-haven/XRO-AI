document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const passwordInput = document.getElementById('signup-password');
    const strengthFill = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.strength-text');
    const googleLoginBtn = document.getElementById('google-login');
    const googleSignupBtn = document.getElementById('google-signup');
    const successModal = document.getElementById('success-modal');
    const confirmUseCaseBtn = document.getElementById('confirm-use-case');
    const modalClose = document.querySelector('.modal-close');

    // Switch between login and signup tabs
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tab = this.dataset.tab;
            
            // Update active tab
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show appropriate form
            if (tab === 'login') {
                loginForm.classList.remove('hidden');
                signupForm.classList.add('hidden');
            } else {
                loginForm.classList.add('hidden');
                signupForm.classList.remove('hidden');
            }
        });
    });

    // Password strength indicator
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strength = calculatePasswordStrength(password);
        
        // Update strength bar and text
        strengthFill.style.width = strength.percentage + '%';
        strengthFill.style.backgroundColor = strength.color;
        strengthText.textContent = strength.text;
    });

    // Calculate password strength
    function calculatePasswordStrength(password) {
        let strength = 0;
        let feedback = '';
        let color = '#ef4444'; // Red
        
        // Length check
        if (password.length > 5) strength += 20;
        if (password.length > 8) strength += 20;
        
        // Character variety checks
        if (/[A-Z]/.test(password)) strength += 20;
        if (/[0-9]/.test(password)) strength += 20;
        if (/[^A-Za-z0-9]/.test(password)) strength += 20;
        
        // Cap at 100
        strength = Math.min(strength, 100);
        
        // Set feedback and color based on strength
        if (strength < 40) {
            feedback = 'Weak';
            color = '#ef4444';
        } else if (strength < 70) {
            feedback = 'Medium';
            color = '#f59e0b';
        } else {
            feedback = 'Strong';
            color = '#10a37f';
        }
        
        return {
            percentage: strength,
            text: feedback,
            color: color
        };
    }

    // Form validation and submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Simple validation
        if (!email || !password) {
            showError('Please fill in all fields');
            return;
        }
        
        // Simulate login process
        simulateAuthProcess('Logging in...', function() {
            // Store auth status and redirect
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userEmail', email);
            window.location.href = 'dashboard.html';
        });
    });

    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const termsAgreed = document.getElementById('terms-agree').checked;
        
        // Validation
        if (!name || !email || !password || !confirmPassword) {
            showError('Please fill in all fields');
            return;
        }
        
        if (password !== confirmPassword) {
            showError('Passwords do not match');
            return;
        }
        
        if (!termsAgreed) {
            showError('Please agree to the terms and conditions');
            return;
        }
        
        // Simulate signup process
        simulateAuthProcess('Creating account...', function() {
            // Store user data
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userName', name);
            localStorage.setItem('userEmail', email);
            
            // Show success modal
            successModal.classList.add('active');
        });
    });

    // Google authentication
    googleLoginBtn.addEventListener('click', function() {
        simulateAuthProcess('Redirecting to Google...', function() {
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userEmail', 'user@gmail.com');
            window.location.href = 'dashboard.html';
        });
    });

    googleSignupBtn.addEventListener('click', function() {
        simulateAuthProcess('Redirecting to Google...', function() {
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userName', 'Google User');
            localStorage.setItem('userEmail', 'user@gmail.com');
            successModal.classList.add('active');
        });
    });

    // Use case selection and redirection
    confirmUseCaseBtn.addEventListener('click', function() {
        const selectedOption = document.querySelector('.use-case-option:hover');
        if (selectedOption) {
            localStorage.setItem('userUseCase', selectedOption.querySelector('span').textContent);
        }
        window.location.href = 'dashboard.html';
    });

    // Close modal
    modalClose.addEventListener('click', function() {
        successModal.classList.remove('active');
    });

    // Close modal when clicking outside
    successModal.addEventListener('click', function(e) {
        if (e.target === successModal) {
            successModal.classList.remove('active');
        }
    });

    // Simulate authentication process
    function simulateAuthProcess(message, callback) {
        // Show loading state
        const submitBtn = document.querySelector('.auth-btn:not([type="button"])');
        const originalText = submitBtn.textContent;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + message;
        submitBtn.disabled = true;
        
        // Simulate API call delay
        setTimeout(() => {
            callback();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    }

    // Show error message
    function showError(message) {
        // Remove existing error if any
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Create error element
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        errorElement.style.color = '#ef4444';
        errorElement.style.fontSize = '14px';
        errorElement.style.marginTop = '8px';
        errorElement.style.textAlign = 'center';
        
        // Insert after the submit button
        const submitButton = document.querySelector('.auth-btn');
        submitButton.parentNode.insertBefore(errorElement, submitButton.nextSibling);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (errorElement.parentNode) {
                errorElement.parentNode.removeChild(errorElement);
            }
        }, 5000);
    }

    // Check if user is already authenticated
    if (localStorage.getItem('isAuthenticated') === 'true' && window.location.pathname.endsWith('login.html')) {
        window.location.href = 'dashboard.html';
    }
});