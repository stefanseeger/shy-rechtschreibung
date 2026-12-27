/**
 * 7 Interactive, Child-Friendly Animal Mini-Games for Savannen-Wörter
 * Triggered when a new animal arrives (2 alternating games per climate zone):
 *   1. fishing — 🎣 Angel-Minispiel (Unterwasserwelt, Ozean, Arktis-Wasser)
 *   2. bubbles — 🫧 Blasen-Platzen (Ozean, Unterwasserwelt)
 *   3. photo   — 📸 Tier-Foto knipsen (Savanne, Wüste, Arktis)
 *   4. tracks  — 🐾 Versteck-Suche (Wüste, Savanne)
 *   5. snow    — ❄️ Schnee-Wegwischen (Arktis)
 *   6. feed    — 🍎 Leckerli-Füttern (Regenwald, Heimischer Wald)
 *   7. melody  — 🎵 Tier-Melodie (Heimischer Wald, Regenwald)
 */

import { ALL_ANIMAL_SVGS } from './theme-animals-svg.js?v=4';

export const ALL_MINIGAME_TYPES = ['fishing', 'bubbles', 'photo', 'tracks', 'snow', 'feed', 'melody'];

export function pickMiniGameType(themeId, animal, lastGameType = null) {
  let pool;
  if (themeId === 'ocean' || themeId === 'aquarium') {
    pool = ['fishing', 'bubbles'];
  } else if (themeId === 'arctic') {
    pool = animal?.habitat === 'wateringHole' ? ['fishing', 'snow'] : ['snow', 'photo'];
  } else if (themeId === 'desert') {
    pool = ['tracks', 'photo'];
  } else if (themeId === 'forest') {
    pool = ['feed', 'melody'];
  } else if (themeId === 'rainforest') {
    pool = ['melody', 'feed'];
  } else {
    pool = ['photo', 'tracks'];
  }

  const alternate = pool.find(t => t !== lastGameType);
  return alternate || pool[0];
}

