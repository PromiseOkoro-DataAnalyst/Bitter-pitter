document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.classList.toggle('open');
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));

  const gallery = document.querySelector('.moving-gallery');
  if (gallery) {
    const cards = [...gallery.querySelectorAll('.gallery-card')];
    const positions = ['card-a', 'card-b', 'card-c'];
    let step = 0;

    setInterval(() => {
      step += 1;
      cards.forEach((card, index) => {
        card.classList.remove(...positions);
        card.classList.add(positions[(index + step) % positions.length]);
      });
    }, 3600);
  }

  const enquiryForm = document.querySelector('#enquiry-form');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(enquiryForm);
      const name = formData.get('Name') || '';
      const email = formData.get('Email') || '';
      const phone = formData.get('Phone') || '';
      const message = formData.get('Message') || '';

      const subject = 'Bitters Piters Enquiry';
      const body = [
        'Hello, I would like to make an enquiry about Bitters Piters.',
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        '',
        'Enquiry:',
        message
      ].join('\n');

      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=promiseokoro210@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, '_blank', 'noopener');
    });
  }
});
