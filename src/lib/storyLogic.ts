export type StoryLanguage = 'hinglish' | 'english';

export interface WishConfig {
  receiverName: string;
  senderName: string;
  year: number;
  lang: StoryLanguage;
  customNote: string;
  selectedQuizIndex: number | null;
}

export const DEFAULT_WISH_CONFIG: WishConfig = {
  receiverName: 'Divuu',
  senderName: 'Ayansh',
  year: 2027,
  lang: 'hinglish',
  customNote: '',
  selectedQuizIndex: null,
};

export interface SlideMeta {
  index: number;
  key: string;
  timestampHinglish: string;
  timestampEnglish: string;
  chapterHinglish: string;
  chapterEnglish: string;
  imageKey:
    | 'cottage'
    | 'entryway'
    | 'kitchen'
    | 'living'
    | 'bedroomQuilt'
    | 'bedroom'
    | 'window'
    | 'keyrack';
  /** Exact transform-origin on the exterior villa photograph for per-window zoom transitions */
  windowOrigin: string;
}

export const SLIDE_META: readonly SlideMeta[] = [
  {
    index: 0,
    key: 'door-key',
    timestampHinglish: 'Shaam 5:30',
    timestampEnglish: 'Evening 5:30',
    chapterHinglish: 'Ghar ki chaabi',
    chapterEnglish: 'Front door key',
    imageKey: 'cottage',
    windowOrigin: '50% 63.5%',
  },
  {
    index: 1,
    key: 'box-unpack',
    timestampHinglish: 'Shaam 5:40',
    timestampEnglish: 'Evening 5:40',
    chapterHinglish: 'Aakhiri dabba',
    chapterEnglish: 'The last box',
    imageKey: 'entryway',
    windowOrigin: '50% 63.5%',
  },
  {
    index: 2,
    key: 'paratha-flip',
    timestampHinglish: 'Shaam 7:00',
    timestampEnglish: 'Evening 7:00',
    chapterHinglish: 'Pehla dinner',
    chapterEnglish: 'First dinner',
    imageKey: 'kitchen',
    windowOrigin: '28% 63%',
  },
  {
    index: 3,
    key: 'shadow-dance',
    timestampHinglish: 'Raat 8:15',
    timestampEnglish: 'Night 8:15',
    chapterHinglish: 'Ek gaana',
    chapterEnglish: 'One slow dance',
    imageKey: 'living',
    windowOrigin: '72% 63%',
  },
  {
    index: 4,
    key: 'tuck-quilt',
    timestampHinglish: 'Raat 9:30',
    timestampEnglish: 'Night 9:30',
    chapterHinglish: 'Teen hue toh',
    chapterEnglish: 'If we are three',
    imageKey: 'bedroomQuilt',
    windowOrigin: '28% 49%',
  },
  {
    index: 5,
    key: 'pick-pillow',
    timestampHinglish: 'Raat 10:40',
    timestampEnglish: 'Night 10:40',
    chapterHinglish: 'Tumhari side',
    chapterEnglish: 'Pick your side',
    imageKey: 'bedroom',
    windowOrigin: '72% 49%',
  },
  {
    index: 6,
    key: 'share-shawl',
    timestampHinglish: 'Raat 11:48',
    timestampEnglish: 'Night 11:48',
    chapterHinglish: 'Ek shawl',
    chapterEnglish: 'Shared shawl',
    imageKey: 'window',
    windowOrigin: '50% 42%',
  },
  {
    index: 7,
    key: 'hang-key',
    timestampHinglish: 'Raat 11:59',
    timestampEnglish: 'Night 11:59',
    chapterHinglish: 'Do chaabiyan',
    chapterEnglish: 'Two keys home',
    imageKey: 'keyrack',
    windowOrigin: '50% 63.5%',
  },
  {
    index: 8,
    key: 'finale',
    timestampHinglish: '1 January',
    timestampEnglish: '1 January',
    chapterHinglish: 'Naya saal',
    chapterEnglish: 'New Year sky',
    imageKey: 'cottage',
    windowOrigin: '50% 54%',
  },
];

export const TOTAL_SLIDES = SLIDE_META.length;

