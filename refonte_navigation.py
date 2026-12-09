from pathlib import Path
import re, sys

PATHS = ['21-cartes','anniversaires','chomp','dobble','monty-hall','nim/nim-1-tas','nim/nim-2-tas','nim/nim-plusieurs-tas','notakto','roulette-europeenne','roulette','set','shut-the-box','tour-magie-5-cartes']
CSS = '''/* Navigation commune, sans modifier les styles des jeux. */
a.elj-retour {
  display: inline-flex !important; align-items: center; gap: 8px;
  padding: 10px 16px; margin: 0 0 10px; border-radius: 8px;
  background: #153e35 !important; color: white !important;
  font: 600 15px/1.4 system-ui, sans-serif !important;
  text-decoration: none !important; border: 1px solid #ffffff55;
}
a.elj-retour:hover { background: #24654f !important; }
a.elj-retour:focus-visible { outline: 3px solid #d5ad6a; outline-offset: 3px; }
.elj-credit { display: block; text-align: center; font: 14px/1.5 system-ui, sans-serif; padding: 12px; color: #64748b; flex: none; }
@media print { .elj-retour, .elj-credit { display: none !important; } }
'''
JS = '''(() => {
  'use strict';
  const root = new URL('../', document.currentScript.src);
  function init() {
    document.querySelectorAll('a.elj-retour').forEach(a => {
      a.href = root.href;
      a.textContent = '← Retour au portail';
    });
    const credit = document.querySelector('.elj-credit');
    if (credit) credit.textContent = 'Énigmes, logique et jeux · 201-C33-ST';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
'''
ANCHOR = re.compile(r'<a\b[^>]*\bhref\s*=\s*["\'](?:\.\./)+["\'][^>]*>\s*(?:←\s*)?Retour\s+(?:au(?:x)?|à\s+l[’\'])\s*(?:portail|catalogue(?:\s+des\s+jeux)?|jeux|activités|accueil)\s*</a>', re.I)

def transform(s, folder):
    prefix = '../' * len(folder.split('/'))
    if 'elj-retour' in s or 'commun/commun.js' in s:
        raise ValueError('Migration déjà présente')
    s,n = ANCHOR.subn(f'<a class="elj-retour" href="{prefix}">← Retour au portail</a>', s)
    if n != 1: raise ValueError(f'{n} liens reconnus, 1 attendu')
    assets = f'\n<link rel="stylesheet" href="{prefix}commun/commun.css">\n<script defer src="{prefix}commun/commun.js"></script>\n'
    if re.search(r'</head\s*>',s,re.I):
        s=re.sub(r'</head\s*>',lambda m:assets+m[0],s,count=1,flags=re.I)
    else:
        # Les pages historiques peuvent omettre les balises head/body.
        m=re.search(r'<(?:main|body)\b',s,re.I)
        if not m: raise ValueError('Début de contenu introuvable')
        s=s[:m.start()]+assets+s[m.start():]
    credit='\n<div class="elj-credit" role="contentinfo">Énigmes, logique et jeux · 201-C33-ST</div>\n'
    m=re.search(r'</body\s*>|</html\s*>',s,re.I)
    if not m: raise ValueError('Fin HTML introuvable')
    s=s[:m.start()]+credit+s[m.start():]
    return s

def main():
    root=Path(__file__).resolve().parent
    if not (root/'jeux.js').is_file() or not (root/'index.html').is_file():
        raise ValueError('Placer ce script à la racine du portail.')
    changes={}
    for folder in PATHS:
        p=root/folder/'index.html'
        try: changes[p]=transform(p.read_bytes().decode('utf-8'),folder)
        except Exception as e: raise ValueError(f'{folder}: {e}') from e
    for name,content in [('commun.css',CSS),('commun.js',JS)]:
        p=root/'commun'/name
        if p.exists(): raise ValueError(f'{p} existe déjà')
        changes[p]=content
    if '--appliquer' not in sys.argv:
        print('Simulation : aucun fichier modifié. Fichiers concernés :')
        for p in changes: print(p.relative_to(root))
        print('Relancer avec --appliquer pour effectuer la migration.')
        return
    for p,s in changes.items():
        p.parent.mkdir(parents=True,exist_ok=True)
        p.write_bytes(s.encode('utf-8'))
    print(f'{len(PATHS)} applications migrées. Aucun appel à Git effectué.')

if __name__=='__main__':
    try: main()
    except Exception as e: sys.exit(f'Arrêt : {e}')
