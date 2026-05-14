document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Custom Cursor
    // ==========================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;
        
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });
    
    const hoverables = document.querySelectorAll('a, button, .service-card, .gallery-item, .play-btn, input, textarea, select');
    
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('hovering');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovering');
        });
    });

    // ==========================================
    // 2. Magnetic Buttons
    // ==========================================
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    // ==========================================
    // 3. Scroll Progress Bar
    // ==========================================
    const scrollProgress = document.querySelector('.scroll-progress');
    
    window.addEventListener('scroll', () => {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        scrollProgress.style.width = `${progress}%`;
    });

    // ==========================================
    // 4. Navbar Scroll Effect & Scroll to Top
    // ==========================================
    const navbar = document.querySelector('.navbar');
    const scrollTopBtn = document.querySelector('.scroll-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            scrollTopBtn.classList.add('active');
        } else {
            navbar.classList.remove('scrolled');
            scrollTopBtn.classList.remove('active');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================
    // 5. Scroll Reveal Animation
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's a stat item or contains stat items
                if (entry.target.classList.contains('stat-item')) {
                    animateStat(entry.target);
                } else {
                    // Check for children stats
                    const stats = entry.target.querySelectorAll('.stat-item');
                    stats.forEach(stat => animateStat(stat));
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15
    });
    
    revealElements.forEach(el => revealObserver.observe(el));

    // Helper for animating single stat
    function animateStat(el) {
        const numberEl = el.querySelector('.stat-number');
        if (numberEl && !numberEl.classList.contains('counted')) {
            animateValue(numberEl, 0, parseInt(numberEl.getAttribute('data-target')), 2000);
            numberEl.classList.add('counted');
        }
    }

    // ==========================================
    // 6. Stats Counter Animation Helper
    // ==========================================
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end + '+';
            }
        };
        window.requestAnimationFrame(step);
    }

    // ==========================================
    // 7. Before / After Slider
    // ==========================================
    const baSlider = document.querySelector('.ba-slider');
    if (baSlider) {
        const beforeImage = baSlider.querySelector('.before-image');
        const afterImage = baSlider.querySelector('.after-image');
        const handle = baSlider.querySelector('.ba-handle');
        
        let active = false;
        
        // Mouse events
        baSlider.addEventListener('mousedown', () => active = true);
        window.addEventListener('mouseup', () => active = false);
        baSlider.addEventListener('mouseleave', () => active = false);
        
        baSlider.addEventListener('mousemove', (e) => {
            if (!active) return;
            let x = e.pageX - baSlider.offsetLeft;
            scrollIt(x);
        });
        
        // Touch events
        baSlider.addEventListener('touchstart', () => active = true);
        window.addEventListener('touchend', () => active = false);
        baSlider.addEventListener('touchmove', (e) => {
            if (!active) return;
            let x = e.touches[0].pageX - baSlider.offsetLeft;
            scrollIt(x);
        });
        
        function scrollIt(x) {
            let transform = Math.max(0, (Math.min(x, baSlider.offsetWidth)));
            afterImage.style.clipPath = `inset(0 ${baSlider.offsetWidth - transform}px 0 0)`;
            handle.style.left = `${transform}px`;
        }
    }

    // ==========================================
    // 8. Gallery Filtering
    // ==========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ==========================================
    // 9. Lightbox
    // ==========================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgParams = item.querySelector('img').src;
            const highResUrl = imgParams.replace('w=600', 'w=1200');
            
            lightboxImg.src = highResUrl;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // ==========================================
    // 10. Contact Form Validation
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const inputs = contactForm.querySelectorAll('input, textarea, select');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }
            });
            
            if (isValid) {
                const btn = contactForm.querySelector('button');
                const originalText = btn.innerText;
                btn.innerText = 'Sent Successfully!';
                btn.style.background = '#4CAF50';
                
                setTimeout(() => {
                    contactForm.reset();
                    btn.innerText = originalText;
                    btn.style.background = '';
                }, 3000);
            }
        });
    }

    // ==========================================
    // 11. Mobile Menu Toggle
    // ==========================================
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinkItems = document.querySelectorAll('.nav-link');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        navLinkItems.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // ==========================================
    // 12. Video Modal
    // ==========================================
    const videoModal = document.getElementById('videoModal');
    const playBtn = document.querySelector('.play-btn');
    const videoFrame = document.getElementById('videoFrame');
    const videoModalClose = document.querySelector('.video-modal-close');
    // Using a cinematic nature video as placeholder
    const videoSrc = "https://www.youtube.com/embed/LXb3EKWsInQ?autoplay=1&mute=0"; 

    if (videoModal && playBtn) {
        playBtn.addEventListener('click', () => {
            videoModal.classList.add('active');
            videoFrame.src = videoSrc;
            document.body.style.overflow = 'hidden';
        });

        const closeVideo = () => {
            videoModal.classList.remove('active');
            setTimeout(() => {
                videoFrame.src = "";
            }, 500); // Wait for transition
            document.body.style.overflow = 'auto';
        };

        if (videoModalClose) {
            videoModalClose.addEventListener('click', closeVideo);
        }
        
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) closeVideo();
        });
    }

    // ==========================================
    // 13. Active Link Highlight (ScrollSpy)
    // ==========================================
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Offset for navbar height (approx 100px) + visual buffer
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });
        
        if (current) {
            navLinkItems.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // ==========================================
    // 14. Parallax Effect (Hero & Orbs)
    // ==========================================
    const heroBg = document.querySelector('.hero-bg img');
    const orbs = document.querySelectorAll('.orb');
    
    window.addEventListener('scroll', () => {
        const scrollVal = window.scrollY;
        
        requestAnimationFrame(() => {
            // Hero Parallax
            if (heroBg && scrollVal < window.innerHeight) {
                // Parallax + Zoom effect
                heroBg.style.transform = `translateY(${scrollVal * 0.4}px) scale(${1 + scrollVal * 0.0002})`;
            }
            
            // Orb Parallax + Floating
            const time = Date.now() * 0.0005; // Slow time
            orbs.forEach((orb, index) => {
                const speed = (index + 1) * 0.15;
                const floatX = Math.cos(time + index) * 30;
                const floatY = Math.sin(time + index) * 30;
                // Combine scroll parallax (Y) with floating (X, Y)
                orb.style.transform = `translate3d(${floatX}px, ${scrollVal * speed + floatY}px, 0)`;
            });
        });
    });

    // ==========================================
    // 15. Testimonials Slider
    // ==========================================
    const testimonialTrack = document.querySelector('.testimonials-track');
    const testimonialSlides = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    const dots = document.querySelectorAll('.dot');
    
    if (testimonialTrack && testimonialSlides.length > 0) {
        let currentSlide = 0;
        const totalSlides = testimonialSlides.length;
        let slideInterval;

        const updateSlider = () => {
            testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Update dots
            dots.forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        };

        const nextSlide = () => {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlider();
        };

        const prevSlide = () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateSlider();
        };

        // Event Listeners
        if (nextBtn) nextBtn.addEventListener('click', () => {
            nextSlide();
            resetTimer();
        });
        
        if (prevBtn) prevBtn.addEventListener('click', () => {
            prevSlide();
            resetTimer();
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                updateSlider();
                resetTimer();
            });
        });

        // Auto Slide
        const startTimer = () => {
            slideInterval = setInterval(nextSlide, 5000);
        };

        const stopTimer = () => {
            clearInterval(slideInterval);
        };

        const resetTimer = () => {
            stopTimer();
            startTimer();
        };

        // Start auto-slide
        startTimer();

        // Pause on hover
        const sliderContainer = document.querySelector('.testimonials-slider-container');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', stopTimer);
            sliderContainer.addEventListener('mouseleave', startTimer);
        }
    }

});
