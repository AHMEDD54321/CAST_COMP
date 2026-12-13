# CastComp — Alloy Charge Calculator

**Created by MUHAMMAD AHMED**

Compositional control in melting & casting. Enter the base metal and its purity, the alloy composition you need and the master alloys you will add. CastComp gives the weight of each master alloy and of the base metal **for a 1 kg (1000 g) melt** and for your own casting weight.

## Three ways to open it

| How | What to do | Engine used |
|---|---|---|
| **From a web link** (GitHub Pages) | Open `https://<your-username>.github.io/CastComp/` | JavaScript engine in the browser |
| **On your computer, with Python** | Double-click `Start CastComp.bat` (or run `python app.py`) | Python back end |
| **On your computer, without Python** | Double-click `static/index.html` | JavaScript engine in the browser |

The badge at the top right shows which engine is running. The two engines are the same program: `static/engine.js` is a line-by-line port of the Python engine in `engine/`. `tests/cross_check.py` runs both on thousands of random cases and checks that they give identical results. The last check covered 80,020 cases with 0 differences.

## Putting it on GitHub (so it opens from a link)

1. Sign in at **github.com** (create a free account if needed).
2. Click **+** (top right) → **New repository**. Name it `CastComp`, choose **Public**, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**.
4. Unzip `CastComp.zip` on your computer. Open the `CastComp` folder, select **everything inside it** (the `engine`, `static`, `tests` and `data` folders and all the files) and drag it onto the GitHub page. Then click **Commit changes**.
   *Drag the contents, not the `CastComp` folder itself. `index.html` must be at the top level of the repository.*
5. Go to **Settings** → **Pages**. Under *Build and deployment*, set *Source* to **Deploy from a branch** and *Branch* to **main**, folder **/ (root)**. Click **Save**.
6. Wait 1–2 minutes and refresh the Pages settings page. It shows your link:
   **`https://<your-username>.github.io/CastComp/`**. Anyone can open this link on a phone or computer.

To update the site later, upload the changed files to the same repository again. The link stays the same.

## The four steps

1. **Base metal**: choose Al, Cu, Mg, Zn, Ni, Sn, Pb or any other element, and enter its purity. You can also enter impurities from the certificate (optional).
2. **Target composition**: enter the wt% of each element, or start from a preset (A356, 6061, 2024, 7075, AZ91, brasses, Zamak…).
3. **Master alloys**: pick them from the library, or press **Suggest master alloys**. You can edit compositions to match your certificate, create custom master alloys and set fixed additions (e.g. a grain refiner at 0.2 %).
4. **Melt weight**: enter the casting weight (g or kg), an optional allowance %, the weighing resolution and, if needed, the element recovery % for melt losses.

The charge sheet shows the weights, a composition check re-calculated from the rounded weights, the full mass balance, and buttons to print or export to CSV.

## How the calculation works

For a charge of mass M, with base-metal weight x_b and master-alloy weights x_i:

```
x_b + Σ x_i = M                                   (total charge)
x_b·c_bj + Σ x_i·c_ij = t_j·M      for every alloying element j
```

c_ij is the fraction of element j in material i, and t_j is the target fraction. All the equations are solved together, using non-negative least squares by Householder QR. This handles multi-element master alloys, base-metal impurities, fixed additions and melt losses (recovery). The program reports clearly when a composition is impossible.

Example (A356, base Al 99.7 %, Al-50Si + pure Mg 99.9 %):
Al-50Si = 70 g ÷ 0.50 = **140 g**; Mg = 3.5 g ÷ 0.999 = **3.50 g**; Al = 1000 − 143.50 = **856.50 g**.

## Files

```
index.html           opens the program (entry page for GitHub Pages)
static/              front end: index.html, style.css, app.js, engine.js (browser engine)
engine/              Python engine: solver.py, calculator.py, suggest.py, library.py
app.py               Python back end / local server
tests/               test_engine.py (hand calculations), cross_check.py (Python vs browser engine)
Start CastComp.bat   start the Python version on Windows
```

Run the tests: `python -m unittest discover tests` and `python tests/cross_check.py` (needs Node.js).

## Notes
- Master alloy compositions in the library are **nominal**. Edit them to match the certificate of the lot you use.
- Custom master alloys are saved in `data/` (Python version) or in your browser (web version).
