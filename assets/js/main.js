/* Photo slots: if the file exists it shows; otherwise a designed placeholder with a dashed label. */
document.querySelectorAll('[data-img]').forEach(el => {
  const probe = new Image();
  const url = el.dataset.img + '?v=20261217a';
  probe.onload = () => {
    const img = document.createElement('img');
    img.src = url;
    img.alt = el.dataset.alt || 'GEOTEK product photo';
    el.appendChild(img);
  };
  probe.onerror = () => {
    const s = document.createElement('span');
    s.className = 'slot-label';
    s.textContent = el.dataset.label || 'Photo to be added';
    el.appendChild(s);
  };
  probe.src = url;
});

/* 璇█鎸?URL 鍒嗗紑锛? = 鑻辨枃锛?zh/ = 涓枃銆傝剼鏈仛涓変欢浜嬨€?
   1) 瀵艰埅楂樹寒  2) 璇㈢洏琛ㄥ崟锛堟湁 accesskey 璧?Web3Forms锛屾病鏈夊垯鍥為€€ mailto锛? 3) 缁熻锛堟湁 token 鎵嶅姞杞斤級 */

const path = location.pathname;

document.querySelectorAll('nav.main a').forEach(a => {
  const href = new URL(a.getAttribute('href'), location.origin).pathname;
  const inSection = href !== '/' && path.startsWith(href + '/');
  if (href === path || inSection) a.classList.add('active');
});

/* 鍏ㄧ珯甯搁┗璇㈢洏鍏ュ彛锛氬彸涓嬭 WhatsApp锛堜腑鏂囬〉鏄剧ず涓枃鏍囩锛?*/
const wa = document.createElement('a');
wa.className = 'wa-float';
wa.href = 'https://wa.me/8613365487888';
wa.rel = 'nofollow noopener';
wa.textContent = document.documentElement.lang === 'zh' ? 'WhatsApp 鍜ㄨ' : 'WhatsApp';
document.body.appendChild(wa);

/* 缁熻锛氬湪 Cloudflare 鎺у埗鍙?鈫?Analytics & Logs 鈫?Web Analytics 鎷?token锛屽～杩欓噷锛涚暀绌哄垯涓嶅彂浠讳綍璇锋眰 */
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
      status.textContent = zh ? '璇峰～鍐欓偖绠憋紝鍚﹀垯鏃犳硶鍥炲鎶ヤ环銆? : 'Please add an email address so we can reply.';
      return;
    }

    if (!key) {
      const body = fields.map(f => f + ': ' + g(f)).join('\n');
      location.href = 'mailto:' + (form.dataset.email || 'sdgeotek@163.com') +
        '?subject=' + encodeURIComponent('Inquiry - ' + (g('product') || 'Geomaterials')) +
        '&body=' + encodeURIComponent(body);
      return;
    }

    status.textContent = zh ? '鍙戦€佷腑鈥? : 'Sending鈥?;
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
        ? (zh ? '宸插彂閫併€傞€氬父鍦?24 灏忔椂鍐呭洖澶嶏紝鎶ヤ环琛ㄤ細鍚帤搴︺€佸厠閲嶅拰瑁呮煖鏂规銆? : 'Sent. You usually get a reply within 24 hours with thickness, grammage and a loading plan.')
        : (zh ? '鍙戦€佸け璐ワ紝璇锋敼鐢?WhatsApp 鎴栭偖绠便€? : 'Send failed. Please use WhatsApp or email instead.');
    } catch (err) {
      status.textContent = zh ? '鍙戦€佸け璐ワ紝璇锋敼鐢?WhatsApp 鎴栭偖绠便€? : 'Send failed. Please use WhatsApp or email instead.';
    }
  });
}

