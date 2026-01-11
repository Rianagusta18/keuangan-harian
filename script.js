  // ================================
  // APLIKASI KEUANGAN HARIAN
  // ================================

  // Ambil elemen HTML
  const form = document.getElementById("formTransaksi");
  const jumlahInput = document.getElementById("jumlah");
  const jenisInput = document.getElementById("jenis");
  const kategoriInput = document.getElementById("kategori");
  const daftarTransaksi = document.getElementById("daftarTransaksi");
  const totalSaldoEl = document.getElementById("totalSaldo");

  // Ambil data dari LocalStorage
  let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  // ================================
  // LOAD DATA SAAT APLIKASI DIBUKA
  // ================================
  document.addEventListener("DOMContentLoaded", () => {
      renderTransactions();
      calculateBalance();
  });

  // ================================
  // TAMBAH TRANSAKSI
  // ================================
  form.addEventListener("submit", function (e) {
      e.preventDefault();

      const jumlah = parseInt(jumlahInput.value);
      const jenis = jenisInput.value;
      const kategori = kategoriInput.value;

      if (!jumlah || !jenis || !kategori) {
          alert("Semua field harus diisi!");
          return;
      }

      const transaction = {
          id: Date.now(),
          jumlah: jumlah,
          jenis: jenis,
          kategori: kategori,
          tanggal: new Date().toLocaleDateString("id-ID")
      };

      transactions.push(transaction);
      saveData();

      form.reset();
      renderTransactions();
      calculateBalance();
  });

  // ================================
  // SIMPAN DATA KE LOCAL STORAGE
  // ================================
  function saveData() {
      localStorage.setItem("transactions", JSON.stringify(transactions));
  }

  // ================================
  // TAMPILKAN TRANSAKSI KE LAYAR
  // ================================
  function renderTransactions() {
      daftarTransaksi.innerHTML = "";

      if (transactions.length === 0) {
          daftarTransaksi.innerHTML = "<li>Belum ada transaksi</li>";
          return;
      }

      transactions.forEach((trx) => {
          const li = document.createElement("li");
          li.classList.add(trx.jenis);

          li.innerHTML = `
              <span>
                  <strong>${trx.kategori}</strong><br>
                  <small>${trx.tanggal}</small>
              </span>
              <span>
                  Rp ${trx.jumlah.toLocaleString("id-ID")}
              </span>
              <button onclick="deleteTransaction(${trx.id})">X</button>
          `;

          daftarTransaksi.appendChild(li);
      });
  }

  // ================================
  // HITUNG TOTAL SALDO
  // ================================
  function calculateBalance() {
      let saldo = 0;

      transactions.forEach((trx) => {
          if (trx.jenis === "masuk") {
              saldo += trx.jumlah;
          } else {
              saldo -= trx.jumlah;
          }
      });

      totalSaldoEl.textContent = `Rp ${saldo.toLocaleString("id-ID")}`;
  }

  // ================================
  // HAPUS TRANSAKSI
  // ================================
  function deleteTransaction(id) {
      transactions = transactions.filter(trx => trx.id !== id);
      saveData();
      renderTransactions();
      calculateBalance();
  }
