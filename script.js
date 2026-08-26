import { simpanKeStorage, ambilDariStorage } from "./storage.js";
import { tambahTugas, hapusTugasData, toggleSelesaiData, editTugasData, saringTugas } from "./tugas.js";
import { tambahCatatan, hapusCatatanData, editCatatanData } from "./catatan.js";
import { ambilKutipan, ambilCuaca } from "./api.js";

// 1.DOM
// ======================================

const headerUtama = document.getElementById("header-utama");

const judulApp = document.createElement("h1");
judulApp.textContent = "DailyBoard";

const btnToggleTema = document.createElement("button");
btnToggleTema.id = "toggle-tema";
btnToggleTema.textContent = "Ganti Tema";

headerUtama.appendChild(judulApp);
headerUtama.appendChild(btnToggleTema);

const app = document.getElementById("app");

// Section 1: Daftar Tugas
//==========================
const secTugas = document.createElement("section");
secTugas.id = "sec-tugas";

const judulTugas = document.createElement("h2");
judulTugas.textContent = "Daftar Tugas";

const inputCari = document.createElement("input");
inputCari.type = "text";
inputCari.id = "cari-tugas";
inputCari.placeholder = "Cari tugas...";

const formTugas = document.createElement("form");
formTugas.id = "form-tugas";

const inputTugas = document.createElement("input");
inputTugas.type = "text";
inputTugas.id = "input-tugas";
inputTugas.placeholder = "Nama tugas baru...";

const tombolTambah = document.createElement("button");
tombolTambah.type = "submit";
tombolTambah.textContent = "Tambah";

formTugas.appendChild(inputTugas);
formTugas.appendChild(tombolTambah);

const areaFilter = document.createElement("nav");
areaFilter.id = "filter-container";

const btnSemua = document.createElement("button");
btnSemua.id = "btn-semua";
btnSemua.textContent = "Semua";

const btnSelesai = document.createElement("button");
btnSelesai.id = "btn-selesai";
btnSelesai.textContent = "Selesai";

const btnBelum = document.createElement("button");
btnBelum.id = "btn-belum";
btnBelum.textContent = "Belum Selesai";

areaFilter.appendChild(btnSemua);
areaFilter.appendChild(btnSelesai);
areaFilter.appendChild(btnBelum);

const listTugas = document.createElement("ul");
listTugas.id = "daftar-tugas";

secTugas.appendChild(judulTugas);
secTugas.appendChild(inputCari);
secTugas.appendChild(formTugas);
secTugas.appendChild(areaFilter);
secTugas.appendChild(listTugas);

// Section 2: Catatan Cepat
// ==========================
const secCatatan = document.createElement("section");
secCatatan.id = "sec-catatan";

const judulCatatan = document.createElement("h2");
judulCatatan.textContent = "Catatan Cepat";

const formCatatan = document.createElement("form");
formCatatan.id = "form-catatan";
formCatatan.className = "form-vertikal";

const inputCatatan = document.createElement("textarea");
inputCatatan.id = "input-catatan";
inputCatatan.placeholder = "Tulis catatan di sini...";

const tombolCatatan = document.createElement("button");
tombolCatatan.type = "submit";
tombolCatatan.textContent = "Simpan Catatan";

formCatatan.appendChild(inputCatatan);
formCatatan.appendChild(tombolCatatan);

const containerCatatan = document.createElement("aside");
containerCatatan.id = "daftar-catatan";

secCatatan.appendChild(judulCatatan);
secCatatan.appendChild(formCatatan);
secCatatan.appendChild(containerCatatan);

// Section 3: Kutipan & Cuaca
// =============================
const secCuaca = document.createElement("section");
secCuaca.id = "sec-cuaca";

const judulCuaca = document.createElement("h2");
judulCuaca.textContent = "Kutipan & Cuaca";

const containerKutipan = document.createElement("div");
containerKutipan.className = "widget-box";

const elKutipan = document.createElement("p");
elKutipan.id = "kutipan-harian";
elKutipan.textContent = "Memuat kutipan...";

const btnKutipanBaru = document.createElement("button");
btnKutipanBaru.id = "btn-kutipan-baru";
btnKutipanBaru.textContent = "Kutipan Baru";

