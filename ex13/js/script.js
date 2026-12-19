const elChao = document.getElementById("loi-chao");
const cacHaiCham = document.querySelectorAll(".hai-cham");

function datSo(id, so) {
  document.getElementById(id).src = "images/0" + so + ".gif";
}

function capNhatLoiChao(gio) {
  if (gio < 12) {
    elChao.textContent = "Chào buổi sáng";
  } else if (gio < 18) {
    elChao.textContent = "Chào buổi chiều";
  } else {
    elChao.textContent = "Chào buổi tối";
  }
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  datSo("gio-chuc", Math.floor(gio / 10));
  datSo("gio-dv", gio % 10);
  datSo("phut-chuc", Math.floor(phut / 10));
  datSo("phut-dv", phut % 10);
  datSo("giay-chuc", Math.floor(giay / 10));
  datSo("giay-dv", giay % 10);

  const hienHaiCham = giay % 2 === 0;
  cacHaiCham.forEach(function (anh) {
    anh.style.visibility = hienHaiCham ? "visible" : "hidden";
  });

  capNhatLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
