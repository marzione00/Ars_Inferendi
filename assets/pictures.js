// Miniature della pagina iniziale. I colori sono quelli dei laboratori.
const G='var(--gold)', C='var(--cyan)',T='var(--ink)';
const path=(d,c=G,w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot=(x,y,r=5,c=C)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--deep)" stroke="${c}" stroke-width="2.5"/>`;
const text=(x,y,s,c=T,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-size="16" font-family="var(--mono)">${s}</text>`;
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const net=(X,ys)=>ys.map((arr,i)=>arr.map(y=>(ys[i+1]||[]).map(b=>path('M'+X[i]+' '+y+' L'+X[i+1]+' '+b,G,1.35)).join('')).join('')).join('')+ys.map((arr,i)=>arr.map(y=>dot(X[i],y,5,i===1?G:C)).join('')).join('');
const ink='#f2bd59',aqua='#5ad1e6';
export function icon(i){
 const drawing=[
  path('M35 10V23H18V34M35 23H52V34M18 34V46H8V57M18 46H28V57M52 34V46H42V57M52 46H62V57')+[[35,10],[18,34],[52,34],[8,58],[28,58],[42,58],[62,58]].map(([x,y],j)=>dot(x,y,4.7,j>2?C:G)).join(''),
  path('M6 57H64M7 56C19 56 24 11 35 11S51 56 63 56',G,2.4)+path('M8 55Q17 54 28 43T45 25Q54 23 62 56',C,2.6)+dot(45,25,4),
  path('M5 22H16V9H30V22H43V9H57V22H65M5 57H16V44H30V57H57V44H65')+path('M8 33L17 36 24 30 33 37 39 29 47 35 54 32 63 34',C),
  path('M8 7V61H65M12 55L60 13')+[[16,44],[26,47],[34,30],[43,19],[53,26],[60,8]].map(([x,y])=>dot(x,y,3.8)).join(''),
  path('M8 20L30 10 54 23 60 49 33 61 11 46ZM8 20L60 49M30 10L33 61M11 46L54 23')+[[8,20],[30,10],[54,23],[60,49],[33,61],[11,46]].map(([x,y])=>dot(x,y,4.5)).join(''),
  net([9,35,61],[[17,51],[9,34,60],[20,48]])
 ][i].replaceAll(G,ink).replaceAll(C,aqua);
 return '<span class="stand"><svg aria-hidden="true" width="70" height="70" viewBox="0 0 70 70">'+drawing+'</svg></span>';
}
export function preview(i){
 const values=['8 scelte','4 scelte','2 scelte','1 chiave'];
 const pics=[
  many(4,j=>many(8>>j,k=>dot(59+j*111+(k-((8>>j)-1)/2)*11,31,3.7,k===0?C:G))+text(59+j*111,72,values[j]))+many(3,j=>path('M'+(111+j*111)+' 29l6 4-6 4',C)),
  text(19,31,'0 1 0 1 0 1 0 1 0 1 0 1',G,'start')+text(432,31,'12 bit',T,'end')+text(19,69,'0 1 0 1 0 0 1',C,'start')+text(432,69,'7 bit',T,'end')+path('M17 45H433','var(--line-2)',1),
  text(18,30,'Inviato',T,'start')+text(18,68,'Ricevuto',T,'start')+many(8,k=>{const x=146+k*38,v='10110100'[k];return text(x,30,v,G)+text(x,68,k===4?'1':v,k===4?'var(--red)':C)+(k===4?path('M'+(x-12)+' 47h24v28h-24z','var(--red)',1.5):'')}),
  path('M22 11V77H206M31 72L203 15',G)+[[45,61],[79,45],[116,51],[138,25],[172,34],[195,9]].map(([x,y])=>dot(x,y,4)).join('')+text(245,35,'2 pacchi',T,'start')+text(245,63,'2 → 3,6 minuti',C,'start'),
  many(11,j=>dot(24+j*18,[42,56,31,39,49,32,55,43,20,37,48][j],4,j<5?G:C))+path('M60 14V74M160 14V74',T,1)+text(241,36,'2 centri',T,'start')+text(241,64,'11 osservazioni',C,'start'),
  net([28,113,196],[[22,66],[12,45,77],[46]])+text(238,35,'P(giorno) = 0,9',T,'start')+text(238,64,'0,15 bit',C,'start')
 ];
 return '<figure class="preview"><svg aria-hidden="true" viewBox="0 0 452 90">'+pics[i]+'</svg></figure>';
}
