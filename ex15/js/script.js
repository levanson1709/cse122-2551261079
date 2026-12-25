const manHinhPhepTinh = document.getElementById('phep-tinh');
const manHinhKetQua = document.getElementById('ket-qua');
const luoiPhim = document.querySelector('.keypad');

const CAC_PHEP_TOAN = ['+', '−', '×', '÷', '%'];

let bieuThuc = '';
let vuaTinhXong = false;
let ketQuaCuoi = '';

function laChuSo(kyTu) {
    return /^[0-9]$/.test(kyTu);
}

function laToanTu(kyTu) {
    return CAC_PHEP_TOAN.includes(kyTu);
}

function chuanHoaBieuThuc(bieuThucNhap) {
    return bieuThucNhap
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-')
        .replace(/\s+/g, '');
}

function tinhBieuThuc(bieuThucNhap) {
    const s = chuanHoaBieuThuc(bieuThucNhap);
    if (s === '') {
        throw new Error('Biểu thức rỗng');
    }

    let viTri = 0;

    function docNguyenTo() {
        if (s[viTri] === '(') {
            viTri++;
            const giaTri = docBieuThuc();
            if (s[viTri] !== ')') {
                throw new Error('Thiếu dấu đóng ngoặc');
            }
            viTri++;
            return giaTri;
        }

        const batDau = viTri;
        let daCoDauCham = false;

        while (viTri < s.length && (/[0-9]/.test(s[viTri]) || s[viTri] === '.')) {
            if (s[viTri] === '.') {
                if (daCoDauCham) {
                    throw new Error('Số không hợp lệ');
                }
                daCoDauCham = true;
            }
            viTri++;
        }

        if (batDau === viTri) {
            throw new Error('Biểu thức không hợp lệ');
        }

        const so = Number(s.slice(batDau, viTri));
        if (!Number.isFinite(so)) {
            throw new Error('Số không hợp lệ');
        }
        return so;
    }

    function docNhan() {
        while (s[viTri] === '+') {
            viTri++;
        }
        if (s[viTri] === '-') {
            viTri++;
            return -docNhan();
        }
        return docNguyenTo();
    }

    function docHang() {
        let giaTri = docNhan();

        while (s[viTri] === '*' || s[viTri] === '/' || s[viTri] === '%') {
            const phepToan = s[viTri];
            viTri++;
            const vePhai = docNhan();

            if (phepToan === '*') {
                giaTri *= vePhai;
            } else if (phepToan === '/') {
                if (vePhai === 0) {
                    throw new Error('Không thể chia cho 0');
                }
                giaTri /= vePhai;
            } else {
                if (vePhai === 0) {
                    throw new Error('Không thể chia cho 0');
                }
                giaTri %= vePhai;
            }
        }

        return giaTri;
    }

    function docBieuThuc() {
        let giaTri = docHang();

        while (s[viTri] === '+' || s[viTri] === '-') {
            const phepToan = s[viTri];
            viTri++;
            const vePhai = docHang();
            giaTri = phepToan === '+' ? giaTri + vePhai : giaTri - vePhai;
        }

        return giaTri;
    }

    const ketQua = docBieuThuc();
    if (viTri < s.length || !Number.isFinite(ketQua)) {
        throw new Error('Biểu thức không hợp lệ');
    }
    return ketQua;
}

function dinhDangSo(so) {
    if (!Number.isFinite(so)) {
        return 'Lỗi';
    }
    const lamTron = Number(so.toPrecision(12));
    if (Object.is(lamTron, -0)) {
        return '0';
    }
    return String(lamTron);
}

function dinhDangBieuThuc(bieuThucNhap) {
    let ketQua = '';
    for (let i = 0; i < bieuThucNhap.length; i++) {
        const kyTu = bieuThucNhap[i];
        if ('+×÷%'.includes(kyTu)) {
            ketQua += ` ${kyTu} `;
        } else if (kyTu === '−') {
            const truoc = bieuThucNhap[i - 1];
            if (i === 0 || truoc === '(' || laToanTu(truoc)) {
                ketQua += '−';
            } else {
                ketQua += ' − ';
            }
        } else {
            ketQua += kyTu;
        }
    }
    return ketQua.replace(/\s+/g, ' ').trim();
}

function hienThiPhepTinh() {
    manHinhPhepTinh.textContent = dinhDangBieuThuc(bieuThuc);
}

function xemTruocKetQua() {
    if (bieuThuc === '') {
        manHinhKetQua.textContent = '0';
        return;
    }
    try {
        manHinhKetQua.textContent = dinhDangSo(tinhBieuThuc(bieuThuc));
    } catch (loi) {
        return;
    }
}

function capNhatSauKhiNhap() {
    hienThiPhepTinh();
    xemTruocKetQua();
}

function batDauBieuThucMoi() {
    bieuThuc = '';
    vuaTinhXong = false;
    ketQuaCuoi = '';
    manHinhKetQua.textContent = '0';
}

function themChuSo(chuSo) {
    if (vuaTinhXong) {
        batDauBieuThucMoi();
    }
    if (bieuThuc.endsWith(')')) {
        return;
    }
    bieuThuc += chuSo;
    capNhatSauKhiNhap();
}

