// Government Electrical Department - Receipt Page JavaScript
// Enhanced receipt functionality with modern display and animations

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    checkAuthentication();
    
    // Load receipt data
    loadReceiptData();
    
    // Add smooth animations
    addReceiptAnimations();
    
    // Initialize receipt functionality
    initReceiptFunctionality();
});

function checkAuthentication() {
    const currentUser = sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser');
    if (!currentUser) {
        showNotification('Please login to view receipts', 'warning');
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

function loadReceiptData() {
    // Get payment details from session storage
    const paymentDetails = JSON.parse(sessionStorage.getItem('lastPayment'));
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser'));
    
    if (!paymentDetails || !currentUser) {
        // If no payment details, show demo data
        showDemoReceipt();
        return;
    }
    
    // Display receipt details
    displayReceiptDetails(paymentDetails, currentUser);
}

function showDemoReceipt() {
    // Create demo receipt data
    const demoPayment = {
        consumerNumber: 'CON123456789',
        billMonth: 'December 2024',
        dueDate: '15th January 2025',
        billAmount: 2450.00,
        convenienceFee: 25.00,
        gst: 4.50,
        totalAmount: 2479.50,
        paymentMethod: 'Credit Card',
        cardNumber: '3456',
        cardHolderName: 'Demo User',
        email: 'demo@electricdept.gov.in',
        paymentDate: new Date().toISOString(),
        transactionId: 'TXN123456789',
        status: 'success'
    };
    
    const demoUser = {
        fullName: 'Demo User',
        email: 'demo@electricdept.gov.in',
        mobile: '9876543210',
        address: 'Demo Address, Demo City'
    };
    
    displayReceiptDetails(demoPayment, demoUser);
    
    // Show demo notice
    showNotification('Showing demo receipt data', 'info');
}

function displayReceiptDetails(paymentDetails, currentUser) {
    // Format the payment date
    const paymentDate = new Date(paymentDetails.paymentDate);
    const formattedDate = paymentDate.toLocaleString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short'
    });
    
    // Update receipt details in the DOM
    updateReceiptField('receiptNumber', 'RCPT' + Date.now().toString().slice(-6));
    updateReceiptField('paymentDateTime', formattedDate);
    updateReceiptField('consumerNumber', paymentDetails.consumerNumber);
    updateReceiptField('consumerName', currentUser.fullName);
    updateReceiptField('serviceAddress', currentUser.address || 'Demo Address, Demo City');
    updateReceiptField('meterNumber', 'MTR' + Math.random().toString().slice(2, 11));
    updateReceiptField('billMonth', paymentDetails.billMonth);
    updateReceiptField('dueDate', paymentDetails.dueDate);
    
    // Update payment summary
    updatePaymentSummary(paymentDetails);
    
    // Update payment method
    updateReceiptField('paymentMethod', `${paymentDetails.paymentMethod} (**** **** **** ${paymentDetails.cardNumber})`);
    updateReceiptField('bankIssuer', getBankName(paymentDetails.paymentMethod));
    
    // Update transaction ID
    updateReceiptField('transactionId', paymentDetails.transactionId);
}

function updateReceiptField(fieldId, value) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.textContent = value;
    }
}

function updatePaymentSummary(paymentDetails) {
    // Update bill amount
    const billAmountElement = document.querySelector('.payment-summary .d-flex:nth-child(1) span:last-child');
    if (billAmountElement) {
        billAmountElement.textContent = formatCurrency(paymentDetails.billAmount);
    }
    
    // Update convenience fee
    const convenienceFeeElement = document.querySelector('.payment-summary .d-flex:nth-child(2) span:last-child');
    if (convenienceFeeElement) {
        convenienceFeeElement.textContent = formatCurrency(paymentDetails.convenienceFee);
    }
    
    // Update GST
    const gstElement = document.querySelector('.payment-summary .d-flex:nth-child(3) span:last-child');
    if (gstElement) {
        gstElement.textContent = formatCurrency(paymentDetails.gst);
    }
    
    // Update total amount
    const totalAmountElement = document.querySelector('.payment-summary .d-flex:last-child span:last-child');
    if (totalAmountElement) {
        totalAmountElement.textContent = formatCurrency(paymentDetails.totalAmount);
    }
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
}

