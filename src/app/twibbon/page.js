"use client";

import { useState, useRef, useEffect, useCallback } from "react";

const CANVAS_WIDTH = 1080;
const CANVAS_HEIGHT = 1350;
const FRAME_SRC = "/twibbon.png";
const DEFAULT_POSITION = { x: 0, y: 0 };
const DEFAULT_SCALE = 1;
const SHARE_TEXT = "Yuk bikin twibbon Albinaa Festival 2027 juga!";

const CAPTION_PESERTA = `​⟦🌙✨ I'm ready to participate in 𝐀𝐋𝐁𝐈𝐍𝐀𝐀 𝐅𝐄𝐒𝐓𝐈𝐕𝐀𝐋 𝟐𝟎𝟐𝟕 ‼️🪔 ⟧
"𝑪𝒉𝒂𝒔𝒆 𝑻𝒉𝒆 𝑮𝒐𝒍𝒅, 𝑺𝒉𝒊𝒏𝒆 𝑻𝒉𝒆 𝑾𝒐𝒓𝒍𝒅"
・・・・★・・・・★ ・・・・
​Bersiaplah unjuk kemampuan dan menyinari peradaban! Hai semua, namaku ✦[Nama]✦, siap untuk mengejar juara 🏆 dan menebar kebaikan untuk sesama. ✨
​Di 𝐀𝐋𝐁𝐈𝐍𝐀𝐀 𝐅𝐄𝐒𝐓𝐈𝐕𝐀𝐋 𝟐𝟎𝟐𝟕, harapan saya adalah bisa membuktikan kemampuan saya dan berpartisipasi dalam kegiatan yang bermanfaat bagi diri dan sesama. 🌟
​So, what are you waiting for? Come join the fun‼️
✨ 🕌 𝑨 𝑳 𝑩 𝑰 𝑵 𝑨 𝑨   𝑭 𝑬 𝑺 𝑻 𝑰 𝑽 𝑨 𝑳   𝟐 𝟎 𝟐 𝟕 🌌✨
​════════════════════════
Buat twibbonmu di:
albinaafestival.id/twibbon

#albinaafestival2027
@albinaafestival`;

const CAPTION_PANITIA = `⟦🌙✨ Ready to witness the greatness at 𝐀𝐋𝐁𝐈𝐍𝐀𝐀 𝐅𝐄𝐒𝐓𝐈𝐕𝐀𝐋 𝟐𝟎𝟐𝟕 ‼️🪔 ⟧
"𝑪𝒉𝒂𝒔𝒆 𝑻𝒉𝒆 𝑮𝒐𝒍𝒅, 𝑺𝒉𝒊𝒏𝒆 𝑻𝒉𝒆 𝑾𝒐𝒓𝒍𝒅"
・・・・★・・・・★ ・・・・
Saatnya menjadi saksi lahirnya para juara dan sinar peradaban! Nama saya [Nama], dan kami dari jajaran Official / Panitia 𝐀𝐋𝐁𝐈𝐍𝐀𝐀 𝐅𝐄𝐒𝐓𝐈𝐕𝐀𝐋 𝟐𝟎𝟐𝟕 siap menyambut antusiasme dan semangat terbaik kalian semua. 🏆✨
Melalui 𝐀𝐋𝐁𝐈𝐍𝐀𝐀 𝐅𝐄𝐒𝐓𝐈𝐕𝐀𝐋 𝟐𝟎𝟐𝟕, kami berkomitmen untuk menghadirkan wadah kompetisi yang suportif, inspiratif, dan penuh nilai kebaikan bagi seluruh peserta maupun masyarakat luas. 🌟
So, what are you waiting for? Let's make history together‼️
✨ 🕌 𝑨 𝑳 𝑩 𝑰 𝑵 𝑨 𝑨   𝑭 𝑬 𝑺 𝑻 𝑰 𝑽 𝑨 𝑳   𝟐 𝟎 𝟐 𝟕 🌌✨

​════════════════════════
Buat twibbonmu di:
albinaafestival.id/twibbon

#albinaafestival2027
@albinaafestival`;

