document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Mobile Menu Logic
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // Download Interaction
    const downloadBtn = document.getElementById('download-btn');
    const videoInput = document.getElementById('video-url');
    const statusMsg = document.getElementById('status-msg');
    const resultContainer = document.getElementById('result-container');

    downloadBtn.addEventListener('click', () => {
        const url = videoInput.value.trim();

        if (!url) {
            showStatus('Please enter a valid Sora video URL', 'error');
            shakeInput();
            return;
        }

        // Relaxed validation for demo purposes
        if (!url.includes('.') && !url.includes('sora')) {
            showStatus('That doesn\'t look like a valid URL', 'error');
            shakeInput();
            return;
        }

        // Hide previous result if any
        resultContainer.style.display = 'none';

        // Simulate Download Process
        startDownloadSimulation();
    });

    function showStatus(message, type) {
        statusMsg.textContent = message;
        statusMsg.className = 'input-status'; // Reset classes
        statusMsg.classList.add(`status-${type}`);

        setTimeout(() => {
            statusMsg.textContent = '';
            statusMsg.className = 'input-status';
        }, 3000);
    }

    function shakeInput() {
        const wrapper = document.querySelector('.input-wrapper');
        wrapper.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            wrapper.style.animation = 'none';
        }, 500);
    }

    function startDownloadSimulation() {
        const btn = document.getElementById('download-btn');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';
        btn.disabled = true;
        btn.style.opacity = '0.8';

        setTimeout(() => {
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Ready!';
            btn.style.background = '#00ff88';
            btn.style.color = '#000';
            showStatus('Video ready for download!', 'success');

            // Show Result
            resultContainer.style.display = 'block';
            // Scroll to result
            resultContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Reset button after a moment
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
                btn.style.background = '';
                btn.style.color = '';
                btn.style.opacity = '1';
                videoInput.value = '';
            }, 3000);
        }, 2000);
    }

    // Real Download Button Logic
    const realDownloadBtn = document.getElementById('real-download-btn');
    if (realDownloadBtn) {
        realDownloadBtn.addEventListener('click', (e) => {
            e.preventDefault();

            // Sample video URL (Public Domain / CC0)
            const sampleVideoUrl = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

            // Create a temporary link to trigger download
            const a = document.createElement('a');
            a.href = sampleVideoUrl;
            // Note: 'download' attribute only works for same-origin URLs or if the server sends correct headers.
            // For external URLs, it often opens in a new tab/plays the video.
            a.download = 'sora-video-sample.mp4';
            a.target = '_blank';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);

            // Visual feedback
            const originalText = realDownloadBtn.innerHTML;
            realDownloadBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Downloading...';

            setTimeout(() => {
                realDownloadBtn.innerHTML = originalText;
            }, 2000);
        });
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current
            item.classList.toggle('active');
        });
    });

    // Add shake animation keyframes dynamically
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(styleSheet);
});
