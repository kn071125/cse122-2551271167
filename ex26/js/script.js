const formClb = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

function anKetQua() {
  ketQua.classList.add("d-none");
  ketQua.textContent = "";
}

formClb.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!formClb.checkValidity()) {
    formClb.reportValidity();
    anKetQua();
    return;
  }

  const hoTen = document.getElementById("hoTen").value.trim();
  const maSv = document.getElementById("maSv").value.trim();
  const lop = document.getElementById("lop").value;
  const kyNang = formClb.querySelector('input[name="kn"]:checked').value;

  ketQua.textContent =
    "Đăng ký thành công: " + hoTen + " (" + maSv + " - " + lop + ") | Kỹ năng: " + kyNang;
  ketQua.classList.remove("d-none");
});

formClb.addEventListener("reset", function () {
  anKetQua();
});
