const congTac = document.getElementById("cong-tac");
const chanTrang = document.querySelector(".chan-trang");

function capNhatCheDo() {
  document.body.classList.toggle("toi", congTac.checked);
  chanTrang.textContent = congTac.checked
    ? "Đây là giao diện ở chế độ TỐI (đang bật)"
    : "Đây là giao diện ở chế độ SÁNG (đang tắt)";
}

congTac.addEventListener("change", capNhatCheDo);
capNhatCheDo();
