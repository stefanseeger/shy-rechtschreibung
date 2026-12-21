/**
 * localStorage persistence for Savannen-Wörter.
 * Keeps custom words, sentences, LRS/savanna options, and discovered Tierbuch animals.
 */

import { DEFAULT_WORDS, DEFAULT_SENTENCES, DEFAULT_OPTIONS } from './data.js';

const STORAGE_KEY = 'savannen_woerter_data_v1';

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function getDefaultState() {
  return {
    version: 1,
    words: clone(DEFAULT_WORDS),
    sentences: clone(DEFAULT_SENTENCES),
    options: clone(DEFAULT_OPTIONS),
    discoveredAnimals: [],
    bestStreak: 0,
    totalCorrect: 0,
    totalPoints: 0,
    animalCounts: {}
  };
}

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return getDefaultState();
    }
    const parsed = JSON.parse(raw);
    const base = getDefaultState();

    const words = Array.isArray(parsed.words) && parsed.words.length > 0
      ? parsed.words.map(normalizeWordItem).filter(Boolean)
      : base.words;

    const sentences = Array.isArray(parsed.sentences) && parsed.sentences.length > 0
      ? parsed.sentences.map(s => String(s || '').trim()).filter(Boolean)
      : base.sentences;

    const options = {
      ...base.options,
      ...(parsed.options && typeof parsed.options === 'object' ? parsed.options : {})
    };
    options.speechRate = Number(options.speechRate) || base.options.speechRate;

    const discoveredAnimals = Array.isArray(parsed.discoveredAnimals)
      ? [...new Set(parsed.discoveredAnimals.map(String))]
      : [];

    const bestStreak = Number.isFinite(Number(parsed.bestStreak)) && Number(parsed.bestStreak) > 0
      ? Math.floor(Number(parsed.bestStreak))
      : 0;

    const totalCorrect = Number.isFinite(Number(parsed.totalCorrect)) && Number(parsed.totalCorrect) > 0
      ? Math.floor(Number(parsed.totalCorrect))
      : discoveredAnimals.length;

    const totalPoints = Number.isFinite(Number(parsed.totalPoints)) && Number(parsed.totalPoints) > 0
      ? Math.floor(Number(parsed.totalPoints))
      : discoveredAnimals.length * 10;

    const animalCounts = {};
    if (parsed.animalCounts && typeof parsed.animalCounts === 'object') {
      for (const [id, count] of Object.entries(parsed.animalCounts)) {
        const n = Math.floor(Number(count));
        if (Number.isFinite(n) && n > 0) {
          animalCounts[String(id)] = n;
        }
      }
    }
    // Ensure every previously discovered animal has at least 1 sighting recorded
    for (const id of discoveredAnimals) {
      if (!animalCounts[id]) {
        animalCounts[id] = 1;
      }
    }

    return {
      version: 1,
      words: words.length > 0 ? words : base.words,
      sentences: sentences.length > 0 ? sentences : base.sentences,
      options,
      discoveredAnimals,
      bestStreak,
      totalCorrect,
      totalPoints,
      animalCounts
    };
  } catch (err) {
    console.warn('Could not load localStorage state, falling back to defaults:', err);
    return getDefaultState();
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (err) {
    console.warn('Could not save to localStorage:', err);
    return false;
  }
}

export function normalizeWordItem(item) {
  if (typeof item === 'string') {
    const clean = item.trim();
    if (!clean) return null;
    return { word: clean, syllables: '', hint: '' };
  }
  if (!item || typeof item !== 'object') return null;
  const word = String(item.word || '').trim();
  if (!word) return null;
  return {
    word,
    syllables: String(item.syllables || '').trim(),
    hint: String(item.hint || '').trim()
  };
}

/**
 * Parse a sentence string like "Die gelbe [Sonne] scheint warm."
 * Returns { raw, fullText, targetWord, beforeBlank, afterBlank }.
 * If no [brackets] are provided, automatically selects the longest meaningful word!
 */
export function parseSentence(rawSentence) {
  const raw = String(rawSentence || '').trim();
  const bracketMatch = raw.match(/\[([^\]]+)\]/);

  if (bracketMatch) {
    const targetWord = bracketMatch[1].trim();
    const index = bracketMatch.index;
    const beforeBlank = raw.slice(0, index);
    const afterBlank = raw.slice(index + bracketMatch[0].length);
    const fullText = `${beforeBlank}${targetWord}${afterBlank}`;
    return { raw, fullText, targetWord, beforeBlank, afterBlank };
  }

  // Fallback: pick the longest alphabetic word (>= 3 chars) as the cloze target
  const fullText = raw;
  const wordMatches = [...fullText.matchAll(/[A-Za-zÄÖÜäöüß]{3,}/g)];
  if (wordMatches.length === 0) {
    return { raw, fullText, targetWord: fullText, beforeBlank: '', afterBlank: '' };
  }

  // Prefer capitalized nouns (not first word) or longest word
  let chosen = wordMatches[0];
  for (const m of wordMatches) {
    const isCapitalizedMid = m.index > 0 && /^[A-ZÄÖÜ]/.test(m[0]);
    const chosenIsCapMid = chosen.index > 0 && /^[A-ZÄÖÜ]/.test(chosen[0]);
    if (isCapitalizedMid && !chosenIsCapMid) {
      chosen = m;
    } else if (isCapitalizedMid === chosenIsCapMid && m[0].length > chosen[0].length) {
      chosen = m;
    }
  }

  const targetWord = chosen[0];
  const beforeBlank = fullText.slice(0, chosen.index);
  const afterBlank = fullText.slice(chosen.index + targetWord.length);
  return { raw, fullText, targetWord, beforeBlank, afterBlank };
}

/**
 * Convert word array to bulk editable text (one word per line).
 */
export function wordsToBulkText(words) {
  return words.map(w => {
    const parts = [w.word];
    if (w.syllables || w.hint) parts.push(w.syllables || '');
    if (w.hint) parts.push(w.hint);
    return parts.join(' | ');
  }).join('\n');
}

/**
 * Parse bulk editable text back into word objects.
 */
export function bulkTextToWords(text) {
  const lines = String(text || '').split(/\r?\n/);
  const result = [];
  const seen = new Set();

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const parts = trimmed.split('|').map(p => p.trim());
    const word = parts[0];
    if (!word) continue;
    const key = word.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push({
      word,
      syllables: parts[1] || '',
      hint: parts[2] || ''
    });
  }
  return result;
}
