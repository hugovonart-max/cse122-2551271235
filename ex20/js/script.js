(function () {
  'use strict';

  const anhThuNghiem = document.getElementById('anh-thu-nghiem');
  const thanhNut = document.getElementById('thanh-nut');
  const danhSachNut = thanhNut.querySelectorAll('.nut-hieu-ung');

  thanhNut.addEventListener('click', function (event) {
    const nut = event.target.closest('.nut-hieu-ung');
    if (!nut) {
      return;
    }

    const lopHieuUng = nut.dataset.fx;
    if (!lopHieuUng) {
      return;
    }

    danhSachNut.forEach(function (item) {
      item.classList.remove('active');
    });
    nut.classList.add('active');

    anhThuNghiem.className = lopHieuUng;
  });
})();
