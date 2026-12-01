import React, { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { IslamicCrescentIcon, IslamicLanternIcon, IslamicMailIcon } from '../components/IslamicIcons';
import { useLearning } from '../context/LearningContext';

const CONTACT_EMAIL = 'indahayudia911@gmail.com';
const CONTACT_HISTORY_KEY = 'geometri_islami_contact_drafts_v1';

interface ContactDraft {
  id: string;
  senderName: string;
  senderEmail: string;
  category: string;
  message: string;
  createdAt: string;
}

export const ContactPage: React.FC = () => {
  const { state } = useLearning();

  const [senderName, setSenderName] = useState(state.studentName || 'Hamba Allah');
  const [senderEmail, setSenderEmail] = useState('');
  const [category, setCategory] = useState<'Kendala / Masalah Website' | 'Kritik & Saran' | 'Pertanyaan Materi'>(
    'Kritik & Saran'
  );
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBody, setCopiedBody] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [preparedText, setPreparedText] = useState<string | null>(null);

  const [history, setHistory] = useState<ContactDraft[]>(() => {
    try {
      const raw = localStorage.getItem(CONTACT_HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleCopyBody = async () => {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopiedBody(true);
      setTimeout(() => setCopiedBody(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const cleanName = senderName.trim() || 'Hamba Allah';
    const cleanEmail = senderEmail.trim() || '-';
    const subject = `[GEOMETRI ISLAMI] ${category} - ${cleanName}`;
    const body = [
      `Assalamu'alaikum warahmatullahi wabarakatuh,`,
      '',
      `Kategori: ${category}`,
      `Nama Pengirim: ${cleanName}`,
      `Email Pengirim: ${cleanEmail}`,
      '',
      `Pesan / Masukan:`,
      message.trim(),
      '',
      `Dikirim melalui Website Pembelajaran GEOMETRI ISLAMI`,
    ].join('\n');

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setPreparedMailto(mailtoUrl);
    setPreparedText(`Kepada: ${CONTACT_EMAIL}\nSubjek: ${subject}\n\n${body}`);

    const newEntry: ContactDraft = {
      id: `msg_${Date.now()}`,
      senderName: cleanName,
      senderEmail: cleanEmail,
      category,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    const nextHistory = [newEntry, ...history].slice(0, 10);
    setHistory(nextHistory);
    try {
      localStorage.setItem(CONTACT_HISTORY_KEY, JSON.stringify(nextHistory));
    } catch {
      // Ignore storage error
    }
    setMessage('');
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF5FF] text-[#0D6ECD]">
              <IslamicMailIcon className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D6ECD]">
                Layanan Bantuan & Masukan
              </span>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0A2616]">
                Kontak, Kritik & Saran Website
              </h1>
              <p className="mt-1.5 max-w-3xl text-sm sm:text-base text-[#294836]">
                Menemukan kendala saat menggunakan website, soal yang membingungkan, atau memiliki kritik dan saran untuk
                kebaikan media belajar ini? Silakan hubungi pengelola melalui email di bawah ini.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Direct Contact Info */}
        <div className="lg:col-span-5 space-y-5">
          <section className="rounded-3xl border-2 border-[#47FF75] bg-white p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8FFEE] text-[#087F2E]">
                <IslamicLanternIcon className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#0A2616]">Email Pengelola Resmi</h2>
                <p className="text-xs text-[#294836]">Untuk laporan kendala, kritik, dan saran</p>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-[#FFDE59] bg-[#FFF6C7]/55 p-4 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#6E4E00]">Alamat Email</div>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('[GEOMETRI ISLAMI] Kritik, Saran, atau Kendala Website')}`}
                className="block font-mono text-base sm:text-lg font-bold text-[#0D6ECD] hover:underline break-all"
              >
                {CONTACT_EMAIL}
              </a>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('[GEOMETRI ISLAMI] Kritik, Saran, atau Kendala Website')}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-4 py-2.5 text-xs font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>Kirim Email Langsung</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#47FF75] bg-white px-4 py-2.5 text-xs font-bold text-[#087F2E] hover:bg-[#E8FFEE] transition-colors cursor-pointer"
                >
                  {copiedEmail ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copiedEmail ? 'Email Disalin!' : 'Salin Alamat Email'}</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#47FF75] bg-[#E8FFEE] p-4 space-y-2 text-sm text-[#1F3B2B]">
              <div className="flex items-center gap-2 font-display font-bold text-[#087F2E]">
                <IslamicCrescentIcon className="h-5 w-5 shrink-0" />
                <span>Adab Menyampaikan Masukan</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed">
                Sampaikan laporan masalah atau saran dengan bahasa yang jelas, sopan, dan jujur agar kami dapat segera
                memperbaiki serta meningkatkan kualitas pembelajaran bersama.
              </p>
            </div>
          </section>
        </div>

        {/* Interactive Feedback & Issue Form */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleSubmit} className="rounded-3xl border-2 border-[#2599FF] bg-white p-6 sm:p-7 space-y-5">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0A2616]">
                Buat Pesan Kendala, Kritik, atau Saran
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#294836]">
                Isi formulir di bawah ini untuk menyiapkan pesan terstruktur yang dapat langsung dikirim ke{' '}
                <strong>{CONTACT_EMAIL}</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold text-[#0A2616] mb-1.5">
                  Nama Pengirim
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Hamba Allah"
                  className="w-full rounded-xl border border-[#2599FF] bg-white px-3.5 py-2.5 text-sm text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-bold text-[#0A2616] mb-1.5">
                  Email Anda (Opsional)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-[#2599FF] bg-white px-3.5 py-2.5 text-sm text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold text-[#0A2616] mb-2">Kategori Pesan</span>
              <div className="flex flex-wrap gap-2">
                {(['Kendala / Masalah Website', 'Kritik & Saran', 'Pertanyaan Materi'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      category === cat
                        ? 'bg-[#2599FF] text-white'
                        : 'border border-[#2599FF] bg-white text-[#0D6ECD] hover:bg-[#EAF5FF]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-bold text-[#0A2616] mb-1.5">
                Detail Masalah, Kritik, atau Saran
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan bagian website yang bermasalah, saran fitur, atau masukan materi pembelajaran..."
                className="w-full rounded-xl border border-[#2599FF] bg-white px-3.5 py-2.5 text-sm text-[#0A2616] focus:border-[#0D6ECD] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={!message.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-6 py-3 text-sm font-bold text-[#082912] hover:bg-[#2CEB5D] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Siapkan Pesan ke Email</span>
            </button>
          </form>

          {preparedMailto && preparedText && (
            <div role="status" className="rounded-3xl border-2 border-[#12B83E] bg-[#E8FFEE] p-6 space-y-4">
              <div className="font-display text-base font-bold text-[#087F2E]">
                Alhamdulillah! Pesan siap dikirim ke {CONTACT_EMAIL}
              </div>
              <pre className="whitespace-pre-wrap rounded-2xl border border-[#47FF75] bg-white p-4 font-sans text-xs sm:text-sm text-[#0A2616]">
                {preparedText}
              </pre>
              <div className="flex flex-wrap gap-3">
                <a
                  href={preparedMailto}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#47FF75] border border-[#12B83E] px-5 py-2.5 text-xs font-bold text-[#082912] hover:bg-[#2CEB5D] transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>Buka Aplikasi Email & Kirim</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyBody}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#2599FF] bg-white px-4 py-2.5 text-xs font-bold text-[#0D6ECD] hover:bg-[#EAF5FF] transition-colors cursor-pointer"
                >
                  {copiedBody ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copiedBody ? 'Teks Pesan Disalin!' : 'Salin Isi Pesan'}</span>
                </button>
              </div>
            </div>
          )}

          {history.length > 0 && (
            <section className="rounded-3xl border-2 border-[#FFDE59] bg-white p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-[#0A2616]">
                Catatan Pesan Terakhir ({history.length})
              </h3>
              <div className="space-y-2.5">
                {history.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-[#EAF5FF] bg-[#EAF5FF]/50 p-3.5 text-xs sm:text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-[#0D6ECD]">
                      <span>{item.category} · {item.senderName}</span>
                      <span className="text-[11px] font-normal text-[#426352]">
                        {new Date(item.createdAt).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                    <p className="mt-1 text-[#1F3B2B]">{item.message}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
