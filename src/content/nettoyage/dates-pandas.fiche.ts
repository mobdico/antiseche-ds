import { defineFiche } from '../../engine/types';

export default defineFiche({
  id: 'nettoyage-dates',
  title: 'Les dates dans pandas',
  theme: 'nettoyage',
  tags: ['temps', 'manquantes', 'versions'],
  keywords: ['to_datetime', 'pd.to_datetime', 'format', 'errors="coerce"', 'coerce', 'NaT', 'dayfirst', '.dt', 'dt.year', 'dt.month', 'dt.day_name',
    'dt.days', 'dt.to_period', 'to_period', 'resample', 'Timedelta', 'pd.Timedelta', 'DateOffset', 'pd.DateOffset', 'dt.strftime', 'between', 'datetime64',
    'Can only use .dt accessor with datetimelike values', "doesn't match format"],
  summary: 'Convertir une colonne de texte en dates avec `pd.to_datetime`, puis répondre aux questions métier : par mois, depuis combien de jours, quelle échéance.',
  concept: `
- Une colonne lue depuis un CSV contient des dates **en texte** (dtype \`object\`, ou \`str\` en pandas ≥ 3.0). On ne peut ni trier correctement, ni calculer, ni utiliser \`.dt\`.
- \`pd.to_datetime(col, format="%d/%m/%Y")\` convertit **toute la colonne** en \`datetime64\`.
- \`errors="coerce"\` transforme les valeurs illisibles en **NaT** (*Not a Time*, le NaN des dates) au lieu de planter.
- Une fois convertie, \`.dt\` donne accès aux morceaux de chaque date : \`.dt.year\`, \`.dt.month\`, \`.dt.day_name()\`…
`,
  useCase: 'Un fichier de ventes avec une colonne « date » au format jour/mois/année : chiffre d’affaires par mois, ancienneté d’une commande, date d’échéance.',
  syntax: `df["date"] = pd.to_datetime(df["date"], format="%d/%m/%Y", errors="coerce")
df["date"].dt.year                          # l’année de chaque ligne
(df["date"] - pd.Timestamp("2024-01-01")).dt.days
df["date"] + pd.DateOffset(months=1)        # + 1 mois calendaire
df.groupby(df["date"].dt.to_period("M"))["ventes"].sum()`,
  mentalModel: {
    title: 'La règle',
    code: `df["date"] = pd.to_datetime(df["date"], format="%d/%m/%Y", errors="coerce")   # 1. CONVERTIR, une fois
df["date"].dt.month                     # 2. puis .dt pour lire un morceau
df[df["date"] >= "2024-02-01"]          #    comparer à un texte ISO : OK après conversion`,
    note: 'Toujours donner `format=` : sans lui, « 03/02/2024 » est lu **mois/jour** (2 mars).',
  },
  comparisons: [{
    title: 'Je veux… → quel outil ?',
    data: `df = pd.DataFrame({
    "date":   ["03/02/2024", "31/01/2024", "15/03/2024", "pas une date"],
    "ventes": [100,           250,          80,           40],
})
# des textes jour/mois/année ; la ligne 3 est illisible`,
    headers: ['Je veux…', 'Code', 'Résultat (exécuté)'],
    rows: [
      ['transformer le texte en dates', '`pd.to_datetime(df["date"], format="%d/%m/%Y")`', 'dtype `datetime64[ns]` (pandas 2.x) ou `datetime64[us]` (≥ 3.0)'],
      ['ne pas planter sur « pas une date »', '`errors="coerce"`', 'la cellule devient `NaT` ; sans : `ValueError: time data "pas une date" doesn\'t match format`'],
      ['l’année, le mois de chaque vente', '`df["date"].dt.year`, `.dt.month`', 'mois : `2, 1, 3, NaN` (float à cause du NaT)'],
      ['le jour de la semaine', '`df["date"].dt.day_name()`', '`Saturday, Wednesday, Friday, NaN`'],
      ['l’ancienneté en jours depuis le 1ᵉʳ janvier', '`(df["date"] - pd.Timestamp("2024-01-01")).dt.days`', '`33, 30, 74, NaN` : 3 févr. = 31 jours de janvier + 2'],
      ['une échéance à 30 jours', '`df["date"] + pd.Timedelta(days=30)`', '31/01 → **01/03**'],
      ['une échéance à 1 mois', '`df["date"] + pd.DateOffset(months=1)`', '31/01 → **29/02** (fin de mois respectée)'],
      ['le total des ventes **par mois**', '`df.groupby(df["date"].dt.to_period("M"))["ventes"].sum()`', 'janv. `250`, févr. `100`, mars `80` (la ligne NaT est ignorée)'],
      ['idem, avec le 1ᵉʳ du mois en index', '`df.set_index("date").resample("MS")["ventes"].sum()`', 'mêmes totaux, index `2024-01-01`, `2024-02-01`, `2024-03-01`'],
      ['les ventes à partir de février', '`df[df["date"] >= "2024-02-01"]`', 'ventes `100` (3 févr.) et `80` (15 mars)'],
      ['les ventes de janvier à février', '`df[df["date"].between("2024-01-01", "2024-02-29")]`', 'ventes `100` et `250` (bornes incluses)'],
      ['afficher au format français', '`df["date"].dt.strftime("%d/%m/%Y")`', 'retour au **texte** : à faire en dernier'],
    ],
    conclusion: '`.dt` ne marche que sur une colonne **déjà convertie** : sinon `AttributeError: Can only use .dt accessor with datetimelike values`.',
  }],
  pitfalls: [
    'Oublier `format=` : « 03/02/2024 » devient le **2 mars**. Donner le format, ou `dayfirst=True`.',
    'Utiliser `.dt` sur la colonne de texte d’origine → `Can only use .dt accessor with datetimelike values`.',
    'Après `errors="coerce"`, vérifier combien de dates sont devenues `NaT` : `df["date"].isna().sum()`.',
    '`pd.Timedelta` n’a pas de mois : pour « + 1 mois », `pd.DateOffset(months=1)`.',
    'Convertir en texte (`dt.strftime`) trop tôt : on perd le tri et les calculs.',
  ],
  takeaways: [
    'Convertir **une fois** : `pd.to_datetime(col, format=…, errors="coerce")`.',
    'Ensuite `.dt.year`, `.dt.month`, `.dt.days`, `.dt.to_period("M")`.',
    'Jours → `Timedelta` ; mois → `DateOffset`.',
  ],
  related: ['nettoyage-pandas', 'nettoyage-valeurs-manquantes', 'pandas-agregation'],
  source: 'Exemples exécutés avec pandas 2.2.3 et pandas 3.1.1',
});
