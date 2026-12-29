(() => {
'use strict';
const $=id=>document.getElementById(id);
const menuButton=$('settingsButton'),menu=$('settingsMenu');
if(menuButton&&menu){
 menuButton.addEventListener('click',()=>{
  const open=menu.hidden;
  menu.hidden=!open;
  menuButton.setAttribute('aria-expanded',String(open));
 });
 document.addEventListener('click',event=>{
  if(!event.target.closest('.settings-wrap')){
   menu.hidden=true;
   menuButton.setAttribute('aria-expanded','false');
  }
 });
}
const logout=$('settingsLogout');
if(logout)logout.addEventListener('click',async()=>{
 logout.disabled=true;
 logout.textContent='Logging out…';
 try{
  const response=await fetch('/api/logout',{method:'POST',credentials:'include'});
  if(!response.ok)throw new Error('Logout failed');
  location.href='login.html';
 }catch(error){
  logout.disabled=false;
  logout.textContent='Log out';
  alert(error.message);
 }
});
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const search=$('gameSearch'),grid=$('gameCatalog'),empty=$('gamesEmpty'),count=$('gamesCount');
let games=[],category='all';
const icons={adventure:'✦',roleplay:'⌂',obby:'⬡',simulator:'◈',social:'♧',other:'▦'};
function card(game){
 const title=esc(game.title||'Untitled experience');
 const description=esc(game.description||'Explore this RODAXI experience.');
 const cat=String(game.category||'other').toLowerCase();
 const art=game.thumbnail_url?'<img src="'+esc(game.thumbnail_url)+'" alt="">':'<span class="games-art-icon" aria-hidden="true">'+(icons[cat]||icons.other)+'</span>';
 const playable=Boolean(game.launch_path);
 const href=playable?esc(game.launch_path):'#';
 return '<article class="games-card" data-category="'+esc(cat)+'" data-search="'+esc((game.title||'')+' '+(game.description||'')+' '+cat).toLowerCase()+'"><a class="games-card-link'+(playable?'':' unavailable')+'" href="'+href+'"'+(playable?'':' aria-disabled="true"')+'><div class="games-art">'+art+'<span class="games-art-tag">'+esc(cat)+'</span></div><div class="games-card-info"><h2>'+title+'</h2><p>'+description+'</p><span class="games-play-label">'+(playable?'Play experience':'Coming soon')+'</span></div></a></article>';
}
function render(){
 const q=search.value.trim().toLowerCase();
 let shown=0;
 [...grid.querySelectorAll('.games-card')].forEach(card=>{
  const visible=(category==='all'||card.dataset.category===category)&&card.dataset.search.includes(q);
  card.hidden=!visible;if(visible)shown++;
 });
 count.textContent=shown+' '+(shown===1?'experience':'experiences');
 empty.hidden=shown!==0;
}
async function load(){
 try{
  const response=await fetch('/api/games',{credentials:'include'});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||'Could not load games.');
  games=Array.isArray(data.games)?data.games:[];
  grid.innerHTML=games.length?games.map(card).join(''):'<div class="games-loading">No published games yet. Check back as creators add experiences.</div>';
  render();
 }catch(error){
  grid.innerHTML='<div class="games-loading games-error">Games could not be loaded right now. Please try again later.</div>';
  count.textContent='Unavailable';console.error('RODAXI games directory:',error);
 }
}
search.addEventListener('input',render);
$('gameFilters').addEventListener('click',event=>{
 const button=event.target.closest('[data-filter]');if(!button)return;
 category=button.dataset.filter;
 $('gameFilters').querySelectorAll('[data-filter]').forEach(item=>{
  const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));
 });
 render();
});
load();
})();