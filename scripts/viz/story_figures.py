"""
Graphiques « avant / après » du storytelling (vrai matplotlib, données « vélos » des simulateurs).
Usage : python scripts/viz/story_figures.py  (depuis la racine du projet)
Écrit public/viz/story/<nom>.png et affiche les chiffres utilisés.
"""
import importlib.util, os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import style
import matplotlib.dates as mdates

here = os.path.dirname(__file__)
spec = importlib.util.spec_from_file_location("sc", os.path.join(here, "scenarios_viz.py"))
sc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sc)
ns = {}
exec(sc.SETUP, ns)
df = ns["df"]
np = ns["np"]

OUT = "public/viz/story"
os.makedirs(OUT, exist_ok=True)
GRIS, ROUGE, BLEU, ORANGE = "#b0b0b0", "#d62728", "#1f77b4", "#ff7f0e"
moy = df.groupby("meteo")["locations"].mean().sort_values()   # pluie, nuages, soleil
tab = df.groupby(["saison", "meteo"])["locations"].mean().unstack()  # saison × météo
autres = df[df["meteo"] != "pluie"]["locations"].mean()
baisse = round((1 - moy["pluie"] / autres) * 100)
print("moy", moy.round(0).to_dict(), "baisse pluie", baisse, "%")
print(tab.round(0))


def save(fig, name):
    fig.savefig(os.path.join(OUT, name + ".png"), dpi=110, bbox_inches="tight")
    plt.close(fig)


def fig(w=5, h=2.6):
    style.use("default")
    return plt.subplots(figsize=(w, h))


def barres(ax, couleurs=BLEU, h=0.8, valeurs=True):
    ax.barh(moy.index, moy, height=h, color=couleurs)
    if valeurs:
        for i, v in enumerate(moy):
            ax.text(v + 8, i, round(v), va="center", size=9)


# ---------------------------------------------------------------- La démarche (fiche Audience)
f, ax = fig(3.6, 3)
ax.pie(moy, labels=moy.index, autopct="%1.0f %%", colors=[BLEU, ORANGE, "#2ca02c"])
ax.set_title("Locations moyennes par météo")
save(f, "a0-camembert")

f, ax = fig()
barres(ax)
ax.grid(True)
ax.set_title("Locations moyennes par météo")
save(f, "a1-brut")

f, ax = fig()
barres(ax)
for c in ["top", "right", "left", "bottom"]:
    ax.spines[c].set_visible(False)
ax.tick_params(bottom=False, left=False)
ax.set_title("Locations moyennes par météo")
save(f, "a2-sans-non-donnee")

f, ax = fig()
barres(ax, h=0.45)
for c in ["top", "right", "left", "bottom"]:
    ax.spines[c].set_visible(False)
ax.tick_params(bottom=False, left=False)
ax.set_xticks([])
ax.set_title("Locations moyennes par météo")
save(f, "a3-sans-redondance")


def epure(ax, couleurs):
    barres(ax, couleurs, h=0.45)
    for c in ["top", "right", "left", "bottom"]:
        ax.spines[c].set_visible(False)
    ax.tick_params(bottom=False, left=False)
    ax.set_xticks([])


f, ax = fig()
epure(ax, [ROUGE, GRIS, GRIS])
ax.set_title("Locations moyennes par météo")
save(f, "a4-preattentif")

f, ax = fig(5, 2.9)
epure(ax, [ROUGE, GRIS, GRIS])
ax.text(0, 1.22, f"Les jours de pluie, {baisse} % de locations en moins", transform=ax.transAxes, size=11, weight="bold")
ax.text(0, 1.08, "Locations moyennes par jour, mars-avril 2024", transform=ax.transAxes, size=9, color="#555555")
save(f, "a5-titre-message")

# ---------------------------------------------------------------- Gestalt
ordre_s = ["hiver", "printemps", "été"]
ordre_m = ["soleil", "nuages", "pluie"]
etiq = [f"{s} · {m}" for s in ordre_s for m in ordre_m]
vals = [tab.loc[s, m] for s in ordre_s for m in ordre_m]

f, ax = fig(5, 3.2)
ax.barh(range(9), vals, color=BLEU)
ax.set_yticks(range(9), etiq, size=8)
ax.invert_yaxis()
ax.set_title("Locations moyennes : saison × météo")
save(f, "g-proximite-avant")

