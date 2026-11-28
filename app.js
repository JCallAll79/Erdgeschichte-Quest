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
  };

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

  window.APP = { DB, verbunden, esc, zahl, datum, brauche, meldung, punkteVon, besteJeQuest, speicherLesen, speicherSchreiben };
})();
