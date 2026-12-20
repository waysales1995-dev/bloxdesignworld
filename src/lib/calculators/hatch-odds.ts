export type HatchOddsInput={dropChancePercent:number;rolls:number;pityAt?:number};
export type HatchOddsResult={atLeastOnePercent:number;expectedRolls:number;rollsToEstimate:number;pityGuaranteePercent:number};
const clamp=(x:number,min:number,max:number)=>Math.min(max,Math.max(min,x));
export function calculateHatchOdds(input:HatchOddsInput):HatchOddsResult {
 const p=input.dropChancePercent/100, rolls=Math.floor(input.rolls), pity=input.pityAt?Math.floor(input.pityAt):0;
 if(!Number.isFinite(p)||p<=0||p>1)throw new Error('Drop chance must be above 0% and no more than 100%.');
 if(!Number.isFinite(rolls)||rolls<1||rolls>100000)throw new Error('Roll count must be between 1 and 100,000.');
 if(!Number.isFinite(pity)||pity<0||pity>100000)throw new Error('Pity threshold must be between 0 and 100,000.');
 const q=1-p;const noPity=1-Math.pow(q,rolls);let expectedRolls:number, pityGuaranteePercent:number;
 if(!pity){expectedRolls=1/p;pityGuaranteePercent=noPity;}
 else {const cap=Math.max(1,pity);expectedRolls=(1-Math.pow(q,cap))/p;pityGuaranteePercent=rolls>=cap?100:(1-Math.pow(q,Math.min(cap,rolls)))*100;}
 return {atLeastOnePercent:clamp(noPity*100,0,100),expectedRolls,rollsToEstimate:rolls,pityGuaranteePercent:clamp(pityGuaranteePercent,0,100)};
}
export function expectedDropValue(input:{dropChancePercent:number;rewardValue:number;rollCost:number}):number {const p=input.dropChancePercent/100;if(!Number.isFinite(p)||p<=0||p>1||!Number.isFinite(input.rewardValue)||input.rewardValue<0||!Number.isFinite(input.rollCost)||input.rollCost<0)throw new Error('Enter valid non-negative reward and roll values, and a drop chance above 0%.');return p*input.rewardValue-input.rollCost;}
