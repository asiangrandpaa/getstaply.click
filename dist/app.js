'use strict';
/* =========================================================================
   Staply website. The interactive window mirrors the native SwiftUI app
   (ContentView, WorkspaceViews, PreviewViews) using sample files only.
   Nothing here reads, scans or changes a visitor's files.
   ========================================================================= */

/* ---------- Icons (SF Symbol stand-ins) ---------- */
const icons={
search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
home:'<path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9"/>',
star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/>',
starFill:'<path fill="currentColor" d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m4 18 5-5 3 3 4-6 5 6"/>',
video:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 8 6 4-6 4Z"/>',
file:'<path d="M14 2H5v20h14V7ZM14 2v6h5M8 12h8M8 16h8"/>',
music:'<path d="M9 18V5l11-2v13M9 8l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="16" rx="3" ry="2.5"/>',
archive:'<rect x="3" y="3" width="18" height="4" rx="1"/><path d="M5 7v14h14V7M9 11h6"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
app:'<rect x="3" y="3" width="18" height="18" rx="5" stroke-dasharray="3 2.4"/>',
layers:'<path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2M12 21v2M1 12h2M21 12h2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
moon:'<path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11Z"/>',
list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1"/>',
lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
downCircle:'<circle cx="12" cy="12" r="9"/><path d="M12 7v9m-4-4 4 4 4-4"/>',
shield:'<path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6ZM8 11l3 3 5-5"/>',
arrow:'<path d="M20 12H4m7-7-7 7 7 7"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
cursor:'<path d="m5 3 15 9-7 2-3 7Z"/>',
folder:'<path d="M3 6V4h6l3 3h9v14H3Zm0 4h18"/>',
cloud:'<path d="M6 19a5 5 0 0 1-1-10 7 7 0 0 1 13-2 6 6 0 0 1 0 12Z"/>',
sparkle:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>',
sparkles:'<path d="m10 3 1.8 5.2L17 10l-5.2 1.8L10 17l-1.8-5.2L3 10l5.2-1.8ZM18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9Z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
history:'<path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 7v5l3 2"/>',
scan:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
textscan:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M8 9h8M8 12h8M8 15h5"/>',
globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
drive:'<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M5 13 7.5 5h9L19 13M7 16.5h.01"/>',
dupes:'<rect x="8" y="8" width="13" height="13" rx="3"/><rect x="3" y="3" width="13" height="13" rx="3"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
check:'<path d="m5 12 5 5 9-10"/>',
checkCircle:'<circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="none"/><path d="m8 12.2 2.8 2.8L16.2 9" stroke="#fff" stroke-width="2"/>',
circle:'<circle cx="12" cy="12" r="8.5"/>',
chevL:'<path d="m15 5-7 7 7 7"/>',chevR:'<path d="m9 5 7 7-7 7"/>',chevD:'<path d="m6 9 6 6 6-6"/>',
sidebarL:'<rect x="3" y="4" width="18" height="16" rx="3.5"/><path d="M9.5 4v16M5.5 8h1.5M5.5 11h1.5"/>',
sidebarR:'<rect x="3" y="4" width="18" height="16" rx="3.5"/><path d="M14.5 4v16M17 8h1.5M17 11h1.5"/>',
command:'<path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3Z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
up:'<path d="M12 19V5m-6 6 6-6 6 6"/>',
upRight:'<path d="M7 17 17 7M8 7h9v9"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
xFill:'<circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="none"/><path d="m9 9 6 6m0-6-6 6" stroke="#fff" stroke-width="1.8"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
box:'<path d="m3 7 9-4 9 4-9 4Zm0 0v10l9 4 9-4V7M12 11v10"/>',
film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
pencil:'<path d="m4 20 1-5L16 4l4 4L9 19Z"/>',
play:'<path fill="currentColor" stroke="none" d="M8 5.5v13a1 1 0 0 0 1.5.9l10.4-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5Z"/>',
pause:'<rect x="6.5" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.9" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/>',
prev:'<path fill="currentColor" stroke="none" d="M18 6v12l-9-6Z"/><path d="M7 6v12" stroke-width="2"/>',
next:'<path fill="currentColor" stroke="none" d="M6 6v12l9-6Z"/><path d="M17 6v12" stroke-width="2"/>',
external:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 14 16 8M11 8h5v5"/>',
tag:'<path d="M3 12V4h8l10 10-8 8Z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
savedSearch:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4M10.5 7.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
folderPlus:'<path d="M3 6V4h6l3 3h9v14H3Zm0 4h18M12 13v5m-2.5-2.5h5"/>',
columns:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16M15 4v16"/>',
eject:'<path d="M12 5 5 13h14ZM5 18h14"/>',
network:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
intDrive:'<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M5 13 7.5 5h9L19 13M17 16.5h.01"/>',
extDrive:'<rect x="4" y="9" width="16" height="11" rx="2.5"/><path d="M8 9V5h8v4M8 16.5h.01"/>'
};
function icon(name){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.file}</svg>`;}
function hydrateIcons(root=document){root.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));}
hydrateIcons();

/* ---------- Helpers ---------- */
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5,demoNow=new Date();
const ago=(days,hours=1)=>new Date(demoNow.getTime()-days*DAY-hours*36e5);
const weekStart=new Date(demoNow.getFullYear(),demoNow.getMonth(),demoNow.getDate());weekStart.setDate(weekStart.getDate()-((weekStart.getDay()+6)%7));
const lastWeek=day=>{const d=new Date(weekStart);d.setDate(d.getDate()-day);d.setHours(11,20);return d;};
const august=day=>new Date(demoNow.getFullYear()-(demoNow.getMonth()<7?1:0),7,day,11);
const ageDays=f=>(demoNow-f.date)/DAY;
function fmtSize(mb){if(mb>=1000)return (mb/1000).toFixed(1).replace(/\.0$/,'')+' GB';if(mb>=100)return Math.round(mb)+' MB';if(mb>=1)return mb.toFixed(1).replace(/\.0$/,'')+' MB';return Math.max(1,Math.round(mb*1000))+' KB';}
const fmtDate=d=>new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const fmtDateTime=d=>new Date(d).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'});
function relTime(d){const s=Math.max(1,Math.round((Date.now()-d)/1000));if(s<60)return s+' sec. ago';const m=Math.round(s/60);if(m<60)return m+' min. ago';const h=Math.round(m/60);if(h<24)return h+(h===1?' hour ago':' hours ago');const dd=Math.round(h/24);return dd+(dd===1?' day ago':' days ago');}
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;

/* ---------- Sample library ---------- */
const sourceNames={chatgpt:'ChatGPT',canva:'Canva',figma:'Figma',gmail:'Gmail',browser:'Your browser'};
const sourceURLs={chatgpt:'https://chatgpt.com/',canva:'https://www.canva.com/',figma:'https://www.figma.com/',gmail:'https://mail.google.com/'};
const files=[
{id:1,name:'Stillwater.png',kind:'image',size:3.2,source:'browser',folder:'Pictures',design:'water',title:'STILLWATER',date:ago(1),dims:'1800 × 1300'},
{id:19,name:'Stillwater — copy.png',kind:'image',size:3.2,source:'browser',folder:'Downloads',design:'water',title:'STILLWATER',date:ago(1,3),dims:'1800 × 1300'},
{id:2,name:'Brand direction.pdf',kind:'document',size:8.4,source:'figma',folder:'Documents',title:'Good things\ntake shape.',text:'Good things take shape. Brand direction for the Stillwater studio. Calm colour, generous space, one clear idea per page.',date:lastWeek(3),pages:12},
{id:20,name:'Brand direction (1).pdf',kind:'document',size:8.4,source:'gmail',folder:'Downloads',title:'Good things\ntake shape.',text:'Good things take shape. Brand direction for the Stillwater studio. Calm colour, generous space, one clear idea per page.',date:lastWeek(3),pages:12},
{id:3,name:'Quiet afternoons.mp4',kind:'video',size:124,source:'browser',folder:'Movies',design:'water',title:'QUIET\nAFTERNOONS',date:august(18),duration:'0:42',dims:'3840 × 2160'},
{id:4,name:'Invoice — September.pdf',kind:'document',size:.24,source:'gmail',folder:'Documents',title:'Invoice\nNo. 024',text:'Invoice No. 024. September studio retainer. Due on receipt.',date:ago(2),pages:1},
{id:5,name:'After hours.png',kind:'image',size:2.6,source:'browser',folder:'Pictures',design:'night',title:'AFTER HOURS',date:ago(3),dims:'1800 × 1300'},
{id:6,name:'Studio notes.pdf',kind:'document',size:6.1,source:'gmail',folder:'Documents',title:'A clearer\nperspective.',text:'A clearer perspective. Studio notes from the October review.',date:lastWeek(5),pages:4},
{id:7,name:'Sunday playlist.wav',kind:'music',size:18.3,source:'browser',folder:'Music',date:ago(4),duration:'3:48'},
{id:8,name:'Soft forms.png',kind:'image',size:1.5,source:'figma',folder:'Pictures',design:'forms',title:'SOFT FORMS',date:ago(5),dims:'1600 × 1200'},
{id:9,name:'Screenshot — studio notes.png',kind:'image',size:1.1,source:'figma',folder:'Desktop',design:'notes',title:'LESS,\nBUT BETTER.',text:'Studio notes. Less, but better. Make space for your next idea.',screenshot:true,date:ago(2),dims:'2880 × 1800'},
{id:10,name:'Northern light.png',kind:'image',size:4.8,source:'browser',folder:'Pictures',design:'light',title:'NORTHERN\nLIGHT',date:ago(6),dims:'2400 × 1600'},
{id:21,name:'Northern light 2.png',kind:'image',size:4.6,source:'browser',folder:'Pictures',design:'light',title:'NORTHERN\nLIGHT',date:ago(6,2),dims:'2400 × 1600'},
{id:11,name:'Greenhouse.png',kind:'image',size:2.2,source:'canva',folder:'Pictures',design:'green',title:'GREENHOUSE',date:ago(3,4),dims:'1800 × 1300'},
{id:12,name:'August in motion.mov',kind:'video',size:212,source:'browser',folder:'Movies',design:'forms',title:'AUGUST\nIN MOTION',date:august(24),duration:'1:12',dims:'3840 × 2160'},
{id:13,name:'Morning light.mov',kind:'video',size:88,source:'browser',folder:'Movies',design:'light',title:'MORNING\nLIGHT',date:august(3),duration:'0:31',dims:'1920 × 1080'},
{id:14,name:'Project proposal.pdf',kind:'document',size:13.7,source:'gmail',folder:'Documents',title:'Room for\nsomething new.',text:'Room for something new. Project proposal, scope and timeline.',date:lastWeek(2),pages:18},
{id:15,name:'Studio direction.pdf',kind:'document',size:9.4,source:'figma',folder:'Documents',title:'STUDIO\nDIRECTION',text:'Studio direction. A quieter space for your best work. Brand exploration.',date:lastWeek(4),pages:6},
{id:16,name:'Boarding pass.pdf',kind:'document',size:.18,source:'gmail',folder:'Documents',title:'Your next\nchapter.',text:'Boarding pass. Gate 14. Seat 3A.',date:ago(30),pages:1},
{id:17,name:'Project archive.zip',kind:'archive',size:1200,source:'browser',folder:'Downloads',date:ago(200)},
{id:18,name:'Staply.app',kind:'app',size:24.6,source:'browser',folder:'Downloads',date:ago(1,5)},
{id:22,name:'ChatGPT Image — Launch poster.png',kind:'image',size:2.9,source:'chatgpt',folder:'Downloads',design:'aurora',title:'LAUNCH\nNIGHT',text:'Launch night. Doors open at eight.',date:ago(0,3),dims:'1024 × 1536'},
{id:23,name:'Pitch outline.pdf',kind:'document',size:.62,source:'chatgpt',folder:'Downloads',title:'Pitch\noutline',text:'Pitch outline. Problem, solution, why now, traction, the ask.',date:ago(1,6),pages:3},
{id:24,name:'Content calendar.csv',kind:'document',size:.04,source:'chatgpt',folder:'Downloads',title:'Content\ncalendar',sheet:true,text:'Week, Theme, Format, Status\n1, Behind the scenes, Carousel, Drafted\n2, Launch teaser, Reel, Planned',date:ago(2,2)},
{id:25,name:'Sketchbook Installer.dmg',kind:'archive',size:214,source:'browser',folder:'Downloads',installer:true,date:ago(46)},
{id:26,name:'Printer Driver.pkg',kind:'archive',size:38,source:'browser',folder:'Downloads',installer:true,date:ago(75)},
{id:27,name:'Screenshot 2026-06-02 at 09.14.png',kind:'image',size:.9,source:null,folder:'Desktop',design:'notes',title:'TO-DO,\nLATER.',text:'To-do, later.',screenshot:true,date:ago(134),dims:'2880 × 1800'},
{id:28,name:'Summer reel.mov',kind:'video',size:486,source:'browser',folder:'Movies',design:'water',title:'SUMMER\nREEL',date:ago(300),duration:'2:05',dims:'3840 × 2160'},
{id:29,name:'Old brochure.pdf',kind:'document',size:3.4,source:'browser',folder:'Downloads',title:'Spring\ncatalogue',text:'Spring catalogue.',date:ago(140),pages:8}
];
/* Sample files on a connected drive. Browsing a device never adds it to the library. */
files.push(
{id:30,name:'Shoot selects.mov',kind:'video',size:640,source:null,folder:'Studio Drive',design:'night',title:'SHOOT\nSELECTS',date:ago(12),duration:'3:20',dims:'3840 × 2160'},
{id:31,name:'Portfolio 2026.pdf',kind:'document',size:22,source:null,folder:'Studio Drive',title:'Portfolio\n2026',text:'Portfolio 2026. Selected work.',date:ago(20),pages:24},
{id:32,name:'Summer shoot.zip',kind:'archive',size:2400,source:null,folder:'Studio Drive/Archive 2025',date:ago(160)});
/* Finder tags (FinderTag) and a few tagged samples. */
const FINDER_TAGS=[['Red','#ff3b30'],['Orange','#ff9500'],['Yellow','#ffcc00'],['Green','#34c759'],['Blue','#007aff'],['Purple','#af52de'],['Gray','#8e8e93']];
const tagColor=t=>(FINDER_TAGS.find(x=>x[0]===t)||[0,'var(--ink3)'])[1];
const SAMPLE_TAGS={2:['Red'],15:['Red'],14:['Red','Blue'],4:['Orange','Work'],23:['Work'],11:['Green'],10:['Blue'],7:['Purple'],31:['Blue']};
let nextId=100;
files.forEach(f=>{f.created=new Date(f.date.getTime()-DAY*2);f.tags=SAMPLE_TAGS[f.id]||[];if(!f.folder.startsWith('Studio Drive'))f.folder='CHAI/'+f.folder;});
const byId=id=>files.find(f=>f.id===id);
const FOLDERS=['Desktop','Documents','Downloads','Pictures','Movies','Music'];
/* Folder paths: "CHAI/Documents/…" lives in your home folder; devices are roots of their own. */
const DEVICES=[{name:'Macintosh HD',ejectable:false,mounted:true,i:'intDrive'},{name:'Studio Drive',ejectable:true,mounted:true,i:'extDrive'}];
const rootOf=p=>p.split('/')[0];
const parentOf=p=>p.includes('/')?p.slice(0,p.lastIndexOf('/')):null;
const baseName=p=>p.slice(p.lastIndexOf('/')+1);
const chainOf=p=>p.split('/').map((_,i,a)=>a.slice(0,i+1).join('/'));
const volumeOf=p=>rootOf(p)==='CHAI'?'Macintosh HD':rootOf(p);
const mounted=p=>rootOf(p)==='CHAI'||!!DEVICES.find(d=>d.name===rootOf(p)&&d.mounted);
const displayPath=p=>{const r=rootOf(p),rest=p.slice(r.length);return r==='CHAI'?'~/CHAI'+rest:r==='Macintosh HD'?(rest||'/'):'/Volumes/'+p;};
const joinPath=(dir,name)=>dir.endsWith('/')?dir+name:dir+'/'+name;
const dirs=[...FOLDERS.map(n=>({path:'CHAI/'+n})),...['Applications','Library','System','Users'].map(n=>({path:'Macintosh HD/'+n,system:true})),{path:'Studio Drive/Archive 2025'}];
dirs.forEach(d=>{d.tags=[];d.created=ago(400);});
const KINDS=[['image','Images','image','#a35bd6'],['video','Videos','video','#2f7cf6'],['document','Documents','file','#25a7bd'],['music','Music','music','#ef4a78'],['archive','Archives','archive','#f08c1c'],['app','Apps','app','#5a57d8']];
const kindTitle={image:'Images',video:'Videos',music:'Music',document:'Documents',archive:'Archives',app:'Apps',folder:'Folder'};
const ext=f=>f.name.includes('.')?f.name.split('.').pop().toLowerCase():'';
const parentPath=f=>f.isDir?parentOf(f.path):f.folder;
const pathOf=f=>displayPath(parentPath(f));
const fullPath=f=>f.isDir?displayPath(f.path):joinPath(pathOf(f),f.name);
/* Kind and default app, as Get Info shows them (localizedTypeDescription, urlForApplication). */
const TYPE_INFO={png:['PNG image',['Preview','Photos','Safari']],pdf:['PDF document',['Preview','Safari']],mp4:['MPEG-4 movie',['QuickTime Player','Photos']],mov:['QuickTime movie',['QuickTime Player','Photos']],wav:['Waveform audio',['Music','QuickTime Player']],zip:['ZIP archive',['Archive Utility']],csv:['comma-separated values',['Numbers','TextEdit']],dmg:['Disk Image',['DiskImageMounter']],pkg:['Installer package',['Installer']],app:['Application',[]]};
const appsFor=f=>(TYPE_INFO[ext(f)]||[0,[]])[1];
const supportsText=f=>f.kind==='image'||f.kind==='document';

/* ---------- Native sidebar sections ---------- */
const SECTIONS={
home:['Home','home'],recents:['Recents','clock'],favorites:['Favorites','star'],collections:['Collections','layers'],
images:['Images','image','image'],videos:['Videos','video','video'],music:['Music','music','music'],documents:['Documents','file','document'],archives:['Archives','archive','archive'],apps:['Apps','app','app'],
screenshots:['Screenshots','scan'],largeFiles:['Large Files','drive'],sources:['Downloaded From','downCircle'],duplicates:['Duplicates','dupes'],cleanup:['Clean Up','sparkles'],activity:['Activity','history']};
const SORTS={newest:'Date modified',name:'Name',size:'Size',kind:'Kind'};

/* ---------- State (AppStore) ---------- */
const S={
 section:'home',folder:null,collection:null,source:null,query:'',tag:null,
 selection:new Set(),anchor:null,view:'grid',thumb:156,sort:'newest',inspector:false,sidebar:innerWidth>640,dark:false,
 favorites:new Set([1,8]),trashed:new Set(),undoStack:[],redoStack:[],clip:[],
 tabs:[{id:1}],tab:1,
 collections:[{id:'c1',name:'Brand refresh',ids:new Set([2,1,5,15])},{id:'c2',name:'Weekend escapes',ids:new Set([10,11,3])}],
 saved:[],locations:['CHAI',...FOLDERS.map(n=>'CHAI/'+n)],
 activity:[],dupScanned:false,dupScanning:false,dupSimilar:false,includeSimilar:false,keepers:{},
 status:'Preview workspace · sample files · add your folder to begin',busy:false,player:null,playing:false,typing:false
};
let hist={back:[],fwd:[]};
const inTrashedDir=p=>dirs.some(d=>d.trashed&&(p===d.path||p.startsWith(d.path+'/')));
const present=f=>!S.trashed.has(f.id)&&!inTrashedDir(f.folder)&&mounted(f.folder);
/* The library is your home folder's files; devices are browsed, never scanned. */
const live=()=>files.filter(f=>rootOf(f.folder)==='CHAI'&&present(f));
const isLive=f=>!!f&&rootOf(f.folder)==='CHAI'&&present(f);
const liveDirs=()=>dirs.filter(d=>!inTrashedDir(d.path)&&mounted(d.path));
function log(title,detail,i){S.activity.unshift({title,detail,i,at:Date.now()});if(S.activity.length>60)S.activity.pop();}
log('Collection created','Brand refresh','layers');S.activity[0].at=Date.now()-DAY*2;
log('Collection created','Weekend escapes','layers');S.activity[0].at=Date.now()-DAY;
log('Library refreshed',`${files.length} files across 7 folders`,'refresh');S.activity[0].at=Date.now()-6e5;

function dirItem(d){
 const kids=folderItems(d.path),newest=kids.reduce((n,f)=>f.date>n?f.date:n,new Date(0));
 return {id:'dir:'+d.path,name:baseName(d.path),path:d.path,isDir:true,kind:'folder',size:0,date:newest>d.created?newest:d.created,created:d.created,count:kids.length,tags:d.tags,dir:d,user:!!d.user};
}
function folderItems(path){
 return [...liveDirs().filter(d=>parentOf(d.path)===path).map(dirItem),...files.filter(f=>f.folder===path&&present(f))];
}
const dirByPath=p=>{const d=liveDirs().find(x=>x.path===p);return d?dirItem(d):null;};
const itemById=id=>typeof id==='string'&&id.startsWith('dir:')?dirByPath(id.slice(4)):byId(id);
const dirSize=p=>files.filter(f=>present(f)&&(f.folder===p||f.folder.startsWith(p+'/'))).reduce((n,f)=>n+f.size,0);
const itemSize=f=>f.isDir?dirSize(f.path):f.size;
/* Tags in use, Finder's colours first (allTags). */
function allTags(){
 const used=new Set([...live(),...liveDirs(),...(S.folder?folderItems(S.folder):[])].flatMap(f=>f.tags||[]));
 const std=FINDER_TAGS.map(t=>t[0]).filter(t=>used.has(t));
 return [...std,...[...used].filter(t=>!std.includes(t)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}))];
}
function sortFiles(list){
 const s=S.sort;return list.sort((a,b)=>{
  if(!!a.isDir!==!!b.isDir)return a.isDir?-1:1;
  if(s==='name')return a.name.localeCompare(b.name,undefined,{numeric:true});
  if(s==='size')return b.size-a.size||a.name.localeCompare(b.name);
  if(s==='kind')return a.kind.localeCompare(b.kind)||a.name.localeCompare(b.name);
  return b.date-a.date||a.name.localeCompare(b.name);});
}
let parsedCache={q:null,r:null};
function parsed(){const q=S.query.trim();if(parsedCache.q!==q){parsedCache={q,r:StaplySearch.queryFiles(live(),q,demoNow)};}return parsedCache.r;}
function invalidate(){parsedCache.q=null;}
function visibleFiles(){
 const q=S.query.trim();
 const col=S.collection&&S.collections.find(c=>c.id===S.collection);
 let base=q?parsed().found:S.folder?folderItems(S.folder):live();
 const kind=SECTIONS[S.section]?.[2];
 base=base.filter(f=>{
  if(S.source&&f.source!==S.source)return false;
  if(S.tag&&!(f.tags||[]).includes(S.tag))return false;
  if(q||S.folder)return true;
  if(S.section==='favorites'&&!S.favorites.has(f.id))return false;
  if(col&&!col.ids.has(f.id))return false;
  if(kind&&f.kind!==kind)return false;
  if(S.section==='screenshots'&&!f.screenshot)return false;
  if(S.section==='largeFiles'&&f.size<100)return false;
  if(S.section==='sources'&&!f.source)return false;
  return true;});
 return sortFiles(base);
}
const sourceKeys=()=>[...new Set(live().map(f=>f.source).filter(Boolean))].sort((a,b)=>sourceNames[a].localeCompare(sourceNames[b]));
const selectedFiles=()=>visibleFiles().filter(f=>S.selection.has(f.id));
const total=list=>list.reduce((n,f)=>n+(f.size||0),0);

/* Duplicates: exact copies by content (SHA-256 in the app) plus optional look-alike photos. */
const DUP_DEFS=[{id:'g1',ids:[1,19]},{id:'g2',ids:[2,20]},{id:'g3',ids:[10,21],similar:true}];
function dupGroups(){
 if(!S.dupScanned)return[];
 return DUP_DEFS.filter(g=>!g.similar||S.dupSimilar).map(g=>{let fs=g.ids.map(byId).filter(isLive);const k=S.keepers[g.id];if(k&&fs.some(f=>f.id===k))fs=[byId(k),...fs.filter(f=>f.id!==k)];return{...g,files:fs};}).filter(g=>g.files.length>1);
}
const dupExtras=g=>g.files.slice(1);
function cleanupGroups(){
 const L=live(),old=(f,d)=>ageDays(f)>d;
 const installers=L.filter(f=>f.installer&&old(f,30)),screenshots=L.filter(f=>f.screenshot&&old(f,60)),videos=L.filter(f=>f.kind==='video'&&f.size>=100&&old(f,180));
 const ex=new Set([...installers,...screenshots,...videos].map(f=>f.id));
 const downloads=L.filter(f=>f.folder==='CHAI/Downloads'&&old(f,90)&&!ex.has(f.id)&&f.kind!=='app');
 return [
  {id:'installers',title:'Old installers',subtitle:'DMG and PKG files unchanged for 30 days',i:'box',files:installers},
  {id:'downloads',title:'Forgotten downloads',subtitle:'Downloads unchanged for 90 days',i:'downCircle',files:downloads},
  {id:'screenshots',title:'Old screenshots',subtitle:'Screenshots unchanged for 60 days',i:'scan',files:screenshots},
  {id:'videos',title:'Big old videos',subtitle:'Over 100 MB and unchanged for 180 days',i:'film',files:videos}];
}
function reclaimable(){const ids=new Map();cleanupGroups().forEach(g=>g.files.forEach(f=>ids.set(f.id,f.size)));dupGroups().forEach(g=>dupExtras(g).forEach(f=>ids.set(f.id,f.size)));return [...ids.values()].reduce((a,b)=>a+b,0);}

/* ---------- Thumbnails & tiles ---------- */
function thumb(f){
 if(f.isDir)return `<div class="sx-th sx-th-dir"><img src="assets/app-mark.webp" alt=""></div>`;
 if(f.design)return `<div class="sx-th sx-art ${f.design}"><span class="sx-art-over">STAPLY / STUDIO COLLECTION</span><strong>${esc(f.title).replace(/\n/g,'<br>')}</strong><i class="sx-orb a"></i><i class="sx-orb b"></i>${f.kind==='video'?`<span class="sx-vid">${icon('play')}</span>`:''}</div>`;
 if(f.sheet)return `<div class="sx-th sx-th-doc"><div class="sx-sheetdoc"><small>CONTENT CALENDAR</small>${'<i></i>'.repeat(12)}</div></div>`;
 if(f.kind==='document')return `<div class="sx-th sx-th-doc"><div class="sx-page"><small>STAPLY / STUDIO</small><strong>${esc(f.title).replace(/\n/g,'<br>')}</strong><b></b><i></i><i></i><i></i></div></div>`;
 if(f.kind==='app')return `<div class="sx-th sx-th-icon app"><img src="assets/app-mark.webp" alt=""></div>`;
 return `<div class="sx-th sx-th-icon ${f.kind}">${icon(f.installer?'box':f.kind)}</div>`;
}
/* TagDots: up to three Finder tag colours. */
const tagDots=tags=>tags&&tags.length?`<span class="sx-tagdots" role="img" aria-label="Tags: ${esc(tags.join(', '))}">${tags.slice(0,3).map(t=>`<i style="--t:${tagColor(t)}"></i>`).join('')}</span>`:'';
/* Items you can drag: files, and folders you made. Folders (and devices) take drops. */
const canDrag=f=>!f.isDir||f.user;
const dragAttrs=f=>`${canDrag(f)?' draggable="true"':''}${f.isDir&&rootOf(f.path)!=='Macintosh HD'?` data-drop="${esc(f.path)}"`:''}`;
function tile(f,i=0,extra=''){
 const sel=S.selection.has(f.id),canCopy=!f.isDir&&(f.kind==='image'||ext(f)==='pdf');
 return `<div class="sx-tile${sel?' selected':''}" data-file="${esc(f.id)}"${dragAttrs(f)} role="option" aria-selected="${sel}" aria-label="${esc(f.name)}, ${f.isDir?'Folder':kindTitle[f.kind]}, ${f.isDir?'Folder':fmtSize(f.size)}" title="${esc(f.name)}" style="--i:${i}">
  <div class="sx-tile-media">${thumb(f)}${canCopy?`<button class="sx-copytext" data-act="copy-text-one" data-id="${f.id}" tabindex="-1">${icon('textscan')}Copy text</button>`:''}</div>
  <div class="sx-tile-name">${esc(f.name)}</div>
  <div class="sx-tile-meta"><span>${f.isDir?`Folder · ${plural(f.count,'item')}`:`${fmtSize(f.size)} · ${fmtDate(f.date)}`}</span>${tagDots(f.tags)}</div>${extra}</div>`;
}
function row(f){
 const sel=S.selection.has(f.id);
 return `<div class="sx-row${sel?' selected':''}" data-file="${esc(f.id)}"${dragAttrs(f)} role="option" aria-selected="${sel}" aria-label="${esc(f.name)}"><span class="sx-row-th">${thumb(f)}</span><span class="sx-row-name"><span><b>${esc(f.name)}</b>${f.source?`<small>${sourceNames[f.source]}</small>`:''}</span>${tagDots(f.tags)}</span><span class="sx-c-kind">${f.isDir?'Folder':kindTitle[f.kind]}</span><span class="sx-c-date">${fmtDate(f.date)}</span><span class="sx-c-size">${f.isDir?'Folder':fmtSize(f.size)}</span></div>`;
}
const columnsActive=()=>S.view==='columns'&&!!S.folder&&!S.query.trim();
function collectionView(list){
 if(columnsActive())return columnBrowser(list);
 if(!list.length)return emptyLibrary();
 if(S.view==='grid')return `<div class="sx-grid sx-files" role="listbox" aria-multiselectable="true" aria-label="Files" style="--tile:${S.thumb}px">${list.map((f,i)=>tile(f,i)).join('')}</div>`;
 return `<div class="sx-list" role="listbox" aria-multiselectable="true" aria-label="Files"><div class="sx-list-head"><span>NAME</span><span>KIND</span><span>MODIFIED</span><span>SIZE</span></div>${list.map(row).join('')}</div>`;
}
/* Column view (ColumnBrowser): ancestor columns with the path highlighted, the open folder, then a preview. */
function colRow(f,highlighted,colPath){
 const sel=highlighted||(!colPath&&S.selection.has(f.id));
 return `<div class="sx-colrow${sel?' selected':''}${highlighted?' hl':''}" data-file="${esc(f.id)}"${colPath?` data-col="${esc(colPath)}"`:''}${dragAttrs(f)} role="option" aria-selected="${sel}" aria-label="${esc(f.name)}, ${f.isDir?'Folder':kindTitle[f.kind]}" title="${esc(f.name)}"><span class="sx-colrow-i">${thumb(f)}</span><span class="sx-colrow-name">${esc(f.name)}</span>${tagDots(f.tags)}${f.isDir?icon('chevR'):''}</div>`;
}
function columnBrowser(list){
 const chain=chainOf(S.folder),sel=selectedFiles(),f=sel.length===1&&!sel[0].isDir?sel[0]:null;
 const byName=items=>items.sort((a,b)=>!!a.isDir!==!!b.isDir?(a.isDir?-1:1):a.name.localeCompare(b.name,undefined,{numeric:true}));
 return `<div class="sx-columns" data-region="columns">${chain.slice(0,-1).map((p,i)=>`<div class="sx-col" role="listbox" aria-label="${esc(baseName(p))}">${byName(folderItems(p)).map(x=>colRow(x,x.isDir&&x.path===chain[i+1],p)).join('')}</div>`).join('')}
 <div class="sx-col active" role="listbox" aria-multiselectable="true" aria-label="${esc(baseName(S.folder))}">${list.map(x=>colRow(x,false,null)).join('')||'<p class="sx-col-empty">Empty folder</p>'}</div>
 ${f?`<div class="sx-col preview"><button class="sx-colprev-th" data-act="preview" data-id="${f.id}" aria-label="Preview ${esc(f.name)}">${thumb(f)}</button><b>${esc(f.name)}</b><small>${kindTitle[f.kind]} · ${fmtSize(f.size)}</small><small class="faint">Modified ${fmtDateTime(f.date)}</small>${f.tags.length?`<span class="sx-colprev-tags">${tagDots(f.tags)}<small>${esc(f.tags.join(', '))}</small></span>`:''}<button class="sx-btn small" data-act="get-info" data-id="${f.id}">Get Info</button></div>`:''}</div>`;
}
function scrollColumns(){const c=$('#sx-content .sx-columns');if(c)c.scrollLeft=c.scrollWidth;}
function emptyLibrary(){
 const q=S.query.trim();
 return `<div class="sx-empty"><span class="sx-empty-i">${icon(q?'search':'folder')}</span><h4>${q?'Nothing here just yet.':'A little room for your stuff.'}</h4><p>${q?'Try a different name, type, date or source.':S.folder?'This folder is empty. Use Back or the path above to return.':'Nothing in this view yet.'}</p>${q?'<button class="sx-btn" data-act="clear-search">Clear search</button>':''}</div>`;
}
const heading=(title,sub,large=true)=>`<div class="sx-heading${large?' large':''}"><h3>${esc(title)}</h3><p>${esc(sub)}</p></div>`;
const unavailable=(i,title,desc)=>`<div class="sx-unavailable"><span>${icon(i)}</span><h4>${esc(title)}</h4><p>${esc(desc)}</p></div>`;

/* ---------- Main views ---------- */
function libraryContent(title,subtitle){
 const list=visibleFiles(),q=S.query.trim(),chips=q?parsed().chips:[],sel=S.selection.size;
 return `<div class="sx-lib">
  <div class="sx-lib-head">
   <div class="sx-lib-title">${heading(title,subtitle)}${q?'<button class="sx-btn" data-act="save-search">Save search</button>':''}</div>
   ${chips.length?`<div class="sx-chips">${icon('sparkle')}${chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div>`:''}
   <div class="sx-controls" data-region="controls">${controls()}</div>
  </div>
  <div class="sx-lib-body${S.typing?' typing':''}${columnsActive()?' cols':''}"${S.folder&&!q?` data-drop="${esc(S.folder)}" data-bg="1"`:''}>${collectionView(list)}</div></div>`;
}
const VIEWS=[['grid','grid','Grid view ⌘1'],['list','list','List view ⌘2'],['columns','columns','Columns view ⌘3']];
function controls(){
 const sel=S.selection.size;
 return `<div class="sx-seg" role="group" aria-label="View">${VIEWS.map(([v,i,t])=>`<button class="${S.view===v?'on':''}" data-act="view" data-view="${v}" aria-pressed="${S.view===v}" aria-label="${t.replace(/ ⌘\d/,'')}" title="${t}">${icon(i)}</button>`).join('')}</div>
  ${S.view==='grid'?`<input class="sx-slider" type="range" min="115" max="240" value="${S.thumb}" aria-label="Thumbnail size" title="Thumbnail size">`:''}
  ${sel?`<button class="sx-menu-btn accent" data-act="selection-menu">${sel} selected ${icon('chevD')}</button>`:''}
  <span class="sx-spacer"></span>
  <button class="sx-menu-btn plain" data-act="source-menu">${S.source?sourceNames[S.source]:'All sources'} ${icon('chevD')}</button>
  <button class="sx-menu-btn" data-act="sort-menu" aria-label="Sort by ${SORTS[S.sort]}">${SORTS[S.sort]} ${icon('chevD')}</button>`;
}
function homeContent(){
 const L=live(),recent=[...L].sort((a,b)=>b.date-a.date).slice(0,4),room=reclaimable();
 return `<div class="sx-pad sx-home">
 <div class="sx-home-head"><div><small class="sx-over">YOUR FILES. A FRESH PERSPECTIVE.</small><h3 class="sx-display">Everything, in view.</h3><p>${L.length} files, thoughtfully gathered in one space.</p></div><button class="sx-btn" data-act="refresh"${S.busy?' disabled':''}>${icon('refresh')}Refresh</button></div>
 <div class="sx-stats">
  ${stat('Library size',fmtSize(total(L)),'layers','#3d6ef0')}${stat('Available offline',`${L.length} files`,'checkCircleO','#1aa6a6')}${stat('Locations',`${S.locations.length} folders`,'folder','#5856d6')}
 </div>
 <div class="sx-sec-head"><h4>Your library</h4><small>6 categories</small><span class="sx-spacer"></span><small class="sx-muted">Curated by type</small></div>
 <div class="sx-kinds">${KINDS.map(([k,n,i,c])=>{const items=L.filter(f=>f.kind===k);return `<button class="sx-kind" data-act="nav" data-section="${{image:'images',video:'videos',document:'documents',music:'music',archive:'archives',app:'apps'}[k]}" style="--k:${c}"><span class="sx-kind-top">${icon(i)}<i>${icon('upRight')}</i></span><b>${n}</b><span class="sx-kind-foot"><span class="sx-dots">${items.slice(0,3).map(f=>`<span>${thumb(f)}</span>`).join('')}</span><small>${plural(items.length,'file')}<br><em>${fmtSize(total(items))}</em></small></span></button>`;}).join('')}</div>
 <div class="sx-sec-head"><div><h4>Pick up where you left off</h4><p>Your most recently modified files.</p></div><span class="sx-spacer"></span><button class="sx-link" data-act="nav" data-section="recents">View all →</button></div>
 <div class="sx-grid sx-files four" role="listbox" aria-label="Recent files">${recent.map((f,i)=>tile(f,i)).join('')}</div>
 <div class="sx-home-actions">
  <button class="sx-action" data-act="nav" data-section="cleanup"><span class="teal">${icon('sparkles')}</span><span><b>Room for what’s next</b><small>${room>0?`${fmtSize(room)} in files you can review.`:'Review older downloads, installers, and duplicates.'}</small></span>${icon('upRight')}</button>
  <button class="sx-action" data-act="add-folder"><span>${icon('folder')}</span><span><b>Your folders, one place</b><small>Add Downloads, Documents, or any folder on your Mac.</small></span>${icon('upRight')}</button>
 </div>
 <div class="sx-home-foot"><span>${icon('shield')} Search &amp; text recognition run on your Mac</span><button data-act="palette">Keyboard shortcuts&nbsp; ⌘ K</button></div>
 </div>`;
}
icons.checkCircleO='<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>';
function stat(label,value,i,c){return `<div class="sx-stat sx-glass"><span style="--c:${c}">${icon(i)}</span><div><small>${label}</small><b>${value}</b></div></div>`;}
function sourcesContent(){
 const keys=sourceKeys();
 return `<div class="sx-pad">${heading('Remember where it came from.','Your downloads, grouped by their original home.')}
 ${keys.length?keys.map(k=>{const fs=sortFiles(live().filter(f=>f.source===k));return `<section class="sx-shelf sx-glass"><header><span class="sx-globe">${icon('globe')}</span><div><b>${sourceNames[k]}</b><small>${plural(fs.length,'file')} · ${fmtSize(total(fs))}</small></div><span class="sx-spacer"></span><button class="sx-link" data-act="view-source" data-source="${k}">View all</button></header><div class="sx-grid sx-files shelf">${fs.slice(0,5).map((f,i)=>tile(f,i)).join('')}</div></section>`;}).join(''):unavailable('downCircle','No download sources yet','Add your Downloads folder. Staply reads the origin saved by your browser when it’s available.')}</div>`;
}
function duplicateContent(){
 const groups=dupGroups(),cands=groups.flatMap(dupExtras);
 return `<div class="sx-pad">
 <div class="sx-row-head">${heading('One copy is plenty.','Choose a copy to keep. Review the rest before they go.')}<span class="sx-spacer"></span><button class="sx-btn accent large" data-act="find-dupes"${S.dupScanning?' disabled':''}>${S.dupScanning?'<span class="sx-spin"></span>Looking…':'Find duplicates'}</button></div>
 <div class="sx-toggle-row"><label class="sx-switch"><input type="checkbox" data-act="similar"${S.includeSimilar?' checked':''}><span></span>Include similar images</label><span class="sx-spacer"></span><small>Cloud-only files are skipped.</small></div>
 ${!groups.length?unavailable('dupes',S.dupScanning?'Finding the extras…':'More room for the good stuff',S.dupScanning?'Comparing file contents on your Mac.':S.dupScanned?'No duplicates left in your added folders. Nice and tidy.':'Run a scan to find exact copies and optional look-alike photos in your added folders.'):`
 <div class="sx-reclaim">${icon('sparkles')}<b>${fmtSize(total(cands))} you could get back</b><span class="sx-spacer"></span><button class="sx-btn danger-soft" data-act="trash-all-extras"${cands.length?'':' disabled'}>${icon('trash')}Trash reviewed extras…</button></div>
 ${groups.map(g=>`<section class="sx-dupe sx-glass"><header><div><b>${g.similar?'Similar images':'Identical files'}</b><small>${g.files.length} copies · Select the one to keep</small></div><span class="sx-spacer"></span><button class="sx-btn small" data-act="trash-extras" data-group="${g.id}">${icon('trash')}Trash extras…</button></header>
  <div class="sx-grid sx-files dupes">${g.files.map((f,i)=>tile(f,i,`<div class="sx-path" title="${pathOf(f)}">${pathOf(f)}</div><button class="sx-keep${i===0?' kept':''}" data-act="keep" data-group="${g.id}" data-id="${f.id}" aria-pressed="${i===0}">${icon(i===0?'checkCircle':'circle')}${i===0?'Keeping this copy':'Keep this copy'}</button>`)).join('')}</div></section>`).join('')}`}
 </div>`;
}
function cleanupContent(){
 const groups=cleanupGroups();
 return `<div class="sx-pad">${heading('A little breathing room.','The things you may have forgotten. You decide what stays.')}
 <div class="sx-banner">${icon('sparkles')}<div><b>Review first. Feel lighter.</b><small>Everything you remove goes to the Trash, where you can restore it.</small></div></div>
 ${groups.every(g=>!g.files.length)?unavailable('sparkles','Nothing to tidy up just yet','As you add folders, Staply will suggest older installers, downloads, screenshots and large videos to review.'):`<div class="sx-cleanup-grid">${groups.map(g=>`<button class="sx-cleanup sx-glass" data-act="review" data-group="${g.id}"><span class="sx-cleanup-top">${icon(g.i)}<b>${fmtSize(total(g.files)||0).replace(/^1 KB$/,'Zero KB')}</b></span><span class="sx-cleanup-mid"><b>${g.title}</b><small>${g.subtitle}</small></span><span class="sx-cleanup-foot"><small>${plural(g.files.length,'file')} to review</small>${icon('upRight')}</span></button>`).join('')}</div>`}</div>`;
}
function collectionsContent(){
 return `<div class="sx-pad"><div class="sx-row-head">${heading('Gather a little inspiration.','Keep project files together. Their originals stay exactly where they are.')}<span class="sx-spacer"></span><button class="sx-btn accent" data-act="new-collection">${icon('plus')}New collection</button></div>
 ${S.collections.length?'':unavailable('layers','A space for every project','Create a collection, then right-click any file to add it. A file can belong to more than one collection.')}
 <div class="sx-collections">${S.collections.map(c=>{const items=live().filter(f=>c.ids.has(f.id));return `<button class="sx-collection sx-glass" data-act="open-collection" data-id="${c.id}"><span class="sx-col-thumbs">${items.length?items.slice(0,3).map(f=>`<span>${thumb(f)}</span>`).join(''):`<span class="sx-col-empty">${icon('layers')}</span>`}</span><span class="sx-col-foot"><span><b>${esc(c.name)}</b><small>${items.length} available · ${c.ids.size} collected</small></span>${icon('upRight')}</span></button>`;}).join('')}</div></div>`;
}
function activityContent(){
 return `<div class="sx-pad">${heading('A little history.','Recent actions you’ve taken in Staply. Stored on this Mac.')}
 ${S.activity.length?`<div class="sx-activity sx-glass">${S.activity.map(e=>`<div class="sx-event"><span>${icon(e.i)}</span><div><b>${esc(e.title)}</b><small>${esc(e.detail)}</small></div><time>${relTime(e.at)}</time></div>`).join('')}</div>`:unavailable('history','A fresh start','Folder connections, collection changes, renames, scans, and cloud copies will appear here.')}</div>`;
}
function mainHTML(){
 const q=S.query.trim();
 if(q){const n=visibleFiles().length;return libraryContent('Found in your space',`${n} ${n===1?'match':'matches'} for “${S.query}”`);}
 if(S.folder){const n=visibleFiles().length;return libraryContent(baseName(S.folder),`${plural(n,'item')} · Double-click a folder to open it · Drop files here to move them in`);}
 if(S.collection){const c=S.collections.find(x=>x.id===S.collection);if(c)return libraryContent(c.name,`Collection · ${plural(visibleFiles().length,'file')} · originals stay in place`);}
 if(S.tag){const n=visibleFiles().length;return libraryContent(`Tagged “${S.tag}”`,`${plural(n,'file')} with this tag`);}
 switch(S.section){
  case 'home':return homeContent();
  case 'collections':return collectionsContent();
  case 'activity':return activityContent();
  case 'sources':return sourcesContent();
  case 'duplicates':return duplicateContent();
  case 'cleanup':return cleanupContent();
  default:{const v=visibleFiles();return libraryContent(SECTIONS[S.section][0],`${plural(v.length,'file')} · ${fmtSize(total(v))}`);}
 }
}

/* ---------- Window chrome ---------- */
const root=$('#app-demo'),body=$('#sx-body');
function sideItem(key){
 const [t,i,kind]=SECTIONS[key],sel=S.section===key&&!S.folder&&!S.query.trim()&&!S.collection&&!S.tag;
 const count=kind?live().filter(f=>f.kind===kind).length:null;
 return `<button class="sx-side${sel?' selected':''}" data-act="nav" data-section="${key}" aria-current="${sel?'page':'false'}">${icon(i)}<span>${t}</span>${count!==null?`<em>${count}</em>`:''}<i class="sx-side-dot"></i></button>`;
}
function sidebarHTML(){
 const L=live(),tags=allTags();
 return `<div class="sx-brand"><img src="assets/app-mark.webp" width="44" height="44" alt=""><div><b>Staply</b><small>A clearer space.</small></div></div>
 <nav class="sx-side-scroll" aria-label="Staply sidebar">
  ${['home','recents','favorites','collections'].map(sideItem).join('')}
  <div class="sx-side-label">LIBRARY</div>${['images','videos','music','documents','archives','apps'].map(sideItem).join('')}
  <div class="sx-side-label">SMART TOOLS</div>${['screenshots','largeFiles','sources','duplicates','cleanup','activity'].map(sideItem).join('')}
  ${S.saved.length?`<div class="sx-side-label">SAVED SEARCHES</div>${S.saved.map(s=>`<button class="sx-side${S.query===s.query?' selected':''}" data-act="run-saved" data-id="${s.id}" data-saved="${s.id}">${icon('savedSearch')}<span>${esc(s.name)}</span><i class="sx-side-dot"></i></button>`).join('')}`:''}
  ${tags.length?`<div class="sx-side-label">TAGS</div>${tags.map(t=>`<button class="sx-side tagrow${S.tag===t&&!S.folder&&!S.query.trim()?' selected':''}" data-act="show-tag" data-tag="${esc(t)}"><i class="sx-tagdot" style="--t:${tagColor(t)}"></i><span>${esc(t)}</span></button>`).join('')}`:''}
  <div class="sx-side-label with-add">LOCATIONS<button data-act="add-folder" aria-label="Add folder" title="Add folder">${icon('plus')}</button></div>
  ${S.locations.map(n=>`<button class="sx-side loc${S.folder===n?' selected':''}" data-act="open-location" data-folder="${esc(n)}" data-location="${esc(n)}" data-drop="${esc(n)}" title="${esc(displayPath(n))}"><img src="assets/app-mark.webp" alt=""><span>${esc(baseName(n))}</span>${n==='CHAI'?'<em class="sx-home-tag">HOME</em>':''}<i class="sx-side-dot"></i></button>`).join('')}
  <div class="sx-side-label with-add">DEVICES<button data-act="connect-server" aria-label="Connect to Server…" title="Connect to Server…">${icon('network')}</button></div>
  ${DEVICES.filter(d=>d.mounted).map(d=>`<div class="sx-dev" data-device="${esc(d.name)}"><button class="sx-side${S.folder===d.name?' selected':''}" data-act="open-location" data-folder="${esc(d.name)}"${d.ejectable?` data-drop="${esc(d.name)}"`:''} title="${esc(displayPath(d.name))}">${icon(d.i)}<span>${esc(d.name)}</span><i class="sx-side-dot"></i></button>${d.ejectable?`<button class="sx-eject" data-act="eject" data-device="${esc(d.name)}" aria-label="Eject ${esc(d.name)}" title="Eject ${esc(d.name)}">${icon('eject')}</button>`:''}</div>`).join('')}
 </nav>
 <div class="sx-drive sx-glass">${icon('drive')}<div><b>Your library</b><small>${fmtSize(total(L))} · ${L.length} files</small></div></div>`;
}
function pathbarHTML(){
 if(!S.folder||S.query.trim())return '';
 const chain=chainOf(S.folder);
 return `<button class="sx-plain" data-act="up" aria-label="Enclosing folder" title="Enclosing folder ⌘↑"${chain.length<2?' disabled':''}>${icon('up')}</button><div class="sx-crumbs">${chain.map(c=>`<button data-act="open-location" data-folder="${esc(c)}"${rootOf(c)!=='Macintosh HD'?` data-drop="${esc(c)}"`:''} title="${esc(displayPath(c))}">${esc(baseName(c))}</button>${icon('chevR')}`).join('')}</div><span class="sx-spacer"></span><button class="sx-plain" data-act="new-folder" aria-label="New Folder" title="New Folder ⇧⌘N">${icon('folderPlus')}</button><button class="sx-plain" data-act="reload-folder" aria-label="Refresh folder" title="Refresh folder">${icon('refresh')}</button>`;
}
/* TabStrip: shown once there are two or more tabs. */
function tabTitle(t){
 const l=t.id===S.tab?loc():t.loc;
 if(l.query.trim())return `“${l.query}”`;if(l.folder)return baseName(l.folder);if(l.tag)return l.tag;
 const c=l.collection&&S.collections.find(x=>x.id===l.collection);if(c)return c.name;if(l.source)return sourceNames[l.source];
 return SECTIONS[l.section][0];
}
function tabsHTML(){
 if(S.tabs.length<2)return '';
 return `<div class="sx-tablist" role="tablist" aria-label="Tabs">${S.tabs.map(t=>{const on=t.id===S.tab;return `<div class="sx-tab${on?' active':''}"><button class="sx-tab-main" role="tab" aria-selected="${on}" data-act="tab" data-tab="${t.id}" title="${esc(tabTitle(t))}">${esc(tabTitle(t))}</button><button class="sx-tab-x" data-act="close-tab" data-tab="${t.id}" aria-label="Close tab" title="Close tab">${icon('x')}</button></div>`;}).join('')}</div><button class="sx-liquid small" data-act="new-tab" aria-label="New tab" title="New tab ⌘T">${icon('plus')}</button>`;
}
function inspectorHTML(){
 const f=selectedFiles()[0];
 const head=`<div class="sx-insp-head"><b>Inspector</b><button class="sx-plain" data-act="inspector" aria-label="Close inspector">${icon('x')}</button></div>`;
 if(!f)return head+`<div class="sx-insp-empty">${icon('info')}<b>A closer look.</b><small>Select a file to see its details.</small></div>`;
 const det=[['Size',f.isDir?'Folder':fmtSize(f.size)],['Modified',fmtDateTime(f.date)],['Created',fmtDateTime(f.created||f.date)]];
 if(f.isDir){const n=folderItems(f.path).length;det.push(['Kind','Folder'],['Contains',plural(n,'item')],['Size on disk',dirSize(f.path)?fmtSize(dirSize(f.path)):'Zero KB']);}
 else{const info=TYPE_INFO[ext(f)];if(info)det.push(['Kind',info[0]]);if(info&&info[1].length)det.push(['Opens with',info[1][0]]);}
 if(f.kind==='image'&&f.dims)det.push(['Dimensions',f.dims+' pixels']);
 if(f.duration)det.push(['Duration',f.duration]);if(f.kind==='video'&&f.dims)det.push(['Dimensions',f.dims+' pixels']);
 if(f.pages)det.push(['Pages',String(f.pages)]);
 const custom=f.tags.filter(t=>!FINDER_TAGS.some(x=>x[0]===t));
 return head+`<div class="sx-insp-body"><button class="sx-insp-thumb" data-act="preview" data-id="${esc(f.id)}" aria-label="Preview ${esc(f.name)}">${thumb(f)}</button>
 <div class="sx-insp-name"><b>${esc(f.name)}</b><small>${f.isDir?'Folder':ext(f)?ext(f).toUpperCase()+' file':kindTitle[f.kind]}</small></div>
 <dl>${det.map(([k,v])=>`<dt>${k.toUpperCase()}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
 ${f.source?`<hr><div class="sx-insp-sec"><small>DOWNLOADED FROM</small><span class="sx-insp-src">${icon('globe')}${sourceNames[f.source]}</span>${sourceURLs[f.source]?`<span class="sx-insp-url">${sourceURLs[f.source]}</span>`:''}</div>`:''}
 <div class="sx-insp-sec sx-insp-tags"><div class="sx-insp-tagshead"><small>TAGS</small><button class="sx-link" data-act="edit-tags" data-id="${esc(f.id)}">Edit…</button></div><div class="sx-insp-swatches">${FINDER_TAGS.map(([t,c])=>{const on=f.tags.includes(t);return `<button class="sx-swatch${on?' on':''}" style="--t:${c}" data-act="toggle-tag" data-tag="${t}" data-id="${esc(f.id)}" aria-label="${t} tag" aria-pressed="${on}" title="${t}">${icon('check')}</button>`;}).join('')}</div>${custom.map(t=>`<span class="sx-insp-custom">${icon('tag')}${esc(t)}</span>`).join('')}</div>
 <hr><div class="sx-insp-sec"><small>LOCATION</small><span class="sx-insp-path">${esc(pathOf(f))}</span><button class="sx-link" data-act="reveal" data-id="${esc(f.id)}">Show in Finder</button></div></div>`;
}
function playerHTML(){
 const f=S.player&&byId(S.player);if(!f||!isLive(f))return '';
 return `<div class="sx-player-in"><span class="sx-player-th">${thumb(f)}</span><div><b>${esc(f.name)}</b><small>${S.playing?'Now playing':'Paused'}</small></div><span class="sx-spacer"></span><button class="sx-plain" data-act="track" data-dir="-1" aria-label="Previous track" title="Previous track ⌘←">${icon('prev')}</button><button class="sx-plain sx-playbtn" data-act="play-toggle" aria-label="${S.playing?'Pause':'Play'}" title="Play / Pause">${icon(S.playing?'pause':'play')}</button><button class="sx-plain" data-act="track" data-dir="1" aria-label="Next track" title="Next track ⌘→">${icon('next')}</button><i class="sx-progress${S.playing?' on':''}"></i></div>`;
}
function statusHTML(){
 const t=tour.state();
 return `${S.busy?'<span class="sx-spin small"></span>':'<i class="sx-dot"></i>'}<span class="sx-status-text">${esc(S.status)}</span><span class="sx-spacer"></span>
 <span class="sx-tour"${(t.running||(t.paused&&S.query))?'':' hidden'}><span>Automatic search ${t.index+1} of 4</span><button data-act="tour-toggle" aria-label="${t.paused?'Resume':'Pause'} automatic searches">${t.paused?'Resume':'Pause'}</button></span>
 ${S.selection.size?`<span class="sx-selcount">${S.selection.size} selected</span>`:''}<b>Staply</b>`;
}

/* ---------- Rendering ---------- */
let lastKey='';
function render(opts={}){
 invalidate();
 const key=JSON.stringify([S.section,S.folder,S.collection,S.source,S.tag,S.query.trim(),S.view,S.tab]);
 const changed=key!==lastKey;lastKey=key;
 $('#sx-sidebar').innerHTML=sidebarHTML();
 body.classList.toggle('no-sidebar',!S.sidebar);body.classList.toggle('with-inspector',S.inspector);
 $('#sx-tabs').innerHTML=tabsHTML();$('#sx-tabs').hidden=S.tabs.length<2;
 $('#sx-pathbar').innerHTML=pathbarHTML();$('#sx-pathbar').hidden=!S.folder||!!S.query.trim();
 const content=$('#sx-content'),scroll=content.scrollTop;
 content.innerHTML=mainHTML();content.classList.toggle('animate',changed&&!opts.quiet);
 if(!changed||opts.keepScroll)content.scrollTop=scroll;else content.scrollTop=0;
 scrollColumns();
 $('#sx-inspector').innerHTML=S.inspector?inspectorHTML():'';
 $('#sx-player').innerHTML=playerHTML();$('#sx-player').hidden=!S.player;
 $('#sx-status').innerHTML=statusHTML();
 syncToolbar();
}
function syncToolbar(){
 const input=$('#demo-search');if(document.activeElement!==input||S.typing)input.value=S.query;
 $('#sx-clear').hidden=!S.query;$('#sx-kbd').hidden=!!S.query;
 $('[data-act="back"]').disabled=!hist.back.length;$('[data-act="forward"]').disabled=!hist.fwd.length;
 $('[data-act="toggle-sidebar"]').classList.toggle('active',S.sidebar);$('[data-act="inspector"].sx-liquid').classList.toggle('active',S.inspector);
 document.querySelectorAll('[data-demo]').forEach(b=>{const on=b.dataset.demo===({home:'library',sources:'sources',collections:'collections'}[S.section]||'')&&!S.query&&!S.folder&&!S.collection&&!S.tag||b.dataset.demo==='search'&&!!S.query.trim()||b.dataset.demo==='finder'&&columnsActive();b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
}
function refreshSelectionUI(){
 document.querySelectorAll('#sx-content [data-file]').forEach(el=>{const on=S.selection.has(idOf(el.dataset.file));el.classList.toggle('selected',on);el.setAttribute('aria-selected',String(on));});
 const c=$('#sx-content [data-region="controls"]');if(c)c.innerHTML=controls();
 const cols=$('#sx-content [data-region="columns"]');if(cols){const top=$('#sx-content').scrollTop;cols.outerHTML=columnBrowser(visibleFiles());scrollColumns();$('#sx-content').scrollTop=top;}
 if(S.inspector)$('#sx-inspector').innerHTML=inspectorHTML();
 $('#sx-status').innerHTML=statusHTML();
}
const idOf=v=>/^\d+$/.test(v)?Number(v):v;
function setStatus(t,busy=false){S.status=t;S.busy=busy;$('#sx-status').innerHTML=statusHTML();}

/* ---------- Navigation (BrowserLocation history) ---------- */
const loc=()=>({section:S.section,folder:S.folder,collection:S.collection,source:S.source,query:S.query,tag:S.tag});
const HOME={section:'home',folder:null,collection:null,source:null,query:'',tag:null};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function record(next){const cur=loc();if(same(cur,next))return;hist.back.push(cur);hist.fwd=[];}
function restore(l){Object.assign(S,l);S.selection.clear();render();}
function navigate(section,extra={}){if(innerWidth<=640)S.sidebar=false;const next={...HOME,section,...extra};record(next);restore(next);}
function goBack(){if(!hist.back.length)return;hist.fwd.push(loc());restore(hist.back.pop());}
function goForward(){if(!hist.fwd.length)return;hist.back.push(loc());restore(hist.fwd.pop());}
function openFolder(path){navigate('recents',{folder:path});}
function goUp(){if(S.folder&&parentOf(S.folder))openFolder(parentOf(S.folder));}
function showTag(tag){navigate('recents',{tag});}
/* Tabs: each keeps its own place and Back/Forward history. */
function saveTab(){const t=S.tabs.find(x=>x.id===S.tab);if(t){t.loc=loc();t.hist=hist;}}
function loadTab(t){S.tab=t.id;hist=t.hist||{back:[],fwd:[]};restore(t.loc&&mounted(t.loc.folder||'CHAI')?t.loc:{...HOME});}
function newTab(){saveTab();const t={id:Math.max(...S.tabs.map(x=>x.id))+1,loc:loc(),hist:{back:[],fwd:[]}};S.tabs.splice(S.tabs.findIndex(x=>x.id===S.tab)+1,0,t);S.tab=t.id;hist=t.hist;render({quiet:true,keepScroll:true});}
function selectTab(id){if(id===S.tab)return;const t=S.tabs.find(x=>x.id===id);if(!t)return;saveTab();loadTab(t);}
function closeTab(id){if(S.tabs.length<2)return;const i=S.tabs.findIndex(x=>x.id===id);if(i<0)return;S.tabs.splice(i,1);if(id===S.tab)loadTab(S.tabs[Math.min(i,S.tabs.length-1)]);else render({quiet:true,keepScroll:true});}
function cycleTab(step){if(S.tabs.length<2)return;const i=S.tabs.findIndex(x=>x.id===S.tab);selectTab(S.tabs[(i+step+S.tabs.length)%S.tabs.length].id);}

/* ---------- Actions ---------- */
function open(f){
 if(!f)return;
 if(f.isDir){openFolder(f.path);return;}
 if(f.kind==='music'){play(f);return;}
 preview(f);
}
function play(f){S.player=f.id;S.playing=true;setStatus('Now playing · '+f.name);render({quiet:true,keepScroll:true});}
function skipTrack(d){const songs=live().filter(f=>f.kind==='music');if(!songs.length)return;const i=Math.max(0,songs.findIndex(f=>f.id===S.player));play(songs[(i+d+songs.length)%songs.length]);}
function toggleFavorite(f){S.favorites.has(f.id)?S.favorites.delete(f.id):S.favorites.add(f.id);render({quiet:true,keepScroll:true});}
async function writeClip(text,okMsg){try{await navigator.clipboard.writeText(text);toast(okMsg);return true;}catch{toast('Your browser blocked clipboard access.');return false;}}
async function copyText(items){
 items=items.filter(f=>!f.isDir&&supportsText(f));if(!items.length){toast('No readable text was found in the selected files.');return;}
 setStatus('Reading text on your Mac…',true);await new Promise(r=>setTimeout(r,450));
 const text=items.map(f=>f.text||String(f.title||f.name).replace(/\n/g,' ')).join('\n\n');
 setStatus(`Copied text from ${plural(items.length,'file')}`);
 writeClip(text,`Copied text from ${plural(items.length,'file')}`);
}
function addToCollection(cid,items){const c=S.collections.find(x=>x.id===cid);if(!c)return;items.forEach(f=>!f.isDir&&c.ids.add(f.id));log('Added to collection',`${plural(items.length,'file')} · ${c.name}`,'layers');toast(`Added to ${c.name}`);render({quiet:true,keepScroll:true});}
function reveal(f){toast(`In Staply on your Mac, this shows “${f.name}” in Finder.`);}
function addFolder(){toast('In Staply on your Mac, this opens a folder picker. This demo uses sample locations.');setStatus('Preview workspace · Connect a folder to use your own files');}
function refreshLibrary(){if(S.busy)return;setStatus('Getting to know your files…',true);render({quiet:true,keepScroll:true});setTimeout(()=>{const L=live();log('Library refreshed',`${L.length} files across ${S.locations.length} folders`,'refresh');S.busy=false;setStatus(`${L.length} files · ${fmtSize(total(L))}`);render({quiet:true,keepScroll:true});},900);}
function findDuplicates(){
 if(S.dupScanning)return;S.dupScanning=true;S.dupScanned=false;
 setStatus(S.includeSimilar?'Comparing file contents and recent photos…':'Comparing file contents…',true);render({quiet:true,keepScroll:true});
 setTimeout(()=>{S.dupScanning=false;S.dupScanned=true;S.dupSimilar=S.includeSimilar;const n=dupGroups().length;S.busy=false;setStatus(`${plural(n,'duplicate group')} found`);log('Duplicate scan finished',`${plural(n,'group')} · ${fmtSize(total(dupGroups().flatMap(dupExtras)))} reviewable`,'dupes');render({keepScroll:true});},1300);
}
function chooseKeeper(gid,id){S.keepers[gid]=id;render({quiet:true,keepScroll:true});}
/* Undo / Redo for file actions (FileChange). Every change here is to sample data only. */
function recordChange(c){S.undoStack.push(c);if(S.undoStack.length>50)S.undoStack.shift();S.redoStack=[];}
function undo(c){
 c=c||S.undoStack[S.undoStack.length-1];const i=S.undoStack.lastIndexOf(c);if(!c||i<0)return;
 S.undoStack.splice(i,1);c.undo();S.redoStack.push(c);
 log('Undo',c.title,'history');setStatus('Undid '+c.title);render({quiet:true,keepScroll:true});
}
function redo(){const c=S.redoStack.pop();if(!c)return;c.redo();S.undoStack.push(c);setStatus('Redid '+c.title);render({quiet:true,keepScroll:true});}
const setGone=(items,gone)=>items.forEach(f=>f.isDir?(f.dir.trashed=gone):gone?S.trashed.add(f.id):S.trashed.delete(f.id));
const named=items=>items.length===1?`“${items[0].name}”`:`${items.length} items`;
/* "Something needs your attention" alert, as the app shows errors. */
function errorAlert(msg){openSheet(`<div class="sx-alert-icon"><img src="assets/app-mark.webp" alt=""></div><h4 id="sx-sheet-title">Something needs your attention</h4><p>${esc(msg).replace(/\n/g,'<br>')}</p><div class="sx-alert-actions"><button class="sx-btn accent" data-sheet="close">OK</button></div>`,{cls:'sx-alert'});}

/* Move to Trash, with the same confirmation the app shows. Samples can be put back. */
const trashable=f=>f&&(!f.isDir||f.user);
function proposeTrash(items){
 items=[...new Map(items.filter(trashable).map(f=>[f.id,f])).values()];if(!items.length)return;
 openSheet(`<div class="sx-alert-icon"><img src="assets/app-mark.webp" alt=""></div><h4 id="sx-sheet-title">Move ${plural(items.length,'file')} to the Trash?</h4><p>You can restore these files from the Trash in Finder.</p>
 <ul class="sx-alert-list">${items.slice(0,4).map(f=>`<li>${esc(f.name)}<span>${f.isDir?'Folder':fmtSize(f.size)}</span></li>`).join('')}${items.length>4?`<li class="more">and ${items.length-4} more</li>`:''}</ul>
 <div class="sx-alert-actions"><button class="sx-btn destructive" data-sheet="confirm">${icon('trash')}Move to Trash</button><button class="sx-btn" data-sheet="cancel">Cancel</button></div>`,{cls:'sx-alert',label:'Move to Trash',onMount(el){el.querySelector('[data-sheet="confirm"]').addEventListener('click',()=>{closeSheet();confirmTrash(items);});}});
}
function confirmTrash(items){
 setGone(items,true);items.forEach(f=>S.selection.delete(f.id));
 if(S.player&&!isLive(byId(S.player))){S.player=null;S.playing=false;}
 const change={title:'Move to Trash',undo(){setGone(items,false);log('Put back from Trash',plural(items.length,'file'),'history');},redo(){setGone(items,true);}};
 recordChange(change);
 log('Moved files to Trash',`${plural(items.length,'file')} · Restorable in Finder`,'trash');
 setStatus(`Moved ${plural(items.length,'file')} to the Trash`);
 render({quiet:true,keepScroll:true});
 toast(`Moved ${plural(items.length,'file')} to the Trash`,{label:'Undo',run(){undo(change);setStatus(`Put back ${plural(items.length,'file')}`);}});
}

/* Names: "name (2).ext" when the name is taken (FileNaming.availableURL). */
function availableName(name,folder,reserved=new Set()){
 const taken=n=>reserved.has(n)||folderItems(folder).some(f=>f.name===n);
 if(!taken(name))return name;
 const dot=name.lastIndexOf('.'),stem=dot>0?name.slice(0,dot):name,ex=dot>0?name.slice(dot):'';
 for(let n=2;;n++){const c=`${stem} (${n})${ex}`;if(!taken(c))return c;}
}
/* Moves a folder and everything in it, and keeps tabs, history and locations pointing at it. */
function relocate(from,to){
 const move=p=>p===from?to:p.startsWith(from+'/')?to+p.slice(from.length):p;
 dirs.forEach(d=>d.path=move(d.path));files.forEach(f=>f.folder=move(f.folder));
 S.locations=S.locations.map(move);if(S.folder)S.folder=move(S.folder);
 const fix=l=>{if(l&&l.folder)l.folder=move(l.folder);};
 [...hist.back,...hist.fwd].forEach(fix);S.tabs.forEach(t=>{fix(t.loc);t.hist&&[...t.hist.back,...t.hist.fwd].forEach(fix);});
}
function setName(f,name){if(f.isDir)relocate(f.path,joinPath(parentOf(f.path),name));else f.name=name;}
const canCreateFolder=()=>!!S.folder&&!S.query.trim();
const noPermission=folder=>`You don’t have permission to save in “${baseName(folder)}”.`;
function newFolder(){
 if(!canCreateFolder()){errorAlert('Open a folder first, then choose New Folder.');return;}
 if(rootOf(S.folder)==='Macintosh HD'){errorAlert('Couldn’t create a folder here. '+noPermission(S.folder));return;}
 const d={path:joinPath(S.folder,availableName('untitled folder',S.folder)),user:true,created:new Date(),tags:[]};dirs.push(d);
 recordChange({title:'New Folder',undo(){d.trashed=true;},redo(){d.trashed=false;}});
 log('Folder created',baseName(d.path),'folderPlus');
 S.selection=new Set(['dir:'+d.path]);render({quiet:true,keepScroll:true});
 rename(dirByPath(d.path));
}
/* Move or copy into a folder. With no mode it follows Finder: move on the same disk, copy across disks. */
function transfer(items,dest,mode){
 const moves=[],created=[],fails=[],reserved=new Set();
 if(rootOf(dest)==='Macintosh HD'){errorAlert(noPermission(dest));return;}
 for(const it of items){
  const src=parentPath(it),move=mode?mode==='move':volumeOf(src)===volumeOf(dest);
  if(it.isDir&&it.path===dest||move&&src===dest)continue;
  if(it.isDir&&dest.startsWith(it.path+'/')){fails.push(`“${it.name}” can’t go inside itself.`);continue;}
  if(move&&!canDrag(it)){fails.push(`“${it.name}” can’t be moved.`);continue;}
  const name=availableName(it.name,dest,reserved);reserved.add(name);
  if(move){const from=it.isDir?it.path:it.folder,oldName=it.name;
   if(it.isDir)relocate(it.path,joinPath(dest,name));else{it.folder=dest;it.name=name;}
   const obj=it.isDir?it.dir:it;moves.push({obj,from,to:it.isDir?obj.path:dest,oldName,name});}
  else created.push(copyItem(it,dest,name));
 }
 if(moves.length||created.length){
  const title=created.length?(moves.length?'Move and Copy':'Copy'):'Move',n=moves.length+created.length;
  const back=m=>m.obj.path!==undefined?relocate(m.obj.path,m.from):(m.obj.folder=m.from,m.obj.name=m.oldName);
  const again=m=>m.obj.path!==undefined?relocate(m.obj.path,joinPath(dest,m.name)):(m.obj.folder=dest,m.obj.name=m.name);
  recordChange({title,undo(){moves.slice().reverse().forEach(back);setGone(created,true);},redo(){moves.forEach(again);setGone(created,false);}});
  S.selection.clear();
  setStatus(`${created.length?(moves.length?'Moved and copied':'Copied'):'Moved'} ${plural(n,'item')} to ${baseName(dest)}`);
  log(title==='Copy'?'Files copied':'Files moved',`${plural(n,'item')} → ${baseName(dest)}`,title==='Copy'?'copy':'folder');
  render({quiet:true,keepScroll:true});
 }
 if(fails.length)errorAlert(fails.join('\n'));
}
function copyItem(it,dest,name){
 if(!it.isDir){const c={...it,id:nextId++,name,folder:dest,created:new Date(),tags:[...it.tags]};files.push(c);return c;}
 const to=joinPath(dest,name),from=it.path,map=p=>to+p.slice(from.length);
 liveDirs().filter(d=>d.path===from||d.path.startsWith(from+'/')).forEach(d=>dirs.push({path:map(d.path),user:true,created:new Date(),tags:[...d.tags]}));
 files.filter(f=>present(f)&&(f.folder===from||f.folder.startsWith(from+'/'))).forEach(f=>files.push({...f,id:nextId++,folder:map(f.folder),tags:[...f.tags]}));
 return dirByPath(to);
}
/* Move to… (NSOpenPanel with "Move Here"). */
function moveToSheet(items){
 items=items.filter(canDrag);if(!items.length)return;
 const targets=['CHAI',...liveDirs().filter(d=>rootOf(d.path)==='CHAI').map(d=>d.path).sort(),...DEVICES.filter(d=>d.mounted&&d.ejectable).flatMap(d=>[d.name,...liveDirs().filter(x=>rootOf(x.path)===d.name).map(x=>x.path).sort()])].filter(p=>!items.some(it=>it.isDir&&(p===it.path||p.startsWith(it.path+'/'))));
 let pick=S.folder&&targets.includes(S.folder)?S.folder:'CHAI';
 openSheet(`<h4 id="sx-sheet-title">Move ${named(items)} to…</h4><div class="sx-picker" role="listbox" aria-label="Folders">${targets.map(p=>`<button class="sx-pick${p===pick?' on':''}" role="option" aria-selected="${p===pick}" data-pick="${esc(p)}" style="--d:${chainOf(p).length-1}">${icon(p.includes('/')||p==='CHAI'?'folder':'extDrive')}<span>${esc(baseName(p))}</span></button>`).join('')}</div><div class="sx-sheet-actions"><button class="sx-btn" data-sheet="cancel">Cancel</button><span class="sx-spacer"></span><button class="sx-btn accent" data-sheet="ok">Move Here</button></div>`,{cls:'sx-form sx-move',onMount(el){
  el.querySelectorAll('[data-pick]').forEach(b=>{b.addEventListener('click',()=>{pick=b.dataset.pick;el.querySelectorAll('[data-pick]').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',String(on));});});b.addEventListener('dblclick',()=>{closeSheet();transfer(items,pick,'move');});});
  el.querySelector('[data-sheet="ok"]').addEventListener('click',()=>{closeSheet();transfer(items,pick,'move');});}});
}
/* Copy, Paste Item and Move Item Here use a demo pasteboard of sample items. */
function copyItems(items){if(!items.length)return;S.clip=items.map(f=>f.id);writeClip(items.map(f=>f.name).join('\n'),`Copied ${plural(items.length,'item')}`);}
function pasteItems(mode){
 if(!S.clip.length)return;
 if(!S.folder){errorAlert(mode==='move'?'Open a folder to move items into it.':'Open a folder to paste into it.');return;}
 const items=S.clip.map(itemById).filter(Boolean);if(items.length)transfer(items,S.folder,mode);
}
/* Compress: one item becomes "name.zip", several become "Archive.zip". */
function compress(items){
 if(!items.length)return;
 const parents=new Set(items.map(parentPath));
 if(parents.size!==1){errorAlert('Select items from the same folder to compress them together.');return;}
 const folder=[...parents][0];if(rootOf(folder)==='Macintosh HD'){errorAlert('Couldn’t compress. '+noPermission(folder));return;}
 const name=availableName(items.length===1?items[0].name+'.zip':'Archive.zip',folder),size=items.reduce((n,f)=>n+itemSize(f),0)*.86;
 setStatus(`Compressing ${items.length===1?items[0].name:items.length+' items'}…`,true);
 setTimeout(()=>{
  const z={id:nextId++,name,kind:'archive',size:Math.max(size,.002),source:null,folder,date:new Date(),created:new Date(),tags:[]};files.push(z);
  recordChange({title:'Compress',undo(){S.trashed.add(z.id);},redo(){S.trashed.delete(z.id);}});
  S.busy=false;setStatus('Created '+name);log('Compressed',name,'archive');render({quiet:true,keepScroll:true});
 },650);
}
/* Finder tags */
function setTags(f,tags){if(f.isDir)f.dir.tags=tags;else f.tags=tags;}
function toggleTag(tag,items){
 const remove=items.length&&items.every(f=>f.tags.includes(tag));
 items.forEach(f=>setTags(f,remove?f.tags.filter(t=>t!==tag):f.tags.includes(tag)?f.tags:[...f.tags,tag]));
 render({quiet:true,keepScroll:true});
}
function editTags(items){
 const common=items[0].tags.filter(t=>items.every(f=>f.tags.includes(t)));
 formSheet({title:items.length===1?`Tags for “${items[0].name}”`:`Tags for ${items.length} items`,value:common.join(', '),placeholder:'Red, Work, Receipts',note:'Separate tags with commas. These are the same tags Finder uses, so they show up there too.',action:'Save',valid:()=>true,select:'all',submit(v){
  const wanted=[...new Set(v.split(',').map(t=>t.trim()).filter(Boolean))],removed=common.filter(t=>!wanted.includes(t));
  items.forEach(f=>setTags(f,[...f.tags.filter(t=>!removed.includes(t)),...wanted.filter(t=>!f.tags.includes(t))]));
  render({quiet:true,keepScroll:true});}});
}
function showInfo(f){S.selection=new Set([f.id]);S.inspector=true;render({quiet:true,keepScroll:true});}
/* Open With, Share and AirDrop hand off to macOS, so the browser demo explains them. */
function openWith(items,app){toast(app?`In Staply on your Mac, ${named(items)} opens in ${app}.`:'In Staply on your Mac, this lets you choose an app from Applications.');}
function share(items){toast(`In Staply on your Mac, this opens the share sheet for ${named(items)}.`);}
function airDrop(items){toast(`In Staply on your Mac, this sends ${named(items)} with AirDrop.`);}
/* Devices: eject a drive; Connect to Server (ConnectServerSheet). */
function eject(name){
 const d=DEVICES.find(x=>x.name===name);if(!d)return;
 if(S.folder&&rootOf(S.folder)===name)restore({...HOME});
 setStatus(`Ejecting ${name}…`,true);
 setTimeout(()=>{d.mounted=false;S.busy=false;setStatus('Ejected '+name);log('Disk ejected',name,'eject');render({quiet:true,keepScroll:true});},500);
}
function connectServer(){
 formSheet({title:'Connect to Server',icon:'network',value:'smb://',placeholder:'smb://server.local/Shared',note:'Works with SMB (Windows PCs and NAS drives), AFP and NFS shares. macOS asks for your user name and password, then the server appears under Devices.',action:'Connect',valid:()=>true,select:'end',
  check(v){if(!v)return false;const m=(v.includes('://')?v:'smb://'+v).match(/^(smb|cifs|afp|nfs|ftp):\/\/(?:[^@\/\s]+@)?([^\/\s:]+)/i);if(!m){errorAlert('Enter a server address such as smb://192.168.1.10/Shared or smb://nas.local.');return false;}return true;},
  submit(v){const host=(v.includes('://')?v:'smb://'+v).match(/:\/\/(?:[^@\/\s]+@)?([^\/\s:]+)/)[1];setStatus(`Connecting to ${host}… It appears under Devices once it’s connected.`);toast('In Staply on your Mac, macOS asks you to sign in to the server.');}});
}

/* ---------- Menus (context, selection, sort, sources) ---------- */
const layer=$('#sx-layer');let menuEl=null,subEl=null,menuReturn=null;
function closeMenu(){menuEl?.remove();subEl?.remove();menuEl=subEl=null;if(menuReturn&&document.contains(menuReturn))menuReturn.focus({preventScroll:true});menuReturn=null;}
function buildMenu(items,cls=''){
 const m=document.createElement('div');m.className='sx-menu '+cls;m.setAttribute('role','menu');
 items.forEach(it=>{
  if(it==='-'){const d=document.createElement('div');d.className='sx-menu-sep';d.setAttribute('role','separator');m.append(d);return;}
  const b=document.createElement('button');b.type='button';b.setAttribute('role','menuitem');b.className='sx-mi'+(it.danger?' danger':'')+(it.sub?' has-sub':'');b.disabled=!!it.disabled;
  b.innerHTML=`<span class="sx-mi-check">${it.swatch?`<i class="sx-swatch${it.check?' on':''}" style="--t:${it.swatch}">${icon('check')}</i>`:it.check?icon('check'):''}</span><span>${esc(it.label)}</span>${it.sub?icon('chevR'):it.key?`<kbd>${it.key}</kbd>`:''}`;
  if(it.sub){const open=()=>{subEl?.remove();subEl=buildMenu(it.sub,'sub');layer.append(subEl);place(subEl,b.getBoundingClientRect(),'side');subEl.querySelector('.sx-mi:not(:disabled)')?.focus({preventScroll:true});};b.addEventListener('click',open);b.addEventListener('mouseenter',open);b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();open();}});}
  else{b.addEventListener('mouseenter',()=>{if(!m.classList.contains('sub')){subEl?.remove();subEl=null;}});b.addEventListener('click',()=>{const r=it.run;menuReturn=null;closeMenu();r&&r();});}
  m.append(b);});
 m.addEventListener('keydown',e=>{const list=[...m.querySelectorAll('.sx-mi:not(:disabled)')],i=list.indexOf(document.activeElement);
  if(e.key==='ArrowDown'){e.preventDefault();list[(i+1)%list.length]?.focus();}
  else if(e.key==='ArrowUp'){e.preventDefault();list[(i-1+list.length)%list.length]?.focus();}
  else if(e.key==='ArrowLeft'&&m.classList.contains('sub')){e.preventDefault();subEl?.remove();subEl=null;menuEl?.querySelector('.has-sub')?.focus();}
  else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeMenu();}
  else if(e.key==='Tab'){e.preventDefault();}});
 return m;
}
function place(el,rect,mode){
 const R=root.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight;
 let x,y;
 if(mode==='side'){x=rect.right-R.left-4;y=rect.top-R.top-6;if(x+w>R.width-8)x=rect.left-R.left-w+4;}
 else if(mode==='below'){x=rect.left-R.left;y=rect.bottom-R.top+6;if(x+w>R.width-8)x=rect.right-R.left-w;}
 else{x=rect.left-R.left;y=rect.top-R.top;}
 x=Math.max(8,Math.min(x,R.width-w-8));y=Math.max(8,Math.min(y,R.height-h-8));
 el.style.left=x+'px';el.style.top=y+'px';
}
function openMenu(items,anchor,point){
 closeMenu();stopTourIfRunning();menuReturn=anchor||document.activeElement;
 menuEl=buildMenu(items);layer.append(menuEl);
 if(point)place(menuEl,{left:point.x,top:point.y},'point');else place(menuEl,anchor.getBoundingClientRect(),'below');
 menuEl.querySelector('.sx-mi:not(:disabled)')?.focus({preventScroll:true});
}
document.addEventListener('pointerdown',e=>{if(menuEl&&!e.target.closest('.sx-menu'))closeMenu();},true);
function collectionSub(items){return S.collections.length?S.collections.map(c=>({label:c.name,run:()=>addToCollection(c.id,items)})):[{label:'Create a collection first',run:()=>navigate('collections')}];}
/* TagsMenu: Finder colours (ticked when every item has the tag), custom tags, Edit Tags… */
function tagsSub(items){
 const custom=allTags().filter(t=>!FINDER_TAGS.some(x=>x[0]===t)),row=(t,c)=>({label:t,swatch:c,check:items.every(f=>f.tags.includes(t)),run:()=>toggleTag(t,items)});
 return [...FINDER_TAGS.map(([t,c])=>row(t,c)),...(custom.length?['-',...custom.map(t=>row(t,'var(--ink3)'))]:[]),'-',{label:'Edit Tags…',run:()=>editTags(items)}];
}
/* OpenWithMenu: the default app first, then the others, then Other… */
function openWithSub(items){const apps=appsFor(items[0]);return [...apps.map((a,i)=>({label:a+(i===0?' (default)':''),run:()=>openWith(items,a)})),...(apps.length?['-']:[]),{label:'Other…',run:()=>openWith(items)}];}
/* FileContextMenu */
function fileMenu(f){
 const targets=S.selection.has(f.id)?selectedFiles():[f],fixed=f.isDir&&!f.user;
 const items=[
  {label:'Quick Look',disabled:f.isDir,run:()=>preview(f)},
  {label:'Open',run:()=>open(f)}];
 if(!f.isDir)items.push({label:'Open With',sub:openWithSub(targets)});
 items.push({label:'Show in Finder',run:()=>reveal(f)},
  {label:'Get Info',run:()=>showInfo(f)},
  {label:'Pin folder to sidebar',disabled:true},
  {label:S.favorites.has(f.id)?'Remove from Favorites':'Add to Favorites',disabled:f.isDir,run:()=>toggleFavorite(f)},
  {label:'Add to Collection',disabled:f.isDir,sub:collectionSub(targets)});
 if(S.collection&&!f.isDir)items.push({label:'Remove from this collection',run:()=>{const c=S.collections.find(x=>x.id===S.collection);targets.forEach(t=>c.ids.delete(t.id));render({quiet:true,keepScroll:true});}});
 items.push('-',
  {label:'Rename…',disabled:fixed,run:()=>rename(f)},
  {label:'Move to…',disabled:fixed,run:()=>moveToSheet(targets)},
  {label:targets.length===1?`Compress “${f.name}”`:`Compress ${targets.length} Items`,run:()=>compress(targets)});
 if(canCreateFolder())items.push({label:'New Folder',run:newFolder});
 items.push('-',{label:'Tags',sub:tagsSub(targets)},'-',
  {label:'Copy',key:'⌘C',run:()=>copyItems(targets)},
  {label:'Copy Path',run:()=>writeClip(fullPath(f),'Copied path')});
 if(f.kind==='image'||f.kind==='document')items.push({label:'Copy Text',key:'⇧⌘C',run:()=>copyText(targets)});
 items.push({label:'Share…',run:()=>share(targets)},{label:'AirDrop',run:()=>airDrop(targets)},
  '-',{label:'Move to Trash…',key:'⌘⌫',danger:true,disabled:fixed,run:()=>proposeTrash(targets)});
 return items;
}
/* FolderBackground: right-click the open folder. */
function folderMenu(){
 const path=S.folder;
 return [{label:'New Folder',disabled:!canCreateFolder(),run:newFolder},{label:'Paste Item',disabled:!S.clip.length,run:()=>pasteItems('copy')},{label:'Move Item Here',disabled:!S.clip.length,run:()=>pasteItems('move')},'-',
  {label:'Show in Finder',run:()=>toast(`In Staply on your Mac, this shows ${baseName(path)} in Finder.`)},{label:'Refresh',run:actions['reload-folder']}];
}

/* ---------- Sheets (in-window, like SwiftUI .sheet) ---------- */
const sheets=[];
function openSheet(html,{cls='',label='',onMount,onClose}={}){
 closeMenu();stopTourIfRunning();
 const wrap=document.createElement('div');wrap.className='sx-sheet-wrap';
 wrap.innerHTML=`<div class="sx-sheet ${cls}" role="dialog" aria-modal="true" ${label?`aria-label="${esc(label)}"`:'aria-labelledby="sx-sheet-title"'} tabindex="-1">${html}</div>`;
 layer.append(wrap);const el=wrap.firstElementChild;
 sheets.push({wrap,onClose,prev:document.activeElement});
 el.querySelectorAll('[data-sheet="cancel"],[data-sheet="close"]').forEach(b=>b.addEventListener('click',closeSheet));
 onMount&&onMount(el);
 requestAnimationFrame(()=>wrap.classList.add('in'));
 (el.querySelector('[autofocus]')||el.querySelector('input,button:not(:disabled)')||el).focus({preventScroll:true});
 body.setAttribute('inert','');
 return el;
}
function closeSheet(){
 const s=sheets.pop();if(!s)return;s.wrap.remove();s.onClose&&s.onClose();
 if(!sheets.length)body.removeAttribute('inert');
 if(s.prev&&document.contains(s.prev))s.prev.focus({preventScroll:true});else $('#sx-content').focus({preventScroll:true});
}
document.addEventListener('keydown',e=>{
 if(!sheets.length)return;
 const el=sheets[sheets.length-1].wrap.firstElementChild;
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeSheet();return;}
 if(e.key==='Tab'){const f=[...el.querySelectorAll('button:not(:disabled),input:not(:disabled),[tabindex="0"]')];if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}
});
function formSheet({title,icon:ic,detail,value='',placeholder,note,action,valid=v=>v.trim().length>0,check,select,submit}){
 openSheet(`<h4 id="sx-sheet-title"${ic?' class="with-icon"':''}>${ic?icon(ic):''}${esc(title)}</h4>${detail?`<p class="sx-sheet-detail">${esc(detail)}</p>`:''}<input class="sx-field" value="${esc(value)}" placeholder="${esc(placeholder||'')}" autofocus spellcheck="false">${note?`<small class="sx-sheet-note">${esc(note)}</small>`:''}<div class="sx-sheet-actions"><button class="sx-btn" data-sheet="cancel">Cancel</button><span class="sx-spacer"></span><button class="sx-btn accent" data-sheet="ok">${esc(action)}</button></div>`,{cls:'sx-form',onMount(el){
  const input=el.querySelector('input'),ok=el.querySelector('[data-sheet="ok"]');
  const sync=()=>ok.disabled=!valid(input.value);sync();input.addEventListener('input',sync);
  const go=()=>{if(!valid(input.value))return;const v=input.value.trim();if(check&&!check(v))return;closeSheet();submit(v);};
  ok.addEventListener('click',go);input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go();}});
  setTimeout(()=>{input.focus();const n=input.value.length,dot=input.value.lastIndexOf('.');if(select==='end')input.setSelectionRange(n,n);else input.setSelectionRange(0,select==='all'||dot<=0?n:dot);},30);}});
}
function rename(f){
 if(!f)return;const obj=f.isDir?f.dir:f;
 const nameOf=()=>obj.path!==undefined?baseName(obj.path):obj.name,setTo=n=>{if(obj.path!==undefined){relocate(obj.path,joinPath(parentOf(obj.path),n));S.selection=new Set(['dir:'+obj.path]);}else obj.name=n;};
 formSheet({title:'Rename file',value:f.name,note:'Include the file extension. Files inside cloud folders will be renamed there too.',action:'Rename',valid:v=>v.trim()&&!/[/:]/.test(v)&&!v.startsWith('.'),
  check(v){if(v!==f.name&&folderItems(parentPath(f)).some(x=>x.name===v)){errorAlert('A file already uses that name.');return false;}return true;},
  submit(v){if(v===f.name)return;const old=nameOf();log('File renamed',`${old} → ${v}`,'pencil');setTo(v);recordChange({title:'Rename',undo(){setTo(old);},redo(){setTo(v);}});setStatus('Renamed to '+v);render({quiet:true,keepScroll:true});}});
}
function saveSearchSheet(){formSheet({title:'Save this search',detail:S.query,value:S.query,placeholder:'Search name',action:'Save',submit(v){S.saved.push({id:'s'+Date.now(),name:v,query:S.query});log('Search saved',v,'savedSearch');render({quiet:true,keepScroll:true});toast('Saved to your sidebar');}});}
function newCollectionSheet(items=[]){formSheet({title:'New collection',placeholder:'e.g. Brand inspiration',note:'Collections reference your files without moving or copying them.',action:'Create',submit(v){S.collections.push({id:'c'+Date.now(),name:v,ids:new Set(items.map(f=>f.id))});log('Collection created',v,'layers');render({quiet:true,keepScroll:true});}});}

