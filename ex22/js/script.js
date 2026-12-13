(function () {
  'use strict';

  const congGat = document.getElementById('cong-gat');
  const dongTrangThai = document.getElementById('trang-thai');

  function capNhatGiaoDien() {
    const dangCheDoToi = document.body.classList.contains('toi');
    congGat.setAttribute('aria-checked', String(dangCheDoToi));
    dongTrangThai.textContent = dangCheDoToi
      ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
      : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
  }

  congGat.addEventListener('click', function () {
    document.body.classList.toggle('toi');
    capNhatGiaoDien();
  });

  capNhatGiaoDien();
})();
