// Government Electrical Department - Main JavaScript File
// Common functionality and utilities for the website

// Global configuration
const CONFIG = {
    siteName: 'Government Electrical Department',
    supportEmail: 'support@electricdept.gov.in',
    helpline: '1800-XXX-XXXX',
    version: '1.0.0'
};

// Utility functions
const Utils = {
    // Format currency
    formatCurrency: (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(amount);
    },

    // Format date
    formatDate: (date) => {
        return new Intl.DateTimeFormat('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(new Date(date));
    },

    // Generate random ID
    generateId: (prefix = '') => {
        const timestamp = Date.now().toString(36);
        const randomStr = Math.random().toString(36).substr(2, 5);
        return `${prefix}${timestamp}${randomStr}`.toUpperCase();
    },

    // Validate email
    validateEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    // Validate mobile number
    validateMobile: (mobile) => {
        const mobileRegex = /^[6-9]\d{9}$/;
        return mobileRegex.test(mobile);
    },

    // Show notification
    showNotification: (message, type = 'info') => {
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
};

// Form validation
const FormValidator = {
    // Validate required fields
    validateRequired: (fields) => {
        let isValid = true;
        fields.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('is-invalid');
                isValid = false;
            } else {
                field.classList.remove('is-invalid');
            }
        });
        return isValid;
    },

    // Validate password strength
    validatePassword: (password) => {
        const minLength = 8;
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumbers = /\d/.test(password);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
        
        return {
            isValid: password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar,
            minLength: password.length >= minLength,
            hasUpperCase,
            hasLowerCase,
            hasNumbers,
            hasSpecialChar
        };
    },

    // Show password strength indicator
    showPasswordStrength: (password, strengthElement) => {
        const strength = FormValidator.validatePassword(password);
        let strengthText = '';
        let strengthClass = '';
        
        if (strength.isValid) {
            strengthText = 'Strong Password';
            strengthClass = 'text-success';
        } else if (password.length >= 6) {
            strengthText = 'Moderate Password';
            strengthClass = 'text-warning';
        } else {
            strengthText = 'Weak Password';
            strengthClass = 'text-danger';
        }
        
        strengthElement.textContent = strengthText;
        strengthElement.className = strengthClass;
    }
};

// Payment utilities
const PaymentUtils = {
    // Format card number
    formatCardNumber: (input) => {
        let value = input.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || '';
        input.value = formattedValue;
    },

    // Format expiry date
    formatExpiryDate: (input) => {
        let value = input.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        input.value = value;
    },

    // Validate card number (Luhn algorithm)
    validateCardNumber: (cardNumber) => {
        const cleanNumber = cardNumber.replace(/\s/g, '');
        if (!/^\d{13,19}$/.test(cleanNumber)) return false;
        
        let sum = 0;
        let isEven = false;
        
        for (let i = cleanNumber.length - 1; i >= 0; i--) {
            let digit = parseInt(cleanNumber[i]);
            
            if (isEven) {
                digit *= 2;
                if (digit > 9) {
                    digit -= 9;
                }
            }
            
            sum += digit;
            isEven = !isEven;
        }
        
        return sum % 10 === 0;
    },

    // Get card type from number
    getCardType: (cardNumber) => {
        const cleanNumber = cardNumber.replace(/\s/g, '');
        
        if (/^4/.test(cleanNumber)) return 'Visa';
        if (/^5[1-5]/.test(cleanNumber)) return 'Mastercard';
        if (/^3[47]/.test(cleanNumber)) return 'American Express';
        if (/^6/.test(cleanNumber)) return 'Discover';
        
        return 'Unknown';
    }
};

// Animation utilities
const AnimationUtils = {
    // Fade in animation
    fadeIn: (element, duration = 800) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100);
    },

    // Slide in from left
    slideInLeft: (element, duration = 800) => {
        element.style.opacity = '0';
        element.style.transform = 'translateX(-30px)';
        element.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateX(0)';
        }, 100);
    },

    // Bounce in animation
    bounceIn: (element, duration = 800) => {
        element.style.opacity = '0';
        element.style.transform = 'scale(0.3)';
        element.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'scale(1)';
        }, 100);
    }
};

// Intersection Observer for scroll animations
const ScrollAnimations = {
    init: () => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);

        // Observe all elements with animation classes
        document.querySelectorAll('.fade-in, .slide-in-left, .bounce-in').forEach(element => {
            observer.observe(element);
        });
    }
};

// Theme utilities
const ThemeUtils = {
    // Toggle dark mode
    toggleDarkMode: () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        
        Utils.showNotification(
            `Switched to ${isDark ? 'dark' : 'light'} mode`,
            'success'
        );
    },

    // Initialize theme
    init: () => {
        const savedTheme = localStorage.getItem('darkMode');
        if (savedTheme === 'true') {
            document.body.classList.add('dark-mode');
        }
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize scroll animations
    ScrollAnimations.init();
    
    // Initialize theme
    ThemeUtils.init();
    
    // Add common event listeners
    addCommonEventListeners();
    
    console.log(`${CONFIG.siteName} v${CONFIG.version} initialized successfully`);
});

// Add common event listeners
function addCommonEventListeners() {
    // Password visibility toggle
    document.querySelectorAll('.password-toggle').forEach(toggle => {
        toggle.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // Form validation
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = this.querySelectorAll('[required]');
            if (!FormValidator.validateRequired(requiredFields)) {
                e.preventDefault();
                Utils.showNotification('Please fill in all required fields', 'warning');
            }
        });
    });

    // Card number formatting
    document.querySelectorAll('.card-number-input').forEach(input => {
        input.addEventListener('input', function() {
            PaymentUtils.formatCardNumber(this);
        });
    });

    // Expiry date formatting
    document.querySelectorAll('.expiry-input').forEach(input => {
        input.addEventListener('input', function() {
            PaymentUtils.formatExpiryDate(this);
        });
    });
}

// Export utilities for use in other scripts
window.GovElectricUtils = {
    Utils,
    FormValidator,
    PaymentUtils,
    AnimationUtils,
    ThemeUtils,
    CONFIG
};
