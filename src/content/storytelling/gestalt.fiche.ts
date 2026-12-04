import { defineFiche } from '../../engine/types';

export default defineFiche({
  id: 'story-gestalt',
  title: 'Guider le regard : Gestalt et attributs préattentifs',
  theme: 'storytelling',
  tags: ['lisibilite', 'graphiques'],
  keywords: ['Gestalt', 'proximité', 'similarité', 'enclosure', 'connexion', 'attribut préattentif', 'préattentif', 'couleur', 'taille', 'forme',
    'axvspan', 'groupe', 'regard', 'parcimonie', 'dumbbell'],
  summary: 'L’œil **regroupe** tout seul ce qui est proche, semblable, entouré ou relié, et **remarque** une couleur ou une taille différente avant de lire : on s’en sert pour faire voir le bon groupe, et la bonne valeur.',
  message: 'Le cerveau forme des **groupes** sans qu’on le lui demande : ce qui est **proche**, ce qui se **ressemble**, ce qui est **entouré**, et surtout ce qui est **relié par un trait** (la connexion l’emporte sur la proximité et la similarité). Une couleur ou une taille différente (**attribut préattentif**) attire l’œil avant la lecture : en utiliser **une seule**, pour le message.',
  concept: `
- **Proximité** : des éléments proches les uns des autres sont perçus comme un même groupe. Un espace vide **sépare** des groupes.
- **Similarité** : des éléments qui se ressemblent (couleur, forme, taille) sont perçus comme un même groupe, même s’ils sont dispersés.
- **Enclosure** : des éléments entourés par une même forme (un cadre, une zone colorée) sont perçus comme un même groupe.
- **Connexion** : des éléments reliés par une ligne ou une flèche sont perçus comme un même groupe. Ce principe est **plus fort** que la proximité et la similarité : un trait **annule** les groupes qu’elles formaient.
- **Attributs préattentifs** : couleur, taille, forme… ce que le cerveau remarque **avant** l’attention consciente. Utiles pour guider le regard, mais **avec parcimonie** : si tout ressort, rien ne ressort.
`,
  useCase: 'Montrer qu’il y a trois saisons dans un tableau de 9 barres, faire voir les jours de pluie dans un nuage de points, encadrer une période, comparer l’hiver et l’été pour chaque météo, attirer l’œil sur une seule barre.',
  data: `# df : 60 jours de locations de vélos
# (voir les fiches Graphiques)
# moyennes par saison × météo :
#            soleil  nuages  pluie
# hiver         440     425    513
# printemps     671     643    594
# été           517     532    419
# par météo : soleil 549, nuages 539,
#             pluie 480`,
  syntax: `# PROXIMITÉ : un trou entre les groupes
pos = [0, 1, 2,  4, 5, 6,  8, 9, 10]
ax.barh(pos, valeurs)
# SIMILARITÉ : même couleur = même groupe
ax.scatter(sec["temp"], sec["locations"],
           color="#b0b0b0")
ax.scatter(pluie["temp"],
           pluie["locations"], color="orange")
# ENCLOSURE : entourer une période
ax.axvspan(debut, fin, color="#ffe8a3")
# CONNEXION : relier deux points
ax.plot([hiver, ete], [i, i])
# PRÉATTENTIF : une seule couleur vive
ax.barh(moy.index, moy,
        color=["red", "grey", "grey"])`,
  figures: [{
    title: 'Les 4 principes de Gestalt, puis l’attribut préattentif',
    intro: 'Mêmes données, même type de graphique : seul le **regroupement visuel** change, et avec lui ce que l’on comprend.',
    steps: [
      {
        title: 'Proximité : un espace vide sépare des groupes',
        idea: 'Neuf barres régulièrement espacées se lisent comme **une seule liste** : il faut lire chaque étiquette pour retrouver les saisons. En laissant un **trou** entre les saisons, l’œil voit 3 groupes de 3 avant de lire.',
        before: { src: 'viz/story/g-proximite-avant.png', caption: '9 barres collées : une liste, pas des groupes' },
        after: { src: 'viz/story/g-proximite-apres.png', caption: 'un trou entre les saisons : 3 groupes visibles' },
        code: `# positions : 0 1 2 | 4 5 6 | 8 9 10
pos = [g * 4 + k for g in range(3)
                 for k in range(3)]
ax.barh(pos, valeurs)`,
      },
      {
        title: 'Similarité : ce qui se ressemble forme un groupe',
        idea: 'Tous les points de la même couleur se confondent. En donnant **une couleur** aux jours de pluie (et du gris au reste), ces points forment un groupe, même dispersés dans le nuage.',
        before: { src: 'viz/story/g-similarite-avant.png', caption: 'tous bleus : impossible de voir la pluie' },
        after: { src: 'viz/story/g-similarite-apres.png', caption: 'la pluie en orange : un groupe, à température égale plus bas' },
        code: `pluie = df[df["meteo"] == "pluie"]
sec = df[df["meteo"] != "pluie"]
ax.scatter(sec["temp"], sec["locations"],
           color="#b0b0b0", label="sec")
ax.scatter(pluie["temp"],
           pluie["locations"],
           color="orange", label="pluie")`,
      },
      {
        title: 'Enclosure : entourer, c’est regrouper',
        idea: 'Une **zone colorée** autour d’une période en fait un bloc : on voit d’un coup que le printemps est le haut de la courbe, sans repérer les dates une à une.',
        before: { src: 'viz/story/g-enclosure-avant.png', caption: 'une courbe : où commence le printemps ?' },
        after: { src: 'viz/story/g-enclosure-apres.png', caption: 'la période entourée forme un groupe' },
        code: `d0 = df["date"].iloc[20]   # 21/03
d1 = df["date"].iloc[39]   # 09/04
ax.axvspan(d0, d1, color="#ffe8a3")
ax.text(d0, 760, "printemps")`,
      },
      {
        title: 'Connexion : le trait l’emporte sur tout le reste',
        idea: 'Sans trait, la **similarité** forme deux groupes (les points bleus = hiver, les orange = été). Dès qu’un **trait relie** l’hiver et l’été de chaque météo, on ne voit plus deux couleurs mais **trois paires** : la connexion annule la similarité et la proximité. On lit alors l’évolution de chaque météo, et la pluie qui recule.',
        before: { src: 'viz/story/g-connexion-avant.png', caption: 'points isolés : on lit « les bleus » et « les orange »' },
        after: { src: 'viz/story/g-connexion-apres.png', caption: 'reliés : on lit 3 évolutions hiver → été' },
        code: `for i, m in enumerate(["soleil", "nuages",
                       "pluie"]):
    ax.plot([tab.loc["hiver", m],
             tab.loc["été", m]], [i, i],
            color="#555555")`,
      },
      {
        title: 'Attribut préattentif : une seule chose ressort',
        idea: 'Une couleur, une taille ou une forme **différente** se voit avant toute lecture. Avec trois couleurs vives, l’œil hésite ; avec **du gris et une seule couleur**, il va droit au message. À utiliser avec parcimonie.',
        before: { src: 'viz/story/g-preattentif-avant.png', caption: 'trois couleurs vives : tout attire, rien ne ressort' },
        after: { src: 'viz/story/g-preattentif-apres.png', caption: 'gris + une couleur : l’œil voit la pluie d’abord' },
        code: `couleurs = ["#d62728", "#b0b0b0", "#b0b0b0"]
ax.barh(moy.index, moy, color=couleurs)`,
      },
    ],
  }],
  comparisons: [{
    title: 'Je veux… → quel principe ?',
    headers: ['Je veux…', 'Principe', 'Outil matplotlib', 'Ce que l’œil fait'],
    rows: [
      ['séparer des groupes de barres (les saisons)', '**proximité**', 'des positions avec un trou ; `barh(..., left=…)` pour deux graphiques côte à côte', 'il voit des blocs avant de lire les noms'],
      ['faire voir une catégorie dispersée (la pluie)', '**similarité**', 'une couleur pour la catégorie, gris pour le reste', 'il rassemble les points de même couleur'],
      ['isoler une période ou une zone', '**enclosure**', '`ax.axvspan(debut, fin)`, un cadre', 'il traite la zone comme un bloc'],
      ['montrer une évolution entre deux états', '**connexion**', '`ax.plot([a, b], [y, y])`, une flèche `annotate`', 'il lit des paires reliées — plus fort que couleur et proximité'],
      ['attirer l’œil sur **une** valeur', '**attribut préattentif**', '`color=` une seule couleur vive, ou une taille plus grande', 'il la voit avant la lecture consciente'],
    ],
    conclusion: 'Ordre de force : la **connexion** gagne sur la proximité et la similarité. Et un seul attribut préattentif par message.',
  }],
  pitfalls: [
    'Des barres régulièrement espacées alors qu’il y a des groupes : l’œil ne les voit pas.',
    'Relier par une ligne des points qui ne vont pas ensemble : la connexion crée un groupe **faux**, plus fort que les couleurs.',
    'Une couleur par catégorie « pour faire joli » : la similarité ne dit plus rien, et le préattentif est gaspillé.',
    'Plusieurs couleurs vives sur un graphique de présentation : si tout ressort, rien ne ressort.',
  ],
  takeaways: [
    'Proche = groupe ; semblable = groupe ; entouré = groupe ; **relié = groupe, et ça gagne**.',
    'Préattentif (couleur, taille, forme) : vu avant la lecture.',
    'Gris pour le contexte, **une** couleur pour le message.',
  ],
  related: ['story-audience', 'story-style', 'story-changement'],
  source: 'DataXp — Storytelling et design de l’information, chapitre 3 (sources/storytelling/dataxp-principes-gestalt-attributs-preattentifs.pdf)',
});
