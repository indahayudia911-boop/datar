import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import { IslamicCalcIcon } from '../components/IslamicIcons';

type CalcShape = 'persegi' | 'persegi_panjang' | 'segitiga' | 'segi_banyak';

interface CalcOutput {
  perimeterLabel?: string;
  perimeterValue?: number;
  areaLabel?: string;
  areaValue?: number;
  unit: string;
  formulas: string[];
  steps: string[];
}

export const CalculatorPage: React.FC = () => {
  const [shape, setShape] = useState<CalcShape>('persegi');
  const [unit, setUnit] = useState<'cm' | 'm'>('cm');

  // Inputs
  const [sisi, setSisi] = useState('10');
  const [panjang, setPanjang] = useState('12');
  const [lebar, setLebar] = useState('8');

  const [alas, setAlas] = useState('10');
  const [tinggi, setTinggi] = useState('8');
  const [triA, setTriA] = useState('6');
  const [triB, setTriB] = useState('8');
  const [triC, setTriC] = useState('10');

  const [polyN, setPolyN] = useState('6');
  const [polyS, setPolyS] = useState('15');

  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CalcOutput | null>(null);

  const handleShapeChange = (next: CalcShape) => {
    setShape(next);
    setError(null);
    setResult(null);
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (shape === 'persegi') {
      const s = Number(sisi);
      if (!Number.isFinite(s) || s <= 0) {
        setError('Masukkan panjang sisi berupa bilangan positif lebih dari 0.');
        setResult(null);
        return;
      }
      const k = Number((4 * s).toFixed(2));
      const l = Number((s * s).toFixed(2));
      setResult({
        perimeterLabel: 'Keliling Persegi',
        perimeterValue: k,
        areaLabel: 'Luas Persegi',
        areaValue: l,
        unit,
        formulas: ['K = 4 × s', 'L = s × s'],
        steps: [
          `Diketahui panjang sisi (s) = ${s} ${unit}`,
          `Keliling = 4 × ${s} = ${k} ${unit}`,
          `Luas = ${s} × ${s} = ${l} ${unit}²`,
        ],
      });
      return;
    }

    if (shape === 'persegi_panjang') {
      const p = Number(panjang);
      const l = Number(lebar);
      if (!Number.isFinite(p) || p <= 0 || !Number.isFinite(l) || l <= 0) {
        setError('Masukkan nilai panjang dan lebar berupa bilangan positif lebih dari 0.');
        setResult(null);
        return;
      }
      const k = Number((2 * (p + l)).toFixed(2));
      const area = Number((p * l).toFixed(2));
      setResult({
        perimeterLabel: 'Keliling Persegi Panjang',
        perimeterValue: k,
        areaLabel: 'Luas Persegi Panjang',
        areaValue: area,
        unit,
        formulas: ['K = 2 × (p + l)', 'L = p × l'],
        steps: [
          `Diketahui panjang (p) = ${p} ${unit} dan lebar (l) = ${l} ${unit}`,
          `Keliling = 2 × (${p} + ${l}) = 2 × ${Number((p + l).toFixed(2))} = ${k} ${unit}`,
          `Luas = ${p} × ${l} = ${area} ${unit}²`,
        ],
      });
      return;
    }

    if (shape === 'segitiga') {
      const a = Number(alas);
      const t = Number(tinggi);
      const s1 = Number(triA);
      const s2 = Number(triB);
      const s3 = Number(triC);

      if (
        !Number.isFinite(a) ||
        a <= 0 ||
        !Number.isFinite(t) ||
        t <= 0 ||
        !Number.isFinite(s1) ||
        s1 <= 0 ||
        !Number.isFinite(s2) ||
        s2 <= 0 ||
        !Number.isFinite(s3) ||
        s3 <= 0
      ) {
        setError('Semua ukuran alas, tinggi, dan ketiga sisi segitiga harus berupa bilangan positif > 0.');
        setResult(null);
        return;
      }

      if (s1 + s2 <= s3 || s1 + s3 <= s2 || s2 + s3 <= s1) {
        setError(
          'Syarat segitiga belum terpenuhi: jumlah dua sisi mana pun harus lebih besar dari panjang sisi ketiganya (ketidaksamaan segitiga).'
        );
        setResult(null);
        return;
      }

      const k = Number((s1 + s2 + s3).toFixed(2));
      const area = Number((0.5 * a * t).toFixed(2));
      setResult({
        perimeterLabel: 'Keliling Segitiga',
        perimeterValue: k,
        areaLabel: 'Luas Segitiga',
        areaValue: area,
        unit,
        formulas: ['K = sisi 1 + sisi 2 + sisi 3', 'L = ½ × alas × tinggi'],
        steps: [
          `Diketahui ketiga sisi = ${s1} ${unit}, ${s2} ${unit}, ${s3} ${unit}`,
          `Keliling = ${s1} + ${s2} + ${s3} = ${k} ${unit}`,
          `Diketahui alas (a) = ${a} ${unit} dan tinggi (t) = ${t} ${unit}`,
          `Luas = ½ × ${a} × ${t} = ${area} ${unit}²`,
        ],
      });
      return;
    }

    // Segi banyak beraturan
    const n = Number(polyN);
    const s = Number(polyS);
    if (!Number.isInteger(n) || n < 3 || n > 20) {
      setError('Jumlah sisi segi banyak (n) harus bilangan bulat minimal 3 dan maksimal 20.');
      setResult(null);
      return;
    }
    if (!Number.isFinite(s) || s <= 0) {
      setError('Panjang sisi segi banyak (s) harus lebih dari 0.');
      setResult(null);
      return;
    }
    const k = Number((n * s).toFixed(2));
    setResult({
      perimeterLabel: `Keliling Segi-${n} Beraturan`,
      perimeterValue: k,
      unit,
      formulas: ['K = n × s'],
      steps: [
        `Diketahui banyak sisi (n) = ${n} dan panjang tiap sisi (s) = ${s} ${unit}`,
        `Keliling = ${n} × ${s} = ${k} ${unit}`,
        `Besar tiap sudut dalam = ((${n} − 2) × 180°) ÷ ${n} = ${(((n - 2) * 180) / n).toFixed(1)}°`,
      ],
    });
  };

  const handleReset = () => {
    setError(null);
    setResult(null);
  };

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF5FF] text-[#0D6ECD]">
              <IslamicCalcIcon className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D6ECD]">
                Alat Bantu Hitung Langkah Demi Langkah
              </span>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
                Kalkulator Geometri Interaktif
              </h1>
              <p className="mt-1 text-sm text-[#294836]">
                Pilih bangun datar, masukkan ukuran yang diketahui, lalu periksa rumus dan langkah penyelesaiannya.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 rounded-xl bg-[#E8FFEE] border border-[#47FF75] p-1 self-start">
            {(['cm', 'm'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  unit === u ? 'bg-[#47FF75] text-[#082912] shadow-xs' : 'text-[#087F2E]'
                }`}
              >
                Satuan: {u}
              </button>
            ))}
          </div>
        </div>

        {/* Shape Selector */}
        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              { id: 'persegi', label: 'Persegi' },
              { id: 'persegi_panjang', label: 'Persegi Panjang' },
              { id: 'segitiga', label: 'Segitiga' },
              { id: 'segi_banyak', label: 'Segi Banyak Beraturan' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleShapeChange(tab.id)}
              className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                shape === tab.id
                  ? 'bg-[#47FF75] border border-[#12B83E] text-[#082912]'
                  : 'bg-white border border-[#2599FF] text-[#0D6ECD] hover:bg-[#EAF5FF]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Input */}
        <form
          onSubmit={handleCalculate}
          className="lg:col-span-6 rounded-3xl border-2 border-[#47FF75] bg-white p-6 space-y-5"
        >
          <h2 className="font-display text-lg font-bold text-[#0A2616]">
            Masukkan Ukuran {shape === 'persegi' ? 'Persegi' : shape === 'persegi_panjang' ? 'Persegi Panjang' : shape === 'segitiga' ? 'Segitiga' : 'Segi Banyak Beraturan'}
          </h2>

          {shape === 'persegi' && (
            <div>
              <label htmlFor="calc-sisi" className="block text-sm font-bold text-[#0A2616] mb-1.5">
                Panjang Sisi (s) dalam {unit}
              </label>
              <input
                id="calc-sisi"
                type="number"
                step="any"
                value={sisi}
                onChange={(e) => setSisi(e.target.value)}
                className="w-full rounded-xl border border-[#2599FF] bg-white px-4 py-3 font-mono text-base text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
                placeholder="Contoh: 10"
              />
            </div>
          )}

          {shape === 'persegi_panjang' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="calc-p" className="block text-sm font-bold text-[#0A2616] mb-1.5">
                  Panjang (p) dalam {unit}
                </label>
                <input
                  id="calc-p"
                  type="number"
                  step="any"
                  value={panjang}
                  onChange={(e) => setPanjang(e.target.value)}
                  className="w-full rounded-xl border border-[#2599FF] bg-white px-4 py-3 font-mono text-base text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="calc-l" className="block text-sm font-bold text-[#0A2616] mb-1.5">
                  Lebar (l) dalam {unit}
                </label>
                <input
                  id="calc-l"
                  type="number"
                  step="any"
                  value={lebar}
                  onChange={(e) => setLebar(e.target.value)}
                  className="w-full rounded-xl border border-[#2599FF] bg-white px-4 py-3 font-mono text-base text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
                />
              </div>
            </div>
          )}

          {shape === 'segitiga' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="calc-alas" className="block text-xs font-bold text-[#0A2616] mb-1">
                    Alas (untuk Luas) ({unit})
                  </label>
                  <input
                    id="calc-alas"
                    type="number"
                    step="any"
                    value={alas}
                    onChange={(e) => setAlas(e.target.value)}
                    className="w-full rounded-xl border border-[#47FF75] bg-white px-3.5 py-2.5 font-mono text-sm text-[#0A2616] focus:border-[#087F2E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="calc-tinggi" className="block text-xs font-bold text-[#0A2616] mb-1">
                    Tinggi (untuk Luas) ({unit})
                  </label>
                  <input
                    id="calc-tinggi"
                    type="number"
                    step="any"
                    value={tinggi}
                    onChange={(e) => setTinggi(e.target.value)}
                    className="w-full rounded-xl border border-[#47FF75] bg-white px-3.5 py-2.5 font-mono text-sm text-[#0A2616] focus:border-[#087F2E] focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="calc-s1" className="block text-xs font-bold text-[#0A2616] mb-1">
                    Sisi 1 ({unit})
                  </label>
                  <input
                    id="calc-s1"
                    type="number"
                    step="any"
                    value={triA}
                    onChange={(e) => setTriA(e.target.value)}
                    className="w-full rounded-xl border border-[#2599FF] bg-white px-3 py-2.5 font-mono text-sm text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="calc-s2" className="block text-xs font-bold text-[#0A2616] mb-1">
                    Sisi 2 ({unit})
                  </label>
                  <input
                    id="calc-s2"
                    type="number"
                    step="any"
                    value={triB}
                    onChange={(e) => setTriB(e.target.value)}
                    className="w-full rounded-xl border border-[#2599FF] bg-white px-3 py-2.5 font-mono text-sm text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="calc-s3" className="block text-xs font-bold text-[#0A2616] mb-1">
                    Sisi 3 ({unit})
                  </label>
                  <input
                    id="calc-s3"
                    type="number"
                    step="any"
                    value={triC}
                    onChange={(e) => setTriC(e.target.value)}
                    className="w-full rounded-xl border border-[#2599FF] bg-white px-3 py-2.5 font-mono text-sm text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {shape === 'segi_banyak' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="calc-n" className="block text-sm font-bold text-[#0A2616] mb-1.5">
                  Jumlah Sisi (n) (3 – 20)
                </label>
                <input
                  id="calc-n"
                  type="number"
                  min={3}
                  max={20}
                  value={polyN}
                  onChange={(e) => setPolyN(e.target.value)}
                  className="w-full rounded-xl border border-[#2599FF] bg-white px-4 py-3 font-mono text-base text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="calc-ps" className="block text-sm font-bold text-[#0A2616] mb-1.5">
                  Panjang Tiap Sisi (s) dalam {unit}
                </label>
                <input
                  id="calc-ps"
                  type="number"
                  step="any"
                  value={polyS}
                  onChange={(e) => setPolyS(e.target.value)}
                  className="w-full rounded-xl border border-[#2599FF] bg-white px-4 py-3 font-mono text-base text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
                />
              </div>
            </div>
          )}

          {error && (
            <div role="alert" className="flex items-start gap-2.5 rounded-2xl border border-red-300 bg-red-50 p-3.5 text-sm text-red-800">
              <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors cursor-pointer"
            >
              <IslamicCalcIcon className="h-4 w-4" />
              <span>Hitung Sekarang</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl border border-[#2599FF] bg-white px-4 py-3 text-sm font-bold text-[#0D6ECD] hover:bg-[#EAF5FF] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Bersihkan Hasil</span>
            </button>
          </div>
        </form>

        {/* Output Panel */}
        <div className="lg:col-span-6 rounded-3xl border-2 border-[#FFDE59] bg-white p-6 space-y-5">
          <h2 className="font-display text-lg font-bold text-[#0A2616]">Hasil & Langkah Penyelesaian</h2>

          {!result ? (
            <div className="rounded-2xl bg-[#FFF6C7]/50 border border-[#FFDE59] p-8 text-center text-sm text-[#4A3400]">
              Masukkan ukuran di sebelah kiri lalu tekan tombol <strong>“Hitung Sekarang”</strong> untuk melihat rumus,
              langkah penyelesaian, dan hasil perhitungannya.
            </div>
          ) : (
            <div className="space-y-4">
              <div className={`grid gap-3 ${result.areaValue !== undefined ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
                {result.perimeterValue !== undefined && (
                  <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-4">
                    <div className="text-xs font-semibold text-[#087F2E]">{result.perimeterLabel}</div>
                    <div className="mt-1 font-mono text-2xl font-bold text-[#0A2616] tabular-nums">
                      {result.perimeterValue} {result.unit}
                    </div>
                  </div>
                )}
                {result.areaValue !== undefined && (
                  <div className="rounded-2xl border border-[#2599FF] bg-[#EAF5FF] p-4">
                    <div className="text-xs font-semibold text-[#0D6ECD]">{result.areaLabel}</div>
                    <div className="mt-1 font-mono text-2xl font-bold text-[#0A2616] tabular-nums">
                      {result.areaValue} {result.unit}²
                    </div>
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-white border border-[#47FF75] p-4">
                <div className="text-xs font-bold uppercase text-[#087F2E] mb-2">Rumus yang Digunakan</div>
                <div className="flex flex-wrap gap-2">
                  {result.formulas.map((f, i) => (
                    <span key={i} className="rounded-lg bg-[#EAF5FF] border border-[#2599FF] px-3 py-1 font-mono text-xs font-bold text-[#0D6ECD]">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#FFF6C7] border border-[#FFDE59] p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#6E4E00]">
                  <CheckCircle2 className="h-4 w-4 text-[#087F2E]" />
                  <span>Langkah Penyelesaian</span>
                </div>
                <ol className="list-decimal pl-5 space-y-1.5 text-sm text-[#0A2616] font-mono">
                  {result.steps.map((st, idx) => (
                    <li key={idx}>{st}</li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
