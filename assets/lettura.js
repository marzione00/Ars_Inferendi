const $=(s,node=document)=>node.querySelector(s);
const all=(s,node=document)=>Array.from(node.querySelectorAll(s));
const set=(s,v)=>{$(s).textContent=v};

export function reader(stop,terms=[],hints=[]){
const root=document.documentElement;
const mobile=matchMedia('(max-width: 860px)');

function theme(){
  const light=root.dataset.theme==='chiaro';
  set('#theme',light?'Tema scuro':'Tema chiaro');
  $('meta[name=theme-color]').content=light?'#f4efe2':'#0c0b09';
}
$('#theme').onclick=()=>{
  root.dataset.theme=root.dataset.theme==='chiaro'?'scuro':'chiaro';
  try{localStorage.setItem('lab-tema',root.dataset.theme)}catch{}
  theme();
};
theme();
const nav=all('.index a');
const sections=all('article section');
function follow(){
  const current=sections.filter(s=>s.getBoundingClientRect().top<=100).at(-1)||sections[0];
  const end=scrollY+innerHeight>=root.scrollHeight-3;
  const anchor=end?sections.at(-1):current;
  for(const a of nav){
    if (a.hash==='#'+anchor.id) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
  $('#avance').style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,root.scrollHeight-innerHeight))+')';
}
function index(){ $('.index').open=!mobile.matches }
index(); mobile.addEventListener('change',index);
for(const a of nav)a.addEventListener('click',()=>{if(mobile.matches)$('.index').open=false});
window.addEventListener('scroll',follow,{passive:true});
window.addEventListener('resize',follow);
const depth=$('#depth');
function adjust(){
  const current=sections.filter(s=>s.getBoundingClientRect().top<=100).at(-1);
  const old=current?.getBoundingClientRect().top;
  for (const box of all('[data-depth]')) box.open=+box.dataset.depth<=+depth.value;
  set('#depth-note',['','Racconto ed esempi. Puoi aprire le formule quando vuoi.','Il racconto include i calcoli e le formule.','Tutti i calcoli e le dimostrazioni sono aperti.'][+depth.value]);
  if(current)window.scrollBy(0,current.getBoundingClientRect().top-old);
  follow();
}
depth.onchange=adjust;
adjust();
$('#print').onclick=()=>window.print();
let closed=[];
window.addEventListener('beforeprint',()=>{
  stop();
  closed=all('article details:not([open])');
  for(const el of closed)el.open=true;
});
window.addEventListener('afterprint',()=>{for(const el of closed)el.open=false;closed=[]});
for (const b of all('[data-term]')){
  function explain(){
    const area=b.closest('.formula-box');
    for(const t of all('button',area)) t.setAttribute('aria-pressed',String(t===b));
    $('.gloss',area).textContent=terms[b.dataset.term]??b.dataset.term;
  }
  b.onclick=explain;b.onfocus=explain;b.onmouseenter=explain;
}
const quizzes=all('.quiz');
const solved=new Set();
for (const [index,quiz] of quizzes.entries()){
  for(const answer of all('button',quiz)){
    answer.onclick=()=>{
      const right=answer.hasAttribute('data-ok');
      for(const b of all('button',quiz))delete b.dataset.result;
      answer.dataset.result=right?'right':'wrong';
      if(right)solved.add(quiz);
      $('.feedback',quiz).textContent=right?'Esatto. Ecco il ragionamento.':'Riprova. '+(hints[index]??quiz.dataset.hint);
      $('details',quiz).open=right;
      set('#score',solved.size+' di '+quizzes.length+' risolti');
    };
  }
}
$('#retry').onclick=()=>{
  solved.clear();
  for(const quiz of quizzes){
    for(const b of all('button',quiz))delete b.dataset.result;
    $('.feedback',quiz).textContent='';
    $('details',quiz).open=false;
  }
  set('#score','0 di '+quizzes.length+' risolti');
  $('#verifica').scrollIntoView();
  $('.quiz button').focus({preventScroll:true});
};
root.classList.add('ready');
follow();
}
