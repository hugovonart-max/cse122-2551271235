(function () {
  'use strict';

  const formDangKy = document.getElementById('form-dang-ky');
  const oHoTen = document.getElementById('ho-ten');
  const oEmail = document.getElementById('email');
  const oMatKhau = document.getElementById('mat-khau');
  const oXacNhan = document.getElementById('xac-nhan-mat-khau');

  const tbHoTen = document.getElementById('tb-ho-ten');
  const tbEmail = document.getElementById('tb-email');
  const tbMatKhau = document.getElementById('tb-mat-khau');
  const tbXacNhan = document.getElementById('tb-xac-nhan');
  const ketQuaDangKy = document.getElementById('ket-qua-dang-ky');

  const bieuThucEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function datTrangThaiLoi(oNhap, theThongBao, lyDoLoi) {
    oNhap.classList.remove('ok');
    oNhap.classList.add('loi');
    theThongBao.className = 'tb loi';
    theThongBao.textContent = `✗ ${lyDoLoi}`;
    return false;
  }

  function datTrangThaiHopLe(oNhap, theThongBao) {
    oNhap.classList.remove('loi');
    oNhap.classList.add('ok');
    theThongBao.className = 'tb ok';
    theThongBao.textContent = '✓ Hợp lệ';
    return true;
  }

  function kiemTraHoTen() {
    const giaTri = oHoTen.value.trim();
    if (!giaTri) {
      return datTrangThaiLoi(oHoTen, tbHoTen, 'Họ và tên không được để trống');
    }
    if (giaTri.length < 2) {
      return datTrangThaiLoi(oHoTen, tbHoTen, 'Họ và tên phải có tối thiểu 2 ký tự');
    }
    return datTrangThaiHopLe(oHoTen, tbHoTen);
  }

  function kiemTraEmail() {
    const giaTri = oEmail.value.trim();
    if (!giaTri) {
      return datTrangThaiLoi(oEmail, tbEmail, 'Email không được để trống');
    }
    if (!giaTri.includes('@')) {
      return datTrangThaiLoi(oEmail, tbEmail, 'Email không hợp lệ (thiếu ký tự @)');
    }
    const cacPhan = giaTri.split('@');
    if (cacPhan.length !== 2 || !cacPhan[1] || !cacPhan[1].includes('.')) {
      return datTrangThaiLoi(oEmail, tbEmail, 'Email không hợp lệ (thiếu tên miền)');
    }
    if (!bieuThucEmail.test(giaTri)) {
      return datTrangThaiLoi(oEmail, tbEmail, 'Email không đúng định dạng chuẩn');
    }
    return datTrangThaiHopLe(oEmail, tbEmail);
  }

  function kiemTraMatKhau() {
    const giaTri = oMatKhau.value;
    if (!giaTri) {
      return datTrangThaiLoi(oMatKhau, tbMatKhau, 'Mật khẩu không được để trống');
    }
    if (giaTri.length < 6) {
      return datTrangThaiLoi(oMatKhau, tbMatKhau, 'Mật khẩu phải có ít nhất 6 ký tự');
    }
    return datTrangThaiHopLe(oMatKhau, tbMatKhau);
  }

  function kiemTraXacNhanMatKhau() {
    const giaTri = oXacNhan.value;
    if (!giaTri) {
      return datTrangThaiLoi(oXacNhan, tbXacNhan, 'Xác nhận mật khẩu không được để trống');
    }
    if (giaTri !== oMatKhau.value) {
      return datTrangThaiLoi(oXacNhan, tbXacNhan, 'Mật khẩu xác nhận không khớp');
    }
    return datTrangThaiHopLe(oXacNhan, tbXacNhan);
  }

  oHoTen.addEventListener('input', function () {
    ketQuaDangKy.hidden = true;
    kiemTraHoTen();
  });

  oEmail.addEventListener('input', function () {
    ketQuaDangKy.hidden = true;
    kiemTraEmail();
  });

  oMatKhau.addEventListener('input', function () {
    ketQuaDangKy.hidden = true;
    kiemTraMatKhau();
    if (oXacNhan.value.length > 0 || oXacNhan.classList.contains('loi') || oXacNhan.classList.contains('ok')) {
      kiemTraXacNhanMatKhau();
    }
  });

  oXacNhan.addEventListener('input', function () {
    ketQuaDangKy.hidden = true;
    kiemTraXacNhanMatKhau();
  });

  formDangKy.addEventListener('submit', function (event) {
    event.preventDefault();

    const hopLeHoTen = kiemTraHoTen();
    const hopLeEmail = kiemTraEmail();
    const hopLeMatKhau = kiemTraMatKhau();
    const hopLeXacNhan = kiemTraXacNhanMatKhau();

    if (hopLeHoTen && hopLeEmail && hopLeMatKhau && hopLeXacNhan) {
      ketQuaDangKy.textContent = `✓ Đăng ký tài khoản thành công cho ${oHoTen.value.trim()} (${oEmail.value.trim()})!`;
      ketQuaDangKy.hidden = false;
    } else {
      ketQuaDangKy.hidden = true;
    }
  });
})();
