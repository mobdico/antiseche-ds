import { defineFiche } from '../../engine/types';
import { vizSims } from '../_lib/viz';

export default defineFiche({
  id: 'story-audience',
  title: 'Concevoir pour son audience : ratio d’encre-donnée',
  theme: 'storytelling',
  tags: ['lisibilite', 'graphiques'],
  keywords: ['data-ink', 'interface OO', 'spines', 'annotations', 'fig, ax = plt.subplots()', 'Figure', 'Axes', 'ax.barh', 'figsize', 'spines', 'set_visible', 'tick_params', 'ax.text', 'ratio encre-donnée', 'data-ink ratio', 'familiarité'],
  summary: 'Choisir un graphique familier, utiliser l’interface objet de matplotlib et **effacer tout ce qui n’est pas de la donnée**.',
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
  pitfalls: ['Retirer l’axe des x **et** ne pas écrire les valeurs : le lecteur ne peut plus rien lire.', 'Des barres trop épaisses sont de l’encre redondante.'],
  takeaways: ['Figure = toile, Axes = graphique.', 'Effacer bordures et graduations inutiles.', 'Écrire les valeurs plutôt qu’un axe.'],
  related: ['story-style'],
  source: 'DataXp — Storytelling et design de l’information, chapitre 1 (sources/storytelling/dataxp-concevoir-pour-son-audience.pdf)',
});
