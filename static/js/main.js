const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
mainNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  if (menuToggle) menuToggle.textContent = '☰';
}));

document.getElementById('year').textContent = new Date().getFullYear();

const country = document.getElementById('country');
const dialCode = document.getElementById('dialCode');
country.addEventListener('change', () => {
  dialCode.textContent = country.selectedOptions[0].dataset.code;
});

document.querySelectorAll('.order-product').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('productSelect').value = button.dataset.product;
    document.getElementById('order').scrollIntoView({behavior:'smooth'});
  });
});

document.getElementById('orderForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const dial = country.selectedOptions[0].dataset.code;
  const phone = String(data.get('phone')).trim().replace(/[^\d]/g, '');
  if (phone.length < 7 || phone.length > 13) {
    document.getElementById('formFeedback').textContent = 'Fadlan geli lambar telefoon oo sax ah.';
    return;
  }
  const lines = [
    'NEW PRODUCT ENQUIRY — SMARTGUARD TECH',
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Country: ${data.get('country')}`,
    `Phone: ${dial} ${phone}`,
    `Location: ${data.get('location')}`,
    `Product: ${data.get('product')}`,
    `Quantity: ${data.get('quantity') || '1'}`,
    `Details: ${data.get('message') || 'Not provided'}`
  ];
  const message = encodeURIComponent(lines.join('\n'));
  document.getElementById('formFeedback').textContent = 'WhatsApp ayaa furmaya. Fadlan riix Send si dalabka loo diro.';
  window.open(`https://wa.me/254795771818?text=${message}`, '_blank', 'noopener');
});
