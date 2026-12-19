const elPhepTinh = document.getElementById("phep-tinh");
const elKetQua = document.getElementById("ket-qua");
const banPhim = document.getElementById("ban-phim");
const cacNut = banPhim.querySelectorAll(".nut");

const CAC_PHEP = ["+", "−", "×", "÷", "%"];

let bieuThuc = "";
let vuaTinh = false;

function tachToken(chuoi) {
  const tokens = [];
  let i = 0;
  while (i < chuoi.length) {
    const c = chuoi[i];
    if (c === " ") {
      i++;
      continue;
    }
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < chuoi.length && /[0-9.]/.test(chuoi[j])) j++;
      if (chuoi[j] === "e" || chuoi[j] === "E") {
        let k = j + 1;
        if (chuoi[k] === "+" || chuoi[k] === "-") k++;
        if (/[0-9]/.test(chuoi[k] || "")) {
          while (k < chuoi.length && /[0-9]/.test(chuoi[k])) k++;
          j = k;
        }
      }
      const so = Number(chuoi.slice(i, j));
      if (!Number.isFinite(so)) return null;
      tokens.push({ loai: "so", gt: so });
      i = j;
      continue;
    }
    if ("+-−×÷%()".includes(c)) {
      let chuan = c;
      if (c === "−") chuan = "-";
      else if (c === "×") chuan = "*";
      else if (c === "÷") chuan = "/";
      tokens.push({ loai: "pt", gt: chuan });
      i++;
      continue;
    }
    return null;
  }
  return tokens;
}

function tinhBieuThuc(chuoi) {
  const tokens = tachToken(chuoi);
  if (!tokens || tokens.length === 0) return null;

  let vt = 0;
  const xem = () => tokens[vt];
  const lay = () => tokens[vt++];

  function docBieuThuc() {
    let gt = docHang();
    while (xem() && xem().loai === "pt" && (xem().gt === "+" || xem().gt === "-")) {
      const op = lay().gt;
      const phai = docHang();
      gt = op === "+" ? gt + phai : gt - phai;
    }
    return gt;
  }

  function docHang() {
    let gt = docDon();
    while (xem() && xem().loai === "pt") {
      const op = xem().gt;
      if (op === "*" || op === "/") {
        lay();
        const phai = docDon();
        if (op === "/") {
          if (phai === 0) throw new Error("chia 0");
          gt /= phai;
        } else {
          gt *= phai;
        }
      } else if (op === "%") {
        lay();
        const sau = xem();
        const laModulo = sau && (sau.loai === "so" || (sau.loai === "pt" && sau.gt === "("));
        if (laModulo) {
          const phai = docDon();
          if (phai === 0) throw new Error("chia 0");
          gt %= phai;
        } else {
          gt /= 100;
        }
      } else if (op === "(") {
        gt *= docDon();
      } else {
        break;
      }
    }
    return gt;
  }

  function docDon() {
    const tk = xem();
    if (tk && tk.loai === "pt" && (tk.gt === "+" || tk.gt === "-")) {
      const op = lay().gt;
      const gt = docDon();
      return op === "-" ? -gt : gt;
    }
    return docChinh();
  }

  function docChinh() {
    const tk = lay();
    if (!tk) throw new Error("thiếu số");
    if (tk.loai === "so") return tk.gt;
    if (tk.loai === "pt" && tk.gt === "(") {
      const gt = docBieuThuc();
      const dong = lay();
      if (!dong || dong.gt !== ")") throw new Error("thiếu )");
      return gt;
    }
    throw new Error("sai cú pháp");
  }

  try {
    const kq = docBieuThuc();
    if (vt !== tokens.length) return null;
    if (!Number.isFinite(kq)) return null;
    return kq;
  } catch (loi) {
    return null;
  }
}

function dinhDangSo(so) {
  if (!Number.isFinite(so)) return "Lỗi";
  return String(Number(so.toPrecision(12)));
}

