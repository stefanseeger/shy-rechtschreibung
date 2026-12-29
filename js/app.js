/**
 * Entdecker-Checker — Main Application Controller
 * Connects the Shy Safari animal worlds engine, LRS-friendly spelling practice,
 * Tierbuch (field guide), and live localStorage settings editor.
 */

import { WORD_PRESETS, DICTATION_PRESETS, RARITY_TIERS } from './data.js?v=18';
import { THEMES, ALL_ANIMALS, THEME_BACKDROPS, getThemeById, migrateAnimalId, migrateThemeId } from './themes.js?v=7';
import { ALL_ANIMAL_SVGS as ANIMAL_SVGS } from './theme-animals-svg.js?v=4';
import {
  loadState,
  saveState,
  getDefaultState,
  normalizeWordItem,
  parseSentence,
  splitDictationSentences,
  wordsToBulkText,
  bulkTextToWords,
  getLocalDateKey,
  getOffsetDateKey,
  getEffectiveDailyStreak,
  getTodayDailyProgress,
  evaluateDailyGoal,
  recordDailyPractice
} from './storage.js?v=26';
import { audio } from './audio.js?v=9';
import { SavannaEngine } from './savanna.js?v=17';
import {
  buildConfigShareUrl,
  buildScoreShareUrl,
  buildBackupShareUrl,
  parseShareFromHash
} from './share.js?v=20';
import { createQrSvg, downloadQrPng } from './qrcode.js?v=2';
import { MiniGameController } from './minigames.js?v=7';

// ============================================================================
// UTILITY HELPERS (Escaping, German Syllables, Constructive Diff)
// ============================================================================

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Lightweight German syllable splitter fallback for words without manual hyphens.
 * Uses simple Grundschule vowel-group heuristics so parent-added words still get
 * friendly alternating Silbenschrift colors!
 */
function splitGermanSyllables(word, manualSyllables = '') {
  if (manualSyllables && manualSyllables.includes('-')) {
    return manualSyllables.split('-').filter(Boolean);
  }
  const clean = String(word || '').trim();
  if (clean.length <= 4 || clean.includes(' ')) {
    return [clean];
  }

  // Split around vowel nuclei (a, e, i, o, u, ä, ö, ü, ie, ei, au, eu, äu)
  const parts = [];
  const regex = /[^aeiouäöüyAEIOUÄÖÜY]*(?:ie|ei|au|eu|äu|[aeiouäöüyAEIOUÄÖÜY])/g;
  let match;
  let lastIdx = 0;

  while ((match = regex.exec(clean)) !== null) {
    parts.push(match[0]);
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < clean.length) {
    if (parts.length > 0) {
      parts[parts.length - 1] += clean.slice(lastIdx);
    } else {
      parts.push(clean);
    }
  }

  if (parts.length <= 1) return [clean];

  // Shift trailing consonant of cluster so common German splits look natural (e.g. "Son-ne", "Blu-me")
  for (let i = 1; i < parts.length; i++) {
    const m = parts[i].match(/^([^aeiouäöüyAEIOUÄÖÜY]+)/);
    if (m) {
      const cluster = m[1];
      const keepOnset = /(?:sch|ch|ck|st|sp|pf|tr|br|gr|fl|bl|kl|pl|fr|dr|kr)$/i.exec(cluster);
      const onsetLen = keepOnset ? keepOnset[0].length : 1;
      const moveLen = cluster.length - onsetLen;
      if (moveLen > 0) {
        parts[i - 1] += cluster.slice(0, moveLen);
        parts[i] = parts[i].slice(moveLen);
      }
    }
  }

  return parts.filter(Boolean);
}

/**
 * Render a word or sentence in optional German Grundschule two-tone Silbenschrift (blue/red).
 */
function renderSyllableHtml(text, manualSyllables = '', useColors = true) {
  if (!useColors) {
    return escapeHtml(text);
  }

  // If it's a multi-word phrase (e.g. "die Sonne" or a sentence), color each token's syllables
  if (text.includes(' ')) {
    const tokens = text.split(' ');
    const manualTokens = manualSyllables ? manualSyllables.split(' ') : [];
    return tokens.map((token, tIdx) => {
      const tokenManual = manualTokens.length === tokens.length ? manualTokens[tIdx] : '';
      const syls = splitGermanSyllables(token, tokenManual);
      return syls
        .map((s, idx) => `<span class="${idx % 2 === 0 ? 'syl-blue' : 'syl-red'}">${escapeHtml(s)}</span>`)
        .join('');
    }).join(' ');
  }

  const syls = splitGermanSyllables(text, manualSyllables);
  return syls
    .map((s, idx) => `<span class="${idx % 2 === 0 ? 'syl-blue' : 'syl-red'}">${escapeHtml(s)}</span>`)
    .join('');
}

/**
 * Constructive character-by-character comparison (LCS-based) for LRS feedback.
 * Highlights matching letters in calm green and differing letters softly in amber/terracotta.
 */
