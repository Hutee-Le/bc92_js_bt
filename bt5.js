// Mô hình 3 khối
// Input: số có 2 chữ số (vd: 12, 44, 83)
// Process: 
//    hang_dv = so % 10
//    hang_chuc = Math.floor(so / 10)
//    tong = hang_dv + hang_chuc
// Output: tổng 2 ký số

function tong2KySo() {
    var so = Number(document.getElementById("so2ChuSo").value);

    var hangDV = so % 10;
    var hangChuc = Math.floor(so / 10);

    var tong = hangDV + hangChuc;

    document.getElementById("kq2KySo").innerHTML =
        "Tổng 2 ký số: " + tong;
}
