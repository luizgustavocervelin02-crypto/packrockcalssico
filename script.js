/* ==========================================================================
   ROCK CLASSICS - Dynamic Client Scripts & Meta Pixel Checkout Tracking
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. DYNAMIC TODAY DATE IN PORTUGUESE (EX: "06 de agosto")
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

  // 4. META PIXEL INITIATE CHECKOUT TRACKING FUNCTION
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

    // Redirect after slight delay to ensure pixel fires
    setTimeout(() => {
      window.location.href = url;
    }, 150);
  };

  // 5. ATTACH PIXEL & CHECKOUT LINKS TO ALL PURCHASE BUTTONS
  const essentialBtn = document.getElementById('btn-essential-plan');
  const recoveryPopup = document.getElementById('recovery-popup');
  const closePopupBtn = document.getElementById('close-popup-btn');
  const secondaryPopupBtn = document.getElementById('secondary-popup-btn');
  let popupShown = false;

  // Essential Plan Button -> Trigger Recovery Downsell Popup
  if (essentialBtn && recoveryPopup) {
    essentialBtn.addEventListener('click', (e) => {
      e.preventDefault();
      recoveryPopup.style.display = 'flex';
      popupShown = true;
    });
  }

  // Close Popup Actions
  if (closePopupBtn && recoveryPopup) {
    closePopupBtn.addEventListener('click', () => {
      recoveryPopup.style.display = 'none';
    });
  }

  // "Continuar com minha escolha" link inside Popup -> Go to Plano Essencial Checkout (R$ 9,90)
  if (secondaryPopupBtn) {
    secondaryPopupBtn.addEventListener('click', (e) => {
      trackAndRedirect('https://pay.lowify.com.br/checkout.php?product_id=EPd7rc', e);
    });
  }

  // Exit-Intent Trigger (Desktop mouseleave top)
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY < 10 && !popupShown && recoveryPopup) {
      recoveryPopup.style.display = 'flex';
      popupShown = true;
    }
  });

  // Attach InitiateCheckout event listeners to all links with data-checkout
  document.querySelectorAll('a[data-checkout]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const checkoutUrl = btn.getAttribute('data-checkout');
      if (checkoutUrl) {
        trackAndRedirect(checkoutUrl, e);
      }
    });
  });

});
