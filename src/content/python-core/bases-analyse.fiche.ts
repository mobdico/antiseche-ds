import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-bases-analyse',
  title: 'f-strings et parcours de dictionnaires',
  theme: 'python-core',
  tags: ['texte', 'dictionnaires', 'agregation'],
  keywords: ['f-string', 'formatage', 'dictionnaires', 'items', 'slicing', 'int()', 'table de fréquence', 'not in', '[:-1]', 'f-string', 'f"{variable}"', ':,.2f', 'séparateur de milliers', 'items()', 'for cle, valeur in d.items()', 'too many values to unpack'],
  summary: '**Formater** des nombres avec les f-strings et parcourir un dictionnaire avec `.items()`.',
  message: 'Pour **présenter** un résultat, une **f-string** met la valeur dans le texte et la formate (`{x:,.2f}` : séparateur de milliers, 2 décimales). Pour parcourir un dictionnaire clé **et** valeur : `for k, v in d.items()`.',
  concept: `
- Les **f-strings**, préfixées par \`f\`, insèrent des variables et des expressions dans une chaîne grâce aux accolades \`{}\`.
- Le format **\`:,.2f\`** affiche un nombre avec une virgule comme séparateur de milliers et deux chiffres après la virgule.
- **\`dict.items()\`** retourne les paires clé-valeur, une par une, pour les parcourir dans une boucle.
`,
  data: `# chiffre d’affaires annuel (€)
ventes = 1234567.891
# ville → cartons en entrepôt
stock = {"Paris": 5, "Lyon": 12, "Nice": 3}`,
  syntax: `# un montant lisible
f"Total : {ventes:,.2f}"
# 'Total : 1,234,567.89'
# en milliers d’euros
f"{ventes / 1000:.1f} k€"
# un petit rapport, une ligne
# par ville
for ville, qte in stock.items():
    print(f"{ville:<6}{qte:>3} cartons")`,
  simulators: traceSims(['fstring', 'items']),
  comparisons: [{
    title: 'Je veux afficher un montant → quel format ?',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['la valeur brute', '`f"Total : {ventes}"`', '`Total : 1234567.891`', 'les accolades insèrent la variable telle quelle'],
      ['un montant lisible', '`f"{ventes:,.2f}"`', '`1,234,567.89`', '`,` = séparateur de milliers, `.2f` = 2 décimales'],
      ['arrondi à l’euro', '`f"{ventes:.0f}"`', '`1234568`', '`.0f` = aucune décimale, arrondi'],
      ['en milliers d’euros', '`f"{ventes / 1000:.1f} k€"`', '`1234.6 k€`', 'un calcul est permis dans les accolades'],
      ['au format français', '`f"{ventes:,.2f}".replace(",", " ").replace(".", ",")`', '`1 234 567,89`', '`:,` met des virgules anglaises : on les échange ensuite'],
      ['un pourcentage', '`f"{0.256:.1%}"`', '`25.6%`', '`%` multiplie par 100 et ajoute le signe'],
    ],
  }, {
    title: 'Je veux un rapport par ville → .items() + f-string',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['chaque ville avec son stock', '`for ville, qte in stock.items():`\n`    print(f"{ville} : {qte}")`', '`Paris : 5`, `Lyon : 12`, `Nice : 3`', '`.items()` donne les paires (ville, quantité)'],
      ['des colonnes alignées', '`print(f"{ville:<6}{qte:>3} cartons")`', '`Paris   5 cartons`\n`Lyon   12 cartons`\n`Nice    3 cartons`', '`<6` = à gauche sur 6 caractères, `>3` = à droite sur 3'],
      ['idem, sans `.items()`', '`for ville, qte in stock:`', '`ValueError: too many values to unpack (expected 2)`', 'sans `.items()`, on ne parcourt que les clés'],
    ],
  }],
  pitfalls: [
    '`for ville, qte in stock:` (sans `.items()`) → `ValueError: too many values to unpack`.',
    '`:,` utilise la **virgule** anglaise comme séparateur (1,234,567), pas l’espace français.',
    'Oublier le `f` devant les guillemets : `"{ventes}"` s’affiche tel quel.',
  ],
  takeaways: ['f"{x:,.2f}" : milliers + 2 décimales.', '`.items()` pour (clé, valeur).'],
  related: ['python-types'],
  source: 'DataXp — Manipuler et analyser des données en Python, chapitre 2 (sources/python-core/dataxp-bases-analyse-donnees-python.pdf)',
});
