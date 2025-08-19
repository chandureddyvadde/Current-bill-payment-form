// Government Electrical Department - Registration Page JavaScript
// Enhanced registration functionality with modern validation and animations

document.addEventListener('DOMContentLoaded', function() {
    // Initialize registration form functionality
    initRegistrationForm();
    
    // Add smooth animations
    addRegistrationAnimations();
    
    // Initialize password strength indicator
    initPasswordStrength();
});

function initRegistrationForm() {
    const registerForm = document.getElementById('registerForm');
    
    // Add real-time validation for all fields
    addFieldValidations();
    
    // Form submission
    registerForm.addEventListener('submit', handleRegistrationSubmit);
}

function addFieldValidations() {
    // Full Name validation
    const fullNameInput = document.getElementById('fullName');
    fullNameInput.addEventListener('blur', function() {
        validateFullName(this);
    });
    
    // Email validation
    const emailInput = document.getElementById('email');
    emailInput.addEventListener('blur', function() {
        validateEmail(this);
    });
    
    // Mobile validation
    const mobileInput = document.getElementById('mobile');
    mobileInput.addEventListener('blur', function() {
        validateMobile(this);
    });
    
    // Address validation
    const addressInputs = ['houseNo', 'street', 'city', 'state', 'pincode'];
    addressInputs.forEach(fieldId => {
        const input = document.getElementById(fieldId);
        if (input) {
            input.addEventListener('blur', function() {
                validateRequiredField(this, 'This field is required');
            });
        }
    });
    
    // Password validation
    const passwordInput = document.getElementById('password');
    passwordInput.addEventListener('input', function() {
        validatePassword(this);
        updatePasswordStrength(this.value);
    });
    
    // Confirm password validation
    const confirmPasswordInput = document.getElementById('confirmPassword');
    confirmPasswordInput.addEventListener('blur', function() {
        validateConfirmPassword(this);
    });
}

function validateFullName(field) {
    const value = field.value.trim();
    
    if (!value) {
        showFieldError(field, 'Full name is required');
        return false;
    } else if (value.length < 2) {
        showFieldError(field, 'Full name must be at least 2 characters');
        return false;
    } else if (!/^[a-zA-Z\s]+$/.test(value)) {
        showFieldError(field, 'Full name can only contain letters and spaces');
        return false;
    } else {
        showFieldSuccess(field);
        return true;
    }
}

