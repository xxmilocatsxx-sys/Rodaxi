const SITE_HTML = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"theme-color\" content=\"#160d35\"><meta name=\"description\" content=\"RODAXI — play, create, and explore worlds with friends.\"><title>RODAXI</title><style>@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');\n:root{font-family:'Space Grotesk',Arial,sans-serif;color:#f7f0ff;background:#100a24;font-synthesis:none;text-rendering:optimizeLegibility;--pink:#ff72d2;--cyan:#65f4ff;--purple:#a78bfa;--panel:#1b1235}\n*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:radial-gradient(ellipse at 50% -25%,#42206e 0,transparent 55%),#100a24;min-height:100vh}\n.topbar{height:70px;background:#160d2deF;border-bottom:1px solid #ffffff18;display:flex;align-items:center;padding:0 max(22px,calc((100% - 1120px)/2));gap:38px;color:#fff;position:relative;z-index:2;backdrop-filter:blur(14px)}\n.brand{font-size:23px;font-weight:700;letter-spacing:1px;color:#fff;text-decoration:none;display:flex;align-items:center;gap:9px}.brand-mark{width:30px;height:30px;display:grid;place-items:center;border-radius:9px;background:linear-gradient(135deg,var(--pink),#885cff 60%,var(--cyan));color:#160d2d;box-shadow:0 0 18px #ff72d255;font-weight:700}\n.main-nav,.account-nav{display:flex;align-items:center;gap:25px}.main-nav a,.account-nav a{color:#cfc3e8;text-decoration:none;font-size:13px;font-weight:600;transition:.2s}.main-nav a:hover,.account-nav a:hover{color:var(--cyan)}.main-nav a.active{color:var(--cyan);border-bottom:2px solid var(--cyan);padding:26px 0 24px}.account-nav{margin-left:auto;gap:17px}.account-nav .signup{background:linear-gradient(100deg,var(--pink),#a77bff);color:#1a1031;padding:10px 17px;border-radius:7px;box-shadow:0 0 20px #ff72d233}\n.welcome{max-width:1120px;margin:34px auto 0;min-height:330px;padding:48px 58px;background:linear-gradient(115deg,#241144 0%,#43206b 52%,#143b5b 100%);border:1px solid #dca5ff35;border-radius:15px;color:white;display:flex;align-items:center;justify-content:space-between;overflow:hidden;position:relative;box-shadow:0 18px 65px #0005}.welcome:before{content:\"\";position:absolute;inset:0;background:linear-gradient(115deg,transparent 20%,#ff72d20b 50%,#65f4ff14 100%);pointer-events:none}.welcome-copy{position:relative;z-index:1}.eyebrow{font-size:10px;font-weight:700;letter-spacing:2px;margin:0 0 13px;color:var(--cyan)}.welcome h1{font-size:42px;line-height:1.12;margin:0 0 13px;letter-spacing:-1.7px}.welcome h1 span{background:linear-gradient(90deg,var(--pink),#c4a0ff,var(--cyan));background-clip:text;color:transparent}.intro{font-size:15px;line-height:1.7;max-width:455px;color:#d8cbe9}.welcome-actions{display:flex;gap:12px;margin-top:25px}.button{display:inline-block;text-decoration:none;font-size:13px;font-weight:700;padding:12px 18px;border-radius:7px;transition:transform .2s,box-shadow .2s}.button:hover{transform:translateY(-2px)}.primary{background:linear-gradient(100deg,var(--pink),#b18aff);color:#1c1035;box-shadow:0 5px 22px #ff72d233}.secondary{border:1px solid #c8a9e977;color:#fff;background:#ffffff0b}.button span{margin-left:7px}\n.hero-art{width:270px;height:235px;position:relative;display:grid;place-items:center;flex-shrink:0}.sun{position:absolute;width:150px;height:150px;border-radius:50%;background:linear-gradient(140deg,#ff72d2,#8b61ed 60%,#65f4ff);filter:blur(1px);opacity:.72;box-shadow:0 0 70px #c66cff88}.cube{width:112px;height:112px;position:relative;z-index:1;background:linear-gradient(145deg,#fff0ff,#b8a5ff 55%,#75eaff);transform:rotate(-12deg);border-radius:17px;box-shadow:15px 20px 0 #100a2477,0 0 38px #ff8de988;display:grid;place-items:center;color:#28154d;font-size:67px;font-weight:700}.orbit{position:absolute;border:1px solid #f8d5ff99;border-radius:50%;width:245px;height:92px;transform:rotate(-25deg)}.orbit-two{transform:rotate(55deg);width:225px;height:105px;border-color:#65f4ff99}.spark{position:absolute;color:var(--cyan);font-size:25px;text-shadow:0 0 15px var(--cyan)}.spark-one{top:24px;right:28px}.spark-two{bottom:28px;left:22px;color:var(--pink)}.hero-label{position:absolute;bottom:18px;right:22px;font-size:8px;letter-spacing:2px;color:#cbb7e8}\n.section{max-width:1120px;margin:42px auto}.section-heading{display:flex;align-items:end;justify-content:space-between;border-bottom:1px solid #ffffff20;padding-bottom:15px}.section-heading h2,.community h2{margin:0;font-size:25px;letter-spacing:-.5px}.section-heading>a{font-size:12px;color:var(--cyan);text-decoration:none;font-weight:700}.empty-games{background:linear-gradient(135deg,#1b1235,#21143c);border:1px solid #b58bdb30;border-radius:12px;text-align:center;padding:37px 15px;margin-top:17px}.game-placeholder{margin:0 auto 13px;width:50px;height:50px;border-radius:13px;background:linear-gradient(135deg,#ff72d233,#65f4ff22);border:1px solid #c9a4ff55;color:var(--pink);display:grid;place-items:center;font-size:25px}.empty-games h3{margin:0 0 7px;font-size:17px}.empty-games p,.community p{color:#b8a9d0;font-size:13px;line-height:1.6}.community{background:linear-gradient(110deg,#21143c,#172a48);border:1px solid #65f4ff35;border-radius:12px;padding:27px 30px;display:flex;align-items:center;justify-content:space-between}.community .primary{white-space:nowrap}\nfooter{max-width:1120px;margin:48px auto 0;padding:19px 0;border-top:1px solid #ffffff20;color:#8e80a9;font-size:10px;letter-spacing:1px;display:flex;justify-content:space-between}\n@media(max-width:700px){.topbar{padding:0 14px;gap:15px;height:auto;min-height:60px;flex-wrap:wrap}.brand{font-size:20px}.main-nav{order:3;width:100%;justify-content:space-between;gap:8px;padding:0 0 10px}.main-nav a{font-size:11px}.main-nav a.active{padding:8px 0 6px}.account-nav{gap:10px}.account-nav a{font-size:11px}.welcome{margin:14px 12px 0;padding:29px 20px;min-height:280px}.welcome h1{font-size:31px}.hero-art{width:105px;transform:scale(.62);margin-right:-30px}.intro{font-size:13px;max-width:290px}.eyebrow{font-size:9px}.section{margin:30px 12px}.section-heading h2,.community h2{font-size:21px}.community{gap:15px;padding:20px;align-items:flex-start;flex-direction:column}.community .button{align-self:flex-start}footer{margin:35px 12px 0;font-size:9px}}\n@media(max-width:390px){.welcome{padding:25px 16px}.welcome h1{font-size:27px}.hero-art{margin-right:-42px;transform:scale(.52)}.account-nav{gap:8px}}\n\n/* RODAXI feature screens */\n#app{max-width:1120px;margin:0 auto;min-height:62vh;padding:1px 0 24px}.page-head{padding:44px 12px 20px}.page-head h1{font-size:34px;margin:0 0 8px;letter-spacing:-1px}.muted{color:#b8a9d0;font-size:13px;line-height:1.65}.panel{background:linear-gradient(135deg,#1b1235,#21143c);border:1px solid #b58bdb35;border-radius:12px;padding:24px;margin:14px 12px}.panel h2,.panel h3{margin:0 0 10px}.tile-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:18px 12px}.tile{background:#1b1235;border:1px solid #b58bdb35;border-radius:12px;padding:14px}.tile-art{height:125px;border-radius:9px;background:linear-gradient(135deg,#54246f,#164c68);display:grid;place-items:center;font-size:44px;color:#ff9be0;text-shadow:0 0 20px #ff72d2}.tile h3{margin:13px 0 4px}.tile p{margin:0 0 8px;color:#b8a9d0;font-size:12px}.tile small,.form-note{color:#9384ad;font-size:11px}.toolbar{display:flex;gap:10px;margin:10px 12px 20px}.toolbar input,.stack-form input{width:100%;background:#100a24;border:1px solid #8f72b455;color:#fff;padding:12px;border-radius:7px;font:inherit;min-width:0}.action{background:linear-gradient(100deg,#ff72d2,#a78bfa);color:#1b1034;border:0;border-radius:7px;padding:11px 17px;font:inherit;font-weight:700;white-space:nowrap;cursor:pointer}.action:disabled{opacity:.5;cursor:not-allowed}.stack-form{display:grid;gap:15px;max-width:440px;margin:auto}.stack-form label{display:grid;gap:7px;font-size:12px;color:#d8cbe9}.stack-form .action{margin-top:4px}.center{text-align:center}.center a{color:#65f4ff}.empty-icon{width:52px;height:52px;border-radius:14px;display:grid;place-items:center;background:#ff72d222;color:#ff9be0;font-size:28px;margin-bottom:15px}.profile-row{display:flex;gap:18px;align-items:center}.profile-row h2{margin:0 0 3px}.avatar-placeholder{width:82px;height:82px;border-radius:18px;background:linear-gradient(140deg,#ff72d2,#a78bfa 60%,#65f4ff);display:grid;place-items:center;color:#1b1034;font-size:40px;font-weight:700;flex-shrink:0}.avatar-placeholder.large{width:150px;height:150px;font-size:75px}.stats{display:flex;gap:0;border-top:1px solid #ffffff20;margin-top:22px;padding-top:17px}.stats a{display:grid;gap:3px;text-decoration:none;color:#fff;padding:0 24px 0 0;margin-right:24px;border-right:1px solid #ffffff20}.stats a:last-child{border:0}.stats b{font-size:20px}.stats span{font-size:11px;color:#b8a9d0}.avatar-stage{display:grid;place-items:center;padding:20px}\n@media(max-width:700px){#app{padding:0 0 15px}.page-head{padding:30px 14px 15px}.page-head h1{font-size:28px}.tile-grid{grid-template-columns:1fr;margin:14px 12px}.tile-art{height:110px}.panel{padding:19px;margin:12px}.toolbar{margin:10px 12px 16px}.stats a{padding-right:13px;margin-right:13px}.profile-row{align-items:flex-start}.avatar-placeholder{width:65px;height:65px}.avatar-placeholder.large{width:130px;height:130px}}\n"+"\n/* RODAXI 3D avatar studio */\n.avatar-editor{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(220px,.8fr);gap:24px;align-items:center}\n.avatar-preview-wrap{min-height:330px;border:1px solid #b58bdb35;border-radius:12px;background:radial-gradient(circle at 50% 35%,#43206b,#100a24 72%);overflow:hidden}\n#rodaxi-model{display:block;width:100%;height:330px;background:transparent;--poster-color:transparent}\n.avatar-options h2{margin:0 0 16px}.rig-buttons{display:flex;flex-wrap:wrap;gap:10px}.rig-choice{opacity:.72}.rig-choice.selected{opacity:1;outline:2px solid var(--cyan);box-shadow:0 0 20px #65f4ff33}\n#avatar-status{min-height:42px;margin-top:15px}.avatar-editor .form-note{line-height:1.6}\n@media(max-width:700px){.avatar-editor{grid-template-columns:1fr;gap:18px}.avatar-preview-wrap{min-height:270px}#rodaxi-model{height:270px}.rig-buttons .action{flex:1}}\n"+"</style></head><body><header class=\"topbar\"><a class=\"brand\" href=\"#home\"><span class=\"brand-mark\">R</span> RODAXI</a><nav class=\"main-nav\" aria-label=\"Main navigation\"><a href=\"#home\">Home</a><a href=\"#games\">Games</a><a href=\"#catalog\">Catalog</a><a href=\"#develop\">Develop</a><a href=\"#avatar\">Avatar</a></nav><div class=\"account-nav\"><a href=\"#login\">Login</a><a class=\"signup\" href=\"#signup\">Sign Up</a></div></header><main id=\"app\" tabindex=\"-1\"></main><footer><span>© 2026 RODAXI</span><span>PLAY • CREATE • EXPLORE</span></footer><script>/* RODAXI — Vaporwave Roblox-inspired community interface. */\nconst app=document.querySelector('#app');\nconst games=[['Neon City','Social hangout','✦'],['Skybound','Adventure','⬡'],['Pixel Plaza','Roleplay','▦']];\nconst A=(label,route,cls)=>'<a class=\"'+(cls||'')+'\" href=\"#'+route+'\">'+label+'</a>';\nconst head=(k,t,d)=>'<div class=\"page-head\"><p class=\"eyebrow\">'+k+'</p><h1>'+t+'</h1><p class=\"muted\">'+(d||'')+'</p></div>';\nconst panel=(s)=>'<section class=\"panel\">'+s+'</section>';\nfunction home(){return '<section class=\"welcome\"><div class=\"welcome-copy\"><p class=\"eyebrow\">✦ YOUR WORLD. YOUR ADVENTURE. ✦</p><h1>Welcome to <span>RODAXI</span></h1><p class=\"intro\">Play, create, and explore amazing experiences with friends. Your next world is waiting.</p><div class=\"welcome-actions\">'+A('Explore Games ↗','games','button primary')+A('Join RODAXI','signup','button secondary')+'</div></div><div class=\"hero-art\"><div class=\"sun\"></div><div class=\"orbit orbit-one\"></div><div class=\"orbit orbit-two\"></div><div class=\"cube\">R</div><div class=\"spark spark-one\">✦</div><div class=\"spark spark-two\">✧</div></div><div class=\"hero-label\">A NEW DIMENSION OF PLAY</div></section><section class=\"section\"><div class=\"section-heading\"><div><p class=\"eyebrow\">DISCOVER YOUR NEXT OBSESSION</p><h2>Featured Games</h2></div>'+A('See all games →','games')+'</div>'+gameCards()+'</section><section class=\"section community\"><div><p class=\"eyebrow\">MAKE SOMETHING UNFORGETTABLE</p><h2>Find your people. Build your world.</h2><p>Meet players, express your style, and bring your ideas to life.</p></div>'+A('Get started ↗','signup','button primary')+'</section>';}\nfunction gameCards(){return '<div class=\"tile-grid\">'+games.map(g=>'<article class=\"tile\"><div class=\"tile-art\">'+g[2]+'</div><h3>'+g[0]+'</h3><p>'+g[1]+'</p><small>Coming soon</small></article>').join('')+'</div>';}\nfunction gamesPage(){return head('DISCOVER','Games','Find your next favorite experience.')+'<div class=\"toolbar\"><input id=\"game-search\" placeholder=\"Search games…\"><button class=\"action\" data-search=\"game-search\">Search</button></div>'+gameCards();}\nfunction catalog(){return head('AVATAR SHOP','Catalog','Browse avatar items and customize your look.')+panel('<div class=\"empty-icon\">◇</div><h2>Catalog is being prepared</h2><p class=\"muted\">Hats, faces, clothing and accessories will appear here after the item system is connected.</p>');}\nfunction develop(){return head('CREATOR HUB','Create on RODAXI','Build experiences and share them with the community.')+panel('<h2>Your creations</h2><p class=\"muted\">The creator dashboard, publishing and editing tools will be added in a later phase.</p><button class=\"action\" disabled>Create experience — coming soon</button>');}\nfunction auth(signup){return head(signup?'JOIN THE COMMUNITY':'WELCOME BACK',signup?'Create your account':'Log in to RODAXI',signup?'Pick a username and password to join.':'Log in to continue your RODAXI adventure.')+panel('<form class=\"stack-form\" id=\"auth-form\" data-auth=\"'+(signup?'register':'login')+'\"><label>Username<input name=\"username\" autocomplete=\"username\" required minlength=\"3\" maxlength=\"20\" pattern=\"[A-Za-z0-9_]+\" placeholder=\"Your username\"></label><label>Password<input name=\"password\" type=\"password\" autocomplete=\"'+(signup?'new-password':'current-password')+'\" required minlength=\"'+(signup?'10':'1')+'\" maxlength=\"128\" placeholder=\"'+(signup?'At least 10 characters':'Your password')+'\"></label><button class=\"action\" type=\"submit\">'+(signup?'Create account':'Log in')+'</button><p class=\"form-note\">Use a unique password. RODAXI will never display it.</p><p class=\"form-status\" id=\"auth-status\" role=\"status\" aria-live=\"polite\"></p></form>')+'<p class=\"center muted\">'+(signup?'Already registered? '+A('Log in','login'):'New here? '+A('Create an account','signup'))+'</p>';}\nfunction profile(){return head('PLAYER PROFILE','Your profile','Your public profile will show your avatar, bio, friends and creations.')+panel('<div class=\"profile-row\"><div class=\"avatar-placeholder\">R</div><div><h2>RODAXI Player</h2><p class=\"muted\">@username</p><p class=\"muted\">Add a bio when profiles are enabled.</p></div></div><div class=\"stats\"><a href=\"#friends\"><b>0</b><span>Friends</span></a><a href=\"#followers\"><b>0</b><span>Followers</span></a><a href=\"#followers\"><b>0</b><span>Following</span></a></div>')+panel('<h3>About</h3><p class=\"muted\">No profile details yet.</p>')+panel('<h3>Creations</h3><p class=\"muted\">Published experiences will appear here.</p>');}\nfunction people(){return head('YOUR COMMUNITY','Friends & Followers','Connect with other RODAXI players.')+panel('<div class=\"empty-icon\">♧</div><h2>No players to show yet</h2><p class=\"muted\">Player connections will appear here once social features are online.</p>');}\nfunction avatar(){return head('RODAXI AVATAR STUDIO','Customize your avatar','Preview a starter rig and choose the avatar style you want to use.')+panel('<div class=\"avatar-editor\"><div class=\"avatar-preview-wrap\"><model-viewer id=\"rodaxi-model\" camera-controls auto-rotate shadow-intensity=\"1\" exposure=\"1\" environment-image=\"neutral\" loading=\"eager\" alt=\"RODAXI 3D avatar preview\"></model-viewer></div><div class=\"avatar-options\"><h2>Choose a starter rig</h2><div class=\"rig-buttons\"><button class=\"action rig-choice\" data-rig=\"man\" aria-pressed=\"false\" type=\"button\">Man rig</button><button class=\"action rig-choice\" data-rig=\"woman\" aria-pressed=\"false\" type=\"button\">Woman rig</button></div><p id=\"avatar-status\" class=\"muted\" role=\"status\" aria-live=\"polite\">Loading 3D preview…</p><p class=\"form-note\">Your selection is saved on this device only. Account syncing will be added later.</p></div></div>')+'<p class=\"center muted\"><a href=\"#profile\">Back to profile</a></p>';}function search(){return head('EXPLORE RODAXI','Search','Find players, games and catalog items.')+'<form class=\"toolbar\" id=\"global-search\"><input name=\"q\" placeholder=\"Search RODAXI…\"><button class=\"action\">Search</button></form><div id=\"search-result\" class=\"panel muted\">Search will be connected to live RODAXI data.</div>';}\nfunction settings(){return head('YOUR ACCOUNT','Settings','Manage your account preferences and privacy.')+panel('<h2>Account settings</h2><p class=\"muted\">Profile privacy, password changes and account controls will be available here.</p>')+panel('<h2>Appearance</h2><p class=\"muted\">Vaporwave is the current RODAXI site theme.</p>');}\nfunction moderation(){return head('SAFETY CENTER','Moderation','Tools for keeping the community safe.')+panel('<h2>Moderation tools</h2><p class=\"muted\">Reports, review queues and moderator permissions require secure server-side roles. No moderation actions are active yet.</p>');}\nconst views={home,games:gamesPage,catalog,develop,login:()=>auth(false),signup:()=>auth(true),profile,friends:people,followers:people,avatar,search,settings,moderation};\nfunction render(){let route=location.hash.slice(1).split('?')[0]||'home';if(!views[route])route='home';app.innerHTML=views[route]();document.querySelectorAll('.main-nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+route));}\ndocument.addEventListener('click',e=>{const b=e.target.closest('[data-search]');if(b){const v=document.getElementById(b.dataset.search).value.trim();alert(v?'Search for '+v+' will be connected to live data.':'Enter a search term.');}});\ndocument.addEventListener('submit',async e=>{if(e.target.matches('#auth-form')){e.preventDefault();const form=e.target;const status=document.getElementById('auth-status');const button=form.querySelector('button[type=\"submit\"]');button.disabled=true;status.textContent='Connecting securely…';try{const response=await fetch('/api/auth/'+form.dataset.auth,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({username:form.username.value,password:form.password.value})});const data=await response.json();if(!response.ok)throw new Error(data.error||'Unable to sign in.');status.textContent='Success! Welcome, '+data.user.username+'.';location.hash='profile';}catch(err){status.textContent=err.message==='Failed to fetch'?'The account API is not connected to this website yet.':err.message;}finally{button.disabled=false;}}if(e.target.id==='global-search'){e.preventDefault();const q=new FormData(e.target).get('q');document.getElementById('search-result').textContent=q?'Search for “'+q+'” will work when live data is connected.':'Enter something to search.';}});\nwindow.addEventListener('hashchange',render);render();</script>"+"<script>/* RODAXI avatar preview — uses the two GLB assets stored in this branch. */\n(() => {\n  const MAN_MODEL = \"https://raw.githubusercontent.com/xxmilocatsxx-sys/Rodaxi/caelus/public/assets/avatars/ImageToStl.com_CAELUS_Man_and_Woman_Rigs.glb\";\n  const WOMAN_MODEL = \"https://raw.githubusercontent.com/xxmilocatsxx-sys/Rodaxi/caelus/public/assets/avatars/ImageToStl.com_CAELUS_Female_Rig_DOWNLOAD.glb\";\n  const KEY = \"rodaxi-avatar-rig\";
  let selected = localStorage.getItem(KEY) || \"man\";
  let loggedIn = false;

  function updateModel(message) {
    const viewer = document.querySelector(\"#rodaxi-model\");
    const status = document.querySelector(\"#avatar-status\");
    if (!viewer) return;
    viewer.src = selected === \"woman\" ? WOMAN_MODEL : MAN_MODEL;
    viewer.alt = selected === \"woman\" ? \"RODAXI woman avatar rig\" : \"RODAXI man avatar rig\";
    if (status) status.textContent = message || ((selected === \"woman\" ? \"Woman rig\" : \"Man rig\") + (loggedIn ? \" selected. Saved to your RODAXI account.\" : \" selected on this device. Log in to sync it to your account.\"));
    document.querySelectorAll(\"[data-rig]\").forEach(button => {
      const active = button.dataset.rig === selected;
      button.classList.toggle(\"selected\", active);
      button.setAttribute(\"aria-pressed\", String(active));
    });
  }

  async function syncAvatarFromAccount() {
    try {
      const me = await fetch(\"/api/auth/me\", { credentials: \"same-origin\" });
      if (!me.ok) { loggedIn = false; updateModel(); return; }
      const account = await me.json();
      loggedIn = !!account.user;
      if (!loggedIn) { updateModel(); return; }
      const response = await fetch(\"/api/avatar\", { credentials: \"same-origin\" });
      if (!response.ok) throw new Error(\"Could not load saved avatar.\");
      const data = await response.json();
      if (data.rig === \"man\" || data.rig === \"woman\") selected = data.rig;
      localStorage.setItem(KEY, selected);
      updateModel();
    } catch (error) {
      updateModel(\"Could not sync avatar right now. Your local selection is still available.\");
    }
  }

  async function saveAvatarToAccount() {
    if (!loggedIn) return;
    const status = document.querySelector(\"#avatar-status\");
    try {
      const response = await fetch(\"/api/avatar\", {
        method: \"POST\",
        headers: { \"Content-Type\": \"application/json\" },
        credentials: \"same-origin\",
        body: JSON.stringify({ rig: selected })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || \"Could not save avatar.\");
      updateModel(\"Saved to your RODAXI account.\");
    } catch (error) {
      if (status) status.textContent = error.message + \" Your choice remains saved on this device.\";
    }
  }

  function loadViewer() {
    if (customElements.get(\"model-viewer\")) { updateModel(); return; }
    if (document.querySelector('script[data-rodaxi-model-viewer]')) return;
    const script = document.createElement(\"script\");
    script.type = \"module\";
    script.dataset.rodaxiModelViewer = \"true\";
    script.src = \"https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js\";
    script.onload = updateModel;
    script.onerror = () => {
      const status = document.querySelector(\"#avatar-status\");
      if (status) status.textContent = \"The 3D preview library could not load. Check your connection and reload.\";
    };
    document.head.appendChild(script);
  }

  function renderAvatar() {
    if (location.hash.slice(1).split(\"?\")[0] !== \"avatar\") return;
    const app = document.querySelector(\"#app\");
    if (!app) return;
    app.innerHTML = \`
      <div class="page-head">
        <p class="eyebrow">RODAXI AVATAR STUDIO</p>
        <h1>Customize your avatar</h1>
        <p class="muted">Choose a starter rig. When logged in, your choice syncs to your RODAXI account.</p>
      </div>
      <section class="panel avatar-editor">
        <div class="avatar-preview-wrap">
          <model-viewer id="rodaxi-model" camera-controls auto-rotate shadow-intensity="1" exposure="1" environment-image="neutral" loading="eager" alt="RODAXI avatar preview"></model-viewer>
        </div>
        <div class="avatar-options">
          <h2>Choose a starter rig</h2>
          <div class="rig-buttons">
            <button class="action rig-choice" data-rig="man" aria-pressed="false" type="button">Man rig</button>
            <button class="action rig-choice" data-rig="woman" aria-pressed="false" type="button">Woman rig</button>
          </div>
          <p id="avatar-status" class="muted" role="status" aria-live="polite">Loading 3D preview…</p>
          <p class="form-note">Log in to save your selected rig to your account. Guests keep their choice on this device.</p>
        </div>
      </section>
      <p class="center muted"><a href="#profile">Back to profile</a></p>\`;
    app.querySelectorAll(\"[data-rig]\").forEach(button => button.addEventListener(\"click\", () => {
      selected = button.dataset.rig;
      localStorage.setItem(KEY, selected);
      updateModel();
      saveAvatarToAccount();
    }));
    loadViewer();
    syncAvatarFromAccount();
  }

  window.addEventListener(\"hashchange\", renderAvatar);\n  if (document.readyState === \"loading\") document.addEventListener(\"DOMContentLoaded\", renderAvatar);\n  else renderAvatar();\n})();\n</script>"+"</body></html>";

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
    if (request.method !== "POST" && !(["/api/auth/me", "/api/avatar"].includes(url.pathname) && request.method === "GET")) {
      return json({ error: "Method not allowed." }, 405, { Allow: "GET, POST" });
    }
    try {
      if (url.pathname === "/api/avatar" && (request.method === "GET" || request.method === "POST")) {
        const user = await readUser(request, env);
        if (!user) return json({ error: "Please log in to save your avatar." }, 401);
        await env.DB.prepare("CREATE TABLE IF NOT EXISTS user_avatar_settings (user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, rig TEXT NOT NULL CHECK (rig IN ('man', 'woman')), updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)").run();
        if (request.method === "GET") {
          const setting = await env.DB.prepare("SELECT rig FROM user_avatar_settings WHERE user_id = ?").bind(user.id).first();
          return json({ rig: setting?.rig || null });
        }
        const body = await request.json();
        const rig = String(body.rig || "");
        if (rig !== "man" && rig !== "woman") return json({ error: "Choose a valid avatar rig." }, 400);
        await env.DB.prepare("INSERT INTO user_avatar_settings (user_id, rig) VALUES (?, ?) ON CONFLICT(user_id) DO UPDATE SET rig = excluded.rig, updated_at = CURRENT_TIMESTAMP").bind(user.id, rig).run();
        return json({ ok: true, rig });
      }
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