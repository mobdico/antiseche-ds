import { defineFiche } from '../../engine/types';
import { vizSims } from '../_lib/viz';

export default defineFiche({
  id: 'visu-nuages',
  title: 'Nuages de points et corrélations',
  theme: 'analyse-visu',
  tags: ['graphiques', 'distributions'],
  keywords: ['scatter', 'corrélation', 'pearson', 'matplotlib', 'plt.scatter', 'corr', 'df.corr()', 'Pearson', 'r', 'corrélation positive', 'corrélation négative', 'causalité', 'xticks rotation'],
  summary: 'Visualiser la relation entre deux variables avec `plt.scatter()` et la mesurer avec le **coefficient de Pearson**.',
  message: 'Un **nuage de points** montre si deux colonnes bougent ensemble ; le **r de Pearson** le chiffre entre −1 et 1 : le **signe** donne le sens, la **distance à 0** la force. Mais corrélation n’est pas causalité, et une catégorie codée en nombres donne un signe **arbitraire**.',
  concept: `
- **La corrélation** : une relation statistique entre deux colonnes, **positive** (elles augmentent ensemble) ou **négative** (l’une augmente quand l’autre diminue).
- **Le coefficient de Pearson (r)** : une valeur entre **−1 et 1** qui mesure la force d’une corrélation, indépendamment de son signe.
- **La corrélation n’implique pas la causalité** : deux colonnes peuvent varier ensemble sans lien de cause à effet direct.
- Les colonnes **catégorielles encodées avec des nombres** (comme \`weathersit\`) s’interprètent avec prudence : le signe de leur corrélation dépend d’un encodage arbitraire.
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
  syntax: `# chaleur et locations : liées ?
plt.scatter(df["temp"], df["locations"])
# le chiffrer : r entre −1 et 1
df["temp"].corr(df["locations"])
# 0.94 : très liées, dans le même sens
df["humidite"].corr(df["locations"])
# −0.78 : liées, en sens inverse
# toutes les paires d’un coup
df[["temp", "humidite", "vent",
    "locations"]].corr()`,
  figures: [{
    title: 'Voir, puis chiffrer une relation',
    steps: [
      {
        title: 'Positive, négative, ou presque rien',
        idea: 'Les points montent ensemble : r **proche de 1**. L’un monte quand l’autre descend : r **négatif**. Un nuage sans direction : r **proche de 0**.',
        after: { src: 'viz/visu/n-trois-r.png', caption: 'temp 0,94 (forte, même sens) ; humidité −0,78 (forte, sens inverse) ; vent 0,14 (faible)' },
        code: `for col in ["temp", "humidite", "vent"]:
    r = df[col].corr(df["locations"])
    plt.scatter(df[col], df["locations"])`,
      },
      {
        title: 'Une catégorie codée en nombres : le signe ne veut rien dire',
        idea: 'Coder la météo 1 = soleil … 3 = pluie donne r = −0,18 ; coder 1 = pluie … 3 = soleil donne **+0,18**. Mêmes données, signe inversé : c’est le **choix du code** qui décide, pas la météo. Comparer plutôt les moyennes par groupe.',
        tags: ['Code 1', 'Code 2'],
        before: { src: 'viz/visu/n-code-1.png', caption: 'soleil = 1, nuages = 2, pluie = 3 : r = −0,18' },
        after: { src: 'viz/visu/n-code-2.png', caption: 'pluie = 1, nuages = 2, soleil = 3 : r = +0,18' },
        code: `code = df["meteo"].map({"soleil": 1,
         "nuages": 2, "pluie": 3})
code.corr(df["locations"])   # -0.18
# mieux : une moyenne par météo
df.groupby("meteo")["locations"].mean()`,
      },
    ],
  }],
  simulators: vizSims(['scatter', 'pearson']),
  pitfalls: ['r ≈ 0 ne veut pas dire « aucune relation » : seulement **aucune relation linéaire** (voir la parabole).', 'Corrélation ≠ causalité.', '`df.corr()` sur des colonnes de texte → erreur en pandas 2+ : `df.corr(numeric_only=True)`.'],
  takeaways: ['|r| proche de 1 = relation forte.', 'Signe = sens de la relation.', 'Toujours regarder le nuage, pas seulement r.'],
  related: ['visu-courbes', 'visu-seaborn'],
  source: 'DataXp — Introduction à la visualisation de données, chapitre 2 (sources/analyse-visu/dataxp-nuages-de-points-et-correlations.pdf)',
});
