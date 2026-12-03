import { defineFiche } from '../../engine/types';
import { vizSims } from '../_lib/viz';

export default defineFiche({
  id: 'story-changement',
  title: 'Raconter un changement dans le temps',
  theme: 'storytelling',
  tags: ['lisibilite', 'temps', 'graphiques'],
  keywords: ['subplots', 'axes', 'axhline', 'annotations', 'zip', 'plt.subplots(nrows=4, ncols=1)', 'axes[2]', 'for ax in axes', 'ax.text', 'axhline', 'xmin', 'xmax', 'linewidth', 'barre de progression', 'zip', 'histoire de données'],
  summary: 'Construire une **histoire** avec une grille de graphiques, cibler un graphique précis et annoter le changement.',
  concept: `
- Une **histoire de données** est une suite d’événements liés dans le temps qui montrent un **changement**, à la différence d’un graphique qui présente des faits statiques.
- **\`plt.subplots()\`** retourne une Figure et un **tableau d’Axes**, accessibles par indexation comme \`axes[0]\`.
- Une **boucle \`for\`** sur \`axes\` applique le même traitement à tous les graphiques ; **\`axes[2]\`** en cible un seul.
- **\`Axes.text()\`** ajoute du texte libre : titre, sous-titre, annotations.
- **\`Axes.axhline()\`** trace une ligne horizontale ; avec \`linewidth\`, elle simule une **barre de progression**.
- **\`zip()\`** parcourt plusieurs séquences en parallèle et s’arrête dès que la plus courte est épuisée.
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
  syntax: `# 4 graphiques empilés, même axe x
fig, axes = plt.subplots(nrows=4,
    ncols=1, figsize=(7, 6.5),
    sharex=True)
cols = ["temp", "humidite", "vent",
        "locations"]
# habiller TOUS les graphiques
for ax, col in zip(axes, cols):
    ax.plot(df["date"], df[col],
            color="#9a9a9a")
# mettre UN graphique en avant
axes[3].plot(df["date"],
    df["locations"], color="#d62728")
# souligner une période
axes[0].axhline(y=27, xmin=0.55,
    xmax=0.85, linewidth=6)`,
  simulators: vizSims(['subplots-story']),
  pitfalls: ['`xmin` / `xmax` de `axhline` sont des **fractions de largeur** (0 à 1), pas des valeurs de l’axe x.', '`zip(axes, colonnes)` coupe silencieusement si les longueurs diffèrent.'],
  takeaways: ['Tout en gris, l’essentiel en couleur.', 'Boucle pour le commun, index pour l’exception.', 'Annoter le changement.'],
  related: ['visu-courbes', 'labo-python'],
  source: 'DataXp — Storytelling et design de l’information, chapitre 2 (sources/storytelling/dataxp-raconter-un-changement-dans-le-temps.pdf)',
});
