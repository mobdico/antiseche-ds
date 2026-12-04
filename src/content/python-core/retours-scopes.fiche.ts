import { defineFiche } from '../../engine/types';
import { traceSims } from '../_lib/trace';

export default defineFiche({
  id: 'python-scopes',
  title: 'Retourner plusieurs valeurs et les scopes',
  theme: 'python-core',
  tags: ['fonctions', 'references', 'erreurs'],
  keywords: ['fonctions', 'tuple', 'dépaquetage', 'scope', 'local', 'global', 'tuple', 'return a, b', 'dépaquetage', 'unpacking', 'too many values to unpack', "'tuple' object does not support item assignment", 'scope', 'portée', 'local', 'global', 'UnboundLocalError', 'NameError'],
  summary: 'Renvoyer plusieurs valeurs (un **tuple**), les dépaqueter, et comprendre la **portée** locale ou globale des variables.',
  message: '`return a, b` renvoie **un tuple**, qu’on dépaquette en `x, y = f()`. Une variable **affectée dans** une fonction est **locale** : elle n’existe que là ; une fonction peut **lire** une variable globale, mais pas la modifier sans le dire.',
  concept: `
- Une fonction peut retourner **plusieurs valeurs** séparées par des virgules dans le \`return\`, ce qui crée automatiquement un **tuple**.
- Un **tuple** ressemble à une liste, mais il est **immuable** : on ne peut pas modifier ses éléments après création.
- Le **scope** (portée) d’une variable est la partie du programme où elle est accessible. Les variables définies **dans une fonction** sont en scope **local**, isolées du programme principal.
- Dans une fonction, Python cherche une variable d’abord dans le scope **local**, puis dans le scope **global** s’il ne la trouve pas.
`,
  data: `notes = [12, 8, 17, 10]
# remise du magasin (%)
remise = 10`,
  syntax: `# renvoyer 3 résultats d’un coup
def stats(liste):
    return min(liste), max(liste), \
           sum(liste) / len(liste)
# les récupérer dans 3 variables
mini, maxi, moy = stats(notes)
# 8, 17, 11.75
# affecter DANS une fonction
# = variable locale, isolée
def appliquer():
    remise = 20   # locale
appliquer()
remise            # toujours 10`,
  simulators: traceSims(['retour-multiple', 'scopes']),
  comparisons: [{
    title: 'Je veux plusieurs statistiques → un tuple',
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['les 3 stats dans une seule variable', '`res = stats(notes)`', '`(8, 17, 11.75)`, type `tuple`', '`return a, b, c` emballe les 3 valeurs dans un tuple'],
      ['les 3 stats dans 3 variables', '`mini, maxi, moy = stats(notes)`', '`8`, `17`, `11.75`', 'dépaquetage : 1ʳᵉ valeur → 1ᵉʳ nom, etc.'],
      ['seulement 2 variables', '`mini, maxi = stats(notes)`', '`ValueError: too many values to unpack (expected 2)`', 'autant de noms que de valeurs ; sinon `mini, maxi, _ = …`'],
      ['corriger le minimum dans le tuple', '`res[0] = 0`', '`TypeError: \'tuple\' object does not support item assignment`', 'un tuple est **immuable**'],
      ['idem, en passant par une liste', '`res = list(stats(notes))` puis `res[0] = 0`', '`[0, 17, 11.75]`', 'une liste est modifiable'],
    ],
  }, {
    title: 'Je veux utiliser la remise dans une fonction → local ou global ?',
    headers: ['Je veux…', 'Dans la fonction', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['lire la remise globale', '`print(remise)`', '`10`', 'pas de `remise` locale : Python cherche dans le global'],
      ['une remise spéciale, juste dans la fonction', '`remise = 20`', 'dedans : `20` ; après l’appel : `10`', 'affecter crée une variable **locale** ; la globale ne bouge pas'],
      ['augmenter la remise globale, sans `global`', '`remise = remise + 5`', '`UnboundLocalError: cannot access local variable \'remise\'…`', 'l’affectation rend `remise` locale dans **toute** la fonction : elle est lue avant d’exister'],
      ['augmenter la remise globale, avec `global`', '`global remise` puis `remise = remise + 5`', 'après l’appel : `15`', '`global` dit « c’est la variable du programme »'],
      ['utiliser `prix_final` hors de la fonction', '`prix_final = 90`', '`NameError: name \'prix_final\' is not defined`', 'les variables locales disparaissent à la fin de l’appel : la **renvoyer** avec `return`'],
    ],
    conclusion: 'Plutôt que `global`, préférer `return` : `remise = nouvelle_remise(remise)`.',
  }],
  pitfalls: [
    'Dépaqueter avec un mauvais nombre de noms → `ValueError: too many values to unpack`.',
    '`remise = remise + 5` dans une fonction sans `global` → `UnboundLocalError` : `remise` est considérée locale dans **toute** la fonction.',
    'Une variable créée dans une fonction n’existe plus après l’appel → `NameError` à l’extérieur.',
    'Dans le schéma mémoire, les variables locales apparaissent sous la forme `appliquer › remise` pendant l’appel, puis disparaissent.',
  ],
  takeaways: ['`return a, b` → tuple ; `x, y = f()`.', 'Affecter dans une fonction = local.', 'Lire : local puis global.'],
  related: ['python-fonctions', 'python-fonctions-natives'],
  source: 'DataXp — Les fonctions Python, chapitre 4 (sources/python-core/dataxp-retourner-plusieurs-valeurs-et-scopes.pdf)',
});
