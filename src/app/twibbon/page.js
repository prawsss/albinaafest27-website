"use client";

import { useState, useRef, useEffect, useCallback } from "react";

const CANVAS_WIDTH = 1080;
const CANVAS_HEIGHT = 1350;
const FRAME_SRC = "/twibbon.png";
const MAX_SOURCE_SIDE = 1600;
const DEFAULT_POSITION = { x: 0, y: 0 };
const DEFAULT_SCALE = 1;
const SHARE_TEXT = "Yuk bikin twibbon Albinaa Festival 2027 juga!";

const CAPTION_PESERTA = `⟦🌙✨ I'm ready to participate in 𝐀𝐋𝐁𝐈𝐍𝐀𝐀 𝐅𝐄𝐒𝐓𝐈𝐕𝐀𝐋 𝟐𝟎𝟐𝟕 ‼️🪔 ⟧
"𝑪𝒉𝒂𝒔𝒆 𝑻𝒉𝒆 𝑮𝒐𝒍𝒅, 𝑺𝒉𝒊𝒏𝒆 𝑻𝒉𝒆 𝑾𝒐𝒓𝒍𝒅"
・・・・★・・・・★ ・・・・
Bersiaplah unjuk kemampuan dan menyinari peradaban! Hai semua, namaku ✦[Nama]✦, siap untuk mengejar juara 🏆 dan menebar kebaikan untuk sesama. ✨
Di 𝐀𝐋𝐁𝐈𝐍𝐀𝐀 𝐅𝐄𝐒𝐓𝐈𝐕𝐀𝐋 𝟐𝟎𝟐𝟕, harapan saya adalah bisa membuktikan kemampuan saya dan berpartisipasi dalam kegiatan yang bermanfaat bagi diri dan sesama. 🌟
So, what are you waiting for? Come join the fun‼️
✨ 🕌 𝑨 𝑳 𝑩 𝑰 𝑵 𝑨 𝑨   𝑭 𝑬 𝑺 𝑻 𝑰 𝑽 𝑨 𝑳   𝟐 𝟎 𝟐 𝟕 🌌✨
════════════════════════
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

════════════════════════
Buat twibbonmu di:
albinaafestival.id/twibbon

#albinaafestival2027
@albinaafestival`;

function normalizeImageSource(img) {
  const width = img.naturalWidth || img.width || 0;
  const height = img.naturalHeight || img.height || 0;
  if (!width || !height) return null;

  const maxSide = Math.max(width, height);
  if (maxSide <= MAX_SOURCE_SIDE) {
    return { source: img, width, height };
  }

  const ratio = MAX_SOURCE_SIDE / maxSide;
  const targetWidth = Math.max(1, Math.round(width * ratio));
  const targetHeight = Math.max(1, Math.round(height * ratio));

  const offscreen = document.createElement("canvas");
  offscreen.width = targetWidth;
  offscreen.height = targetHeight;

  const ctx = offscreen.getContext("2d");
  if (!ctx) return { source: img, width, height };

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
  return { source: offscreen, width: targetWidth, height: targetHeight };
}

