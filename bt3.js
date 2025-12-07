// Mô hình 3 khối
// Input: số USD người dùng nhập
// Process: VND = USD * 23500
// Output: số tiền VND sau quy đổi

function tinhQuyDoi() {
    var usd = Number(document.getElementById("usdInput").value);
    var vnd = usd * 23500;

    document.getElementById("kqQuyDoi").innerHTML = 
        usd + " USD = " + vnd.toLocaleString() + " VND";
}