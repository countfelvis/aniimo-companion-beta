from pathlib import Path
p=Path('index.html');s=p.read_text()
def change(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b,1)

# Recommended items first, without implying a binding.
change('const names=Object.keys(data.items).filter(item=>!intake||item==="Heritage Amulet"||itemSourceType(item)!=="Unknown").sort((a,b)=>a.localeCompare(b));','const intakeRecommended=new Set(data.creatures.filter(c=>c.caught&&c.ideal&&!hasBinding(c,c.ideal)).map(c=>c.ideal));\n const names=Object.keys(data.items).filter(item=>!intake||item==="Heritage Amulet"||itemSourceType(item)!=="Unknown").sort((a,b)=>(intake?Number(intakeRecommended.has(b))-Number(intakeRecommended.has(a)):0)||a.localeCompare(b));')
change('<strong>${esc(item)}</strong>${boundCount(item)?`<small>🔒 ${boundCount(item)} bound</small>`:""}','<strong>${esc(item)}</strong>${intake&&intakeRecommended.has(item)?\'<small class="codex-recommended">Recommended for your collection</small>\':\'\'}${boundCount(item)?`<small>🔒 ${boundCount(item)} bound</small>`:""}')
change('<option value="">Unbound</option>${items.map(i=>','<option value="">Not recorded</option>${items.map(i=>')
change("${value?'Pending · '+esc(value):busy?'Shared family binding':'Unbound'}","${value?'Pending · '+esc(value):busy?'Shared family binding':'Not recorded'}")
change("</option>`).join('')}</select>`:`<input aria-label=\"Bind", "</option>`).join('')}</select>${c.ideal&&items.includes(c.ideal)&&!busy&&(left(c.ideal)>0||value===c.ideal)?`<button type=\"button\" class=\"btn codex-confirm-recommendation\" data-confirm-recommendation=\"${k}\" ${value===c.ideal?'disabled':''}>✓ Already bound to ${esc(c.ideal)}</button>`:''}`:`<input aria-label=\"Bind".replace('\\`','`'))
# Explicit click flows through original validation and persistence.
change("dialog.querySelector('.item-wizard-bindings').onchange=e=>", "dialog.querySelector('.item-wizard-bindings').onclick=e=>{const b=e.target.closest('[data-confirm-recommendation]');if(!b)return;const k=Number(b.dataset.confirmRecommendation),c=candidates[k],select=dialog.querySelector('[data-rc484=\"'+k+'\"]');if(!c||!select||familyBusy(c)||left(c.ideal)<=0)return;select.value=c.ideal;select.dispatchEvent(new Event('change',{bubbles:true}));};\n   dialog.querySelector('.item-wizard-bindings').onchange=e=>")
change('No quantities entered yet.','No matching equipment.')
change('names.filter((item,i)=>Number($(\'qtyRC2_\'+i).value)>0).length+\' equipment types\'','(()=>{const n=names.filter((item,i)=>Number($(\'qtyRC2_\'+i).value)>0).length;return n+\' equipment type\'+(n===1?\'\':\'s\')})()')
# Improve search navigation and avoid rebuilding every category for blank queries.
change("input.addEventListener('input',render);root.querySelector('header button')","input.addEventListener('input',render);input.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){const first=results.querySelector('button');if(first){e.preventDefault();first.focus()}}else if(e.key==='Enter'){const buttons=results.querySelectorAll('button');if(buttons.length===1){e.preventDefault();buttons[0].click()}}});results.addEventListener('keydown',e=>{if(!['ArrowUp','ArrowDown'].includes(e.key))return;const buttons=[...results.querySelectorAll('button')],i=buttons.indexOf(document.activeElement);if(i<0)return;e.preventDefault();if(e.key==='ArrowUp'&&i===0)input.focus();else buttons[Math.max(0,Math.min(buttons.length-1,i+(e.key==='ArrowDown'?1:-1)))].focus()});root.querySelector('header button')")
change('Explore & search','Search Aniimo Companion')
# Version and loader
s=s.replace('RC54.117','RC54.118').replace('Codex intake and wild habitat atlas','Codex design, guided setup and offline shell')
s += '\n<link rel="stylesheet" href="styles/codex-polish.css"><script src="scripts/codex-polish.js"></script>\n'
p.write_text(s)
