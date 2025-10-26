// Loading Screen JavaScript
class LoadingScreen {
    constructor() {
        this.progress = 0;
        this.messages = [
            "Adana Roleplay sunucusuna bağlanılıyor...",
            "Şehir haritası yükleniyor...",
            "Karakter verileri hazırlanıyor...",
            "Sunucu oyuncuları kontrol ediliyor...",
            "Roleplay kuralları yükleniyor...",
            "Hoş geldin! Adana'ya giriş yapılıyor..."
        ];
        this.currentMessageIndex = 0;
        this.isLoading = true;
        this.soundEnabled = false;
        
        this.init();
    }

    init() {
        this.setupElements();
        this.setupEventListeners();
        this.startLoading();
        this.createParticles();
    }

    setupElements() {
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
        this.loadingMessage = document.getElementById('loadingMessage');
        this.soundToggle = document.getElementById('soundToggle');
    }

    setupEventListeners() {
        // Sound toggle
        this.soundToggle.addEventListener('click', () => {
            this.toggleSound();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'm' || e.key === 'M') {
                this.toggleSound();
            }
        });
    }

    startLoading() {
        this.simulateLoading();
        this.cycleMessages();
    }

    simulateLoading() {
        const loadingInterval = setInterval(() => {
            if (this.progress < 100) {
                this.progress += Math.random() * 15 + 5; // Random progress increment
                
                if (this.progress > 100) {
                    this.progress = 100;
                }
                
                this.updateProgress();
                
                if (this.progress >= 100) {
                    clearInterval(loadingInterval);
                    this.completeLoading();
                }
            }
        }, 200);
    }

    updateProgress() {
        this.progressFill.style.width = `${this.progress}%`;
        this.progressText.textContent = `${Math.round(this.progress)}%`;
        
        // Add visual feedback for progress milestones
        if (this.progress >= 25 && this.progress < 30) {
            this.addProgressEffect();
        } else if (this.progress >= 50 && this.progress < 55) {
            this.addProgressEffect();
        } else if (this.progress >= 75 && this.progress < 80) {
            this.addProgressEffect();
        } else if (this.progress >= 95) {
            this.addProgressEffect();
        }
    }

    addProgressEffect() {
        // Create a ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 20px;
            height: 20px;
            background: rgba(78, 205, 196, 0.6);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        document.querySelector('.progress-container').appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    cycleMessages() {
        const messageInterval = setInterval(() => {
            if (this.currentMessageIndex < this.messages.length - 1) {
                this.currentMessageIndex++;
                this.updateMessage();
            } else {
                clearInterval(messageInterval);
            }
        }, 1500);

        // Update message based on progress
        const progressMessageInterval = setInterval(() => {
            if (this.progress < 25) {
                this.loadingMessage.textContent = this.messages[0];
            } else if (this.progress < 50) {
                this.loadingMessage.textContent = this.messages[1];
            } else if (this.progress < 75) {
                this.loadingMessage.textContent = this.messages[2];
            } else if (this.progress < 90) {
                this.loadingMessage.textContent = this.messages[3];
            } else if (this.progress < 100) {
                this.loadingMessage.textContent = this.messages[4];
            }
        }, 100);
    }

    updateMessage() {
        this.loadingMessage.style.opacity = '0';
        
        setTimeout(() => {
            this.loadingMessage.textContent = this.messages[this.currentMessageIndex];
            this.loadingMessage.style.opacity = '1';
        }, 250);
    }

    completeLoading() {
        this.loadingMessage.textContent = this.messages[5];
        
        // Add completion effects
        setTimeout(() => {
            this.addCompletionEffects();
        }, 500);
        
        // Simulate redirect to game (you can replace this with actual game loading)
        setTimeout(() => {
            this.redirectToGame();
        }, 2000);
    }

    addCompletionEffects() {
        // Add celebration particles
        for (let i = 0; i < 20; i++) {
            this.createCelebrationParticle();
        }
        
        // Add completion animation to logo
        const logoSpinner = document.querySelector('.logo-spinner');
        logoSpinner.style.animation = 'logoRotate 0.5s ease-in-out, logoGlow 0.5s ease-in-out';
        
        // Add success sound effect (if sound is enabled)
        if (this.soundEnabled) {
            this.playSuccessSound();
        }
    }

    createCelebrationParticle() {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${Math.random() * window.innerWidth}px;
            top: ${Math.random() * window.innerHeight}px;
            animation: celebrationParticle 2s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }

    createParticles() {
        // Create additional floating particles
        const particlesContainer = document.querySelector('.particles');
        
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 4 + 's';
            particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const soundBtn = this.soundToggle.querySelector('.sound-btn');
        soundBtn.textContent = this.soundEnabled ? '🔊' : '🔇';
        
        // Add visual feedback
        soundBtn.style.transform = 'scale(1.2)';
        setTimeout(() => {
            soundBtn.style.transform = 'scale(1)';
        }, 200);
    }

    playSuccessSound() {
        // Create a simple beep sound using Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.3);
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    }

    redirectToGame() {
        // Add fade out effect
        document.body.style.transition = 'opacity 1s ease-out';
        document.body.style.opacity = '0';
        
        setTimeout(() => {
            // Replace this with your actual game URL or loading logic
            console.log('Redirecting to game...');
            // window.location.href = 'your-game-url-here';
            
            // For demo purposes, restart the loading screen
            setTimeout(() => {
                location.reload();
            }, 1000);
        }, 1000);
    }
}

// Add CSS animations for new effects
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(4);
            opacity: 0;
        }
    }
    
    @keyframes celebrationParticle {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: scale(1) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize loading screen when page loads
document.addEventListener('DOMContentLoaded', () => {
    new LoadingScreen();
});

// Add some interactive features
document.addEventListener('click', (e) => {
    // Create click ripple effect
    const ripple = document.createElement('div');
    const rect = e.target.getBoundingClientRect();
    const size = 50;
    
    ripple.style.cssText = `
        position: fixed;
        left: ${e.clientX - size/2}px;
        top: ${e.clientY - size/2}px;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 0, 0, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: clickRipple 0.6s ease-out;
        pointer-events: none;
        z-index: 1000;
    `;
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
});

// Add click ripple animation
const clickStyle = document.createElement('style');
clickStyle.textContent = `
    @keyframes clickRipple {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(clickStyle);
