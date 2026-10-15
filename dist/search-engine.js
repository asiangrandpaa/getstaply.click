/* Deterministic sample search. No files, services, or language-model APIs are accessed. */
(function(root){
  function queryFiles(files, query, now=new Date()) {
    let q=query.toLowerCase().trim(), kind='', source='', min=null, max=null, start=null, end=null, screenshot=false;
    const chips=[];
    const kinds=[[/\bpdfs?\b/g,'document','PDFs'],[/\bscreenshots?\b/g,'image','Screenshots'],[/\b(?:images?|photos?)\b/g,'image','Images'],[/\bvideos?\b/g,'video','Videos'],[/\b(?:music|audio)\b/g,'music','Music'],[/\b(?:zips?|archives?)\b/g,'archive','Archives'],[/\bdocuments?\b/g,'document','Documents']];
    for(const [re,value,label] of kinds)if(re.test(q)){kind=value;screenshot=label==='Screenshots';chips.push(label);q=q.replace(re,'');break;}
    const size=q.match(/\b(over|above|larger than|bigger than|under|below|smaller than)\s*(\d+(?:\.\d+)?)\s*(mb|gb)\b/);
    if(size){const n=Number(size[2])*(size[3]==='gb'?1000:1);if(['under','below','smaller than'].includes(size[1]))max=n;else min=n;chips.push(`${max===null?'>':'<'} ${size[2]} ${size[3].toUpperCase()}`);q=q.replace(size[0],'');}
    if(/\b(?:from\s+)?last week\b/.test(q)){
      end=new Date(now.getFullYear(),now.getMonth(),now.getDate());end.setDate(end.getDate()-((end.getDay()+6)%7));start=new Date(end);start.setDate(start.getDate()-7);chips.push('Last week');q=q.replace(/\b(?:from\s+)?last week\b/,'');
    }else{
      const months=['january','february','march','april','may','june','july','august','september','october','november','december'];
      const month=q.match(/\b(?:in\s+)?(january|february|march|april|may|june|july|august|september|october|november|december)\b/);
      if(month){const m=months.indexOf(month[1]),y=now.getFullYear()-(m>now.getMonth()?1:0);start=new Date(y,m,1);end=new Date(y,m+1,1);chips.push(month[1][0].toUpperCase()+month[1].slice(1));q=q.replace(month[0],'');}
    }
    const origin=q.match(/\b(?:from\s+)?(gmail|figma|browser|canva|chatgpt)\b/);
    if(origin){source=origin[1];chips.push('From '+({gmail:'Gmail',figma:'Figma',browser:'Your browser',canva:'Canva',chatgpt:'ChatGPT'}[source]));q=q.replace(origin[0],'');}
    q=q.replace(/\b(?:show me|find me|find|show|all|my|files|with|containing|named)\b/g,'').replace(/[“”"']/g,'').replace(/\s+/g,' ').trim();
    if(q)chips.push((screenshot?'Text: ':'Contains: ')+q);
    return {chips,found:files.filter(f=>(!kind||f.kind===kind)&&(!screenshot||f.screenshot)&&(min===null||f.size>min)&&(max===null||f.size<max)&&(!source||f.source===source)&&(!start||new Date(f.date)>=start)&&(!end||new Date(f.date)<end)&&(!q||(f.name+' '+(f.tags||[]).join(' ')+' '+(f.text||'')).toLowerCase().includes(q)))};
  }
  root.StaplySearch={queryFiles};
})(typeof module==='object'?module.exports:window);