pos = [g * 4 + k for g in range(3) for k in range(3)]  # un trou entre chaque saison
f, ax = fig(5, 3.4)
ax.barh(pos, vals, color=BLEU)
ax.set_yticks(pos, ordre_m * 3, size=8)
for g, s in enumerate(ordre_s):
    ax.text(5, g * 4 - 0.85, s, va="center", weight="bold", size=9)
ax.set_ylim(-1.5, 10.6)
ax.invert_yaxis()
ax.set_title("Locations moyennes : saison × météo")
save(f, "g-proximite-apres")

f, ax = fig(4.6, 3)
ax.scatter(df["temp"], df["locations"], s=14, color=BLEU)
ax.set_xlabel("température (°C)"); ax.set_ylabel("locations")
save(f, "g-similarite-avant")

f, ax = fig(4.6, 3)
pl = df["meteo"] == "pluie"
ax.scatter(df.loc[~pl, "temp"], df.loc[~pl, "locations"], s=14, color=GRIS, label="sec")
ax.scatter(df.loc[pl, "temp"], df.loc[pl, "locations"], s=18, color=ORANGE, label="pluie")
ax.legend(frameon=False)
ax.set_xlabel("température (°C)"); ax.set_ylabel("locations")
save(f, "g-similarite-apres")

f, ax = fig(5.4, 2.6)
ax.plot(df["date"], df["locations"], color=BLEU)
ax.set_title("Locations par jour")
ax.xaxis.set_major_formatter(mdates.DateFormatter("%d/%m"))
ax.tick_params(axis="x", labelsize=8)
save(f, "g-enclosure-avant")

f, ax = fig(5.4, 2.6)
ax.plot(df["date"], df["locations"], color=BLEU)
d0, d1 = df["date"].iloc[20], df["date"].iloc[39]
ax.axvspan(d0, d1, color="#ffe8a3", alpha=0.6)
ax.text(d0 + (d1 - d0) / 2, df["locations"].max() * 0.98, "printemps", ha="center", va="top", weight="bold", size=9)
ax.set_title("Locations par jour")
ax.xaxis.set_major_formatter(mdates.DateFormatter("%d/%m"))
ax.tick_params(axis="x", labelsize=8)
save(f, "g-enclosure-apres")

f, ax = fig(4.8, 2.6)
y = range(3)
ax.scatter([tab.loc["hiver", m] for m in ordre_m], y, color=BLEU, s=60, label="hiver", zorder=3)
ax.scatter([tab.loc["été", m] for m in ordre_m], y, color=ORANGE, s=60, label="été", zorder=3)
ax.set_yticks(list(y), ordre_m)
ax.set_ylim(-0.6, 2.6)
ax.legend(frameon=False, loc="upper left", bbox_to_anchor=(1, 1), fontsize=8)
ax.set_title("Hiver ou été : locations moyennes")
save(f, "g-connexion-avant")

f, ax = fig(4.8, 2.6)
for i, m in enumerate(ordre_m):
    ax.plot([tab.loc["hiver", m], tab.loc["été", m]], [i, i], color="#555555", linewidth=2, zorder=1)
ax.scatter([tab.loc["hiver", m] for m in ordre_m], y, color=BLEU, s=60, label="hiver", zorder=3)
ax.scatter([tab.loc["été", m] for m in ordre_m], y, color=ORANGE, s=60, label="été", zorder=3)
ax.set_yticks(list(y), ordre_m)
ax.set_ylim(-0.6, 2.6)
ax.legend(frameon=False, loc="upper left", bbox_to_anchor=(1, 1), fontsize=8)
ax.set_title("Hiver ou été : locations moyennes")
save(f, "g-connexion-apres")

f, ax = fig()
epure(ax, ["#9467bd", "#2ca02c", ORANGE])
ax.set_title("Locations moyennes par météo")
save(f, "g-preattentif-avant")

f, ax = fig()
epure(ax, [ROUGE, GRIS, GRIS])
ax.set_title("Locations moyennes par météo")
save(f, "g-preattentif-apres")

