const data={
glass:{number:"SECRET 01 — FROSTED GLASS",title:'The bar is <em>glass.</em>',desc:"Blur the content behind a translucent bar, while keeping its labels crisp.",hint:"Toggle the secret to compare flat navigation with frosted glass.",rule:"30 px blur behind · labels stay clean",summary:"A translucent bar blurs what sits behind it, not the labels on top."},
corners:{number:"SECRET 02 — CONCENTRIC CORNERS",title:'Corners <em>nest.</em>',desc:"The inner card radius follows the outer card radius minus its padding.",hint:"Switch the secret off to see how equal radii make nested corners bulge.",rule:"36 − 12 = 24 · outer minus padding",summary:"Use nested radii: outer 36px, inner 24px when the inset is 12px."},
centre:{number:"SECRET 03 — OPTICAL CENTRE",title:'Centred <em>by eye.</em>',desc:"A play triangle is mathematically centred, then nudged to look visually centred.",hint:"The play glyph shifts +11px to compensate for its visual weight.",rule:"+11 px · nudged onto its visual centre",summary:"Optical alignment can differ from geometric alignment; nudge the play symbol +11px."},
type:{number:"SECRET 04 — TIGHT BIG TYPE",title:'Big type, <em>tight.</em>',desc:"Large numerals need tighter tracking so the time reads as one coherent shape.",hint:"Compare normal spacing with −6px tracking on the large 9:41 time.",rule:"Tracking −6 px · the time reads as one shape",summary:"Large display numerals use tighter letter spacing; this demo uses −6px."},
icons:{number:"SECRET 05 — MATCHED ICONS",title:'Icons match <em>text.</em>',desc:"Icon stroke weight should visually match the weight of nearby text.",hint:"The on state uses 2.4px icon strokes beside 600-weight labels.",rule:"2.4 px stroke · matches text weight 600",summary:"Match icon stroke thickness to the visual weight of adjacent labels."},
island:{number:"SECRET 06 — THE ISLAND",title:'It grows, <em>not pops.</em>',desc:"A compact pill expands into a larger activity surface, keeping one continuous shape.",hint:"Tap Replay expansion to watch the timer activity grow out of the pill.",rule:"1 shape · stretches, then settles",summary:"The Dynamic Island expands from one pill shape instead of appearing as a separate popup."}
};
const $=id=>document.getElementById(id);
let current="glass",enabled=true;
function render(name){
 current=name;const d=data[name];
 $('secretNumber').textContent=d.number;$('secretTitle').innerHTML=d.title;$('secretDescription').textContent=d.desc;$('instruction').textContent=d.hint;
 document.querySelectorAll('.secret-tab').forEach(b=>b.classList.toggle('active',b.dataset.secret===name));
 document.querySelectorAll('.scene').forEach(s=>s.classList.toggle('active',s.dataset.scene===name));
 enabled=true;applyState();
}
function applyState(){
 const scene=document.querySelector(`[data-scene="${current}"]`);
 scene.classList.toggle('good',enabled);scene.classList.toggle('bad',!enabled);
 if(current==="glass")scene.classList.toggle('glass-on',enabled);
 if(current==="island")scene.classList.toggle('expanded',enabled);
 $('secretToggle').classList.toggle('on',enabled);$('secretToggle').setAttribute('aria-pressed',String(enabled));$('toggleText').textContent=enabled?'SECRET ON':'SECRET OFF';
 if(current==="glass")$('glassBar').classList.toggle('glass-on',enabled);
 if(current==="corners"){$('cornerLabel').textContent=enabled?'✓ INNER 24 PX':'✕ SAME RADIUS';$('cornerMath').innerHTML=enabled?'36 − 12 = 24 <span>outer minus padding</span>':'36 = 36 <span>same radius, corners bulge</span>'}
 if(current==="centre")$('centreLabel').innerHTML=enabled?'+11 px <span>nudged onto its visual centre</span>':'0 px <span>maths-centred, it leans left</span>';
 if(current==="type")$('typeLabel').innerHTML=enabled?'−6 px <span>the time reads as one shape</span>':'0 px <span>default tracking looks loose</span>';
 if(current==="icons")$('iconLabel').innerHTML=enabled?'2.4 px <span>stroke matches weight 600</span>':'1 px <span>thin icons next to bold text</span>';
 if(current==="island")$('islandLabel').innerHTML=enabled?'1 shape <span>stretches, then settles</span>':'Separate box <span>pops over the screen</span>';
}
document.querySelectorAll('.secret-tab').forEach(b=>b.addEventListener('click',()=>render(b.dataset.secret)));
$('secretToggle').addEventListener('click',()=>{enabled=!enabled;applyState()});
const grid=$('appGrid');
for(let i=0;i<16;i++){const tile=document.createElement('div');tile.className='app-icon-tile';grid.appendChild(tile)}
let seconds=57;
function replayIsland(){
 const scene=document.querySelector('[data-scene="island"]');scene.classList.remove('expanded');void scene.offsetWidth;
 scene.classList.add('expanded');enabled=true;applyState();
 seconds=57;$('timerValue').textContent='4:57';
}
$('replayIsland').addEventListener('click',replayIsland);
render("glass");