export interface SlideCopy {
  timestamp: string;
  promptTitle: string;
  promptSub: string;
  doneTitle: string;
  doneSub: string;
  nextButtonLabel: string;
  hintAction: string;
}

export interface FinaleCopy {
  greetingTitle: string;
  noteTitle: string;
  noteSub: string;
  quizQuestion: string;
  quizOptions: readonly string[];
  closingTitle: string;
  whatsappButton: string;
  replayButton: string;
}

export function getSlideCopy(index: number, config: WishConfig): SlideCopy {
  const safeIndex = Math.max(0, Math.min(TOTAL_SLIDES - 1, Math.floor(index)));
  const meta = SLIDE_META[safeIndex];
  const isEng = config.lang === 'english';
  const nextLabel = isEng ? 'Next →' : 'Aage →';
  const timestamp = isEng
    ? `${meta.timestampEnglish}${safeIndex === 8 ? ` ${config.year}` : ''}`
    : `${meta.timestampHinglish}${safeIndex === 8 ? ` ${config.year}` : ''}`;

  switch (safeIndex) {
    case 0:
      return isEng
        ? {
            timestamp,
            promptTitle: `${config.receiverName}, here is our dream home key`,
            promptSub: 'Drag the key up to the front door',
            doneTitle: `How many times did we imagine this?`,
            doneSub: 'One day, our own home — just you and me.',
            nextButtonLabel: nextLabel,
            hintAction: 'Unlock door',
          }
        : {
            timestamp,
            promptTitle: `${config.receiverName}, yeh lo hamare dream ghar ki chaabi`,
            promptSub: 'Chaabi ko darwaze tak le jao',
            doneTitle: `Kitni baar socha tha na, ${config.receiverName}?`,
            doneSub: 'Ek din, apna ghar — sirf tum aur main.',
            nextButtonLabel: nextLabel,
            hintAction: 'Darwaza kholo',
          };
    case 1:
      return isEng
        ? {
            timestamp,
            promptTitle: 'Just one last box left',
            promptSub: 'Pull the tape tab straight down',
            doneTitle: 'Such a dreamy home',
            doneSub: 'Matching slippers still bought on sale.',
            nextButtonLabel: nextLabel,
            hintAction: 'Open box',
          }
        : {
            timestamp,
            promptTitle: 'Bas ek dabba reh gaya',
            promptSub: 'Tape ka kona neeche kheencho',
            doneTitle: 'Itna sundar ghar',
            doneSub: 'Chappal phir bhi matching sale wali.',
            nextButtonLabel: nextLabel,
            hintAction: 'Dabba kholo',
          };
    case 2:
      return isEng
        ? {
            timestamp,
            promptTitle: 'Our first dinner at home',
            promptSub: 'Flip the paratha up in the air',
            doneTitle: 'Slightly toasted on one edge',
            doneSub: `The nice one is always yours, ${config.receiverName}.`,
            nextButtonLabel: nextLabel,
            hintAction: 'Flip paratha',
          }
        : {
            timestamp,
            promptTitle: 'Apne ghar ka pehla dinner',
            promptSub: 'Paratha upar uchhalo',
            doneTitle: 'Thoda jal gaya',
            doneSub: `Par achha wala hamesha tumhara, ${config.receiverName}.`,
            nextButtonLabel: nextLabel,
            hintAction: 'Paratha uchhalo',
          };
    case 3:
      return isEng
        ? {
            timestamp,
            promptTitle: 'We have to dance to one song',
            promptSub: 'Slowly sway left and right',
            doneTitle: 'Not a single step was right',
            doneSub: 'Still, one more song with you?',
            nextButtonLabel: nextLabel,
            hintAction: 'Sway together',
          }
        : {
            timestamp,
            promptTitle: 'Ek gaana toh banta hai',
            promptSub: 'Ungli dheere dheere left, right ghumao',
            doneTitle: 'Step ek bhi sahi nahi',
            doneSub: 'Phir bhi tumhare saath ek aur gaana?',
            nextButtonLabel: nextLabel,
            hintAction: 'Left right ghumao',
          };
    case 4:
      return isEng
        ? {
            timestamp,
            promptTitle: 'And if we ever become three',
            promptSub: 'Tuck the tiny foot under the quilt',
            doneTitle: 'Never wants to stay tucked in',
            doneSub: 'Just like you — stubborn and adorable.',
            nextButtonLabel: nextLabel,
            hintAction: 'Tuck foot in',
          }
        : {
            timestamp,
            promptTitle: 'Aur agar kabhi teen hue',
            promptSub: 'Chhota sa pair dhak do',
            doneTitle: 'Razai mein rehna hi nahi hai',
            doneSub: 'Bilkul tumhari tarah, ziddi aur cute.',
            nextButtonLabel: nextLabel,
            hintAction: 'Pair dhak do',
          };
    case 5:
      return isEng
        ? {
            timestamp,
            promptTitle: 'Which side is yours?',
            promptSub: 'Pick one pillow',
            doneTitle: `Alright, this side is ${config.receiverName}'s`,
            doneSub: 'And the blanket too, like always.',
            nextButtonLabel: nextLabel,
            hintAction: 'Pick pillow',
          }
        : {
            timestamp,
            promptTitle: 'Tumhari side kaunsi?',
            promptSub: 'Ek takiya chuno',
            doneTitle: `Theek hai, yeh side ${config.receiverName} ki`,
            doneSub: 'Aur razai bhi, hamesha ki tarah.',
            nextButtonLabel: nextLabel,
            hintAction: 'Takiya chuno',
          };
    case 6:
      return isEng
        ? {
            timestamp,
            promptTitle: 'Cold out tonight, right?',
            promptSub: 'Drape the shawl around both',
            doneTitle: 'Found the warmest spot in the house',
            doneSub: `Right here, next to you, ${config.receiverName}.`,
            nextButtonLabel: nextLabel,
            hintAction: 'Share shawl',
          }
        : {
            timestamp,
            promptTitle: 'Thand hai na?',
            promptSub: 'Shawl dono pe odha do',
            doneTitle: 'Ghar ki sabse achhi jagah mil gayi',
            doneSub: `Yahin, tumhare paas, ${config.receiverName}.`,
            nextButtonLabel: nextLabel,
            hintAction: 'Shawl odha do',
          };
    case 7:
      return isEng
        ? {
            timestamp,
            promptTitle: 'Just one thing left',
            promptSub: 'Hang your key right here',
            doneTitle: 'Both of us are finally home',
            doneSub: `${config.receiverName} & ${config.senderName}`,
            nextButtonLabel: nextLabel,
            hintAction: 'Hang key',
          }
        : {
            timestamp,
            promptTitle: 'Bas ek kaam reh gaya',
            promptSub: 'Apni chaabi yahan taango',
            doneTitle: 'Ab dono ghar aa gaye',
            doneSub: `${config.receiverName} & ${config.senderName}`,
            nextButtonLabel: nextLabel,
            hintAction: 'Chaabi taango',
          };
    default:
      return isEng
        ? {
            timestamp,
            promptTitle: `Happy New Year ${config.year}`,
            promptSub: config.receiverName,
            doneTitle: `Happy New Year ${config.year}`,
            doneSub: config.receiverName,
            nextButtonLabel: nextLabel,
            hintAction: 'Celebrate',
          }
        : {
            timestamp,
            promptTitle: `Happy New Year ${config.year}`,
            promptSub: config.receiverName,
            doneTitle: `Happy New Year ${config.year}`,
            doneSub: config.receiverName,
            nextButtonLabel: nextLabel,
            hintAction: 'Celebrate',
          };
  }
}

