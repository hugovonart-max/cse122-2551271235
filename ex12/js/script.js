(function () {
  'use strict';

  const formLich = document.getElementById('form-lich');
  const nhapNgay = document.getElementById('nhap-ngay');
  const nhapThang = document.getElementById('nhap-thang');
  const nhapNam = document.getElementById('nhap-nam');

  const hienNam = document.getElementById('hien-nam');
  const hienThang = document.getElementById('hien-thang');
  const hienNgay = document.getElementById('hien-ngay');
  const hienThu = document.getElementById('hien-thu');
  const loiChao = document.getElementById('loi-chao');
  const loiNgay = document.getElementById('loi-ngay');

  const boDinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

  function layLoiChaoTheoGio() {
    const gioHienTai = new Date().getHours();
    if (gioHienTai < 12) {
      return 'Chào buổi sáng!';
    }
    if (gioHienTai <= 17) {
      return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
  }

  function kiemTraNgayHopLe(ngay, thang, nam) {
    if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam)) {
      return null;
    }
    if (nam < 1 || thang < 1 || thang > 12 || ngay < 1 || ngay > 31) {
      return null;
    }
    const doiTuongNgay = new Date(nam, thang - 1, ngay);
    doiTuongNgay.setFullYear(nam);
    if (
      doiTuongNgay.getFullYear() !== nam ||
      doiTuongNgay.getMonth() !== thang - 1 ||
      doiTuongNgay.getDate() !== ngay
    ) {
      return null;
    }
    return doiTuongNgay;
  }

  function capNhatToLich() {
    const ngay = Number.parseInt(nhapNgay.value, 10);
    const thang = Number.parseInt(nhapThang.value, 10);
    const nam = Number.parseInt(nhapNam.value, 10);

    const doiTuongNgay = kiemTraNgayHopLe(ngay, thang, nam);
    if (!doiTuongNgay) {
      loiNgay.textContent = 'Ngày tháng năm không tồn tại trên lịch. Vui lòng kiểm tra lại!';
      loiNgay.hidden = false;
      return;
    }

    loiNgay.hidden = true;
    loiNgay.textContent = '';

    hienNam.textContent = String(nam);
    hienThang.textContent = `Tháng ${thang}`;
    hienNgay.textContent = String(ngay);
    hienThu.textContent = boDinhDangThu.format(doiTuongNgay);
  }

  function khoiTao() {
    loiChao.textContent = layLoiChaoTheoGio();
    capNhatToLich();

    formLich.addEventListener('submit', function (event) {
      event.preventDefault();
      loiChao.textContent = layLoiChaoTheoGio();
      capNhatToLich();
    });
  }

  khoiTao();
})();
