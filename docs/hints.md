# Owner hints and legend

Date: 2026-10-22. Written by the owner. Source text for Case.hint (OLL and PLL) and the legend drawer (STATE task 6). Copy hints as written.

OLL 1 to 20 and 28 to 57 come from docs/oll.csv (2026-11-01), the owner's final list: names, algs and formulas copied exactly. OLL 21 to 27 keep their earlier hints. Sune, Anti-Sune and Pi/Bruno get no hint.

## Hints

| Case | Hint |
|---|---|
| Cross (oll-21) | `(Su) (R U' R' U) (Ne)` |
| Chameleon | `(fat sexy) (fat sledge)` |
| Headlights | `R2 D (~Ne~) D' (~Ne~ ∧ last R')` |
| Bowtie | `Chameleon* ∧ F' to front [*(fat sexy) (fat sledge)]` |
| Blank (oll-1) | `Ne · sledge · U2' · sledge` |
| Zamboni (oll-2) | `T · P` |
| Anti-Dot P-T (oll-3) | `P · U' · T` |
| Dot P-T (oll-4) | `P · U · T` |
| Anti-Square (oll-5) | `~Wide Anti-Sune~` |
| Square (oll-6) | `Wide Anti-Sune` |
| Lightning (oll-7) | `Wide Sune` |
| Anti-Lightning (oll-8) | `~Wide Sune~` |
| Kite (oll-9) | `sexy · sledge[:3] · sexy · F'` |
| Anti-Kite (oll-10) | `Su · sledge · Ne` |
| Upstairs (oll-11) | `[M: Sune · U]` |
| Downstairs (oll-12) | `~[M: Sune · U]~` |
| Gun (oll-13) | `F · insert · R' F' R · insert` |
| Anti-Gun (oll-14) | `[sledge[:3]: U] · F U' F'` |
| Anti-Squeegee (oll-15) | `~(r U r') · sexy · (r U' r')~` |
| Squeegee (oll-16) | `(r U r') · sexy · (r U' r')` |
| Slash (oll-17) | `Su · sledge · U2' · sledge` |
| Crown (oll-18) | `Wide Sune · ~Wide Sune~` |
| Bunny (oll-19) | `M U · sexy · M' · sledge` |
| X (oll-20) | `M U · sexy · M2 · thick insert` |
| Arrow (oll-28) | `fat sexy · M · insert` |
| WTF (oll-29) | `U' · M U · Key · M'` |
| Anti-WTF (oll-30) | `[F: U · 2(Ne U')]` |
| Couch (oll-31) | `R' U' · [F: insert] · R` |
| Anti-Couch (oll-32) | `S · thick Key` |
| Key (oll-33) | `sexy · sledge` |
| City (oll-34) | `sexy · [B': sledge]` |
| Fish Salad (oll-35) | `Ne · sledge · Ne` |
| Wario (oll-36) | `~Su · dip · sledge~` |
| Mounted Fish (oll-37) | `hedge · insert` |
| Mario (oll-38) | `Su · dip · sledge` |
| Anti-Big Lightning (oll-39) | `\|\|R' · T · U R\|\|` |
| Big Lightning (oll-40) | `R' · T · U R` |
| Poodle (oll-41) | `Sune · T` |
| Anti-Poodle (oll-42) | `~Sune~ · T` |
| Anti-P (oll-43) | `\|\|[f: sexy]\|\|` |
| P (oll-44) | `[f: sexy]` |
| T (oll-45) | `[F: sexy]` |
| Seein' Headlights (oll-46) | `[R' U': sledge]` |
| Anti-Breakneck (oll-47) | `[R' U': 2(sledge)]` |
| Breakneck (oll-48) | `[F: 2(sexy)]` |
| Squeezy (oll-49) | `r U' r2 U r2 U r2 U' r` |
| Anti-Squeezy (oll-50) | `~r U' r2 U r2 U r2 U' r~` |
| Ant (oll-51) | `[f: 2(sexy)]` |
| Rice Cooker (oll-52) | `U · [R' U': 2(hedge)]` |
| Anti-Frying Pan (oll-53) | `~Wide Cross~` |
| Frying Pan (oll-54) | `Wide Cross` |
| Highway (oll-55) | `Ne · ~Sune~ · sledge` |
| Streetlights (oll-56) | `(r U r') · 2(insert) · (r U' r')` |
| H (oll-57) | `sexy · M' · thick insert` |

