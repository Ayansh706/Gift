import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import {
  buildShareSearch,
  buildWhatsAppShareUrl,
  type StoryLanguage,
  type WishConfig,
} from '../lib/storyLogic';

interface CustomizeModalProps {
  open: boolean;
  config: WishConfig;
  onClose: () => void;
  onApply: (next: WishConfig) => void;
}

export function CustomizeModal({ open, config, onClose, onApply }: CustomizeModalProps) {
  const [receiverName, setReceiverName] = useState(config.receiverName);
  const [senderName, setSenderName] = useState(config.senderName);
  const [year, setYear] = useState(String(config.year));
  const [lang, setLang] = useState<StoryLanguage>(config.lang);
  const [customNote, setCustomNote] = useState(config.customNote);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setReceiverName(config.receiverName);
      setSenderName(config.senderName);
      setYear(String(config.year));
      setLang(config.lang);
      setCustomNote(config.customNote);
      setError('');
      setCopied(false);
    }
  }, [open, config]);

  if (!open) return null;

  const trimmedTo = receiverName.trim();
  const trimmedFrom = senderName.trim();
  const parsedYear = Number.parseInt(year, 10);

  const previewConfig: WishConfig = {
    receiverName: trimmedTo || config.receiverName,
    senderName: trimmedFrom || config.senderName,
    year: Number.isFinite(parsedYear) && parsedYear >= 2020 && parsedYear <= 2100 ? parsedYear : config.year,
    lang,
    customNote: customNote.trim(),
    selectedQuizIndex: config.selectedQuizIndex,
  };

  const fullShareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}${buildShareSearch(previewConfig)}`
      : buildShareSearch(previewConfig);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmedTo) {
      setError(lang === 'english' ? 'Please enter who this wish is for.' : 'Kiske liye banana hai? Naam likho.');
      return;
    }
    if (!trimmedFrom) {
      setError(lang === 'english' ? 'Please enter your name.' : 'Apna naam bhi likho.');
      return;
    }
    if (!Number.isFinite(parsedYear) || parsedYear < 2020 || parsedYear > 2100) {
      setError(lang === 'english' ? 'Please enter a valid year (2020–2100).' : 'Sahi saal daalo (2020–2100).');
      return;
    }

    onApply({
      receiverName: trimmedTo,
      senderName: trimmedFrom,
      year: parsedYear,
      lang,
      customNote: customNote.trim(),
      selectedQuizIndex: null,
    });
    onClose();
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullShareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#060a14]/78 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-[440px] rounded-t-3xl sm:rounded-2xl bg-[#131d33] border border-[#f5d491]/28 shadow-[0_24px_64px_rgba(0,0,0,0.72)] p-6 text-[#fff8ee] max-h-[90dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 id="customize-modal-title" className="font-display text-[22px] font-semibold text-[#fff9ee]">
              {lang === 'english' ? 'Create Your Wish Card' : 'Apna Wish Card Banao'}
            </h2>
            <p className="text-[13px] text-[#e7d7bf]/75 mt-1">
              {lang === 'english'
                ? 'Personalize names, language, and share the link.'
                : 'Naam, bhasha aur message badal ke link bhejo.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-w-[40px] min-h-[40px] -mr-2 -mt-1 flex items-center justify-center rounded-full text-[#e7d7bf]/80 hover:text-white hover:bg-white/10 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ffe599]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Language segmented switch */}
          <div>
            <span className="block text-[12px] font-medium text-[#e9d8bd]/80 mb-1.5">
              {lang === 'english' ? 'Story Language' : 'Story Language'}
            </span>
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0b1222] border border-white/10">
              <button
                type="button"
                onClick={() => setLang('hinglish')}
                className={`min-h-[38px] rounded-lg text-[13.5px] font-medium transition cursor-pointer ${
                  lang === 'hinglish'
                    ? 'bg-[#f3ce88] text-[#2a170a] shadow-sm'
                    : 'text-[#e9d8bd]/75 hover:text-white'
                }`}
              >
                Hinglish
              </button>
              <button
                type="button"
                onClick={() => setLang('english')}
                className={`min-h-[38px] rounded-lg text-[13.5px] font-medium transition cursor-pointer ${
                  lang === 'english'
                    ? 'bg-[#f3ce88] text-[#2a170a] shadow-sm'
                    : 'text-[#e9d8bd]/75 hover:text-white'
                }`}
              >
                English
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="wish-to" className="block text-[12px] font-medium text-[#e9d8bd]/80 mb-1">
                {lang === 'english' ? 'For (Name)' : 'Kiske liye'}
              </label>
              <input
                id="wish-to"
                type="text"
                maxLength={32}
                value={receiverName}
                onChange={(e) => {
                  setReceiverName(e.target.value);
                  setError('');
                }}
                placeholder="Divuu"
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#0b1222] border border-white/15 text-[#fff8ee] text-[14px] focus:outline-none focus:border-[#f3ce88]"
              />
            </div>

            <div>
              <label htmlFor="wish-from" className="block text-[12px] font-medium text-[#e9d8bd]/80 mb-1">
                {lang === 'english' ? 'From (Your Name)' : 'Aapka naam'}
              </label>
              <input
                id="wish-from"
                type="text"
                maxLength={32}
                value={senderName}
                onChange={(e) => {
                  setSenderName(e.target.value);
                  setError('');
                }}
                placeholder="Ayansh"
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#0b1222] border border-white/15 text-[#fff8ee] text-[14px] focus:outline-none focus:border-[#f3ce88]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="wish-year" className="block text-[12px] font-medium text-[#e9d8bd]/80 mb-1">
                {lang === 'english' ? 'Year' : 'Saal'}
              </label>
              <input
                id="wish-year"
                type="number"
                min={2020}
                max={2100}
                value={year}
                onChange={(e) => {
                  setYear(e.target.value);
                  setError('');
                }}
                className="w-full min-h-[42px] px-3 rounded-xl bg-[#0b1222] border border-white/15 text-[#fff8ee] text-[14px] tabular-nums focus:outline-none focus:border-[#f3ce88]"
              />
            </div>
            <div className="col-span-2">
              <label htmlFor="wish-note" className="block text-[12px] font-medium text-[#e9d8bd]/80 mb-1">
                {lang === 'english' ? 'Finale note (optional)' : 'Aakhiri line (optional)'}
              </label>
              <input
                id="wish-note"
                type="text"
                maxLength={90}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder={
                  lang === 'english'
                    ? 'Whenever it is, first key is yours.'
                    : 'Par jab bhi hoga, pehli chaabi tumhari.'
                }
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#0b1222] border border-white/15 text-[#fff8ee] text-[14px] focus:outline-none focus:border-[#f3ce88]"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-[13px] text-[#ff9d9d]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[46px] rounded-full bg-gradient-to-b from-[#fae1a4] to-[#eab860] text-[#2a170a] font-semibold text-[15px] shadow-[0_8px_24px_rgba(243,198,108,0.3)] hover:brightness-105 active:scale-[0.98] transition cursor-pointer"
          >
            {lang === 'english' ? 'Save & Preview' : 'Save karo aur dekho'}
          </button>

          <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopyLink}
              className="min-h-[42px] px-3 rounded-xl bg-[#1d2a47] border border-white/15 text-[#fff7e8] text-[13.5px] font-medium inline-flex items-center justify-center gap-1.5 hover:bg-[#263659] transition cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#f5d38c]" /> : <Copy className="w-4 h-4" />}
              {copied ? (lang === 'english' ? 'Copied' : 'Copy ho gaya') : lang === 'english' ? 'Copy Link' : 'Link copy'}
            </button>
            <a
              href={buildWhatsAppShareUrl(previewConfig, fullShareUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] px-3 rounded-xl bg-[#1d2a47] border border-white/15 text-[#fff7e8] text-[13.5px] font-medium inline-flex items-center justify-center gap-1.5 hover:bg-[#263659] transition"
            >
              <MessageCircle className="w-4 h-4 text-[#f5d38c]" />
              WhatsApp
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
