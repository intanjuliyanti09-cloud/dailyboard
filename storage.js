export function simpanKeStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Gagal menyimpan data ke LocalStorage untuk key "${key}":`, error);
  }
}

export function ambilDariStorage(key, defaultValue = []) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (error) {
    console.error(`Gagal mengambil data dari LocalStorage untuk key "${key}":`, error);
    return defaultValue;
  }
}