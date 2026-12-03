import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-dates',
  title: 'Manipuler les dates et heures',
  theme: 'python-core',
  tags: ['temps', 'types'],
  keywords: ['datetime', 'dates', 'strptime', 'strftime', 'timedelta', 'datetime', 'import datetime as dt', 'strptime', 'strftime', '%d', '%m', '%Y', '%B', '%A', '%H', '%M', 'timedelta', 'durée', 'does not match format', 'unconverted data remains', 'total_seconds'],
  summary: 'Créer des dates, convertir **chaîne ↔ date** avec `strptime` / `strftime`, et calculer des **durées** avec `timedelta`.',
  concept: `
- Le module **\`datetime\`** fournit les classes \`datetime.datetime\` (date et heure), \`datetime.time\` (heure seule) et \`datetime.timedelta\` (durée).
- **\`strptime\`** (avec un **p**, comme *parse*) convertit une **chaîne en datetime**. **\`strftime\`** (avec un **f**, comme *format*) fait l’inverse.
- Codes courants : \`%d\` (jour), \`%m\` (mois), \`%Y\` (année sur 4 chiffres), \`%B\` (mois en toutes lettres), \`%A\` (jour de la semaine), \`%H\` / \`%M\` (heure / minute sur 24 h).
- Soustraire deux datetime produit un **timedelta**, qui représente une **durée** plutôt qu’un instant.
- datetime et time supportent les **comparaisons** (\`>\`, \`<\`) : \`min()\` et \`max()\` fonctionnent sur des listes de dates.
`,
  syntax: `import datetime as dt
dt.datetime(annee, mois, jour, heure, minute)   # créer une date
dt.datetime.strptime(chaine, format)            # chaîne → date
objet_dt.strftime(format)                       # date → chaîne
date_fin - date_debut                           # durée
dt.timedelta(days=0, hours=0, minutes=0)        # créer une durée`,
  simulators: traceSims(['strptime', 'strftime', 'timedelta']),
  pitfalls: [
    'Le format de `strptime` doit correspondre **exactement** : sinon `ValueError: time data … does not match format`.',
    'Format trop court → `ValueError: unconverted data remains`.',
    '`%m` = mois, `%M` = minutes : ne pas les confondre.',
    '`%A` / `%B` donnent des noms **anglais** avec la locale par défaut.',
    'Une durée négative s’affiche `-1 day, 0:00:00`.',
  ],
  takeaways: ['strptime : p = parse (texte → date).', 'strftime : f = format (date → texte).', 'date − date = timedelta.'],
  mentalModel: {
    title: 'La règle',
    code: `# texte lu → date (p = parse)
commande = datetime.strptime("31/01/2024",
                             "%d/%m/%Y")
# date → texte affiché (f = format)
commande.strftime("%d/%m/%Y")
# délai en jours
(livraison - commande).days`,
    note: 'Tant qu’une date est un **texte**, on ne peut ni la trier correctement, ni calculer avec : `"10/01/2024" < "9/01/2024"` vaut `True`.',
  },
  comparisons: [{
    title: 'Je veux… → quel outil ?',
    data: `from datetime import datetime, timedelta
# date de commande : 31 janvier 2024
d1 = datetime(2024, 1, 31)
# date de livraison : 15 mars 2024
d2 = datetime(2024, 3, 15)`,
    headers: ['Je veux…', 'Code', 'Résultat'],
    rows: [
      ['transformer le texte « 31/01/2024 » en date', '`datetime.strptime("31/01/2024", "%d/%m/%Y")`', '`datetime(2024, 1, 31, 0, 0)`'],
      ['lire un texte qui n’est pas une date', '`datetime.strptime("pas une date", "%d/%m/%Y")`', '`ValueError: time data … does not match format`'],
      ['le nombre de jours entre deux dates', '`(d2 - d1).days`', '`44` : 1 jour (31 janv.) + 29 (févr. 2024) + 14 (mars)'],
      ['la durée en heures', '`(d2 - d1).total_seconds() / 3600`', '`1056.0` = 44 × 24'],
      ['une échéance à 30 jours', '`d1 + timedelta(days=30)`', '`2024-03-01` : 29 jours de février, puis le 1ᵉʳ mars'],
      ['une échéance à 1 mois', '`timedelta(months=1)`', '`TypeError` : `timedelta` ne connaît pas les mois'],
      ['l’année, le mois', '`d1.year`, `d1.month`', '`2024`, `1`'],
      ['le jour de la semaine', '`d1.weekday()` / `d1.strftime("%A")`', '`2` (lundi = 0) / `"Wednesday"`'],
      ['savoir quelle date est la plus ancienne', '`d1 < d2`', '`True`'],
      ['afficher la date pour un rapport', '`d1.strftime("%d/%m/%Y")`', '`"31/01/2024"`'],
    ],
    conclusion: 'Ne **jamais** comparer ou trier des dates écrites en texte : `"10/01/2024" < "9/01/2024"` vaut `True` (comparaison caractère par caractère). Convertir d’abord avec `strptime`.',
  }, {
    title: 'Je veux passer du texte à la date, ou l’inverse → strptime ou strftime ?',
    data: `commande = datetime(2024, 1, 31)
# p = parse (lire)  : texte → date
# f = format (écrire) : date → texte`,
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['lire une date écrite « 31/01/2024 » dans un fichier', '`datetime.strptime("31/01/2024", "%d/%m/%Y")`', 'un `datetime`', '`%d` jour, `%m` mois, `%Y` année sur 4 chiffres : le format décrit le texte **exactement**'],
      ['lire « 2024-01-31 » avec le mauvais format', '`datetime.strptime("2024-01-31", "%d/%m/%Y")`', '`ValueError: time data \'2024-01-31\' does not match format \'%d/%m/%Y\'`', 'il faut `"%Y-%m-%d"`'],
      ['afficher la date de commande dans un rapport', '`commande.strftime("%d/%m/%Y")`', '`"31/01/2024"`', 'une méthode de la date ; le format choisit l’affichage'],
      ['une étiquette « année-mois » pour regrouper', '`commande.strftime("%Y-%m")`', '`"2024-01"`', 'se trie correctement, même en texte'],
    ],
    conclusion: 'Calculer et trier sur des dates ; ne convertir en texte (`strftime`) qu’au moment d’afficher.',
  }],
  related: ['python-types', 'nettoyage-dates'],
  source: 'DataXp — Manipuler et analyser des données en Python, chapitre 4 (sources/python-core/dataxp-dates-et-heures-en-python.pdf)',
});
