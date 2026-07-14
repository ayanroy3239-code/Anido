/* ==========================================================================
   Anido Landing Page - Client-Side Interactive Logic
   Handles: Sticky Header, Mobile Menu, AI Scanner Simulator, Pricing Switcher,
   Accordion FAQ, and Demo Booking Modal with Pre-selection.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // Scroll reveal animation for the page
    // ==========================================
    const revealTargets = document.querySelectorAll('header, section, footer, .hero-elements-column > *, .custom-hero-wrapper > *, .footer-brand, .footer-nav-col, .social-link, .hero-btn, .glass-card, .faq-item, .pricing-card, .feature-card, .modal-content > *');

    revealTargets.forEach((element, index) => {
        element.classList.add('reveal');
        element.style.transitionDelay = `${Math.min(index * 70, 320)}ms`;
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px'
    });

    revealTargets.forEach((element) => revealObserver.observe(element));

    // ==========================================
    // 1. Header Scrolled state
    // ==========================================
    const siteHeader = document.getElementById('siteHeader');
    
    const handleScroll = () => {
        if (!siteHeader) return;
        if (window.scrollY > 50) {
            siteHeader.classList.add('scrolled');
        } else {
            siteHeader.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial run on load

    // ==========================================
    // 2. Mobile Menu Overlay Toggle
    // ==========================================
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const mobileLinks = mobileMenuOverlay.querySelectorAll('a');

    const openMobileMenu = () => {
        mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    };

    const closeMobileMenu = () => {
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Resume scrolling
    };

    if (menuToggle) menuToggle.addEventListener('click', openMobileMenu);
    if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // ==========================================
    // 3. Interactive AI Pathology Scanner Demo
    // ==========================================
    const startScanBtn = document.getElementById('startScanBtn');
    const resetScanBtn = document.getElementById('resetScanBtn');
    const specimenImage = document.getElementById('specimenImage');
    const cellNodesContainer = document.getElementById('cellNodes');
    const cellNodes = document.querySelectorAll('.cell-node');
    const scannerBeam = document.querySelector('.scanner-beam');
    
    // HUD element hooks
    const hudStatus = document.getElementById('hudStatus');
    const hudProcessed = document.getElementById('hudProcessed');
    const hudConfidence = document.getElementById('hudConfidence');
    const hudAnomalies = document.getElementById('hudAnomalies');
    const scannerProgressFill = document.getElementById('scannerProgressFill');

    let scanInterval = null;

    const startScanSimulation = () => {
        // Disable start button
        startScanBtn.disabled = true;
        startScanBtn.style.opacity = '0.5';
        
        // Activate scanner lines
        scannerBeam.classList.add('active');
        specimenImage.classList.add('scanning');
        
        // Reset states
        let progress = 0;
        let cellsCount = 0;
        let anomaliesCount = 0;
        let confidence = 35.0;
        
        hudStatus.textContent = "Initializing scanner...";
        hudConfidence.textContent = "35.0%";
        
        // Reset nodes visibility
        cellNodes.forEach(node => node.classList.remove('revealed'));
        
        // Total steps = 60 over 6 seconds (100ms per step)
        scanInterval = setInterval(() => {
            progress += (100 / 60);
            if (progress > 100) progress = 100;
            
            // Update Progress UI
            scannerProgressFill.style.width = `${progress}%`;
            
            // Increment Cell Count
            cellsCount = Math.floor((progress / 100) * 24);
            hudProcessed.textContent = `${cellsCount} / 24`;
            
            // Randomly wiggle and increment confidence climbing towards 96.8%
            if (progress < 90) {
                confidence += (96.8 - 35.0) / 54 + (Math.random() * 0.8 - 0.4);
            } else {
                confidence = 96.8;
            }
            hudConfidence.textContent = `${confidence.toFixed(1)}%`;
            
            // Trigger nodes reveal at specific milestones
            // Node array order matching their coordinates in HTML:
            // 0: Normal, 1: Normal, 2: Abnormal, 3: Normal, 4: Abnormal, 5: Normal, 6: Abnormal, 7: Normal
            
            // Node 1
            if (progress >= 12 && !cellNodes[0].classList.contains('revealed')) {
                cellNodes[0].classList.add('revealed');
                hudStatus.textContent = "Scanning normal cytological boundary...";
            }
            // Node 2
            if (progress >= 24 && !cellNodes[1].classList.contains('revealed')) {
                cellNodes[1].classList.add('revealed');
            }
            // Node 3 (Abnormal)
            if (progress >= 38 && !cellNodes[2].classList.contains('revealed')) {
                cellNodes[2].classList.add('revealed');
                anomaliesCount++;
                hudAnomalies.textContent = anomaliesCount;
                hudStatus.innerHTML = "<span style='color: #ef4444;'>Abnormal Nucleolus shape flagged</span>";
            }
            // Node 4
            if (progress >= 50 && !cellNodes[3].classList.contains('revealed')) {
                cellNodes[3].classList.add('revealed');
                hudStatus.textContent = "Measuring nuclear-cytoplasmic ratio...";
            }
            // Node 5 (Abnormal)
            if (progress >= 64 && !cellNodes[4].classList.contains('revealed')) {
                cellNodes[4].classList.add('revealed');
                anomaliesCount++;
                hudAnomalies.textContent = anomaliesCount;
                hudStatus.innerHTML = "<span style='color: #ef4444;'>Deformed cell structure localized</span>";
            }
            // Node 6
            if (progress >= 74 && !cellNodes[5].classList.contains('revealed')) {
                cellNodes[5].classList.add('revealed');
            }
            // Node 7 (Abnormal)
            if (progress >= 84 && !cellNodes[6].classList.contains('revealed')) {
                cellNodes[6].classList.add('revealed');
                anomaliesCount++;
                hudAnomalies.textContent = anomaliesCount;
                hudStatus.innerHTML = "<span style='color: #ef4444;'>Anomalous mitosis localized</span>";
            }
            // Node 8
            if (progress >= 94 && !cellNodes[7].classList.contains('revealed')) {
                cellNodes[7].classList.add('revealed');
            }
            
            // End simulation
            if (progress >= 100) {
                clearInterval(scanInterval);
                scannerBeam.classList.remove('active');
                specimenImage.classList.remove('scanning');
                hudStatus.innerHTML = "<span style='color: #2dd4bf; font-weight:700;'>Scan Complete. 3 Anomalies localized.</span>";
                hudConfidence.textContent = "96.8% (Clinical Grade)";
                
                // Toggle Button Display
                startScanBtn.style.display = 'none';
                resetScanBtn.style.display = 'flex';
            }
        }, 100);
    };

    const resetScanSimulation = () => {
        clearInterval(scanInterval);
        
        // Reset progress and HUD
        scannerProgressFill.style.width = '0%';
        hudStatus.textContent = "Ready";
        hudProcessed.textContent = "0 / 24";
        hudConfidence.textContent = "--";
        hudAnomalies.textContent = "0";
        
        // Hide lasers and nodes
        scannerBeam.classList.remove('active');
        specimenImage.classList.remove('scanning');
        cellNodes.forEach(node => node.classList.remove('revealed'));
        
        // Reset Buttons
        startScanBtn.disabled = false;
        startScanBtn.style.opacity = '1';
        startScanBtn.style.display = 'flex';
        resetScanBtn.style.display = 'none';
    };

    if (startScanBtn) startScanBtn.addEventListener('click', startScanSimulation);
    if (resetScanBtn) resetScanBtn.addEventListener('click', resetScanSimulation);

    // ==========================================
    // 5. Interactive FAQ Accordion
    // ==========================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items for a clean single-open accordion feel
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherIcon = otherItem.querySelector('.faq-icon');
                    otherAnswer.style.display = 'none';
                    if (otherIcon) otherIcon.textContent = 'add';
                }
            });

            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                answer.style.display = 'none';
                icon.textContent = 'add';
            } else {
                item.classList.add('active');
                answer.style.display = 'block';
                icon.textContent = 'remove';
            }
        });
    });

    // ==========================================
    // 6. Booking Modal Overlay
    // ==========================================
    const bookingModal = document.getElementById('bookingModal');
    const modalClose = document.getElementById('modalClose');
    const bookingForm = document.getElementById('bookingForm');
    const modalSuccessState = document.getElementById('modalSuccessState');
    const modalTriggers = document.querySelectorAll('.trigger-modal');

    const openModal = (e) => {
        e.preventDefault();

        if (!bookingModal) return;

        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        bookingForm.classList.remove('hidden');
        modalSuccessState.classList.remove('active');
        bookingForm.reset();
    };

    const closeModal = () => {
        if (!bookingModal) return;

        bookingModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', openModal);
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);

    if (bookingModal) {
        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                closeModal();
            }
        });
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            bookingForm.classList.add('hidden');
            modalSuccessState.classList.add('active');
            setTimeout(() => {
                if (bookingModal.classList.contains('active') && modalSuccessState.classList.contains('active')) {
                    closeModal();
                }
            }, 5000);
        });
    }

    // ==========================================
    // 7. Contact Modal Overlay
    // ==========================================
    const contactModal = document.getElementById('contactModal');
    const contactModalClose = document.getElementById('contactModalClose');
    const contactForm = document.getElementById('contactForm');
    const contactSuccessState = document.getElementById('contactSuccessState');

    const openContactModal = (e) => {
        if (e) e.preventDefault();
        if (!contactModal) return;

        contactModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        contactForm.classList.remove('hidden');
        contactSuccessState.classList.remove('active');
        contactForm.reset();
    };

    const closeContactModal = () => {
        if (!contactModal) return;

        contactModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    const contactTriggers = document.querySelectorAll('.contact-trigger');
    contactTriggers.forEach(trigger => {
        trigger.addEventListener('click', openContactModal);
    });

    if (contactModalClose) contactModalClose.addEventListener('click', closeContactModal);

    if (contactModal) {
        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                closeContactModal();
            }
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            contactForm.classList.add('hidden');
            contactSuccessState.classList.add('active');
            setTimeout(() => {
                if (contactModal.classList.contains('active') && contactSuccessState.classList.contains('active')) {
                    closeContactModal();
                }
            }, 4000);
        });
    }
});
