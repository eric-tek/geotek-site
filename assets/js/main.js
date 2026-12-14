/* 语言已经按 URL 分开：/ = 英文，/zh/ = 中文。脚本不再切换语言，只做两件事。
   1) 当前页导航高亮  2) 询盘表单（无后端时走 mailto，接 Formspree/Web3Forms 后删掉这段） */

const path = location.pathname;

document.querySelectorAll('nav.main a').forEach(a => {
  const href = new URL(a.getAttribute('href'), location.origin).pathname;
  if (href === path) a.classList.add('active');
});

const form = document.querySelector('form.inquiry');
if (form) {
  form.addEventListener('submit', e => {
    const to = form.dataset.email || 'info@sdgeotek.com';
    const g = n => (form.elements[n] ? form.elements[n].value.trim() : '');
    const body = [
      'Product: ' + g('product'),
      'Spec: ' + g('spec'),
      'Quantity: ' + g('qty'),
      '',
      'Company: ' + g('company'),
      'Name: ' + g('name'),
      'Email: ' + g('email'),
      'Country: ' + g('country'),
      'Message: ' + g('message')
    ].join('\n');
    e.preventDefault();
    location.href = 'mailto:' + to + '?subject=' +
      encodeURIComponent('Inquiry - ' + (g('product') || 'Geomaterials')) +
      '&body=' + encodeURIComponent(body);
  });
}
