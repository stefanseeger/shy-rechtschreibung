/**
 * 17 handcrafted storybook-style SVG illustrations for the Shy Safari savanna.
 * All animals face RIGHT by default so horizontal mirroring (.facing-left) works naturally.
 */

export const ANIMAL_SVGS = {
  // ---------------------------------------------------------------------------
  // COMMON ANIMALS (Häufig)
  // ---------------------------------------------------------------------------

  meerkat: `
    <svg viewBox="0 0 80 96" width="62" height="74" aria-hidden="true">
      <!-- Tail -->
      <path d="M26 78 Q12 80 8 68" stroke="#9C7A52" stroke-width="5" stroke-linecap="round" fill="none"/>
      <circle cx="8" cy="67" r="3" fill="#4A3520"/>
      <!-- Upright body -->
      <ellipse cx="40" cy="62" rx="14" ry="24" fill="#C9A270"/>
      <ellipse cx="44" cy="64" rx="8" ry="18" fill="#E8CFA8"/>
      <!-- Back stripes -->
      <path d="M28 54 Q34 53 38 55 M27 61 Q34 60 38 62 M28 68 Q34 67 37 69" stroke="#8C663D" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <!-- Paws tucked -->
      <path d="M47 52 Q54 55 52 60" stroke="#A67F52" stroke-width="4" stroke-linecap="round" fill="none"/>
      <!-- Feet -->
      <ellipse cx="36" cy="86" rx="7" ry="4" fill="#8C663D"/>
      <ellipse cx="46" cy="86" rx="7" ry="4" fill="#A67F52"/>
      <!-- Head -->
      <circle cx="42" cy="32" r="13" fill="#D4B07D"/>
      <ellipse cx="50" cy="35" rx="7" ry="5" fill="#EAD4B2"/>
      <!-- Ear -->
      <circle cx="32" cy="27" r="4" fill="#593F27"/>
      <!-- Cute dark eye patch & bright eye -->
      <ellipse cx="46" cy="31" rx="4.5" ry="3.8" fill="#523922"/>
      <circle cx="47" cy="30.5" r="2.1" fill="#1F160E"/>
      <circle cx="47.8" cy="29.7" r="0.8" fill="#FFFFFF"/>
      <!-- Nose -->
      <ellipse cx="55.5" cy="34" rx="2.6" ry="1.9" fill="#3B2818"/>
    </svg>
  `,

  gazelle: `
    <svg viewBox="0 0 120 105" width="96" height="84" aria-hidden="true">
      <!-- Tail -->
      <path d="M24 54 Q16 62 18 70" stroke="#3B2818" stroke-width="3" stroke-linecap="round" fill="none"/>
      <!-- Far legs -->
      <path d="M34 66 L30 98 M76 66 L80 98" stroke="#A87643" stroke-width="4.2" stroke-linecap="round"/>
      <!-- Near legs -->
      <path d="M40 66 L38 99 M70 66 L73 99" stroke="#C9945A" stroke-width="4.8" stroke-linecap="round"/>
      <!-- Hooves -->
      <path d="M29 98 L32 98 M37 99 L40 99 M72 99 L75 99 M79 98 L82 98" stroke="#3B2818" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Graceful body -->
      <ellipse cx="54" cy="56" rx="28" ry="14" fill="#D59E62"/>
      <!-- White belly & dark flank stripe -->
      <path d="M32 63 Q54 71 75 62 Q55 64 32 63Z" fill="#FFF7E6"/>
      <path d="M31 60 Q54 65 74 58" stroke="#4F351E" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <!-- Slender neck -->
      <path d="M72 52 Q82 38 86 27" stroke="#D59E62" stroke-width="11" stroke-linecap="round" fill="none"/>
      <!-- Horns -->
      <path d="M84 22 Q79 9 87 5" stroke="#4D3723" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M89 21 Q86 10 94 7" stroke="#5E452E" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <!-- Ear -->
      <ellipse cx="81" cy="24" rx="6" ry="3" transform="rotate(-28 81 24)" fill="#C38A4F"/>
      <!-- Head -->
      <ellipse cx="93" cy="28" rx="11" ry="7" fill="#DCA56A"/>
      <ellipse cx="99" cy="30" rx="5" ry="4" fill="#FFF3DC"/>
      <!-- Eye & nose -->
      <circle cx="93" cy="26.5" r="2.2" fill="#23160C"/>
      <circle cx="93.8" cy="25.8" r="0.8" fill="#FFFFFF"/>
      <circle cx="103.5" cy="29.5" r="2" fill="#3B2818"/>
    </svg>
  `,

  zebra: `
    <svg viewBox="0 0 130 105" width="108" height="88" aria-hidden="true">
      <!-- Tail -->
      <path d="M22 52 Q12 62 15 74" stroke="#F4F0E8" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <ellipse cx="15" cy="76" rx="4" ry="6" fill="#2E2620"/>
      <!-- Far legs -->
      <path d="M36 65 L33 98 M82 65 L86 98" stroke="#DED8CE" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Near legs -->
      <path d="M43 65 L41 99 M75 65 L78 99" stroke="#F8F5EE" stroke-width="7" stroke-linecap="round"/>
      <!-- Leg stripes & hooves -->
      <path d="M39 76 H44 M38 84 H44 M74 76 H80 M75 84 H81" stroke="#2E2620" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M31 98 H36 M39 99 H44 M76 99 H81 M84 98 H89" stroke="#2E2620" stroke-width="4" stroke-linecap="round"/>
      <!-- Upright striped mane -->
      <path d="M68 41 Q76 26 87 19 L91 25 Q83 34 78 44Z" fill="#2E2620"/>
      <!-- Body -->
      <ellipse cx="58" cy="54" rx="34" ry="18" fill="#F8F5EE"/>
      <!-- Neck -->
      <path d="M76 48 L92 26" stroke="#F8F5EE" stroke-width="16" stroke-linecap="round"/>
      <!-- Zebra Stripes -->
      <g stroke="#2E2620" stroke-width="3.4" stroke-linecap="round" fill="none">
        <path d="M33 43 Q37 54 34 65"/>
        <path d="M43 38 Q46 53 43 69"/>
        <path d="M53 37 Q56 54 53 70"/>
        <path d="M63 38 Q66 53 63 69"/>
        <path d="M73 41 Q74 52 72 64"/>
        <path d="M78 36 L86 42"/>
        <path d="M83 29 L91 34"/>
      </g>
      <!-- Ear -->
      <ellipse cx="89" cy="18" rx="4" ry="7" transform="rotate(-18 89 18)" fill="#F8F5EE" stroke="#2E2620" stroke-width="1.8"/>
      <!-- Head -->
      <ellipse cx="101" cy="29" rx="14" ry="8.5" transform="rotate(14 101 29)" fill="#F8F5EE"/>
      <ellipse cx="111" cy="33" rx="6.5" ry="6" fill="#3D342D"/>
      <!-- Eye -->
      <circle cx="98" cy="26" r="2.3" fill="#1F1812"/>
      <circle cx="98.8" cy="25.2" r="0.8" fill="#FFFFFF"/>
    </svg>
  `,

  warthog: `
    <svg viewBox="0 0 110 82" width="88" height="66" aria-hidden="true">
      <!-- Upright tufted tail -->
      <path d="M22 44 Q14 30 16 17" stroke="#8C6446" stroke-width="3" stroke-linecap="round" fill="none"/>
      <ellipse cx="16" cy="15" rx="3.5" ry="5" fill="#462F1F"/>
      <!-- Legs -->
      <path d="M32 56 L30 75 M41 56 L40 76 M66 56 L67 76 M74 56 L77 75" stroke="#7A563B" stroke-width="5.5" stroke-linecap="round"/>
      <!-- Spiky mane -->
      <path d="M36 33 L42 26 L48 31 L55 24 L62 30 L70 25 L75 34Z" fill="#4E3524"/>
      <!-- Sturdy body -->
      <ellipse cx="52" cy="46" rx="28" ry="16" fill="#9E7353"/>
      <ellipse cx="52" cy="52" rx="22" ry="8" fill="#B58A68" opacity="0.5"/>
      <!-- Head -->
      <ellipse cx="82" cy="42" rx="16" ry="13" fill="#9E7353"/>
      <!-- Flat snout -->
      <ellipse cx="97" cy="45" rx="7" ry="8" fill="#B68A6B"/>
      <circle cx="99" cy="43" r="1.4" fill="#4B3120"/>
      <circle cx="99" cy="47" r="1.4" fill="#4B3120"/>
      <!-- Curved tusks -->
      <path d="M90 50 Q98 51 101 40" stroke="#FFF6E2" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M87 51 Q93 53 96 46" stroke="#F0E3C7" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <!-- Ears -->
      <ellipse cx="76" cy="30" rx="4" ry="6" transform="rotate(-15 76 30)" fill="#855E42"/>
      <!-- Eye -->
      <circle cx="85" cy="38" r="2.2" fill="#23160C"/>
      <circle cx="85.7" cy="37.3" r="0.8" fill="#FFFFFF"/>
    </svg>
  `,

  ostrich: `
    <svg viewBox="0 0 110 128" width="90" height="106" aria-hidden="true">
      <!-- Long legs -->
      <path d="M46 78 L42 121 L49 122" stroke="#D9A88F" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M58 78 L63 121 L70 122" stroke="#E5B79E" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Fluffy white tail feathers -->
      <ellipse cx="22" cy="64" rx="14" ry="10" fill="#F8F4EA"/>
      <circle cx="16" cy="58" r="7" fill="#F8F4EA"/>
      <!-- Plump feathered body -->
      <ellipse cx="49" cy="66" rx="26" ry="18" fill="#352E2A"/>
      <path d="M32 66 Q48 76 66 68" stroke="#534942" stroke-width="3" stroke-linecap="round" fill="none"/>
      <ellipse cx="44" cy="70" rx="14" ry="6" fill="#ECE6DA" opacity="0.85"/>
      <!-- Long slender neck -->
      <path d="M68 62 Q78 44 77 20" stroke="#E5B79E" stroke-width="7.5" stroke-linecap="round" fill="none"/>
      <!-- Fluffy neck ruff -->
      <ellipse cx="69" cy="60" rx="7" ry="4.5" fill="#F8F4EA"/>
      <!-- Head -->
      <ellipse cx="80" cy="18" rx="9" ry="7" fill="#E5B79E"/>
      <!-- Beak -->
      <path d="M88 16 L99 19 L88 22Z" fill="#E69A3C"/>
      <!-- Big friendly eye -->
      <circle cx="82" cy="16.5" r="2.4" fill="#1F160E"/>
      <circle cx="82.8" cy="15.8" r="0.9" fill="#FFFFFF"/>
    </svg>
  `,

  flamingo: `
    <svg viewBox="0 0 96 122" width="78" height="98" aria-hidden="true">
      <!-- Graceful water legs (one bent) -->
      <path d="M46 72 L46 116 L54 117" stroke="#E7838B" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M52 72 L60 92 L47 95" stroke="#F1989F" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Soft water ripple -->
      <ellipse cx="48" cy="116" rx="18" ry="3.5" fill="#C4E8EC" opacity="0.7"/>
      <!-- Pink body -->
      <ellipse cx="47" cy="62" rx="22" ry="14" fill="#F5858E"/>
      <path d="M30 62 Q46 53 63 63" stroke="#FFAEB4" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.65"/>
      <!-- Tail -->
      <path d="M26 60 L15 68 L28 69Z" fill="#E86E79"/>
      <!-- S-curved neck -->
      <path d="M64 58 C78 52 72 34 65 24 C61 18 67 13 74 17" stroke="#F5858E" stroke-width="6.5" stroke-linecap="round" fill="none"/>
      <!-- Head -->
      <circle cx="74" cy="18" r="7" fill="#F89AA2"/>
      <!-- Downcurved black-tipped beak -->
      <path d="M80 17 Q88 18 89 26 L83 25 Q83 21 78 21Z" fill="#FFE0DC"/>
      <path d="M86 21 Q89 23 89 26 L84 25Z" fill="#2E2620"/>
      <!-- Eye -->
      <circle cx="75.5" cy="16.5" r="1.9" fill="#23160C"/>
      <circle cx="76.1" cy="15.9" r="0.7" fill="#FFFFFF"/>
    </svg>
  `,

  baboon: `
    <svg viewBox="0 0 112 90" width="88" height="72" aria-hidden="true">
      <!-- Curved tail -->
      <path d="M24 52 Q12 34 19 23 Q26 16 28 28" stroke="#8C734B" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <!-- Legs & arms -->
      <path d="M34 59 L31 82 M42 60 L41 82 M67 56 L68 82 M75 56 L78 82" stroke="#7A633E" stroke-width="6" stroke-linecap="round"/>
      <!-- Body -->
      <ellipse cx="52" cy="52" rx="25" ry="14" fill="#997E52"/>
      <!-- Fluffy shoulder mantle -->
      <ellipse cx="69" cy="44" rx="16" ry="14" fill="#B09364"/>
      <!-- Head & dog-like snout -->
      <circle cx="82" cy="36" r="11" fill="#A68A5B"/>
      <ellipse cx="93" cy="40" rx="9" ry="5.5" fill="#6F5841"/>
      <!-- Ear -->
      <circle cx="76" cy="29" r="3.8" fill="#7D6445"/>
      <!-- Eye & nose -->
      <circle cx="85" cy="34.5" r="2.1" fill="#23160C"/>
      <circle cx="85.6" cy="33.8" r="0.7" fill="#FFFFFF"/>
      <circle cx="101" cy="39.5" r="2" fill="#322319"/>
    </svg>
  `,

  wildebeest: `
    <svg viewBox="0 0 132 104" width="106" height="84" aria-hidden="true">
      <!-- Tail -->
      <path d="M22 50 Q12 62 15 74" stroke="#4D423A" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <ellipse cx="15" cy="76" rx="4" ry="6" fill="#2C2520"/>
      <!-- Legs -->
      <path d="M35 64 L32 96 M43 64 L42 97 M76 62 L78 97 M84 62 L88 96" stroke="#5B4E44" stroke-width="6" stroke-linecap="round"/>
      <!-- Sloping sturdy body -->
      <path d="M24 52 Q36 34 74 32 Q94 34 96 54 Q90 68 62 67 Q28 68 24 52Z" fill="#76685C"/>
      <!-- Vertical subtle flank stripes -->
      <path d="M46 42 L45 58 M56 40 L55 59 M66 39 L65 58" stroke="#574B41" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
      <!-- Shaggy dark mane & beard -->
      <path d="M68 32 Q78 24 90 27 L86 38 Z" fill="#362E28"/>
      <path d="M84 54 Q88 66 96 66 Q94 56 96 50Z" fill="#362E28"/>
      <!-- Head -->
      <ellipse cx="101" cy="43" rx="14" ry="11" transform="rotate(24 101 43)" fill="#5C5046"/>
      <!-- Curved horns -->
      <path d="M93 33 Q88 21 98 18" stroke="#362E28" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M101 32 Q103 21 112 20" stroke="#473D35" stroke-width="3.8" stroke-linecap="round" fill="none"/>
      <!-- Eye -->
      <circle cx="101" cy="40" r="2.2" fill="#1A1511"/>
      <circle cx="101.7" cy="39.3" r="0.8" fill="#FFFFFF"/>
    </svg>
  `,

  // ---------------------------------------------------------------------------
  // UNCOMMON ANIMALS (Ungewöhnlich)
  // ---------------------------------------------------------------------------

  giraffe: `
    <svg viewBox="0 0 130 170" width="108" height="142" aria-hidden="true">
      <!-- Tail -->
      <path d="M24 102 Q15 114 17 126" stroke="#E4B254" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <ellipse cx="17" cy="128" rx="3.5" ry="5.5" fill="#5A3718"/>
      <!-- Tall slender legs -->
      <path d="M36 114 L32 164 M44 114 L42 165 M70 110 L72 165 M78 110 L82 164" stroke="#E8B85C" stroke-width="5.8" stroke-linecap="round"/>
      <path d="M30 164 H35 M40 165 H45 M70 165 H75 M80 164 H85" stroke="#4D3016" stroke-width="4" stroke-linecap="round"/>
      <!-- Body -->
      <ellipse cx="55" cy="104" rx="30" ry="17" transform="rotate(-8 55 104)" fill="#F0C164"/>
      <!-- Long graceful neck -->
      <path d="M72 95 L93 26" stroke="#F0C164" stroke-width="14" stroke-linecap="round"/>
      <!-- Short brown mane -->
      <path d="M67 88 L86 24" stroke="#8F5524" stroke-width="3" stroke-dasharray="4 4" stroke-linecap="round"/>
      <!-- Warm chestnut giraffe spots -->
      <g fill="#9E5E27" opacity="0.86">
        <ellipse cx="42" cy="102" rx="6" ry="5"/>
        <ellipse cx="56" cy="98" rx="7" ry="5.5"/>
        <ellipse cx="67" cy="106" rx="5.5" ry="4.5"/>
        <ellipse cx="50" cy="112" rx="5" ry="4"/>
        <ellipse cx="77" cy="82" rx="4.5" ry="4"/>
        <ellipse cx="82" cy="66" rx="4.5" ry="4"/>
        <ellipse cx="86" cy="50" rx="4" ry="3.5"/>
        <ellipse cx="90" cy="36" rx="3.5" ry="3"/>
      </g>
      <!-- Ossicones (cute horns) & ear -->
      <path d="M90 19 L88 10 M96 19 L97 10" stroke="#9E5E27" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="88" cy="9.5" r="2.4" fill="#5A3718"/>
      <circle cx="97" cy="9.5" r="2.4" fill="#5A3718"/>
      <ellipse cx="84" cy="22" rx="5.5" ry="3" transform="rotate(-24 84 22)" fill="#E3B052"/>
      <!-- Head -->
      <ellipse cx="101" cy="26" rx="13" ry="7.5" transform="rotate(12 101 26)" fill="#F0C164"/>
      <ellipse cx="110" cy="28.5" rx="5.5" ry="4.5" fill="#F8DA94"/>
      <!-- Friendly eye -->
      <circle cx="98" cy="23.5" r="2.3" fill="#23160C"/>
      <circle cx="98.8" cy="22.8" r="0.8" fill="#FFFFFF"/>
    </svg>
  `,

  hippo: `
    <svg viewBox="0 0 136 92" width="114" height="78" aria-hidden="true">
      <!-- Short legs -->
      <rect x="28" y="60" width="14" height="24" rx="6" fill="#81707B"/>
      <rect x="44" y="62" width="14" height="23" rx="6" fill="#92808C"/>
      <rect x="74" y="60" width="14" height="24" rx="6" fill="#81707B"/>
      <rect x="86" y="62" width="14" height="23" rx="6" fill="#92808C"/>
      <!-- Plump body -->
      <ellipse cx="60" cy="48" rx="40" ry="25" fill="#9A8894"/>
      <ellipse cx="58" cy="56" rx="30" ry="13" fill="#B2A0AC" opacity="0.45"/>
      <!-- Tiny tail -->
      <path d="M20 48 Q13 52 15 58" stroke="#7A6975" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <!-- Cute round ears -->
      <circle cx="92" cy="27" r="5" fill="#8C7A86"/>
      <circle cx="92" cy="27" r="2.5" fill="#C49CA8"/>
      <circle cx="103" cy="27" r="5" fill="#9A8894"/>
      <!-- Big friendly head & snout -->
      <circle cx="98" cy="42" r="18" fill="#9A8894"/>
      <ellipse cx="114" cy="49" rx="16" ry="13" fill="#AD9BA7"/>
      <!-- Nostrils & smile -->
      <ellipse cx="116" cy="44" rx="2.5" ry="1.8" fill="#5D4D58"/>
      <ellipse cx="123" cy="44" rx="2.5" ry="1.8" fill="#5D4D58"/>
      <path d="M106 55 Q116 60 125 55" stroke="#665661" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <!-- Eye -->
      <circle cx="101" cy="36.5" r="2.4" fill="#211920"/>
      <circle cx="101.8" cy="35.8" r="0.85" fill="#FFFFFF"/>
    </svg>
  `,

  rhino: `
    <svg viewBox="0 0 144 96" width="122" height="82" aria-hidden="true">
      <!-- Tail -->
      <path d="M20 52 Q12 60 15 69" stroke="#7D7B78" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <!-- Sturdy legs -->
      <rect x="28" y="60" width="14" height="28" rx="5" fill="#7D7A76"/>
      <rect x="44" y="62" width="14" height="27" rx="5" fill="#918E89"/>
      <rect x="76" y="60" width="14" height="28" rx="5" fill="#7D7A76"/>
      <rect x="90" y="62" width="14" height="27" rx="5" fill="#918E89"/>
      <!-- Armored body -->
      <ellipse cx="62" cy="49" rx="42" ry="24" fill="#96938E"/>
      <!-- Armor fold lines -->
      <path d="M44 30 Q49 48 45 68 M81 29 Q86 48 82 68" stroke="#7A7772" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <!-- Ears -->
      <ellipse cx="97" cy="27" rx="4.5" ry="7" transform="rotate(-18 97 27)" fill="#85827D"/>
      <ellipse cx="105" cy="27" rx="4.5" ry="7" transform="rotate(8 105 27)" fill="#96938E"/>
      <!-- Head -->
      <path d="M92 38 Q112 31 126 42 Q132 54 120 62 Q102 64 90 54Z" fill="#96938E"/>
      <!-- Iconic two horns -->
      <path d="M122 42 Q133 34 137 19 Q132 38 128 48Z" fill="#E8DFD1"/>
      <path d="M113 38 Q118 33 120 27 Q118 36 116 41Z" fill="#DDD3C4"/>
      <!-- Gentle eye -->
      <circle cx="108" cy="44" r="2.3" fill="#23201E"/>
      <circle cx="108.7" cy="43.3" r="0.8" fill="#FFFFFF"/>
    </svg>
  `,

  cheetah: `
    <svg viewBox="0 0 134 92" width="108" height="74" aria-hidden="true">
      <!-- Long spotted tail -->
      <path d="M24 50 Q8 54 6 42 Q4 34 11 32" stroke="#EAB854" stroke-width="5" stroke-linecap="round" fill="none"/>
      <circle cx="10" cy="33" r="2.6" fill="#3B2818"/>
      <!-- Sleek legs -->
      <path d="M34 56 L29 85 M44 56 L42 86 M78 55 L82 86 M86 55 L92 85" stroke="#E0AC48" stroke-width="5.2" stroke-linecap="round"/>
      <!-- Slender body -->
      <ellipse cx="59" cy="48" rx="34" ry="14" fill="#F1C05E"/>
      <ellipse cx="59" cy="54" rx="25" ry="6" fill="#FCE5A8"/>
      <!-- Neck & small agile head -->
      <path d="M84 44 Q94 35 101 28" stroke="#F1C05E" stroke-width="11" stroke-linecap="round" fill="none"/>
      <circle cx="106" cy="28" r="10.5" fill="#F1C05E"/>
      <ellipse cx="114" cy="31" rx="5.5" ry="4.5" fill="#FCE5A8"/>
      <!-- Round ear -->
      <circle cx="100" cy="19" r="3.6" fill="#D9A340"/>
      <!-- Spots -->
      <g fill="#3E2A17">
        <circle cx="38" cy="45" r="2.2"/>
        <circle cx="48" cy="42" r="2.3"/>
        <circle cx="57" cy="47" r="2.1"/>
        <circle cx="67" cy="42" r="2.3"/>
        <circle cx="76" cy="46" r="2.1"/>
        <circle cx="44" cy="51" r="2"/>
        <circle cx="62" cy="52" r="1.9"/>
        <circle cx="88" cy="39" r="1.8"/>
      </g>
      <!-- Signature cheetah tear mark & eye -->
      <circle cx="109" cy="26.5" r="2.1" fill="#23160C"/>
      <circle cx="109.7" cy="25.9" r="0.75" fill="#FFFFFF"/>
      <path d="M110 28.5 Q111 32 114 34" stroke="#3B2818" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <circle cx="118.5" cy="30.5" r="1.8" fill="#3B2818"/>
    </svg>
  `,

  crocodile: `
    <svg viewBox="0 0 148 56" width="124" height="48" aria-hidden="true">
      <!-- Water shimmer beneath -->
      <ellipse cx="76" cy="47" rx="64" ry="6" fill="#A9DCE0" opacity="0.55"/>
      <!-- Tail -->
      <path d="M6 38 Q26 28 46 32 L46 44 Q24 44 6 38Z" fill="#5D8040"/>
      <!-- Body -->
      <ellipse cx="70" cy="36" rx="34" ry="12" fill="#688D48"/>
      <ellipse cx="72" cy="42" rx="28" ry="6" fill="#A9BD7C"/>
      <!-- Short legs -->
      <path d="M52 42 L48 50 L54 50 M88 42 L91 50 L97 50" stroke="#537338" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Cute dorsal ridges -->
      <path d="M26 32 L31 27 L36 31 L42 25 L49 29 L56 23 L64 27 L72 22 L80 26 L88 24 L94 28" stroke="#47662E" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Long friendly snout -->
      <path d="M96 29 Q118 27 139 32 Q143 38 136 42 Q115 44 95 42Z" fill="#688D48"/>
      <!-- Smiling teeth -->
      <path d="M108 40 L111 43 L114 40 M120 40 L123 43 L126 40" stroke="#FFFDF5" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M104 39 Q121 42 137 38" stroke="#3E5927" stroke-width="1.8" fill="none"/>
      <!-- Raised eye bump -->
      <circle cx="104" cy="26" r="5" fill="#688D48"/>
      <circle cx="105" cy="25.5" r="2.3" fill="#1F2B14"/>
      <circle cx="105.7" cy="24.8" r="0.8" fill="#FFFFFF"/>
    </svg>
  `,

  porcupine: `
    <svg viewBox="0 0 104 76" width="84" height="62" aria-hidden="true">
      <!-- Banded fan of quills -->
      <g stroke-linecap="round">
        <line x1="48" y1="44" x2="10" y2="26" stroke="#362A22" stroke-width="4"/>
        <line x1="48" y1="44" x2="16" y2="16" stroke="#F8F3E8" stroke-width="3.2"/>
        <line x1="50" y1="42" x2="26" y2="10" stroke="#362A22" stroke-width="4"/>
        <line x1="52" y1="40" x2="38" y2="8" stroke="#F8F3E8" stroke-width="3.2"/>
        <line x1="55" y1="40" x2="50" y2="9" stroke="#362A22" stroke-width="4"/>
        <line x1="56" y1="42" x2="62" y2="13" stroke="#F8F3E8" stroke-width="3"/>
        <line x1="44" y1="48" x2="8" y2="38" stroke="#F8F3E8" stroke-width="3.2"/>
        <line x1="44" y1="52" x2="10" y2="50" stroke="#362A22" stroke-width="3.8"/>
      </g>
      <!-- Little feet -->
      <ellipse cx="46" cy="67" rx="7" ry="4" fill="#4E3A2D"/>
      <ellipse cx="68" cy="67" rx="7" ry="4" fill="#4E3A2D"/>
      <!-- Cozy brown body -->
      <ellipse cx="56" cy="52" rx="22" ry="15" fill="#6B5140"/>
      <!-- Head & cute snout -->
      <ellipse cx="81" cy="50" rx="13" ry="10.5" fill="#7D604C"/>
      <circle cx="76" cy="42" r="4" fill="#5D4536"/>
      <!-- Eye & button nose -->
      <circle cx="83" cy="47.5" r="2.2" fill="#1E140E"/>
      <circle cx="83.7" cy="46.8" r="0.8" fill="#FFFFFF"/>
      <circle cx="94" cy="50" r="2.6" fill="#2A1D15"/>
    </svg>
  `,

  // ---------------------------------------------------------------------------
  // RARE ANIMALS (Selten — Majestätische Savannen-Highlights!)
  // ---------------------------------------------------------------------------

  lion: `
    <svg viewBox="0 0 144 108" width="122" height="92" aria-hidden="true">
      <!-- Tufted tail -->
      <path d="M22 56 Q10 62 12 74 Q15 80 20 77" stroke="#DDA34B" stroke-width="4.2" stroke-linecap="round" fill="none"/>
      <ellipse cx="21" cy="77" rx="5.5" ry="4" fill="#7D4319"/>
      <!-- Strong paws & legs -->
      <path d="M35 64 L32 98 M45 64 L44 99 M76 64 L78 99 M86 64 L90 98" stroke="#DDA34B" stroke-width="8.5" stroke-linecap="round"/>
      <ellipse cx="34" cy="99" rx="6" ry="3.8" fill="#C78C38"/>
      <ellipse cx="46" cy="100" rx="6" ry="3.8" fill="#DDA34B"/>
      <ellipse cx="80" cy="100" rx="6" ry="3.8" fill="#DDA34B"/>
      <ellipse cx="92" cy="99" rx="6" ry="3.8" fill="#C78C38"/>
      <!-- Warm golden body -->
      <ellipse cx="60" cy="56" rx="35" ry="19" fill="#E6AE54"/>
      <ellipse cx="58" cy="64" rx="25" ry="9" fill="#F5D08A" opacity="0.65"/>
      <!-- Majestic layered mane -->
      <circle cx="98" cy="44" r="24" fill="#9A531E"/>
      <path d="M98 18 L104 24 L112 20 L114 28 L122 30 L120 38 L125 45 L119 52 L121 60 L112 62 L106 69 L98 66 L90 69 L85 62 L76 59 L78 50 L73 43 L79 36 L77 28 L86 26 L90 19Z" fill="#A95C22"/>
      <!-- Round ears peeking from mane -->
      <circle cx="86" cy="27" r="5" fill="#E6AE54"/>
      <circle cx="110" cy="27" r="5" fill="#E6AE54"/>
      <!-- Noble lion face -->
      <circle cx="101" cy="44" r="14.5" fill="#EDB961"/>
      <ellipse cx="107" cy="49" rx="8" ry="6" fill="#FCE2A6"/>
      <!-- Nose & calm smile -->
      <path d="M104 45 L111 45 L107.5 49.5Z" fill="#633214"/>
      <path d="M104 52 Q107.5 54.5 111 52" stroke="#633214" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <!-- Warm eyes -->
      <circle cx="99" cy="41" r="2.2" fill="#26170A"/>
      <circle cx="99.7" cy="40.3" r="0.8" fill="#FFFFFF"/>
      <circle cx="110" cy="41" r="2.2" fill="#26170A"/>
      <circle cx="110.7" cy="40.3" r="0.8" fill="#FFFFFF"/>
    </svg>
  `,

  leopard: `
    <svg viewBox="0 0 140 94" width="116" height="78" aria-hidden="true">
      <!-- Graceful curved spotted tail -->
      <path d="M24 50 Q8 54 7 40 Q7 29 18 28" stroke="#E4A843" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <circle cx="15" cy="29" r="2.5" fill="#4A2D13"/>
      <!-- Legs -->
      <path d="M35 58 L31 87 M45 58 L44 88 M79 56 L82 88 M88 56 L94 87" stroke="#D89A36" stroke-width="6.8" stroke-linecap="round"/>
      <!-- Muscular graceful body -->
      <ellipse cx="61" cy="49" rx="35" ry="16" fill="#EBB14B"/>
      <ellipse cx="60" cy="56" rx="26" ry="7" fill="#FBE1A2"/>
      <!-- Rosettes -->
      <g fill="none" stroke="#4D2F14" stroke-width="2.1">
        <circle cx="40" cy="46" r="3.4"/>
        <circle cx="52" cy="42" r="3.6"/>
        <circle cx="64" cy="47" r="3.4"/>
        <circle cx="75" cy="43" r="3.5"/>
        <circle cx="49" cy="53" r="3"/>
        <circle cx="70" cy="54" r="3"/>
      </g>
      <!-- Head -->
      <circle cx="104" cy="36" r="13" fill="#EBB14B"/>
      <circle cx="96" cy="25" r="4.2" fill="#D49533"/>
      <circle cx="110" cy="25" r="4.2" fill="#EBB14B"/>
      <ellipse cx="113" cy="40" rx="7" ry="5.5" fill="#FCE5B0"/>
      <!-- Eye & nose -->
      <circle cx="107" cy="34" r="2.3" fill="#23160C"/>
      <circle cx="107.7" cy="33.3" r="0.8" fill="#FFFFFF"/>
      <path d="M115 37 L119 37 L117 40Z" fill="#5A3319"/>
    </svg>
  `,

  elephant: `
    <svg viewBox="0 0 166 124" width="142" height="106" aria-hidden="true">
      <!-- Tail -->
      <path d="M22 64 Q12 76 15 88" stroke="#7E848C" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <ellipse cx="15" cy="90" rx="3" ry="5" fill="#4A4F57"/>
      <!-- Sturdy pillar legs -->
      <rect x="30" y="76" width="18" height="39" rx="7" fill="#7D848C"/>
      <rect x="52" y="78" width="18" height="38" rx="7" fill="#9299A1"/>
      <rect x="82" y="76" width="18" height="39" rx="7" fill="#7D848C"/>
      <rect x="98" y="78" width="18" height="38" rx="7" fill="#9299A1"/>
      <!-- Subtle toenails -->
      <g fill="#DCD6CB">
        <circle cx="35" cy="113" r="2.4"/><circle cx="42" cy="113" r="2.4"/>
        <circle cx="57" cy="114" r="2.4"/><circle cx="64" cy="114" r="2.4"/>
        <circle cx="103" cy="114" r="2.4"/><circle cx="110" cy="114" r="2.4"/>
      </g>
      <!-- Majestic round back & body -->
      <ellipse cx="70" cy="59" rx="49" ry="33" fill="#959CA5"/>
      <ellipse cx="68" cy="48" rx="38" ry="18" fill="#A6ADB6" opacity="0.45"/>
      <!-- Head -->
      <circle cx="118" cy="52" r="24" fill="#959CA5"/>
      <!-- Big African ear -->
      <path d="M104 32 C84 30 78 52 86 68 C94 82 110 78 112 62 C113 48 112 36 104 32Z" fill="#848B94"/>
      <path d="M101 38 C89 38 85 52 90 63 C95 72 105 70 106 58Z" fill="#B5A4A6" opacity="0.45"/>
      <!-- Curving friendly trunk -->
      <path d="M135 55 C146 66 144 88 156 91 C161 92 162 85 157 83" stroke="#959CA5" stroke-width="11" stroke-linecap="round" fill="none"/>
      <!-- Ivory tusk -->
      <path d="M128 65 Q140 72 149 66" stroke="#FFF7E4" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <!-- Kind eye -->
      <circle cx="126" cy="47" r="2.8" fill="#1F2226"/>
      <circle cx="127" cy="46.2" r="1" fill="#FFFFFF"/>
    </svg>
  `
};
