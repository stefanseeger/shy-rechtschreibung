/**
 * Storybook SVG Illustration Library for all 180 Climate-Zone Animals
 * Combines the 30 handcrafted Savanna SVGs with 150 species-tailored
 * storybook SVGs across Arktis, Regenwald, Wald, Wüste, and Ozean.
 * All animals face RIGHT by default for seamless .facing-left mirroring.
 */

import { ANIMAL_SVGS as SAVANNA_SVGS } from './animals-svg.js?v=2';

// ============================================================================
// STORYBOOK ARCHETYPE RENDERERS (each produces a distinct, cute SVG silhouette)
// ============================================================================

function svgBear({ body, dark, belly, snout = '#EFE2CE', earIn = '#D9B8A4', eye = '#1D1712', glow = '' }) {
  return `<svg viewBox="0 0 140 100" width="112" height="80" aria-hidden="true">
    ${glow ? `<ellipse cx="70" cy="54" rx="56" ry="34" fill="${glow}" opacity="0.22"/>` : ''}
    <circle cx="24" cy="54" r="6" fill="${dark}"/>
    <rect x="30" y="64" width="16" height="27" rx="7" fill="${dark}"/>
    <rect x="46" y="66" width="16" height="26" rx="7" fill="${body}"/>
    <rect x="78" y="64" width="16" height="27" rx="7" fill="${dark}"/>
    <rect x="92" y="66" width="16" height="26" rx="7" fill="${body}"/>
    <ellipse cx="64" cy="52" rx="41" ry="26" fill="${body}"/>
    ${belly ? `<ellipse cx="66" cy="64" rx="26" ry="11" fill="${belly}" opacity="0.75"/>` : ''}
    <circle cx="96" cy="28" r="7.5" fill="${dark}"/><circle cx="107" cy="27" r="7.5" fill="${body}"/>
    <circle cx="107" cy="27" r="4" fill="${earIn}"/>
    <ellipse cx="108" cy="44" rx="18" ry="15" fill="${body}"/>
    <ellipse cx="122" cy="48" rx="9" ry="6.5" fill="${snout}"/>
    <ellipse cx="129" cy="46" rx="3.5" ry="2.6" fill="#231914"/>
    <circle cx="111" cy="41" r="2.6" fill="${eye}"/><circle cx="111.8" cy="40.2" r="0.9" fill="#FFF"/>
  </svg>`;
}

function svgCanine({ body, dark, belly = '#FFF5E4', tailTip = '#FFF5E4', ears = 'normal', glow = '', mask = '' }) {
  const earH = ears === 'giant' ? 22 : (ears === 'tall' ? 16 : 12);
  const earW = ears === 'giant' ? 9 : 6;
  return `<svg viewBox="0 0 128 96" width="102" height="76" aria-hidden="true">
    ${glow ? `<ellipse cx="64" cy="52" rx="52" ry="30" fill="${glow}" opacity="0.25"/>` : ''}
    <path d="M26 52 Q8 54 11 72" stroke="${body}" stroke-width="10" stroke-linecap="round" fill="none"/>
    <path d="M12 64 Q10 70 13 74" stroke="${tailTip}" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M36 62 L34 88 M44 62 L43 89 M74 62 L75 89 M82 62 L85 88" stroke="${dark}" stroke-width="5.2" stroke-linecap="round"/>
    <ellipse cx="58" cy="53" rx="29" ry="15" fill="${body}"/>
    <path d="M38 62 Q58 69 77 62" stroke="${belly}" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M76 47 L90 31" stroke="${body}" stroke-width="13" stroke-linecap="round"/>
    <ellipse cx="86" cy="${26 - earH * 0.45}" rx="${earW}" ry="${earH * 0.55}" transform="rotate(-14 86 20)" fill="${dark}"/>
    <ellipse cx="95" cy="${25 - earH * 0.45}" rx="${earW}" ry="${earH * 0.55}" transform="rotate(10 95 20)" fill="${body}"/>
    <ellipse cx="95" cy="${26 - earH * 0.42}" rx="${earW * 0.52}" ry="${earH * 0.36}" transform="rotate(10 95 20)" fill="#F2C8B6"/>
    <ellipse cx="96" cy="33" rx="13" ry="9" fill="${body}"/>
    ${mask ? `<ellipse cx="98" cy="32" rx="8" ry="5" fill="${mask}" opacity="0.75"/>` : ''}
    <path d="M103 31 L118 35 L103 39Z" fill="${belly}"/>
    <circle cx="97" cy="31" r="2.3" fill="#1F160E"/><circle cx="97.8" cy="30.2" r="0.8" fill="#FFF"/>
    <circle cx="118" cy="35" r="2.2" fill="#231914"/>
  </svg>`;
}

function svgFeline({ body, dark, belly = '#FFF3D9', pattern = 'spots', earTufts = false, shortTail = false, eye = '#1F160E' }) {
  const markings = pattern === 'stripes'
    ? `<g stroke="${dark}" stroke-width="3.2" stroke-linecap="round" fill="none">
         <path d="M40 42 Q43 52 40 60"/><path d="M51 40 Q54 52 51 62"/><path d="M62 40 Q65 52 62 62"/><path d="M73 43 Q75 52 72 60"/>
       </g>`
    : pattern === 'spots'
      ? `<g fill="${dark}" opacity="0.82">
           <circle cx="42" cy="49" r="3.1"/><circle cx="53" cy="46" r="3.4"/><circle cx="64" cy="50" r="3.2"/>
           <circle cx="49" cy="58" r="2.8"/><circle cx="61" cy="58" r="2.9"/><circle cx="74" cy="51" r="2.8"/>
         </g>`
      : '';
  return `<svg viewBox="0 0 136 96" width="108" height="76" aria-hidden="true">
    ${shortTail
      ? `<path d="M27 52 Q18 54 18 62" stroke="${body}" stroke-width="6.5" stroke-linecap="round" fill="none"/><circle cx="18" cy="63" r="3.2" fill="${dark}"/>`
      : `<path d="M27 52 Q10 44 13 28 Q15 21 21 23" stroke="${body}" stroke-width="5.8" stroke-linecap="round" fill="none"/>`}
    <path d="M38 62 L36 88 M46 62 L45 89 M76 62 L78 89 M84 62 L87 88" stroke="${dark}" stroke-width="6.2" stroke-linecap="round"/>
    <ellipse cx="60" cy="53" rx="32" ry="15" fill="${body}"/>
    <path d="M38 62 Q60 69 80 62" stroke="${belly}" stroke-width="5" stroke-linecap="round" fill="none"/>
    ${markings}
    <path d="M82 47 L97 34" stroke="${body}" stroke-width="14" stroke-linecap="round"/>
    <polygon points="90,26 92,15 99,24" fill="${dark}"/>
    <polygon points="99,25 104,14 109,26" fill="${body}"/>
    ${earTufts ? `<path d="M92 15 L90 9 M104 14 L106 8" stroke="#1E1814" stroke-width="2.4" stroke-linecap="round"/>` : ''}
    <ellipse cx="104" cy="34" rx="13.5" ry="10.5" fill="${body}"/>
    <ellipse cx="114" cy="37" rx="5.5" ry="4.5" fill="${belly}"/>
    <circle cx="106" cy="32" r="2.4" fill="${eye}"/><circle cx="106.8" cy="31.2" r="0.85" fill="#FFF"/>
    <ellipse cx="118.5" cy="36" rx="2.2" ry="1.6" fill="#3B241A"/>
  </svg>`;
}

function svgDeer({ body, dark, belly = '#FFF6E6', horns = 'antlers', legStripes = false, glow = '' }) {
  const headgear = horns === 'antlers'
    ? `<path d="M88 22 L82 6 M84 12 L75 9 M86 15 L92 10 M94 21 L98 4 M96 11 L106 8 M95 14 L89 9" stroke="#6E4E32" stroke-width="2.6" stroke-linecap="round" fill="none"/>`
    : horns === 'straight'
      ? `<path d="M88 22 L72 3 M94 21 L80 2" stroke="#3B312B" stroke-width="2.8" stroke-linecap="round"/>`
      : horns === 'spiral'
        ? `<path d="M88 22 Q80 14 86 8 Q90 4 84 2 M94 21 Q88 13 94 7 Q98 4 93 2" stroke="#4D3D2E" stroke-width="2.8" stroke-linecap="round" fill="none"/>`
        : horns === 'curved'
          ? `<path d="M88 22 C80 6 66 8 62 18 M94 21 C88 7 76 10 72 19" stroke="#594738" stroke-width="3.8" stroke-linecap="round" fill="none"/>`
          : '';
  return `<svg viewBox="0 0 128 114" width="102" height="92" aria-hidden="true">
    ${glow ? `<ellipse cx="64" cy="60" rx="50" ry="34" fill="${glow}" opacity="0.25"/>` : ''}
    <ellipse cx="23" cy="58" rx="4.5" ry="6.5" fill="${belly}"/>
    <path d="M36 69 L34 105 M43 69 L42 106 M74 69 L75 106 M81 69 L84 105" stroke="${legStripes ? '#FFFDF8' : dark}" stroke-width="5" stroke-linecap="round"/>
    ${legStripes ? `<path d="M32 79 H45 M32 87 H44 M73 79 H84 M73 87 H85" stroke="#2D2520" stroke-width="2.6"/>` : ''}
    <ellipse cx="56" cy="59" rx="30" ry="16" fill="${body}"/>
    <path d="M35 68 Q56 76 77 67" stroke="${belly}" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M75 54 Q85 40 90 29" stroke="${body}" stroke-width="12" stroke-linecap="round" fill="none"/>
    ${headgear}
    <ellipse cx="83" cy="26" rx="6.5" ry="3.2" transform="rotate(-24 83 26)" fill="${dark}"/>
    <ellipse cx="97" cy="31" rx="12" ry="7.5" fill="${body}"/>
    <ellipse cx="105" cy="33" rx="5" ry="4" fill="${belly}"/>
    <circle cx="97" cy="29.5" r="2.2" fill="#1F160E"/><circle cx="97.8" cy="28.8" r="0.8" fill="#FFF"/>
    <circle cx="109" cy="32.5" r="2" fill="#2A1E16"/>
  </svg>`;
}

