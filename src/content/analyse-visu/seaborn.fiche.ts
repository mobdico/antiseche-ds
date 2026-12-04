import { defineFiche } from '../../engine/types';
import { vizSims } from '../_lib/viz';

export default defineFiche({
  id: 'visu-seaborn',
  title: 'Seaborn et les graphiques relationnels',
  theme: 'analyse-visu',
  tags: ['graphiques', 'lisibilite'],
  keywords: ['seaborn', 'scatterplot', 'relplot', 'hue', 'facettes', 'import seaborn as sns', 'sns.set_theme', 'sns.scatterplot', 'hue', 'palette', 'size', 'sizes', 'style', 'sns.relplot', 'col', 'facettes', 'move_legend'],
  summary: 'Encoder plusieurs variables sur un même graphique (couleur, taille, forme) et séparer en **facettes**.',
  message: 'Seaborn ajoute des **variables** à un nuage de points sans code en plus : `hue` = **couleur**, `size` = **taille**, `style` = **forme**, et `relplot(col=…)` **sépare** en un graphique par groupe. Chaque encodage en plus coûte de la lisibilité : en choisir un ou deux.',
  concept: `
- **Seaborn** est une librairie construite **au-dessus de matplotlib** : des graphiques plus riches avec moins de code.
- Un **graphique relationnel** montre les relations entre plusieurs variables en combinant **position, couleur, taille, forme et séparation spatiale**.
- **\`hue\`** ajoute une variable représentée par la **couleur** des points.
- **\`size\`** ajoute une variable représentée par la **taille**, avec \`sizes\` pour contrôler l’étendue.
- **\`style\`** ajoute une variable représentée par la **forme** des marqueurs.
- Pour séparer en sous-graphiques, on peut créer une grille avec \`plt.subplots()\` et passer chaque axe avec \`ax=\` ; **\`sns.relplot(..., col=...)\`** le fait en une ligne.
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
  syntax: `sns.set_theme()
# locations selon la température
sns.scatterplot(data=df, x="temp",
                y="locations")
# + une couleur par saison
sns.scatterplot(data=df, x="temp",
    y="locations", hue="saison")
# + une forme par météo
sns.scatterplot(data=df, x="temp",
    y="locations", style="meteo")
# un graphique par saison
sns.relplot(data=df, x="temp",
    y="locations", col="saison")`,
  figures: [{
    title: 'Ajouter une variable à la fois',
    intro: 'Le même nuage temp × locations ; à chaque étape, **une** variable de plus.',
    steps: [
      {
        title: '`hue` : une couleur par saison',
        idea: 'Le nuage seul montre la relation temp → locations. Avec `hue="saison"`, on voit en plus que les jours de printemps sont en haut à droite.',
        before: { src: 'viz/visu/s-simple.png', caption: 'deux variables : temp et locations' },
        after: { src: 'viz/visu/s-hue.png', caption: '+ saison en couleur' },
        code: `sns.scatterplot(data=df, x="temp",
    y="locations", hue="saison")`,
      },
      {
        title: '`size` : la taille du point',
        idea: '`size="vent"` fait grossir les points des jours venteux ; `sizes=(10, 150)` règle la plus petite et la plus grande taille. Ici, aucun motif net : le vent pèse peu (r = 0,14).',
        before: { src: 'viz/visu/s-hue.png', caption: 'saison en couleur' },
        after: { src: 'viz/visu/s-size.png', caption: '+ vent en taille' },
        code: `sns.scatterplot(data=df, x="temp",
    y="locations", hue="saison",
    size="vent", sizes=(10, 150))`,
      },
      {
        title: '`style` : la forme du marqueur',
        idea: '`style="meteo"` donne une forme par météo. Couleur + forme, c’est déjà beaucoup : au-delà, le graphique devient illisible.',
        before: { src: 'viz/visu/s-hue.png', caption: 'saison en couleur' },
        after: { src: 'viz/visu/s-style.png', caption: '+ météo en forme : déjà chargé' },
        code: `sns.scatterplot(data=df, x="temp",
    y="locations", hue="saison",
    style="meteo")`,
      },
      {
        title: '`relplot(col=…)` : séparer au lieu d’empiler',
        idea: 'Plutôt que d’entasser les encodages, on **sépare** : un graphique par saison, la météo en couleur. Chaque case reste simple.',
        before: { src: 'viz/visu/s-style.png', caption: 'tout sur un graphique' },
        after: { src: 'viz/visu/s-relplot.png', caption: 'un graphique par saison, météo en couleur' },
        code: `sns.relplot(data=df, x="temp",
    y="locations", col="saison",
    hue="meteo")`,
      },
    ],
  }],
  simulators: vizSims(['seaborn', 'relplot']),
  pitfalls: ['Trop d’encodages à la fois (hue + size + style) rendent le graphique illisible : choisir.', 'La légende peut masquer les points : `sns.move_legend(ax, "upper left", bbox_to_anchor=(1, 1))`.', '`relplot` crée sa propre figure : ne pas l’appeler après `plt.figure()`.'],
  takeaways: ['data=, x=, y= + hue / size / style.', 'relplot(col=) pour comparer des groupes.', 'Seaborn = matplotlib simplifié.'],
  related: ['visu-nuages', 'visu-pandas-grilles'],
  source: 'DataXp — Introduction à la visualisation de données, chapitre 5 (sources/analyse-visu/dataxp-seaborn-graphiques-relationnels.pdf)',
});
