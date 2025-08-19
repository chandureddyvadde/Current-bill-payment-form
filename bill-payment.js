// Government Electrical Department - Bill Payment Page JavaScript
// Enhanced payment functionality with modern validation and animations

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    checkAuthentication();
    
    // Initialize payment form functionality
    initPaymentForm();
    
    // Add smooth animations
    addPaymentAnimations();
    
    // Load user data
    loadUserData();
});

function checkAuthentication() {
    const currentUser = sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser');
    if (!currentUser) {
        showNotification('Please login to access the payment portal', 'warning');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        return;
    }
    
    // Update user display
    try {
        const user = JSON.parse(currentUser);
        const userDisplay = document.querySelector('.navbar-text');
        if (userDisplay && user.fullName) {
            userDisplay.innerHTML = `<i class="fas fa-user-circle"></i> Welcome, ${user.fullName}`;
        }
    } catch (error) {
        console.error('Error parsing user data:', error);
    }
}

function initPaymentForm() {
    const paymentForm = document.getElementById('paymentForm');
    
    // Add real-time validation
    addPaymentValidations();
    
    // Form submission
    paymentForm.addEventListener('submit', handlePaymentSubmit);
    
    // Payment method toggle
    initPaymentMethodToggle();
    
    // Card formatting
    initCardFormatting();
}

function addPaymentValidations() {
    // Card number validation
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('blur', function() {
            validateCardNumber(this);
        });
    }
    
    // Expiry date validation
    const expiryInput = document.getElementById('expiryDate');
    if (expiryInput) {
        expiryInput.addEventListener('blur', function() {
            validateExpiryDate(this);
        });
    }
    
    // CVV validation
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('blur', function() {
            validateCVV(this);
        });
    }
    
    // Card holder name validation
    const cardHolderInput = document.getElementById('cardHolderName');
    if (cardHolderInput) {
        cardHolderInput.addEventListener('blur', function() {
            validateCardHolderName(this);
        });
    }
    
    // Email validation
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            validateEmail(this);
        });
    }
}

function validateCardNumber(field) {
    const cardNumber = field.value.replace(/\s/g, '');
    
    if (!cardNumber) {
        showFieldError(field, 'Card number is required');
        return false;
    } else if (!/^\d{13,19}$/.test(cardNumber)) {
        showFieldError(field, 'Please enter a valid card number');
        return false;
    } else if (!validateLuhnAlgorithm(cardNumber)) {
        showFieldError(field, 'Invalid card number');
        return false;
    } else {
        showFieldSuccess(field);
        return true;
    }
}

function validateExpiryDate(field) {
    const value = field.value;
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    if (!value) {
        showFieldError(field, 'Expiry date is required');
        return false;
    } else if (!/^\d{2}\/\d{2}$/.test(value)) {
        showFieldError(field, 'Please use MM/YY format');
        return false;
    } else {
        const [month, year] = value.split('/').map(Number);
        
        if (month < 1 || month > 12) {
            showFieldError(field, 'Invalid month');
            return false;
        } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
            showFieldError(field, 'Card has expired');
            return false;
        } else {
            showFieldSuccess(field);
            return true;
        }
    }
}

function validateCVV(field) {
    const cvv = field.value;
    
    if (!cvv) {
        showFieldError(field, 'CVV is required');
        return false;
    } else if (!/^\d{3,4}$/.test(cvv)) {
        showFieldError(field, 'CVV must be 3 or 4 digits');
        return false;
    } else {
        showFieldSuccess(field);
        return true;
    }
}