/* Clean Up review sheet (CleanupReviewSheet) */
function reviewSheet(gid){
 const g=cleanupGroups().find(x=>x.id===gid);if(!g)return;const chosen=new Set();
 openSheet(`<div class="sx-review-head">${heading(g.title,`${plural(g.files.length,'file')} · ${fmtSize(total(g.files))}`)}<button class="sx-btn" data-sheet="close">Done</button></div>
 <div class="sx-review-list">${g.files.length?g.files.map(f=>`<label class="sx-review-row"><input type="checkbox" data-id="${f.id}" aria-label="Select ${esc(f.name)}"><span class="sx-review-th">${thumb(f)}</span><span class="sx-review-name"><b>${esc(f.name)}</b><small>${pathOf(f)}</small></span><span class="sx-review-size">${fmtSize(f.size)}</span><button class="sx-plain" data-reveal="${f.id}" aria-label="Show ${esc(f.name)} in Finder" title="Show in Finder">${icon('external')}</button></label>`).join(''):`<p class="sx-review-none">Nothing left to review here.</p>`}</div>
 <div class="sx-review-foot"><small>Review carefully. Files go to the Trash.</small><span class="sx-spacer"></span><button class="sx-btn" data-sheet="all"${g.files.length?'':' disabled'}>Trash All…</button><button class="sx-btn destructive" data-sheet="selected" disabled>Trash Selected…</button></div>`,{cls:'sx-review',label:g.title,onMount(el){
  const sel=el.querySelector('[data-sheet="selected"]');
  el.querySelectorAll('input[type=checkbox]').forEach(c=>c.addEventListener('change',()=>{c.checked?chosen.add(Number(c.dataset.id)):chosen.delete(Number(c.dataset.id));c.closest('label').classList.toggle('on',c.checked);sel.disabled=!chosen.size;sel.innerHTML=chosen.size?`Trash Selected (${chosen.size})…`:'Trash Selected…';}));
  el.querySelectorAll('[data-reveal]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();reveal(byId(Number(b.dataset.reveal)));}));
  el.querySelector('[data-sheet="all"]').addEventListener('click',()=>{closeSheet();setTimeout(()=>proposeTrash(g.files),180);});
  sel.addEventListener('click',()=>{closeSheet();setTimeout(()=>proposeTrash(g.files.filter(f=>chosen.has(f.id))),180);});}});
}

/* Quick Look (FilePreviewSheet) */
let qlFile=null,qlText=false;
function previewCandidates(){const v=visibleFiles().filter(f=>!f.isDir);return v.length?v:live();}
function preview(f){if(!f)return;if(f.isDir){openFolder(f.path);return;}qlFile=f;qlText=false;if(sheets.some(s=>s.wrap.querySelector('.sx-ql')))renderQL();else openSheet('<div class="sx-ql-in"></div>',{cls:'sx-ql',label:'Quick Look',onMount(){renderQL();},onClose(){qlFile=null;}});}
function previewNext(d){const c=previewCandidates(),i=c.findIndex(x=>x.id===qlFile.id);const n=c[(i+d+c.length)%c.length];S.selection=new Set([n.id]);refreshSelectionUI();qlFile=n;renderQL();}
function qlBody(f){
 if(f.kind==='music')return `<div class="sx-ql-music">${thumb(f)}<b>${esc(f.name)}</b><button class="sx-btn accent" data-ql="play">${icon('play')}Play in Staply</button></div>`;
 if(f.kind==='document'&&!f.sheet)return `<div class="sx-ql-pdf"><div class="sx-ql-page"><small>STAPLY / STUDIO</small><strong>${esc(f.title).replace(/\n/g,'<br>')}</strong><p>${esc(f.text||'')}</p><b></b><i></i><i></i><i></i><i></i></div>${f.pages>1?`<div class="sx-ql-page ghost"><i></i><i></i><i></i></div>`:''}</div>`;
 if(f.sheet)return `<div class="sx-ql-csv"><table>${f.text.split('\n').map((r,i)=>`<tr>${r.split(', ').map(c=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;
 if(f.design)return `<div class="sx-ql-media ${f.kind}">${thumb(f)}${f.kind==='video'?`<div class="sx-ql-scrub"><span>${icon('play')}</span><i></i><small>0:00 / ${f.duration}</small></div>`:''}</div>`;
 return `<div class="sx-ql-generic">${thumb(f)}<b>${esc(f.name)}</b><small>${kindTitle[f.kind]} · ${fmtSize(f.size)}</small></div>`;
}
function renderQL(){
 const el=document.querySelector('.sx-ql .sx-ql-in');if(!el||!qlFile)return;const f=qlFile,txt=supportsText(f);
 el.innerHTML=`<header><button class="sx-plain" data-ql="close" aria-label="Close preview" title="Close preview · Esc">${icon('x')}</button><i class="sx-vr"></i><button class="sx-plain" data-ql="prev" aria-label="Previous file" title="Previous file · ←">${icon('chevL')}</button><button class="sx-plain" data-ql="next" aria-label="Next file" title="Next file · →">${icon('chevR')}</button><div class="sx-ql-title"><b>${esc(f.name)}</b><small>${fmtSize(f.size)}</small></div><span class="sx-spacer"></span>
 ${txt?`<button class="sx-btn small${qlText?' on':''}" data-ql="select-text" aria-pressed="${qlText}">${icon('textscan')}Select Text</button><button class="sx-btn small" data-ql="copy-text">${icon('copy')}Copy Text</button>`:''}<button class="sx-btn small" data-ql="open">Open</button></header>
 <div class="sx-ql-main"><div class="sx-ql-stage">${qlBody(f)}</div>${qlText&&txt?`<aside class="sx-ql-text"><b>Text in this file</b><small>Select the words you need and press ⌘C.</small><hr><p tabindex="0">${esc(f.text||String(f.title||'').replace(/\n/g,' '))}</p><hr><button class="sx-btn" data-ql="copy-all">Copy all text</button></aside>`:''}</div>
 <footer><span>${pathOf(f)}</span><span class="sx-spacer"></span><button class="sx-plain txt" data-ql="reveal">Show in Finder</button></footer>`;
 if(!el.contains(document.activeElement))el.closest('.sx-sheet').focus({preventScroll:true});
}
layer.addEventListener('click',e=>{
 const b=e.target.closest('[data-ql]');if(!b||!qlFile)return;const f=qlFile;
 ({close:closeSheet,prev:()=>previewNext(-1),next:()=>previewNext(1),'select-text':()=>{qlText=!qlText;renderQL();},'copy-text':()=>copyText([f]),'copy-all':()=>writeClip(f.text||String(f.title||''),'Copied all text'),open:()=>toast(`In Staply on your Mac, “${f.name}” opens in its default app.`),reveal:()=>reveal(f),play:()=>{closeSheet();play(f);}})[b.dataset.ql]?.();
});
document.addEventListener('keydown',e=>{if(!qlFile||!document.querySelector('.sx-ql'))return;if(e.target.matches('input'))return;if(e.key==='ArrowLeft'){e.preventDefault();previewNext(-1);}if(e.key==='ArrowRight'){e.preventDefault();previewNext(1);}if(e.key===' '&&!e.target.closest('button')){e.preventDefault();closeSheet();}});

/* Command palette (CommandPalette) */
function palette(){
 openSheet(`<div class="sx-pal-in"><div class="sx-pal-field">${icon('command')}<input placeholder="Go somewhere. Find something." aria-label="Command palette" autofocus spellcheck="false"><button class="sx-plain txt" data-sheet="cancel">Esc</button></div><div class="sx-pal-list" role="listbox"></div><div class="sx-pal-foot"><span>⌘ F&nbsp; Search&nbsp;&nbsp;&nbsp;&nbsp; ⌘ I&nbsp; Inspector&nbsp;&nbsp;&nbsp;&nbsp; Space&nbsp; Preview</span><span class="sx-spacer"></span><span>↵ Search</span></div></div>`,{cls:'sx-palette',label:'Command palette',onMount(el){
  const input=el.querySelector('input'),list=el.querySelector('.sx-pal-list');let rows=[],active=0;
  const search=t=>{closeSheet();navigate('recents',{query:t});};
  function draw(){
   const t=input.value.trim();rows=[];
   if(t)rows.push({label:`Search library for “${t}”`,i:'search',run:()=>search(t)});
   Object.entries(SECTIONS).filter(([,v])=>!t||v[0].toLowerCase().includes(t.toLowerCase())).forEach(([k,v])=>rows.push({label:v[0],i:v[1],run:()=>{closeSheet();navigate(k);}}));
   if(t)live().filter(f=>f.name.toLowerCase().includes(t.toLowerCase())).slice(0,5).forEach(f=>rows.push({label:f.name,i:f.kind==='document'?'file':f.kind,run:()=>{closeSheet();navigate('recents');S.selection=new Set([f.id]);S.inspector=true;render({quiet:true});}}));
   if(!t)rows.push('-',{label:'Add folder',i:'folder',run:()=>{closeSheet();addFolder();}},{label:'Refresh library',i:'refresh',run:()=>{closeSheet();refreshLibrary();}});
   active=Math.min(active,rows.filter(r=>r!=='-').length-1);let n=-1;
   list.innerHTML=rows.map(r=>r==='-'?'<div class="sx-menu-sep"></div>':(n++,`<button class="sx-pal-row${n===active?' on':''}" data-row="${n}" role="option" aria-selected="${n===active}">${icon(r.i)}<span>${esc(r.label)}</span>${icon('upRight')}</button>`)).join('');
   rows=rows.filter(r=>r!=='-');
  }
  input.addEventListener('input',()=>{active=0;draw();});
  input.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();active=(active+1)%rows.length;draw();list.querySelector('.on')?.scrollIntoView({block:'nearest'});}else if(e.key==='ArrowUp'){e.preventDefault();active=(active-1+rows.length)%rows.length;draw();list.querySelector('.on')?.scrollIntoView({block:'nearest'});}else if(e.key==='Enter'){e.preventDefault();const t=input.value.trim();t&&active===0?search(t):rows[active]?.run();}});
  list.addEventListener('click',e=>{const r=e.target.closest('[data-row]');if(r)rows[Number(r.dataset.row)].run();});
  draw();}});
}

