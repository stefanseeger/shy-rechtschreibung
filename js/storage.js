/**
 * localStorage persistence for Savannen-Wörter.
 * Keeps custom words, sentences, LRS/savanna options, and discovered Tierbuch animals.
 */

import { DEFAULT_WORDS, WORD_PRESETS, DEFAULT_SENTENCES, DEFAULT_DICTATION, DEFAULT_OPTIONS } from './data.js?v=18';
import { migrateAnimalId, migrateThemeId } from './themes.js?v=7';

const STORAGE_KEY = 'savannen_woerter_data_v1';

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOffsetDateKey(daysOffset = 0, baseDate = new Date()) {
  const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + daysOffset);
  return getLocalDateKey(d);
}

/**
 * Compute live daily streak status based on local calendar dates.
 */
export function getEffectiveDailyStreak(state, now = new Date()) {
  const today = getLocalDateKey(now);
  const yesterday = getOffsetDateKey(-1, now);
  const last = state?.lastPracticeDate || null;
  const stored = Math.max(0, Math.floor(Number(state?.dailyStreak) || 0));

  if (last === today) {
    return { count: Math.max(1, stored), practicedToday: true, canExtendToday: false };
  }
  if (last === yesterday && stored > 0) {
    return { count: stored, practicedToday: false, canExtendToday: true };
  }
  return { count: 0, practicedToday: false, canExtendToday: false };
}

/**
 * Return normalized daily progress for today along with the configured word/sentence goals.
 */
export function getTodayDailyProgress(state, now = new Date()) {
  const today = getLocalDateKey(now);
  const goalWords = Math.min(50, Math.max(1, Math.round(Number(state?.options?.dailyGoalWords) || 10)));
  const goalSentences = Math.min(30, Math.max(1, Math.round(Number(state?.options?.dailyGoalSentences) || 5)));

  const raw = state?.dailyProgress && typeof state.dailyProgress === 'object' ? state.dailyProgress : null;
  const isToday = raw && raw.date === today;

  const words = isToday ? Math.max(0, Math.floor(Number(raw.words) || 0)) : 0;
  const sentences = isToday ? Math.max(0, Math.floor(Number(raw.sentences) || 0)) : 0;
  const completed = state?.lastPracticeDate === today || (isToday && Boolean(raw.completed));

  return {
    date: today,
    words,
    sentences,
    completed,
    goalWords,
    goalSentences
  };
}

/**
 * Evaluate whether today's accumulated progress satisfies the configured daily goal
 * (at least dailyGoalWords correct words OR dailyGoalSentences correct sentences).
 * Advances dailyStreak once per calendar day when the goal is first met.
 */
export function evaluateDailyGoal(state, now = new Date()) {
  const today = getLocalDateKey(now);
  const yesterday = getOffsetDateKey(-1, now);
  const prog = getTodayDailyProgress(state, now);

  state.dailyProgress = {
    date: today,
    words: prog.words,
    sentences: prog.sentences,
    completed: prog.completed
  };

  if (prog.completed) {
    const count = Math.max(1, Number(state.dailyStreak) || 1);
    state.dailyStreak = count;
    return {
      isFirstToday: false,
      justCompletedGoal: false,
      dailyStreak: count,
      isNewDailyRecord: false,
      dailyBonusPoints: 0,
      todayWords: prog.words,
      todaySentences: prog.sentences,
      goalWords: prog.goalWords,
      goalSentences: prog.goalSentences,
      completed: true
    };
  }

  const metGoal = prog.words >= prog.goalWords || prog.sentences >= prog.goalSentences;
  if (!metGoal) {
    return {
      isFirstToday: false,
      justCompletedGoal: false,
      dailyStreak: getEffectiveDailyStreak(state, now).count,
      isNewDailyRecord: false,
      dailyBonusPoints: 0,
      todayWords: prog.words,
      todaySentences: prog.sentences,
      goalWords: prog.goalWords,
      goalSentences: prog.goalSentences,
      completed: false
    };
  }

  // Daily goal reached for the first time today!
  const nextStreak = state.lastPracticeDate === yesterday
    ? Math.max(1, Number(state.dailyStreak) || 0) + 1
    : 1;

  const prevBest = Math.max(0, Number(state.bestDailyStreak) || 0);
  const isNewDailyRecord = nextStreak > prevBest && nextStreak >= 2;

  state.dailyStreak = nextStreak;
  state.lastPracticeDate = today;
  state.bestDailyStreak = Math.max(prevBest, nextStreak);
  state.dailyProgress.completed = true;

  // Friendly daily practice bonus (15 pts Day 1, 20 pts Day 2, 25 pts Day 3+)
  const dailyBonusPoints = nextStreak >= 3 ? 25 : (nextStreak === 2 ? 20 : 15);

  return {
    isFirstToday: true,
    justCompletedGoal: true,
    dailyStreak: nextStreak,
    isNewDailyRecord,
    dailyBonusPoints,
    todayWords: prog.words,
    todaySentences: prog.sentences,
    goalWords: prog.goalWords,
    goalSentences: prog.goalSentences,
    completed: true
  };
}

