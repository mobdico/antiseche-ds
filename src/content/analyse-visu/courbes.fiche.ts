import { defineFiche } from '../../engine/types';
import { vizSims } from '../_lib/viz';

export default defineFiche({
  id: 'visu-courbes',
  title: 'Graphiques en courbes et séries temporelles',
  theme: 'analyse-visu',
  tags: ['graphiques', 'temps'],
  keywords: ['matplotlib', 'plot', 'séries temporelles', 'légende', 'import matplotlib.pyplot as plt', 'plt.plot', 'plt.show', 'plt.title', 'plt.xlabel', 'plt.ylabel', 'plt.legend', 'label', 'ticklabel_format', 'notation scientifique', '1e9', 'linéaire', 'exponentielle', 'logarithmique'],
  summary: 'Tracer l’évolution d’une valeur dans le temps avec `plt.plot()`, et habiller le graphique (titre, axes, légende).',
  message: 'Le **temps va sur l’axe des x**, et la courbe montre une **évolution** : on la lit d’abord par sa **forme** (linéaire, exponentielle, logarithmique), puis on l’habille — titre qui dit le message, axes nommés avec l’unité, légende — pour qu’elle se comprenne sans explication.',
  concept: `
- Une **série temporelle** est une suite de valeurs ordonnées dans le temps. Par convention, le **temps est sur l’axe des x**.
- Un **graphique en courbes** relie des points par des lignes pour visualiser une évolution.
- Un point se note **(x, y)** : x = position horizontale (le mois), y = position verticale (les ventes). Les deux axes se croisent à l’**origine**.
- **Croissance linéaire** : rythme constant. **Exponentielle** : s’accélère. **Logarithmique** : ralentit.
`,
  data: `mois = ["janv", "févr", "mars", "avr"]
# ventes du mois (k€)
ventes = [120, 95, 140, 160]
objectif = [110, 110, 130, 130]`,
  syntax: `# les ventes, mois par mois
plt.plot(mois, ventes, label="ventes")
# comparer à l’objectif
plt.plot(mois, objectif,
         label="objectif")
plt.legend()
plt.title("Ventes 2024 (k€)")
plt.show()
# plusieurs graphiques : viser un ax
fig, ax = plt.subplots()
ax.plot(mois, ventes)
ax.set_title("Ventes 2024")`,
  figures: [{
    title: 'Lire puis habiller une courbe',
    intro: 'Une courbe se lit par sa **forme**, et ne se comprend seule que si elle est **habillée**.',
    steps: [
      {
        title: 'Reconnaître la forme d’une croissance',
        idea: '**Linéaire** : le même pas à chaque mois (une droite). **Exponentielle** : ça s’accélère (on multiplie chaque mois). **Logarithmique** : ça ralentit (on gagne de moins en moins).',
        after: { src: 'viz/visu/c-croissances.png', caption: '12 mois d’abonnés : 600, 932 et 671 au bout d’un an, mais trois histoires différentes' },
        code: `mois = np.arange(1, 13)
plt.plot(mois, 50 * mois)          # linéaire
plt.plot(mois, 40 * 1.3 ** mois)   # exponentielle
plt.plot(mois, 250 * np.log(mois) + 50)  # log`,
      },
      {
        title: 'Habiller : titre, axes, légende, axe à 0',
        idea: 'Sans titre, sans unité et sans légende, on ne sait ni ce qu’on regarde ni quelle courbe est l’objectif. Et un axe qui commence à 95 **exagère** la chute de février.',
        before: { src: 'viz/visu/c-brut.png', caption: 'deux courbes muettes, axe qui démarre à 95' },
        after: { src: 'viz/visu/c-habille.png', caption: 'le titre dit le message, la légende nomme chaque courbe' },
        code: `plt.plot(mois, ventes, label="ventes")
plt.plot(mois, objectif, label="objectif",
         linestyle="--")
plt.title("Ventes 2024 : au-dessus de "
          "l’objectif depuis mars")
plt.ylabel("ventes (k€)")
plt.ylim(0, 180)
plt.legend()`,
      },
    ],
  }],
  simulators: vizSims(['courbes', 'notation']),
  pitfalls: ['`plt.legend()` sans `label=` dans `plt.plot()` → légende vide (avertissement).', 'Le facteur `1e9` en haut de l’axe passe souvent inaperçu : préférer `style="plain"`.', 'Des dates serrées se chevauchent : `plt.xticks(rotation=45)`.'],
  takeaways: ['Les deux dessinent la même chose. Dès qu’il y a **plusieurs graphiques**, `fig, ax` évite de se tromper de cible.', 'Temps → axe des x.', 'Titre + labels + légende.', 'Grands nombres : `ticklabel_format(style="plain")`.'],
  comparisons: [{
    title: 'Je veux habiller la courbe des ventes → plt.… ou ax.… ?',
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