## PLL hints

The PLL list arrived 2026-10-22, in the owner's words. Both lists were replaced the same day by the owner's second version.

```
Ua = (Su) (R' U' R2 U' R') (⇌Su⇌)
Ub = R' U R' U' R' (~insert~) U R2
H = M2 U' M2 U2 M2 U' M2
Z = M' U' 2(M2 U') M' U2 M2
Aa = x R' U (R' D2 R) U' (R' D2 R ∧ last R2) x'
Ab = (Aa*)⁻¹ [*x R' U (R' D2 R) U' (R' D2 R ∧ last R2) x']
E = x' (R U' R') D (Su[:3]) D' (Su[:3]) D (R U' R') D' x
T-perm = (sexy) R' F (anti-sexy ∧ first R2) (Su[:3]) F'
F-perm = R' U' F' (T-perm*[:13]) U R [*(sexy) R' F (anti-sexy ∧ first R2) (Su[:3]) F']
Jb = (Su[:3]) F' (T-perm*[:9]) [*(sexy) R' F (anti-sexy ∧ first R2) (Su[:3]) F']
Ja = x R2 (F R F') R U2 (r' U r) U2 x'
Ra = (anti-sexy) R U R D (R' U' R) D' R' U2 R'
Rb = (~Ne~) U2 R' F (sexy) R' F' R2
Y = (Mounted Fish*) (Key**) [*F (anti-sexy) (Su[:3]) F'] [**(sexy) (sledge)]
Na = (Su) (Jb*) U2 (R U' R') [*(Su[:3]) F' (T-perm[:9])]
Nb = (R' U R U') R' (F' U' F) (sexy) R U' (f R f')
V = (R' U R' U') (R D' R' D) R' (U D') R2 U' R2 D R2
Ga = R2 U (R' U R' U') R U' R2 D (~insert~) D'
Gb = (Ga*)⁻¹ [*R2 U (R' U R' U') R U' R2 D (~insert~) D']
Gc = D (~Ga*~[:14]) [*R2 U (R' U R' U') R U' R2 D (~insert~) D']
Gd = (Gc*)⁻¹ [*D (~Ga~[:14])]
```

## Legend

```
ELEMENTS
sexy        = R U R' U'
anti-sexy   = R U' R' U'
insert      = U R U' R'
sledge      = R' F R F'
Su          = R U R' U        (first half of Sune)
Ne          = R U2' R'        (second half of Sune)

LAYER MODIFIERS
fat         = first turn is 2 layers
thick       = last turn is 2 layers
wide        = first and last turn are 2 layers

TRANSFORMS
⇌alg⇌       = reverse: same moves, backward order, primes unchanged
(alg)⁻¹     = inverse: backward order, flip every turn (X2 stays X2)
||alg||     = left/right mirror: swap R↔L and r↔l, flip every turn except M
              (M stays M); y→y', z→z', x stays
~alg~       = front/back mirror: swap F↔B and f↔b, flip every turn except S
              (S stays S); x→x', y→y', z stays
              for R/U/M/r-only algs: just flip every turn, keep faces

STRUCTURE
n(alg)      = repeat alg n times
[:n]        = first n moves of alg, drop the rest
∧           = applies condition
*           = definition of cited alg
=           = "explanation / other name"

COMMONLY DERIVED ELEMENTS
~Ne~        = R' U2 R
~Sune~      = R' U' R U' R' U2 R
~sexy~      = R' U' R U
sledge[:3]  = R' F R
(sledge[:3])⁻¹ = R' F' R
```
