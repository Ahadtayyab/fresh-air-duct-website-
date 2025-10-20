document.addEventListener("DOMContentLoaded", function() {

    // Helper function to check if element exists
    const query = (selector) => document.querySelector(selector);
    const queryAll = (selector) => document.querySelectorAll(selector);

    // 1. FAQ Accordion Functionality
    const faqItems = queryAll(".faq-item");
    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        if (question) {
            question.addEventListener("click", () => {
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove("active");
                    }
                });
                // Toggle current item
                item.classList.toggle("active");
            });
        }
    });

    // 2. Smooth scrolling for navigation links
    const navLinks = queryAll("a[href^=\"#\"]");
    const header = query(".header");
    
    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            const targetSection = query(targetId);
            
            if (targetSection) {
                // Get header height on click (accounts for resize)
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 3. Mobile menu toggle
    const mobileToggle = query(".mobile-menu-toggle");
    const navMenu = query(".nav-menu");
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener("click", function() {
            navMenu.classList.toggle("active");
            this.classList.toggle("active");
        });
    }

    // 4. Scroll animations
    const animatedElements = queryAll(".promotion-card, .feature-item, .stat-item");
    if (animatedElements.length > 0) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                    observer.unobserve(entry.target); // Stop observing after animation
                }
            });
        }, observerOptions);

        animatedElements.forEach(el => {
            el.style.opacity = "0";
            el.style.transform = "translateY(30px)";
            el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
            observer.observe(el);
        });
    }

    // 5. Header scroll effect
    if (header) {
        window.addEventListener("scroll", function() {
            if (window.scrollY > 100) {
                header.style.background = "rgba(255, 255, 255, 0.95)";
                header.style.backdropFilter = "blur(10px)";
            } else {
                header.style.background = "#fff";
                header.style.backdropFilter = "none";
            }
        });
    }

    // 6. Phone number click tracking
    const phoneLinks = queryAll("a[href^=\"tel:\"]");
    phoneLinks.forEach(link => {
        link.addEventListener("click", function() {
            console.log("Phone number clicked:", this.href);
            // Add analytics tracking here
        });
    });

    // 7. Email link click tracking
    const emailLinks = queryAll("a[href^=\"mailto:\"]");
    emailLinks.forEach(link => {
        link.addEventListener("click", function() {
            console.log("Email link clicked:", this.href);
            // Add analytics tracking here
        });
    });

    // 8. Counter animation for statistics
    function animateCounters() {
        const counters = queryAll(".stat-number");
        counters.forEach(counter => {
            const target = counter.textContent;
            const isPercentage = target.includes("%");
            const isMultiplier = target.includes("x");
            const isPlus = target.includes("+");
            
            // Use parseInt(target) which safely gets the first number
            let numericValue = parseInt(target);
            if (isNaN(numericValue)) return;
            
            let current = 0;
            // Adjust increment speed based on target value
            const increment = Math.max(1, numericValue / 100); 
            const duration = 2000; // 2 seconds
            const stepTime = Math.abs(Math.floor(duration / (numericValue / increment)));

            const timer = setInterval(() => {
                current += increment;
                if (current >= numericValue) {
                    current = numericValue;
                    clearInterval(timer);
                }
                
                let displayValue = Math.floor(current);
                
                if (isPercentage) {
                    counter.textContent = displayValue + "%";
                } else if (isMultiplier) {
                    // FIXED: Re-adds 'x' instead of hardcoded '-4x'
                    counter.textContent = displayValue + "x"; 
                } else if (isPlus) {
                    counter.textContent = displayValue.toLocaleString() + "+";
                } else {
                    counter.textContent = displayValue.toLocaleString();
                }
            }, stepTime); // Use calculated step time
        });
    }

    // Trigger counter animation
    const statsSection = query(".statistics");
    if (statsSection) {
        const statsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }

    // 9. Back to top button
    const backToTop = document.createElement("button");
    backToTop.innerHTML = "<i class=\"fas fa-chevron-up\"></i>"; // Needs Font Awesome
    backToTop.className = "back-to-top";
    backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #007bff;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        font-size: 18px;
    `;
    document.body.appendChild(backToTop);

    // Show/hide back to top button
    window.addEventListener("scroll", function() {
        if (window.scrollY > 500) {
            backToTop.style.opacity = "1";
            backToTop.style.visibility = "visible";
        } else {
            backToTop.style.opacity = "0";
            backToTop.style.visibility = "hidden";
        }
    });

    // Scroll to top functionality
    backToTop.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});
