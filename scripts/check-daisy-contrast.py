#!/usr/bin/env python3
"""Browser regression for Tessellate DaisyUI token pairs; see docs/daisy-contrast.md."""
import csv
import json
import os
import subprocess
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PALETTE = (
    'import themes from "daisyui/theme/object";'
    'console.log(JSON.stringify(themes));'
)
themes = json.loads(subprocess.check_output(
    ['node', '--input-type=module', '-e', PALETTE], cwd=ROOT, text=True,
))
assert len(themes) == 35, "Review the official DaisyUI catalog when its size changes."
paths = (
    'styles/daisyui.css', 'styles/button.css', 'styles/dropdown-menu.css',
    '.storybook/samples.css', 'styles/tooltip.css',
)
styles = '\n'.join((ROOT / path).read_text() for path in paths)
# Use the real hover declarations in each parallel fixture; we also hover one
# actual component with the pointer in every theme below.
styles += '\n' + (ROOT / 'styles/button.css').read_text().replace(
    ':hover:not(:disabled)', '.audit-hover',
)
fixtures=''.join(f'<button id="btn-{i}" class="ds-button" data-intent="{i}">Text</button><button id="hover-{i}" class="ds-button audit-hover" data-intent="{i}">Text</button><button id="off-{i}" disabled class="ds-button" data-intent="{i}">Disabled</button>' for i in ['default','secondary','destructive','outline','ghost','link'])
fixtures+='<div id="menu" class="ds-menu"><div id="menu-text" class="ds-menu-item">Open <span id="shortcut" class="ds-menu-shortcut">⌘O</span></div><div id="menu-active" class="ds-menu-item" role="menuitemcheckbox" aria-checked="true" data-state="checked" data-highlighted><span class="ds-menu-check" id="checked-icon" aria-hidden="true">✓</span>Selected <span id="shortcut-active" class="ds-menu-shortcut">⌘R</span></div><div id="menu-risk" class="ds-menu-item" data-intent="destructive">Archive</div><div id="menu-off" class="ds-menu-item" data-disabled>Disabled</div></div>'
fixtures+='<div id="tip" class="ds-tooltip">Tooltip</div><div class="ds-canvas-example" data-recipe="daisyui"><div class="ds-form-example"><input id="field" placeholder="Placeholder" /><input id="fieldInvalid" aria-invalid="true"><span id="fieldHint" class="ds-form-hint">Hint</span><span id="fieldError" class="ds-form-error">Error</span></div></div>'
js=r'''tokens => {
  for (const [key,value] of Object.entries(tokens)) document.documentElement.style.setProperty(key,value);
  let canv = document.createElement('canvas');canv.width=canv.height=1;
  let ctx=canv.getContext('2d',{willReadFrequently:true});
  const pixel=(c)=>{ctx.clearRect(0,0,1,1);ctx.fillStyle=c;ctx.fillRect(0,0,1,1);return [...ctx.getImageData(0,0,1,1).data];};
  const rgb=(c,b)=>{const vals=pixel(c),a=vals[3]/255;return a===1?vals.slice(0,3):vals.slice(0,3).map((x,i)=>x*a+b[i]*(1-a));};
  const mix=(color,bg,a)=>color.map((x,i)=>x*a+bg[i]*(1-a));
  const l=(c)=>c.map(x=>x/255).map(x=>x<=0.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0);
  const ratio=(a,b)=>(Math.max(l(a),l(b))+.05)/(Math.min(l(a),l(b))+.05);
  const st=(id,pseudo)=>getComputedStyle(document.getElementById(id),pseudo);
  const base=rgb(tokens['--color-base-100'],[255,255,255]);
  const bg=id=>rgb(st(id).backgroundColor,base);
  const actual = document.querySelector('#btn-default');
  const actualStyle = getComputedStyle(actual);
  const actualHover = ratio(rgb(actualStyle.color,bg('btn-default')),bg('btn-default'));
  const r=(id,parent=null,disabled=false)=>{
    const e=st(id),back=parent?bg(parent):bg(id),fg=rgb(e.color,back);
    const opacity=Number(e.opacity);
    return disabled&&parent?ratio(mix(fg,back,opacity),back):ratio(mix(fg,base,opacity),mix(back,base,opacity));
  };
  const fieldFocus=()=>{const f=document.getElementById('field');f.focus();return st('field').outlineColor};
  const result={
    'tooltip/text':r('tip'),
    'menu/text':r('menu-text','menu'),'menu/highlight text':r('menu-active'),
    'menu/shortcut':r('shortcut','menu',true),'menu/checked indicator 3':r('checked-icon','menu-active'),'menu/highlight shortcut':r('shortcut-active','menu-active',true),
    'menu/destructive text':r('menu-risk','menu'),'menu/disabled text EXEMPT':r('menu-off','menu',true),
    'menu/highlight edge 3':Math.max(ratio(bg('menu-active'),bg('menu')),ratio(rgb(st('menu-active').outlineColor,bg('menu-active')),bg('menu'))),
    'menu/boundary 3':ratio(rgb(st('menu').borderTopColor,base),base),
    'field/text':r('field'),'field/hint':r('fieldHint'),'field/error text':r('fieldError'),
    'field/normal border 3':ratio(rgb(st('field').borderTopColor,base),base),
    'field/invalid border 3':ratio(rgb(st('fieldInvalid').borderTopColor,base),base),
    'field/focus 3':ratio(rgb(fieldFocus(),base),base),
    'field/placeholder':ratio(rgb(st('field','::placeholder').color,base),base),
    'button/real pointer hover':actualHover,
    'base/content':ratio(rgb(tokens['--color-base-content'],base),base)
  };
  for (const intent of ['default','secondary','destructive','outline','ghost','link']) {
    result['button/'+intent+' text']=r('btn-'+intent);
    result['button/'+intent+' hover']=r('hover-'+intent);
    const element = document.getElementById('hover-'+intent);
    element.setAttribute('aria-pressed','true');
    const shadow = st('hover-'+intent).boxShadow;
    result['button/'+intent+' pressed text']=r('hover-'+intent);
    result['button/'+intent+' pressed indicator 3']=shadow==='none'?0:ratio(rgb(st('hover-'+intent).color,bg('hover-'+intent)),bg('hover-'+intent));
    element.removeAttribute('aria-pressed');
    result['button/'+intent+' disabled EXEMPT']=r('off-'+intent);
    if (['default','secondary','destructive'].includes(intent)) {
      const id='btn-'+intent;
      result['button/'+intent+' visible edge 3']=Math.max(ratio(bg(id),base),ratio(rgb(st(id).borderTopColor,bg(id)),base));
    }
  }
  document.getElementById('btn-default').focus();
  result['button/focus 3']=ratio(rgb(st('btn-default').outlineColor,base),base);
  return result;
}'''

