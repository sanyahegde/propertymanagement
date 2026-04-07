// ===========================
// Premier Property Management
// Client-side JavaScript
// ===========================

document.addEventListener('DOMContentLoaded', () => {

  // --- Sticky Header ---
  const header = document.getElementById('siteHeader');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // --- Mobile Navigation ---
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');

  if (hamburger && mainNav) {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    function toggleNav() {
      hamburger.classList.toggle('active');
      mainNav.classList.toggle('open');
      overlay.classList.toggle('active');
      document.body.style.overflow = mainNav.classList.contains('open') ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleNav);
    overlay.addEventListener('click', toggleNav);

    // Close on nav link click
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (mainNav.classList.contains('open')) toggleNav();
      });
    });
  }

  // --- Contact Form ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = document.getElementById('formStatus');
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;

      btn.textContent = 'Sending...';
      btn.disabled = true;
      status.className = 'form-status';
      status.style.display = 'none';

      try {
        const data = Object.fromEntries(new FormData(contactForm));
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        const result = await res.json();

        if (res.ok) {
          status.textContent = result.message;
          status.className = 'form-status success';
          contactForm.reset();
        } else {
          status.textContent = result.error;
          status.className = 'form-status error';
        }
      } catch {
        status.textContent = 'Something went wrong. Please try again.';
        status.className = 'form-status error';
      }

      status.style.display = 'block';
      btn.textContent = originalText;
      btn.disabled = false;
    });
  }

  // --- Get Started Form ---
  const getStartedForm = document.getElementById('getStartedForm');
  if (getStartedForm) {
    getStartedForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = document.getElementById('gsFormStatus');
      const btn = getStartedForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;

      btn.textContent = 'Sending...';
      btn.disabled = true;
      status.className = 'form-status';
      status.style.display = 'none';

      try {
        const data = Object.fromEntries(new FormData(getStartedForm));
        const res = await fetch('/api/get-started', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        const result = await res.json();

        if (res.ok) {
          status.textContent = result.message;
          status.className = 'form-status success';
          getStartedForm.reset();
        } else {
          status.textContent = result.error;
          status.className = 'form-status error';
        }
      } catch {
        status.textContent = 'Something went wrong. Please try again.';
        status.className = 'form-status error';
      }

      status.style.display = 'block';
      btn.textContent = originalText;
      btn.disabled = false;
    });
  }

  // --- Testimonial Slider ---
  const slider = document.getElementById('testimonialSlider');
  if (slider) {
    const track = slider.querySelector('.testimonial-track');
    const cards = track.querySelectorAll('.testimonial-card');
    const dotsContainer = document.getElementById('testimonialDots');

    if (cards.length > 0) {
      let currentSlide = 0;
      let slidesPerView = 3;

      function updateSlidesPerView() {
        if (window.innerWidth <= 768) slidesPerView = 1;
        else if (window.innerWidth <= 1024) slidesPerView = 2;
        else slidesPerView = 3;
      }

      function getTotalSlides() {
        return Math.max(1, Math.ceil(cards.length / slidesPerView));
      }

      function buildDots() {
        dotsContainer.innerHTML = '';
        const total = getTotalSlides();
        for (let i = 0; i < total; i++) {
          const dot = document.createElement('span');
          dot.className = 'dot' + (i === currentSlide ? ' active' : '');
          dot.addEventListener('click', () => goToSlide(i));
          dotsContainer.appendChild(dot);
        }
      }

      function goToSlide(index) {
        currentSlide = index;
        const offset = -(currentSlide * (100 / getTotalSlides()) * getTotalSlides() / slidesPerView) * slidesPerView;
        track.style.transform = `translateX(${-(currentSlide * 100 / getTotalSlides()) * getTotalSlides() * (100 / cards.length) / 100}%)`;

        // Simpler calculation: move by the width of slidesPerView cards
        const cardWidthPercent = 100 / cards.length;
        track.style.transform = `translateX(-${currentSlide * slidesPerView * cardWidthPercent}%)`;

        dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
          d.classList.toggle('active', i === currentSlide);
        });
      }

      // Auto-advance
      let autoPlay = setInterval(() => {
        currentSlide = (currentSlide + 1) % getTotalSlides();
        goToSlide(currentSlide);
      }, 5000);

      slider.addEventListener('mouseenter', () => clearInterval(autoPlay));
      slider.addEventListener('mouseleave', () => {
        autoPlay = setInterval(() => {
          currentSlide = (currentSlide + 1) % getTotalSlides();
          goToSlide(currentSlide);
        }, 5000);
      });

      // Setup card widths for slider
      function setupSlider() {
        updateSlidesPerView();
        const gap = 28;
        cards.forEach(card => {
          card.style.flex = `0 0 calc(${100 / slidesPerView}% - ${gap * (slidesPerView - 1) / slidesPerView}px)`;
          card.style.marginRight = `${gap}px`;
        });
        currentSlide = 0;
        buildDots();
        goToSlide(0);
      }

      setupSlider();
      window.addEventListener('resize', setupSlider);
    }
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
