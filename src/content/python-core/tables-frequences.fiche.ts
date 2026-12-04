import { defineFiche } from '../../engine/types';

export default defineFiche({
  id: 'python-tables-frequences',
  title: 'Les tables de fréquences : compter, proportion, pourcentage',
  theme: 'python-core',
  tags: ['dictionnaires', 'controle', 'distributions'],
  keywords: ['table de fréquences', 'fréquence', 'compter', 'comptage', 'proportion', 'pourcentage', 'in', 'dico[clé] += 1',
    'get(clé, 0)', 'KeyError', 'intervalles', 'tranches', 'min', 'max', 'sondage'],
  summary: 'Compter combien de fois chaque réponse apparaît (un sondage, des ventes) avec un dictionnaire, puis passer de la **fréquence** à la **proportion** et au **pourcentage** ; regrouper des nombres en **tranches**.',
  message: 'Une table de fréquences est un **dictionnaire valeur → nombre de fois**. On la remplit dans une boucle : si la clé **existe**, on ajoute 1 ; sinon, on la **crée** à 1. Ensuite : **proportion** = fréquence / total, **pourcentage** = proportion × 100. Pour des nombres, on compte par **tranches**.',
  concept: `
- **Fréquence** : le nombre de fois qu’une valeur apparaît. **Proportion** : la fréquence divisée par le total. **Pourcentage** : la proportion × 100.
- \`valeur in dico\` vérifie si la valeur existe comme **clé** (pas comme valeur) et renvoie \`True\` ou \`False\`.
- Pour compter : un dictionnaire vide, puis pour chaque élément **si la clé existe on incrémente** (\`dico[clé] += 1\`), **sinon on l’initialise à 1**. En une ligne : \`dico[clé] = dico.get(clé, 0) + 1\`.
- \`for cle in dico\` parcourt les **clés** ; la valeur s’obtient avec \`dico[cle]\`.
- Pour une colonne de nombres avec beaucoup de valeurs différentes, on compte par **intervalles** ; \`min()\` et \`max()\` donnent les bornes pour les choisir.
`,
  useCase: 'Le résultat d’un sondage (combien de « oui », quelle part de « non »), la répartition des clients par tranche d’âge.',
  data: `# réponses à « Recommanderiez-vous
# notre magasin ? » (8 clients)
reponses = ["oui", "non", "oui",
            "sans avis", "oui", "non",
            "oui", "oui"]
# âge de 10 clients
ages = [23, 35, 41, 19, 52,
        38, 27, 45, 61, 30]`,
  syntax: `# compter chaque réponse
freq = {}
for r in reponses:
    if r in freq:
        freq[r] += 1    # déjà vue
    else:
        freq[r] = 1     # 1re fois
# {'oui': 5, 'non': 2, 'sans avis': 1}
# la part de chaque réponse
total = len(reponses)   # 8
for r in freq:
    pct = freq[r] / total * 100
    print(f"{r} : {pct:.1f} %")
# oui : 62.5 %`,
  comparisons: [{
    title: 'Je veux compter les réponses → un dictionnaire qui se remplit',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['le nombre de chaque réponse', '`freq = {}`\n`for r in reponses:`\n`    if r in freq:`\n`        freq[r] += 1`\n`    else:`\n`        freq[r] = 1`', '`{"oui": 5, "non": 2, "sans avis": 1}`', '1ʳᵉ fois qu’on voit « oui » : on crée la clé à 1 ; les fois suivantes : +1'],
      ['idem, en une ligne', '`freq[r] = freq.get(r, 0) + 1`', 'le même dictionnaire', '`get` renvoie 0 quand la clé n’existe pas encore'],
      ['idem, sans le `if` ni le `get`', '`freq = {}`\n`for r in reponses:`\n`    freq[r] += 1`', '`KeyError: \'oui\'`', '`+= 1` lit d’abord `freq["oui"]`, qui n’existe pas encore'],
      ['savoir si quelqu’un a répondu « oui »', '`"oui" in freq`', '`True`', '`in` cherche dans les **clés**'],
      ['savoir si une réponse a 5 voix', '`5 in freq` / `5 in freq.values()`', '`False` / `True`', '5 est une **valeur**, pas une clé'],
      ['la réponse la plus fréquente', '`max(freq, key=freq.get)`', '`"oui"`', '`key=freq.get` compare les **nombres**, pas les textes'],
    ],
  }, {
    title: 'Je veux des parts → fréquence, proportion, pourcentage',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['le nombre total de réponses', '`total = len(reponses)`', '`8`', 'un élément par client'],
      ['la proportion de « oui »', '`freq["oui"] / total`', '`0.625`', '5 / 8'],
      ['le pourcentage de « oui »', '`freq["oui"] / total * 100`', '`62.5`', '0,625 × 100'],
      ['toutes les réponses, en %', '`for r in freq:`\n`    pct = freq[r] / total * 100`\n`    print(f"{r} : {pct:.1f} %")`', '`oui : 62.5 %`, `non : 25.0 %`, `sans avis : 12.5 %`', '`for r in freq` donne les **clés** ; `freq[r]` la fréquence'],
    ],
    conclusion: 'Les pourcentages d’une table de fréquences font **100** au total (62,5 + 25 + 12,5) : bon moyen de vérifier.',
  }, {
    title: 'Je veux répartir des âges → des tranches',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['le plus jeune et le plus âgé', '`min(ages), max(ages)`', '`(19, 61)`', 'les bornes : on choisit des tranches qui couvrent 19 → 61'],
      ['le nombre de clients par tranche', '`tranches = {}`\n`for a in ages:`\n`    if a < 30:`\n`        t = "18-29"`\n`    elif a < 45:`\n`        t = "30-44"`\n`    else:`\n`        t = "45-64"`\n`    tranches[t] = tranches.get(t, 0) + 1`', '`{"18-29": 3, "30-44": 4, "45-64": 3}`', '23, 19, 27 → 18-29 ; 35, 41, 38, 30 → 30-44 ; 52, 45, 61 → 45-64'],
    ],
    conclusion: 'Compter **chaque âge** donnerait 10 clés à 1 : illisible. Les tranches résument. (Avec pandas : `value_counts()`, voir la fiche Barres et histogrammes.)',
  }],
  pitfalls: [
    '`freq[r] += 1` sur une clé qui n’existe pas encore → `KeyError` : tester avec `in` ou utiliser `get(r, 0)`.',
    '`5 in freq` cherche la **clé** 5, pas la valeur : `5 in freq.values()`.',
    '`for r in freq` donne les clés, pas les nombres : `freq[r]` pour la fréquence.',
    'Oublier `* 100` : 0.625 est une proportion, pas un pourcentage.',
  ],
  takeaways: [
    'Compter : `freq[k] = freq.get(k, 0) + 1`.',
    'Proportion = fréquence / total ; pourcentage = × 100.',
    'Des nombres très variés → compter par tranches (`min`, `max` pour les bornes).',
  ],
  related: ['python-dictionnaires', 'python-boucles-for', 'python-conditions-multiples'],
  source: 'DataXp — Opérateurs et structures de données en Python, chapitre 5 (sources/python-core/dataxp-les-tables-de-frequences.pdf) — exemples exécutés avec Python 3.13',
});
