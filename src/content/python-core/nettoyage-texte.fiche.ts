import { defineFiche } from '../../engine/types';

export default defineFiche({
  id: 'python-nettoyage-texte',
  title: 'Nettoyer des données texte en Python : replace, title, split',
  theme: 'python-core',
  tags: ['texte', 'erreurs'],
  keywords: ['nettoyage', 'liste de listes', 'len', 'replace', 'title', 'split', 'in', 'int', 'ValueError', 'invalid literal for int()',
    'chaîne vide', '""', 'plage d’années', 'moyenne', 'round', 'MoMA', 'casse'],
  summary: 'Rendre exploitables des données brutes (un catalogue d’œuvres) : uniformiser les noms avec `title()`, enlever des caractères avec `replace()`, couper une plage « 1940-1941 » avec `split()`, et protéger `int()` contre les cases vides.',
  message: 'Des données brutes sont rarement prêtes à calculer : on **uniformise** le texte (`title()`), on **enlève** les caractères parasites (`replace()`), on **découpe** ce qui contient deux valeurs (`split("-")`), et on **vérifie** avant de convertir — `int("")` plante, donc on teste la case vide d’abord.',
  concept: `
- Un tableau de données en Python pur est une **liste de listes** : une liste par ligne, toutes rangées dans une liste externe ; \`len()\` donne le nombre de lignes.
- \`chaine.replace(old, new)\` remplace **toutes** les occurrences de \`old\`, pas seulement la première.
- \`chaine.title()\` met une majuscule au début de **chaque mot** : la casse devient uniforme.
- Une fonction peut échouer sur une valeur inattendue : \`int("")\` → \`ValueError\`. On **teste** la valeur avant de convertir.
- \`"-" in chaine\` dit si un caractère est présent (par exemple pour repérer une plage d’années), et \`chaine.split("-")\` découpe la chaîne en liste à chaque séparateur.
`,
  useCase: 'Un catalogue de musée saisi à la main : des noms en minuscules, des dates entre parenthèses, des plages « 1940-1941 », des cases vides. On veut un nom propre et une année en nombre pour chaque œuvre.',
  data: `# catalogue : [artiste, date]
oeuvres = [
    ["pablo picasso", "1937"],
    ["frida kahlo", "(1939)"],
    ["joan miró", "1940-1941"],
    ["andy warhol", ""],
]`,
  syntax: `def nettoyer_date(d):
    # (1939) → 1939
    d = d.replace("(", "").replace(")", "")
    # case vide : pas d’année
    if d == "":
        return None
    # 1940-1941 → milieu de la plage
    if "-" in d:
        debut, fin = d.split("-")
        somme = int(debut) + int(fin)
        return round(somme / 2)
    return int(d)
# chaque ligne : nom propre + année
for ligne in oeuvres:
    ligne[0] = ligne[0].title()
    ligne[1] = nettoyer_date(ligne[1])`,
  comparisons: [{
    title: 'Je veux des noms et des dates propres → title, replace, split',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['le nombre d’œuvres', '`len(oeuvres)`', '`4`', 'une liste par œuvre'],
      ['un nom avec majuscules', '`"pablo picasso".title()`', '`\'Pablo Picasso\'`', 'majuscule au début de **chaque mot** ; marche aussi pour `"jean-michel basquiat"` → `\'Jean-Michel Basquiat\'`'],
      ['enlever les parenthèses', '`"(1939)".replace("(", "").replace(")", "")`', '`\'1939\'`', 'remplacer par `""` = supprimer ; deux `replace` enchaînés'],
      ['savoir si c’est une plage d’années', '`"-" in "1940-1941"`', '`True`', '`in` cherche le caractère dans le texte'],
      ['les deux années de la plage', '`"1940-1941".split("-")`', '`[\'1940\', \'1941\']`', 'une liste de **textes**, coupée à chaque `-`'],
      ['l’année du milieu', '`round((int("1940") + int("1941")) / 2)`', '`1940`', '(1940 + 1941) / 2 = 1940,5, arrondi à 1940 (voir le piège de `round`)'],
    ],
  }, {
    title: 'Je veux convertir en nombre → ce qui casse, et comment se protéger',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['l’année de Picasso', '`int("1937")`', '`1937`', 'le texte ne contient que des chiffres'],
      ['l’année de Warhol (case vide)', '`int("")`', '`ValueError: invalid literal for int() with base 10: \'\'`', 'rien à convertir : tester `if d == "":` **avant**'],
      ['l’année de Kahlo, sans nettoyer', '`int("(1939)")`', '`ValueError: invalid literal for int() with base 10: \'(1939)\'`', 'les parenthèses ne sont pas des chiffres : `replace` d’abord'],
      ['l’année de Miró, sans découper', '`int("1940-1941")`', '`ValueError: invalid literal for int() with base 10: \'1940-1941\'`', 'deux années dans un texte : `split("-")` d’abord'],
      ['tout le catalogue, nettoyé', '`for ligne in oeuvres:`\n`    ligne[0] = ligne[0].title()`\n`    ligne[1] = nettoyer_date(ligne[1])`', '`[[\'Pablo Picasso\', 1937], [\'Frida Kahlo\', 1939], [\'Joan Miró\', 1940], [\'Andy Warhol\', None]]`', 'on modifie chaque ligne **sur place**'],
    ],
    conclusion: 'L’ordre compte : **enlever** (replace) → **tester le vide** → **découper** (split) → **convertir** (int). Avec pandas, la même chose se fait sur une colonne entière avec `.str` (fiche Chaînes avec pandas).',
  }],
  pitfalls: [
    '`int("")` → `ValueError` : une case vide se teste **avant** la conversion.',
    '`split("-")` renvoie des **textes** : `int()` sur chaque morceau avant de calculer.',
    '`debut, fin = d.split("-")` plante si la date n’a pas exactement un `-` (`too many values to unpack`).',
    '`round(1940.5)` → `1940` mais `round(1941.5)` → `1942` : Python arrondit les « ,5 » vers le nombre **pair**.',
  ],
  takeaways: [
    '`title()` = casse uniforme ; `replace(x, "")` = supprimer.',
    '`"-" in d` puis `d.split("-")` pour une plage.',
    'Tester la case vide avant `int()`.',
  ],
  related: ['python-types', 'python-listes', 'python-fonctions', 'nettoyage-chaines'],
  source: 'DataXp — Manipuler et analyser des données en Python, chapitre 1 (sources/python-core/dataxp-nettoyage-et-preparation-des-donnees-en-python.pdf) — exemples exécutés avec Python 3.13',
});
