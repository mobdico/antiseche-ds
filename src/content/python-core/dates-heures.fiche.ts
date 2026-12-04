import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-dates',
  title: 'Manipuler les dates et heures',
  theme: 'python-core',
  tags: ['temps', 'types'],
  keywords: ['datetime', 'dates', 'strptime', 'strftime', 'timedelta', 'datetime', 'import datetime as dt', 'strptime', 'strftime', '%d', '%m', '%Y', '%B', '%A', '%H', '%M', 'timedelta', 'durée', 'does not match format', 'unconverted data remains', 'total_seconds'],
  summary: 'Créer des dates, convertir **chaîne ↔ date** avec `strptime` / `strftime`, et calculer des **durées** avec `timedelta`.',
  message: 'Une date en texte se **lit** avec `strptime` (p = parse) et une date s’**écrit** en texte avec `strftime` (f = format), avec les mêmes codes (`%d/%m/%Y`). Soustraire deux dates donne un **`timedelta`**, une durée qu’on peut aussi ajouter à une date.',
  concept: `
- Le module **\`datetime\`** fournit les classes \`datetime.datetime\` (date et heure), \`datetime.time\` (heure seule) et \`datetime.timedelta\` (durée).
- **\`strptime\`** (avec un **p**, comme *parse*) convertit une **chaîne en datetime**. **\`strftime\`** (avec un **f**, comme *format*) fait l’inverse.
- Codes courants : \`%d\` (jour), \`%m\` (mois), \`%Y\` (année sur 4 chiffres), \`%B\` (mois en toutes lettres), \`%A\` (jour de la semaine), \`%H\` / \`%M\` (heure / minute sur 24 h).
- Soustraire deux datetime produit un **timedelta**, qui représente une **durée** plutôt qu’un instant.
- datetime et time supportent les **comparaisons** (\`>\`, \`<\`) : \`min()\` et \`max()\` fonctionnent sur des listes de dates.
`,
  data: `from datetime import datetime, timedelta
# la date de commande, lue dans un CSV
texte = "31/01/2024"
# deux vraies dates
commande = datetime(2024, 1, 31)
livraison = datetime(2024, 3, 15)`,
  syntax: `# texte → date (p = parse, lire)
d = datetime.strptime(texte,
                      "%d/%m/%Y")
# délai de livraison en jours
(livraison - commande).days   # 44
# une échéance à 30 jours
commande + timedelta(days=30)
# date → texte (f = format, écrire)
commande.strftime("%d/%m/%Y")`,
  simulators: traceSims(['strptime', 'strftime', 'timedelta']),
  pitfalls: [
    'Le format de `strptime` doit correspondre **exactement** : sinon `ValueError: time data … does not match format`.',
    'Format trop court → `ValueError: unconverted data remains`.',
    '`%m` = mois, `%M` = minutes : ne pas les confondre.',
    '`%A` / `%B` donnent des noms **anglais** avec la locale par défaut.',
    'Une durée négative s’affiche `-1 day, 0:00:00` : souvent une date mal saisie.',
    'Soustraire une date restée en texte → `TypeError: unsupported operand type(s) for -: \'str\' and \'datetime.datetime\'`.',
  ],
  takeaways: ['strptime : p = parse (texte → date).', 'strftime : f = format (date → texte).', 'date − date = timedelta.'],
  comparisons: [{
    title: 'Je veux… → quel outil ?',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)'],
    rows: [
      ['transformer le texte « 31/01/2024 » en date', '`datetime.strptime(texte, "%d/%m/%Y")`', '`datetime(2024, 1, 31, 0, 0)`'],
      ['lire un texte qui n’est pas une date', '`datetime.strptime("pas une date", "%d/%m/%Y")`', '`ValueError: time data … does not match format`'],
      ['le nombre de jours entre deux dates', '`(livraison - commande).days`', '`44` : 1 jour (31 janv.) + 29 (févr. 2024) + 14 (mars)'],
      ['la durée en heures', '`(livraison - commande).total_seconds() / 3600`', '`1056.0` = 44 × 24'],
      ['une échéance à 30 jours', '`commande + timedelta(days=30)`', '`2024-03-01` : 29 jours de février, puis le 1ᵉʳ mars'],
      ['une échéance à 1 mois', '`timedelta(months=1)`', '`TypeError` : `timedelta` ne connaît pas les mois'],
      ['l’année, le mois', '`commande.year`, `commande.month`', '`2024`, `1`'],
      ['le jour de la semaine', '`commande.weekday()` / `commande.strftime("%A")`', '`2` (lundi = 0) / `"Wednesday"`'],
      ['savoir quelle date est la plus ancienne', '`commande < livraison`', '`True`'],
      ['afficher la date pour un rapport', '`commande.strftime("%d/%m/%Y")`', '`"31/01/2024"`'],
    ],
    conclusion: 'Ne **jamais** comparer ou trier des dates écrites en texte : `"10/01/2024" < "9/01/2024"` vaut `True` (comparaison caractère par caractère). Convertir d’abord avec `strptime`.',
  }, {
    title: 'Je veux passer du texte à la date, ou l’inverse → strptime ou strftime ?',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['lire une date écrite « 31/01/2024 » dans un fichier', '`datetime.strptime(texte, "%d/%m/%Y")`', 'un `datetime`', '`%d` jour, `%m` mois, `%Y` année sur 4 chiffres : le format décrit le texte **exactement**'],
      ['lire « 2024-01-31 » avec le mauvais format', '`datetime.strptime("2024-01-31", "%d/%m/%Y")`', '`ValueError: time data \'2024-01-31\' does not match format \'%d/%m/%Y\'`', 'il faut `"%Y-%m-%d"`'],
      ['afficher la date de commande dans un rapport', '`commande.strftime("%d/%m/%Y")`', '`"31/01/2024"`', 'une méthode de la date ; le format choisit l’affichage'],
      ['une étiquette « année-mois » pour regrouper', '`commande.strftime("%Y-%m")`', '`"2024-01"`', 'se trie correctement, même en texte'],
    ],
    conclusion: 'Calculer et trier sur des dates ; ne convertir en texte (`strftime`) qu’au moment d’afficher.',
  }],
  related: ['python-types', 'nettoyage-dates'],
  source: 'DataXp — Manipuler et analyser des données en Python, chapitre 4 (sources/python-core/dataxp-dates-et-heures-en-python.pdf)',
});
