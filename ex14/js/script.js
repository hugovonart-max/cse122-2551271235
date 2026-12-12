(function () {
  'use strict';

  const danhSachKyQuan = [
    {
      stt: 1,
      ten: 'Vịnh Hạ Long',
      moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
      hinhAnh: 'images/1-vinh-ha-long.jpg'
    },
    {
      stt: 2,
      ten: 'Hang Sơn Đoòng',
      moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
      hinhAnh: 'images/2-son-doong.jpg'
    },
    {
      stt: 3,
      ten: 'Thác Bản Giốc',
      moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
      hinhAnh: 'images/3-thac-ban-gioc.jpg'
    },
    {
      stt: 4,
      ten: 'Fansipan',
      moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
      hinhAnh: 'images/4-fansipan.jpg'
    },
    {
      stt: 5,
      ten: 'Đồng bằng sông Cửu Long',
      moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
      hinhAnh: 'images/5-mekong.jpg'
    },
    {
      stt: 6,
      ten: 'Động Phong Nha',
      moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
      hinhAnh: 'images/6-phong-nha.jpg'
    }
  ];

  function ketXuatDanhSach(mangKyQuan) {
    const khungLuoi = document.getElementById('luoi-ky-quan');
    if (!khungLuoi) {
      return;
    }

    khungLuoi.innerHTML = '';

    mangKyQuan.forEach(function (muc) {
      const the = document.createElement('article');
      the.className = 'the';

      const anh = document.createElement('img');
      anh.src = muc.hinhAnh;
      anh.alt = muc.ten;
      anh.width = 360;
      anh.height = 150;

      const noiDung = document.createElement('div');
      noiDung.className = 'noi-dung-the';

      const tieuDe = document.createElement('h2');
      tieuDe.textContent = `${muc.stt}. ${muc.ten}`;

      const doanMoTa = document.createElement('p');
      doanMoTa.textContent = muc.moTa;

      noiDung.appendChild(tieuDe);
      noiDung.appendChild(doanMoTa);
      the.appendChild(anh);
      the.appendChild(noiDung);
      khungLuoi.appendChild(the);
    });
  }

  ketXuatDanhSach(danhSachKyQuan);
})();
