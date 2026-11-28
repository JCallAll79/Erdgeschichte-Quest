// Erdgeschichte-Quest · Questgeber-Figuren mit Sprechblase und Vorlesen (Hochdeutsch)
// Der Sprechtext wird automatisch aus dem Questlog gelesen: kursiver Absatz mit «…»,
// in dem der Name der Figur vorkommt. Neue Figur = neuer Eintrag in FIGUREN.
window.QUESTGEBER = (() => {
  const FIGUREN = {
    // stimme: weiblich/maennlich, Tonhöhe (pitch 0–2), Tempo (rate 0.1–2)
    Chrona: {
      titel: "Archivarin der Zeitmesser-Gilde",
      stimme: { art: "weiblich", pitch: 1.1, rate: 0.95 },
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
  };

  // Hochdeutsch: nur Stimmen aus Deutschland (de-DE), bevorzugt natürliche Stimmen
  // passend zur Figur (weiblich/männlich). Jede Figur kann so eigen klingen.
  const NAMEN = {
    weiblich: /seraphina|katja|amala|hedda|vicki|marlene|louisa|elke|tanja|anna|petra/i,
    maennlich: /conrad|killian|florian|kasper|stefan|ralf|bernd|christoph|klaus|markus/i,
  };
  function stimmeFuer(art) {
    if (!("speechSynthesis" in window)) return null;
    const bewerten = v => (/de-DE/i.test(v.lang) ? 20 : 0) + (/natural|online/i.test(v.name) ? 10 : 0) + (NAMEN[art] && NAMEN[art].test(v.name) ? 8 : 0);
    return speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang)).sort((a, b) => bewerten(b) - bewerten(a))[0] || null;
  }
  if ("speechSynthesis" in window) speechSynthesis.getVoices();   // Stimmenliste vorladen

  function einbauen(box) {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    const p = [...box.querySelectorAll("p")].find(x => /italic/.test(x.getAttribute("style") || "") && /«[\s\S]*»/.test(x.textContent));
    if (!p) return;
    const name = Object.keys(FIGUREN).find(n => p.textContent.includes(n));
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
    if (!("speechSynthesis" in window)) { los.hidden = true; return; }
    const ende = () => { sec.classList.remove("spricht"); los.hidden = false; stopp.hidden = true; };
    los.onclick = () => {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/(\w+):in\b/g, "$1in").replace(/(\w+):innen\b/g, "$1innen"));
      const cfg = fig.stimme || {}, stimme = stimmeFuer(cfg.art || "weiblich");
      u.lang = stimme ? stimme.lang : "de-DE"; if (stimme) u.voice = stimme;
      u.rate = cfg.rate || 1; u.pitch = cfg.pitch || 1;
      u.onstart = () => { sec.classList.add("spricht"); los.hidden = true; stopp.hidden = false; };
      u.onend = ende; u.onerror = ende;
      speechSynthesis.speak(u);
    };
    stopp.onclick = () => { speechSynthesis.cancel(); ende(); };
  }
  window.addEventListener("pagehide", () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); });
  return { einbauen };
})();
