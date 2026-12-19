const dsCongViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
  { id: 2, ten: "Làm bài tập CSS Grid", hoanThanh: false },
  { id: 3, ten: "Quay video OBS nộp bài", hoanThanh: false }
];
let idTiepTheo = 4;

const formNhap = document.getElementById("thanh-nhap");
const oNhap = document.getElementById("o-nhap");
const danhSach = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");

function demChuaHoanThanh() {
  return dsCongViec.filter(function (viec) {
    return !viec.hoanThanh;
  }).length;
}

function hienThiDanhSach() {
  danhSach.textContent = "";

  dsCongViec.forEach(function (viec) {
    const li = document.createElement("li");
    li.dataset.id = viec.id;
    if (viec.hoanThanh) li.className = "done";

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    li.append(oKiem, tenViec, nutXoa);
    danhSach.append(li);
  });

  chanTrang.textContent = "Còn " + demChuaHoanThanh() + " việc chưa hoàn thành";
}

formNhap.addEventListener("submit", function (suKien) {
  suKien.preventDefault();
  const ten = oNhap.value.trim();
  if (ten === "") return;
  dsCongViec.push({ id: idTiepTheo++, ten: ten, hoanThanh: false });
  oNhap.value = "";
  hienThiDanhSach();
  oNhap.focus();
});

danhSach.addEventListener("click", function (suKien) {
  const li = suKien.target.closest("li");
  if (!li) return;
  const id = Number(li.dataset.id);
  const viTri = dsCongViec.findIndex(function (viec) {
    return viec.id === id;
  });
  if (viTri === -1) return;

  if (suKien.target.closest(".nut-xoa")) {
    dsCongViec.splice(viTri, 1);
  } else {
    dsCongViec[viTri].hoanThanh = !dsCongViec[viTri].hoanThanh;
  }
  hienThiDanhSach();
});

hienThiDanhSach();
