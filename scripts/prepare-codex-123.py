from pathlib import Path
p=Path('index.html');s=p.read_text()
def change(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b,1)
change('<script src="scripts/wild-spawns.js"></script>','<script src="scripts/wild-spawns.js"></script><script src="scripts/bloom-atlas.js"></script>')
change('<button class="btn batch-settings-action" type="button" data-open-batch-scan>Scan multiple screenshots</button>','<button class="btn batch-settings-action" type="button" data-open-batch-scan><span aria-hidden="true">▣</span><span><strong>Scan screenshots</strong><small>Import multiple companion builds</small></span></button>')
change('<div class="batch-collection-action"><button class="btn" type="button" data-open-batch-scan>▣ Batch scan screenshots</button></div>','<div class="batch-collection-action"><button class="btn" type="button" data-bloom-atlas="plains">✦ Bloom atlas</button><button class="btn" type="button" data-open-batch-scan>▣ Scan screenshots</button></div>')
change('${window.aniimoWildSpawnMarkup(c,rows)}','${window.aniimoWildSpawnMarkup(c,rows)}${window.aniimoBloomAtlasMarkup(c,rows)}')
change('if(regionFirst)return picker+location;','if(regionFirst)return location+picker;')
change('${premiumLocation(c,true)}</div>${nextAction?', '${premiumLocation(c,true)}${window.aniimoBloomCardAction(c)}</div>${nextAction?')
change("picker.showModal();input.focus();","picker.showModal();if(matchMedia('(pointer:fine)').matches&&innerWidth>=750)input.focus();else picker.querySelector('header button').focus({preventScroll:true});")
change('<h2 id="teamPickerTitle">Add Aniimo</h2><button type="button" class="btn" aria-label="Close">×</button>','<h2 id="teamPickerTitle">Add Aniimo</h2><button type="button" class="btn" aria-label="Close" autofocus>×</button>')
change("esc([formFor(c.name)?.label,role(c)].filter(Boolean).join(' · '))","esc([role(c),...elementsFor(c)].filter(Boolean).join(' · '))")
s=s.replace('RC54.122','RC54.123').replace('Expanded sourced wild encounters','Bloom atlas and mobile refinements')
s+='\n<link rel="stylesheet" href="styles/codex-bloom.css">\n'
p.write_text(s)
p=Path('sw.js');s=p.read_text().replace('aniimo-codex-122','aniimo-codex-123').replace("'styles/codex-encounters.css']","'styles/codex-encounters.css','scripts/bloom-atlas.js','styles/codex-bloom.css']");p.write_text(s)
