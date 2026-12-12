(function () {
  'use strict';

  const gioChuc = document.getElementById('gio-chuc');
  const gioDonVi = document.getElementById('gio-don-vi');
  const phutChuc = document.getElementById('phut-chuc');
  const phutDonVi = document.getElementById('phut-don-vi');
  const giayChuc = document.getElementById('giay-chuc');
  const giayDonVi = document.getElementById('giay-don-vi');
  const loiChao = document.getElementById('loi-chao');

  function duongDanAnhSo(chuSo) {
    return `images/0${chuSo}.gif`;
  }

  function capNhatCapChuSo(theChuc, theDonVi, giaTri) {
    const hangChuc = Math.floor(giaTri / 10);
    const hangDonVi = giaTri % 10;

    theChuc.src = duongDanAnhSo(hangChuc);
    theChuc.alt = String(hangChuc);

    theDonVi.src = duongDanAnhSo(hangDonVi);
    theDonVi.alt = String(hangDonVi);
  }

  function layLoiChao(gio) {
    if (gio < 12) {
      return 'Chào buổi sáng';
    }
    if (gio < 18) {
      return 'Chào buổi chiều';
    }
    return 'Chào buổi tối';
  }

  function capNhat() {
    const hienTai = new Date();
    const gio = hienTai.getHours();
    const phut = hienTai.getMinutes();
    const giay = hienTai.getSeconds();

    capNhatCapChuSo(gioChuc, gioDonVi, gio);
    capNhatCapChuSo(phutChuc, phutDonVi, phut);
    capNhatCapChuSo(giayChuc, giayDonVi, giay);

    loiChao.textContent = layLoiChao(gio);
  }

  capNhat();
  setInterval(capNhat, 1000);
})();
