const formDk = document.getElementById("form-dk");
const oHoTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("mat-khau");
const oXacNhan = document.getElementById("xac-nhan");
const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const thongBao = document.getElementById("thong-bao");

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

function kiemTraHoTen(gt) {
  const ten = gt.trim();
  if (ten === "") return "Họ và tên không được để trống";
  if (ten.length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
  return "";
}

function kiemTraEmail(gt) {
  const email = gt.trim();
  if (email === "") return "Email không được để trống";
  if (!email.includes("@")) return "Email không hợp lệ (thiếu ký tự @)";
  if (EMAIL_RE.test(email)) return "";
  const tenMien = email.slice(email.lastIndexOf("@") + 1);
  if (!tenMien.includes(".") || tenMien.startsWith(".") || tenMien.endsWith(".")) {
    return "Email không hợp lệ (thiếu tên miền)";
  }
  return "Email không hợp lệ";
}

function kiemTraMatKhau(gt) {
  if (gt === "") return "Mật khẩu không được để trống";
  if (gt.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
  return "";
}

function kiemTraXacNhan(gt) {
  if (gt === "") return "Vui lòng nhập lại mật khẩu";
  if (gt !== oMatKhau.value) return "Mật khẩu xác nhận không khớp";
  return "";
}

function hienThiKetQua(oNhap, oTb, loi) {
  if (loi === "") {
    oNhap.classList.remove("loi");
    oNhap.classList.add("ok");
    oTb.className = "tb ok";
    oTb.textContent = "✓ Hợp lệ";
  } else {
    oNhap.classList.remove("ok");
    oNhap.classList.add("loi");
    oTb.className = "tb loi";
    oTb.textContent = "✗ " + loi;
  }
}

function kiemTraTruong(oNhap, oTb, hamKiemTra) {
  const loi = hamKiemTra(oNhap.value);
  hienThiKetQua(oNhap, oTb, loi);
  return loi === "";
}

function anThongBao() {
  thongBao.classList.remove("hien");
  thongBao.textContent = "";
}

oHoTen.addEventListener("input", function () {
  anThongBao();
  kiemTraTruong(oHoTen, tbHoTen, kiemTraHoTen);
});

oEmail.addEventListener("input", function () {
  anThongBao();
  kiemTraTruong(oEmail, tbEmail, kiemTraEmail);
});

oMatKhau.addEventListener("input", function () {
  anThongBao();
  kiemTraTruong(oMatKhau, tbMatKhau, kiemTraMatKhau);
  if (oXacNhan.value !== "" || tbXacNhan.textContent !== "") {
    kiemTraTruong(oXacNhan, tbXacNhan, kiemTraXacNhan);
  }
});

oXacNhan.addEventListener("input", function () {
  anThongBao();
  kiemTraTruong(oXacNhan, tbXacNhan, kiemTraXacNhan);
});

formDk.addEventListener("submit", function (suKien) {
  suKien.preventDefault();

  const ketQua = [
    kiemTraTruong(oHoTen, tbHoTen, kiemTraHoTen),
    kiemTraTruong(oEmail, tbEmail, kiemTraEmail),
    kiemTraTruong(oMatKhau, tbMatKhau, kiemTraMatKhau),
    kiemTraTruong(oXacNhan, tbXacNhan, kiemTraXacNhan)
  ];
  const cacONhap = [oHoTen, oEmail, oMatKhau, oXacNhan];

  if (ketQua.every(Boolean)) {
    thongBao.textContent = "✓ Đăng ký thành công! Thông tin đã vượt qua kiểm tra.";
    thongBao.classList.add("hien");
  } else {
    anThongBao();
    const oDauTien = cacONhap.find(function (o, i) {
      return !ketQua[i];
    });
    if (oDauTien) oDauTien.focus();
  }
});