export function getFinaleCopy(config: WishConfig): FinaleCopy {
  const isEng = config.lang === 'english';
  const noteText = config.customNote.trim();
  if (isEng) {
    return {
      greetingTitle: `Happy New Year ${config.year}`,
      noteTitle: 'No idea when this home will be ours',
      noteSub: noteText || `Whenever it is, the first key is yours — always yours, ${config.senderName}.`,
      quizQuestion: 'What comes into our home first?',
      quizOptions: [
        'A huge cozy sofa',
        'Two matching slippers',
        'Endless chai and late-night talks',
        `You coming over first, ${config.receiverName}`,
      ],
      closingTitle: `Deal, ${config.receiverName}! This home feels warmer already`,
      whatsappButton: 'Tell on WhatsApp',
      replayButton: 'Restart story',
    };
  }

  return {
    greetingTitle: `Happy New Year ${config.year}`,
    noteTitle: 'Pata nahi yeh ghar kab hoga',
    noteSub: noteText || `Par jab bhi hoga, pehli chaabi tumhari — hamesha tumhara, ${config.senderName}.`,
    quizQuestion: 'Ghar mein sabse pehle kya aayega?',
    quizOptions: [
      'Sofa, bada wala',
      'Do matching chappal',
      'Dher saari chai aur baatein',
      `Pehle tum aa jao, ${config.receiverName}`,
    ],
    closingTitle: `Pakka ${config.receiverName}! Yeh ghar aur pyara lag raha hai`,
    whatsappButton: 'WhatsApp pe batao',
    replayButton: 'Phir se dekho',
  };
}

