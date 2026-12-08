import assert from "node:assert/strict";
import test from "node:test";
import { episodes, idVideo, meilleur, proximite } from "./video-sheet.mjs";

test("idVideo lit les formes courantes d'un lien et refuse le reste", () => {
  assert.equal(idVideo("https://m.youtube.com/watch?v=FniJvh73uPE&ra=m"), "FniJvh73uPE");
  assert.equal(idVideo("https://youtu.be/FniJvh73uPE?t=12"), "FniJvh73uPE");
  assert.equal(idVideo("https://www.youtube.com/shorts/FniJvh73uPE"), "FniJvh73uPE");
  assert.equal(idVideo("https://www.youtube.com/@danslateteduncoureur"), null);
  assert.equal(idVideo("https://example.com/watch?v=FniJvh73uPE"), null);
});

test("proximite ignore casse, accents et mots très courts", () => {
  assert.equal(proximite("Dans la Tête d'un Coureur", "DANS LA TETE D UN COUREUR"), 1);
  assert.equal(proximite("Comment courir", "Comment nager"), 0.5);
  assert.equal(proximite("", "peu importe"), 0);
});

test("meilleur retient un titre voisin et refuse un titre éloigné", () => {
  const titres = ["IA, applis, montres : a-t-on encore besoin d'un coach en 2026 ? avec Running Addict", "Nos pires erreurs"];
  const cle = (titre) => titre;
  assert.equal(meilleur("IA, applis, montres : a-t-on encore besoin d'un coach ?", titres, cle), titres[0]);
  assert.equal(meilleur("Prépa marathon en altitude", titres, cle), null);
  assert.equal(meilleur("Peu importe", [], cle), null);
});

test("episodes lit les champs d'un flux et sa transcription éventuelle", () => {
  const flux = `<item><title><![CDATA[Titre &amp; suite]]></title><pubDate>Mon, 02 Nov 2026</pubDate>
    <itunes:duration>01:18:10</itunes:duration><description><![CDATA[<p>Du texte</p>]]></description>
    <podcast:transcript type="text/vtt" url="https://exemple.fr/a.vtt"/></item>
    <item><title>Sans transcription</title></item>`;
  const [premier, second] = episodes(flux);
  assert.equal(premier.titre, "Titre & suite");
  assert.equal(premier.duree, "01:18:10");
  assert.equal(premier.description, "Du texte");
  assert.equal(premier.transcription, "https://exemple.fr/a.vtt");
  assert.equal(second.transcription, null);
});
