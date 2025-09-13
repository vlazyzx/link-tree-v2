/**
 * 🚀 Modern JavaScript untuk Bio Links VlazyZx
 * Fitur: Theme Toggle, Clipboard Copy, Animations, Sound Effects
 */

class BioLinksApp {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.startAnimations();
    }

    /**
     * 🎬 Inisialisasi aplikasi
     */
    init() {
        this.setupTheme();
        this.showLoadingAnimation();
        this.setupCursorFollower();
        this.setupScrollAnimations();
        console.log('🎉 VlazyZx Bio Links App initialized!');
    }

    /**
     * 🌓 Setup theme toggle dengan animasi smooth
     */
    setupTheme() {
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;
        const themeIcon = themeToggle?.querySelector('i');
        
        if (!themeToggle || !themeIcon) return;

        // Load saved theme atau default ke dark
        const savedTheme = localStorage.getItem('vlazyzx-theme') || 'dark';
        body.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);

        // Theme toggle event listener
        themeToggle.addEventListener('click', () => {
            const currentTheme = body.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            // Tambah transition class
            body.classList.add('theme-transitioning');

            // Animasi button
            themeToggle.style.transform = 'scale(0.85) rotate(180deg)';
            
            setTimeout(() => {
                body.setAttribute('data-theme', newTheme);
                localStorage.setItem('vlazyzx-theme', newTheme);
                this.updateThemeIcon(newTheme);
                this.playSound('toggle');
                
                // Remove transition class
                setTimeout(() => {
                    body.classList.remove('theme-transitioning');
                }, 300);
            }, 150);

            // Reset button transform
            setTimeout(() => {
                themeToggle.style.transform = '';
            }, 300);
        });
    }

    /**
     * 🎨 Update theme icon
     */
    updateThemeIcon(theme) {
        const themeIcon = document.querySelector('#themeToggle i');
        if (themeIcon) {
            themeIcon.className = theme === 'dark' ? 'ph ph-sun' : 'ph ph-moon';
        }
    }

    /**
     * 📋 Setup clipboard functionality
     */
    setupClipboard() {
        const linkCards = document.querySelectorAll(".link-card");

        linkCards.forEach((card, index) => {
            // Set animation delay
            card.style.animationDelay = `${index * 0.1 + 0.4}s`;

            card.addEventListener("click", (e) => {
                e.preventDefault();
                
                const url = card.getAttribute('data-url');
                const shouldOpen = card.getAttribute('data-open') === 'true';
                
                if (!url) return;

                // Create ripple effect
                this.createRippleEffect(e, card);

                // Handle action based on type
                if (shouldOpen) {
                    // Open link in new tab
                    window.open(url, '_blank');
                    this.showToast('🔗 Link dibuka di tab baru!', 'info');
                    this.playSound('open');
                } else {
                    // Copy to clipboard
                    this.copyToClipboard(url, card);
                }

                // Button press animation
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 150);
            });
        });
    }

    /**
     * 🌊 Create ripple effect pada click
     */
    createRippleEffect(event, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.className = 'ripple-effect';
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            pointer-events: none;
            z-index: 100;
        `;

        element.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    /**
     * 📋 Copy text to clipboard
     */
    async copyToClipboard(text, sourceElement) {
        try {
            await navigator.clipboard.writeText(text);
            
            // Get link name for toast
            const linkName = sourceElement.querySelector('.link-text')?.textContent || 'Link';
            this.showToast(`✅ ${linkName} berhasil disalin!`, 'success');
            this.playSound('copy');
            
            // Visual feedback
            sourceElement.classList.add('copied');
            setTimeout(() => {
                sourceElement.classList.remove('copied');
            }, 1000);
            
        } catch (error) {
            // Fallback for older browsers
            this.fallbackCopyToClipboard(text);
            this.showToast('📋 Link berhasil disalin!', 'success');
            this.playSound('copy');
        }
    }

    /**
     * 📋 Fallback clipboard method
     */
    fallbackCopyToClipboard(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.cssText = 'position:fixed;opacity:0;top:0;left:0;';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
        } catch (error) {
            console.error('Fallback copy failed:', error);
        }
        
        document.body.removeChild(textArea);
    }

    /**
     * 🔔 Show toast notification
     */
    showToast(message, type = 'info', duration = 3000) {
        const toast = document.getElementById('toast');
        const toastId = `toast-${Date.now()}`;
        
        const toastElement = document.createElement('div');
        toastElement.className = `toast-container toast-${type}`;
        toastElement.setAttribute('data-toast-id', toastId);
        toastElement.innerHTML = `
            <div class="toast-content">
                <span>${message}</span>
                <button class="toast-close" onclick="this.closest('.toast-container').remove()">×</button>
            </div>
        `;

        toast.appendChild(toastElement);

        // Auto remove toast
        setTimeout(() => {
            const toastToRemove = document.querySelector(`[data-toast-id="${toastId}"]`);
            if (toastToRemove) {
                toastToRemove.classList.add('toast-gone');
                setTimeout(() => {
                    if (toastToRemove.parentNode) {
                        toastToRemove.parentNode.removeChild(toastToRemove);
                    }
                }, 400);
            }
        }, duration);
    }

    /**
     * 🎵 Play sound effects
     */
    playSound(type) {
        if (!('AudioContext' in window) && !('webkitAudioContext' in window)) {
            return;
        }

        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            const sounds = {
                copy: { frequency: 800, duration: 0.15 },
                toggle: { frequency: 600, duration: 0.2 },
                hover: { frequency: 400, duration: 0.1 },
                open: { frequency: 1000, duration: 0.1 }
            };

            const sound = sounds[type] || sounds.hover;

            oscillator.frequency.setValueAtTime(sound.frequency, audioContext.currentTime);
            oscillator.type = 'sine';

            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + sound.duration);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + sound.duration);
        } catch (error) {
            // Ignore audio errors
            console.debug('Audio not supported:', error);
        }
    }

    /**
     * 🎨 Setup social media icons animation
     */
    setupSocialIcons() {
        const socialLinks = document.querySelectorAll(".sosmed a");
        
        socialLinks.forEach((link) => {
            const icon = link.querySelector('i');
            
            if (!icon) return;

            link.addEventListener("mouseenter", () => {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                
                // Ubah ke filled icon
                const iconClass = icon.className;
                if (iconClass.includes('ph-tiktok-logo')) {
                    icon.className = 'ph-fill ph-tiktok-logo';
                } else if (iconClass.includes('ph-instagram-logo')) {
                    icon.className = 'ph-fill ph-instagram-logo';
                } else if (iconClass.includes('ph-github-logo')) {
                    icon.className = 'ph-fill ph-github-logo';
                } else {
                    icon.className = icon.className.replace('ph ', 'ph-fill ');
                }
                
                this.playSound('hover');
                
                // Glow effect
                link.style.boxShadow = '0 0 30px rgba(99, 102, 241, 0.6)';
            });
            
            link.addEventListener("mouseleave", () => {
                icon.style.transform = '';
                
                // Kembali ke outline icon
                icon.className = icon.className.replace('ph-fill', 'ph');
                
                link.style.boxShadow = '';
            });
            
            // Click animation
            link.addEventListener("click", () => {
                link.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    link.style.transform = '';
                }, 150);
                
                this.playSound('open');
            });
        });
    }

    /**
     * ✨ Setup scroll animations
     */
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                } else {
                    entry.target.classList.remove('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements
        const elementsToAnimate = document.querySelectorAll('.link-card, .sosmed, .profile-section, .copyright');
        elementsToAnimate.forEach(el => {
            observer.observe(el);
        });
    }

    /**
     * 🖱️ Setup cursor follower
     */
    setupCursorFollower() {
        // Only on desktop
        if (window.innerWidth <= 768) return;

        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        document.body.appendChild(cursor);

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animateCursor = () => {
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            requestAnimationFrame(animateCursor);
        };

        animateCursor();

        // Cursor hover effects
        const hoverElements = document.querySelectorAll('a, button, .link-card, .theme-toggle');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.background = 'radial-gradient(circle, rgba(99, 102, 241, 1), rgba(139, 92, 246, 0.6))';
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.background = 'radial-gradient(circle, rgba(99, 102, 241, 0.8), rgba(139, 92, 246, 0.4))';
            });
        });
    }

    /**
     * 🎬 Show loading animation
     */
    showLoadingAnimation() {
        const loader = document.createElement('div');
        loader.id = 'page-loader';
        loader.innerHTML = `
            <div class="loader-content" style="
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 1rem;
                color: var(--text-primary);
                font-family: 'Inter', sans-serif;
            ">
                <div class="loader-spinner" style="
                    width: 50px;
                    height: 50px;
                    border: 3px solid var(--glass-border);
                    border-top: 3px solid var(--accent-primary);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                "></div>
                <p style="font-size: 1.1rem; opacity: 0.8;">Loading VlazyZx Bio...</p>
            </div>
        `;
        
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--bg-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            transition: opacity 0.5s ease;
        `;

        document.body.appendChild(loader);

        // Remove loader after delay
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                if (loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                }
            }, 500);
        }, 1500);
    }

    /**
     * 🎆 Start background animations
     */
    startAnimations() {
        // Parallax scroll effect
        let ticking = false;
        
        const updateParallax = () => {
            const scrolled = window.pageYOffset;
            const bgText = document.querySelector(".bg-text-animation");
            
            if (bgText) {
                const offset = scrolled * 0.3;
                bgText.style.transform = `translateX(${offset}px) rotate(${offset * 0.05}deg)`;
                bgText.style.opacity = Math.max(0.1, 1 - scrolled / 1000);
            }
            
            ticking = false;
        };
        
        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        };
        
        document.addEventListener("scroll", requestTick);
    }

    /**
     * ⌨️ Setup keyboard shortcuts
     */
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl+K or Cmd+K untuk toggle theme
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                document.getElementById('themeToggle')?.click();
            }
            
            // Escape untuk close all toasts
            if (e.key === 'Escape') {
                const toasts = document.querySelectorAll('.toast-container');
                toasts.forEach(toast => toast.remove());
            }
        });
    }

    /**
     * 🎯 Setup semua event listeners
     */
    setupEventListeners() {
        // Setup main features
        this.setupClipboard();
        this.setupSocialIcons();
        this.setupKeyboardShortcuts();
        
        // Handle staggered animations for cards
        const linkCards = document.querySelectorAll('.link-card');
        linkCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1 + 0.4}s`;
        });
        
        // Handle window resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                // Recreate cursor follower on desktop
                const existingCursor = document.querySelector('.custom-cursor');
                if (existingCursor) {
                    existingCursor.remove();
                    this.setupCursorFollower();
                }
            }, 250);
        });

        console.log('✅ All event listeners setup complete!');
    }
}

// 🚀 Initialize aplikasi saat DOM ready
document.addEventListener('DOMContentLoaded', () => {
    new BioLinksApp();
});

// 🎨 Inject additional CSS untuk animations
const additionalCSS = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .copied {
        transform: scale(1.05) !important;
        box-shadow: 0 0 30px rgba(34, 197, 94, 0.5) !important;
        border-color: #22c55e !important;
    }
    
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    .link-card {
        position: relative;
        overflow: hidden;
    }
`;

// Inject CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalCSS;
document.head.appendChild(styleSheet);