function validateEmail(field) {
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

function validateMobile(field) {
    const mobile = field.value.trim();
    const mobileRegex = /^[6-9]\d{9}$/;
    
    if (!mobile) {
        showFieldError(field, 'Mobile number is required');
        return false;
    } else if (!mobileRegex.test(mobile)) {
        showFieldError(field, 'Please enter a valid 10-digit mobile number starting with 6-9');
        return false;
    } else {
        showFieldSuccess(field);
        return true;
    }
}

function validatePassword(field) {
    const password = field.value;
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    if (!password) {
        showFieldError(field, 'Password is required');
        return false;
    } else if (password.length < minLength) {
        showFieldError(field, `Password must be at least ${minLength} characters`);
        return false;
    } else if (!hasUpperCase || !hasLowerCase || !hasNumbers || !hasSpecialChar) {
        showFieldError(field, 'Password must contain uppercase, lowercase, number & special character');
        return false;
    } else {
        showFieldSuccess(field);
        return true;
    }
}

function validateConfirmPassword(field) {
    const password = document.getElementById('password').value;
    const confirmPassword = field.value;
    
    if (!confirmPassword) {
        showFieldError(field, 'Please confirm your password');
        return false;
    } else if (password !== confirmPassword) {
        showFieldError(field, 'Passwords do not match');
        return false;
    } else {
        showFieldSuccess(field);
        return true;
    }
}

function validateRequiredField(field, message) {
    const value = field.value.trim();
    
    if (!value) {
        showFieldError(field, message);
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

function initPasswordStrength() {
    // Create password strength indicator
    const passwordField = document.getElementById('password');
    const strengthIndicator = document.createElement('div');
    strengthIndicator.className = 'password-strength mt-2';
    strengthIndicator.innerHTML = `
        <div class="progress" style="height: 5px;">
            <div class="progress-bar" role="progressbar" style="width: 0%"></div>
        </div>
        <small class="text-muted mt-1 d-block">Password strength: <span class="strength-text">Weak</span></small>
    `;
    
    passwordField.parentNode.appendChild(strengthIndicator);
}

function updatePasswordStrength(password) {
    const strengthIndicator = document.querySelector('.password-strength');
    if (!strengthIndicator) return;
    
    const progressBar = strengthIndicator.querySelector('.progress-bar');
    const strengthText = strengthIndicator.querySelector('.strength-text');
    
    let strength = 0;
    let strengthLabel = 'Weak';
    let strengthClass = 'bg-danger';
    
    // Calculate strength
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    
    // Cap at 100%
    strength = Math.min(strength, 100);
    
    // Set strength label and color
    if (strength >= 80) {
        strengthLabel = 'Strong';
        strengthClass = 'bg-success';
    } else if (strength >= 60) {
        strengthLabel = 'Good';
        strengthClass = 'bg-warning';
    } else if (strength >= 40) {
        strengthLabel = 'Fair';
        strengthClass = 'bg-info';
    } else {
        strengthLabel = 'Weak';
        strengthClass = 'bg-danger';
    }
    
    // Update UI
    progressBar.style.width = strength + '%';
    progressBar.className = `progress-bar ${strengthClass}`;
    strengthText.textContent = strengthLabel;
}

async function handleRegistrationSubmit(e) {
    e.preventDefault();
    
    // Validate all fields
    const validations = [
        validateFullName(document.getElementById('fullName')),
        validateEmail(document.getElementById('email')),
        validateMobile(document.getElementById('mobile')),
        validatePassword(document.getElementById('password')),
        validateConfirmPassword(document.getElementById('confirmPassword'))
    ];
    
    // Check required address fields
    const addressFields = ['houseNo', 'street', 'city', 'state', 'pincode'];
    addressFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            validations.push(validateRequiredField(field, 'This field is required'));
        }
    });
    
    // Check terms acceptance
    const termsCheckbox = document.getElementById('agreeTerms');
    if (!termsCheckbox.checked) {
        showNotification('Please accept the terms and conditions', 'warning');
        return;
    }
    
    if (validations.some(valid => !valid)) {
        showNotification('Please correct all errors before submitting', 'warning');
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
    submitBtn.disabled = true;
    
    try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Collect form data
        const formData = {
            fullName: document.getElementById('fullName').value.trim(),
            email: document.getElementById('email').value.trim(),
            mobile: document.getElementById('mobile').value.trim(),
            alternateMobile: document.getElementById('alternateMobile')?.value.trim() || '',
            houseNo: document.getElementById('houseNo').value.trim(),
            street: document.getElementById('street').value.trim(),
            city: document.getElementById('city').value.trim(),
            state: document.getElementById('state').value,
            pincode: document.getElementById('pincode').value.trim(),
            password: document.getElementById('password').value,
            registrationDate: new Date().toISOString()
        };
        
        // Check if email already exists
        const users = JSON.parse(localStorage.getItem('users')) || [];
        if (users.some(user => user.email === formData.email)) {
            showNotification('Email already registered. Please use a different email.', 'warning');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            return;
        }
        
        // Create new user (without password for security)
        const newUser = { ...formData };
        delete newUser.password; // Don't store password in user object
        
        // Add new user to users array
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Store password separately (in real app, this would be hashed)
        const userPasswords = JSON.parse(localStorage.getItem('userPasswords')) || {};
        userPasswords[formData.email] = formData.password;
        localStorage.setItem('userPasswords', JSON.stringify(userPasswords));
        
        showNotification('Account created successfully! Redirecting to login...', 'success');
        
        // Redirect after short delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        
    } catch (error) {
        showNotification('Registration failed. Please try again.', 'danger');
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

function addRegistrationAnimations() {
    // Add entrance animations to form sections
    const formSections = document.querySelectorAll('.row');
    formSections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateX(-30px)';
        
        setTimeout(() => {
            section.style.transition = 'all 0.8s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateX(0)';
        }, 200 + (index * 150));
    });
    
    // Add hover effects to form fields
    const formFields = document.querySelectorAll('.form-control');
    formFields.forEach(field => {
        field.addEventListener('focus', function() {
            this.parentNode.style.transform = 'scale(1.02)';
        });
        
        field.addEventListener('blur', function() {
            this.parentNode.style.transform = 'scale(1)';
        });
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