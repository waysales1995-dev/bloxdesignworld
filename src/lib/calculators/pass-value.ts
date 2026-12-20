export type PassValueInput={robuxCost:number;progressionSecondsSaved:number;sessionMinutes:number};
export type PassValueResult={savedMinutes:number;savedSessions:number;minutesPer100Robux:number;robuxPerHourSaved:number};
export function calculatePassValue(input:PassValueInput):PassValueResult {
 const {robuxCost,progressionSecondsSaved,sessionMinutes}=input;
 if(!Number.isFinite(robuxCost)||robuxCost<=0||!Number.isFinite(progressionSecondsSaved)||progressionSecondsSaved<0||!Number.isFinite(sessionMinutes)||sessionMinutes<=0)throw new Error('Robux and session length must be positive; time saved cannot be negative.');
 const savedMinutes=progressionSecondsSaved/60;
 return {savedMinutes,savedSessions:savedMinutes/sessionMinutes,minutesPer100Robux:savedMinutes/robuxCost*100,robuxPerHourSaved:savedMinutes>0?robuxCost/(savedMinutes/60):Infinity};
}
