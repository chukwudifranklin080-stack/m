// ---- Edit your details here ----
const CONTACT = { Email: "chukwudifranklin080@gmail.com", Phone: "+234 703 358 9958", Location: "Ezinkwo village, Awkuzu", Websites: "All kinds of websites" };
const PROJECTS = [
 {t:"Food ordering website",k:"Website",img:"images/food-ordering.jpg",p:"Customers want to order food from their phone quickly and follow the delivery.",a:"Screens for sign up, menu, item extras, cart, order history and tracking, in a clean green style."},
 {t:"Online cosmetics shop",k:"Website",img:"images/cosmetics-shop.jpg",p:"Shoppers need to find beauty products by category and see offers quickly.",a:"A store home page with category menu, new arrivals, best sellers, collections and beauty articles, in a soft pink style."},
 {t:"Community union site",k:"Website",tag:"Design reference",img:"images/community-union.jpg",p:"Members need one place for news, events, causes and donations.",a:"A layout based on the Charius charity template, with campaigns, upcoming events and a donation section."},
 {t:"Clinic booking flow",k:"Website",img:"images/clinic-booking.jpg",p:"Patients need to book a doctor without phoning the clinic.",a:"A medical website with a booking bar for department, doctor and date, plus specialties, services and health news."},
 {t:"School portal refresh",k:"Redesign",tag:"Design reference",img:"images/school-portal.jpg",p:"Parents and new applicants need to find admissions, facilities and contacts quickly.",a:"A school home page with a campus banner, admission buttons, academics and facilities cards, a student life gallery and an enquiry banner."},
 {t:"Small business plan page",k:"Planner design",img:"images/business-planner.jpg",p:"New business owners need to get an idea, costs and goals onto one page.",a:"A one-page planner with 14 sections, from the business idea and customer to pricing, marketing and next actions."}
];
// --------------------------------
const $ = id => document.getElementById(id);
const el = (tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; return e; };
function show(f){
  $("grid").replaceChildren(...PROJECTS.filter(p=>f==="All"||p.k===f).map(p=>{
    const b=el("button"); b.className="work"; b.type="button";
    b.innerHTML='<div class="shot" aria-hidden="true"><div class="mini"><s></s><b></b><s></s><u></u></div><div class="mini" style="height:142px"><u></u><s></s><s></s><b></b></div></div>';
    if(p.img){const s=b.querySelector(".shot");s.innerHTML="";const i=el("img");i.src=p.img;i.alt="";i.style.cssText="width:100%;height:100%;object-fit:cover;object-position:top";s.append(i);}
    b.append(el("h3",p.t), el("small",(p.img?(p.tag||"Design mockup")+" · ":"Sample project · ")+p.k));
    b.onclick=()=>{$("dt").textContent=p.t;$("dk").textContent=(p.img?(p.tag||"Design mockup")+" · ":"Sample project · ")+p.k;$("di").hidden=!p.img;if(p.img){$("di").src=p.img;$("di").alt=p.t+" screens";}$("dp").textContent=p.p;$("da").textContent=p.a;$("dlg").showModal();};
    return b;
  }));
}
if($("grid")){
["All",...new Set(PROJECTS.map(p=>p.k))].forEach((f,i)=>{
  const c=el("button",f); c.className="chip"; c.type="button"; c.setAttribute("aria-pressed",i===0);
  c.onclick=()=>{[...$("chips").children].forEach(x=>x.setAttribute("aria-pressed",x===c));show(f);};
  $("chips").append(c);
});
show("All");
}
if($("preview")) $("preview").replaceChildren(...PROJECTS.slice(0,3).map(p=>{
  const a=el("a"); a.className="work"; a.href=document.body.dataset.multi?"work.html":"#work"; a.style.textDecoration="none";
  const s=el("div"); s.className="shot"; const i=el("img"); i.src=p.img; i.alt=""; i.style.cssText="width:100%;height:100%;object-fit:cover;object-position:top"; s.append(i);
  a.append(s, el("h3",p.t), el("small",(p.tag||"Design mockup")+" · "+p.k));
  return a;
}));
// Tool levels: level is 0-100 and now is true if you use the tool currently. Leave null until you decide.
const TOOLS = [
 {n:"Figma",level:null,now:null},
 {n:"VS Code",level:null,now:null},
 {n:"HTML",level:null,now:null},
 {n:"CSS",level:null,now:null},
 {n:"JavaScript",level:null,now:null},
 {n:"React",level:null,now:null},
 {n:"GitHub",level:null,now:null},
 {n:"Canva",level:null,now:null}
];
if($("levels")) $("levels").replaceChildren(...TOOLS.map(t=>{
  const set=typeof t.level==="number", v=set?Math.min(100,Math.max(0,t.level)):0;
  const row=el("div"); row.className="lv";
  const top=el("p"); top.append(el("strong",t.n), el("span",set?v+"%":"Level to be added"));
  const bar=el("div"); bar.className="lvbar"; bar.setAttribute("role","img"); bar.setAttribute("aria-label",t.n+": "+(set?v+" percent":"level to be added"));
  const fill=el("i"); fill.style.width=v+"%"; bar.append(fill); row.append(top,bar);
  if(t.now!==null) row.append(el("small",t.now?"Using it currently":"Not using it currently"));
  return row;
}));
if($("info")) Object.entries(CONTACT).forEach(([k,v])=>{ const p=el("p"); p.append(el("strong",k+": "), v||"to be added"); $("info").append(p); });
if($("form")){
$("form").addEventListener("submit",e=>{
  e.preventDefault();
  const text=`Hello Chukwudi, my name is ${$("name").value}.\nProject type: ${$("type").value}\n\n${$("msg").value}`;
  $("out").textContent=text; $("out").hidden=false;
  const fail=()=>{ getSelection().selectAllChildren($("out")); $("status").textContent="Your message is selected below. Copy it, then send it to Chukwudi."; };
  if(navigator.clipboard) navigator.clipboard.writeText(text).then(()=>$("status").textContent="Copied. Now paste it into an email or WhatsApp to Chukwudi.",fail); else fail();
});
const waText=()=>$("wasend").href="https://wa.me/2347033589958?text="+encodeURIComponent(`Hello Chukwudi, my name is ${$("name").value}.\nProject type: ${$("type").value}\n\n${$("msg").value}`);
$("wasend").addEventListener("click",e=>{if(!$("form").reportValidity())e.preventDefault();else waText();});
const wanted=new URLSearchParams(location.search).get("type"); if(wanted) $("type").value=wanted;
}
const links=[...document.querySelectorAll(".top a,.tabs a")];
const pages=[...document.querySelectorAll("[data-page]")];
function route(){
  const want=location.hash.slice(1);
  const cur=pages.some(p=>p.dataset.page===want)?want:"home";
  pages.forEach(p=>p.hidden=p.dataset.page!==cur);
  links.forEach(a=>a.hash==="#"+cur?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  scrollTo({top:0,behavior:"instant"});
}
document.querySelectorAll("[data-type]").forEach(a=>a.addEventListener("click",()=>{if($("type"))$("type").value=a.dataset.type;}));
if(!document.body.dataset.multi){addEventListener("hashchange",()=>{if(window.showPreloader)window.showPreloader();route();}); route();}
const up=$("totop"), upCheck=()=>up.hidden=scrollY<300;
addEventListener("scroll",upCheck,{passive:true}); upCheck();
up.addEventListener("click",()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"}));
addEventListener("load",()=>scrollTo({top:0,behavior:"instant"}));
