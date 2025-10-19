// 1. Ambil semua elemen yang dibutuhkan [cite: 290, 292, 293]
const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

// 2. Tambahkan event listener untuk event 'submit' pada form [cite: 296]
form.addEventListener("submit", function (event) {
  // Mencegah form me-reload halaman [cite: 298]
  event.preventDefault();

  // Ambil teks dari input dan hapus spasi di awal/akhir
  const inputValue = input.value.trim();

  // 3. Periksa apakah nilai input kosong [cite: 299]
  if (inputValue === "") {
    // a. Jika kosong:
    // Tampilkan pesan kesalahan [cite: 300]
    errorMessage.textContent = "Field tidak boleh kosong";
    // Tambahkan kelas .invalid dan hapus .valid [cite: 301]
    input.classList.add("invalid");
    input.classList.remove("valid");
  } else {
    // b. Jika tidak kosong:
    // Hapus pesan kesalahan [cite: 304]
    errorMessage.textContent = "";
    // Tambahkan kelas .valid dan hapus .invalid [cite: 305]
    input.classList.add("valid");
    input.classList.remove("invalid");

    // Buat elemen <li> baru [cite: 313]
    const newItem = document.createElement("li");

    // Isi teks elemen baru dengan nilai dari input [cite: 314]
    newItem.textContent = inputValue;

    // Tambahkan elemen baru ke dalam daftar [cite: 316]
    list.append(newItem);

    // Kosongkan kembali input [cite: 317]
    input.value = "";
    
    // Hapus kelas validasi setelah berhasil
    input.classList.remove("valid");
  }
});