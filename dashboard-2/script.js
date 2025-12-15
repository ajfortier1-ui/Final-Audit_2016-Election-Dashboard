// 2016 Election YouTube Analysis Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard functionality
    initializeNavigation();
    initializeAccordion();
    initializeModals();
    initializeScrollEffects();
    initializeAnimations();
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    // Active navigation highlighting
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('.section');
        const navHeight = document.querySelector('.navbar').offsetHeight;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// Accordion functionality for findings
function initializeAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordionItem = this.parentElement;
            const accordionContent = accordionItem.querySelector('.accordion-content');
            const isActive = accordionContent.classList.contains('active');
            
            // Close all accordion items
            document.querySelectorAll('.accordion-content').forEach(content => {
                content.classList.remove('active');
            });
            
            document.querySelectorAll('.accordion-header i').forEach(icon => {
                icon.style.transform = 'rotate(0deg)';
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                accordionContent.classList.add('active');
                this.querySelector('i').style.transform = 'rotate(180deg)';
            }
        });
    });
}

// Modal functionality for visualizations
function initializeModals() {
    const modal = document.getElementById('vizModal');
    const modalContent = document.getElementById('modalContent');
    const modalClose = document.querySelector('.modal-close');

    // Open modal with visualization details
    window.openModal = function(vizId) {
        const vizData = getVisualizationData(vizId);
        modalContent.innerHTML = vizData;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    };

    // Close modal
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

// Get visualization data for modals
function getVisualizationData(vizId) {
    const visualizations = {
        'viz1': {
            title: 'Comprehensive Data Overview',
            description: 'This 12-panel analysis covers all 420 YouTube channels in our dataset, showing subscriber distributions, network connections, geographic breakdown, and content categorization. The visualization reveals the overall structure of the 2016 election YouTube ecosystem.',
            insights: [
                '420 total channels analyzed across the network',
                'Wide subscriber range from hundreds to millions',
                'Geographic distribution shows international participation',
                'Content mix includes both political and entertainment channels'
            ]
        },
        'viz2': {
            title: 'Network Connectivity Analysis',
            description: 'Detailed network structure showing how different channels connect to each other. This visualization highlights the connectivity patterns and identifies key hubs and isolated clusters within the YouTube political communication network.',
            insights: [
                'Network density of only 0.52% indicates fragmentation',
                'Clear clusters emerge around major media outlets',
                'Some channels act as bridges between different communities',
                'Information flow appears constrained by network structure'
            ]
        },
        'viz3': {
            title: 'Key Data Points & Candidate Comparison',
            description: 'Focused analysis comparing Trump and Clinton\'s digital presence, along with other key metrics from the 2016 election cycle. This visualization directly addresses the fundamental question of digital political asymmetry.',
            insights: [
                'Trump: 3.97M subscribers vs Clinton: 131K (30:1 ratio)',
                'Significant digital presence gap between candidates',
                'Third-party candidates had minimal YouTube presence',
                'Digital strategy became crucial for campaign success'
            ]
        },
        'viz4': {
            title: 'Detailed Metrics Analysis',
            description: 'Comprehensive statistical breakdown of all 420 channels, including subscriber counts, connection patterns, and network positioning. This deep dive provides the granular data behind our key findings.',
            insights: [
                'Median subscriber count provides baseline understanding',
                'Outliers show both entertainment and political extremes',
                'Connection patterns reveal network structure',
                'Geographic distribution shows global participation'
            ]
        },
        'viz5': {
            title: 'Political Behavior Patterns',
            description: 'Analysis of how political communication patterns emerged on YouTube during the 2016 election. This visualization examines the behavioral data to understand how digital platforms shaped political discourse.',
            insights: [
                'Traditional media successfully adapted to digital platforms',
                'Entertainment content competed with political discourse',
                'Information silos created fragmented communication',
                'Platform algorithms may have influenced information flow'
            ]
        },
        'viz6': {
            title: 'Network Centrality with Community Clusters',
            description: 'Network graph visualization showing the top 5 channels by in-degree, out-degree, and betweenness centrality, with community clusters highlighted in different colors. This reveals the most influential nodes and how information flows through the network.',
            insights: [
                'FOX network dominates both in-degree and out-degree centrality',
                'Entertainment channels (James Charles, ERB) show high centrality',
                'Community clustering reveals information echo chambers',
                'Network bridges facilitate information flow between clusters'
            ]
        },
        'viz7': {
            title: 'Deep Behavioral Insights',
            description: 'Comprehensive analysis of democratic implications and behavioral patterns within the YouTube political network. This visualization synthesizes our findings into actionable insights about digital democracy.',
            insights: [
                'Information ecosystem fragmentation limits democratic dialogue',
                'Platform dynamics may reinforce existing biases',
                'Global participation democratizes political discourse',
                'Entertainment-political convergence changes campaign strategies'
            ]
        }
    };

    const viz = visualizations[vizId];
    if (!viz) return '<h3>Visualization not found</h3>';

    return `
        <div style="padding: 40px; text-align: center;">
            <h3 style="color: var(--primary-color); margin-bottom: 20px; font-size: 2rem;">${viz.title}</h3>
            <p style="color: var(--text-secondary); margin-bottom: 30px; font-size: 1.1rem; line-height: 1.6;">${viz.description}</p>
            <div style="text-align: left; max-width: 600px; margin: 0 auto;">
                <h4 style="color: var(--primary-color); margin-bottom: 15px; font-size: 1.3rem;">Key Insights:</h4>
                <ul style="list-style: none; padding: 0;">
                    ${viz.insights.map(insight => `
                        <li style="padding: 10px 0; border-bottom: 1px solid var(--border-color); display: flex; align-items: flex-start;">
                            <span style="color: var(--accent-color); margin-right: 10px; font-weight: bold;">•</span>
                            <span style="color: var(--text-secondary);">${insight}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
            <div style="margin-top: 40px; padding: 20px; background: var(--background-color); border-radius: 8px;">
                <p style="color: var(--text-muted); font-size: 0.9rem; margin: 0;">
                    <i class="fas fa-info-circle"></i> 
                    Click outside this window or press ESC to close
                </p>
            </div>
        </div>
    `;
}

// Scroll effects
function initializeScrollEffects() {
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'var(--surface-color)';
            navbar.style.backdropFilter = 'none';
        }
    });

    // Intersection Observer for animations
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

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.summary-card, .centrality-card, .viz-card, .method-card, .takeaway-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize animations and interactive features
function initializeAnimations() {
    // Counter animation for hero stats
    const statNumbers = document.querySelectorAll('.stat-number');
    const heroSection = document.querySelector('.hero');
    
    const animateCounters = () => {
        statNumbers.forEach(stat => {
            const finalValue = parseInt(stat.textContent.replace(/[^\d]/g, ''));
            const suffix = stat.textContent.replace(/[\d]/g, '');
            let currentValue = 0;
            const increment = finalValue / 50;
            
            const updateCounter = () => {
                if (currentValue < finalValue) {
                    currentValue += increment;
                    stat.textContent = Math.floor(currentValue) + suffix;
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = finalValue + suffix;
                }
            };
            
            updateCounter();
        });
    };

    // Trigger counter animation when hero section is visible
    const heroObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(animateCounters, 500);
                heroObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (heroSection) {
        heroObserver.observe(heroSection);
    }

    // Add hover effects to cards
    const cards = document.querySelectorAll('.summary-card, .centrality-card, .viz-card, .method-card, .takeaway-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add loading states for visualizations
    const vizCards = document.querySelectorAll('.viz-card');
    vizCards.forEach(card => {
        card.addEventListener('click', function() {
            const placeholder = this.querySelector('.viz-placeholder');
            const originalContent = placeholder.innerHTML;
            
            // Show loading state
            placeholder.innerHTML = `
                <i class="fas fa-spinner fa-spin" style="font-size: 2rem;"></i>
                <h3>Loading Visualization...</h3>
                <p>Preparing detailed analysis</p>
            `;
            
            // Reset after modal opens
            setTimeout(() => {
                placeholder.innerHTML = originalContent;
            }, 1000);
        });
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Responsive handling
window.addEventListener('resize', debounce(function() {
    // Close mobile menu on resize
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
}, 250));

// Performance optimization
function optimizeImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.loading = 'lazy';
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
    });
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', optimizeImages);

// Error handling for network requests
window.addEventListener('unhandledrejection', function(e) {
    console.warn('Unhandled promise rejection:', e.reason);
    // Could implement user-friendly error messaging here
});

// Analytics and tracking (placeholder for future implementation)
function trackInteraction(action, element) {
    // Placeholder for analytics tracking
    console.log(`User interaction: ${action} on ${element}`);
}

// Add tracking to key interactions
document.addEventListener('click', function(e) {
    if (e.target.closest('.viz-card')) {
        trackInteraction('visualization_view', e.target.closest('.viz-card').querySelector('h3').textContent);
    }
    
    if (e.target.closest('.accordion-header')) {
        trackInteraction('accordion_toggle', e.target.closest('.accordion-header').querySelector('h3').textContent);
    }
    
    if (e.target.closest('.nav-link')) {
        trackInteraction('navigation_click', e.target.closest('.nav-link').textContent);
    }
});

// Accessibility improvements
document.addEventListener('keydown', function(e) {
    // Keyboard navigation for accordion
    if (e.target.closest('.accordion-header')) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.target.closest('.accordion-header').click();
        }
    }
    
    // Escape key handling
    if (e.key === 'Escape') {
        const modal = document.getElementById('vizModal');
        if (modal && modal.style.display === 'block') {
            modal.querySelector('.modal-close').click();
        }
    }
});

// Focus management for accessibility
function manageFocus() {
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const modal = document.getElementById('vizModal');
    
    if (modal && modal.style.display === 'block') {
        const focusableContent = modal.querySelectorAll(focusableElements);
        const firstFocusableElement = focusableContent[0];
        const lastFocusableElement = focusableContent[focusableContent.length - 1];
        
        // Trap focus within modal
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    }
}

// Initialize focus management
document.addEventListener('DOMContentLoaded', manageFocus);

// Print functionality
function initializePrintStyles() {
    const printButton = document.createElement('button');
    printButton.innerHTML = '<i class="fas fa-print"></i> Print Report';
    printButton.className = 'print-btn';
    printButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 500;
        box-shadow: var(--shadow-large);
        transition: var(--transition);
        z-index: 1000;
    `;
    
    printButton.addEventListener('click', function() {
        window.print();
    });
    
    printButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    printButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    document.body.appendChild(printButton);
}

// Initialize print functionality
document.addEventListener('DOMContentLoaded', initializePrintStyles);

console.log('2016 Election YouTube Analysis Dashboard initialized successfully');