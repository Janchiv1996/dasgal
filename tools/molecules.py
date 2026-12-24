# Makes content/molecules.js: real 3D shapes for js/ui/molecule.js. Needs: pip install rdkit
#   python3 tools/molecules.py
# A new molecule = one line in LIST: id, SMILES, Mongolian name, English name, formula.
# Shapes come from RDKit (ETKDG + MMFF94). Small inorganic molecules use measured bond lengths and angles (EXACT).
import math, os, re
from rdkit import Chem
from rdkit.Chem import AllChem, rdMolDescriptors
LIST = [
  ('methane', 'C', 'Метан', 'methane', 'CH₄'), ('ethane', 'CC', 'Этан', 'ethane', 'C₂H₆'), ('propane', 'CCC', 'Пропан', 'propane', 'C₃H₈'), ('butane', 'CCCC', 'Бутан', 'butane', 'C₄H₁₀'), ('isobutane', 'CC(C)C', '2-метилпропан', '2-methylpropane', 'C₄H₁₀'), ('neopentane', 'CC(C)(C)C', '2,2-диметилпропан', '2,2-dimethylpropane', 'C₅H₁₂'),
  ('ethene', 'C=C', 'Этен', 'ethene', 'C₂H₄'), ('propene', 'CC=C', 'Пропен', 'propene', 'C₃H₆'), ('cisbut', 'C/C=C\\C', 'цис-бут-2-ен', 'cis-but-2-ene', 'C₄H₈'), ('transbut', 'C/C=C/C', 'транс-бут-2-ен', 'trans-but-2-ene', 'C₄H₈'), ('ethyne', 'C#C', 'Этин', 'ethyne', 'C₂H₂'), ('chloroethene', 'C=CCl', 'Хлорэтен', 'chloroethene', 'C₂H₃Cl'),
  ('ethanol', 'CCO', 'Этанол', 'ethanol', 'C₂H₆O'), ('propanol', 'CCCO', 'Пропан-1-ол', 'propan-1-ol', 'C₃H₈O'), ('isopropanol', 'CC(C)O', 'Пропан-2-ол', 'propan-2-ol', 'C₃H₈O'), ('ethanal', 'CC=O', 'Этаналь', 'ethanal', 'C₂H₄O'), ('propanone', 'CC(C)=O', 'Пропанон', 'propanone', 'C₃H₆O'),
  ('ethanoic', 'CC(=O)O', 'Этаны хүчил', 'ethanoic acid', 'C₂H₄O₂'), ('ethylethanoate', 'CCOC(C)=O', 'Этил этаноат', 'ethyl ethanoate', 'C₄H₈O₂'), ('aspirin', 'CC(=O)Oc1ccccc1C(=O)O', 'Аспирин', 'aspirin', 'C₉H₈O₄'), ('lacticl', 'C[C@H](O)C(=O)O', 'L-сүүн хүчил', 'L-lactic acid', 'C₃H₆O₃'), ('lacticd', 'C[C@@H](O)C(=O)O', 'D-сүүн хүчил', 'D-lactic acid', 'C₃H₆O₃'),
  ('methylamine', 'CN', 'Метиламин', 'methylamine', 'CH₅N'), ('glycine', 'NCC(=O)O', 'Глицин', 'glycine', 'C₂H₅NO₂'), ('alanine', 'C[C@H](N)C(=O)O', 'Аланин', 'alanine', 'C₃H₇NO₂'), ('caffeine', 'Cn1c(=O)c2c(ncn2C)n(C)c1=O', 'Кофеин', 'caffeine', 'C₈H₁₀N₄O₂'),
  ('benzene', 'c1ccccc1', 'Бензол', 'benzene', 'C₆H₆'), ('toluene', 'Cc1ccccc1', 'Толуол', 'toluene', 'C₇H₈'), ('phenol', 'Oc1ccccc1', 'Фенол', 'phenol', 'C₆H₆O'), ('glucose', 'OC[C@H]1O[C@@H](O)[C@H](O)[C@@H](O)[C@@H]1O', 'β-глюкоз', 'β-glucose', 'C₆H₁₂O₆'),
  ('water', 'O', 'Ус', 'water', 'H₂O'), ('ammonia', 'N', 'Аммиак', 'ammonia', 'NH₃'), ('co2', 'O=C=O', 'Нүүрсхүчлийн хий', 'carbon dioxide', 'CO₂'), ('hcl', 'Cl', 'Хлорт устөрөгч', 'hydrogen chloride', 'HCl'),
  ('bf3', 'FB(F)F', 'Борын трифторид', 'boron trifluoride', 'BF₃'), ('nf3', 'FN(F)F', 'Азотын трифторид', 'nitrogen trifluoride', 'NF₃'), ('pcl5', 'ClP(Cl)(Cl)(Cl)Cl', 'Фосфорын пентахлорид', 'phosphorus pentachloride', 'PCl₅'), ('sf6', 'FS(F)(F)(F)(F)F', 'Хүхрийн гексафторид', 'sulfur hexafluoride', 'SF₆'),
]
def pyramid(n, r, ang):                      # n atoms at bond length r with angle ang between any two, the center at 0
    s = math.sin(math.radians(ang / 2)) / math.sin(math.pi / n); c = math.sqrt(max(0, 1 - s * s)); return [(r * s * math.cos(2 * math.pi * i / n), r * s * math.sin(2 * math.pi * i / n), -r * c) for i in range(n)]
