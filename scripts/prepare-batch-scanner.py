from pathlib import Path
p=Path('index.html');s=p.read_text()
assert 'RC54.115' in s
def sub(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b)
sub('async function scanAniimoScreenshot(img,progress){','async function scanAniimoScreenshot(img,progress,{identify=false}={}){')
sub('  return {values,bonus,level,cp,spent,arcs,stars,starSource,starSuggestion,preferred:detectAniimoThumbs(img),warning:', '''  let identity='';
  if(identify){
   progress("Reading Aniimo name and form…");
   try{
    await worker.setParameters({tessedit_char_whitelist:"",tessedit_pageseg_mode:"6"});
    const reads=[];
    for(const region of [[.67,.025,.32,.15],[.48,.0,.51,.20]]){
     const result=await worker.recognize(aniimoCrop(img,...region,null));
     if(Number(result.data.confidence)>=40)reads.push(result.data.text||'');
    }
    identity=reads.join(' ').trim();
   }catch{/* Identity remains unknown; user must select a target. */}
  }
  return {values,bonus,level,cp,spent,arcs,stars,starSource,starSuggestion,identity,preferred:detectAniimoThumbs(img),warning:''')
sub('<span id="collectionCount" hidden aria-hidden="true"></span></div><div class="grid" id="creatures">','<span id="collectionCount" hidden aria-hidden="true"></span></div><div class="batch-collection-action"><button class="btn" type="button" data-open-batch-scan>▣ Batch scan screenshots</button></div><div class="grid" id="creatures">')
sub('onclick="openBulkInventory()">Manage equipment</button></div></div>', 'onclick="openBulkInventory()">Manage equipment</button></div><button class="btn batch-settings-action" type="button" data-open-batch-scan>Scan multiple screenshots</button></div>')
sub('id="startManualBuild" onclick="window.activateManualCapabilityEntry(event)">Enter manually</button></div>', 'id="startManualBuild" onclick="window.activateManualCapabilityEntry(event)">Enter manually</button><button type="button" class="btn" data-open-batch-scan>Batch scan</button></div>')
sub('<script>\nconst STAR_REF_KEY','<script src="scripts/batch-scanner.js"></script><script>\nconst STAR_REF_KEY')
sub('</head>','<link rel="stylesheet" href="styles/batch-scanner.css"></head>')
s=s.replace('RC54.115','RC54.116');p.write_text(s)
assert sum(p.stat().st_size for p in Path('.').rglob('*') if p.is_file() and '.git' not in p.parts)<25_000_000
print('Batch scanner integrated; size limit passed')
