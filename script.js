document.getElementById('yr').textContent = new Date().getFullYear();

document.querySelectorAll('.nav nav a').forEach(a =>
  a.addEventListener('click', () => document.body.classList.remove('open')));

const form = document.getElementById('quoteForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', async e => {
  e.preventDefault();
  status.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (res.ok) { form.reset(); status.textContent = "Thanks! We'll be in touch shortly."; }
    else throw new Error();
  } catch {
    status.textContent = 'Something went wrong. Please call 519-636-9023.';
  }
});