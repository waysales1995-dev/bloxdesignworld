export type ToolId='rebirth'|'hatch'|'pass';
export type CalculatorState={tool:ToolId;income?:number;cost?:number;multiplier?:number;chance?:number;rolls?:number;pity?:number;reward?:number;rollCost?:number;robux?:number;saved?:number;session?:number};
export type FilterState={category?:string;query?:string};
const toolIds:ToolId[]=['rebirth','hatch','pass'];
const numberLimits:Record<string,[number,number]>={income:[0.0001,1e12],cost:[0.0001,1e15],multiplier:[1.0001,1e6],chance:[0.0001,100],rolls:[1,100000],pity:[0,100000],reward:[0,1e15],rollCost:[0,1e15],robux:[0.0001,1e9],saved:[0,1e9],session:[0.01,1e6]};
export function validateCalculatorState(value:unknown):CalculatorState|null {
 if(!value||typeof value!=='object')return null;const raw=value as Record<string,unknown>;if(typeof raw.tool!=='string'||!toolIds.includes(raw.tool as ToolId))return null;
 const out:Record<string,string|number>={tool:raw.tool};for(const [key,limits] of Object.entries(numberLimits)){const v=raw[key];if(v===undefined||v==='')continue;const n=typeof v==='number'?v:Number(v);if(!Number.isFinite(n)||n<limits[0]||n>limits[1])return null;out[key]=n;}return out as CalculatorState;
}
export function encodeCalculatorState(value:CalculatorState):string {const valid=validateCalculatorState(value);if(!valid)throw new Error('Invalid calculator state.');const params=new URLSearchParams();for(const [key,val] of Object.entries(valid))params.set(key,String(val));return params.toString();}
export function decodeCalculatorState(search:string):CalculatorState|null {const params=new URLSearchParams(search.startsWith('?')?search.slice(1):search);const raw:Record<string,unknown>={};params.forEach((val,key)=>{raw[key]=val;});return validateCalculatorState(raw);}
export function validateFilterState(value:unknown):FilterState|null {if(!value||typeof value!=='object')return null;const raw=value as Record<string,unknown>;const out:FilterState={};if(raw.category!==undefined){if(typeof raw.category!=='string'||!['All','Simulator','Tycoon','Prototype','Archive'].includes(raw.category))return null;out.category=raw.category;}if(raw.query!==undefined){if(typeof raw.query!=='string'||raw.query.length>80)return null;out.query=raw.query;}return out;}
export function encodeFilterState(value:FilterState):string {const valid=validateFilterState(value);if(!valid)throw new Error('Invalid filter state.');const p=new URLSearchParams();if(valid.category&&valid.category!=='All')p.set('category',valid.category);if(valid.query)p.set('q',valid.query);return p.toString();}
export function decodeFilterState(search:string):FilterState|null {const p=new URLSearchParams(search.startsWith('?')?search.slice(1):search);return validateFilterState({category:p.get('category')||undefined,query:p.get('q')||undefined});}