export default function TwibbonPage() {
  const [userImg, setUserImg] = useState(null);
  const [frameImg, setFrameImg] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [scale, setScale] = useState(DEFAULT_SCALE);
  const [position, setPosition] = useState(DEFAULT_POSITION);
  const [isDragging, setIsDragging] = useState(false);
  const [showDownloadedPrompt, setShowDownloadedPrompt] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState("");
  const [shareStatus, setShareStatus] = useState("");
  const [copiedType, setCopiedType] = useState(null);

  const canvasRef = useRef(null);
  const lastPointerPos = useRef(DEFAULT_POSITION);
  const copyTimeoutRef = useRef(null);
  const prevObjectUrlRef = useRef("");

  const setSafeDownloadUrl = useCallback((nextUrl) => {
    if (prevObjectUrlRef.current && prevObjectUrlRef.current.startsWith("blob:")) {
      URL.revokeObjectURL(prevObjectUrlRef.current);
    }
    prevObjectUrlRef.current = nextUrl.startsWith("blob:") ? nextUrl : "";
    setDownloadUrl(nextUrl);
  }, []);

  useEffect(() => {
    let active = true;
    const img = new Image();

    img.onload = () => {
      if (!active) return;
      const w = img.naturalWidth || img.width || CANVAS_WIDTH;
      const h = img.naturalHeight || img.height || CANVAS_HEIGHT;
      setFrameImg({ source: img, width: w, height: h });
    };

    img.onerror = () => {
      if (!active) return;
      setStatusMessage("Frame /twibbon.png gagal dimuat. Cek file di folder public/.");
    };

    img.src = FRAME_SRC;

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      if (prevObjectUrlRef.current && prevObjectUrlRef.current.startsWith("blob:")) {
        URL.revokeObjectURL(prevObjectUrlRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (canvas.width !== CANVAS_WIDTH) canvas.width = CANVAS_WIDTH;
    if (canvas.height !== CANVAS_HEIGHT) canvas.height = CANVAS_HEIGHT;

    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.fillStyle = "#FAF7F2";
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    if (userImg && userImg.width > 0 && userImg.height > 0) {
      const baseScale = Math.max(
        CANVAS_WIDTH / userImg.width,
        CANVAS_HEIGHT / userImg.height
      );
      const finalScale = baseScale * scale;

      const drawWidth = userImg.width * finalScale;
      const drawHeight = userImg.height * finalScale;

      const offsetX = (CANVAS_WIDTH - drawWidth) / 2 + position.x;
      const offsetY = (CANVAS_HEIGHT - drawHeight) / 2 + position.y;

      ctx.drawImage(userImg.source, offsetX, offsetY, drawWidth, drawHeight);
    }

    if (frameImg && frameImg.width > 0 && frameImg.height > 0) {
      ctx.drawImage(frameImg.source, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    }
  }, [userImg, frameImg, scale, position]);

  const resetTransform = useCallback(() => {
    setScale(DEFAULT_SCALE);
    setPosition(DEFAULT_POSITION);
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setStatusMessage("");
    setShowDownloadedPrompt(false);

    const reader = new FileReader();

    reader.onerror = () => {
      setStatusMessage("Gagal membaca file gambar.");
    };

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setStatusMessage("Format hasil baca file tidak valid.");
        return;
      }

      const img = new Image();
      img.onload = () => {
        const prepared = normalizeImageSource(img);
        if (!prepared) {
          setStatusMessage("Dimensi gambar tidak terbaca.");
          return;
        }
        setUserImg(prepared);
        resetTransform();
      };

      img.onerror = () => {
        setStatusMessage("Gambar tidak bisa dibuka oleh browser ini.");
      };

      img.src = reader.result;
    };

    reader.readAsDataURL(file);
  };

  const triggerLinkDownload = (url, filename) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handlePointerDown = (e) => {
    if (!userImg) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Abaikan jika browser menolak pointer capture
    }
    setIsDragging(true);
    lastPointerPos.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e) => {
    if (!isDragging || !userImg || !canvasRef.current) return;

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
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Abaikan jika sudah terlepas
    }
    setIsDragging(false);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || !userImg) return;

    setStatusMessage("");
    const filename = "twibbon-AlbinaaFestival2027.png";

    const finalizeDownload = (url) => {
      setSafeDownloadUrl(url);
      try {
        triggerLinkDownload(url, filename);
      } catch {
        // Jika auto-download diblokir browser HP, user tetap bisa buka lewat tombol
      }
      setShowDownloadedPrompt(true);
      setShareStatus("");
    };

    try {
      canvas.toBlob((blob) => {
        if (blob) {
          const objectUrl = URL.createObjectURL(blob);
          finalizeDownload(objectUrl);
          return;
        }

        // Fallback jika toBlob mengembalikan null di browser HP tertentu
        try {
          const dataUrl = canvas.toDataURL("image/png");
          finalizeDownload(dataUrl);
        } catch {
          setStatusMessage("Gagal membuat file gambar di browser ini.");
        }
      }, "image/png");
    } catch {
      try {
        const dataUrl = canvas.toDataURL("image/png");
        finalizeDownload(dataUrl);
      } catch {
        setStatusMessage("Gagal mengekspor gambar di browser ini.");
      }
    }
  };

  const handleSharePage = async () => {
    const shareUrl = window.location.href;

    if (typeof navigator.share === "function") {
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

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(`${SHARE_TEXT} ${shareUrl}`);
        setShareStatus("Link disalin! Tinggal paste ke temen-temen.");
        return;
      } catch {
        // Lanjut ke pesan manual
      }
    }

    setShareStatus(`Salin link ini: ${shareUrl}`);
  };

  const handleCopyCaption = async (type, text) => {
    let copied = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.top = "0";
        textarea.style.left = "0";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        copied = document.execCommand("copy");
        textarea.remove();
      } catch {
        copied = false;
      }
    }

    if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    setCopiedType(copied ? type : "error");
    copyTimeoutRef.current = setTimeout(() => {
      setCopiedType(null);
    }, 1800);
  };

  return (
    <main className="min-h-dvh bg-[#F5EFE6] text-neutral-800 font-sans py-10 px-4 flex flex-col items-center">
      {/* Header */}
      <div className="max-w-md w-full text-center mb-6 mt-14">
        <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold rounded-full bg-[#DDD6FE] border border-black/60">
          albinaafestival.id
        </span>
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
          className={`relative w-full aspect-[4/5] rounded-2xl overflow-hidden border-2 border-black/60 bg-[#EFE9DF] select-none ${
            userImg && isDragging ? "touch-none cursor-grabbing" : "touch-pan-y cursor-grab"
          }`}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain pointer-events-none"
          />
          {!userImg && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="bg-white/90 px-3 py-1.5 rounded-xl text-xs font-medium border border-black/60">
                pilih foto dulu!
              </span>
            </div>
          )}
        </div>

        {statusMessage && (
          <p className="text-xs font-medium text-red-700 bg-red-100 border border-red-400 rounded-xl px-3 py-2">
            {statusMessage}
          </p>
        )}

        {/* Kontrol Zoom & Reset */}
        {userImg && (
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
                  Jika belum masuk otomatis, buka gambar lalu simpan/tekan lama di HP.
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

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="twibbon-AlbinaaFestival2027.png"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-2 px-3 rounded-xl bg-white hover:bg-neutral-100 border border-black/60 font-semibold text-xs text-neutral-900 transition"
              >
                Buka / Simpan Gambar
              </a>
            )}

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
                : "📋 Caption Peserta"}
            </button>
          </div>
          {copiedType === "error" && (
            <p className="text-[11px] text-red-700">
              Gagal menyalin otomatis. Pastikan halaman dibuka lewat HTTPS atau localhost.
            </p>
          )}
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
            disabled={!userImg}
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