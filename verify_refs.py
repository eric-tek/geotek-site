import glob, re, os, sys

base = r'C:\Users\Administrator\Documents\Strata\Workspace\geotek-site-deploy'
files = glob.glob(base + r'\**\*.html', recursive=True)
imgdir = base + r'\assets\img'
avail = set(os.listdir(imgdir))
missing = set()
referenced = set()
mojibake = []

for f in files:
    t = open(f, encoding='utf-8').read()
    for m in re.findall(r'<img src="(/assets/img/[^"]+)"', t):
        name = m.split('/')[-1]
        referenced.add(name)
        if name not in avail:
            missing.add((f, name))
    # detect mojibake: common garbled chars
    for c in set('\u00e0\u00e1\u00e8\u00ea\u00ec\u00f0\u00f5\u00fc\u0161\u02ef\u0301\u0442\u0438\u043f\u043e\u0434\u043a\u0433\u0435\u043d\u0432\u0430\u0431\u0437\u0439\u0436\u043c\u043d\u043a'):
        if c in t:
            mojibake.append((f, c, t.count(c)))

print('Images referenced:', len(referenced))
print('Files in assets/img:', len(avail))
print('MISSING refs:', missing if missing else 'none')
print('Unused files:', avail - referenced - {'logo.webp','logo-mark.jpg','diagram-composite.svg'})
print('Possible mojibake in HTML:')
for f, c, n in mojibake:
    print('  ', f, repr(c), 'x', n)
