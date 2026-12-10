// Provutgåvan finns inte längre: Företagsdata köps helt eller inte alls (Linus 2026-12-10).
// Äldre appar som anropar den här adressen får ett tydligt nej.
export default async function handler(req, res) {
  return res.status(410).json({ fel: "Företagsdata går inte att prova. Appen köps på foretagsdata.spekt.se." });
}