function themDauCham() {
    if (vuaTinhXong) {
        batDauBieuThucMoi();
    }
    if (bieuThuc.endsWith(')')) {
        return;
    }
    const soCuoi = bieuThuc.split(/[+−×÷%(]/).pop();
    if (soCuoi.includes('.')) {
        return;
    }
    bieuThuc += soCuoi === '' ? '0.' : '.';
    capNhatSauKhiNhap();
}

function themToanTu(kyTu) {
    if (vuaTinhXong) {
        if (ketQuaCuoi === '') {
            return;
        }
        bieuThuc = ketQuaCuoi.replace('-', '−');
        vuaTinhXong = false;
    }

    if (bieuThuc === '') {
        if (kyTu === '−') {
            bieuThuc = '−';
            capNhatSauKhiNhap();
        }
        return;
    }

    const cuoi = bieuThuc.slice(-1);
    if (cuoi === '(') {
        if (kyTu === '−') {
            bieuThuc += '−';
            capNhatSauKhiNhap();
        }
        return;
    }

    if (laToanTu(cuoi)) {
        if (kyTu === '−' && cuoi !== '−') {
            bieuThuc += '−';
        } else {
            const truocCuoi = bieuThuc.slice(-2, -1);
            if (bieuThuc.length === 1 || truocCuoi === '(') {
                if (kyTu === '−') {
                    return;
                }
                return;
            }
            if (laToanTu(truocCuoi)) {
                bieuThuc = bieuThuc.slice(0, -2) + kyTu;
            } else {
                bieuThuc = bieuThuc.slice(0, -1) + kyTu;
            }
        }
    } else {
        bieuThuc += kyTu;
    }
    capNhatSauKhiNhap();
}

function themMoNgoac() {
    if (vuaTinhXong) {
        batDauBieuThucMoi();
    }
    const cuoi = bieuThuc.slice(-1);
    if (bieuThuc === '' || cuoi === '(' || laToanTu(cuoi)) {
        bieuThuc += '(';
    } else {
        bieuThuc += '×(';
    }
    capNhatSauKhiNhap();
}

function themDongNgoac() {
    if (vuaTinhXong) {
        return;
    }
    const soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;
    const cuoi = bieuThuc.slice(-1);

    if (soMo > soDong && (laChuSo(cuoi) || cuoi === ')' || cuoi === '.')) {
        bieuThuc += ')';
        capNhatSauKhiNhap();
    }
}

function bamNgoac() {
    const soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;
    const cuoi = bieuThuc.slice(-1);
    const sauGiaTri = laChuSo(cuoi) || cuoi === ')' || cuoi === '.';

    if (!vuaTinhXong && sauGiaTri && soMo > soDong) {
        themDongNgoac();
    } else {
        themMoNgoac();
    }
}

function xoaHet() {
    batDauBieuThucMoi();
    hienThiPhepTinh();
}

function xoaKyTuCuoi() {
    if (vuaTinhXong) {
        xoaHet();
        return;
    }
    bieuThuc = bieuThuc.slice(0, -1);
    capNhatSauKhiNhap();
}

function tinhKetQua() {
    if (bieuThuc === '' || vuaTinhXong) {
        return;
    }
    try {
        ketQuaCuoi = dinhDangSo(tinhBieuThuc(bieuThuc));
        manHinhKetQua.textContent = ketQuaCuoi;
        vuaTinhXong = true;
    } catch (loi) {
        ketQuaCuoi = '';
        manHinhKetQua.textContent = 'Lỗi';
        vuaTinhXong = true;
    }
}

function xuLyNut(nut) {
    const hanhDong = nut.dataset.hanhDong;
    if (hanhDong === 'xoa') {
        xoaHet();
        return;
    }
    if (hanhDong === 'bang') {
        tinhKetQua();
        return;
    }
    if (hanhDong === 'ngoac') {
        bamNgoac();
        return;
    }

    const kyTu = nut.dataset.giaTri;
    if (!kyTu) {
        return;
    }
    if (laChuSo(kyTu)) {
        themChuSo(kyTu);
    } else if (kyTu === '.') {
        themDauCham();
    } else if (laToanTu(kyTu)) {
        themToanTu(kyTu);
    }
}

luoiPhim.addEventListener('click', (suKien) => {
    const nut = suKien.target.closest('button');
    if (!nut || !luoiPhim.contains(nut)) {
        return;
    }
    xuLyNut(nut);
});

document.addEventListener('keydown', (suKien) => {
    if (suKien.ctrlKey || suKien.metaKey || suKien.altKey) {
        return;
    }

    const phim = suKien.key;

    if (/^[0-9]$/.test(phim)) {
        themChuSo(phim);
    } else if (phim === '.' || phim === ',') {
        themDauCham();
    } else if (phim === '+') {
        themToanTu('+');
    } else if (phim === '-') {
        themToanTu('−');
    } else if (phim === '*') {
        themToanTu('×');
    } else if (phim === '/') {
        suKien.preventDefault();
        themToanTu('÷');
    } else if (phim === '%') {
        themToanTu('%');
    } else if (phim === '(') {
        themMoNgoac();
    } else if (phim === ')') {
        themDongNgoac();
    } else if (phim === 'Enter' || phim === '=') {
        suKien.preventDefault();
        tinhKetQua();
    } else if (phim === 'Escape' || phim === 'c' || phim === 'C') {
        xoaHet();
    } else if (phim === 'Backspace') {
        suKien.preventDefault();
        xoaKyTuCuoi();
    }
});
