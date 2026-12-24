const form = document.getElementById('formlich');
const ketQua = document.getElementById('ketqua');
const loiChao = document.getElementById('loi-chao');
const thongBao = document.getElementById('error-message');

const oNgay = document.getElementById('ngay');
const oThang = document.getElementById('thang');
const oNam = document.getElementById('nam');
const cacOTruong = [oNgay, oThang, oNam];

const khungNam = ketQua.querySelector('.year');
const khungThang = ketQua.querySelector('.month');
const khungNgay = ketQua.querySelector('.day');
const khungThu = ketQua.querySelector('.weekday');

const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function inLich(ngay, thang, nam, ngayDoiTuong) {
    const tenThu = dinhDangThu.format(ngayDoiTuong);
    khungNam.textContent = nam;
    khungThang.textContent = `Tháng ${thang}`;
    khungNgay.textContent = ngay;
    khungThu.textContent = tenThu.charAt(0).toUpperCase() + tenThu.slice(1);
}

function capNhatLoiChao() {
    const gio = new Date().getHours();
    let thongDiep = 'Chào buổi tối!';

    if (gio < 12) {
        thongDiep = 'Chào buổi sáng!';
    } else if (gio < 18) {
        thongDiep = 'Chào buổi chiều!';
    }

    loiChao.textContent = thongDiep;
}

function kiemTraNgay(ngay, thang, nam) {
    const ngayDoiTuong = new Date(nam, thang - 1, ngay);
    const hopLe = ngayDoiTuong.getFullYear() === nam
        && ngayDoiTuong.getMonth() === thang - 1
        && ngayDoiTuong.getDate() === ngay;
    return hopLe ? ngayDoiTuong : null;
}

function xoaThongBao() {
    thongBao.textContent = '';
    cacOTruong.forEach((oTruong) => oTruong.removeAttribute('aria-invalid'));
}

function baoLoi(thongDiep, oLoi) {
    thongBao.textContent = thongDiep;
    cacOTruong.forEach((oTruong) => oTruong.removeAttribute('aria-invalid'));
    if (oLoi) {
        oLoi.setAttribute('aria-invalid', 'true');
        oLoi.focus();
    }
}

function kiemTraNhap() {
    const chuoiNgay = oNgay.value.trim();
    const chuoiThang = oThang.value.trim();
    const chuoiNam = oNam.value.trim();

    if (chuoiNgay === '') {
        baoLoi('Vui lòng nhập Ngày.', oNgay);
        return null;
    }
    if (chuoiThang === '') {
        baoLoi('Vui lòng nhập Tháng.', oThang);
        return null;
    }
    if (chuoiNam === '') {
        baoLoi('Vui lòng nhập Năm.', oNam);
        return null;
    }

    const ngay = Number(chuoiNgay);
    const thang = Number(chuoiThang);
    const nam = Number(chuoiNam);

    if (!Number.isInteger(ngay) || ngay < 1 || ngay > 31) {
        baoLoi('Ngày phải là số nguyên từ 1 đến 31.', oNgay);
        return null;
    }
    if (!Number.isInteger(thang) || thang < 1 || thang > 12) {
        baoLoi('Tháng phải là số nguyên từ 1 đến 12.', oThang);
        return null;
    }
    if (!Number.isInteger(nam) || nam < 1900 || nam > 2100) {
        baoLoi('Năm phải là số nguyên từ 1900 đến 2100.', oNam);
        return null;
    }

    return { ngay, thang, nam };
}

cacOTruong.forEach((oTruong) => {
    oTruong.addEventListener('input', xoaThongBao);
});

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const duLieu = kiemTraNhap();
    if (!duLieu) {
        return;
    }

    const { ngay, thang, nam } = duLieu;
    const ngayDoiTuong = kiemTraNgay(ngay, thang, nam);

    if (!ngayDoiTuong) {
        baoLoi(`Ngày ${ngay}/${thang}/${nam} không tồn tại. Vui lòng kiểm tra lại.`, oNgay);
        return;
    }

    xoaThongBao();
    inLich(ngay, thang, nam, ngayDoiTuong);
});

const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();

inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear(), homNay);
capNhatLoiChao();
