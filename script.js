let display = document.getElementById("display");

function appendValue(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = "";
}

function showValue() {
  // Ubah output menjadi "UTANG DI BAYAR BANG" tanpa menghitung ekspresi
  display.value = "UTANG DIBAYAR BANG";
}
