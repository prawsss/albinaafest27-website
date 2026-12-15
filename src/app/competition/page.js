"use client";

import React, { useState } from "react";
import Link from "next/link";
import ContactWidget from "../../components/ContactWidget";
import AlimpiadCard from "../../components/AlimpiadCard";
import PenginapanPrompt from '@/components/PenginapanPrompt';

// ============================================================================
// 1A. AREA EDIT DATA LOMBA ALIMPIAD
// ============================================================================
const daftarLombaALIMPIAD = [
  {
    cabang: "PIDATO",
    description: "Unjuk kebolehan berorasi dan menyampaikan gagasan secara persuasif di hadapan publik.",
    link_logo: "/logo_olimpiade_sma.png",
    link_foto: "/cover_alimpiad.webp"
  },
  {
    cabang: "SPEECH",
    description: "Ajang kecakapan berpidato dalam bahasa Inggris dengan artikulasi, orisinalitas, dan penyampaian yang memukau.",
    link_logo: "/logo_olimpiade_sma.png",
    link_foto: "/cover_alimpiad.webp"
  },
  {
    cabang: "MHQ",
    description: "Musabaqah Hifzhil Qur'an untuk menguji kelancaran hafalan, tajwid, dan fashahah para hafidz.",
    link_logo: "/logo_olimpiade_sma.png",
    link_foto: "/cover_alimpiad.webp"
  },
  {
    cabang: "PUISI",
    description: "Ekspresikan makna mendalam dan keindahan sastra melalui penghayatan bacaan puisi yang emosional.",
    link_logo: "/logo_olimpiade_sma.png",
    link_foto: "/cover_alimpiad.webp"
  },
  {
    cabang: "CIPTA CERPEN",
    description: "Rangkai imajinasi dan ide kreatifmu menjadi kisah fiksi pendek yang penuh inspirasi.",
    link_logo: "/logo_olimpiade_sma.png",
    link_foto: "/cover_alimpiad.webp"
  },
  {
    cabang: "MTQ",
    description: "Musabaqah Tilawatil Qur'an yang menampilkan lantunan ayat suci Al-Qur'an dengan irama dan tajwid yang indah.",
    link_logo: "/logo_olimpiade_sma.png",
    link_foto: "/cover_alimpiad.webp"
  },
  {
    cabang: "ADZAN",
    description: "Lantunan panggilan shalat yang merdu, fasih, dan menggetarkan hati.",
    link_logo: "/logo_olimpiade_sma.png",
    link_foto: "/cover_alimpiad.webp"
  },
  {
    cabang: "ALBINAA CERDAS CERMAT",
    description: "Kompetisi adu ketangkasan, wawasan Islam, dan pengetahuan umum secara beregu.",
    link_logo: "/logo_olimpiade_sma.png",
    link_foto: "/cover_alimpiad.webp"
  },
  {
    cabang: "POSTER",
    description: "Visualisasikan gagasan dan pesan persuasif melalui desain poster yang estetis dan edukatif.",
    link_logo: "/logo_olimpiade_sma.png",
    link_foto: "/cover_alimpiad.webp"
  },
  {
    cabang: "STORY TELLING",
    description: "Sampaikan narasi cerita menarik dalam bahasa Inggris lengkap dengan ekspresi dan kreasimu.",
    link_logo: "/logo_olimpiade_sma.png",
    link_foto: "/cover_alimpiad.webp"
  },
];