/* ---------- Toast (in-window) ---------- */
let toastTimer=0;
function toast(msg,action){
 const t=$('#sx-toast');clearTimeout(toastTimer);
 t.innerHTML=`<span>${esc(msg)}</span>${action?`<button>${esc(action.label)}</button>`:''}`;
 if(action)t.querySelector('button').addEventListener('click',()=>{t.classList.remove('visible');action.run();});
 t.classList.add('visible');toastTimer=setTimeout(()=>t.classList.remove('visible'),action?6000:3400);
}

/* ---------- Selection ---------- */
function selectFile(id,e){
 const list=visibleFiles().map(f=>f.id);
 if(e&&(e.metaKey||e.ctrlKey)){S.selection.has(id)?S.selection.delete(id):S.selection.add(id);S.anchor=id;}
 else if(e&&e.shiftKey&&S.anchor!=null&&list.includes(S.anchor)){const a=list.indexOf(S.anchor),b=list.indexOf(id);list.slice(Math.min(a,b),Math.max(a,b)+1).forEach(x=>S.selection.add(x));}
 else{S.selection=new Set([id]);S.anchor=id;}
 refreshSelectionUI();
}
const gridKeys=()=>S.view==='grid'&&!columnsActive();
function moveSelection(step,e){
 const list=visibleFiles();if(!list.length)return;
 let i=list.findIndex(f=>S.selection.has(f.id));
 if(gridKeys()&&Math.abs(step)>1){const grid=$('#sx-content .sx-files');if(grid){const cols=getComputedStyle(grid).gridTemplateColumns.split(' ').length;step=Math.sign(step)*cols;}}
 i=i<0?(step>0?0:list.length-1):Math.max(0,Math.min(list.length-1,i+step));
 S.selection=new Set([list[i].id]);S.anchor=list[i].id;refreshSelectionUI();
 $(`#sx-content [data-file="${CSS.escape(String(list[i].id))}"]`)?.scrollIntoView({block:'nearest'});
}

