/**
 * Tejaswa Wadekar Portfolio - Interactive JavaScript Engine
 * Features: Neural Particle Network, Typewriter Effect, Animated Metrics,
 * Direct Reach-Out Form Dispatcher, and Copy Email.
 */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================================================
    // 1. Dynamic Neural Data Stream Canvas Animation
    // =========================================================================
    const canvas = document.getElementById('neuralCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = Math.min(Math.floor(window.innerWidth / 16), 85);
        const maxDistance = 150;
        let mouse = { x: null, y: null, radius: 180 };

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });

        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.7;
                this.vy = (Math.random() - 0.5) * 0.7;
                this.radius = Math.random() * 2 + 1;
                // Alternate between Cyan, Violet, and Emerald colors
                const colors = ['rgba(0, 242, 254, ', 'rgba(139, 92, 246, ', 'rgba(16, 185, 129, '];
                this.baseColor = colors[Math.floor(Math.random() * colors.length)];
                this.alpha = Math.random() * 0.6 + 0.2;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.baseColor + this.alpha + ')';
                ctx.shadowBlur = 10;
                ctx.shadowColor = this.baseColor + '0.8)';
                ctx.fill();
            }

            update() {
                // Mouse gravity attraction / repel
                if (mouse.x !== null && mouse.y !== null) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < mouse.radius) {
                        const force = (mouse.radius - dist) / mouse.radius;
                        this.x -= (dx / dist) * force * 1.5;
                        this.y -= (dy / dist) * force * 1.5;
                    }
                }

                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                this.draw();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function connectParticles() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.hypot(dx, dy);

                    if (dist < maxDistance) {
                        const opacity = 1 - (dist / maxDistance);
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(0, 242, 254, ${opacity * 0.18})`;
                        ctx.lineWidth = 1;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
            }
            connectParticles();
            requestAnimationFrame(animateCanvas);
        }

        animateCanvas();
    }

    // =========================================================================
    // 2. Typewriter Effect
    // =========================================================================
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
        const phrases = [
            'Agentic AI & Multi-Agent Swarms',
            'Petabyte-Scale ETL Pipelines',
            'AWS Bedrock & Claude GenAI Systems',
            'PySpark, Airflow & Snowflake Lakehouses',
            'Enterprise Intelligence Architectures',
            'Serverless Cloud Cost Optimization'
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 80;

        function type() {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40;
            } else {
                typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 90;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                typeSpeed = 2200; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        }

        type();
    }

    // =========================================================================
    // 3. Animated Metrics Counter (IntersectionObserver)
    // =========================================================================
    const metricNumbers = document.querySelectorAll('.metric-number');
    let metricsAnimated = false;

    const metricsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !metricsAnimated) {
                metricsAnimated = true;
                metricNumbers.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'), 10);
                    let count = 0;
                    const duration = 1800;
                    const stepTime = Math.max(Math.floor(duration / target), 30);

                    const timer = setInterval(() => {
                        count += 1;
                        counter.textContent = count;
                        if (count >= target) {
                            counter.textContent = target;
                            clearInterval(timer);
                        }
                    }, stepTime);
                });
            }
        });
    }, { threshold: 0.4 });

    const metricsSection = document.querySelector('.metrics-grid');
    if (metricsSection) {
        metricsObserver.observe(metricsSection);
    }

    // =========================================================================
    // 4. Navigation Bar Scroll Effects & Mobile Toggle
    // =========================================================================
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Nav Link Spy
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars-staggered');
                icon.classList.toggle('fa-xmark');
            }
        });

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('mobile-open');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars-staggered');
                    icon.classList.remove('fa-xmark');
                }
            });
        });
    }

    // =========================================================================
    // 5. Copy Email to Clipboard Feature
    // =========================================================================
    const btnCopyEmail = document.getElementById('btnCopyEmail');
    const copyTooltip = document.getElementById('copyTooltip');
    const myEmail = 'wadekartj@gmail.com';

    if (btnCopyEmail) {
        btnCopyEmail.addEventListener('click', () => {
            navigator.clipboard.writeText(myEmail).then(() => {
                if (copyTooltip) copyTooltip.textContent = 'Copied!';
                showToast('Email Copied', `${myEmail} copied to your clipboard.`);

                setTimeout(() => {
                    if (copyTooltip) copyTooltip.textContent = 'Copy';
                }, 2500);
            }).catch(() => {
                showToast('Email Address', myEmail);
            });
        });
    }

    // =========================================================================
    // 6. Smart Message Box Suggestions & Tab Autocomplete Engine
    // =========================================================================
    const messageInput = document.getElementById('userMessage');
    const ghostOverlay = document.getElementById('messageGhostOverlay');
    const ghostPrefix = document.getElementById('ghostPrefix');
    const ghostCompletion = document.getElementById('ghostCompletion');
    const tabSuggestionBadge = document.getElementById('tabSuggestionBadge');
    const textareaWrapper = document.getElementById('textareaSmartWrapper');
    const promptChips = document.querySelectorAll('.prompt-chip');
    const topicInput = document.getElementById('userSubject');

    if (messageInput && ghostOverlay && ghostCompletion && tabSuggestionBadge) {
        // Rich Library of contextual and proactive prompt completions
        const suggestionPool = [
            "Hi Tejaswa, I came across your impressive data engineering work at Sigmoid for the Pfizer project and would love to discuss a Senior Data Engineer opportunity with our team.",
            "Hi Tejaswa, I reviewed your multi-agent AI architectures and would like to explore a consulting collaboration on an Agentic AI / AWS Bedrock project.",
            "Hi Tejaswa, we are looking for deep expertise in PySpark, Snowflake, and real-time ETL pipelines. Are you available for a discussion?",
            "Hi Tejaswa, I love your portfolio and would like to schedule a 15-minute quick call to connect and exchange thoughts on modern data stacks.",
            "Hi Tejaswa, I'd like to discuss an opportunity regarding a Senior Data & AI Engineer position.",
            "Hi Tejaswa, I saw your portfolio and would love to connect regarding potential collaboration.",
            "Hi Tejaswa, are you currently available for freelance consulting or full-time engineering roles?",
            "Hi Tejaswa, we are building an autonomous agentic AI system and would like your architectural guidance.",
            "Hi Tejaswa, can we schedule a quick discovery call this week to discuss our cloud data infrastructure?",
            "I would like to explore potential collaboration on a modern data pipeline and AI swarm project.",
            "Are you currently open to new opportunities and full-time senior engineering roles?",
            "Can we schedule a discovery call to discuss our cloud data migration and automation needs?",
            "We have an open role for a Lead Data Engineer and think your skillset is an exceptional match.",
            "Let's connect to discuss building scalable ETL pipelines with Airflow, PySpark, and Databricks.",
            "I am interested in collaborating on scalable lakehouses and autonomous LLM agents."
        ];

        let activeSuggestion = null;
        let isFocused = false;

        function getContextualDefault() {
            const subjectVal = (topicInput ? topicInput.value.trim().toLowerCase() : '');
            if (subjectVal.includes('agent') || subjectVal.includes('genai') || subjectVal.includes('ai')) {
                return suggestionPool[1];
            } else if (subjectVal.includes('lakehouse') || subjectVal.includes('etl') || subjectVal.includes('pyspark') || subjectVal.includes('pipeline')) {
                return suggestionPool[2];
            } else if (subjectVal.includes('call') || subjectVal.includes('connect') || subjectVal.includes('chat')) {
                return suggestionPool[3];
            }
            return suggestionPool[0];
        }

        function updateGhostSuggestion() {
            const val = messageInput.value;

            // If empty and focused, offer contextual starter
            if (val === '') {
                if (isFocused) {
                    const defaultSugg = getContextualDefault();
                    activeSuggestion = defaultSugg;
                    ghostPrefix.textContent = '';
                    ghostCompletion.textContent = defaultSugg;
                    tabSuggestionBadge.classList.remove('hidden');
                    const badgeLabel = tabSuggestionBadge.querySelector('.badge-label');
                    if (badgeLabel) badgeLabel.innerHTML = 'Press <kbd class="kbd-tab">Tab ⇥</kbd> to complete';
                    if (textareaWrapper) textareaWrapper.classList.add('has-ghost');
                } else {
                    clearGhost();
                }
                return;
            }

            const lowerVal = val.toLowerCase();

            // Find matching suggestion that starts with or contains prefix
            let match = suggestionPool.find(s => s.toLowerCase().startsWith(lowerVal));

            // If not direct prefix, check if current text matches the beginning of a sentence inside pool
            if (!match) {
                match = suggestionPool.find(s => s.toLowerCase().includes(lowerVal) && s.toLowerCase().indexOf(lowerVal) < 15);
            }

            if (match && match.length > val.length) {
                // If match starts with val (case-insensitive)
                if (match.toLowerCase().startsWith(lowerVal)) {
                    activeSuggestion = val + match.substring(val.length);
                    ghostPrefix.textContent = val;
                    ghostCompletion.textContent = match.substring(val.length);
                } else {
                    activeSuggestion = match;
                    ghostPrefix.textContent = val;
                    ghostCompletion.textContent = ' — ' + match;
                }

                tabSuggestionBadge.classList.remove('hidden');
                const badgeLabel = tabSuggestionBadge.querySelector('.badge-label');
                if (badgeLabel) badgeLabel.innerHTML = 'Press <kbd class="kbd-tab">Tab ⇥</kbd> to complete';
                if (textareaWrapper) textareaWrapper.classList.add('has-ghost');
            } else {
                clearGhost();
            }
        }

        function clearGhost() {
            activeSuggestion = null;
            ghostPrefix.textContent = '';
            ghostCompletion.textContent = '';
            tabSuggestionBadge.classList.add('hidden');
            tabSuggestionBadge.classList.remove('accepted');
            if (textareaWrapper) textareaWrapper.classList.remove('has-ghost');
        }

        function acceptSuggestion() {
            if (!activeSuggestion) return;
            messageInput.value = activeSuggestion;
            messageInput.selectionStart = messageInput.selectionEnd = messageInput.value.length;
            
            // Clear any field errors
            const msgErr = document.getElementById('messageError');
            if (msgErr) msgErr.textContent = '';

            // Visual feedback on badge
            tabSuggestionBadge.classList.add('accepted');
            const badgeLabel = tabSuggestionBadge.querySelector('.badge-label');
            if (badgeLabel) badgeLabel.innerHTML = '<i class="fa-solid fa-check"></i> Auto-completed!';
            
            setTimeout(() => {
                clearGhost();
            }, 1400);

            messageInput.focus();
        }

        // Intercept Tab key in textarea
        messageInput.addEventListener('keydown', (e) => {
            if (e.key === 'Tab' && !e.shiftKey) {
                if (activeSuggestion && messageInput.value.length < activeSuggestion.length) {
                    e.preventDefault();
                    acceptSuggestion();
                }
            } else if (e.key === 'Escape') {
                clearGhost();
            }
        });

        // Dynamic typing listener
        messageInput.addEventListener('input', () => {
            updateGhostSuggestion();
        });

        // Focus & Blur
        messageInput.addEventListener('focus', () => {
            isFocused = true;
            updateGhostSuggestion();
        });

        messageInput.addEventListener('blur', () => {
            isFocused = false;
            // Delay clear so clicks on badge can register
            setTimeout(() => {
                if (!isFocused && messageInput.value.trim() === '') {
                    clearGhost();
                }
            }, 250);
        });

        // Click / Touch on floating Tab badge
        tabSuggestionBadge.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            acceptSuggestion();
        });

        tabSuggestionBadge.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                acceptSuggestion();
            }
        });

        // Sync scroll positions
        messageInput.addEventListener('scroll', () => {
            ghostOverlay.scrollTop = messageInput.scrollTop;
            ghostOverlay.scrollLeft = messageInput.scrollLeft;
        });

        // Quick Suggestion Chips Click
        promptChips.forEach(chip => {
            chip.addEventListener('click', () => {
                const topic = chip.getAttribute('data-topic');
                const msg = chip.getAttribute('data-msg');

                promptChips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');

                if (topicInput && topic) {
                    topicInput.value = topic;
                }

                if (msg) {
                    messageInput.value = msg;
                    messageInput.selectionStart = messageInput.selectionEnd = messageInput.value.length;
                    
                    const msgErr = document.getElementById('messageError');
                    if (msgErr) msgErr.textContent = '';
                }

                clearGhost();
                messageInput.focus();
            });
        });

        // If subject topic changes, re-evaluate default suggestion
        if (topicInput) {
            topicInput.addEventListener('input', () => {
                if (messageInput.value === '' && isFocused) {
                    updateGhostSuggestion();
                }
            });
        }
    }

    // =========================================================================
    // 7. Direct Contact Form Submission Handler
    // =========================================================================
    const contactForm = document.getElementById('contactForm');
    const btnSubmitForm = document.getElementById('btnSubmitForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Form inputs
            const nameInput = document.getElementById('userName');
            const emailInput = document.getElementById('userEmail');
            const topicInput = document.getElementById('userSubject');
            const messageInput = document.getElementById('userMessage');

            // Reset field errors
            document.getElementById('nameError').textContent = '';
            document.getElementById('emailError').textContent = '';
            document.getElementById('messageError').textContent = '';
            formFeedback.className = 'form-feedback hidden';

            let hasError = false;

            if (!nameInput.value.trim()) {
                document.getElementById('nameError').textContent = 'Please enter your name.';
                hasError = true;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                document.getElementById('emailError').textContent = 'Please enter a valid email address.';
                hasError = true;
            }

            if (!messageInput.value.trim() || messageInput.value.trim().length < 5) {
                document.getElementById('messageError').textContent = 'Please enter a message (at least 5 characters).';
                hasError = true;
            }

            if (hasError) return;

            // UI Sending State
            const btnText = btnSubmitForm.querySelector('.btn-text');
            const btnSpinner = btnSubmitForm.querySelector('.btn-spinner');
            btnSubmitForm.disabled = true;
            btnText.classList.add('hidden');
            btnSpinner.classList.remove('hidden');

            const formData = new FormData(contactForm);

            try {
                // Submit directly to FormSubmit AJAX endpoint
                const response = await fetch('https://formsubmit.co/ajax/wadekartj@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json'
                    },
                    body: formData
                });

                const result = await response.json();

                if (response.ok || result.success === "true" || result.success === true) {
                    // Success
                    formFeedback.className = 'form-feedback success';
                    formFeedback.innerHTML = '<i class="fa-solid fa-circle-check"></i> <strong>Message sent successfully!</strong> It has been delivered directly to Tejaswa\'s inbox (wadekartj@gmail.com).';
                    showToast('Message Sent', 'Your email was sent directly to Tejaswa Wadekar.');
                    contactForm.reset();
                } else {
                    throw new Error(result.message || 'Unable to submit at this time.');
                }
            } catch (err) {
                // Non-intrusive feedback without opening mailto automatically
                formFeedback.className = 'form-feedback error';
                formFeedback.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Could not send directly. You can email directly at <a href="mailto:wadekartj@gmail.com" style="color: #00f2fe; text-decoration: underline;">wadekartj@gmail.com</a>.`;
                showToast('Notice', 'Direct delivery issue. Please email wadekartj@gmail.com');
            } finally {
                btnSubmitForm.disabled = false;
                btnText.classList.remove('hidden');
                btnSpinner.classList.add('hidden');
            }
        });
    }

    // =========================================================================
    // 7. Toast Notification Engine
    // =========================================================================
    function showToast(title, desc) {
        const toast = document.getElementById('toastNotification');
        const toastTitle = document.getElementById('toastTitle');
        const toastDesc = document.getElementById('toastDesc');

        if (toast && toastTitle && toastDesc) {
            toastTitle.textContent = title;
            toastDesc.textContent = desc;
            toast.classList.remove('hidden');

            setTimeout(() => {
                toast.classList.add('hidden');
            }, 4000);
        }
    }

    // Update footer copyright year dynamically
    const currentYearEl = document.getElementById('currentYear');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }
});
