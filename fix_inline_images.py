import glob, re

files = glob.glob(r'C:\Users\Administrator\Documents\Strata\Workspace\geotek-site-deploy\**\*.html', recursive=True)
total = 0
report = []

for f in files:
    t = open(f, encoding='utf-8').read()
    orig = t

    # <div class="slot ..." data-img="..." data-alt="..." data-label="..."></div>
    t = re.sub(
        r'<div class="([^"]*slot[^"]*)" data-img="([^"]+)" data-alt="([^"]+)"(?: data-label="[^"]*")?\s*></div>',
        lambda m: '<div class="%s"><img src="%s" alt="%s" loading="lazy"></div>' % (m.group(1), m.group(2), m.group(3)),
        t
    )

    # <figure class="..." data-img="..." data-alt="..." data-label="..."> \n </figure>
    t = re.sub(
        r'<figure class="([^"]+)" data-img="([^"]+)" data-alt="([^"]+)"(?: data-label="[^"]*")?\s*>[\s]*</figure>',
        lambda m: '<figure class="%s"><img src="%s" alt="%s"></figure>' % (m.group(1), m.group(2), m.group(3)),
        t
    )

    if t != orig:
        open(f, 'w', encoding='utf-8').write(t)
        n = t.count('<img src="/assets/img')
        total += n
        report.append('%s -> %d imgs' % (f, n))

print('\n'.join(report))
print('TOTAL inline img tags:', total)
