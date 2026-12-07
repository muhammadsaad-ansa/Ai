const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization"
};
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json",...corsHeaders}})}
function authorized(req,env){return req.headers.get("Authorization")==="Bearer "+env.ACCESS_KEY}
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(request.method==="OPTIONS")return new Response(null,{headers:corsHeaders});
  if(url.pathname==="/api/health")return json({name:"NISA AI Cloud",model:env.MODEL||"Cloudflare Workers AI"});
  if(!authorized(request,env))return json({error:"Kunci akses salah. Atur ACCESS_KEY di Worker."},401);
  if(url.pathname==="/api/chat"&&request.method==="POST"){
   try{
    const b=await request.json();
    const message=String(b.message||"").slice(0,5000);
    if(!message)return json({error:"Pesan kosong."},400);
    const system=`Kamu adalah NISA AI Administrator, asisten untuk pemilik website. Website terdaftar (informasi saja): ${String(b.sites||"").slice(0,3000)}. Skill/instruksi pengguna: ${String(b.skills||"").slice(0,5000)}. Bantu analisis dan berikan langkah yang aman. Kamu belum memiliki akses langsung untuk mengubah website, jangan pernah mengaku sudah mengubahnya. Jangan meminta kata sandi, token rahasia, atau data pembayaran. Untuk perubahan website, berikan kode atau instruksi dan minta pengguna menerapkannya melalui sistem resmi.`;
    const result=await env.AI.run(env.MODEL||"@cf/meta/llama-3.1-8b-instruct",{messages:[{role:"system",content:system},{role:"user",content:message}],max_tokens:900});
    const answer=result.response||result.result?.response||JSON.stringify(result);
    return json({answer});
   }catch(e){return json({error:"AI gagal memproses: "+e.message},502)}
  }
  return json({error:"Endpoint tidak ditemukan."},404);
 }
};