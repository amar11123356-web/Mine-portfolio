document.addEventListener('DOMContentLoaded', () => {
    
    // --- Initialize AOS Animations ---
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50
    });

    // --- Custom Cursor Logic ---
    const cursor = document.querySelector('.custom-cursor');
    const cursorGlow = document.querySelector('.custom-cursor-glow');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        // Slight delay for glow
        setTimeout(() => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        }, 50);
    });

    document.addEventListener('mousedown', () => cursorGlow.style.transform = 'translate(-50%, -50%) scale(0.8)');
    document.addEventListener('mouseup', () => cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)');

    const hoverTargets = document.querySelectorAll('a, button, input, textarea, select, .gallery-item, .ba-slider');
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorGlow.style.borderColor = 'var(--accent-primary)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorGlow.style.borderColor = 'var(--accent-secondary)';
        });
    });

    // --- Hero Video Mute Toggle ---
    const video = document.getElementById('hero-video');
    const muteBtn = document.getElementById('mute-toggle');
    
    if(video && muteBtn) {
        muteBtn.addEventListener('click', () => {
            if(video.muted) {
                video.muted = false;
                muteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i> Sound On';
                muteBtn.style.color = 'var(--accent-primary)';
                muteBtn.style.borderColor = 'var(--accent-primary)';
            } else {
                video.muted = true;
                muteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> Sound Off';
                muteBtn.style.color = 'var(--text-muted)';
                muteBtn.style.borderColor = 'var(--border-color)';
            }
        });
    }

    // --- Portfolio Gallery Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                    setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => item.style.display = 'none', 400);
                }
            });
        });
    });

    // --- Before/After Image Slider ---
    const slider = document.getElementById('ba-slider');
    const beforeImg = document.getElementById('before-img');
    const sliderBtn = document.getElementById('slider-button');
    const sliderDivider = document.getElementById('slider-divider');

    if(slider && beforeImg && sliderBtn && sliderDivider) {
        slider.addEventListener('input', (e) => {
            const val = e.target.value;
            beforeImg.style.clipPath = `polygon(0 0, ${val}% 0, ${val}% 100%, 0 100%)`;
            sliderBtn.style.left = `${val}%`;
            sliderDivider.style.left = `${val}%`;
        });
        
        // Sync videos
        const vids = document.querySelectorAll('.slider-item video');
        if (vids.length === 2) {
            vids[0].addEventListener('play', () => { if(vids[1].paused) vids[1].play(); });
            vids[0].addEventListener('pause', () => { if(!vids[1].paused) vids[1].pause(); });
            vids[0].addEventListener('seeked', () => { vids[1].currentTime = vids[0].currentTime; });
        }
    }

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-q');
        question.addEventListener('click', () => {
            const answer = item.querySelector('.faq-a');
            if (item.classList.contains('active')) {
                item.classList.remove('active');
                answer.style.display = 'none';
            } else {
                item.classList.add('active');
                answer.style.display = 'block';
            }
        });
    });

    // --- Backend Form Submission ---
    const form = document.getElementById('intake-form');
    if(form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
            
            const formData = {
                name: document.getElementById('form-name').value,
                email: document.getElementById('form-email').value,
                projectType: document.getElementById('form-type').value,
                footageSize: document.getElementById('form-size').value,
                deadline: document.getElementById('form-deadline').value,
                budgetRange: document.getElementById('form-budget').value,
                description: document.getElementById('form-desc').value
            };

            try {
                const response = await fetch('https://mine-portfolio-zprb.onrender.com/api/inquiries', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    btn.innerHTML = '<i class="fa-solid fa-check"></i> Project Initiated!';
                    btn.style.color = '#00f0ff';
                    btn.style.borderColor = '#00f0ff';
                    form.reset();
                } else {
                    btn.innerHTML = '<i class="fa-solid fa-xmark"></i> System Error';
                    btn.style.color = '#ff003c';
                }
            } catch (error) {
                console.error("Submission failed:", error);
                btn.innerHTML = '<i class="fa-solid fa-link-slash"></i> Offline';
                btn.style.color = '#ff003c';
            }
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.color = '';
                btn.style.borderColor = '';
            }, 3000);
        });
    }
});
