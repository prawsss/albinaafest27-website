"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function GalleryCarousel() {
  const images = [1, 2, 3, 4, 5, 6];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  // Auto-play interval effect
  useEffect(() => {
    if (selectedImage !== null) return;

    const timer = setInterval(() => {
      handleNext();
    }, 4500);

    return () => clearInterval(timer);
  }, [currentIndex, selectedImage]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full max-w-lg mx-auto flex flex-col gap-4 select-none">
      
      {/* Main Display Frame */}
      <div 
        onClick={() => setSelectedImage(images[currentIndex])}
        className="relative w-full h-[320px] md:h-[380px] rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-900/20 bg-slate-950 cursor-pointer group"
      >
        <Image 
          src={`/galeri_${images[currentIndex]}.webp`} 
          alt={`Dokumentasi Alfest ${images[currentIndex]}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 600px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Gradient Overlay & Zoom Hint */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
          <span className="bg-gold text-slate-950 font-sans text-xs px-4 py-2 rounded-full shadow-lg tracking-wider uppercase transform translate-y-2 group-hover:translate-y-0 transition-transform">
            Klik untuk Memperbesar
          </span>
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={(e) => { e.stopPropagation(); handlePrev(); }}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-amber-400 flex items-center justify-center font-bold hover:bg-amber-400 hover:text-slate-950 transition-all shadow-md cursor-pointer"
          aria-label="Previous Slide"
        >
          &larr;
        </button>

        <button 
          onClick={(e) => { e.stopPropagation(); handleNext(); }}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-amber-400 flex items-center justify-center font-bold hover:bg-amber-400 hover:text-slate-950 transition-all shadow-md cursor-pointer"
          aria-label="Next Slide"
        >
          &rarr;
        </button>
      </div>

      {/* Thumbnail Pagination Indicators */}
      <div className="flex items-center justify-center gap-2.5 pt-1">
        {images.map((img, idx) => (
          <button
            key={img}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              idx === currentIndex 
                ? "w-8 bg-amber-900" 
                : "w-2.5 bg-amber-900/30 hover:bg-amber-900/60"
            }`}
            aria-label={`Go to slide ${img}`}
          />
        ))}
      </div>

      {/* POPUP LIGHTBOX MODAL */}
      {selectedImage !== null && (
        <div 
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="relative max-w-4xl max-h-[85vh] w-full h-[75vh] flex flex-col items-center justify-center gap-4 cursor-default"
          >
            <div className="relative w-full h-full">
              <Image 
                src={`/galeri_${selectedImage}.webp`}
                alt={`Dokumentasi Alfest ${selectedImage} Full`}
                fill
                className="object-contain rounded-2xl shadow-2xl"
                sizes="100vw"
                priority
              />
            </div>

            <button 
              onClick={() => setSelectedImage(null)}
              className="px-6 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs uppercase tracking-widest shadow-xl transition-all cursor-pointer"
            >
              ✕ Tutup
            </button>
          </div>
        </div>
      )}

    </div>
  );
}