function svgBovid({ body, dark, horn = '#8C7E6A', shaggy = false, snout = '#3B322C', tusks = false }) {
  return `<svg viewBox="0 0 142 104" width="114" height="84" aria-hidden="true">
    <path d="M20 55 Q12 65 15 76" stroke="${dark}" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    <rect x="30" y="66" width="12" height="29" rx="5" fill="${dark}"/>
    <rect x="46" y="68" width="12" height="28" rx="5" fill="${body}"/>
    <rect x="78" y="66" width="12" height="29" rx="5" fill="${dark}"/>
    <rect x="92" y="68" width="12" height="28" rx="5" fill="${body}"/>
    <ellipse cx="64" cy="53" rx="44" ry="26" fill="${body}"/>
    ${shaggy ? `<path d="M22 62 Q34 76 48 68 Q62 78 78 68 Q94 76 104 60" stroke="${dark}" stroke-width="8" stroke-linecap="round" fill="none"/>` : ''}
    <ellipse cx="74" cy="42" rx="28" ry="18" fill="${dark}"/>
    <ellipse cx="112" cy="48" rx="17" ry="14" fill="${body}"/>
    <ellipse cx="124" cy="52" rx="8" ry="7" fill="${snout}"/>
    ${horn ? `<path d="M104 34 C94 26 90 38 97 44 M114 34 C124 22 134 30 128 40" stroke="${horn}" stroke-width="5.5" stroke-linecap="round" fill="none"/>` : ''}
    ${tusks ? `<path d="M122 55 Q130 52 132 45" stroke="#FFF6E0" stroke-width="3.4" stroke-linecap="round" fill="none"/>` : ''}
    <circle cx="114" cy="45" r="2.4" fill="#171310"/><circle cx="114.8" cy="44.2" r="0.85" fill="#FFF"/>
  </svg>`;
}

function svgRodent({ body, dark, belly = '#F6E8D2', tail = 'bushy', ears = 'round', stripes = false, quills = false, flatTail = false }) {
  return `<svg viewBox="0 0 112 80" width="90" height="64" aria-hidden="true">
    ${flatTail ? `<ellipse cx="18" cy="58" rx="16" ry="6.5" fill="#5A4535"/>` : ''}
    ${tail === 'bushy' ? `<path d="M30 52 C10 46 8 18 26 16 C36 16 36 30 28 38" stroke="${body}" stroke-width="13" stroke-linecap="round" fill="none"/>` : ''}
    ${tail === 'long' ? `<path d="M28 56 Q10 62 6 52 Q2 44 12 42" stroke="${dark}" stroke-width="3" stroke-linecap="round" fill="none"/>` : ''}
    ${tail === 'ringed' ? `<path d="M28 52 Q10 40 12 22" stroke="${body}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M15 44 L21 41 M11 35 L18 33 M10 27 L16 26" stroke="#2D2520" stroke-width="3"/>` : ''}
    <ellipse cx="42" cy="68" rx="8" ry="4.5" fill="${dark}"/><ellipse cx="68" cy="68" rx="8" ry="4.5" fill="${dark}"/>
    <ellipse cx="56" cy="52" rx="25" ry="17" fill="${body}"/>
    <ellipse cx="58" cy="58" rx="17" ry="9" fill="${belly}" opacity="0.8"/>
    ${quills ? `<g stroke="${dark}" stroke-width="2.6" stroke-linecap="round"><path d="M34 40 L26 30"/><path d="M44 35 L39 24"/><path d="M55 34 L54 22"/><path d="M66 36 L70 25"/><path d="M36 49 L25 46"/></g>` : ''}
    ${stripes ? `<path d="M40 44 Q56 40 72 44 M42 50 Q56 47 70 50" stroke="${dark}" stroke-width="3" stroke-linecap="round" fill="none"/>` : ''}
    ${ears === 'rabbit' ? `<ellipse cx="78" cy="20" rx="5" ry="14" transform="rotate(-14 78 20)" fill="${dark}"/><ellipse cx="86" cy="19" rx="5" ry="14" transform="rotate(8 86 19)" fill="${body}"/>` : `<circle cx="78" cy="34" r="6" fill="${dark}"/><circle cx="85" cy="33" r="6" fill="${body}"/>`}
    <ellipse cx="86" cy="46" rx="13" ry="10.5" fill="${body}"/>
    <ellipse cx="97" cy="48" rx="4.5" ry="3.5" fill="${belly}"/>
    <circle cx="89" cy="44" r="2.2" fill="#1F160E"/><circle cx="89.7" cy="43.3" r="0.8" fill="#FFF"/>
    <circle cx="101" cy="47.5" r="2.2" fill="#3B251A"/>
  </svg>`;
}

function svgCamel({ body, dark, humps = 1 }) {
  return `<svg viewBox="0 0 140 116" width="112" height="94" aria-hidden="true">
    <path d="M24 58 Q16 68 18 78" stroke="${dark}" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    <path d="M36 72 L34 108 M45 72 L44 109 M76 72 L78 109 M84 72 L87 108" stroke="${dark}" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="60" cy="60" rx="34" ry="18" fill="${body}"/>
    ${humps === 1
      ? `<ellipse cx="58" cy="42" rx="17" ry="16" fill="${body}"/>`
      : `<ellipse cx="46" cy="43" rx="14" ry="15" fill="${body}"/><ellipse cx="72" cy="43" rx="14" ry="15" fill="${body}"/>`}
    <path d="M84 58 C96 58 100 36 106 26" stroke="${body}" stroke-width="13" stroke-linecap="round" fill="none"/>
    <circle cx="102" cy="21" r="4" fill="${dark}"/>
    <ellipse cx="114" cy="27" rx="13" ry="8" fill="${body}"/>
    <circle cx="114" cy="25.5" r="2.2" fill="#1F160E"/><circle cx="114.8" cy="24.8" r="0.8" fill="#FFF"/>
    <path d="M118 30 Q124 31 126 29" stroke="${dark}" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  </svg>`;
}

function svgSeal({ body, dark, belly = '#EAF2F5', tusks = false, spots = false, upright = false }) {
  return `<svg viewBox="0 0 132 82" width="106" height="66" aria-hidden="true">
    <path d="M18 58 L6 48 L12 64 L6 70 L24 64Z" fill="${dark}"/>
    <path d="M20 60 C28 38 66 32 96 42 C108 46 112 58 100 66 C76 72 34 70 20 60Z" fill="${body}"/>
    <ellipse cx="62" cy="62" rx="30" ry="7" fill="${belly}" opacity="0.65"/>
    ${spots ? `<g fill="${dark}" opacity="0.7"><circle cx="44" cy="50" r="3"/><circle cx="58" cy="46" r="3.4"/><circle cx="72" cy="51" r="3"/><circle cx="52" cy="57" r="2.6"/></g>` : ''}
    <path d="M74 58 Q84 72 94 68" stroke="${dark}" stroke-width="8" stroke-linecap="round" fill="none"/>
    <circle cx="${upright ? 104 : 102}" cy="${upright ? 32 : 42}" r="14" fill="${body}"/>
    ${upright ? `<path d="M90 48 L100 34" stroke="${body}" stroke-width="16" stroke-linecap="round"/>` : ''}
    ${tusks ? `<path d="M108 50 L107 68 M115 50 L114 68" stroke="#FFF7E2" stroke-width="4" stroke-linecap="round"/>` : ''}
    <ellipse cx="${upright ? 114 : 113}" cy="${upright ? 35 : 46}" rx="6.5" ry="5" fill="${belly}"/>
    <circle cx="${upright ? 107 : 105}" cy="${upright ? 30 : 40}" r="2.4" fill="#181A1F"/><circle cx="${upright ? 107.8 : 105.8}" cy="${upright ? 29.2 : 39.2}" r="0.85" fill="#FFF"/>
    <circle cx="${upright ? 119 : 118}" cy="${upright ? 34 : 45}" r="2.4" fill="#2A2220"/>
  </svg>`;
}

function svgWhale({ body, belly = '#EAF6FA', dorsal = true, tusk = false, orca = false, spots = false, dolphin = false }) {
  return `<svg viewBox="0 0 156 90" width="126" height="72" aria-hidden="true">
    <path d="M26 48 L8 32 L15 48 L8 64 Z" fill="${body}"/>
    ${dorsal ? `<path d="M64 28 Q74 8 84 28Z" fill="${body}"/>` : ''}
    <path d="M22 48 C34 22 92 18 128 36 C140 42 142 56 126 64 C94 74 42 70 22 48Z" fill="${body}"/>
    <path d="M54 62 Q94 70 128 56 Q104 64 54 62Z" fill="${belly}"/>
    ${orca ? `<ellipse cx="112" cy="40" rx="8" ry="4.5" fill="#FFFFFF"/><path d="M74 58 Q90 44 102 58Z" fill="#FFFFFF"/>` : ''}
    ${spots ? `<g fill="#FFFFFF" opacity="0.75"><circle cx="52" cy="40" r="2.2"/><circle cx="64" cy="36" r="2.2"/><circle cx="76" cy="41" r="2.2"/><circle cx="88" cy="38" r="2.2"/><circle cx="100" cy="42" r="2.2"/><circle cx="68" cy="48" r="2"/><circle cx="82" cy="49" r="2"/></g>` : ''}
    ${dolphin ? `<path d="M132 45 L149 48 L132 53Z" fill="${body}"/>` : ''}
    ${tusk ? `<path d="M134 45 L155 41" stroke="#F5E6C4" stroke-width="3.4" stroke-linecap="round"/>` : ''}
    <path d="M84 56 Q96 72 106 66" stroke="${body}" stroke-width="7" stroke-linecap="round" fill="none"/>
    <circle cx="120" cy="45" r="2.6" fill="#161C24"/><circle cx="120.8" cy="44.2" r="0.9" fill="#FFF"/>
  </svg>`;
}

function svgPenguin({ body = '#242A33', belly = '#FFFFFF', cheek = '#F7C948', beak = '#E67E22', small = false }) {
  return `<svg viewBox="0 0 88 104" width="${small ? 66 : 74}" height="${small ? 78 : 88}" aria-hidden="true">
    <ellipse cx="36" cy="94" rx="9" ry="4.5" fill="${beak}"/><ellipse cx="52" cy="94" rx="9" ry="4.5" fill="${beak}"/>
    <ellipse cx="44" cy="58" rx="22" ry="33" fill="${body}"/>
    <ellipse cx="47" cy="61" rx="14" ry="26" fill="${belly}"/>
    <path d="M26 52 Q18 66 28 74" stroke="${body}" stroke-width="7" stroke-linecap="round" fill="none"/>
    <circle cx="46" cy="24" r="14" fill="${body}"/>
    ${cheek ? `<ellipse cx="49" cy="28" rx="7" ry="5" fill="${cheek}"/>` : ''}
    <path d="M58 23 L73 26 L58 30Z" fill="${beak}"/>
    <circle cx="51" cy="22" r="2.3" fill="#111"/><circle cx="51.7" cy="21.3" r="0.8" fill="#FFF"/>
  </svg>`;
}