function buildDiffHtml(typed, expected) {
  const a = [...typed];
  const b = [...expected];
  const m = a.length;
  const n = b.length;

  // DP table for LCS
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  let i = 0;
  let j = 0;
  let html = '';
  while (i < m) {
    if (j < n && a[i] === b[j]) {
      html += `<span class="char-ok">${escapeHtml(a[i])}</span>`;
      i++;
      j++;
    } else if (j < n && dp[i][j + 1] >= dp[i + 1][j]) {
      j++;
    } else {
      html += `<span class="char-diff">${escapeHtml(a[i])}</span>`;
      i++;
    }
  }
  return html;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ============================================================================
// APPLICATION STATE & DOM REFERENCES
// ============================================================================

const SAVANNA_RANKS = [
  { minPoints: 0,   icon: '🧭', title: 'Savannen-Neuling' },
  { minPoints: 50,  icon: '👣', title: 'Spurenleser' },
  { minPoints: 150, icon: '🌿', title: 'Tier-Freund' },
  { minPoints: 300, icon: '🔭', title: 'Savannen-Entdecker' },
  { minPoints: 500, icon: '🦁', title: 'Safari-Profi' },
  { minPoints: 800, icon: '👑', title: 'Savannen-Meister' }
];

function getRankInfo(points) {
  const pts = Math.max(0, Number(points) || 0);
  let idx = 0;
  for (let i = 0; i < SAVANNA_RANKS.length; i++) {
    if (pts >= SAVANNA_RANKS[i].minPoints) idx = i;
  }
  const current = SAVANNA_RANKS[idx];
  const next = SAVANNA_RANKS[idx + 1] || null;
  let progressPct = 100;
  let remaining = 0;
  if (next) {
    const span = next.minPoints - current.minPoints;
    progressPct = Math.min(100, Math.max(0, Math.round(((pts - current.minPoints) / span) * 100)));
    remaining = next.minPoints - pts;
  }
  return { idx, current, next, progressPct, remaining };
}

function getAnswersPerAnimal() {
  const n = Math.round(Number(appState?.options?.answersPerAnimal));
  return Number.isFinite(n) ? Math.min(20, Math.max(1, n)) : 4;
}

function getMistakesBeforeFlee() {
  const n = Math.round(Number(appState?.options?.mistakesBeforeFlee));
  return Number.isFinite(n) ? Math.min(10, Math.max(1, n)) : 3;
}

let appState = loadState();
let currentMode = 'words'; // 'words' | 'cloze' | 'sentences' | 'dictation'
let taskQueue = [];
let currentTask = null;
let awaitingNext = false;
let awaitingNextSince = 0;
let nextActionLabel = 'Weiter zum nächsten Wort';
let streak = Math.max(0, Math.floor(Number(appState.currentStreak) || 0));
let sessionPoints = 0;
let usedHelperOnCurrentTask = false;
let consecutiveMistakes = 0;
let peekTimer = null;
let pointsFloatTimer = null;
let hasUserInteracted = false;
let editingWordIndex = -1;
let editingSentenceIndex = -1;

// Dictation state
let dictationSentences = [];
let dictationIndex = 0;
let dictationCompletedSet = new Set();
let dictationAutoPlaying = false;
let dictationPauseTimer = null;
let dictationCountdownInterval = null;
let dictationFulltextOpen = false;
let isSceneFullscreen = false;

const dom = {
  // Savanna / Climate Stage
  savannaStage: document.getElementById('savanna-stage'),
  btnSceneFullscreen: document.getElementById('btn-scene-fullscreen'),
  btnExitFullscreen: document.getElementById('btn-exit-fullscreen'),
  savannaBackdrop: document.getElementById('savanna-backdrop'),
  themeSwitcherBar: document.getElementById('theme-switcher-bar'),
  animalsLayer: document.getElementById('animals-layer'),
  savannaWhisper: document.getElementById('savanna-whisper'),
  savannaWhisperText: document.getElementById('savanna-whisper-text'),
  dustHaze: document.getElementById('dust-haze'),
  rareShimmer: document.getElementById('rare-shimmer'),
  sceneToast: document.getElementById('scene-toast'),
  activeAnimalsCount: document.getElementById('active-animals-count'),
  activeAnimalsPill: document.getElementById('active-animals-pill'),
  topPointsPill: document.getElementById('top-points-pill'),
  topPointsCount: document.getElementById('top-points-count'),
  pointsFloat: document.getElementById('points-float'),
  topDailyPill: document.getElementById('top-daily-pill'),
  topDailyIcon: document.getElementById('top-daily-icon'),
  topDailyText: document.getElementById('top-daily-text'),
  topStreakPill: document.getElementById('top-streak-pill'),
  topStreakIcon: document.getElementById('top-streak-icon'),
  topStreakText: document.getElementById('top-streak-text'),

  // Top bar
  btnFieldGuide: document.getElementById('btn-field-guide'),
  guideCountBadge: document.getElementById('guide-count-badge'),
  btnSoundToggle: document.getElementById('btn-sound-toggle'),
  iconSoundOn: document.getElementById('icon-sound-on'),
  iconSoundOff: document.getElementById('icon-sound-off'),
  btnSettings: document.getElementById('btn-settings'),

  // Practice Card
  modeTabs: document.querySelectorAll('.mode-tab'),
  streakPanel: document.getElementById('streak-panel'),
  streakIndicator: document.getElementById('streak-indicator'),
  streakLeaves: document.getElementById('streak-leaves'),
  streakText: document.getElementById('streak-text'),
  streakDots: document.querySelectorAll('#streak-dots .streak-dot'),
  streakBest: document.getElementById('streak-best'),
  streakBestText: document.getElementById('streak-best-text'),
  animalProgressStrip: document.getElementById('animal-progress-strip'),
  animalProgressLabel: document.getElementById('animal-progress-label'),
  animalProgressSteps: document.getElementById('animal-progress-steps'),
  btnSpeak: document.getElementById('btn-speak'),
  btnSpeakLabel: document.getElementById('btn-speak-label'),
  btnSpeakSlow: document.getElementById('btn-speak-slow'),
  btnSpeakSlowLabel: document.getElementById('btn-speak-slow-label'),
  btnPeek: document.getElementById('btn-peek'),
  btnPeekLabel: document.getElementById('btn-peek-label'),
  btnHint: document.getElementById('btn-hint'),
  btnHintLabel: document.getElementById('btn-hint-label'),
  dictationBar: document.getElementById('dictation-bar'),
  dictationTitleDisplay: document.getElementById('dictation-title-display'),
  dictationProgressText: document.getElementById('dictation-progress-text'),
  dictationDots: document.getElementById('dictation-dots'),
  btnDictationPlay: document.getElementById('btn-dictation-play'),
  dictationPlayIcon: document.getElementById('dictation-play-icon'),
  dictationPlayLabel: document.getElementById('dictation-play-label'),
  btnDictationPrev: document.getElementById('btn-dictation-prev'),
  btnDictationNext: document.getElementById('btn-dictation-next'),
  btnDictationRestart: document.getElementById('btn-dictation-restart'),
  dictationRateSlider: document.getElementById('dictation-rate-slider'),
  dictationRateValue: document.getElementById('dictation-rate-value'),
  dictationPauseSelect: document.getElementById('dictation-pause-select'),
  btnDictationReveal: document.getElementById('btn-dictation-reveal'),
  dictationStatus: document.getElementById('dictation-status'),
  dictationStatusText: document.getElementById('dictation-status-text'),
  dictationPauseFill: document.getElementById('dictation-pause-fill'),
  dictationFulltext: document.getElementById('dictation-fulltext'),
  taskDisplay: document.getElementById('task-display'),
  peekBanner: document.getElementById('peek-banner'),
  peekWord: document.getElementById('peek-word'),
  peekProgressFill: document.getElementById('peek-progress-fill'),
  hintBanner: document.getElementById('hint-banner'),

  spellingForm: document.getElementById('spelling-form'),
  spellingInput: document.getElementById('spelling-input'),
  btnSubmit: document.getElementById('btn-submit'),
  charKeys: document.querySelectorAll('.char-key'),
  btnSkip: document.getElementById('btn-skip'),

  feedbackBox: document.getElementById('feedback-box'),
  feedbackMain: document.getElementById('feedback-main'),
  feedbackDetail: document.getElementById('feedback-detail'),

  // Scoreboard
  scoreboardSection: document.getElementById('scoreboard-section'),
  scoreboardTitle: document.getElementById('scoreboard-title'),
  scoreboardSubtitle: document.getElementById('scoreboard-subtitle'),
  scoreboardProgressLabel: document.getElementById('scoreboard-progress-label'),
  scoreboardProgressFill: document.getElementById('scoreboard-progress-fill'),
  rankBanner: document.getElementById('rank-banner'),
  rankIcon: document.getElementById('rank-icon'),
  rankTitle: document.getElementById('rank-title'),
  rankNext: document.getElementById('rank-next'),
  rankSessionPoints: document.getElementById('rank-session-points'),
  rankMeterFill: document.getElementById('rank-meter-fill'),
  dailyStreakCard: document.getElementById('daily-streak-card'),
  dailyIcon: document.getElementById('daily-icon'),
  dailyTitle: document.getElementById('daily-title'),
  dailyBestPill: document.getElementById('daily-best-pill'),
  dailySubtitle: document.getElementById('daily-subtitle'),
  dailyWeekStrip: document.getElementById('daily-week-strip'),
  statTilePoints: document.getElementById('stat-tile-points'),
  statTileStreak: document.getElementById('stat-tile-streak'),
  sbDiscovered: document.getElementById('sb-discovered'),
  sbPoints: document.getElementById('sb-points'),
  sbCorrect: document.getElementById('sb-correct'),
  sbBestStreak: document.getElementById('sb-best-streak'),
  scoreboardTiers: document.getElementById('scoreboard-tiers'),

  // Tierbuch modal
  modalGuide: document.getElementById('modal-guide'),
  guideModalTitle: document.getElementById('guide-modal-title'),
  guideSubtitle: document.getElementById('guide-subtitle'),
  guideGrid: document.getElementById('guide-grid'),

  // Settings modal
  modalSettings: document.getElementById('modal-settings'),
  settingsTabs: document.querySelectorAll('.settings-tab'),
  settingsWordsCount: document.getElementById('settings-words-count'),
  settingsSentencesCount: document.getElementById('settings-sentences-count'),
  settingsDictationCount: document.getElementById('settings-dictation-count'),
  settingsGamificationCount: document.getElementById('settings-gamification-count'),
  panelWords: document.getElementById('panel-words'),
  panelSentences: document.getElementById('panel-sentences'),
  panelDictation: document.getElementById('panel-dictation'),
  panelGamification: document.getElementById('panel-gamification'),
  panelOptions: document.getElementById('panel-options'),

  // Dictation settings controls
  dictationPresetChips: document.getElementById('dictation-preset-chips'),
  settingsDictationTitle: document.getElementById('settings-dictation-title'),
  settingsDictationText: document.getElementById('settings-dictation-text'),
  settingsDictationSentenceCount: document.getElementById('settings-dictation-sentence-count'),
  optDictationRate: document.getElementById('opt-dictation-rate'),
  optDictationRateValue: document.getElementById('opt-dictation-rate-value'),
  optDictationPause: document.getElementById('opt-dictation-pause'),
  btnSaveDictation: document.getElementById('btn-save-dictation'),
  btnTestDictationSample: document.getElementById('btn-test-dictation-sample'),

  // Gamification toggles & presets
  btnGamificationAllOn: document.getElementById('btn-gamification-all-on'),
  btnGamificationCalm: document.getElementById('btn-gamification-calm'),
  cardOptRanks: document.getElementById('card-opt-ranks'),
  optAnswersPerAnimal: document.getElementById('opt-answers-per-animal'),
  optEnableMiniGames: document.getElementById('opt-enable-minigames'),
  optEnableWordStreak: document.getElementById('opt-enable-word-streak'),
  optEnableRarityGating: document.getElementById('opt-enable-rarity-gating'),
  optEnablePoints: document.getElementById('opt-enable-points'),
  optEnableRanks: document.getElementById('opt-enable-ranks'),
  optEnableDailyStreak: document.getElementById('opt-enable-daily-streak'),
  dailyGoalInputs: document.getElementById('daily-goal-inputs'),
  optDailyGoalWords: document.getElementById('opt-daily-goal-words'),
  optDailyGoalSentences: document.getElementById('opt-daily-goal-sentences'),
  optEnableScoreboard: document.getElementById('opt-enable-scoreboard'),
  optEnableTierbuch: document.getElementById('opt-enable-tierbuch'),

  newWordInput: document.getElementById('new-word-input'),
  newWordSyllables: document.getElementById('new-word-syllables'),
  newWordHint: document.getElementById('new-word-hint'),
  btnAddWord: document.getElementById('btn-add-word'),
  btnToggleBulkWords: document.getElementById('btn-toggle-bulk-words'),
  bulkWordsBox: document.getElementById('bulk-words-box'),
  bulkWordsTextarea: document.getElementById('bulk-words-textarea'),
  btnSaveBulkWords: document.getElementById('btn-save-bulk-words'),
  btnCancelBulkWords: document.getElementById('btn-cancel-bulk-words'),
  wordPresetChips: document.getElementById('word-preset-chips'),
  settingsWordsList: document.getElementById('settings-words-list'),

  newSentenceInput: document.getElementById('new-sentence-input'),
  btnAddSentence: document.getElementById('btn-add-sentence'),
  btnToggleBulkSentences: document.getElementById('btn-toggle-bulk-sentences'),
  bulkSentencesBox: document.getElementById('bulk-sentences-box'),
  bulkSentencesTextarea: document.getElementById('bulk-sentences-textarea'),
  btnSaveBulkSentences: document.getElementById('btn-save-bulk-sentences'),
  btnCancelBulkSentences: document.getElementById('btn-cancel-bulk-sentences'),
  settingsSentencesList: document.getElementById('settings-sentences-list'),

  optScareMode: document.getElementById('opt-scare-mode'),
  mistakesFleeInputs: document.getElementById('mistakes-flee-inputs'),
  optMistakesBeforeFlee: document.getElementById('opt-mistakes-before-flee'),
  optCaseMode: document.getElementById('opt-case-mode'),
  optEnterToSubmit: document.getElementById('opt-enter-to-submit'),
  optSyllableColors: document.getElementById('opt-syllable-colors'),
  optAutoSpeak: document.getElementById('opt-auto-speak'),
  optSpeechRate: document.getElementById('opt-speech-rate'),
  optVoiceSelect: document.getElementById('opt-voice-select'),
  btnTestVoice: document.getElementById('btn-test-voice'),
  optSoundEnabled: document.getElementById('opt-sound-enabled'),
  btnExportJson: document.getElementById('btn-export-json'),
  inputImportJson: document.getElementById('input-import-json'),
  btnResetDefaults: document.getElementById('btn-reset-defaults'),
  settingsSaveStatus: document.getElementById('settings-save-status'),

  // Link Sharing (Config & Score)
  btnShareScore: document.getElementById('btn-share-score'),
  modalShareScore: document.getElementById('modal-share-score'),
  shareScoreSummary: document.getElementById('share-score-summary'),
  shareScoreName: document.getElementById('share-score-name'),
  scoreShareUrl: document.getElementById('score-share-url'),
  btnCopyScoreLink: document.getElementById('btn-copy-score-link'),
  btnNativeShareScore: document.getElementById('btn-native-share-score'),
  scoreCopyStatus: document.getElementById('score-copy-status'),
  scoreQrBox: document.getElementById('score-qr-box'),
  scoreQrSvg: document.getElementById('score-qr-svg'),
  scoreQrNote: document.getElementById('score-qr-note'),
  btnDownloadScoreQr: document.getElementById('btn-download-score-qr'),

  btnShareConfig: document.getElementById('btn-share-config'),
  btnNativeShareConfig: document.getElementById('btn-native-share-config'),
  configShareOutput: document.getElementById('config-share-output'),
  configShareUrl: document.getElementById('config-share-url'),
  btnCopyConfigLink: document.getElementById('btn-copy-config-link'),
  configCopyStatus: document.getElementById('config-copy-status'),
  configQrBox: document.getElementById('config-qr-box'),
  configQrSvg: document.getElementById('config-qr-svg'),
  configQrNote: document.getElementById('config-qr-note'),
  btnDownloadConfigQr: document.getElementById('btn-download-config-qr'),

  modalIncomingShare: document.getElementById('modal-incoming-share'),
  incomingShareTitle: document.getElementById('incoming-share-title'),
  incomingShareSubtitle: document.getElementById('incoming-share-subtitle'),
  incomingShareBody: document.getElementById('incoming-share-body'),
  btnIncomingClose: document.getElementById('btn-incoming-close'),
  btnIncomingCancel: document.getElementById('btn-incoming-cancel'),
  btnIncomingApply: document.getElementById('btn-incoming-apply'),

  // Animal Mini-Games Modal
  modalMiniGame: document.getElementById('modal-minigame'),
  miniGameTitle: document.getElementById('minigame-title'),
  miniGameSubtitle: document.getElementById('minigame-subtitle'),
  miniGameStage: document.getElementById('minigame-stage'),
  miniGameStatus: document.getElementById('minigame-status'),
  btnMiniGameAction: document.getElementById('btn-minigame-action'),
  btnMiniGameSkip: document.getElementById('btn-minigame-skip'),

  modalWelcome: document.getElementById('modal-welcome'),
  btnWelcomeStart: document.getElementById('btn-welcome-start'),
  btnWelcomeClose: document.getElementById('btn-welcome-close'),
  btnShowWelcome: document.getElementById('btn-show-welcome'),

  btnExportQr: document.getElementById('btn-export-qr'),
  modalBackupQr: document.getElementById('modal-backup-qr'),
  backupQrSummary: document.getElementById('backup-qr-summary'),
  backupQrBox: document.getElementById('backup-qr-box'),
  backupQrSvg: document.getElementById('backup-qr-svg'),
  backupQrNote: document.getElementById('backup-qr-note'),
  btnDownloadBackupQr: document.getElementById('btn-download-backup-qr'),
  backupShareUrl: document.getElementById('backup-share-url'),
  btnCopyBackupLink: document.getElementById('btn-copy-backup-link'),
  btnNativeShareBackup: document.getElementById('btn-native-share-backup'),
  backupCopyStatus: document.getElementById('backup-copy-status')
};

// Initialize Savanna / Climate Zone Engine
const savanna = new SavannaEngine({
  layerEl: dom.animalsLayer,
  whisperEl: dom.savannaWhisper,
  dustEl: dom.dustHaze,
  shimmerEl: dom.rareShimmer,
  toastEl: dom.sceneToast,
  countEl: dom.activeAnimalsCount,
  pillEl: dom.activeAnimalsPill,
  onAnimalClick: (animal) => {
    savanna.showToast(`${animal.name}: ${animal.fact}`, animal.rarity === 'rare' || animal.rarity === 'legendary' ? 'rare' : 'normal', 4800);
    if (appState.options.soundEnabled) {
      audio.speak(animal.name, { rate: 0.92 });
    }
  }
});

const miniGame = new MiniGameController({
  modalEl: dom.modalMiniGame,
  titleEl: dom.miniGameTitle,
  subtitleEl: dom.miniGameSubtitle,
  stageEl: dom.miniGameStage,
  statusEl: dom.miniGameStatus,
  actionBtnEl: dom.btnMiniGameAction,
  skipBtnEl: dom.btnMiniGameSkip,
  onSuccessSound: () => audio.playSuccess(),
  onMissSound: () => audio.playStartle(),
  onPlayNote: (freq) => audio.playNote(freq)
});

// ============================================================================
// CLIMATE ZONE THEMES (6 Worlds × 30 Animals = 180 Animals)
// ============================================================================

const SAVANNA_BACKDROP_HTML = dom.savannaBackdrop ? dom.savannaBackdrop.innerHTML : '';

function getActiveTheme() {
  return getThemeById(appState.options?.theme || 'savanna');
}

function getThemeDiscoveredCount(theme) {
  const discoveredSet = new Set(appState.discoveredAnimals || []);
  return theme.animals.filter(a => discoveredSet.has(a.id)).length;
}

function renderThemeSwitcher() {
  if (!dom.themeSwitcherBar) return;
  const activeId = getActiveTheme().id;
  dom.themeSwitcherBar.innerHTML = THEMES.map(theme => {
    const count = getThemeDiscoveredCount(theme);
    const isActive = theme.id === activeId;
    return `
      <button
        type="button"
        class="theme-pill ${isActive ? 'active' : ''}"
        data-theme-id="${theme.id}"
        aria-pressed="${isActive ? 'true' : 'false'}"
        title="${escapeHtml(theme.name)} (${count}/${theme.animals.length} Tiere freigeschaltet)"
      >
        <span aria-hidden="true">${theme.icon}</span>
        <span>${escapeHtml(theme.shortName)}</span>
        <span class="theme-pill-count">${count}/${theme.animals.length}</span>
      </button>
    `;
  }).join('');
}

function persistActiveSceneAnimals() {
  if (!appState.sceneAnimals || typeof appState.sceneAnimals !== 'object') {
    appState.sceneAnimals = {};
  }
  const themeId = getActiveTheme().id;
  appState.sceneAnimals[themeId] = savanna.getActiveAnimalIds();
  saveState(appState);
}

function applyTheme(themeId, { persist = true, showToast = false } = {}) {
  const theme = getThemeById(themeId);
  if (persist) {
    appState.options.theme = theme.id;
    saveState(appState);
  }

  document.documentElement.dataset.theme = theme.id;

  if (dom.savannaBackdrop) {
    dom.savannaBackdrop.innerHTML = theme.id === 'savanna'
      ? SAVANNA_BACKDROP_HTML
      : (THEME_BACKDROPS[theme.id] || SAVANNA_BACKDROP_HTML);
  }

  savanna.setTheme(theme.id);
  const savedSceneIds = appState.sceneAnimals?.[theme.id] || [];
  if (savedSceneIds.length > 0) {
    savanna.restoreAnimals(savedSceneIds);
  }

  if (dom.scoreboardTitle) {
    dom.scoreboardTitle.textContent = `${theme.icon} ${theme.scoreboardTitle}`;
  }
  if (dom.guideModalTitle) {
    dom.guideModalTitle.textContent = `${theme.icon} ${theme.guideTitle}`;
  }

  updateTierbuchBadge();
  updateAnimalProgressDisplay();
  renderThemeSwitcher();
  renderScoreboard();

  if (showToast) {
    savanna.showToast(`${theme.icon} Klimazone: ${theme.name} (${theme.animals.length} Tiere zum Entdecken!)`, 'rare', 3600);
  }
}

// ============================================================================
// DIKTAT ENGINE (Sentence-by-Sentence with Pauses & Adjustable Speed)
// ============================================================================

function formatSpeedLabel(rate) {
  return `${Number(rate || 0.74).toFixed(2).replace('.', ',')}×`;
}

function syncDictationSentences({ resetProgress = false } = {}) {
  dictationSentences = splitDictationSentences(appState.dictation?.text || '');
  if (resetProgress || dictationIndex >= dictationSentences.length) {
    dictationIndex = 0;
  }
  if (resetProgress) {
    dictationCompletedSet = new Set();
  }
  if (dom.settingsDictationCount) {
    dom.settingsDictationCount.textContent = String(dictationSentences.length);
  }
}

function syncDictationTuningControls() {
  const rate = Number(appState.options.dictationRate || 0.74);
  const pauseSec = Number(appState.options.dictationPauseSec || 6);
  const label = formatSpeedLabel(rate);

  if (dom.dictationRateSlider) dom.dictationRateSlider.value = String(rate);
  if (dom.dictationRateValue) dom.dictationRateValue.textContent = label;
  if (dom.dictationPauseSelect) dom.dictationPauseSelect.value = String(pauseSec);

  if (dom.optDictationRate) dom.optDictationRate.value = String(rate);
  if (dom.optDictationRateValue) dom.optDictationRateValue.textContent = label;
  if (dom.optDictationPause) dom.optDictationPause.value = String(pauseSec);
}

function stopDictationPlayback({ stopAudio = true } = {}) {
  dictationAutoPlaying = false;
  window.clearTimeout(dictationPauseTimer);
  window.clearInterval(dictationCountdownInterval);
  dictationPauseTimer = null;
  dictationCountdownInterval = null;

  if (stopAudio) {
    audio.stopSpeaking();
    dom.btnSpeak?.classList.remove('speaking');
  }

  if (dom.btnDictationPlay) {
    dom.btnDictationPlay.classList.remove('playing');
  }
  if (dom.dictationPlayIcon) dom.dictationPlayIcon.textContent = '▶';
  if (dom.dictationPlayLabel) dom.dictationPlayLabel.textContent = 'Diktat abspielen';
  if (dom.dictationStatus) dom.dictationStatus.classList.add('hidden');
}

function isUsingPresetDictation() {
  const title = (appState.dictation?.title || '').trim();
  return DICTATION_PRESETS.findIndex(p => p.title === title);
}

function syncModeButtonLabels() {
  const isDictation = currentMode === 'dictation';
  if (dom.btnSpeakLabel) dom.btnSpeakLabel.textContent = isDictation ? 'Satz vorlesen' : 'Vorlesen';
  if (dom.btnSpeakSlowLabel) dom.btnSpeakSlowLabel.textContent = isDictation ? 'Satz langsam' : 'Langsam';
  if (dom.btnPeekLabel) dom.btnPeekLabel.textContent = isDictation ? 'Satz kurz zeigen' : 'Kurz zeigen';
  if (dom.btnHintLabel) dom.btnHintLabel.textContent = isDictation ? 'Satz-Tipp' : 'Tipp';
}

function renderDictationBar() {
  const isDictation = currentMode === 'dictation';
  dom.dictationBar?.classList.toggle('hidden', !isDictation);
  if (!isDictation) return;

  const total = dictationSentences.length;
  const title = appState.dictation?.title || 'Mein Diktat';

  if (dom.dictationTitleDisplay) {
    dom.dictationTitleDisplay.textContent = `📖 ${title}`;
  }
  if (dom.dictationProgressText) {
    dom.dictationProgressText.textContent = total > 0
      ? `Vorlesen: Satz ${dictationIndex + 1} von ${total}`
      : 'Kein Diktattext';
  }
  if (dom.dictationDots) {
    dom.dictationDots.innerHTML = dictationSentences.map((_, idx) => {
      const done = dictationCompletedSet.has(idx);
      const isCur = idx === dictationIndex;
      return `<button type="button" class="dictation-dot ${done ? 'done' : ''} ${isCur ? 'current' : ''}" data-dict-idx="${idx}" title="Satz ${idx + 1} vorlesen" aria-label="Satz ${idx + 1} vorlesen">${idx + 1}</button>`;
    }).join('');
  }
  if (dom.btnDictationPrev) dom.btnDictationPrev.disabled = dictationIndex <= 0;
  if (dom.btnDictationNext) dom.btnDictationNext.disabled = dictationIndex >= total - 1;

  syncDictationTuningControls();
  renderDictationFulltext();
}

function renderDictationFulltext() {
  if (!dom.dictationFulltext) return;
  dom.dictationFulltext.classList.toggle('hidden', !dictationFulltextOpen);
  if (dom.btnDictationReveal) {
    dom.btnDictationReveal.setAttribute('aria-expanded', String(dictationFulltextOpen));
    dom.btnDictationReveal.textContent = dictationFulltextOpen ? '🙈 Lösung verbergen' : '📄 Lösung zeigen';
  }
  if (!dictationFulltextOpen) return;

  const useColors = Boolean(appState.options.syllableColors);
  const spans = dictationSentences
    .map((sentence, idx) => `<span class="dictation-sentence-span ${idx === dictationIndex ? 'active-line' : ''}">${renderSyllableHtml(sentence, '', useColors)}</span>`)
    .join(' ');
  dom.dictationFulltext.innerHTML = `<p class="dictation-fulltext-para">${spans}</p>`;
}

function autoResizeSpellingInput() {
  const el = dom.spellingInput;
  if (!el) return;
  if (!el.value) {
    el.style.height = '';
    return;
  }
  el.style.height = 'auto';
  const borderY = el.offsetHeight - el.clientHeight;
  el.style.height = `${el.scrollHeight + borderY}px`;
}

function setSubmitButtonMode(isNext) {
  if (!dom.btnSubmit) return;
  const isDictation = currentMode === 'dictation';
  dom.btnSubmit.disabled = false;
  dom.btnSubmit.classList.toggle('is-next', Boolean(isNext));
  if (isNext) {
    const label = isDictation
      ? (isUsingPresetDictation() >= 0 ? 'Nächstes Diktat' : 'Nochmal üben')
      : 'Weiter';
    dom.btnSubmit.innerHTML = `
      <span>${label}</span>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="5" y1="12" x2="19" y2="12"/>
        <polyline points="12 5 19 12 12 19"/>
      </svg>
    `;
    dom.btnSubmit.setAttribute('aria-label', nextActionLabel || label);
  } else {
    const label = isDictation ? 'Diktat prüfen' : 'Prüfen';
    dom.btnSubmit.innerHTML = `
      <span>${label}</span>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    `;
    dom.btnSubmit.removeAttribute('aria-label');
  }
}

function selectDictationSentence(index, { shouldSpeak = false } = {}) {
  const total = dictationSentences.length;
  if (total === 0) return;

  dictationIndex = Math.max(0, Math.min(total - 1, index));
  const sentence = dictationSentences[dictationIndex];
  if (currentTask && currentTask.mode === 'dictation') {
    currentTask.speakText = sentence;
    currentTask.currentSentence = sentence;
  }

  renderDictationBar();

  if (shouldSpeak && hasUserInteracted) {
    speakCurrentTask(false);
  }
}

function loadFullDictation({ shouldSpeak = false } = {}) {
  const total = dictationSentences.length;
  dom.spellingForm.classList.add('is-dictation');
  dom.spellingInput.classList.add('is-dictation');
  syncModeButtonLabels();

  if (total === 0) {
    awaitingNext = false;
    setSubmitButtonMode(false);
    dom.feedbackBox.classList.add('hidden');
    dom.spellingForm.classList.remove('has-success', 'has-mistake');
    currentTask = null;
    renderDictationBar();
    dom.taskDisplay.innerHTML = '<span>Noch kein Diktattext hinterlegt. Öffne „Einstellungen → Diktat“!</span>';
    return;
  }

  dictationIndex = 0;
  dictationCompletedSet = new Set();
  awaitingNext = false;
  usedHelperOnCurrentTask = false;
  hidePeek();
  dom.hintBanner.classList.add('hidden');
  dom.feedbackBox.classList.add('hidden');
  dom.spellingForm.classList.remove('has-success', 'has-mistake');
  dom.spellingInput.disabled = false;
  dom.spellingInput.value = '';
  autoResizeSpellingInput();
  dom.spellingInput.classList.remove('input-success', 'input-gentle-warn');
  setSubmitButtonMode(false);

  const fullText = dictationSentences.join(' ');
  const firstSentence = dictationSentences[0];
  currentTask = {
    mode: 'dictation',
    expected: fullText,
    currentSentence: firstSentence,
    syllables: '',
    hint: 'Achte auf Großschreibung und das Satzzeichen am Ende jedes Satzes.',
    speakText: firstSentence
  };

  dom.spellingInput.placeholder = 'Schreibe das ganze Diktat als einen Text hier hinein…';
  const hasPreset = isUsingPresetDictation() >= 0;
  nextActionLabel = hasPreset ? 'Nächstes Diktat' : 'Diktat nochmal üben';
  dom.btnSkip.textContent = hasPreset ? 'Anderes Diktat ↻' : 'Text leeren ↺';
  dom.taskDisplay.innerHTML = `
    <span>Ganzes Diktat (${total} Sätze): Lass dir die Sätze mit Pausen vorlesen und schreibe alles am Stück auf.</span>
    <span class="task-subtext">Mit „Satz zurück / Nächster Satz“ oder den Zahlen 1–${total} hörst du einzelne Sätze erneut — dein Text bleibt erhalten.</span>
  `;

  renderDictationBar();
  updateAnimalProgressDisplay();
  dom.spellingInput.focus({ preventScroll: true });

  if (shouldSpeak && hasUserInteracted) {
    speakCurrentTask(false);
  }
}

function cycleToNextDictation({ shouldSpeak = false } = {}) {
  const presetIdx = isUsingPresetDictation();
  if (presetIdx >= 0 && DICTATION_PRESETS.length > 0) {
    const next = DICTATION_PRESETS[(presetIdx + 1) % DICTATION_PRESETS.length];
    appState.dictation = { title: next.title, text: next.text };
    saveState(appState);
    renderDictationSettings();
    syncDictationSentences({ resetProgress: true });
    loadFullDictation({ shouldSpeak });
  } else {
    loadFullDictation({ shouldSpeak });
  }
}

function startDictationPlayback() {
  if (dictationSentences.length === 0) return;
  hasUserInteracted = true;
  dictationAutoPlaying = true;

  if (dom.btnDictationPlay) dom.btnDictationPlay.classList.add('playing');
  if (dom.dictationPlayIcon) dom.dictationPlayIcon.textContent = '⏸';
  if (dom.dictationPlayLabel) dom.dictationPlayLabel.textContent = 'Diktat pausieren';

  const playStep = (idx) => {
    if (!dictationAutoPlaying) return;
    if (idx >= dictationSentences.length) {
      stopDictationPlayback({ stopAudio: false });
      if (dom.dictationStatus && dom.dictationStatusText) {
        dom.dictationStatusText.textContent = '✓ Alle Sätze wurden vorgelesen! Klicke auf „Diktat prüfen“.';
        dom.dictationStatus.classList.remove('hidden');
        if (dom.dictationPauseFill) {
          dom.dictationPauseFill.style.transition = 'none';
          dom.dictationPauseFill.style.transform = 'scaleX(1)';
        }
      }
      return;
    }

    selectDictationSentence(idx, { shouldSpeak: false });
    const sentence = dictationSentences[idx];
    const total = dictationSentences.length;
    const rate = Number(appState.options.dictationRate || 0.74);

    if (dom.dictationStatus && dom.dictationStatusText) {
      dom.dictationStatusText.textContent = `🔊 Lese Satz ${idx + 1} von ${total} (${formatSpeedLabel(rate)})…`;
      dom.dictationStatus.classList.remove('hidden');
      if (dom.dictationPauseFill) {
        dom.dictationPauseFill.style.transition = 'none';
        dom.dictationPauseFill.style.transform = 'scaleX(0)';
      }
    }

    dom.btnSpeak.classList.add('speaking');
    audio.speak(sentence, {
      rate,
      onEnd: () => {
        dom.btnSpeak.classList.remove('speaking');
        if (!dictationAutoPlaying) return;

        // If that was the last sentence, finish cleanly after a short breath
        if (idx >= total - 1) {
          dictationPauseTimer = window.setTimeout(() => playStep(total), 1200);
          return;
        }

        const pauseSec = Math.max(1, Number(appState.options.dictationPauseSec || 6));
        const pauseMs = pauseSec * 1000;
        let remaining = pauseSec;

        if (dom.dictationStatusText) {
          dom.dictationStatusText.textContent = `✏️ Pause zum Schreiben… noch ${remaining} Sek. bis Satz ${idx + 2}`;
        }
        if (dom.dictationPauseFill) {
          dom.dictationPauseFill.style.transition = 'none';
          dom.dictationPauseFill.style.transform = 'scaleX(1)';
          void dom.dictationPauseFill.offsetWidth;
          dom.dictationPauseFill.style.transition = `transform ${pauseMs}ms linear`;
          dom.dictationPauseFill.style.transform = 'scaleX(0)';
        }

        window.clearInterval(dictationCountdownInterval);
        dictationCountdownInterval = window.setInterval(() => {
          remaining -= 1;
          if (remaining > 0 && dictationAutoPlaying && dom.dictationStatusText) {
            dom.dictationStatusText.textContent = `✏️ Pause zum Schreiben… noch ${remaining} Sek. bis Satz ${idx + 2}`;
          }
        }, 1000);

        dictationPauseTimer = window.setTimeout(() => {
          window.clearInterval(dictationCountdownInterval);
          if (dictationAutoPlaying) {
            playStep(idx + 1);
          }
        }, pauseMs);
      }
    });
  };

  playStep(dictationIndex);
}

// ============================================================================
// PRACTICE ENGINE
// ============================================================================

function refillQueue() {
  if (currentMode === 'words') {
    taskQueue = shuffleArray(appState.words);
  } else {
    taskQueue = shuffleArray(appState.sentences);
  }
}

function nextTask({ shouldSpeak = true } = {}) {
  stopDictationPlayback({ stopAudio: false });

  if (currentMode === 'dictation') {
    syncDictationSentences();
    if (awaitingNext) {
      cycleToNextDictation({ shouldSpeak });
    } else {
      loadFullDictation({ shouldSpeak });
    }
    return;
  }

  dom.dictationBar?.classList.add('hidden');
  dom.spellingForm.classList.remove('is-dictation');
  dom.spellingInput.classList.remove('is-dictation');
  syncModeButtonLabels();
  awaitingNext = false;
  usedHelperOnCurrentTask = false;
  hidePeek();
  dom.hintBanner.classList.add('hidden');
  dom.feedbackBox.classList.add('hidden');
  dom.spellingForm.classList.remove('has-success', 'has-mistake');
  dom.spellingInput.disabled = false;
  dom.spellingInput.value = '';
  autoResizeSpellingInput();
  dom.spellingInput.classList.remove('input-success', 'input-gentle-warn');
  setSubmitButtonMode(false);

  if (taskQueue.length === 0) {
    refillQueue();
  }

  // Guard against empty lists
  if (taskQueue.length === 0) {
    currentTask = null;
    dom.taskDisplay.innerHTML = '<span>Keine Einträge vorhanden. Füge in den Einstellungen neue Wörter hinzu!</span>';
    return;
  }

  // Avoid picking the exact same item twice in a row after reshuffle
  let rawItem = taskQueue.shift();
  if (currentTask && taskQueue.length > 0) {
    const prevKey = currentTask.expected;
    const nextKey = currentMode === 'words' ? rawItem.word : parseSentence(rawItem).fullText;
    if (prevKey === nextKey) {
      taskQueue.push(rawItem);
      rawItem = taskQueue.shift();
    }
  }

  if (currentMode === 'words') {
    currentTask = {
      mode: 'words',
      expected: rawItem.word,
      syllables: rawItem.syllables || '',
      hint: rawItem.hint || '',
      speakText: rawItem.word
    };
    dom.spellingInput.placeholder = 'Schreibe das Wort…';
    nextActionLabel = 'Weiter zum nächsten Wort';
    dom.btnSkip.textContent = 'Anderes Wort ↻';
    dom.taskDisplay.innerHTML = `
      <span>Höre das Wort und schreibe es auf.</span>
      <span class="task-subtext">Du kannst es dir jederzeit vorlesen lassen oder kurz anschauen.</span>
    `;
  } else if (currentMode === 'cloze') {
    const parsed = parseSentence(rawItem);
    // Try to find matching syllables/hint in words list (with or without leading article)
    const targetLower = parsed.targetWord.toLowerCase();
    const matchedWord = appState.words.find(w => {
      const clean = w.word.replace(/^(der|die|das)\s+/i, '').toLowerCase();
      return w.word.toLowerCase() === targetLower || clean === targetLower;
    });
    const matchedSyllables = matchedWord
      ? (matchedWord.syllables || '').replace(/^(der|die|das)\s+/i, '')
      : '';
    currentTask = {
      mode: 'cloze',
      expected: parsed.targetWord,
      syllables: matchedSyllables,
      hint: matchedWord ? matchedWord.hint : '',
      speakText: parsed.fullText,
      parsedSentence: parsed
    };
    dom.spellingInput.placeholder = 'Fehlendes Wort schreiben…';
    nextActionLabel = 'Weiter zum nächsten Satz';
    dom.btnSkip.textContent = 'Anderer Satz ↻';
    dom.taskDisplay.innerHTML = `
      <div>
        ${escapeHtml(parsed.beforeBlank)}<span class="cloze-blank" aria-label="Lücke">_____</span>${escapeHtml(parsed.afterBlank)}
      </div>
      <span class="task-subtext">Welches Wort fehlt in der Lücke?</span>
    `;
  } else {
    const parsed = parseSentence(rawItem);
    currentTask = {
      mode: 'sentences',
      expected: parsed.fullText,
      syllables: '',
      hint: 'Achte auf den großen Anfangsbuchstaben und das Satzzeichen am Ende.',
      speakText: parsed.fullText
    };
    dom.spellingInput.placeholder = 'Schreibe den ganzen Satz…';
    nextActionLabel = 'Weiter zum nächsten Satz';
    dom.btnSkip.textContent = 'Anderer Satz ↻';
    dom.taskDisplay.innerHTML = `
      <span>Höre den ganzen Satz und schreibe ihn auf.</span>
      <span class="task-subtext">Tipp: Mit „Kurz zeigen“ kannst du ihn zuerst lesen und dir merken.</span>
    `;
  }

  updateAnimalProgressDisplay();
  dom.spellingInput.focus({ preventScroll: true });

  if (shouldSpeak && hasUserInteracted && appState.options.autoSpeak) {
    speakCurrentTask(false);
  }
}

function speakCurrentTask(slow = false) {
  if (!currentTask) return;
  let rate;
  if (currentTask.mode === 'dictation') {
    const dRate = Number(appState.options.dictationRate || 0.74);
    rate = slow ? Math.max(0.48, Number((dRate - 0.16).toFixed(2))) : dRate;
  } else {
    rate = slow ? 0.62 : Number(appState.options.speechRate || 0.86);
  }
  dom.btnSpeak.classList.add('speaking');
  audio.speak(currentTask.speakText, {
    rate,
    onEnd: () => dom.btnSpeak.classList.remove('speaking')
  });
}

function showPeek() {
  if (!currentTask) return;
  usedHelperOnCurrentTask = true;
  hidePeek();

  const durationMs = (currentTask.mode === 'sentences' || currentTask.mode === 'dictation') ? 4800 : 3200;
  const peekText = currentTask.mode === 'dictation'
    ? (currentTask.currentSentence || currentTask.expected)
    : currentTask.expected;
  dom.peekWord.innerHTML = renderSyllableHtml(
    peekText,
    currentTask.syllables,
    appState.options.syllableColors
  );
  dom.peekBanner.classList.remove('hidden');

  // Animate progress bar smoothly
  dom.peekProgressFill.style.transition = 'none';
  dom.peekProgressFill.style.transform = 'scaleX(1)';
  void dom.peekProgressFill.offsetWidth;
  dom.peekProgressFill.style.transition = `transform ${durationMs}ms linear`;
  dom.peekProgressFill.style.transform = 'scaleX(0)';

  peekTimer = window.setTimeout(() => {
    hidePeek();
    dom.spellingInput.focus({ preventScroll: true });
  }, durationMs);
}

function hidePeek() {
  window.clearTimeout(peekTimer);
  dom.peekBanner.classList.add('hidden');
}

function showHint() {
  if (!currentTask) return;
  usedHelperOnCurrentTask = true;
  const expected = currentTask.mode === 'dictation'
    ? (currentTask.currentSentence || currentTask.expected)
    : currentTask.expected;
  const parts = [];

  if (currentTask.mode === 'sentences' || currentTask.mode === 'dictation') {
    const words = expected.split(' ');
    const skeleton = words
      .map(w => (w.length > 1 ? `${w[0]}${'·'.repeat(Math.min(w.length - 1, 5))}` : w))
      .join('  ');
    const prefix = currentTask.mode === 'dictation'
      ? `Satz ${dictationIndex + 1} · Wortanfänge:`
      : 'Wortanfänge:';
    parts.push(`<strong>${prefix}</strong> ${escapeHtml(skeleton)}`);
    parts.push(`(${words.length} Wörter)`);
  } else {
    const articleMatch = expected.match(/^(der|die|das)\s+(.+)$/i);
    if (articleMatch) {
      const article = articleMatch[1];
      const noun = articleMatch[2];
      const nounManualSyls = (currentTask.syllables || '').replace(/^(der|die|das)\s+/i, '');
      const syls = splitGermanSyllables(noun, nounManualSyls);
      const firstChunk = noun.slice(0, noun.toLowerCase().startsWith('sch') ? 3 : 1);
      parts.push(`Artikel <strong>„${escapeHtml(article)}“</strong>`);
      parts.push(`Nomen beginnt mit <strong>„${escapeHtml(firstChunk)}“</strong>`);
      if (syls.length > 1) {
        parts.push(`<strong>${syls.length}</strong> Silben (${syls.map(() => '●').join(' ')})`);
      }
    } else {
      const syls = splitGermanSyllables(expected, currentTask.syllables);
      const firstChar = expected.slice(0, expected.toLowerCase().startsWith('sch') ? 3 : 1);
      parts.push(`Beginnt mit <strong>„${escapeHtml(firstChar)}“</strong>`);
      parts.push(`<strong>${expected.length}</strong> Buchstaben`);
      if (syls.length > 1) {
        parts.push(`<strong>${syls.length}</strong> Silben (${syls.map(() => '●').join(' ')})`);
      }
    }
  }

  if (currentTask.hint) {
    parts.push(`<br><em>Merk-Tipp: ${escapeHtml(currentTask.hint)}</em>`);
  }

  dom.hintBanner.innerHTML = parts.join(' · ');
  dom.hintBanner.classList.remove('hidden');
  dom.spellingInput.focus({ preventScroll: true });
}

const GAMIFICATION_KEYS = [
  'enableMiniGames',
  'enableWordStreak',
  'enableRarityGating',
  'enablePoints',
  'enableRanks',
  'enableDailyStreak',
  'enableScoreboard',
  'enableTierbuch'
];

function isGamificationEnabled(key) {
  return appState.options[key] !== false;
}

function applyGamificationVisibility() {
  const wordStreak = isGamificationEnabled('enableWordStreak');
  const points = isGamificationEnabled('enablePoints');
  const ranks = isGamificationEnabled('enableRanks') && points;
  const dailyStreak = isGamificationEnabled('enableDailyStreak');
  const scoreboard = isGamificationEnabled('enableScoreboard');
  const tierbuch = isGamificationEnabled('enableTierbuch');

  dom.streakPanel?.classList.toggle('hidden', !wordStreak);
  if (!wordStreak) {
    dom.topStreakPill?.classList.add('hidden');
  } else {
    dom.topStreakPill?.classList.toggle('hidden', streak < 2);
  }

  dom.topPointsPill?.classList.toggle('hidden', !points);
  dom.statTilePoints?.classList.toggle('hidden', !points);
  dom.statTileStreak?.classList.toggle('hidden', !wordStreak);
  dom.rankBanner?.classList.toggle('hidden', !ranks);
  dom.topDailyPill?.classList.toggle('hidden', !dailyStreak);
  dom.dailyStreakCard?.classList.toggle('hidden', !dailyStreak);
  dom.scoreboardSection?.classList.toggle('hidden', !scoreboard);
  dom.btnFieldGuide?.classList.toggle('hidden', !tierbuch);

  if (dom.cardOptRanks) {
    dom.cardOptRanks.classList.toggle('is-muted', !points);
  }

  if (dom.settingsGamificationCount) {
    const enabledCount = GAMIFICATION_KEYS.filter(k => isGamificationEnabled(k)).length;
    dom.settingsGamificationCount.textContent = `${enabledCount}/${GAMIFICATION_KEYS.length}`;
  }
}

function updateStreakDisplay({ animate = false, isNewRecord = false } = {}) {
  const wordStreakOn = isGamificationEnabled('enableWordStreak');
  const best = appState.bestStreak || 0;

  // Determine tier class, icon, and label matching our 4 rarity unlock tiers (1, 3, 5, 8)
  let tierClass = 'streak-idle';
  let icon = '🌿';
  let label = 'Serie: 0';

  if (streak >= 8) {
    tierClass = 'streak-legendary';
    icon = '👑';
    label = `${streak}er-Serie!`;
  } else if (streak >= 5) {
    tierClass = 'streak-super';
    icon = '✨';
    label = `${streak}er-Serie!`;
  } else if (streak >= 3) {
    tierClass = 'streak-hot';
    icon = '🔥';
    label = `${streak}er-Serie!`;
  } else if (streak >= 1) {
    tierClass = 'streak-warm';
    icon = '🌱';
    label = streak === 1 ? 'Serie: 1' : `${streak}er-Serie`;
  }

  dom.streakIndicator.className = `streak-indicator ${tierClass}`;
  dom.streakLeaves.textContent = icon;
  dom.streakText.textContent = label;

  // Fill 8 milestone dots (3 = Ungewöhnlich, 5 = Selten, 8 = Sehr selten 👑)
  const dotsFilled = Math.min(streak, 8);
  dom.streakDots.forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < dotsFilled);
  });

  if (animate && streak > 0 && wordStreakOn) {
    dom.streakIndicator.classList.remove('streak-pop');
    void dom.streakIndicator.offsetWidth;
    dom.streakIndicator.classList.add('streak-pop');
  }

  // Top savanna bar streak pill (visible once streak >= 2 and word streak enabled)
  if (wordStreakOn && streak >= 2) {
    dom.topStreakIcon.textContent = streak >= 8 ? '👑' : (streak >= 5 ? '✨' : (streak >= 3 ? '🔥' : '🌱'));
    dom.topStreakText.textContent = `${streak}er-Serie`;
    dom.topStreakPill.classList.remove('hidden');
    if (animate) {
      dom.topStreakPill.classList.remove('pop');
      void dom.topStreakPill.offsetWidth;
      dom.topStreakPill.classList.add('pop');
    }
  } else {
    dom.topStreakPill.classList.add('hidden');
  }

  // Persistent personal record badge
  if (best >= 2) {
    dom.streakBestText.textContent = `Rekord: ${best}`;
    dom.streakBest.classList.remove('hidden');
    dom.streakBest.classList.toggle('new-record', isNewRecord);
  } else {
    dom.streakBest.classList.add('hidden');
  }
}

