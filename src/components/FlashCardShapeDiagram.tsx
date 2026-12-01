import React from 'react';
import { FlashCardShapeType } from '../data/flashcards';

interface Props {
  shapeType: FlashCardShapeType;
}

export const FlashCardShapeDiagram: React.FC<Props> = ({ shapeType }) => {
  return (
    <svg viewBox="0 0 140 100" className="h-24 w-32 mx-auto" aria-hidden="true">
      {(shapeType === 'persegi' ||
        shapeType === 'keliling_persegi' ||
        shapeType === 'luas_persegi' ||
        shapeType === 'cari_sisi_persegi') && (
        <g>
          <rect
            x="38"
            y="16"
            width="64"
            height="64"
            fill={shapeType === 'luas_persegi' ? '#47FF75' : '#E8FFEE'}
            fillOpacity={shapeType === 'luas_persegi' ? 0.5 : 1}
            stroke={shapeType === 'keliling_persegi' ? '#2599FF' : '#087F2E'}
            strokeWidth={shapeType === 'keliling_persegi' ? 4 : 2.8}
          />
          <rect x="38" y="16" width="10" height="10" fill="none" stroke="#2599FF" strokeWidth="1.8" />
          <text x="70" y="12" textAnchor="middle" className="text-[10px] font-bold fill-[#087F2E]">
            s
          </text>
          <text x="109" y="51" className="text-[10px] font-bold fill-[#087F2E]">
            s
          </text>
          {shapeType === 'luas_persegi' && (
            <text x="70" y="52" textAnchor="middle" className="text-[10px] font-bold fill-[#0A2616]">
              L = s²
            </text>
          )}
          {shapeType === 'cari_sisi_persegi' && (
            <text x="70" y="52" textAnchor="middle" className="text-[10px] font-bold fill-[#0D6ECD]">
              s = ?
            </text>
          )}
        </g>
      )}

      {(shapeType === 'persegi_panjang' ||
        shapeType === 'keliling_persegipanjang' ||
        shapeType === 'luas_persegipanjang' ||
        shapeType === 'cari_lebar_pp') && (
        <g>
          <rect
            x="20"
            y="24"
            width="96"
            height="52"
            fill={shapeType === 'luas_persegipanjang' ? '#2599FF' : '#EAF5FF'}
            fillOpacity={shapeType === 'luas_persegipanjang' ? 0.25 : 1}
            stroke={shapeType === 'keliling_persegipanjang' ? '#12B83E' : '#0D6ECD'}
            strokeWidth={shapeType === 'keliling_persegipanjang' ? 4 : 2.8}
          />
          <rect x="20" y="24" width="10" height="10" fill="none" stroke="#12B83E" strokeWidth="1.8" />
          <text x="68" y="18" textAnchor="middle" className="text-[10px] font-bold fill-[#0D6ECD]">
            p
          </text>
          <text x="124" y="53" className="text-[10px] font-bold fill-[#087F2E]">
            {shapeType === 'cari_lebar_pp' ? 'l = ?' : 'l'}
          </text>
          {shapeType === 'luas_persegipanjang' && (
            <text x="68" y="54" textAnchor="middle" className="text-[10px] font-bold fill-[#0A2616]">
              L = p × l
            </text>
          )}
        </g>
      )}

      {shapeType === 'diagonal' && (
        <g>
          <rect x="26" y="18" width="88" height="62" fill="#FFF6C7" stroke="#D99B00" strokeWidth="2.4" />
          <line x1="26" y1="18" x2="114" y2="80" stroke="#2599FF" strokeWidth="2.6" />
          <line x1="114" y1="18" x2="26" y2="80" stroke="#2599FF" strokeWidth="2.6" />
          <text x="70" y="13" textAnchor="middle" className="text-[10px] font-bold fill-[#0D6ECD]">
            2 Diagonal (d)
          </text>
        </g>
      )}

      {shapeType === 'sisi_sudut' && (
        <g>
          <rect x="38" y="18" width="64" height="62" fill="#E8FFEE" stroke="#087F2E" strokeWidth="2.6" />
          <circle cx="38" cy="18" r="5" fill="#FFDE59" stroke="#0A2616" strokeWidth="1.5" />
          <circle cx="102" cy="18" r="5" fill="#FFDE59" stroke="#0A2616" strokeWidth="1.5" />
          <circle cx="102" cy="80" r="5" fill="#FFDE59" stroke="#0A2616" strokeWidth="1.5" />
          <circle cx="38" cy="80" r="5" fill="#FFDE59" stroke="#0A2616" strokeWidth="1.5" />
          <text x="70" y="52" textAnchor="middle" className="text-[10px] font-bold fill-[#087F2E]">
            360°
          </text>
        </g>
      )}

      {shapeType === 'segitiga_samasisi' && (
        <g>
          <polygon points="70,12 30,82 110,82" fill="#FFF6C7" stroke="#D99B00" strokeWidth="2.8" />
          <text x="70" y="64" textAnchor="middle" className="text-[10px] font-bold fill-[#6E4E00]">
            60°
          </text>
        </g>
      )}

      {shapeType === 'segitiga_samakaki' && (
        <g>
          <polygon points="70,10 38,82 102,82" fill="#EAF5FF" stroke="#2599FF" strokeWidth="2.8" />
          <line x1="49" y1="45" x2="57" y2="49" stroke="#087F2E" strokeWidth="2" />
          <line x1="91" y1="45" x2="83" y2="49" stroke="#087F2E" strokeWidth="2" />
        </g>
      )}

      {shapeType === 'segitiga_sembarang' && (
        <g>
          <polygon points="44,14 22,82 118,76" fill="#E8FFEE" stroke="#087F2E" strokeWidth="2.8" />
          <text x="27" y="46" className="text-[10px] font-bold fill-[#087F2E]">a</text>
          <text x="70" y="92" className="text-[10px] font-bold fill-[#0D6ECD]">b</text>
          <text x="86" y="44" className="text-[10px] font-bold fill-[#6E4E00]">c</text>
        </g>
      )}

      {shapeType === 'segitiga_siku' && (
        <g>
          <polygon points="34,14 34,82 106,82" fill="#E8FFEE" stroke="#087F2E" strokeWidth="2.8" />
          <rect x="34" y="70" width="12" height="12" fill="none" stroke="#2599FF" strokeWidth="2" />
          <text x="56" y="76" className="text-[10px] font-bold fill-[#0D6ECD]">90°</text>
        </g>
      )}

      {shapeType === 'segitiga_lancip_tumpul' && (
        <g>
          <polygon points="44,18 14,80 68,80" fill="#EAF5FF" stroke="#2599FF" strokeWidth="2.3" />
          <polygon points="76,34 68,80 128,80" fill="#FFF6C7" stroke="#D99B00" strokeWidth="2.3" />
        </g>
      )}

      {shapeType === 'jumlah_sudut_segitiga' && (
        <g>
          <polygon points="70,12 24,82 116,82" fill="#EAF5FF" stroke="#2599FF" strokeWidth="2.8" />
          <text x="70" y="64" textAnchor="middle" className="text-xs font-bold fill-[#0D6ECD]">
            180°
          </text>
        </g>
      )}

      {shapeType === 'keliling_luas_segitiga' && (
        <g>
          <polygon points="70,14 24,82 116,82" fill="#E8FFEE" stroke="#087F2E" strokeWidth="2.6" />
          <line x1="70" y1="14" x2="70" y2="82" stroke="#2599FF" strokeWidth="2" strokeDasharray="4 3" />
          <text x="76" y="54" className="text-[10px] font-bold fill-[#0D6ECD]">t</text>
          <text x="70" y="95" textAnchor="middle" className="text-[10px] font-bold fill-[#087F2E]">alas (a)</text>
        </g>
      )}

      {shapeType === 'segi_lima' && (
        <polygon points="70,10 108,38 94,84 46,84 32,38" fill="#47FF75" fillOpacity="0.6" stroke="#087F2E" strokeWidth="2.8" />
      )}

      {shapeType === 'segi_enam' && (
        <polygon points="70,10 106,30 106,70 70,90 34,70 34,30" fill="#FFDE59" stroke="#6E4E00" strokeWidth="2.8" />
      )}

      {shapeType === 'segi_delapan' && (
        <polygon
          points="70,10 96,20 107,48 96,76 70,86 44,76 33,48 44,20"
          fill="#2599FF"
          fillOpacity="0.3"
          stroke="#0D6ECD"
          strokeWidth="2.8"
        />
      )}
    </svg>
  );
};
