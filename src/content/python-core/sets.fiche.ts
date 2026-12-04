import { defineFiche } from '../../engine/types';

export default defineFiche({
  id: 'python-sets',
  title: 'Les sets : valeurs uniques et comparaisons de groupes',
  theme: 'python-core',
  tags: ['types', 'erreurs'],
  keywords: ['set', 'ensemble', 'valeurs uniques', 'doublons', 'dédoublonner', 'set()', '&', '|', '-', '^', 'intersection', 'union',
    'différence', 'différence symétrique', 'add', 'discard', 'remove', 'in', 'not subscriptable', 'unhashable type', '{}', 'dict.fromkeys'],
  summary: 'Garder chaque valeur **une seule fois** (les clients distincts) et comparer deux groupes : qui est dans les deux, dans l’un ou l’autre, seulement dans le premier.',
  message: 'Un **set** garde chaque valeur **une seule fois**, **sans ordre** ni position. On s’en sert pour **dédoublonner** (`set(liste)`) et pour **comparer deux groupes** : `&` = dans les deux, `|` = dans l’un ou l’autre, `-` = dans le premier seulement.',
  concept: `
- Un **set** s’écrit entre accolades : \`{"Ana", "Bob"}\`. Chaque valeur n’y figure **qu’une fois** : les doublons disparaissent.
- Il n’a **pas d’ordre** : pas de position (\`s[0]\` est impossible), et l’ordre affiché peut changer d’une exécution à l’autre. Pour un ordre, \`sorted(s)\`.
- \`valeur in s\` est **direct** : Python ne parcourt pas tous les éléments, comme pour les clés d’un dictionnaire.
- Les **opérations d’ensembles** comparent deux groupes : intersection \`&\`, union \`|\`, différence \`-\`, différence symétrique \`^\`.
- Comme les clés de dictionnaire, ses valeurs doivent être **non modifiables** (texte, nombre, tuple ; pas de liste).
- \`{}\` crée un **dictionnaire** vide ; un set vide s’écrit \`set()\`.
`,
  useCase: 'Le nombre de clients distincts dans un journal de ventes, les clients fidèles (venus en janvier et en février), les clients perdus, les nouveaux.',
  data: `# une vente par ligne (nom du client)
ventes = ["Ana", "Bob", "Ana",
          "Chloé", "Bob", "Ana"]
# clients venus chaque mois
janvier = {"Ana", "Bob", "Chloé"}
fevrier = {"Bob", "Chloé", "David"}`,
  syntax: `# les clients distincts
clients = set(ventes)
len(clients)              # 3
# venus les 2 mois (fidèles)
janvier & fevrier         # Bob, Chloé
# venus au moins une fois
janvier | fevrier         # les 4
# venus en janvier, pas en février
janvier - fevrier         # Ana
# nouveaux en février
fevrier - janvier         # David`,
  comparisons: [{
    title: 'Je veux dédoublonner → set, len, sorted',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['la liste des clients, sans doublon', '`set(ventes)`', '`{\'Ana\', \'Bob\', \'Chloé\'}` (ordre variable)', 'Ana ×3, Bob ×2, Chloé ×1 : chacun gardé une fois'],
      ['le nombre de clients distincts', '`len(set(ventes))`', '`3`', '6 ventes, mais 3 personnes'],
      ['les clients dans l’ordre alphabétique', '`sorted(set(ventes))`', '`[\'Ana\', \'Bob\', \'Chloé\']`', '`sorted` renvoie une **liste** triée'],
      ['sans doublon, dans l’ordre d’arrivée', '`list(dict.fromkeys(ventes))`', '`[\'Ana\', \'Bob\', \'Chloé\']`', 'un set perd l’ordre ; les clés d’un dictionnaire le gardent'],
      ['le 1er client du set', '`janvier[0]`', '`TypeError: \'set\' object is not subscriptable`', 'pas de position dans un set'],
    ],
    conclusion: 'Set = « qui ? » (chaque valeur une fois) ; liste = « dans quel ordre, combien de fois ? ». Pour **compter** combien de fois, voir la fiche Tables de fréquences.',
  }, {
    title: 'Je veux comparer deux mois de clients → &, |, -, ^',
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['les fidèles (venus les deux mois)', '`janvier & fevrier`', '`{\'Bob\', \'Chloé\'}`', '**intersection** : présents dans les deux'],
      ['tous les clients des deux mois', '`janvier | fevrier`', '`{\'Ana\', \'Bob\', \'Chloé\', \'David\'}`', '**union** : au moins un des deux mois ; Bob et Chloé une seule fois'],
      ['les clients perdus', '`janvier - fevrier`', '`{\'Ana\'}`', '**différence** : en janvier, **pas** en février'],
      ['les nouveaux clients', '`fevrier - janvier`', '`{\'David\'}`', 'l’ordre compte : `a - b` ≠ `b - a`'],
      ['ceux venus un seul des deux mois', '`janvier ^ fevrier`', '`{\'Ana\', \'David\'}`', '**différence symétrique** = union − intersection'],
      ['savoir si Ana est venue en janvier', '`"Ana" in janvier`', '`True`', 'recherche directe, sans parcourir'],
    ],
    conclusion: 'Les mêmes opérations existent en toutes lettres : `janvier.intersection(fevrier)`, `.union()`, `.difference()` — qui acceptent aussi une liste en argument.',
  }, {
    title: 'Je veux faire évoluer un groupe → add, discard, remove',
    data: `inscrits = {"Ana", "Bob"}`,
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)', 'Comment on l’obtient'],
    rows: [
      ['inscrire Chloé', '`inscrits.add("Chloé")`', '`{\'Ana\', \'Bob\', \'Chloé\'}`', '`add` ajoute **une** valeur'],
      ['inscrire Ana une 2ᵉ fois', '`inscrits.add("Ana")`', 'inchangé', 'déjà présente : rien ne se passe, pas d’erreur'],
      ['désinscrire Zoé (pas inscrite), sans risque', '`inscrits.discard("Zoé")`', 'inchangé', '`discard` ne dit rien si la valeur est absente'],
      ['idem avec `remove`', '`inscrits.remove("Zoé")`', '`KeyError: \'Zoé\'`', '`remove` exige que la valeur soit présente'],
      ['créer un set vide', '`set()` / `{}`', '`set()` / un **dict** vide', '`type({})` → `<class \'dict\'>`'],
      ['un set contenant une liste', '`{["Ana"]}`', '`TypeError: unhashable type: \'list\'`', 'les valeurs doivent être non modifiables (un tuple passe)'],
    ],
  }],
  pitfalls: [
    '`{}` est un dictionnaire vide, pas un set : écrire `set()`.',
    '`s[0]` → `TypeError: \'set\' object is not subscriptable` : pas de position.',
    'L’ordre affiché d’un set peut changer d’une exécution à l’autre : `sorted(s)` pour un affichage stable.',
    '`a - b` n’est pas `b - a` (clients perdus ≠ nouveaux clients).',
    '`remove` plante sur une valeur absente ; `discard` non.',
  ],
  takeaways: [
    'Set = valeurs uniques, sans ordre.',
    '`set(liste)` dédoublonne ; `len(set(liste))` compte les distincts.',
    '`&` les deux, `|` l’un ou l’autre, `-` le premier seulement.',
  ],
  related: ['python-listes', 'python-tuples', 'python-dictionnaires', 'python-tables-frequences'],
  source: 'Exemples exécutés avec Python 3.13',
});
