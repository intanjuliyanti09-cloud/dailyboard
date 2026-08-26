// Mengambil kutipan acak dari DummyJSON API
export async function ambilKutipan() {
  try {
    const res = await fetch("https://dummyjson.com/quotes/random");
    if (!res.ok) throw new Error("Gagal mengambil kutipan");
    const data = await res.json();
    return `"${data.quote}" - ${data.author}`;
  } catch (error) {
    // Jika diblokir CORS/Internet, tampilkan kutipan default ini agar aplikasi tetap jalan mulus!
    return `"Cara terbaik untuk memprediksi masa depan adalah dengan menciptakannya." - Peter Drucker`;
  }
}

// Mengambil data cuaca berdasarkan nama kota dari OpenWeatherMap API
export async function ambilCuaca(kota = "jakarta") {
  const apiKey = "00d7719bb7688ebdbc4b08297029c6ed";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${kota}&appid=${apiKey}&units=metric`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Kota tidak ditemukan");
    const data = await res.json();

    return `
      <p style="margin-top:0.5rem; font-weight:bold;">${data.name}: ${Math.round(data.main.temp)}°C</p>
      <p style="color:#4b5563;">${data.weather[0].description}</p>
    `;
  } catch (error) {
    return `<p style="color:#d32f2f;">${error.message}</p>`;
  }
}