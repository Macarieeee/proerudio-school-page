"""Append reproducible Lighthouse summaries to the Romanian handover."""
from pathlib import Path
import json
import sys

report = Path(__file__).resolve().parents[1] / 'docs/PERFORMANCE_REPORT.md'
labels = ['Pagina principală','Contact','Înscriere anuală','Înscriere de vară','Curs Englishland','Cambridge Mock Tests','Galerie','Articol Cambridge']
base = report.read_text(encoding='utf-8-sig').split('## Rezultate Lighthouse')[0].rstrip()
output = [base, '', '## Rezultate Lighthouse', '']
for heading, filename in zip(['Înainte', 'După'], sys.argv[1:]):
    run = json.loads(Path(filename).read_text(encoding='utf8'))
    output.extend([f'### {heading}', '', '| Pagină | Performance | SEO | Accesibilitate | Best Practices | LCP (s) | CLS | TBT (ms) | FCP (s) | Răspuns server (ms) | Cereri | Transfer (KB) |','|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|'])
    for i, (url, data) in enumerate(run['routes'].items()):
        if 'error' in data or data.get('errors') or not data.get('scores'):
            output.append(f'| {labels[i]} | Eroare Lighthouse | | | | | | | | | | |')
            continue
        scores=data['scores']
        metrics=data['metrics']
        def n(k, scale=1, digits=0):
            value=metrics.get(k)
            return '–' if value is None else f'{value/scale:.{digits}f}'
        row=[labels[i]]+[str(round(scores[k]*100)) if scores.get(k) is not None else '–' for k in ['performance','seo','accessibility','best-practices']]
        row.extend([n('largest-contentful-paint',1000,2),n('cumulative-layout-shift',1,3),n('total-blocking-time'),n('first-contentful-paint',1000,2),n('server-response-time',1,1),str(data.get('requests','–')),str(round(data.get('bytes',0)/1000))])
        output.append('| '+' | '.join(row)+' |')
    entry=run.get('entry',{})
    output.extend(['',f"Entry JS: {entry.get('bytes','–')} bytes ({entry.get('gzip','–')} gzip). JS total: {run['assets']['.js']['bytes']} bytes. CSS total: {run['assets']['.css']['bytes']} bytes.",''])
output.append('Măsurătorile locale sunt sensibile la încărcarea procesorului și a discului. Solicitările externe din buildul inițial depind de conexiunea rețelei. Timpul de răspuns în localhost nu măsoară latența hostingului final.')
report.write_text('\n'.join(output)+'\n',encoding='utf8')
