#!/usr/bin/env python3
"""Mission Control — dry-run report.
Re-paces the whole syllabus (effort numbers pulled from the app's planner) at several
honest daily capacities and renders a 4-panel matplotlib report."""
import json, math, os
from datetime import date, timedelta
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import MultipleLocator

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "plan_data.json")))

start = date.fromisoformat(D["start"])
total_min = D["totalMin"]
total_h = total_min / 60.0

# ---- palette (matches the app's dark sumi theme) ----
BG, PANEL, INK, MUTE, GRID = "#14110d", "#1e1914", "#ece3cf", "#9a9079", "#3a342a"
SHU, GOLD, EASY = "#d0654c", "#c6a452", "#85a87c"
MISSION_COLOR = {
    "Algorithms": "#6f93bd", "Backend": "#a387b3", "Databases": "#7fa178",
    "Math III": "#c6a452", "Core CS": "#56b6c2", "LazyBull": "#d0654c", "Beyond Syllabus": "#8aa0b3",
}
SCENARIOS = [3, 5, 7]            # hours/day to compare
SCEN_COLOR = {3: "#8aa0b3", 5: "#c6a452", 7: "#d0654c"}

def fin_date(days):  # day 1 == start
    return start + timedelta(days=days - 1)

def days_for(h):
    return math.ceil(total_h / h)

# ---- global style ----
plt.rcParams.update({
    "figure.facecolor": BG, "axes.facecolor": PANEL, "savefig.facecolor": BG,
    "text.color": INK, "axes.labelcolor": INK, "xtick.color": MUTE, "ytick.color": MUTE,
    "axes.edgecolor": GRID, "grid.color": GRID, "font.size": 10,
    "axes.titlecolor": INK, "axes.titlesize": 12, "axes.titleweight": "bold",
})

fig = plt.figure(figsize=(15, 9.5))
fig.suptitle("MISSION CONTROL — Dry-Run", color=INK, fontsize=20, fontweight="bold", x=0.5, y=0.975)
fig.text(0.5, 0.94,
         f"{D['count']} items · {total_h:.0f} total hours · starts {start:%b %-d, %Y}",
         ha="center", color=MUTE, fontsize=11)
gs = fig.add_gridspec(2, 2, hspace=0.34, wspace=0.22, left=0.07, right=0.965, top=0.885, bottom=0.075)

# ── Panel 1: days-to-finish vs hours/day ──────────────────────────────
ax1 = fig.add_subplot(gs[0, 0])
hs = [h / 2 for h in range(4, 17)]          # 2.0 .. 8.0
ds = [days_for(h) for h in hs]
ax1.plot(hs, ds, color=INK, lw=2.2, zorder=2)
ax1.fill_between(hs, ds, color=SHU, alpha=0.07, zorder=1)
for h in SCENARIOS:
    dd = days_for(h)
    ax1.scatter([h], [dd], color=SCEN_COLOR[h], s=70, zorder=4, edgecolor=BG, linewidth=1.5)
    ax1.annotate(f"{h}h/day\n{dd} days · {fin_date(dd):%b %-d}", (h, dd),
                 textcoords="offset points", xytext=(8, 10), color=SCEN_COLOR[h], fontsize=9, fontweight="bold")
ax1.set_title("How long? — days to finish vs hours/day")
ax1.set_xlabel("hours studied per day"); ax1.set_ylabel("calendar days to finish")
ax1.grid(True, alpha=0.25); ax1.set_xlim(1.8, 8.4); ax1.set_ylim(0, max(ds) * 1.12)

# ── Panel 2: cumulative % complete vs calendar day ────────────────────
ax2 = fig.add_subplot(gs[0, 1])
for h in SCENARIOS:
    n = days_for(h)
    xs = list(range(0, n + 1))
    ys = [min(100.0, (day * h * 60) / total_min * 100) for day in xs]
    ax2.plot(xs, ys, color=SCEN_COLOR[h], lw=2.2, label=f"{h}h/day → {n}d ({fin_date(n):%b %-d})")
    ax2.scatter([n], [100], color=SCEN_COLOR[h], s=45, zorder=4, edgecolor=BG, linewidth=1.2)
ax2.axhline(100, color=GRID, lw=1, ls="--")
ax2.set_title("Cumulative completion")
ax2.set_xlabel("calendar day"); ax2.set_ylabel("% of syllabus done")
ax2.set_ylim(0, 108); ax2.grid(True, alpha=0.25)
leg = ax2.legend(facecolor=PANEL, edgecolor=GRID, labelcolor=INK, fontsize=9, loc="lower right")

# ── Panel 3: hours by discipline ──────────────────────────────────────
ax3 = fig.add_subplot(gs[1, 0])
items = sorted(D["byMission"].items(), key=lambda kv: kv[1])
names = [k for k, _ in items]
hrs = [v / 60 for _, v in items]
cols = [MISSION_COLOR.get(k, MUTE) for k in names]
bars = ax3.barh(names, hrs, color=cols, edgecolor=BG, height=0.7)
for b, hh in zip(bars, hrs):
    ax3.text(b.get_width() + max(hrs) * 0.012, b.get_y() + b.get_height() / 2,
             f"{hh:.0f}h ({hh/total_h*100:.0f}%)", va="center", color=INK, fontsize=9)
ax3.set_title("Where the time goes — hours by discipline")
ax3.set_xlabel("hours"); ax3.set_xlim(0, max(hrs) * 1.18); ax3.grid(True, axis="x", alpha=0.2)

# ── Panel 4: hours by curriculum week ─────────────────────────────────
ax4 = fig.add_subplot(gs[1, 1])
wks = sorted(D["byWeek"].keys(), key=int)
wh = [D["byWeek"][w] / 60 for w in wks]
b4 = ax4.bar([f"W{w}" for w in wks], wh, color=GOLD, edgecolor=BG, width=0.72)
avg = sum(wh) / len(wh)
ax4.axhline(avg, color=SHU, lw=1.3, ls="--", label=f"avg {avg:.0f}h/wk")
for b, hh in zip(b4, wh):
    ax4.text(b.get_x() + b.get_width() / 2, b.get_height() + 0.4, f"{hh:.0f}", ha="center", color=MUTE, fontsize=8)
ax4.set_title("Workload by curriculum week")
ax4.set_ylabel("hours"); ax4.set_ylim(0, max(wh) * 1.18); ax4.grid(True, axis="y", alpha=0.2)
ax4.legend(facecolor=PANEL, edgecolor=GRID, labelcolor=INK, fontsize=9)

out = os.path.join(HERE, "report.png")
fig.savefig(out, dpi=130)
print("saved", out)

# ---- text summary ----
print(f"\n{'='*54}\nDRY-RUN — {total_h:.0f} hours total ({D['count']} items)\n{'='*54}")
print(f"{'pace':>9} | {'days':>5} | {'finish date':>14} | {'h/wk':>6}")
print("-" * 46)
for h in [2, 3, 4, 5, 6, 7, 8]:
    n = days_for(h)
    print(f"{h:>6}h/d | {n:>5} | {fin_date(n):%b %-d, %Y} | {h*6:>5}h")
