// Verbindung zu Supabase. Die zwei Werte stehen in Supabase unter
// «Project Settings» → «API» (bzw. «API Keys»).
// Beide Werte sind öffentlich und dürfen in der Webseite stehen.
// NIE den «service_role»- oder «secret»-Schlüssel hier eintragen!
window.QUEST_CONFIG = {
  url: "https://wlqzadgoqdlrfxrgsbmz.supabase.co",
  key: "sb_publishable_YuPw2R9bq6kZvDOi6BQAtA_mWoIxZKe",
  // Hilfs-Endung für Benutzernamen: Konto «4b-07» heisst in Supabase «4b-07@schueler.invalid».
  // .invalid ist reserviert, es gehen nie E-Mails hinaus.
  domain: "schueler.invalid",
};
