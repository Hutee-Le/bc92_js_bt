// Mô hình 3 khối
// Input: chiều dài, chiều rộng
// Process: diện tích = dài * rộng
//          chu vi = (dài + rộng) * 2
// Output: diện tích & chu vi

function tinhHCN() {
    var dai = Number(document.getElementById("chieuDai").value);
    var rong = Number(document.getElementById("chieuRong").value);

    var dienTich = dai * rong;
    var chuVi = (dai + rong) * 2;

    document.getElementById("kqHCN").innerHTML =
        "Diện tích: " + dienTich + "<br>Chu vi: " + chuVi;
}