export default function TwibbonPage() {
  const [userImgObj, setUserImgObj] = useState(null);
  const [frameImgObj, setFrameImgObj] = useState(null);
  const [scale, setScale] = useState(DEFAULT_SCALE);
  const [position, setPosition] = useState(DEFAULT_POSITION);
  const [isDragging, setIsDragging] = useState(false);
  const [showDownloadedPrompt, setShowDownloadedPrompt] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const [copiedType, setCopiedType] = useState(null);

  const canvasRef = useRef(null);
  const lastPointerPos = useRef(DEFAULT_POSITION);
  const copyTimeoutRef = useRef(null);

  // Preload frame twibbon sekali saat komponen mount
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = FRAME_SRC;
    img.onload = () => {
      if (active) setFrameImgObj(img);
    };
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  // Render canvas dari objek gambar yang sudah di-cache di memori
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    if (canvas.width !== CANVAS_WIDTH) canvas.width = CANVAS_WIDTH;
    if (canvas.height !== CANVAS_HEIGHT) canvas.height = CANVAS_HEIGHT;

    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.fillStyle = "#FAF7F2";
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    if (userImgObj) {
      const baseScale = Math.max(
        CANVAS_WIDTH / userImgObj.width,
        CANVAS_HEIGHT / userImgObj.height
      );
      const finalScale = baseScale * scale;

      const drawWidth = userImgObj.width * finalScale;
      const drawHeight = userImgObj.height * finalScale;

      const offsetX = (CANVAS_WIDTH - drawWidth) / 2 + position.x;
      const offsetY = (CANVAS_HEIGHT - drawHeight) / 2 + position.y;

      ctx.drawImage(userImgObj, offsetX, offsetY, drawWidth, drawHeight);
    }

    if (frameImgObj) {
      ctx.drawImage(frameImgObj, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    }
  }, [userImgObj, frameImgObj, scale, position]);

  const resetTransform = useCallback(() => {
    setScale(DEFAULT_SCALE);
    setPosition(DEFAULT_POSITION);
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        setUserImgObj(img);
        setShowDownloadedPrompt(false);
        resetTransform();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handlePointerDown = (e) => {
    if (!userImgObj) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    lastPointerPos.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e) => {
    if (!isDragging || !userImgObj || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    if (!rect.width) return;

    const ratio = CANVAS_WIDTH / rect.width;
    const deltaX = (e.clientX - lastPointerPos.current.x) * ratio;
    const deltaY = (e.clientY - lastPointerPos.current.y) * ratio;

    lastPointerPos.current = { x: e.clientX, y: e.clientY };

    setPosition((prev) => ({
      x: prev.x + deltaX,
      y: prev.y + deltaY,
    }));
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "twibbon-AlbinaaFestival2027.png";
    link.href = canvas.toDataURL("image/png");
    link.click();

    setShowDownloadedPrompt(true);
    setShareStatus("");
  };

  const handleSharePage = async () => {
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Buat Twibbon — Albinaa Festival 2027",
          text: SHARE_TEXT,
          url: shareUrl,
        });
        setShareStatus("Makasih udah dibagikan!");
        return;
      } catch (err) {
        if (err?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${SHARE_TEXT} ${shareUrl}`);
      setShareStatus("Link disalin! Tinggal paste ke temen-temen.");
    } catch {
      setShareStatus(`Bagikan link ini ke temen-temen: ${shareUrl}`);
    }
  };

  const handleCopyCaption = async (type, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;   
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    setCopiedType(type);
    copyTimeoutRef.current = setTimeout(() => {
      setCopiedType(null);
    }, 1800);
  };

  return (
    <main className="min-h-screen bg-[#F5EFE6] text-neutral-800 font-sans py-10 px-4 flex flex-col items-center">
      {/* Header */}
      <div className="max-w-md w-full text-center mb-6 mt-15">
        <a className="inline-block px-3 py-1 mb-2 text-xs font-semibold rounded-full bg-[#DDD6FE] border border-black/60">
          albinaafestival.id
        </a>
        <h1 className="text-3xl font-bold tracking-tight">Buat Twibbon‼️</h1>
        <p className="text-sm text-neutral-600 mt-1">
          Ambil atau unggah foto, lalu atur posisinya.
        </p>
      </div>

      {/* Card Utama */}
      <div className="max-w-md w-full bg-[#FAF7F2] border-2 border-black/60 rounded-3xl p-5 shadow-[4px_4px_0px_rgba(0,0,0,0.6)] space-y-5">
        {/* Preview Canvas */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border-2 border-black/60 bg-[#EFE9DF] cursor-grab active:cursor-grabbing select-none touch-none"
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain pointer-events-none"
          />
          {!userImgObj && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="bg-white/90 px-3 py-1.5 rounded-xl text-xs font-medium border border-black/60">
                pilih foto dulu!
              </span>
            </div>
          )}
        </div>

        {/* Kontrol Zoom & Reset */}
        {userImgObj && (
          <div className="bg-white/80 p-3 rounded-2xl border border-black/60 space-y-2">
            <div className="flex justify-between items-center text-xs font-semibold">
              <span>Perbesar / Perkecil (Zoom)</span>
              <div className="flex items-center gap-2">
                <span>{Math.round(scale * 100)}%</span>
                <button
                  type="button"
                  onClick={resetTransform}
                  className="text-[11px] px-2 py-0.5 rounded-lg bg-neutral-200 hover:bg-neutral-300 border border-black/40 cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.02"
              value={scale}
              onChange={(e) => setScale(parseFloat(e.target.value))}
              className="w-full accent-neutral-800 cursor-pointer"
            />
            <p className="text-[11px] text-neutral-500 text-center">
              Geser langsung pada gambar untuk mengatur posisi foto
            </p>
          </div>
        )}

        {/* Prompt setelah Download */}
        {showDownloadedPrompt && (
          <div className="bg-[#FEF08A] border-2 border-black/60 rounded-2xl p-3.5 shadow-[2px_2px_0px_rgba(0,0,0,0.6)] space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-neutral-900">
                  udah kedownload, coba cek galeri
                </p>
                <p className="text-xs text-neutral-700 mt-0.5">
                  Jangan lupa share ke temen-temen biar makin rame
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowDownloadedPrompt(false)}
                aria-label="Tutup pesan"
                className="text-xs font-bold px-2 py-0.5 rounded-lg bg-white/70 hover:bg-white border border-black/40 cursor-pointer"
              >
                ×
              </button>
            </div>

            <button
              type="button"
              onClick={handleSharePage}
              className="w-full py-2 px-3 rounded-xl bg-[#DDD6FE] hover:bg-[#C4B5FD] border border-black/60 font-bold text-xs text-neutral-900 transition cursor-pointer"
            >
              🔗 share klik disini
            </button>
          </div>
        )}

        {/* Tombol Copy Caption Panitia & Peserta */}
        <div className="bg-white/80 p-3 rounded-2xl border border-black/60 space-y-2">
          <p className="text-xs font-semibold text-neutral-800">
            ini caption nya silahkan disalin
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleCopyCaption("panitia", CAPTION_PANITIA)}
              className="py-2.5 px-3 rounded-xl bg-[#DDD6FE] hover:bg-[#C4B5FD] border border-black/60 font-semibold text-xs text-neutral-900 transition shadow-[2px_2px_0px_rgba(0,0,0,0.6)] active:translate-y-0.5 cursor-pointer"
            >
              {copiedType === "panitia"
                ? "✅ Caption Panitia Disalin!"
                : "📋 Caption Panitia"}
            </button>

            <button
              type="button"
              onClick={() => handleCopyCaption("peserta", CAPTION_PESERTA)}
              className="py-2.5 px-3 rounded-xl bg-[#FEF08A] hover:bg-[#FDE047] border border-black/60 font-semibold text-xs text-neutral-900 transition shadow-[2px_2px_0px_rgba(0,0,0,0.6)] active:translate-y-0.5 cursor-pointer"
            >
              {copiedType === "peserta"
                ? "✅ Caption Peserta Disalin!"
                : "📋Caption Peserta"}
            </button>
          </div>
          <p className="text-xs font-sans text-neutral-800 mt-2">
            itu namanya diganti, sama teks harapan yang di caption peserta juga boleh diganti
          </p>
        </div>

        {/* Tombol Aksi */}
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2">
            <label className="py-3 px-3 rounded-2xl bg-[#FEF08A] hover:bg-[#FDE047] border border-black/60 font-semibold text-xs text-center cursor-pointer transition shadow-[2px_2px_0px_rgba(0,0,0,0.6)] active:translate-y-0.5 flex items-center justify-center">
              📸 Ambil Foto
              <input
                type="file"
                accept="image/*"
                capture="user"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            <label className="py-3 px-3 rounded-2xl bg-[#DDD6FE] hover:bg-[#C4B5FD] border border-black/60 font-semibold text-xs text-center cursor-pointer transition shadow-[2px_2px_0px_rgba(0,0,0,0.6)] active:translate-y-0.5 flex items-center justify-center">
              📁 Dari Galeri
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={handleDownload}
            disabled={!userImgObj}
            className="w-full py-3 px-4 rounded-2xl bg-neutral-900 text-white hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed border border-black/60 font-bold text-sm transition shadow-[2px_2px_0px_rgba(0,0,0,0.6)] active:translate-y-0.5 cursor-pointer"
          >
            Download Twibbon
          </button>

          <button
            type="button"
            onClick={handleSharePage}
            className="w-full py-2.5 px-4 rounded-2xl bg-white hover:bg-neutral-100 border border-black/60 font-semibold text-xs text-neutral-800 transition shadow-[2px_2px_0px_rgba(0,0,0,0.6)] active:translate-y-0.5 cursor-pointer"
          >
            🔗 Share Halaman Ini
          </button>

          {shareStatus && (
            <p className="text-xs text-center font-medium text-neutral-700 bg-white/80 py-2 px-3 rounded-xl border border-black/40">
              {shareStatus}
            </p>
          )}
        </div>
      </div>

      <p className="text-md text-center text-neutral-600 mt-8">
        ingin membuat twibbon untuk event anda, murah dan tanpa watermark?<br />
        hubungi <strong className="text-[#111]">@xoseno</strong> di instagram!
      </p>
    </main>
  );
}