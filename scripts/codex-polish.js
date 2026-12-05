(()=>{
 const modal=document.getElementById('modal'),dialog=document.getElementById('dialog');
 let trigger=null,wasOpen=false;
 // Preserve focus for ordinary modal entry/exit; never bypass existing dirty-state checks.
 document.addEventListener('pointerdown',e=>{if(modal.classList.contains('hide'))trigger=e.target.closest('button,a,input,[tabindex]')},true);
 document.addEventListener('keydown',e=>{if(modal.classList.contains('hide')&&['Enter',' '].includes(e.key))trigger=document.activeElement},true);
 new MutationObserver(()=>{
  const open=!modal.classList.contains('hide');
  if(open&&!wasOpen){dialog.setAttribute('aria-modal','true');if(!dialog.hasAttribute('role'))dialog.setAttribute('role','dialog')}
  if(!open&&wasOpen){dialog.removeAttribute('aria-modal');if(trigger?.isConnected)trigger.focus({preventScroll:true});trigger=null}
  wasOpen=open;
 }).observe(modal,{attributes:true,attributeFilter:['class']});
 // Keyboard focus containment only for the modal, not desktop drawers or native dialogs.
 document.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||modal.classList.contains('hide')||modal.classList.contains('desktop-drawer')||document.querySelector('dialog[open]'))return;
  const candidates=[...dialog.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),summary,[tabindex="0"]')].filter(n=>n.getClientRects().length&&!n.closest('[hidden]'));
  if(!candidates.length)return;const first=candidates[0],last=candidates.at(-1);
  if(e.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){e.preventDefault();last.focus()}
  if(!e.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){e.preventDefault();first.focus()}
 });
 const settings=document.getElementById('settings');
 const status=document.createElement('p');status.id='codex-offline-status';status.setAttribute('role','status');status.textContent='Offline access: checking device support…';
 settings?.append(status);
 if(!('serviceWorker' in navigator)||!window.isSecureContext){status.textContent='Offline access is not supported in this browser.';return}
 function update(){status.textContent=navigator.onLine?'Offline access: app shell and previously loaded artwork are cached when available.':'Offline mode · saved local collection available; synchronization requires internet.'}
 navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{update();window.addEventListener('online',update);window.addEventListener('offline',update)}).catch(()=>{status.textContent='Offline cache unavailable on this device.'});
})();
