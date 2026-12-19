const formLich = document.getElementById("formlich");
const oNgay = document.getElementById("ngay-nhap");
const oThang = document.getElementById("thang-nhap");
const oNam = document.getElementById("nam-nhap");
const elNam = document.getElementById("nam");
const elThang = document.getElementById("thang");
const elNgay = document.getElementById("ngay");
const elThu = document.getElementById("thu");
const elChao = document.getElementById("loi-chao");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    elChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    elChao.textContent = "Chào buổi chiều!";
  } else {
    elChao.textContent = "Chào buổi tối!";
  }
}

function inLich(ngay, thang, nam) {
  const ngayChon = new Date(nam, thang - 1, ngay);
  elNam.textContent = ngayChon.getFullYear();
  elThang.textContent = "Tháng " + (ngayChon.getMonth() + 1);
  elNgay.textContent = ngayChon.getDate();
  elThu.textContent = dinhDangThu.format(ngayChon);
}

formLich.addEventListener("submit", function (event) {
  event.preventDefault();
  const ngay = parseInt(oNgay.value, 10);
  const thang = parseInt(oThang.value, 10);
  const nam = parseInt(oNam.value, 10);
  if (!Number.isFinite(ngay) || !Number.isFinite(thang) || !Number.isFinite(nam)) {
    return;
  }
  inLich(ngay, thang, nam);
  capNhatLoiChao();
});

const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();
inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
capNhatLoiChao();
