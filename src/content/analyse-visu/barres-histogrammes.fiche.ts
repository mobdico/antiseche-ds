import { defineFiche } from '../../engine/types';
import { vizSims } from '../_lib/viz';

export default defineFiche({
  id: 'visu-barres-histogrammes',
  title: 'Diagrammes en barres, histogrammes et distributions',
  theme: 'analyse-visu',
  tags: ['graphiques', 'distributions'],
  keywords: ['bar', 'barh', 'hist', 'bins', 'distribution', 'plt.bar', 'plt.barh', 'plt.xticks', 'ticks', 'labels', 'rotation', 'value_counts(bins=)', 'plt.hist', 'bins', 'distribution normale', 'asymétrique', 'table de fréquences groupée'],
  summary: 'Comparer des catégories avec des **barres**, et voir la **forme d’une distribution** avec un histogramme.',
  message: '**Barres** pour comparer des **catégories** (une barre par météo) ; **histogramme** pour voir comment se **répartit** une colonne de nombres (une barre par **intervalle**, avec `bins`). On lit alors la forme : **normale** (centrée) ou **asymétrique** (une longue traîne).',
  concept: `
- Une **table de fréquences** : le résultat de \`Series.value_counts()\`, qui indique combien de fois chaque valeur apparaît.
- Une **table de fréquences groupée** : on regroupe les valeurs numériques en **intervalles égaux** avec \`bins\` quand il y a trop de valeurs uniques.
- Un **histogramme** : une variante du diagramme en barres **sans espace** entre les barres, où chaque barre représente un **intervalle**.
- **Distribution normale** : la plupart des valeurs au milieu, de moins en moins vers les extrémités.
- **Distribution asymétrique** : les valeurs s’accumulent d’un côté, avec une **longue traîne** de l’autre.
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
#   nuages 539, pluie 480
# trajets : 1 000 trajets
#   taille   171   (cm, du cycliste)
#   duree    10.7  (min, médiane)`,
  syntax: `# locations moyennes par météo
moy = (df.groupby("meteo")
         ["locations"].mean())
# comparer des catégories : barres
plt.bar(moy.index, moy)
# libellés longs : barres horizontales
plt.barh(moy.index, moy)
# la forme d’une distribution
plt.hist(df["locations"], bins=10)
# la même chose, en tableau
df["locations"].value_counts(bins=5)`,
  figures: [{
    title: 'Des valeurs brutes à la forme de la distribution',
    steps: [
      {
        title: 'Trop de valeurs uniques → regrouper en intervalles',
        idea: '60 jours, **55 valeurs différentes** de locations : une barre par valeur ne montre rien (presque toutes valent 1). En regroupant en **5 intervalles égaux**, on voit que la tranche la plus fréquente est 556 à 664 locations (21 jours sur 60).',
        before: { src: 'viz/visu/b-valeurs-uniques.png', caption: '`value_counts()` : une barre par valeur, illisible' },
        after: { src: 'viz/visu/b-histogramme.png', caption: '`plt.hist(…, bins=5)` : 6, 11, 13, 21, 9 jours' },
        code: `# la même chose en tableau :
df["locations"].value_counts(bins=5)
# en graphique : barres collées
plt.hist(df["locations"], bins=5)`,
      },
      {
        title: 'Lire la forme : normale ou asymétrique',
        idea: '**Normale** : la plupart des valeurs au milieu, de moins en moins vers les bords (moyenne ≈ médiane). **Asymétrique** : les valeurs s’entassent d’un côté, avec une **longue traîne** de l’autre (la moyenne est tirée vers la traîne).',
        tags: ['Normale', 'Asymétrique'],
        before: { src: 'viz/visu/b-normale.png', caption: 'taille : moyenne 171,4 cm, médiane 171 cm' },
        after: { src: 'viz/visu/b-asymetrique.png', caption: 'durée : médiane 10,7 min, moyenne 12,9 min, max 57 min' },
        code: `plt.hist(trajets["taille"], bins=18)
plt.hist(trajets["duree"], bins=20)
# asymétrique : moyenne > médiane
trajets["duree"].mean()    # 12.9
trajets["duree"].median()  # 10.7`,
      },
    ],
  }],
  simulators: vizSims(['barres', 'histogramme']),
  pitfalls: ['`plt.barh(y, width)` : les arguments s’appellent `y` et `width`, pas `x` et `height`.', 'Le nombre de `bins` change l’impression visuelle : tester plusieurs valeurs.', 'Renommer les graduations avec `labels=` sans vérifier l’ordre peut mal étiqueter les barres.'],
  takeaways: ['Barres = catégories ; histogramme = intervalles.', '`bins` contrôle la finesse.', 'Normale vs asymétrique.'],
  related: ['visu-pandas-grilles', 'story-audience'],
  source: 'DataXp — Introduction à la visualisation de données, chapitre 3 (sources/analyse-visu/dataxp-diagrammes-barres-histogrammes-distributions.pdf)',
});
