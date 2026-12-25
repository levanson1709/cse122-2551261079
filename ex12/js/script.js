const form = document.getElementById('formlich');
const ketQua = document.getElementById('ketqua');
const loiChao = document.getElementById('loi-chao');
const thongBao = document.getElementById('error-message');
const thongBaoTrangThai = document.getElementById('status-message');

const oNgay = document.getElementById('ngay');
const oThang = document.getElementById('thang');
const oNam = document.getElementById('nam');
const cacOTruong = [oNgay, oThang, oNam];

const khungNam = ketQua.querySelector('.year');
const khungThang = ketQua.querySelector('.month');
const khungNgay = ketQua.querySelector('.day');
const khungThu = ketQua.querySelector('.weekday');

const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });
const MAU_SO_NGUYEN = /^\d+$/;

function inLich(ngay, thang, nam, ngayDoiTuong, congBoTrangThai = false) {
    const tenThu = dinhDangThu.format(ngayDoiTuong);
    const thuHienThi = tenThu.charAt(0).toUpperCase() + tenThu.slice(1);

    khungNam.textContent = nam;
    khungThang.textContent = `Tháng ${thang}`;
    khungNgay.textContent = ngay;
    khungThu.textContent = thuHienThi;
    ketQua.setAttribute('aria-label', `Tờ lịch ${thuHienThi}, ngày ${ngay} tháng ${thang} năm ${nam}`);

    if (congBoTrangThai && thongBaoTrangThai) {
        thongBaoTrangThai.textContent = `Đã cập nhật lịch: ${thuHienThi}, ngày ${ngay} tháng ${thang} năm ${nam}.`;
    }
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
    cacOTruong.forEach((oTruong) => {
        oTruong.removeAttribute('aria-invalid');
        oTruong.removeAttribute('aria-describedby');
    });
}

function baoLoi(thongDiep, oLoi) {
    if (thongBaoTrangThai) {
        thongBaoTrangThai.textContent = '';
    }
    thongBao.textContent = thongDiep;
    cacOTruong.forEach((oTruong) => {
        oTruong.removeAttribute('aria-invalid');
        oTruong.removeAttribute('aria-describedby');
    });
    if (oLoi) {
        oLoi.setAttribute('aria-invalid', 'true');
        oLoi.setAttribute('aria-describedby', 'error-message');
        oLoi.focus();
    }
}

function docSoNguyenHopLe(oTruong, tenTruong, min, max) {
    if (oTruong.validity && oTruong.validity.badInput) {
        baoLoi(`${tenTruong} phải là số nguyên từ ${min} đến ${max}.`, oTruong);
        return null;
    }

    const chuoi = oTruong.value.trim();
    if (chuoi === '') {
        baoLoi(`Vui lòng nhập ${tenTruong}.`, oTruong);
        return null;
    }

    if (!MAU_SO_NGUYEN.test(chuoi)) {
        baoLoi(`${tenTruong} phải là số nguyên từ ${min} đến ${max}.`, oTruong);
        return null;
    }

    const giaTri = Number(chuoi);
    if (!Number.isInteger(giaTri) || giaTri < min || giaTri > max) {
        baoLoi(`${tenTruong} phải là số nguyên từ ${min} đến ${max}.`, oTruong);
        return null;
    }

    return giaTri;
}

function kiemTraNhap() {
    const ngay = docSoNguyenHopLe(oNgay, 'Ngày', 1, 31);
    if (ngay === null) {
        return null;
    }

    const thang = docSoNguyenHopLe(oThang, 'Tháng', 1, 12);
    if (thang === null) {
        return null;
    }

    const nam = docSoNguyenHopLe(oNam, 'Năm', 1900, 2100);
    if (nam === null) {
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
    inLich(ngay, thang, nam, ngayDoiTuong, true);
});

const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();

inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear(), homNay);
capNhatLoiChao();