// ============================================================================
// 1B. AREA EDIT DATA LOMBA ALYMPIC (EDIT KONTEN DI SINI)
// ============================================================================
const daftarLombaALMPIC = [
  {
    cabang: "Pidato",
    description: "Wadah syiar dan bakat retorika publik dalam menyampaikan pesan kebaikan dan ajakan kebenaran.",
    link_logo: "/logo_olimpiade_sd.png", 
    link_foto: "/cover_alympic.webp"
  },
  {
    cabang: "Speech",
    description: "Mengembangkan wawasan global melalui pidato bahasa Inggris yang percaya diri dan berbobot.",
    link_logo: "/logo_olimpiade_sd.png",
    link_foto: "/cover_alympic.webp"
  },
  {
    cabang: "MHQ",
    description: "Uji kelancaran, tajwid, fashahah, serta keindahan lantunan suara dalam menghafal juz-juz Al-Qur'an pilihan.",
    link_logo: "/logo_olimpiade_sd.png",
    link_foto: "/cover_alympic.webp"
  },
  {
    cabang: "Puisi",
    description: "Ajang unjuk bakat dalam merangkai kata-kata indah yang orisinil dan bermakna dalam melalui pembacaan puisi.",
    link_logo: "/logo_olimpiade_sd.png",
    link_foto: "/cover_alympic.webp"
  },
  {
    cabang: "Cipta Cerpen (online)",
    description: "Kompetisi merangkai jalinan kisah fiksi pendek yang kreatif, emosional, dan inspiratif.",
    link_logo: "/logo_olimpiade_sd.png",
    link_foto: "/cover_alympic.webp"
  },
  {
    cabang: "MTQ",
    description: "Menampilkan seni baca Al-Qur'an yang benar, indah, dan menyentuh jiwa.",
    link_logo: "/logo_olimpiade_sd.png",
    link_foto: "/cover_alympic.webp"
  },
  {
    cabang: "ALBINAA Cerdas Cermat",
    description: "Kompetisi beregu yang menguji adu cepat dan tepat dalam menjawab materi keislaman serta ilmu umum.",
    link_logo: "/logo_olimpiade_sd.png",
    link_foto: "/cover_alympic.webp"
  },
  {
    cabang: "Story Telling",
    description: "Lomba bercerita dalam bahasa Inggris yang mengembangkan ekspresi teatrikal dan pemahaman cerita.",
    link_logo: "/logo_olimpiade_sd.png",
    link_foto: "/cover_alympic.webp"
  },
  {
    cabang: "Adzan",
    description: "Menampilkan keindahan dan kepasihan lantunan lafaz adzan.",
    link_logo: "/logo_olimpiade_sd.png",
    link_foto: "/cover_alympic.webp"
  },
  {
    cabang: "Poster",
    description: "Salurkan imajinasi visual tanpa batas. Penilaian berdasarkan orisinalitas ide, estetika, dan kejelasan pesan.",
    link_logo: "/logo_olimpiade_sd.png",
    link_foto: "/cover_alympic.webp"
  },
  {
    cabang: "ALBINAA Science Exhibition",
    description: "Pameran sains interaktif yang menampilkan proyek eksperimen dan penemuan kreatif para peserta.",
    link_logo: "/logo_olimpiade_sd.png",
    link_foto: "/cover_alympic.webp"
  }
];

