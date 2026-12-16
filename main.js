(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    }));
  }

  document.querySelectorAll('[data-interest]').forEach(link => {
    link.addEventListener('click', () => {
      const select = document.querySelector('select[name="interest"]');
      if (select) select.value = link.dataset.interest;
    });
  });

  const form = document.getElementById('enquiryForm');
  const status = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const lines = [
        'Hello Wave & Brave, I would like to enquire:',
        `Name: ${data.get('name') || ''}`,
        `Phone: ${data.get('phone') || ''}`,
        `Email: ${data.get('email') || ''}`,
        `Experience: ${data.get('interest') || 'Not selected'}`,
        `Preferred date: ${data.get('date') || 'Flexible'}`,
        `Guests: ${data.get('guests') || 'Not specified'}`,
        `Message: ${data.get('message') || 'Please contact me with available options.'}`
      ];
      const url = `https://wa.me/971545194959?text=${encodeURIComponent(lines.join('\n'))}`;
      if (status) status.textContent = 'Opening WhatsApp with your enquiry details…';
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
  // Offers carousel: automatic right-to-left movement, with accessible manual controls.
  const offersCarousel = document.getElementById('offersCarousel');
  if (offersCarousel) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cardDistance = () => {
      const card = offersCarousel.querySelector('.offer-card');
      const gap = parseFloat(getComputedStyle(offersCarousel).columnGap || '17') || 17;
      return card ? card.getBoundingClientRect().width + gap : offersCarousel.clientWidth * 0.85;
    };
    const nextOffer = (behavior = 'smooth') => {
      const maxScroll = offersCarousel.scrollWidth - offersCarousel.clientWidth;
      if (Math.abs(offersCarousel.scrollLeft) >= maxScroll - 8) {
        offersCarousel.scrollTo({ left: 0, behavior });
      } else {
        offersCarousel.scrollBy({ left: -cardDistance(), behavior });
      }
    };
    document.querySelectorAll('[data-carousel="offers"]').forEach(button => {
      button.addEventListener('click', () => {
        const direction = Number(button.dataset.direction || 1);
        offersCarousel.scrollBy({ left: direction * cardDistance(), behavior: 'smooth' });
      });
    });
    let offerTimer = null;
    const stopAuto = () => { if (offerTimer) window.clearInterval(offerTimer); offerTimer = null; };
    const startAuto = () => {
      stopAuto();
      if (reducedMotion || document.hidden) return;
      offerTimer = window.setInterval(() => nextOffer('smooth'), 4200);
    };
    offersCarousel.addEventListener('mouseenter', stopAuto);
    offersCarousel.addEventListener('mouseleave', startAuto);
    offersCarousel.addEventListener('focusin', stopAuto);
    offersCarousel.addEventListener('focusout', startAuto);
    document.addEventListener('visibilitychange', () => document.hidden ? stopAuto() : startAuto());
    startAuto();
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})(); 
