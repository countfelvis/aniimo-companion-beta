from pathlib import Path
import re
p=Path("index.html");s=p.read_text()
assert "RC54.114" in s
def sub(old,new):
 global s
 assert s.count(old)==1,(old[:90],s.count(old))
 s=s.replace(old,new)
# One visible acquisition destination whenever the existing location is already actionable.
sub("const nextAction=nextStep?premiumActionButton(c,nextStep.action", "const hasLocationAction=!c.caught&&nextStep?.action==='acquisition'&&/<button\\b/.test(mode==='large'?premiumLocation(c,true):location);\n const nextAction=nextStep&&!hasLocationAction?premiumActionButton(c,nextStep.action")
sub("<div class=\"showcase-build-action\">${nextAction}</div>`}", "${nextAction?`<div class=\"showcase-build-action\">${nextAction}</div>`:''}`}")
sub("bound:'Equipped',suggested:'Suggested'", "bound:'Bound',suggested:'Suggested'")
sub("${Number(n)===0?`<span class=\"equipment-unowned-note\">Not yet acquired</span>`:", "${Number(n)===0?'':")
sub("const options=Object.keys(data.items).filter(i=>i!==c.ideal).map", "const options=Object.keys(data.items).filter(i=>i!==c.ideal).sort((a,b)=>Number(bindings.includes(b)||available(b)>0)-Number(bindings.includes(a)||available(a)>0)||a.localeCompare(b)).map")
sub('class="multi-bind-option"><input type="checkbox" class="binding-choice"', 'class="multi-bind-option" data-refine-unavailable="${!bindings.includes(i)&&available(i)<=0?'+"'yes':'no'"+'}"><input type="checkbox" class="binding-choice"')
sub('<p class="hint">Record items already bound in-game.</p><div class="multi-bind-list">', '<p class="hint">Record items already bound in-game.</p><label class="refine-other-toggle"><input type="checkbox" data-refine-show-unavailable> Show unavailable items for record corrections</label><div class="multi-bind-list">')
# Keep actionable map source and inventory details, remove duplicate acquisition button when map exists.
sub('<div class="rc36-plan-links"><button type="button" class="btn pp-plan-details" onclick="showUpgradeFarmItem(decodeURIComponent(\'${code(r.item)}\'))">Acquisition details ›</button></div>', '${alphaFarmingSources[r.item]?.boss&&alphaMapPhotos[alphaFarmingSources[r.item].boss]?.image?\'\':`<div class="rc36-plan-links"><button type="button" class="btn pp-plan-details" onclick="showUpgradeFarmItem(decodeURIComponent(\'${code(r.item)}\'))">Source details ›</button></div>`}')
s=re.sub(r'<div class="shortage-preview"><small>\$\{recipients\.length\?.*?</small><button', '<div class="shortage-preview"><button',s,count=1)
sub("No missing items</strong><p>Your selected Aniimo have enough copies. Include uncaught Aniimo to plan ahead.</p>", "Equipment needs covered</strong><p>All selected Aniimo have enough copies.</p>")
sub("button.textContent=dirty()?'Save loadout':ready()?'Loadout saved':'Choose combat skills';", "button.textContent=dirty()?'Save loadout':ready()?'✓ Saved':'Choose combat skills';button.classList.toggle('refine-saved',!dirty()&&ready());")
# Always retain the search input in DOM for the guide's handlers; hide only when small.
sub('<label class="sg-search-label"><input class="sg-search"', '<label class="sg-search-label" ${entries.length<=8?\'hidden\':\'\'}><input class="sg-search"')
# One three-way portrait setting, preserve old input IDs and handlers.
sub('<label class="portrait-background-setting"><input type="checkbox" id="portraitBackgrounds" checked> Thematic portrait backgrounds</label><label class="portrait-background-setting"><input type="checkbox" id="portraitFocus" checked> Character focus (soften scenery)</label>', '<div class="refine-portrait-options"><strong>Portrait style</strong><div class="refine-portrait-choices" role="group" aria-label="Portrait style"><button type="button" data-portrait-choice="basic"><span class="refine-style-preview basic"></span>Basic</button><button type="button" data-portrait-choice="thematic"><span class="refine-style-preview thematic"></span>Thematic</button><button type="button" data-portrait-choice="focus"><span class="refine-style-preview focus"></span>Focused</button></div><input type="checkbox" id="portraitBackgrounds" checked hidden><input type="checkbox" id="portraitFocus" checked hidden></div>')
# Correct 2-card alignment with a stable metadata row; preserve form, source and personality.
sub('onchange="setUpgradeScope(this.value)"><option value="all">All Aniimo</option><option value="favorites">Favorites</option><option value="team">Selected team</option>', 'onchange="const [scope,future]=this.value.split(\'-\');const input=document.getElementById(\'includeFutureItems\');input.checked=future===\'future\';setUpgradeScope(scope);input.dispatchEvent(new Event(\'change\',{bubbles:true}))"><option value="all-caught">Caught Aniimo</option><option value="all-future">All Aniimo (include uncaught)</option><option value="favorites-caught">Caught favorites</option><option value="favorites-future">All favorites</option><option value="team-caught">Selected team</option><option value="team-future">Selected team (include uncaught)</option>')
sub("$('upgradeFocusSelect').value=upgradeScope;", "$('upgradeFocusSelect').value=upgradeScope+($('includeFutureItems').checked?'-future':'-caught');")
# Use actual built-in source despite the newer enhanced derivative.
sub("artFor(c,'Basic')===basicArt", "(artFor(c,'Basic')===basicArt||artFor(c,'Basic')===globalThis.ANIIMO_PORTRAITS_HD[basicArt])")
s=s.replace('RC54.114','RC54.115').replace('Catalog data and portrait focus','Companion refinement · streamlined workflow')
# External refinements: no player data writes beyond existing preference handlers.
Path('styles').mkdir(exist_ok=True)
Path('styles/companion-refinement.css').write_text('''/* Shared visual system and responsive refinement. */
html:not([data-aniimo-theme="light"]) #modal #dialog.dialog{--refine-panel:#15212e;--refine-raised:#1d2c3c;background:var(--refine-panel)!important;color:#e6edf6!important;border-color:#46576a!important}
html:not([data-aniimo-theme="light"]) #modal #dialog.dialog :is(.profile-heading,.sg-header,.studio-head15){color:var(--text)!important}
html:not([data-aniimo-theme="light"]) #modal #dialog.dialog :is(.multi-bind-list,.binding619,.alternate-bindings,.rc52-loadout,.sg-skill,.appearance-gallery-card,.profile-summary){background:#1c2a39!important;border-color:#405166!important}
html:not([data-aniimo-theme="light"]) #modal #dialog.dialog :is(.btn,.profile-actions button,.rc542-choice){border-color:#405166!important}
#modal #dialog.dialog .profile-heading :is(.btn,button[aria-label*="Close"]){min-width:44px;min-height:44px}
#collection :is(#premiumResults,#collectionCount,.gallery-count,.comparison-complete),#settings #reminderExport,#upgrades .iw19 [data-iw="missing"],#upgrades .iw19:not(:has([data-iw="ready"])),#upgrades .shortage-preview small{display:none!important}
#collection .premium-card .showcase-build-action:empty{display:none!important}
#collection .premium-card .premium-info{min-width:0}
#collection .premium-card .premium-personality-group{flex:0 0 auto!important}
#collection .premium-card.premium-cards .rc5420-attributes{min-height:48px!important;align-content:start!important;align-items:center!important;gap:3px!important}
#collection .premium-card.premium-cards .rc5420-attributes .premium-personality-group{font-size:10px!important;margin:0!important}
#collection .premium-card.premium-compact .density-mini-favorite{transform:scale(.83);transform-origin:top right}
#collection .premium-card.premium-compact[data-state="complete"] .premium-art{outline:1px solid #8acdbb;outline-offset:-2px}
#collection .premium-card.premium-compact[data-state="none"] .density-name{color:var(--muted)!important}
#collection .premium-card.premium-compact[data-state="none"] .premium-art{opacity:.91}
#collection .premium-card.premium-compact>.premium-art img.creature-art{object-fit:contain!important;max-height:98%!important;max-width:96%!important}
#collection .premium-card[data-species="Cornet"] .premium-art img.creature-art{scale:1.04!important}
#collection .premium-card:is([data-species="Glacy"],[data-species="Glameep"]) .premium-art img.creature-art{scale:.88!important;translate:0 1%!important}
html[data-portrait-focus="on"] #collection .premium-card:is([data-species="Pouchwisp"],[data-species="Glacy"],[data-species="Glameep"]){--portrait-subject-filter:brightness(.97) contrast(1.045) drop-shadow(0 3px 3px #0009)!important}
#dialog .binding619-alternates:not(:has([data-refine-show-unavailable]:checked)) .multi-bind-option[data-refine-unavailable="yes"]:not(:has(input:checked)){display:none!important}
#dialog .refine-other-toggle{display:flex;align-items:center;gap:8px;font-size:12px;padding:8px 0;color:var(--muted)}
#dialog .refine-other-toggle input{width:18px;height:18px}
#dialog .refine-saved{border:0!important;background:none!important;box-shadow:none!important;color:var(--green)!important;padding:2px 0!important;min-height:24px!important;opacity:1!important;cursor:default}
#dialog .sg-search-label[hidden]{display:none!important}
#dialog .sg-premium632 .sg-skill{margin:0!important}
#dialog .rc52-loadout{padding:10px!important}
#dialog .alpha-map-controls{display:flex!important;flex-wrap:wrap;justify-content:center;gap:5px!important}
#dialog .alpha-map-controls .btn{min-height:38px!important}
#upgrades .shortage-preview{justify-content:flex-end!important;margin-top:5px!important;padding-top:5px!important}
#upgrades .planned-recipients,#upgrades .upgrade-action-stack{gap:6px!important}
#upgrades .pp-empty{padding:10px!important}
#upgrades .upgrade-future{display:none!important}
#items #itemlist .equipment-tile{padding:9px!important;gap:5px!important;min-height:0!important}
#items #itemlist .equipment-tile .equipment-icon{width:70px!important;height:70px!important;max-width:70px!important;max-height:70px!important}
#items #itemlist .equipment-tile-name{font-size:clamp(13px,2.6vw,18px)!important;line-height:1.2!important}
#items #itemlist .inventory-stock-label{font-size:11px!important}
#items #itemlist .equipment-tile-stats{padding:5px 0!important}
#settings .refine-portrait-options{display:grid;gap:9px;margin:10px 0}
#settings .refine-portrait-choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
#settings .refine-portrait-choices button{background:var(--panel2);color:var(--text);border:1px solid var(--line);border-radius:9px;padding:5px;min-width:0;display:grid;gap:5px;text-align:center;font-size:12px}
#settings .refine-portrait-choices button[aria-pressed="true"]{border-color:var(--green);box-shadow:inset 0 0 0 1px var(--green)}
#settings .refine-style-preview{height:60px;display:block;border-radius:5px;background:#243244;position:relative;overflow:hidden}
#settings .refine-style-preview::after{content:"";position:absolute;inset:4px;background:url("../assets/artwork/606aa9dba38f892cde3402097ef6c9ac7db013b6c892c2e5d5fcac8a0da55bf6.webp") center/contain no-repeat}
#settings .refine-style-preview.thematic,#settings .refine-style-preview.focus{background:linear-gradient(120deg,#6b3a32,#382c36 60%,#1b2634)}
#settings .refine-style-preview.focus{background:radial-gradient(ellipse,#695c5e,#1d2936 78%)}
#settings .settings-card{margin-block:8px!important}
#battle .bh-body label{margin-block:5px!important}
#battle .bh-body :is(select,input[type="search"]){min-height:40px!important}
#battle .rc52-enemies{gap:7px!important}
#battle .bh-check{accent-color:var(--green)}
#battle .team-slot-list{gap:7px!important}
#battle .team-slot-list button{min-height:50px}
@media (max-width:749px){
 html body header.app-header{scroll-margin-top:env(safe-area-inset-top,0px)}
 html body :is(#collection,#items,#upgrades,#battle,#settings){scroll-padding-top:env(safe-area-inset-top,0px);scroll-padding-bottom:calc(110px + env(safe-area-inset-bottom,0px))}
 html body #modal #dialog.dialog{max-height:calc(100dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px) - 20px)!important;overscroll-behavior:contain}
 #collection .premium-card.premium-cards .rc5420-header{min-height:96px!important}
 #collection .premium-card.premium-cards .premium-info{gap:5px!important}
 #items #itemlist .equipment-tile .equipment-icon{width:58px!important;height:58px!important}
}
''')
Path('scripts/companion-refinement.js').write_text('''(()=>{const root=document.documentElement;const settings=document.getElementById('settings');const btns=[...settings.querySelectorAll('[data-portrait-choice]')];const bg=document.getElementById('portraitBackgrounds'),focus=document.getElementById('portraitFocus');function updatePortrait(){const active=!bg.checked?'basic':focus.checked?'focus':'thematic';btns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.portraitChoice===active)))}for(const b of btns)b.addEventListener('click',()=>{const v=b.dataset.portraitChoice;bg.checked=v!=='basic';focus.checked=v==='focus';root.dataset.portraitBackgrounds=bg.checked?'on':'off';try{localStorage.setItem('aniimo-dev-v710rc426::aniimo-companion-dev-v155-data::portrait-backgrounds',root.dataset.portraitBackgrounds)}catch{}bg.dispatchEvent(new Event('change',{bubbles:true}));focus.dispatchEvent(new Event('change',{bubbles:true}));updatePortrait()});bg.addEventListener('change',updatePortrait);focus.addEventListener('change',updatePortrait);updatePortrait();
// Keep the original workflow and data intact; remove only duplicated visual summaries.
const footer=settings.querySelector('.pathfinder-footer');if(footer)settings.append(footer);
})();''')
s=s.replace('</head>','<link rel="stylesheet" href="styles/companion-refinement.css"></head>',1)
s=s.replace('<script>\nconst STAR_REF_KEY','<script src="scripts/companion-refinement.js"></script><script>\nconst STAR_REF_KEY',1)
p.write_text(s)
assert sum(x.stat().st_size for x in Path('.').rglob('*') if x.is_file() and '.git' not in x.parts)<25_000_000
print('Refinement generated')
