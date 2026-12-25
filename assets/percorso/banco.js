import {vocab,tokens,train,test,valid,V,D,CAP,bits} from './decoder.js';
import {w,choices,at,inspect,rank,methods} from './modello.js';
import {fmt,pct,C,text} from './grafica.js';
import {top} from './gpt.js';

export function banco(root){
  if(!root)return;
  const options=a=>a.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('');
  root.innerHTML=`
    <div class="strip">Scrivi al piccolo GPT <span class="position">18.560 pesi · calcolo locale</span></div>
    <div class="cpu-controls">
      <label for="prefisso">Testo da completare</label>
      <input id="prefisso" maxlength="160" type="text" spellcheck="false" autocomplete="off" value="il cane del vicino">
      <div class="tools cases"><button>Singolare</button><button>Plurale</button><button>Frase lunga</button><button>Solo il cane</button></div>
      <div class="cpu-settings">
        <label>Scelta del prossimo token<select id="rule">${options(methods)}</select></label>
        <label>Estrazione <output id="roll"></output><input type="range" min="0" max="999" value="420" id="draw-token"></label>
      </div>
      <div id="ribbon"></div><p id="avviso"></p>
    </div>
    <div class="board"><svg role="img" aria-label="Probabilità dei cinque candidati principali" viewBox="0 0 520 230"></svg></div>
    <div class="cpu-controls">
      <div class="tools"><button id="append" class="primary">Aggiungi il token</button><button id="undo">Indietro</button><button id="reset-gpt">Ricomincia</button></div>
      <div class="number" role="status" id="chosen"></div>
      <details class="inspect"><summary>Segui il segnale nelle due teste</summary>
        <div class="cpu-settings">
          <label>Blocco<select id="layer">${options(['Primo','Secondo'])}</select></label>
          <label>Testa<select id="head">${options(['Prima','Seconda'])}</select></label>
        </div>
        <p>La query dell’ultima posizione confronta le chiavi disponibili. La barra mostra il peso dopo la softmax. Il contributo alla prima coordinata è il peso moltiplicato per la prima componente di V.</p>
        <div id="attention-table" class="sheet"></div>
      </details>
      <details class="inspect"><summary>Ricostruisci un logit dai 32 pesi</summary>
        <label>Colonna del vocabolario<select id="col"></select></label>
        <p>Somma i prodotti fra le coordinate normalizzate h e i pesi U della colonna scelta. Le somme usano i valori completi.</p>
        <div class="sheet long" tabindex="0" id="weight-table"></div>
        <div class="number" id="formula-logit"></div>
      </details>
      <details class="inspect"><summary>Tutte le 26 probabilità</summary>
        <p>Q è la previsione originale. La colonna «Scelta» applica la regola di campionamento. Le righe sono ordinate per Q decrescente.</p>
        <div id="probs-table" class="sheet long" tabindex="0"></div>
      </details>
      <details class="inspect"><summary>Leggi il corpus completo</summary><div id="docs"></div></details>
    </div>`;
  const $=s=>root.querySelector(s),field=$('#prefisso'),draw=$('#draw-token'),rule=$('#rule'),column=$('#col');
  column.innerHTML='<option value="-1">Token scelto</option>'+options(vocab);
  for(const [name,set] of [['Addestramento',train],['Validazione',valid],['Prova',test]]){
    $('#docs').insertAdjacentHTML('beforeend','<h3>'+name+' · '+set.length+'</h3><ol>'+set.map(a=>'<li>'+a.replace(' .','.')+'</li>').join('')+'</ol>');
  }
  const table=(head,rows)=>'<table><thead><tr>'+head.map(s=>'<th scope="col">'+s+'</th>').join('')+'</tr></thead><tbody>'+rows.map(a=>'<tr><th scope="row">'+a[0]+'</th>'+a.slice(1).map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  let history=[],r;
  function showWeights(){
    const j=+column.value<0?r.id:+column.value;
    let z=0;
    const rows=Array.from(at(r.final),(h,i)=>{
      const u=w.U[i*V+j],v=h*u;z+=v;
      return [i,fmt(h,4),fmt(u,4),fmt(v,4)];
    });
    $('#weight-table').innerHTML=table(['i','hᵢ','Uᵢⱼ','Prodotto'],rows);
    $('#formula-logit').textContent='z('+vocab[j]+') = '+fmt(z,6)+' · exp(z) / '+fmt(Array.from(r.z,x=>Math.exp(x)).reduce((a,b)=>a+b),4)+' = '+pct(r.p[j]);
  }
  function showAtt(){
    const block=r.blocks[+$('#layer').value],h=+$('#head').value;
    const weights=block.att[h].at(-1);
    $('#attention-table').innerHTML=table(['Token','Peso','V₁','Prodotto'],weights.map((p,i)=>{
      const v=block.v[i*D+h*16];
      return [r.labels[i],'<span class="weight" style="--pct:'+p*100+'%">'+pct(p)+'</span>',fmt(v),fmt(p*v,4)];
    }));
  }
  function render(){
    const u=+draw.value/1000;
    r=inspect(field.value,+rule.value,u);
    $('#roll').textContent=fmt(u);
    draw.disabled=+rule.value===0;
    $('#ribbon').replaceChildren(...r.labels.map((s,i)=>{
      const b=document.createElement('span');b.textContent=s+' · '+r.ids[i];return b;
    }));
    const notes=[];
    if(tokens(field.value).length>CAP)notes.push('Contesto troncato alle ultime 16 posizioni. Le posizioni ripartono da zero.');
    if(r.ids.includes(1))notes.push('‹?› indica una parola sconosciuta. Il modello non distingue le parole fuori dal suo lessico.');
    const end=r.labels.at(-1)==='.';
    if(end)notes.push('Fine della frase. Torna indietro o prova un altro inizio.');
    if(!end&&r.id<2)notes.push('È stato scelto un simbolo speciale. Modifica l’estrazione o il contesto.');
    const full=(field.value.trimEnd().length+r.word.length+Number(r.word!=='.'))>field.maxLength;
    if(full)notes.push('Limite di 160 caratteri. Accorcia il testo per continuare.');
    $('#avviso').textContent=notes.join(' ');
    $('.board svg').innerHTML=end?text(260,105,'Frase conclusa',C,25)+text(260,145,'Il punto arresta la generazione.'):top(r.p,5,'Previsione prima della scelta',r.id);
    $('#chosen').textContent=end?'Ultimo token · punto':'«'+r.word+'» · Q = '+pct(r.p[r.id])+' · '+fmt(bits(r.p[r.id]))+' bit · dopo la regola '+pct(r.dist[r.id]);
    $('#append').disabled=end||r.id<2||full;
    $('#undo').disabled=!history.length;
    $('#append').textContent=end?'Fine della frase':'Aggiungi «'+r.word+'»';
    $('#probs-table').innerHTML=table(['Token','Logit','Q','Scelta'],rank(r.p).map(([v,i])=>[vocab[i],fmt(r.z[i]),pct(v),pct(r.dist[i])]));
    showAtt();showWeights();
    for(const d of root.querySelectorAll('.inspect:not(:last-child)'))d.hidden=end;
  }
  function start(s){field.value=s;history=[];render()}
  root.querySelectorAll('.cases button').forEach((b,j)=>b.onclick=()=>start([choices[0],choices[1],choices[4],'il cane'][j]));
  field.oninput=()=>{history=[];render()};
  field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('#append').click()}};
  draw.oninput=rule.onchange=render;
  $('#layer').onchange=$('#head').onchange=showAtt;
  column.onchange=showWeights;
  $('#append').onclick=()=>{history.push(field.value);field.value=(field.value.trimEnd()+(r.word==='.'?'':' ')+r.word).trimStart();render()};
  $('#undo').onclick=()=>{if(history.length){field.value=history.pop();render()}};
  $('#reset-gpt').onclick=()=>{rule.value=0;draw.value=420;column.value=-1;start(choices[0])};
  render();
}