function getBankName(paymentMethod) {
    const bankNames = {
        'creditCard': 'HDFC Bank',
        'debitCard': 'State Bank of India',
        'netBanking': 'ICICI Bank'
    };
    
    return bankNames[paymentMethod] || 'HDFC Bank';
}

function initReceiptFunctionality() {
    // Initialize print functionality
    initPrintFunctionality();
    
    // Initialize download functionality
    initDownloadFunctionality();
    
    // Add receipt animations
    addReceiptAnimations();
}

function initPrintFunctionality() {
    // Enhanced print functionality
    const printBtn = document.querySelector('button[onclick="window.print()"]');
    if (printBtn) {
        printBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handlePrint();
        });
    }
}

function handlePrint() {
    // Show print preview
    showNotification('Preparing print preview...', 'info');
    
    // Add print-specific styles
    addPrintStyles();
    
    // Trigger print after short delay
    setTimeout(() => {
        window.print();
        
        // Remove print styles after printing
        setTimeout(() => {
            removePrintStyles();
        }, 1000);
    }, 1000);
}

function addPrintStyles() {
    const style = document.createElement('style');
    style.id = 'print-styles';
    style.textContent = `
        @media print {
            .navbar, .gov-header, .btn, footer {
                display: none !important;
            }
            
            .card {
                border: none !important;
                box-shadow: none !important;
                margin: 0 !important;
                padding: 0 !important;
            }
            
            body {
                background: white !important;
                font-size: 12pt !important;
            }
            
            .receipt-logo {
                background: #fbbf24 !important;
                color: white !important;
            }
            
            .payment-summary {
                background: #f8fafc !important;
                border: 1px solid #e2e8f0 !important;
            }
        }
    `;
    document.head.appendChild(style);
}

function removePrintStyles() {
    const printStyles = document.getElementById('print-styles');
    if (printStyles) {
        printStyles.remove();
    }
}

function initDownloadFunctionality() {
    const downloadBtn = document.querySelector('button[onclick="downloadReceipt()"]');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleDownload();
        });
    }
}

function handleDownload() {
    showNotification('Generating PDF receipt...', 'info');
    
    // Simulate PDF generation
    setTimeout(() => {
        // Create download link
        const link = document.createElement('a');
        link.href = generateReceiptPDF();
        link.download = `receipt_${Date.now()}.pdf`;
        link.click();
        
        showNotification('Receipt downloaded successfully!', 'success');
    }, 2000);
}

function generateReceiptPDF() {
    // In a real application, this would generate an actual PDF
    // For demo purposes, we'll create a data URL with receipt content
    const receiptContent = `
        Government Electrical Department
        Official Payment Receipt
        
        Receipt Number: RCPT${Date.now().toString().slice(-6)}
        Payment Date: ${new Date().toLocaleDateString()}
        
        Consumer Details:
        - Consumer Number: CON123456789
        - Consumer Name: Demo User
        
        Payment Summary:
        - Bill Amount: ₹2,450.00
        - Convenience Fee: ₹25.00
        - GST: ₹4.50
        - Total Amount: ₹2,479.50
        
        Transaction ID: TXN123456789
        Status: Payment Successful
        
        Thank you for using our services!
    `;
    
    // Create a simple text-based "PDF" (data URL)
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    return URL.createObjectURL(blob);
}

function addReceiptAnimations() {
    // Add entrance animations to receipt sections
    const receiptSections = document.querySelectorAll('.row, .payment-summary, .alert');
    receiptSections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            section.style.transition = 'all 0.8s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 200 + (index * 150));
    });
    
    // Add hover effects to action buttons
    const actionButtons = document.querySelectorAll('.btn');
    actionButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add hover effects to dashboard cards
    const dashboardCards = document.querySelectorAll('.dashboard-card');
    dashboardCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add success animation to receipt logo
    const receiptLogo = document.querySelector('.receipt-logo');
    if (receiptLogo) {
        setTimeout(() => {
            receiptLogo.style.animation = 'pulse 2s ease-in-out';
        }, 1000);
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

// Add CSS animations
function addReceiptCSS() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        .receipt-logo {
            animation: none;
        }
        
        .dashboard-card {
            transition: all 0.3s ease;
        }
        
        .btn {
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
}

// Initialize CSS animations
addReceiptCSS(); 