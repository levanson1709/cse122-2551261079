const formDangKy = document.querySelector('.the-dk');

const oHoTen = document.getElementById('ho-ten');
const oEmail = document.getElementById('email');
const oMatKhau = document.getElementById('mat-khau');
const oXacNhan = document.getElementById('xac-nhan-mat-khau');

const tbHoTen = document.getElementById('thong-bao-ho-ten');
const tbEmail = document.getElementById('thong-bao-email');
const tbMatKhau = document.getElementById('thong-bao-mat-khau');
const tbXacNhan = document.getElementById('thong-bao-xac-nhan-mat-khau');
const oKetQua = document.getElementById('ket-qua-dang-ky');

const MAU_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function kiemTraHoTen(giaTri) {
    const hoTen = giaTri.trim();
    if (hoTen === '') {
        return 'Họ và tên không được để trống';
    }
    if (hoTen.length < 2) {
        return 'Họ và tên phải có ít nhất 2 ký tự';
    }
    return '';
}

function kiemTraEmail(giaTri) {
    const email = giaTri.trim();
    if (email === '') {
        return 'Email không được để trống';
    }
    if (/\s/.test(email)) {
        return 'Email không hợp lệ (không được chứa khoảng trắng)';
    }

    const phan = email.split('@');
    if (phan.length === 1) {
        return 'Email không hợp lệ (thiếu ký tự @)';
    }
    if (phan.length > 2) {
        return 'Email không hợp lệ (chỉ được có một ký tự @)';
    }
    if (phan[0] === '') {
        return 'Email không hợp lệ (thiếu phần tên trước @)';
    }
    if (phan[1] === '') {
        return 'Email không hợp lệ (thiếu tên miền)';
    }
    if (!MAU_EMAIL.test(email)) {
        return 'Email không hợp lệ (tên miền chưa đúng, ví dụ: an.nv@tlu.edu.vn)';
    }
    return '';
}

function kiemTraMatKhau(giaTri) {
    if (giaTri === '') {
        return 'Mật khẩu không được để trống';
    }
    if (giaTri.length < 6) {
        return 'Mật khẩu phải có ít nhất 6 ký tự';
    }
    return '';
}

function kiemTraXacNhan(giaTri) {
    if (giaTri === '') {
        return 'Xác nhận mật khẩu không được để trống';
    }
    if (giaTri !== oMatKhau.value) {
        return 'Mật khẩu xác nhận không khớp với mật khẩu';
    }
    return '';
}

const cacTruong = [
    { oNhap: oHoTen, oThongBao: tbHoTen, kiemTra: kiemTraHoTen },
    { oNhap: oEmail, oThongBao: tbEmail, kiemTra: kiemTraEmail },
    { oNhap: oMatKhau, oThongBao: tbMatKhau, kiemTra: kiemTraMatKhau },
    { oNhap: oXacNhan, oThongBao: tbXacNhan, kiemTra: kiemTraXacNhan }
];

function hienThiKetQua(oNhap, oThongBao, thongBaoLoi) {
    const hopLe = thongBaoLoi === '';

    oNhap.classList.toggle('loi', !hopLe);
    oNhap.classList.toggle('ok', hopLe);
    oNhap.setAttribute('aria-invalid', hopLe ? 'false' : 'true');

    oThongBao.classList.toggle('loi', !hopLe);
    oThongBao.classList.toggle('ok', hopLe);
    oThongBao.textContent = hopLe ? '✓ Hợp lệ' : `✗ ${thongBaoLoi}`;
}

function kiemTraTruong(truong) {
    const thongBaoLoi = truong.kiemTra(truong.oNhap.value);
    hienThiKetQua(truong.oNhap, truong.oThongBao, thongBaoLoi);
    return thongBaoLoi === '';
}

cacTruong.forEach((truong) => {
    truong.oNhap.addEventListener('input', () => {
        oKetQua.textContent = '';
        kiemTraTruong(truong);

        const dangSuaMatKhau = truong.oNhap === oMatKhau;
        const dangSuaXacNhan = truong.oNhap === oXacNhan;
        if ((dangSuaMatKhau || dangSuaXacNhan) && oXacNhan.value !== '') {
            kiemTraTruong(cacTruong[3]);
        }
    });

    truong.oNhap.addEventListener('blur', () => {
        if (truong.oNhap.value !== '') {
            kiemTraTruong(truong);
        }
    });
});

formDangKy.addEventListener('submit', (suKien) => {
    suKien.preventDefault();

    let oNhapLoiDauTien = null;
    cacTruong.forEach((truong) => {
        const hopLe = kiemTraTruong(truong);
        if (!hopLe && oNhapLoiDauTien === null) {
            oNhapLoiDauTien = truong.oNhap;
        }
    });

    if (oNhapLoiDauTien !== null) {
        oKetQua.textContent = '';
        oNhapLoiDauTien.focus();
        return;
    }

    oKetQua.textContent = '✓ Đăng ký thành công!';
});