EXACT = {
  'water': ('O', 'H', pyramid(2, .958, 104.5)), 'ammonia': ('N', 'H', pyramid(3, 1.012, 107)), 'nf3': ('N', 'F', pyramid(3, 1.365, 102.4)), 'bf3': ('B', 'F', pyramid(3, 1.31, 120)),
  'co2': ('C', 'O', [(-1.16, 0, 0), (1.16, 0, 0)]), 'hcl': ('Cl', 'H', [(1.275, 0, 0)]), 'sf6': ('S', 'F', [(1.56, 0, 0), (-1.56, 0, 0), (0, 1.56, 0), (0, -1.56, 0), (0, 0, 1.56), (0, 0, -1.56)]),
  'pcl5': ('P', 'Cl', [(0, 0, 2.14), (0, 0, -2.14)] + [(2.02 * math.cos(a * 2.0944), 2.02 * math.sin(a * 2.0944), 0) for a in range(3)]),
}
SUB = str.maketrans('0123456789', '₀₁₂₃₄₅₆₇₈₉')
def angle(P, i, j, k):
    a, b = [[P[x][d] - P[j][d] for d in range(3)] for x in (i, k)]; return math.degrees(math.acos(sum(x * y for x, y in zip(a, b)) / math.dist(P[i], P[j]) / math.dist(P[k], P[j])))
lines = []
for key, smi, mn, en, formula in LIST:
    m = Chem.AddHs(Chem.MolFromSmiles(smi)); mass = rdMolDescriptors.CalcMolFormula(m)
    want = {e: int(n or 1) for e, n in re.findall(r'([A-Z][a-z]?)(\d*)', formula.translate(str.maketrans('₀₁₂₃₄₅₆₇₈₉', '0123456789')))}; got = {e: int(n or 1) for e, n in re.findall(r'([A-Z][a-z]?)(\d*)', mass)}
    assert want == got, (key, formula, mass)
    if key in EXACT:
        c, x, Q = EXACT[key]; sym, P = [c] + [x] * len(Q), [(0, 0, 0)] + Q; bonds = [(0, i + 1, 2 if key == 'co2' else 1) for i in range(len(Q))]
    else:
        ids = AllChem.EmbedMultipleConfs(m, 40, randomSeed=7); res = AllChem.MMFFOptimizeMoleculeConfs(m, maxIters=5000); best = min(range(len(ids)), key=lambda i: res[i][1]); C = m.GetConformer(best)
        P = [tuple(C.GetAtomPosition(i)) for i in range(m.GetNumAtoms())]; sym = [a.GetSymbol() for a in m.GetAtoms()]; Chem.Kekulize(m, clearAromaticFlags=True)
        bonds = [(b.GetBeginAtomIdx(), b.GetEndAtomIdx(), int(b.GetBondTypeAsDouble())) for b in m.GetBonds()]
    mid = [sum(p[d] for p in P) / len(P) for d in range(3)]; P = [tuple(p[d] - mid[d] for d in range(3)) for p in P]
    # turn it so that the widest side faces the student
    import numpy as np
    A = np.array(P); u, s, v = np.linalg.svd(A, full_matrices=False) if len(P) > 3 else (None, None, np.eye(3)); v = v if np.linalg.det(v) > 0 else v * np.array([[1], [1], [-1]]); P = [tuple(x) for x in A @ v.T]
    atoms = ' '.join(f'{s},' + ','.join(f'{x:.2f}'.rstrip('0').rstrip('.').replace('-0.', '-.').replace('0.', '.', 1) if abs(x) >= .005 else '0' for x in p) for s, p in zip(sym, P))
    lines.append(f"  {key}: {{ mn: '{mn}', en: '{en}', f: '{formula}', atoms: '{atoms}', bonds: '{' '.join(f'{a}-{b}' + ('=' if o == 2 else '#' if o == 3 else '') for a, b, o in bonds)}' }},")
    centre = max(range(len(P)), key=lambda i: sum(i in b[:2] for b in bonds)); near = [b[0] if b[1] == centre else b[1] for b in bonds if centre in b[:2]]
    print(f'{key:15}{mass:12}', sym[centre], 'angles', sorted({round(angle(P, i, centre, j)) for n, i in enumerate(near) for j in near[:n]}))
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'content', 'molecules.js')
open(out, 'w').write("// Real 3D shapes, made by tools/molecules.py: do not edit by hand, change LIST there. Shown by js/ui/molecule.js\n// atoms: symbol,x,y,z in 0.1 nm. bonds: 0-1 single, 0-1= double, 0-1# triple\nexport const MOLECULES = {\n" + '\n'.join(lines) + '\n};\n')
print(os.path.getsize(out), 'bytes')
