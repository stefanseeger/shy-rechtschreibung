/**
 * 3 Interactive, Child-Friendly Animal Mini-Games for Savannen-Wörter
 * Triggered when a new animal arrives:
 *   1. fishing — 🎣 Angeln (Unterwasserwelt, Ozean & Wasser-Tiere)
 *   2. photo   — 📸 Safari-Foto knipsen (Savanne, Wüste, Arktis)
 *   3. feed    — 🍎 Leckerli-Füttern (Regenwald & Heimischer Wald)
 */

import { ALL_ANIMAL_SVGS } from './theme-animals-svg.js?v=2';

export function pickMiniGameType(themeId, animal) {
  if (themeId === 'underwater' || themeId === 'ocean') {
    return 'fishing';
  }
  if (themeId === 'rainforest' || themeId === 'forest') {
    return 'feed';
  }
  if (animal?.habitat === 'wateringHole' && themeId === 'arctic') {
    return 'fishing';
  }
  return 'photo';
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
    onMissSound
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

    this.rafId = null;
    this.finishTimer = null;
    this.active = false;
    this.completed = false;
    this.resolveFn = null;
    this.currentAction = null;

    this._onKeyDown = (e) => {
      if (!this.active || this.completed) return;
      if (e.code === 'Space' || e.code === 'Enter') {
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
      if (this.active) {
        this._finish({ won: false, skipped: true });
      }
    });
  }

  /**
   * Launch a mini-game for the arriving animal.
   * Resolves with { won: boolean, skipped: boolean, gameType: string }.
   */
  play({ theme, animal }) {
    this.cancel();
    const gameType = pickMiniGameType(theme.id, animal);
    this.gameType = gameType;
    this.active = true;
    this.completed = false;

    window.addEventListener('keydown', this._onKeyDown);
    this.modalEl?.classList.remove('hidden');

    return new Promise((resolve) => {
      this.resolveFn = resolve;
      if (gameType === 'fishing') {
        this._setupFishing(theme, animal);
      } else if (gameType === 'feed') {
        this._setupFeeding(theme, animal);
      } else {
        this._setupPhoto(theme, animal);
      }
    });
  }

  cancel() {
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.finishTimer) {
      window.clearTimeout(this.finishTimer);
      this.finishTimer = null;
    }
    window.removeEventListener('keydown', this._onKeyDown);
    this.active = false;
    this.currentAction = null;
    this.modalEl?.classList.add('hidden');
  }

  _finish({ won, skipped = false }) {
    if (!this.active) return;
    this.completed = true;
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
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
      this.finishTimer = window.setTimeout(closeAndResolve, 1050);
    }
  }

  // ==========================================================================
  // MINI-GAME 1: 🎣 ANGELN (Underwater / Ocean / Water Animals)
  // ==========================================================================
  _setupFishing(theme, animal) {
    const svg = ALL_ANIMAL_SVGS[animal.id] || '';
    this.titleEl.textContent = '🎣 Angel-Minispiel!';
    this.subtitleEl.textContent = `Ein ${animal.name} schwimmt vorbei! Tippe auf „Einholen!“, wenn es im grünen Fangbereich ist.`;
    this.statusEl.textContent = 'Warte auf den richtigen Moment…';
    this.statusEl.className = 'minigame-status';
    this.actionBtnEl.classList.remove('hidden');
    this.actionBtnEl.disabled = false;
    this.actionBtnEl.textContent = '🎣 Einholen!';

    this.stageEl.innerHTML = `
      <div class="mg-water-stage">
        <div class="mg-fishing-line">
          <div class="mg-bobber" id="mg-bobber">🔴</div>
        </div>
        <div class="mg-track mg-track-water">
          <div class="mg-catch-zone" style="left: 34%; width: 32%;">
            <span>Fang-Zone</span>
          </div>
          <div class="mg-runner mg-fish-runner" id="mg-fish-runner" style="left: 10%;">
            ${svg}
          </div>
        </div>
      </div>
    `;

    const runner = this.stageEl.querySelector('#mg-fish-runner');
    const bobber = this.stageEl.querySelector('#mg-bobber');
    let pos = 8;
    let dir = 1;
    let lastTime = performance.now();
    const speed = 56; // % per second — calm and kid-friendly!

    const tick = (now) => {
      if (!this.active || this.completed) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      pos += dir * speed * dt;
      if (pos >= 90) {
        pos = 90;
        dir = -1;
      } else if (pos <= 10) {
        pos = 10;
        dir = 1;
      }
      if (runner) {
        runner.style.left = `${pos.toFixed(1)}%`;
        runner.classList.toggle('facing-left', dir < 0);
      }
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);

    this.currentAction = () => {
      if (pos >= 32 && pos <= 68) {
        this.onSuccessSound?.();
        runner?.classList.add('mg-caught');
        bobber?.classList.add('mg-bobber-dip');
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
  }

  // ==========================================================================
  // MINI-GAME 2: 📸 SAFARI-FOTO KNIPSEN (Savanna / Desert / Arctic)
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
      <div class="mg-photo-stage">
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
      if (pos >= 88) {
        pos = 88;
        dir = -1;
      } else if (pos <= 12) {
        pos = 12;
        dir = 1;
      }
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
  }

  // ==========================================================================
  // MINI-GAME 3: 🍎 LECKERLI-FÜTTERN (Rainforest / Forest)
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
    this.currentAction = null;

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

    // Also allow Space/Enter to collect the next uncollected treat for keyboard accessibility
    this.currentAction = () => {
      const nextBtn = this.stageEl.querySelector('.mg-treat-btn:not(:disabled)');
      nextBtn?.click();
    };
  }
}
