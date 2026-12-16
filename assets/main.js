// Menu trên điện thoại
(function () {
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
})();

// Form báo giá
// Có form_endpoint trong site.json: gửi thẳng về đó.
// Chưa có: chép nội dung vào bộ nhớ tạm và mở Zalo (nếu đã điền số Zalo) để khách dán gửi.
(function () {
  var form = document.getElementById('bao-gia-form');
  if (!form) return;
  var note = document.getElementById('bao-gia-note');

  function say(msg, cls) {
    note.textContent = msg;
    note.className = 'form-note' + (cls ? ' ' + cls : '');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = {
      ten: form.ten.value.trim(),
      sdt: form.sdt.value.trim(),
      dichvu: form.dichvu.value,
      noidung: form.noidung.value.trim()
    };
    if (!d.ten || !/^[0-9+\s.\-]{9,15}$/.test(d.sdt)) {
      say('Anh chị nhập giúp tên và số điện thoại đúng nhé.', 'err');
      return;
    }
    var endpoint = form.getAttribute('data-endpoint');
    var zalo = form.getAttribute('data-zalo');
    var text = 'Xin báo giá\nTên: ' + d.ten + '\nSĐT: ' + d.sdt +
      (d.dichvu ? '\nDịch vụ: ' + d.dichvu : '') +
      (d.noidung ? '\nNội dung: ' + d.noidung : '');

    if (endpoint) {
      say('Đang gửi...', '');
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(d)
      }).then(function (r) {
        if (!r.ok) throw new Error('loi');
        form.reset();
        say('Đã nhận. Bên em sẽ gọi lại anh chị sớm.', 'ok');
      }).catch(function () {
        say('Chưa gửi được. Anh chị gọi trực tiếp giúp em nhé.', 'err');
      });
      return;
    }

    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () {});
    if (zalo) {
      say('Đã chép nội dung. Anh chị dán vào khung chat Zalo vừa mở rồi gửi giúp em.', 'ok');
      window.open('https://zalo.me/' + zalo, '_blank', 'noopener');
    } else {
      say('Trang đang ở chế độ thử, chưa có nơi nhận yêu cầu.', 'err');
    }
  });
})();
