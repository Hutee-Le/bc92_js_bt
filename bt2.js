/*
==========================
      MÔ HÌNH 3 KHỐI
==========================

1. INPUT:
   - 5 ô input: so1, so2, so3, so4, so5
2. PROCESS:
   - sum = 0
   - sum += Number(input)
   - average = sum / 5
3. OUTPUT:
   - Hiển thị trung bình
*/

document.getElementById("btnAverage").onclick = function () {
  let sum = 0; // chỉ dùng 1 biến

  sum += Number(document.getElementById("so1").value);
  sum += Number(document.getElementById("so2").value);
  sum += Number(document.getElementById("so3").value);
  sum += Number(document.getElementById("so4").value);
  sum += Number(document.getElementById("so5").value);

  let average = sum / 5;

  document.getElementById("ketQua2").innerHTML =
    "Giá trị trung bình là: " + average;
};