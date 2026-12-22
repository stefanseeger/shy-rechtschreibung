/**
 * Savanna Engine — Shy Safari inspired living scene.
 * Manages spawning shy animals, natural depth placement, calm wandering,
 * dusty haze on mistakes, and startled fleeing animations.
 */

import { getThemeById } from './themes.js?v=2';
import { ALL_ANIMAL_SVGS } from './theme-animals-svg.js?v=2';

const MAX_VISIBLE_ANIMALS = 15;

// Habitat coordinate zones (percentages of the savanna-stage viewport)
const HABITAT_ZONES = {
  plainsFar:  { minX: 12, maxX: 84, minY: 57, maxY: 64, scale: 0.72 },
  plainsMid:  { minX: 10, maxX: 82, minY: 65, maxY: 74, scale: 0.90 },
  plainsFront:{ minX: 8,  maxX: 76, minY: 75, maxY: 85, scale: 1.04 },
  acaciaTree: { minX: 10, maxX: 30, minY: 61, maxY: 73, scale: 0.96 },
  wateringHole:{ minX: 68, maxX: 88, minY: 72, maxY: 82, scale: 0.92 },
  burrowFront:{ minX: 10, maxX: 72, minY: 79, maxY: 88, scale: 0.98 }
};

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

export class SavannaEngine {
  constructor({ layerEl, whisperEl, dustEl, shimmerEl, toastEl, countEl, pillEl, onAnimalClick }) {
    this.layerEl = layerEl;
    this.whisperEl = whisperEl;
    this.dustEl = dustEl;
    this.shimmerEl = shimmerEl;
    this.toastEl = toastEl;
    this.countEl = countEl;
    this.pillEl = pillEl;
    this.onAnimalClick = onAnimalClick;

    this.theme = getThemeById('savanna');
    this.activeAnimals = [];
    this.nextInstanceId = 1;
    this.toastTimer = null;
    this.dustTimer = null;
    this.shimmerTimer = null;

    // Gentle autonomous wandering loop
    this.wanderInterval = window.setInterval(() => this._tickWander(), 3600);
  }

  setTheme(themeId) {
    this.theme = getThemeById(themeId);
    for (const item of this.activeAnimals) {
      item.el?.remove();
    }
    this.activeAnimals = [];
    this._updateCounter();
  }

  getActiveCount() {
    return this.activeAnimals.length;
  }

  getActiveAnimalIds() {
    return this.activeAnimals.filter(a => !a.fleeing).map(a => a.animal.id);
  }

