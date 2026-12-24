const dongHo = document.getElementById('dong-ho');
const loiChao = document.getElementById('loi-chao');

function dinhDangHaiChuSo(n) {
    return String(n).padStart(2, '0');
}

function taoAnhSo(chuSo) {
    return `<img src="images/${dinhDangHaiChuSo(chuSo)}.gif" alt="">`;
}

function taoAnhHaiCham(dangAn) {
    const lop = dangAn ? 'hai-cham an' : 'hai-cham';
    return `<img class="${lop}" src="images/haicham.gif" alt="">`;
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
