(function () {
  'use strict';

  const formViec = document.getElementById('form-viec');
  const oNhapViec = document.getElementById('o-nhap-viec');
  const danhSachEl = document.getElementById('danh-sach-viec');
  const chanTrangEl = document.getElementById('chan-trang');

  let maTiepTheo = 4;
  let danhSachCongViec = [
    { id: 1, ten: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, ten: 'Làm bài tập CSS Grid', done: false },
    { id: 3, ten: 'Quay video OBS nộp bài', done: false }
  ];

  function capNhatThongKe() {
    const chuaHoanThanh = danhSachCongViec.filter(function (viec) {
      return !viec.done;
    }).length;
    chanTrangEl.textContent = `Còn ${chuaHoanThanh} việc chưa hoàn thành`;
  }

  function ketXuatDanhSach() {
    danhSachEl.innerHTML = '';

    if (danhSachCongViec.length === 0) {
      const dongTrong = document.createElement('li');
      dongTrong.className = 'danh-sach-trong';
      dongTrong.textContent = 'Chưa có công việc nào trong danh sách.';
      danhSachEl.appendChild(dongTrong);
      capNhatThongKe();
      return;
    }

    danhSachCongViec.forEach(function (viec) {
      const li = document.createElement('li');
      if (viec.done) {
        li.classList.add('done');
      }
      li.dataset.id = String(viec.id);

      const oKiem = document.createElement('span');
      oKiem.className = 'o-kiem';
      oKiem.setAttribute('aria-hidden', 'true');
      oKiem.textContent = '✓';

      const tenViec = document.createElement('span');
      tenViec.className = 'ten-viec';
      tenViec.textContent = viec.ten;

      const nutXoa = document.createElement('button');
      nutXoa.type = 'button';
      nutXoa.className = 'nut-xoa';
      nutXoa.textContent = 'Xoá';

      nutXoa.addEventListener('click', function (event) {
        event.stopPropagation();
        xoaCongViec(viec.id);
      });

      li.addEventListener('click', function () {
        doiTrangThai(viec.id);
      });

      li.appendChild(oKiem);
      li.appendChild(tenViec);
      li.appendChild(nutXoa);
      danhSachEl.appendChild(li);
    });

    capNhatThongKe();
  }

  function themCongViec(tenMoi) {
    const tenDaCat = tenMoi.trim();
    if (!tenDaCat) {
      oNhapViec.focus();
      return;
    }

    danhSachCongViec.push({
      id: maTiepTheo,
      ten: tenDaCat,
      done: false
    });
    maTiepTheo += 1;

    oNhapViec.value = '';
    oNhapViec.focus();
    ketXuatDanhSach();
  }

  function doiTrangThai(id) {
    danhSachCongViec = danhSachCongViec.map(function (viec) {
      if (viec.id === id) {
        return { id: viec.id, ten: viec.ten, done: !viec.done };
      }
      return viec;
    });
    ketXuatDanhSach();
  }

  function xoaCongViec(id) {
    danhSachCongViec = danhSachCongViec.filter(function (viec) {
      return viec.id !== id;
    });
    ketXuatDanhSach();
  }

  formViec.addEventListener('submit', function (event) {
    event.preventDefault();
    themCongViec(oNhapViec.value);
  });

  ketXuatDanhSach();
})();
