import { defineFiche } from '../../engine/types';
import { vizSims } from '../_lib/viz';

export default defineFiche({
  id: 'visu-barres-histogrammes',
  title: 'Diagrammes en barres, histogrammes et distributions',
  theme: 'analyse-visu',
  tags: ['graphiques', 'distributions'],
  keywords: ['bar', 'barh', 'hist', 'bins', 'distribution', 'plt.bar', 'plt.barh', 'plt.xticks', 'ticks', 'labels', 'rotation', 'value_counts(bins=)', 'plt.hist', 'bins', 'distribution normale', 'asymétrique', 'table de fréquences groupée'],
  summary: 'Comparer des catégories avec des **barres**, et voir la **forme d’une distribution** avec un histogramme.',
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
#   nuages 539, pluie 480`,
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
  simulators: vizSims(['barres', 'histogramme']),
  pitfalls: ['`plt.barh(y, width)` : les arguments s’appellent `y` et `width`, pas `x` et `height`.', 'Le nombre de `bins` change l’impression visuelle : tester plusieurs valeurs.', 'Renommer les graduations avec `labels=` sans vérifier l’ordre peut mal étiqueter les barres.'],
  takeaways: ['Barres = catégories ; histogramme = intervalles.', '`bins` contrôle la finesse.', 'Normale vs asymétrique.'],
  related: ['visu-pandas-grilles', 'story-audience'],
  source: 'DataXp — Introduction à la visualisation de données, chapitre 3 (sources/analyse-visu/dataxp-diagrammes-barres-histogrammes-distributions.pdf)',
});
