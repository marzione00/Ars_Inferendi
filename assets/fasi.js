import {symbol} from './pictures.js';

// Ogni tappa porta al primo fotogramma dell'operazione indicata.
// Gli indici negativi si contano dalla fine della traccia effettiva.
const groups={
 bit:'0 drawers Otto|1 choice Quattro|2 choice Due|3 lens Chiave',
 entropia:'0 coins Lancio|1 readout Sorpresa|2 bars Entropia',
 bayes:'0 stack Produzione|1 lens Rotti|2 bars Quote',
 compressione:'0 signal Bit 1|3 tokens Bit 4|7 tokens Bit 8|11 chip Bit 12',
 canale:'0 stack Copie|1 signal Canale|2 choice Voto',
 mutua:'0 gate Motore|1 senses Spia|2 bars Riduzione',
 regressione:'0 parcel Ordine 1|6 parcel Ordine 2|12 parcel Ordine 3|18 parcel Ordine 4',
 classificazione:'0 coins Inizio|1 chip Passo 1|5 chip Passo 5|9 bars Passo 9',
 alberi:'0 table Frutti|1 choice Soglia|2 bars Guadagno',
 gruppi:'0 table Centri|1 cable Case|2 flow Media|-1 lens Stabilità',
 grafi:'0 senses Meteo|1 signal Segnale|2 chip Somma|3 bars Stima',
 complessita:'0 compare Strategie|1 chip Costo|2 lens Prova',
 rete:'0 senses Luce|1 chip Neuroni|3 bars Perdita|4 flow Ritorno|6 gate Nuovi pesi',
 generazione:'0 table Conteggi|1 choice Estrazione|-1 tokens Ritmo',
 ngrammi:'0 lens Finestra|1 books Archivio|-1 table Ultima riga',
 smoothing:'0 table Conteggi|1 chip Aggiunta|2 bars Quote',
 bpe:'0 tokens Frase|1 chip Fusioni|-1 flow Rilettura',
 matrici:'0 gate Indice|1 table Riga 1|2 table Riga 2|3 table Riga 3',
 duplicati:'0 books Divisione|1 table Conteggi|2 compare Costo',
 perplessita:'0 tokens Inizio|1 books Contesto|4 bars Verbo|5 compare Unità',
 derivata:'0 dial Sinistra|1 dial Destra|2 compare Pendenze',
 xor:'0 gate Caso 1|1 gate Caso 2|2 gate Caso 3|3 gate Caso 4',
 mlp:'0 gate Ingresso|1 table Pesi|2 chip ReLU|3 readout Uscita',
 softmax:'0 table Punteggi|1 chip Esponenziali|2 bars Quote',
 ottimizzatori:'0 table Bersagli|1 flow Gradiente|2 gate Peso',
 vettori:'0 table Inizio|1 chip Passo 1|5 network Passo 5|10 compare Passo 10',
 rnn:'0 tokens Soggetto|1 memory Passaggi|-1 readout Stato finale',
 bptt:'0 memory Inizio|1 flow Ritorno|6 bars Sei passi|7 gate Limite',
 lstm:'0 memory Memoria|1 gate Passaggi|-1 readout Uscita',
 gru:'0 memory Stato|1 gate Passaggi|-1 compare Confronto',
 encoder:'0 tokens Nome|1 memory Colore|2 chip Aggettivo|3 readout Nome',
 additiva:'0 compare Confronto|1 bars Pesi|2 chip Media',
 qkv:'0 tokens Token|1 chip Query|2 drawers Chiave|3 memory Valore|4 compare Punti',
 attenzione:'0 dial Scala|1 gate Maschera|2 chip Media 1|3 chip Media 2',
 causalita:'0 memory Uscita iniziale|1 gate Futuro modificato',
 teste:'0 chip Testa 1|1 chip Testa 2|2 cable Unione|3 bars Test',
 blocco:'0 tokens Token|2 network Teste|3 cable Somma 1|4 chip Rete|6 cable Somma 2',
 famiglie:'0 table Riga 1|1 table Riga 2|2 table Riga 3|3 table Riga 4',
 lessico:'0 tokens Testo|1 drawers Indici|2 readout Lettura',
 bersagli:'0 tokens Inizio|1 flow Colonna 2|-1 table Fine',
 forward:'0 tokens Token|1 chip Blocco 1|2 chip Blocco 2|3 table Norma|4 bars Lessico',
 addestramento:'0 table Inizio|1 chip Passo 1|3 chip Passo 3|5 compare Passo 5',
 campionamento:'0 bars Pesi|1 dial Regola|2 choice Estrazione',
 completa:'0 compare Confronto|1 tokens Generazione|-1 readout Fine',
 dimensioni:'0 table Tabella|1 cable Attenzione|2 network Rete|3 chip Lavoro',
 rope:'0 dial Da 0|1 dial Da 1|2 dial Da 3|3 dial Da 6',
 cache:'0 memory Prefisso|1 tokens Token|2 compare Verifica',
 gqa:'0 chip Query 1|2 chip Query 3|4 chip Query 5|6 chip Query 7',
 esperti:'0 tokens Token 1|2 network Token 3|4 network Token 5|5 readout Token 6',
 quantizzazione:'0 memory Pesi|1 gate Interi|2 flow Ripristino|3 compare Test',
 sft:'0 gate Maschera|1 chip Modello|2 flow Correzioni|-1 bars Esito',
 lora:'0 memory Base|1 chip Riduzione|2 cable Somma',
 rlhf:'0 choice Preferenze|1 bars Ricompensa|2 compare Bilancio',
 dpo:'0 memory Riferimento|1 compare Confronto|2 bars Scelta',
 rag:'0 books Archivio|1 tokens Contesto|2 lens Verifica',
 verifica:'0 readout Testo|1 books Forma|2 compare Orario|3 lens Fonte|4 choice Esito'
};

export function stages(key,length){
 const list=[];
 for(const raw of groups[key].split('|')){
   const [index,icon,...name]=raw.split(' ');
   const pos=+index<0?length+Number(index):Number(index);
   if(pos<0||pos>=length)continue;
   if(list.at(-1)?.pos===pos)list.pop();
   list.push({pos,icon,name:name.join(' ')});
 }
 return list;
}
export function assembly(container,key,jump){
 const nav=document.createElement('div');
 nav.className='assembly';
 nav.setAttribute('role','group');
 nav.setAttribute('aria-label','Vai a una fase dell’esperimento');
 container.append(nav);
 let count=0,steps=[];
 return (frames,pos)=>{
   if(frames.length!==count){
     count=frames.length;
     steps=stages(key,count);
     nav.replaceChildren(...steps.map(({pos:target,name,icon})=>{
       const button=document.createElement('button');
       button.type='button';
       button.innerHTML=symbol(icon)+'<span>'+name+'</span>';
       button.onclick=()=>jump(target);
       return button;
     }));
   }
   const current=steps.findLastIndex(s=>s.pos<=pos);
   steps.forEach(({pos:target,name},i)=>{
     const btn=nav.children[i];
     btn.title='Passo '+(target+1)+' · '+frames[target].name;
     btn.setAttribute('aria-label',name+' · '+btn.title);
     if(i===current)btn.setAttribute('aria-current','step');
     else btn.removeAttribute('aria-current');
     btn.classList.toggle('passed',i<current);
   });
 };
}