function updateAnimalProgressDisplay({ unlocked = false, animal = null } = {}) {
  const goal = getAnswersPerAnimal();
  const theme = getActiveTheme();
  const progress = unlocked
    ? goal
    : Math.max(0, Math.min(goal - 1, Number(appState.animalProgress) || 0));

  if (dom.animalProgressStrip) {
    dom.animalProgressStrip.classList.toggle('just-unlocked', unlocked);
    dom.animalProgressStrip.title = goal === 1
      ? 'Nach jeder richtigen Antwort kommt ein neues Tier'
      : `Alle ${goal} richtigen Antworten kommt ein neues Tier (bleibt auch bei Fehlern erhalten)`;
  }
  if (dom.animalProgressLabel) {
    if (unlocked && animal) {
      dom.animalProgressLabel.innerHTML = goal === 1
        ? `${escapeHtml(animal.article)} <strong>${escapeHtml(animal.name)}</strong> kommt ${escapeHtml(theme.destinationLabel)}!`
        : `<strong>${goal} / ${goal}</strong> geschafft! ${escapeHtml(animal.article)} <strong>${escapeHtml(animal.name)}</strong> kommt ${escapeHtml(theme.destinationLabel)}!`;
    } else if (goal === 1) {
      dom.animalProgressLabel.innerHTML = 'Nächstes Tier: <strong>jede richtige Antwort</strong>';
    } else {
      const remaining = goal - progress;
      const wordText = remaining === 1 ? 'noch 1 richtige Antwort' : `noch ${remaining} richtige Antworten`;
      dom.animalProgressLabel.innerHTML = `Nächstes Tier: <strong>${progress} / ${goal}</strong> (${wordText})`;
    }
  }
  if (dom.animalProgressSteps) {
    const visibleSlots = Math.min(goal, 10);
    const filledSlots = goal <= 10
      ? progress
      : Math.round((progress / goal) * visibleSlots);
    const dotsHtml = [];
    for (let i = 0; i < visibleSlots; i++) {
      const isGoal = i === visibleSlots - 1;
      const isFilled = isGoal ? (progress >= goal) : (i < filledSlots);
      dotsHtml.push(
        isGoal
          ? `<span class="animal-step-dot animal-step-goal ${isFilled ? 'filled' : ''}">${theme.icon}</span>`
          : `<span class="animal-step-dot ${isFilled ? 'filled' : ''}"></span>`
      );
    }
    dom.animalProgressSteps.innerHTML = dotsHtml.join('');
  }
  if (dom.savannaWhisperText) {
    if (goal === 1) {
      dom.savannaWhisperText.textContent = 'Pssst… die Tiere sind scheu! Schreibe ein Wort richtig, dann traut sich das erste Tier heraus.';
    } else if (progress === 0) {
      dom.savannaWhisperText.textContent = `Pssst… die Tiere sind scheu! Schreibe ${goal} Wörter richtig, dann traut sich das erste Tier heraus.`;
    } else if (!unlocked) {
      const remaining = goal - progress;
      const unit = remaining === 1 ? 'Wort' : 'Wörter';
      dom.savannaWhisperText.textContent = `Pssst… schon ${progress} von ${goal} richtig! Noch ${remaining} ${unit}, dann traut sich das erste Tier heraus.`;
    }
  }
}

function handleSpellingSubmit(event) {
  if (event) event.preventDefault();
  hasUserInteracted = true;

  if (awaitingNext) {
    if (Date.now() - awaitingNextSince < 250) return;
    nextTask({ shouldSpeak: true });
    return;
  }

  if (!currentTask) return;

  const rawTyped = dom.spellingInput.value.trim().replace(/\s+/g, ' ');
  if (!rawTyped) {
    dom.spellingInput.focus({ preventScroll: true });
    speakCurrentTask(false);
    return;
  }

  const expected = currentTask.expected.trim().replace(/\s+/g, ' ');
  const exactMatch = rawTyped === expected;
  const caseInsensitiveMatch = rawTyped.toLowerCase() === expected.toLowerCase();
  const isSuccess = exactMatch || (appState.options.caseMode === 'lenient' && caseInsensitiveMatch);

  if (isSuccess) {
    handleSuccess({ exactMatch, expected });
  } else {
    handleMistake({ rawTyped, expected });
  }
}

function recordAnimalInState(spawnedAnimal) {
  if (!spawnedAnimal) return false;
  if (!appState.animalCounts || typeof appState.animalCounts !== 'object') {
    appState.animalCounts = {};
  }
  appState.animalCounts[spawnedAnimal.id] = (appState.animalCounts[spawnedAnimal.id] || 0) + 1;
  const isNew = !appState.discoveredAnimals.includes(spawnedAnimal.id);
  if (isNew) {
    appState.discoveredAnimals.push(spawnedAnimal.id);
    updateTierbuchBadge();
  }
  if (!appState.sceneAnimals || typeof appState.sceneAnimals !== 'object') {
    appState.sceneAnimals = {};
  }
  appState.sceneAnimals[getActiveTheme().id] = savanna.getActiveAnimalIds();
  return isNew;
}

