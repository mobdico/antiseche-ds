import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-variables',
  title: 'Les variables : affectation et références',
  theme: 'python-core',
  tags: ['references', 'erreurs'],
  keywords: ['variables', 'affectation', 'références', 'mutabilité', 'NameError', '=', '+=', '-=', '*=', '/=', '**=', 'snake_case', 'NameError', 'name is not defined', 'nommage', 'mot réservé', 'référence', 'id', 'immuable', 'mutable'],
  summary: 'Créer et mettre à jour des variables, les nommer correctement, et comprendre qu’une variable est un **nom qui pointe vers un objet**.',
  message: 'Une variable est une **étiquette** posée sur une valeur : `=` **range** la valeur sous ce nom (de droite à gauche), et réaffecter **déplace** l’étiquette. Utiliser un nom jamais défini → `NameError`.',
  concept: `
- Une **variable** est un emplacement en mémoire identifié par un nom, qui stocke une valeur. Plus précisément en Python : un **nom** qui **référence** un objet (voir les flèches du simulateur).
- Le signe \`=\` est l’**opérateur d’affectation** : il stocke la valeur de droite dans la variable de gauche.
- On met à jour une variable en la réaffectant à elle-même combinée avec une opération : \`total = total + 10\`.
- Les raccourcis \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`**=\` mettent à jour une variable en une seule expression.
- Une **NameError** survient quand on utilise une variable pas encore définie. C’est une erreur **d’exécution**, pas de syntaxe.
`,
  data: `# le panier du client
panier = ["pain"]
# un autre panier, mêmes articles
panier2 = ["pain"]
# le MÊME panier, sous un 2ᵉ nom
famille = panier
total = 10
prix = 6.99
# client sans e-mail
email = None`,
  syntax: `# ajouter 5 € au total
total += 5            # 15
# donner un 2ᵉ nom au même panier
famille = panier   # pas de copie
# mêmes articles ? / même objet ?
panier == panier2     # True
panier is panier2     # False
# le seul usage de « is »
email is None         # True
# un panier vraiment séparé
famille = panier.copy()`,
  simulators: traceSims(['references', 'raccourcis', 'nameerror']),
  comparisons: [{
    title: 'Je veux mettre à jour un montant → les raccourcis',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['ajouter 5 € au total', '`total = total + 5`', '`15`', 'on lit 10, on ajoute 5, on range 15 sous le nom `total`'],
      ['idem, plus court', '`total += 5`', '`15`', '`+=` = « ajoute à ce que tu as déjà »'],
      ['le prix de 4 articles', '`prix *= 4`', '`27.96`', '6.99 × 4'],
      ['partager le total entre 5', '`total /= 5`', '`2.0`', '`/` donne toujours un float (10 → 2.0)'],
      ['utiliser une variable jamais créée', '`print(remise)`', '`NameError: name \'remise\' is not defined`', 'erreur **à l’exécution** : le nom n’existe pas encore'],
    ],
  }, {
    title: 'Je veux comparer… → == ou is ?',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['savoir si deux paniers contiennent les **mêmes articles**', '`panier == panier2`', '`True`', '`==` compare les **valeurs**'],
      ['savoir si c’est **le même** panier (le même objet)', '`panier is panier2`', '`False`', 'deux listes distinctes en mémoire, même si leur contenu est identique'],
      ['idem pour `famille`', '`famille is panier`', '`True`', '`famille = panier` a posé un 2ᵉ nom sur la même liste'],
      ['repérer les clients sans e-mail', '`email is None`', '`True`', '`None` est unique : c’est l’usage recommandé de `is`'],
      ['comparer deux montants, l’un entier, l’autre décimal', '`12 == 12.0`', '`True`', 'valeurs égales, types différents'],
    ],
    conclusion: 'Comparer des valeurs → `==`. Tester l’absence de valeur → `is None`. Rien d’autre avec `is` (jamais pour des nombres).',
  }, {
    title: 'Je veux modifier une valeur partagée par deux noms → modifiable ou non ?',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['ajouter du lait au panier', '`panier += ["lait"]`', '`famille` = `["pain", "lait"]` aussi', 'une liste est **modifiable** : la même liste est agrandie, les deux noms la voient'],
      ['idem, forme longue', '`panier = panier + ["lait"]`', '`famille` reste `["pain"]`', '`+` fabrique une **nouvelle** liste ; seul `panier` pointe dessus'],
      ['ajouter 5 € au total, gardé aussi sous `avant`', '`avant = total` puis `total += 5`', '`total` = 15, `avant` = **10**', 'un nombre est **immuable** : un nouvel objet 15 est créé, seule l’étiquette `total` bouge'],
      ['un panier indépendant pour la famille', '`famille = panier.copy()`', 'les deux paniers évoluent séparément', 'nouvelle liste'],
    ],
    conclusion: 'Immuables : `int`, `float`, `str`, `tuple`. Modifiables : `list`, `dict`, `set`. Le partage ne pose problème que pour un objet **modifiable** : c’est là qu’il faut `.copy()`.',
  }],
  pitfalls: [
    '`famille = panier` ne copie pas : les deux noms désignent **le même panier**.',
    '`panier += ["lait"]` modifie le panier partagé ; `panier = panier + ["lait"]` en crée un nouveau.',
    '`total /= 5` transforme un entier en float (10 → 2.0).',
    '`Total` et `total` sont deux variables différentes.',
  ],
  takeaways: ['Variable = étiquette → objet.', '`==` compare les valeurs ; `is` seulement pour `None`.', 'NameError = nom jamais défini (à l’exécution).'],
  related: ['python-types', 'python-listes'],
  source: 'DataXp — Introduction à la programmation Python, chapitre 2 (sources/python-core/dataxp-les-variables.pdf)',
});
