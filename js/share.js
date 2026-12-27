/**
 * Shareable Link Codec for Savannen-Wörter
 * Encodes & decodes Configuration (#cfg=...) and Score (#score=...) into
 * compact, 100% client-side URL hash fragments (using browser-native gzip
 * CompressionStream when available, with plain UTF-8 base64url fallback).
 */

import {
  DEFAULT_WORDS,
  DEFAULT_SENTENCES,
  DEFAULT_DICTATION,
  DEFAULT_OPTIONS
} from './data.js?v=18';
import { ALL_ANIMALS, migrateAnimalId, migrateThemeId } from './themes.js?v=7';
import { getLocalDateKey, normalizeWordItem } from './storage.js?v=26';

const VALID_ANIMAL_IDS = new Set(ALL_ANIMALS.map(a => a.id));

function bytesToBase64Url(bytes) {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function gzipBytes(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
  const buffer = await new Response(stream).arrayBuffer();
  return new Uint8Array(buffer);
}

async function gunzipBytes(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  const buffer = await new Response(stream).arrayBuffer();
  return new Uint8Array(buffer);
}

export async function encodeSharePayload(payload) {
  const json = JSON.stringify(payload);
  const utf8 = new TextEncoder().encode(json);

  if (typeof CompressionStream === 'function' && typeof Response === 'function') {
    try {
      const compressed = await gzipBytes(utf8);
      if (compressed.length < utf8.length) {
        return `z.${bytesToBase64Url(compressed)}`;
      }
    } catch {
      // Fallback to uncompressed base64url
    }
  }
  return `j.${bytesToBase64Url(utf8)}`;
}

export async function decodeSharePayload(token) {
  const clean = String(token || '').trim();
  if (!clean || clean.length > 60000) {
    throw new Error('Ungültige Link-Länge.');
  }

  let bytes;
  if (clean.startsWith('z.')) {
    if (typeof DecompressionStream !== 'function') {
      throw new Error('Dieser Browser unterstützt keine komprimierten Links.');
    }
    bytes = await gunzipBytes(base64UrlToBytes(clean.slice(2)));
  } else if (clean.startsWith('j.')) {
    bytes = base64UrlToBytes(clean.slice(2));
  } else {
    throw new Error('Unbekanntes Link-Format.');
  }

  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}

function getBaseShareUrl() {
  if (typeof window === 'undefined' || !window.location) {
    return 'https://stefanseeger.github.io/shy-rechtschreibung/';
  }
  return `${window.location.origin}${window.location.pathname}`;
}

function wordsEqualDefault(words) {
  if (!Array.isArray(words) || words.length !== DEFAULT_WORDS.length) return false;
  for (let i = 0; i < words.length; i++) {
    const a = words[i];
    const b = DEFAULT_WORDS[i];
    if (
      String(a?.word || '').trim() !== b.word ||
      String(a?.syllables || '').trim() !== b.syllables ||
      String(a?.hint || '').trim() !== b.hint
    ) {
      return false;
    }
  }
  return true;
}

function sentencesEqualDefault(sentences) {
  if (!Array.isArray(sentences) || sentences.length !== DEFAULT_SENTENCES.length) return false;
  for (let i = 0; i < sentences.length; i++) {
    if (String(sentences[i] || '').trim() !== DEFAULT_SENTENCES[i]) return false;
  }
  return true;
}

function dictationEqualDefault(dictation) {
  if (!dictation) return true;
  return (
    String(dictation.title || '').trim() === DEFAULT_DICTATION.title &&
    String(dictation.text || '').trim() === DEFAULT_DICTATION.text
  );
}

function packWord(item) {
  const w = String(item?.word || '').trim();
  const s = String(item?.syllables || '').trim();
  const h = String(item?.hint || '').trim();
  if (!s && !h) return w;
  if (!h) return [w, s];
  return [w, s, h];
}

function unpackWord(entry) {
  if (typeof entry === 'string') {
    return normalizeWordItem({ word: entry, syllables: '', hint: '' });
  }
  if (Array.isArray(entry)) {
    return normalizeWordItem({
      word: entry[0] || '',
      syllables: entry[1] || '',
      hint: entry[2] || ''
    });
  }
  if (entry && typeof entry === 'object') {
    return normalizeWordItem(entry);
  }
  return null;
}

/**
 * Build a shareable URL containing the user's configuration
 * (Lernwörter, Sätze, Diktattext, LRS/Audio/Gamification-Optionen).
 */
export async function buildConfigShareUrl(state) {
  const payload = {
    v: 1,
    t: 'cfg',
    o: { ...DEFAULT_OPTIONS, ...(state?.options || {}) }
  };
  // Device-specific voice URI rarely matches across devices; omit empty voiceName
  if (!payload.o.voiceName) {
    delete payload.o.voiceName;
  }

  if (!wordsEqualDefault(state?.words)) {
    payload.w = (state.words || []).map(packWord).filter(Boolean);
  }
  if (!sentencesEqualDefault(state?.sentences)) {
    payload.s = (state.sentences || []).map(s => String(s || '').trim()).filter(Boolean);
  }
  if (!dictationEqualDefault(state?.dictation)) {
    payload.d = {
      t: String(state.dictation?.title || 'Mein Diktat').trim() || 'Mein Diktat',
      x: String(state.dictation?.text || '').trim()
    };
  }

  const token = await encodeSharePayload(payload);
  return `${getBaseShareUrl()}#cfg=${token}`;
}

/**
 * Build a shareable URL containing the child's Savanna Score
 * (discovered animals, animal visits, points, streaks, optional display name).
 */
export async function buildScoreShareUrl(state, { playerName = '', effectiveDailyStreak = 0 } = {}) {
  const cleanName = String(playerName || '').trim().slice(0, 32);
  const discovered = Array.isArray(state?.discoveredAnimals)
    ? [...new Set(state.discoveredAnimals.filter(id => VALID_ANIMAL_IDS.has(id)))]
    : [];

  const counts = {};
  if (state?.animalCounts && typeof state.animalCounts === 'object') {
    for (const [id, count] of Object.entries(state.animalCounts)) {
      const n = Math.floor(Number(count));
      if (VALID_ANIMAL_IDS.has(id) && Number.isFinite(n) && n > 0) {
        counts[id] = n;
      }
    }
  }

  const payload = {
    v: 1,
    t: 'score',
    p: Math.max(0, Math.floor(Number(state?.totalPoints) || 0)),
    c: Math.max(0, Math.floor(Number(state?.totalCorrect) || 0)),
    bs: Math.max(0, Math.floor(Number(state?.bestStreak) || 0)),
    ds: Math.max(0, Math.floor(Number(effectiveDailyStreak) || Number(state?.dailyStreak) || 0)),
    bds: Math.max(0, Math.floor(Number(state?.bestDailyStreak) || 0)),
    lp: typeof state?.lastPracticeDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(state.lastPracticeDate)
      ? state.lastPracticeDate
      : null,
    ap: Math.max(0, Math.min(4, Math.floor(Number(state?.animalProgress) || 0))),
    da: discovered,
    ac: counts,
    at: getLocalDateKey()
  };

  if (cleanName) {
    payload.n = cleanName;
  }

  const token = await encodeSharePayload(payload);
  return `${getBaseShareUrl()}#score=${token}`;
}

/**
 * Build a shareable URL containing the FULL backup
 * (configuration + words/sentences/dictation + discovered & visible scene animals + points + streaks).
 */
export async function buildBackupShareUrl(state, { effectiveDailyStreak = 0 } = {}) {
  const opts = { ...DEFAULT_OPTIONS, ...(state?.options || {}) };
  if (!opts.voiceName) delete opts.voiceName;

  const discovered = Array.isArray(state?.discoveredAnimals)
    ? [...new Set(state.discoveredAnimals.map(id => migrateAnimalId(String(id || ''))).filter(id => VALID_ANIMAL_IDS.has(id)))]
    : [];

  const counts = {};
  if (state?.animalCounts && typeof state.animalCounts === 'object') {
    for (const [rawId, count] of Object.entries(state.animalCounts)) {
      const id = migrateAnimalId(String(rawId || ''));
      const n = Math.floor(Number(count));
      if (VALID_ANIMAL_IDS.has(id) && Number.isFinite(n) && n > 0) {
        counts[id] = (counts[id] || 0) + n;
      }
    }
  }

  const scenes = {};
  if (state?.sceneAnimals && typeof state.sceneAnimals === 'object') {
    for (const [rawTheme, list] of Object.entries(state.sceneAnimals)) {
      if (!Array.isArray(list)) continue;
      const themeId = migrateThemeId(String(rawTheme || ''));
      const ids = [...new Set(list.map(id => migrateAnimalId(String(id || ''))).filter(id => VALID_ANIMAL_IDS.has(id)))].slice(0, 15);
      if (ids.length > 0) {
        scenes[themeId] = ids;
      }
    }
  }

  const history = {};
  if (state?.practiceHistory && typeof state.practiceHistory === 'object') {
    for (const [dateKey, count] of Object.entries(state.practiceHistory)) {
      const n = Math.floor(Number(count));
      if (/^\d{4}-\d{2}-\d{2}$/.test(dateKey) && Number.isFinite(n) && n > 0) {
        history[dateKey] = n;
      }
    }
  }

  const payload = {
    v: 1,
    t: 'backup',
    o: opts,
    p: Math.max(0, Math.floor(Number(state?.totalPoints) || 0)),
    c: Math.max(0, Math.floor(Number(state?.totalCorrect) || 0)),
    cs: Math.max(0, Math.floor(Number(state?.currentStreak) || 0)),
    bs: Math.max(0, Math.floor(Number(state?.bestStreak) || 0)),
    ds: Math.max(0, Math.floor(Number(effectiveDailyStreak) || Number(state?.dailyStreak) || 0)),
    bds: Math.max(0, Math.floor(Number(state?.bestDailyStreak) || 0)),
    lp: typeof state?.lastPracticeDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(state.lastPracticeDate)
      ? state.lastPracticeDate
      : null,
    ap: Math.max(0, Math.min(20, Math.floor(Number(state?.animalProgress) || 0))),
    da: discovered,
    ac: counts,
    sa: scenes,
    ph: history,
    at: getLocalDateKey()
  };

  if (!wordsEqualDefault(state?.words)) {
    payload.w = (state.words || []).map(packWord).filter(Boolean);
  }
  if (!sentencesEqualDefault(state?.sentences)) {
    payload.s = (state.sentences || []).map(s => String(s || '').trim()).filter(Boolean);
  }
  if (!dictationEqualDefault(state?.dictation)) {
    payload.d = {
      t: String(state.dictation?.title || 'Mein Diktat').trim() || 'Mein Diktat',
      x: String(state.dictation?.text || '').trim()
    };
  }

  const token = await encodeSharePayload(payload);
  return `${getBaseShareUrl()}#backup=${token}`;
}

/**
 * Parse a #cfg=..., #score=..., or #backup=... hash from the current URL.
 * Returns null if no share hash is present.
 */
export async function parseShareFromHash(rawHash) {
  const hash = String(rawHash || '').trim();
  let kind = null;
  let token = '';

  if (hash.startsWith('#cfg=')) {
    kind = 'cfg';
    token = hash.slice(5);
  } else if (hash.startsWith('#score=')) {
    kind = 'score';
    token = hash.slice(7);
  } else if (hash.startsWith('#backup=')) {
    kind = 'backup';
    token = hash.slice(8);
  } else {
    return null;
  }

  try {
    const raw = await decodeSharePayload(token);
    if (!raw || typeof raw !== 'object') {
      return { type: 'error', message: 'Der geteilte Link ist unvollständig oder beschädigt.' };
    }

    if (kind === 'cfg' && raw.t === 'cfg') {
      const words = Array.isArray(raw.w) && raw.w.length > 0
        ? raw.w.map(unpackWord).filter(Boolean)
        : JSON.parse(JSON.stringify(DEFAULT_WORDS));

      const sentences = Array.isArray(raw.s) && raw.s.length > 0
        ? raw.s.map(s => String(s || '').trim()).filter(Boolean)
        : [...DEFAULT_SENTENCES];

      const dictation = raw.d && typeof raw.d === 'object' && typeof raw.d.x === 'string' && raw.d.x.trim()
        ? {
            title: String(raw.d.t || 'Mein Diktat').trim() || 'Mein Diktat',
            text: raw.d.x.trim()
          }
        : { ...DEFAULT_DICTATION };

      const options = {
        ...DEFAULT_OPTIONS,
        ...(raw.o && typeof raw.o === 'object' ? raw.o : {})
      };
      options.speechRate = Number(options.speechRate) || DEFAULT_OPTIONS.speechRate;
      const dRate = Number(options.dictationRate);
      options.dictationRate = Number.isFinite(dRate) ? Math.min(1.2, Math.max(0.45, dRate)) : DEFAULT_OPTIONS.dictationRate;
      const dPause = Number(options.dictationPauseSec);
      options.dictationPauseSec = Number.isFinite(dPause) ? Math.min(30, Math.max(1, Math.round(dPause))) : DEFAULT_OPTIONS.dictationPauseSec;
      options.theme = migrateThemeId(options.theme);
      const aPer = Number(options.answersPerAnimal);
      options.answersPerAnimal = Number.isFinite(aPer) ? Math.min(20, Math.max(1, Math.round(aPer))) : DEFAULT_OPTIONS.answersPerAnimal;
      const mFlee = Number(options.mistakesBeforeFlee);
      options.mistakesBeforeFlee = Number.isFinite(mFlee) ? Math.min(10, Math.max(1, Math.round(mFlee))) : DEFAULT_OPTIONS.mistakesBeforeFlee;
      if (options.scareMode !== 'pause' && options.scareMode !== 'threshold') {
        options.scareMode = 'threshold';
      }
      options.enterToSubmit = Boolean(options.enterToSubmit);

      return {
        type: 'cfg',
        data: {
          words: words.length > 0 ? words : JSON.parse(JSON.stringify(DEFAULT_WORDS)),
          sentences: sentences.length > 0 ? sentences : [...DEFAULT_SENTENCES],
          dictation,
          options,
          hasCustomWords: Array.isArray(raw.w) && raw.w.length > 0,
          hasCustomSentences: Array.isArray(raw.s) && raw.s.length > 0,
          hasCustomDictation: Boolean(raw.d && typeof raw.d.x === 'string' && raw.d.x.trim())
        }
      };
    }

    if (kind === 'score' && raw.t === 'score') {
      const discoveredAnimals = Array.isArray(raw.da)
        ? [...new Set(raw.da.map(id => migrateAnimalId(String(id))).filter(id => VALID_ANIMAL_IDS.has(id)))]
        : [];
      const animalCounts = {};
      if (raw.ac && typeof raw.ac === 'object') {
        for (const [rawId, count] of Object.entries(raw.ac)) {
          const n = Math.floor(Number(count));
          const id = migrateAnimalId(String(rawId));
          if (VALID_ANIMAL_IDS.has(id) && Number.isFinite(n) && n > 0) {
            animalCounts[id] = (animalCounts[id] || 0) + n;
          }
        }
      }
      for (const id of discoveredAnimals) {
        if (!animalCounts[id]) animalCounts[id] = 1;
      }

      return {
        type: 'score',
        data: {
          playerName: typeof raw.n === 'string' ? raw.n.trim().slice(0, 32) : '',
          totalPoints: Math.max(0, Math.floor(Number(raw.p) || 0)),
          totalCorrect: Math.max(0, Math.floor(Number(raw.c) || 0)),
          bestStreak: Math.max(0, Math.floor(Number(raw.bs) || 0)),
          dailyStreak: Math.max(0, Math.floor(Number(raw.ds) || 0)),
          bestDailyStreak: Math.max(0, Math.floor(Number(raw.bds) || Number(raw.ds) || 0)),
          lastPracticeDate: typeof raw.lp === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.lp) ? raw.lp : null,
          animalProgress: Math.max(0, Math.min(4, Math.floor(Number(raw.ap) || 0))),
          discoveredAnimals,
          animalCounts,
          sharedAt: typeof raw.at === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.at) ? raw.at : null
        }
      };
    }

    if (kind === 'backup' && raw.t === 'backup') {
      const words = Array.isArray(raw.w)
        ? raw.w.map(unpackWord).filter(Boolean)
        : JSON.parse(JSON.stringify(DEFAULT_WORDS));
      const sentences = Array.isArray(raw.s)
        ? raw.s.map(s => String(s || '').trim()).filter(Boolean)
        : [...DEFAULT_SENTENCES];
      const dictation = raw.d && typeof raw.d === 'object' && typeof raw.d.x === 'string' && raw.d.x.trim()
        ? {
            title: String(raw.d.t || 'Mein Diktat').trim() || 'Mein Diktat',
            text: raw.d.x.trim()
          }
        : { ...DEFAULT_DICTATION };

      const options = {
        ...DEFAULT_OPTIONS,
        ...(raw.o && typeof raw.o === 'object' ? raw.o : {})
      };
      options.speechRate = Number(options.speechRate) || DEFAULT_OPTIONS.speechRate;
      const dRate = Number(options.dictationRate);
      options.dictationRate = Number.isFinite(dRate) ? Math.min(1.2, Math.max(0.45, dRate)) : DEFAULT_OPTIONS.dictationRate;
      const dPause = Number(options.dictationPauseSec);
      options.dictationPauseSec = Number.isFinite(dPause) ? Math.min(30, Math.max(1, Math.round(dPause))) : DEFAULT_OPTIONS.dictationPauseSec;
      options.theme = migrateThemeId(options.theme);
      const aPer = Number(options.answersPerAnimal);
      options.answersPerAnimal = Number.isFinite(aPer) ? Math.min(20, Math.max(1, Math.round(aPer))) : DEFAULT_OPTIONS.answersPerAnimal;
      const mFlee = Number(options.mistakesBeforeFlee);
      options.mistakesBeforeFlee = Number.isFinite(mFlee) ? Math.min(10, Math.max(1, Math.round(mFlee))) : DEFAULT_OPTIONS.mistakesBeforeFlee;
      if (options.scareMode !== 'pause' && options.scareMode !== 'threshold') {
        options.scareMode = 'threshold';
      }
      options.enterToSubmit = Boolean(options.enterToSubmit);

      const discoveredAnimals = Array.isArray(raw.da)
        ? [...new Set(raw.da.map(id => migrateAnimalId(String(id || ''))).filter(id => VALID_ANIMAL_IDS.has(id)))]
        : [];

      const animalCounts = {};
      if (raw.ac && typeof raw.ac === 'object') {
        for (const [rawId, count] of Object.entries(raw.ac)) {
          const n = Math.floor(Number(count));
          const id = migrateAnimalId(String(rawId || ''));
          if (VALID_ANIMAL_IDS.has(id) && Number.isFinite(n) && n > 0) {
            animalCounts[id] = (animalCounts[id] || 0) + n;
          }
        }
      }
      for (const id of discoveredAnimals) {
        if (!animalCounts[id]) animalCounts[id] = 1;
      }

      const sceneAnimals = {};
      if (raw.sa && typeof raw.sa === 'object') {
        for (const [rawTheme, list] of Object.entries(raw.sa)) {
          if (!Array.isArray(list)) continue;
          const themeId = migrateThemeId(String(rawTheme || ''));
          if (themeId === '__proto__' || themeId === 'constructor' || themeId === 'prototype') continue;
          const ids = [...new Set(list.map(id => migrateAnimalId(String(id || ''))).filter(id => VALID_ANIMAL_IDS.has(id)))].slice(0, 15);
          if (ids.length > 0) {
            sceneAnimals[themeId] = [...new Set([...(sceneAnimals[themeId] || []), ...ids])].slice(0, 15);
          }
        }
      }

      const practiceHistory = {};
      if (raw.ph && typeof raw.ph === 'object') {
        for (const [dateKey, count] of Object.entries(raw.ph)) {
          const n = Math.floor(Number(count));
          if (/^\d{4}-\d{2}-\d{2}$/.test(dateKey) && Number.isFinite(n) && n > 0) {
            practiceHistory[dateKey] = n;
          }
        }
      }

      return {
        type: 'backup',
        data: {
          words: words.length > 0 ? words : JSON.parse(JSON.stringify(DEFAULT_WORDS)),
          sentences: sentences.length > 0 ? sentences : [...DEFAULT_SENTENCES],
          dictation,
          options,
          discoveredAnimals,
          animalCounts,
          sceneAnimals,
          totalPoints: Math.max(0, Math.floor(Number(raw.p) || 0)),
          totalCorrect: Math.max(0, Math.floor(Number(raw.c) || 0)),
          currentStreak: Math.max(0, Math.floor(Number(raw.cs) || 0)),
          bestStreak: Math.max(0, Math.floor(Number(raw.bs) || 0)),
          dailyStreak: Math.max(0, Math.floor(Number(raw.ds) || 0)),
          bestDailyStreak: Math.max(0, Math.floor(Number(raw.bds) || Number(raw.ds) || 0)),
          lastPracticeDate: typeof raw.lp === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.lp) ? raw.lp : null,
          animalProgress: Math.max(0, Math.min(options.answersPerAnimal - 1, Math.floor(Number(raw.ap) || 0))),
          practiceHistory,
          sharedAt: typeof raw.at === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.at) ? raw.at : null
        }
      };
    }

    return { type: 'error', message: 'Dieser Link enthält keine gültigen Entdecker-Checker-Daten.' };
  } catch (err) {
    return {
      type: 'error',
      message: `Der geteilte Link konnte nicht gelesen werden (${err.message || 'ungültiges Format'}).`
    };
  }
}
