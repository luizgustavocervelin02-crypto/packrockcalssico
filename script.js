/* ==========================================================================
   ROCK CLASSICS - Client Script with CTA Smooth Scroll & Upgrade Popup Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. DYNAMIC TODAY DATE IN PORTUGUESE (EX: "07 de agosto")
  const dateElement = document.getElementById('current-date');
  if (dateElement) {
    const options = { day: '2-digit', month: 'long', year: 'numeric' };
    const today = new Date();
    dateElement.textContent = today.toLocaleDateString('pt-BR', options);
  }

  // 2. FAQ ACCORDION TOGGLE
  const faqItems = document.querySelectorAll('.faq-clean-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-clean-btn');
    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(otherItem => otherItem.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 3. VIDEO MODAL POPUP
  const playVideoBtn = document.getElementById('play-video-clean');
  const videoModal = document.getElementById('video-modal-clean');
  const closeVideoBtn = document.getElementById('close-modal-clean');

  if (playVideoBtn && videoModal && closeVideoBtn) {
    playVideoBtn.addEventListener('click', () => {
      videoModal.style.display = 'flex';
    });
    closeVideoBtn.addEventListener('click', () => {
      videoModal.style.display = 'none';
    });
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) {
        videoModal.style.display = 'none';
      }
    });
  }

  // 4. META PIXEL INITIATE CHECKOUT TRACKING & REDIRECT
  window.trackAndRedirect = function(url, event) {
    if (event) {
      event.preventDefault();
    }
    
    // Fire Meta Pixel InitiateCheckout Event
    if (typeof fbq === 'function') {
      try {
        fbq('track', 'InitiateCheckout');
      } catch (err) {
        console.warn('Meta Pixel error:', err);
      }
    }

    // Redirect after slight delay
    setTimeout(() => {
      window.location.href = url;
    }, 150);
  };

  // 5. ESSENTIAL PLAN BUTTON -> OPEN UPGRADE DECISION POPUP
  const essentialBtn = document.getElementById('btn-essential-plan');
  const recoveryPopup = document.getElementById('recovery-popup');
  const closePopupBtn = document.getElementById('close-popup-btn');

  if (essentialBtn && recoveryPopup) {
    essentialBtn.addEventListener('click', (e) => {
      e.preventDefault();
      recoveryPopup.style.display = 'flex';
    });
  }

  if (closePopupBtn && recoveryPopup) {
    closePopupBtn.addEventListener('click', () => {
      recoveryPopup.style.display = 'none';
    });
  }

  // Close popup if clicking on backdrop
  if (recoveryPopup) {
    recoveryPopup.addEventListener('click', (e) => {
      if (e.target === recoveryPopup) {
        recoveryPopup.style.display = 'none';
      }
    });
  }

  // 6. ATTACH CHECKOUT TRACKING TO LINKS WITH data-checkout
  document.querySelectorAll('a[data-checkout]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const checkoutUrl = btn.getAttribute('data-checkout');
      if (checkoutUrl) {
        trackAndRedirect(checkoutUrl, e);
      }
    });
  });

  // 7. SMOOTH SCROLL FOR ALL CTA LINKS LEADING TO #oferta
  document.querySelectorAll('a[href="#oferta"]').forEach(link => {
    if (link.id !== 'btn-essential-plan') {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const ofertaSec = document.getElementById('oferta');
        if (ofertaSec) {
          ofertaSec.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  });

});