function hienThi() {
  const bt = bieuThuc.trim();
  elPhepTinh.textContent = bt;
  if (bt === "") {
    elKetQua.textContent = "0";
    return;
  }
  const kq = tinhBieuThuc(bt);
  if (kq !== null) elKetQua.textContent = dinhDangSo(kq);
}

function xoaHet() {
  bieuThuc = "";
  vuaTinh = false;
  elPhepTinh.textContent = "";
  elKetQua.textContent = "0";
}

function tinhKetQua() {
  const bt = bieuThuc.trim();
  if (bt === "") return;
  const kq = tinhBieuThuc(bt);
  elPhepTinh.textContent = bt + " =";
  if (kq === null) {
    elKetQua.textContent = "Lỗi";
    vuaTinh = false;
    return;
  }
  const chuoiKq = dinhDangSo(kq);
  elKetQua.textContent = chuoiKq;
  bieuThuc = chuoiKq;
  vuaTinh = true;
}

function bamNut(gt) {
  if (gt === "C") {
    xoaHet();
    return;
  }
  if (gt === "=") {
    tinhKetQua();
    return;
  }

  const laChuSo = /^[0-9.]$/.test(gt);

  if (vuaTinh) {
    if (laChuSo || gt === "(") bieuThuc = "";
    vuaTinh = false;
  }

  if (laChuSo) {
    if (gt === ".") {
      const soCuoi = bieuThuc.match(/[0-9.]*$/)[0];
      if (soCuoi.includes(".")) return;
      if (soCuoi === "" && !/[0-9)]$/.test(bieuThuc)) {
        bieuThuc += "0";
      }
    }
    bieuThuc += gt;
  } else if (gt === "(" || gt === ")") {
    if (gt === ")" && bieuThuc.trim() === "") return;
    bieuThuc += gt;
  } else if (CAC_PHEP.includes(gt)) {
    bieuThuc = bieuThuc.replace(/\s+$/, "");
    if (bieuThuc === "") {
      if (gt !== "+" && gt !== "−") return;
      bieuThuc = gt + " ";
    } else {
      bieuThuc = bieuThuc.replace(/[+−×÷%]\s*$/, "").replace(/\s+$/, "");
      bieuThuc += " " + gt + " ";
    }
  }

  hienThi();
}

function xoaMotKyTu() {
  if (vuaTinh) {
    xoaHet();
    return;
  }
  bieuThuc = bieuThuc.replace(/\s+$/, "");
  bieuThuc = bieuThuc.slice(0, -1).replace(/\s+$/, "");
  hienThi();
  if (bieuThuc === "") elKetQua.textContent = "0";
}

function nhayNut(gt) {
  const nut = Array.from(cacNut).find(function (n) {
    return n.dataset.gt === gt;
  });
  if (!nut) return;
  nut.classList.add("dang-bam");
  setTimeout(function () {
    nut.classList.remove("dang-bam");
  }, 120);
}

banPhim.addEventListener("click", function (suKien) {
  const nut = suKien.target.closest(".nut");
  if (!nut) return;
  bamNut(nut.dataset.gt);
  nut.blur();
});

document.addEventListener("keydown", function (suKien) {
  const phim = suKien.key;
  let gt = null;

  if (/^[0-9.]$/.test(phim)) gt = phim;
  else if (phim === "+") gt = "+";
  else if (phim === "-" || phim === "−") gt = "−";
  else if (phim === "*" || phim === "×") gt = "×";
  else if (phim === "/" || phim === "÷") gt = "÷";
  else if (phim === "%") gt = "%";
  else if (phim === "(" || phim === ")") gt = phim;
  else if (phim === "Enter" || phim === "=") gt = "=";
  else if (phim === "Backspace") {
    suKien.preventDefault();
    xoaMotKyTu();
    return;
  } else if (phim === "Escape" || phim === "Delete" || phim === "c" || phim === "C") {
    gt = "C";
  }

  if (gt === null) return;
  suKien.preventDefault();
  bamNut(gt);
  nhayNut(gt);
});

hienThi();
