import { defineFiche } from '../../engine/types';
import { vizSims } from '../_lib/viz';

export default defineFiche({
  id: 'story-audience',
  title: 'Concevoir pour son audience : ratio d’encre-donnée',
  theme: 'storytelling',
  tags: ['lisibilite', 'graphiques'],
  keywords: ['data-ink', 'interface OO', 'spines', 'annotations', 'fig, ax = plt.subplots()', 'Figure', 'Axes', 'ax.barh', 'figsize', 'spines', 'set_visible', 'tick_params', 'ax.text', 'ratio encre-donnée', 'data-ink ratio', 'familiarité'],
  summary: 'Choisir un graphique familier, utiliser l’interface objet de matplotlib et **effacer tout ce qui n’est pas de la donnée**.',
  message: 'Avant de tracer, décider **qui** regarde et **ce qu’il doit retenir** ; puis choisir un graphique qu’il connaît et **effacer toute encre qui ne sert pas ce message** : l’encre non-donnée (bordures, graduations, grille) et l’encre-donnée redondante (ce qui est déjà dit ailleurs).',
  concept: `
- **Principe de familiarité** : privilégier un type de graphique que l’audience connaît déjà, lisible sans effort de décodage.
- L’**interface orientée objet** de Matplotlib repose sur deux objets : la **Figure** (la toile) et l’**Axes** (le graphique).
- Le **ratio d’encre-donnée** mesure la part de l’encre utilisée pour représenter les données plutôt que la structure ou les décorations.
- On le maximise en effaçant l’**encre non-donnée** (bordures, graduations) et l’**encre-donnée redondante** (étiquettes en trop, barres trop épaisses).
- **\`Axes.text()\`** positionne librement un texte, avec \`x\`, \`y\`, \`s\`, \`size\` et \`weight\`.
`,
  data: `# df : 60 jours de locations de vélos
# 1 ligne = 1 jour (mars → avril 2024)
#   date       2024-03-01, …
#   temp       10.6   (°C)
#   humidite   51.0   (%)
#   vent       8.0    (km/h)
#   meteo      soleil / nuages / pluie
#   saison     hiver / printemps / été
#   locations  277    (vélos loués)
# météo : 29 soleil, 19 nuages, 12 pluie
# locations moyennes : soleil 549,
#   nuages 539, pluie 480`,
  syntax: `# locations moyennes, triées
moy = (df.groupby("meteo")["locations"]
         .mean().sort_values())
fig, ax = plt.subplots(figsize=(5.5, 3))
ax.barh(moy.index, moy)
# retirer les bordures inutiles
for c in ["top", "right", "left",
          "bottom"]:
    ax.spines[c].set_visible(False)
# retirer les petits traits
ax.tick_params(bottom=False, left=False)
# écrire la valeur au bout de la barre
for i, v in enumerate(moy):
    ax.text(v + 5, i, round(v))`,
  simulators: vizSims(['data-ink']),
  figures: [{
    title: 'De la réflexion à l’épuration : le même graphique en 6 étapes',
    intro: 'À chaque étape, une seule question : **cette encre aide-t-elle l’audience à voir le message ?** Sinon, on l’efface.',
    steps: [
      {
        title: 'Réfléchir avant de coder : qui regarde, que doit-il retenir ?',
        idea: 'Audience : le responsable du service de vélos, qui a 10 secondes. Message, écrit **avant** de tracer : « Les jours de pluie, on loue 12 % de vélos en moins » (480 contre 545 en moyenne les autres jours). Tout le reste découle de cette phrase.',
        after: { src: 'viz/story/a5-titre-message.png', caption: 'là où l’on veut arriver : le message se lit sans effort' },
      },
      {
        title: 'Choisir un graphique familier (principe de familiarité)',
        idea: 'Un graphique que l’audience lit **sans décoder**. Le camembert transforme 549, 539 et 480 en 35 %, 34 % et 31 % : l’écart disparaît. Des barres alignées se comparent d’un coup d’œil.',
        before: { src: 'viz/story/a0-camembert.png', caption: 'camembert : trois parts presque égales, impossible de voir la pluie' },
        after: { src: 'viz/story/a1-brut.png', caption: 'barres horizontales : on compare des longueurs' },
        code: `fig, ax = plt.subplots(figsize=(5, 2.6))
ax.barh(moy.index, moy)`,
      },
      {
        title: 'Effacer l’encre non-donnée',
        idea: '**Encre non-donnée** = de l’encre qui ne représente **aucune** donnée : les bordures du cadre (*spines*), les petits traits des graduations, la grille. Elle structure, mais elle fait du bruit.',
        before: { src: 'viz/story/a1-brut.png', caption: 'cadre, petits traits, grille : du bruit autour des barres' },
        after: { src: 'viz/story/a2-sans-non-donnee.png', caption: 'il ne reste que les barres, leurs noms et les nombres' },
        code: `for c in ["top", "right", "left", "bottom"]:
    ax.spines[c].set_visible(False)
ax.tick_params(bottom=False, left=False)
# (et ne pas ajouter ax.grid())`,
      },
      {
        title: 'Effacer l’encre-donnée redondante',
        idea: '**Encre-donnée redondante** = de l’encre qui montre une donnée **déjà montrée ailleurs**. Ici, les valeurs sont écrites au bout des barres : l’axe des x (0, 100… 500) les répète. Et des barres très épaisses ne disent rien de plus que des barres fines.',
        before: { src: 'viz/story/a2-sans-non-donnee.png', caption: 'les valeurs sont dites deux fois : au bout des barres et sur l’axe' },
        after: { src: 'viz/story/a3-sans-redondance.png', caption: 'axe des x retiré, barres affinées : chaque valeur dite une fois' },
        code: `ax.barh(moy.index, moy, height=0.45)
ax.set_xticks([])   # les valeurs sont écrites`,
      },
      {
        title: 'Guider le regard vers le message',
        idea: 'Tout en **gris**, et **une seule** barre en couleur : celle du message. L’œil la voit avant même de lire (attribut préattentif, voir la fiche Gestalt).',
        before: { src: 'viz/story/a3-sans-redondance.png', caption: 'tout est bleu : rien ne ressort' },
        after: { src: 'viz/story/a4-preattentif.png', caption: 'la pluie en rouge : l’œil y va directement' },
        code: `couleurs = ["#d62728", "#b0b0b0", "#b0b0b0"]
ax.barh(moy.index, moy, height=0.45,
        color=couleurs)`,
      },
      {
        title: 'Écrire le message dans le titre',
        idea: 'Le titre ne décrit pas le graphique (« Locations par météo »), il **dit la conclusion**. Un sous-titre plus discret précise ce qui est mesuré.',
        before: { src: 'viz/story/a4-preattentif.png', caption: 'titre descriptif : le lecteur doit conclure seul' },
        after: { src: 'viz/story/a5-titre-message.png', caption: 'titre = message, sous-titre = ce qui est mesuré' },
        code: `ax.text(0, 1.22, "Les jours de pluie, 12 % de"
        " locations en moins",
        transform=ax.transAxes,
        size=11, weight="bold")
ax.text(0, 1.08, "Locations moyennes par jour",
        transform=ax.transAxes, color="#555")`,
      },
    ],
  }],
  comparisons: [{
    title: 'Je veux épurer → cette encre, je la garde ?',
    headers: ['Élément du graphique', 'Type d’encre', 'Décision', 'Pourquoi'],
    rows: [
      ['les barres', 'encre-donnée', '**garder** (plus fines)', 'c’est la donnée elle-même'],
      ['les valeurs écrites au bout des barres', 'encre-donnée', '**garder**', 'le lecteur lit le nombre exact sans chercher sur l’axe'],
      ['l’axe des x (0, 100… 500)', 'encre-donnée **redondante**', 'retirer', 'il répète les valeurs déjà écrites'],
      ['des barres très épaisses', 'encre-donnée **redondante**', 'affiner (`height=0.45`)', 'plus d’encre pour la même information'],
      ['les bordures du cadre (*spines*)', 'encre **non-donnée**', 'retirer', 'ne représentent aucune valeur'],
      ['les petits traits des graduations', 'encre **non-donnée**', 'retirer', 'idem'],
      ['la grille', 'encre **non-donnée**', 'retirer', 'utile pour lire une valeur… qui est déjà écrite'],
      ['le titre-message', 'pas de la donnée, mais **le message**', '**garder**', 'c’est la raison d’être du graphique'],
    ],
    conclusion: '**Ratio d’encre-donnée** = encre qui montre la donnée ÷ encre totale. On l’augmente en retirant l’encre non-donnée, puis l’encre-donnée redondante — jamais la donnée elle-même.',
  }],
  pitfalls: ['Retirer l’axe des x **et** ne pas écrire les valeurs : le lecteur ne peut plus rien lire.', 'Commencer par le code : sans message écrit d’abord, on ne sait pas quoi mettre en avant ni quoi effacer.', 'Un camembert pour comparer des valeurs proches : les écarts deviennent invisibles.', 'Tout colorer « pour faire joli » : plus rien ne ressort.'],
  takeaways: ['1. Réfléchir : qui regarde, quel message (écrit en une phrase).', '2. Familiarité : un graphique que l’audience lit sans effort.', '3. Effacer l’encre **non-donnée** (bordures, graduations, grille).', '4. Effacer l’encre-donnée **redondante** (axe répété, barres épaisses).', '5. Guider le regard, et écrire le message dans le titre.'],
  related: ['story-gestalt', 'story-style', 'story-changement'],
  source: 'DataXp — Storytelling et design de l’information, chapitre 1 (sources/storytelling/dataxp-concevoir-pour-son-audience.pdf)',
});
