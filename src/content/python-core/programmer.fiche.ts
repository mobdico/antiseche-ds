import { defineFiche } from '../../engine/types';

export default defineFiche({
  id: 'python-programmer',
  title: 'Premiers calculs : print, opérations et commentaires',
  theme: 'python-core',
  tags: ['types', 'erreurs'],
  keywords: ['print', 'opérations', 'ordre des opérations', 'priorité', 'parenthèses', '+', '-', '*', '/', '//', '**', 'puissance',
    'exponentiation', 'commentaire', '#', 'SyntaxError', 'invalid syntax', '^', 'calculatrice'],
  summary: 'Faire calculer Python comme une calculatrice (le total d’une commande, une remise, un placement), afficher le résultat avec `print()`, et respecter l’**ordre des opérations**.',
  message: 'Python calcule dans le **même ordre qu’en maths** : parenthèses, puis puissance `**`, puis `*` et `/`, enfin `+` et `-`. Dans le doute, on met des **parenthèses**. `print()` affiche le résultat, `#` commente, et **une instruction par ligne**.',
  concept: `
- \`print()\` affiche dans la console ce qu’on met entre ses parenthèses.
- **Une instruction par ligne** : deux instructions collées sur la même ligne → \`SyntaxError\`.
- Tout ce qui suit \`#\` sur une ligne est un **commentaire** : Python l’ignore.
- **Ordre des opérations** : parenthèses et puissance \`**\` d’abord, puis \`*\` et \`/\`, enfin \`+\` et \`-\`. À priorité égale, de gauche à droite.
- La puissance s’écrit avec **deux astérisques** : \`5 ** 3\` = 5 au cube = 125.
`,
  useCase: 'Le total d’une commande avec frais de port, une remise sur le tout, le partage d’une somme, ce que rapporte un placement sur plusieurs années.',
  data: `# une commande
prix = 4.5        # € par article
quantite = 3      # articles
port = 5          # frais de port (€)
# un placement
capital = 1000    # €
taux = 1.05       # +5 % par an`,
  syntax: `# le prix des articles
print(quantite * prix)        # 13.5
# + les frais : * passe avant +
print(port + quantite * prix) # 18.5
# −10 % sur le TOUT : parenthèses
total = (port + quantite * prix) * 0.9
print(round(total, 2))        # 16.65
# le placement au bout de 3 ans
print(capital * taux ** 3)    # 1157.625…`,
  comparisons: [{
    title: 'Je veux le total de ma commande → l’ordre des opérations',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['le prix des 3 articles', '`quantite * prix`', '`13.5`', '3 × 4,5'],
      ['les articles + les frais de port', '`port + quantite * prix`', '`18.5`', '`*` d’abord : 3 × 4,5 = 13,5, puis 5 + 13,5'],
      ['−10 % sur **le tout**', '`(port + quantite * prix) * 0.9`', '`16.650000000000002`', 'parenthèses d’abord : 18,5 × 0,9. Le `…0002` vient du stockage des décimaux : `round(total, 2)` → `16.65`'],
      ['idem, sans parenthèses', '`port + quantite * prix * 0.9`', '`17.15`', 'la remise ne touche que les articles : 5 + 12,15 — **pas** ce qu’on voulait'],
      ['partager 20 € entre 4', '`20 / 4`', '`5.0`', '`/` donne **toujours** un décimal'],
      ['le nombre d’équipes entières de 4 sur 20', '`20 // 4`', '`5`', '`//` = division entière'],
    ],
    conclusion: 'Le code dit **exactement** ce qu’on calcule : si on veut « le tout », il faut des parenthèses autour du tout.',
  }, {
    title: 'Je veux une puissance → `**`, et ses pièges',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['la surface d’une pièce carrée de 5 m', '`5 ** 2`', '`25`', '5 × 5'],
      ['1 000 € placés 3 ans à 5 %', '`capital * taux ** 3`', '`1157.6250000000002`', '`**` d’abord : 1,05³ = 1,157625, puis × 1 000'],
      ['idem, arrondi au centime', '`round(capital * taux ** 3, 2)`', '`1157.63`', '`round(x, 2)` : 2 décimales'],
      ['une puissance avec `^` (comme sur Excel)', '`5 ^ 3`', '`6`', '`^` n’est **pas** la puissance en Python (c’est un « ou exclusif » sur les bits) : aucune erreur, un résultat faux'],
      ['le carré de −2', '`-2 ** 2`', '`-4`', '`**` passe avant le signe : −(2²). Écrire `(-2) ** 2` → `4`'],
    ],
  }, {
    title: 'Je veux afficher et commenter → print, #, une ligne par instruction',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['voir le résultat d’un calcul', '`print(port + quantite * prix)`', '`18.5` dans la console', 'sans `print`, un script n’affiche rien'],
      ['expliquer une ligne à un collègue', '`total = port + quantite * prix  # avec frais`', 'le commentaire est ignoré', 'tout ce qui suit `#` est un commentaire'],
      ['deux affichages sur la même ligne', '`print(1) print(2)`', '`SyntaxError: invalid syntax`', '**une instruction par ligne** : aller à la ligne entre les deux'],
    ],
  }],
  pitfalls: [
    'Oublier les parenthèses autour de ce qui doit être calculé ensemble : `port + quantite * prix * 0.9` n’applique la remise qu’aux articles.',
    '`5 ^ 3` vaut `6`, sans erreur : la puissance, c’est `**`.',
    '`-2 ** 2` vaut `-4` : écrire `(-2) ** 2`.',
    '`16.650000000000002` n’est pas une erreur de calcul : arrondir **à l’affichage** avec `round(x, 2)`.',
  ],
  takeaways: [
    'Parenthèses → `**` → `*` `/` → `+` `-`.',
    'Puissance : `**`, jamais `^`.',
    '`/` donne un décimal, `//` un entier.',
    'Une instruction par ligne ; `#` = commentaire.',
  ],
  related: ['python-variables', 'python-types'],
  source: 'DataXp — Introduction à la programmation Python, chapitre 1 (sources/python-core/dataxp-programmer-en-python.pdf) — exemples exécutés avec Python 3.13',
});
