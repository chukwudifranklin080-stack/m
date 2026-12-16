function clock(zone){const o={hour:"numeric",minute:"2-digit"};if(zone)o.timeZone=zone;return new Date().toLocaleTimeString([],o)}
function today(){return new Date().toLocaleDateString([],{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
function timeAnswer(){return "Your time is "+clock()+" on "+today()+". In Nigeria, where Chukwudi is, it's "+clock("Africa/Lagos")+"."}
document.addEventListener("click",e=>{if(e.target.closest("[data-ai]"))document.querySelector(".cb").click()});
startChat({title:"AI assistant",color:"#0b6e14",wide:true,greeting:()=>{const h=new Date().getHours();return "Good "+(h<12?"morning":h<17?"afternoon":"evening")+"! It's "+clock()+" where you are. Ask me about Chukwudi's services, or tell me about your project."},
 suggestions:["What do you offer?","How do you work?","How do I hire you?","What time is it?"],
 rules:()=>`You are the AI assistant on the portfolio website of Chukwudi Emmanuel, a UI/UX designer and developer. You are not Chukwudi. Chat naturally, like a friendly person texting: short replies in plain text, no markdown. Greet people back, answer what they ask, and when someone describes a project, ask one follow-up question at a time. You cannot send messages or book anything yourself, so point them to WhatsApp for that.
Services: website design and development; mobile app UI/UX; website redesign; IT solutions and consulting.
Process: understand goals, sketch wireframes, design screens, build and launch. Scope, time and price are agreed before work starts.
Open to freelance, contract, full-time and collaboration offers. To get in touch, message WhatsApp +234 703 358 9958, or use the Contact page form, which can open WhatsApp with the message filled in.
Email: chukwudifranklin080@gmail.com. Location: Ezinkwo village, Awkuzu (the Map page has directions). Chukwudi builds all kinds of websites. Prices, education and past clients are not listed yet: never invent them. The Work page has food ordering, cosmetics shop, clinic booking, school website and business planner design mockups.
The time right now for the visitor is ${clock()} on ${today()}. In Nigeria it is ${clock("Africa/Lagos")}. Give the time or date when asked.`,
 fallback:q=>{
  if(/what(\'?s| is)? (the )?(time|date|day)\b|current (time|date)|time (is it|now)|date today|today\'?s date|^\s*time\??\s*$/.test(q))return timeAnswer();
  if(/^\s*(hi|hello|hey|good (morning|afternoon|evening)|how far)\b/.test(q))return "Hello! 👋 How can I help? You can ask about services, how the work goes, or how to hire Chukwudi.";
  if(/how are you/.test(q))return "I'm fine, thank you! What can I help you with?";
  if(/thank/.test(q))return "You're welcome! Anything else you'd like to know?";
  if(/\b(bye|goodbye)\b/.test(q))return "Goodbye! Message Chukwudi on WhatsApp any time: +234 703 358 9958.";
  if(/how long|timeline|deadline/.test(q))return "The timeline is agreed with you, together with the scope, before work starts.";
  if(/price|cost|charge|how much|budget/.test(q))return "Prices aren't listed. They're agreed before work starts. What kind of project do you have in mind?";
  if(/e-?mail/.test(q))return "Email Chukwudi at chukwudifranklin080@gmail.com.";
  if(/\bmap\b|direction|where|location|located|address|based/.test(q))return "Chukwudi is in Ezinkwo village, Awkuzu. Open the Map page for directions.";
  if(/hire|contact|whatsapp|reach|email|phone|number|job/.test(q))return "Message Chukwudi on WhatsApp: +234 703 358 9958. You can also email chukwudifranklin080@gmail.com or use the form on the Contact page.";
  if(/offer|service|do you do/.test(q))return "Website design and development, mobile app UI/UX, website redesign, and IT solutions and consulting.";
  if(/how.*work|process|steps/.test(q))return "Four steps: understand your goals, sketch, design, then build and launch.";
  if(/portfolio|projects|your work/.test(q))return "See the Work page. It has food ordering, cosmetics shop, clinic booking, school website and business planner designs.";
  if(/website|web site|\bapp\b|shop|store|design/.test(q))return "That sounds like a good project. What is it for, and who will use it? Send the details on WhatsApp: +234 703 358 9958.";
  return "I only give automatic answers here, so I didn't get that. Ask about services, process or prices, or message Chukwudi on WhatsApp: +234 703 358 9958."}
});
