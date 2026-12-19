(function () {
  var email = document.body.dataset.email;
  var btn = document.getElementById('menuBtn');
  var menu = document.getElementById('menu');

  function setMenu(open) {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Keep the email link in sync with data-email on <body>
  var mail = document.getElementById('mailLink');
  mail.href = 'mailto:' + email;
  mail.textContent = email;

  // Contact form: opens the visitor's email app with a pre-written message (no backend)
  var form = document.getElementById('form');
  var msg = document.getElementById('formMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var name = (d.get('name') || '').trim();
    var text = (d.get('message') || '').trim();
    if (!name || !text) { msg.textContent = 'Please add your name and a short message.'; return; }
    var business = (d.get('business') || '').trim();
    var body = text + '\n\nName: ' + name + (business ? '\nBusiness: ' + business : '');
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Website enquiry from ' + name) + '&body=' + encodeURIComponent(body);
    msg.textContent = 'Opening your email app…';
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
