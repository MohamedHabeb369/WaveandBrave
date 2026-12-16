
(() => {
  // Mobile navigation
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? '×' : '☰';
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = '☰';
      });
    });
  }

  // Select the relevant enquiry interest when a link is clicked
  document.querySelectorAll('[data-interest]').forEach(link => {
    link.addEventListener('click', () => {
      const select = document.querySelector('select[name="interest"]');

      if (select) {
        const requestedInterest = link.dataset.interest;
        const matchingOption = Array.from(select.options).find(
          option => option.value === requestedInterest
        );

        if (matchingOption) {
          select.value = requestedInterest;
        }
      }
    });
  });

  // WhatsApp enquiry form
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

      if (status) {
        status.textContent = 'Opening WhatsApp with your enquiry details…';
      }

      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // Offers carousel: automatic horizontal movement
  const offersCarousel = document.getElementById('offersCarousel');

  if (offersCarousel) {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Calculate one card width plus its gap
    const cardDistance = () => {
      const card = offersCarousel.querySelector('.offer-card');
      const styles = window.getComputedStyle(offersCarousel);

      const gap =
        parseFloat(styles.columnGap || styles.gap || '17') || 17;

      return card
        ? card.getBoundingClientRect().width + gap
        : offersCarousel.clientWidth * 0.85;
    };

    // Calculate the maximum horizontal scroll position
    const maxScroll = () => {
      return Math.max(
        0,
        offersCarousel.scrollWidth - offersCarousel.clientWidth
      );
    };

    // Move to the next offer; return to the beginning at the end
    const nextOffer = (behavior = 'smooth') => {
  const maxScroll = offersCarousel.scrollWidth - offersCarousel.clientWidth;

  if (offersCarousel.scrollLeft >= maxScroll - 8) {
    offersCarousel.scrollTo({ left: 0, behavior });
  } else {
    offersCarousel.scrollBy({ left: cardDistance(), behavior });
  }
};
      } else {
        offersCarousel.scrollBy({
          left: cardDistance(),
          behavior: 'smooth'
        });
      }
    };

    // Manual carousel arrows
    document.querySelectorAll('[data-carousel="offers"]').forEach(button => {
      button.addEventListener('click', () => {
        const direction = Number(button.dataset.direction || 1);

        offersCarousel.scrollBy({
          left: direction * cardDistance(),
          behavior: 'smooth'
        });
      });
    });

    // Automatic movement timer
    let offerTimer = null;

    const stopAuto = () => {
      if (offerTimer !== null) {
        window.clearInterval(offerTimer);
        offerTimer = null;
      }
    };

    const startAuto = () => {
      stopAuto();

      if (reducedMotion || document.hidden || maxScroll() <= 8) {
        return;
      }

      offerTimer = window.setInterval(() => {
        nextOffer();
      }, 4200);
    };

    // Pause when the visitor interacts with the carousel
    offersCarousel.addEventListener('mouseenter', stopAuto);
    offersCarousel.addEventListener('mouseleave', startAuto);

    offersCarousel.addEventListener('focusin', stopAuto);
    offersCarousel.addEventListener('focusout', startAuto);

    // Stop when the browser tab is hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopAuto();
      } else {
        startAuto();
      }
    });

    // Recalculate after a screen resize
    window.addEventListener('resize', startAuto);

    // Start automatic movement
    startAuto();
  }

  // Current copyright year
  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
