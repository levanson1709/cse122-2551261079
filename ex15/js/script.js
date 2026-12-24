const manHinhPhepTinh = document.getElementById('phep-tinh');
const manHinhKetQua = document.getElementById('ket-qua');
const luoiPhim = document.querySelector('.luoi-phim');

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
