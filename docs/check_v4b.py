import re
with open(r'C:\Users\romain.faucher\Desktop\DNUM_GEOMATIQUE\11_MISSION_IA\IA_FORMATION\IA_CODE\GEO-DRAFT Sept26\promptotheque_territoire_V4.html','r',encoding='utf-8') as f:
    c = f.read()
# Count pairs
for op,cl,n in [('/*','*/','comments'),('{','}','braces'),('(',')','parens'),('[',']','brackets')]:
    a=c.count(op); b=c.count(cl)
    print('%s: %d %s vs %d %s -> %s' % (n,a,op,b,cl,'OK' if a==b else 'MISMATCH'))
# Backticks
bt = c.count(chr(96))
print('backticks: %d -> %s' % (bt,'OK' if bt%2==0 else 'ODD'))
# Check key functions exist
for item in ['function renderUnified','function backToGrid','buildSousRubDropdown','ptqSousRubFilter',
    'selectSousRubFilter','toggleSousRubDropdown','escJs','ptqSousRubDropdownWrap','ptqSousRubDropdownBtn','ptqSousRubPanel']:
    print(item + ': ' + ('OK' if item in c else 'MISSING'))
print('File size:', len(c), 'bytes')