/**
 * Record a correct answer ('word' or 'sentence') for today and advance the daily streak
 * once today's configurable goal (e.g. 10 words OR 5 sentences) is reached.
 */
export function recordDailyPractice(state, { kind = 'word', count = 1, now = new Date() } = {}) {
  const today = getLocalDateKey(now);
  const inc = Math.max(1, Math.floor(Number(count) || 1));

  if (!state.practiceHistory || typeof state.practiceHistory !== 'object') {
    state.practiceHistory = {};
  }

  state.practiceHistory[today] = (Number(state.practiceHistory[today]) || 0) + inc;

  // Keep practiceHistory trimmed to the last 60 entries
  const keys = Object.keys(state.practiceHistory).sort();
  if (keys.length > 60) {
    for (const oldKey of keys.slice(0, keys.length - 60)) {
      delete state.practiceHistory[oldKey];
    }
  }

  const prog = getTodayDailyProgress(state, now);
  state.dailyProgress = {
    date: today,
    words: prog.words + (kind === 'sentence' ? 0 : inc),
    sentences: prog.sentences + (kind === 'sentence' ? inc : 0),
    completed: prog.completed
  };

  return evaluateDailyGoal(state, now);
}

/**
 * Split a longer German dictation text cleanly into individual sentences
 * (respecting '.', '!', '?' punctuation as well as line breaks).
 */
export function splitDictationSentences(rawText) {
  const normalized = String(rawText || '').replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  const result = [];
  const paragraphs = normalized.split(/\n+/).map(p => p.trim()).filter(Boolean);

  for (const para of paragraphs) {
    // Split after sentence-ending punctuation followed by whitespace
    const parts = para.match(/[^.!?]+[.!?…]*|[^.!?]+$/g) || [para];
    for (const part of parts) {
      const clean = part.replace(/\s+/g, ' ').trim();
      if (clean) result.push(clean);
    }
  }
  return result;
}

function stripLeadingArticle(word) {
  return String(word || '').trim().replace(/^(der|die|das)\s+/i, '').trim();
}

/**
 * One-time v1 -> v2 migration:
 * 1. Adds proper German articles to already-saved words in localStorage (e.g. "Sonne" -> "die Sonne").
 * 2. Appends all newly added DEFAULT_WORDS (from the 2nd-grade worksheets) without duplicates.
 * 3. Preserves any custom words the parent added manually.
 */
function migrateWordsToV2(existingWords) {
  const catalog = new Map();
  const allKnown = [
    ...DEFAULT_WORDS,
    ...WORD_PRESETS.flatMap(p => p.words || [])
  ];
  for (const entry of allKnown) {
    const bareKey = stripLeadingArticle(entry.word).toLowerCase();
    if (bareKey && !catalog.has(bareKey)) {
      catalog.set(bareKey, entry);
    }
  }

  const migrated = [];
  const seenWords = new Set();

  for (const item of existingWords) {
    const rawWord = String(item.word || '').trim();
    if (!rawWord) continue;

    const hasArticle = /^(der|die|das)\s+/i.test(rawWord);
    const bareKey = stripLeadingArticle(rawWord).toLowerCase();
    const known = catalog.get(bareKey);

    let nextItem = item;
    if (!hasArticle && known) {
      nextItem = {
        word: known.word,
        syllables: known.syllables || item.syllables || '',
        hint: item.hint || known.hint || ''
      };
    }

    const dedupKey = nextItem.word.toLowerCase();
    if (!seenWords.has(dedupKey)) {
      seenWords.add(dedupKey);
      migrated.push(nextItem);
    }
  }

  // Append any new DEFAULT_WORDS not yet present in the user's list
  for (const defWord of DEFAULT_WORDS) {
    const dedupKey = defWord.word.toLowerCase();
    if (!seenWords.has(dedupKey)) {
      seenWords.add(dedupKey);
      migrated.push(clone(defWord));
    }
  }

  return migrated;
}

