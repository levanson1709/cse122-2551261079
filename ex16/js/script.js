const danhSachCongViec = [
    { ten: 'Đọc chương HTML5 cơ bản', hoanThanh: true },
    { ten: 'Làm bài tập CSS Grid', hoanThanh: false },
    { ten: 'Quay video OBS nộp bài', hoanThanh: false }
];

const formNhap = document.querySelector('.todo-form');
const oNhap = formNhap.querySelector('input');
const danhSach = document.querySelector('.todo-list');
const chanTrang = document.querySelector('.todo-footer');

function taoMucCongViec(congViec, viTri) {
    const muc = document.createElement('li');
    muc.dataset.index = viTri;

    if (congViec.hoanThanh) {
        muc.classList.add('done');
    }

    const nutChuyen = document.createElement('button');
    nutChuyen.type = 'button';
    nutChuyen.className = 'todo-toggle';
    nutChuyen.setAttribute('aria-pressed', String(congViec.hoanThanh));

    const oKiem = document.createElement('span');
    oKiem.className = 'todo-checkbox';
    oKiem.setAttribute('aria-hidden', 'true');

    const tenViec = document.createElement('span');
    tenViec.className = 'todo-text';
    tenViec.textContent = congViec.ten;

    nutChuyen.append(oKiem, tenViec);

    const nutXoa = document.createElement('button');
    nutXoa.type = 'button';
    nutXoa.className = 'delete-btn';
    nutXoa.textContent = 'Xoá';
    nutXoa.setAttribute('aria-label', `Xoá việc: ${congViec.ten}`);

    muc.append(nutChuyen, nutXoa);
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
        oNhap.focus();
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

    const viTri = Number(muc.dataset.index);

    if (suKien.target.closest('.delete-btn')) {
        danhSachCongViec.splice(viTri, 1);
        veDanhSach();
        return;
    }

    if (suKien.target.closest('.todo-toggle')) {
        danhSachCongViec[viTri].hoanThanh = !danhSachCongViec[viTri].hoanThanh;
        veDanhSach();
        const nutSauKhiVe = danhSach.querySelector(`li[data-index="${viTri}"] .todo-toggle`);
        if (nutSauKhiVe) {
            nutSauKhiVe.focus();
        }
    }
});

veDanhSach();
