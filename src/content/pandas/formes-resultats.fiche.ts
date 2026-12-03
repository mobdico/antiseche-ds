import { labFiche } from '../_lib/lab';

// Résultats réels générés par scripts/lab/generate.py (famille « formes »), pandas 3.1 et 2.2
export default labFiche('formes', {
  id: 'pandas-formes',
  title: 'Que renvoie une opération ? Series, DataFrame, index, name',
  tags: ['selection', 'agregation'],
  keywords: ['Series', 'DataFrame', 'index', '.index', 'name', '.name', 'columns', '.columns', 'index.name', 'value_counts', 'isnull().sum()', 'groupby',
    'reset_index', 'as_index', 'alignement', 'étiquettes', 'AttributeError', "'Series' object has no attribute 'columns'", "'DataFrame' object has no attribute 'name'", 'forme du résultat'],
  summary: 'Avant d’enchaîner, savoir ce qu’on obtient : **Series ou DataFrame**, ce qu’il y a dans **l’index**, et s’il y a un **`.name`** ou des **`.columns`**.',
  concept: `
**Dans pandas, tout passe par les étiquettes** : l’index (le nom des lignes) et les noms de colonnes. On sélectionne par étiquette (\`.loc\`, \`df["col"]\`), les calculs entre Series s’**alignent** sur les étiquettes, et la plupart des opérations **fabriquent un nouvel index** à partir de ce qu’elles calculent. Seul \`.iloc\` raisonne en positions.

Pour prévoir le résultat d’une opération, trois questions :
- **Series ou DataFrame ?** Une Series a un \`.name\` mais **pas** de \`.columns\` ; un DataFrame a des \`.columns\` mais **pas** de \`.name\`.
- **Qu’y a-t-il dans l’index ?** Souvent ce n’est plus 0, 1, 2… : ce sont les valeurs comptées (\`value_counts\`), les noms des colonnes (\`isnull().sum()\`, \`mean()\`) ou les **clés du groupby**.
- **Comment s’appellent l’index et la Series ?** \`index.name\` garde souvent le nom de la colonne d’origine ; \`.name\` peut être vide (\`None\`).

Les cas à connaître :
- \`df["ville"].value_counts()\` → Series ; **index** = les villes, \`index.name = 'ville'\` ; \`.name = 'count'\`.
- \`df.isnull().sum()\` → **Series** (pas un DataFrame) ; **index** = les noms des colonnes ; \`.name\` vide.
- \`df.groupby("ville")["score"].mean()\` → Series ; **la clé du groupby devient l’index** ; \`.name = 'score'\`.
- \`df.groupby("ville")[["score"]].mean()\` → DataFrame indexé par ville.
- \`.reset_index()\` ou \`groupby(..., as_index=False)\` → la clé **redevient une colonne**, l’index repart de 0.
`,
  syntax: `df["col"]                             # Series      .name = 'col'
df[["col"]]                           # DataFrame   .columns = ['col']
df.loc[0]                             # Series      index = noms des colonnes
s.value_counts()                      # Series      index = valeurs, .name = 'count'
df.isnull().sum()                     # Series      index = noms des colonnes, .name = None
df.groupby("k")["x"].mean()           # Series      index = clés du groupby
df.groupby("k")[["x"]].mean()         # DataFrame   index = clés du groupby
df.groupby("k", as_index=False)["x"].mean()   # DataFrame, k reste une colonne
resultat.reset_index()                # l'index redevient une colonne`,
  useCase: 'Juste avant un `merge`, un graphique ou un export : savoir si la clé est dans l’index ou dans une colonne évite la moitié des erreurs.',
  pitfalls: [
    '`df.isnull().sum()` est une **Series** : `.columns` n’existe pas, les noms de colonnes sont dans l’**index**.',
    'Après un `groupby`, la clé est dans l’**index** : `res["ville"]` lève `KeyError`. Utiliser `res.index`, ou `reset_index()`.',
    '`merge` sur une clé passée dans l’index échoue : `reset_index()` d’abord, ou `left_index=True`.',
    'Un calcul entre deux Series d’index différents s’**aligne** : les étiquettes absentes d’un côté donnent `NaN`.',
  ],
  takeaways: [
    'Tout passe par les étiquettes (index + colonnes) ; seul `.iloc` utilise les positions.',
    'Series → `.name`, pas de `.columns` ; DataFrame → `.columns`, pas de `.name`.',
    'groupby, value_counts, isnull().sum() : le résultat est **indexé par ce qu’on a calculé**.',
    '`reset_index()` remet l’index en colonne.',
  ],
  comparisons: [{
    title: 'Je veux réutiliser un résultat… → où est passée la clé ?',
    data: `# df : un magasin par ligne
    ville       pays  ventes  employes
a   Paris     France   120.0        10
b    Lyon     France    80.0         6
c  Berlin  Allemagne     NaN         8
d  Munich  Allemagne   150.0        12
e  Madrid    Espagne    95.0         7`,
    headers: ['Je veux…', 'Code', 'Ce qu’on obtient', 'Comment on l’obtient'],
    rows: [
      ['la liste des pays, après les avoir comptés', '`vc = df["pays"].value_counts()` puis `vc.index`', '`["France", "Allemagne", "Espagne"]`', 'Series : les pays sont dans l’**index**, les nombres sont les valeurs ; `.name = "count"`'],
      ['savoir quelles colonnes ont des trous', '`df.isnull().sum()`', 'Series : `ville 0, pays 0, ventes 1, employes 0`', 'les **noms de colonnes** passent dans l’index ; `.columns` → `AttributeError`'],
      ['lire la colonne « pays » des ventes moyennes par pays', '`g = df.groupby("pays")["ventes"].mean()` puis `g["pays"]`', '`KeyError: \'pays\'`', 'la clé du groupby est devenue l’**index** : `g.index` donne les pays'],
      ['un vrai tableau pays / ventes, pour un export ou un `merge`', '`g.reset_index()`', 'DataFrame, colonnes `pays`, `ventes`', '`reset_index()` remet l’index en colonne ; index 0, 1, 2'],
      ['idem pour le comptage', '`df["pays"].value_counts().reset_index()`', 'colonnes `pays`, `count`', 'même mécanisme'],
      ['dès le départ, garder le pays en colonne', '`df.groupby("pays", as_index=False)["ventes"].mean()`', 'colonnes `pays`, `ventes`', 'évite le `reset_index()`'],
    ],
    conclusion: 'Ce qu’on **regroupe** ou **compte** part dans l’index ; ce qu’on **calcule** devient les valeurs. Avant un export, un graphique ou un `merge` : `reset_index()`.',
  }, {
    title: 'Je veux calculer entre deux colonnes ou deux résultats → l’alignement sur l’index',
    data: `# primes : seulement pour 2 magasins
primes = pd.Series([10, 20],
                   index=["a", "z"])
# a = Paris ; z n’existe pas dans df`,
    headers: ['Je veux…', 'Code', 'Résultat', 'Comment on l’obtient'],
    rows: [
      ['les ventes par employé de chaque magasin', '`df["ventes"] / df["employes"]`', 'Paris `12.0`, Lyon `13.3`, Berlin `NaN`, Munich `12.5`, Madrid `13.6`', 'même index des deux côtés : chaque magasin est divisé par **ses** employés'],
      ['ajouter la prime aux ventes', '`df["ventes"] + primes`', '`a 130`, `b`–`e` **NaN**, `z` **NaN**', 'pandas associe les **étiquettes**, pas les positions : absent d’un côté → NaN'],
      ['ajouter la prime, 0 pour ceux qui n’en ont pas', '`df["ventes"].add(primes, fill_value=0)`', '`a 130`, `b 80`, `d 150`, `e 95`, `z 20`, `c NaN`', '`fill_value=0` remplace l’étiquette manquante d’**un** côté ; Berlin (NaN des deux côtés) reste NaN'],
    ],
    conclusion: 'Un calcul entre Series **s’aligne sur l’index** : vérifier les NaN après un calcul entre deux sources différentes.',
  }],
  related: ['pandas-introduction', 'pandas-agregation', 'pandas-combiner'],
  source: 'Résultats exécutés avec pandas 3.1.1 et 2.2.3',
});
