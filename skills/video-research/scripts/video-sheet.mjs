// Fiche d'une vidéo YouTube, à partir des seules sources publiques lisibles depuis le VPS :
// titre et chaîne (oEmbed), puis, si la chaîne est aussi un podcast, l'épisode dans son flux.
// Ne lit ni la vidéo, ni sa page, ni ses sous-titres : YouTube les refuse au VPS.
//
//   node skills/youtube/scripts/video-sheet.mjs <url>
import { pathToFileURL } from "node:url";

const SEUIL = 0.7;

export function idVideo(url) {
  const lien = new URL(url);
  if (lien.hostname === "youtu.be") return lien.pathname.slice(1) || null;
  if (!/(^|\.)youtube\.com$/.test(lien.hostname)) return null;
  return lien.searchParams.get("v") ?? lien.pathname.match(/^\/(?:shorts|live|embed)\/([\w-]+)/)?.[1] ?? null;
}

const mots = (texte) => new Set(texte.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().match(/[a-z0-9]{3,}/g) ?? []);

// Part des mots de `reference` présents dans `texte` : un titre YouTube et son épisode
// diffèrent souvent de quelques mots.
export function proximite(reference, texte) {
  const attendus = mots(reference);
  const presents = mots(texte);
  if (attendus.size === 0) return 0;
  return [...attendus].filter((mot) => presents.has(mot)).length / attendus.size;
}

const nettoyer = (xml = "") => xml
  .replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, "")
  .replace(/<[^>]+>/g, " ")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/\s+/g, " ")
  .trim();

const balise = (item, nom) => item.match(new RegExp(`<${nom}(?:\\s[^>]*)?>([\\s\\S]*?)</${nom}>`))?.[1];

export function episodes(flux) {
  return [...flux.matchAll(/<item>[\s\S]*?<\/item>/g)].map(([item]) => ({
    titre: nettoyer(balise(item, "title")),
    date: nettoyer(balise(item, "pubDate")),
    duree: nettoyer(balise(item, "itunes:duration")),
    description: nettoyer(balise(item, "description")),
    transcription: item.match(/<podcast:transcript[^>]*\surl="([^"]+)"/)?.[1] ?? null,
  }));
}

export function meilleur(reference, candidats, cle) {
  const [premier] = candidats
    .map((candidat) => ({ candidat, score: proximite(reference, cle(candidat)) }))
    .sort((a, b) => b.score - a.score);
  return premier && premier.score >= SEUIL ? premier.candidat : null;
}

async function lire(url, format) {
  const reponse = await fetch(url);
  if (!reponse.ok) throw new Error(`${url} : ${reponse.status}`);
  return reponse[format]();
}

async function fiche(url) {
  const id = idVideo(url);
  if (!id) throw new Error(`pas une vidéo YouTube : ${url}`);
  const canonique = `https://www.youtube.com/watch?v=${id}`;
  const video = await lire(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(canonique)}`, "json");
  console.log(`Vidéo : ${video.title}\nChaîne : ${video.author_name}\nLien : ${canonique}`);

  const recherche = new URLSearchParams({ term: video.author_name, entity: "podcast", country: "fr", limit: "5" });
  const { results } = await lire(`https://itunes.apple.com/search?${recherche}`, "json");
  const podcast = meilleur(video.author_name, results.filter((r) => r.feedUrl), (r) => r.collectionName);
  if (!podcast) return console.log("\nPodcast : aucun trouvé pour cette chaîne.");

  const episode = meilleur(video.title, episodes(await lire(podcast.feedUrl, "text")), (e) => e.titre);
  console.log(`\nPodcast : ${podcast.collectionName}\nFlux : ${podcast.feedUrl}`);
  if (!episode) return console.log("Épisode : aucun ne correspond à ce titre dans le flux.");
  console.log(`Épisode : ${episode.titre}\nDate : ${episode.date}\nDurée : ${episode.duree}`);
  console.log(`Transcription dans le flux : ${episode.transcription ?? "aucune"}`);
  console.log(`\nDescription :\n${episode.description}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await fiche(process.argv[2] ?? "").catch((erreur) => {
    console.error(erreur.message);
    process.exit(1);
  });
}
