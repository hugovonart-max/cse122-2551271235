(function () {
  'use strict';

  const hienPhepTinh = document.getElementById('phep-tinh');
  const hienKetQua = document.getElementById('ket-qua');
  const banPhim = document.getElementById('ban-phim');

  let bieuThuc = '';
  let vuaTinhXong = false;

  function laToanTu(kyTu) {
    return ['+', '−', '-', '×', '*', '÷', '/', '%'].includes(kyTu);
  }

  function chuanHoaBieuThuc(chuoi) {
    return chuoi
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-');
  }

  function tachToken(chuoi) {
    const tokens = [];
    let i = 0;
    while (i < chuoi.length) {
      const ch = chuoi[i];
      if (/\s/.test(ch)) {
        i += 1;
        continue;
      }
      if (/[0-9.]/.test(ch)) {
        let so = '';
        let demCham = 0;
        while (i < chuoi.length && /[0-9.]/.test(chuoi[i])) {
          if (chuoi[i] === '.') {
            demCham += 1;
            if (demCham > 1) {
              throw new Error('Số thập phân không hợp lệ');
            }
          }
          so += chuoi[i];
          i += 1;
        }
        if (so === '.') {
          throw new Error('Dấu chấm đơn lẻ');
        }
        tokens.push({ loai: 'number', giaTri: Number.parseFloat(so) });
        continue;
      }
      if (['+', '-', '*', '/', '%', '(', ')'].includes(ch)) {
        tokens.push({ loai: 'op', giaTri: ch });
        i += 1;
        continue;
      }
      throw new Error('Ký tự không hợp lệ');
    }
    return tokens;
  }

  function tinhBieuThucAnToan(chuoiHienThi) {
    const chuoiChuan = chuanHoaBieuThuc(chuoiHienThi);
    const tokens = tachToken(chuoiChuan);
    if (tokens.length === 0) {
      return 0;
    }

    let viTri = 0;

    function xemHienTai() {
      return tokens[viTri] || null;
    }

    function tieuThu() {
      const t = tokens[viTri];
      viTri += 1;
      return t;
    }

    function phanTichCongTru() {
      let trai = phanTichNhanChia();
      while (xemHienTai() && (xemHienTai().giaTri === '+' || xemHienTai().giaTri === '-')) {
        const toanTu = tieuThu().giaTri;
        const phai = phanTichNhanChia();
        trai = toanTu === '+' ? trai + phai : trai - phai;
      }
      return trai;
    }

    function phanTichNhanChia() {
      let trai = phanTichDonNgoi();
      while (
        xemHienTai() &&
        (xemHienTai().giaTri === '*' || xemHienTai().giaTri === '/' || xemHienTai().giaTri === '%')
      ) {
        const toanTu = tieuThu().giaTri;
        const phai = phanTichDonNgoi();
        if ((toanTu === '/' || toanTu === '%') && phai === 0) {
          throw new Error('Chia cho 0');
        }
        if (toanTu === '*') {
          trai *= phai;
        } else if (toanTu === '/') {
          trai /= phai;
        } else {
          trai %= phai;
        }
      }
      return trai;
    }

    function phanTichDonNgoi() {
      const t = xemHienTai();
      if (t && t.loai === 'op' && (t.giaTri === '+' || t.giaTri === '-')) {
        tieuThu();
        const giaTri = phanTichDonNgoi();
        return t.giaTri === '-' ? -giaTri : giaTri;
      }
      return phanTichCoSo();
    }

    function phanTichCoSo() {
      const t = xemHienTai();
      if (!t) {
        throw new Error('Biểu thức chưa hoàn chỉnh');
      }
      if (t.loai === 'number') {
        tieuThu();
        return t.giaTri;
      }
      if (t.loai === 'op' && t.giaTri === '(') {
        tieuThu();
        const trongNgoac = phanTichCongTru();
        const dong = tieuThu();
        if (!dong || dong.giaTri !== ')') {
          throw new Error('Thiếu dấu đóng ngoặc');
        }
        return trongNgoac;
      }
      throw new Error('Cú pháp không hợp lệ');
    }

    const ketQua = phanTichCongTru();
    if (viTri < tokens.length) {
      throw new Error('Dư ký tự trong biểu thức');
    }
    if (!Number.isFinite(ketQua)) {
      throw new Error('Kết quả vượt giới hạn');
    }
    return Number(ketQua.toPrecision(12));
  }

  function dinhDangHienThi(chuoi) {
    return chuoi
      .replace(/([+−×÷%])/g, ' $1 ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function capNhatManHinh(ketQuaTam) {
    hienPhepTinh.textContent = dinhDangHienThi(bieuThuc);
    if (ketQuaTam !== undefined) {
      hienKetQua.textContent = String(ketQuaTam);
    }
  }

  function xoaManHinh() {
    bieuThuc = '';
    vuaTinhXong = false;
    hienPhepTinh.textContent = '';
    hienKetQua.textContent = '0';
  }

  function chenDauNgoac() {
    if (vuaTinhXong) {
      bieuThuc = '(';
      vuaTinhXong = false;
      capNhatManHinh('0');
      return;
    }

    const soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;
    const kyTuCuoi = bieuThuc.slice(-1);

    if (!bieuThuc || laToanTu(kyTuCuoi) || kyTuCuoi === '(') {
      bieuThuc += '(';
    } else if (soMo > soDong && /[0-9.)]/.test(kyTuCuoi)) {
      bieuThuc += ')';
    } else if (/[0-9)]/.test(kyTuCuoi)) {
      bieuThuc += '×(';
    } else {
      bieuThuc += '(';
    }
    capNhatManHinh(bieuThuc);
  }

  function nhapGiaTri(giaTri) {
    if (vuaTinhXong) {
      if (laToanTu(giaTri)) {
        vuaTinhXong = false;
      } else {
        bieuThuc = '';
        vuaTinhXong = false;
      }
    }

    const kyTuCuoi = bieuThuc.slice(-1);

    if (laToanTu(giaTri)) {
      if (!bieuThuc) {
        if (giaTri === '−') {
          bieuThuc = '−';
          capNhatManHinh(bieuThuc);
        }
        return;
      }
      if (laToanTu(kyTuCuoi)) {
        bieuThuc = bieuThuc.slice(0, -1) + giaTri;
        capNhatManHinh();
        return;
      }
      if (kyTuCuoi === '(' && giaTri !== '−') {
        return;
      }
    }

    if (giaTri === '.') {
      const phanSoCuoi = bieuThuc.split(/[+−×÷%()]/).pop();
      if (phanSoCuoi.includes('.')) {
        return;
      }
      if (!phanSoCuoi) {
        bieuThuc += '0';
      }
    }

    bieuThuc += giaTri;
    capNhatManHinh();

    try {
      const tam = tinhBieuThucAnToan(bieuThuc);
      hienKetQua.textContent = String(tam);
    } catch (_err) {
      // Giữ kết quả hiện tại khi biểu thức đang nhập dở dang
    }
  }

  function thucHienTinh() {
    if (!bieuThuc) {
      return;
    }
    try {
      const kq = tinhBieuThucAnToan(bieuThuc);
      hienPhepTinh.textContent = dinhDangHienThi(bieuThuc);
      hienKetQua.textContent = String(kq);
      bieuThuc = String(kq).replace(/-/g, '−');
      vuaTinhXong = true;
    } catch (_err) {
      hienKetQua.textContent = 'Lỗi';
      vuaTinhXong = true;
    }
  }

  banPhim.addEventListener('click', function (event) {
    const nut = event.target.closest('button.phim');
    if (!nut) {
      return;
    }

    const hanhDong = nut.dataset.action;
    const giaTri = nut.dataset.value;

    if (hanhDong === 'clear') {
      xoaManHinh();
    } else if (hanhDong === 'paren') {
      chenDauNgoac();
    } else if (hanhDong === 'equals') {
      thucHienTinh();
    } else if (giaTri) {
      nhapGiaTri(giaTri);
    }
  });

  document.addEventListener('keydown', function (event) {
    const phim = event.key;
    if (/^[0-9.]$/.test(phim)) {
      nhapGiaTri(phim);
    } else if (phim === '+') {
      nhapGiaTri('+');
    } else if (phim === '-') {
      nhapGiaTri('−');
    } else if (phim === '*') {
      nhapGiaTri('×');
    } else if (phim === '/') {
      event.preventDefault();
      nhapGiaTri('÷');
    } else if (phim === '%') {
      nhapGiaTri('%');
    } else if (phim === '(' || phim === ')') {
      bieuThuc += phim;
      capNhatManHinh();
    } else if (phim === 'Enter' || phim === '=') {
      event.preventDefault();
      thucHienTinh();
    } else if (phim === 'Escape' || phim.toLowerCase() === 'c') {
      xoaManHinh();
    } else if (phim === 'Backspace' && !vuaTinhXong) {
      bieuThuc = bieuThuc.slice(0, -1);
      capNhatManHinh(bieuThuc ? undefined : '0');
    }
  });
})();
