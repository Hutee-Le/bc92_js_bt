/* 
==========================
   MÔ HÌNH 3 KHỐI
==========================

1. INPUT:
   - Số ngày làm (người dùng nhập)
   - Lương 1 ngày = 100000

2. PROCESS:
   tổngLương = lương1Ngày * sốNgàyLàm

3. OUTPUT:
   - Hiển thị tổng lương ra màn hình web
*/

document.getElementById("btnTinh").onclick = function () {
  var luongMotNgay = 100000;

  var soNgay = document.getElementById("soNgay").value;

  if (soNgay === "" || soNgay < 0) {
    document.getElementById("ketQua").innerHTML = "Vui lòng nhập số ngày hợp lệ!";
    return;
  }

  var tongLuong = luongMotNgay * soNgay;

  document.getElementById("ketQua").innerHTML =
    "Tổng lương là: " + tongLuong.toLocaleString("vi-VN") + " VNĐ";
};