export function tambahTugas(daftar, nama) {
  return [...daftar, { id: Date.now(), nama, selesai: false }];
}

export function hapusTugasData(daftar, id) {
  return daftar.filter((t) => t.id !== id);
}

export function toggleSelesaiData(daftar, id) {
  return daftar.map((t) =>
    t.id === id ? { ...t, selesai: !t.selesai } : t
  );
}

export function editTugasData(daftar, id, namaBaru) {
  return daftar.map((t) =>
    t.id === id ? { ...t, nama: namaBaru } : t
  );
}

export function saringTugas(daftar, filterAktif, kataKunci) {
  return daftar.filter((t) => {
    const cocokFilter =
      filterAktif === "selesai" ? t.selesai : filterAktif === "belum" ? !t.selesai : true;
    const cocokCari = t.nama.toLowerCase().includes(kataKunci.toLowerCase());
    return cocokFilter && cocokCari;
  });
}