const SITE_HTML = "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"theme-color\" content=\"#0878e8\"><title>InfinityMetaVerse</title>\n<style>\n:root{font-family:Arial,Helvetica,sans-serif;color:#202b3c;background:#eef5fc}*{box-sizing:border-box}body{margin:0}a{color:inherit;text-decoration:none}.top{height:64px;background:#fff;border-bottom:1px solid #d9e4f1;display:flex;align-items:center;padding:0 max(18px,calc((100% - 1120px)/2));gap:34px;position:sticky;top:0;z-index:5}.brand{font-size:23px;font-weight:800;color:#0878e8;letter-spacing:-1px;white-space:nowrap}.brand b{background:#0878e8;color:white;border-radius:8px;padding:6px 9px;margin-right:7px}.nav{display:flex;gap:24px;align-items:center}.nav a,.account a{font-size:14px;font-weight:700;color:#526276}.nav a:hover,.account a:hover{color:#0878e8}.account{margin-left:auto;display:flex;gap:16px;align-items:center}.signup,.primary{background:#0878e8;color:#fff!important;padding:10px 16px;border-radius:7px}.wrap{max-width:1120px;margin:auto;padding:24px 16px}.hero{background:linear-gradient(115deg,#0878e8,#20a4f4);color:#fff;border-radius:12px;padding:55px 48px;min-height:280px;display:flex;align-items:center;justify-content:space-between;overflow:hidden}.hero h1{font-size:42px;margin:0 0 12px;letter-spacing:-1.5px}.hero p{max-width:500px;line-height:1.6;color:#eaf6ff}.hero .primary{background:#fff;color:#0878e8!important;display:inline-block;margin-top:12px}.orb{width:170px;height:170px;border-radius:50%;background:linear-gradient(135deg,#bdeaff,#fff);box-shadow:0 0 0 25px #ffffff22,0 0 0 50px #ffffff12;display:grid;place-items:center;color:#0878e8;font-size:78px;font-weight:900;margin-right:40px}.section{margin-top:32px}.section h2{font-size:23px;margin:0 0 15px}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.card{background:#fff;border:1px solid #dce7f2;border-radius:10px;overflow:hidden}.art{height:125px;background:linear-gradient(135deg,#cceaff,#75bdf4);display:grid;place-items:center;color:#0878e8;font-size:42px;font-weight:800}.card h3{font-size:16px;margin:13px 14px 4px}.card p{font-size:12px;color:#758397;margin:0 14px 15px}.panel{background:#fff;border:1px solid #dce7f2;border-radius:10px;padding:24px;margin-top:18px}.muted{color:#718096;font-size:14px;line-height:1.6}.page{max-width:520px;margin:32px auto}.page h1{font-size:28px;margin:0 0 8px}.form{display:grid;gap:14px}.form label{display:grid;gap:7px;font-size:13px;font-weight:700}.form input{width:100%;padding:12px;border:1px solid #cbd8e6;border-radius:7px;font:inherit}.form button{border:0;cursor:pointer;font-weight:700;font-size:14px}.status{font-size:13px;color:#b42318;min-height:18px}.foot{border-top:1px solid #dce7f2;margin-top:45px;padding:20px 16px;color:#8391a3;font-size:12px;text-align:center}\n@media(max-width:700px){.top{height:auto;min-height:60px;flex-wrap:wrap;padding:12px 14px;gap:12px}.brand{font-size:19px}.nav{order:3;width:100%;justify-content:space-between;gap:8px}.nav a,.account a{font-size:12px}.hero{padding:30px 22px;min-height:230px}.hero h1{font-size:30px}.orb{width:85px;height:85px;font-size:40px;margin:0 5px 0 10px;flex-shrink:0}.cards{grid-template-columns:1fr}.art{height:100px}.wrap{padding:14px}.account{gap:10px}}\n</style></head><body>\n<header class=\"top\"><a class=\"brand\" href=\"#home\"><b>IM</b> InfinityMetaVerse</a><nav class=\"nav\"><a href=\"#home\">Home</a><a href=\"#games\">Games</a><a href=\"#catalog\">Catalog</a><a href=\"#community\">Community</a></nav><div class=\"account\" id=\"account\"><a href=\"#login\">Login</a><a class=\"signup\" href=\"#signup\">Sign Up</a></div></header>\n<main class=\"wrap\" id=\"app\"></main><footer class=\"foot\">© 2026 InfinityMetaVerse · Play · Create · Connect</footer>\n<script>\nconst app=document.getElementById('app');let currentUser=null;let authLoaded=false;\nasync function loadUser(){try{const r=await fetch('/api/auth/me',{credentials:'same-origin',cache:'no-store'});const d=await r.json();currentUser=r.ok?d.user:null;}catch{currentUser=null;}authLoaded=true;account();}\nfunction account(){document.getElementById('account').innerHTML=currentUser?'<a href=\"#profile\">'+esc(currentUser.username)+'</a><a href=\"#logout\" id=\"logout\">Log out</a>':'<a href=\"#login\">Login</a><a class=\"signup\" href=\"#signup\">Sign Up</a>';}\nfunction esc(s){return String(s??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));}\nconst games=[['Brookhaven','A place to hang out','⌂'],['Natural Disaster','Survive together','☁'],['Classic Obby','Jump into adventure','◇']];\nfunction home(){return '<section class=\"hero\"><div><h1>Welcome to InfinityMetaVerse</h1><p>Play games, meet friends, customize your avatar, and explore a universe of player-created worlds.</p><a class=\"primary\" href=\"#games\">Explore games</a></div><div class=\"orb\">IM</div></section><section class=\"section\"><h2>Featured experiences</h2><div class=\"cards\">'+games.map(g=>'<article class=\"card\"><div class=\"art\">'+g[2]+'</div><h3>'+g[0]+'</h3><p>'+g[1]+'</p></article>').join('')+'</div></section><section class=\"section panel\"><h2>Make your world</h2><p class=\"muted\">Create, share, and discover experiences with the community.</p><a class=\"primary\" href=\"#signup\">Join InfinityMetaVerse</a></section>';}\nfunction auth(register){return '<section class=\"page\"><h1>'+(register?'Create your account':'Welcome back')+'</h1><p class=\"muted\">'+(register?'Join InfinityMetaVerse and start exploring.':'Log in to continue to your account.')+'</p><div class=\"panel\"><form class=\"form\" id=\"authForm\" data-mode=\"'+(register?'register':'login')+'\"><label>Username<input name=\"username\" required minlength=\"3\" maxlength=\"20\" autocomplete=\"username\"></label><label>Password<input name=\"password\" type=\"password\" required minlength=\"'+(register?'10':'1')+'\" maxlength=\"128\" autocomplete=\"'+(register?'new-password':'current-password')+'\"></label><button class=\"primary\" type=\"submit\">'+(register?'Create account':'Login')+'</button><div class=\"status\" id=\"status\" role=\"status\"></div></form></div><p class=\"muted\">'+(register?'Already have an account? <a href=\"#login\">Login</a>':'Need an account? <a href=\"#signup\">Sign up</a>')+'</p></section>';}\nfunction profile(){return '<section class=\"page\"><h1>'+esc(currentUser?.username||'Player')+'</h1><p class=\"muted\">InfinityMetaVerse player profile</p><div class=\"panel\"><p>Your account is signed in.</p><p class=\"muted\">Profile customization and player features will be added next.</p></div></section>';}\nfunction render(){let route=location.hash.slice(1)||'home';if(route==='logout'){fetch('/api/auth/logout',{method:'POST',credentials:'same-origin'}).finally(()=>{currentUser=null;account();location.hash='home';});return;}if(route==='profile'&&!authLoaded){app.innerHTML='<p class=\"muted\">Loading account…</p>';return;}if(route==='profile'&&!currentUser){location.hash='login';return;}if(route==='login'||route==='signup')app.innerHTML=auth(route==='signup');else if(route==='profile')app.innerHTML=profile();else if(route==='games')app.innerHTML='<section class=\"section\"><h1>Games</h1><p class=\"muted\">Explore community experiences.</p><div class=\"cards\">'+games.map(g=>'<article class=\"card\"><div class=\"art\">'+g[2]+'</div><h3>'+g[0]+'</h3><p>'+g[1]+'</p></article>').join('')+'</div></section>';else if(route==='catalog'||route==='community')app.innerHTML='<section class=\"page\"><h1>'+(route==='catalog'?'Avatar Catalog':'Community')+'</h1><div class=\"panel\"><p class=\"muted\">This section is being built for InfinityMetaVerse.</p></div></section>';else app.innerHTML=home();}\ndocument.addEventListener('submit',async e=>{if(e.target.id!=='authForm')return;e.preventDefault();const f=e.target,b=f.querySelector('button'),s=document.getElementById('status');b.disabled=true;s.textContent='Please wait…';try{const r=await fetch('/api/auth/'+f.dataset.mode,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({username:f.username.value,password:f.password.value})});const d=await r.json();if(!r.ok)throw Error(d.error||'Request failed');currentUser=d.user;authLoaded=true;account();location.hash='profile';}catch(err){s.textContent=err.message||'Could not connect to the account service.';}finally{b.disabled=false;}});\nwindow.addEventListener('hashchange',render);loadUser().then(render);render();\n</script></body></html>";

