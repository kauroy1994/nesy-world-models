const el=id=>document.getElementById(id)
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
async function loadSurvey(){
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
  return {id:+id,info}
 })
 let limit=10
 function show(){
  const term=el('query').value.trim().toLowerCase()
  const selected=el('scope').value
  const matches=refs.filter(r=>(!selected||families[+selected].ids.includes(r.id))&&(!term||String(r.id)===term||r.info.toLowerCase().includes(term)))
  el('count').textContent=matches.length+' of '+refs.length+' references'
  el('results').innerHTML=matches.slice(0,limit).map(r=>'<li><b>['+r.id+']</b><span>'+safe(r.info).replace(/\[(URL|doi)\]\((https:\/\/[^ ]+)\)\.$/,'<a href="$2" target="_blank" rel="noopener">Source ↗</a>')+'</span></li>').join('')||'<li></li><p>No matching studies. Try a surname or clear the filters.</p>'
  el('more').hidden=limit>=matches.length
 }
 function filter(scope='',q=''){el('query').value=q;el('scope').value=scope;limit=10;show()}
 function select(i){
  const f=families[i]
  Array.from(el('tabs').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  el('detail').innerHTML='<div><small>Key question</small><h3>'+safe(f.ask)+'</h3><p>'+safe(f.body)+'</p><small>Selected studies</small><p>'+safe(f.Studies)+'</p><button class="ref">Explore '+f.ids.length+' sources ↓</button></div><div class="test"><small>What the model predicts</small><p>'+safe(f.Prediction)+'</p><small>How to test it</small><p>'+safe(f.Test)+'</p></div>'
  el('detail').querySelector('button').onclick=()=>{filter(String(i));el('references').scrollIntoView()}
 }
 families.forEach((f,i)=>{
  let b=document.createElement('button')
  b.innerHTML='<span>0'+(i+1)+'</span>'+safe(f.name)
  b.onclick=()=>select(i)
  el('tabs').appendChild(b)
  el('scope').add(new Option(f.name,String(i)))
 })
 el('checks').innerHTML=criteria.split(/^### /m).slice(1).map((block,i)=>{
  const [name,body]=block.trim().split('\n\n')
  return '<details '+(i===0?'open':'')+'><summary>'+safe(name)+'</summary><p>'+safe(body)+'</p></details>'
 }).join('')
 el('query').oninput=el('scope').onchange=()=>{limit=10;show()}
 el('clear').onclick=()=>filter()
 el('more').onclick=()=>{limit+=15;show()}
 select(0);show()
}
loadSurvey().catch(()=>{el('intro').innerHTML='<a href="https://github.com/kauroy1994/nesy-world-models#readme">Open the full survey guide on GitHub ↗</a>'})