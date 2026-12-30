import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_WISH_CONFIG,
  TOTAL_SLIDES,
  buildShareSearch,
  buildWhatsAppShareUrl,
  clampDragProgress,
  evaluateSwayCompletion,
  getFinaleCopy,
  getNextSlideIndex,
  getPrevSlideIndex,
  getSlideCopy,
  parseConfigFromSearch,
  parseInitialSlideFromSearch,
} from './storyLogic';

test('slide navigation clamps within valid bounds', () => {
  assert.equal(getPrevSlideIndex(0), 0);
  assert.equal(getPrevSlideIndex(3), 2);
  assert.equal(getNextSlideIndex(0), 1);
  assert.equal(getNextSlideIndex(TOTAL_SLIDES - 1), TOTAL_SLIDES - 1);
});

test('clampDragProgress handles bounds and NaN cleanly', () => {
  assert.equal(clampDragProgress(-0.5), 0);
  assert.equal(clampDragProgress(0.42), 0.42);
  assert.equal(clampDragProgress(1.8), 1);
  assert.equal(clampDragProgress(Number.NaN), 0);
});

test('evaluateSwayCompletion flips true at threshold', () => {
  assert.equal(evaluateSwayCompletion(100, 180), false);
  assert.equal(evaluateSwayCompletion(180, 180), true);
  assert.equal(evaluateSwayCompletion(240, 180), true);
});

test('parseConfigFromSearch and buildShareSearch round-trip personalized values', () => {
  const custom = {
    ...DEFAULT_WISH_CONFIG,
    receiverName: 'Priya',
    senderName: 'Rohan',
    year: 2028,
    lang: 'english' as const,
    customNote: 'See you under the stars.',
  };

  const search = buildShareSearch(custom);
  const parsed = parseConfigFromSearch(search);

  assert.equal(parsed.receiverName, 'Priya');
  assert.equal(parsed.senderName, 'Rohan');
  assert.equal(parsed.year, 2028);
  assert.equal(parsed.lang, 'english');
  assert.equal(parsed.customNote, 'See you under the stars.');
});

test('parseConfigFromSearch falls back gracefully on invalid year or empty query', () => {
  const parsed = parseConfigFromSearch('?year=9999&to=%20%20');
  assert.equal(parsed.year, DEFAULT_WISH_CONFIG.year);
  assert.equal(parsed.receiverName, DEFAULT_WISH_CONFIG.receiverName);
  assert.equal(parsed.lang, 'hinglish');
});

test('parseInitialSlideFromSearch maps 1-based scene param safely', () => {
  assert.equal(parseInitialSlideFromSearch(''), 0);
  assert.equal(parseInitialSlideFromSearch('?scene=1'), 0);
  assert.equal(parseInitialSlideFromSearch('?scene=4'), 3);
  assert.equal(parseInitialSlideFromSearch('?scene=9'), 8);
  assert.equal(parseInitialSlideFromSearch('?scene=99'), TOTAL_SLIDES - 1);
  assert.equal(parseInitialSlideFromSearch('?scene=-5'), 0);
  assert.equal(parseInitialSlideFromSearch('?scene=abc'), 0);
});

test('getSlideCopy returns Hinglish and English copy matching slide index', () => {
  const hi = getSlideCopy(0, DEFAULT_WISH_CONFIG);
  assert.equal(hi.timestamp, 'Shaam 5:30');
  assert.equal(hi.nextButtonLabel, 'Aage →');
  assert.match(hi.promptTitle, /chaabi/i);

  const en = getSlideCopy(2, { ...DEFAULT_WISH_CONFIG, lang: 'english' });
  assert.equal(en.timestamp, 'Evening 7:00');
  assert.equal(en.nextButtonLabel, 'Next →');
  assert.match(en.promptSub, /paratha/i);
});

test('buildWhatsAppShareUrl encodes recipient, answer, and link cleanly', () => {
  const config = {
    ...DEFAULT_WISH_CONFIG,
    senderName: 'Aarav',
    receiverName: 'Meera',
    selectedQuizIndex: 2,
  };
  const finale = getFinaleCopy(config);
  const url = buildWhatsAppShareUrl(config, 'https://example.com/?to=Meera');

  assert.ok(url.startsWith('https://wa.me/?text='));
  const decoded = decodeURIComponent(url.replace('https://wa.me/?text=', ''));
  assert.match(decoded, /Aarav/);
  assert.ok(decoded.includes(finale.quizOptions[2]));
  assert.ok(decoded.includes('https://example.com/?to=Meera'));
});

test('getFinaleCopy returns 4 quiz options and restart label', () => {
  const hi = getFinaleCopy(DEFAULT_WISH_CONFIG);
  assert.equal(hi.quizOptions.length, 4);
  assert.match(hi.replayButton, /Phir se/i);

  const en = getFinaleCopy({ ...DEFAULT_WISH_CONFIG, lang: 'english' });
  assert.equal(en.quizOptions.length, 4);
  assert.match(en.replayButton, /Restart/i);
});

