export type RebirthPaybackInput = { incomePerSecond:number; rebirthCost:number; multiplierGain:number };
export type RebirthPaybackResult = { timeToAffordSeconds:number; boostedCostSeconds:number; breakEvenSeconds:number; breakEvenLabel:string };
const finitePositive=(n:number)=>Number.isFinite(n)&&n>0;
export function calculateRebirthPayback(input:RebirthPaybackInput):RebirthPaybackResult {
  const {incomePerSecond,rebirthCost,multiplierGain}=input;
  if(!finitePositive(incomePerSecond)||!finitePositive(rebirthCost)||!finitePositive(multiplierGain)||multiplierGain<=1) throw new Error('Enter positive values; the rebirth multiplier must be greater than 1×.');
  const timeToAffordSeconds=rebirthCost/incomePerSecond;
  const boostedCostSeconds=rebirthCost/(incomePerSecond*multiplierGain);
  // After spending the rebirth cost, this is the time for faster income to catch the
  // player who kept earning at the old rate: cost / (new income - old income).
  const breakEvenSeconds=rebirthCost/(incomePerSecond*(multiplierGain-1));
  return {timeToAffordSeconds,boostedCostSeconds,breakEvenSeconds,breakEvenLabel:formatDuration(breakEvenSeconds)};
}
export function formatDuration(seconds:number):string { if(!Number.isFinite(seconds)||seconds<0)return '—'; if(seconds<60)return `${Math.ceil(seconds)} sec`; const mins=Math.ceil(seconds/60); if(mins<60)return `${mins} min`; const hours=Math.floor(mins/60); return `${hours} hr ${mins%60} min`; }