const LEGACY_INITIAL_WORD_KEYS = new Set([
  'biene', 'schule', 'apfel', 'vogel', 'stern', 'freund',
  'sommer', 'winter', 'bäcker', 'mutter', 'brief', 'tisch',
  'stuhl', 'käfer', 'zebra', 'giraffe', 'elefant', 'löwe'
]);

const LEGACY_INITIAL_SENTENCES = new Set([
  'Die gelbe [Sonne] scheint warm.',
  'Die kleine [Katze] spielt im Gras.',
  'Eine große [Giraffe] frisst grüne Blätter.',
  'Am [Wasser] trinkt ein scheues Zebra.',
  'Mein [Freund] geht heute in die Schule.',
  'Die fleißige [Biene] fliegt zur Blume.',
  'Im [Sommer] essen wir süße Äpfel.',
  'Der kleine [Hund] rennt über die Wiese.',
  'Ein bunter [Vogel] singt im Baum.',
  'Am Abend leuchtet ein heller [Stern].',
  'Der starke [Elefant] hat große Ohren.',
  'In der [Schule] lernen wir neue Wörter.',
  'Der mutige [Löwe] schläft im Schatten.',
  'Im [Winter] tragen wir eine warme Mütze.'
]);

const LEGACY_DICTATION_TITLES = new Set([
  'Morgen in der Savanne',
  'Ein Tag in der Schule',
  'Die Katze im Garten'
]);

/**
 * One-time v2 -> v3 migration:
 * 1. Removes the 18 initial starter words, keeping all 42 worksheet words + any custom parent words.
 * 2. Replaces the 14 old starter sentences with the 25 new worksheet-based sentences (preserving custom ones).
 * 3. Replaces a legacy starter dictation title with the new DEFAULT_DICTATION (preserving custom ones).
 */
function migrateStateToV3({ words, sentences, dictation }) {
  const nextWords = [];
  const seenWords = new Set();

  for (const defWord of DEFAULT_WORDS) {
    const key = defWord.word.toLowerCase();
    if (!seenWords.has(key)) {
      seenWords.add(key);
      nextWords.push(clone(defWord));
    }
  }
  for (const item of words) {
    const bareKey = stripLeadingArticle(item.word).toLowerCase();
    if (LEGACY_INITIAL_WORD_KEYS.has(bareKey)) continue;
    const key = String(item.word || '').trim().toLowerCase();
    if (key && !seenWords.has(key)) {
      seenWords.add(key);
      nextWords.push(item);
    }
  }

  const nextSentences = [];
  const seenSentences = new Set();
  for (const defSentence of DEFAULT_SENTENCES) {
    const key = defSentence.trim().toLowerCase();
    if (!seenSentences.has(key)) {
      seenSentences.add(key);
      nextSentences.push(defSentence);
    }
  }
  for (const s of sentences) {
    const trimmed = String(s || '').trim();
    if (!trimmed || LEGACY_INITIAL_SENTENCES.has(trimmed)) continue;
    const key = trimmed.toLowerCase();
    if (!seenSentences.has(key)) {
      seenSentences.add(key);
      nextSentences.push(trimmed);
    }
  }

  const nextDictation = LEGACY_DICTATION_TITLES.has(dictation?.title)
    ? clone(DEFAULT_DICTATION)
    : dictation;

  return {
    words: nextWords.length > 0 ? nextWords : clone(DEFAULT_WORDS),
    sentences: nextSentences.length > 0 ? nextSentences : clone(DEFAULT_SENTENCES),
    dictation: nextDictation
  };
}

