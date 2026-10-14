const assert=require('node:assert/strict');
const {StaplySearch:{queryFiles}}=require('../dist/search-engine.js');
const now=new Date(2026,9,14);
const files=[
{id:1,name:'Brand.pdf',kind:'document',size:8.4,source:'figma',date:new Date(2026,9,9)},
{id:2,name:'Notes.pdf',kind:'document',size:6.1,source:'gmail',date:new Date(2026,9,5)},
{id:3,name:'Boundary.pdf',kind:'document',size:5,source:'gmail',date:new Date(2026,9,11,23,59)},
{id:4,name:'This week.pdf',kind:'document',size:10,source:'gmail',date:new Date(2026,9,12)},
{id:5,name:'Old.pdf',kind:'document',size:12,source:'gmail',date:new Date(2026,9,4,23,59)},
{id:6,name:'Summer.mov',kind:'video',size:100,source:'browser',date:new Date(2026,7,31)},
{id:7,name:'Autumn.mov',kind:'video',size:100,source:'browser',date:new Date(2026,8,1)},
{id:8,name:'Screenshot.png',kind:'image',size:1,source:'figma',date:now,screenshot:true,text:'Studio notes: less, but better'},
{id:9,name:'Studio notes.png',kind:'image',size:1,source:'figma',date:now},
{id:10,name:'Archive.zip',kind:'archive',size:1200,source:'browser',date:now}
];
function ids(q,date=now){return queryFiles(files,q,date).found.map(f=>f.id)}
assert.deepEqual(ids('pdfs from last week over 5 mb'),[1,2]);
assert.deepEqual(ids('videos in august'),[6]);
assert.deepEqual(ids('screenshots with studio notes'),[8]);
assert.deepEqual(ids('pdfs from gmail'),[2,3,4,5]);
assert.deepEqual(ids('pdfs under 6 mb'),[3]);
assert.deepEqual(ids('zips bigger than 1 gb'),[10]);
assert.deepEqual(ids('brand'),[1]);
assert.deepEqual(ids('missing file'),[]);
assert.deepEqual(ids(''),files.map(f=>f.id));
assert.deepEqual(ids('videos in august',new Date(2027,0,10)),[6]);
assert.deepEqual(ids('pdfs from last week over 5 mb',new Date(2026,9,12)),[1,2]);
assert.deepEqual(ids('pdfs from last week over 5 mb',new Date(2026,9,18)),[1,2]);
console.log('PASS: 12 search cases, including all four demos, strict size thresholds, week/month boundaries, year rollover, text and source filtering.');
