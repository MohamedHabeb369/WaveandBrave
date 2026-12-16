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
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})(); 
