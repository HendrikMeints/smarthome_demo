const rooms=[
 {name:'Wohnzimmer',temp:'22.0°',meta:['💡 3 an','▤ 80 %','♪ Sonos'],img:'url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80)'},
 {name:'Küche',temp:'21.5°',meta:['💡 2 an','▯ Fenster offen'],img:'url(https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80)'},
 {name:'Schlafzimmer',temp:'20.0°',meta:['💡 1 an','▤ Geschlossen'],img:'url(https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80)'},
 {name:'Badezimmer',temp:'23.0°',meta:['♨ 23.0°'],img:'url(https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80)'},
 {name:'Kinderzimmer',temp:'21.0°',meta:['💡 Aus','▤ Geschlossen'],img:'url(https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80)'},
 {name:'Büro',temp:'21.5°',meta:['💡 1 an','❄ Klima'],img:'url(https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80)'}
];
const quick=['Terrassenlicht','Stehlampe','Heizung Wohnzimmer','Klimaanlage Büro','Bewässerung Garten'];
const roomGrid=document.getElementById('roomGrid');
rooms.forEach(r=>{const el=document.createElement('div');el.className='card';el.style.setProperty('--img',r.img);el.innerHTML=`<div class="card-content"><h3>${r.name}<span style="float:right">${r.temp}</span></h3><div class="badges">${r.meta.map(m=>`<span>${m}</span>`).join('')}</div></div>`;el.onclick=()=>showView('rooms');roomGrid.appendChild(el)});
const quickGrid=document.getElementById('quickGrid');
quick.forEach((q,i)=>{const el=document.createElement('div');el.className='quick-card';el.innerHTML=`<span>${i===3?'❄':'💡'} ${q}<br><small>${i%2?'Aus':'An'}</small></span><button class="toggle ${i%2?'':'on'}"></button>`;quickGrid.appendChild(el)});
function showView(id){document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));document.getElementById(id).classList.add('active');document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.view===id));document.getElementById('pageTitle').textContent={dashboard:'Guten Morgen, Zuhause ☀',rooms:'Wohnzimmer',scenes:'Szenen',garage:'Garage',energy:'Energie',settings:'Einstellungen'}[id]||'myHome';window.scrollTo(0,0)}
document.querySelectorAll('[data-view]').forEach(btn=>btn.addEventListener('click',()=>showView(btn.dataset.view)));
document.body.addEventListener('click',e=>{if(e.target.classList.contains('toggle')){e.target.classList.toggle('on');toast(e.target.classList.contains('on')?'Eingeschaltet':'Ausgeschaltet')} if(e.target.classList.contains('hotspot')) toast('Demo-Hotspot ausgewählt')});
document.querySelectorAll('.scene-card,.big-scene').forEach(el=>el.addEventListener('click',()=>toast('Szene aktiviert: '+(el.innerText.split('\n')[0]))));
document.getElementById('playBtn').onclick=()=>toast('Sonos Wiedergabe pausiert');
document.querySelector('.temp-minus').onclick=()=>changeTemp(-.5);document.querySelector('.temp-plus').onclick=()=>changeTemp(.5);
function changeTemp(d){const t=document.getElementById('temp');t.textContent=(parseFloat(t.textContent)+d).toFixed(1);toast('Temperatur geändert')}
document.getElementById('garageBtn').onclick=()=>{const b=document.getElementById('garageBtn');b.textContent=b.textContent.includes('öffnen')?'Tor schließen':'Tor öffnen';document.querySelector('.status-green').textContent=b.textContent.includes('öffnen')?'Geschlossen':'Geöffnet';toast('Garagentor simuliert')};
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{})}