/* ---------- Event wiring ---------- */
const actions={
 back:goBack,forward:goForward,up:goUp,
 'toggle-sidebar':()=>{S.sidebar=!S.sidebar;render({quiet:true,keepScroll:true});},
 inspector:()=>{S.inspector=!S.inspector;render({quiet:true,keepScroll:true});},
 theme:toggleTheme,palette,'add-folder':addFolder,
 'clear-search':()=>{S.query='';S.selection.clear();render();$('#demo-search').focus({preventScroll:true});},
 nav:b=>navigate(b.dataset.section),
 'open-location':b=>openFolder(b.dataset.folder),
 'reload-folder':()=>{setStatus('Folder refreshed');render({quiet:true,keepScroll:true});},
 'run-saved':b=>{const s=S.saved.find(x=>x.id===b.dataset.id);if(s)navigate('recents',{query:s.query});},
 'view-source':b=>navigate('recents',{source:b.dataset.source}),
 view:b=>setView(b.dataset.view),
 'new-folder':newFolder,'new-tab':newTab,tab:b=>selectTab(Number(b.dataset.tab)),'close-tab':b=>closeTab(Number(b.dataset.tab)),
 'show-tag':b=>showTag(b.dataset.tag),'connect-server':connectServer,eject:b=>eject(b.dataset.device),
 'get-info':b=>showInfo(itemById(idOf(b.dataset.id))),
 'edit-tags':b=>editTags([itemById(idOf(b.dataset.id))]),
 'toggle-tag':b=>toggleTag(b.dataset.tag,[itemById(idOf(b.dataset.id))]),
 'sort-menu':b=>openMenu(Object.entries(SORTS).map(([k,v])=>({label:v,check:S.sort===k,run:()=>{S.sort=k;render({quiet:true,keepScroll:true});}})),b),
 'source-menu':b=>openMenu([{label:'All sources',check:!S.source,run:()=>{S.source=null;render({quiet:true});}},...sourceKeys().map(k=>({label:sourceNames[k],check:S.source===k,run:()=>{S.source=k;render({quiet:true});}}))],b),
 'selection-menu':b=>{const sel=selectedFiles();openMenu([{label:'Add to Favorites',run:()=>{sel.forEach(f=>!f.isDir&&S.favorites.add(f.id));toast('Added to Favorites');render({quiet:true,keepScroll:true});}},{label:'Add to collection',sub:collectionSub(sel)},{label:'Tags',sub:tagsSub(sel)},{label:'Copy text',run:()=>copyText(sel)},{label:'Move to…',run:()=>moveToSheet(sel)},{label:'Compress',run:()=>compress(sel)},{label:'Share…',run:()=>share(sel)},{label:'AirDrop',run:()=>airDrop(sel)},'-',{label:'Move to Trash…',danger:true,run:()=>proposeTrash(sel)}],b);},
 'save-search':saveSearchSheet,refresh:refreshLibrary,
 'find-dupes':findDuplicates,
 keep:b=>chooseKeeper(b.dataset.group,Number(b.dataset.id)),
 'trash-extras':b=>{const g=dupGroups().find(x=>x.id===b.dataset.group);if(g)proposeTrash(dupExtras(g));},
 'trash-all-extras':()=>proposeTrash(dupGroups().flatMap(dupExtras)),
 review:b=>reviewSheet(b.dataset.group),
 'new-collection':()=>newCollectionSheet(),
 'open-collection':b=>navigate('collections',{collection:b.dataset.id}),
 'copy-text-one':b=>copyText([byId(Number(b.dataset.id))]),
 preview:b=>preview(itemById(idOf(b.dataset.id))),
 reveal:b=>reveal(itemById(idOf(b.dataset.id))),
 'play-toggle':()=>{S.playing=!S.playing;setStatus(S.playing?'Now playing':'Paused');render({quiet:true,keepScroll:true});},
 track:b=>skipTrack(Number(b.dataset.dir)),
 'tour-toggle':()=>tour.toggle()
};
const fileFrom=el=>itemById(idOf(el.dataset.file));
function setView(v){S.view=v;render({quiet:true,keepScroll:true});}
root.addEventListener('click',e=>{
 if(e.target.closest('#sx-layer'))return;
 const a=e.target.closest('[data-act]');
 if(a&&root.contains(a)&&a.dataset.act!=='similar'){if(a.disabled)return;e.stopPropagation();actions[a.dataset.act]?.(a,e);return;}
 const t=e.target.closest('[data-file]');
 if(t&&t.classList.contains('sx-colrow')){columnClick(t,e);return;}
 if(t){selectFile(idOf(t.dataset.file),e);return;}
});
/* ColumnRow click: folders open; a file in an earlier column opens that column and selects it. */
function columnClick(t,e){
 const f=fileFrom(t);if(!f)return;
 if(f.isDir){openFolder(f.path);return;}
 if(t.dataset.col){openFolder(t.dataset.col);S.selection=new Set([f.id]);S.anchor=f.id;refreshSelectionUI();return;}
 selectFile(f.id,e);
}
root.addEventListener('dblclick',e=>{if(e.target.closest('[data-act],#sx-layer'))return;const t=e.target.closest('[data-file]');if(!t)return;const f=fileFrom(t);if(f&&!(f.isDir&&t.classList.contains('sx-colrow')))open(f);});
root.addEventListener('contextmenu',e=>{
 if(e.target.closest('#sx-layer')||e.target.closest('input'))return;
 let t=e.target.closest('[data-file]'),c=e.target.closest('[data-act="open-collection"]'),s=e.target.closest('[data-saved]'),l=e.target.closest('[data-location]'),dv=e.target.closest('[data-device]'),bg=e.target.closest('[data-bg]');
 if(!t&&!c&&!s&&!l&&!dv&&!bg)return;e.preventDefault();
 const pt={x:e.clientX,y:e.clientY};
 if(t){const f=fileFrom(t);if(!f)return;if(!S.selection.has(f.id)){if(t.dataset.col)openFolder(t.dataset.col);S.selection=new Set([f.id]);S.anchor=f.id;refreshSelectionUI();t=$(`#sx-content [data-file="${CSS.escape(String(f.id))}"]`)||t;}openMenu(fileMenu(f),t,pt);}
 else if(dv){const d=DEVICES.find(x=>x.name===dv.dataset.device);openMenu([{label:'Show in Finder',run:()=>toast(`In Staply on your Mac, this shows ${d.name} in Finder.`)},...(d.ejectable?[{label:'Eject',run:()=>eject(d.name)}]:[])],dv,pt);}
 else if(bg)openMenu(folderMenu(),bg,pt);
 else if(c)openMenu([{label:'Remove collection',danger:true,run:()=>{S.collections=S.collections.filter(x=>x.id!==c.dataset.id);render({quiet:true});}}],c,pt);
 else if(s)openMenu([{label:'Remove saved search',run:()=>{S.saved=S.saved.filter(x=>x.id!==s.dataset.saved);render({quiet:true});}}],s,pt);
 else if(l)openMenu([{label:'Show in Finder',run:()=>toast(`In Staply on your Mac, this shows ${l.dataset.location} in Finder.`)},{label:'Remove location',run:()=>{S.locations=S.locations.filter(x=>x!==l.dataset.location);if(S.folder===l.dataset.location)navigate('home');else render({quiet:true});}}],l,pt);
});
/* Drag items onto a folder, a location, a device, a path crumb or the open folder to move them in. Hold Option to copy. */
let dragIds=null;
const clearDrop=()=>root.querySelectorAll('.drop-on').forEach(x=>x.classList.remove('drop-on'));
function dropTarget(e){if(!dragIds)return null;const d=e.target.closest('[data-drop]');return d&&!dragIds.includes('dir:'+d.dataset.drop)?d:null;}
root.addEventListener('dragstart',e=>{
 const t=e.target.closest&&e.target.closest('[data-file][draggable="true"]');if(!t)return;const f=fileFrom(t);if(!f)return;
 const items=S.selection.has(f.id)?selectedFiles().filter(canDrag):[f];
 dragIds=items.map(x=>x.id);stopTourIfRunning();closeMenu();
 e.dataTransfer.effectAllowed='copyMove';e.dataTransfer.setData('text/plain',items.map(x=>x.name).join('\n'));
});
root.addEventListener('dragend',()=>{dragIds=null;clearDrop();});
root.addEventListener('dragover',e=>{const d=dropTarget(e);clearDrop();if(!d)return;e.preventDefault();e.dataTransfer.dropEffect=e.altKey?'copy':'move';d.classList.add('drop-on');});
root.addEventListener('drop',e=>{const d=dropTarget(e);clearDrop();if(!d)return;e.preventDefault();const items=dragIds.map(itemById).filter(Boolean);dragIds=null;transfer(items,d.dataset.drop,e.altKey?'copy':undefined);});
root.addEventListener('change',e=>{if(e.target.matches('[data-act="similar"]')){S.includeSimilar=e.target.checked;}});
root.addEventListener('input',e=>{if(e.target.matches('.sx-slider')){S.thumb=Number(e.target.value);$('#sx-content .sx-files')?.style.setProperty('--tile',S.thumb+'px');}});
const searchInput=$('#demo-search');let searchTimer=0,searchStartLoc=null;
searchInput.addEventListener('input',()=>{
 stopTourIfRunning();
 if(!S.query&&searchInput.value){searchStartLoc=loc();S.source=null;S.collection=null;S.folder=null;S.tag=null;}
 S.query=searchInput.value;S.selection.clear();
 if(!S.query&&searchStartLoc){searchStartLoc=null;}
 clearTimeout(searchTimer);searchTimer=setTimeout(()=>{if(S.query&&searchStartLoc){hist.back.push(searchStartLoc);hist.fwd=[];searchStartLoc=null;}render();},160);
 $('#sx-clear').hidden=!S.query;$('#sx-kbd').hidden=!!S.query;
});
searchInput.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.query){e.preventDefault();actions['clear-search']();}if(e.key==='ArrowDown'){e.preventDefault();$('#sx-content').focus({preventScroll:true});moveSelection(1);}});
root.addEventListener('keydown',e=>{
 if(sheets.length||e.target.closest('#sx-layer'))return;
 const mod=e.metaKey||e.ctrlKey,k=e.key.toLowerCase(),typing=e.target.matches('input,textarea');
 if(mod&&!e.shiftKey&&k==='f'){e.preventDefault();searchInput.focus();searchInput.select();return;}
 if(mod&&!e.shiftKey&&k==='i'){e.preventDefault();actions.inspector();return;}
 if(mod&&k==='['){e.preventDefault();goBack();return;}
 if(mod&&k===']'){e.preventDefault();goForward();return;}
 if(mod&&e.key==='ArrowUp'){e.preventDefault();goUp();return;}
 if(mod&&!e.shiftKey&&/^Digit[123]$/.test(e.code)){e.preventDefault();setView(VIEWS[Number(e.code.slice(5))-1][0]);return;}
 if(mod&&!e.shiftKey&&k==='t'){e.preventDefault();newTab();return;}
 if(mod&&!e.shiftKey&&k==='w'&&S.tabs.length>1){e.preventDefault();closeTab(S.tab);return;}
 if(e.ctrlKey&&e.key==='Tab'){e.preventDefault();cycleTab(e.shiftKey?-1:1);return;}
 if(mod&&e.shiftKey&&k==='n'){e.preventDefault();newFolder();return;}
 if(mod&&e.shiftKey&&k==='h'){e.preventDefault();navigate('home');return;}
 if(mod&&e.shiftKey&&k==='d'){e.preventDefault();navigate('duplicates');return;}
 if(mod&&e.shiftKey&&k==='j'){e.preventDefault();navigate('sources');return;}
 if(mod&&e.shiftKey&&k==='k'){e.preventDefault();navigate('cleanup');return;}
 if(mod&&e.shiftKey&&k==='c'&&!typing){e.preventDefault();copyText(selectedFiles());return;}
 if(mod&&(e.key==='Backspace'||e.key==='Delete')&&!typing){e.preventDefault();proposeTrash(selectedFiles());return;}
 if(mod&&e.code==='KeyZ'&&!typing){e.preventDefault();e.shiftKey?redo():undo();return;}
 if(mod&&!e.shiftKey&&!e.altKey&&k==='c'&&!typing&&S.selection.size){e.preventDefault();copyItems(selectedFiles());return;}
 if(mod&&!e.shiftKey&&e.code==='KeyV'&&!typing){e.preventDefault();pasteItems(e.altKey?'move':'copy');return;}
 if(mod&&!e.shiftKey&&k==='a'&&!typing){e.preventDefault();S.selection=new Set(visibleFiles().map(f=>f.id));refreshSelectionUI();return;}
 if(typing||e.target.closest('button,[role=menu]')&&!e.target.closest('[data-file]'))return;
 const sel=selectedFiles()[0];
 if(e.key===' '&&sel){e.preventDefault();e.stopPropagation();preview(sel);}
 else if(e.key==='Enter'&&sel){e.preventDefault();e.stopPropagation();open(sel);}
 else if(e.key==='ArrowRight'){e.preventDefault();moveSelection(1);}
 else if(e.key==='ArrowLeft'){e.preventDefault();moveSelection(-1);}
 else if(e.key==='ArrowDown'){e.preventDefault();moveSelection(gridKeys()?99:1);}
 else if(e.key==='ArrowUp'){e.preventDefault();moveSelection(gridKeys()?-99:-1);}
 else if(e.key==='Escape'&&S.selection.size){S.selection.clear();refreshSelectionUI();}
});