containerKutipan.appendChild(elKutipan);
containerKutipan.appendChild(btnKutipanBaru);

const containerCuaca = document.createElement("div");
containerCuaca.className = "widget-box";

const formCuaca = document.createElement("form");
formCuaca.id = "form-cuaca";

const inputKota = document.createElement("input");
inputKota.type = "text";
inputKota.id = "input-kota";
inputKota.placeholder = "Nama kota...";

const btnCariCuaca = document.createElement("button");
btnCariCuaca.type = "submit";
btnCariCuaca.textContent = "Cari";

formCuaca.appendChild(inputKota);
formCuaca.appendChild(btnCariCuaca);

const elCuaca = document.createElement("div");
elCuaca.id = "info-cuaca";
elCuaca.textContent = "Memuat cuaca...";

containerCuaca.appendChild(formCuaca);
containerCuaca.appendChild(elCuaca);

const elStatus = document.createElement("p");
elStatus.id = "status";

secCuaca.appendChild(judulCuaca);
secCuaca.appendChild(containerKutipan);
secCuaca.appendChild(containerCuaca);
secCuaca.appendChild(elStatus);

app.appendChild(secTugas);
app.appendChild(secCatatan);
app.appendChild(secCuaca);

// 2. STATE APLIKASI & VALIDASI
// ==============================
let daftarTugas = ambilDariStorage("daftarTugas", [
  { id: 1, nama: "Belajar JavaScript", selesai: false },
  { id: 2, nama: "Olahraga pagi", selesai: false }
]);

let daftarCatatan = ambilDariStorage("daftarCatatan", []);
let filterAktif = "semua";
let kataKunciCari = "";

function validasiInput(nilai) {
  if (!nilai || nilai.trim() === "") {
    alert("Input tidak boleh kosong!");
    return false;
  }
  if (nilai.length > 200) {
    alert("Input maksimal 200 karakter!");
    return false;
  }
  return true;
}

// 3. LOGIKA TUGAS
// =================

function renderTugas() {
  listTugas.innerHTML = "";

  const tugasTersaring = saringTugas(daftarTugas, filterAktif, kataKunciCari);

  tugasTersaring.forEach((tugas) => {
    const li = document.createElement("li");
    li.textContent = tugas.nama;
    li.setAttribute("draggable", "true");

    if (tugas.selesai) {
      li.style.textDecoration = "line-through";
      li.style.opacity = "0.6";
    }

    li.addEventListener("click", () => {
      daftarTugas = toggleSelesaiData(daftarTugas, tugas.id);
      simpanKeStorage("daftarTugas", daftarTugas);
      renderTugas();
    });

    li.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      const namaBaru = prompt("Ubah tugas:", tugas.nama);
      if (namaBaru !== null && validasiInput(namaBaru)) {
        daftarTugas = editTugasData(daftarTugas, tugas.id, namaBaru.trim());
        simpanKeStorage("daftarTugas", daftarTugas);
        renderTugas();
      }
    });

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";
    tombolHapus.className = "btn-hapus";
    tombolHapus.addEventListener("click", (e) => {
      e.stopPropagation();
      daftarTugas = hapusTugasData(daftarTugas, tugas.id);
      simpanKeStorage("daftarTugas", daftarTugas);
      renderTugas();
    });

    li.appendChild(tombolHapus);
    listTugas.appendChild(li);
  });

  aktifkanDragAndDrop();
}

formTugas.addEventListener("submit", (e) => {
  e.preventDefault();
  if (validasiInput(inputTugas.value)) {
    daftarTugas = tambahTugas(daftarTugas, inputTugas.value.trim());
    inputTugas.value = "";
    simpanKeStorage("daftarTugas", daftarTugas);
    renderTugas();
  }
});

btnSemua.addEventListener("click", () => { filterAktif = "semua"; renderTugas(); });
btnSelesai.addEventListener("click", () => { filterAktif = "selesai"; renderTugas(); });
btnBelum.addEventListener("click", () => { filterAktif = "belum"; renderTugas(); });

// 4. LOGIKA CATATAN
// =========================