export class MiniGameController {
  constructor({
    modalEl,
    titleEl,
    subtitleEl,
    stageEl,
    statusEl,
    actionBtnEl,
    skipBtnEl,
    onSuccessSound,
    onMissSound,
    onPlayNote
  }) {
    this.modalEl = modalEl;
    this.titleEl = titleEl;
    this.subtitleEl = subtitleEl;
    this.stageEl = stageEl;
    this.statusEl = statusEl;
    this.actionBtnEl = actionBtnEl;
    this.skipBtnEl = skipBtnEl;
    this.onSuccessSound = onSuccessSound;
    this.onMissSound = onMissSound;
    this.onPlayNote = onPlayNote;

    this.rafId = null;
    this.timers = [];
    this.active = false;
    this.completed = false;
    this.resolveFn = null;
    this.currentAction = null;
    this.lastGameType = null;

    this.openedAt = 0;

    this._onKeyDown = (e) => {
      if (!this.active || this.completed) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        this._finish({ won: false, skipped: true });
        return;
      }
      if (e.repeat) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        if (performance.now() - this.openedAt < 280) return;
        if (this.currentAction) {
          e.preventDefault();
          this.currentAction();
        }
      }
    };

    this.actionBtnEl?.addEventListener('click', () => {
      if (this.active && !this.completed && this.currentAction) {
        this.currentAction();
      }
    });

    this.skipBtnEl?.addEventListener('click', () => {
      if (this.active && !this.completed) {
        this._finish({ won: false, skipped: true });
      }
    });
  }

  _setTimer(fn, ms) {
    const id = window.setTimeout(fn, ms);
    this.timers.push(id);
    return id;
  }

  _clearTimers() {
    for (const id of this.timers) {
      window.clearTimeout(id);
    }
    this.timers = [];
  }

  /**
   * Launch a mini-game for the arriving animal.
   * Resolves with { won: boolean, skipped: boolean, gameType: string }.
   */
  play({ theme, animal, forceType = null }) {
    this.cancel();
    const gameType = forceType && ALL_MINIGAME_TYPES.includes(forceType)
      ? forceType
      : pickMiniGameType(theme.id, animal, this.lastGameType);
    this.gameType = gameType;
    this.lastGameType = gameType;
    this.active = true;
    this.completed = false;
    this.openedAt = performance.now();

    window.addEventListener('keydown', this._onKeyDown);
    this.modalEl?.classList.remove('hidden');

    return new Promise((resolve) => {
      this.resolveFn = resolve;
      switch (gameType) {
        case 'fishing': this._setupFishing(theme, animal); break;
        case 'bubbles': this._setupBubbles(theme, animal); break;
        case 'tracks':  this._setupTracks(theme, animal); break;
        case 'snow':    this._setupSnow(theme, animal); break;
        case 'feed':    this._setupFeeding(theme, animal); break;
        case 'melody':  this._setupMelody(theme, animal); break;
        default:        this._setupPhoto(theme, animal); break;
      }
    });
  }

  cancel() {
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this._clearTimers();
    window.removeEventListener('keydown', this._onKeyDown);
    const pendingResolve = this.resolveFn;
    const prevType = this.gameType;
    this.resolveFn = null;
    this.active = false;
    this.completed = false;
    this.currentAction = null;
    this.modalEl?.classList.add('hidden');
    pendingResolve?.({ won: false, skipped: true, gameType: prevType });
  }

  _finish({ won, skipped = false }) {
    if (!this.active || this.completed) return;
    this.completed = true;
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this._clearTimers();
    window.removeEventListener('keydown', this._onKeyDown);
    const resolve = this.resolveFn;
    this.resolveFn = null;
    const gameType = this.gameType;

    const closeAndResolve = () => {
      this.active = false;
      this.currentAction = null;
      this.modalEl?.classList.add('hidden');
      if (resolve) resolve({ won, skipped, gameType });
    };

    if (skipped) {
      closeAndResolve();
    } else {
      this._setTimer(closeAndResolve, 1050);
    }
  }

  // ==========================================================================
  // MINI-GAME 1: 🎣 ANGELN (Underwater / Ocean / Arctic Water)
  // ==========================================================================
  _setupFishing(theme, animal) {
    const svg = ALL_ANIMAL_SVGS[animal.id] || '';
    this.titleEl.textContent = '🎣 Angel-Minispiel!';
    this.subtitleEl.textContent = `${animal.article} ${animal.name} schwimmt vorbei! Tippe auf die grüne Fang-Zone oder „Einholen!“, wenn es darin ist.`;
    this.statusEl.textContent = 'Warte auf den richtigen Moment…';
    this.statusEl.className = 'minigame-status';
    this.actionBtnEl.classList.remove('hidden');
    this.actionBtnEl.disabled = false;
    this.actionBtnEl.textContent = '🎣 Einholen!';

    this.stageEl.innerHTML = `
      <div class="mg-water-stage">
        <div class="mg-fishing-line" id="mg-fishing-line">
          <div class="mg-bobber" id="mg-bobber">🔴</div>
        </div>
        <div class="mg-track mg-track-water" id="mg-fishing-track">
          <div class="mg-catch-zone" id="mg-catch-zone" role="button" tabindex="0" aria-label="Fang-Zone — antippen zum Einholen" style="left: 34%; width: 32%;">
            <span>Fang-Zone</span>
          </div>
          <div class="mg-runner mg-fish-runner" id="mg-fish-runner" style="left: 10%;">
            ${svg}
          </div>
        </div>
      </div>
    `;

    const runner = this.stageEl.querySelector('#mg-fish-runner');
    const fishingLine = this.stageEl.querySelector('#mg-fishing-line');
    const fishingTrack = this.stageEl.querySelector('#mg-fishing-track');
    const bobber = this.stageEl.querySelector('#mg-bobber');
    let pos = 8;
    let dir = 1;
    let lastTime = performance.now();
    const speed = 56;

    const tick = (now) => {
      if (!this.active || this.completed) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      pos += dir * speed * dt;
      if (pos >= 90) { pos = 90; dir = -1; }
      else if (pos <= 10) { pos = 10; dir = 1; }
      if (runner) {
        runner.style.left = `${pos.toFixed(2)}%`;
        runner.classList.toggle('facing-left', dir < 0);
      }
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);

    this.currentAction = () => {
      if (pos >= 32 && pos <= 68) {
        this.onSuccessSound?.();
        runner?.classList.add('mg-caught');
        fishingLine?.classList.add('mg-reeling');
        this.statusEl.textContent = `✓ Geangelt! ${animal.article} ${animal.name} schwimmt jetzt ${theme.destinationLabel}! (+10 ⭐)`;
        this.statusEl.className = 'minigame-status success';
        this.actionBtnEl.disabled = true;
        this._finish({ won: true });
      } else {
        this.onMissSound?.();
        this.statusEl.textContent = 'Knapp daneben! Versuch es gleich noch einmal, wenn es in der Mitte ist.';
        this.statusEl.className = 'minigame-status gentle-miss';
        bobber?.classList.remove('mg-bobber-dip');
        void bobber?.offsetWidth;
        bobber?.classList.add('mg-bobber-dip');
      }
    };

    fishingTrack?.addEventListener('click', () => {
      if (this.active && !this.completed && this.currentAction) {
        this.currentAction();
      }
    });
  }

  // ==========================================================================
  // MINI-GAME 2: 🫧 BLASEN-PLATZEN (Ocean / Underwater)
  // ==========================================================================
  _setupBubbles(theme, animal) {
    const svg = ALL_ANIMAL_SVGS[animal.id] || '';
    const total = 5;
    let popped = 0;

    this.titleEl.textContent = '🫧 Blasen-Platzen!';
    this.subtitleEl.textContent = `Lass alle 5 Luftblasen platzen, um ${animal.defArticle.toLowerCase()} ${animal.name} sichtbar zu machen!`;
    this.statusEl.textContent = `0 von ${total} Blasen geplatzt`;
    this.statusEl.className = 'minigame-status';
    this.actionBtnEl.classList.add('hidden');

    const bubbleCoords = [
      { left: 20, top: 34, size: 54 },
      { left: 42, top: 64, size: 58 },
      { left: 54, top: 28, size: 52 },
      { left: 76, top: 36, size: 56 },
      { left: 72, top: 70, size: 50 }
    ];

    this.stageEl.innerHTML = `
      <div class="mg-bubbles-stage">
        <div class="mg-hidden-animal" id="mg-bubble-animal" style="opacity: 0.25;">${svg}</div>
        ${bubbleCoords.map((b, i) => `
          <button
            type="button"
            class="mg-bubble-btn"
            data-bubble-idx="${i}"
            style="left: ${b.left}%; top: ${b.top}%; width: ${b.size}px; height: ${b.size}px;"
            aria-label="Luftblase ${i + 1} platzen lassen"
          >🫧</button>
        `).join('')}
      </div>
    `;

    const animalEl = this.stageEl.querySelector('#mg-bubble-animal');
    const buttons = this.stageEl.querySelectorAll('.mg-bubble-btn');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.active || this.completed || btn.disabled) return;
        btn.disabled = true;
        btn.classList.add('popped');
        popped += 1;
        this.onPlayNote?.(440 + popped * 65);

        if (animalEl) {
          animalEl.style.opacity = String(0.25 + (popped / total) * 0.75);
        }

        if (popped >= total) {
          this.onSuccessSound?.();
          animalEl?.classList.add('happy-hop');
          this.statusEl.textContent = `✓ Blubb! ${animal.article} ${animal.name} taucht ${theme.destinationLabel} auf! (+10 ⭐)`;
          this.statusEl.className = 'minigame-status success';
          this._finish({ won: true });
        } else {
          this.statusEl.textContent = `${popped} von ${total} Blasen geplatzt — noch ${total - popped}!`;
        }
      });
    });

    this.currentAction = () => {
      this.stageEl.querySelector('.mg-bubble-btn:not(:disabled)')?.click();
    };
  }

  // ==========================================================================
  // MINI-GAME 3: 📸 TIER-FOTO KNIPSEN (Savanna / Desert / Arctic)
  // ==========================================================================
  _setupPhoto(theme, animal) {
    const svg = ALL_ANIMAL_SVGS[animal.id] || '';
    this.titleEl.textContent = '📸 Tier-Foto knipsen!';
    this.subtitleEl.textContent = `${animal.article} ${animal.name} schaut vorbei! Drücke auf „Foto knipsen!“, wenn es genau im Kamera-Rahmen ist.`;
    this.statusEl.textContent = 'Halte die Kamera bereit…';
    this.statusEl.className = 'minigame-status';
    this.actionBtnEl.classList.remove('hidden');
    this.actionBtnEl.disabled = false;
    this.actionBtnEl.textContent = '📸 Foto knipsen!';

    this.stageEl.innerHTML = `
      <div class="mg-photo-stage" id="mg-photo-stage">
        <div class="mg-camera-flash" id="mg-camera-flash"></div>
        <div class="mg-viewfinder-frame">
          <span class="mg-vf-corner tl"></span>
          <span class="mg-vf-corner tr"></span>
          <span class="mg-vf-corner bl"></span>
          <span class="mg-vf-corner br"></span>
          <span class="mg-vf-label">Fokus</span>
        </div>
        <div class="mg-runner mg-photo-runner" id="mg-photo-runner" style="left: 12%;">
          ${svg}
        </div>
      </div>
    `;

    const photoStage = this.stageEl.querySelector('#mg-photo-stage');
    const runner = this.stageEl.querySelector('#mg-photo-runner');
    const flash = this.stageEl.querySelector('#mg-camera-flash');
    let pos = 12;
    let dir = 1;
    let lastTime = performance.now();
    const speed = 52;

    const tick = (now) => {
      if (!this.active || this.completed) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      pos += dir * speed * dt;
      if (pos >= 88) { pos = 88; dir = -1; }
      else if (pos <= 12) { pos = 12; dir = 1; }
      if (runner) {
        runner.style.left = `${pos.toFixed(1)}%`;
        runner.classList.toggle('facing-left', dir < 0);
      }
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);

    this.currentAction = () => {
      if (flash) {
        flash.classList.remove('active');
        void flash.offsetWidth;
        flash.classList.add('active');
      }
      if (pos >= 33 && pos <= 67) {
        this.onSuccessSound?.();
        runner?.classList.add('mg-caught');
        this.statusEl.textContent = `✓ Schnappschuss gelungen! ${animal.article} ${animal.name} kommt ${theme.destinationLabel}! (+10 ⭐)`;
        this.statusEl.className = 'minigame-status success';
        this.actionBtnEl.disabled = true;
        this._finish({ won: true });
      } else {
        this.onMissSound?.();
        this.statusEl.textContent = 'Fast im Bild! Warte kurz, bis das Tier genau im Fokus-Rahmen ist.';
        this.statusEl.className = 'minigame-status gentle-miss';
      }
    };

    photoStage?.addEventListener('click', () => {
      if (this.active && !this.completed && this.currentAction) {
        this.currentAction();
      }
    });
  }

  // ==========================================================================
  // MINI-GAME 4: 🐾 VERSTECK-SUCHE (Desert / Savanna)
  // ==========================================================================
  _setupTracks(theme, animal) {
    const svg = ALL_ANIMAL_SVGS[animal.id] || '';
    const spots = theme.id === 'desert'
      ? [
          { icon: '🌴', label: 'Oasen-Palme' },
          { icon: '🪨', label: 'Sandstein-Fels' },
          { icon: '🌵', label: 'Kaktus' }
        ]
      : [
          { icon: '🌳', label: 'Akazie' },
          { icon: '🪨', label: 'Savannen-Fels' },
          { icon: '🌾', label: 'Hohes Gras' }
        ];
    const hiddenIdx = Math.floor(Math.random() * spots.length);

    this.titleEl.textContent = '🐾 Versteck-Suche!';
    this.subtitleEl.textContent = `Wo versteckt sich ${animal.defArticle.toLowerCase()} scheue ${animal.name}? Schau genau hin, wo es raschelt!`;
    this.statusEl.textContent = 'Tippe ein Versteck an…';
    this.statusEl.className = 'minigame-status';
    this.actionBtnEl.classList.add('hidden');

    this.stageEl.innerHTML = `
      <div class="mg-tracks-stage">
        ${spots.map((s, idx) => `
          <button
            type="button"
            class="mg-spot-btn ${idx === hiddenIdx ? 'mg-spot-hint' : ''}"
            data-spot-idx="${idx}"
            aria-label="${s.label} untersuchen"
          >
            <span class="mg-spot-art">${s.icon}</span>
            <span class="mg-spot-label">${s.label}</span>
          </button>
        `).join('')}
      </div>
    `;

    const buttons = this.stageEl.querySelectorAll('.mg-spot-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.active || this.completed || btn.disabled) return;
        const idx = Number(btn.dataset.spotIdx);
        if (idx === hiddenIdx) {
          this.onSuccessSound?.();
          btn.classList.add('found');
          btn.innerHTML = `<span class="mg-spot-revealed">${svg}</span><span class="mg-spot-label">Gefunden!</span>`;
          buttons.forEach(b => { b.disabled = true; });
          this.statusEl.textContent = `✓ Gefunden! ${animal.article} ${animal.name} traut sich ${theme.destinationLabel}! (+10 ⭐)`;
          this.statusEl.className = 'minigame-status success';
          this._finish({ won: true });
        } else {
          this.onMissSound?.();
          btn.disabled = true;
          btn.classList.add('empty');
          this.statusEl.textContent = 'Hier war nur der Wind — schau in einem anderen Versteck nach!';
          this.statusEl.className = 'minigame-status gentle-miss';
        }
      });
    });

    this.currentAction = () => {
      this.stageEl.querySelector(`.mg-spot-btn[data-spot-idx="${hiddenIdx}"]`)?.click();
    };
  }

  // ==========================================================================
  // MINI-GAME 5: ❄️ SCHNEE-WEGWISCHEN (Arctic)
  // ==========================================================================
  _setupSnow(theme, animal) {
    const svg = ALL_ANIMAL_SVGS[animal.id] || '';
    const total = 4;
    let cleared = 0;

    this.titleEl.textContent = '❄️ Schnee-Wegwischen!';
    this.subtitleEl.textContent = `Tippe alle 4 Schneehaufen an, um ${animal.defArticle.toLowerCase()} ${animal.name} freizulegen!`;
    this.statusEl.textContent = `0 von ${total} Schneehaufen weggewischt`;
    this.statusEl.className = 'minigame-status';
    this.actionBtnEl.classList.add('hidden');

    this.stageEl.innerHTML = `
      <div class="mg-snow-stage">
        <div class="mg-hidden-animal" id="mg-snow-animal">${svg}</div>
        <div class="mg-snow-grid">
          ${[0, 1, 2, 3].map(i => `
            <button type="button" class="mg-snow-tile" data-snow-idx="${i}" aria-label="Schnee ${i + 1} wegwischen">
              <span>❄️</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    const animalEl = this.stageEl.querySelector('#mg-snow-animal');
    const tiles = this.stageEl.querySelectorAll('.mg-snow-tile');

    tiles.forEach((tile) => {
      tile.addEventListener('click', () => {
        if (!this.active || this.completed || tile.disabled) return;
        tile.disabled = true;
        tile.classList.add('cleared');
        cleared += 1;
        this.onPlayNote?.(520 + cleared * 70);

        if (cleared >= total) {
          this.onSuccessSound?.();
          animalEl?.classList.add('happy-hop');
          this.statusEl.textContent = `✓ Freigelegt! ${animal.article} ${animal.name} winkt ${theme.destinationLabel}! (+10 ⭐)`;
          this.statusEl.className = 'minigame-status success';
          this._finish({ won: true });
        } else {
          this.statusEl.textContent = `${cleared} von ${total} Schneehaufen weggewischt — noch ${total - cleared}!`;
        }
      });
    });

    this.currentAction = () => {
      this.stageEl.querySelector('.mg-snow-tile:not(:disabled)')?.click();
    };
  }

  // ==========================================================================
  // MINI-GAME 6: 🍎 LECKERLI-FÜTTERN (Rainforest / Forest)
  // ==========================================================================
  _setupFeeding(theme, animal) {
    const svg = ALL_ANIMAL_SVGS[animal.id] || '';
    const treats = theme.id === 'rainforest'
      ? ['🥭', '🍌', '🍍']
      : ['🍓', '🍎', '🌰'];
    const totalTreats = 3;
    let collected = 0;

    this.titleEl.textContent = '🍎 Leckerli-Füttern!';
    this.subtitleEl.textContent = `Tippe alle 3 Leckerlis an, um ${animal.defArticle.toLowerCase()} scheue ${animal.name} anzulocken!`;
    this.statusEl.textContent = `0 von ${totalTreats} Leckerlis gesammelt`;
    this.statusEl.className = 'minigame-status';
    this.actionBtnEl.classList.add('hidden');

    const positions = [
      { left: 18, top: 26 },
      { left: 78, top: 24 },
      { left: 50, top: 74 }
    ];

    this.stageEl.innerHTML = `
      <div class="mg-feed-stage">
        <div class="mg-feed-animal" id="mg-feed-animal">${svg}</div>
        ${treats.map((emoji, idx) => `
          <button
            type="button"
            class="mg-treat-btn"
            data-treat-idx="${idx}"
            style="left: ${positions[idx].left}%; top: ${positions[idx].top}%;"
            aria-label="Leckerli ${idx + 1} füttern"
          >${emoji}</button>
        `).join('')}
      </div>
    `;

    const animalEl = this.stageEl.querySelector('#mg-feed-animal');
    const buttons = this.stageEl.querySelectorAll('.mg-treat-btn');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.active || this.completed || btn.disabled) return;
        btn.disabled = true;
        btn.classList.add('collected');
        collected += 1;
        this.onSuccessSound?.();

        if (animalEl) {
          animalEl.classList.remove('happy-hop');
          void animalEl.offsetWidth;
          animalEl.classList.add('happy-hop');
        }

        if (collected >= totalTreats) {
          this.statusEl.textContent = `✓ Lecker! ${animal.article} ${animal.name} traut sich jetzt ${theme.destinationLabel}! (+10 ⭐)`;
          this.statusEl.className = 'minigame-status success';
          this._finish({ won: true });
        } else {
          this.statusEl.textContent = `${collected} von ${totalTreats} Leckerlis gesammelt — noch ${totalTreats - collected}!`;
        }
      });
    });

    this.currentAction = () => {
      this.stageEl.querySelector('.mg-treat-btn:not(:disabled)')?.click();
    };
  }

  // ==========================================================================
  // MINI-GAME 7: 🎵 TIER-MELODIE (Forest / Rainforest)
  // ==========================================================================
  _setupMelody(theme, animal) {
    const svg = ALL_ANIMAL_SVGS[animal.id] || '';
    const pads = [
      { id: 0, icon: '🍃', label: 'Blatt', freq: 523.25 }, // C5
      { id: 1, icon: '🪵', label: 'Holz',  freq: 659.25 }, // E5
      { id: 2, icon: '🌸', label: 'Blüte', freq: 783.99 }  // G5
    ];
    // Friendly 3-note sequence with at least 2 distinct pads
    const sequence = [
      Math.floor(Math.random() * 3),
      Math.floor(Math.random() * 3),
      Math.floor(Math.random() * 3)
    ];
    if (sequence[0] === sequence[1] && sequence[1] === sequence[2]) {
      sequence[2] = (sequence[2] + 1) % 3;
    }

    let step = 0;
    let isPlayingBack = true;

    this.titleEl.textContent = '🎵 Tier-Melodie nachspielen!';
    this.subtitleEl.textContent = `Höre kurz zu und spiele die 3 Töne nach, um ${animal.defArticle.toLowerCase()} ${animal.name} zu rufen!`;
    this.statusEl.textContent = '🔊 Hör gut zu…';
    this.statusEl.className = 'minigame-status';
    this.actionBtnEl.classList.remove('hidden');
    this.actionBtnEl.disabled = false;
    this.actionBtnEl.textContent = '🔊 Melodie nochmal hören';

    this.stageEl.innerHTML = `
      <div class="mg-melody-stage">
        <div class="mg-melody-animal" id="mg-melody-animal">${svg}</div>
        <div class="mg-melody-pads">
          ${pads.map(p => `
            <button type="button" class="mg-pad-btn mg-pad-${p.id}" data-pad-id="${p.id}" aria-label="Ton ${p.label}">
              <span>${p.icon}</span>
              <small>${p.label}</small>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    const padEls = this.stageEl.querySelectorAll('.mg-pad-btn');
    const animalEl = this.stageEl.querySelector('#mg-melody-animal');

    const flashPad = (padId) => {
      const el = this.stageEl.querySelector(`.mg-pad-btn[data-pad-id="${padId}"]`);
      if (!el) return;
      el.classList.add('lit');
      this.onPlayNote?.(pads[padId].freq);
      this._setTimer(() => el.classList.remove('lit'), 340);
    };

    const playSequence = () => {
      isPlayingBack = true;
      step = 0;
      this.statusEl.textContent = '🔊 Hör gut zu…';
      this.statusEl.className = 'minigame-status';
      sequence.forEach((padId, i) => {
        this._setTimer(() => {
          if (!this.active || this.completed) return;
          flashPad(padId);
        }, 350 + i * 520);
      });
      this._setTimer(() => {
        if (!this.active || this.completed) return;
        isPlayingBack = false;
        this.statusEl.textContent = 'Jetzt bist du dran! (0 / 3 Töne)';
      }, 350 + sequence.length * 520);
    };

    padEls.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.active || this.completed || isPlayingBack) return;
        const padId = Number(btn.dataset.padId);
        flashPad(padId);

        if (padId === sequence[step]) {
          step += 1;
          if (step >= sequence.length) {
            this.onSuccessSound?.();
            animalEl?.classList.add('happy-hop');
            this.actionBtnEl.disabled = true;
            this.statusEl.textContent = `✓ Wunderschön gespielt! ${animal.article} ${animal.name} kommt ${theme.destinationLabel}! (+10 ⭐)`;
            this.statusEl.className = 'minigame-status success';
            this._finish({ won: true });
          } else {
            this.statusEl.textContent = `Super! (${step} / ${sequence.length} Töne richtig)`;
            this.statusEl.className = 'minigame-status';
          }
        } else {
          this.onMissSound?.();
          this.statusEl.textContent = 'Fast! Wir hören die Melodie einfach noch einmal an…';
          this.statusEl.className = 'minigame-status gentle-miss';
          this._setTimer(() => {
            if (this.active && !this.completed) playSequence();
          }, 650);
        }
      });
    });

    this.currentAction = () => {
      if (!isPlayingBack && this.active && !this.completed) {
        playSequence();
      }
    };

    playSequence();
  }
}
