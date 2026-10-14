const assert=require('node:assert/strict');
const {StaplyTour:{createTour}}=require('../dist/tour.js');
const presets=['pdfs from last week over 5 mb','videos in august','screenshots with studio notes','pdfs from gmail'];
function harness(reduced=false){
 let time=0,id=0;const timers=new Map(),seen=[];
 const tour=createTour({presets,reduced:()=>reduced,schedule(fn,ms){timers.set(++id,{fn,at:time+ms});return id;},cancel(n){timers.delete(n);},begin(){},type(){},finish(q){seen.push(q);},onChange(){}});
 function advance(ms){const end=time+ms;for(;;){const t=[...timers].sort((a,b)=>a[1].at-b[1].at)[0];if(!t||t[1].at>end)break;time=t[1].at;timers.delete(t[0]);t[1].fn();}time=end;}
 return{tour,seen,advance};
}
for(const reduced of [false,true]){
 const {tour,seen,advance}=harness(reduced);
 tour.setVisible(true);advance(31000);
 assert.deepEqual(seen.slice(0,5),[...presets,presets[0]]);
 tour.stop(true);const n=seen.length;advance(30000);assert.equal(seen.length,n);
 tour.setVisible(false);tour.setVisible(true);advance(10000);assert.equal(seen.length,n,'Explicit pause must survive visibility changes');
 tour.toggle();advance(8000);assert.ok(seen.length>n);
 tour.setVisible(false);const k=seen.length;advance(20000);assert.equal(seen.length,k);
 tour.setVisible(true);advance(8000);assert.ok(seen.length>k,'Visibility resume must not require a click');
 tour.setHidden(true);const h=seen.length;advance(20000);assert.equal(seen.length,h,'Hidden tab suspends the tour');
}
console.log('PASS: four-query automatic order and repeat, pause/resume, offscreen and hidden-tab suspension, normal and reduced motion.');
