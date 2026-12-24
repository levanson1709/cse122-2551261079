const ketQua = document.getElementById('ketqua');
const loiChao = document.getElementById('loi-chao');

const oNgay = document.getElementById('ngay');
const oThang = document.getElementById('thang');
const oNam = document.getElementById('nam');

const khungNam = ketQua.querySelector('.nam');
const khungThang = ketQua.querySelector('.thang');
const khungNgay = ketQua.querySelector('.ngay');
const khungThu = ketQua.querySelector('.thu');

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

const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();

inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear(), homNay);
capNhatLoiChao();
