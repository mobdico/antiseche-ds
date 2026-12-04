import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-types',
  title: 'Les types de données : int, float, str, conversions',
  theme: 'python-core',
  tags: ['types', 'texte'],
  keywords: ['types', 'int', 'float', 'str', 'conversion', 'chaînes', 'type', 'int()', 'float()', 'round()', 'str()', 'bool()', 'concaténation', '+', 'f-string', 'échapper', '\\', 'triple guillemets', 'TypeError', 'can only concatenate str', 'ValueError', 'invalid literal for int()'],
  summary: 'Distinguer `int`, `float`, `str` et `bool`, convertir de l’un à l’autre, et construire des chaînes.',
  message: 'Chaque valeur a un **type** : `int` (entier), `float` (décimal), `str` (texte), `bool` (vrai / faux). Le type décide de ce qu’on peut faire : `"3" + 4` plante, on **convertit** d’abord (`int("3")`, `str(4)`) ; `type()` dit ce qu’on a.',
  concept: `
- Python distingue les **entiers** (\`int\`) des **décimaux** (\`float\`). Le type détermine comment la valeur est stockée et quelles opérations sont possibles.
- \`int()\`, \`float()\` et \`round()\` convertissent un nombre : \`int()\` **tronque** la partie décimale, \`round()\` **arrondit** au plus proche.
- Une **chaîne** (\`str\`) est une séquence de caractères entre guillemets simples ou doubles.
- \`+\` concatène des chaînes, mais ne peut pas mélanger directement chaînes et nombres : il faut d’abord convertir avec \`str()\`.
`,
  data: `# lus dans un formulaire ou un CSV :
# toujours du TEXTE
age = "12"
prix = "12,5"     # à la française
quantite = "3.9"
# un vrai nombre : les inscrits
participants = 7
# 2 articles du panier (€)
stylo, gomme = 0.10, 0.20`,
  syntax: `# quel type ai-je reçu ?
type(age)                  # str
# texte → entier
int(age)                   # 12
# virgule française → décimal
float(prix.replace(",", "."))
# équipes de 2 / personnes seules
participants // 2, participants % 2
# nombre → texte pour l’affichage
f"{participants} inscrits"`,
  simulators: traceSims(['conversions', 'concatenation']),
  comparisons: [{
    title: 'Je veux convertir une saisie… → ce qui passe et ce qui casse',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['l’âge en nombre entier', '`int(age)`', '`12`', 'des chiffres seulement'],
      ['le prix en nombre', '`float(prix)`', '`ValueError: could not convert string to float: \'12,5\'`', 'Python attend un **point** décimal'],
      ['idem, en corrigeant la virgule', '`float(prix.replace(",", "."))`', '`12.5`', 'on remplace la virgule par un point'],
      ['un entier à partir de « 3.9 »', '`int(quantite)`', '`ValueError: invalid literal for int()`', '`int` n’accepte pas de partie décimale dans un texte'],
      ['idem, en passant par float', '`int(float(quantite))`', '`3`', '`int` **tronque** (3.9 → 3), il n’arrondit pas'],
      ['écrire « 7 inscrits »', '`str(participants) + " inscrits"` ou `f"{participants} inscrits"`', '`"7 inscrits"`', '`participants + " inscrits"` → `TypeError: unsupported operand type(s) for +: \'int\' and \'str\'`'],
      ['tester une case « 0 » cochée dans un formulaire', '`bool("0")`', '`True` !', 'toute chaîne **non vide** est vraie : comparer `== "0"` ou convertir avec `int` d’abord'],
    ],
  }, {
    title: 'Je veux calculer juste → les calculs qui surprennent',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['le nombre d’**équipes de 2** complètes', '`participants // 2`', '`3`', 'division entière (arrondi vers le bas : `-7 // 2` = −4)'],
      ['le nombre de personnes **sans équipe**', '`participants % 2`', '`1`', 'le **reste** de la division'],
      ['le nombre d’équipes, en décimal', '`participants / 2`', '`3.5`', '`/` renvoie toujours un float (`6 / 2` → `3.0`)'],
      ['le total du panier', '`stylo + gomme`', '`0.30000000000000004`', 'les décimaux sont stockés en binaire, approximativement'],
      ['vérifier que le total vaut 0.30', '`stylo + gomme == 0.3`', '`False`', 'comparer `round(x, 2) == 0.3` (→ `True`) ou `math.isclose(x, 0.3)`'],
      ['arrondir une moyenne de 2.5', '`round(2.5)` / `round(3.5)`', '`2` / `4`', 'arrondi **au pair**, pour ne pas biaiser les sommes'],
      ['arrondir 2.675 € au centime', '`round(2.675, 2)`', '`2.67`', '2.675 est stocké comme 2.67499999…'],
    ],
    conclusion: 'Pour de l’argent ou un affichage, arrondir **à la fin** du calcul, pas à chaque étape.',
  }],
  related: ['python-variables'],
  source: 'DataXp — Introduction à la programmation Python, chapitre 3 (sources/python-core/dataxp-les-types-de-donnees.pdf)',
});