// ============================================================================
// 2. KOMPONEN CARD LOMBA
// ============================================================================
function CompetitionCard({ cabang, description, link_logo, link_foto, onOpenModal }) {
  const [imgError, setImgError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <div 
      onClick={() => onOpenModal({ cabang, description })}
      className="group relative w-full h-48 md:h-72 rounded-xl md:rounded-2xl overflow-hidden cursor-pointer shadow-[0_10px_30px_-10px_rgba(212,175,55,0.15)] hover:shadow-[0_0_35px_rgba(212,175,55,0.4)] transition-all duration-500 ease-out flex flex-col justify-end bg-neutral-900"
    >
      {imgError ? (
        <div className="absolute inset-0 bg-gradient-to-tr from-[#10172a] to-[#070913] flex items-center justify-center text-slate-400/40 text-[10px] md:text-xs font-sans">
          Image Cover
        </div>
      ) : (
        <img 
          src={link_foto} 
          alt={`Cover ${cabang}`}
          className="absolute inset-0 w-full h-full object-cover blur-[2px] transition-transform duration-700 ease-out group-hover:scale-110"
          onError={() => setImgError(true)}
        />
      )}
      
      {/* Overlay gradien murni agar gambar meredup dan teks kontras */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-black/95 transition-opacity duration-500" />

      <div className="absolute top-2 right-2 md:top-4 md:right-4 w-8 h-8 md:w-12 md:h-12 bg-black/40 backdrop-blur-md rounded-xl p-1 md:p-1.5 flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-transform duration-500 group-hover:scale-105 z-10">
        {logoError ? (
          <span className="text-xs md:text-lg">🏆</span>
        ) : (
          <img 
            src={link_logo} 
            alt={`Logo ${cabang}`}
            className="w-full h-full object-contain filter drop-shadow-sm"
            onError={() => setLogoError(true)}
          />
        )}
      </div>

      <div className="relative z-10 p-3 md:p-5 transform transition-transform duration-500 ease-out group-hover:-translate-y-1 md:group-hover:-translate-y-2">
        <h3 className="font-bold text-sm md:text-xl text-[#f5f0e8] group-hover:text-[#d4af37] transition-colors leading-tight drop-shadow-md" style={{ fontFamily: "var(--font-display)" }}>
          {cabang}
        </h3>
        <p className="text-slate-300 text-[10px] md:text-xs font-sans mt-1 md:mt-2 line-clamp-2 md:line-clamp-3 opacity-90 group-hover:opacity-100 transition-opacity drop-shadow-sm">
          {description}
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// 3. PAGE UTAMA KOMPETISI
// ============================================================================
export default function CompetitionsPage() {
  const REGISTRATION_URL = "https://tally.so/r/0Vra6Z";
  const [activeModal, setActiveModal] = useState(null);
  const [showGuidebookModal, setShowGuidebookModal] = useState(false);

  return (
    <main className="min-h-screen w-full text-white relative overflow-x-hidden">
      
      {/* ================= GLOBAL BACKGROUND (MENUTUPI SAMPAI KE BAWAH) ================= */}
      <div className="fixed inset-0 w-full h-full z-[-2] pointer-events-none">
        <img
          src="/backdrop-comp.webp"
          alt="Global Background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      {/* ================= 1. HERO CTA SECTION ================= */}
      <section className="relative h-[75vh] md:h-[82vh] w-full flex flex-col items-center justify-center text-center px-6 pt-16 pb-6 overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0">
          <img
            src="/competition_hero.webp"
            alt="Alfest Competitions Hero"
            className="w-full h-full object-center object-cover opacity-100"
          />
          {/* Overlay gradien gelap berlapis agar gambar belakang meredup elegan dan foreground kontras */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 to-white/10 backdrop-blur-xs" />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-color-gold/5 rounded-full blur-[100px] md:blur-[130px] pointer-events-none z-0" />

        <div className="relative z-10 flex flex-col items-center max-w-3xl mx-auto gap-2 md:gap-3 transform-gpu">
          <h1 className="font-display text-4xl md:text-7xl lg:text-8xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold to-yellow-600 drop-shadow-md mb-2">
            ALBINAA FESTIVAL Competitions
          </h1>

          <p className="text-color-muted text-sm md:text-base font-sans max-w-xl leading-relaxed tracking-wide opacity-95">
            Tunjukkan bakat terbaikmu, taklukkan setiap tantangan, dan rebut tahta juara. Berpartisipasilah di ALBINAA FESTIVAL.
          </p>

          {/* Baris Tombol CTA */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 w-full transform-gpu">
            {/* Tombol Register Now */}
            <div className="relative group transform-gpu">
              <div className="absolute -inset-1 bg-gradient-to-r from-color-gold to-color-gold-light rounded-full blur-md opacity-30 group-hover:opacity-80 group-hover:blur-xl transition duration-500 transform-gpu pointer-events-none" />
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden bg-linear-to-r from-gold to-gold-light text-bg-1 px-8 py-3.5 rounded-full font-display font-bold tracking-wider uppercase text-xs cursor-pointer transition-all duration-300 transform hover:scale-105 inline-block text-center"
              >
                Register Now
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:animate-[shine_0.8s_ease-in-out] transform-gpu" />
              </a>
            </div>

            {/* Tombol Download Guidebook */}
            <button
              type="button"
              onClick={() => setShowGuidebookModal(true)}
              className="bg-amber/20 hover:bg-black/20 backdrop-blur-md text-sand border border-gold/60 px-8 py-3.5 rounded-full font-display font-semibold tracking-wider uppercase text-xs cursor-pointer transition-all duration-300 transform hover:scale-105 inline-block text-center m-2"
            >
              Download Guidebook
            </button>

            {/* Tombol Instagram */}
            <a
              href="https://www.instagram.com/albinaafestival"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber/20 hover:bg-black/20 backdrop-blur-md text-sand border border-gold/60 px-8 py-3.5 rounded-full font-display font-semibold tracking-wider uppercase text-xs cursor-pointer transition-all duration-300 transform hover:scale-105 inline-block text-center"
            >
              Instagram
            </a>
          </div>
        </div>

      </section>

      <AlimpiadCard id="sport" />

      {/* ================= NEW UNIFIED WRAPPER FOR ALIMPIAD & ALYMPIC ================= */}
      <div className="w-full bg-linear-to-bl from-transparent via-black/20 to-black/50 relative z-10">
        
        {/* ================= 2. SECTION ALIMPIAD ================= */}
        <section id="alimpiad-sma" className="w-full py-12 md:py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            
            {/* Header Segment ALIMPIAD */}
            <div className="flex flex-col items-center justify-center text-center mb-10 md:mb-16">
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl bg-color-bg-2/80 backdrop-blur-md p-3 md:p-4 shadow-gold-glow mb-4 flex items-center justify-center">
                <img 
                  src="/logo_olimpiade_sma.png" 
                  alt="Logo ALIMPIAD" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentNode.innerHTML = `<span class="text-2xl md:text-3xl">🏆</span>`;
                  }}
                />
              </div>
              <span className="text-color-gold text-[10px] md:text-xs tracking-[0.3em] uppercase font-semibold font-sans">Tingkat SMA</span>
              <h2 className="text-2xl md:text-5xl font-bold font-display text-color-main mt-1 tracking-wider" style={{ fontFamily: "var(--font-display)" }}>
                ALIMPIAD Ilmiah
              </h2>
              <p className="text-slate-200 text-center font-sans text-md md:text-base leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity duration-500 mt-5 drop-shadow-sm max-w-2xl">
                  ALIMPIAD Ilmiah merupakan acara perlombaan eksternal yang melibatkan pelajar SMA di area Jabodetabek.
              </p>
              <div className="w-12 md:w-16 h-[1px] bg-color-gold/30 mx-auto mt-4" />
            </div>

            {/* GRID RENDER CARD LOMBA ALIMPIAD */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
              {daftarLombaALIMPIAD.map((lomba, index) => (
                <CompetitionCard 
                  key={index}
                  cabang={lomba.cabang}
                  description={lomba.description}
                  link_logo={lomba.link_logo}
                  link_foto={lomba.link_foto}
                  onOpenModal={(data) => setActiveModal(data)}
                />
              ))}
            </div>

          </div>
        </section>

        {/* ================= 3. SECTION ALYMPIC SD ================= */}
        <section id="alympic-sd" className="w-full py-12 md:py-16 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            
            {/* Header Segment ALYMPIC */}
            <div className="flex flex-col items-center justify-center text-center mb-10 md:mb-16">
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl bg-color-bg-2/80 backdrop-blur-md p-3 md:p-4 shadow-gold-glow mb-4 flex items-center justify-center">
                <img 
                  src="/logo_olimpiade_sd.png" 
                  alt="Logo ALYMPIC SD" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentNode.innerHTML = `<span class="text-2xl md:text-3xl">🎓</span>`;
                  }}
                />
              </div>
              <span className="text-color-gold text-[10px] md:text-xs tracking-[0.3em] uppercase font-semibold font-sans">Tingkat Sekolah Dasar</span>
              <h2 className="text-2xl md:text-5xl font-bold font-display text-color-main mt-1 tracking-wider" style={{ fontFamily: "var(--font-display)" }}>
                ALYMPIC
              </h2>
              <p className="text-slate-200 text-center font-sans text-md md:text-base leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity duration-500 mt-5 drop-shadow-sm max-w-2xl">
                  ALYMPIC adalah perlombaan ilmiah berskala nasional untuk jenjang SD yang bertujuan merealisasikan bakat unggul di usia dini. Kompetisi ini terbagi menjadi dua kategori partisipasi: secara luring (offline) khusus untuk wilayah Jawa Barat, Jakarta, dan Banten, serta secara daring (online) yang terbuka secara nasional bagi pelajar se-Indonesia.
              </p>
              <div className="w-12 md:w-16 h-[1px] bg-color-gold/30 mx-auto mt-4" />
            </div>

            {/* GRID RENDER CARD LOMBA SD */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
              {daftarLombaALMPIC.map((lomba, index) => (
                <CompetitionCard 
                  key={index}
                  cabang={lomba.cabang}
                  description={lomba.description}
                  link_logo={lomba.link_logo}
                  link_foto={lomba.link_foto}
                  onOpenModal={(data) => setActiveModal(data)}
                />
              ))}
            </div>

          </div>
        </section>

      </div>
      {/* ================= END OF WRAPPER ================= */}

      {/* ================= 4A. MODAL POPUP PILIHAN GUIDEBOOK ================= */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 backdrop-blur-md bg-black/70 ${
          showGuidebookModal ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
        onClick={() => setShowGuidebookModal(false)}
      >
        <div
          className={`relative w-full max-w-md rounded-2xl bg-neutral-900/79 backdrop-blur-md border border-gold/20 p-6 md:p-8 text-sand shadow-2xl transition-all duration-300 transform ${
            showGuidebookModal ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Tombol Close (X) */}
          <button
            type="button"
            onClick={() => setShowGuidebookModal(false)}
            className="absolute top-4 right-4 text-sand/60 hover:text-sand bg-white/5 hover:bg-white/10 rounded-lg h-8 w-8 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>

          <div className="flex flex-col gap-3">
            {/* Opsi 1: ALIMPIAD */}
            <a
              href="/PETUNJUK TEKNIS ALIMPIAD ILMIAH - ALBINAA FESTIVAL 2027.pdf"
              download="Guidebook ALIMPIAD Ilmiah ALBINAA FESTIVAL 2027.pdf"
              onClick={() => setShowGuidebookModal(false)}
              className="w-full bg-amber/10 hover:bg-white/20 border border-gold/20 px-5 py-3.5 rounded-xl font-display font-semibold tracking-wider uppercase text-xs text-center transition-all duration-300 hover:scale-[1.02]"
            >
              Guidebook ALIMPIAD Ilmiah 2027
            </a>

            <a
              href="/GUIDEBOOK ALIMPIAD SPORT.pdf"
              download="Guidebook ALIMPIAD Sport ALBINAA FESTIVAL 2027.pdf"
              onClick={() => setShowGuidebookModal(false)}
              className="w-full bg-amber/10 hover:bg-white/20 border border-gold/20 px-5 py-3.5 rounded-xl font-display font-semibold tracking-wider uppercase text-xs text-center transition-all duration-300 hover:scale-[1.02]"
            >
              Guidebook ALIMPIAD Sport 2027
            </a>

            {/* Opsi 2: ALYMPIC */}
            <a
              href="/PETUNJUK TEKNIS ALYMPIC - ALBINAA FESTIVAL 2027.pdf"
              download="Guidebook ALYMPIC ALBINAA FESTIVAL 2027.pdf"
              onClick={() => setShowGuidebookModal(false)}
              className="w-full bg-amber/10 hover:bg-white/20 border border-gold/60 px-5 py-3.5 rounded-xl font-display font-semibold tracking-wider uppercase text-xs text-center transition-all duration-300 hover:scale-[1.02]"
            >
              Guidebook ALYMPIC 2027
            </a>
          </div>
        </div>
      </div>

      {/* ================= 4B. MODAL POPUP DETAIL LOMBA ================= */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 backdrop-blur-md bg-black/70 ${
          activeModal ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
        onClick={() => setActiveModal(null)}
      >
        <div
          className={`bg-color-bg-2 w-full max-w-lg p-6 md:p-8 rounded-2xl shadow-gold-glow transition-all duration-300 transform ${
            activeModal ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
          }`}
          onClick={(e) => e.stopPropagation()} 
        >
          <div className="flex justify-between items-start pb-4 mb-4">
            <div>
              <span className="text-color-gold text-[10px] tracking-widest uppercase font-bold font-sans">Detail Cabang Lomba</span>
              <h3 className="text-color-main font-display font-bold text-xl md:text-2xl tracking-wide mt-0.5" style={{ fontFamily: "var(--font-display)" }}>
                {activeModal?.cabang}
              </h3>
            </div>
            <button
              onClick={() => setActiveModal(null)}
              className="text-color-muted hover:text-white text-lg p-1 bg-white/5 hover:bg-white/10 rounded-lg h-8 w-8 flex items-center justify-center transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="space-y-4">
            <p className="text-color-muted text-sm md:text-base leading-relaxed font-sans whitespace-pre-line">
              {activeModal?.description}
            </p>
          </div>

          <div className="mt-8 pt-4 flex justify-end gap-3">
            <button
              onClick={() => setActiveModal(null)}
              className="bg-white/5 hover:bg-white/10 text-color-main text-xs uppercase tracking-widest font-semibold px-5 py-3 rounded-xl transition-all cursor-pointer font-sans"
            >
              Tutup
            </button>
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-tr from-gold to-gold/60 text-color-bg-1 text-xs uppercase tracking-widest font-bold px-5 py-3 rounded-xl transition-all shadow-gold-glow hover:brightness-110 font-display"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Daftar Sekarang
            </a>
          </div>
        </div>
      </div>

      {/* ================= 5. WIDGET KONTAK ================= */}
      <ContactWidget />
      <PenginapanPrompt />

    </main>
  );
}