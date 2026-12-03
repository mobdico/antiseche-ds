import { defineFiche } from '../../engine/types';
import { vizSims } from '../_lib/viz';

export default defineFiche({
  id: 'visu-courbes',
  title: 'Graphiques en courbes et séries temporelles',
  theme: 'analyse-visu',
  tags: ['graphiques', 'temps'],
  keywords: ['matplotlib', 'plot', 'séries temporelles', 'légende', 'import matplotlib.pyplot as plt', 'plt.plot', 'plt.show', 'plt.title', 'plt.xlabel', 'plt.ylabel', 'plt.legend', 'label', 'ticklabel_format', 'notation scientifique', '1e9', 'linéaire', 'exponentielle', 'logarithmique'],
  summary: 'Tracer l’évolution d’une valeur dans le temps avec `plt.plot()`, et habiller le graphique (titre, axes, légende).',
  concept: `
- Une **série temporelle** est une suite de valeurs ordonnées dans le temps. Par convention, le **temps est sur l’axe des x**.
- Un **graphique en courbes** relie des points par des lignes pour visualiser une évolution.
`,
  syntax: `import matplotlib.pyplot as plt
plt.plot(x, y)                         # tracer
plt.show()                             # afficher
plt.title("Mon titre")
plt.xlabel("..."), plt.ylabel("...")
plt.plot(x, y, label="..."); plt.legend()   # légende
plt.ticklabel_format(axis="y", style="plain")  # sans notation scientifique`,
  simulators: vizSims(['courbes', 'notation']),
  pitfalls: ['`plt.legend()` sans `label=` dans `plt.plot()` → légende vide (avertissement).', 'Le facteur `1e9` en haut de l’axe passe souvent inaperçu : préférer `style="plain"`.', 'Des dates serrées se chevauchent : `plt.xticks(rotation=45)`.'],
  takeaways: ['Temps → axe des x.', 'Titre + labels + légende.', 'Grands nombres : `ticklabel_format(style="plain")`.'],
  mentalModel: {
    title: 'La règle',
    code: `# « plt » : le graphique EN COURS
plt.plot(mois, ventes)
plt.title("Ventes 2024")

# « fig, ax » : on vise un graphique
fig, ax = plt.subplots()
ax.plot(mois, ventes)
ax.set_title("Ventes 2024")`,
    note: 'Les deux dessinent la même chose. Dès qu’il y a **plusieurs graphiques**, `fig, ax` évite de se tromper de cible.',
  },
  comparisons: [{
    title: 'Je veux habiller la courbe des ventes → plt.… ou ax.… ?',
    data: `mois   = ["janv", "févr", "mars", "avr"]
# k€
ventes = [120, 95, 140, 160]
objectif = [110, 110, 130, 130]`,
    headers: ['Je veux…', 'Style `plt`', 'Style `ax`'],
    rows: [
      ['tracer l’évolution des ventes', '`plt.plot(mois, ventes)`', '`ax.plot(mois, ventes)`'],
      ['un titre qui dit le message', '`plt.title("Ventes en hausse depuis mars")`', '`ax.set_title("Ventes en hausse depuis mars")`'],
      ['nommer l’axe vertical, avec l’unité', '`plt.ylabel("ventes (k€)")`', '`ax.set_ylabel("ventes (k€)")`'],
      ['faire partir l’axe de 0, pour ne pas exagérer les écarts', '`plt.ylim(0, 180)`', '`ax.set_ylim(0, 180)`'],
      ['comparer à l’objectif, avec une légende', '`plt.plot(mois, objectif, label="objectif")` puis `plt.legend()`', '`ax.plot(…, label="objectif")` puis `ax.legend()`'],
      ['ventes et objectif **côte à côte**, dans 2 graphiques', 'possible, mais il faut basculer avec `plt.subplot(1, 2, 1)`…', '`fig, axes = plt.subplots(1, 2)` puis `axes[0].plot(…)`, `axes[1].plot(…)`'],
    ],
    conclusion: 'Règle de passage : `plt.xxx(…)` devient `ax.set_xxx(…)` — sauf `plot`, `legend`, `grid`, `bar`, `scatter`, qui gardent leur nom.',
  }, {
    title: 'Je voulais un titre ou deux graphiques… → les erreurs du mélange',
    data: `fig, ax = plt.subplots()
ax.plot(mois, ventes)`,
    headers: ['Je voulais…', 'J’ai écrit', 'Erreur réelle', 'Correction'],
    rows: [
      ['un titre', '`ax.title("Ventes")`', '`TypeError: \'Text\' object is not callable`', '`ax.set_title("Ventes")` (`ax.title` est l’objet titre)'],
      ['nommer l’axe des mois', '`ax.xlabel("mois")`', '`AttributeError: \'Axes\' object has no attribute \'xlabel\'`', '`ax.set_xlabel("mois")`'],
      ['un titre, style plt', '`plt.set_title("…")`', '`AttributeError: module … has no attribute \'set_title\'`', '`plt.title("…")`'],
      ['deux graphiques côte à côte', '`fig, axes = plt.subplots(1, 2)` puis `axes.plot(…)`', '`AttributeError: \'numpy.ndarray\' object has no attribute \'plot\'`', '`axes[0].plot(…)` : `axes` contient **les deux** graphiques'],
    ],
  }],
  related: ['visu-nuages', 'story-changement'],
  source: 'DataXp — Introduction à la visualisation de données, chapitre 1 (sources/analyse-visu/dataxp-graphiques-en-courbes-et-series-temporelles.pdf)',
});
