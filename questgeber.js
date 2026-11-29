// Erdgeschichte-Quest · Questgeber-Figuren mit Sprechblase und Vorlesen (Hochdeutsch)
// Der Sprechtext wird automatisch aus dem Questlog gelesen: kursiver Absatz mit «…»,
// in dem der Name der Figur vorkommt. Neue Figur = neuer Eintrag in FIGUREN.
window.QUESTGEBER = (() => {
  // Hilfen für Ammonia: Spirale und Rippen einer Ammonitenschale (logarithmische Spirale)
  const SP = { cx: 100, cy: 116, R: 76, k: Math.log(1 / 0.12) / (6 * Math.PI) };
  const spPunkt = t => { const r = SP.R * Math.exp(-SP.k * t); return [(SP.cx + r * Math.cos(t + Math.PI / 2)).toFixed(1), (SP.cy + r * Math.sin(t + Math.PI / 2)).toFixed(1)]; };
  const spirale = () => { let d = ""; for (let t = 0; t <= 6 * Math.PI; t += 0.12) d += (d ? "L" : "M") + spPunkt(t).join(" "); return d; };
  const rippen = () => { let d = ""; for (let t = 0; t <= 4.4 * Math.PI; t += 0.28) { const a = spPunkt(t), b = spPunkt(t + 2 * Math.PI); d += `M${a.join(" ")}L${b.join(" ")}`; } return d; };
  // Trilo: Rumpfsegmente
  const segmente = () => { let s = ""; for (let i = 0; i < 9; i++) { const y = 152 + i * 14, w = 66 - i * 3.2;
    s += `<path d="M${100 - w} ${y} Q100 ${y - 6} ${100 + w} ${y} L${100 + w - 2} ${y + 12} Q100 ${y + 6} ${102 - w} ${y + 12} Z" fill="${i % 2 ? "#7f6a54" : "#8c7660"}" stroke="#5a4836" stroke-width="1.5"/>`; }
    return s; };

  const FIGUREN = {
    // stimme: weiblich/maennlich, Tonhöhe (pitch 0–2), Tempo (rate 0.1–2)
    Chrona: {
      titel: "Archivarin der Zeitmesser-Gilde",
      stimme: { art: "weiblich", namen: ["Seraphina", "Amala", "Katja"], pitch: 1.05, rate: 1.08 },
      svg: `<svg viewBox="0 0 200 340" aria-hidden="true">
        <g class="qg-koerper">
          <path d="M44 150 Q100 118 156 150 L176 340 L24 340 Z" fill="#163f47"/>
          <path d="M58 104 Q48 150 60 196" stroke="#6b3a22" stroke-width="15" fill="none" stroke-linecap="round"/>
          <path d="M142 104 Q152 150 140 196" stroke="#6b3a22" stroke-width="15" fill="none" stroke-linecap="round"/>
          <circle cx="60" cy="198" r="6" fill="#d8b04c"/><circle cx="140" cy="198" r="6" fill="#d8b04c"/>
          <path d="M60 160 Q100 146 140 160 L160 340 L40 340 Z" fill="#1f6672"/>
          <path d="M100 168 L100 340" stroke="#c99a3a" stroke-width="3"/>
          <path d="M60 160 Q100 146 140 160" stroke="#c99a3a" stroke-width="4" fill="none"/>
          <path d="M44 330 L156 330" stroke="#c99a3a" stroke-width="3"/>
          <g fill="none" stroke="#2e8290" stroke-width="2">
            <circle cx="72" cy="300" r="9"/><circle cx="72" cy="300" r="3"/>
            <circle cx="130" cy="288" r="12"/><circle cx="130" cy="288" r="4"/><circle cx="118" cy="318" r="7"/>
          </g>
          <path d="M74 156 L100 176 L126 156 L118 150 L100 162 L82 150 Z" fill="#f5efe0"/>
          <circle cx="100" cy="174" r="7" fill="#d8b04c" stroke="#8a6420" stroke-width="1.5"/><circle cx="100" cy="174" r="2.5" fill="#8a6420"/>
          <rect x="91" y="138" width="18" height="16" fill="#f0c9a8"/>
          <ellipse cx="100" cy="106" rx="40" ry="44" fill="#f6d6b8"/>
          <path d="M58 104 Q56 58 100 56 Q144 58 142 104 Q132 80 112 76 Q100 92 74 84 Q64 92 58 104 Z" fill="#7a4428"/>
          <path d="M100 56 Q104 70 112 76" stroke="#5a3019" stroke-width="2" fill="none"/>
          <g transform="translate(128 70) rotate(20)">
            <rect x="-7" y="-10" width="14" height="3" fill="#d8b04c"/><rect x="-7" y="7" width="14" height="3" fill="#d8b04c"/>
            <path d="M-5 -7 L5 -7 L0 0 L5 7 L-5 7 L0 0 Z" fill="#fff4cf" stroke="#d8b04c" stroke-width="1.2"/>
          </g>
          <path d="M72 92 Q82 87 91 91" stroke="#5a3019" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M109 91 Q118 87 128 92" stroke="#5a3019" stroke-width="3" fill="none" stroke-linecap="round"/>
          <ellipse cx="82" cy="108" rx="5" ry="6" fill="#2b2418"/><ellipse cx="118" cy="108" rx="5" ry="6" fill="#2b2418"/>
          <circle cx="84" cy="106" r="1.8" fill="#fff"/><circle cx="120" cy="106" r="1.8" fill="#fff"/>
          <g class="qg-lider" fill="#f6d6b8"><rect x="74" y="100" width="17" height="15"/><rect x="110" y="100" width="17" height="15"/></g>
          <g fill="none" stroke="#b8892f" stroke-width="2.6">
            <circle cx="82" cy="108" r="12"/><circle cx="118" cy="108" r="12"/>
            <path d="M94 107 Q100 103 106 107"/><path d="M70 106 L60 102"/><path d="M130 106 L140 102"/>
          </g>
          <ellipse cx="72" cy="124" rx="7" ry="4" fill="#f1a99a" opacity=".55"/><ellipse cx="128" cy="124" rx="7" ry="4" fill="#f1a99a" opacity=".55"/>
          <path d="M100 112 Q97 120 101 122" stroke="#d9a687" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path class="qg-mund-zu" d="M92 131 Q100 136 108 131" stroke="#9c4a3a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <ellipse class="qg-mund-auf" cx="100" cy="132" rx="6" ry="5" fill="#9c4a3a"/>
          <path d="M62 170 Q50 230 82 258" stroke="#1f6672" stroke-width="18" fill="none" stroke-linecap="round"/>
          <path d="M138 170 Q150 230 118 258" stroke="#1f6672" stroke-width="18" fill="none" stroke-linecap="round"/>
          <rect x="82" y="226" width="36" height="6" rx="2" fill="#a77a2c"/><rect x="82" y="292" width="36" height="6" rx="2" fill="#a77a2c"/>
          <path d="M87 232 L113 232 Q113 252 102 262 Q113 272 113 292 L87 292 Q87 272 98 262 Q87 252 87 232 Z" fill="#eaf4f6" stroke="#a77a2c" stroke-width="2"/>
          <path class="qg-sand" d="M90 240 L110 240 Q108 252 100 260 Q92 252 90 240 Z" fill="#e2b54f"/>
          <path d="M100 262 L100 284" stroke="#e2b54f" stroke-width="1.5"/>
          <path d="M89 290 Q100 276 111 290 Z" fill="#e2b54f"/>
          <circle cx="80" cy="258" r="9" fill="#f6d6b8"/><circle cx="120" cy="258" r="9" fill="#f6d6b8"/>
        </g></svg>`,
    },

    // Trilo, der uralte Trilobit: brummig, tiefe langsame Stimme, wackelnde Fühler
    Trilo: {
      titel: "der uralte Trilobit",
      stimme: { art: "maennlich", namen: ["Conrad", "Killian", "Florian"], pitch: 0.92, rate: 1.0 },
      svg: `<svg viewBox="0 0 200 340" aria-hidden="true">
        <g class="qg-koerper">
          <path class="qg-fuehler" d="M84 62 Q70 30 40 8" stroke="#5a4836" stroke-width="5" fill="none" stroke-linecap="round"/>
          <path class="qg-fuehler" d="M116 62 Q130 30 160 8" stroke="#5a4836" stroke-width="5" fill="none" stroke-linecap="round"/>
          <g stroke="#5a4836" stroke-width="4" stroke-linecap="round">
            ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${36 + i * 2} ${160 + i * 16} l-18 6"/><path d="M${164 - i * 2} ${160 + i * 16} l18 6"/>`).join("")}
          </g>
          ${segmente()}
          <rect x="84" y="148" width="32" height="132" rx="14" fill="#6d5a46" opacity=".55"/>
          <path d="M58 282 Q100 270 142 282 Q138 330 100 334 Q62 330 58 282 Z" fill="#8c7660" stroke="#5a4836" stroke-width="2"/>
          <path d="M100 280 L100 326" stroke="#5a4836" stroke-width="2"/>
          <path d="M34 152 L14 232 L48 156 Z" fill="#7f6a54" stroke="#5a4836" stroke-width="2"/>
          <path d="M166 152 L186 232 L152 156 Z" fill="#7f6a54" stroke="#5a4836" stroke-width="2"/>
          <path d="M28 154 Q26 64 100 56 Q174 64 172 154 Q100 166 28 154 Z" fill="#9a836b" stroke="#5a4836" stroke-width="2.5"/>
          <path d="M78 150 Q72 70 100 62 Q128 70 122 150 Z" fill="#a8927a" stroke="#6d5a46" stroke-width="2"/>
          <path d="M84 74 L116 74 M82 92 L118 92" stroke="#6d5a46" stroke-width="2"/>
          <ellipse cx="62" cy="114" rx="15" ry="13" fill="#f4ecd8" stroke="#5a4836" stroke-width="2"/>
          <ellipse cx="138" cy="114" rx="15" ry="13" fill="#f4ecd8" stroke="#5a4836" stroke-width="2"/>
          <circle cx="65" cy="117" r="6" fill="#2b2418"/><circle cx="135" cy="117" r="6" fill="#2b2418"/>
          <circle cx="67" cy="115" r="2" fill="#fff"/><circle cx="137" cy="115" r="2" fill="#fff"/>
          <g class="qg-lider" fill="#9a836b"><rect x="46" y="100" width="32" height="28"/><rect x="122" y="100" width="32" height="28"/></g>
          <path d="M44 94 L80 104" stroke="#3e3226" stroke-width="5" stroke-linecap="round"/>
          <path d="M156 94 L120 104" stroke="#3e3226" stroke-width="5" stroke-linecap="round"/>
          <path class="qg-mund-zu" d="M86 140 Q100 132 114 140" stroke="#4a2a1e" stroke-width="3" fill="none" stroke-linecap="round"/>
          <ellipse class="qg-mund-auf" cx="100" cy="139" rx="9" ry="6" fill="#4a2a1e"/>
        </g></svg>`,
    },

    // Ammonia, Hüterin der Tethys: elegante Ammonitin mit Spiralschale und schwingenden Fangarmen
    Ammonia: {
      titel: "Hüterin der Tethys",
      stimme: { art: "weiblich", namen: ["Amala", "Seraphina", "Katja"], pitch: 1.0, rate: 1.06 },
      svg: `<svg viewBox="0 0 200 340" aria-hidden="true">
        <g class="qg-koerper">
          <g class="qg-arme" stroke="#d98a6a" stroke-width="7" fill="none" stroke-linecap="round">
            <path d="M70 240 Q56 280 66 318 Q72 330 62 334"/><path d="M84 246 Q78 290 88 326"/>
            <path d="M100 248 Q100 292 96 330"/><path d="M116 246 Q122 290 112 326"/>
            <path d="M130 240 Q144 280 134 318 Q128 330 138 334"/>
          </g>
          <circle cx="${SP.cx}" cy="${SP.cy}" r="${SP.R}" fill="#e6c995" stroke="#8a6a3a" stroke-width="3"/>
          <path d="${rippen()}" stroke="#b8945c" stroke-width="1.6" fill="none"/>
          <path d="${spirale()}" stroke="#8a6a3a" stroke-width="3" fill="none"/>
          <g fill="#fff8ec" stroke="#b8945c" stroke-width="1">
            <circle cx="62" cy="52" r="5"/><circle cx="78" cy="42" r="5"/><circle cx="100" cy="38" r="6"/><circle cx="122" cy="42" r="5"/><circle cx="138" cy="52" r="5"/>
          </g>
          <circle cx="100" cy="38" r="2.5" fill="#7fc4d8"/>
          <ellipse cx="100" cy="214" rx="54" ry="40" fill="#efb08f" stroke="#c97a5a" stroke-width="2.5"/>
          <ellipse cx="80" cy="208" rx="11" ry="12" fill="#fff"/><ellipse cx="120" cy="208" rx="11" ry="12" fill="#fff"/>
          <circle cx="82" cy="210" r="6.5" fill="#1f4e5f"/><circle cx="118" cy="210" r="6.5" fill="#1f4e5f"/>
          <circle cx="84" cy="207" r="2" fill="#fff"/><circle cx="120" cy="207" r="2" fill="#fff"/>
          <g class="qg-lider" fill="#efb08f"><rect x="68" y="195" width="24" height="26"/><rect x="108" y="195" width="24" height="26"/></g>
          <path d="M68 200 l-6 -6 M72 197 l-3 -8 M77 196 l0 -8 M132 200 l6 -6 M128 197 l3 -8 M123 196 l0 -8" stroke="#2b2418" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="68" cy="228" rx="7" ry="4" fill="#e8846e" opacity=".5"/><ellipse cx="132" cy="228" rx="7" ry="4" fill="#e8846e" opacity=".5"/>
          <path class="qg-mund-zu" d="M90 232 Q100 240 110 232" stroke="#a84a3a" stroke-width="3" fill="none" stroke-linecap="round"/>
          <ellipse class="qg-mund-auf" cx="100" cy="234" rx="7" ry="5.5" fill="#a84a3a"/>
        </g></svg>`,
    },

    // Mira, die Mammut-Älteste: warm, tiefere Stimme, schwingender Rüssel, Strickschal
    Mira: {
      titel: "die Mammut-Älteste",
      stimme: { art: "weiblich", namen: ["Katja", "Amala", "Seraphina"], pitch: 0.95, rate: 1.02 },
      svg: `<svg viewBox="0 0 200 340" aria-hidden="true">
        <g class="qg-koerper">
          <path d="M10 340 Q14 236 100 226 Q186 236 190 340 Z" fill="#6e4226"/>
          <g stroke="#56331d" stroke-width="3" stroke-linecap="round">
            <path d="M30 300 l6 30 M52 270 l4 34 M148 270 l-4 34 M170 300 l-6 30 M80 262 l2 30 M120 262 l-2 30"/>
          </g>
          <path d="M44 222 Q100 250 156 222 L160 244 Q100 272 40 244 Z" fill="#b8403a"/>
          <path d="M120 246 L134 300 L116 302 L108 252 Z" fill="#a33631"/>
          <path d="M50 228 l0 14 M64 234 l0 14 M78 238 l0 14 M92 240 l0 14 M106 240 l0 14 M120 238 l0 14 M134 234 l0 14 M148 228 l0 14" stroke="#e8c8b0" stroke-width="2" opacity=".6"/>
          <ellipse cx="34" cy="132" rx="20" ry="30" fill="#7a4a2b"/><ellipse cx="166" cy="132" rx="20" ry="30" fill="#7a4a2b"/>
          <ellipse cx="100" cy="128" rx="64" ry="72" fill="#8b5a36"/>
          <circle cx="100" cy="72" r="42" fill="#8b5a36"/>
          <path d="M70 44 Q76 26 82 40 Q88 22 96 38 Q102 20 108 38 Q116 22 120 40 Q128 28 130 46" stroke="#6e4226" stroke-width="4" fill="none" stroke-linecap="round"/>
          <g fill="none" stroke-linecap="round">
            <path d="M80 182 Q46 210 40 252 Q52 238 60 214 M120 182 Q154 210 160 252 Q148 238 140 214" stroke="#9c8558" stroke-width="13"/>
            <path d="M80 182 Q46 210 40 252 Q52 238 60 214 M120 182 Q154 210 160 252 Q148 238 140 214" stroke="#fbf4e2" stroke-width="9"/>
          </g>
          <path class="qg-mund-zu" d="M114 182 Q124 189 134 182" stroke="#3a2012" stroke-width="3" fill="none" stroke-linecap="round"/>
          <ellipse class="qg-mund-auf" cx="124" cy="184" rx="8" ry="6" fill="#3a2012"/>
          <path class="qg-ruessel" d="M88 138 Q86 190 96 230 Q104 268 84 288 Q70 300 74 312 Q90 306 104 292 Q122 264 112 226 Q104 190 112 138 Z" fill="#7f5030" stroke="#5a3820" stroke-width="2"/>
          <ellipse cx="76" cy="118" rx="9" ry="10" fill="#fff8ec"/><ellipse cx="124" cy="118" rx="9" ry="10" fill="#fff8ec"/>
          <circle cx="77" cy="120" r="5.5" fill="#2b1a10"/><circle cx="123" cy="120" r="5.5" fill="#2b1a10"/>
          <circle cx="79" cy="118" r="1.8" fill="#fff"/><circle cx="125" cy="118" r="1.8" fill="#fff"/>
          <g class="qg-lider" fill="#8b5a36"><rect x="65" y="106" width="22" height="24"/><rect x="113" y="106" width="22" height="24"/></g>
          <path d="M64 104 Q76 98 88 104 M112 104 Q124 98 136 104" stroke="#5a3820" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M62 134 q4 4 8 0 M130 134 q4 4 8 0" stroke="#6e4226" stroke-width="2" fill="none"/>
        </g></svg>`,
    },

    // Gneisbert, der Gesteinsdetektiv: ein gestreifter Gneis-Stein mit Detektivmütze und wackelnder Lupe (Z01)
    Gneisbert: {
      titel: "Gesteinsdetektiv der Gilde",
      stimme: { art: "maennlich", namen: ["Florian", "Conrad", "Killian"], pitch: 1.0, rate: 1.05 },
      svg: `<svg viewBox="0 0 200 340" aria-hidden="true">
        <defs><clipPath id="qggn-k"><path d="M38 190 Q30 120 80 104 Q130 92 160 120 Q186 150 172 220 Q160 290 100 296 Q46 296 38 250 Z"/></clipPath></defs>
        <g class="qg-koerper">
          <path d="M78 290 L72 330 L92 330 L94 292 Z M120 290 L118 330 L138 330 L132 290 Z" fill="#5a5560"/>
          <ellipse cx="82" cy="332" rx="16" ry="6" fill="#3e3a44"/><ellipse cx="128" cy="332" rx="16" ry="6" fill="#3e3a44"/>
          <path d="M38 190 Q30 120 80 104 Q130 92 160 120 Q186 150 172 220 Q160 290 100 296 Q46 296 38 250 Z" fill="#cfcbd2"/>
          <g clip-path="url(#qggn-k)" fill="none" stroke-width="9">
            ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<path d="M20 ${110 + i * 16} Q70 ${100 + i * 16} 110 ${112 + i * 16} T200 ${108 + i * 16}" stroke="${i % 2 ? "#4a4652" : "#e9e6ec"}"/>`).join("")}
          </g>
          <path d="M38 190 Q30 120 80 104 Q130 92 160 120 Q186 150 172 220 Q160 290 100 296 Q46 296 38 250 Z" fill="none" stroke="#3e3a44" stroke-width="3"/>
          <path d="M44 110 Q100 54 162 108 Q100 92 44 110 Z" fill="#8a6a44" stroke="#5a4028" stroke-width="2"/>
          <path d="M60 100 Q100 40 146 98" fill="#9c7a50" stroke="#5a4028" stroke-width="2"/>
          <path d="M70 78 L136 78 M64 90 L142 90 M86 58 L82 100 M104 52 L104 100 M122 58 L126 100" stroke="#6e5232" stroke-width="2" opacity=".6"/>
          <path d="M40 112 Q20 118 26 132 Q40 124 52 116 Z" fill="#8a6a44" stroke="#5a4028" stroke-width="2"/>
          <ellipse cx="84" cy="150" rx="16" ry="15" fill="#fff" stroke="#3e3a44" stroke-width="2"/><ellipse cx="128" cy="150" rx="16" ry="15" fill="#fff" stroke="#3e3a44" stroke-width="2"/>
          <circle cx="88" cy="153" r="7" fill="#2b2418"/><circle cx="124" cy="153" r="7" fill="#2b2418"/>
          <circle cx="90" cy="150" r="2.4" fill="#fff"/><circle cx="126" cy="150" r="2.4" fill="#fff"/>
          <g class="qg-lider" fill="#cfcbd2"><rect x="67" y="134" width="34" height="32"/><rect x="111" y="134" width="34" height="32"/></g>
          <path d="M68 130 L98 136 M144 128 L114 136" stroke="#3e3a44" stroke-width="4" stroke-linecap="round"/>
          <path class="qg-mund-zu" d="M92 190 Q106 200 120 190" stroke="#3e3a44" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <ellipse class="qg-mund-auf" cx="106" cy="193" rx="9" ry="7" fill="#3e3a44"/>
          <path d="M44 220 Q24 228 22 250" stroke="#5a5560" stroke-width="9" fill="none" stroke-linecap="round"/>
          <g class="qg-lupe">
            <path d="M168 214 Q186 196 182 172" stroke="#5a5560" stroke-width="9" fill="none" stroke-linecap="round"/>
            <path d="M182 172 L170 146" stroke="#6e4a2a" stroke-width="7" stroke-linecap="round"/>
            <circle cx="162" cy="126" r="22" fill="#d9eef6" fill-opacity=".55" stroke="#b8892f" stroke-width="6"/>
            <path d="M150 116 Q156 108 166 108" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
          </g>
        </g></svg>`,
    },

    // Der Spiegel der Zeit: goldener Spiegel, im Glas die jüngsten Gesteinsschichten, schimmerndes Licht
    "Spiegel der Zeit": {
      titel: "Hüter des letzten Splitters",
      stimme: { art: "maennlich", namen: ["Florian", "Killian", "Conrad"], pitch: 0.97, rate: 1.0 },
      svg: `<svg viewBox="0 0 200 340" aria-hidden="true">
        <defs>
          <linearGradient id="qgsp-glas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f3f7"/><stop offset="1" stop-color="#b9d4de"/></linearGradient>
          <clipPath id="qgsp-clip"><ellipse cx="100" cy="140" rx="62" ry="92"/></clipPath>
        </defs>
        <g class="qg-koerper">
          <path d="M84 230 L72 318 L128 318 L116 230 Z" fill="#a77a2c"/>
          <rect x="44" y="316" width="112" height="16" rx="6" fill="#8a6420"/>
          <ellipse cx="100" cy="140" rx="62" ry="92" fill="url(#qgsp-glas)"/>
          <g clip-path="url(#qgsp-clip)">
            <rect x="30" y="196" width="140" height="12" fill="#c9a77a"/><rect x="30" y="208" width="140" height="10" fill="#a98a66"/>
            <rect x="30" y="218" width="140" height="8" fill="#8f8f8f"/><rect x="30" y="226" width="140" height="10" fill="#5f6b73"/>
            <g fill="#e05a47"><rect x="60" y="221" width="6" height="3"/><rect x="104" y="222" width="5" height="3"/><rect x="134" y="220" width="4" height="4"/></g>
            <rect class="qg-glanz" x="40" y="30" width="22" height="240" fill="#fff" opacity=".45" transform="rotate(20 100 140)"/>
          </g>
          <ellipse cx="100" cy="140" rx="62" ry="92" fill="none" stroke="#c99a3a" stroke-width="11"/>
          <ellipse cx="100" cy="140" rx="68" ry="98" fill="none" stroke="#8a6420" stroke-width="2"/>
          <path d="M86 40 L100 22 L114 40 Z" fill="#c99a3a"/><circle cx="100" cy="30" r="5" fill="#7fc4d8"/>
          <ellipse cx="82" cy="124" rx="10" ry="7" fill="#1f4e5f" opacity=".85"/><ellipse cx="118" cy="124" rx="10" ry="7" fill="#1f4e5f" opacity=".85"/>
          <circle cx="85" cy="122" r="2" fill="#fff"/><circle cx="121" cy="122" r="2" fill="#fff"/>
          <g class="qg-lider" fill="#d6e7ee"><rect x="70" y="115" width="24" height="18"/><rect x="106" y="115" width="24" height="18"/></g>
          <path class="qg-mund-zu" d="M88 162 Q100 166 112 162" stroke="#1f4e5f" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>
          <ellipse class="qg-mund-auf" cx="100" cy="163" rx="8" ry="6" fill="#1f4e5f" opacity=".85"/>
        </g></svg>`,
    },
  };

  // Hochdeutsch: nur Stimmen aus Deutschland (de-DE). Jede Figur hat eine eigene
  // Wunschstimme (natürliche Edge-Stimmen: Seraphina, Amala, Katja, Conrad, Killian, Florian);
  // fehlt sie, nimmt sie die nächstbeste natürliche Stimme passend zu weiblich/männlich.
  // Tempo und Tonhöhe bleiben nahe bei 1 – stark verstellte Stimmen klingen blechern.
  const NAMEN = {
    weiblich: /seraphina|katja|amala|hedda|vicki|marlene|louisa|elke|tanja|anna|petra/i,
    maennlich: /conrad|killian|florian|kasper|stefan|ralf|bernd|christoph|klaus|markus/i,
  };
  function stimmeFuer(cfg) {
    if (!("speechSynthesis" in window)) return null;
    const wunsch = cfg.namen || [];
    const bewerten = v => {
      const i = wunsch.findIndex(n => v.name.toLowerCase().includes(n.toLowerCase()));
      return (/de-DE/i.test(v.lang) ? 20 : 0) + (/natural|online/i.test(v.name) ? 10 : 0)
        + (i >= 0 ? 30 - i * 5 : 0) + (NAMEN[cfg.art] && NAMEN[cfg.art].test(v.name) ? 8 : 0);
    };
    return speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang)).sort((a, b) => bewerten(b) - bewerten(a))[0] || null;
  }
  if ("speechSynthesis" in window) speechSynthesis.getVoices();   // Stimmenliste vorladen

  // Sprachaufnahme (ElevenLabs, siehe werkzeug/stimmen_erzeugen.py) – nur eine spielt gleichzeitig
  let aktuell = null;
  function stoppAlles() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    if (aktuell) { aktuell.pause(); aktuell = null; }
  }

  // opts.audio = Pfad zur MP3 (z. B. "audio/S04.mp3"); fehlt sie oder klappt sie nicht, spricht die Browser-Stimme
  function einbauen(box, opts = {}) {
    stoppAlles();
    const p = [...box.querySelectorAll("p")].find(x => /italic/.test(x.getAttribute("style") || "") && /«[\s\S]*»/.test(x.textContent));
    if (!p) return;
    // Sprecher:in = der Name, der im Absatz zuerst vorkommt (vor dem «…»)
    const name = Object.keys(FIGUREN).filter(n => p.textContent.includes(n))
      .sort((a, b) => p.textContent.indexOf(a) - p.textContent.indexOf(b))[0];
    const m = p.textContent.match(/«([\s\S]*)»/);
    if (!name || !m) return;
    const fig = FIGUREN[name], text = m[1].trim();
    const sec = document.createElement("section");
    sec.className = "questgeber";
    sec.innerHTML = `<div class="qg-figur">${fig.svg}</div>
      <div class="qg-rede">
        <p class="qg-name">${name} <small>· ${fig.titel}</small></p>
        <div class="qg-blase"></div>
        <div class="qg-knoepfe"><button type="button" class="qg-los">🔊 ${name} zuhören</button><button type="button" class="qg-stopp" hidden>■ Stopp</button></div>
      </div>`;
    sec.querySelector(".qg-blase").textContent = text;
    p.remove();
    box.prepend(sec);
    const los = sec.querySelector(".qg-los"), stopp = sec.querySelector(".qg-stopp");
    const ende = () => { sec.classList.remove("spricht"); los.hidden = false; stopp.hidden = true; };
    const start = () => { sec.classList.add("spricht"); los.hidden = true; stopp.hidden = false; };
    const browserStimme = () => {
      if (!("speechSynthesis" in window)) { ende(); return; }
      const u = new SpeechSynthesisUtterance(text.replace(/(\w+):in\b/g, "$1in").replace(/(\w+):innen\b/g, "$1innen"));
      const cfg = Object.assign({ art: "weiblich" }, fig.stimme), stimme = stimmeFuer(cfg);
      u.lang = stimme ? stimme.lang : "de-DE"; if (stimme) u.voice = stimme;
      u.rate = cfg.rate || 1; u.pitch = cfg.pitch || 1;
      u.onstart = start; u.onend = ende; u.onerror = ende;
      speechSynthesis.speak(u);
    };
    if (!opts.audio && !("speechSynthesis" in window)) { los.hidden = true; return; }
    los.onclick = () => {
      stoppAlles();
      if (!opts.audio) { browserStimme(); return; }
      const a = new Audio(opts.audio);
      aktuell = a;
      a.onplaying = start;
      a.onended = () => { if (aktuell === a) aktuell = null; ende(); };
      a.onpause = () => { if (!a.ended) ende(); };
      a.onerror = () => { if (aktuell === a) aktuell = null; browserStimme(); };   // Aufnahme fehlt -> Browser-Stimme
      a.play().catch(() => { if (aktuell === a) { aktuell = null; browserStimme(); } });
    };
    stopp.onclick = () => { stoppAlles(); ende(); };
  }
  window.addEventListener("pagehide", stoppAlles);
  return { einbauen, stimmeFuer, FIGUREN };
})();
