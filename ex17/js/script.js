const formDangKy = document.querySelector('.register-form');

const oHoTen = document.getElementById('full-name');
const oEmail = document.getElementById('email');
const oMatKhau = document.getElementById('password');
const oXacNhan = document.getElementById('confirm-password');

const tbHoTen = document.getElementById('full-name-msg');
const tbEmail = document.getElementById('email-msg');
const tbMatKhau = document.getElementById('password-msg');
const tbXacNhan = document.getElementById('confirm-password-msg');
const oKetQua = document.getElementById('register-result');

const MAU_EMAIL = /^[a-zA-Z0-9._%+-]+@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;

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
    if (phan[0].startsWith('.') || phan[0].endsWith('.') || phan[0].includes('..')) {
        return 'Email không hợp lệ (phần tên trước @ không đúng định dạng)';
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
    if (giaTri.trim() === '') {
        return 'Mật khẩu không được chỉ gồm khoảng trắng';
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

    oNhap.classList.toggle('is-invalid', !hopLe);
    oNhap.classList.toggle('is-valid', hopLe);
    oNhap.setAttribute('aria-invalid', hopLe ? 'false' : 'true');

    oThongBao.classList.toggle('is-invalid', !hopLe);
    oThongBao.classList.toggle('is-valid', hopLe);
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

        if (truong.oNhap === oMatKhau && oXacNhan.value !== '') {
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