function svgBird({ body, wing, belly = '#FFF8EC', beak = '#E8A23B', tail = '', crest = '', longBeak = false, longLegs = false, glow = '' }) {
  return `<svg viewBox="0 0 116 100" width="92" height="80" aria-hidden="true">
    ${glow ? `<ellipse cx="58" cy="50" rx="48" ry="34" fill="${glow}" opacity="0.28"/>` : ''}
    <path d="M46 66 L44 ${longLegs ? 94 : 84} M56 66 L58 ${longLegs ? 94 : 84}" stroke="${beak}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M30 58 L${tail === 'long' ? 4 : 12} ${tail === 'long' ? 84 : 68} L36 64Z" fill="${wing}"/>
    <ellipse cx="54" cy="54" rx="26" ry="17" fill="${body}"/>
    <ellipse cx="56" cy="60" rx="18" ry="10" fill="${belly}" opacity="0.88"/>
    <path d="M34 52 C44 40 66 42 74 56 C62 64 42 64 34 52Z" fill="${wing}"/>
    ${crest ? `<path d="M72 24 L64 10 M76 23 L74 8 M80 24 L84 11" stroke="${crest}" stroke-width="3.2" stroke-linecap="round"/>` : ''}
    <circle cx="78" cy="34" r="12" fill="${body}"/>
    <path d="M88 31 L${longBeak ? 113 : 102} 35 L88 39Z" fill="${beak}"/>
    <circle cx="81" cy="32.5" r="2.2" fill="#1A1612"/><circle cx="81.7" cy="31.8" r="0.8" fill="#FFF"/>
  </svg>`;
}

function svgOwl({ body, wing, belly = '#F6F1E6', tufts = false, eyes = '#F2B830' }) {
  return `<svg viewBox="0 0 92 104" width="74" height="84" aria-hidden="true">
    <path d="M36 90 L34 97 M40 90 L40 97 M52 90 L52 97 M56 90 L58 97" stroke="#C98A36" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="46" cy="60" rx="25" ry="30" fill="${body}"/>
    <ellipse cx="46" cy="64" rx="17" ry="22" fill="${belly}"/>
    <path d="M23 52 C17 64 21 78 30 82 C30 68 30 56 23 52Z M69 52 C75 64 71 78 62 82 C62 68 62 56 69 52Z" fill="${wing}"/>
    <circle cx="46" cy="30" r="18" fill="${body}"/>
    ${tufts ? `<polygon points="30,18 26,6 37,15" fill="${wing}"/><polygon points="62,18 66,6 55,15" fill="${wing}"/>` : ''}
    <circle cx="39" cy="29" r="7.5" fill="${belly}"/><circle cx="53" cy="29" r="7.5" fill="${belly}"/>
    <circle cx="39" cy="29" r="4.5" fill="${eyes}"/><circle cx="53" cy="29" r="4.5" fill="${eyes}"/>
    <circle cx="39" cy="29" r="2.2" fill="#181410"/><circle cx="53" cy="29" r="2.2" fill="#181410"/>
    <circle cx="39.8" cy="28.2" r="0.8" fill="#FFF"/><circle cx="53.8" cy="28.2" r="0.8" fill="#FFF"/>
    <polygon points="43,34 49,34 46,41" fill="#E39A32"/>
  </svg>`;
}

function svgMonkey({ body, dark, face = '#E8C4A2', mane = '', tail = true, big = false }) {
  return `<svg viewBox="0 0 118 104" width="${big ? 102 : 90}" height="${big ? 90 : 80}" aria-hidden="true">
    ${tail ? `<path d="M30 68 C10 66 8 42 20 38 C28 36 28 46 22 48" stroke="${dark}" stroke-width="5.5" stroke-linecap="round" fill="none"/>` : ''}
    <path d="M40 72 L38 94 M52 72 L52 94 M72 68 L78 92 M82 66 L88 90" stroke="${dark}" stroke-width="7.5" stroke-linecap="round"/>
    <ellipse cx="58" cy="60" rx="${big ? 28 : 22}" ry="${big ? 22 : 18}" fill="${body}"/>
    ${mane ? `<circle cx="80" cy="34" r="21" fill="${mane}"/>` : ''}
    <circle cx="70" cy="32" r="6" fill="${face}"/><circle cx="91" cy="32" r="6" fill="${face}"/>
    <circle cx="81" cy="34" r="14.5" fill="${body}"/>
    <ellipse cx="83" cy="37" rx="10.5" ry="9" fill="${face}"/>
    <circle cx="80" cy="34" r="2.2" fill="#1E150E"/><circle cx="88" cy="34" r="2.2" fill="#1E150E"/>
    <circle cx="80.7" cy="33.3" r="0.75" fill="#FFF"/><circle cx="88.7" cy="33.3" r="0.75" fill="#FFF"/>
    <path d="M80 41 Q84 44 88 41" stroke="#5A3C26" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  </svg>`;
}

function svgSloth({ body = '#9E856B', mask = '#5A4736', face = '#EFE4D2' }) {
  return `<svg viewBox="0 0 116 92" width="94" height="74" aria-hidden="true">
    <path d="M8 22 Q58 14 108 24" stroke="#6E4E32" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M34 52 L28 24 M44 52 L42 22 M72 52 L74 22 M82 52 L88 24" stroke="${mask}" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="58" cy="58" rx="28" ry="18" fill="${body}"/>
    <circle cx="84" cy="54" r="14" fill="${face}"/>
    <ellipse cx="80" cy="53" rx="5.5" ry="3.5" transform="rotate(-15 80 53)" fill="${mask}"/>
    <ellipse cx="91" cy="53" rx="5.5" ry="3.5" transform="rotate(15 91 53)" fill="${mask}"/>
    <circle cx="81" cy="53" r="1.8" fill="#1A1512"/><circle cx="90" cy="53" r="1.8" fill="#1A1512"/>
    <ellipse cx="86" cy="57" rx="2.6" ry="1.8" fill="#3B2D24"/>
    <path d="M82 61 Q86 64 90 61" stroke="#5A4736" stroke-width="1.6" stroke-linecap="round" fill="none"/>
  </svg>`;
}

