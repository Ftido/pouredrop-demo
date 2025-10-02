// Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Client Request Form
const clientRequestForm = document.getElementById('clientRequestForm');
const serviceTypeSelect = document.getElementById('serviceType');
const otherServiceGroup = document.getElementById('otherServiceGroup');

if (serviceTypeSelect && otherServiceGroup) {
    serviceTypeSelect.addEventListener('change', function() {
        if (this.value === 'other') {
            otherServiceGroup.style.display = 'block';
            otherServiceGroup.querySelector('input').required = true;
        } else {
            otherServiceGroup.style.display = 'none';
            otherServiceGroup.querySelector('input').required = false;
        }
    });
}

if (clientRequestForm) {
    clientRequestForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());
        
        // Create email content
        let emailContent = `New Client Request from Pure Drop Website\n\n`;
        emailContent += `Name: ${data.firstName} ${data.lastName}\n`;
        emailContent += `Email: ${data.email}\n`;
        emailContent += `Phone: ${data.phone}\n`;
        emailContent += `Service Type: ${data.serviceType}\n`;
        if (data.serviceType === 'other' && data.otherService) {
            emailContent += `Other Service: ${data.otherService}\n`;
        }
        emailContent += `Location: ${data.location}\n`;
        if (data.notes) {
            emailContent += `Additional Notes: ${data.notes}\n`;
        }
        emailContent += `\nSubmitted on: ${new Date().toLocaleString()}`;
        
        // Create mailto link
        const subject = encodeURIComponent('New Client Request - Pure Drop Technicals');
        const body = encodeURIComponent(emailContent);
        const mailtoLink = `mailto:info@puredrop.co.za?subject=${subject}&body=${body}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message
        showNotification('Thank you! Your request has been submitted. We\'ll contact you within 24 hours.', 'success');
        
        // Reset form
        this.reset();
        if (otherServiceGroup) {
            otherServiceGroup.style.display = 'none';
        }
    });
}

// Chatbot Functionality
const chatbot = document.getElementById('chatbot');
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotHeader = document.getElementById('chatbotHeader');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');

if (chatbotToggle && chatbot) {
    chatbotToggle.addEventListener('click', () => {
        chatbot.classList.toggle('open');
    });
    
    chatbotHeader.addEventListener('click', () => {
        chatbot.classList.toggle('open');
    });
}

// Chatbot responses
const chatbotResponses = {
    services: {
        message: "We offer 4 main services:",
        options: [
            "🏪 Water Shop Installations - Complete turnkey solutions",
            "🏭 Commercial Purification Plants - Industrial-scale systems", 
            "⚗️ Alkaline Water Systems - Health-focused solutions",
            "🔧 Maintenance & Support - Ongoing service and training"
        ],
        followUp: "Which service interests you most?"
    },
    pricing: {
        message: "Pricing varies by project size and requirements. We offer:",
        options: [
            "💰 Water Shop Setups: From R150,000",
            "🏭 Commercial Plants: From R500,000",
            "⚗️ Alkaline Systems: From R50,000",
            "📞 Free consultation to discuss your specific needs"
        ],
        followUp: "Would you like a detailed quote for your project?"
    },
    consultation: {
        message: "Great! Here's how to get your free consultation:",
        options: [
            "📋 Fill out our client request form",
            "📞 Call us at +27 11 123 4567",
            "💬 Continue chatting here for quick questions",
            "📧 Email us at info@puredrop.co.za"
        ],
        followUp: "I can connect you to a consultant right now!"
    },
    default: {
        message: "I can help you with information about:",
        options: [
            "Our Services",
            "Pricing Information", 
            "Free Consultation",
            "Installation Process",
            "Alkaline Water Benefits"
        ],
        followUp: "What would you like to know more about?"
    }
};

// Handle quick option clicks
if (chatbotMessages) {
    chatbotMessages.addEventListener('click', function(e) {
        if (e.target.classList.contains('quick-option')) {
            const question = e.target.dataset.question;
            handleChatbotResponse(question);
        }
    });
}

// Handle chatbot input
if (chatbotSend && chatbotInput) {
    chatbotSend.addEventListener('click', sendChatbotMessage);
    chatbotInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendChatbotMessage();
        }
    });
}

function sendChatbotMessage() {
    const message = chatbotInput.value.trim();
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    
    // Clear input
    chatbotInput.value = '';
    
    // Generate response
    setTimeout(() => {
        generateChatbotResponse(message);
    }, 500);
}

function addChatMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
    messageDiv.innerHTML = `<p>${message}</p>`;
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function handleChatbotResponse(type) {
    const response = chatbotResponses[type] || chatbotResponses.default;
    
    let responseHTML = `<p>${response.message}</p>`;
    
    if (response.options) {
        responseHTML += `<ul style="margin: 10px 0; padding-left: 20px;">`;
        response.options.forEach(option => {
            responseHTML += `<li style="margin: 5px 0;">${option}</li>`;
        });
        responseHTML += `</ul>`;
    }
    
    if (response.followUp) {
        responseHTML += `<p style="margin-top: 10px; font-weight: 500;">${response.followUp}</p>`;
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'bot-message';
    messageDiv.innerHTML = responseHTML;
    
    // Add action buttons
    if (type === 'consultation') {
        const actionButtons = document.createElement('div');
        actionButtons.className = 'quick-options';
        actionButtons.style.marginTop = '10px';
        actionButtons.innerHTML = `
            <button class="quick-option" onclick="window.location.href='client-request.html'">Get Quote</button>
            <button class="quick-option" onclick="window.open('https://wa.me/27111234567', '_blank')">WhatsApp</button>
        `;
        messageDiv.appendChild(actionButtons);
    }
    
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function generateChatbotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('quote')) {
        handleChatbotResponse('pricing');
    } else if (lowerMessage.includes('service') || lowerMessage.includes('what do you do')) {
        handleChatbotResponse('services');
    } else if (lowerMessage.includes('consultation') || lowerMessage.includes('contact') || lowerMessage.includes('call')) {
        handleChatbotResponse('consultation');
    } else if (lowerMessage.includes('alkaline')) {
        addChatMessage("Alkaline water has a higher pH level and may offer health benefits like better hydration and antioxidant properties. Our alkaline systems produce water with pH 8.5-9.5. Would you like more details about our alkaline water systems?", 'bot');
    } else if (lowerMessage.includes('installation') || lowerMessage.includes('setup')) {
        addChatMessage("Our installation process is comprehensive: 1) Legal registration assistance, 2) Plant setup and commissioning, 3) Packaging solutions, 4) Training and launch support. The timeline is typically 4-8 weeks. Would you like a detailed consultation?", 'bot');
    } else {
        handleChatbotResponse('default');
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <p>${message}</p>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    // Add notification styles if not already present
    if (!document.querySelector('.notification-styles')) {
        const style = document.createElement('style');
        style.className = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                max-width: 400px;
                padding: 1rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 10000;
                display: flex;
                justify-content: space-between;
                align-items: center;
                animation: slideIn 0.3s ease;
            }
            .notification-success {
                background: #d4edda;
                color: #155724;
                border: 1px solid #c3e6cb;
            }
            .notification-error {
                background: #f8d7da;
                color: #721c24;
                border: 1px solid #f5c6cb;
            }
            .notification button {
                background: none;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                padding: 0;
                margin-left: 1rem;
            }
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Form validation
function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            field.style.borderColor = '#ced4da';
        }
    });
    
    return isValid;
}

// Loading animation for forms
function showLoading(button) {
    const originalText = button.textContent;
    button.textContent = 'Submitting...';
    button.disabled = true;
    
    return function() {
        button.textContent = originalText;
        button.disabled = false;
    };
}

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', function() {
    // Add active class to current page navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Initialize animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Animate elements on scroll
    const animateElements = document.querySelectorAll('.service-card, .feature-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});