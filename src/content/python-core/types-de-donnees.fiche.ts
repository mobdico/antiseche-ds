import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-types',
  title: 'Les types de données : int, float, str, conversions',
  theme: 'python-core',
  tags: ['types', 'texte'],
  keywords: ['types', 'int', 'float', 'str', 'conversion', 'chaînes', 'type', 'int()', 'float()', 'round()', 'str()', 'bool()', 'concaténation', '+', 'f-string', 'échapper', '\\', 'triple guillemets', 'TypeError', 'can only concatenate str', 'ValueError', 'invalid literal for int()'],
  summary: 'Distinguer `int`, `float`, `str` et `bool`, convertir de l’un à l’autre, et construire des chaînes.',
  concept: `
- Python distingue les **entiers** (\`int\`) des **décimaux** (\`float\`). Le type détermine comment la valeur est stockée et quelles opérations sont possibles.
- \`int()\`, \`float()\` et \`round()\` convertissent un nombre : \`int()\` **tronque** la partie décimale, \`round()\` **arrondit** au plus proche.
- Une **chaîne** (\`str\`) est une séquence de caractères entre guillemets simples ou doubles.
- \`+\` concatène des chaînes, mais ne peut pas mélanger directement chaînes et nombres : il faut d’abord convertir avec \`str()\`.
`,
  syntax: `int (42), float (3.14)      # entiers et flottants
type(valeur)                # vérifier un type
int(), float(), round()     # convertir un nombre
nom = "texte"               # ou 'texte'
"a" + " " + "b"             # concaténer
str(3.5)                    # convertir en chaîne`,
  simulators: traceSims(['conversions', 'concatenation']),
  pitfalls: [
    '`int(-3.7)` vaut **−3** (troncature vers 0), `round(-3.7)` vaut −4.',
    '`int("3.7")` → `ValueError` : passer par `float()` d’abord.',
    '`"Prix : " + 9.99` → `TypeError: can only concatenate str (not "float") to str`.',
    '`bool("False")` vaut **True** : toute chaîne non vide est vraie.',
    '`"5" + "5"` vaut `"55"`, pas 10.',
  ],
  takeaways: ['`type(x)` pour vérifier.', '`int()` tronque, `round()` arrondit.', 'Texte + nombre : `str()` ou f-string.'],
  mentalModel: {
    title: 'La règle',
    code: `# texte saisi → nombre
int("12")
# virgule française
float("12,5".replace(",", "."))
# 3 équipes de 2, 1 personne seule
7 // 2, 7 % 2
# 3.5 : toujours un float
7 / 2
# arrondir À LA FIN du calcul
round(total, 2)`,
  },
  comparisons: [{
    title: 'Je veux convertir une saisie… → ce qui passe et ce qui casse',
    data: `# valeurs lues dans un formulaire ou un CSV :
# toujours du TEXTE
age = "12"
# écrit à la française
prix = "12,5"
quantite = "3.9"`,
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['l’âge en nombre entier', '`int(age)`', '`12`', 'des chiffres seulement'],
      ['le prix en nombre', '`float(prix)`', '`ValueError: could not convert string to float: \'12,5\'`', 'Python attend un **point** décimal'],
      ['idem, en corrigeant la virgule', '`float(prix.replace(",", "."))`', '`12.5`', 'on remplace la virgule par un point'],
      ['un entier à partir de « 3.9 »', '`int(quantite)`', '`ValueError: invalid literal for int()`', '`int` n’accepte pas de partie décimale dans un texte'],
      ['idem, en passant par float', '`int(float(quantite))`', '`3`', '`int` **tronque** (3.9 → 3), il n’arrondit pas'],
      ['écrire « 25 ans »', '`str(25) + " ans"` ou `f"{25} ans"`', '`"25 ans"`', '`25 + " ans"` → `TypeError: unsupported operand type(s) for +: \'int\' and \'str\'`'],
      ['tester une case « 0 » cochée dans un formulaire', '`bool("0")`', '`True` !', 'toute chaîne **non vide** est vraie : comparer `== "0"` ou convertir avec `int` d’abord'],
    ],
  }, {
    title: 'Je veux calculer juste → les calculs qui surprennent',
    data: `# 7 participants, des équipes de 2
# un panier : 0.10 € + 0.20 €`,
    headers: ['Je veux…', 'Code', 'Résultat', 'Pourquoi'],
    rows: [
      ['le nombre d’**équipes complètes**', '`7 // 2`', '`3`', 'division entière (arrondi vers le bas : `-7 // 2` = −4)'],
      ['le nombre de personnes **sans équipe**', '`7 % 2`', '`1`', 'le **reste** de la division'],
      ['la taille moyenne d’une équipe', '`7 / 2`', '`3.5`', '`/` renvoie toujours un float (`6 / 2` → `3.0`)'],
      ['le total du panier', '`0.1 + 0.2`', '`0.30000000000000004`', 'les décimaux sont stockés en binaire, approximativement'],
      ['vérifier que le total vaut 0.30', '`0.1 + 0.2 == 0.3`', '`False`', 'comparer `round(x, 2) == 0.3` (→ `True`) ou `math.isclose(x, 0.3)`'],
      ['arrondir une moyenne de 2.5', '`round(2.5)` / `round(3.5)`', '`2` / `4`', 'arrondi **au pair**, pour ne pas biaiser les sommes'],
      ['arrondir 2.675 € au centime', '`round(2.675, 2)`', '`2.67`', '2.675 est stocké comme 2.67499999…'],
    ],
    conclusion: 'Pour de l’argent ou un affichage, arrondir **à la fin** du calcul, pas à chaque étape.',
  }],
  related: ['python-variables'],
  source: 'DataXp — Introduction à la programmation Python, chapitre 3 (sources/python-core/dataxp-les-types-de-donnees.pdf)',
});
