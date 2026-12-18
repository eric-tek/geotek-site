/* Nav: highlight the section the visitor is in */
const path = location.pathname;
document.querySelectorAll('nav.main a').forEach(a => {
  const href = new URL(a.getAttribute('href'), location.origin).pathname;
  const inSection = href !== '/' && path.startsWith(href + '/');
  if (href === path || inSection) a.classList.add('active');
});

/* Floating WhatsApp button on every page */
const wa = document.createElement('a');
wa.className = 'wa-float';
wa.href = 'https://wa.me/8613365487888';
wa.rel = 'nofollow noopener';
wa.textContent = document.documentElement.lang === 'zh' ? 'WhatsApp' : 'WhatsApp';
document.body.appendChild(wa);

/* Cloudflare Web Analytics: paste the token here, leave empty to send nothing */
const CF_TOKEN = '';
if (CF_TOKEN) {
  const beacon = document.createElement('script');
  beacon.defer = true;
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.dataset.cfBeacon = JSON.stringify({ token: CF_TOKEN });
  document.body.appendChild(beacon);
}

/* Inquiry form: Web3Forms if an access key is present, otherwise fall back to mailto */
const form = document.querySelector('form.inquiry');
if (form) {
  const status = document.createElement('p');
  status.className = 'form-status';
  form.appendChild(status);

  const zh = document.documentElement.lang === 'zh';
  const fields = ['product', 'spec', 'qty', 'company', 'name', 'email', 'country', 'message'];
  const g = n => (form.elements[n] ? form.elements[n].value.trim() : '');
  const key = form.dataset.accesskey;

  form.addEventListener('submit', async e => {
    e.preventDefault();

    if (!g('email')) {
      status.textContent = zh
        ? 'Please add an email address so we can reply.'
        : 'Please add an email address so we can reply.';
      return;
    }

    if (!key) {
      const body = fields.map(f => f + ': ' + g(f)).join('\n');
      location.href = 'mailto:' + (form.dataset.email || 'sdgeotek@163.com') +
        '?subject=' + encodeURIComponent('Inquiry - ' + (g('product') || 'Geomaterials')) +
        '&body=' + encodeURIComponent(body);
      return;
    }

    status.textContent = 'Sending...';
    const payload = { access_key: key, subject: 'Website inquiry - ' + (g('product') || 'Geomaterials') };
    fields.forEach(f => { payload[f] = g(f); });
    payload.page = location.pathname;

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      status.textContent = data.success
        ? 'Sent. We usually reply within 24 hours with thickness, grammage and a loading plan.'
        : 'Send failed. Please use WhatsApp or email instead.';
    } catch (err) {
      status.textContent = 'Send failed. Please use WhatsApp or email instead.';
    }
  });
}
