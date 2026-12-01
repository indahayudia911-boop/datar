import React, { useState } from 'react';
import { Eye, EyeOff, Info } from 'lucide-react';

const DiagramArrowDefs: React.FC<{ prefix: string }> = ({ prefix }) => (
  <defs>
    <marker id={`${prefix}-green`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#087F2E" />
    </marker>
    <marker id={`${prefix}-blue`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2599FF" />
    </marker>
    <marker id={`${prefix}-amber`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#D99B00" />
    </marker>
  </defs>
);

/* ============================================================================
   1. Interactive Mosque Hero Illustration (Clickable Geometry Parts)
============================================================================ */
export const InteractiveMosqueHero: React.FC = () => {
  const [selectedPart, setSelectedPart] = useState<{
    name: string;
    shape: string;
    detail: string;
  }>({
    name: 'Masjid Geometri Islami',
    shape: 'Gabungan Berbagai Bangun Datar',
    detail: 'Klik pintu, jendela, ubin lantai, bintang, atau atap segitiga pada gambar masjid ini untuk menemukan bangun datarnya!',
  });

  return (
    <div className="rounded-3xl border-2 border-[#2599FF]/45 bg-gradient-to-b from-[#EAF5FF] via-[#FFFFFF] to-[#E8FFEE] p-4 sm:p-5">
      <svg
        viewBox="0 0 460 320"
        className="w-full h-auto drop-shadow-xs"
        role="img"
        aria-label="Ilustrasi Masjid dengan Ornamen Geometri Islami"
      >
        {/* Sky stars & crescent */}
        <g
          className="cursor-pointer transition-transform hover:scale-105"
          onClick={() =>
            setSelectedPart({
              name: 'Ornamen Bintang Delapan (Rub el Hizb)',
              shape: 'Segi Delapan & Dua Persegi Bersilangan',
              detail: 'Motif bintang delapan di langit dan dinding masjid tersusun dari dua buah persegi yang diputar 45°.',
            })
          }
        >
          <path
            d="M72 44 A24 24 0 1 0 94 76 A18 18 0 1 1 72 44 Z"
            fill="#FFDE59"
            stroke="#D99B00"
            strokeWidth="2"
          />
          <polygon
            points="390,34 396,48 410,48 399,57 403,71 390,63 377,71 381,57 370,48 384,48"
            fill="#FFDE59"
            stroke="#D99B00"
            strokeWidth="1.5"
          />
          <circle cx="135" cy="40" r="3.5" fill="#FFDE59" />
          <circle cx="335" cy="46" r="4" fill="#FFDE59" />
        </g>

        {/* Left & Right Minarets */}
        <rect x="65" y="115" width="38" height="150" rx="4" fill="#FFFFFF" stroke="#087F2E" strokeWidth="2.5" />
        <polygon
          points="60,115 84,78 108,115"
          fill="#FFDE59"
          stroke="#087F2E"
          strokeWidth="2.5"
          className="cursor-pointer hover:opacity-90"
          onClick={() =>
            setSelectedPart({
              name: 'Puncak Menara Masjid',
              shape: 'Segitiga Sama Kaki',
              detail: 'Memiliki 3 sisi dengan 2 sisi miring sama panjang serta jumlah sudut dalam 180°.',
            })
          }
        />

        <rect x="357" y="115" width="38" height="150" rx="4" fill="#FFFFFF" stroke="#087F2E" strokeWidth="2.5" />
        <polygon
          points="352,115 376,78 400,115"
          fill="#FFDE59"
          stroke="#087F2E"
          strokeWidth="2.5"
          className="cursor-pointer hover:opacity-90"
          onClick={() =>
            setSelectedPart({
              name: 'Puncak Menara Masjid',
              shape: 'Segitiga Sama Kaki',
              detail: 'Memiliki 3 sisi dengan 2 sisi miring sama panjang serta jumlah sudut dalam 180°.',
            })
          }
        />

        {/* Main Dome */}
        <path d="M145 140 C145 72, 315 72, 315 140 Z" fill="#47FF75" stroke="#087F2E" strokeWidth="2.5" />
        <line x1="230" y1="60" x2="230" y2="88" stroke="#087F2E" strokeWidth="2.5" />
        <circle cx="230" cy="56" r="5" fill="#FFDE59" stroke="#087F2E" strokeWidth="2" />

        {/* Mosque Main Building Body */}
        <rect x="108" y="140" width="244" height="125" rx="6" fill="#FFFFFF" stroke="#087F2E" strokeWidth="2.5" />

        {/* Hexagonal Rose Ornament above Door */}
        <g
          className="cursor-pointer hover:opacity-90"
          onClick={() =>
            setSelectedPart({
              name: 'Ornamen Dinding Segi Enam',
              shape: 'Segi Enam Beraturan (Heksagon)',
              detail: 'Memiliki 6 sisi sama panjang dan 6 sudut yang sama besar sehingga tampak sangat simetris.',
            })
          }
        >
          <polygon
            points="230,148 248,158 248,178 230,188 212,178 212,158"
            fill="#FFDE59"
            stroke="#087F2E"
            strokeWidth="2"
          />
          <polygon
            points="230,155 241,161 241,175 230,181 219,175 219,161"
            fill="#2599FF"
            stroke="#0D6ECD"
            strokeWidth="1.2"
          />
        </g>

        {/* Left & Right Square Windows */}
        <g
          className="cursor-pointer hover:opacity-90"
          onClick={() =>
            setSelectedPart({
              name: 'Jendela Kaca Masjid',
              shape: 'Persegi (4 sisi sama panjang)',
              detail: 'Keempat sisinya berukuran sama dan keempat sudutnya tepat 90° (siku-siku).',
            })
          }
        >
          <rect x="132" y="165" width="44" height="44" rx="2" fill="#EAF5FF" stroke="#2599FF" strokeWidth="2.2" />
          <line x1="154" y1="165" x2="154" y2="209" stroke="#2599FF" strokeWidth="1.5" />
          <line x1="132" y1="187" x2="176" y2="187" stroke="#2599FF" strokeWidth="1.5" />

          <rect x="284" y="165" width="44" height="44" rx="2" fill="#EAF5FF" stroke="#2599FF" strokeWidth="2.2" />
          <line x1="306" y1="165" x2="306" y2="209" stroke="#2599FF" strokeWidth="1.5" />
          <line x1="284" y1="187" x2="328" y2="187" stroke="#2599FF" strokeWidth="1.5" />
        </g>

        {/* Rectangular Door */}
        <g
          className="cursor-pointer hover:opacity-90"
          onClick={() =>
            setSelectedPart({
              name: 'Pintu Utama Masjid',
              shape: 'Persegi Panjang',
              detail: 'Memiliki 2 pasang sisi berhadapan yang sama panjang (tinggi > lebar) dan 4 sudut 90°.',
            })
          }
        >
          <rect x="206" y="198" width="48" height="67" rx="2" fill="#2599FF" stroke="#0D6ECD" strokeWidth="2.5" />
          <line x1="230" y1="198" x2="230" y2="265" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="224" cy="234" r="2.5" fill="#FFDE59" />
          <circle cx="236" cy="234" r="2.5" fill="#FFDE59" />
        </g>

        {/* Courtyard Square Floor Tiles */}
        <g
          className="cursor-pointer"
          onClick={() =>
            setSelectedPart({
              name: 'Ubin Lantai Pelataran Masjid',
              shape: 'Susunan Persegi',
              detail: 'Ubin berbentuk persegi dapat disusun rapat tanpa celah dengan menghitung luas dan keliling lantai.',
            })
          }
        >
          <rect x="35" y="265" width="390" height="42" rx="6" fill="#E8FFEE" stroke="#087F2E" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <rect
              key={i}
              x={48 + i * 37}
              y="272"
              width="28"
              height="28"
              fill={i % 2 === 0 ? '#47FF75' : '#FFDE59'}
              stroke="#087F2E"
              strokeWidth="1.4"
            />
          ))}
        </g>
      </svg>

      <div className="mt-3 rounded-2xl bg-white border-2 border-[#47FF75] p-3.5 flex items-start gap-3">
        <Info className="h-5 w-5 text-[#2599FF] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm">
          <div className="font-bold text-[#0A2616]">
            {selectedPart.name} — <span className="text-[#087F2E]">{selectedPart.shape}</span>
          </div>
          <p className="mt-0.5 text-[#294836]">{selectedPart.detail}</p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. Interactive Square Visualizer (Pertemuan 1 & Eksplorasi)
============================================================================ */
export const InteractiveSquareVisualizer: React.FC = () => {
  const [side, setSide] = useState(8);
  const [showDiagonal, setShowDiagonal] = useState(true);
  const [showParts, setShowParts] = useState(true);

  const perimeter = 4 * side;
  const area = side * side;
  const diagonal = (side * Math.SQRT2).toFixed(2);
  // Map side (2..20) to SVG px (56..164) leaving generous margin for arrow annotations
  const px = 56 + ((side - 2) / 18) * 108;
  const startX = (380 - px) / 2;
  const startY = (290 - px) / 2;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-3xl border-2 border-[#47FF75] bg-white p-5 sm:p-6">
      <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-2xl bg-white border-2 border-[#EAF5FF] p-4">
        <svg viewBox="0 0 380 290" className="w-full max-w-[390px] h-auto" role="img" aria-label={`Visualisasi Persegi sisi ${side} cm`}>
          <DiagramArrowDefs prefix="sq" />

          {/* Square fill */}
          <rect
            x={startX}
            y={startY}
            width={px}
            height={px}
            fill="#E8FFEE"
            stroke="#087F2E"
            strokeWidth="3"
          />

          {/* 90 deg corner markers */}
          <rect x={startX} y={startY} width="12" height="12" fill="#EAF5FF" stroke="#2599FF" strokeWidth="1.8" />
          <rect x={startX + px - 12} y={startY} width="12" height="12" fill="none" stroke="#2599FF" strokeWidth="1.8" />
          <rect x={startX} y={startY + px - 12} width="12" height="12" fill="none" stroke="#2599FF" strokeWidth="1.8" />
          <rect x={startX + px - 12} y={startY + px - 12} width="12" height="12" fill="none" stroke="#2599FF" strokeWidth="1.8" />

          {/* Equal side tick marks */}
          <line x1={startX + px / 2} y1={startY - 5} x2={startX + px / 2} y2={startY + 5} stroke="#087F2E" strokeWidth="2.5" />
          <line x1={startX + px / 2} y1={startY + px - 5} x2={startX + px / 2} y2={startY + px + 5} stroke="#087F2E" strokeWidth="2.5" />
          <line x1={startX - 5} y1={startY + px / 2} x2={startX + 5} y2={startY + px / 2} stroke="#087F2E" strokeWidth="2.5" />
          <line x1={startX + px - 5} y1={startY + px / 2} x2={startX + px + 5} y2={startY + px / 2} stroke="#087F2E" strokeWidth="2.5" />

          {/* Diagonals */}
          {showDiagonal && (
            <g>
              <line
                x1={startX}
                y1={startY}
                x2={startX + px}
                y2={startY + px}
                stroke="#D99B00"
                strokeWidth="2.4"
                strokeDasharray="5 4"
              />
              <line
                x1={startX + px}
                y1={startY}
                x2={startX}
                y2={startY + px}
                stroke="#D99B00"
                strokeWidth="2.4"
                strokeDasharray="5 4"
              />
              <circle cx={startX + px / 2} cy={startY + px / 2} r="3.5" fill="#D99B00" />
            </g>
          )}

          {/* Corner vertex dots */}
          <circle cx={startX} cy={startY} r="4.5" fill="#2599FF" />
          <circle cx={startX + px} cy={startY} r="4.5" fill="#2599FF" />
          <circle cx={startX} cy={startY + px} r="4.5" fill="#2599FF" />
          <circle cx={startX + px} cy={startY + px} r="4.5" fill="#2599FF" />

          {/* Side length labels */}
          <text x={startX + px / 2} y={startY - 11} textAnchor="middle" className="text-xs font-bold fill-[#087F2E]">
            s = {side} cm
          </text>
          <text x={startX + px + 10} y={startY + px * 0.54} textAnchor="start" className="text-xs font-bold fill-[#087F2E]">
            {side} cm
          </text>
          <text x={startX + 15} y={startY + 23} className="text-[11px] font-bold fill-[#0D6ECD]">
            90°
          </text>

          {/* Annotated Arrows for Sisi/Rusuk, Sudut, Titik Sudut, Diagonal */}
          {showParts && (
            <g>
              {/* Arrow -> Sudut (90°) top-left */}
              <line
                x1={startX - 24}
                y1={startY - 22}
                x2={startX + 4}
                y2={startY + 4}
                stroke="#2599FF"
                strokeWidth="1.7"
                markerEnd="url(#sq-blue)"
              />
              <rect x={startX - 96} y={startY - 40} width="76" height="22" rx="6" fill="#EAF5FF" stroke="#2599FF" strokeWidth="1.2" />
              <text x={startX - 58} y={startY - 25} textAnchor="middle" className="text-[10px] font-bold fill-[#0D6ECD]">
                Sudut (90°)
              </text>

              {/* Arrow -> Sisi / Rusuk (left edge) */}
              <line
                x1={startX - 26}
                y1={startY + px * 0.72}
                x2={startX - 4}
                y2={startY + px * 0.72}
                stroke="#087F2E"
                strokeWidth="1.8"
                markerEnd="url(#sq-green)"
              />
              <rect x={startX - 104} y={startY + px * 0.72 - 11} width="78" height="22" rx="6" fill="#E8FFEE" stroke="#087F2E" strokeWidth="1.2" />
              <text x={startX - 65} y={startY + px * 0.72 + 4} textAnchor="middle" className="text-[10px] font-bold fill-[#087F2E]">
                Sisi / Rusuk
              </text>

              {/* Arrow -> Titik Sudut (bottom-right corner) */}
              <line
                x1={startX + px + 26}
                y1={startY + px + 22}
                x2={startX + px + 4}
                y2={startY + px + 4}
                stroke="#2599FF"
                strokeWidth="1.7"
                markerEnd="url(#sq-blue)"
              />
              <rect x={startX + px + 24} y={startY + px + 14} width="72" height="22" rx="6" fill="#EAF5FF" stroke="#2599FF" strokeWidth="1.2" />
              <text x={startX + px + 60} y={startY + px + 29} textAnchor="middle" className="text-[10px] font-bold fill-[#0D6ECD]">
                Titik Sudut
              </text>

              {/* Arrow -> Diagonal (when diagonal is shown) */}
              {showDiagonal && (
                <g>
                  <line
                    x1={startX + px + 26}
                    y1={startY - 14}
                    x2={startX + px * 0.77}
                    y2={startY + px * 0.23}
                    stroke="#D99B00"
                    strokeWidth="1.8"
                    markerEnd="url(#sq-amber)"
                  />
                  <rect x={startX + px + 22} y={startY - 34} width="66" height="22" rx="6" fill="#FFDE59" stroke="#D99B00" strokeWidth="1.2" />
                  <text x={startX + px + 55} y={startY - 19} textAnchor="middle" className="text-[10px] font-bold fill-[#2B2100]">
                    Diagonal
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>

        <div className="mt-2 flex flex-wrap justify-center gap-3 text-[11px] text-[#294836]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#47FF75] border border-[#087F2E]" /> <strong>Sisi / Rusuk:</strong> garis tepi pembentuk bangun
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2599FF]" /> <strong>Sudut:</strong> pertemuan 2 sisi (90°)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFDE59] border border-[#D99B00]" /> <strong>Diagonal:</strong> garis melintang antar sudut
          </span>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div>
          <div className="flex items-center justify-between text-sm font-bold text-[#0A2616] mb-2">
            <label htmlFor="square-side-slider">Panjang Sisi (s)</label>
            <span className="font-mono tabular-nums text-[#087F2E]">{side} cm</span>
          </div>
          <input
            id="square-side-slider"
            type="range"
            min={2}
            max={20}
            value={side}
            onChange={(e) => setSide(Number(e.target.value))}
            className="geo-slider w-full"
          />
          <div className="flex justify-between text-[11px] text-[#426352] mt-1">
            <span>2 cm</span>
            <span>10 cm</span>
            <span>20 cm</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowDiagonal((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D99B00] bg-[#FFDE59] px-3.5 py-2 text-xs font-bold text-[#2B2100] hover:bg-[#FFD224] transition-colors cursor-pointer"
          >
            {showDiagonal ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            <span>{showDiagonal ? 'Sembunyikan Diagonal' : 'Tampilkan Diagonal'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowParts((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#12B83E] bg-[#47FF75] px-3.5 py-2 text-xs font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
          >
            {showParts ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            <span>{showParts ? 'Sembunyikan Panah Bagian' : 'Tampilkan Panah Bagian'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-3.5">
            <div className="text-xs font-bold text-[#087F2E]">Keliling (4 × s)</div>
            <div className="mt-1 font-mono text-xl font-bold text-[#0A2616] tabular-nums">{perimeter} cm</div>
          </div>
          <div className="rounded-2xl border border-[#2599FF] bg-[#EAF5FF] p-3.5">
            <div className="text-xs font-bold text-[#0D6ECD]">Luas (s × s)</div>
            <div className="mt-1 font-mono text-xl font-bold text-[#0A2616] tabular-nums">{area} cm²</div>
          </div>
        </div>

        {showDiagonal && (
          <div className="rounded-xl bg-[#FFF6C7] border border-[#FFDE59] px-3.5 py-2.5 text-xs font-semibold text-[#4A3400] tabular-nums">
            Panjang masing-masing diagonal ≈ <strong>{diagonal} cm</strong> dan berpotongan tepat 90°.
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   3. Interactive Rectangle Visualizer (Pertemuan 1 & Eksplorasi)
============================================================================ */
export const InteractiveRectangleVisualizer: React.FC = () => {
  const [length, setLength] = useState(12);
  const [width, setWidth] = useState(7);
  const [showDiagonal, setShowDiagonal] = useState(true);
  const [showParts, setShowParts] = useState(true);

  const perimeter = 2 * (length + width);
  const area = length * width;
  const diagonal = Math.sqrt(length * length + width * width).toFixed(2);

  const wPx = 68 + ((length - 3) / 17) * 112;
  const hPx = 50 + ((width - 2) / 13) * 100;
  const startX = (390 - wPx) / 2;
  const startY = (275 - hPx) / 2;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-3xl border-2 border-[#2599FF] bg-white p-5 sm:p-6">
      <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-2xl bg-white border-2 border-[#EAF5FF] p-4">
        <svg
          viewBox="0 0 390 275"
          className="w-full max-w-[400px] h-auto"
          role="img"
          aria-label={`Visualisasi Persegi Panjang panjang ${length} cm lebar ${width} cm`}
        >
          <DiagramArrowDefs prefix="rect" />
          <rect x={startX} y={startY} width={wPx} height={hPx} fill="#EAF5FF" />

          {/* Top & bottom pair (green) */}
          <line x1={startX} y1={startY} x2={startX + wPx} y2={startY} stroke="#087F2E" strokeWidth="3.5" />
          <line x1={startX} y1={startY + hPx} x2={startX + wPx} y2={startY + hPx} stroke="#087F2E" strokeWidth="3.5" />

          {/* Left & right pair (blue) */}
          <line x1={startX} y1={startY} x2={startX} y2={startY + hPx} stroke="#2599FF" strokeWidth="3.5" />
          <line x1={startX + wPx} y1={startY} x2={startX + wPx} y2={startY + hPx} stroke="#2599FF" strokeWidth="3.5" />

          {/* 90 deg markers */}
          <rect x={startX} y={startY} width="11" height="11" fill="#FFDE59" stroke="#0A2616" strokeWidth="1.5" />
          <rect x={startX + wPx - 11} y={startY} width="11" height="11" fill="none" stroke="#0A2616" strokeWidth="1.5" />
          <rect x={startX} y={startY + hPx - 11} width="11" height="11" fill="none" stroke="#0A2616" strokeWidth="1.5" />
          <rect x={startX + wPx - 11} y={startY + hPx - 11} width="11" height="11" fill="none" stroke="#0A2616" strokeWidth="1.5" />

          {/* Diagonals */}
          {showDiagonal && (
            <g>
              <line
                x1={startX}
                y1={startY}
                x2={startX + wPx}
                y2={startY + hPx}
                stroke="#D99B00"
                strokeWidth="2.4"
                strokeDasharray="5 4"
              />
              <line
                x1={startX + wPx}
                y1={startY}
                x2={startX}
                y2={startY + hPx}
                stroke="#D99B00"
                strokeWidth="2.4"
                strokeDasharray="5 4"
              />
            </g>
          )}

          {/* Corner vertex dots */}
          <circle cx={startX} cy={startY} r="4.5" fill="#2599FF" />
          <circle cx={startX + wPx} cy={startY} r="4.5" fill="#2599FF" />
          <circle cx={startX} cy={startY + hPx} r="4.5" fill="#2599FF" />
          <circle cx={startX + wPx} cy={startY + hPx} r="4.5" fill="#2599FF" />

          <text x={startX + wPx / 2} y={startY - 10} textAnchor="middle" className="text-xs font-bold fill-[#087F2E]">
            panjang (p) = {length} cm
          </text>
          <text x={startX + wPx + 10} y={startY + hPx * 0.55} textAnchor="start" className="text-xs font-bold fill-[#0D6ECD]">
            l = {width} cm
          </text>
          <text x={startX + 15} y={startY + 21} className="text-[11px] font-bold fill-[#0A2616]">
            90°
          </text>

          {/* Annotated Arrows */}
          {showParts && (
            <g>
              {/* Arrow -> Sudut (90°) */}
              <line
                x1={startX - 24}
                y1={startY - 22}
                x2={startX + 4}
                y2={startY + 4}
                stroke="#2599FF"
                strokeWidth="1.7"
                markerEnd="url(#rect-blue)"
              />
              <rect x={startX - 96} y={startY - 40} width="76" height="22" rx="6" fill="#EAF5FF" stroke="#2599FF" strokeWidth="1.2" />
              <text x={startX - 58} y={startY - 25} textAnchor="middle" className="text-[10px] font-bold fill-[#0D6ECD]">
                Sudut (90°)
              </text>

              {/* Arrow -> Sisi / Rusuk (left edge) */}
              <line
                x1={startX - 26}
                y1={startY + hPx * 0.7}
                x2={startX - 4}
                y2={startY + hPx * 0.7}
                stroke="#087F2E"
                strokeWidth="1.8"
                markerEnd="url(#rect-green)"
              />
              <rect x={startX - 100} y={startY + hPx * 0.7 - 11} width="76" height="22" rx="6" fill="#E8FFEE" stroke="#087F2E" strokeWidth="1.2" />
              <text x={startX - 62} y={startY + hPx * 0.7 + 4} textAnchor="middle" className="text-[10px] font-bold fill-[#087F2E]">
                Sisi / Rusuk
              </text>

              {/* Arrow -> Titik Sudut (bottom-right corner) */}
              <line
                x1={startX + wPx + 26}
                y1={startY + hPx + 22}
                x2={startX + wPx + 4}
                y2={startY + hPx + 4}
                stroke="#2599FF"
                strokeWidth="1.7"
                markerEnd="url(#rect-blue)"
              />
              <rect x={startX + wPx + 24} y={startY + hPx + 14} width="72" height="22" rx="6" fill="#EAF5FF" stroke="#2599FF" strokeWidth="1.2" />
              <text x={startX + wPx + 60} y={startY + hPx + 29} textAnchor="middle" className="text-[10px] font-bold fill-[#0D6ECD]">
                Titik Sudut
              </text>

              {/* Arrow -> Diagonal */}
              {showDiagonal && (
                <g>
                  <line
                    x1={startX + wPx + 24}
                    y1={startY - 14}
                    x2={startX + wPx * 0.76}
                    y2={startY + hPx * 0.24}
                    stroke="#D99B00"
                    strokeWidth="1.8"
                    markerEnd="url(#rect-amber)"
                  />
                  <rect x={startX + wPx + 20} y={startY - 34} width="66" height="22" rx="6" fill="#FFDE59" stroke="#D99B00" strokeWidth="1.2" />
                  <text x={startX + wPx + 53} y={startY - 19} textAnchor="middle" className="text-[10px] font-bold fill-[#2B2100]">
                    Diagonal
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>
        <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs text-[#294836]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-xs bg-[#47FF75] border border-[#087F2E]" /> Sisi/Rusuk Panjang
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-xs bg-[#2599FF]" /> Sisi/Rusuk Lebar
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-xs bg-[#FFDE59] border border-[#D99B00]" /> Diagonal
          </span>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div>
          <div className="flex items-center justify-between text-sm font-bold text-[#0A2616] mb-1.5">
            <label htmlFor="rect-p-slider">Panjang (p)</label>
            <span className="font-mono tabular-nums text-[#087F2E]">{length} cm</span>
          </div>
          <input
            id="rect-p-slider"
            type="range"
            min={3}
            max={20}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="geo-slider w-full"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-sm font-bold text-[#0A2616] mb-1.5">
            <label htmlFor="rect-l-slider">Lebar (l)</label>
            <span className="font-mono tabular-nums text-[#0D6ECD]">{width} cm</span>
          </div>
          <input
            id="rect-l-slider"
            type="range"
            min={2}
            max={15}
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            className="geo-slider w-full"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowDiagonal((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#D99B00] bg-[#FFDE59] px-3.5 py-2 text-xs font-bold text-[#2B2100] hover:bg-[#FFD224] transition-colors cursor-pointer"
          >
            {showDiagonal ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            <span>{showDiagonal ? 'Sembunyikan Diagonal' : 'Tampilkan Diagonal'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowParts((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2599FF] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0D82EB] transition-colors cursor-pointer"
          >
            {showParts ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            <span>{showParts ? 'Sembunyikan Panah Bagian' : 'Tampilkan Panah Bagian'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-3.5">
            <div className="text-xs font-bold text-[#087F2E]">Keliling 2(p + l)</div>
            <div className="mt-1 font-mono text-xl font-bold text-[#0A2616] tabular-nums">{perimeter} cm</div>
          </div>
          <div className="rounded-2xl border border-[#2599FF] bg-[#EAF5FF] p-3.5">
            <div className="text-xs font-bold text-[#0D6ECD]">Luas (p × l)</div>
            <div className="mt-1 font-mono text-xl font-bold text-[#0A2616] tabular-nums">{area} cm²</div>
          </div>
        </div>

        {showDiagonal && (
          <div className="rounded-xl bg-[#FFF6C7] border border-[#FFDE59] px-3.5 py-2.5 text-xs font-semibold text-[#4A3400] tabular-nums">
            Panjang masing-masing diagonal ≈ <strong>{diagonal} cm</strong> (sama panjang).
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   4. Interactive Triangle Visualizer (Pertemuan 2 & Eksplorasi)
============================================================================ */
type TriangleKind = 'sama_sisi' | 'sama_kaki' | 'sembarang' | 'lancip' | 'siku_siku' | 'tumpul';

const TRIANGLE_OPTIONS: { id: TriangleKind; label: string; category: string; desc: string }[] = [
  {
    id: 'sama_sisi',
    label: 'Sama Sisi',
    category: 'Berdasarkan Panjang Sisi',
    desc: 'Ketiga sisinya sama panjang dan ketiga sudutnya masing-masing 60°.',
  },
  {
    id: 'sama_kaki',
    label: 'Sama Kaki',
    category: 'Berdasarkan Panjang Sisi',
    desc: 'Memiliki 2 sisi sama panjang dan 2 sudut di bagian alas sama besar.',
  },
  {
    id: 'sembarang',
    label: 'Sembarang',
    category: 'Berdasarkan Panjang Sisi',
    desc: 'Ketiga sisinya memiliki panjang yang berbeda dan ketiga sudutnya berbeda besar.',
  },
  {
    id: 'lancip',
    label: 'Segitiga Lancip',
    category: 'Berdasarkan Besar Sudut',
    desc: 'Ketiga sudutnya masing-masing berukuran kurang dari 90°.',
  },
  {
    id: 'siku_siku',
    label: 'Segitiga Siku-Siku',
    category: 'Berdasarkan Besar Sudut',
    desc: 'Memiliki tepat satu sudut siku-siku berukuran 90°.',
  },
  {
    id: 'tumpul',
    label: 'Segitiga Tumpul',
    category: 'Berdasarkan Besar Sudut',
    desc: 'Memiliki satu sudut tumpul yang besarnya lebih dari 90° (antara 90° dan 180°).',
  },
];

export const InteractiveTriangleVisualizer: React.FC = () => {
  const [kind, setKind] = useState<TriangleKind>('sama_sisi');
  const [scale, setScale] = useState(10); // base scale cm
  const [showParts, setShowParts] = useState(true);

  const info = TRIANGLE_OPTIONS.find((t) => t.id === kind)!;

  // Compute exact vertex coordinates in 320x240 viewbox + real math dimensions
  let ax = 75,
    ay = 195,
    bx = 245,
    by = 195,
    cx = 160,
    cy = 55;
  let angA = 60,
    angB = 60,
    angC = 60;
  let sAB = scale,
    sBC = scale,
    sAC = scale,
    heightCm = Number(((scale * Math.sqrt(3)) / 2).toFixed(1));

  if (kind === 'sama_sisi') {
    ax = 80;
    ay = 195;
    bx = 240;
    by = 195;
    cx = 160;
    cy = 58;
    angA = 60;
    angB = 60;
    angC = 60;
    sAB = scale;
    sBC = scale;
    sAC = scale;
    heightCm = Number(((scale * Math.sqrt(3)) / 2).toFixed(1));
  } else if (kind === 'sama_kaki') {
    ax = 90;
    ay = 195;
    bx = 230;
    by = 195;
    cx = 160;
    cy = 44;
    angA = 65;
    angB = 65;
    angC = 50;
    sAB = scale;
    heightCm = Number((scale * 1.1).toFixed(1));
    const leg = Number(Math.hypot(scale / 2, heightCm).toFixed(1));
    sAC = leg;
    sBC = leg;
  } else if (kind === 'sembarang') {
    ax = 65;
    ay = 195;
    bx = 255;
    by = 195;
    cx = 130;
    cy = 58;
    angA = 64;
    angB = 41;
    angC = 75;
    sAB = Number((scale * 1.3).toFixed(1));
    sAC = Number((scale * 0.9).toFixed(1));
    sBC = Number((scale * 1.1).toFixed(1));
    heightCm = Number((scale * 0.85).toFixed(1));
  } else if (kind === 'lancip') {
    ax = 72;
    ay = 195;
    bx = 248;
    by = 195;
    cx = 174;
    cy = 54;
    angA = 54;
    angB = 63;
    angC = 63;
    sAB = scale;
    sAC = Number((scale * 0.95).toFixed(1));
    sBC = Number((scale * 0.88).toFixed(1));
    heightCm = Number((scale * 0.82).toFixed(1));
  } else if (kind === 'siku_siku') {
    ax = 96;
    ay = 195;
    bx = 248;
    by = 195;
    cx = 96;
    cy = 62;
    angA = 90;
    angB = 39;
    angC = 51;
    const k = scale / 4;
    sAB = Number((4 * k).toFixed(1));
    heightCm = Number((3 * k).toFixed(1));
    sAC = heightCm;
    sBC = Number((5 * k).toFixed(1));
  } else if (kind === 'tumpul') {
    ax = 65;
    ay = 195;
    bx = 225;
    by = 195;
    cx = 264;
    cy = 76;
    angA = 27;
    angB = 112;
    angC = 41;
    sAB = scale;
    sAC = Number((scale * 1.45).toFixed(1));
    sBC = Number((scale * 0.68).toFixed(1));
    heightCm = Number((scale * 0.62).toFixed(1));
  }

  const perimeter = Number((sAB + sBC + sAC).toFixed(1));
  const area = Number((0.5 * sAB * heightCm).toFixed(1));

  // Scale vertex positions visually based on slider `scale` (4..20) around (160, 130)
  const zoom = 0.44 + ((scale - 4) / 16) * 0.6;
  const anchorX = 160;
  const anchorY = 130;
  ax = anchorX + (ax - anchorX) * zoom;
  ay = anchorY + (ay - anchorY) * zoom;
  bx = anchorX + (bx - anchorX) * zoom;
  by = anchorY + (by - anchorY) * zoom;
  cx = anchorX + (cx - anchorX) * zoom;
  cy = anchorY + (cy - anchorY) * zoom;

  const midACx = (ax + cx) / 2;
  const midACy = (ay + cy) / 2;

  return (
    <div className="space-y-4 rounded-3xl border-2 border-[#47FF75] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {TRIANGLE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setKind(opt.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                kind === opt.id
                  ? 'bg-[#47FF75] border border-[#12B83E] text-[#082912]'
                  : 'bg-[#E8FFEE] text-[#087F2E] hover:bg-[#47FF75]/45'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setShowParts((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#2599FF] bg-white px-3 py-1.5 text-xs font-bold text-[#2599FF] hover:bg-[#EAF5FF] transition-colors cursor-pointer"
        >
          {showParts ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          <span>{showParts ? 'Sembunyikan Panah' : 'Tampilkan Panah'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-2xl bg-white border-2 border-[#EAF5FF] p-4">
          <svg viewBox="0 0 340 245" className="w-full max-w-[360px] h-auto" role="img" aria-label={`Visualisasi ${info.label}`}>
            <DiagramArrowDefs prefix="tri" />
            <polygon
              points={`${ax},${ay} ${bx},${by} ${cx},${cy}`}
              fill="#FFDE59"
              fillOpacity="0.65"
              stroke="#087F2E"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Height dashed line */}
            <line x1={cx} y1={cy} x2={cx} y2={ay} stroke="#2599FF" strokeWidth="1.8" strokeDasharray="4 4" />
            {kind === 'siku_siku' && (
              <rect x={ax} y={ay - 12} width="12" height="12" fill="#EAF5FF" stroke="#2599FF" strokeWidth="1.8" />
            )}

            {/* Vertices */}
            <circle cx={ax} cy={ay} r="4.5" fill="#2599FF" />
            <circle cx={bx} cy={by} r="4.5" fill="#2599FF" />
            <circle cx={cx} cy={cy} r="4.5" fill="#2599FF" />

            {/* Vertex & angle labels */}
            <text x={ax - 6} y={ay + 18} textAnchor="end" className="text-xs font-bold fill-[#0A2616]">
              A ({angA}°)
            </text>
            <text x={bx + 6} y={by + 18} textAnchor="start" className="text-xs font-bold fill-[#0A2616]">
              B ({angB}°)
            </text>
            <text x={cx} y={cy - 12} textAnchor="middle" className="text-xs font-bold fill-[#0A2616]">
              C ({angC}°)
            </text>
            <text x={(ax + bx) / 2} y={ay + 18} textAnchor="middle" className="text-[11px] font-bold fill-[#087F2E]">
              {sAB} cm
            </text>

            {/* Annotated Arrows */}
            {showParts && (
              <g>
                {/* Sisi / Rusuk pointing to AC */}
                <line
                  x1={Math.max(55, midACx - 42)}
                  y1={midACy - 12}
                  x2={midACx - 3}
                  y2={midACy}
                  stroke="#087F2E"
                  strokeWidth="1.8"
                  markerEnd="url(#tri-green)"
                />
                <rect x={Math.max(4, midACx - 118)} y={midACy - 24} width="76" height="22" rx="6" fill="#E8FFEE" stroke="#087F2E" strokeWidth="1.2" />
                <text x={Math.max(42, midACx - 80)} y={midACy - 9} textAnchor="middle" className="text-[10px] font-bold fill-[#087F2E]">
                  Sisi / Rusuk
                </text>

                {/* Titik Sudut pointing to vertex C */}
                <line
                  x1={Math.min(255, cx + 44)}
                  y1={cy + 8}
                  x2={cx + 7}
                  y2={cy + 1}
                  stroke="#2599FF"
                  strokeWidth="1.7"
                  markerEnd="url(#tri-blue)"
                />
                <rect x={Math.min(262, cx + 44)} y={cy - 4} width="72" height="22" rx="6" fill="#EAF5FF" stroke="#2599FF" strokeWidth="1.2" />
                <text x={Math.min(298, cx + 80)} y={cy + 11} textAnchor="middle" className="text-[10px] font-bold fill-[#0D6ECD]">
                  Titik Sudut
                </text>

                {/* Sudut pointing to corner B */}
                <line
                  x1={Math.min(278, bx + 26)}
                  y1={by - 28}
                  x2={bx - 8}
                  y2={by - 6}
                  stroke="#2599FF"
                  strokeWidth="1.7"
                  markerEnd="url(#tri-blue)"
                />
                <rect x={Math.min(278, bx + 24)} y={by - 44} width="54" height="22" rx="6" fill="#EAF5FF" stroke="#2599FF" strokeWidth="1.2" />
                <text x={Math.min(305, bx + 51)} y={by - 29} textAnchor="middle" className="text-[10px] font-bold fill-[#0D6ECD]">
                  Sudut
                </text>
              </g>
            )}
          </svg>
          <div className="mt-2 text-xs font-bold text-[#087F2E] tabular-nums text-center">
            Jumlah sudut: {angA}° + {angB}° + {angC}° = {angA + angB + angC}° · Segitiga memiliki 3 sisi/rusuk, 3 sudut, & 0 diagonal
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#2599FF] bg-[#EAF5FF] p-4">
            <div className="text-xs font-bold text-[#0D6ECD]">{info.category}</div>
            <h4 className="font-display text-lg font-bold text-[#0A2616]">{info.label}</h4>
            <p className="mt-1 text-sm text-[#1F3B2B]">{info.desc}</p>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm font-bold text-[#0A2616] mb-1.5">
              <label htmlFor="tri-scale-slider">Skala Panjang Alas (AB)</label>
              <span className="font-mono tabular-nums text-[#087F2E]">{sAB} cm</span>
            </div>
            <input
              id="tri-scale-slider"
              type="range"
              min={4}
              max={20}
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              className="geo-slider w-full"
            />
          </div>

          <div className="text-xs text-[#294836] grid grid-cols-3 gap-2 text-center bg-white rounded-xl border-2 border-[#47FF75] p-2.5 tabular-nums">
            <div>
              <span className="block text-[11px] text-[#426352]">Sisi AB</span>
              <strong>{sAB} cm</strong>
            </div>
            <div>
              <span className="block text-[11px] text-[#426352]">Sisi BC</span>
              <strong>{sBC} cm</strong>
            </div>
            <div>
              <span className="block text-[11px] text-[#426352]">Sisi AC</span>
              <strong>{sAC} cm</strong>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-3.5">
              <div className="text-xs font-bold text-[#087F2E]">Keliling (a+b+c)</div>
              <div className="mt-1 font-mono text-lg font-bold text-[#0A2616] tabular-nums">{perimeter} cm</div>
            </div>
            <div className="rounded-2xl border border-[#D99B00] bg-[#FFDE59] p-3.5">
              <div className="text-xs font-bold text-[#4A3400]">Luas (½ × a × t)</div>
              <div className="mt-1 font-mono text-lg font-bold text-[#0A2616] tabular-nums">{area} cm²</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   5. Interactive Polygon Visualizer (Segi Banyak Beraturan & Tidak Beraturan)
============================================================================ */
const POLYGON_DATA: Record<
  number,
  {
    name: string;
    greek: string;
    regularDesc: string;
    irregularDesc: string;
    interiorSum: number;
    eachRegularAngle: number;
  }
> = {
  3: {
    name: 'Segitiga',
    greek: 'Trigon',
    regularDesc: 'Segitiga sama sisi: 3 sisi sama panjang dan 3 sudut 60°.',
    irregularDesc: 'Segitiga sembarang/sama kaki: panjang sisi atau besar sudut tidak seluruhnya sama.',
    interiorSum: 180,
    eachRegularAngle: 60,
  },
  4: {
    name: 'Segi Empat',
    greek: 'Tetragon',
    regularDesc: 'Persegi: 4 sisi sama panjang dan 4 sudut siku-siku 90°.',
    irregularDesc: 'Contohnya persegi panjang atau trapesium dengan sisi atau sudut berbeda.',
    interiorSum: 360,
    eachRegularAngle: 90,
  },
  5: {
    name: 'Segi Lima',
    greek: 'Pentagon',
    regularDesc: '5 sisi sama panjang, 5 titik sudut masing-masing 108°.',
    irregularDesc: '5 sisi lurus tertutup dengan panjang sisi dan besar sudut yang tidak seragam.',
    interiorSum: 540,
    eachRegularAngle: 108,
  },
  6: {
    name: 'Segi Enam',
    greek: 'Heksagon',
    regularDesc: '6 sisi sama panjang, 6 titik sudut 120°. Sering dijumpai pada pola ubin masjid & sarang lebah.',
    irregularDesc: '6 sisi lurus tertutup dengan ukuran sisi atau sudut yang bervariasi.',
    interiorSum: 720,
    eachRegularAngle: 120,
  },
  8: {
    name: 'Segi Delapan',
    greek: 'Oktagon',
    regularDesc: '8 sisi sama panjang, 8 titik sudut 135°. Sangat populer pada bingkai kubah dan ornamen bintang Islam.',
    irregularDesc: '8 sisi lurus tertutup dengan panjang sisi yang tidak sama seluruhnya.',
    interiorSum: 1080,
    eachRegularAngle: 135,
  },
};

export const InteractivePolygonVisualizer: React.FC = () => {
  const [sides, setSides] = useState<number>(6);
  const [isRegular, setIsRegular] = useState<boolean>(true);
  const [sideLen, setSideLen] = useState<number>(10);
  const [showParts, setShowParts] = useState<boolean>(true);

  const info = POLYGON_DATA[sides];

  // Generate SVG points inside 340x250 viewbox, scaled by sideLen when regular
  const cx = 170;
  const cy = 128;
  const r = isRegular ? 36 + ((sideLen - 2) / 23) * 52 : 74;
  const points: { x: number; y: number }[] = [];

  for (let i = 0; i < sides; i++) {
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
    const radialScale = isRegular ? 1 : i % 2 === 0 ? 1.05 : 0.72;
    const angleOffset = isRegular ? 0 : i % 3 === 1 ? 0.14 : 0;
    points.push({
      x: cx + r * radialScale * Math.cos(angle + angleOffset),
      y: cy + r * radialScale * Math.sin(angle + angleOffset),
    });
  }

  const pointsAttr = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const sideMidX = (points[sides - 1].x + points[0].x) / 2;
  const sideMidY = (points[sides - 1].y + points[0].y) / 2;
  const diagStart = points[0];
  const diagEnd = sides >= 4 ? points[2] : null;
  const diagMidX = diagEnd ? (diagStart.x + diagEnd.x) / 2 : 0;
  const diagMidY = diagEnd ? (diagStart.y + diagEnd.y) / 2 : 0;

  return (
    <div className="space-y-4 rounded-3xl border-2 border-[#2599FF] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[3, 4, 5, 6, 8].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setSides(n)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                sides === n
                  ? 'bg-[#2599FF] text-white'
                  : 'bg-[#EAF5FF] text-[#0D6ECD] hover:bg-[#2599FF]/20'
              }`}
            >
              {POLYGON_DATA[n].name} ({n})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl bg-[#E8FFEE] border border-[#47FF75] p-1">
            <button
              type="button"
              onClick={() => setIsRegular(true)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                isRegular ? 'bg-[#47FF75] text-[#082912] shadow-xs' : 'text-[#294836]'
              }`}
            >
              Beraturan
            </button>
            <button
              type="button"
              onClick={() => setIsRegular(false)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                !isRegular ? 'bg-[#47FF75] text-[#082912] shadow-xs' : 'text-[#294836]'
              }`}
            >
              Tidak Beraturan
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowParts((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#2599FF] bg-white px-3 py-1.5 text-xs font-bold text-[#2599FF] hover:bg-[#EAF5FF] transition-colors cursor-pointer"
          >
            {showParts ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{showParts ? 'Sembunyikan Panah' : 'Tampilkan Panah'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 flex flex-col items-center justify-center rounded-2xl bg-white border-2 border-[#EAF5FF] p-4">
          <svg viewBox="0 0 340 250" className="w-full max-w-[340px] h-auto" role="img" aria-label={`Visualisasi ${info.name}`}>
            <DiagramArrowDefs prefix="poly" />
            <polygon
              points={pointsAttr}
              fill={isRegular ? '#E8FFEE' : '#FFF6C7'}
              stroke="#087F2E"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {showParts && diagEnd && (
              <line
                x1={diagStart.x}
                y1={diagStart.y}
                x2={diagEnd.x}
                y2={diagEnd.y}
                stroke="#D99B00"
                strokeWidth="2.4"
                strokeDasharray="5 4"
              />
            )}
            {points.map((p, idx) => (
              <circle key={idx} cx={p.x} cy={p.y} r="4.5" fill="#2599FF" />
            ))}
            {isRegular && (
              <text x={cx} y={cy + 4} textAnchor="middle" className="text-xs font-bold fill-[#087F2E]">
                s = {sideLen} cm
              </text>
            )}

            {showParts && (
              <g>
                {/* Sisi / Rusuk pointing to left-top edge */}
                <line
                  x1={sideMidX - 34}
                  y1={sideMidY - 12}
                  x2={sideMidX - 3}
                  y2={sideMidY - 1}
                  stroke="#087F2E"
                  strokeWidth="1.8"
                  markerEnd="url(#poly-green)"
                />
                <rect x={Math.max(4, sideMidX - 110)} y={sideMidY - 26} width="76" height="22" rx="6" fill="#E8FFEE" stroke="#087F2E" strokeWidth="1.2" />
                <text x={Math.max(42, sideMidX - 72)} y={sideMidY - 11} textAnchor="middle" className="text-[10px] font-bold fill-[#087F2E]">
                  Sisi / Rusuk
                </text>

                {/* Titik Sudut / Sudut pointing to top vertex */}
                <line
                  x1={points[0].x + 38}
                  y1={points[0].y - 20}
                  x2={points[0].x + 6}
                  y2={points[0].y - 3}
                  stroke="#2599FF"
                  strokeWidth="1.7"
                  markerEnd="url(#poly-blue)"
                />
                <rect x={points[0].x + 36} y={points[0].y - 34} width="96" height="22" rx="6" fill="#EAF5FF" stroke="#2599FF" strokeWidth="1.2" />
                <text x={points[0].x + 84} y={points[0].y - 19} textAnchor="middle" className="text-[10px] font-bold fill-[#0D6ECD]">
                  Sudut & Titik Sudut
                </text>

                {/* Diagonal when sides >= 4 */}
                {diagEnd && (
                  <g>
                    <line
                      x1={258}
                      y1={196}
                      x2={diagMidX + 4}
                      y2={diagMidY + 4}
                      stroke="#D99B00"
                      strokeWidth="1.8"
                      markerEnd="url(#poly-amber)"
                    />
                    <rect x={252} y={196} width="66" height="22" rx="6" fill="#FFDE59" stroke="#D99B00" strokeWidth="1.2" />
                    <text x={285} y={211} textAnchor="middle" className="text-[10px] font-bold fill-[#2B2100]">
                      Diagonal
                    </text>
                  </g>
                )}
              </g>
            )}
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div>
            <div className="text-xs font-bold text-[#087F2E]">
              {isRegular ? 'Segi Banyak Beraturan' : 'Segi Banyak Tidak Beraturan'} · {info.greek}
            </div>
            <h4 className="font-display text-xl font-bold text-[#0A2616]">
              {info.name} {isRegular ? 'Beraturan' : 'Tidak Beraturan'}
            </h4>
            <p className="mt-1 text-sm text-[#294836]">
              {isRegular ? info.regularDesc : info.irregularDesc}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-3">
              <div className="text-[11px] font-bold text-[#087F2E]">Jumlah Sisi</div>
              <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">{sides}</div>
            </div>
            <div className="rounded-2xl border border-[#2599FF] bg-[#EAF5FF] p-3">
              <div className="text-[11px] font-bold text-[#0D6ECD]">Titik Sudut</div>
              <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">{sides}</div>
            </div>
            <div className="rounded-2xl border border-[#D99B00] bg-[#FFDE59] p-3">
              <div className="text-[11px] font-bold text-[#4A3400]">
                {isRegular ? 'Tiap Sudut' : 'Total Sudut'}
              </div>
              <div className="font-mono text-lg font-bold text-[#0A2616] tabular-nums">
                {isRegular ? `${info.eachRegularAngle}°` : `${info.interiorSum}°`}
              </div>
            </div>
          </div>

          {isRegular && (
            <div className="rounded-2xl border-2 border-[#47FF75] bg-white p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#0A2616]">
                <label htmlFor="poly-side-slider">Panjang Setiap Sisi</label>
                <span className="font-mono text-[#087F2E] tabular-nums">{sideLen} cm</span>
              </div>
              <input
                id="poly-side-slider"
                type="range"
                min={2}
                max={25}
                value={sideLen}
                onChange={(e) => setSideLen(Number(e.target.value))}
                className="geo-slider w-full"
              />
              <div className="text-xs text-[#294836] pt-1 tabular-nums">
                Keliling ({sides} × {sideLen} cm) = <strong className="text-[#087F2E]">{sides * sideLen} cm</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   6. Interactive Protractor / Busur Sudut (Pertemuan 2)
============================================================================ */
export const InteractiveProtractorVisualizer: React.FC = () => {
  const [angle, setAngle] = useState<number>(60);

  const getCategory = (deg: number) => {
    if (deg < 90) {
      return {
        name: 'Sudut Lancip',
        range: '0° < sudut < 90°',
        color: 'bg-[#E8FFEE] text-[#082912] border-[#47FF75]',
        connection: 'Ditemukan pada sudut-sudut segitiga sama sisi (60°) dan sudut hasil belahan diagonal persegi (45°).',
      };
    }
    if (deg === 90) {
      return {
        name: 'Sudut Siku-Siku',
        range: 'tepat 90°',
        color: 'bg-[#EAF5FF] text-[#0A2616] border-[#2599FF]',
        connection: 'Merupakan besar keempat sudut pada persegi dan persegi panjang, serta satu sudut pada segitiga siku-siku.',
      };
    }
    if (deg < 180) {
      return {
        name: 'Sudut Tumpul',
        range: '90° < sudut < 180°',
        color: 'bg-[#FFDE59] text-[#2B2100] border-[#D99B00]',
        connection: 'Ditemukan pada segitiga tumpul serta sudut dalam segi lima (108°), segi enam (120°), dan segi delapan (135°).',
      };
    }
    if (deg === 180) {
      return {
        name: 'Sudut Lurus',
        range: 'tepat 180°',
        color: 'bg-[#E8FFEE] text-[#082912] border-[#47FF75]',
        connection: 'Membentuk garis lurus sempurna dan merupakan jumlah ketiga sudut dalam segitiga.',
      };
    }
    return {
      name: 'Sudut Refleks (Pengayaan)',
      range: '180° < sudut < 360°',
      color: 'bg-[#FFDE59] text-[#2B2100] border-[#D99B00]',
      connection: 'Sudut luar yang melengkung melebihi garis lurus, sering dijumpai pada bagian luar lekukan bintang geometri.',
    };
  };

  const cat = getCategory(angle);

  // Protractor center (150, 145), radius 95
  const cx = 150;
  const cy = 145;
  const r = 92;
  const rad = (angle * Math.PI) / 180;
  // Angle starts at 0 deg pointing right (cx + r, cy) and sweeps counter-clockwise
  const ex = cx + r * Math.cos(-rad);
  const ey = cy + r * Math.sin(-rad);
  const arcR = 34;
  const arcX = cx + arcR * Math.cos(-rad);
  const arcY = cy + arcR * Math.sin(-rad);
  const largeArcFlag = angle > 180 ? 1 : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-3xl border-2 border-[#FFDE59] bg-white p-5 sm:p-6">
      <div className="lg:col-span-6 flex flex-col items-center justify-center rounded-2xl bg-white border-2 border-[#FFDE59] p-4">
        <svg viewBox="0 0 300 255" className="w-full max-w-[320px] h-auto" role="img" aria-label={`Busur sudut ${angle} derajat`}>
          {/* Full light protractor circle for 360 support */}
          <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke="#2599FF" strokeWidth="2" />
          {/* Upper half protractor arc tint */}
          <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`} fill="#EAF5FF" opacity="0.65" />

          {/* Degree tick marks every 15 deg */}
          {Array.from({ length: 24 }).map((_, i) => {
            const deg = i * 15;
            const tr = (deg * Math.PI) / 180;
            const x1 = cx + (r - 6) * Math.cos(-tr);
            const y1 = cy + (r - 6) * Math.sin(-tr);
            const x2 = cx + r * Math.cos(-tr);
            const y2 = cy + r * Math.sin(-tr);
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2599FF" strokeWidth="1.2" opacity="0.6" />;
          })}

          {/* Key angle labels */}
          <text x={cx + r + 8} y={cy + 4} className="text-[10px] font-bold fill-[#294836]">0°</text>
          <text x={cx - 8} y={cy - r - 6} className="text-[10px] font-bold fill-[#294836]">90°</text>
          <text x={cx - r - 24} y={cy + 4} className="text-[10px] font-bold fill-[#294836]">180°</text>
          <text x={cx - 12} y={cy + r + 14} className="text-[10px] font-bold fill-[#294836]">270°</text>

          {/* Angle sector fill */}
          <path
            d={`M ${cx} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArcFlag} 0 ${arcX} ${arcY} Z`}
            fill="#FFDE59"
            opacity="0.9"
          />

          {/* Base ray (0 deg) */}
          <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke="#087F2E" strokeWidth="3" strokeLinecap="round" />
          {/* Rotating ray */}
          <line x1={cx} y1={cy} x2={ex} y2={ey} stroke="#2599FF" strokeWidth="3" strokeLinecap="round" />

          {angle === 90 && (
            <rect x={cx} y={cy - 14} width="14" height="14" fill="none" stroke="#087F2E" strokeWidth="2" />
          )}

          <circle cx={cx} cy={cy} r="5" fill="#0A2616" />
        </svg>
      </div>

      <div className="lg:col-span-6 space-y-4">
        <div className={`rounded-2xl border-2 p-4 ${cat.color}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide">{cat.range}</span>
            <span className="font-mono text-2xl font-bold tabular-nums">{angle}°</span>
          </div>
          <h4 className="mt-1 font-display text-xl font-bold">{cat.name}</h4>
          <p className="mt-1.5 text-sm leading-relaxed">{cat.connection}</p>
        </div>

        <div>
          <div className="flex items-center justify-between text-sm font-bold text-[#0A2616] mb-1.5">
            <label htmlFor="angle-slider">Geser Besar Sudut</label>
            <span className="font-mono tabular-nums text-[#087F2E]">{angle}°</span>
          </div>
          <input
            id="angle-slider"
            type="range"
            min={5}
            max={355}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="geo-slider w-full"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Lancip (45°)', val: 45 },
            { label: 'Siku-siku (90°)', val: 90 },
            { label: 'Tumpul (135°)', val: 135 },
            { label: 'Lurus (180°)', val: 180 },
            { label: 'Refleks (240°)', val: 240 },
          ].map((preset) => (
            <button
              key={preset.val}
              type="button"
              onClick={() => setAngle(preset.val)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                angle === preset.val
                  ? 'bg-[#47FF75] border border-[#12B83E] text-[#082912]'
                  : 'bg-[#E8FFEE] text-[#087F2E] hover:bg-[#47FF75]/50'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   7. Quiz Diagrams SVG
============================================================================ */
export const QuizDiagramSvg: React.FC<{ diagram: string }> = ({ diagram }) => {
  if (diagram === 'mosque_window') {
    return (
      <svg viewBox="0 0 240 180" className="mx-auto w-56 h-auto rounded-2xl bg-white border-2 border-[#47FF75] p-2">
        <rect x="65" y="15" width="110" height="150" rx="4" fill="#EAF5FF" stroke="#087F2E" strokeWidth="3" />
        <rect x="80" y="32" width="35" height="35" fill="#FFFFFF" stroke="#2599FF" strokeWidth="2" />
        <rect x="125" y="32" width="35" height="35" fill="#FFFFFF" stroke="#2599FF" strokeWidth="2" />
        <rect x="80" y="77" width="35" height="35" fill="#FFFFFF" stroke="#2599FF" strokeWidth="2" />
        <rect x="125" y="77" width="35" height="35" fill="#FFFFFF" stroke="#2599FF" strokeWidth="2" />
        <text x="120" y="146" textAnchor="middle" className="text-[10px] font-bold fill-[#0A2616]">100 cm × 160 cm</text>
      </svg>
    );
  }
  if (diagram === 'square_tile') {
    return (
      <svg viewBox="0 0 240 150" className="mx-auto w-56 h-auto rounded-2xl bg-white border-2 border-[#47FF75] p-2">
        <rect x="55" y="25" width="130" height="90" fill="#E8FFEE" stroke="#087F2E" strokeWidth="3" />
        <text x="120" y="74" textAnchor="middle" className="text-sm font-arabic font-bold fill-[#087F2E]">بِسْمِ اللّٰهِ</text>
        <text x="120" y="18" textAnchor="middle" className="text-[11px] font-bold fill-[#0A2616]">p = 3 m</text>
        <text x="192" y="74" className="text-[11px] font-bold fill-[#0A2616]">l = 2 m</text>
      </svg>
    );
  }
  if (diagram === 'triangle_equilateral') {
    return (
      <svg viewBox="0 0 220 150" className="mx-auto w-52 h-auto rounded-2xl bg-white border-2 border-[#47FF75] p-2">
        <polygon points="110,20 45,125 175,125" fill="#FFDE59" fillOpacity="0.7" stroke="#087F2E" strokeWidth="3" />
        <text x="64" y="72" className="text-[11px] font-bold fill-[#0A2616]">18 cm</text>
        <text x="140" y="72" className="text-[11px] font-bold fill-[#0A2616]">18 cm</text>
        <text x="110" y="142" textAnchor="middle" className="text-[11px] font-bold fill-[#0A2616]">18 cm</text>
      </svg>
    );
  }
  if (diagram === 'triangle_right') {
    return (
      <svg viewBox="0 0 220 150" className="mx-auto w-52 h-auto rounded-2xl bg-white border-2 border-[#2599FF] p-2">
        <polygon points="55,25 55,125 175,125" fill="#EAF5FF" stroke="#2599FF" strokeWidth="3" />
        <rect x="55" y="113" width="12" height="12" fill="none" stroke="#087F2E" strokeWidth="2" />
        <text x="72" y="112" className="text-[10px] font-bold fill-[#087F2E]">90°</text>
        <text x="64" y="48" className="text-[10px] font-bold fill-[#0A2616]">40°</text>
        <text x="135" y="120" className="text-[10px] font-bold fill-[#0A2616]">50°</text>
      </svg>
    );
  }
  if (diagram === 'hexagon_ornament') {
    return (
      <svg viewBox="0 0 220 160" className="mx-auto w-52 h-auto rounded-2xl bg-white border-2 border-[#47FF75] p-2">
        <polygon points="110,20 162,50 162,110 110,140 58,110 58,50" fill="#E8FFEE" stroke="#087F2E" strokeWidth="3" />
        <polygon points="110,42 143,61 143,99 110,118 77,99 77,61" fill="#FFDE59" stroke="#087F2E" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 160" className="mx-auto w-52 h-auto rounded-2xl bg-white border-2 border-[#FFDE59] p-2">
      <polygon
        points="110,18 148,32 164,70 148,108 110,124 72,108 56,70 72,32"
        fill="#FFDE59"
        fillOpacity="0.65"
        stroke="#087F2E"
        strokeWidth="3"
      />
      <text x="110" y="146" textAnchor="middle" className="text-[11px] font-bold fill-[#0A2616]">8 sisi × 15 cm</text>
    </svg>
  );
};
