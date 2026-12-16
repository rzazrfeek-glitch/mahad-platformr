const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};
const json = (data, status=200) => new Response(JSON.stringify(data), {
  status, headers: {"Content-Type":"application/json; charset=utf-8", ...cors}
});
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null,{headers:cors});
    if (url.pathname.startsWith("/api/")) {
      if (url.pathname === "/api/health") return json({ok:true, service:"Mahad Ultra"});
      if (url.pathname === "/api/courses" && request.method === "GET") {
        try {
          const rows = await env.DB.prepare("SELECT id,title,description,duration,level FROM courses WHERE active=1 ORDER BY id DESC").all();
          return json({ok:true,courses:rows.results});
        } catch(e) { return json({ok:false,message:"قاعدة البيانات لم تُجهز بعد."},503); }
      }
      if (url.pathname === "/api/register" && request.method === "POST") {
        try {
          const b = await request.json();
          const name = String(b.name||"").trim(), phone=String(b.phone||"").trim(), course=String(b.course||"").trim();
          if (!name || !phone || !course) return json({ok:false,message:"أكمل الاسم ورقم الهاتف والدورة."},400);
          const ref = "MH"+Date.now().toString().slice(-8);
          await env.DB.prepare("INSERT INTO registrations(ref,name,phone,course,note,status,created_at) VALUES(?,?,?,?,?,'جديد',datetime('now'))")
            .bind(ref,name,phone,course,String(b.note||"").trim()).run();
          return json({ok:true,ref,message:"تم استلام طلبك بنجاح."});
        } catch(e) { return json({ok:false,message:"تعذر حفظ الطلب. تأكد من إعداد قاعدة البيانات."},503); }
      }
      if (url.pathname === "/api/contact" && request.method === "POST") {
        try {
          const b=await request.json();
          await env.DB.prepare("INSERT INTO messages(name,phone,message,created_at) VALUES(?,?,?,datetime('now'))")
            .bind(String(b.name||""),String(b.phone||""),String(b.message||"")).run();
          return json({ok:true,message:"وصلتنا رسالتك."});
        } catch(e) { return json({ok:false,message:"تعذر إرسال الرسالة حالياً."},503); }
      }
      return json({ok:false,message:"المسار غير موجود."},404);
    }
    // Explicit asset binding prevents the common Worker 404 caused by missing static-asset routing.
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response("لم يتم ربط مجلد public كأصول ثابتة. راجع إعدادات النشر.",{status:500});
  }
};
