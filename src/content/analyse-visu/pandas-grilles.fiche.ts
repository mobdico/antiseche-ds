import { defineFiche } from '../../engine/types';
import { vizSims } from '../_lib/viz';

export default defineFiche({
  id: 'visu-pandas-grilles',
  title: 'Visualisation avec pandas et grilles de graphiques',
  theme: 'analyse-visu',
  tags: ['graphiques', 'lisibilite'],
  keywords: ['pandas plot', 'subplot', 'small multiples', 'figsize', 'serie.plot.hist', 'plot.bar', 'plot.barh', 'plot.line', 'df.plot.scatter', 'plt.subplot', 'nrows', 'ncols', 'index', 'plt.figure', 'figsize', 'small multiple', 'xlim', 'ylim'],
  summary: 'Tracer directement depuis une Series ou un DataFrame, et comparer des groupes avec une **grille de graphiques**.',
  message: 'pandas trace **directement** depuis une colonne (`serie.plot.hist()`, `df.plot.scatter()`) ; pour **comparer des groupes**, on fait une **grille** de petits graphiques identiques (`plt.subplot`) qui partagent les **mêmes échelles** — sinon la comparaison est fausse.',
  concept: `
- Les **méthodes de tracé de pandas** (\`Series.plot.hist()\`, \`.bar()\`, \`.barh()\`, \`.line()\`) génèrent des graphiques Matplotlib directement, sans \`plt.hist()\` ni \`plt.bar()\`.
- Une **grille de graphiques** (*small multiples*) : des graphiques similaires partageant les **mêmes échelles**, pour faciliter la comparaison.
- **\`plt.subplot(nrows, ncols, index)\`** crée un graphique à la position \`index\` dans une grille ; les index se comptent de gauche à droite puis de haut en bas (en commençant à **1**).
- **\`plt.figure(figsize=(largeur, hauteur))\`** contrôle la taille de la figure entière, utile pour aérer une grille.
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
  syntax: `# un histogramme, sans plt.hist
df["locations"].plot.hist()
# combien de jours par météo
df["meteo"].value_counts().plot.barh()
# un nuage, directement depuis df
df.plot.scatter(x="temp", y="locations")
# une grille 1 × 3 : une saison par case
plt.figure(figsize=(9, 3))
for i, s in enumerate(["hiver",
                "printemps", "été"]):
    plt.subplot(1, 3, i + 1)
    sous = df[df["saison"] == s]
    plt.scatter(sous["temp"],
                sous["locations"])`,
  figures: [{
    title: 'D’un seul graphique à une grille comparable',
    steps: [
      {
        title: 'Un graphique par groupe : la grille',
        idea: 'Tous les jours dans un seul nuage : on voit la tendance, mais pas la différence entre saisons. Une **grille 1 × 3** (une saison par case) montre chaque groupe séparément.',
        before: { src: 'viz/visu/g-un-seul.png', caption: 'un seul nuage : les saisons sont mélangées' },
        after: { src: 'viz/visu/g-grille-libre.png', caption: '`plt.subplot(1, 3, i + 1)` : une saison par case' },
        code: `plt.figure(figsize=(9, 3))
for i, s in enumerate(["hiver",
                "printemps", "été"]):
    plt.subplot(1, 3, i + 1)
    sous = df[df["saison"] == s]
    plt.scatter(sous["temp"],
                sous["locations"])`,
      },
      {
        title: 'Mêmes échelles, sinon on compare mal',
        idea: 'Chaque case choisit ses propres axes : le printemps (571 à 772 locations) **semble** aussi bas que l’hiver. Avec les **mêmes limites** partout, on voit que le printemps est nettement au-dessus.',
        before: { src: 'viz/visu/g-grille-libre.png', caption: 'axes différents : le printemps semble comparable' },
        after: { src: 'viz/visu/g-grille-commune.png', caption: 'mêmes `xlim` / `ylim` : le printemps est au-dessus' },
        code: `    # dans la boucle, pour chaque case :
    plt.xlim(8, 27)
    plt.ylim(200, 800)`,
      },
    ],
  }],
  simulators: vizSims(['pandas-plot', 'subplot']),
  pitfalls: ['`plt.subplot` compte à partir de **1**, pas de 0.', 'Sans échelles communes (`xlim`, `ylim`), une grille compare mal : des écarts semblent grands ou petits à tort.', 'Appeler `plt.figure(figsize=...)` **avant** les `subplot`.'],
  takeaways: ['`serie.plot.<type>()`.', 'subplot(lignes, colonnes, index à partir de 1).', 'Mêmes échelles pour comparer.'],
  related: ['visu-barres-histogrammes', 'visu-seaborn'],
  source: 'DataXp — Introduction à la visualisation de données, chapitre 4 (sources/analyse-visu/dataxp-visualisation-pandas-grilles-graphiques.pdf)',
});
