let barang = "Kopi";
let harga = 5000;
let jumlah = 3;
let bayar = 20000;
let total = harga * jumlah;
let kembalian = bayar - total;

console.log("Barang: " + barang);
console.log("Total: " + total);
console.log("Bayar: " + bayar);
if (bayar < total) {
  console.log("Uang anda kurang");
} else {
  console.log("Kembalian: " + kembalian);
}
if (jumlah > 2) {
  console.log("Anda dapat bonus");
}
