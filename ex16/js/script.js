const danhSachCongViec = [
    { ten: 'Đọc chương HTML5 cơ bản', hoanThanh: true },
    { ten: 'Làm bài tập CSS Grid', hoanThanh: false },
    { ten: 'Quay video OBS nộp bài', hoanThanh: false }
];

const formNhap = document.querySelector('.thanh-nhap');
const oNhap = formNhap.querySelector('input');
const danhSach = document.querySelector('.danh-sach');
const chanTrang = document.querySelector('.chan-trang');

function taoMucCongViec(congViec, viTri) {
    const muc = document.createElement('li');
    muc.dataset.viTri = viTri;
    muc.tabIndex = 0;

    if (congViec.hoanThanh) {
        muc.classList.add('done');
    }

    const oKiem = document.createElement('span');
    oKiem.className = 'o-kiem';
    oKiem.setAttribute('aria-hidden', 'true');

    const tenViec = document.createElement('span');
    tenViec.className = 'ten-viec';
    tenViec.textContent = congViec.ten;

    const nutXoa = document.createElement('button');
    nutXoa.type = 'button';
    nutXoa.className = 'nut-xoa';
    nutXoa.textContent = 'Xoá';
    nutXoa.setAttribute('aria-label', `Xoá việc: ${congViec.ten}`);

    muc.append(oKiem, tenViec, nutXoa);
    return muc;
}

function veDanhSach() {
    const manh = document.createDocumentFragment();

    danhSachCongViec.forEach((congViec, viTri) => {
        manh.append(taoMucCongViec(congViec, viTri));
    });

    danhSach.replaceChildren(manh);

    const soChuaXong = danhSachCongViec.filter((congViec) => !congViec.hoanThanh).length;
    chanTrang.textContent = `Còn ${soChuaXong} việc chưa hoàn thành`;
}

formNhap.addEventListener('submit', (suKien) => {
    suKien.preventDefault();

    const tenViec = oNhap.value.trim();
    if (tenViec === '') {
        return;
    }

    danhSachCongViec.push({ ten: tenViec, hoanThanh: false });
    oNhap.value = '';
    veDanhSach();
    oNhap.focus();
});

danhSach.addEventListener('click', (suKien) => {
    const muc = suKien.target.closest('li');
    if (!muc) {
        return;
    }

    const viTri = Number(muc.dataset.viTri);

    if (suKien.target.closest('.nut-xoa')) {
        danhSachCongViec.splice(viTri, 1);
    } else {
        danhSachCongViec[viTri].hoanThanh = !danhSachCongViec[viTri].hoanThanh;
    }

    veDanhSach();
});

danhSach.addEventListener('keydown', (suKien) => {
    if (suKien.key !== 'Enter' && suKien.key !== ' ') {
        return;
    }

    const muc = suKien.target.closest('li');
    if (!muc || suKien.target !== muc) {
        return;
    }

    suKien.preventDefault();

    const viTri = Number(muc.dataset.viTri);
    danhSachCongViec[viTri].hoanThanh = !danhSachCongViec[viTri].hoanThanh;
    veDanhSach();

    const mucSauKhiVe = danhSach.querySelector(`li[data-vi-tri="${viTri}"]`);
    if (mucSauKhiVe) {
        mucSauKhiVe.focus();
    }
});

veDanhSach();
