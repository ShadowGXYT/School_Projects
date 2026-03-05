const themeBtn = document.getElementById('themeBtn');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

themeBtn?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  formStatus.textContent = 'Sending...';

  const formData = new FormData(contactForm);
  const payload = Object.fromEntries(formData.entries());

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Request failed.');
    }

    formStatus.textContent = data.reply;
    contactForm.reset();
  } catch (error) {
    formStatus.textContent = error.message;
  }
});
