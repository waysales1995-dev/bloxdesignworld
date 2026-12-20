import { NextRequest, NextResponse } from 'next/server';
import { parseNewsletterInput } from '@/lib/newsletter/schema';
export const runtime='nodejs';
export async function POST(request:NextRequest){
 let body:unknown;try{body=await request.json();}catch{return NextResponse.json({error:'That submission could not be read. Check the form and try again.'},{status:400});}
 const parsed=parseNewsletterInput(body);if(!parsed.ok)return NextResponse.json({error:parsed.error},{status:400});
 const endpoint=process.env.NEWSLETTER_WEBHOOK_URL;
 if(!endpoint)return NextResponse.json({error:'The newsletter list is not connected yet. Please try again later.'},{status:503});
 try{const upstream=await fetch(endpoint,{method:'POST',headers:{'content-type':'application/json',...(process.env.NEWSLETTER_WEBHOOK_SECRET?{authorization:`Bearer ${process.env.NEWSLETTER_WEBHOOK_SECRET}`}:{})},body:JSON.stringify({email:parsed.value.email,topics:parsed.value.topics,source:'bloxdesignworld.com'}),signal:AbortSignal.timeout(10000)});if(!upstream.ok)return NextResponse.json({error:'The list could not accept this signup just now. Try again later.'},{status:502});return NextResponse.json({ok:true},{status:201});}
 catch{return NextResponse.json({error:'The list could not be reached just now. Try again later.'},{status:502});}
}