function handleSuccess({ exactMatch, expected }) {
  hidePeek();
  awaitingNext = true;
  awaitingNextSince = Date.now();
  streak += 1;
  appState.currentStreak = streak;
  consecutiveMistakes = 0;

  const wordStreakOn = isGamificationEnabled('enableWordStreak');
  const rarityGatingOn = isGamificationEnabled('enableRarityGating');
  const pointsOn = isGamificationEnabled('enablePoints');
  const ranksOn = isGamificationEnabled('enableRanks') && pointsOn;
  const dailyStreakOn = isGamificationEnabled('enableDailyStreak');

  let isNewRecord = false;
  if (streak > (appState.bestStreak || 0)) {
    appState.bestStreak = streak;
    isNewRecord = streak >= 2;
  }

  const isLegendaryMilestone = wordStreakOn && rarityGatingOn && (streak === 8 || (streak > 8 && streak % 4 === 0));
  const isRareMilestone = wordStreakOn && rarityGatingOn && streak === 5;
  const isUncommonMilestone = wordStreakOn && rarityGatingOn && streak === 3;

  updateStreakDisplay({ animate: true, isNewRecord });

  dom.spellingInput.classList.remove('input-gentle-warn');
  dom.spellingInput.classList.add('input-success');
  dom.spellingInput.disabled = true;
  setSubmitButtonMode(true);

  // Stop any running auto-dictation timer and mark the whole continuous dictation complete
  const isFullDictation = currentTask.mode === 'dictation';
  const dictationCount = isFullDictation ? Math.max(1, dictationSentences.length) : 1;
  if (isFullDictation) {
    stopDictationPlayback({ stopAudio: false });
    for (let i = 0; i < dictationSentences.length; i++) {
      dictationCompletedSet.add(i);
    }
    renderDictationBar();
  }
  const dictationFinishedNow = isFullDictation && dictationSentences.length > 0;

  // Reveal filled sentence in cloze mode
  if (currentTask.mode === 'cloze' && currentTask.parsedSentence) {
    const p = currentTask.parsedSentence;
    const sylHtml = renderSyllableHtml(p.targetWord, currentTask.syllables, appState.options.syllableColors);
    dom.taskDisplay.innerHTML = `
      <div>${escapeHtml(p.beforeBlank)}<strong>${sylHtml}</strong>${escapeHtml(p.afterBlank)}</div>
    `;
  }

  // Record daily practice first so Day 2+ daily-streak bonus animals can trigger immediately
  const prevRank = getRankInfo(appState.totalPoints || 0);
  const dailyKind = (currentTask.mode === 'sentences' || currentTask.mode === 'dictation') ? 'sentence' : 'word';
  const dailyResult = recordDailyPractice(appState, { kind: dailyKind, count: dictationCount });
  const grantsDailyStreakAnimal = dailyStreakOn && dailyResult.justCompletedGoal && dailyResult.dailyStreak >= 2;

  // Advance cumulative animal unlock counter (configurable, not reset by mistakes or daily bonus animals!)
  const answersPerAnimal = getAnswersPerAnimal();
  const nextAnimalProgress = (Number(appState.animalProgress) || 0) + dictationCount;
  const unlocksAnimalNow = nextAnimalProgress >= answersPerAnimal;
  appState.animalProgress = unlocksAnimalNow ? (nextAnimalProgress % answersPerAnimal) : nextAnimalProgress;

  // Spawn regular animal when cumulative answers threshold is reached
  let animal = null;
  let isNewDiscovery = false;
  if (unlocksAnimalNow) {
    animal = savanna.spawnAnimal(streak, appState.discoveredAnimals, {
      rarityGating: rarityGatingOn
    });
    isNewDiscovery = recordAnimalInState(animal);
  }

  // Spawn an additional bonus animal when completing the daily goal on Day 2+
  let dailyBonusAnimal = null;
  let isDailyAnimalNewDiscovery = false;
  if (grantsDailyStreakAnimal) {
    const dailyEffectiveStreak = Math.max(streak, dailyResult.dailyStreak);
    dailyBonusAnimal = savanna.spawnAnimal(dailyEffectiveStreak, appState.discoveredAnimals, {
      rarityGating: rarityGatingOn
    });
    isDailyAnimalNewDiscovery = recordAnimalInState(dailyBonusAnimal);
  }

  updateAnimalProgressDisplay({ unlocked: unlocksAnimalNow, animal });

  if (animal) {
    if (isLegendaryMilestone) {
      savanna.showToast(`👑 ${streak}er-Serie! Sehr selten: ${animal.article} ${animal.name} besucht deine Savanne!`, 'rare', 5200);
    } else if (isRareMilestone) {
      savanna.showToast(`✨ 5er-Serie! Selten: ${animal.article} ${animal.name} besucht deine Savanne!`, 'rare', 4600);
    } else if (isUncommonMilestone) {
      savanna.showToast(`🔥 3er-Serie! Ungewöhnlich: ${animal.article} ${animal.name} traut sich hervor!`, 'rare', 4000);
    }
  } else {
    if (isLegendaryMilestone) {
      savanna.showToast(`👑 ${streak}er-Serie! Sehr seltene Savannen-Könige sind für dein nächstes Tier freigeschaltet!`, 'rare', 4600);
    } else if (isRareMilestone) {
      savanna.showToast('✨ 5er-Serie! Seltene Tiere sind für dein nächstes Tier freigeschaltet!', 'rare', 4200);
    } else if (isUncommonMilestone) {
      savanna.showToast('🔥 3er-Serie! Ungewöhnliche Tiere sind für dein nächstes Tier freigeschaltet!', 'rare', 3800);
    }
  }

  // Calculate encouraging Savanna points (saved in background even when hidden!)
  const primaryAnimal = animal || dailyBonusAnimal;
  const pointsByRarity = { common: 10, uncommon: 20, rare: 35, legendary: 50 };
  const basePoints = primaryAnimal ? (pointsByRarity[primaryAnimal.rarity] || 10) : 10;
  const streakBonus = wordStreakOn ? (streak >= 8 ? 15 : (streak >= 5 ? 10 : (streak >= 3 ? 5 : 0))) : 0;
  const newDiscoveriesCount = (isNewDiscovery ? 1 : 0) + (isDailyAnimalNewDiscovery ? 1 : 0);
  const discoveryBonus = newDiscoveriesCount * 25;
  const sentenceBonus = (currentTask.mode === 'sentences' || currentTask.mode === 'dictation') ? 10 : 0;
  const dictationCompleteBonus = dictationFinishedNow ? 25 : 0;
  const noHintBonus = !usedHelperOnCurrentTask ? 5 : 0;
  const dailyBonus = dailyStreakOn ? (dailyResult.dailyBonusPoints || 0) : 0;
  const earnedPoints = basePoints + streakBonus + discoveryBonus + sentenceBonus + dictationCompleteBonus + noHintBonus + dailyBonus;

  const breakdownChips = [
    `<span class="points-chip total">+${earnedPoints} ⭐</span>`,
    primaryAnimal
      ? `<span class="points-chip">${escapeHtml(primaryAnimal.rarityLabel)} +${basePoints}</span>`
      : `<span class="points-chip">Richtig +${basePoints}</span>`
  ];
  if (dailyBonus > 0) {
    const dayLabel = dailyResult.dailyStreak === 1 ? 'Heute geübt' : `Tag ${dailyResult.dailyStreak}`;
    breakdownChips.push(`<span class="points-chip">📅 ${dayLabel} +${dailyBonus}</span>`);
  }
  if (dailyBonusAnimal) {
    breakdownChips.push(`<span class="points-chip">🐾 Tage-Serie-Tier</span>`);
  }
  if (streakBonus > 0) breakdownChips.push(`<span class="points-chip">Serie +${streakBonus}</span>`);
  if (discoveryBonus > 0) {
    breakdownChips.push(
      newDiscoveriesCount > 1
        ? `<span class="points-chip">${newDiscoveriesCount} neue Tiere +${discoveryBonus}</span>`
        : `<span class="points-chip">Neues Tier +${discoveryBonus}</span>`
    );
  }
  if (sentenceBonus > 0) {
    breakdownChips.push(`<span class="points-chip">${currentTask.mode === 'dictation' ? 'Diktat' : 'Ganzer Satz'} +${sentenceBonus}</span>`);
  }
  if (dictationCompleteBonus > 0) breakdownChips.push(`<span class="points-chip">📖 Diktat geschafft +${dictationCompleteBonus}</span>`);
  if (noHintBonus > 0) breakdownChips.push(`<span class="points-chip">Ohne Hilfe +${noHintBonus}</span>`);

  sessionPoints += earnedPoints;
  appState.totalCorrect = (appState.totalCorrect || 0) + dictationCount;
  appState.totalPoints = (appState.totalPoints || 0) + earnedPoints;

  saveState(appState);

  const nextRank = getRankInfo(appState.totalPoints);
  const rankedUp = ranksOn && nextRank.idx > prevRank.idx;

  updatePointsDisplay({ gained: pointsOn ? earnedPoints : 0 });
  renderDailyStreak({ justStamped: dailyStreakOn && dailyResult.isFirstToday });
  renderScoreboard({
    justUnlockedId: isDailyAnimalNewDiscovery && dailyBonusAnimal
      ? dailyBonusAnimal.id
      : (isNewDiscovery && animal ? animal.id : null)
  });

  if (dailyBonusAnimal) {
    const bonusNote = pointsOn && dailyBonus > 0 ? ` (+${dailyBonus} ⭐)` : '';
    savanna.showToast(
      `🔥 ${dailyResult.dailyStreak} Tage in Folge! Bonus-Tier: ${dailyBonusAnimal.article} ${dailyBonusAnimal.name} kommt!${bonusNote}`,
      'rare',
      5000
    );
  } else if (dailyStreakOn && dailyResult.justCompletedGoal && !isLegendaryMilestone && !isRareMilestone && !isUncommonMilestone) {
    const bonusNote = pointsOn ? ` (+${dailyBonus} ⭐ Tages-Bonus)` : '';
    const streakMsg = dailyResult.dailyStreak >= 2
      ? `🔥 Tagesziel geschafft! ${dailyResult.dailyStreak} Tage in Folge!${bonusNote}`
      : `📅 Tagesziel geschafft! Tage-Serie gestartet!${bonusNote}`;
    savanna.showToast(streakMsg, 'rare', 4200);
  }

  if (isLegendaryMilestone || animal?.rarity === 'legendary' || dailyBonusAnimal?.rarity === 'legendary' || rankedUp || dictationFinishedNow) {
    audio.playStreakMilestone(true);
  } else if (isRareMilestone || animal?.rarity === 'rare' || dailyBonusAnimal?.rarity === 'rare') {
    audio.playRareSuccess();
  } else if (isUncommonMilestone || unlocksAnimalNow || Boolean(dailyBonusAnimal)) {
    audio.playStreakMilestone(false);
  } else {
    audio.playSuccess();
  }

  const praises = [
    'Wunderbar geschrieben!',
    'Ganz toll gemacht!',
    'Klasse! Das war genau richtig!',
    'Super! Du kommst dem nächsten Tier immer näher!',
    'Bravo! Ganz ruhig und richtig geschrieben!'
  ];
  let praise = praises[Math.floor(Math.random() * praises.length)];
  if (dictationFinishedNow) {
    praise = `Fantastisch! Du hast das ganze Diktat „${appState.dictation?.title || 'Diktat'}“ geschafft!`;
  } else if (rankedUp) {
    praise = `Neuer Rang erreicht: ${nextRank.current.icon} ${nextRank.current.title}!`;
  } else if (dailyBonusAnimal && animal) {
    praise = `🔥 ${dailyResult.dailyStreak} Tage in Folge! Doppelter Besuch — zusätzlich kommt ein Bonus-Tier!`;
  } else if (dailyBonusAnimal) {
    praise = `🔥 ${dailyResult.dailyStreak} Tage in Folge! Du bekommst direkt ein Bonus-Tier!`;
  } else if (animal && isLegendaryMilestone) {
    praise = `Unglaubliche ${streak}er-Serie! Ein sehr seltener Savannen-König kommt!`;
  } else if (animal && isRareMilestone) {
    praise = 'Fantastische 5er-Serie! Ein seltenes Tier kommt!';
  } else if (animal && answersPerAnimal > 1) {
    praise = `${answersPerAnimal} richtige Antworten geschafft! Ein neues Tier kommt!`;
  } else if (isLegendaryMilestone) {
    praise = `Unglaubliche ${streak}er-Serie! Sehr seltene Tiere sind jetzt freigeschaltet!`;
  } else if (isRareMilestone) {
    praise = 'Fantastische 5er-Serie! Seltene Tiere sind jetzt freigeschaltet!';
  } else if (isUncommonMilestone) {
    praise = 'Starke 3er-Serie! Ungewöhnliche Tiere trauen sich jetzt heraus!';
  }

  const formatRarityPrefix = (a) => {
    if (!rarityGatingOn || !a) return '';
    if (a.rarity === 'legendary') return '👑 Sehr selten: ';
    if (a.rarity === 'rare') return '✨ Selten: ';
    if (a.rarity === 'uncommon') return '🌾 Ungewöhnlich: ';
    return '';
  };

  let detailHtml = '';
  const theme = getActiveTheme();
  const canShowUnlockedBadge = isGamificationEnabled('enableScoreboard') || isGamificationEnabled('enableTierbuch');
  if (animal && dailyBonusAnimal) {
    detailHtml = `${formatRarityPrefix(animal)}${animal.article} <strong>${escapeHtml(animal.name)}</strong> ist ${escapeHtml(theme.destinationLabel)} gekommen.`;
    if (isNewDiscovery && canShowUnlockedBadge) {
      detailHtml += ` <strong>Neu freigeschaltet!</strong>`;
    }
    detailHtml += `<br>🔥 <strong>Tage-Serie (Tag ${dailyResult.dailyStreak}) Bonus-Tier:</strong> ${formatRarityPrefix(dailyBonusAnimal)}${dailyBonusAnimal.article} <strong>${escapeHtml(dailyBonusAnimal.name)}</strong> ist zusätzlich gekommen!`;
    if (isDailyAnimalNewDiscovery && canShowUnlockedBadge) {
      detailHtml += ` <strong>Neu freigeschaltet!</strong>`;
    }
  } else if (dailyBonusAnimal) {
    const remaining = answersPerAnimal - nextAnimalProgress;
    const remLabel = remaining === 1 ? 'noch 1 richtige Antwort' : `noch ${remaining} richtige Antworten`;
    detailHtml = `🔥 <strong>Tage-Serie (Tag ${dailyResult.dailyStreak}) Bonus-Tier:</strong> ${formatRarityPrefix(dailyBonusAnimal)}${dailyBonusAnimal.article} <strong>${escapeHtml(dailyBonusAnimal.name)}</strong> ist ${escapeHtml(theme.destinationLabel)} gekommen!`;
    if (isDailyAnimalNewDiscovery && canShowUnlockedBadge) {
      detailHtml += ` <strong>Neu freigeschaltet!</strong>`;
    }
    detailHtml += `<br>🐾 <strong>${nextAnimalProgress} von ${answersPerAnimal}</strong> richtig — ${remLabel} bis zum nächsten regulären Tier!`;
  } else if (animal) {
    detailHtml = `${formatRarityPrefix(animal)}${animal.article} <strong>${escapeHtml(animal.name)}</strong> ist ${escapeHtml(theme.destinationLabel)} gekommen.`;
    if (isNewDiscovery && canShowUnlockedBadge) {
      detailHtml += ` <strong>Neu freigeschaltet!</strong>`;
    }
  } else {
    const remaining = answersPerAnimal - nextAnimalProgress;
    const remLabel = remaining === 1 ? 'noch 1 richtige Antwort' : `noch ${remaining} richtige Antworten`;
    detailHtml = `🐾 <strong>${nextAnimalProgress} von ${answersPerAnimal}</strong> richtig — ${remLabel} bis zum nächsten Tier!`;
  }

  if (wordStreakOn && isNewRecord) {
    detailHtml += ` <strong>🏆 Neuer Rekord: ${streak} in Folge!</strong>`;
  }
  if (pointsOn) {
    detailHtml += `<div class="points-breakdown">${breakdownChips.join('')}</div>`;
  }
  if (!exactMatch && appState.options.caseMode === 'lenient') {
    detailHtml += `<div class="diff-row"><span class="diff-label">Groß/Klein-Tipp:</span><span class="diff-letters">${renderSyllableHtml(expected, currentTask.syllables, appState.options.syllableColors)}</span></div>`;
  }

  dom.feedbackBox.className = 'feedback-box success';
  dom.feedbackMain.textContent = `✓ ${praise}`;
  dom.feedbackDetail.innerHTML = detailHtml;
  dom.spellingForm.classList.remove('has-mistake');
  dom.spellingForm.classList.add('has-success');

  const miniGameAnimal = dailyBonusAnimal || animal;
  if (miniGameAnimal && isGamificationEnabled('enableMiniGames')) {
    const activeTheme = getActiveTheme();
    savanna.setModalPaused(true);
    miniGame.play({ theme: activeTheme, animal: miniGameAnimal }).then(({ won }) => {
      syncModalScenePause();
      if (won && pointsOn) {
        const bonus = 10;
        sessionPoints += bonus;
        appState.totalPoints = (appState.totalPoints || 0) + bonus;
        saveState(appState);
        updatePointsDisplay({ gained: bonus });
        renderScoreboard();
      }
      dom.btnSubmit.focus({ preventScroll: true });
    });
  } else {
    // Focus transformed "Weiter" button after current key event turn so the same Enter press won't advance
    window.setTimeout(() => {
      if (awaitingNext) {
        dom.btnSubmit.focus({ preventScroll: true });
      }
    }, 0);
  }
}

function handleMistake({ rawTyped, expected }) {
  hidePeek();
  streak = 0;
  if ((appState.currentStreak || 0) !== 0) {
    appState.currentStreak = 0;
    saveState(appState);
  }
  consecutiveMistakes += 1;
  updateStreakDisplay();

  dom.spellingInput.classList.remove('input-gentle-warn');
  void dom.spellingInput.offsetWidth;
  dom.spellingInput.classList.add('input-gentle-warn');

  audio.playStartle();

  // Decide Shy Safari scare behavior from parent settings
  const threshold = getMistakesBeforeFlee();
  const canFlee = appState.options.scareMode !== 'pause';
  let scareAction = 'startle-only';
  if (canFlee && consecutiveMistakes >= threshold) {
    scareAction = 'flee';
  }

  const { fledAnimal } = savanna.reactToMistake(scareAction);
  if (fledAnimal) {
    consecutiveMistakes = 0;
    persistActiveSceneAnimals();
  }

  // Friendly, non-shaming LRS feedback (animalProgress stays preserved!)
  const isDictationMistake = currentTask?.mode === 'dictation';
  let headline = isDictationMistake
    ? 'Fast! Schau dir dein Diktat genau an und verbessere die markierten Stellen:'
    : 'Fast! Schau dir das Wort genau an und probier es noch einmal:';
  if (fledAnimal) {
    const mistakeWord = threshold === 1 ? '1 Fehler' : `${threshold} Fehlern`;
    headline = `Ups, nach ${mistakeWord} hat sich ${fledAnimal.defArticle.toLowerCase()} ${fledAnimal.name} erschreckt und ist verschwunden! Schreib es richtig — dein Tier-Fortschritt bleibt erhalten:`;
  } else if (canFlee && savanna.getActiveCount() > 0) {
    const remaining = Math.max(1, threshold - consecutiveMistakes);
    const remLabel = remaining === 1 ? 'noch 1 Fehler' : `noch ${remaining} Fehler`;
    headline = `Die Tiere horchen kurz auf (${consecutiveMistakes}/${threshold} Fehler — bei ${remLabel} verschwindet ein Tier)! Schau genau hin:`;
  } else if (!canFlee && savanna.getActiveCount() > 0) {
    headline = 'Die Tiere horchen kurz auf, aber alle bleiben da! Schau genau hin und probier es noch einmal:';
  }

  const diffHtml = buildDiffHtml(rawTyped, expected);
  const correctHtml = renderSyllableHtml(expected, currentTask.syllables, appState.options.syllableColors);
  const diffClass = isDictationMistake ? 'diff-letters is-long-diff' : 'diff-letters';

  dom.feedbackBox.className = 'feedback-box mistake';
  dom.feedbackMain.textContent = headline;
  dom.feedbackDetail.innerHTML = `
    <div class="diff-row">
      <span class="diff-label">Geschrieben:</span>
      <span class="${diffClass}">${diffHtml}</span>
    </div>
    <div class="diff-row">
      <span class="diff-label">Richtig so:</span>
      <span class="${diffClass}">${correctHtml}</span>
    </div>
  `;
  dom.spellingForm.classList.remove('has-success');
  dom.spellingForm.classList.add('has-mistake');

  // Let child immediately correct their spelling to experience mastery!
  // Never selectAll in Diktat mode so a keypress won't wipe the whole multi-sentence text.
  dom.spellingInput.focus({ preventScroll: true });
  if (!isDictationMistake) {
    dom.spellingInput.select();
  }
}

// ============================================================================
// TIERBUCH (FIELD GUIDE) MODAL
// ============================================================================

function updateTierbuchBadge() {
  const theme = getActiveTheme();
  const count = getThemeDiscoveredCount(theme);
  dom.guideCountBadge.textContent = `${count}/${theme.animals.length}`;
  renderThemeSwitcher();
}

function updatePointsDisplay({ gained = 0 } = {}) {
  const total = appState.totalPoints || 0;
  if (dom.topPointsCount) {
    dom.topPointsCount.textContent = String(total);
  }
  if (gained > 0 && dom.topPointsPill && dom.pointsFloat) {
    dom.topPointsPill.classList.remove('pop');
    void dom.topPointsPill.offsetWidth;
    dom.topPointsPill.classList.add('pop');

    window.clearTimeout(pointsFloatTimer);
    dom.pointsFloat.textContent = `+${gained} ⭐`;
    dom.pointsFloat.classList.remove('show');
    void dom.pointsFloat.offsetWidth;
    dom.pointsFloat.classList.add('show');
    pointsFloatTimer = window.setTimeout(() => {
      dom.pointsFloat.classList.remove('show');
    }, 1400);
  }
}