browser_options = {'args': ['--no-sandbox']}
if os.environ.get('TESS_CHROMIUM_PATH'):
    browser_options['executable_path'] = os.environ['TESS_CHROMIUM_PATH']
rows = []
failures = []
with sync_playwright() as p:
    browser = p.chromium.launch(**browser_options)
    page = browser.new_page()
    # A bright/accent mode is optional; a CSS fallback is always exercised.
    modes = ['fallback']
    if page.evaluate("CSS.supports('color', 'contrast-color(white)')"):
        modes.append('enhanced')
    for mode in modes:
        css = styles if mode == 'enhanced' else styles.replace(
            '@supports (color: contrast-color(white))',
            '@supports (color: intentionally-unsupported-daisy-audit)',
        )
        page.set_content(f'<style>{css}</style><body>{fixtures}</body>')
        page.locator('#btn-default').hover()
        for theme, tokens in themes.items():
            for pair, ratio in page.evaluate(js, tokens).items():
                threshold = 3 if pair.endswith(' 3') else 4.5
                exempt = pair.endswith(' EXEMPT')
                rows.append((mode, theme, pair, round(ratio, 3), threshold, exempt))
                if not exempt and ratio < threshold:
                    failures.append((mode, theme, pair, ratio, threshold))

if len(sys.argv) == 2:
    with open(sys.argv[1], 'w', newline='') as stream:
        writer = csv.writer(stream)
        writer.writerow(('mode', 'theme', 'pair', 'contrast', 'threshold', 'disabled_exempt'))
        writer.writerows(rows)
for mode in modes:
    pairs = [row for row in rows if row[0] == mode and not row[-1]]
    text = min(row[3] for row in pairs if row[4] == 4.5)
    nontext = min(row[3] for row in pairs if row[4] == 3)
    print(f'{mode}: {len(themes)} themes, {len(pairs)} required checks; minimum {text:.3f} text, {nontext:.3f} non-text')
for fail in failures:
    print('FAIL', *fail, file=sys.stderr)
raise SystemExit(bool(failures))