function renderCatatan() {
  containerCatatan.innerHTML = "";

  daftarCatatan.forEach((catatan, index) => {
    const card = document.createElement("article");
    card.className = "catatan-item";

    const divKonten = document.createElement("div");

    const p = document.createElement("p");
    p.textContent = catatan.isi;

    const small = document.createElement("small");
    small.textContent = catatan.tanggal;

    divKonten.appendChild(p);
    divKonten.appendChild(small);

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";
    tombolHapus.className = "btn-hapus";
    tombolHapus.addEventListener("click", (e) => {
      e.stopPropagation();
      daftarCatatan = hapusCatatanData(daftarCatatan, index);
      simpanKeStorage("daftarCatatan", daftarCatatan);
      renderCatatan();
    });

    card.appendChild(divKonten);
    card.appendChild(tombolHapus);

    card.addEventListener("dblclick", () => {
      const isiBaru = prompt("Edit Catatan:", catatan.isi);
      if (isiBaru !== null && validasiInput(isiBaru)) {
        daftarCatatan = editCatatanData(daftarCatatan, index, isiBaru.trim());
        simpanKeStorage("daftarCatatan", daftarCatatan);
        renderCatatan();
      }
    });

    containerCatatan.appendChild(card);
  });
}

formCatatan.addEventListener("submit", (e) => {
  e.preventDefault();
  if (validasiInput(inputCatatan.value)) {
    daftarCatatan = tambahCatatan(daftarCatatan, inputCatatan.value.trim());
    inputCatatan.value = "";
    simpanKeStorage("daftarCatatan", daftarCatatan);
    renderCatatan();
  }
});

// 5. API KUTIPAN & CUACA
// =========================
async function muatAwalWidget() {
  elKutipan.textContent = "Memuat kutipan...";
  elCuaca.textContent = "Memuat cuaca...";

  try {
    const [kutipan, htmlCuaca] = await Promise.all([
      ambilKutipan(),
      ambilCuaca("Jakarta")
    ]);

    elKutipan.textContent = kutipan;
    elCuaca.innerHTML = htmlCuaca;
  } catch (error) {
    elKutipan.textContent = "Gagal memuat kutipan harian.";
    elCuaca.innerHTML = "<p style='color:#d32f2f;'>Gagal memuat data cuaca.</p>";
  }
}

// Fungsi manual milikmu (TETAP DIPAKAI untuk tombol & form)
async function muatKutipanBaru() {
  elKutipan.textContent = "Memuat kutipan baru...";
  const kutipan = await ambilKutipan();
  elKutipan.textContent = kutipan;
}

async function muatCuacaKota(namaKota) {
  elCuaca.textContent = "Memuat cuaca...";
  const htmlCuaca = await ambilCuaca(namaKota);
  elCuaca.innerHTML = htmlCuaca;
}

btnKutipanBaru.addEventListener("click", () => {
  muatKutipanBaru();
});

formCuaca.addEventListener("submit", (e) => {
  e.preventDefault();
  const namaKota = inputKota.value.trim();
  if (!namaKota) {
    alert("Masukkan nama kota terlebih dahulu!");
    return;
  }
  muatCuacaKota(namaKota);
  inputKota.value = "";
});

function aktifkanDragAndDrop() {
  const items = listTugas.querySelectorAll("li");
  let draggedIndex = null;

  items.forEach((item, index) => {
    item.addEventListener("dragstart", () => { draggedIndex = index; });
    item.addEventListener("dragover", (e) => e.preventDefault());
    item.addEventListener("drop", () => {
      const targetIndex = index;
      const movedItem = daftarTugas.splice(draggedIndex, 1)[0];
      daftarTugas.splice(targetIndex, 0, movedItem);
      simpanKeStorage("daftarTugas", daftarTugas);
      renderTugas();
    });
  });
}

btnToggleTema.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const modeAktif = document.body.classList.contains("dark-mode");
  simpanKeStorage("tema", modeAktif ? "gelap" : "terang");
});

if (ambilDariStorage("tema", "terang") === "gelap") {
  document.body.classList.add("dark-mode");
}

function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

inputCari.addEventListener("input", debounce((e) => {
  kataKunciCari = e.target.value;
  renderTugas();
}, 300));

window.addEventListener("DOMContentLoaded", () => {
  renderTugas();
  renderCatatan();
  muatAwalWidget(); // <-- Menggantikan muatKutipanBaru() & muatCuacaKota("Jakarta")
});