/* Appearance: light ↔ dark with a full icon turn (AppearanceCycleButton) */
function toggleTheme(){
 S.dark=!S.dark;root.classList.toggle('dark',S.dark);
 const b=$('.sx-theme');b.innerHTML=icon(S.dark?'moon':'sun');b.setAttribute('aria-label',S.dark?'Switch to light appearance':'Switch to dark appearance');
 b.classList.remove('turn');requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.add('turn')));
}

/* ---------- Automatic natural-search walkthrough ---------- */
const presets=['pdfs from last week over 5 mb','videos in august','screenshots with studio notes','pdfs from gmail'];
const motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
const tour=StaplyTour.createTour({
 presets,schedule:(fn,ms)=>setTimeout(fn,ms),cancel:t=>clearTimeout(t),reduced:()=>motionQuery.matches,
 begin(){closeMenu();Object.assign(S,{section:'home',folder:null,collection:null,source:null,tag:null});S.selection.clear();S.typing=true;searchInput.value='';$('#sx-content .sx-lib-body')?.classList.add('typing');setStatus('Automatic search · typing what you remember');},
 type(q){searchInput.value=q;$('#sx-clear').hidden=false;$('#sx-kbd').hidden=true;},
 finish(q,i){S.typing=false;Object.assign(S,{section:'home',folder:null,collection:null,source:null,tag:null,query:q});S.selection.clear();S.status=`${visibleFiles().length} matches · automatic search ${i+1} of 4`;S.busy=false;render();},
 onChange(){S.typing=S.typing&&tour?.running;const st=$('#sx-status');if(st&&typeof tour!=='undefined')st.innerHTML=statusHTML();}
});
function stopTourIfRunning(){if(tour.running){tour.stop(true);S.typing=false;if(searchInput.value!==S.query){S.query=searchInput.value;render({quiet:true});}else $('#sx-content .sx-lib-body')?.classList.remove('typing');setStatus('Preview workspace · sample files · add your folder to begin');}}
root.addEventListener('pointerdown',e=>{if(!e.target.closest('[data-act="tour-toggle"]'))stopTourIfRunning();},true);
root.addEventListener('keydown',e=>{if(!['Shift','Meta','Control','Alt','Tab'].includes(e.key))stopTourIfRunning();},true);
document.addEventListener('visibilitychange',()=>tour.setHidden(document.hidden));
if('IntersectionObserver'in window)new IntersectionObserver(en=>tour.setVisible(en[0].isIntersecting),{threshold:.25}).observe(root);

