/* Public demo presentation only. Paid delivery must be verified server-side. */
(()=>{'use strict';function apply(){for(const id of ['export','accuracyExport','import','accuracyImport']){const el=document.getElementById(id);if(el&&!el.disabled){el.disabled=true;if(el.tagName==='BUTTON')el.textContent='Download in full version';el.title='Backups and downloads are available in the purchased edition';}}const target=document.getElementById('backupStatus')||document.getElementById('accuracyExport')?.parentElement;if(target&&!document.getElementById('myp-demo-download-note')){const note=document.createElement('p');note.id='myp-demo-download-note';note.className='myp-demo-download-note';note.textContent='Demo: practice picks stay in this browser. Full-version purchase downloads are not enabled yet.';target.append(note);}}document.addEventListener('click',e=>{if(e.target.closest('#export,#accuracyExport,#import,#accuracyImport')){e.preventDefault();e.stopImmediatePropagation();}},true);new MutationObserver(apply).observe(document.body,{childList:true,subtree:true});apply();})();

// Keep a visible way home even for visitors who opened a shared demo directly.
(() => {
  const banner = document.querySelector('.myp-demo-banner')
  if (!banner) return
  const home = document.querySelector('a.market-return') || document.createElement('a')
  home.className = 'amb-home'
  home.href = '../index.html'
  home.textContent = '← Back to AMB Marketplace'
  banner.prepend(home)
})()
