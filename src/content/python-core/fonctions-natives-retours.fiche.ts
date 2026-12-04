import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-fonctions-natives',
  title: 'Fonctions natives, arguments par défaut, plusieurs return',
  theme: 'python-core',
  tags: ['fonctions', 'erreurs'],
  keywords: ['fonctions', 'arguments par défaut', 'return', 'del', 'natives', 'valeur par défaut', 'paramètre optionnel', 'del', 'écraser', 'sum', "'int' object is not callable", 'positional argument follows keyword argument', 'return multiple'],
  summary: 'Ne pas écraser une fonction native, rendre un paramètre optionnel avec une **valeur par défaut**, et comprendre qu’une fonction s’arrête au **premier return**.',
  message: 'Ne jamais nommer une variable comme une **fonction native** (`sum`, `max`, `list`…) : on l’écrase. Une **valeur par défaut** (`param=10`) rend un paramètre **optionnel**, et une fonction s’arrête au **premier `return`** exécuté.',
  concept: `
- Une **fonction native** (\`sum()\`, \`min()\`, \`max()\`…) peut être **écrasée** si tu définis une fonction ou une variable du même nom.
- Un **argument par défaut** se définit avec \`parametre=valeur\` dans la signature, et devient **optionnel** à l’appel.
- Une fonction peut contenir **plusieurs \`return\`** : elle s’arrête dès que le premier s’exécute, le reste du code n’est jamais atteint.
- \`del nom\` supprime une variable ou une fonction, ce qui rend l’accès à la fonction native du même nom.
`,
  data: `notes = [12, 8, 17, 10]
# un article (€ hors taxes)
prix_ht = 100
# deux applis à classer (€)
tarifs = [0, 5]`,
  syntax: `# ne JAMAIS nommer une variable
# sum, min, max, list, dict…
total = sum(notes)        # 47
# un réglage optionnel : taux=0.2
def prix_ttc(prix, taux=0.2):
    return round(prix * (1 + taux), 2)
prix_ttc(prix_ht)         # 120.0
prix_ttc(prix_ht, 0.1)    # 110.0
# le 1er return exécuté termine
def categorie(prix):
    if prix == 0:
        return "gratuit"
    return "payant"`,
  simulators: traceSims(['ecraser-native', 'defaut', 'plusieurs-return']),
  comparisons: [{
    title: 'Je veux le total des notes → ne pas écraser sum',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['le total des notes', '`sum(notes)`', '`47`', 'la fonction native'],
      ['idem, après avoir appelé un compteur `sum`', '`sum = 0` puis `sum(notes)`', '`TypeError: \'int\' object is not callable`', 'le nom `sum` désigne maintenant le nombre 0'],
      ['idem, après avoir écrit ma propre fonction `sum`', '`def sum(une_liste): …` puis `sum(notes)`', 'le résultat de **ma** fonction', 'mon `sum` masque la native'],
      ['réparer', '`del sum` puis `sum(notes)`', '`47`', '`del` supprime **mon** nom : la native réapparaît'],
      ['`del sum` sans l’avoir redéfinie', '`del sum`', '`NameError: name \'sum\' is not defined`', 'on ne peut pas supprimer la native elle-même'],
    ],
  }, {
    title: 'Je veux un prix TTC → argument par défaut',
    headers: ['Je veux…', 'Appel', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['le TTC au taux habituel', '`prix_ttc(prix_ht)`', '`120.0`', '`taux` absent : il vaut 0.2 → 100 × 1.2'],
      ['le TTC à 10 % (restauration)', '`prix_ttc(prix_ht, 0.1)`', '`110.0`', 'la valeur donnée remplace le défaut'],
      ['un article sans TVA', '`prix_ttc(prix_ht, taux=0)`', '`100`', 'nommer l’argument rend l’appel lisible'],
      ['en oubliant le prix', '`prix_ttc()`', '`TypeError: prix_ttc() missing 1 required positional argument: \'prix\'`', '`prix` n’a pas de défaut : obligatoire'],
      ['le taux nommé AVANT le prix', '`prix_ttc(taux=0.1, prix_ht)`', '`SyntaxError: positional argument follows keyword argument`', 'à l’appel : positionnels d’abord, nommés ensuite'],
    ],
  }, {
    title: 'Je veux classer une appli → plusieurs return',
    headers: ['Je veux…', 'Appel', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['classer l’appli gratuite', '`categorie(0)`', '`"gratuit"`', '`prix == 0` est vrai : le 1er `return` s’exécute, la fonction s’arrête'],
      ['classer l’appli à 5 €', '`categorie(5)`', '`"payant"`', 'condition fausse : on continue jusqu’au 2ᵉ `return`'],
    ],
    conclusion: 'Le code placé après un `return` exécuté n’est **jamais** atteint.',
  }],
  pitfalls: [
    '`sum = 0` puis `sum(notes)` → `TypeError: \'int\' object is not callable`.',
    '`del sum` sans l’avoir redéfinie → `NameError` (on ne supprime pas la native).',
    'À l’appel, un argument positionnel **après** un nommé → `SyntaxError`.',
    'Le code placé après un `return` exécuté n’est jamais atteint.',
  ],
  takeaways: ['Ne pas nommer ses variables sum, min, max, list, dict…', '`param=défaut` → optionnel.', 'Premier return exécuté = fin de la fonction.'],
  related: ['python-arguments', 'python-scopes'],
  source: 'DataXp — Les fonctions Python, chapitre 3 (sources/python-core/dataxp-fonctions-natives-et-retours-multiples.pdf)',
});
