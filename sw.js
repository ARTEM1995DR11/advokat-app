const BUILD='6800';
const CACHE = 'advokat-iphone-offline-v203-restart-'+BUILD;

const CORE = [
  "./settings57-bio.webp?v=6800",
  "./pin6109-emblem.webp?v=6800",
  "./pin6109-marble.webp?v=6800",
  './templates669-background.webp?v=6800',
  './templates671-document.webp?v=6800',
  './templates665-admin.webp?v=6800',
  './templates665-arbitr.webp?v=6800',
  './templates665-civil.webp?v=6800',
  './templates665-count.webp?v=6800',
  './templates665-decor.webp?v=6800',
  './templates665-enforcement.webp?v=6800',
  './templates665-layers.webp?v=6800',
  './templates665-sentence.webp?v=6800',
  './courts80-background.webp?v=6550',

  './',
  './index.html',
  './styles-6800.css?v=6800',
  './dc194-emblem-exact.png?v=6800',
  './dc195-book.png?v=6800',
  './dc195-calculator.png?v=6800',
  './dc195-calendar.png?v=6800',
  './dc196-doc.png?v=6800',
  './dc196-book.png?v=6800',
  './dc196-gavel.png?v=6800',
  './dc196-calendar.png?v=6800',
  './dc197-result-calendar.png?v=6800',
  './cases-folders.css?v=6800',
  './case-lifecycle.css?v=6800',
  './case-stages.css?v=6800',
  './case-dossier.css?v=6800',
  './calendar-premium.css?v=6800',
  './calendar-gavel-gold-v6313.png?v=6800',
  './calendar-foundation.js?v=6800',
  './bg-matters-approved-v487.png?v=6800',
  './case-category-folders-v6486.webp?v=6800',
  './bg-matters-marble-tail-v6428.webp?v=6800',
  './bg-matters-seamless-v6489.webp?v=6800',
  './bg-dossier-continuous-v5833.webp?v=6800',
  './jurisdiction-ivanovo.js?v=6800',
  './app-6800.js?v=6800',
  './appointment-fees.js?v=6800',
  './stage-outcomes.js?v=6800',
  './stage-emboss-icons-v6473.webp?v=6800',
  './case-stage-core.js?v=6800',
  './case-stage-ui.js?v=6800', './investigation-actions.js?v=6800',
  './manifest.webmanifest?v=6800',
  './profile-premium.css?v=6800',
  './settings-premium.css?v=6800',
  './pin-premium.css?v=6800',
  './settings-child-premium.css?v=6800',
  './courts-premium.css?v=6800',
  './templates-premium.css?v=6800',
  './backup-premium.css?v=6800',
  './backup113-save-face.svg?v=6800',
  './backup136-field-lock.svg?v=6800',
  './backup137-warning.svg?v=6800',
  './backup102-marble.webp?v=6800',
  './backup97-archive-tile.webp?v=6800',
  './backup97-case.webp?v=6800',
  './backup97-court.webp?v=6800',
  './backup97-deadline.webp?v=6800',
  './backup98-decor.webp?v=6800',
  './backup97-doc-tile.webp?v=6800',
  './backup97-head.webp?v=6800',
  './backup97-key.webp?v=6800',
  './backup97-layers.webp?v=6800',
  './backup97-lock-tile.webp?v=6800',
  './backup97-lock.webp?v=6800',
  './backup97-restore-tile.webp?v=6800',
  './backup97-tasks.webp?v=6800',
  './backup97-warning.webp?v=6800',

  './courts76-arbitr.webp?v=6800',
  './courts76-bailiff.webp?v=6800',
  './courts76-gas.webp?v=6800',
  './courts76-general.webp?v=6800',
  './courts91-group-directory.webp?v=6800',
  './courts91-group-electronic.webp?v=6800',
  './courts91-group-professional.webp?v=6800',
  './courts76-jurisdiction.webp?v=6800',
  './courts76-mine.webp?v=6800',
  './courts76-practice.webp?v=6800',
  './courts84-scales.webp?v=6800',
  './courts80-background.webp?v=6800',
  './courts83-decor.webp?v=6800',
  './settings57-pin.webp?v=6800', './settings57-lock.webp?v=6800',
  './settings57-privacy.webp?v=6800',
  './settings57-backup.webp?v=6800',
  './settings57-clear.webp?v=6800',
  './VERSION.txt',
  './dossier-layer3-single-sheet-v5995.svg?v=6800',
  './dossier-index-top-general-v6014.webp?v=6800',
  './dossier-index-top-events-v6014.webp?v=6800',
  './dossier-index-top-tasks-v6014.webp?v=6800',
  './dossier-tasks-summary-paper-v6127.webp?v=6800',
  './dossier-tasks-attention-blank-v6170.png?v=6800',
  './dossier-tasks-other-blank-v6170.png?v=6800',
  './dossier-tasks-done-paper-empty-v6173.png?v=6800',
  './dossier-index-top-journal-v6014.webp?v=6800',
  './dossier-journal-paper-empty-v6187.webp?v=6800',
  './dossier-general-nearest-card-v6045.webp?v=6800',
  './dossier-events-upcoming-paper-v6092.webp?v=6800',
  './dossier-scales-exact-v6106.png',
  './dossier-general-main-information-v6049.webp?v=6800',
  './dossier-general-recent-actions-blank-v6056.webp?v=6800',
  './dossier-paper-middle-v6009.webp?v=6800',
  './dossier-paper-foot-v6009.webp?v=6800',
  './premium-icon-180.png',
  './premium-icon-192.png',
  './premium-icon-512.png',
  './bg-today-desk.webp',
  './bg-tasks-planner.webp',
  './bg-matters-folders.webp',
  './scale-gold.webp?v=6800',
  './bg-cal-marble-calendar.webp',
  './bg-new-matter-approved.webp?v=6800',
  './bg-more-marble-office.webp',
  './more-design.css?v=6800',
  './profile-premium.css?v=6800',
  './more-icon-profile-v6490.webp?v=6800',
  './more-settings-sapphire-v6495.webp?v=6800',
  './more-icon-agreement-v6490.webp?v=6800',
  './more-icon-deadline-v6490.webp?v=6800',
  './more-icon-templates-v6490.webp?v=6800',
  './more-icon-reminders-v6490.webp?v=6800',
  './more-icon-search-v6490.webp?v=6800',
  './more-icon-courts-v6490.webp?v=6800',
  './more-icon-backup-v6490.webp?v=6800',
  './header-bell-premium.png?v=6800',
  './header-search-premium.png?v=6800',
  './header-filter-premium.png?v=6800',
  './fab-plus-square-premium.png?v=6800',
  './nav-panel-light.png',
  './nav-panel-light.png?v=6800',
  './nav-active-today.png?v=6800',
  './nav-active-tasks.png?v=6800',
  './nav-active-cases.png?v=6800',
  './nav-active-calendar.png?v=6800',
  './nav-active-more.png?v=6800',
  './folder-icon-scale-kas-v779-fast5926.webp?v=6800',
  './folder-icon-gavel-criminal-v770-fast5926.webp?v=6800',
  './folder-icon-house-document-civil-v789-fast5926.webp?v=6800',
  './folder-icon-doc-koap-v770-fast5926.webp?v=6800'
];
const OPTIONAL = [
  './dossier-layer1-koap-v5925.png?v=6800',
  './dossier-layer1-civil-v5925.png?v=6800',
  './dossier-layer1-criminal-v5925.png?v=6800',
  './dossier-layer1-admin-v5925.png?v=6800',
  './dossier-kraft-layer2-v5942.webp?v=6800',
  './dossier-layer4-front-v5947.webp?v=6800',
  './dossier-front-parchment-v5839.png?v=6800',
  './dossier-header-button-premium-v5859.png?v=6800',
  './new-matter-client.css?v=6800',
  './new-matter-stage.css?v=6800',
  './new-matter-values.css?v=6800',
  './new-matter-save.css?v=6800',
  './premium-icon-180.png?v=6800',
  './premium-icon-192.png?v=6800',
  './bg-matters-approved-v487.png',
  './premium-gold-type-v5249.webp?v=6800',
  './premium-gold-save-v5249.webp?v=6800',
  './quick-sheet-mobile-approved-v5211.webp?v=6800',
  './quick-sheet-marble-approved.webp?v=6800',
  './picker-choice-marble-v5333.png?v=6800',
  './columns-light.png?v=6800',
  './nm-folder-mockup.png?v=6800',
  './nm-scale-mockup.png?v=6800',
  './nm-doc-mockup.png?v=6800',
  './global-search-head-motif-v173.png?v=6800',
  './nav-active-base.png?v=6800',
  './reminder-head-motif-exact.png?v=6800',
  './reminder-footer-scales-exact.png?v=6800',
  './quick-card-task-v5100.png?v=6800',
  './quick-card-hearing-v5100.png?v=6800',
  './quick-card-meeting-v5100.png?v=6800',
  './quick-card-deadline-v5100.png?v=6800',
  './quick-card-journal-v5100.png?v=6800'
];

