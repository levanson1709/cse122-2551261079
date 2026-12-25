const dongHo = document.getElementById('dong-ho');
const loiChao = document.getElementById('loi-chao');

function dinhDangHaiChuSo(n) {
    return String(n).padStart(2, '0');
}

function taoAnhSo(chuSo) {
    return `<img src="images/${dinhDangHaiChuSo(chuSo)}.gif" alt="" width="40" height="52" decoding="async">`;
}

function taoAnhHaiCham(dangAn) {
    const lop = dangAn ? 'colon is-hidden' : 'colon';
    return `<img class="${lop}" src="images/haicham.gif" alt="" width="40" height="52" decoding="async">`;
}

function layLoiChao(gio) {
    if (gio < 12) {
        return 'Chào buổi sáng!';
    }
    if (gio < 18) {
        return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
}

function tachChuSo(n) {
    return {
        hangChuc: Math.floor(n / 10),
        hangDonVi: n % 10
    };
}

function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    const gioSo = tachChuSo(gio);
    const phutSo = tachChuSo(phut);
    const giaySo = tachChuSo(giay);
    const anHaiCham = giay % 2 === 1;

    dongHo.innerHTML = [
        taoAnhSo(gioSo.hangChuc),
        taoAnhSo(gioSo.hangDonVi),
        taoAnhHaiCham(anHaiCham),
        taoAnhSo(phutSo.hangChuc),
        taoAnhSo(phutSo.hangDonVi),
        taoAnhHaiCham(anHaiCham),
        taoAnhSo(giaySo.hangChuc),
        taoAnhSo(giaySo.hangDonVi)
    ].join('');

    const gioHienTai = `${dinhDangHaiChuSo(gio)}:${dinhDangHaiChuSo(phut)}:${dinhDangHaiChuSo(giay)}`;
    dongHo.setAttribute('aria-label', `Đồng hồ điện tử ${gioHienTai}`);
    loiChao.textContent = layLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
