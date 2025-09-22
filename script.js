 // Product data
        const products = {
            1: {
                title: "ProSound Wireless Headphones",
                price: "$199.99",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                description: "Experience crystal-clear audio with our noise-cancelling wireless headphones featuring 30-hour battery life and premium comfort for extended listening sessions.",
                features: [
                    "Active noise cancellation technology",
                    "30-hour battery life with quick charge",
                    "Premium memory foam ear cushions",
                    "Bluetooth 5.0 with multipoint connectivity",
                    "Built-in microphone for calls",
                    "Foldable design for easy storage"
                ]
            },
            2: {
                title: "FitTrack Smart Watch",
                price: "$249.99",
                image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                description: "Monitor your health and stay connected with our advanced smartwatch featuring heart rate monitoring, GPS, and 7-day battery life.",
                features: [
                    "24/7 heart rate monitoring",
                    "Built-in GPS for accurate tracking",
                    "7-day battery life",
                    "Water resistant up to 50 meters",
                    "Sleep tracking and analysis",
                    "Smart notifications from your phone"
                ]
            },
            3: {
                title: "VoiceMax Smart Speaker",
                price: "$179.99",
                image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80",
                description: "Control your smart home with voice commands and enjoy 360-degree sound with our premium smart speaker featuring advanced AI assistant.",
                features: [
                    "360-degree immersive sound",
                    "Built-in AI voice assistant",
                    "Smart home device control",
                    "Multi-room audio synchronization",
                    "High-quality microphone array",
                    "Sleek, fabric-covered design"
                ]
            },
            4: {
                title: "AirBuds Pro Wireless Earbuds",
                price: "$159.99",
                image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=764&q=80",
                description: "Compact, comfortable, and powerful wireless earbuds with active noise cancellation and 24-hour total battery life with charging case.",
                features: [
                    "Active noise cancellation",
                    "24-hour total battery life",
                    "Wireless charging case",
                    "Sweat and water resistant",
                    "Customizable fit with multiple ear tips",
                    "Touch controls for music and calls"
                ]
            },
            5: {
                title: "TabPro Max Tablet",
                price: "$499.99",
                image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
                description: "Powerful tablet with stunning display, perfect for work and entertainment with 12-hour battery life and optional keyboard attachment.",
                features: [
                    "11-inch Retina display",
                    "12-hour battery life",
                    "Powerful processor for multitasking",
                    "Optional keyboard and stylus support",
                    "Thin and lightweight design",
                    "Front and rear cameras for video calls"
                ]
            },
            6: {
                title: "PhotoPro DSLR Camera",
                price: "$899.99",
                image: "https://images.unsplash.com/photo-1600003263720-95b45a4035d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                description: "Professional DSLR camera with 4K video recording and advanced photography features for enthusiasts and professionals alike.",
                features: [
                    "24.2MP full-frame sensor",
                    "4K video recording at 30fps",
                    "5-axis image stabilization",
                    "Weather-sealed magnesium alloy body",
                    "Dual memory card slots",
                    "Advanced autofocus system"
                ]
            }
        };

        // Mobile Navigation Toggle
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 50) {
                header.style.padding = '0.5rem 0';
                header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.padding = '1rem 0';
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            }
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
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

        // Product card animations on scroll
        const productCards = document.querySelectorAll('.product-card');

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        productCards.forEach(card => {
            observer.observe(card);
        });

        // Modal functionality
        const modal = document.getElementById('productModal');
        const closeModal = document.querySelector('.close-modal');
        const quickViewButtons = document.querySelectorAll('.quick-view');

        // Open modal when quick view is clicked
        quickViewButtons.forEach(button => {
            button.addEventListener('click', () => {
                const productId = button.getAttribute('data-product');
                const product = products[productId];
                
                document.getElementById('modalImg').src = product.image;
                document.getElementById('modalTitle').textContent = product.title;
                document.getElementById('modalPrice').textContent = product.price;
                document.getElementById('modalDescription').textContent = product.description;
                
                const featuresList = document.getElementById('modalFeatures');
                featuresList.innerHTML = '';
                product.features.forEach(feature => {
                    const li = document.createElement('li');
                    li.textContent = feature;
                    featuresList.appendChild(li);
                });
                
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });
        });

        // Close modal when X is clicked
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });

        // Form submission
        const contactForm = document.querySelector('.contact-form form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            });
        }

        // Newsletter subscription
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const emailInput = newsletterForm.querySelector('input[type="email"]');
                alert(`Thank you for subscribing with ${emailInput.value}!`);
                emailInput.value = '';
            });
        }

        // Add to cart functionality
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        addToCartButtons.forEach(button => {
            button.addEventListener('click', () => {
                const productCard = button.closest('.product-card');
                const productTitle = productCard.querySelector('.product-title').textContent;
                alert(`${productTitle} added to cart!`);
            });
        });

        // Modal add to cart and buy now buttons
        const modalAddToCart = document.querySelector('.modal-add-to-cart');
        const modalBuyNow = document.querySelector('.buy-now');

        modalAddToCart.addEventListener('click', () => {
            const productTitle = document.getElementById('modalTitle').textContent;
            alert(`${productTitle} added to cart!`);
        });

        modalBuyNow.addEventListener('click', () => {
            const productTitle = document.getElementById('modalTitle').textContent;
            alert(`Proceeding to checkout for ${productTitle}`);
        });