function renderDailyStreak({ justStamped = false } = {}) {
  const now = new Date();
  const status = getEffectiveDailyStreak(appState, now);
  const prog = getTodayDailyProgress(appState, now);
  const bestDaily = Math.max(appState.bestDailyStreak || 0, status.count);
  const history = appState.practiceHistory || {};

  // Top-bar Daily Streak Pill
  if (dom.topDailyPill && dom.topDailyIcon && dom.topDailyText) {
    dom.topDailyPill.classList.remove('done-today', 'can-extend');
    if (status.practicedToday) {
      dom.topDailyPill.classList.add('done-today');
      dom.topDailyIcon.textContent = status.count >= 3 ? '🔥' : '📅';
      dom.topDailyText.textContent = status.count === 1 ? '1 Tag ✓' : `${status.count} Tage ✓`;
    } else if (status.canExtendToday) {
      dom.topDailyPill.classList.add('can-extend');
      dom.topDailyIcon.textContent = '🔥';
      const progressTag = prog.sentences > 0 && (prog.sentences / prog.goalSentences) >= (prog.words / prog.goalWords)
        ? `${prog.sentences}/${prog.goalSentences} S`
        : `${prog.words}/${prog.goalWords} W`;
      dom.topDailyText.textContent = `${status.count}T · ${progressTag}`;
    } else {
      dom.topDailyIcon.textContent = '📅';
      if (prog.words > 0 || prog.sentences > 0) {
        const progressTag = prog.sentences > 0 && (prog.sentences / prog.goalSentences) >= (prog.words / prog.goalWords)
          ? `${prog.sentences}/${prog.goalSentences} Sätze`
          : `${prog.words}/${prog.goalWords} Wörter`;
        dom.topDailyText.textContent = progressTag;
      } else {
        dom.topDailyText.textContent = `0/${prog.goalWords} W`;
      }
    }

    if (justStamped) {
      dom.topDailyPill.classList.remove('pop');
      void dom.topDailyPill.offsetWidth;
      dom.topDailyPill.classList.add('pop');
    }
  }

  // Scoreboard Daily Streak Card
  if (dom.dailyStreakCard) {
    dom.dailyStreakCard.classList.toggle('active-today', status.practicedToday);
  }
  if (dom.dailyIcon) {
    dom.dailyIcon.textContent = status.count >= 3 ? '🔥' : (status.practicedToday ? '☀️' : '📅');
  }
  if (dom.dailyTitle) {
    dom.dailyTitle.textContent = status.count === 1
      ? 'Tage-Serie: 1 Tag in Folge'
      : `Tage-Serie: ${status.count} Tage in Folge`;
  }
  if (dom.dailyBestPill) {
    if (bestDaily >= 2) {
      dom.dailyBestPill.textContent = `🏆 Rekord: ${bestDaily} Tage`;
      dom.dailyBestPill.classList.remove('hidden');
    } else {
      dom.dailyBestPill.classList.add('hidden');
    }
  }
  if (dom.dailySubtitle) {
    const wWord = prog.goalWords === 1 ? 'Wort' : 'Wörter';
    const sWord = prog.goalSentences === 1 ? 'Satz' : 'Sätze';
    if (status.practicedToday) {
      const doneSummary = prog.words > 0 || prog.sentences > 0
        ? ` (${prog.words} ${prog.words === 1 ? 'Wort' : 'Wörter'}, ${prog.sentences} ${prog.sentences === 1 ? 'Satz' : 'Sätze'} heute)`
        : '';
      dom.dailySubtitle.textContent = `Tagesziel geschafft ✓${doneSummary} — morgen geht die Serie weiter!`;
    } else {
      const remW = Math.max(0, prog.goalWords - prog.words);
      const remS = Math.max(0, prog.goalSentences - prog.sentences);
      const actionHint = status.canExtendToday
        ? `um Tag ${status.count + 1} zu erreichen (+Bonus-Tier 🐾)`
        : 'für die heutige Tage-Serie (+15 ⭐)';
      dom.dailySubtitle.textContent = `Tagesziel: ${prog.words}/${prog.goalWords} ${wWord} oder ${prog.sentences}/${prog.goalSentences} ${sWord} — noch ${remW} ${remW === 1 ? 'Wort' : 'Wörter'} oder ${remS} ${remS === 1 ? 'Satz' : 'Sätze'} ${actionHint}!`;
    }
  }

  // Last 7 days calendar strip (ending with Heute)
  if (dom.dailyWeekStrip) {
    const dayNames = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    const pills = [];
    for (let offset = -6; offset <= 0; offset++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
      const key = getLocalDateKey(d);
      const count = history[key] || 0;
      const isToday = offset === 0;
      const practiced = isToday ? status.practicedToday : count > 0;
      const label = isToday ? 'Heute' : dayNames[d.getDay()];
      const dateStr = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.`;
      const tooltip = isToday
        ? (practiced
          ? `Heute (${dateStr}): Tagesziel erreicht ✓ (${prog.words} W / ${prog.sentences} S)`
          : `Heute (${dateStr}): ${prog.words}/${prog.goalWords} Wörter oder ${prog.sentences}/${prog.goalSentences} Sätze`)
        : (practiced
          ? `${label} (${dateStr}): Tagesziel geschafft ✓`
          : `${label} (${dateStr}): noch nicht geübt`);

      pills.push(`
        <div class="day-pill ${practiced ? 'practiced' : ''} ${isToday ? 'is-today' : ''} ${isToday && justStamped ? 'just-stamped' : ''}" title="${escapeHtml(tooltip)}">
          <span class="day-circle" aria-hidden="true">${practiced ? '✓' : (isToday ? '•' : '')}</span>
          <span class="day-label">${label}</span>
        </div>
      `);
    }
    dom.dailyWeekStrip.innerHTML = pills.join('');
  }
}

function renderScoreboard({ justUnlockedId = null } = {}) {
  if (!dom.scoreboardTiers) return;

  const theme = getActiveTheme();
  const themeAnimals = theme.animals;
  const discoveredSet = new Set(appState.discoveredAnimals);
  const counts = appState.animalCounts || {};
  const total = themeAnimals.length;
  const discoveredCount = themeAnimals.filter(a => discoveredSet.has(a.id)).length;
  const totalAllThemes = discoveredSet.size;
  const percent = total > 0 ? Math.round((discoveredCount / total) * 100) : 0;
  const totalPoints = appState.totalPoints || 0;

  dom.scoreboardProgressLabel.textContent = `${discoveredCount} / ${total} freigeschaltet (${percent} %)`;
  dom.scoreboardProgressFill.style.width = `${percent}%`;
  dom.sbDiscovered.textContent = `${discoveredCount} / ${total}`;
  dom.sbPoints.textContent = String(totalPoints);
  dom.sbCorrect.textContent = String(appState.totalCorrect || 0);
  dom.sbBestStreak.textContent = String(appState.bestStreak || 0);

  // Explorer Rank progress bar & today's session points
  const rank = getRankInfo(totalPoints);
  if (dom.rankIcon) dom.rankIcon.textContent = rank.current.icon;
  if (dom.rankTitle) dom.rankTitle.textContent = `Rang: ${rank.current.title}`;
  if (dom.rankNext) {
    dom.rankNext.textContent = rank.next
      ? `Noch ${rank.remaining} Punkte bis „${rank.next.title}“`
      : 'Höchster Savannen-Rang erreicht! Fantastisch!';
  }
  if (dom.rankSessionPoints) {
    dom.rankSessionPoints.textContent = `Heute: +${sessionPoints} ⭐`;
  }
  if (dom.rankMeterFill) {
    dom.rankMeterFill.style.width = `${rank.progressPct}%`;
  }

  const allThemesNote = totalAllThemes > discoveredCount
    ? ` (Gesamt über alle ${THEMES.length} Welten: ${totalAllThemes} / ${ALL_ANIMALS.length})`
    : '';

  if (discoveredCount === total) {
    dom.scoreboardSubtitle.textContent = `Unglaublich! Du hast alle ${total} Tiere ${theme.locationLabel} freigeschaltet!${allThemesNote}`;
  } else if (discoveredCount === 0) {
    dom.scoreboardSubtitle.textContent = `Schreibe Wörter richtig, um die ${total} Tiere ${theme.locationLabel} Stück für Stück freizuschalten!${allThemesNote}`;
  } else {
    dom.scoreboardSubtitle.textContent = `Schon ${discoveredCount} von ${total} Tieren ${theme.locationLabel} freigeschaltet${allThemesNote} — tippe ein Tier an!`;
  }

  const rarityGatingOn = isGamificationEnabled('enableRarityGating');
  const tierOrder = ['common', 'uncommon', 'rare', 'legendary'];
  dom.scoreboardTiers.innerHTML = tierOrder.map(tierId => {
    const tierMeta = RARITY_TIERS[tierId];
    const animalsInTier = themeAnimals.filter(a => a.rarity === tierId);
    const unlockedInTier = animalsInTier.filter(a => discoveredSet.has(a.id)).length;
    const streakTag = rarityGatingOn && tierMeta.minStreak > 1
      ? `<span class="sb-tier-streak-tag">ab ${tierMeta.minStreak}er-Serie</span>`
      : '';

    const tilesHtml = animalsInTier.map(animal => {
      const unlocked = discoveredSet.has(animal.id);
      const visits = counts[animal.id] || (unlocked ? 1 : 0);
      const svg = ANIMAL_SVGS[animal.id] || '';
      const isJustUnlocked = justUnlockedId === animal.id;
      const lockText = !rarityGatingOn
        ? '🔒'
        : (animal.minStreak >= 8 ? '👑 8' : (animal.minStreak > 1 ? `ab ${animal.minStreak}` : '🔒'));

      return `
        <button
          type="button"
          class="sb-animal-tile ${unlocked ? 'unlocked' : 'locked'} sb-tier-${animal.rarity} ${isJustUnlocked ? 'just-unlocked' : ''}"
          data-sb-animal="${animal.id}"
          aria-label="${unlocked ? `${animal.name} (${visits}x gesehen)` : (rarityGatingOn ? `Noch gesperrt (${animal.rarityLabel}, ab ${animal.minStreak}er-Serie)` : 'Noch gesperrt')}"
        >
          ${unlocked
            ? `<span class="sb-visit-badge" title="${visits}× in der Savanne gesehen">${visits}×</span>`
            : `<span class="sb-lock-badge">${lockText}</span>`
          }
          <span class="sb-animal-art">${svg}</span>
          <span class="sb-animal-name">${unlocked ? escapeHtml(animal.name) : '???'}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="sb-tier-group">
        <div class="sb-tier-header">
          <span class="sb-tier-title">
            <span aria-hidden="true">${tierMeta.icon}</span>
            <span>${escapeHtml(tierMeta.label)}</span>
            ${streakTag}
          </span>
          <span class="sb-tier-count">${unlockedInTier} / ${animalsInTier.length}</span>
        </div>
        <div class="sb-tier-grid">${tilesHtml}</div>
      </div>
    `;
  }).join('');
}

function renderTierbuch() {
  const theme = getActiveTheme();
  const themeAnimals = theme.animals;
  const discoveredSet = new Set(appState.discoveredAnimals);
  const counts = appState.animalCounts || {};
  const total = themeAnimals.length;
  const count = themeAnimals.filter(a => discoveredSet.has(a.id)).length;
  const rarityGatingOn = isGamificationEnabled('enableRarityGating');

  dom.guideSubtitle.textContent = count === total
    ? `Fantastisch! Du hast alle ${total} Tiere ${theme.locationLabel} entdeckt!`
    : (rarityGatingOn
      ? `Du hast schon ${count} von ${total} Tieren ${theme.locationLabel} entdeckt — längere Serien locken seltenere Tiere an!`
      : `Du hast schon ${count} von ${total} scheuen Tieren ${theme.locationLabel} entdeckt!`);

  dom.guideGrid.innerHTML = themeAnimals.map(animal => {
    const found = discoveredSet.has(animal.id);
    const visits = counts[animal.id] || (found ? 1 : 0);
    const rarityClass = `rarity-${animal.rarity}`;
    const cardExtra = animal.rarity === 'legendary' ? 'rarity-card-legendary' : '';
    const svg = ANIMAL_SVGS[animal.id] || '';
    const minStreak = animal.minStreak || 1;

    let badgeText = animal.rarityLabel;
    if (rarityGatingOn) {
      if (animal.rarity === 'legendary') {
        badgeText = `👑 ${animal.rarityLabel} · ab ${minStreak}er-Serie`;
      } else if (minStreak > 1) {
        badgeText = `${animal.rarityLabel} · ab ${minStreak}er-Serie`;
      }
    } else if (animal.rarity === 'legendary') {
      badgeText = `👑 ${animal.rarityLabel}`;
    }

    let lockedHint = 'Schreibe ein Wort richtig, um dieses Tier anzulocken.';
    if (rarityGatingOn) {
      if (minStreak >= 8) {
        lockedHint = `Schaffe eine ${minStreak}er-Serie, um diesen sehr seltenen Savannen-König zu treffen!`;
      } else if (minStreak >= 5) {
        lockedHint = `Schaffe eine ${minStreak}er-Serie, um dieses seltene Tier anzulocken!`;
      } else if (minStreak >= 3) {
        lockedHint = `Schaffe eine ${minStreak}er-Serie, um dieses ungewöhnliche Tier freizuschalten!`;
      }
    }

    return `
      <article class="guide-card ${found ? 'discovered' : 'undiscovered'} ${cardExtra}">
        <div class="guide-art">${svg}</div>
        <div class="guide-name">${found ? `${escapeHtml(animal.name)} (${visits}×)` : '???'}</div>
        <span class="guide-rarity ${rarityClass}">${escapeHtml(badgeText)}</span>
        <p class="guide-fact">${found ? escapeHtml(animal.fact) : escapeHtml(lockedHint)}</p>
      </article>
    `;
  }).join('');
}

// ============================================================================
// SETTINGS MODAL (localStorage Editor for Words, Sentences & Options)
// ============================================================================

function flashSaveStatus(message = '✓ Im Browser gespeichert (localStorage)') {
  dom.settingsSaveStatus.textContent = message;
  dom.settingsSaveStatus.style.opacity = '0.5';
  window.setTimeout(() => {
    dom.settingsSaveStatus.style.opacity = '1';
  }, 120);
}

function persistAndSyncSettings(statusMessage) {
  saveState(appState);
  audio.setSoundEnabled(appState.options.soundEnabled);
  audio.setPreferredVoice(appState.options.voiceName || '');
  updateSoundToggleIcon();
  updateSettingsCounts();
  flashSaveStatus(statusMessage);
}

function updateSettingsCounts() {
  dom.settingsWordsCount.textContent = String(appState.words.length);
  dom.settingsSentencesCount.textContent = String(appState.sentences.length);
  if (dom.settingsDictationCount) {
    dom.settingsDictationCount.textContent = String(splitDictationSentences(appState.dictation?.text || '').length);
  }
}

function updateDictationSentenceBadge(rawText) {
  if (!dom.settingsDictationSentenceCount) return;
  const count = splitDictationSentences(rawText).length;
  dom.settingsDictationSentenceCount.textContent = count === 1 ? '1 Satz erkannt' : `${count} Sätze erkannt`;
}

function renderDictationSettings() {
  if (dom.dictationPresetChips) {
    dom.dictationPresetChips.innerHTML = DICTATION_PRESETS.map(p => `
      <button type="button" class="preset-chip" data-dictation-preset="${p.id}">
        📖 ${escapeHtml(p.label)}
      </button>
    `).join('');
  }
  if (dom.settingsDictationTitle) {
    dom.settingsDictationTitle.value = appState.dictation?.title || '';
  }
  if (dom.settingsDictationText) {
    dom.settingsDictationText.value = appState.dictation?.text || '';
    updateDictationSentenceBadge(dom.settingsDictationText.value);
  }
  syncDictationTuningControls();
}

function renderWordPresets() {
  dom.wordPresetChips.innerHTML = WORD_PRESETS.map(preset => `
    <button type="button" class="preset-chip" data-preset-id="${preset.id}">
      + ${escapeHtml(preset.label)} (${preset.words.length})
    </button>
  `).join('');
}

function renderSettingsWordsList() {
  updateSettingsCounts();
  if (appState.words.length === 0) {
    dom.settingsWordsList.innerHTML = '<li class="editable-item">Noch keine Lernwörter vorhanden.</li>';
    return;
  }

  dom.settingsWordsList.innerHTML = appState.words.map((item, idx) => {
    if (editingWordIndex === idx) {
      return `
        <li class="editable-item">
          <div class="inline-edit-row">
            <input type="text" class="edit-word-val" value="${escapeHtml(item.word)}" placeholder="Lernwort" aria-label="Lernwort">
            <input type="text" class="edit-syl-val" value="${escapeHtml(item.syllables || '')}" placeholder="Silben (z. B. Son-ne)" aria-label="Silben">
            <input type="text" class="edit-hint-val" value="${escapeHtml(item.hint || '')}" placeholder="Merk-Tipp" aria-label="Merk-Tipp">
            <button type="button" class="btn-primary-small" data-save-word="${idx}">Speichern</button>
            <button type="button" class="btn-ghost-small" data-cancel-word>Abbrechen</button>
          </div>
        </li>
      `;
    }

    const metaParts = [];
    if (item.syllables) metaParts.push(`Silben: ${item.syllables}`);
    if (item.hint) metaParts.push(`Tipp: ${item.hint}`);

    return `
      <li class="editable-item">
        <div class="editable-item-main">
          <span class="editable-item-title">${renderSyllableHtml(item.word, item.syllables, appState.options.syllableColors)}</span>
          ${metaParts.length > 0 ? `<span class="editable-item-meta">${escapeHtml(metaParts.join(' · '))}</span>` : ''}
        </div>
        <div class="editable-item-actions">
          <button type="button" class="mini-icon-btn" data-edit-word="${idx}">Bearbeiten</button>
          <button type="button" class="mini-icon-btn delete" data-delete-word="${idx}" aria-label="${escapeHtml(item.word)} löschen">Löschen</button>
        </div>
      </li>
    `;
  }).join('');
}

function renderSettingsSentencesList() {
  updateSettingsCounts();
  if (appState.sentences.length === 0) {
    dom.settingsSentencesList.innerHTML = '<li class="editable-item">Noch keine Lernsätze vorhanden.</li>';
    return;
  }

  dom.settingsSentencesList.innerHTML = appState.sentences.map((raw, idx) => {
    if (editingSentenceIndex === idx) {
      return `
        <li class="editable-item">
          <div class="inline-edit-row">
            <input type="text" class="edit-sentence-val" value="${escapeHtml(raw)}" placeholder="Satz mit [Lückenwort]" aria-label="Lernsatz">
            <button type="button" class="btn-primary-small" data-save-sentence="${idx}">Speichern</button>
            <button type="button" class="btn-ghost-small" data-cancel-sentence>Abbrechen</button>
          </div>
        </li>
      `;
    }

    const parsed = parseSentence(raw);
    return `
      <li class="editable-item">
        <div class="editable-item-main">
          <span class="editable-item-title">${escapeHtml(parsed.beforeBlank)}<mark style="background:#FDF0D8;color:#7D480E;padding:0 4px;border-radius:4px;">${escapeHtml(parsed.targetWord)}</mark>${escapeHtml(parsed.afterBlank)}</span>
          <span class="editable-item-meta">Lückenwort: ${escapeHtml(parsed.targetWord)}</span>
        </div>
        <div class="editable-item-actions">
          <button type="button" class="mini-icon-btn" data-edit-sentence="${idx}">Bearbeiten</button>
          <button type="button" class="mini-icon-btn delete" data-delete-sentence="${idx}" aria-label="Satz löschen">Löschen</button>
        </div>
      </li>
    `;
  }).join('');
}

function populateVoiceOptions() {
  if (!dom.optVoiceSelect) return;
  const voices = audio.getGermanVoices();
  const savedVoice = appState.options.voiceName || '';

  const optionsHtml = ['<option value="">Automatisch (beste deutsche Stimme)</option>'];
  for (const v of voices) {
    const value = v.voiceURI || v.name;
    const langTag = v.lang ? ` (${v.lang})` : '';
    const label = `${v.name}${langTag}`;
    optionsHtml.push(`<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`);
  }

  dom.optVoiceSelect.innerHTML = optionsHtml.join('');

  // Keep saved voice selected if present on this device; otherwise show Automatic
  const hasSaved = savedVoice && voices.some(v => (v.voiceURI || v.name) === savedVoice);
  dom.optVoiceSelect.value = hasSaved ? savedVoice : '';

  if (dom.btnTestVoice) {
    dom.btnTestVoice.disabled = !audio.isSpeechSupported();
  }
}

function syncEnterKeyHint() {
  if (dom.spellingInput) {
    dom.spellingInput.setAttribute('enterkeyhint', appState.options.enterToSubmit ? 'done' : 'enter');
  }
}

function renderSettingsOptions() {
  const normalizedScareMode = appState.options.scareMode === 'pause' ? 'pause' : 'threshold';
  dom.optScareMode.value = normalizedScareMode;
  if (dom.optMistakesBeforeFlee) dom.optMistakesBeforeFlee.value = String(getMistakesBeforeFlee());
  if (dom.mistakesFleeInputs) dom.mistakesFleeInputs.classList.toggle('is-muted', normalizedScareMode === 'pause');
  dom.optCaseMode.value = appState.options.caseMode;
  if (dom.optEnterToSubmit) dom.optEnterToSubmit.checked = Boolean(appState.options.enterToSubmit);
  syncEnterKeyHint();
  dom.optSyllableColors.checked = Boolean(appState.options.syllableColors);
  dom.optAutoSpeak.checked = Boolean(appState.options.autoSpeak);
  dom.optSpeechRate.value = String(appState.options.speechRate);
  dom.optSoundEnabled.checked = Boolean(appState.options.soundEnabled);
  populateVoiceOptions();

  // Sync individual gamification switches
  if (dom.optAnswersPerAnimal) dom.optAnswersPerAnimal.value = String(getAnswersPerAnimal());
  if (dom.optEnableMiniGames) dom.optEnableMiniGames.checked = isGamificationEnabled('enableMiniGames');
  if (dom.optEnableWordStreak) dom.optEnableWordStreak.checked = isGamificationEnabled('enableWordStreak');
  if (dom.optEnableRarityGating) dom.optEnableRarityGating.checked = isGamificationEnabled('enableRarityGating');
  if (dom.optEnablePoints) dom.optEnablePoints.checked = isGamificationEnabled('enablePoints');
  if (dom.optEnableRanks) dom.optEnableRanks.checked = isGamificationEnabled('enableRanks');
  if (dom.optEnableDailyStreak) dom.optEnableDailyStreak.checked = isGamificationEnabled('enableDailyStreak');
  if (dom.optDailyGoalWords) dom.optDailyGoalWords.value = String(appState.options.dailyGoalWords ?? 10);
  if (dom.optDailyGoalSentences) dom.optDailyGoalSentences.value = String(appState.options.dailyGoalSentences ?? 5);
  if (dom.dailyGoalInputs) dom.dailyGoalInputs.classList.toggle('is-muted', !isGamificationEnabled('enableDailyStreak'));
  if (dom.optEnableScoreboard) dom.optEnableScoreboard.checked = isGamificationEnabled('enableScoreboard');
  if (dom.optEnableTierbuch) dom.optEnableTierbuch.checked = isGamificationEnabled('enableTierbuch');

  applyGamificationVisibility();
}

function updateSoundToggleIcon() {
  const on = Boolean(appState.options.soundEnabled);
  dom.iconSoundOn.classList.toggle('hidden', !on);
  dom.iconSoundOff.classList.toggle('hidden', on);
  dom.btnSoundToggle.setAttribute('aria-pressed', String(on));
}

function hasAnyOpenModal() {
  return [
    dom.modalGuide,
    dom.modalSettings,
    dom.modalShareScore,
    dom.modalIncomingShare,
    dom.modalMiniGame,
    dom.modalWelcome,
    dom.modalBackupQr
  ].some(el => el && !el.classList.contains('hidden'));
}

function syncModalScenePause() {
  savanna.setModalPaused(hasAnyOpenModal());
}

function openModal(modalEl) {
  modalEl.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  syncModalScenePause();
}

function closeModal(modalEl) {
  modalEl.classList.add('hidden');
  if (!hasAnyOpenModal()) {
    document.body.style.overflow = '';
  }
  editingWordIndex = -1;
  editingSentenceIndex = -1;
  dom.bulkWordsBox.classList.add('hidden');
  dom.bulkSentencesBox.classList.add('hidden');
  syncModalScenePause();
}

// ============================================================================
// EVENT LISTENERS
// ============================================================================

function bindEvents() {
  // Mode tabs
  dom.modeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      hasUserInteracted = true;
      const mode = tab.dataset.mode;
      if (mode === currentMode) return;
      currentMode = mode;
      dom.modeTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      taskQueue = [];
      nextTask({ shouldSpeak: true });
    });
  });

  // Audio & LRS helpers
  dom.btnSpeak.addEventListener('click', () => {
    hasUserInteracted = true;
    speakCurrentTask(false);
    dom.spellingInput.focus();
  });

  dom.btnSpeakSlow.addEventListener('click', () => {
    hasUserInteracted = true;
    speakCurrentTask(true);
    dom.spellingInput.focus();
  });

  dom.btnPeek.addEventListener('click', () => {
    hasUserInteracted = true;
    showPeek();
  });

  dom.btnHint.addEventListener('click', () => {
    hasUserInteracted = true;
    showHint();
  });

  dom.btnSkip.addEventListener('click', () => {
    hasUserInteracted = true;
    if (currentMode === 'dictation') {
      stopDictationPlayback();
      cycleToNextDictation({ shouldSpeak: false });
      return;
    }
    nextTask({ shouldSpeak: true });
  });

  // ---- DIKTAT MODE CONTROLS ----
  dom.btnDictationPlay?.addEventListener('click', () => {
    if (dictationAutoPlaying) {
      stopDictationPlayback({ stopAudio: true });
    } else {
      startDictationPlayback();
    }
  });

  dom.btnDictationPrev?.addEventListener('click', () => {
    hasUserInteracted = true;
    stopDictationPlayback();
    if (dictationIndex > 0) {
      selectDictationSentence(dictationIndex - 1, { shouldSpeak: true });
    }
  });

  dom.btnDictationNext?.addEventListener('click', () => {
    hasUserInteracted = true;
    stopDictationPlayback();
    if (dictationIndex < dictationSentences.length - 1) {
      selectDictationSentence(dictationIndex + 1, { shouldSpeak: true });
    }
  });

  dom.btnDictationRestart?.addEventListener('click', () => {
    hasUserInteracted = true;
    stopDictationPlayback();
    selectDictationSentence(0, { shouldSpeak: true });
  });

  dom.dictationDots?.addEventListener('click', (e) => {
    const dot = e.target.closest('.dictation-dot[data-dict-idx]');
    if (!dot) return;
    const idx = Number(dot.dataset.dictIdx);
    if (!Number.isFinite(idx)) return;
    hasUserInteracted = true;
    stopDictationPlayback();
    selectDictationSentence(idx, { shouldSpeak: true });
  });

  dom.dictationRateSlider?.addEventListener('input', () => {
    const val = Number(dom.dictationRateSlider.value);
    appState.options.dictationRate = val;
    syncDictationTuningControls();
    saveState(appState);
  });

  dom.dictationPauseSelect?.addEventListener('change', () => {
    const val = Number(dom.dictationPauseSelect.value);
    appState.options.dictationPauseSec = val;
    syncDictationTuningControls();
    saveState(appState);
  });

  dom.btnDictationReveal?.addEventListener('click', () => {
    dictationFulltextOpen = !dictationFulltextOpen;
    renderDictationFulltext();
  });

  // Spelling submission (Enter submits only when enabled in settings; clicking Prüfen/Weiter always works)
  dom.spellingInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.code === 'NumpadEnter' || e.keyCode === 13) {
      e.preventDefault();
      if (e.repeat) return;
      if (awaitingNext || appState.options.enterToSubmit) {
        handleSpellingSubmit();
      }
    }
  });
  dom.spellingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (awaitingNext || appState.options.enterToSubmit) {
      handleSpellingSubmit();
    }
  });
  dom.btnSubmit.addEventListener('click', (e) => {
    e.preventDefault();
    handleSpellingSubmit();
  });

  dom.spellingInput.addEventListener('input', () => {
    if (/[\r\n]/.test(dom.spellingInput.value)) {
      const pos = dom.spellingInput.selectionStart ?? dom.spellingInput.value.length;
      const cleaned = dom.spellingInput.value.replace(/[\r\n]+/g, ' ');
      dom.spellingInput.value = cleaned;
      const nextPos = Math.min(pos, cleaned.length);
      dom.spellingInput.setSelectionRange(nextPos, nextPos);
    }
    autoResizeSpellingInput();
  });
  window.addEventListener('resize', autoResizeSpellingInput);

  // Umlaut / ß quick insert buttons
  dom.charKeys.forEach(btn => {
    btn.addEventListener('click', () => {
      if (dom.spellingInput.disabled) return;
      const char = btn.dataset.char || '';
      const input = dom.spellingInput;
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      input.value = input.value.slice(0, start) + char + input.value.slice(end);
      input.setSelectionRange(start + char.length, start + char.length);
      autoResizeSpellingInput();
      input.focus();
    });
  });

  // Top bar actions
  dom.btnSoundToggle.addEventListener('click', () => {
    appState.options.soundEnabled = !appState.options.soundEnabled;
    persistAndSyncSettings();
    if (dom.optSoundEnabled) {
      dom.optSoundEnabled.checked = appState.options.soundEnabled;
    }
  });

  dom.btnFieldGuide.addEventListener('click', () => {
    renderTierbuch();
    openModal(dom.modalGuide);
  });

  dom.btnSettings.addEventListener('click', () => {
    stopDictationPlayback({ stopAudio: true });
    renderWordPresets();
    renderSettingsWordsList();
    renderSettingsSentencesList();
    renderDictationSettings();
    renderSettingsOptions();
    openModal(dom.modalSettings);
  });

  // Close modals (button, backdrop click, Escape key)
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.closeModal;
      const el = document.getElementById(targetId);
      if (el) closeModal(el);
    });
  });

  [dom.modalGuide, dom.modalSettings].forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  let enteredNativeFullscreenAt = 0;

  const enterSceneFullscreen = () => {
    if (!dom.savannaStage || isSceneFullscreen) return;
    isSceneFullscreen = true;
    enteredNativeFullscreenAt = 0;
    dom.savannaStage.classList.add('is-fullscreen');
    document.body.classList.add('scene-fullscreen-open');
    dom.btnSceneFullscreen?.setAttribute('aria-pressed', 'true');
    dom.btnExitFullscreen?.focus();

    if (document.fullscreenEnabled !== false) {
      const req = dom.savannaStage.requestFullscreen || dom.savannaStage.webkitRequestFullscreen;
      if (typeof req === 'function') {
        try {
          const p = req.call(dom.savannaStage);
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch {
          // CSS viewport fullscreen fallback remains active seamlessly
        }
      }
    }
  };

  const exitSceneFullscreen = ({ restoreFocus = true } = {}) => {
    if (!dom.savannaStage) return;
    const wasFullscreen = isSceneFullscreen;
    isSceneFullscreen = false;
    enteredNativeFullscreenAt = 0;
    dom.savannaStage.classList.remove('is-fullscreen');
    document.body.classList.remove('scene-fullscreen-open');
    dom.btnSceneFullscreen?.setAttribute('aria-pressed', 'false');

    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl === dom.savannaStage) {
      const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
      if (typeof exitFn === 'function') {
        try {
          const p = exitFn.call(document);
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch {
          // Ignore browser exit errors
        }
      }
    }

    if (wasFullscreen && restoreFocus) {
      dom.btnSceneFullscreen?.focus();
    }
  };

  dom.btnSceneFullscreen?.addEventListener('click', () => enterSceneFullscreen());
  dom.btnExitFullscreen?.addEventListener('click', () => exitSceneFullscreen());

  const handleNativeFullscreenChange = () => {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl === dom.savannaStage) {
      enteredNativeFullscreenAt = Date.now();
    } else if (isSceneFullscreen && enteredNativeFullscreenAt > 0 && !fsEl) {
      const elapsed = Date.now() - enteredNativeFullscreenAt;
      enteredNativeFullscreenAt = 0;
      // Only mirror native fullscreen exit when native fullscreen stayed active (>350ms),
      // so instant browser/webview denials leave the CSS viewport fullscreen intact.
      if (elapsed > 350) {
        exitSceneFullscreen();
      }
    }
  };
  document.addEventListener('fullscreenchange', handleNativeFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleNativeFullscreenChange);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (isSceneFullscreen) exitSceneFullscreen();
      if (!dom.modalGuide.classList.contains('hidden')) closeModal(dom.modalGuide);
      if (!dom.modalSettings.classList.contains('hidden')) closeModal(dom.modalSettings);
      if (dom.modalShareScore && !dom.modalShareScore.classList.contains('hidden')) closeModal(dom.modalShareScore);
      if (dom.modalIncomingShare && !dom.modalIncomingShare.classList.contains('hidden')) closeModal(dom.modalIncomingShare);
      if (dom.modalWelcome && !dom.modalWelcome.classList.contains('hidden')) closeWelcomeModal();
      if (dom.modalBackupQr && !dom.modalBackupQr.classList.contains('hidden')) closeModal(dom.modalBackupQr);
    }
  });

  // Settings tab navigation
  dom.settingsTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.settingsTab;
      dom.settingsTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      dom.panelWords.classList.toggle('hidden', key !== 'words');
      dom.panelSentences.classList.toggle('hidden', key !== 'sentences');
      dom.panelDictation?.classList.toggle('hidden', key !== 'dictation');
      dom.panelGamification.classList.toggle('hidden', key !== 'gamification');
      dom.panelOptions.classList.toggle('hidden', key !== 'options');
    });
  });

  // ---- SETTINGS: DIKTAT ----
  const saveDictationFromSettings = (statusMsg = '✓ Diktattext gespeichert (localStorage)') => {
    const title = (dom.settingsDictationTitle?.value || '').trim() || 'Mein Diktat';
    const text = (dom.settingsDictationText?.value || '').trim();
    const detected = splitDictationSentences(text);
    if (detected.length === 0) {
      flashSaveStatus('Bitte mindestens einen Satz als Diktattext eingeben.');
      return;
    }
    appState.dictation = { title, text };
    syncDictationSentences({ resetProgress: true });
    persistAndSyncSettings(statusMsg);
    if (currentMode === 'dictation') {
      loadFullDictation({ shouldSpeak: false });
    }
  };

  dom.settingsDictationText?.addEventListener('input', () => {
    updateDictationSentenceBadge(dom.settingsDictationText.value);
  });

  dom.btnSaveDictation?.addEventListener('click', () => {
    saveDictationFromSettings('✓ Diktattext gespeichert (localStorage)');
  });

  dom.dictationPresetChips?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-dictation-preset]');
    if (!chip) return;
    const preset = DICTATION_PRESETS.find(p => p.id === chip.dataset.dictationPreset);
    if (!preset) return;
    if (dom.settingsDictationTitle) dom.settingsDictationTitle.value = preset.title;
    if (dom.settingsDictationText) dom.settingsDictationText.value = preset.text;
    updateDictationSentenceBadge(preset.text);
    saveDictationFromSettings(`✓ Vorlage „${preset.label}“ geladen & gespeichert`);
  });

  dom.optDictationRate?.addEventListener('input', () => {
    appState.options.dictationRate = Number(dom.optDictationRate.value);
    syncDictationTuningControls();
    persistAndSyncSettings('✓ Diktat-Tempo gespeichert (localStorage)');
  });

  dom.optDictationPause?.addEventListener('change', () => {
    appState.options.dictationPauseSec = Number(dom.optDictationPause.value);
    syncDictationTuningControls();
    persistAndSyncSettings('✓ Diktat-Pause gespeichert (localStorage)');
  });

  dom.btnTestDictationSample?.addEventListener('click', () => {
    const sentences = splitDictationSentences(dom.settingsDictationText?.value || appState.dictation?.text || '');
    const first = sentences[0] || 'Die gelbe Sonne scheint warm über die weite Savanne.';
    const rate = Number(appState.options.dictationRate || 0.74);
    audio.speak(first, { rate });
  });

  // ---- SETTINGS: WORDS ----
  const addNewWord = () => {
    const word = dom.newWordInput.value.trim();
    if (!word) {
      dom.newWordInput.focus();
      return;
    }
    const syllables = dom.newWordSyllables.value.trim();
    const hint = dom.newWordHint.value.trim();

    appState.words.unshift({ word, syllables, hint });
    dom.newWordInput.value = '';
    dom.newWordSyllables.value = '';
    dom.newWordHint.value = '';
    taskQueue = [];
    persistAndSyncSettings(`✓ „${word}“ gespeichert (localStorage)`);
    renderSettingsWordsList();
    dom.newWordInput.focus();
  };

  dom.btnAddWord.addEventListener('click', addNewWord);
  dom.newWordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addNewWord();
    }
  });

  dom.btnToggleBulkWords.addEventListener('click', () => {
    const opening = dom.bulkWordsBox.classList.contains('hidden');
    if (opening) {
      dom.bulkWordsTextarea.value = wordsToBulkText(appState.words);
      dom.bulkWordsBox.classList.remove('hidden');
      dom.bulkWordsTextarea.focus();
    } else {
      dom.bulkWordsBox.classList.add('hidden');
    }
  });

  dom.btnCancelBulkWords.addEventListener('click', () => {
    dom.bulkWordsBox.classList.add('hidden');
  });

  dom.btnSaveBulkWords.addEventListener('click', () => {
    const parsed = bulkTextToWords(dom.bulkWordsTextarea.value);
    if (parsed.length === 0) {
      flashSaveStatus('Bitte mindestens ein Lernwort eingeben.');
      return;
    }
    appState.words = parsed;
    taskQueue = [];
    dom.bulkWordsBox.classList.add('hidden');
    persistAndSyncSettings(`✓ ${parsed.length} Lernwörter gespeichert (localStorage)`);
    renderSettingsWordsList();
    if (currentMode === 'words') nextTask({ shouldSpeak: false });
  });

  // Preset chips
  dom.wordPresetChips.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-preset-id]');
    if (!chip) return;
    const preset = WORD_PRESETS.find(p => p.id === chip.dataset.presetId);
    if (!preset) return;

    const existing = new Set(appState.words.map(w => w.word.toLowerCase()));
    let added = 0;
    for (const item of preset.words) {
      if (!existing.has(item.word.toLowerCase())) {
        appState.words.push({ ...item });
        existing.add(item.word.toLowerCase());
        added++;
      }
    }
    taskQueue = [];
    persistAndSyncSettings(
      added > 0
        ? `✓ ${added} Wörter aus „${preset.label}“ hinzugefügt`
        : `Alle Wörter aus „${preset.label}“ sind schon in deiner Liste.`
    );
    renderSettingsWordsList();
  });

  // Word list edit / delete delegation
  dom.settingsWordsList.addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-edit-word]');
    if (editBtn) {
      editingWordIndex = Number(editBtn.dataset.editWord);
      renderSettingsWordsList();
      return;
    }

    const cancelBtn = e.target.closest('[data-cancel-word]');
    if (cancelBtn) {
      editingWordIndex = -1;
      renderSettingsWordsList();
      return;
    }

    const saveBtn = e.target.closest('[data-save-word]');
    if (saveBtn) {
      const idx = Number(saveBtn.dataset.saveWord);
      const row = saveBtn.closest('.editable-item');
      const word = row.querySelector('.edit-word-val').value.trim();
      const syllables = row.querySelector('.edit-syl-val').value.trim();
      const hint = row.querySelector('.edit-hint-val').value.trim();
      if (!word) return;

      appState.words[idx] = { word, syllables, hint };
      editingWordIndex = -1;
      taskQueue = [];
      persistAndSyncSettings(`✓ „${word}“ aktualisiert`);
      renderSettingsWordsList();
      if (currentMode === 'words') nextTask({ shouldSpeak: false });
      return;
    }

    const delBtn = e.target.closest('[data-delete-word]');
    if (delBtn) {
      if (appState.words.length <= 1) {
        flashSaveStatus('Mindestens ein Lernwort sollte bleiben.');
        return;
      }
      const idx = Number(delBtn.dataset.deleteWord);
      const removed = appState.words.splice(idx, 1)[0];
      editingWordIndex = -1;
      taskQueue = [];
      persistAndSyncSettings(`✓ „${removed.word}“ entfernt`);
      renderSettingsWordsList();
      if (currentMode === 'words' && currentTask && currentTask.expected === removed.word) {
        nextTask({ shouldSpeak: false });
      }
    }
  });

  // ---- SETTINGS: SENTENCES ----
  const addNewSentence = () => {
    const val = dom.newSentenceInput.value.trim();
    if (!val) {
      dom.newSentenceInput.focus();
      return;
    }
    appState.sentences.unshift(val);
    dom.newSentenceInput.value = '';
    taskQueue = [];
    persistAndSyncSettings('✓ Neuer Lernsatz gespeichert (localStorage)');
    renderSettingsSentencesList();
    dom.newSentenceInput.focus();
  };

  dom.btnAddSentence.addEventListener('click', addNewSentence);
  dom.newSentenceInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addNewSentence();
    }
  });

  dom.btnToggleBulkSentences.addEventListener('click', () => {
    const opening = dom.bulkSentencesBox.classList.contains('hidden');
    if (opening) {
      dom.bulkSentencesTextarea.value = appState.sentences.join('\n');
      dom.bulkSentencesBox.classList.remove('hidden');
      dom.bulkSentencesTextarea.focus();
    } else {
      dom.bulkSentencesBox.classList.add('hidden');
    }
  });

  dom.btnCancelBulkSentences.addEventListener('click', () => {
    dom.bulkSentencesBox.classList.add('hidden');
  });

  dom.btnSaveBulkSentences.addEventListener('click', () => {
    const lines = dom.bulkSentencesTextarea.value
      .split(/\r?\n/)
      .map(s => s.trim())
      .filter(Boolean);
    if (lines.length === 0) {
      flashSaveStatus('Bitte mindestens einen Lernsatz eingeben.');
      return;
    }
    appState.sentences = lines;
    taskQueue = [];
    dom.bulkSentencesBox.classList.add('hidden');
    persistAndSyncSettings(`✓ ${lines.length} Lernsätze gespeichert (localStorage)`);
    renderSettingsSentencesList();
    if (currentMode !== 'words') nextTask({ shouldSpeak: false });
  });

  dom.settingsSentencesList.addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-edit-sentence]');
    if (editBtn) {
      editingSentenceIndex = Number(editBtn.dataset.editSentence);
      renderSettingsSentencesList();
      return;
    }

    const cancelBtn = e.target.closest('[data-cancel-sentence]');
    if (cancelBtn) {
      editingSentenceIndex = -1;
      renderSettingsSentencesList();
      return;
    }

    const saveBtn = e.target.closest('[data-save-sentence]');
    if (saveBtn) {
      const idx = Number(saveBtn.dataset.saveSentence);
      const row = saveBtn.closest('.editable-item');
      const val = row.querySelector('.edit-sentence-val').value.trim();
      if (!val) return;
      appState.sentences[idx] = val;
      editingSentenceIndex = -1;
      taskQueue = [];
      persistAndSyncSettings('✓ Lernsatz aktualisiert');
      renderSettingsSentencesList();
      if (currentMode !== 'words') nextTask({ shouldSpeak: false });
      return;
    }

    const delBtn = e.target.closest('[data-delete-sentence]');
    if (delBtn) {
      if (appState.sentences.length <= 1) {
        flashSaveStatus('Mindestens ein Lernsatz sollte bleiben.');
        return;
      }
      const idx = Number(delBtn.dataset.deleteSentence);
      appState.sentences.splice(idx, 1);
      editingSentenceIndex = -1;
      taskQueue = [];
      persistAndSyncSettings('✓ Lernsatz entfernt');
      renderSettingsSentencesList();
      if (currentMode !== 'words') nextTask({ shouldSpeak: false });
    }
  });

  // ---- SETTINGS: OPTIONS ----
  dom.optScareMode.addEventListener('change', () => {
    appState.options.scareMode = dom.optScareMode.value === 'pause' ? 'pause' : 'threshold';
    if (dom.mistakesFleeInputs) {
      dom.mistakesFleeInputs.classList.toggle('is-muted', appState.options.scareMode === 'pause');
    }
    consecutiveMistakes = 0;
    persistAndSyncSettings();
  });

  dom.optMistakesBeforeFlee?.addEventListener('change', () => {
    const val = Math.min(10, Math.max(1, Math.round(Number(dom.optMistakesBeforeFlee.value) || 3)));
    dom.optMistakesBeforeFlee.value = String(val);
    appState.options.mistakesBeforeFlee = val;
    consecutiveMistakes = 0;
    const label = val === 1 ? '1 Fehler' : `${val} Fehlern`;
    persistAndSyncSettings(`✓ Nach ${label} verschwindet 1 Tier gespeichert`);
  });

  dom.optCaseMode.addEventListener('change', () => {
    appState.options.caseMode = dom.optCaseMode.value;
    persistAndSyncSettings();
  });

  dom.optEnterToSubmit?.addEventListener('change', () => {
    appState.options.enterToSubmit = dom.optEnterToSubmit.checked;
    syncEnterKeyHint();
    persistAndSyncSettings(
      appState.options.enterToSubmit
        ? '✓ Prüfen mit Enter-Taste aktiviert'
        : '✓ Prüfen mit Enter-Taste deaktiviert'
    );
  });

  dom.optSyllableColors.addEventListener('change', () => {
    appState.options.syllableColors = dom.optSyllableColors.checked;
    persistAndSyncSettings();
    renderSettingsWordsList();
  });

  dom.optAutoSpeak.addEventListener('change', () => {
    appState.options.autoSpeak = dom.optAutoSpeak.checked;
    persistAndSyncSettings();
  });

  dom.optSpeechRate.addEventListener('change', () => {
    appState.options.speechRate = Number(dom.optSpeechRate.value);
    persistAndSyncSettings();
  });

  dom.optVoiceSelect?.addEventListener('change', () => {
    appState.options.voiceName = dom.optVoiceSelect.value;
    audio.setPreferredVoice(appState.options.voiceName);
    persistAndSyncSettings('✓ Vorlese-Stimme gespeichert (localStorage)');
  });

  dom.btnTestVoice?.addEventListener('click', () => {
    audio.setPreferredVoice(appState.options.voiceName || '');
    const rate = Number(appState.options.speechRate || 0.86);
    audio.speak('Hallo! Die scheuen Tiere warten in der Savanne.', { rate });
  });

  dom.optSoundEnabled.addEventListener('change', () => {
    appState.options.soundEnabled = dom.optSoundEnabled.checked;
    persistAndSyncSettings();
  });

  // Export JSON
  dom.btnExportJson.addEventListener('click', () => {
    const activeTheme = getActiveTheme();
    const activeIds = savanna.getActiveAnimalIds();
    if (!appState.sceneAnimals || typeof appState.sceneAnimals !== 'object') {
      appState.sceneAnimals = {};
    }
    appState.sceneAnimals[activeTheme.id] = activeIds;

    const exportPayload = {
      ...appState,
      sceneAnimals: { ...appState.sceneAnimals },
      visibleAnimals: activeIds.map(id => {
        const animal = ALL_ANIMALS.find(a => a.id === id);
        return {
          id,
          name: animal?.name || id,
          rarity: animal?.rarity || 'common'
        };
      })
    };

    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'entdecker-checker-sicherung.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    flashSaveStatus('✓ Sicherungsdatei heruntergeladen');
  });

  // Import JSON
  dom.inputImportJson.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (!imported || typeof imported !== 'object' || Array.isArray(imported)) {
          throw new Error('Invalid backup object');
        }
        const isUnsafeKey = (k) => k === '__proto__' || k === 'constructor' || k === 'prototype';
        const validIds = new Set(ALL_ANIMALS.map(a => a.id));
        if (Array.isArray(imported.words) && imported.words.length > 0) {
          const normalizedWords = imported.words.map(normalizeWordItem).filter(Boolean);
          if (normalizedWords.length > 0) appState.words = normalizedWords;
        }
        if (Array.isArray(imported.sentences) && imported.sentences.length > 0) {
          const cleanedSentences = imported.sentences.map(s => String(s || '').trim()).filter(Boolean);
          if (cleanedSentences.length > 0) appState.sentences = cleanedSentences;
        }
        if (imported.dictation && typeof imported.dictation === 'object' && typeof imported.dictation.text === 'string' && imported.dictation.text.trim()) {
          appState.dictation = {
            title: String(imported.dictation.title || 'Mein Diktat').trim() || 'Mein Diktat',
            text: imported.dictation.text.trim()
          };
          syncDictationSentences({ resetProgress: true });
        }
        if (imported.options && typeof imported.options === 'object' && !Array.isArray(imported.options)) {
          const opts = { ...appState.options, ...imported.options };
          opts.theme = getThemeById(opts.theme).id;
          const aPer = Number(opts.answersPerAnimal);
          opts.answersPerAnimal = Number.isFinite(aPer) ? Math.min(20, Math.max(1, Math.round(aPer))) : appState.options.answersPerAnimal;
          const mFlee = Number(opts.mistakesBeforeFlee);
          opts.mistakesBeforeFlee = Number.isFinite(mFlee) ? Math.min(10, Math.max(1, Math.round(mFlee))) : appState.options.mistakesBeforeFlee;
          const dRate = Number(opts.dictationRate);
          opts.dictationRate = Number.isFinite(dRate) ? Math.min(1.2, Math.max(0.45, dRate)) : appState.options.dictationRate;
          const dPause = Number(opts.dictationPauseSec);
          opts.dictationPauseSec = Number.isFinite(dPause) ? Math.min(30, Math.max(1, Math.round(dPause))) : appState.options.dictationPauseSec;
          opts.speechRate = Number(opts.speechRate) || appState.options.speechRate;
          if (opts.scareMode !== 'pause' && opts.scareMode !== 'threshold') opts.scareMode = 'threshold';
          opts.enterToSubmit = Boolean(opts.enterToSubmit);
          appState.options = opts;
        }
        if (Array.isArray(imported.discoveredAnimals)) {
          const migratedIds = imported.discoveredAnimals
            .map(id => migrateAnimalId(String(id || '')))
            .filter(id => validIds.has(id));
          appState.discoveredAnimals = [...new Set([...appState.discoveredAnimals, ...migratedIds])];
        }
        if (imported.sceneAnimals && typeof imported.sceneAnimals === 'object' && !Array.isArray(imported.sceneAnimals)) {
          const restoredScenes = {};
          for (const [rawTheme, list] of Object.entries(imported.sceneAnimals)) {
            if (isUnsafeKey(rawTheme) || !Array.isArray(list)) continue;
            const targetTheme = getThemeById(rawTheme).id;
            const mapped = list
              .map(rawId => migrateAnimalId(String(rawId || '')))
              .filter(id => validIds.has(id));
            restoredScenes[targetTheme] = [...new Set([...(restoredScenes[targetTheme] || []), ...mapped])].slice(0, 15);
          }
          appState.sceneAnimals = { ...(appState.sceneAnimals || {}), ...restoredScenes };
        } else if (Array.isArray(imported.visibleAnimals)) {
          const targetTheme = getThemeById(appState.options.theme).id;
          const mapped = imported.visibleAnimals
            .map(entry => migrateAnimalId(String(typeof entry === 'string' ? entry : (entry?.id || ''))))
            .filter(id => validIds.has(id));
          appState.sceneAnimals = { ...(appState.sceneAnimals || {}), [targetTheme]: [...new Set(mapped)].slice(0, 15) };
        }
        if (Number.isFinite(Number(imported.currentStreak))) {
          streak = Math.max(0, Math.floor(Number(imported.currentStreak)));
          appState.currentStreak = streak;
        }
        if (Number.isFinite(Number(imported.bestStreak))) {
          appState.bestStreak = Math.max(appState.bestStreak || 0, streak, Math.floor(Number(imported.bestStreak)));
        }
        if (Number.isFinite(Number(imported.totalCorrect))) {
          appState.totalCorrect = Math.max(appState.totalCorrect || 0, Math.floor(Number(imported.totalCorrect)));
        }
        if (Number.isFinite(Number(imported.totalPoints))) {
          appState.totalPoints = Math.max(appState.totalPoints || 0, Math.floor(Number(imported.totalPoints)));
        }
        if (imported.animalCounts && typeof imported.animalCounts === 'object') {
          appState.animalCounts = { ...(appState.animalCounts || {}) };
          for (const [rawId, count] of Object.entries(imported.animalCounts)) {
            if (isUnsafeKey(rawId)) continue;
            const n = Math.floor(Number(count));
            const targetId = migrateAnimalId(String(rawId));
            if (validIds.has(targetId) && Number.isFinite(n) && n > 0) {
              appState.animalCounts[targetId] = Math.max(appState.animalCounts[targetId] || 0, n);
            }
          }
        }
        if (Number.isFinite(Number(imported.dailyStreak))) {
          appState.dailyStreak = Math.max(appState.dailyStreak || 0, Math.floor(Number(imported.dailyStreak)));
        }
        if (Number.isFinite(Number(imported.bestDailyStreak))) {
          appState.bestDailyStreak = Math.max(appState.bestDailyStreak || 0, Math.floor(Number(imported.bestDailyStreak)));
        }
        if (typeof imported.lastPracticeDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(imported.lastPracticeDate)) {
          if (!appState.lastPracticeDate || imported.lastPracticeDate > appState.lastPracticeDate) {
            appState.lastPracticeDate = imported.lastPracticeDate;
          }
        }
        if (imported.practiceHistory && typeof imported.practiceHistory === 'object') {
          appState.practiceHistory = { ...(appState.practiceHistory || {}) };
          for (const [dateKey, count] of Object.entries(imported.practiceHistory)) {
            const n = Math.floor(Number(count));
            if (/^\d{4}-\d{2}-\d{2}$/.test(dateKey) && Number.isFinite(n) && n > 0) {
              appState.practiceHistory[dateKey] = Math.max(appState.practiceHistory[dateKey] || 0, n);
            }
          }
        }
        taskQueue = [];
        applyTheme(appState.options.theme || 'savanna', { persist: false });
        persistAndSyncSettings('✓ Sicherung erfolgreich importiert!');
        renderSettingsWordsList();
        renderSettingsSentencesList();
        renderSettingsOptions();
        updateTierbuchBadge();
        updateStreakDisplay();
        updatePointsDisplay();
        renderDailyStreak();
        renderScoreboard();
        applyGamificationVisibility();
        nextTask({ shouldSpeak: false });
      } catch (_) {
        flashSaveStatus('Die Datei konnte nicht gelesen werden.');
      }
      dom.inputImportJson.value = '';
    };
    reader.readAsText(file);
  });

  // Reset to defaults
  dom.btnResetDefaults.addEventListener('click', () => {
    const confirmed = window.confirm(
      'Möchtest du wirklich alle Wörter, Sätze und Einstellungen auf die Standardwerte für die 2. Klasse zurücksetzen? (Freigeschaltete Tiere, Punkte und Serien bleiben erhalten.)'
    );
    if (!confirmed) return;
    const keepAnimals = [...appState.discoveredAnimals];
    const keepCurrentStreak = appState.currentStreak || 0;
    const keepBestStreak = appState.bestStreak || 0;
    const keepTotalCorrect = appState.totalCorrect || 0;
    const keepTotalPoints = appState.totalPoints || 0;
    const keepAnimalCounts = { ...(appState.animalCounts || {}) };
    const keepDailyStreak = appState.dailyStreak || 0;
    const keepBestDailyStreak = appState.bestDailyStreak || 0;
    const keepLastPracticeDate = appState.lastPracticeDate || null;
    const keepPracticeHistory = { ...(appState.practiceHistory || {}) };
    appState = getDefaultState();
    appState.discoveredAnimals = keepAnimals;
    appState.currentStreak = keepCurrentStreak;
    streak = keepCurrentStreak;
    appState.bestStreak = keepBestStreak;
    appState.totalCorrect = keepTotalCorrect;
    appState.totalPoints = keepTotalPoints;
    appState.animalCounts = keepAnimalCounts;
    appState.dailyStreak = keepDailyStreak;
    appState.bestDailyStreak = keepBestDailyStreak;
    appState.lastPracticeDate = keepLastPracticeDate;
    appState.practiceHistory = keepPracticeHistory;
    taskQueue = [];
    persistAndSyncSettings('✓ Standardwerte wiederhergestellt');
    syncDictationSentences({ resetProgress: true });
    renderSettingsWordsList();
    renderSettingsSentencesList();
    renderDictationSettings();
    renderSettingsOptions();
    updateStreakDisplay();
    updatePointsDisplay();
    renderDailyStreak();
    renderScoreboard();
    applyGamificationVisibility();
    nextTask({ shouldSpeak: false });
  });

  // ---- SETTINGS: GAMIFICATION TOGGLES & PRESETS ----
  const gamificationBindings = [
    [dom.optEnableMiniGames, 'enableMiniGames'],
    [dom.optEnableWordStreak, 'enableWordStreak'],
    [dom.optEnableRarityGating, 'enableRarityGating'],
    [dom.optEnablePoints, 'enablePoints'],
    [dom.optEnableRanks, 'enableRanks'],
    [dom.optEnableDailyStreak, 'enableDailyStreak'],
    [dom.optEnableScoreboard, 'enableScoreboard'],
    [dom.optEnableTierbuch, 'enableTierbuch']
  ];

  const syncAfterGamificationChange = (msg) => {
    persistAndSyncSettings(msg);
    renderSettingsOptions();
    updateStreakDisplay();
    updatePointsDisplay();
    renderDailyStreak();
    renderScoreboard();
    applyGamificationVisibility();
  };

  gamificationBindings.forEach(([checkboxEl, key]) => {
    checkboxEl?.addEventListener('change', () => {
      appState.options[key] = checkboxEl.checked;
      syncAfterGamificationChange('✓ Gamification-Einstellung gespeichert (localStorage)');
    });
  });

  const handleDailyGoalChange = () => {
    const rawW = Math.round(Number(dom.optDailyGoalWords?.value));
    const rawS = Math.round(Number(dom.optDailyGoalSentences?.value));
    appState.options.dailyGoalWords = Number.isFinite(rawW) ? Math.min(50, Math.max(1, rawW)) : 10;
    appState.options.dailyGoalSentences = Number.isFinite(rawS) ? Math.min(30, Math.max(1, rawS)) : 5;
    if (dom.optDailyGoalWords) dom.optDailyGoalWords.value = String(appState.options.dailyGoalWords);
    if (dom.optDailyGoalSentences) dom.optDailyGoalSentences.value = String(appState.options.dailyGoalSentences);
    const evalRes = evaluateDailyGoal(appState);
    if (evalRes.justCompletedGoal && isGamificationEnabled('enablePoints') && evalRes.dailyBonusPoints > 0) {
      appState.totalPoints = (appState.totalPoints || 0) + evalRes.dailyBonusPoints;
      sessionPoints += evalRes.dailyBonusPoints;
      updatePointsDisplay({ gained: evalRes.dailyBonusPoints });
    }
    let unlockedBonusId = null;
    if (evalRes.justCompletedGoal && evalRes.dailyStreak >= 2 && isGamificationEnabled('enableDailyStreak')) {
      const bonusAnimal = savanna.spawnAnimal(Math.max(streak, evalRes.dailyStreak), appState.discoveredAnimals, {
        rarityGating: isGamificationEnabled('enableRarityGating')
      });
      const isNew = recordAnimalInState(bonusAnimal);
      if (isNew) {
        unlockedBonusId = bonusAnimal.id;
        if (isGamificationEnabled('enablePoints')) {
          appState.totalPoints = (appState.totalPoints || 0) + 25;
          sessionPoints += 25;
          updatePointsDisplay({ gained: 25 });
        }
      }
      savanna.showToast(
        `🔥 ${evalRes.dailyStreak} Tage in Folge! Bonus-Tier: ${bonusAnimal.article} ${bonusAnimal.name} kommt!`,
        'rare',
        5000
      );
    }
    saveState(appState);
    renderDailyStreak({ justStamped: evalRes.justCompletedGoal });
    renderScoreboard({ justUnlockedId: unlockedBonusId });
    flashSaveStatus(`✓ Tagesziel gespeichert (${appState.options.dailyGoalWords} Wörter oder ${appState.options.dailyGoalSentences} Sätze)`);
  };
  dom.optDailyGoalWords?.addEventListener('change', handleDailyGoalChange);
  dom.optDailyGoalSentences?.addEventListener('change', handleDailyGoalChange);

  dom.optAnswersPerAnimal?.addEventListener('change', () => {
    const raw = Math.round(Number(dom.optAnswersPerAnimal.value));
    const clamped = Number.isFinite(raw) ? Math.min(20, Math.max(1, raw)) : 4;
    appState.options.answersPerAnimal = clamped;
    dom.optAnswersPerAnimal.value = String(clamped);
    if ((Number(appState.animalProgress) || 0) >= clamped) {
      appState.animalProgress = Math.max(0, clamped - 1);
    }
    saveState(appState);
    updateAnimalProgressDisplay();
    flashSaveStatus(clamped === 1
      ? '✓ Neues Tier nach jeder richtigen Antwort gespeichert'
      : `✓ Neues Tier alle ${clamped} richtigen Antworten gespeichert`);
  });

  dom.btnGamificationAllOn?.addEventListener('click', () => {
    GAMIFICATION_KEYS.forEach(key => {
      appState.options[key] = true;
    });
    syncAfterGamificationChange('✓ Alle Gamifications eingeschaltet');
  });

  dom.btnGamificationCalm?.addEventListener('click', () => {
    GAMIFICATION_KEYS.forEach(key => {
      appState.options[key] = false;
    });
    syncAfterGamificationChange('✓ Ruhiger Fokus aktiviert (nur Savannen-Tiere)');
  });

  // Click top-bar Points Pill or Daily Pill to jump smoothly to the Scoreboard (if visible)
  dom.topPointsPill?.addEventListener('click', () => {
    if (isGamificationEnabled('enableScoreboard')) {
      dom.scoreboardSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  dom.topDailyPill?.addEventListener('click', () => {
    if (isGamificationEnabled('enableScoreboard')) {
      (dom.dailyStreakCard || dom.scoreboardSection)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // Climate Zone Theme Switcher (6 Worlds × 30 Animals)
  dom.themeSwitcherBar?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-theme-id]');
    if (!btn) return;
    const nextThemeId = btn.dataset.themeId;
    if (nextThemeId && nextThemeId !== getActiveTheme().id) {
      applyTheme(nextThemeId, { persist: true, showToast: true });
    }
  });

  // Interactive animal stickers on the Scoreboard
  dom.scoreboardTiers?.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-sb-animal]');
    if (!tile) return;
    const animal = ALL_ANIMALS.find(a => a.id === tile.dataset.sbAnimal);
    if (!animal) return;

    const unlocked = appState.discoveredAnimals.includes(animal.id);
    if (unlocked) {
      const visits = (appState.animalCounts && appState.animalCounts[animal.id]) || 1;
      savanna.showToast(
        `${animal.name} (${visits}× gesehen): ${animal.fact}`,
        animal.rarity === 'rare' || animal.rarity === 'legendary' ? 'rare' : 'normal',
        4800
      );
      if (appState.options.soundEnabled) {
        audio.speak(animal.name, { rate: 0.92 });
      }
    } else {
      const rarityGatingOn = isGamificationEnabled('enableRarityGating');
      const msg = rarityGatingOn && animal.minStreak > 1
        ? `Noch gesperrt (${animal.rarityLabel}): Schaffe eine ${animal.minStreak}er-Serie, um dieses Tier freizuschalten!`
        : 'Noch gesperrt: Schreibe Wörter richtig, um dieses Savannen-Tier freizuschalten!';
      savanna.showToast(msg, 'normal', 3800);
    }
  });
}

// ============================================================================
// LINK SHARING (KONFIGURATION & SCORE PER LINK TEILEN / EMPFANGEN)
// ============================================================================

let pendingIncomingShare = null;

async function copyTextToClipboard(text, inputEl = null) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (inputEl) {
    try {
      inputEl.focus();
      inputEl.select();
      inputEl.setSelectionRange(0, text.length);
      return document.execCommand('copy');
    } catch {
      return false;
    }
  }
  return false;
}

function clearShareHash() {
  if (window.location.hash.startsWith('#cfg=') || window.location.hash.startsWith('#score=')) {
    const cleanUrl = `${window.location.pathname}${window.location.search}`;
    window.history.replaceState(null, '', cleanUrl);
  }
}

function formatGermanDate(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '';
  const [y, m, d] = isoDate.split('-');
  return `${d}.${m}.${y}`;
}

function renderQrInto(url, { boxEl, svgEl, noteEl, downloadBtn, label, defaultNote }) {
  if (!boxEl || !svgEl) return;
  boxEl.classList.remove('hidden');
  const qr = createQrSvg(url, { label });
  if (!qr) {
    svgEl.innerHTML = '';
    svgEl.classList.add('hidden');
    delete svgEl.dataset.qrSvg;
    if (downloadBtn) downloadBtn.classList.add('hidden');
    if (noteEl) {
      noteEl.className = 'share-qr-fallback';
      noteEl.textContent = 'Dieser Link ist sehr lang (> 2.900 Zeichen) und passt leider nicht in einen QR-Code — bitte einfach den Link oben kopieren.';
    }
    return;
  }

  svgEl.classList.remove('hidden');
  svgEl.classList.toggle('is-dense', qr.version >= 20);
  svgEl.innerHTML = qr.svg;
  svgEl.dataset.qrSvg = qr.svg;
  if (downloadBtn) downloadBtn.classList.remove('hidden');
  if (noteEl) {
    noteEl.className = 'share-qr-note';
    noteEl.textContent = defaultNote;
  }
}

async function generateConfigShareLink({ autoCopy = true } = {}) {
  const url = await buildConfigShareUrl(appState);
  if (dom.configShareUrl) dom.configShareUrl.value = url;
  if (dom.configShareOutput) dom.configShareOutput.classList.remove('hidden');
  if (dom.btnNativeShareConfig && typeof navigator.share === 'function') {
    dom.btnNativeShareConfig.classList.remove('hidden');
  }
  renderQrInto(url, {
    boxEl: dom.configQrBox,
    svgEl: dom.configQrSvg,
    noteEl: dom.configQrNote,
    downloadBtn: dom.btnDownloadConfigQr,
    label: 'QR-Code für Entdecker-Checker Konfiguration',
    defaultNote: 'Scanne den QR-Code mit der Kamera eines anderen Geräts, um Wörter, Sätze, Diktat & Einstellungen direkt zu übernehmen.'
  });
  if (autoCopy) {
    const ok = await copyTextToClipboard(url, dom.configShareUrl);
    if (dom.configCopyStatus) {
      dom.configCopyStatus.textContent = ok
        ? '✓ Link in die Zwischenablage kopiert!'
        : 'Link erstellt — bitte oben markieren und kopieren.';
    }
  }
  return url;
}

async function refreshScoreShareLink() {
  const daily = getEffectiveDailyStreak(appState);
  const name = dom.shareScoreName ? dom.shareScoreName.value.trim() : '';
  const url = await buildScoreShareUrl(appState, {
    playerName: name,
    effectiveDailyStreak: daily.count
  });
  if (dom.scoreShareUrl) dom.scoreShareUrl.value = url;
  renderQrInto(url, {
    boxEl: dom.scoreQrBox,
    svgEl: dom.scoreQrSvg,
    noteEl: dom.scoreQrNote,
    downloadBtn: dom.btnDownloadScoreQr,
    label: 'QR-Code für Savannen-Score',
    defaultNote: 'Einfach mit Handy oder Tablet scannen, um den Savannen-Score direkt anzuzeigen oder zu übernehmen.'
  });
  return url;
}

async function openShareScoreModal() {
  const discoveredCount = appState.discoveredAnimals.length;
  const totalAnimals = ALL_ANIMALS.length;
  const totalPoints = appState.totalPoints || 0;
  const rank = getRankInfo(totalPoints);
  const daily = getEffectiveDailyStreak(appState);

  if (dom.shareScoreSummary) {
    dom.shareScoreSummary.innerHTML = `
      <div class="share-rank-pill">
        <span aria-hidden="true">${rank.current.icon}</span>
        <span>Rang: ${escapeHtml(rank.current.title)}</span>
      </div>
      <div class="share-preview-grid">
        <div class="share-preview-stat">
          <strong>🐾 ${discoveredCount} / ${totalAnimals}</strong>
          <span>Tiere freigeschaltet</span>
        </div>
        <div class="share-preview-stat">
          <strong>⭐ ${totalPoints}</strong>
          <span>Savannen-Punkte</span>
        </div>
        <div class="share-preview-stat">
          <strong>✓ ${appState.totalCorrect || 0}</strong>
          <span>Richtige Wörter</span>
        </div>
        <div class="share-preview-stat">
          <strong>🔥 ${daily.count} ${daily.count === 1 ? 'Tag' : 'Tage'}</strong>
          <span>Tage-Serie (Rekord: ${appState.bestStreak || 0}er)</span>
        </div>
      </div>
    `;
  }

  if (dom.scoreCopyStatus) dom.scoreCopyStatus.textContent = '';
  if (dom.btnNativeShareScore && typeof navigator.share === 'function') {
    dom.btnNativeShareScore.classList.remove('hidden');
  }

  await refreshScoreShareLink();
  openModal(dom.modalShareScore);
}

async function openBackupQrModal() {
  const activeTheme = getActiveTheme();
  const activeIds = savanna.getActiveAnimalIds();
  if (!appState.sceneAnimals || typeof appState.sceneAnimals !== 'object') {
    appState.sceneAnimals = {};
  }
  appState.sceneAnimals[activeTheme.id] = activeIds;

  const daily = getEffectiveDailyStreak(appState);
  const url = await buildBackupShareUrl(appState, { effectiveDailyStreak: daily.count });
  if (dom.backupShareUrl) dom.backupShareUrl.value = url;

  if (dom.backupQrSummary) {
    const visibleCount = activeIds.length;
    dom.backupQrSummary.innerHTML = `
      <div class="share-preview-stats">
        <div class="share-preview-stat">
          <strong>📝 ${appState.words.length}</strong>
          <span>Lernwörter (${appState.sentences.length} Sätze)</span>
        </div>
        <div class="share-preview-stat">
          <strong>🐾 ${appState.discoveredAnimals.length} / ${ALL_ANIMALS.length}</strong>
          <span>Freigeschaltet (${visibleCount} aktiv)</span>
        </div>
        <div class="share-preview-stat">
          <strong>⭐ ${appState.totalPoints || 0}</strong>
          <span>Entdecker-Punkte</span>
        </div>
        <div class="share-preview-stat">
          <strong>🔥 ${daily.count} ${daily.count === 1 ? 'Tag' : 'Tage'}</strong>
          <span>Tage-Serie (Rekord: ${appState.bestStreak || 0}er)</span>
        </div>
      </div>
    `;
  }

  renderQrInto(url, {
    boxEl: dom.backupQrBox,
    svgEl: dom.backupQrSvg,
    noteEl: dom.backupQrNote,
    downloadBtn: dom.btnDownloadBackupQr,
    label: 'QR-Code für Entdecker-Checker Komplettsicherung',
    defaultNote: 'Scanne den QR-Code mit der Kamera eines anderen Geräts oder speichere ihn als Bild.'
  });

  if (dom.backupCopyStatus) dom.backupCopyStatus.textContent = '';
  if (dom.btnNativeShareBackup && typeof navigator.share === 'function') {
    dom.btnNativeShareBackup.classList.remove('hidden');
  }

  openModal(dom.modalBackupQr);
}

function closeIncomingShareModal() {
  pendingIncomingShare = null;
  clearShareHash();
  closeModal(dom.modalIncomingShare);
}

function applyIncomingShare() {
  if (!pendingIncomingShare) {
    closeIncomingShareModal();
    return;
  }

  if (pendingIncomingShare.type === 'backup') {
    const b = pendingIncomingShare.data;
    appState.words = b.words;
    appState.sentences = b.sentences;
    appState.dictation = b.dictation;
    appState.options = { ...appState.options, ...b.options };
    appState.discoveredAnimals = [...new Set([...(appState.discoveredAnimals || []), ...b.discoveredAnimals])];
    appState.animalCounts = { ...(appState.animalCounts || {}) };
    for (const [id, count] of Object.entries(b.animalCounts || {})) {
      appState.animalCounts[id] = Math.max(appState.animalCounts[id] || 0, count);
    }
    appState.sceneAnimals = { ...(appState.sceneAnimals || {}), ...(b.sceneAnimals || {}) };
    appState.totalPoints = Math.max(appState.totalPoints || 0, b.totalPoints);
    appState.totalCorrect = Math.max(appState.totalCorrect || 0, b.totalCorrect);
    streak = Math.max(streak, b.currentStreak || 0);
    appState.currentStreak = streak;
    appState.bestStreak = Math.max(appState.bestStreak || 0, streak, b.bestStreak);
    appState.dailyStreak = Math.max(appState.dailyStreak || 0, b.dailyStreak);
    appState.bestDailyStreak = Math.max(appState.bestDailyStreak || 0, b.bestDailyStreak);
    if (b.lastPracticeDate && (!appState.lastPracticeDate || b.lastPracticeDate > appState.lastPracticeDate)) {
      appState.lastPracticeDate = b.lastPracticeDate;
    }
    appState.animalProgress = Math.max(appState.animalProgress || 0, b.animalProgress || 0);
    appState.practiceHistory = { ...(appState.practiceHistory || {}) };
    for (const [dateKey, count] of Object.entries(b.practiceHistory || {})) {
      appState.practiceHistory[dateKey] = Math.max(appState.practiceHistory[dateKey] || 0, count);
    }
    saveState(appState);

    audio.setSoundEnabled(appState.options.soundEnabled);
    syncDictationSentences({ resetProgress: true });
    syncDictationTuningControls();
    updateSoundToggleIcon();
    syncEnterKeyHint();
    applyGamificationVisibility();
    applyTheme(appState.options.theme || 'savanna', { persist: false });
    updateTierbuchBadge();
    updateStreakDisplay();
    updateAnimalProgressDisplay();
    updatePointsDisplay();
    renderDailyStreak();
    renderScoreboard();
    taskQueue = [];
    nextTask({ shouldSpeak: false });

    closeIncomingShareModal();
    savanna.showToast(`✓ Komplettsicherung übernommen (${appState.discoveredAnimals.length}/${ALL_ANIMALS.length} Tiere, ${appState.totalPoints} ⭐)!`, 'rare', 4800);
    return;
  }

  if (pendingIncomingShare.type === 'cfg') {
    const cfg = pendingIncomingShare.data;
    appState.words = cfg.words;
    appState.sentences = cfg.sentences;
    appState.dictation = cfg.dictation;
    appState.options = {
      ...appState.options,
      ...cfg.options
    };
    saveState(appState);

    audio.setSoundEnabled(appState.options.soundEnabled);
    syncDictationSentences({ resetProgress: true });
    syncDictationTuningControls();
    updateSoundToggleIcon();
    syncEnterKeyHint();
    applyGamificationVisibility();
    applyTheme(appState.options.theme || 'savanna', { persist: false });
    updateStreakDisplay();
    taskQueue = [];
    nextTask({ shouldSpeak: false });

    closeIncomingShareModal();
    savanna.showToast(`✓ Konfiguration übernommen (${appState.words.length} Lernwörter, ${appState.sentences.length} Sätze)!`, 'rare', 4800);
    return;
  }

  if (pendingIncomingShare.type === 'score') {
    const sc = pendingIncomingShare.data;
    appState.discoveredAnimals = [...new Set([...(appState.discoveredAnimals || []), ...sc.discoveredAnimals])];
    appState.animalCounts = { ...(appState.animalCounts || {}) };
    for (const [id, count] of Object.entries(sc.animalCounts || {})) {
      appState.animalCounts[id] = Math.max(appState.animalCounts[id] || 0, count);
    }
    appState.totalPoints = Math.max(appState.totalPoints || 0, sc.totalPoints);
    appState.totalCorrect = Math.max(appState.totalCorrect || 0, sc.totalCorrect);
    appState.bestStreak = Math.max(appState.bestStreak || 0, sc.bestStreak);
    appState.dailyStreak = Math.max(appState.dailyStreak || 0, sc.dailyStreak);
    appState.bestDailyStreak = Math.max(appState.bestDailyStreak || 0, sc.bestDailyStreak);
    if (sc.lastPracticeDate && (!appState.lastPracticeDate || sc.lastPracticeDate > appState.lastPracticeDate)) {
      appState.lastPracticeDate = sc.lastPracticeDate;
    }
    appState.animalProgress = Math.max(appState.animalProgress || 0, sc.animalProgress);

    saveState(appState);
    updateTierbuchBadge();
    updateStreakDisplay();
    updateAnimalProgressDisplay();
    updatePointsDisplay();
    renderDailyStreak();
    renderScoreboard();

    closeIncomingShareModal();
    savanna.showToast(`✓ Score übernommen (${appState.discoveredAnimals.length}/${ALL_ANIMALS.length} Tiere, ${appState.totalPoints} ⭐)!`, 'rare', 4800);
  }
}

async function checkIncomingShareLink() {
  const parsed = await parseShareFromHash(window.location.hash);
  if (!parsed) return;

  pendingIncomingShare = parsed;

  if (parsed.type === 'error') {
    dom.incomingShareTitle.textContent = '⚠️ Link konnte nicht geladen werden';
    dom.incomingShareSubtitle.textContent = 'Bitte prüfe, ob der Link vollständig kopiert wurde.';
    dom.incomingShareBody.innerHTML = `<div class="share-error-box">${escapeHtml(parsed.message)}</div>`;
    dom.btnIncomingCancel.textContent = 'Schließen';
    dom.btnIncomingApply.classList.add('hidden');
    openModal(dom.modalIncomingShare);
    return;
  }

  dom.btnIncomingApply.classList.remove('hidden');

  if (parsed.type === 'backup') {
    const b = parsed.data;
    const theme = getThemeById(b.options?.theme || 'savanna');
    const activeSceneCount = (b.sceneAnimals?.[theme.id] || []).length;
    dom.incomingShareTitle.textContent = '📦 Komplettsicherung erhalten';
    dom.incomingShareSubtitle.textContent = b.sharedAt
      ? `Sicherung vom ${b.sharedAt} — Wörter, Einstellungen, Tiere & Fortschritt übernehmen?`
      : 'Möchtest du Wörter, Einstellungen, Tiere & Fortschritt auf dieses Gerät übernehmen?';
    dom.incomingShareBody.innerHTML = `
      <div class="share-preview-stats">
        <div class="share-preview-stat">
          <strong>📝 ${b.words.length}</strong>
          <span>Lernwörter (${b.sentences.length} Sätze)</span>
        </div>
        <div class="share-preview-stat">
          <strong>🐾 ${b.discoveredAnimals.length} / ${ALL_ANIMALS.length}</strong>
          <span>Freigeschaltet (${activeSceneCount} aktiv)</span>
        </div>
        <div class="share-preview-stat">
          <strong>⭐ ${b.totalPoints}</strong>
          <span>Entdecker-Punkte</span>
        </div>
        <div class="share-preview-stat">
          <strong>🔥 ${b.dailyStreak} ${b.dailyStreak === 1 ? 'Tag' : 'Tage'}</strong>
          <span>Tage-Serie (Rekord: ${b.bestStreak}er)</span>
        </div>
      </div>
      <div class="share-preview-note">
        ✓ Übernimmt deine komplette Sicherung inkl. aktiver Welt (${escapeHtml(theme.icon)} ${escapeHtml(theme.name)}) und sichtbarer Tiere.
      </div>
    `;
    dom.btnIncomingCancel.textContent = 'Abbrechen';
    dom.btnIncomingApply.textContent = '✓ Sicherung übernehmen';
    openModal(dom.modalIncomingShare);
    return;
  }

  if (parsed.type === 'cfg') {
    const cfg = parsed.data;
    const dictCount = splitDictationSentences(cfg.dictation?.text || '').length;
    const activeGamifications = GAMIFICATION_KEYS.filter(k => cfg.options[k] !== false).length;
    const mFlee = Math.min(10, Math.max(1, Math.round(Number(cfg.options.mistakesBeforeFlee) || 3)));
    const scareLabel = cfg.options.scareMode === 'pause'
      ? 'Nur Aufhorchen'
      : `Tier weg ab ${mFlee} ${mFlee === 1 ? 'Fehler' : 'Fehlern'}`;

    dom.incomingShareTitle.textContent = '🔗 Geteilte Konfiguration erhalten';
    dom.incomingShareSubtitle.textContent = 'Möchtest du diese Lernlisten und Einstellungen in deinem Browser übernehmen?';
    dom.incomingShareBody.innerHTML = `
      <div class="share-preview-grid">
        <div class="share-preview-stat">
          <strong>📝 ${cfg.words.length}</strong>
          <span>Lernwörter</span>
        </div>
        <div class="share-preview-stat">
          <strong>💬 ${cfg.sentences.length}</strong>
          <span>Übungssätze</span>
        </div>
        <div class="share-preview-stat">
          <strong>📖 ${dictCount} ${dictCount === 1 ? 'Satz' : 'Sätze'}</strong>
          <span>Diktat: ${escapeHtml(cfg.dictation?.title || 'Mein Diktat')}</span>
        </div>
        <div class="share-preview-stat">
          <strong>🎮 ${activeGamifications}/${GAMIFICATION_KEYS.length}</strong>
          <span>Gamifications · ${escapeHtml(scareLabel)}</span>
        </div>
      </div>
      <div class="share-note-box">
        ✓ Dein eigener Savannen-Score, bereits freigeschaltete Tiere und Serien bleiben vollständig erhalten.
      </div>
    `;
    dom.btnIncomingCancel.textContent = 'Abbrechen';
    dom.btnIncomingApply.textContent = '✓ Konfiguration übernehmen';
    openModal(dom.modalIncomingShare);
    return;
  }

  if (parsed.type === 'score') {
    const sc = parsed.data;
    const rank = getRankInfo(sc.totalPoints);
    const titlePrefix = sc.playerName ? `${sc.playerName}s Savannen-Score` : 'Geteilter Savannen-Score';
    const dateStr = formatGermanDate(sc.sharedAt);

    dom.incomingShareTitle.textContent = `🏆 ${titlePrefix}`;
    dom.incomingShareSubtitle.textContent = dateStr
      ? `Stand vom ${dateStr} — alle Erfolge auf einen Blick`
      : 'Alle Savannen-Erfolge auf einen Blick';

    const unlockedAnimals = ALL_ANIMALS.filter(a => sc.discoveredAnimals.includes(a.id));
    const animalsHtml = unlockedAnimals.length > 0
      ? `<div class="share-animals-grid">${unlockedAnimals.map(a => `
          <div class="share-animal-chip" title="${escapeHtml(a.name)} (${sc.animalCounts[a.id] || 1}×)">
            ${ANIMAL_SVGS[a.id] || ''}
            <span>${escapeHtml(a.name)}</span>
          </div>
        `).join('')}</div>`
      : '<div class="share-note-box">Noch keine Tiere freigeschaltet — die Safari fängt gerade erst an!</div>';

    dom.incomingShareBody.innerHTML = `
      <div>
        <div class="share-rank-pill">
          <span aria-hidden="true">${rank.current.icon}</span>
          <span>Rang: ${escapeHtml(rank.current.title)}</span>
        </div>
        <div class="share-preview-grid">
          <div class="share-preview-stat">
            <strong>🐾 ${sc.discoveredAnimals.length} / ${ALL_ANIMALS.length}</strong>
            <span>Tiere freigeschaltet</span>
          </div>
          <div class="share-preview-stat">
            <strong>⭐ ${sc.totalPoints}</strong>
            <span>Savannen-Punkte</span>
          </div>
          <div class="share-preview-stat">
            <strong>✓ ${sc.totalCorrect}</strong>
            <span>Richtige Wörter</span>
          </div>
          <div class="share-preview-stat">
            <strong>🏆 ${sc.bestStreak}er · 🔥 ${sc.dailyStreak}T</strong>
            <span>Beste Serie &amp; Tage</span>
          </div>
        </div>
      </div>
      ${animalsHtml}
    `;
    dom.btnIncomingCancel.textContent = 'Schließen';
    dom.btnIncomingApply.textContent = '📥 Auf dieses Gerät übernehmen';
    openModal(dom.modalIncomingShare);
  }
}

function bindShareEvents() {
  // Share Config (in Settings -> Optionen & Backup)
  dom.btnShareConfig?.addEventListener('click', () => {
    generateConfigShareLink({ autoCopy: true });
  });

  dom.btnCopyConfigLink?.addEventListener('click', async () => {
    const url = dom.configShareUrl?.value || await generateConfigShareLink({ autoCopy: false });
    const ok = await copyTextToClipboard(url, dom.configShareUrl);
    if (dom.configCopyStatus) {
      dom.configCopyStatus.textContent = ok
        ? '✓ Link kopiert!'
        : 'Bitte Link markieren und manuell kopieren.';
    }
  });

  dom.btnNativeShareConfig?.addEventListener('click', async () => {
    const url = dom.configShareUrl?.value || await generateConfigShareLink({ autoCopy: false });
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Entdecker-Checker — Lern-Konfiguration',
          text: 'Hier ist meine Lernwörter- und Übungs-Konfiguration für Entdecker-Checker:',
          url
        });
      } catch {
        // User canceled native share
      }
    }
  });

  dom.btnDownloadConfigQr?.addEventListener('click', async () => {
    const svg = dom.configQrSvg?.dataset?.qrSvg;
    if (!svg) return;
    const ok = await downloadQrPng(svg, 'entdecker-checker-konfiguration-qr.png', 768);
    if (dom.configCopyStatus) {
      dom.configCopyStatus.textContent = ok ? '✓ QR-Code als PNG gespeichert!' : 'QR-Code konnte nicht gespeichert werden.';
    }
  });

  // Share Score (from Scoreboard header)
  dom.btnShareScore?.addEventListener('click', () => {
    openShareScoreModal();
  });

  dom.shareScoreName?.addEventListener('input', () => {
    refreshScoreShareLink();
    if (dom.scoreCopyStatus) dom.scoreCopyStatus.textContent = '';
  });

  dom.btnCopyScoreLink?.addEventListener('click', async () => {
    const url = await refreshScoreShareLink();
    const ok = await copyTextToClipboard(url, dom.scoreShareUrl);
    if (dom.scoreCopyStatus) {
      dom.scoreCopyStatus.textContent = ok
        ? '✓ Score-Link in die Zwischenablage kopiert!'
        : 'Bitte Link oben markieren und kopieren.';
    }
  });

  dom.btnDownloadScoreQr?.addEventListener('click', async () => {
    const svg = dom.scoreQrSvg?.dataset?.qrSvg;
    if (!svg) return;
    const ok = await downloadQrPng(svg, 'entdecker-checker-score-qr.png', 640);
    if (dom.scoreCopyStatus) {
      dom.scoreCopyStatus.textContent = ok ? '✓ QR-Code als PNG gespeichert!' : 'QR-Code konnte nicht gespeichert werden.';
    }
  });

  dom.btnNativeShareScore?.addEventListener('click', async () => {
    const url = await refreshScoreShareLink();
    const name = dom.shareScoreName?.value.trim();
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: name ? `${name}s Entdecker-Checker Score` : 'Mein Entdecker-Checker Score',
          text: `Schau mal mein Scoreboard an: ${appState.discoveredAnimals.length}/${ALL_ANIMALS.length} Tiere und ${appState.totalPoints || 0} ⭐ Punkte!`,
          url
        });
      } catch {
        // User canceled native share
      }
    }
  });

  // Full Backup Export via QR-Code (from Settings -> Sicherung)
  dom.btnExportQr?.addEventListener('click', () => {
    closeModal(dom.modalSettings);
    openBackupQrModal();
  });

  dom.btnCopyBackupLink?.addEventListener('click', async () => {
    const url = dom.backupShareUrl?.value || '';
    if (!url) return;
    const ok = await copyTextToClipboard(url, dom.backupShareUrl);
    if (dom.backupCopyStatus) {
      dom.backupCopyStatus.textContent = ok
        ? '✓ Sicherungs-Link in die Zwischenablage kopiert!'
        : 'Bitte Link oben markieren und kopieren.';
    }
  });

  dom.btnDownloadBackupQr?.addEventListener('click', async () => {
    const svg = dom.backupQrSvg?.dataset?.qrSvg;
    if (!svg) return;
    const ok = await downloadQrPng(svg, 'entdecker-checker-sicherung-qr.png', 768);
    if (dom.backupCopyStatus) {
      dom.backupCopyStatus.textContent = ok ? '✓ QR-Code als PNG gespeichert!' : 'QR-Code konnte nicht gespeichert werden.';
    }
  });

  dom.btnNativeShareBackup?.addEventListener('click', async () => {
    const url = dom.backupShareUrl?.value || '';
    if (!url || typeof navigator.share !== 'function') return;
    try {
      await navigator.share({
        title: 'Entdecker-Checker — Komplettsicherung',
        text: 'Hier ist meine Entdecker-Checker Komplettsicherung (Wörter, Tiere & Fortschritt):',
        url
      });
    } catch {
      // User canceled native share
    }
  });

  dom.modalBackupQr?.addEventListener('click', (e) => {
    if (e.target === dom.modalBackupQr) {
      closeModal(dom.modalBackupQr);
    }
  });

  // Incoming Share modal actions
  dom.btnIncomingClose?.addEventListener('click', closeIncomingShareModal);
  dom.btnIncomingCancel?.addEventListener('click', closeIncomingShareModal);
  dom.btnIncomingApply?.addEventListener('click', applyIncomingShare);
  dom.modalIncomingShare?.addEventListener('click', (e) => {
    if (e.target === dom.modalIncomingShare) {
      closeIncomingShareModal();
    }
  });

  window.addEventListener('hashchange', () => {
    checkIncomingShareLink();
  });
}

// ============================================================================
// BOOTSTRAP
// ============================================================================

function openWelcomeModal() {
  if (!dom.modalWelcome) return;
  openModal(dom.modalWelcome);
  window.setTimeout(() => {
    dom.btnWelcomeStart?.focus({ preventScroll: true });
  }, 40);
}

function closeWelcomeModal() {
  if (!dom.modalWelcome) return;
  closeModal(dom.modalWelcome);
  if (!appState.hasSeenWelcome) {
    appState.hasSeenWelcome = true;
    saveState(appState);
  }
  dom.spellingInput?.focus({ preventScroll: true });
}

function bindWelcomeEvents() {
  dom.btnWelcomeStart?.addEventListener('click', closeWelcomeModal);
  dom.btnWelcomeClose?.addEventListener('click', closeWelcomeModal);
  dom.modalWelcome?.addEventListener('click', (e) => {
    if (e.target === dom.modalWelcome) {
      closeWelcomeModal();
    }
  });
  dom.btnShowWelcome?.addEventListener('click', () => {
    closeModal(dom.modalSettings);
    openWelcomeModal();
  });
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const isSecureContext = window.location.protocol === 'https:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';
  if (!isSecureContext) return;

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' })
      .then((registration) => {
        window.addEventListener('online', () => {
          registration.update().catch(() => {});
        });
      })
      .catch(() => {
        // Service worker registration failed (e.g. restricted browsing mode)
      });
  });
}

function init() {
  audio.setSoundEnabled(appState.options.soundEnabled);
  audio.setPreferredVoice(appState.options.voiceName || '');
  audio.onVoicesChanged(() => {
    populateVoiceOptions();
  });
  syncDictationSentences({ resetProgress: true });
  syncDictationTuningControls();
  updateSoundToggleIcon();
  syncEnterKeyHint();
  applyTheme(appState.options.theme || 'savanna', { persist: false });
  updateStreakDisplay();
  updatePointsDisplay();
  renderDailyStreak();
  applyGamificationVisibility();
  bindEvents();
  bindShareEvents();
  bindWelcomeEvents();
  nextTask({ shouldSpeak: false });
  autoResizeSpellingInput();
  checkIncomingShareLink();
  if (!appState.hasSeenWelcome && (!dom.modalIncomingShare || dom.modalIncomingShare.classList.contains('hidden'))) {
    openWelcomeModal();
  }
  registerServiceWorker();
}

init();
