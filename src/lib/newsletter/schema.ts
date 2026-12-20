export const NEWSLETTER_TOPICS=['Economy tuning','Tycoon layout','Simulator loops'] as const;
export type NewsletterInput={email:string;topics:string[];honey?:string};
export type ParseResult={ok:true;value:NewsletterInput}|{ok:false;error:string};
export function parseNewsletterInput(raw:unknown):ParseResult {
 if(!raw||typeof raw!=='object')return {ok:false,error:'Enter a valid email address.'};const data=raw as Record<string,unknown>;
 if(typeof data.honey==='string'&&data.honey.trim())return {ok:false,error:'Submission rejected.'};
 if(typeof data.email!=='string')return {ok:false,error:'Enter a valid email address.'};const email=data.email.trim().toLowerCase();
 if(email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return {ok:false,error:'Enter a valid email address.'};
 const topics=Array.isArray(data.topics)?data.topics.filter((item):item is string=>typeof item==='string'&&NEWSLETTER_TOPICS.includes(item as typeof NEWSLETTER_TOPICS[number])).slice(0,NEWSLETTER_TOPICS.length):[];
 return {ok:true,value:{email,topics,honey:''}};
}