const ITERATIONS = 100000;
const SESSION_DAYS = 30;

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
  });
}
function cookie(request, name) {
  const item = (request.headers.get("Cookie") || "").split(";").map(x => x.trim()).find(x => x.startsWith(name + "="));
  return item ? item.slice(name.length + 1) : "";
}
function randomToken(bytes = 32) {
  const data = crypto.getRandomValues(new Uint8Array(bytes));
  return btoa(String.fromCharCode(...data)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function hex(bytes) { return [...bytes].map(x => x.toString(16).padStart(2, "0")).join(""); }
function fromHex(value) { return new Uint8Array(value.match(/.{2}/g).map(x => parseInt(x, 16))); }
async function passwordHash(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS }, key, 256);
  return hex(new Uint8Array(bits));
}
function sessionCookie(token, maxAge) {
  return `rodaxi_session=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}
async function readUser(request, env) {
  const token = cookie(request, "rodaxi_session");
  if (!token) return null;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  const session = await env.DB.prepare(
    "SELECT users.id, users.username, users.created_at FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.token_hash = ? AND sessions.expires_at > datetime('now')"
  ).bind(hex(new Uint8Array(digest))).first();
  return session || null;
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return new Response(SITE_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    if (request.method !== "POST" && !(url.pathname === "/api/auth/me" && request.method === "GET")) {
      return json({ error: "Method not allowed." }, 405, { Allow: "GET, POST" });
    }
    try {
      if (url.pathname === "/api/auth/register" && request.method === "POST") {
        const body = await request.json();
        const username = String(body.username || "").trim();
        const password = String(body.password || "");
        if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) return json({ error: "Username must be 3–20 characters and use only letters, numbers or underscores." }, 400);
        if (password.length < 10 || password.length > 128) return json({ error: "Password must be 10–128 characters." }, 400);
        const existing = await env.DB.prepare("SELECT id FROM users WHERE username = ? COLLATE NOCASE").bind(username).first();
        if (existing) return json({ error: "That username is already taken." }, 409);
        const id = crypto.randomUUID();
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const hash = await passwordHash(password, salt);
        await env.DB.prepare("INSERT INTO users (id, username, password_salt, password_hash) VALUES (?, ?, ?, ?)")
          .bind(id, username, hex(salt), hash).run();
        const token = randomToken();
        const tokenDigest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
        await env.DB.prepare("INSERT INTO sessions (id, user_id, token_hash, expires_at) VALUES (?, ?, ?, datetime('now', '+30 days'))")
          .bind(crypto.randomUUID(), id, hex(new Uint8Array(tokenDigest))).run();
        return json({ ok: true, user: { id, username } }, 201, { "Set-Cookie": sessionCookie(token, SESSION_DAYS * 86400) });
      }
      if (url.pathname === "/api/auth/login" && request.method === "POST") {
        const body = await request.json();
        const username = String(body.username || "").trim();
        const password = String(body.password || "");
        const user = await env.DB.prepare("SELECT id, username, password_salt, password_hash FROM users WHERE username = ? COLLATE NOCASE").bind(username).first();
        if (!user) return json({ error: "Incorrect username or password." }, 401);
        const actual = await passwordHash(password, fromHex(user.password_salt));
        if (actual !== user.password_hash) return json({ error: "Incorrect username or password." }, 401);
        const token = randomToken();
        const tokenDigest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
        await env.DB.prepare("INSERT INTO sessions (id, user_id, token_hash, expires_at) VALUES (?, ?, ?, datetime('now', '+30 days'))")
          .bind(crypto.randomUUID(), user.id, hex(new Uint8Array(tokenDigest))).run();
        return json({ ok: true, user: { id: user.id, username: user.username } }, 200, { "Set-Cookie": sessionCookie(token, SESSION_DAYS * 86400) });
      }
      if (url.pathname === "/api/auth/me" && request.method === "GET") {
        const user = await readUser(request, env);
        return user ? json({ user }) : json({ user: null }, 401);
      }
      if (url.pathname === "/api/auth/logout" && request.method === "POST") {
        const token = cookie(request, "rodaxi_session");
        if (token) {
          const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
          await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(hex(new Uint8Array(digest))).run();
        }
        return json({ ok: true }, 200, { "Set-Cookie": sessionCookie("", 0) });
      }
      return json({ error: "Not found." }, 404);
    } catch (error) {
      return json({ error: "The request could not be completed. Check the RODAXI database setup." }, 500);
    }
  }
};