"""
Graphiques « avant / après » des fiches Analyse & Visualisation (vrai matplotlib / seaborn).
Usage : python scripts/viz/visu_figures.py  (depuis la racine du projet)
Écrit public/viz/visu/<nom>.png et affiche les chiffres utilisés.
"""
import importlib.util, os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import style
import seaborn as sns

here = os.path.dirname(__file__)
spec = importlib.util.spec_from_file_location("sc", os.path.join(here, "scenarios_viz.py"))
sc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sc)
ns = {}
exec(sc.SETUP, ns)
df = ns["df"]
np = ns["np"]
pd = ns["pd"]

OUT = "public/viz/visu"
os.makedirs(OUT, exist_ok=True)
SAISONS = ["hiver", "printemps", "été"]


def save(f, name):
    f.savefig(os.path.join(OUT, name + ".png"), dpi=110, bbox_inches="tight")
    plt.close(f)


def fig(w=5, h=3, **kw):
    style.use("default")
    return plt.subplots(figsize=(w, h), **kw)


# ---------------------------------------------------------------- Courbes
mois = ["janv", "févr", "mars", "avr"]
ventes = [120, 95, 140, 160]
objectif = [110, 110, 130, 130]

f, ax = fig()
ax.plot(mois, ventes)
ax.plot(mois, objectif)
save(f, "c-brut")

f, ax = fig()
ax.plot(mois, ventes, label="ventes")
ax.plot(mois, objectif, label="objectif", linestyle="--")
ax.set_title("Ventes 2024 : au-dessus de l’objectif depuis mars")
ax.set_xlabel("mois")
ax.set_ylabel("ventes (k€)")
ax.set_ylim(0, 180)
ax.legend()
save(f, "c-habille")

x = np.arange(1, 13)
croissances = [
    ("linéaire : +50 par mois", 50 * x),
    ("exponentielle : ×1,3 par mois", 40 * 1.3 ** x),
    ("logarithmique : ralentit", 250 * np.log(x) + 50),
]
f, axes = fig(9, 2.8, ncols=3, sharey=True)
for ax, (t, y) in zip(axes, croissances):
    ax.plot(x, y, marker="o", markersize=3)
    ax.set_title(t, size=10)
    ax.set_xlabel("mois")
axes[0].set_ylabel("abonnés")
save(f, "c-croissances")
print("croissance mois 12 :", [round(y[-1]) for _, y in croissances])

# ---------------------------------------------------------------- Barres et histogrammes
f, ax = fig(5.5, 3)
vc = df["locations"].value_counts().sort_index()
ax.bar(vc.index, vc, width=4)
ax.set_title("Nombre de jours pour chaque valeur de locations")
ax.set_xlabel("locations")
ax.set_ylabel("jours")
save(f, "b-valeurs-uniques")
print("valeurs uniques de locations :", df["locations"].nunique(), "max répétitions :", vc.max())

f, ax = fig(5.5, 3)
ax.hist(df["locations"], bins=5, edgecolor="white")
ax.set_title("Nombre de jours par tranche de locations")
ax.set_xlabel("locations")
ax.set_ylabel("jours")
save(f, "b-histogramme")
print(df["locations"].value_counts(bins=5).sort_index())

rng = np.random.default_rng(7)
taille = rng.normal(172, 8, 1000).round()          # taille des cyclistes (cm)
duree = rng.lognormal(2.4, 0.55, 1000).round(1)    # durée des trajets (min)
print("taille moy", taille.mean().round(1), "médiane", np.median(taille))
print("durée moy", duree.mean().round(1), "médiane", np.median(duree), "max", duree.max())

f, ax = fig(4.5, 3)
ax.hist(taille, bins=np.arange(144.5, 200, 3), edgecolor="white")
ax.set_title("Taille des cyclistes")
ax.set_xlabel("taille (cm)")
ax.set_ylabel("cyclistes")
save(f, "b-normale")

f, ax = fig(4.5, 3)
ax.hist(duree, bins=20, edgecolor="white", color="#ff7f0e")
ax.set_title("Durée des trajets")
ax.set_xlabel("durée (min)")
ax.set_ylabel("trajets")
save(f, "b-asymetrique")

# ---------------------------------------------------------------- Nuages et corrélations
f, axes = fig(9, 2.9, ncols=3, sharey=True)
for ax, col, unite in zip(axes, ["temp", "humidite", "vent"], ["°C", "%", "km/h"]):
    r = df[col].corr(df["locations"])
    ax.scatter(df[col], df["locations"], s=14)
    ax.set_title(f"{col} : r = {r:.2f}", size=10)
    ax.set_xlabel(f"{col} ({unite})")
axes[0].set_ylabel("locations")
save(f, "n-trois-r")

code1 = df["meteo"].map({"soleil": 1, "nuages": 2, "pluie": 3})
code2 = df["meteo"].map({"pluie": 1, "nuages": 2, "soleil": 3})
r1, r2 = code1.corr(df["locations"]), code2.corr(df["locations"])
print("encodage météo r :", round(r1, 2), round(r2, 2))
for name, code, r, lab in [("n-code-1", code1, r1, ["soleil", "nuages", "pluie"]),
                           ("n-code-2", code2, r2, ["pluie", "nuages", "soleil"])]:
    f, ax = fig(4.5, 3)
    ax.scatter(code, df["locations"], s=14)
    ax.set_xticks([1, 2, 3], labels=[f"{i} = {m}" for i, m in zip([1, 2, 3], lab)])
    ax.set_title(f"meteo encodée : r = {r:.2f}", size=10)
    ax.set_ylabel("locations")
    save(f, name)

# ---------------------------------------------------------------- pandas et grilles
f, ax = fig(4.5, 3)
ax.scatter(df["temp"], df["locations"], s=14)
ax.set_title("Locations selon la température")
ax.set_xlabel("temp (°C)")
ax.set_ylabel("locations")
save(f, "g-un-seul")

def grille(name, partage):
    style.use("default")
    f = plt.figure(figsize=(9, 2.9))
    for i, s in enumerate(SAISONS):
        ax = plt.subplot(1, 3, i + 1)
        sous = df[df["saison"] == s]
        ax.scatter(sous["temp"], sous["locations"], s=14)
        ax.set_title(s, size=10)
        ax.set_xlabel("temp (°C)")
        if partage:
            ax.set_xlim(8, 27)
            ax.set_ylim(200, 800)
        if i == 0:
            ax.set_ylabel("locations")
    save(f, name)

grille("g-grille-libre", False)
grille("g-grille-commune", True)
print(df.groupby("saison")[["temp", "locations"]].agg(["min", "max"]))

# ---------------------------------------------------------------- Seaborn
def sea(name, legend_out=True, **kw):
    sns.set_theme()
    f, ax = plt.subplots(figsize=(5, 3.2))
    sns.scatterplot(data=df, x="temp", y="locations", ax=ax, **kw)
    if ax.get_legend() and legend_out:
        sns.move_legend(ax, "upper left", bbox_to_anchor=(1, 1))
    save(f, name)
    sns.reset_orig()

sea("s-simple")
sea("s-hue", hue="saison")
sea("s-size", hue="saison", size="vent", sizes=(10, 150))
sea("s-style", hue="saison", style="meteo")
sns.set_theme()
g = sns.relplot(data=df, x="temp", y="locations", col="saison", hue="meteo", height=2.8, aspect=0.9)
g.savefig(os.path.join(OUT, "s-relplot.png"), dpi=110, bbox_inches="tight")
plt.close("all")
sns.reset_orig()
print("ok", sorted(os.listdir(OUT)))
