from pathlib import Path
p=Path('index.html');s=p.read_text()
def change(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b,1)
change('async function scanAniimoScreenshot(img,progress,{identify=false}={}){','async function scanAniimoScreenshot(img,progress,{identify=false,session=null}={}){')
change('const worker=await T.createWorker("eng",1,{logger:()=>{}});','const worker=session?.worker||(await T.createWorker("eng",1,{logger:()=>{}}));\n if(session)session.worker=worker;')
change('}finally{await worker.terminate()}','}catch(error){if(session){session.worker=null;try{await worker.terminate()}catch{}}throw error;}finally{if(!session)await worker.terminate()}')
change('<script src="data/portrait-quality.js"></script>','<script src="data/portrait-quality.js"></script><script src="data/portrait-tones.js"></script>')
change('function portraitFor(c){','function portraitTone(src){return globalThis.ANIIMO_PORTRAIT_TONES?.[String(src||"").split("/").at(-1).slice(0,12)]||"neutral";}\nfunction portraitFor(c){')
change('<div class="art-window"><span class="portrait-focus"','<div class="art-window" data-portrait-tone="${portraitTone(src)}"><span class="portrait-focus"')
change('class="appearance-select-photo" data-preview-look','class="appearance-select-photo" data-portrait-tone="${portraitTone(src)}" data-preview-look')
change("hero.dataset.species=companion.name;const source=artFor(companion,chosenAppearance(companion))||artFor(companion,'Basic');","hero.dataset.species=companion.name;const source=artFor(companion,chosenAppearance(companion))||artFor(companion,'Basic');hero.dataset.portraitTone=portraitTone(source);")
s=s.replace('RC54.120','RC54.121').replace('Codex guided battle and incremental matchups','Codex scanning and encounter details')
s+='\n<link rel="stylesheet" href="styles/codex-encounters.css">\n'
p.write_text(s)
p=Path('sw.js');p.write_text(p.read_text().replace('aniimo-codex-120','aniimo-codex-121').replace('\'data/portrait-quality.js\',','\'data/portrait-quality.js\',\'data/portrait-tones.js\',').replace('\'styles/codex-planning.css\']','\'styles/codex-planning.css\',\'styles/codex-encounters.css\']'))
