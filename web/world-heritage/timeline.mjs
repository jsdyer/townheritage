const $=id=>document.getElementById(id);
const related={'728':['Edinburgh','?collection=edinburgh'],'1349':['Amsterdam','?collection=amsterdam'],'741':['Lunenburg','?q=Lunenburg']};
function el(tag,text){const n=document.createElement(tag);n.textContent=text;return n}
function link(label,url){const a=el('a',label);a.href=url;return a}
function load(d){
 const {sites}=d;
 if(sites.length!==1273||d.count!==sites.length||new Set(sites.map(r=>r.id)).size!==sites.length) throw Error();
 let cap=24, rows=[];
 const controls=['year','country','kind'];
 const years=Array.from({length:49},(_,i)=>1978+i);
 const options=(id,title,list)=>{const n=$(id);n.append(new Option(title,''));for(const x of list)n.append(new Option(x,x))};
 options('year','All years',years);
 options('kind','All types',['Cultural','Natural','Mixed']);
 options('country','Worldwide',[...new Set(sites.flatMap(r=>r.countries))].sort());
 $('country').add(new Option('Two or more countries','shared'),1);
 function cards(){
   $('places').replaceChildren();
   for(const r of rows.slice(0,cap)){
    const card=el('article',''),kind=el('span',r.year+' · '+r.kind);kind.className='kind';card.dataset.kind=r.kind;
    card.append(kind,el('h3',r.name),el('p',r.countries.join(' · ')),link('UNESCO record '+r.id+' ↗','https://whc.unesco.org/en/list/'+r.id+'/'));
    if(related[r.id])card.append(link('Explore '+related[r.id][0]+' in the archives','../'+related[r.id][1]));
    $('places').append(card);
   }
   $('more').hidden=cap>=rows.length;
 }
 function render(){
  const [y,c,k]=controls.map(id=>$(id).value);
  const base=sites.filter(r=>(!k||k===r.kind)&&(!c||(c==='shared'?r.countries.length>1:r.countries.includes(c))));
  rows=base.filter(r=>!y||r.year===Number(y));cap=24;
  const values=years.map(n=>base.filter(r=>r.year===n).length),max=Math.max(1,...values);
  $('timeline').replaceChildren();
  const hint=$('barNote');hint.textContent=y?y+' · '+rows.length+' listed':base.length.toLocaleString('en-CA')+' sites in all years';
  for(const [i,year] of years.entries()){
   const btn=el('button',''),label=year+' · '+values[i]+' sites';
   btn.title=label;btn.setAttribute('aria-label',label);btn.setAttribute('aria-pressed',String(year===Number(y)));
   btn.style.setProperty('--h',100*values[i]/max+'%');
   btn.onfocus=btn.onmouseenter=()=>{hint.textContent=label};
   btn.onclick=()=>{$('year').value=year;render();$('timeline').children[i].focus({preventScroll:true})};
   $('timeline').append(btn);
  }
  $('count').textContent=rows.length?rows.length.toLocaleString('en-CA')+(rows.length===1?' site':' sites')+(y?' first listed in '+y:' across all years'):'No sites in this selection. Try all years.';
  const url=new URL(location.href);url.search='';for(const key of controls)if($(key).value)url.searchParams.set(key,$(key).value);
  if(!url.search)url.searchParams.set('year','all');
  history.replaceState(null,'',url);$('share').href=url.href;$('share').hidden=false;cards()
 }
 function set(params){for(const id of controls){const input=$(id);input.value=params.get(id)||'';if(input.selectedIndex<0)input.value=''}render()}
 for(const id of controls)$(id).onchange=render;
 for(const [id,text] of Object.entries({canada:'country=Canada',original:'year=1978',shared:'country=shared',reset:'year=all'}))$(id).onclick=()=>set(new URLSearchParams(text));
 $('more').onclick=()=>{cap+=24;cards()};
 set(new URLSearchParams(location.search||'year=1978'));$('panel').hidden=false
}
fetch('./sites.json').then(r=>r.json()).then(load).catch(()=>{$('panel').hidden=true;$('count').textContent='Could not load the verified list. Reload or open UNESCO below.'});
