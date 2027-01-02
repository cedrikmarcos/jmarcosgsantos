export const LIMIT = 10800;
const capFor = d => d===25 || d===26 ? 10 : 20;
const clamp = (x,max) => Math.max(0,Math.min(max,Number.isFinite(x)?Math.floor(x):0));
export function cleanDays(input){
  return Array.from({length:30},(_,i)=>{
    const day=i+1, x=Array.isArray(input)?input.find(v=>v?.day===day):null, cap=capFor(day);
    const answered=clamp(x?.answered,cap), graded=clamp(x?.graded,answered);
    return {day,answered,graded,correct:clamp(x?.correct,graded),complete:x?.complete===true,seconds:clamp(x?.seconds,LIMIT)};
  });
}
export function mergeDays(older,newer){
  const previous=cleanDays(older),current=cleanDays(newer);
  return previous.map((a,i)=>{
    const b=current[i], chosen=b.graded>=a.graded?b:a;
    return {day:a.day,answered:Math.max(a.answered,b.answered),graded:chosen.graded,correct:chosen.correct,complete:a.complete||b.complete,seconds:Math.max(a.seconds,b.seconds)};
  });
}
export function totals(days){
  return cleanDays(days).reduce((a,d)=>({days:a.days+Number(d.complete),answered:a.answered+d.answered,graded:a.graded+d.graded,correct:a.correct+d.correct,seconds:a.seconds+d.seconds}),{days:0,answered:0,graded:0,correct:0,seconds:0});
}
export function percent(correct,graded){return graded?Math.round(correct/graded*100)+'%':'—'}
// Compact, fixed-size storage: no arbitrary text or nested answer records.
export function encodeDays(input){
 const days=cleanDays(input);
 return {answered:days.map(d=>d.answered),graded:days.map(d=>d.graded),correct:days.map(d=>d.correct),complete:days.map(d=>d.complete),minutes:days.map(d=>Math.floor(d.seconds/60))};
}
export function decodeDays(value){
 if(Array.isArray(value))return cleanDays(value);
 return cleanDays(Array.from({length:30},(_,i)=>({day:i+1,answered:value?.answered?.[i],graded:value?.graded?.[i],correct:value?.correct?.[i],complete:value?.complete?.[i],seconds:Number.isFinite(value?.minutes?.[i])?value.minutes[i]*60:0})));
}