/* Network first for every app navigation and executable resource. The cache is
   an offline copy, not an update manager. Installation cannot be blocked by
   unavailable resources. Never reload/navigate an open client. */
const PREFIX='advokat-iphone-offline-v203-restart-';
const LEGACY_PREFIX='advokat-iphone-offline-';
const scope=new URL(self.registration.scope);
const absolute=(path)=>new URL(path,scope).href;
const inScope=(url)=>url.origin===scope.origin&&url.pathname.startsWith(scope.pathname);
const isImage=(url)=>/\.(?:png|webp|svg|jpe?g|gif|ico)$/i.test(url.pathname);
const cacheFor=(build)=>PREFIX+build;
const numberOf=(name)=>Number((name.match(/-(\d+)$/)||[])[1]||0);
const buildOf=(url)=>{const v=url.searchParams.get('v');return /^\d+$/.test(v||'')?v:BUILD;};
async function appCaches(){return (await caches.keys()).filter(k=>k.startsWith(LEGACY_PREFIX)).sort((a,b)=>numberOf(b)-numberOf(a)||(b.startsWith(PREFIX)?1:0)-(a.startsWith(PREFIX)?1:0));}
async function network(req,timeout=6500){
  const abort=new AbortController();const timer=setTimeout(()=>abort.abort(),timeout);
  try{return await fetch(req,{cache:'no-store',signal:abort.signal});}finally{clearTimeout(timer);}
}
async function safePut(cache,key,response){try{await cache.put(key,response.clone());}catch(_e){}}
async function cachedResource(req,url){
  const target=isImage(url)?CACHE:cacheFor(buildOf(url));const names=await appCaches();
  for(const name of names.includes(target)?[target,...names.filter(n=>n!==target)]:names){
    const cache=await caches.open(name);
    const hit=await cache.match(req,isImage(url)?{ignoreSearch:true}:undefined);
    if(hit&&hit.ok)return hit;
  }
  return null;
}
async function offlineNavigation(){
  for(const name of await appCaches()){
    const cache=await caches.open(name);const shell=await cache.match(absolute('./index.html'))||await cache.match(absolute('./'));
    if(shell&&shell.ok)return shell;
  }
  return Response.error();
}
function htmlBuild(html){const m=html.match(/<meta\s+name="app-build"\s+content="(\d+)"/i);return m&&m[1];}
function shellFiles(html){
  const files=new Set();
  for(const m of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*>/gi))files.add(m[1]);
  for(const m of html.matchAll(/<link\b[^>]*>/gi)){
    if(!/\brel="(?:stylesheet|manifest)"/i.test(m[0]))continue;
    const href=m[0].match(/\bhref="([^"]+)"/i);if(href)files.add(href[1]);
  }
  return [...files].map(x=>new URL(x,scope)).filter(inScope).map(x=>x.href);
}
function validResource(response,url){
  if(!response||!response.ok)return false;
  const type=response.headers.get('Content-Type')||'';
  // Avoid caching a hosting error page as JS/CSS.
  return !(/\.(?:js|css|webmanifest)$/i.test(url.pathname)&&/text\/html/i.test(type));
}
const warming=new Map();
async function cacheShell(response){
  const html=await response.clone().text();const build=htmlBuild(html);if(!build)return;
  const files=shellFiles(html);if(!files.length)return;
  if(warming.has(build))return warming.get(build);
  const job=(async()=>{
    const cache=await caches.open(cacheFor(build));let i=0,complete=true;
    const runner=async()=>{while(i<files.length){const file=files[i++];try{
      let hit=await cache.match(file);
      if(!validResource(hit,new URL(file))){hit=await network(file,12000);if(!validResource(hit,new URL(file))){complete=false;continue;}await cache.put(file,hit.clone());}
    }catch(_e){complete=false;}}};
    await Promise.all(Array.from({length:4},runner));
    // Only the offline snapshot requires its matching code files. This never
    // delays the online response and is not a release activation condition.
    if(complete){await cache.put(absolute('./index.html'),response.clone());await cache.put(absolute('./'),response.clone());}
  })();
  warming.set(build,job);try{await job;}finally{warming.delete(build);}
}
async function navigate(req){
  try{
    const fresh=new URL(req.url);fresh.searchParams.set('_launch',String(Date.now()));
    const response=await network(fresh.href);
    if(response.ok)return {response,online:true};
  }catch(_e){}
  return {response:await offlineNavigation(),online:false};
}
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const req=event.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(!inScope(url))return;
  if(req.mode==='navigate'){
    // Handle only application entry points; do not cache unrelated same-origin pages.
    const relative=url.pathname.slice(scope.pathname.length);
    if(relative!==''&&relative!=='index.html'&&!/^index-\d+\.html$/.test(relative))return;
    const pending=navigate(req);
    // Clone before returning the original response to the browser.
    const prepared=pending.then(x=>({response:x.response,copy:x.online?x.response.clone():null}));
    event.respondWith(prepared.then(x=>x.response));
    event.waitUntil(prepared.then(x=>x.copy?cacheShell(x.copy):null).catch(()=>{}));return;
  }
  // Only static assets belonging to this application enter the cache. In
  // particular no API response, external court site or user data is cached.
  if(!/\.(?:js|css|webmanifest|png|webp|svg|jpe?g|gif|ico|txt)$/i.test(url.pathname))return;
  if(/\/VERSION(?:-\d+)?\.txt$/.test(url.pathname)){
    // Compatibility for an older page during the one-time transition.
    event.respondWith(network(req).catch(()=>Response.error()));return;
  }
  event.respondWith((async()=>{
    // Approved immutable image names may be reused without network traffic.
    if(isImage(url)){const image=await cachedResource(req,url);if(image)return image;}
    try{
      const response=await network(req);
      if(validResource(response,url)){
        const cache=await caches.open(isImage(url)?CACHE:cacheFor(buildOf(url)));await safePut(cache,req,response);return response;
      }
    }catch(_e){}
    return await cachedResource(req,url)||Response.error();
  })());
});
let warmPromise=null;
async function warmOffline(){
  if(warmPromise)return warmPromise;
  warmPromise=(async()=>{
    // First visit can load before a worker controls the page. Populate the
    // offline copy separately, without delaying registration or activation.
    try{const fresh=new URL('./index.html',scope);fresh.searchParams.set('_launch',String(Date.now()));const shell=await network(fresh.href,12000);if(shell.ok)await cacheShell(shell);}catch(_e){}
    const cache=await caches.open(CACHE);
    // Warm only this worker's known assets; newer HTML is already handled by cacheShell.
    const urls=[...new Set(CORE.concat(OPTIONAL))].filter(x=>isImage(new URL(x,scope)));let i=0;
    const runner=async()=>{while(i<urls.length){const path=urls[i++],url=new URL(path,scope);try{
      if(await cache.match(url.href,{ignoreSearch:true}))continue;
      const response=await cachedResource(url.href,url)||await network(url.href,12000);
      if(response.ok)await safePut(cache,url.href,response);
    }catch(_e){}}};
    await Promise.all([runner(),runner()]);
    // Retain two complete recent shell snapshots. Only our own older caches
    // are eligible for cleanup; never touch IndexedDB or localStorage.
    const names=await appCaches();let complete=0;
    for(const name of names){const c=await caches.open(name);if(await c.match(absolute('./index.html'))){complete++;if(complete>2&&name.startsWith(PREFIX)&&numberOf(name)<Number(BUILD)-1)await caches.delete(name);}}
  })();
  try{await warmPromise;}finally{warmPromise=null;}
}
async function offlineStatus(build){
  const cache=await caches.open(cacheFor(build));const shell=await cache.match(absolute('./index.html'));
  const coreReady=!!shell&&htmlBuild(await shell.clone().text())===build;
  const urls=[...new Set(CORE.concat(OPTIONAL))].filter(x=>isImage(new URL(x,scope)));
  const ready=coreReady&&build===BUILD&&(await Promise.all(urls.map(x=>cache.match(absolute(x),{ignoreSearch:true})))).every(Boolean);
  return {build,coreReady,ready};
}
self.addEventListener('message',event=>{
  const data=event.data;
  if(data&&data.type==='GET_OFFLINE_STATUS'&&event.ports[0]){
    event.waitUntil(offlineStatus(BUILD).then(x=>event.ports[0].postMessage(x)).catch(()=>event.ports[0].postMessage({build:BUILD,coreReady:false,ready:false})));return;
  }
  // Legacy messages accepted only to ease transition from the old UI.
  if(data==='SKIP_WAITING'){event.waitUntil(self.skipWaiting());return;}
  if(data&&data.type==='GET_BUILD'&&event.ports[0]){event.ports[0].postMessage({build:BUILD});return;}
  if(data==='WARM_OFFLINE_ASSETS'||(data&&data.type==='WARM_OFFLINE_ASSETS'))event.waitUntil(warmOffline());
});
