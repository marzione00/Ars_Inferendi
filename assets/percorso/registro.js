export const settings={},traces={},lessons={};
export function lab(id,name,control,run,intro,task,formula,math,question,options,why){
  settings[id]=control;
  traces[id]=run;
  const answers=options.split('|'),correct=answers.findIndex(s=>s.startsWith('*'));
  const ch=8+Math.floor(Object.keys(lessons).length/6);
  lessons[id]={name,intro,question:task.split('?')[0]+'?',try:task.slice(task.indexOf('?')+1).trim(),formula,math,
    bridge:why,refs:'Letture del capitolo '+String(ch).padStart(2,'0'),quiz:[question,answers.map(s=>s.replace(/^\*/,'')),correct,why]};
}
