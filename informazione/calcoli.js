import {entropy} from '../assets/experiments.js';

export const surprise = p => p === 0 ? Infinity : Math.log2(1 / p);
export function parts(p) {
  return [p, 1-p].map(probability => ({
    probability, cost: surprise(probability),
    contribution: probability === 0 ? 0 : probability * surprise(probability)
  }));
}
export function lookup(secret) {
  let lo=1, hi=8, code='';
  const frames=[{lo, hi, code}];
  while (lo<hi) {
    const mid=(lo+hi-1)/2;
    const right=secret>mid;
    code+=right?'1':'0';
    if (right) lo=mid+1;
    else hi=mid;
    frames.push({lo,hi,mid,right,code});
  }
  return frames;
}

// Una serie riproducibile permette il confronto a parità di estrazioni.
export function draws(seed, n) {
  return Array.from({length:n},()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed / 2**32;
  });
}
export function diary(samples, p) {
  const sums=[0], rain=[0], news=[];
  const two=parts(p);
  for (const u of samples) {
    const wet=u<p;
    const cost=two[wet?0:1].cost;
    news.push({wet,cost,u});
    sums.push(sums.at(-1)+cost);
    rain.push(rain.at(-1)+Number(wet));
  }
  return {sums, rain, news, h:entropy(p)};
}
export function month(wet) {
  const raw='0'.repeat(11)+(wet?'1':'0')+'0'.repeat(18);
  return {raw,code:wet?'1'+raw:'0'};
}

// Il diario di addestramento contiene esattamente un giorno di pioggia su quattro.
export const rate=.25;
export const logit=q=>Math.log(q/(1-q));
export function model(w) {
  const q=1/(1+Math.exp(-w));
  const loss=rate*surprise(q)+(1-rate)*surprise(1-q);
  const grad=(q-rate)/Math.LN2;
  return {q,loss,extra:Math.max(0,loss-entropy(rate)),grad,next:w-grad};
}
