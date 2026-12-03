import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-variables',
  title: 'Les variables : affectation et références',
  theme: 'python-core',
  tags: ['references', 'erreurs'],
  keywords: ['variables', 'affectation', 'références', 'mutabilité', 'NameError', '=', '+=', '-=', '*=', '/=', '**=', 'snake_case', 'NameError', 'name is not defined', 'nommage', 'mot réservé', 'référence', 'id', 'immuable', 'mutable'],
  summary: 'Créer et mettre à jour des variables, les nommer correctement, et comprendre qu’une variable est un **nom qui pointe vers un objet**.',
  concept: `
- Une **variable** est un emplacement en mémoire identifié par un nom, qui stocke une valeur. Plus précisément en Python : un **nom** qui **référence** un objet (voir les flèches du simulateur).
- Le signe \`=\` est l’**opérateur d’affectation** : il stocke la valeur de droite dans la variable de gauche.
- On met à jour une variable en la réaffectant à elle-même combinée avec une opération : \`total = total + 10\`.
- Les raccourcis \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`**=\` mettent à jour une variable en une seule expression.
- Une **NameError** survient quand on utilise une variable pas encore définie. C’est une erreur **d’exécution**, pas de syntaxe.
`,
  syntax: `prix = 6.99            # créer une variable
resultat = 1.99 * 2    # sauvegarder un calcul
print(prix)            # afficher
total = total + 100    # mettre à jour
total += 100           # raccourci d'addition
prix *= 4              # raccourci de multiplication`,
  simulators: traceSims(['references', 'raccourcis', 'nameerror']),
  pitfalls: [
    '`b = a` ne copie pas : `a` et `b` désignent **le même objet** (même adresse).',
    'Avec un `int` (immuable), `a += 1` crée un **nouvel objet** : `b` garde l’ancienne valeur.',
    'Avec une liste (mutable), `a += [1]` modifie l’objet **partagé** : `b` change aussi ! Alors que `a = a + [1]` crée une nouvelle liste.',
    '`/=` transforme un entier en float (100 → 10.0).',
    '`Prix` et `prix` sont deux variables différentes.',
  ],
  takeaways: ['Variable = nom → objet.', 'NameError = nom jamais défini (à l’exécution).'],
  mentalModel: {
    title: 'La règle',
    code: `# mêmes ARTICLES ?
panier1 == panier2
# le même panier (même objet) ?
panier1 is panier2
# le seul cas où l’on écrit « is »
email is None
# même panier, deux noms : rien n’est copié
famille = panier`,
    note: 'Une variable est une **étiquette** posée sur un objet. L’affectation déplace l’étiquette ; elle ne copie jamais l’objet.',
  },
  comparisons: [{
    title: 'Je veux comparer… → == ou is ?',
    data: `panier1 = ["pain", "lait"]
# mêmes articles
panier2 = ["pain", "lait"]
# client sans e-mail
email = None`,
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['savoir si deux paniers contiennent les **mêmes articles**', '`panier1 == panier2`', '`True`', '`==` compare les **valeurs**'],
      ['savoir si c’est **le même** panier (le même objet)', '`panier1 is panier2`', '`False`', 'deux listes distinctes en mémoire, même si leur contenu est identique'],
      ['repérer les clients sans e-mail', '`email is None`', '`True`', '`None` est unique : c’est l’usage recommandé de `is`'],
      ['comparer deux montants, l’un entier, l’autre décimal', '`12 == 12.0`', '`True`', 'valeurs égales, types différents'],
      ['comparer deux montants avec `is`', '`int("257") is int("257")`', '`False`', 'deux objets 257 distincts : ne **jamais** comparer des nombres avec `is`'],
    ],
    conclusion: 'Comparer des valeurs → `==`. Tester l’absence de valeur → `is None`. Rien d’autre avec `is`.',
  }, {
    title: 'Je veux modifier une valeur partagée par deux noms → modifiable ou non ?',
    data: `panier = ["pain"]
# le même panier
famille = panier
total = 10
# le même nombre 10
avant = total`,
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['ajouter du lait au panier', '`panier += ["lait"]`', '`famille` = `["pain", "lait"]` aussi', 'une liste est **modifiable** : la même liste est agrandie, les deux noms la voient'],
      ['ajouter 5 € au total', '`total += 5`', '`total` = 15, `avant` = **10**', 'un nombre est **immuable** : un nouvel objet 15 est créé, seule l’étiquette `total` bouge'],
      ['un panier indépendant pour la famille', '`famille = panier.copy()`', 'les deux paniers évoluent séparément', 'nouvelle liste'],
    ],
    conclusion: 'Immuables : `int`, `float`, `str`, `tuple`. Modifiables : `list`, `dict`, `set`. Le partage ne pose problème que pour un objet **modifiable** : c’est là qu’il faut `.copy()`.',
  }],
  related: ['python-types', 'python-listes'],
  source: 'DataXp — Introduction à la programmation Python, chapitre 2 (sources/python-core/dataxp-les-variables.pdf)',
});
