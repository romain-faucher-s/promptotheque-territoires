import re, sys
with open(r'C:\Users\romain.faucher\Desktop\DNUM_GEOMATIQUE\11_MISSION_IA\IA_FORMATION\IA_CODE\GEO-DRAFT Sept26\promptotheque_territoire_V4.html','r',encoding='utf-8') as f:
    c = f.read()
# Find renderUnified
start = c.find('function renderUnified')
end = c.find('function viewPromptById', start)
if start<0:
    print("ERROR: renderUnified not found")
    sys.exit(1)
func = c[start:end]
print("renderUnified found at byte", start)
print("Length:", len(func))
checks = [
    ('filterSousRub used', 'filterSousRub' in func),
    ('cat-card in func', 'cat-card' in func),
    ('enterRubrique in func', 'enterRubrique' in func),
    ('GRID mode present', 'MODE GRILLE' in func or 'mode grille' in func.lower()),
    ('LIST mode present', 'MODE LISTE' in func or 'mode liste' in func.lower()),
    ('backToGrid calls buildSousRub', 'backToGrid' in c and 'buildSousRubDropdown' in c[c.find('backToGrid'):c.find('backToGrid')+500]),
]
for name, ok in checks:
    print(f"  {name}: {'OK' if ok else 'ISSUE'}")