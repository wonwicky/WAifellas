// Theme Toggle Functionality
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme preference or default to light
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Save theme preference
    const currentTheme = body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
});

// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Fade-in Animations
const fadeElements = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(element => {
    fadeObserver.observe(element);
});

// Contact Form Submission
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show loading state
    const submitButton = contactForm.querySelector('.submit-button');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Simulate form submission
    setTimeout(() => {
        showNotification(`Thank you, ${name}! Your message has been sent successfully. We'll get back to you soon.`, 'success');
        contactForm.reset();
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
});

// Custom notification function
function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.form-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = `form-notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        max-width: 400px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        transform: translateX(400px);
        transition: transform 0.3s ease;
        ${type === 'success' ? 'background: linear-gradient(135deg, #4CAF50, #45a049);' : 'background: linear-gradient(135deg, #ff6584, #ff4d6d);'}
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Japanese Symbol Animation
const symbolContainer = document.getElementById('symbol-container');

function createSymbol() {
    const symbol = document.createElement('div');
    symbol.classList.add('japanese-symbol');
    symbol.textContent = '医';
    
    // Random position
    const posX = Math.random() * (window.innerWidth - 50);
    const posY = Math.random() * (window.innerHeight - 50);
    
    symbol.style.left = `${posX}px`;
    symbol.style.top = `${posY}px`;
    
    // Random size
    const size = 15 + Math.random() * 25;
    symbol.style.fontSize = `${size}px`;
    
    symbolContainer.appendChild(symbol);
    
    // Fade in
    setTimeout(() => {
        symbol.style.opacity = '0.08';
    }, 100);
    
    // Remove after animation
    setTimeout(() => {
        symbol.style.opacity = '0';
        setTimeout(() => {
            if (symbol.parentNode) {
                symbol.parentNode.removeChild(symbol);
            }
        }, 3000);
    }, 4000 + Math.random() * 3000);
}

// Create symbols periodically
setInterval(createSymbol, 2500);

// Create initial symbols
for (let i = 0; i < 3; i++) {
    setTimeout(createSymbol, i * 800);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Initialize navbar as sticky
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    navbar.classList.add('scrolled');
});

// Project Data - This is where you define what happens when each project is clicked
const projectsData = {
    ecommerce: {
        title: "Small Business E-commerce Platform",
        description: "We developed a modern, responsive e-commerce website for a local retail business, featuring seamless checkout, inventory management, and integrated payment processing. The platform helped increase online sales by 240% in the first 6 months.",
        features: [
            "Custom shopping cart and checkout flow",
            "Mobile-first responsive design",
            "Payment gateway integration",
            "Inventory management system",
            "Customer account dashboard",
            "Analytics and reporting"
        ],
        technologies: ["React", "Node.js", "MongoDB", "Stripe API"],
        liveUrl: "link goes here", // REPLACE WITH ACTUAL LINK
        caseStudy: "/case-studies/ecommerce"
    },
    chatbot: {
        title: "AI-Powered Customer Service Chatbot",
        description: "Built an intelligent chatbot solution that handles 1000+ customer queries daily, reducing response time from hours to seconds and freeing up human agents for complex issues.",
        features: [
            "Natural language processing",
            "24/7 customer support",
            "Multi-language support",
            "Seamless handoff to human agents",
            "Learning and improvement system",
            "Integration with existing CRM"
        ],
        technologies: ["Python", "TensorFlow", "Dialogflow", "AWS Lambda"],
        liveUrl: "link goes here", // REPLACE WITH ACTUAL LINK
        caseStudy: "/case-studies/chatbot"
    },
    branding: {
        title: "Complete Brand Identity Redesign",
        description: "Transformed a traditional company's visual identity with a modern, cohesive brand system that better reflects their innovative approach and appeals to younger demographics.",
        features: [
            "Logo and visual identity design",
            "Brand guidelines and style guide",
            "Marketing collateral redesign",
            "Social media asset creation",
            "Website UI/UX refresh",
            "Brand launch campaign"
        ],
        technologies: ["Adobe Creative Suite", "Figma", "Webflow", "Social Media APIs"],
        liveUrl: "link goes here", // REPLACE WITH ACTUAL LINK
        caseStudy: "/case-studies/branding"
    },
    marketing: {
        title: "Multi-Channel Digital Marketing Campaign",
        description: "Executed a comprehensive digital marketing strategy that achieved 300% ROI in just 3 months through targeted social media, SEO, and content marketing efforts.",
        features: [
            "Social media advertising campaigns",
            "Search engine optimization",
            "Content marketing strategy",
            "Email marketing automation",
            "Performance analytics dashboard",
            "A/B testing and optimization"
        ],
        technologies: ["Google Analytics", "Meta Ads", "Mailchimp", "SEMrush"],
        liveUrl: "link goes here", // REPLACE WITH ACTUAL LINK
        caseStudy: "/case-studies/marketing"
    }
};

// Project Modal Functionality
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('project-modal');
    const modalContent = document.getElementById('modal-content');
    const closeModal = document.querySelector('.close-modal');
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    const portfolioButton = document.querySelector('.portfolio-button');

    // Open modal when portfolio card is clicked
    portfolioCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't open modal if the click was on the view button
            if (!e.target.closest('.project-view-button')) {
                const projectId = card.getAttribute('data-project');
                openProjectModal(projectId);
                createRippleEffect(e, card);
            }
        });
    });

    // Close modal when X is clicked
    closeModal.addEventListener('click', () => {
        closeProjectModal();
    });

    // Close modal when clicking outside content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeProjectModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeProjectModal();
        }
    });

    // Portfolio button interaction
    if (portfolioButton) {
        portfolioButton.addEventListener('click', () => {
            const originalText = portfolioButton.innerHTML;
            portfolioButton.innerHTML = 'Loading projects...';
            portfolioButton.disabled = true;
            
            setTimeout(() => {
                alert('More projects would be loaded here! This is a demo.');
                portfolioButton.innerHTML = originalText;
                portfolioButton.disabled = false;
            }, 1000);
        });
    }

    // Social media links interaction
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const platform = link.classList[1];
            const urls = {
                instagram: 'https://instagram.com/at3digital',
                tiktok: 'https://tiktok.com/@at3digital',
                twitter: 'https://twitter.com/at3digital'
            };
            
            window.open(urls[platform], '_blank');
        });
    });
});

function openProjectModal(projectId) {
    const modal = document.getElementById('project-modal');
    const modalContent = document.getElementById('modal-content');
    const project = projectsData[projectId];

    if (!project) return;

    modalContent.innerHTML = `
        <div class="project-detail">
            <div class="project-header">
                <div class="project-icon" style="background: linear-gradient(135deg, ${getProjectColor(projectId)});">
                    <i class="${getProjectIcon(projectId)}"></i>
                </div>
                <h2 class="project-title">${project.title}</h2>
            </div>
            
            <p class="project-description">${project.description}</p>
            
            <div class="project-features">
                <h4>Key Features</h4>
                <ul>
                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            
            <div class="project-features">
                <h4>Technologies Used</h4>
                <div class="tech-tags">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
            
            <div class="project-actions">
                <button class="project-button secondary" onclick="closeProjectModal()">Close</button>
                <button class="project-button primary" onclick="visitProject('${project.liveUrl}')">View Live Project</button>
            </div>
        </div>
    `;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function visitProject(url) {
    if (url && url !== 'link goes here') {
        window.open(url, '_blank');
    } else {
        alert('Project link will be added soon!');
    }
    closeProjectModal();
}

function getProjectColor(projectId) {
    const colors = {
        ecommerce: 'var(--primary), var(--accent)',
        chatbot: '#8B5CF6, #EC4899',
        branding: '#F59E0B, #EF4444',
        marketing: '#10B981, #06B6D4'
    };
    return colors[projectId] || 'var(--primary), var(--accent)';
}

function getProjectIcon(projectId) {
    const icons = {
        ecommerce: 'fas fa-globe',
        chatbot: 'fas fa-comment-dots',
        branding: 'fas fa-sparkles',
        marketing: 'fas fa-chart-line'
    };
    return icons[projectId] || 'fas fa-project-diagram';
}

function createRippleEffect(event, element) {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(108, 99, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
    `;
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add tech tags styling and form notification styles
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .tech-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 0.5rem;
    }
    
    .tech-tag {
        background: var(--bg-alt);
        color: var(--text);
        padding: 0.25rem 0.75rem;
        border-radius: 20px;
        font-size: 0.875rem;
        border: 1px solid var(--shadow);
    }
    
    /* Form Loading State */
    .submit-button:disabled {
        opacity: 0.7;
        cursor: not-allowed;
        transform: none !important;
    }
    
    /* Form Notification */
    .form-notification {
        font-family: 'Space Grotesk', sans-serif;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(additionalStyles);

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('AT3 Digital website loaded successfully!');
    
    // Add any additional initialization code here
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-copyright');
    if (yearElement) {
        yearElement.textContent = yearElement.textContent.replace('2025', currentYear);
    }
});