/* Pointer-following specular light on glass controls (decorative). */
let lightFrame=0;
root.addEventListener('pointermove',e=>{if(motionQuery.matches||e.pointerType==='touch'||lightFrame)return;const el=e.target.closest('.sx-liquid,.sx-side,.sx-kind,.sx-action,.sx-cleanup,.sx-collection');if(!el)return;const x=e.clientX,y=e.clientY;lightFrame=requestAnimationFrame(()=>{const r=el.getBoundingClientRect();el.style.setProperty('--lx',`${x-r.left}px`);el.style.setProperty('--ly',`${y-r.top}px`);lightFrame=0;});});

/* ---------- Page hooks into the demo ---------- */
function showDemo(){$('#experience').scrollIntoView({behavior:motionQuery.matches?'auto':'smooth'});}
document.querySelectorAll('[data-demo]').forEach(b=>b.addEventListener('click',()=>{
 const d=b.dataset.demo;
 if(d==='search'){closeAllSheets();tour.play(0);return;}
 if(d==='finder'){stopTourIfRunning();closeAllSheets();finderDemo();return;}
 stopTourIfRunning();closeAllSheets();navigate(d==='library'?'home':d);
}));
/* "Tabs & columns": a second tab with Documents in column view and a tagged file selected. */
function finderDemo(){
 if(!tour.paused)tour.stop(true);S.typing=false;
 if(S.tabs.length<2)newTab();
 S.view='columns';openFolder('CHAI/Documents');
 const f=byId(2);if(isLive(f)&&f.folder==='CHAI/Documents'){S.selection=new Set([f.id]);S.anchor=f.id;render({quiet:true});}
}
function closeAllSheets(){while(sheets.length)closeSheet();closeMenu();}
$('#try-search').addEventListener('click',()=>{closeAllSheets();tour.play(0);});
$('#try-collections').addEventListener('click',()=>{stopTourIfRunning();closeAllSheets();navigate('collections');});
$('#try-appearance').addEventListener('click',()=>{showDemo();stopTourIfRunning();toggleTheme();});
document.querySelectorAll('[data-source]').forEach(b=>b.addEventListener('click',()=>{stopTourIfRunning();closeAllSheets();navigate('recents',{source:b.dataset.source});showDemo();}));
window.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&!e.shiftKey&&e.key.toLowerCase()==='k'){e.preventDefault();if(modal.open)modal.close();showDemo();stopTourIfRunning();if(!sheets.some(s=>s.wrap.querySelector('.sx-palette')))palette();}});

