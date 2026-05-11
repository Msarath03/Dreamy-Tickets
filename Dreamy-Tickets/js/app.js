// Shared utilities, navbar, auth, toast
const $ = (s,p=document)=>p.querySelector(s);
const $$ = (s,p=document)=>[...p.querySelectorAll(s)];

const Store = {
  get user(){try{return JSON.parse(localStorage.getItem('dt_user'))}catch{return null}},
  set user(v){localStorage.setItem('dt_user',JSON.stringify(v))},
  signOut(){localStorage.removeItem('dt_user');location.href='index.html'},
  setBooking(b){localStorage.setItem('dt_booking',JSON.stringify(b))},
  getBooking(){try{return JSON.parse(localStorage.getItem('dt_booking'))}catch{return null}}
};

function toast(msg,type='success'){
  let t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(()=>t.classList.add('show'));
  setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),400)},2600);
}

function navbar(active){
  const u = Store.user;
  return `<nav class="nav"><div class="nav-inner">
    <a href="index.html" class="logo">DreamyTickets</a>
    <button class="menu-toggle" onclick="document.querySelector('.nav-links').classList.toggle('open')">☰</button>
    <div class="nav-links">
      <a href="index.html" class="${active==='home'?'active':''}">Home</a>
      <a href="movies.html" class="${active==='movies'?'active':''}">Movies</a>
      <a href="ipl.html" class="${active==='ipl'?'active':''}">IPL 2026</a>
      <a href="reviews.html" class="${active==='reviews'?'active':''}">Reviews</a>
    </div>
    <div class="nav-cta">
      ${u ? `<span class="user-chip">👋 ${u.name||u.email}</span>
             <button class="btn btn-ghost" onclick="Store.signOut()">Sign Out</button>`
          : `<a href="signin.html" class="btn btn-ghost">Sign In</a>
             <a href="signup.html" class="btn btn-primary">Get Started</a>`}
    </div>
  </div></nav>`;
}

function footer(){
  return `<footer class="footer"><div class="container">
    <div class="logo">DreamyTickets</div>
    <p>Premium movie & IPL booking experience · © 2026</p>
  </div></footer>`;
}

function injectShell(active){
  const top = document.getElementById('navbar');
  const bot = document.getElementById('footer');
  if(top) top.innerHTML = navbar(active);
  if(bot) bot.innerHTML = footer();
}

function requireAuth(){
  if(!Store.user){
    toast('Please sign in to continue','error');
    setTimeout(()=>location.href='signin.html',900);
    return false;
  }
  return true;
}

function teamLogo(team){
  return `<div class="team-logo" style="background:linear-gradient(135deg,${team.color},${team.color}cc)">${team.code.slice(0,3)}</div>`;
}

function getTeam(code){return TEAMS.find(t=>t.code===code)}
function getMovie(id){return MOVIES.find(m=>m.id===id)}

if (typeof window !== 'undefined'){
  window.$=$;window.$$=$$;window.Store=Store;window.toast=toast;
  window.injectShell=injectShell;window.requireAuth=requireAuth;
  window.teamLogo=teamLogo;window.getTeam=getTeam;window.getMovie=getMovie;
}
