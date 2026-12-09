let data,cat='All Locations';
const $=id=>document.getElementById(id),G='https://www.google.com/maps';
const query=l=>encodeURIComponent(l.name+' Emerson University Multan');
const find=id=>data.locations.find(x=>x.id==id);
const rows=l=>l.details.map(([k,v])=>`<div class="row"><b>${k}:</b> ${v}</div>`).join('');
function show(id){$('to').value=id;route();location.hash='#route';}
function route(){const a=find($('from').value),b=find($('to').value);
 if(!b){$('result').textContent='Select a destination.';return;}
 $('gmap').src=`${G}?q=${query(b)}&output=embed`;
 let head=a&&a.id!==b.id?`<b>${a.name} → ${b.name}</b><hr>`:'';
 let btns=`<a class="btn gold" target="_blank" rel="noopener" href="${G}/search/?api=1&query=${query(b)}">Open in Google Maps</a>`;
 if(a&&a.id!==b.id)btns=`<a class="btn gold" target="_blank" rel="noopener" href="${G}/dir/?api=1&origin=${query(a)}&destination=${query(b)}&travelmode=walking">Get Directions</a> `+btns;
 $('result').innerHTML=`${head}<b>${b.name}</b><br><small>${b.category}</small>${rows(b)}<img src="${b.image}" alt="${b.name}"><div class="btns">${btns}</div>`;}
function cards(){const s=$('q').value.toLowerCase(),r=data.locations.filter(l=>(cat==='All Locations'||l.category===cat)&&JSON.stringify(l).toLowerCase().includes(s));
 $('cards').innerHTML=r.map(l=>`<div class="loc" onclick="show(${l.id})"><img src="${l.image}" alt="${l.name}" loading="lazy"><div><span class="tag">${l.category}</span><h3>${l.name}</h3><p>${l.description}</p>${rows(l)}<a class="gl" target="_blank" rel="noopener" onclick="event.stopPropagation()" href="${G}/search/?api=1&query=${query(l)}">Open in Google Maps ↗</a></div></div>`).join('')||'<p>No locations found.</p>';}
fetch('campus-data.json').then(r=>r.json()).then(d=>{data=d;const L=d.locations,cats=['All Locations',...new Set(L.map(l=>l.category))];
 $('stats').innerHTML=[[L.length,'Campus Locations'],[L.filter(l=>l.category==='Academic Departments').length,'Departments'],[L.filter(l=>l.category==='Student Facilities').length,'Student Facilities'],[L.reduce((s,l)=>s+(l.total_rooms||0),0),'Department Rooms']].map(x=>`<div class="stat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');
 const o='<option value="">Select location</option>'+L.map(l=>`<option value="${l.id}">${l.name}</option>`).join('');$('from').innerHTML=o;$('to').innerHTML=o;
 $('chips').innerHTML=cats.map(c=>`<span class="chip${c===cat?' on':''}">${c}</span>`).join('');
 $('chips').onclick=e=>{if(e.target.className.includes('chip')){cat=e.target.textContent;[...$('chips').children].forEach(c=>c.classList.toggle('on',c.textContent===cat));cards();}};
 $('q').oninput=cards;$('go').onclick=route;
 $('reset').onclick=()=>{$('from').value=$('to').value='';$('gmap').src=`${G}?q=Emerson+University+Multan&output=embed`;$('result').textContent='Select two locations to begin.';};cards();
}).catch(()=>{$('cards').innerHTML='<p>Could not load campus-data.json. Open the site through GitHub Pages or a local web server.</p>';});