render();

/* =========================================================================
   Marketing page (outside the app window)
   ========================================================================= */
const REL=window.STAPLY_RELEASE||{};
// Visitors in India see the INR price; everyone else sees USD. Dodo checkout picks the final currency by billing country.
const IN_INDIA=/^Asia\/(Kolkata|Calcutta)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone||'');
const PRICE=IN_INDIA?{label:'₹'+(REL.prices?.INR??999),tax:'+ GST'}:{label:'$'+(REL.prices?.USD??19),tax:'+ local taxes'};
document.querySelectorAll('[data-price]').forEach(e=>e.textContent=PRICE.label);document.querySelectorAll('[data-price-tax]').forEach(e=>e.textContent=PRICE.tax);
const CHECKOUT_URL=(()=>{const test=new URLSearchParams(location.search).get('checkout')==='test';const u=test?REL.testCheckoutUrl:(REL.ready?REL.checkoutUrl:'');if(!/^https:\/\//.test(u||''))return '';const url=new URL(u);url.searchParams.set('redirect_url',location.origin+'/thanks');return url.toString();})();
const modal=$('#modal');let previousFocus=null,pageToastTimer;
function pageToast(message){$('.toast').textContent=message;$('.toast').classList.add('visible');clearTimeout(pageToastTimer);pageToastTimer=setTimeout(()=>$('.toast').classList.remove('visible'),3400);}
function openModal(content){stopTourIfRunning();previousFocus=document.activeElement;$('#modal-content').innerHTML=content;hydrateIcons(modal);if(!modal.open)modal.showModal();$('.modal-close').focus();}
$('.modal-close').addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}});modal.addEventListener('close',()=>previousFocus?.focus());
$('#copy-text').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('Make space for your next idea.');pageToast('Copied: Make space for your next idea.');$('#copy-text').innerHTML='✓ Copied';setTimeout(()=>{$('#copy-text').innerHTML=icon('copy')+' Copy text';},2200);}catch{openModal('<h2 id="modal-title">Copy this sample text</h2><p>Make space for your next idea.</p><p>Your browser could not write to the clipboard. Select the text above to copy it.</p>');}});
function cleanupTotal(){return [...document.querySelectorAll('[data-size]:checked')].reduce((n,e)=>n+Number(e.dataset.size),0).toFixed(1);}
function updateCleanup(){const n=cleanupTotal();$('#cleanup-total').textContent=n;$('#review-cleanup').innerHTML=`Review ${n} GB <span>→</span>`;$('#review-cleanup').disabled=Number(n)===0;$('#review-cleanup').style.opacity=Number(n)===0?'.5':'1';}
document.querySelectorAll('[data-size]').forEach(e=>e.addEventListener('change',updateCleanup));
$('#review-cleanup').addEventListener('click',()=>{const selected=[...document.querySelectorAll('[data-size]:checked')].map(e=>e.closest('label').querySelector('span:nth-last-child(2)').childNodes[0].textContent);openModal(`<div class="modal-overline">SAMPLE CLEANUP REVIEW</div><h2 id="modal-title">${cleanupTotal()} GB of possibilities.</h2><p>You selected these example categories:</p><ul>${selected.map(s=>`<li>${esc(s)}</li>`).join('')}</ul><p>In Staply, you review the actual files before moving your selections to the Trash. This demo has no access to your Mac and removes nothing.</p><button class="button blue" id="finish-review">Try Clean Up in the demo ↗</button>`);$('#finish-review').addEventListener('click',()=>{modal.close();navigate('cleanup');showDemo();});});
const featureDirectory=[['Visual library','Images, videos, music, documents, archives, apps, and recent files.'],['Real folder browsing','Back, Forward, Up, breadcrumbs, and remembered locations.'],['Search & saved searches','Local name, type, date, size, tag, and download-source filters.'],['Favorites & collections','Group related files and keep essentials close without moving the originals.'],['Text extraction','Local image and PDF text extraction; optional background indexing. OCR validation is in progress.'],['Duplicate review','SHA-256 exact duplicates and optional similar-image suggestions. Choose the copy to keep, then move the extras to the Trash.'],['Cleanup review','Old installers, forgotten downloads, old screenshots, and big old videos. Review, then Trash Selected or Trash All.'],['Quick Look & inspector','Preview local files and inspect file details.'],['Music playback','Play your local audio in Staply.'],['File actions','New folders, move and copy by drag and drop or copy and paste, rename, compress, Open With, Share and AirDrop, and reviewed Trash, with undo for each.'],['Tabs & column view','Open folders in tabs, and browse in grid, list or Finder-style columns.'],['Tags & Get Info','Finder tags in the sidebar and on every file, plus kind, size and folder contents in Get Info.'],['Disks & servers','Browse any disk, eject drives, and connect to network shares.'],['Downloaded From','Group downloads by where they came from: Gmail, ChatGPT, Figma, Canva and more.'],['Light & dark','Light by default; a direct animated switch to dark.'],['Command palette & activity','Find app commands and revisit local activity.'],['Synced locations','Browse folders managed by your existing sync provider. Online-only content is skipped.'],['Free updates','Included in the one-time price. Staply checks for new versions daily and installs them with one click.']];
$('#all-features').addEventListener('click',()=>openModal(`<div class="modal-overline">THE STAPLY TOOLKIT</div><h2 id="modal-title">A little more useful, everywhere.</h2><div class="feature-directory">${featureDirectory.map(([h,p])=>`<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`));
const info={release:['Staply 1.0.0','The first public release: a visual library, natural search, Downloaded From, Duplicates and Clean Up, plus Finder-style tabs, grid, list and column views, Finder tags, Get Info, new folders, move and copy, Compress, Open With, Share and AirDrop, undo, and disks and network servers.','Staply runs on Apple silicon Macs with macOS 14 or later. It’s distributed outside the Mac App Store and isn’t notarized by Apple, so macOS asks you to confirm it once on first launch. The installer is emailed with your license key after purchase, and updates are free: Staply checks for them daily and installs with one click.']};
document.querySelectorAll('[data-info]').forEach(b=>b.addEventListener('click',()=>{const [h,...ps]=info[b.dataset.info];openModal(`<div class="modal-overline">STAPLY</div><h2 id="modal-title">${h}</h2>${ps.map(p=>`<p>${p}</p>`).join('')}`);}));
document.querySelectorAll('.release-button').forEach(b=>b.addEventListener('click',()=>{if(CHECKOUT_URL){window.location.assign(CHECKOUT_URL);return;}openModal('<div class="modal-overline">'+PRICE.label+' '+PRICE.tax+' · ONE-TIME PURCHASE</div><h2 id="modal-title">Your clearer space is coming.</h2><p>Staply’s paid release is being prepared. Checkout and license activation are not live yet, so there’s nothing to pay today.</p><ul><li>Every feature included</li><li>License key and download link by email</li><li>One-click activation</li><li>Move to a new Mac with deactivation</li><li>Free updates</li></ul><button class="button blue" id="return-demo">Explore the interactive demo ↗</button>');$('#return-demo').addEventListener('click',()=>{modal.close();showDemo();});}));
$('.mobile-menu').addEventListener('click',()=>{const open=$('.header nav').classList.toggle('open');$('.mobile-menu').setAttribute('aria-expanded',String(open));$('.mobile-menu').setAttribute('aria-label',open?'Close menu':'Open menu');});
$('.header nav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{$('.header nav').classList.remove('open');$('.mobile-menu').setAttribute('aria-expanded','false');$('.mobile-menu').setAttribute('aria-label','Open menu');}));
/* Header: active section indicator */
const navLinks=[...document.querySelectorAll('.header nav a')];
if('IntersectionObserver'in window){const seen=new Map();const io=new IntersectionObserver(en=>{en.forEach(x=>seen.set(x.target.id,x.isIntersecting));const cur=navLinks.find(a=>seen.get(a.getAttribute('href').slice(1)));navLinks.forEach(a=>a.classList.toggle('current',a===cur));},{rootMargin:'-45% 0px -50% 0px'});navLinks.forEach(a=>{const t=document.querySelector(a.getAttribute('href'));if(t)io.observe(t);});}
let scrollQueued=false;function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;$('.progress').style.width=(max>0?scrollY/max*100:0)+'%';$('.header').classList.toggle('scrolled',scrollY>12);scrollQueued=false;}
window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateProgress);}},{passive:true});
if('IntersectionObserver'in window&&!motionQuery.matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');observer.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.section-heading,.search-feature,.detail-grid,.organization,.cleanup-inner,.essentials-grid,.privacy,.pricing,.faq,.closing').forEach(el=>{el.classList.add('reveal','pending');observer.observe(el);});}
updateProgress();

/* "Take it for a spin": the feature tour in a cinematic player that grows out of the button. */
(function(){
 const vm=$('#video-modal'),opener=document.querySelector('[data-video-open]');if(!vm||!opener)return;
 const video=vm.querySelector('.vm-video'),frame=vm.querySelector('.vm-frame'),backdrop=vm.querySelector('.vm-backdrop'),closeBtn=vm.querySelector('.vm-close');
 const track=vm.querySelector('.vm-track'),fill=vm.querySelector('.vm-fill'),knob=vm.querySelector('.vm-knob'),time=vm.querySelector('.vm-time');
 const playBtn=vm.querySelector('.vm-play'),muteBtn=vm.querySelector('.vm-mute'),fullBtn=vm.querySelector('.vm-full'),bigPlay=vm.querySelector('.vm-big-play'),soundBtn=vm.querySelector('.vm-sound'),endPanel=vm.querySelector('.vm-end');
 const reduced=()=>motionQuery.matches;
 const ease='cubic-bezier(.2,.9,.2,1)';
 let raf=0,idleTimer=0,closing=false,from=opener;
 const fmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
 // The host doesn't serve byte ranges, which Safari needs to play (and every browser needs to seek),
 // so the video is downloaded whole as soon as someone shows interest, then played from memory.
 const loading=vm.querySelector('.vm-loading'),ring=vm.querySelector('.vm-ring'),loadText=vm.querySelector('.vm-load-text');
 const small=matchMedia('(max-width: 900px)').matches||(navigator.connection&&navigator.connection.saveData);
 const srcUrl=video.dataset[small?'srcSmall':'srcLarge'],srcSize=Number(video.dataset[small?'sizeSmall':'sizeLarge'])||0;
 let ready=null,progress=0;
 function warm(){
  if(ready)return ready;
  ready=(async()=>{
   try{
    const res=await fetch(srcUrl);if(!res.ok||!res.body)throw new Error('HTTP '+res.status);
    const reader=res.body.getReader(),parts=[];let got=0;
    for(;;){const {done,value}=await reader.read();if(done)break;parts.push(value);got+=value.length;progress=srcSize?Math.min(1,got/srcSize):0;showProgress();}
    video.src=URL.createObjectURL(new Blob(parts,{type:'video/mp4'}));
   }catch{video.src=srcUrl;} // fall back to streaming straight from the site
   await new Promise(r=>{if(video.readyState>=2)r();else{video.addEventListener('loadeddata',r,{once:true});video.addEventListener('error',r,{once:true});video.load();}});
  })();
  return ready;
 }
 function showProgress(){ring.style.strokeDashoffset=String(125.7*(1-progress));loadText.textContent=progress?'Loading '+Math.round(progress*100)+'%':'Loading';}
 opener.addEventListener('pointerenter',warm);opener.addEventListener('focus',warm);opener.addEventListener('touchstart',warm,{passive:true});

 function sync(){
  const d=video.duration||20,t=video.currentTime||0,p=Math.min(1,t/d);
  fill.style.width=(p*100)+'%';knob.style.left=(p*100)+'%';
  time.textContent=fmt(t)+' / '+fmt(d);track.setAttribute('aria-valuenow',String(Math.round(t)));track.setAttribute('aria-valuemax',String(Math.round(d)));
  vm.classList.toggle('paused',video.paused);vm.classList.toggle('muted',video.muted);
  playBtn.setAttribute('aria-label',video.paused?'Play':'Pause');muteBtn.setAttribute('aria-label',video.muted?'Unmute':'Mute');
 }
 function loop(){sync();raf=requestAnimationFrame(loop);}
 function wake(){vm.classList.remove('idle');clearTimeout(idleTimer);if(!video.paused)idleTimer=setTimeout(()=>vm.classList.add('idle'),2200);}
 async function play(){
  endPanel.hidden=true;vm.classList.remove('ended');bigPlay.hidden=true;
  try{video.muted=false;await video.play();soundBtn.hidden=true;}
  catch{ // the browser refused sound: play muted and offer it
   try{video.muted=true;await video.play();soundBtn.hidden=false;}catch{bigPlay.hidden=false;}
  }
  wake();
 }
 async function open(e){
  if(e){e.preventDefault();from=e.currentTarget;}
  stopTourIfRunning();if(typeof tour!=='undefined')tour.setHidden(true);
  closing=false;document.documentElement.classList.add('vm-lock');
  vm.showModal();if(video.readyState>=1)video.currentTime=0;sync();
  if(!reduced()){
   const r=from.getBoundingClientRect(),f=frame.getBoundingClientRect();
   const dx=(r.left+r.width/2)-(f.left+f.width/2),dy=(r.top+r.height/2)-(f.top+f.height/2),s=Math.max(.06,r.height*2.2/f.height);
   frame.animate([{transform:`translate(${dx}px,${dy}px) scale(${s})`,borderRadius:'999px',opacity:.2},{opacity:1,offset:.35},{transform:'none',borderRadius:'24px',opacity:1}],{duration:720,easing:ease});
   backdrop.animate([{opacity:0},{opacity:1}],{duration:500,easing:'ease-out'});
   closeBtn.animate([{opacity:0,transform:'scale(.6) rotate(-90deg)'},{opacity:1,transform:'none'}],{duration:520,delay:260,easing:ease,fill:'backwards'});
  }
  cancelAnimationFrame(raf);loop();
  if(video.readyState>=2){play();return;}
  loading.hidden=false;showProgress();
  await warm();
  loading.hidden=true;if(vm.open&&!closing)play();
 }
 async function close(){
  if(closing||!vm.open)return;closing=true;
  if(!reduced()){
   const r=from.getBoundingClientRect(),f=frame.getBoundingClientRect();
   const dx=(r.left+r.width/2)-(f.left+f.width/2),dy=(r.top+r.height/2)-(f.top+f.height/2),s=Math.max(.06,r.height*2.2/f.height);
   const a=frame.animate([{transform:'none',opacity:1,borderRadius:'24px'},{transform:`translate(${dx}px,${dy}px) scale(${s})`,opacity:0,borderRadius:'999px'}],{duration:460,easing:'cubic-bezier(.5,0,.2,1)',fill:'forwards'});
   backdrop.animate([{opacity:1},{opacity:0}],{duration:420,easing:'ease-in',fill:'forwards'});
   closeBtn.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'});
   video.animate([{opacity:1},{opacity:.4}],{duration:300,fill:'forwards'});
   await a.finished.catch(()=>{});
   vm.getAnimations({subtree:true}).forEach(x=>x.cancel());
  }
  video.pause();cancelAnimationFrame(raf);clearTimeout(idleTimer);
  vm.close();document.documentElement.classList.remove('vm-lock');
  vm.classList.remove('idle','ended');
  if(typeof tour!=='undefined')tour.setHidden(document.hidden);
 }
 opener.addEventListener('click',open);
 vm.addEventListener('cancel',e=>{e.preventDefault();close();});
 vm.querySelectorAll('[data-vm-close]').forEach(b=>b.addEventListener('click',close));
 vm.querySelector('[data-vm-demo]').addEventListener('click',async e=>{e.preventDefault();await close();showDemo();});
 video.addEventListener('click',()=>{video.paused?play():video.pause();wake();});
 playBtn.addEventListener('click',()=>{video.paused?play():video.pause();wake();});
 bigPlay.addEventListener('click',play);
 muteBtn.addEventListener('click',()=>{video.muted=!video.muted;soundBtn.hidden=true;wake();});
 soundBtn.addEventListener('click',()=>{video.muted=false;soundBtn.hidden=true;wake();});
 fullBtn.addEventListener('click',()=>{if(document.fullscreenElement)document.exitFullscreen();else if(frame.requestFullscreen)frame.requestFullscreen().catch(()=>{});else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();});
 vm.querySelector('.vm-replay').addEventListener('click',()=>{video.currentTime=0;play();});
 video.addEventListener('ended',()=>{vm.classList.add('ended');vm.classList.remove('idle');endPanel.hidden=false;clearTimeout(idleTimer);(endPanel.querySelector('.release-button')||endPanel).focus({preventScroll:true});});
 video.addEventListener('pause',()=>{vm.classList.remove('idle');clearTimeout(idleTimer);});
 vm.addEventListener('pointermove',wake);
 // Scrub along the progress bar
 const seekTo=x=>{const r=track.getBoundingClientRect(),p=Math.min(1,Math.max(0,(x-r.left)/r.width));video.currentTime=p*(video.duration||20);endPanel.hidden=true;vm.classList.remove('ended');sync();};
 track.addEventListener('pointerdown',e=>{track.setPointerCapture(e.pointerId);track.classList.add('drag');seekTo(e.clientX);});
 track.addEventListener('pointermove',e=>{if(track.classList.contains('drag'))seekTo(e.clientX);});
 track.addEventListener('pointerup',()=>track.classList.remove('drag'));
 track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();video.currentTime=Math.min(video.duration||20,Math.max(0,video.currentTime+(e.key==='ArrowRight'?2:-2)));wake();}});
 vm.addEventListener('keydown',e=>{if(e.key===' '&&!e.target.closest('button,a,.vm-track')){e.preventDefault();video.paused?play():video.pause();wake();}});
})();