export function getDefaultState() {
  return {
    version: 4,
    words: clone(DEFAULT_WORDS),
    sentences: clone(DEFAULT_SENTENCES),
    dictation: clone(DEFAULT_DICTATION),
    options: clone(DEFAULT_OPTIONS),
    discoveredAnimals: [],
    sceneAnimals: {},
    currentStreak: 0,
    bestStreak: 0,
    totalCorrect: 0,
    totalPoints: 0,
    animalProgress: 0,
    animalCounts: {},
    dailyStreak: 0,
    bestDailyStreak: 0,
    lastPracticeDate: null,
    dailyProgress: null,
    practiceHistory: {},
    hasSeenWelcome: false
  };
}

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return getDefaultState();
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return getDefaultState();
    }
    const base = getDefaultState();
    const storedVersion = Number(parsed.version) || 1;
    const isUnsafeKey = (k) => k === '__proto__' || k === 'constructor' || k === 'prototype';

    let words = Array.isArray(parsed.words) && parsed.words.length > 0
      ? parsed.words.map(normalizeWordItem).filter(Boolean)
      : base.words;

    const needsV2Migration = storedVersion < 2;
    if (needsV2Migration) {
      words = migrateWordsToV2(words);
    }

    let sentences = Array.isArray(parsed.sentences) && parsed.sentences.length > 0
      ? parsed.sentences.map(s => String(s || '').trim()).filter(Boolean)
      : base.sentences;

    let dictation = {
      title: parsed.dictation && typeof parsed.dictation.title === 'string' && parsed.dictation.title.trim()
        ? parsed.dictation.title.trim()
        : base.dictation.title,
      text: parsed.dictation && typeof parsed.dictation.text === 'string' && parsed.dictation.text.trim()
        ? parsed.dictation.text.trim()
        : base.dictation.text
    };

    const needsV3Migration = storedVersion < 3;
    if (needsV3Migration) {
      const migrated = migrateStateToV3({ words, sentences, dictation });
      words = migrated.words;
      sentences = migrated.sentences;
      dictation = migrated.dictation;
    }

    const options = {
      ...base.options,
      ...(parsed.options && typeof parsed.options === 'object' ? parsed.options : {})
    };
    options.speechRate = Number(options.speechRate) || base.options.speechRate;
    const dRate = Number(options.dictationRate);
    options.dictationRate = Number.isFinite(dRate) ? Math.min(1.2, Math.max(0.45, dRate)) : base.options.dictationRate;
    const dPause = Number(options.dictationPauseSec);
    options.dictationPauseSec = Number.isFinite(dPause) ? Math.min(30, Math.max(1, Math.round(dPause))) : base.options.dictationPauseSec;
    const gWords = Number(options.dailyGoalWords);
    options.dailyGoalWords = Number.isFinite(gWords) ? Math.min(50, Math.max(1, Math.round(gWords))) : base.options.dailyGoalWords;
    const gSentences = Number(options.dailyGoalSentences);
    options.dailyGoalSentences = Number.isFinite(gSentences) ? Math.min(30, Math.max(1, Math.round(gSentences))) : base.options.dailyGoalSentences;
    const aPer = Number(options.answersPerAnimal);
    options.answersPerAnimal = Number.isFinite(aPer) ? Math.min(20, Math.max(1, Math.round(aPer))) : base.options.answersPerAnimal;
    const mFlee = Number(options.mistakesBeforeFlee);
    options.mistakesBeforeFlee = Number.isFinite(mFlee) ? Math.min(10, Math.max(1, Math.round(mFlee))) : base.options.mistakesBeforeFlee;
    if (options.scareMode !== 'pause' && options.scareMode !== 'threshold') {
      options.scareMode = 'threshold';
    }
    options.enterToSubmit = Boolean(options.enterToSubmit);

    let needsV4Migration = storedVersion < 4;
    const migratedTheme = migrateThemeId(options.theme);
    if (migratedTheme !== options.theme) {
      options.theme = migratedTheme;
      needsV4Migration = true;
    }

    const rawDiscovered = Array.isArray(parsed.discoveredAnimals)
      ? parsed.discoveredAnimals.map(String).filter(id => id && !isUnsafeKey(id))
      : [];
    const discoveredAnimals = [...new Set(rawDiscovered.map(id => {
      const mapped = migrateAnimalId(id);
      if (mapped !== id) needsV4Migration = true;
      return mapped;
    }))];

    const sceneAnimals = {};
    if (parsed.sceneAnimals && typeof parsed.sceneAnimals === 'object') {
      for (const [themeKey, list] of Object.entries(parsed.sceneAnimals)) {
        if (isUnsafeKey(themeKey)) continue;
        if (Array.isArray(list)) {
          const targetTheme = migrateThemeId(themeKey);
          if (isUnsafeKey(targetTheme)) continue;
          if (targetTheme !== themeKey) needsV4Migration = true;
          const existing = sceneAnimals[targetTheme] || [];
          const mappedList = list.map(rawId => {
            const id = String(rawId || '');
            if (!id || isUnsafeKey(id)) return '';
            const mapped = migrateAnimalId(id);
            if (mapped !== id) needsV4Migration = true;
            return mapped;
          }).filter(Boolean);
          sceneAnimals[targetTheme] = [...new Set([...existing, ...mappedList])].slice(0, 15);
        }
      }
    }

    const currentStreak = Number.isFinite(Number(parsed.currentStreak)) && Number(parsed.currentStreak) > 0
      ? Math.floor(Number(parsed.currentStreak))
      : 0;

    const bestStreak = Math.max(
      currentStreak,
      Number.isFinite(Number(parsed.bestStreak)) && Number(parsed.bestStreak) > 0
        ? Math.floor(Number(parsed.bestStreak))
        : 0
    );

    const totalCorrect = Number.isFinite(Number(parsed.totalCorrect)) && Number(parsed.totalCorrect) > 0
      ? Math.floor(Number(parsed.totalCorrect))
      : discoveredAnimals.length;

    const totalPoints = Number.isFinite(Number(parsed.totalPoints)) && Number(parsed.totalPoints) > 0
      ? Math.floor(Number(parsed.totalPoints))
      : discoveredAnimals.length * 10;

    const rawAnimalProgress = Math.floor(Number(parsed.animalProgress));
    const animalProgress = Number.isFinite(rawAnimalProgress) && rawAnimalProgress >= 0 && rawAnimalProgress < options.answersPerAnimal
      ? rawAnimalProgress
      : 0;

    const animalCounts = {};
    if (parsed.animalCounts && typeof parsed.animalCounts === 'object') {
      for (const [rawId, count] of Object.entries(parsed.animalCounts)) {
        const n = Math.floor(Number(count));
        const id = String(rawId);
        if (!isUnsafeKey(id) && Number.isFinite(n) && n > 0) {
          const targetId = migrateAnimalId(id);
          if (isUnsafeKey(targetId)) continue;
          if (targetId !== id) needsV4Migration = true;
          animalCounts[targetId] = (animalCounts[targetId] || 0) + n;
        }
      }
    }
    // Ensure every previously discovered animal has at least 1 sighting recorded
    for (const id of discoveredAnimals) {
      if (!animalCounts[id]) {
        animalCounts[id] = 1;
      }
    }

    const dailyStreak = Number.isFinite(Number(parsed.dailyStreak)) && Number(parsed.dailyStreak) > 0
      ? Math.floor(Number(parsed.dailyStreak))
      : 0;

    const bestDailyStreak = Number.isFinite(Number(parsed.bestDailyStreak)) && Number(parsed.bestDailyStreak) > 0
      ? Math.floor(Number(parsed.bestDailyStreak))
      : dailyStreak;

    const lastPracticeDate = typeof parsed.lastPracticeDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.lastPracticeDate)
      ? parsed.lastPracticeDate
      : null;

    let dailyProgress = null;
    if (parsed.dailyProgress && typeof parsed.dailyProgress === 'object' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.dailyProgress.date || '')) {
      dailyProgress = {
        date: parsed.dailyProgress.date,
        words: Math.max(0, Math.floor(Number(parsed.dailyProgress.words) || 0)),
        sentences: Math.max(0, Math.floor(Number(parsed.dailyProgress.sentences) || 0)),
        completed: Boolean(parsed.dailyProgress.completed)
      };
    }

    const practiceHistory = {};
    if (parsed.practiceHistory && typeof parsed.practiceHistory === 'object') {
      for (const [dateKey, count] of Object.entries(parsed.practiceHistory)) {
        const n = Math.floor(Number(count));
        if (/^\d{4}-\d{2}-\d{2}$/.test(dateKey) && Number.isFinite(n) && n > 0) {
          practiceHistory[dateKey] = n;
        }
      }
    }

    const result = {
      version: 4,
      words: words.length > 0 ? words : base.words,
      sentences: sentences.length > 0 ? sentences : base.sentences,
      dictation,
      options,
      discoveredAnimals,
      sceneAnimals,
      currentStreak,
      bestStreak,
      totalCorrect,
      totalPoints,
      animalProgress,
      animalCounts,
      dailyStreak,
      bestDailyStreak,
      lastPracticeDate,
      dailyProgress,
      practiceHistory,
      hasSeenWelcome: Boolean(parsed.hasSeenWelcome)
    };

    if (needsV2Migration || needsV3Migration || needsV4Migration) {
      saveState(result);
    }

    return result;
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
