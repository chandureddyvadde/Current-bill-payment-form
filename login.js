// Government Electrical Department - Login Page JavaScript
// Enhanced login functionality with modern validation and animations

document.addEventListener('DOMContentLoaded', function() {
    // Initialize login form functionality
    initLoginForm();
    
    // Add smooth animations
    addLoginAnimations();
});

function initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    // Real-time email validation
    emailInput.addEventListener('blur', function() {
        validateEmailField(this);
    });
    
    // Real-time password validation
    passwordInput.addEventListener('input', function() {
        validatePasswordField(this);
    });
    
    // Form submission
    loginForm.addEventListener('submit', handleLoginSubmit);
}

function validateEmailField(field) {
    const email = field.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        showFieldError(field, 'Email is required');
        return false;
    } else if (!emailRegex.test(email)) {
        showFieldError(field, 'Please enter a valid email address');
        return false;
    } else {
        showFieldSuccess(field);
        return true;
    }
}

function validatePasswordField(field) {
    const password = field.value;
    
    if (!password) {
        showFieldError(field, 'Password is required');
        return false;
    } else if (password.length < 6) {
        showFieldError(field, 'Password must be at least 6 characters');
        return false;
    } else {
        showFieldSuccess(field);
        return true;
    }
}

function showFieldError(field, message) {
    // Remove existing error/success states
    field.classList.remove('is-valid');
    field.classList.add('is-invalid');
    
    // Show error message
    let errorDiv = field.parentNode.querySelector('.invalid-feedback');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'invalid-feedback';
        field.parentNode.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
}

function showFieldSuccess(field) {
    // Remove existing error states
    field.classList.remove('is-invalid');
    field.classList.add('is-valid');
    
    // Remove error message
    const errorDiv = field.parentNode.querySelector('.invalid-feedback');
    if (errorDiv) {
        errorDiv.remove();
    }
}

async function handleLoginSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validate all fields
    const isEmailValid = validateEmailField(document.getElementById('email'));
    const isPasswordValid = validatePasswordField(document.getElementById('password'));
    
    if (!isEmailValid || !isPasswordValid) {
        showNotification('Please correct the errors before submitting', 'warning');
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
    submitBtn.disabled = true;
    
    try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Check credentials (demo mode)
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Store user session
            if (rememberMe) {
                localStorage.setItem('currentUser', JSON.stringify(user));
            } else {
                sessionStorage.setItem('currentUser', JSON.stringify(user));
            }
            
            // Store login timestamp
            sessionStorage.setItem('loginTime', new Date().toISOString());
            
            showNotification('Login successful! Redirecting...', 'success');
            
            // Redirect after short delay
            setTimeout(() => {
                window.location.href = 'bill-payment.html';
            }, 1000);
            
        } else {
            // Check if it's a demo login
            if (email === 'demo@electricdept.gov.in' && password === 'demo123') {
                const demoUser = {
                    fullName: 'Demo User',
                    email: 'demo@electricdept.gov.in',
                    mobile: '9876543210',
                    address: 'Demo Address, Demo City'
                };
                
                if (rememberMe) {
                    localStorage.setItem('currentUser', JSON.stringify(demoUser));
                } else {
                    sessionStorage.setItem('currentUser', JSON.stringify(demoUser));
                }
                
                sessionStorage.setItem('loginTime', new Date().toISOString());
                
                showNotification('Demo login successful! Redirecting...', 'success');
                
                setTimeout(() => {
                    window.location.href = 'bill-payment.html';
                }, 1000);
                
            } else {
                showNotification('Invalid email or password', 'danger');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        }
        
    } catch (error) {
        showNotification('Login failed. Please try again.', 'danger');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

function showNotification(message, type = 'info') {
    // Use utility function if available, otherwise create basic notification
    if (window.GovElectricUtils && window.GovElectricUtils.Utils) {
        window.GovElectricUtils.Utils.showNotification(message, type);
    } else {
        // Fallback notification
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
}

function addLoginAnimations() {
    // Add entrance animations to form elements
    const formElements = document.querySelectorAll('.form-control, .btn');
    formElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100 + (index * 100));
    });
    
    // Add hover effects to cards
    const cards = document.querySelectorAll('.dashboard-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Add demo account info
function showDemoInfo() {
    const demoInfo = document.createElement('div');
    demoInfo.className = 'alert alert-info alert-dismissible fade show mt-3';
    demoInfo.innerHTML = `
        <strong><i class="fas fa-info-circle"></i> Demo Account:</strong>
        <br>Email: demo@electricdept.gov.in
        <br>Password: demo123
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const form = document.getElementById('loginForm');
    form.parentNode.insertBefore(demoInfo, form.nextSibling);
}

// Show demo info after page load
setTimeout(showDemoInfo, 2000); 