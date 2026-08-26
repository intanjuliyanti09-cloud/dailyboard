export function tambahCatatan(daftarCatatan, isi) {
  const catatanBaru = {
    isi: isi,
    tanggal: new Date().toLocaleDateString("id-ID")
  };
  return [...daftarCatatan, catatanBaru];
}

export function hapusCatatanData(daftarCatatan, index) {
  return daftarCatatan.filter((_, i) => i !== index);
}

export function editCatatanData(daftarCatatan, index, isiBaru) {
  return daftarCatatan.map((catatan, i) => {
    if (i === index) {
      return { ...catatan, isi: isiBaru };
    }
    return catatan;
  });
}