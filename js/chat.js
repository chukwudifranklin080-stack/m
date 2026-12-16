// Chat assistant. Uses live AI where the page is allowed to ask Claude, otherwise built-in automatic replies.
window.startChat = function (cfg) {
  const css = document.createElement("style");
  css.textContent = `
  .cb{position:fixed;right:calc(max(0px,50% - 215px) + 16px);bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:20;border:0;border-radius:99px;padding:13px 18px;background:${cfg.color};color:#fff;font:700 .95rem system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px #0004}
  .cp{position:fixed;z-index:40;top:0;bottom:0;left:50%;transform:translateX(-50%);width:min(430px,100%);display:flex;flex-direction:column;background:#eef1f8;color:#14162b;font:15px/1.45 system-ui,sans-serif;box-shadow:0 0 40px #0005;animation:cp-in .22s ease-out}
  .cp[hidden],.cb[hidden],.cp [hidden]{display:none!important}
  @keyframes cp-in{from{opacity:0;transform:translate(-50%,24px)}to{opacity:1;transform:translate(-50%,0)}}
  .cp header{position:static;display:flex;align-items:center;gap:10px;margin:0;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;background:${cfg.color};color:#fff;border:0}
  .cp header button{flex:none;background:none;border:0;color:#fff;cursor:pointer;font:inherit;padding:6px 8px}
  .cp .cx{font-size:1.5rem;line-height:1}
  .cv{flex:none;width:38px;height:38px;border-radius:50%;background:#fff;color:${cfg.color};display:grid;place-items:center;font-weight:800}
  .ct{flex:1;min-width:0}.ct b{display:block}.ct small{display:block;font-size:.78rem;opacity:.9}
  .cp .cn{font-size:.8rem;border:1px solid #fff8;border-radius:99px;padding:4px 10px}
  .cl{flex:1;min-height:0;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:6px;overscroll-behavior:contain}
  .cr{display:flex;flex-direction:column;align-items:flex-start;max-width:84%;animation:cm-in .18s ease-out}
  .cr.me{align-self:flex-end;align-items:flex-end}
  @keyframes cm-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  .cm{padding:9px 13px;border-radius:18px 18px 18px 5px;background:#fff;box-shadow:0 1px 2px #0002;white-space:pre-wrap;overflow-wrap:anywhere}
  .cr.me .cm{border-radius:18px 18px 5px 18px;background:${cfg.color};color:#fff}
  .cr time{font-size:.68rem;color:#5b6178;padding:2px 6px}
  .dots{display:flex;gap:4px;padding:6px 0}.dots i{width:7px;height:7px;border-radius:50%;background:#8a90a8;animation:dot 1s infinite}
  .dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}
  @keyframes dot{0%,60%,100%{transform:none;opacity:.45}30%{transform:translateY(-4px);opacity:1}}
  .cs{display:flex;gap:6px;overflow-x:auto;padding:4px 12px 8px;flex:none}
  .cs button{white-space:nowrap;border:1px solid ${cfg.color};background:#fff;color:${cfg.color};border-radius:99px;padding:6px 13px;cursor:pointer;font:600 .85rem system-ui,sans-serif}
  .cp form{display:flex;gap:8px;align-items:center;margin:0;padding:10px 10px calc(10px + env(safe-area-inset-bottom,0px));border:0;border-top:1px solid #d5dbe6;border-radius:0;background:#fff;box-shadow:none}
  .cp form input{flex:1;min-width:0;width:auto;margin:0;font:16px system-ui,sans-serif;padding:11px 16px;border:1px solid #d5dbe6;border-radius:99px;background:#f6f7fb;color:#14162b}
  .cp form button{flex:none;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:${cfg.color};color:#fff;font-size:1.1rem;cursor:pointer}
  .cp form button:disabled{opacity:.45;cursor:default}
  .cp form .mic{background:#eef1f6;color:#14162b}
  .cp form .mic.on{background:#c62828;color:#fff;animation:rec 1.2s ease-in-out infinite}
  @keyframes rec{50%{box-shadow:0 0 0 7px #c6282833}}
  @media (prefers-reduced-motion:reduce){.cp,.cr,.dots i,.cp form .mic.on{animation:none}}`;
  document.head.append(css);
  const make = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const open = make("button", "cb", "🤖 AI assistant"); open.type = "button";
  const panel = make("div", "cp"); panel.hidden = true;
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", cfg.title);
  panel.innerHTML = '<header><button type="button" class="cx" aria-label="Back">‹</button><span class="cv" aria-hidden="true">AI</span><div class="ct"><b></b><small></small></div><button type="button" class="cn">New chat</button></header><div class="cl" role="log"></div><div class="cs"></div><form><input aria-label="Your message" placeholder="Message" maxlength="600" autocomplete="off" enterkeyhint="send"><button type="button" class="mic" aria-label="Record your voice" aria-pressed="false">🎤</button><button class="snd" aria-label="Send">➤</button></form>';
  panel.querySelector("b").textContent = cfg.title;
  const status = panel.querySelector("small"), log = panel.querySelector(".cl"), form = panel.querySelector("form"),
    input = form.querySelector("input"), sendBtn = form.querySelector(".snd"), mic = form.querySelector(".mic"), chips = panel.querySelector(".cs");
  const KEY = "portfolio-chat";
  let history = [];
  try { const saved = JSON.parse(sessionStorage.getItem(KEY) || "[]"); if (Array.isArray(saved)) history = saved; } catch (e) {}
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(history.slice(-40))); } catch (e) {} };
  const now = () => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const down = () => log.scrollTop = log.scrollHeight;
  const bubble = (text, me, at) => {
    const row = make("div", "cr" + (me ? " me" : "")), body = make("div", "cm", text), time = make("time", "", at);
    row.append(body, time); log.append(row); down();
    return { row, body, time };
  };
  let ai = null, busy = false, chat = 0, stop = null;
  const idle = () => status.textContent = ai ? "Online · AI replies, can make mistakes" : "Online · automatic replies";
  idle();
  const ready = window.claude && window.claude.use
    ? window.claude.use("sample").then(s => { ai = s; if (!busy) idle(); }).catch(() => {})
    : Promise.resolve();
  const lock = on => { busy = on; sendBtn.disabled = on || !input.value.trim(); };
  async function send(q) {
    q = q.trim();
    if (busy || !q) return;
    const mine = chat;
    lock(true); chips.hidden = true;
    const at = now();
    bubble(q, true, at);
    const reply = bubble("", false, "");
    reply.body.innerHTML = '<span class="dots" role="img" aria-label="Typing"><i></i><i></i><i></i></span>';
    status.textContent = "typing…";
    const started = Date.now();
    await Promise.race([ready, new Promise(r => setTimeout(r, 2500))]);
    let answer = "", real = false;
    if (ai && mine === chat) {
      try {
        const msgs = [...history.slice(-10).map(m => ({ role: m.role, content: m.text })), { role: "user", content: q }];
        while (msgs[0].role !== "user") msgs.shift();
        msgs[0] = { role: "user", content: cfg.rules() + "\n\nVisitor's message: " + msgs[0].content };
        stop = new AbortController();
        const res = await ai(msgs, {
          modelTier: "quick", cache: false, signal: stop.signal,
          onText: ({ text }) => { if (mine === chat && text) { reply.body.textContent = text; down(); } }
        });
        answer = res.text; real = !!answer;
      } catch (e) {
        if (["not_granted", "sampling_disabled", "not_declared", "capability_disabled"].includes(e.code)) ai = null;
        else answer = "Sorry, I couldn't reply just now. Please send that again in a moment.";
      }
    }
    if (mine !== chat) return;
    if (!answer) {
      answer = cfg.fallback(q.toLowerCase());
      // A short pause so automatic replies arrive like a typed message.
      await new Promise(r => setTimeout(r, Math.max(0, 500 + Math.min(answer.length * 8, 900) - (Date.now() - started))));
      if (mine !== chat) return;
      real = true;
    }
    reply.body.textContent = answer; reply.time.textContent = now(); down();
    if (real) { history.push({ role: "user", text: q, at }, { role: "assistant", text: answer, at: reply.time.textContent }); save(); }
    lock(false); idle();
  }
  const render = () => {
    log.textContent = "";
    bubble(typeof cfg.greeting === "function" ? cfg.greeting() : cfg.greeting, false, now());
    history.forEach(m => bubble(m.text, m.role === "user", m.at));
    chips.hidden = history.length > 0;
  };
  // Voice typing: speech becomes text in the message box. No audio is saved by this page.
  const inClaude = !!(window.claude && window.claude.use);
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const NO_VOICE = "Voice isn't available in this browser. Please type your message, or send a voice note on WhatsApp.";
  let dictation = null, rec = null, listening = false, said = "";
  const put = text => { input.value = text.trimStart().slice(0, 600); sendBtn.disabled = busy || listening || !input.value.trim(); };
  const setListening = on => {
    listening = on; mic.classList.toggle("on", on); mic.textContent = on ? "■" : "🎤";
    mic.setAttribute("aria-pressed", on); mic.setAttribute("aria-label", on ? "Stop recording" : "Record your voice");
    sendBtn.disabled = busy || on || !input.value.trim();
    input.placeholder = on ? "Listening… speak now" : "Message";
    if (!busy) { if (on) status.textContent = "Listening…"; else idle(); }
  };
  const note = text => { bubble(text, false, now()); };
  if (inClaude) window.claude.use("dictation").then(d => {
    if (!d) return;
    dictation = d;
    d.onPartial(({ text }) => { if (listening && text) put(said + " " + text); });
    d.onFinal(({ text }) => { said += text; put(said); });
    d.onState(({ state }) => setListening(state !== "idle"));
  }).catch(() => {});
  const stopVoice = () => { if (!listening) return; if (dictation) dictation.stop().catch(() => {}); else if (rec) rec.stop(); };
  mic.addEventListener("click", () => {
    if (listening) return stopVoice();
    said = input.value;
    if (dictation) {
      dictation.start().catch(e => {
        if (e.code === "not_granted") note("Microphone access is off. Allow it in the page's permissions, or type your message.");
        else if (e.code !== "stopped" && e.code !== "dismissed") note(NO_VOICE);
      });
    } else if (Rec && !inClaude) {
      rec = new Rec();
      rec.interimResults = true; rec.continuous = true; rec.lang = navigator.language || "en-NG";
      rec.onresult = e => put(said + " " + Array.from(e.results, r => r[0].transcript).join(""));
      rec.onerror = e => { if (e.error === "not-allowed" || e.error === "service-not-allowed") note("Microphone access is off. Allow it in your browser, or type your message."); else if (e.error !== "no-speech" && e.error !== "aborted") note(NO_VOICE); };
      rec.onend = () => setListening(false);
      try { rec.start(); setListening(true); } catch (e) { note(NO_VOICE); }
    } else note(NO_VOICE);
  });
  cfg.suggestions.forEach(t => { const b = make("button", "", t); b.type = "button"; b.onclick = () => send(t); chips.append(b); });
  input.addEventListener("input", () => sendBtn.disabled = busy || listening || !input.value.trim());
  form.addEventListener("submit", e => { e.preventDefault(); e.stopPropagation(); if (busy || listening) return; const q = input.value; input.value = ""; send(q); });
  const close = () => { stopVoice(); panel.hidden = true; open.hidden = false; document.documentElement.style.overflow = ""; open.focus(); };
  open.onclick = () => { panel.hidden = false; open.hidden = true; document.documentElement.style.overflow = innerWidth < 600 ? "hidden" : ""; if (!log.children.length) render(); down(); input.focus(); };
  panel.querySelector(".cx").onclick = close;
  panel.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  panel.querySelector(".cn").onclick = () => { stopVoice(); input.value = ""; chat++; if (stop) stop.abort(); history = []; save(); render(); lock(false); idle(); };
  sendBtn.disabled = true;
  document.body.append(open, panel);
};