function validateCardHolderName(field) {
    const name = field.value.trim();
    
    if (!name) {
        showFieldError(field, 'Card holder name is required');
        return false;
    } else if (name.length < 2) {
        showFieldError(field, 'Name must be at least 2 characters');
        return false;
    } else if (!/^[a-zA-Z\s]+$/.test(name)) {
        showFieldError(field, 'Name can only contain letters and spaces');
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

function validateLuhnAlgorithm(cardNumber) {
    let sum = 0;
    let isEven = false;
    
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber[i]);
        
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
}

function showFieldError(field, message) {
    field.classList.remove('is-valid');
    field.classList.add('is-invalid');
    
    let errorDiv = field.parentNode.querySelector('.invalid-feedback');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'invalid-feedback';
        field.parentNode.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
}

function showFieldSuccess(field) {
    field.classList.remove('is-invalid');
    field.classList.add('is-valid');
    
    const errorDiv = field.parentNode.querySelector('.invalid-feedback');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function initPaymentMethodToggle() {
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    const cardDetails = document.getElementById('cardDetails');
    
    paymentMethods.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'netBanking') {
                cardDetails.style.display = 'none';
                // Add net banking specific fields if needed
            } else {
                cardDetails.style.display = 'block';
            }
        });
    });
}

function initCardFormatting() {
    // Card number formatting
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function() {
            let value = this.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || '';
            this.value = formattedValue;
        });
    }
    
    // Expiry date formatting
    const expiryInput = document.getElementById('expiryDate');
    if (expiryInput) {
        expiryInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            this.value = value;
        });
    }
    
    // CVV formatting
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '');
        });
    }
}

async function handlePaymentSubmit(e) {
    e.preventDefault();
    
    // Validate all fields
    const validations = [];
    
    const cardNumberInput = document.getElementById('cardNumber');
    const expiryInput = document.getElementById('expiryDate');
    const cvvInput = document.getElementById('cvv');
    const cardHolderInput = document.getElementById('cardHolderName');
    const emailInput = document.getElementById('email');
    
    if (cardNumberInput) validations.push(validateCardNumber(cardNumberInput));
    if (expiryInput) validations.push(validateExpiryDate(expiryInput));
    if (cvvInput) validations.push(validateCVV(cvvInput));
    if (cardHolderInput) validations.push(validateCardHolderName(cardHolderInput));
    if (emailInput) validations.push(validateEmail(emailInput));
    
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
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Payment...';
    submitBtn.disabled = true;
    
    try {
        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Create payment record
        const paymentRecord = {
            consumerNumber: 'CON123456789',
            billMonth: 'December 2024',
            dueDate: '15th January 2025',
            billAmount: 2450.00,
            convenienceFee: 25.00,
            gst: 4.50,
            totalAmount: 2479.50,
            paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
            cardNumber: cardNumberInput ? cardNumberInput.value.replace(/\s/g, '').slice(-4) : '',
            cardHolderName: cardHolderInput ? cardHolderInput.value : '',
            email: emailInput ? emailInput.value : '',
            paymentDate: new Date().toISOString(),
            transactionId: generateTransactionId(),
            status: 'success'
        };
        
        // Store payment record
        const payments = JSON.parse(localStorage.getItem('payments')) || [];
        payments.push(paymentRecord);
        localStorage.setItem('payments', JSON.stringify(payments));
        
        // Store for receipt page
        sessionStorage.setItem('lastPayment', JSON.stringify(paymentRecord));
        
        showNotification('Payment successful! Redirecting to receipt...', 'success');
        
        // Redirect after short delay
        setTimeout(() => {
            window.location.href = 'receipt.html';
        }, 2000);
        
    } catch (error) {
        showNotification('Payment failed. Please try again.', 'danger');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

function generateTransactionId() {
    return 'TXN' + Date.now().toString().slice(-8) + Math.random().toString(36).substr(2, 4).toUpperCase();
}

function loadUserData() {
    try {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser'));
        if (currentUser) {
            // Pre-fill email if available
            const emailInput = document.getElementById('email');
            if (emailInput && currentUser.email) {
                emailInput.value = currentUser.email;
            }
        }
    } catch (error) {
        console.error('Error loading user data:', error);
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

function addPaymentAnimations() {
    // Add entrance animations to form sections
    const formSections = document.querySelectorAll('.mb-4');
    formSections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            section.style.transition = 'all 0.8s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 200 + (index * 150));
    });
    
    // Add hover effects to payment method cards
    const paymentCards = document.querySelectorAll('.payment-method-card');
    paymentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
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
} 