function svgFish({ body, fin, stripe = '', puffer = false, sword = false, seahorse = false, fanFins = false }) {
  if (seahorse) {
    return `<svg viewBox="0 0 76 106" width="62" height="86" aria-hidden="true">
      <path d="M38 66 C38 86 24 94 18 86 C14 80 22 76 26 80" stroke="${body}" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M24 38 Q14 48 24 58" stroke="${fin}" stroke-width="6" stroke-linecap="round" fill="none"/>
      <ellipse cx="38" cy="50" rx="14" ry="20" fill="${body}"/>
      <ellipse cx="42" cy="50" rx="8" ry="15" fill="${fin}" opacity="0.5"/>
      <circle cx="42" cy="24" r="12" fill="${body}"/>
      <path d="M51 24 L67 26 L51 30Z" fill="${body}"/>
      <circle cx="45" cy="22" r="2.2" fill="#1A1612"/><circle cx="45.7" cy="21.3" r="0.8" fill="#FFF"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 124 84" width="98" height="66" aria-hidden="true">
    <path d="M30 42 L8 22 L15 42 L8 62 Z" fill="${fin}"/>
    <path d="M48 24 Q64 6 80 24Z" fill="${fin}"/>
    <path d="M54 58 Q66 74 78 58Z" fill="${fin}"/>
    ${fanFins ? `<path d="M40 20 L34 6 M52 16 L50 4 M66 16 L70 4 M78 20 L86 8" stroke="${fin}" stroke-width="3.2" stroke-linecap="round"/>` : ''}
    <ellipse cx="66" cy="42" rx="${puffer ? 30 : 34}" ry="${puffer ? 26 : 19}" fill="${body}"/>
    ${stripe ? `<path d="M50 25 Q54 42 50 59 M70 23 Q74 42 70 61 M86 28 Q89 42 86 56" stroke="${stripe}" stroke-width="5.5" fill="none"/>` : ''}
    ${sword ? `<path d="M98 40 L123 42 L98 44Z" fill="${fin}"/>` : ''}
    <circle cx="88" cy="38" r="2.8" fill="#171C22"/><circle cx="88.8" cy="37.2" r="0.95" fill="#FFF"/>
  </svg>`;
}

function svgShark({ body = '#6B8296', belly = '#E8F1F6', hammer = false, spots = false }) {
  return `<svg viewBox="0 0 150 86" width="122" height="70" aria-hidden="true">
    <path d="M28 46 L8 22 L18 46 L10 66 Z" fill="${body}"/>
    <path d="M68 28 Q78 6 92 30Z" fill="${body}"/>
    <path d="M24 46 C40 24 98 22 134 42 C142 46 138 56 122 58 C90 64 46 62 24 46Z" fill="${body}"/>
    <path d="M54 54 Q94 62 128 52 Q98 58 54 54Z" fill="${belly}"/>
    ${spots ? `<g fill="#FFF" opacity="0.8"><circle cx="56" cy="38" r="2.1"/><circle cx="68" cy="36" r="2.1"/><circle cx="80" cy="39" r="2.1"/><circle cx="92" cy="37" r="2.1"/><circle cx="104" cy="40" r="2.1"/></g>` : ''}
    ${hammer ? `<rect x="122" y="28" width="12" height="28" rx="5" fill="${body}"/>` : ''}
    <path d="M84 52 Q96 70 106 62" stroke="${body}" stroke-width="7" stroke-linecap="round" fill="none"/>
    <circle cx="${hammer ? 128 : 118}" cy="${hammer ? 33 : 42}" r="2.6" fill="#14181F"/><circle cx="${hammer ? 128.7 : 118.8}" cy="${hammer ? 32.3 : 41.2}" r="0.85" fill="#FFF"/>
  </svg>`;
}

function svgRay({ body = '#477694', belly = '#DDF0F7', manta = false }) {
  return `<svg viewBox="0 0 144 86" width="116" height="70" aria-hidden="true">
    <path d="M34 44 L4 52" stroke="${body}" stroke-width="4" stroke-linecap="round"/>
    <path d="M30 44 C48 16 86 10 124 44 C86 78 48 72 30 44Z" fill="${body}"/>
    <ellipse cx="78" cy="44" rx="28" ry="14" fill="${belly}" opacity="0.35"/>
    ${manta ? `<path d="M120 38 L138 33 M120 50 L138 55" stroke="${body}" stroke-width="6" stroke-linecap="round"/>` : ''}
    <circle cx="106" cy="39" r="2.4" fill="#141C24"/><circle cx="106.7" cy="38.3" r="0.8" fill="#FFF"/>
  </svg>`;
}

function svgTurtle({ shell = '#3E8F64', skin = '#6BB88A', pattern = '#266142', glow = '' }) {
  return `<svg viewBox="0 0 130 82" width="106" height="66" aria-hidden="true">
    ${glow ? `<ellipse cx="66" cy="42" rx="52" ry="30" fill="${glow}" opacity="0.28"/>` : ''}
    <path d="M26 48 L12 56 M34 52 L24 68 M76 50 L92 68 M80 34 L94 20" stroke="${skin}" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="58" cy="42" rx="34" ry="22" fill="${shell}"/>
    <g fill="${pattern}" opacity="0.72">
      <polygon points="44,30 58,26 62,38 46,40"/><polygon points="62,28 76,34 72,44 62,40"/>
      <polygon points="40,44 56,44 56,54 42,54"/><polygon points="60,44 76,44 74,54 60,54"/>
    </g>
    <ellipse cx="104" cy="42" rx="13" ry="9" fill="${skin}"/>
    <circle cx="108" cy="40" r="2.3" fill="#16211A"/><circle cx="108.7" cy="39.3" r="0.8" fill="#FFF"/>
  </svg>`;
}

function svgOctopus({ body = '#D95E52', accent = '#F59E84', jelly = false, nautilus = false, squid = false }) {
  if (nautilus) {
    return `<svg viewBox="0 0 100 84" width="82" height="68" aria-hidden="true">
      <circle cx="48" cy="42" r="28" fill="#F2DEC4" stroke="#B5653B" stroke-width="4"/>
      <path d="M48 42 C48 30 62 30 62 42 C62 56 38 56 38 40 C38 22 68 22 72 44" stroke="#B5653B" stroke-width="3.2" fill="none"/>
      <path d="M74 44 L92 38 M74 48 L92 48 M74 52 L90 58" stroke="#D9986C" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="72" cy="42" r="2.4" fill="#1E1510"/>
    </svg>`;
  }
  if (jelly) {
    return `<svg viewBox="0 0 92 104" width="74" height="84" aria-hidden="true">
      <path d="M26 52 Q22 74 28 92 M38 54 Q34 76 40 96 M54 54 Q58 76 52 96 M66 52 Q70 74 64 92" stroke="${accent}" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M16 52 C16 20 76 20 76 52 C62 58 30 58 16 52Z" fill="${body}" opacity="0.88"/>
      <ellipse cx="38" cy="34" rx="10" ry="6" fill="#FFFFFF" opacity="0.35"/>
      <circle cx="38" cy="42" r="2.2" fill="#2A1838"/><circle cx="54" cy="42" r="2.2" fill="#2A1838"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 116 98" width="94" height="80" aria-hidden="true">
    <path d="M28 60 Q14 78 24 88 M42 64 Q34 84 44 90 M58 64 Q58 84 68 90 M74 64 Q82 84 92 88 M86 58 Q102 74 98 84" stroke="${body}" stroke-width="8" stroke-linecap="round" fill="none"/>
    <ellipse cx="58" cy="40" rx="${squid ? 22 : 28}" ry="${squid ? 30 : 24}" fill="${body}"/>
    <circle cx="50" cy="44" r="3.4" fill="#FFF"/><circle cx="66" cy="44" r="3.4" fill="#FFF"/>
    <circle cx="51" cy="44" r="1.9" fill="#1A1212"/><circle cx="67" cy="44" r="1.9" fill="#1A1212"/>
    <circle cx="44" cy="28" r="4" fill="${accent}" opacity="0.6"/><circle cx="70" cy="26" r="3.5" fill="${accent}" opacity="0.6"/>
  </svg>`;
}

function svgCrustacean({ body = '#E05A47', accent = '#F28B72', star = false, scorpion = false, hermit = false }) {
  if (star) {
    return `<svg viewBox="0 0 96 92" width="78" height="74" aria-hidden="true">
      <polygon points="48,8 59,34 88,36 66,54 73,82 48,66 23,82 30,54 8,36 37,34" fill="${body}" stroke="${accent}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="42" cy="44" r="2.3" fill="#1E1410"/><circle cx="54" cy="44" r="2.3" fill="#1E1410"/>
      <path d="M44 51 Q48 54 52 51" stroke="#5A2218" stroke-width="2" stroke-linecap="round" fill="none"/>
    </svg>`;
  }
  if (scorpion) {
    return `<svg viewBox="0 0 120 84" width="96" height="68" aria-hidden="true">
      <path d="M36 52 C14 48 10 20 28 14 C36 12 40 20 34 24" stroke="${body}" stroke-width="7.5" stroke-linecap="round" fill="none"/>
      <path d="M46 58 L38 74 M56 60 L54 76 M68 60 L72 76 M78 58 L86 74" stroke="${accent}" stroke-width="3.6" stroke-linecap="round"/>
      <ellipse cx="62" cy="52" rx="26" ry="12" fill="${body}"/>
      <path d="M84 48 Q102 36 108 44 Q102 52 94 48 M84 54 Q104 58 110 52" stroke="${body}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
      <circle cx="80" cy="48" r="2" fill="#1A120E"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 112 80" width="90" height="64" aria-hidden="true">
    <path d="M32 54 L18 68 M40 58 L28 72 M72 58 L84 72 M80 54 L94 68" stroke="${body}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M26 36 C14 22 24 12 36 22 M86 36 C98 22 88 12 76 22" stroke="${body}" stroke-width="8" stroke-linecap="round" fill="none"/>
    ${hermit ? `<ellipse cx="46" cy="36" rx="22" ry="18" fill="#D9A86C" stroke="#9C6E38" stroke-width="2.5"/>` : ''}
    <ellipse cx="56" cy="48" rx="26" ry="16" fill="${body}"/>
    <circle cx="46" cy="34" r="3.5" fill="#1E1410"/><circle cx="66" cy="34" r="3.5" fill="#1E1410"/>
    <circle cx="47" cy="33" r="1" fill="#FFF"/><circle cx="67" cy="33" r="1" fill="#FFF"/>
  </svg>`;
}

function svgLizard({ body = '#5CA653', accent = '#3D7A3B', spots = '', snake = false, curledTail = false }) {
  if (snake) {
    return `<svg viewBox="0 0 124 80" width="100" height="64" aria-hidden="true">
      <path d="M16 64 C28 42 46 68 64 52 C80 38 94 62 104 44" stroke="${body}" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M24 58 C34 52 46 60 58 54 M70 48 C80 46 88 54 96 48" stroke="${accent}" stroke-width="4" stroke-linecap="round" fill="none"/>
      <ellipse cx="108" cy="42" rx="11" ry="7.5" fill="${body}"/>
      <circle cx="110" cy="40" r="2.2" fill="#1A1A14"/><circle cx="110.7" cy="39.3" r="0.75" fill="#FFF"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 128 74" width="102" height="60" aria-hidden="true">
    ${curledTail
      ? `<path d="M32 46 C14 48 12 30 22 28 C28 27 28 36 22 36" stroke="${body}" stroke-width="6.5" stroke-linecap="round" fill="none"/>`
      : `<path d="M32 46 Q12 52 6 44" stroke="${body}" stroke-width="6.5" stroke-linecap="round" fill="none"/>`}
    <path d="M40 52 L34 66 M48 52 L48 66 M74 52 L74 66 M82 52 L88 66" stroke="${accent}" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="62" cy="44" rx="28" ry="13" fill="${body}"/>
    ${spots ? `<g fill="${spots}"><circle cx="46" cy="42" r="3.5"/><circle cx="58" cy="39" r="3.8"/><circle cx="70" cy="43" r="3.5"/><circle cx="52" cy="48" r="2.8"/></g>` : ''}
    <ellipse cx="96" cy="40" rx="14" ry="9.5" fill="${body}"/>
    <circle cx="100" cy="38" r="2.6" fill="#1A1812"/><circle cx="100.8" cy="37.2" r="0.85" fill="#FFF"/>
  </svg>`;
}

function svgFrog({ body = '#5EB84D', belly = '#DDF2A4', eye = '#E83F33', spots = '' }) {
  return `<svg viewBox="0 0 96 76" width="78" height="62" aria-hidden="true">
    <ellipse cx="30" cy="58" rx="14" ry="9" fill="${body}"/>
    <path d="M22 64 L12 68 M36 64 L44 68 M62 60 L72 68" stroke="${body}" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="52" cy="48" rx="24" ry="17" fill="${body}"/>
    <ellipse cx="56" cy="55" rx="15" ry="9" fill="${belly}" opacity="0.8"/>
    ${spots ? `<g fill="${spots}"><circle cx="44" cy="44" r="3.2"/><circle cx="56" cy="42" r="3"/><circle cx="48" cy="52" r="2.6"/></g>` : ''}
    <circle cx="64" cy="31" r="7.5" fill="${body}"/><circle cx="74" cy="32" r="7" fill="${body}"/>
    <circle cx="65" cy="31" r="4.5" fill="${eye}"/><circle cx="75" cy="32" r="4.2" fill="${eye}"/>
    <circle cx="66" cy="31" r="2" fill="#141414"/><circle cx="76" cy="32" r="1.9" fill="#141414"/>
    <path d="M64 46 Q74 50 80 45" stroke="#2D5A24" stroke-width="2" stroke-linecap="round" fill="none"/>
  </svg>`;
}

function svgInsect({ wing = '#2A8CF2', body = '#242A33', butterfly = true }) {
  if (butterfly) {
    return `<svg viewBox="0 0 100 84" width="80" height="68" aria-hidden="true">
      <ellipse cx="34" cy="32" rx="22" ry="18" transform="rotate(-18 34 32)" fill="${wing}"/>
      <ellipse cx="66" cy="32" rx="22" ry="18" transform="rotate(18 66 32)" fill="${wing}"/>
      <ellipse cx="36" cy="54" rx="16" ry="13" transform="rotate(14 36 54)" fill="${wing}" opacity="0.9"/>
      <ellipse cx="64" cy="54" rx="16" ry="13" transform="rotate(-14 64 54)" fill="${wing}" opacity="0.9"/>
      <ellipse cx="50" cy="44" rx="4.5" ry="20" fill="${body}"/>
      <path d="M48 25 Q40 12 36 14 M52 25 Q60 12 64 14" stroke="${body}" stroke-width="2" stroke-linecap="round" fill="none"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 96 72" width="78" height="58" aria-hidden="true">
    <path d="M32 48 L20 58 M48 52 L44 64 M64 48 L76 58" stroke="${body}" stroke-width="3.6" stroke-linecap="round"/>
    <ellipse cx="48" cy="40" rx="26" ry="18" fill="${wing}"/>
    <ellipse cx="48" cy="34" rx="18" ry="8" fill="#FFFFFF" opacity="0.28"/>
    <circle cx="76" cy="40" r="10" fill="${body}"/>
    <path d="M84 36 L92 30 M84 44 L92 50" stroke="${body}" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`;
}

// ============================================================================
// 150 NEW CLIMATE-ZONE ANIMAL SVGs (30 × 5 THEMES)
// ============================================================================

const EXTRA_ANIMAL_SVGS = {
  // ---- ARKTIS & POLARWELT (30) ----
  arctic_lemming: svgRodent({ body: '#C4A478', dark: '#7D603B', belly: '#F4EBDC', tail: 'none', stripes: true }),
  arctic_hare: svgRodent({ body: '#F7FAFC', dark: '#D6E4EC', belly: '#FFFFFF', tail: 'none', ears: 'rabbit' }),
  arctic_puffin: svgPenguin({ body: '#232832', belly: '#FFFFFF', cheek: '#E8EDF2', beak: '#F06A32', small: true }),
  arctic_seal: svgSeal({ body: '#9BB0BD', dark: '#6E8594', belly: '#E8F2F7', spots: true }),
  arctic_ptarmigan: svgBird({ body: '#F5F9FC', wing: '#DCE7EE', belly: '#FFFFFF', beak: '#4A4E57' }),
  arctic_tern: svgBird({ body: '#F2F6FA', wing: '#C8D8E6', belly: '#FFFFFF', beak: '#E04F3D', tail: 'long' }),
  arctic_caribou: svgDeer({ body: '#9E856E', dark: '#6B5644', belly: '#F4EDE2', horns: 'antlers' }),
  arctic_fox: svgCanine({ body: '#F5FAFD', dark: '#D4E4EE', belly: '#FFFFFF', tailTip: '#E6F2F8' }),
  arctic_penguin: svgPenguin({ body: '#232A34', belly: '#FFFFFF', cheek: '#F7C948', beak: '#E87E2A' }),
  arctic_gull: svgBird({ body: '#FFFFFF', wing: '#B8CCD9', belly: '#FFFFFF', beak: '#F2B830' }),
  arctic_cod: svgFish({ body: '#89B4C9', fin: '#5B8AA3', stripe: '#DCECF4' }),
  arctic_walrus: svgSeal({ body: '#96765C', dark: '#6E533E', belly: '#B8987C', tusks: true }),
  arctic_muskox: svgBovid({ body: '#524034', dark: '#362820', horn: '#D9CBAE', shaggy: true }),
  arctic_snowyowl: svgOwl({ body: '#F8FBFE', wing: '#DCE6EE', belly: '#FFFFFF', eyes: '#F7C948' }),
  arctic_beluga: svgWhale({ body: '#F2F9FC', belly: '#FFFFFF', dorsal: false }),
  arctic_harpseal: svgSeal({ body: '#EEF5F9', dark: '#98ADB8', belly: '#FFFFFF' }),
  arctic_wolverine: svgBear({ body: '#593E2B', dark: '#3A2618', belly: '#C49A62', snout: '#78573E' }),
  arctic_ermine: svgRodent({ body: '#FAFDFE', dark: '#DCE6ED', belly: '#FFFFFF', tail: 'long' }),
  arctic_goose: svgBird({ body: '#F8FBFC', wing: '#D4DFE8', belly: '#FFFFFF', beak: '#E88342', longLegs: true }),
  arctic_adelie: svgPenguin({ body: '#1F242C', belly: '#FFFFFF', cheek: '', beak: '#C45A36', small: true }),
  arctic_wolf: svgCanine({ body: '#EEF4F8', dark: '#C4D4DF', belly: '#FFFFFF', tailTip: '#D8E6EE', ears: 'tall' }),
  arctic_narwhal: svgWhale({ body: '#6D92AB', belly: '#DCEBF4', dorsal: false, tusk: true, spots: true }),
  arctic_orca: svgWhale({ body: '#1E242C', belly: '#FFFFFF', dorsal: true, orca: true }),
  arctic_lynx: svgFeline({ body: '#CFD8DF', dark: '#8A98A6', belly: '#F7FAFC', pattern: 'spots', earTufts: true, shortTail: true }),
  arctic_albatross: svgBird({ body: '#FFFFFF', wing: '#526273', belly: '#FFFFFF', beak: '#F0B642', longBeak: true }),
  arctic_leopardseal: svgSeal({ body: '#7C8E9C', dark: '#4B5A66', belly: '#DCE6ED', spots: true }),
  arctic_polarbear: svgBear({ body: '#F5FAFD', dark: '#D6E6F0', belly: '#FFFFFF', snout: '#EBF4F8', earIn: '#D0E0EB', glow: '#9AE8FF' }),
  arctic_bluewhale: svgWhale({ body: '#3B7EA8', belly: '#A8D4EB', dorsal: true }),
  arctic_gyrfalcon: svgBird({ body: '#F7FAFC', wing: '#B0C2D1', belly: '#FFFFFF', beak: '#E3A43B', crest: '#DCE6EE' }),
  arctic_spiritwolf: svgCanine({ body: '#F5FEFF', dark: '#9AE8D4', belly: '#FFFFFF', tailTip: '#5CF2B8', ears: 'tall', glow: '#5CF2B8' }),

  // ---- TROPISCHER REGENWALD (30) ----
  rf_treefrog: svgFrog({ body: '#58C443', belly: '#DDF58C', eye: '#E8362C' }),
  rf_morpho: svgInsect({ wing: '#1E90F5', body: '#1E2530', butterfly: true }),
  rf_toucan: svgBird({ body: '#23262E', wing: '#1A1C22', belly: '#FFD43B', beak: '#FF7A29', longBeak: true }),
  rf_capuchin: svgMonkey({ body: '#6E4C32', dark: '#452D1C', face: '#F5E1C8' }),
  rf_coati: svgRodent({ body: '#9E6B42', dark: '#5E3D22', belly: '#D9B48C', tail: 'ringed' }),
  rf_iguana: svgLizard({ body: '#4FA84B', accent: '#2F7530', spots: '#8AD46E' }),
  rf_capybara: svgBear({ body: '#A8794E', dark: '#7A5432', belly: '#C99E72', snout: '#8C623D' }),
  rf_hummingbird: svgBird({ body: '#27B07A', wing: '#1E82A8', belly: '#9EF0C8', beak: '#2A2F38', longBeak: true }),
  rf_agouti: svgRodent({ body: '#B57A44', dark: '#7A4D24', belly: '#E8C69B', tail: 'none' }),
  rf_macaw: svgBird({ body: '#E84238', wing: '#2979D9', belly: '#FFD23F', beak: '#F5DFB0', tail: 'long' }),
  rf_leafcutter: svgInsect({ wing: '#38A85C', body: '#1E4D2E', butterfly: false }),
  rf_sloth: svgSloth({ body: '#9C846B', mask: '#5E4B38', face: '#F0E4D2' }),
  rf_tapir: svgBovid({ body: '#4A4644', dark: '#2E2B2A', horn: '', snout: '#78726E' }),
  rf_anteater: svgCanine({ body: '#6E5C4E', dark: '#3D322A', belly: '#D9CBB8', tailTip: '#4A3D34' }),
  rf_poisonfrog: svgFrog({ body: '#2678E8', belly: '#68B0FF', eye: '#1A1C22', spots: '#1A2438' }),
  rf_chameleon: svgLizard({ body: '#3EB868', accent: '#268C58', spots: '#F7D147', curledTail: true }),
  rf_howler: svgMonkey({ body: '#332620', dark: '#1F1612', face: '#4D3B32' }),
  rf_anaconda: svgLizard({ body: '#4E7A38', accent: '#263D1C', snake: true }),
  rf_giantotter: svgSeal({ body: '#6E4C34', dark: '#4A301E', belly: '#E8D5B8', upright: true }),
  rf_kinkajou: svgMonkey({ body: '#C4944A', dark: '#8C642A', face: '#E6C284' }),
  rf_ocelot: svgFeline({ body: '#E6B458', dark: '#543518', belly: '#FFF2D6', pattern: 'spots' }),
  rf_orangutan: svgMonkey({ body: '#D46A2C', dark: '#9E4818', face: '#A86E4E', tail: false, big: true }),
  rf_okapi: svgDeer({ body: '#6B3828', dark: '#4A2318', belly: '#F2E6D8', horns: 'none', legStripes: true }),
  rf_harpy: svgBird({ body: '#4F5661', wing: '#2B3038', belly: '#F2F5F8', beak: '#3B3F47', crest: '#3B404A' }),
  rf_quetzal: svgBird({ body: '#1FA86B', wing: '#178255', belly: '#E83F38', beak: '#F2C037', tail: 'long', crest: '#34D488' }),
  rf_pinkdolphin: svgWhale({ body: '#F2A2B8', belly: '#FFD6E2', dorsal: false, dolphin: true }),
  rf_jaguar: svgFeline({ body: '#E8A838', dark: '#382210', belly: '#FFF2D4', pattern: 'spots', eye: '#F2C037' }),
  rf_gorilla: svgMonkey({ body: '#2E3138', dark: '#1C1E24', face: '#484C54', tail: false, big: true }),
  rf_tiger: svgFeline({ body: '#ED892B', dark: '#231A14', belly: '#FFF6E6', pattern: 'stripes' }),
  rf_goldentamarin: svgMonkey({ body: '#F2A324', dark: '#C47112', face: '#8C5832', mane: '#FFD24D' }),

  // ---- HEIMISCHER WALD (30) ----
  for_squirrel: svgRodent({ body: '#C9632B', dark: '#944318', belly: '#FFF3E0', tail: 'bushy' }),
  for_hedgehog: svgRodent({ body: '#7D6048', dark: '#4A3626', belly: '#D9C3A8', tail: 'none', quills: true }),
  for_rabbit: svgRodent({ body: '#B58D62', dark: '#856442', belly: '#F6EBD8', tail: 'none', ears: 'rabbit' }),
  for_robin: svgBird({ body: '#8C745B', wing: '#6E5843', belly: '#EE6C30', beak: '#4A3D32' }),
  for_roe: svgDeer({ body: '#C48448', dark: '#8C5B2E', belly: '#FFF4E2', horns: 'none' }),
  for_fox: svgCanine({ body: '#DC6B29', dark: '#9E4616', belly: '#FFF6E8', tailTip: '#FFFFFF', ears: 'tall' }),
  for_woodpecker: svgBird({ body: '#262A32', wing: '#1C1F26', belly: '#F8FAFC', beak: '#525866', crest: '#E03E36', longBeak: true }),
  for_duck: svgBird({ body: '#7E8E78', wing: '#586854', belly: '#E6DFCE', beak: '#E6A832' }),
  for_frog: svgFrog({ body: '#6D9E48', belly: '#E2EBC2', eye: '#D9A432', spots: '#466B2C' }),
  for_mouse: svgRodent({ body: '#A6876B', dark: '#755B44', belly: '#F2E7D8', tail: 'long' }),
  for_jay: svgBird({ body: '#C49A82', wing: '#4A8BD9', belly: '#F2E6DC', beak: '#3B3632' }),
  for_badger: svgCanine({ body: '#5E626B', dark: '#2C2F36', belly: '#363A42', tailTip: '#C8CED6', mask: '#FFFFFF' }),
  for_boar: svgBovid({ body: '#634B3A', dark: '#423024', horn: '', tusks: true, shaggy: true }),
  for_owl: svgOwl({ body: '#8F6A4A', wing: '#664930', belly: '#E8D8C0', eyes: '#231914' }),
  for_beaver: svgRodent({ body: '#7D5436', dark: '#543620', belly: '#A87D5A', tail: 'none', flatTail: true }),
  for_marten: svgCanine({ body: '#7A5236', dark: '#523420', belly: '#F2C96B', tailTip: '#4A2E1B' }),
  for_salamander: svgLizard({ body: '#24262B', accent: '#181A1F', spots: '#F7C932' }),
  for_raccoon: svgRodent({ body: '#828891', dark: '#4A4F57', belly: '#CFD5DC', tail: 'ringed' }),
  for_kingfisher: svgBird({ body: '#1F9BD1', wing: '#1474A8', belly: '#F07D2B', beak: '#2B3038', longBeak: true }),
  for_dormouse: svgRodent({ body: '#A8AEB5', dark: '#7A8088', belly: '#F5F7FA', tail: 'bushy' }),
  for_stag: svgDeer({ body: '#9C5E34', dark: '#6E3F20', belly: '#EADAC2', horns: 'antlers' }),
  for_lynx: svgFeline({ body: '#CFA068', dark: '#8C6236', belly: '#FFF5E4', pattern: 'spots', earTufts: true, shortTail: true }),
  for_eagleowl: svgOwl({ body: '#9E6E3E', wing: '#6B4624', belly: '#EED8B4', tufts: true, eyes: '#F27922' }),
  for_otter: svgSeal({ body: '#7A593E', dark: '#543B26', belly: '#D9C2A6', upright: true }),
  for_wildcat: svgFeline({ body: '#9C8D7B', dark: '#544B40', belly: '#E8DFD2', pattern: 'stripes' }),
  for_blackstork: svgBird({ body: '#242830', wing: '#181B22', belly: '#FFFFFF', beak: '#D94336', longBeak: true, longLegs: true }),
  for_wolf: svgCanine({ body: '#7E858C', dark: '#4C5259', belly: '#E2E6EA', tailTip: '#363A40', ears: 'tall' }),
  for_brownbear: svgBear({ body: '#7D4E2B', dark: '#543218', belly: '#9E6A42', snout: '#C99E76' }),
  for_wisent: svgBovid({ body: '#5C402B', dark: '#3B2618', horn: '#7D7265', shaggy: true }),
  for_whitehart: svgDeer({ body: '#FAFDFD', dark: '#D6E2E8', belly: '#FFFFFF', horns: 'antlers', glow: '#FFF3B0' }),

  // ---- WÜSTE & OASE (30) ----
  des_jerboa: svgRodent({ body: '#E0BA84', dark: '#B58D56', belly: '#FFF6E6', tail: 'long', ears: 'rabbit' }),
  des_gecko: svgLizard({ body: '#E8B858', accent: '#C48C32', spots: '#FFF2C8' }),
  des_scarab: svgInsect({ wing: '#D49A2A', body: '#4A3618', butterfly: false }),
  des_roadrunner: svgBird({ body: '#9E8568', wing: '#6B563E', belly: '#F2E8D8', beak: '#5A4A3A', tail: 'long', crest: '#5A4632', longLegs: true }),
  des_lizard: svgLizard({ body: '#C99A58', accent: '#8C6230', spots: '#E8C47E' }),
  des_deserttortoise: svgTurtle({ shell: '#BA8B4E', skin: '#C9A472', pattern: '#7D582C' }),
  des_quail: svgBird({ body: '#8C8E94', wing: '#686A70', belly: '#E6CFA6', beak: '#3B3D42', crest: '#2A2C30' }),
  des_groundsq: svgRodent({ body: '#D4A872', dark: '#A37A48', belly: '#FFF3DC', tail: 'bushy', stripes: true }),
  des_camel: svgCamel({ body: '#D9A462', dark: '#AD7B3E', humps: 1 }),
  des_scorpion: svgCrustacean({ body: '#C48434', accent: '#8C581E', scorpion: true }),
  des_sandgrouse: svgBird({ body: '#D4AA72', wing: '#A67D48', belly: '#F2DFC0', beak: '#6B5236' }),
  des_fennec: svgCanine({ body: '#F0CFA0', dark: '#CFA670', belly: '#FFF8EC', tailTip: '#8C6A42', ears: 'giant' }),
  des_oryx: svgDeer({ body: '#F4EDE0', dark: '#C9BCA8', belly: '#FFFFFF', horns: 'straight' }),
  des_coyote: svgCanine({ body: '#C49A68', dark: '#8C6942', belly: '#F2E4CE', tailTip: '#4A3A2C', ears: 'tall' }),
  des_cobra: svgLizard({ body: '#C99A52', accent: '#7A5424', snake: true }),
  des_armadillo: svgRodent({ body: '#9E8B7A', dark: '#6E5E50', belly: '#C9B8A8', tail: 'long', stripes: true }),
  des_bactrian: svgCamel({ body: '#BA8448', dark: '#8C5E2E', humps: 2 }),
  des_vulture: svgBird({ body: '#5A4B42', wing: '#3B302A', belly: '#C4B09A', beak: '#D99E4E' }),
  des_hornedlizard: svgLizard({ body: '#C99868', accent: '#8C623E', spots: '#7A4E2C' }),
  des_ibex: svgDeer({ body: '#BA946A', dark: '#8C6A44', belly: '#F2E6D4', horns: 'curved' }),
  des_caracal: svgFeline({ body: '#D48A4E', dark: '#9E5E2C', belly: '#FFF0D8', pattern: 'none', earTufts: true, shortTail: true }),
  des_sandcat: svgFeline({ body: '#E6C28A', dark: '#BA945C', belly: '#FFF7E8', pattern: 'none' }),
  des_addax: svgDeer({ body: '#F7F2E8', dark: '#CFC6B6', belly: '#FFFFFF', horns: 'spiral' }),
  des_gilamonster: svgLizard({ body: '#2B2420', accent: '#1A1614', spots: '#F27D29' }),
  des_falcon: svgBird({ body: '#C9A478', wing: '#8C6B46', belly: '#FFF4E2', beak: '#52463A' }),
  des_wildass: svgDeer({ body: '#D4B082', dark: '#9E7C52', belly: '#FFF6E8', horns: 'none' }),
  des_puma: svgFeline({ body: '#D99E5C', dark: '#A6723A', belly: '#FFF2DC', pattern: 'none' }),
  des_arabianleopard: svgFeline({ body: '#EED096', dark: '#7A5428', belly: '#FFF9EC', pattern: 'spots' }),
  des_goldeneagle: svgBird({ body: '#7A522C', wing: '#52341A', belly: '#A67844', beak: '#F0B638', crest: '#D99B38' }),
  des_phoenix: svgBird({ body: '#F25C2A', wing: '#FF9E2C', belly: '#FFE066', beak: '#FFD23F', tail: 'long', crest: '#FFD23F', glow: '#FFB833' }),

  // ---- KORALLENRIFF & OZEAN (30) ----
  oc_clownfish: svgFish({ body: '#F57224', fin: '#E05212', stripe: '#FFFFFF' }),
  oc_bluetang: svgFish({ body: '#2474E8', fin: '#FFD23F', stripe: '#182438' }),
  oc_starfish: svgCrustacean({ body: '#F26B4E', accent: '#FFD07A', star: true }),
  oc_crab: svgCrustacean({ body: '#E64D3C', accent: '#B83426' }),
  oc_seahorse: svgFish({ body: '#F2B238', fin: '#FFE08A', seahorse: true }),
  oc_butterflyfish: svgFish({ body: '#FFE052', fin: '#F2B824', stripe: '#2B3038' }),
  oc_pufferfish: svgFish({ body: '#F2C96B', fin: '#D9A442', stripe: '#A6782C', puffer: true }),
  oc_jellyfish: svgOctopus({ body: '#E684C4', accent: '#F7B8E2', jelly: true }),
  oc_angel: svgFish({ body: '#2C8CE8', fin: '#FFD23F', stripe: '#FFE066' }),
  oc_shrimp: svgCrustacean({ body: '#F56E52', accent: '#FFFFFF' }),
  oc_hermit: svgCrustacean({ body: '#E07248', accent: '#B5502C', hermit: true }),
  oc_seaturtle: svgTurtle({ shell: '#3E9468', skin: '#6BC292', pattern: '#246644' }),
  oc_octopus: svgOctopus({ body: '#D9565C', accent: '#F5969A' }),
  oc_dolphin: svgWhale({ body: '#5DA6CC', belly: '#E2F4FC', dorsal: true, dolphin: true }),
  oc_stingray: svgRay({ body: '#5C8EA8', belly: '#DCF0F8' }),
  oc_lionfish: svgFish({ body: '#E0523B', fin: '#FFF0E6', stripe: '#5A1E16', fanFins: true }),
  oc_moray: svgLizard({ body: '#5BA84E', accent: '#367530', snake: true }),
  oc_lobster: svgCrustacean({ body: '#C4382B', accent: '#8C2018' }),
  oc_swordfish: svgFish({ body: '#3B7EB0', fin: '#245A85', sword: true }),
  oc_sealion: svgSeal({ body: '#8C6A4A', dark: '#5E442C', belly: '#BA9878', upright: true }),
  oc_manta: svgRay({ body: '#2C4A66', belly: '#E2F2FA', manta: true }),
  oc_hammerhead: svgShark({ body: '#668299', belly: '#E6F1F7', hammer: true }),
  oc_manatee: svgSeal({ body: '#8C9BA6', dark: '#667580', belly: '#C9D6DE' }),
  oc_nautilus: svgOctopus({ body: '#E6B88A', accent: '#B5653B', nautilus: true }),
  oc_seadragon: svgFish({ body: '#E89E38', fin: '#FFD25A', seahorse: true }),
  oc_reefshark: svgShark({ body: '#587894', belly: '#EAF3F8' }),
  oc_whaleshark: svgShark({ body: '#38668C', belly: '#DCEEF7', spots: true }),
  oc_humpback: svgWhale({ body: '#2A547A', belly: '#CBE4F2', dorsal: true }),
  oc_giantsquid: svgOctopus({ body: '#C94452', accent: '#F28A94', squid: true }),
  oc_goldenturtle: svgTurtle({ shell: '#E8A82C', skin: '#F5C852', pattern: '#AD7212', glow: '#FFE066' })
};

// Specialized Fish Archetype Renderers for Unterwasserwelt (30 Fish)
function svgFlowFish({ body, fin, accent = '', spots = '', glow = '' }) {
  return `<svg viewBox="0 0 132 90" width="104" height="72" aria-hidden="true">
    ${glow ? `<ellipse cx="66" cy="45" rx="54" ry="34" fill="${glow}" opacity="0.25"/>` : ''}
    <path d="M36 44 C14 14 4 28 16 44 C4 60 14 74 36 44Z" fill="${fin}" opacity="0.92"/>
    <path d="M46 26 C58 6 82 10 86 28Z" fill="${fin}" opacity="0.88"/>
    <path d="M52 60 C62 78 80 76 82 60Z" fill="${fin}" opacity="0.88"/>
    <ellipse cx="70" cy="45" rx="33" ry="19" fill="${body}"/>
    ${accent ? `<ellipse cx="72" cy="45" rx="18" ry="12" fill="${accent}" opacity="0.82"/>` : ''}
    ${spots ? `<g fill="${spots}"><circle cx="58" cy="40" r="5"/><circle cx="76" cy="46" r="4.5"/><circle cx="66" cy="52" r="3.8"/></g>` : ''}
    <circle cx="92" cy="40" r="2.8" fill="#181C24"/><circle cx="92.8" cy="39.2" r="0.95" fill="#FFF"/>
  </svg>`;
}

function svgAngelFish({ body, fin, stripe = '#242A33', round = false }) {
  return `<svg viewBox="0 0 112 110" width="90" height="88" aria-hidden="true">
    <path d="M30 55 L10 38 L18 55 L10 72 Z" fill="${fin}"/>
    ${round
      ? `<circle cx="62" cy="55" r="34" fill="${body}" stroke="${fin}" stroke-width="5"/>`
      : `<polygon points="30,55 64,8 96,55 64,102" fill="${body}"/>`}
    <path d="M48 30 Q52 55 48 80 M66 22 Q70 55 66 88 M80 34 Q83 55 80 76" stroke="${stripe}" stroke-width="4.5" fill="none" opacity="0.78"/>
    <circle cx="84" cy="50" r="2.8" fill="#161C22"/><circle cx="84.8" cy="49.2" r="0.9" fill="#FFF"/>
  </svg>`;
}

function svgSleekFish({ body, fin, belly = '#EAF4FA', stripe = '', whiskers = false, spots = '' }) {
  return `<svg viewBox="0 0 144 74" width="114" height="58" aria-hidden="true">
    <path d="M26 38 L6 20 L14 38 L6 56 Z" fill="${fin}"/>
    <path d="M56 22 Q74 8 90 22Z" fill="${fin}"/>
    <path d="M62 50 Q74 64 84 50Z" fill="${fin}"/>
    <ellipse cx="76" cy="38" rx="48" ry="15" fill="${body}"/>
    <path d="M38 45 Q76 54 114 44 Q80 48 38 45Z" fill="${belly}" opacity="0.8"/>
    ${stripe ? `<path d="M42 36 Q78 33 114 36" stroke="${stripe}" stroke-width="4.5" stroke-linecap="round" fill="none"/>` : ''}
    ${spots ? `<g fill="${spots}" opacity="0.75"><circle cx="54" cy="34" r="2.2"/><circle cx="68" cy="31" r="2.2"/><circle cx="82" cy="35" r="2.2"/><circle cx="96" cy="32" r="2.2"/></g>` : ''}
    ${whiskers ? `<path d="M120 42 Q132 48 138 56 M120 44 Q130 54 134 62" stroke="${fin}" stroke-width="2.4" stroke-linecap="round" fill="none"/>` : ''}
    <circle cx="110" cy="34" r="2.6" fill="#161C22"/><circle cx="110.8" cy="33.2" r="0.85" fill="#FFF"/>
  </svg>`;
}

function svgFlyingFish() {
  return `<svg viewBox="0 0 140 88" width="112" height="70" aria-hidden="true">
    <path d="M28 46 L8 28 L16 46 L8 64 Z" fill="#2A7AB5"/>
    <path d="M56 38 C36 12 68 4 98 28Z" fill="#7CD4F2" opacity="0.85"/>
    <ellipse cx="74" cy="46" rx="42" ry="13" fill="#3B8FC9"/>
    <path d="M42 52 Q76 60 110 50" stroke="#E8F8FF" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M62 50 C34 72 64 84 96 54Z" fill="#9CE4FA" opacity="0.9"/>
    <circle cx="104" cy="43" r="2.6" fill="#161C24"/><circle cx="104.8" cy="42.2" r="0.85" fill="#FFF"/>
  </svg>`;
}

function svgSunFish() {
  return `<svg viewBox="0 0 116 118" width="94" height="96" aria-hidden="true">
    <path d="M46 28 L38 4 L62 24Z" fill="#6F8C9E"/>
    <path d="M46 90 L38 114 L62 94Z" fill="#6F8C9E"/>
    <ellipse cx="62" cy="59" rx="38" ry="34" fill="#89A8BA"/>
    <ellipse cx="64" cy="64" rx="28" ry="24" fill="#D5E8F2" opacity="0.55"/>
    <path d="M54 58 Q66 52 74 62 Q64 68 54 58Z" fill="#688496"/>
    <circle cx="84" cy="52" r="3" fill="#1A2229"/><circle cx="84.9" cy="51.1" r="1" fill="#FFF"/>
    <ellipse cx="97" cy="60" rx="3.5" ry="5" fill="#5D788A"/>
  </svg>`;
}

function svgAnglerFish() {
  return `<svg viewBox="0 0 128 96" width="102" height="76" aria-hidden="true">
    <path d="M26 52 L8 36 L14 52 L8 68 Z" fill="#3B4263"/>
    <ellipse cx="62" cy="54" rx="34" ry="26" fill="#464E75"/>
    <ellipse cx="60" cy="46" rx="24" ry="14" fill="#5C6694" opacity="0.5"/>
    <!-- Glowing deep-sea lantern! -->
    <path d="M76 30 C86 8 106 8 112 24" stroke="#7E88B8" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    <circle cx="114" cy="28" r="11" fill="#FFE666" opacity="0.35"/>
    <circle cx="114" cy="28" r="5.5" fill="#FFF59E"/>
    <circle cx="82" cy="46" r="3.4" fill="#A6F7FF"/><circle cx="82.6" cy="46" r="1.5" fill="#141824"/>
    <path d="M74 64 Q86 68 95 62" stroke="#1E2236" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M78 65 L80 61 M84 66 L86 62 M90 65 L91 61" stroke="#FFF" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}

function svgOarFish() {
  return `<svg viewBox="0 0 156 76" width="126" height="62" aria-hidden="true">
    <ellipse cx="80" cy="40" rx="64" ry="24" fill="#FF6E6E" opacity="0.16"/>
    <!-- Flowing crimson dorsal crest -->
    <path d="M16 42 C40 24 80 56 124 36" stroke="#E04444" stroke-width="14" stroke-linecap="round" fill="none"/>
    <path d="M14 46 C40 28 80 60 128 40" stroke="#DCE8F2" stroke-width="13" stroke-linecap="round" fill="none"/>
    <path d="M18 46 C44 30 80 58 124 40" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.7"/>
    <!-- Royal red crown plumes -->
    <path d="M126 32 L114 10 M130 31 L126 6 M134 32 L140 12" stroke="#E83F38" stroke-width="3.6" stroke-linecap="round"/>
    <ellipse cx="134" cy="39" rx="12" ry="9" fill="#E8F2FA"/>
    <circle cx="138" cy="37" r="2.6" fill="#18202B"/><circle cx="138.8" cy="36.2" r="0.9" fill="#FFF"/>
  </svg>`;
}

const UNDERWATER_FISH_SVGS = {
  uw_clownfish: svgFish({ body: '#F77424', fin: '#DF4E12', stripe: '#FFFFFF' }),
  uw_goldfish: svgFlowFish({ body: '#FF9824', fin: '#FFC654', accent: '#FFB547' }),
  uw_guppy: svgFlowFish({ body: '#49B8E8', fin: '#FF5E7E', accent: '#FFD23F' }),
  uw_neon: svgSleekFish({ body: '#24B4F2', fin: '#6ED4FF', belly: '#F23D3D', stripe: '#36E2FF' }),
  uw_bluetang: svgFish({ body: '#226FE6', fin: '#FFD23F', stripe: '#182438' }),
  uw_trout: svgSleekFish({ body: '#7CA3A8', fin: '#5B8085', belly: '#EBF4F5', stripe: '#F098A8', spots: '#324B4F' }),
  uw_carp: svgFish({ body: '#C98E4B', fin: '#9E6830', stripe: '#E3B678' }),
  uw_butterflyfish: svgFish({ body: '#FFE047', fin: '#F0B424', stripe: '#262C36' }),
  uw_puffer: svgFish({ body: '#F5CB62', fin: '#D9A43B', stripe: '#A67828', puffer: true }),
  uw_seahorse: svgFish({ body: '#F2AE34', fin: '#FFE084', seahorse: true }),
  uw_herring: svgSleekFish({ body: '#89A8BF', fin: '#61829C', belly: '#F2F8FC', stripe: '#B8D4E8' }),
  uw_angelfish: svgAngelFish({ body: '#E8EEF2', fin: '#9EB2C2', stripe: '#262C36' }),
  uw_betta: svgFlowFish({ body: '#3658D9', fin: '#E83F6F', accent: '#5A84F2' }),
  uw_lionfish: svgFish({ body: '#E0523B', fin: '#FFF0E6', stripe: '#5A1E16', fanFins: true }),
  uw_parrotfish: svgFish({ body: '#28B8A6', fin: '#F2789F', stripe: '#FFD25A' }),
  uw_triggerfish: svgFish({ body: '#3D5A80', fin: '#F7C948', stripe: '#68C4E8' }),
  uw_salmon: svgSleekFish({ body: '#7C94A6', fin: '#5E7587', belly: '#F2B8A2', spots: '#3B4D5C' }),
  uw_pike: svgSleekFish({ body: '#5D8A4E', fin: '#426B36', belly: '#E6F0C8', spots: '#C4D97A' }),
  uw_catfish: svgSleekFish({ body: '#636B73', fin: '#434A52', belly: '#B8C2CC', whiskers: true }),
  uw_moray: svgLizard({ body: '#54A848', accent: '#2F6E2A', snake: true }),
  uw_swordfish: svgFish({ body: '#2F76AD', fin: '#1E527D', sword: true }),
  uw_flyingfish: svgFlyingFish(),
  uw_discus: svgAngelFish({ body: '#22B5C9', fin: '#F27A3B', stripe: '#FFE066', round: true }),
  uw_sunfish: svgSunFish(),
  uw_anglerfish: svgAnglerFish(),
  uw_barracuda: svgSleekFish({ body: '#8CA4B8', fin: '#526B80', belly: '#F2F7FA', stripe: '#3A5066' }),
  uw_whaleshark: svgShark({ body: '#36648C', belly: '#DCF0FA', spots: true }),
  uw_manta: svgRay({ body: '#264563', belly: '#E0F2FA', manta: true }),
  uw_koi: svgFlowFish({ body: '#FFFDF8', fin: '#FFD24D', spots: '#F05A28', glow: '#FFE066' }),
  uw_oarfish: svgOarFish()
};

function svgSnail({ shell = '#F2C14E', spiral = '#B88224', body = '#F5DFB0' }) {
  return `<svg viewBox="0 0 110 82" width="88" height="66" aria-hidden="true">
    <path d="M18 66 Q52 72 94 64 Q100 62 96 56 Q88 50 76 54 L26 56 Q14 58 18 66 Z" fill="${body}"/>
    <path d="M84 54 L94 36 M90 54 L102 42" stroke="${body}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="94" cy="35" r="2.6" fill="#1C1A16"/><circle cx="102" cy="41" r="2.2" fill="#1C1A16"/>
    <circle cx="48" cy="42" r="24" fill="${shell}" stroke="${spiral}" stroke-width="2.5"/>
    <path d="M48 42 m-13 0 a13 13 0 1 1 26 0 a9 9 0 1 1 -18 0 a5 5 0 1 1 10 0" stroke="${spiral}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function svgShrimp({ body = '#E8F2F0', stripe = '#B8D4CE', accent = '#5E8C84' }) {
  return `<svg viewBox="0 0 124 72" width="98" height="58" aria-hidden="true">
    <path d="M102 36 Q116 24 122 14 M104 40 Q118 36 122 30" stroke="${accent}" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M14 40 L4 30 L8 42 L4 52 Z" fill="${stripe}"/>
    <path d="M16 42 Q44 24 88 32 Q102 34 106 42 Q98 48 80 46 Q46 44 16 42 Z" fill="${body}" stroke="${accent}" stroke-width="1.5"/>
    <path d="M36 33 Q40 40 36 45 M54 29 Q58 37 54 45 M72 30 Q76 38 72 45" stroke="${stripe}" stroke-width="5.5" stroke-linecap="round" fill="none"/>
    <path d="M58 46 L52 58 M68 46 L66 58 M78 46 L80 58 M88 46 L94 56" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="96" cy="36" r="2.4" fill="#161C22"/><circle cx="96.7" cy="35.3" r="0.8" fill="#FFF"/>
  </svg>`;
}

function svgAxolotl() {
  return `<svg viewBox="0 0 144 84" width="114" height="66" aria-hidden="true">
    <!-- Feathery pink gills -->
    <g stroke="#E85A8A" stroke-width="3.4" stroke-linecap="round">
      <path d="M84 30 L74 14 M88 34 L76 24 M90 40 L78 36"/>
      <path d="M114 30 L124 14 M110 34 L122 24 M108 40 L120 36"/>
    </g>
    <!-- Tail fin & body -->
    <path d="M10 48 Q30 30 62 42 L62 56 Q30 66 10 48 Z" fill="#FFD1E1" opacity="0.9"/>
    <ellipse cx="64" cy="48" rx="34" ry="14" fill="#FFC0D6"/>
    <path d="M46 56 L40 68 M54 58 L52 70 M76 58 L74 70 M84 56 L90 68" stroke="#F49AB8" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Cute smiling head -->
    <ellipse cx="100" cy="44" rx="18" ry="15" fill="#FFC8DC"/>
    <circle cx="94" cy="41" r="2.7" fill="#1E1820"/><circle cx="107" cy="41" r="2.7" fill="#1E1820"/>
    <circle cx="94.8" cy="40.2" r="0.9" fill="#FFF"/><circle cx="107.8" cy="40.2" r="0.9" fill="#FFF"/>
    <path d="M95 49 Q101 54 107 49" stroke="#C94E78" stroke-width="2.2" stroke-linecap="round" fill="none"/>
  </svg>`;
}

const AQUARIUM_FISH_SVGS = {
  // Häufig (11)
  aq_platy: svgFish({ body: '#FF7034', fin: '#FF9E44', stripe: '#E03E1A' }),
  aq_molly: svgFlowFish({ body: '#232730', fin: '#3B4252', accent: '#14171F' }),
  aq_swordtail: svgFish({ body: '#F25C2A', fin: '#FF9C4A', sword: true }),
  aq_zebradanio: svgSleekFish({ body: '#C8DCE8', fin: '#92B4CC', belly: '#F2F7FA', stripe: '#264A7A' }),
  aq_corydoras: svgSleekFish({ body: '#C4B39A', fin: '#8F7E66', belly: '#EFE5D6', spots: '#4A3F32', whiskers: true }),
  aq_redneon: svgSleekFish({ body: '#1FB8F2', fin: '#76DCFF', belly: '#F22E38', stripe: '#38E8FF' }),
  aq_harlequin: svgFish({ body: '#F09A6A', fin: '#D96B3B', stripe: '#242A36' }),
  aq_whitecloud: svgSleekFish({ body: '#9CB28C', fin: '#E84D42', belly: '#E8F0DC', stripe: '#F5D05A' }),
  aq_tigerbarb: svgFish({ body: '#F5B841', fin: '#E85D3B', stripe: '#1E222B' }),
  aq_applesnail: svgSnail({ shell: '#F4C64E', spiral: '#B88424', body: '#F7E3B5' }),
  aq_amanoshrimp: svgShrimp({ body: '#DDECE8', stripe: '#9EC2BA', accent: '#5A857C' }),

  // Ungewöhnlich (9)
  aq_gourami: svgFlowFish({ body: '#66B5E8', fin: '#8CD0F8', accent: '#4894CC', spots: '#265A85' }),
  aq_pleco: svgSleekFish({ body: '#524438', fin: '#382E26', belly: '#8C7A68', spots: '#C4B094', whiskers: true }),
  aq_clownloach: svgFish({ body: '#FF9829', fin: '#E8452A', stripe: '#1B1E24' }),
  aq_siamesealgae: svgSleekFish({ body: '#C8D1C4', fin: '#9BA896', belly: '#EDF2EB', stripe: '#2A302B' }),
  aq_ram: svgFlowFish({ body: '#F5C444', fin: '#4BC8E8', accent: '#E8628A', spots: '#28A6D6' }),
  aq_congotetra: svgFlowFish({ body: '#7CB8D9', fin: '#F5B952', accent: '#F07A54' }),
  aq_glowlight: svgSleekFish({ body: '#B8C4CC', fin: '#DCE6EC', belly: '#EBF2F5', stripe: '#FF6A1A' }),
  aq_hatchetfish: svgAngelFish({ body: '#DCE8F0', fin: '#A2BACB', stripe: '#5E7A8F' }),
  aq_redtail: svgSleekFish({ body: '#242830', fin: '#F03A32', belly: '#363C47', stripe: '#171A20' }),

  // Selten (6)
  aq_malawi: svgFish({ body: '#2E7CE8', fin: '#FFD43B', stripe: '#184A9E' }),
  aq_kribensis: svgFlowFish({ body: '#B89E7A', fin: '#F2C94C', accent: '#D63E7A' }),
  aq_peapuffer: svgFish({ body: '#E5D352', fin: '#C4B038', stripe: '#5E6830', puffer: true }),
  aq_axolotl: svgAxolotl(),
  aq_elephantnose: svgSleekFish({ body: '#4A4656', fin: '#2E2B38', belly: '#757085', stripe: '#DCD6E8', whiskers: true }),
  aq_crystalshrimp: svgShrimp({ body: '#FFFFFF', stripe: '#E83B38', accent: '#C42826' }),

  // Sehr selten (4)
  aq_arowana: svgFlowFish({ body: '#E84A2C', fin: '#FFAE38', accent: '#FF7838', glow: '#FFB84D' }),
  aq_royaldiscus: svgAngelFish({ body: '#249AD6', fin: '#E85A34', stripe: '#FFD952', round: true }),
  aq_halfmoon: svgFlowFish({ body: '#3B66E8', fin: '#FF4582', accent: '#75A2FF', glow: '#FF8AB5' }),
  aq_zebrapleco: svgSleekFish({ body: '#F7FAFC', fin: '#DCE4EC', belly: '#FFFFFF', stripe: '#161A22', whiskers: true })
};

export const ALL_ANIMAL_SVGS = {
  ...SAVANNA_SVGS,
  ...EXTRA_ANIMAL_SVGS,
  ...UNDERWATER_FISH_SVGS,
  ...AQUARIUM_FISH_SVGS
};
