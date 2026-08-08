// Toggle menu open/close
document.querySelector('.menu-toggle')?.addEventListener('click', () => {
  document.querySelector('.site-nav nav').classList.toggle('open');
});

// Reveal elements on scroll
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Glow card effect
document.querySelectorAll('.glow-card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
});

// Contact form submission
const form = document.querySelector('#contact-form');
form?.addEventListener('submit', e => {
  e.preventDefault();

  const status = document.querySelector('#form-status');
  const button = form.querySelector('button');

  button.disabled = true;
  status.textContent = 'Sending message…';

  if (!window.emailjs) {
    status.textContent = 'Message form is ready. Please try again once online.';
    button.disabled = false;
    return;
  }

  emailjs.init('X8bH-5YqFkRwIxVYx');
  emailjs.sendForm('service_mpi4ikm', 'template_b2vl4gl', form)
    .then(() => {
      status.textContent = 'Message sent successfully — thank you!';
      form.reset();
    }, () => {
      status.textContent = 'Could not send the message. Please try again.';
    })
    .finally(() => button.disabled = false);
});