export function clampDragProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function getNextSlideIndex(current: number): number {
  return Math.min(TOTAL_SLIDES - 1, Math.max(0, current + 1));
}

export function getPrevSlideIndex(current: number): number {
  return Math.max(0, Math.min(TOTAL_SLIDES - 1, current - 1));
}

export function evaluateSwayCompletion(
  swayDistanceAccumulated: number,
  threshold = 180
): boolean {
  return swayDistanceAccumulated >= threshold;
}

export function sanitizeTextInput(raw: string | null | undefined, maxLen = 40): string {
  if (!raw) return '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

export function parseYear(raw: string | null | undefined, fallback = 2027): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 2020 || parsed > 2100) {
    return fallback;
  }
  return parsed;
}

export function parseConfigFromSearch(search: string): WishConfig {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const to = sanitizeTextInput(params.get('to'), 32);
  const from = sanitizeTextInput(params.get('from'), 32);
  const year = parseYear(params.get('year'), DEFAULT_WISH_CONFIG.year);
  const langParam = params.get('lang');
  const lang: StoryLanguage = langParam === 'english' ? 'english' : 'hinglish';
  const note = sanitizeTextInput(params.get('note'), 90);

  return {
    receiverName: to || DEFAULT_WISH_CONFIG.receiverName,
    senderName: from || DEFAULT_WISH_CONFIG.senderName,
    year,
    lang,
    customNote: note,
    selectedQuizIndex: null,
  };
}

export function buildShareSearch(config: WishConfig): string {
  const params = new URLSearchParams();
  params.set('to', sanitizeTextInput(config.receiverName, 32) || DEFAULT_WISH_CONFIG.receiverName);
  params.set('from', sanitizeTextInput(config.senderName, 32) || DEFAULT_WISH_CONFIG.senderName);
  params.set('year', String(parseYear(String(config.year), DEFAULT_WISH_CONFIG.year)));
  if (config.lang !== 'hinglish') {
    params.set('lang', config.lang);
  }
  const cleanNote = sanitizeTextInput(config.customNote, 90);
  if (cleanNote) {
    params.set('note', cleanNote);
  }
  return `?${params.toString()}`;
}

export function parseInitialSlideFromSearch(search: string): number {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const sceneRaw = params.get('scene');
  if (!sceneRaw) return 0;
  const parsed = Number.parseInt(sceneRaw, 10);
  if (!Number.isFinite(parsed)) return 0;
  // Support 1-based human-friendly ?scene=1..9
  return Math.max(0, Math.min(TOTAL_SLIDES - 1, parsed - 1));
}

export function buildWhatsAppShareUrl(config: WishConfig, shareUrl: string): string {
  const finale = getFinaleCopy(config);
  const chosenOption =
    config.selectedQuizIndex !== null && finale.quizOptions[config.selectedQuizIndex]
      ? finale.quizOptions[config.selectedQuizIndex]
      : null;

  const lines =
    config.lang === 'english'
      ? [
          `Happy New Year ${config.year}, ${config.senderName}!`,
          chosenOption ? `First thing coming into our dream home: "${chosenOption}"` : '',
          `Open our story card: ${shareUrl}`,
        ]
      : [
          `Happy New Year ${config.year}, ${config.senderName}!`,
          chosenOption ? `Hamare dream ghar mein sabse pehle: "${chosenOption}"` : '',
          `Dekho humari story: ${shareUrl}`,
        ];

  const text = lines.filter(Boolean).join('\n');
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
