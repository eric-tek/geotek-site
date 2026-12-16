/* Photo slots: if the file exists it shows; otherwise a designed placeholder with a dashed label. */
document.querySelectorAll('[data-img]').forEach(el => {
  const probe = new Image();
  probe.onload = () => {
    const img = document.createElement('img');
    img.src = el.dataset.img;
    img.alt = el.dataset.alt || 'GEOTEK product photo';
    el.appendChild(img);
  };
  probe.onerror = () => {
    const s = document.createElement('span');
    s.className = 'slot-label';
    s.textContent = el.dataset.label || 'Photo to be added';
    el.appendChild(s);
  };
  probe.src = el.dataset.img;
});

/* 语言按 URL 分开：/ = 英文，/zh/ = 中文。脚本做三件事。
   1) 导航高亮  2) 询盘表单（有 accesskey 走 Web3Forms，没有则回退 mailto）  3) 统计（有 token 才加载） */

const path = location.pathname;

document.querySelectorAll('nav.main a').forEach(a => {
  const href = new URL(a.getAttribute('href'), location.origin).pathname;
  const inSection = href !== '/' && path.startsWith(href + '/');
  if (href === path || inSection) a.classList.add('active');
});

/* 全站常驻询盘入口：右下角 WhatsApp（中文页显示中文标签） */
const wa = document.createElement('a');
wa.className = 'wa-float';
wa.href = 'https://wa.me/8613365487888';
wa.rel = 'nofollow noopener';
wa.textContent = document.documentElement.lang === 'zh' ? 'WhatsApp 咨询' : 'WhatsApp';
document.body.appendChild(wa);

/* 统计：在 Cloudflare 控制台 → Analytics & Logs → Web Analytics 拿 token，填这里；留空则不发任何请求 */
const CF_TOKEN = '';
if (CF_TOKEN) {
  const beacon = document.createElement('script');
  beacon.defer = true;
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.dataset.cfBeacon = JSON.stringify({ token: CF_TOKEN });
  document.body.appendChild(beacon);
}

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
      status.textContent = zh ? '请填写邮箱，否则无法回复报价。' : 'Please add an email address so we can reply.';
      return;
    }

    if (!key) {
      const body = fields.map(f => f + ': ' + g(f)).join('\n');
      location.href = 'mailto:' + (form.dataset.email || 'sdgeotek@163.com') +
        '?subject=' + encodeURIComponent('Inquiry - ' + (g('product') || 'Geomaterials')) +
        '&body=' + encodeURIComponent(body);
      return;
    }

    status.textContent = zh ? '发送中…' : 'Sending…';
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
        ? (zh ? '已发送。通常在 24 小时内回复，报价表会含厚度、克重和装柜方案。' : 'Sent. You usually get a reply within 24 hours with thickness, grammage and a loading plan.')
        : (zh ? '发送失败，请改用 WhatsApp 或邮箱。' : 'Send failed. Please use WhatsApp or email instead.');
    } catch (err) {
      status.textContent = zh ? '发送失败，请改用 WhatsApp 或邮箱。' : 'Send failed. Please use WhatsApp or email instead.';
    }
  });
}