  /**
   * Quietly restore animals saved in localStorage for the active climate zone
   * (no arrival toast/shimmer, placed peacefully in their natural habitats).
   */
  restoreAnimals(animalIds = []) {
    if (!Array.isArray(animalIds) || animalIds.length === 0) return;
    const byId = new Map(this.theme.animals.map(a => [a.id, a]));

    for (const rawId of animalIds.slice(0, MAX_VISIBLE_ANIMALS)) {
      const animal = byId.get(String(rawId));
      if (!animal) continue;

      const zone = HABITAT_ZONES[animal.habitat] || HABITAT_ZONES.plainsMid;
      const targetX = this._findSpacedX(zone.minX, zone.maxX);
      const targetY = randomBetween(zone.minY, zone.maxY);

      const instanceId = this.nextInstanceId++;
      const el = document.createElement('div');
      el.className = 'savanna-animal';
      el.dataset.instanceId = String(instanceId);
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', `${animal.name} — anklicken für Tier-Wissen`);

      const scale = (zone.scale || 1) * (animal.scale || 1);
      el.style.zIndex = String(Math.round(targetY));
      el.style.top = `${targetY.toFixed(1)}%`;
      el.style.left = `${targetX.toFixed(1)}%`;

      const svgMarkup = ALL_ANIMAL_SVGS[animal.id] || '';
      el.innerHTML = `
        <span class="animal-nametag">${animal.name}</span>
        <span class="startle-mark" aria-hidden="true">!</span>
        <span class="dust-puff" aria-hidden="true"></span>
        <span class="animal-shadow" aria-hidden="true"></span>
        <span class="animal-flip">
          <span class="animal-body-wrap">
            ${svgMarkup}
          </span>
        </span>
      `;
      el.style.transform = `translate(-50%, -88%) scale(${scale.toFixed(2)})`;
      if (Math.random() < 0.5) el.classList.add('facing-left');

      const record = {
        instanceId,
        animal,
        el,
        x: targetX,
        y: targetY,
        zone,
        scale,
        fleeing: false
      };

      const handleInteract = () => {
        if (this.onAnimalClick) this.onAnimalClick(animal);
      };
      el.addEventListener('click', handleInteract);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleInteract();
        }
      });

      this.layerEl.appendChild(el);
      this.activeAnimals.push(record);
    }

    this._updateCounter(false);
  }

  /**
   * Animal selection with optional strict streak-gating:
   * - When rarityGating === true: Streak 1–2 Häufig, 3–4 Ungewöhnlich, 5–7 Selten, 8+ Sehr selten.
   * - When rarityGating === false: All 30 animals of the active theme can appear freely!
   */
  pickAnimalForStreak(streak, discoveredIds = [], { rarityGating = true } = {}) {
    const effectiveStreak = Math.max(1, Number(streak) || 1);
    const discoveredSet = new Set(discoveredIds);
    const activeIds = new Set(this.activeAnimals.map(a => a.animal.id));
    const themeAnimals = this.theme.animals;

    let pool;
    if (!rarityGating) {
      pool = [...themeAnimals];
    } else {
      // Only animals whose minStreak requirement is met can ever appear
      const eligible = themeAnimals.filter(a => (a.minStreak || 1) <= effectiveStreak);

      // Choose target rarity tier based strictly on streak
      let tier = 'common';
      const roll = Math.random();

      if (effectiveStreak >= 8) {
        if (effectiveStreak === 8 || (effectiveStreak > 8 && effectiveStreak % 4 === 0)) {
          tier = 'legendary';
        } else if (roll < 0.42) {
          tier = 'legendary';
        } else if (roll < 0.78) {
          tier = 'rare';
        } else if (roll < 0.95) {
          tier = 'uncommon';
        } else {
          tier = 'common';
        }
      } else if (effectiveStreak >= 5) {
        if (effectiveStreak === 5) {
          tier = 'rare';
        } else if (roll < 0.48) {
          tier = 'rare';
        } else if (roll < 0.85) {
          tier = 'uncommon';
        } else {
          tier = 'common';
        }
      } else if (effectiveStreak >= 3) {
        if (effectiveStreak === 3) {
          tier = 'uncommon';
        } else if (roll < 0.68) {
          tier = 'uncommon';
        } else {
          tier = 'common';
        }
      }

      pool = eligible.filter(a => a.rarity === tier);
      if (pool.length === 0) {
        pool = eligible;
      }
    }

    // Prefer animals not currently visible in the savanna
    const notVisible = pool.filter(a => !activeIds.has(a.id));
    if (notVisible.length > 0) {
      pool = notVisible;
    }

    // Strongly favor undiscovered animals so the child enjoys discovering new ones!
    const undiscovered = pool.filter(a => !discoveredSet.has(a.id));
    if (undiscovered.length > 0 && Math.random() < 0.85) {
      pool = undiscovered;
    }

    return pool[Math.floor(Math.random() * pool.length)];
  }

  /**
   * Spawn a new shy animal into the savanna!
   */
  spawnAnimal(streak, discoveredIds = [], { customToast = null, rarityGating = true } = {}) {
    const animal = this.pickAnimalForStreak(streak, discoveredIds, { rarityGating });

    // Keep scene calm and uncluttered if full by gently retiring the oldest common animal
    if (this.activeAnimals.length >= MAX_VISIBLE_ANIMALS) {
      const oldest = this.activeAnimals.find(a => a.animal.rarity === 'common') || this.activeAnimals[0];
      if (oldest) {
        this._removeQuietly(oldest);
      }
    }

    const zone = HABITAT_ZONES[animal.habitat] || HABITAT_ZONES.plainsMid;
    const targetX = this._findSpacedX(zone.minX, zone.maxX);
    const targetY = randomBetween(zone.minY, zone.maxY);
    const enterFromLeft = animal.habitat === 'wateringHole' ? false : (targetX < 50);

    const instanceId = this.nextInstanceId++;
    const el = document.createElement('div');
    el.className = 'savanna-animal';
    el.dataset.instanceId = String(instanceId);
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', `${animal.name} — anklicken für Tier-Wissen`);

    const scale = (zone.scale || 1) * (animal.scale || 1);
    el.style.zIndex = String(Math.round(targetY));
    el.style.top = `${targetY.toFixed(1)}%`;

    const svgMarkup = ALL_ANIMAL_SVGS[animal.id] || '';
    el.innerHTML = `
      <span class="animal-nametag">${animal.name}</span>
      <span class="startle-mark" aria-hidden="true">!</span>
      <span class="dust-puff" aria-hidden="true"></span>
      <span class="animal-shadow" aria-hidden="true"></span>
      <span class="animal-flip">
        <span class="animal-body-wrap" style="transform: scale(${scale.toFixed(2)});">
          ${svgMarkup}
        </span>
      </span>
    `;

    const bodyWrap = el.querySelector('.animal-body-wrap');
    // Apply scale on outer container so CSS idle/walk animations on .animal-body-wrap don't override scale
    bodyWrap.style.transform = '';
    el.style.transform = `translate(-50%, -88%) scale(${scale.toFixed(2)})`;

    const record = {
      instanceId,
      animal,
      el,
      x: targetX,
      y: targetY,
      zone,
      scale,
      fleeing: false
    };

    const handleInteract = () => {
      if (this.onAnimalClick) {
        this.onAnimalClick(animal);
      }
    };
    el.addEventListener('click', handleInteract);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleInteract();
      }
    });

    this.layerEl.appendChild(el);
    this.activeAnimals.push(record);

    // Entrance animation: pop-in for burrow/water peekers, walk-in from edge for roamers
    if (animal.entrance === 'pop') {
      el.style.left = `${targetX.toFixed(1)}%`;
      el.classList.add('pop-in');
      if (Math.random() < 0.5) el.classList.add('facing-left');
      window.setTimeout(() => el.classList.remove('pop-in'), 750);
    } else {
      const startX = enterFromLeft ? -10 : 110;
      el.style.left = `${startX}%`;
      if (!enterFromLeft) {
        el.classList.add('facing-left');
      }
      el.classList.add('entering', 'walking');
      // Force layout before transitioning to targetX
      void el.offsetWidth;
      requestAnimationFrame(() => {
        el.style.left = `${targetX.toFixed(1)}%`;
      });
      window.setTimeout(() => {
        el.classList.remove('entering', 'walking');
      }, 2150);
    }

    this._updateCounter(true);

    if (animal.rarity === 'legendary') {
      this._triggerRareShimmer();
      const msg = customToast || `👑 Sehr selten! ${animal.article} ${animal.name} besucht ${this.theme.destinationLabel}!`;
      this.showToast(msg, 'rare', 4800);
    } else if (animal.rarity === 'rare') {
      this._triggerRareShimmer();
      const msg = customToast || `✨ Selten! ${animal.article} ${animal.name} besucht ${this.theme.destinationLabel}!`;
      this.showToast(msg, 'rare', 4400);
    } else if (customToast) {
      this.showToast(customToast, 'rare', 3800);
    } else if (animal.rarity === 'uncommon') {
      this.showToast(`🌾 Ungewöhnlich! ${animal.article} ${animal.name} traut sich hervor!`, 'normal', 3300);
    } else {
      this.showToast(`${animal.article} ${animal.name} traut sich hervor!`, 'normal', 3000);
    }

    return animal;
  }

  /**
   * React to a spelling mistake (Shy Safari dusty haze + optional fleeing).
   * @param {'flee'|'startle-only'} action
   * @returns {{ fledAnimal: object|null }}
   */
  reactToMistake(action = 'flee') {
    this._triggerDustHaze();

    const available = this.activeAnimals.filter(a => !a.fleeing);
    if (available.length === 0) {
      this.showToast('Ein Windstoß wirbelt Staub auf — versuch es einfach noch einmal!', 'startled', 3000);
      return { fledAnimal: null };
    }

    if (action === 'startle-only') {
      // Gentle startle: all animals perk up briefly, nobody runs away
      available.forEach(item => {
        item.el.classList.remove('startled');
        void item.el.offsetWidth;
        item.el.classList.add('startled');
        window.setTimeout(() => item.el.classList.remove('startled'), 700);
      });
      this.showToast('Oh! Die Tiere horchen kurz auf — bleib ruhig und probier es noch einmal.', 'startled', 3200);
      return { fledAnimal: null };
    }

    // Pick one animal to flee, preferring lower rarity tiers first so rare/legendary animals feel precious
    const tierOrder = ['common', 'uncommon', 'rare', 'legendary'];
    let candidates = available;
    for (const tier of tierOrder) {
      const inTier = available.filter(a => a.animal.rarity === tier);
      if (inTier.length > 0) {
        candidates = inTier;
        break;
      }
    }
    const victim = candidates[candidates.length - 1];

    victim.fleeing = true;
    const fleeLeft = victim.x < 50;
    victim.el.classList.remove('walking', 'entering');
    victim.el.classList.toggle('facing-left', fleeLeft);
    victim.el.classList.add('startled');

    // Brief startle hop, then dash off the edge!
    window.setTimeout(() => {
      victim.el.classList.remove('startled');
      victim.el.classList.add('fleeing');
      victim.el.style.left = fleeLeft ? '-14%' : '114%';
      victim.el.style.opacity = '0';
    }, 340);

    // Remove from active list immediately so counter updates smoothly
    this.activeAnimals = this.activeAnimals.filter(a => a.instanceId !== victim.instanceId);
    this._updateCounter(false);

    window.setTimeout(() => {
      victim.el.remove();
    }, 1650);

    this.showToast(`Oh! ${victim.animal.defArticle} ${victim.animal.name} hat sich erschreckt und läuft weg.`, 'startled', 3500);
    return { fledAnimal: victim.animal };
  }

  /**
   * Show a calm toast banner inside the savanna stage.
   */
  showToast(message, variant = 'normal', duration = 3200) {
    if (!this.toastEl) return;
    window.clearTimeout(this.toastTimer);
    this.toastEl.textContent = message;
    this.toastEl.className = 'scene-toast visible';
    if (variant === 'rare') this.toastEl.classList.add('rare');
    if (variant === 'startled') this.toastEl.classList.add('startled');

    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, duration);
  }

  _triggerDustHaze() {
    if (!this.dustEl) return;
    window.clearTimeout(this.dustTimer);
    this.dustEl.classList.remove('active');
    void this.dustEl.offsetWidth;
    this.dustEl.classList.add('active');
    this.dustTimer = window.setTimeout(() => {
      this.dustEl.classList.remove('active');
    }, 2400);
  }

  _triggerRareShimmer() {
    if (!this.shimmerEl) return;
    window.clearTimeout(this.shimmerTimer);
    this.shimmerEl.classList.add('active');
    this.shimmerTimer = window.setTimeout(() => {
      this.shimmerEl.classList.remove('active');
    }, 2200);
  }

  _updateCounter(pop = false) {
    const count = this.activeAnimals.length;
    if (this.countEl) {
      const loc = this.theme?.locationLabel || 'in der Savanne';
      this.countEl.textContent = count === 1
        ? `1 Tier ${loc}`
        : `${count} Tiere ${loc}`;
    }
    if (this.pillEl && pop) {
      this.pillEl.classList.remove('pop');
      void this.pillEl.offsetWidth;
      this.pillEl.classList.add('pop');
    }
    if (this.whisperEl) {
      this.whisperEl.classList.toggle('faded', count > 0);
    }
  }

  _findSpacedX(minX, maxX) {
    let bestX = randomBetween(minX, maxX);
    let bestMinDist = -1;

    // Sample several candidate positions and pick the most spaced-out one
    for (let i = 0; i < 8; i++) {
      const candidate = randomBetween(minX, maxX);
      let nearest = 100;
      for (const item of this.activeAnimals) {
        const d = Math.abs(item.x - candidate);
        if (d < nearest) nearest = d;
      }
      if (nearest > bestMinDist) {
        bestMinDist = nearest;
        bestX = candidate;
      }
    }
    return bestX;
  }

  _removeQuietly(record) {
    this.activeAnimals = this.activeAnimals.filter(a => a.instanceId !== record.instanceId);
    record.el.style.transition = 'opacity 600ms ease';
    record.el.style.opacity = '0';
    window.setTimeout(() => record.el.remove(), 650);
  }

  /**
   * Gently move 1 random roaming animal a small distance so the savanna feels alive.
   */
  _tickWander() {
    const roamers = this.activeAnimals.filter(
      a => !a.fleeing && !a.el.classList.contains('entering') && a.animal.canWander !== false
    );
    if (roamers.length === 0) return;

    const chosen = roamers[Math.floor(Math.random() * roamers.length)];
    const delta = randomBetween(-11, 11);
    if (Math.abs(delta) < 3) return;

    const nextX = Math.max(chosen.zone.minX, Math.min(chosen.zone.maxX, chosen.x + delta));
    if (Math.abs(nextX - chosen.x) < 2.5) return;

    const goingLeft = nextX < chosen.x;
    chosen.el.classList.toggle('facing-left', goingLeft);
    chosen.el.classList.add('walking');
    chosen.x = nextX;
    chosen.el.style.left = `${nextX.toFixed(1)}%`;

    window.setTimeout(() => {
      chosen.el.classList.remove('walking');
    }, 4100);
  }
}
