// Erdgeschichte-Quest · gemeinsame Funktionen für alle Seiten
(function () {
  const C = window.QUEST_CONFIG || {};
  const verbunden = !!(C.url && !C.url.includes("DEIN-PROJEKT") && window.supabase);
  const sb = verbunden ? window.supabase.createClient(C.url, C.key) : null;

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const zahl = v => (Math.round(Number(v) * 10) / 10).toString().replace(".", ",");
  const datum = d => new Date(d).toLocaleString("de-CH", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
  async function pruefe(r) { if (r.error) throw new Error(r.error.message); return r.data; }

  const DB = window.TEST_DB || {
    async anmelden(kuerzel, pw) {
      return pruefe(await sb.auth.signInWithPassword({ email: kuerzel.trim().toLowerCase() + "@" + C.domain, password: pw }));
    },
    async abmelden() { await sb.auth.signOut(); },
    async ich() {
      const { data } = await sb.auth.getSession();
      if (!data.session) return null;
      return pruefe(await sb.from("profil").select("id,kuerzel,rolle").eq("id", data.session.user.id).maybeSingle());
    },
    async quests() { return pruefe(await sb.from("quest").select("id,titel,max_punkte,versuche,aktiv").order("id")); },
    async quest(id) { return pruefe(await sb.from("quest").select("*").eq("id", id).maybeSingle()); },
    async abgaben(f = {}) {
      let q = sb.from("abgabe").select("*").order("erstellt");
      if (f.quest) q = q.eq("quest_id", f.quest);
      if (f.user) q = q.eq("user_id", f.user);
      return pruefe(await q);
    },
    async profile() { return pruefe(await sb.from("profil").select("*").order("kuerzel")); },
    async loesungen() { return pruefe(await sb.from("loesung").select("*")); },
    async abgeben(quest, antworten) { return pruefe(await sb.rpc("abgeben", { p_quest: quest, p_antworten: antworten })); },
    async bewerten(id, punkte, kommentar) { return pruefe(await sb.rpc("bewerten", { p_abgabe: id, p_punkte: punkte, p_kommentar: kommentar || null })); },
    async versuchLoeschen(id) { return pruefe(await sb.rpc("versuch_loeschen", { p_abgabe: id })); },
    // Sanduhren (Bonus für einen 2. Versuch)
    async bonus(f = {}) {
      let q = sb.from("bonus").select("*").order("erstellt");
      if (f.user) q = q.eq("user_id", f.user);
      return pruefe(await q);
    },
    async sanduhrEinsetzen(quest) { return pruefe(await sb.rpc("sanduhr_einsetzen", { p_quest: quest })); },
    async bonusVergeben(user, grund, anzahl) { return pruefe(await sb.rpc("bonus_vergeben", { p_user: user, p_grund: grund || null, p_anzahl: anzahl || 1 })); },
    async bonusLoeschen(id) { return pruefe(await sb.rpc("bonus_loeschen", { p_bonus: id })); },
    // Bilder aus dem geschützten Speicher «bilder» (nur angemeldet), Link gilt 1 Stunde
    async bildUrl(pfad) { return (await pruefe(await sb.storage.from("bilder").createSignedUrl(pfad, 3600))).signedUrl; },
    // Lernprodukte: Datei in den eigenen Ordner von «abgaben» laden (nur ich und die Lehrperson sehen sie)
    async hochladen(quest, datei) {
      const { data } = await sb.auth.getSession();
      const sicher = datei.name.normalize("NFD").replace(/[^\w.\-]+/g, "_").slice(-80);
      const pfad = `${data.session.user.id}/${quest}/${Date.now()}_${sicher}`;
      await pruefe(await sb.storage.from("abgaben").upload(pfad, datei, { contentType: datei.type || undefined, upsert: false }));
      return pfad;
    },
    async dateiUrl(pfad) { return (await pruefe(await sb.storage.from("abgaben").createSignedUrl(pfad, 3600))).signedUrl; },
    async bewertenRaster(id, punkte, kommentar, raster) {
      return pruefe(await sb.rpc("bewerten_raster", { p_abgabe: id, p_punkte: punkte, p_kommentar: kommentar || null, p_raster: raster || null }));
    },
  };

  // Vorschau einer hochgeladenen Datei (Bild, Audio, Video, sonst Link)
  async function dateiVorschau(pfad) {
    const url = await DB.dateiUrl(pfad), name = pfad.split("/").pop().replace(/^\d+_/, ""), e = esc(name);
    if (/\.(png|jpe?g|gif|webp|heic)$/i.test(name)) return `<a href="${url}" target="_blank" rel="noopener"><img class="datei-bild" src="${url}" alt="${e}"></a>`;
    if (/\.(mp3|m4a|wav|ogg|aac)$/i.test(name)) return `<div class="datei-audio">🎧 ${e}<br><audio controls preload="none" src="${url}"></audio></div>`;
    if (/\.(mp4|mov|webm|m4v)$/i.test(name)) return `<div>🎬 ${e}<br><video class="datei-video" controls preload="none" src="${url}"></video></div>`;
    return `<a href="${url}" target="_blank" rel="noopener">📄 ${e}</a>`;
  }

  // Alle <img data-bild="Ordner/datei.png"> in einem Bereich laden
  function bilderLaden(bereich) {
    (bereich || document).querySelectorAll("img[data-bild]:not([src])").forEach(async img => {
      try { img.src = await DB.bildUrl(img.dataset.bild); }
      catch (e) { img.replaceWith(Object.assign(document.createElement("span"), { className: "klein", textContent: "(Bild konnte nicht geladen werden)" })); }
    });
  }

  function meldung(text) {
    const m = document.createElement("div");
    m.className = "meldung fehler"; m.textContent = text;
    (document.querySelector("main") || document.body).prepend(m);
  }

  // Auf jeder geschützten Seite: angemeldet? richtige Rolle?
  async function brauche(rolle) {
    if (!window.TEST_DB && !verbunden) {
      meldung("Die Webseite ist noch nicht mit Supabase verbunden. Bitte die zwei Werte in config.js eintragen.");
      throw new Error("nicht verbunden");
    }
    const ich = await DB.ich();
    if (!ich) { location.href = "index.html"; throw new Error("nicht angemeldet"); }
    if (rolle === "lehrer" && ich.rolle !== "lehrer") { location.href = "karte.html"; throw new Error("keine Lehrperson"); }
    return ich;
  }

  const punkteVon = a => Number(a.auto_punkte) + Number(a.lp_punkte || 0);
  // { quest_id: { beste, versuche, offen } }
  function besteJeQuest(abgaben) {
    const m = {};
    for (const a of abgaben) {
      const e = m[a.quest_id] || (m[a.quest_id] = { beste: 0, versuche: 0, offen: false });
      e.beste = Math.max(e.beste, punkteVon(a)); e.versuche++; e.offen = e.offen || a.manuell_offen;
    }
    return m;
  }

  function speicherLesen(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function speicherSchreiben(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  // Diagramm einer Messreihe (Zerfalls-Experiment): übrige Atome pro Wurf, optional Erwartungskurve (Halbierung)
  function messreiheSVG(werte, o = {}) {
    const N = o.start || 100, zeilen = Math.max(o.zeilen || 7, (werte || []).length);
    const reihe = [N];
    for (const v of werte || []) { if (v == null || v === "" || isNaN(v)) break; reihe.push(Number(v)); }
    const L = 50, R = 405, O = 15, U = 220, maxW = Math.max(7, zeilen);
    const X = i => (L + (R - L) * i / maxW).toFixed(1), Y = v => (U - (U - O) * Math.max(0, Math.min(N, v)) / N).toFixed(1);
    const t = (x, y, s, a = "middle", extra = "") => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="10" fill="#2b2418" ${extra}>${s}</text>`;
    let s = `<svg viewBox="0 0 420 260" role="img" aria-label="Diagramm: übrige Atome pro Wurf" class="messreihe-dia">`;
    s += `<line x1="${L}" y1="${U}" x2="${R}" y2="${U}" stroke="#2b2418"/><line x1="${L}" y1="${O}" x2="${L}" y2="${U}" stroke="#2b2418"/>`;
    for (let i = 0; i <= maxW; i++) s += t(X(i), U + 14, i);
    s += t(R, U + 32, o.jahre ? `Würfe (je ${String(o.jahre).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} Jahre)` : "Würfe", "end");
    for (const v of [0, N / 2, N]) s += t(L - 5, Number(Y(v)) + 4, v, "end");
    s += t(12, (O + U) / 2, "übrige Atome (C-14)", "middle", `transform="rotate(-90 12 ${(O + U) / 2})"`);
    if (o.erwartung) {
      let d = ""; for (let i = 0; i <= maxW + 1e-9; i += .1) d += (i ? "L" : "M") + X(i) + " " + Y(N * Math.pow(.5, i));
      s += `<path d="${d}" fill="none" stroke="#3f7fc4" stroke-width="2" stroke-dasharray="5 4"/>`;
    }
    s += `<polyline points="${reihe.map((v, i) => X(i) + "," + Y(v)).join(" ")}" fill="none" stroke="#3a3a3a" stroke-width="2.5"/>`;
    s += reihe.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="3.5" fill="#3a3a3a"/>`).join("");
    return s + "</svg>";
  }

  window.APP = { DB, verbunden, esc, zahl, datum, brauche, meldung, punkteVon, besteJeQuest, speicherLesen, speicherSchreiben, messreiheSVG, bilderLaden, dateiVorschau };
})();
