
// Two-link inverse kinematics. The cup follows the wrist only while grasped.
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const modes=['Symbolic state','Object relations','Contact force','Skill sequence']
const colors=['#ffa8ae','#72e5d5','#ffd383','#c7b6ff']
const icons=[
'M3 6h10v10H3z M27 6h10v10H27z M15 11h9m-4-4 4 4-4 4',
'M8 18 20 4l12 14z M5 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0M17 4a3 3 0 1 0 6 0 3 3 0 1 0-6 0M29 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
'M2 16h8l5-13 7 18 5-11 4 6h7M2 7h6m21 0h9',
'M15 2h10v6H15zM20 8v5M7 17v-4h26v4M3 17h8v5H3zM16 17h8v5h-8zM29 17h8v5h-8z']
function glyph(i){return '<svg viewBox="0 0 40 24" width="40" height="24" aria-hidden="true"><path d="'+icons[i]+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'}
function simulator(host,hero=false){
 const id=hero?'hero':'lab'
 const grad=(name,vals)=>'<linearGradient id="'+id+name+'" x2="0" y2="100%">'+vals.map((v,i)=>'<stop offset="'+i/(vals.length-1)+'" stop-color="'+v+'"/>').join('')+'</linearGradient>'
 const joint='<circle r="23" fill="#20212c" stroke="#c5c8d4" stroke-width="2"/><circle r="16" fill="url(#'+id+'steel)"/><circle r="9" fill="#3e4252"/><path d="M-4 0H4" stroke="#fff" stroke-width="2"/>'
 const link=(n,paint)=>'<g class="link'+n+'"><rect x="0" y="-16" width="170" height="32" rx="12" fill="url(#'+id+paint+')" stroke="#1c1c25"/><rect x="33" y="-8" width="104" height="4" rx="2" fill="#fff" opacity=".38"/><path d="M37 8H130" stroke="#2e1620" stroke-width="2" opacity=".4"/>'+joint+'</g>'
 host.innerHTML=`<div class="simhead"><span>● &nbsp; ${hero?'Cup placement':'Symbolic state'}</span><span>SCHEMATIC</span></div>
 <svg class="scene" viewBox="0 0 460 358" role="img" aria-label="A robot picks up a red cup, lifts it and sets it on a tray. Drag the slider below to inspect a stage.">
 <defs>${grad('steel',['#fff','#e5e8ee','#8b93a4','#d8dbe4'])}${grad('ruby',['#ffacaf','#e44358','#9e1b32','#581626'])}
 <pattern id="${id}dots" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".9" fill="#fff" opacity=".19"/></pattern>
 <linearGradient id="${id}glaze"><stop stop-color="#9e1b32"/><stop offset=".38" stop-color="#ff5966"/><stop offset=".9" stop-color="#c32042"/></linearGradient></defs>
 <rect width="460" height="358" fill="url(#${id}dots)"/>
 <g stroke="#bbb7c4" opacity=".68" fill="none"><path d="M14 28V14H28M432 14H446V28M14 331V345H28M432 345H446V331"/></g>
 <path fill="#444350" stroke="#737281" d="M16 303L64 274H444L402 303Z"/><path fill="#282837" stroke="#787481" d="M16 303H402L444 274V285L402 315H16Z"/>
 <path d="M309 289L332 273H419L395 289Z" fill="#dee2e9"/><path d="M309 289H395L419 273V280L395 296H309Z" fill="#828a8f"/>
 <ellipse cx="82" cy="292" rx="58" ry="10" fill="#12121c" opacity=".65"/>
 <path d="M40 288V274L56 263V225H102V263L119 274V288Q79 303 40 288Z" fill="url(#${id}steel)" stroke="#20202e"/>
 <path d="M41 277Q79 287 118 277" stroke="#9e1b32" stroke-width="6" fill="none"/>
 <path d="M215 263V191Q215 170 236 170H339Q360 170 360 191V255" fill="none" stroke="#ff9caa" stroke-width="1.6" stroke-dasharray="4 5" opacity=".78"/>
 <g class="relations" fill="none" stroke="#72e5d5" stroke-width="2"><path class="edge" stroke-dasharray="3 4"/><circle cx="360" cy="282" r="6"/></g>
 <ellipse class="shadow" cy="292" rx="32" ry="5" fill="#100d16"/>
 ${link(1,'ruby')}${link(2,'steel')}
 <g class="hand">${joint}<rect x="-16" y="19" width="32" height="19" rx="3" fill="url(#${id}ruby)"/><rect x="-33" y="36" width="66" height="12" rx="3" fill="#acb6c5" stroke="#262734"/>
 <path class="left" d="M-24 48L-34 57V83H-23V62L-12 48" fill="#f0f1f8"/><path class="right" d="M24 48L34 57V83H23V62L12 48" fill="#f0f1f8"/></g>
 <g class="vessel"><path d="M-24 -48L-20 -4Q0 4 20 -4L24 -48Z" fill="url(#${id}glaze)" stroke="#ff9fad"/><ellipse cy="-48" rx="24" ry="5" fill="#691d35" stroke="#ffb2b9" stroke-width="2"/><path d="M-15 -38L-13 -11" stroke="#ffb2b9" stroke-width="3" opacity=".65"/>
 <path class="focus" d="M-36 -45V-61H-20M20 -61H36V-45M-36 -9V7H-20M20 7H36V-9" fill="none" stroke-width="2"/></g>
 <g class="force" transform="translate(-223 0)"><path d="M241 60H431V135H241Z" fill="#181721" opacity=".93"/><path stroke="#ff8997" stroke-dasharray="5 3" d="M249 91H424"/><text x="251" y="81" fill="#ffabb0">Force limit</text><path class="trace" fill="none" stroke="#ffd383" stroke-width="3"/></g>
 <text x="37" y="337" fill="#c2c2cf">TABLE</text><text x="340" y="337" fill="#c2c2cf">TRAY</text>
 <g class="note"><rect x="256" y="22" width="173" height="29" rx="5" fill="#14131d" stroke="currentColor"/><text x="342" y="41" fill="currentColor" text-anchor="middle"></text></g>
 </svg>
 <div class="controls"><button class="play"></button><input type="range" min="0" max="1000" aria-label="Cup placement progress"><span class="pct"></span></div>
 <div class="stages">${['Grasp','Lift','Transfer','Place'].map((x,j)=>'<button data-step="'+j+'">'+x+'</button>').join('')}</div>`
 const $=s=>host.querySelector(s),steps=[...host.querySelectorAll('.stages button')],nodes={}
 host.querySelectorAll('svg [class]').forEach(n=>nodes[n.getAttribute('class')]=n)
 let t=hero ? .42 : .09,mode=0,playing=!reduced.matches,visible=false,last=0,raf=0
 const pos=(node,x,y,a=0)=>node.setAttribute('transform','translate('+x+' '+y+') rotate('+a+')')
 function paint(){
  const ease=(a,b)=>{let f=Math.min(1,Math.max(0,(t-a)/(b-a)));return f*f*(3-2*f)}
  const stage=t<.18?0:t<.39?1:t<.72?2:3
  const x=215+145*ease(.39,.72),bottom=293-98*ease(.18,.39)+87*ease(.72,.9)
  const y=bottom-115-25*(1-ease(0,.09)+ease(.96,1))
  const open=13*(1-ease(.09,.18)+ease(.9,.96))
  const dx=x-79,dy=y-225,angle=Math.atan2(dy,dx),delta=Math.acos(Math.hypot(dx,dy)/340)
  const a=angle-delta,b=angle+delta
  pos(nodes.link1,79,225,a*180/Math.PI)
  pos(nodes.link2,79+170*Math.cos(a),225+170*Math.sin(a),b*180/Math.PI)
  pos(nodes.hand,x,y);pos(nodes.left,-open,0);pos(nodes.right,open,0);pos(nodes.vessel,x,bottom)
  nodes.shadow.setAttribute('cx',x);nodes.shadow.setAttribute('opacity',.12+.46*(bottom-195)/98)
  nodes.edge.setAttribute('d','M'+x+' '+(bottom-25)+' L360 282')
  nodes.trace.setAttribute('d',Array.from({length:Math.floor(86*t)+1},(_,j)=>(j?'L':'M')+(250+j*2)+' '+(126-20*Math.min(1,Math.max(0,(j-8)/6))*Math.min(1,Math.max(0,(83-j)/5))-32*Math.exp(-(((j-47)/4)**2)))).join(' '))
  const label=[t<.18?'On(cup, table)':t<.9?'Held(cup)':'On(cup, tray)',t<.9?'Cup A → tray':'Cup A on tray',t<44/86?'Below limit':t<51/86?'Limit exceeded':'Peak recorded',['Grasp','Lift','Transfer','Place'][stage]]
  $('.note text').textContent=hero?['Grasp cup','Lift clear','Move to tray','Place cup'][stage]:label[mode]
  $('.pct').textContent=Math.round(100*t)+'%'
  $('input').value=Math.round(1000*t)
  steps.forEach((n,j)=>n.setAttribute('aria-pressed',stage===j))
 }
 function frame(now){
  raf=0;if(!playing||!visible)return
  if(last)t=Math.min(1,t+Math.min(80,now-last)/7800)
  last=now;paint()
  if(t===1){playing=false;sync()}else raf=requestAnimationFrame(frame)
 }
 function sync(){
  last=0
  $('.play').textContent=playing?'Ⅱ Pause':t===1?'↻ Replay':'▶ Play'
  if(visible&&playing&&!raf)raf=requestAnimationFrame(frame)
 }
 function seek(v){t=v;playing=false;paint();sync()}
 $('.play').onclick=()=>{if(t>=1)t=0;playing=!playing;sync()}
 $('input').oninput=e=>seek(+e.target.value/1000)
 steps.forEach((n,i)=>n.onclick=()=>seek([.175,.385,.586,.97][i]))
 new IntersectionObserver(e=>{visible=e[0].isIntersecting;sync()},{threshold:.12}).observe(host)
 reduced.addEventListener('change',()=>{if(reduced.matches)seek(t)})
 return i=>{
  const changed=mode!==i;mode=i
  if(!hero)$('.simhead span').textContent='●  '+modes[i]
  nodes.relations.style.display=i===1?'':'none';nodes.force.style.display=i===2?'':'none'
  nodes.focus.setAttribute('stroke',colors[i]);nodes.note.style.color=colors[i]
  host.style.setProperty('--accent',colors[i])
  if(changed&&t===1&&!reduced.matches){t=0;playing=true}
  paint();sync()
 }
}
const el=id=>document.getElementById(id)
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
async function loadSurvey(){
 const heroDemo=simulator(el('heroDemo'),true),labDemo=simulator(el('labDemo'))
 heroDemo(0)
 const res=await fetch('README.md')
 if(!res.ok)throw Error('README unavailable')
 const [start,arch,criteria,bib]= (await res.text()).replace(/\r/g,'').split(/^## /m)
 const [title,authors,links,question,intro]=start.trim().split('\n\n')
 el('title').textContent=title.replace('# A Survey on ','')
 el('question').textContent=question
 el('names').textContent=authors
 el('intro').textContent=intro
 const families=arch.split(/^### /m).slice(1).map(block=>{
  const [name,ask,body,rows]=block.trim().split('\n\n')
  const fields=Object.fromEntries(rows.split('\n').map(row=>row.split(' | ')))
  return {name,ask,body,...fields,ids:fields.References.split(',').map(Number)}
 })
 const refs=bib.split('\n').filter(x=>/^\d+\. /.test(x)).map(row=>{
  const [_,id,info]=row.match(/^(\d+)\. (.*)/)
  return {id:+id,info,year:info.match(/\b(?:19|20)\d{2}(?=\.)/)?.[0]}
 })
 let limit=10,year=''
 const totals={}
 for(const r of refs)if(r.year)totals[r.year]=(totals[r.year]||0)+1
 for(const [y,n] of Object.entries(totals)){
  const b=document.createElement('button')
  b.innerHTML='<span>'+n+'</span><i style="--h:'+Math.round(80*n/Math.max(...Object.values(totals)))+'px"></i>'+y
  b.dataset.year=y
  b.setAttribute('aria-label',y+' · '+n+' references')
  b.onclick=()=>{year=year===y?'':y;limit=10;show()}
  el('years').appendChild(b)
 }
 function show(){
  const term=el('query').value.trim().toLowerCase()
  const selected=el('scope').value
  for(const button of el('years').children)button.setAttribute('aria-pressed',year===button.dataset.year)
  const matches=refs.filter(r=>(!year||year===r.year)&&(!selected||families[+selected].ids.includes(r.id))&&(!term||(/^\d{1,2}$/.test(term)?String(r.id)===term:r.info.toLowerCase().includes(term))))
  el('count').textContent=matches.length+' of '+refs.length+' references'+(year?' · '+year:'')
  el('results').innerHTML=matches.slice(0,limit).map((r,i)=>'<li style="--delay:'+Math.min(i,6)*24+'ms"><b>['+r.id+']</b><span>'+safe(r.info).replace(/\[(URL|doi)\]\((https:\/\/[^ ]+)\)\.$/,'<a href="$2" target="_blank" rel="noopener">Source ↗</a>')+'</span></li>').join('')||'<li></li><p>No matching studies. Try a surname or clear the filters.</p>'
  el('more').hidden=limit>=matches.length
 }
 function filter(scope='',q=''){year='';el('query').value=q;el('scope').value=scope;limit=10;show()}
 function select(i){
  const f=families[i];labDemo(i)
  Array.from(el('tabs').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  el('detail').innerHTML='<div><small>Key question</small><h3>'+safe(f.ask)+'</h3><p>'+safe(f.body)+'</p><small>Selected studies</small><p>'+safe(f.Studies)+'</p><button class="ref">Explore '+f.ids.length+' sources ↓</button></div><div class="test"><small>What the model predicts</small><p>'+safe(f.Prediction)+'</p><small>How to test it</small><p>'+safe(f.Test)+'</p></div>'
  el('detail').querySelector('button').onclick=()=>{filter(String(i));el('references').scrollIntoView()}
 }
 families.forEach((f,i)=>{
  let b=document.createElement('button')
  b.innerHTML='<span>0'+(i+1)+glyph(i)+'</span>'+safe(f.name)
  b.onclick=()=>select(i)
  el('tabs').appendChild(b)
  el('scope').add(new Option(f.name,String(i)))
 })
 el('checks').innerHTML=criteria.split(/^### /m).slice(1).map((block,i)=>{
  const [name,body]=block.trim().split('\n\n')
  return '<details '+(i===0?'open':'')+'><summary>'+glyph([0,3,1,2,0][i])+safe(name)+'</summary><p>'+safe(body)+'</p></details>'
 }).join('')
 el('query').oninput=el('scope').onchange=()=>{limit=10;show()}
 el('clear').onclick=()=>filter()
 el('more').onclick=()=>{limit+=15;show()}
 select(0);show()
}
loadSurvey().catch(()=>{el('intro').innerHTML='<a href="https://github.com/kauroy1994/nesy-world-models#readme">Open the full survey guide on GitHub ↗</a>'})