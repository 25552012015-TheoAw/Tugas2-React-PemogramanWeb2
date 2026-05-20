import React, { useState } from 'react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('biodata');
  const [showModal, setShowModal] = useState(false);
  const [zodiakResult, setZodiakResult] = useState({ nama: '', gambar: '' });

  const biodata = {
    nama: "Theo Aleksander William",
    pekerjaan: "Mahasiswa / Web3",
    tanggalLahir: "1999-08-01" 
  };

  const cekZodiak = () => {
    const dateObj = new Date(biodata.tanggalLahir);
    const bulan = dateObj.getMonth() + 1;
    const tanggal = dateObj.getDate();
    let zodiak = "";
    let gambarZodiak = "";

    if ((bulan === 3 && tanggal >= 21) || (bulan === 4 && tanggal <= 19)) zodiak = "Aries";
    else if ((bulan === 4 && tanggal >= 20) || (bulan === 5 && tanggal <= 20)) zodiak = "Taurus";
    else if ((bulan === 5 && tanggal >= 21) || (bulan === 6 && tanggal <= 20)) zodiak = "Gemini";
    else if ((bulan === 6 && tanggal >= 21) || (bulan === 7 && tanggal <= 22)) zodiak = "Cancer";
    else if ((bulan === 7 && tanggal >= 23) || (bulan === 8 && tanggal <= 22)) {
      zodiak = "Leo";
      gambarZodiak = "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=500"; 
    }
    else if ((bulan === 8 && tanggal >= 23) || (bulan === 9 && tanggal <= 22)) zodiak = "Virgo";
    else if ((bulan === 9 && tanggal >= 23) || (bulan === 10 && tanggal <= 22)) zodiak = "Libra";
    else if ((bulan === 10 && tanggal >= 23) || (bulan === 11 && tanggal <= 21)) zodiak = "Scorpio";
    else if ((bulan === 11 && tanggal >= 22) || (bulan === 12 && tanggal <= 21)) zodiak = "Sagittarius";
    else if ((bulan === 12 && tanggal >= 22) || (bulan === 1 && tanggal <= 19)) zodiak = "Capricorn";
    else if ((bulan === 1 && tanggal >= 20) || (bulan === 2 && tanggal <= 18)) zodiak = "Aquarius";
    else if ((bulan === 2 && tanggal >= 19) || (bulan === 3 && tanggal <= 20)) zodiak = "Pisces";

    setZodiakResult({ nama: zodiak, gambar: gambarZodiak });
    setShowModal(true);
  };

  const filmFavorit = [
    { id: 1, judul: "The Conjuring: Last Rites", tahun: 2025, poster: "/conjuring.jpg" },
    { id: 2, judul: "Sinister", tahun: 2012, poster: "/sinister.jpg" },
    { id: 3, judul: "Fast & Furious 7", tahun: 2015, poster: "/FastFurious7.jpg" },
    { id: 4, judul: "The Amazing Spider-Man 2", tahun: 2014, poster: "/Spiderman2.jpg" },
    { id: 5, judul: "Past Lives", tahun: 2023, poster: "/PastLive.jpg" }
  ];

  const opsiTanggal = { year: 'numeric', month: 'long', day: 'numeric' };
  const tanggalFormat = new Date(biodata.tanggalLahir).toLocaleDateString('id-ID', opsiTanggal);

  return (
    <div className="app-container">
      <nav className="tab-navigation">
        <button className={`tab-btn ${activeTab === 'biodata' ? 'active' : ''}`} onClick={() => setActiveTab('biodata')}>
          👤 Profil & Zodiak
        </button>
        <button className={`tab-btn ${activeTab === 'movies' ? 'active' : ''}`} onClick={() => setActiveTab('movies')}>
          🎬 Film Favorit
        </button>
      </nav>

      <div className="content-container">
        {activeTab === 'biodata' && (
          <section className="profile-card fade-in">
            <div className="avatar-placeholder">👨‍💻</div>
            <h1>Tentang Saya</h1>
            <div className="info-group">
              <div className="info-item"><span className="info-label">Nama</span><span className="info-value">: {biodata.nama}</span></div>
              <div className="info-item"><span className="info-label">Pekerjaan</span><span className="info-value">: {biodata.pekerjaan}</span></div>
              <div className="info-item"><span className="info-label">Tanggal Lahir</span><span className="info-value">: {tanggalFormat}</span></div>
            </div>
            <button className="btn-zodiak" onClick={cekZodiak}> Cek Zodiak Saya</button>
          </section>
        )}

        {activeTab === 'movies' && (
          <section className="movies-section fade-in">
            <h2 className="section-title">5 Film Favorit Terbaik</h2>
            <div className="movies-grid">
              {filmFavorit.map((film) => (
                <div key={film.id} className="movie-card">
                  <div className="poster-wrapper">
                    <img src={film.poster} alt={film.judul} className="movie-poster" />
                  </div>
                  <div className="movie-info">
                    <h3>{film.judul}</h3>
                    <p className="movie-year">{film.tahun}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content scale-up" onClick={(e) => e.stopPropagation()}>
            <h2>✨ ZODIAK KAMU ADALAH: {zodiakResult.nama.toUpperCase()} ✨</h2>
            {zodiakResult.gambar && (
              <div className="zodiak-image-wrapper">
                <img src={zodiakResult.gambar} alt={zodiakResult.nama} className="zodiak-img" />
              </div>
            )}
            <h3>Halo {biodata.nama}!</h3>
            <p className="modal-birth-date">{tanggalFormat}</p>
            <p className="zodiak-quote">
              Selamat! <br />
              Leo dikenal berjiwa pemimpin, berani, setia, dan penuh percaya diri!
            </p>
            <button className="btn-close" onClick={() => setShowModal(false)}>Tutup</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;