# ---------------------------------------------------------------- Raconter un changement dans le temps
cols = ["temp", "humidite", "vent", "locations"]
noms = ["Température (°C)", "Humidité (%)", "Vent (km/h)", "Locations de vélos"]
f, axes = plt.subplots(nrows=4, ncols=1, figsize=(5.6, 5.6), sharex=True)
for ax, col, nom in zip(axes, cols, noms):
    ax.plot(df["date"], df[col])
    ax.set_title(nom, size=9)
axes[3].xaxis.set_major_formatter(mdates.DateFormatter("%d/%m"))
f.tight_layout()
save(f, "t-faits")

f, axes = plt.subplots(nrows=4, ncols=1, figsize=(5.6, 5.6), sharex=True)
for ax, col, nom in zip(axes, cols, noms):
    ax.plot(df["date"], df[col], color=GRIS, linewidth=1.5)
    ax.text(0, 1.04, nom, transform=ax.transAxes, size=9, weight="bold", color="#333333")
    for c in ["top", "right"]:
        ax.spines[c].set_visible(False)
    ax.tick_params(labelsize=8)
axes[3].plot(df["date"], df["locations"], color=ROUGE, linewidth=2)
j = df["locations"].idxmax()
axes[3].annotate(f"record : {df['locations'][j]}", xy=(df["date"][j], df["locations"][j]), xytext=(14, -4),
                 textcoords="offset points", color=ROUGE, size=8, weight="bold", arrowprops=dict(arrowstyle="->", color=ROUGE))
d0, d1 = df["date"].iloc[20], df["date"].iloc[39]
for ax in axes:
    ax.axvspan(d0, d1, color="#ffe8a3", alpha=0.5)
axes[0].text(0.5, 1.04, "printemps : + chaud, + de vélos", transform=axes[0].transAxes, size=8, color=ROUGE, weight="bold")
axes[3].xaxis.set_major_formatter(mdates.DateFormatter("%d/%m"))
f.tight_layout()
save(f, "t-histoire")
print("record", df["locations"].max(), df["date"][j].date())

# ---------------------------------------------------------------- Style FiveThirtyEight
m3 = df.groupby("meteo")["locations"].mean()
f, ax = fig()
ax.barh(m3.index, m3)
ax.set_title("Locations moyennes par météo")
save(f, "s-defaut")

style.use("fivethirtyeight")
f, ax = plt.subplots(figsize=(5, 2.6))
ax.barh(m3.index, m3)
ax.set_title("Locations moyennes par météo", size=11)
save(f, "s-538")

style.use("fivethirtyeight")
f, ax = plt.subplots(figsize=(5, 2.6))
y = np.arange(3)
ax.barh(y - 0.2, tab.loc["hiver", ordre_m], height=0.4, label="hiver")
ax.barh(y + 0.2, tab.loc["été", ordre_m], height=0.4, label="été")
ax.set_yticks(y, ordre_m)
ax.legend(fontsize=8)
ax.set_title("Hiver et été, entremêlés", size=11)
save(f, "s-left-avant")

style.use("fivethirtyeight")
f, ax = plt.subplots(figsize=(5, 2.6))
ecart = 800
ax.barh(ordre_m, tab.loc["hiver", ordre_m], height=0.6, color=BLEU)
ax.barh(ordre_m, tab.loc["été", ordre_m], height=0.6, left=ecart, color=ORANGE)
ax.text(0, 2.6, "hiver", weight="bold", size=10, color=BLEU)
ax.text(ecart, 2.6, "été", weight="bold", size=10, color=ORANGE)
ax.set_xticks([])
ax.grid(False)
ax.set_ylim(-0.6, 3.1)
ax.set_title("Deux graphiques en un : left=800", size=11)
save(f, "s-left-apres")

style.use("fivethirtyeight")
f, ax = plt.subplots(figsize=(5, 2.6))
ax.barh(m3.index, m3, color=BLEU)
ax.grid(False)
ax.set_title("Une seule couleur", size=11)
save(f, "s-couleur-avant")

style.use("fivethirtyeight")
f, ax = plt.subplots(figsize=(5, 2.6))
couleurs = (m3 > m3.mean()).map({True: "#33A1C9", False: "#ffae42"})
ax.barh(m3.index, m3, color=couleurs)
ax.grid(False)
ax.set_title("Au-dessus de la moyenne : bleu", size=11)
save(f, "s-couleur-apres")
print("moyenne", round(m3.mean()), couleurs.to_dict())

print(len(os.listdir(OUT)), "images dans", OUT)
