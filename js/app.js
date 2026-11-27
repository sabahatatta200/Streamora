(() => {
  'use strict';

  const STORAGE_KEY = 'streamoraStateV4';
  const REMEMBER_KEY = 'streamoraRememberedUserV1';
  const page = document.body.dataset.page || 'login';
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];

  const catalogSeed = [
    ['m1','Veil of Ash','Movie',2026,'16+','1h 48m',['Action','Adventure','Thriller'],false,'A former field operative is pulled back into danger when an old promise threatens the people closest to him.'],
    ['m2','Chrono Vale','TV Show',2026,'13+','2 Seasons',['Sci-Fi','Mystery','Drama'],false,'A mountain town discovers that its missing hours are connected to a hidden experiment beneath the valley.'],
    ['m3','City of Glass','TV Show',2025,'13+','3 Seasons',['Mystery','Drama','Crime'],false,'A young investigator follows a trail of coded messages through a city built on carefully protected secrets.'],
    ['m4','Iron Harbor','TV Show',2026,'16+','2 Seasons',['Crime','Drama','Period'],false,'A dockside family expands its influence while a rival syndicate closes in from across the bay.'],
    ['m5','Midnight Cartel','TV Show',2025,'18+','3 Seasons',['Crime','Thriller','Drama'],false,'A financial analyst becomes trapped between investigators and a network that controls more than the city after dark.'],
    ['m6','After School Club','TV Show',2026,'7+','4 Seasons',['Comedy','Family','Friendship'],true,'A creative group of school friends turns ordinary afternoons into funny challenges, community projects and big little adventures.'],
    ['m7','Emberbound','TV Show',2026,'7+','2 Seasons',['Fantasy','Family','Adventure'],true,'A young guardian and her magical companion travel across a glowing frontier to return a lost spark to its home.'],
    ['m8','First Light','TV Show',2026,'7+','2 Seasons',['Comedy','Family','Coming-of-Age'],true,'A determined student and her friends turn one chaotic school year into an unforgettable adventure.'],
    ['m9','Pulse Point','TV Show',2025,'7+','3 Seasons',['Family','Science','Feel-Good'],true,'Curious young volunteers at a neighborhood science club solve everyday problems with teamwork, experiments and a lot of heart.'],
    ['m10','The Vanishing Key','TV Show',2026,'7+','2 Seasons',['Mystery','Family','Adventure'],true,'Three young puzzle-solvers follow a disappearing key through libraries, museums and hidden rooms to uncover a friendly old mystery.'],
    ['m11','Static Skies','TV Show',2026,'7+','3 Seasons',['Sci-Fi','Family','Adventure'],true,'A group of young friends intercepts a playful signal from the sky and builds inventions to discover where it came from.'],
    ['m12','Final Round','TV Show',2026,'16+','2 Seasons',['Thriller','Drama','Competition'],false,'Contestants enter a mysterious endurance tournament where every decision reshapes the next challenge.'],
    ['m13','Raven Hall','TV Show',2026,'7+','2 Seasons',['Mystery','Comedy','Fantasy'],true,'A clever new student and her friends investigate harmless magical mysteries at a school where every corridor hides a surprise.'],
    ['m14','Crown & Dust','TV Show',2025,'13+','4 Seasons',['Drama','History','Political'],false,'A royal household tries to protect tradition as a rapidly changing country questions the cost of duty.'],
    ['m15','Signal Lost','TV Show',2026,'16+','3 Seasons',['Sci-Fi','Anthology','Dark'],false,'Standalone stories examine how ordinary technology can magnify fear, ambition and loneliness.'],
    ['m16','Northline','TV Show',2025,'16+','3 Seasons',['Crime','Drama','Thriller'],false,'A family relocates to a frozen border town and discovers that escape can be more dangerous than staying.'],
    ['m17','Ghost Protocol 9','Movie',2026,'16+','2h 6m',['Action','Spy','Thriller'],false,'A covert courier becomes the target of a global manhunt after receiving a package that should not exist.'],
    ['m18','Black Current','Movie',2026,'16+','1h 58m',['Action','Thriller','Adventure'],false,'A rescue diver crosses hostile waters to recover a missing team before a storm seals the coast.'],
    ['m19','The Last Guest','Movie',2025,'7+','1h 42m',['Mystery','Comedy','Family'],true,'A family celebration becomes a playful mystery when the youngest guests discover that every clue points to a surprise party secret.'],
    ['m20','Orbit Fall','Movie',2026,'7+','1h 51m',['Sci-Fi','Adventure','Family'],true,'A test pilot and a resourceful teenager race to repair a damaged satellite before it changes the night sky forever.'],
    ['m21','Crossed Lines','Movie',2025,'7+','1h 38m',['Comedy','Family','Adventure'],true,'Two competitive junior couriers must work together to deliver a festival package across town before the celebration begins.'],
    ['m22','The Silent Map','Movie',2026,'13+','1h 56m',['Thriller','Mystery','Survival'],false,'A family follows a hand-drawn map through an isolated region where every landmark has disappeared.'],
    ['m23','Clockwork Case','Movie',2026,'7+','2h 2m',['Mystery','Adventure','Family'],true,'A young inventor uncovers a mechanical clue that leads to the oldest unsolved mystery in the city.'],
    ['m24','Zero Horizon','Movie',2025,'13+','2h 4m',['Comedy','Drama','Satire'],false,'Two scientists discover a looming crisis and learn that explaining it may be harder than solving it.'],
    ['m25','Winter Front','Movie',2025,'16+','2h 17m',['War','Drama','History'],false,'A young radio operator witnesses the distance between heroic promises and life on a frozen front line.'],
    ['m26','Deep Blue Run','Movie',2026,'7+','1h 42m',['Animation','Family','Adventure'],true,'A fearless stowaway joins a legendary sea captain and changes the course of his most dangerous voyage.'],
    ['m27','Dead Sector','Movie',2026,'16+','2h 9m',['Action','Horror','Heist'],false,'A recovery crew enters an abandoned district for one last job while the city prepares to seal it forever.'],
    ['m28','Cold Method','Movie',2026,'16+','1h 52m',['Thriller','Crime','Neo-Noir'],false,'A meticulous fixer abandons his routine after one mistake reveals that someone has been predicting his moves.'],
    ['m29','Heartwire','Movie',2026,'7+','1h 44m',['Adventure','Family','Tech'],true,'A young inventor and her friends race to reconnect a town-wide communication network before the annual lantern festival.'],
    ['m30','No Signal Home','Movie',2026,'13+','2h 5m',['Thriller','Drama','Mystery'],false,'A quiet vacation turns tense when every network fails and two strangers arrive with an alarming explanation.'],
    ['m31','Old Debts','Movie',2025,'16+','2h 31m',['Crime','Drama','Gangster'],false,'An aging negotiator looks back on decades of loyalty, favors and choices that refuse to stay buried.'],
    ['m32','Silver Streets','Movie',2025,'7+','1h 41m',['Family','Music','Feel-Good'],true,'A neighborhood dance group prepares for a city showcase while learning that the best routines are built on friendship.']
  ];

  const heroMap = {m1:'images/ui/hero-1.jpg',m2:'images/ui/hero-2.jpg',m7:'images/ui/hero-3.jpg'};
  const catalog = catalogSeed.map((x, i) => ({
    id:x[0], title:x[1], type:x[2], year:x[3], maturity:x[4], duration:x[5], genres:x[6], kids:x[7], description:x[8],
    match: 98 - (i % 9),
    card:`images/cards/card-${String(i+1).padStart(2,'0')}.jpg`,
    hero: heroMap[x[0]] || `images/cards/card-${String(i+1).padStart(2,'0')}.jpg`
  }));
  const byId = Object.fromEntries(catalog.map(x => [x.id,x]));

  const icons = {
    search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>',
    bell:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"></path><path d="M10 21h4"></path></svg>',
    play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"></path></svg>',
    plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>',
    check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg>',
    like:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10v10H3V10h4Zm0 9h9.5a2 2 0 0 0 2-1.6l1.3-6A2 2 0 0 0 17.8 9H14l.8-3.3A2.2 2.2 0 0 0 12.7 3L7 10v9Z"></path></svg>',
    dislike:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14V4H3v10h4Zm0-9h9.5a2 2 0 0 1 2 1.6l1.3 6a2 2 0 0 1-2 2.4H14l.8 3.3a2.2 2.2 0 0 1-2.1 2.7L7 14V5Z"></path></svg>',
    info:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v6M12 7h.01"></path></svg>',
    chevron:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 9 4 4 4-4"></path></svg>',
    left:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>',
    right:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>',
    home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-8 9 8v9h-6v-6H9v6H3z"></path></svg>',
    fire:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3s1 4-2 6c-2 1-3 3-2 5 1-2 3-3 4-4 2 2 4 4 4 7a5 5 0 0 1-10 0c0-5 3-8 6-14Z"></path></svg>',
    list:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"></path></svg>',
    back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>',
    user:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path></svg>',
    settings:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21H9.6v-.1A1.7 1.7 0 0 0 8 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1L3.2 17l.1-.1A1.7 1.7 0 0 0 3.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H2V9.6h.1A1.7 1.7 0 0 0 3.6 8 1.7 1.7 0 0 0 3.3 6.1L3.2 6 6 3.2l.1.1A1.7 1.7 0 0 0 8 3.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V2h4v.1A1.7 1.7 0 0 0 15 3.6a1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 6l-.1.1A1.7 1.7 0 0 0 19.4 8a1.7 1.7 0 0 0 .6 1 1.7 1.7 0 0 0 1.1.4h.1v4h-.1a1.7 1.7 0 0 0-1.7 1.6Z"></path></svg>',
    facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h4V4h-4c-3.3 0-5 2-5 5v3H6v4h3v6h4v-6h4l1-4h-5V9c0-.7.3-1 1-1Z"></path></svg>',
    instagram:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1"></circle></svg>',
    youtube:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 8.4a3 3 0 0 0-2.1-2.1C17 5.8 12 5.8 12 5.8s-5 0-6.9.5A3 3 0 0 0 3 8.4 31 31 0 0 0 2.5 12 31 31 0 0 0 3 15.6a3 3 0 0 0 2.1 2.1c1.9.5 6.9.5 6.9.5s5 0 6.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-3.6 31 31 0 0 0-.5-3.6Z"></path><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none"></path></svg>'
  };

  const I18N = {
    English:{home:'Home',tv:'TV Shows',movies:'Movies',new:'New & Popular',list:'My List',search:'Search',account:'Account',play:'Play',more:'More Info',signout:'Sign out',kids:'Kids'},
    Spanish:{home:'Inicio',tv:'Series',movies:'Películas',new:'Novedades',list:'Mi lista',search:'Buscar',account:'Cuenta',play:'Reproducir',more:'Más info',signout:'Cerrar sesión',kids:'Niños'},
    Urdu:{home:'ہوم',tv:'ٹی وی شوز',movies:'فلمیں',new:'نیا اور مقبول',list:'میری فہرست',search:'تلاش',account:'اکاؤنٹ',play:'چلائیں',more:'مزید معلومات',signout:'سائن آؤٹ',kids:'بچے'}
  };

  const baseProfiles = [
    {id:'p1',accountId:'a1',name:'Alex',avatar:'images/profiles/profile-1.svg',kids:false,maturity:'18+'},
    {id:'p2',accountId:'a1',name:'Maya',avatar:'images/profiles/profile-2.svg',kids:false,maturity:'18+'},
    {id:'p3',accountId:'a1',name:'Sam',avatar:'images/profiles/profile-3.svg',kids:false,maturity:'16+'},
    {id:'p4',accountId:'a1',name:'Kids',avatar:'images/profiles/profile-4.svg',kids:true,maturity:'7+'}
  ];

  function profileDefaults(){ return {myList:[],ratings:{},continueWatching:{},watched:[],notifications:[{id:'n1',text:'New episodes and featured picks are ready for you.',read:false}]}; }
  function freshState(){
    const profileData={}; baseProfiles.forEach(p=>profileData[p.id]=profileDefaults());
    return {
      version:3,
      accounts:[{id:'a1',email:'demo@stream.local',password:'demo123',name:'Demo Viewer',profileIds:baseProfiles.map(p=>p.id)}],
      profiles:baseProfiles,
      profileData,
      accountSettings:{a1:{autoplay:true,previews:true,language:'English'}},
      currentProfileByAccount:{},
      sessionAccountId:null
    };
  }
  function loadState(){
    try{
      const raw=localStorage.getItem(STORAGE_KEY);
      if(!raw) return freshState();
      const s=JSON.parse(raw);
      if(!s || s.version!==3) return freshState();
      return s;
    }catch(e){ return freshState(); }
  }
  let state=loadState();
  function save(){ try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch(e){toast('Browser storage is full.');} }
  function esc(s=''){ return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
  function id(prefix='id'){ return prefix+Math.random().toString(36).slice(2,9); }
  function currentAccount(){ return state.accounts.find(a=>a.id===state.sessionAccountId)||null; }
  function accountProfiles(){ const a=currentAccount(); return a?state.profiles.filter(p=>a.profileIds.includes(p.id)):[]; }
  function currentProfile(){ const a=currentAccount(); if(!a) return null; const pid=state.currentProfileByAccount[a.id]; return state.profiles.find(p=>p.id===pid)||null; }
  function pdata(p=currentProfile()){ if(!p) return null; state.profileData[p.id] ||= profileDefaults(); return state.profileData[p.id]; }
  function settings(){ const a=currentAccount(); if(!a) return {autoplay:true,previews:true,language:'English'}; state.accountSettings[a.id] ||= {autoplay:true,previews:true,language:'English'}; return state.accountSettings[a.id]; }
  function t(k){ const lang=settings().language||'English'; return (I18N[lang]||I18N.English)[k]||I18N.English[k]||k; }
  const maturityRank={'7+':7,'13+':13,'16+':16,'18+':18};
  const profileTastes={
    p1:{label:'Action & Thrillers',hero:'m17',genres:['Action','Thriller','Crime','Spy','Adventure']},
    p2:{label:'Drama, Comedy & Mystery',hero:'m19',genres:['Drama','Comedy','Mystery','Feel-Good','Family','International']},
    p3:{label:'Sci-Fi & Fantasy',hero:'m7',genres:['Sci-Fi','Fantasy','Adventure','Mystery','Teen','Action']}
  };
  const kidsTaste={label:'Kids & Family',hero:'m20',genres:['Family','Animation','Adventure','Comedy','Fantasy','Mystery','Science','Music','Friendship']};
  function profileTaste(p=currentProfile()){
    if(!p) return {label:'Popular Picks',hero:'m1',genres:[]};
    if(p.kids) return kidsTaste;
    return profileTastes[p.id] || {label:'Movies & Series for You',hero:'m1',genres:['Drama','Adventure','Mystery','Comedy']};
  }
  function visibleCatalog(){
    const p=currentProfile(); if(!p) return [];
    const limit=maturityRank[p.maturity]||18;
    return catalog.filter(x=>maturityRank[x.maturity]<=limit && (!p.kids || x.kids));
  }
  function visibleById(id){ return visibleCatalog().find(x=>x.id===id)||null; }
  function genreIds(genres,{type=null,limit=12,exclude=[]}={}){
    const ex=new Set(exclude); const wanted=new Set(genres);
    return visibleCatalog().filter(x=>(!type||x.type===type)&&!ex.has(x.id)&&x.genres.some(g=>wanted.has(g)))
      .sort((a,b)=>b.match-a.match).slice(0,limit).map(x=>x.id);
  }
  function topVisible({type=null,limit=12,exclude=[]}={}){
    const ex=new Set(exclude);
    return visibleCatalog().filter(x=>(!type||x.type===type)&&!ex.has(x.id)).sort((a,b)=>b.match-a.match).slice(0,limit).map(x=>x.id);
  }
  function requireSession(){ if(page==='login') return true; if(!state.sessionAccountId){ location.href='index.html'; return false;} if(page!=='profiles' && !currentProfile()){location.href='profiles.html'; return false;} return true; }

  let toastTimer;
  function toast(msg){ let el=$('.toast'); if(!el){el=document.createElement('div');el.className='toast';el.setAttribute('role','status');document.body.appendChild(el);} el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2300); }

  function routeFile(key){ return ({browse:'browse.html','tv-shows':'tv-shows.html',movies:'movies.html','new-popular':'new-popular.html','my-list':'my-list.html',search:'search.html',account:'account.html',profiles:'profiles.html'})[key]||'browse.html'; }
  function active(key){ return page===key?'active':''; }

  function unreadCount(){ return (pdata()?.notifications||[]).filter(n=>!n.read).length; }
  function header(){
    const p=currentProfile(); const profiles=accountProfiles(); const kids=profiles.find(x=>x.kids);
    return `<header class="top-nav" id="topNav">
      <a class="nav-brand" href="browse.html" aria-label="Streamora home"><img class="nav-logo" src="images/brand/logo.svg" alt="Streamora"></a>
      <nav class="desktop-links" aria-label="Primary">
        <a class="${active('browse')}" href="browse.html">${p.kids?'Kids Home':t('home')}</a><a class="${active('tv-shows')}" href="tv-shows.html">${p.kids?'Kids Shows':t('tv')}</a><a class="${active('movies')}" href="movies.html">${p.kids?'Kids Movies':t('movies')}</a><a class="${active('new-popular')}" href="new-popular.html">${p.kids?'New for Kids':t('new')}</a><a class="${active('my-list')}" href="my-list.html">${t('list')}</a>
      </nav>
      <span class="mobile-section-title">${page==='browse'?(p.kids?'Kids Home':t('home')):page==='tv-shows'?(p.kids?'Kids Shows':t('tv')):page==='movies'?(p.kids?'Kids Movies':t('movies')):page==='new-popular'?(p.kids?'New for Kids':t('new')):page==='my-list'?t('list'):page==='search'?t('search'):'My Streamora'}</span>
      <div class="nav-spacer"></div>
      <div class="nav-actions">
        ${kids && !p.kids?`<button class="text-nav-button" data-switch-profile="${kids.id}">${t('kids')}</button>`:''}
        <form class="nav-search-inline" id="navSearchForm" action="search.html"><button class="icon-button" type="submit" aria-label="${t('search')}">${icons.search}</button><input name="q" type="search" placeholder="Titles or genres" aria-label="Search titles"></form>
        <div class="notification-wrap"><button class="icon-button bell-btn" id="bellBtn" aria-label="Notifications" aria-expanded="false">${icons.bell}${unreadCount()?'<span class="notification-dot" aria-hidden="true"></span>':''}</button><div class="notification-panel" id="notificationPanel" hidden><strong>Notifications</strong><div class="notification-list">${(pdata()?.notifications||[]).map(n=>`<div class="notification-item ${n.read?'':'unread'}">${esc(n.text)}</div>`).join('')||'<div class="notification-item">You’re all caught up.</div>'}</div></div></div>
        <div class="profile-menu-wrap"><button class="nav-profile" id="profileMenuBtn" aria-label="Open profile menu" aria-expanded="false"><img src="${p.avatar}" alt="${esc(p.name)}"><span class="caret">▼</span></button><div class="profile-menu" id="profileMenu" hidden>
          ${profiles.map(x=>`<button class="menu-profile-row" data-switch-profile="${x.id}"><img src="${x.avatar}" alt=""><span>${esc(x.name)}</span>${x.id===p.id?'<span class="current-mark">✓</span>':''}</button>`).join('')}
          <div class="divider"></div><a href="profiles.html">Manage Profiles</a><a href="account.html">${t('account')}</a><div class="divider"></div><button id="signOutBtn">${t('signout')}</button>
        </div></div>
      </div>
    </header>`;
  }

  function mobileNav(){ const p=currentProfile(); return `<nav class="mobile-nav" aria-label="Mobile navigation"><a class="${active('browse')}" href="browse.html">${icons.home}<span>${p?.kids?'Kids':t('home')}</span></a><a class="${active('new-popular')}" href="new-popular.html">${icons.fire}<span>${p?.kids?'New':t('new')}</span></a><a class="${active('my-list')}" href="my-list.html">${icons.list}<span>${t('list')}</span></a><a class="${active('search')}" href="search.html">${icons.search}<span>${t('search')}</span></a></nav>`; }

  function footer(){ return `<footer class="app-footer"><div class="social-icons"><button data-footer-action="Facebook" aria-label="Facebook">${icons.facebook}</button><button data-footer-action="Instagram" aria-label="Instagram">${icons.instagram}</button><button data-footer-action="YouTube" aria-label="YouTube">${icons.youtube}</button></div><div class="app-footer-grid">${['Audio and Subtitles','Media Center','Privacy','Contact Us','Audio Description','Investor Relations','Legal Notices','Help Center','Jobs','Cookie Preferences','Gift Cards','Terms of Use'].map(x=>`<button data-footer-action="${x}">${x}</button>`).join('')}</div><button class="service-code" id="serviceCodeBtn">Service Code</button><div class="copyright">© 2026 Streamora UI Demo — unofficial educational project.</div></footer>`; }
  function appFrame(content){ return `<div class="app-shell">${header()}${content}${mobileNav()}${footer()}</div>`; }

  const rowSets={
    // Home groups intentionally use different titles so the first browse experience
    // does not feel like the same cards are being recycled in every rail.
    trending:['m1','m12','m17','m19','m7','m28','m13','m21'],
    popular:['m5','m9','m3','m6','m15','m11','m2','m10'],
    originals:['m14','m16','m18','m23','m29','m8','m20','m26'],
    discovery:['m4','m22','m24','m25','m27','m30','m31','m32'],
    movies:catalog.filter(x=>x.type==='Movie').map(x=>x.id),
    tv:catalog.filter(x=>x.type==='TV Show').map(x=>x.id),
    dark:['m2','m15','m11','m22','m27','m30','m16'],
    family:['m6','m8','m20','m23','m26','m9','m10','m11'],
    award:['m14','m25','m31','m32','m19','m24'],
    action:['m1','m17','m18','m21','m27','m29','m7']
  };
  function allowedIds(ids){ const allowed=new Set(visibleCatalog().map(x=>x.id)); return ids.filter(id=>allowed.has(id)); }
  function recommendations(){
    const d=pdata(),p=currentProfile(),taste=profileTaste(p),visible=visibleCatalog();
    const liked=Object.entries(d.ratings).filter(([,r])=>r==='like').map(([id])=>byId[id]).filter(Boolean);
    const disliked=new Set(Object.entries(d.ratings).filter(([,r])=>r==='dislike').map(([id])=>id));
    const weights={};
    taste.genres.forEach((g,i)=>weights[g]=(weights[g]||0)+Math.max(1,5-i));
    liked.forEach(item=>item.genres.forEach(g=>weights[g]=(weights[g]||0)+8));
    return visible.filter(x=>!disliked.has(x.id)&&!liked.some(l=>l.id===x.id))
      .sort((a,b)=>score(b)-score(a)).map(x=>x.id).slice(0,12);
    function score(x){return x.genres.reduce((sum,g)=>sum+(weights[g]||0),0)*10+x.match;}
  }

  function renderCard(item,opts={}){
    const d=pdata(),saved=d.myList.includes(item.id),rating=d.ratings[item.id],progress=d.continueWatching[item.id]||0;
    const isKids=currentProfile()?.kids;
    return `<article class="media-card ${opts.top10?'top10-item':''} ${settings().previews?'hover-details-enabled':'hover-details-disabled'} ${isKids?'kids-card':''}" aria-label="${esc(item.title)}">
      ${opts.top10?`<span class="card-top10" aria-hidden="true">${opts.top10}</span>`:''}
      <div class="media-visual">
        <img class="thumb" loading="lazy" src="${item.card}" alt="${esc(item.title)}">
        <span class="card-image-shade" aria-hidden="true"></span>
        <div class="card-image-title"><strong>${esc(item.title)}</strong></div>
        ${opts.badge?`<span class="card-badge ${opts.badge==='NEW'?'new':''}">${esc(opts.badge)}</span>`:''}
        ${opts.progress&&progress?`<span class="progress-wrap"><span style="width:${Math.min(progress,100)}%"></span></span>`:''}
        <button class="card-open-hitarea" data-open="${item.id}" aria-label="Open ${esc(item.title)} details"></button>
        ${isKids?`<button class="kids-quick-play" data-play="${item.id}" aria-label="Play ${esc(item.title)}">${icons.play}</button>`:''}
        <div class="card-hover">
          <div class="hover-title">${esc(item.title)}</div>
          <div class="card-actions"><button class="circle-action primary" data-play="${item.id}" aria-label="Play ${esc(item.title)}">${icons.play}</button><button class="circle-action ${saved?'active':''}" data-list-toggle="${item.id}" aria-label="${saved?'Remove from':'Add to'} My List">${saved?icons.check:icons.plus}</button><button class="circle-action ${rating==='like'?'active':''}" data-rate="like" data-id="${item.id}" aria-label="I like this">${icons.like}</button><button class="circle-action more" data-open="${item.id}" aria-label="More info">${icons.chevron}</button></div>
          <div class="card-meta"><span class="match">${item.match}% Match</span><span class="maturity">${item.maturity}</span><span>${item.duration}</span><span>HD</span></div>
          <div class="card-genres">${item.genres.slice(0,3).map(g=>`<span>${esc(g)}</span>`).join('')}</div>
        </div>
      </div>
    </article>`;
  }
  function row(title,ids,opts={}){ const safe=allowedIds(ids); if(!safe.length)return''; const rid=id('row'); const href=opts.href||'search.html'; return `<section class="row-section"><div class="row-heading-wrap"><h2 class="row-heading">${esc(title)}</h2><a class="row-explore" href="${href}" aria-label="Explore ${esc(title)}">Explore All ›</a></div><button class="row-nav prev" data-scroll-row="${rid}" data-dir="-1" aria-label="Previous titles">${icons.left}</button><div class="card-row" id="${rid}">${safe.map((x,i)=>renderCard(byId[x],{...opts,top10:opts.top10?i+1:null})).join('')}</div><button class="row-nav next" data-scroll-row="${rid}" data-dir="1" aria-label="Next titles">${icons.right}</button></section>`; }

  function hero(item){ return `<section class="hero"><div class="hero-bg" style="background-image:url('${item.hero}')"></div><div class="hero-content"><div class="hero-kicker"><span class="smark">S</span> ${item.type==='Movie'?'FEATURE FILM':'SERIES'}</div><h1 class="hero-title">${esc(item.title)}</h1><div class="hero-rank"><span class="rank-badge">TOP 10</span><strong>${currentProfile()?.kids?'#1 for Kids Today':`#1 in ${item.type==='Movie'?'Movies':'Series'} Today`}</strong></div><p class="hero-description">${esc(item.description)}</p><div class="hero-buttons"><button class="streamora-button secondary" data-play="${item.id}">${icons.play} ${t('play')}</button><button class="streamora-button dark" data-open="${item.id}">${icons.info} ${t('more')}</button></div></div><div class="hero-maturity">${item.maturity}</div></section>`; }

  function renderBrowse(){
    const p=currentProfile(),d=pdata(),taste=profileTaste(p);
    const feature=visibleById(taste.hero) || visibleCatalog()[0];
    const cont=Object.entries(d.continueWatching).filter(([id,v])=>visibleById(id)&&v>0&&v<98).map(([id])=>id);
    const watched=d.watched.filter(id=>visibleById(id));
    const sections=[];
    if(p.kids){
      const favorites=topVisible({limit:12});
      const kidsMovies=topVisible({type:'Movie',limit:12});
      const kidsSeries=topVisible({type:'TV Show',limit:12});
      const animated=genreIds(['Animation','Fantasy','Adventure'],{limit:12});
      const funny=genreIds(['Comedy','Feel-Good','Friendship','Music'],{limit:12});
      const mystery=genreIds(['Mystery','Science','Sci-Fi'],{limit:12});
      sections.push(row(`Kids' Favorites`,favorites,{badge:'KIDS'}));
      if(cont.length) sections.push(row(`Continue Watching for ${p.name}`,cont,{progress:true}));
      sections.push(row('Kids Movies',kidsMovies,{badge:'MOVIE',href:'movies.html'}));
      sections.push(row('Kids TV Shows',kidsSeries,{badge:'SERIES',href:'tv-shows.html'}));
      sections.push(row('Animated & Magical Adventures',animated));
      sections.push(row('Funny & Feel-Good',funny));
      sections.push(row('Mystery & Discovery',mystery));
      sections.push(row('Top 10 for Kids Today',favorites.slice(0,10),{top10:true}));
      if(watched.length) sections.push(row('Watch Again',watched));
    }else{
      const primary=genreIds(taste.genres,{limit:10});
      const movies=genreIds(taste.genres,{type:'Movie',limit:10});
      const series=genreIds(taste.genres,{type:'TV Show',limit:10});
      sections.push(row(`${taste.label} for ${p.name}`,primary));
      if(cont.length) sections.push(row(`Continue Watching for ${p.name}`,cont,{progress:true}));
      sections.push(row('Recommended for You',recommendations()));
      sections.push(row(`Movies for ${p.name}`,movies));
      sections.push(row(`Series for ${p.name}`,series));
      sections.push(row('Top 10 in Your Country Today',topVisible({limit:10}),{top10:true}));
      sections.push(row('Streamora Originals',allowedIds(rowSets.originals),{badge:'S ORIGINAL'}));
      if(watched.length) sections.push(row('Watch Again',watched));
    }
    const content=`${hero(feature)}<main class="browse-content ${p.kids?'kids-browse':''}"><div class="rows">${sections.filter(Boolean).join('')}</div></main>`;
    $('#app').innerHTML=appFrame(content);
  }

  function categoryRows(title,ids,genre='all'){ const list=allowedIds(ids).filter(id=>genre==='all'||byId[id].genres.includes(genre)); if(!list.length)return`<div class="empty-state"><div><h2>No matches</h2><p>Try another genre.</p></div></div>`; return row(`Popular ${title}`,list.slice(0,10),{badge:'POPULAR'})+row(`Trending ${title}`,list.slice().reverse().slice(0,10))+row('More to Explore',list.slice(2,14)); }
  function renderCategory(kind){
    const p=currentProfile(),isTV=kind==='tv-shows';
    const title=p.kids?(isTV?'Kids TV Shows':'Kids Movies'):(isTV?t('tv'):t('movies'));
    const ids=isTV?rowSets.tv:rowSets.movies;
    const genres=[...new Set(allowedIds(ids).flatMap(id=>byId[id].genres))].sort();
    $('#app').innerHTML=appFrame(`<main class="content-page ${p.kids?'kids-page':''}"><div class="page-head"><h1>${esc(title)}</h1><select class="genre-select" id="genreSelect" aria-label="Choose genre"><option value="all">All genres</option>${genres.map(g=>`<option>${esc(g)}</option>`).join('')}</select></div><div class="rows" id="categoryRows">${categoryRows(title,ids)}</div></main>`);
  }
  function renderNewPopular(){
    const p=currentProfile();
    if(p.kids){
      const kids=topVisible({limit:12}), movies=topVisible({type:'Movie',limit:10}), series=topVisible({type:'TV Show',limit:10});
      $('#app').innerHTML=appFrame(`<main class="content-page kids-page"><div class="page-head"><h1>New & Popular for Kids</h1></div><div class="rows">${row('Top Picks for Kids',kids,{top10:true})}${row('New Family Movies',movies,{badge:'NEW'})}${row('Popular Kids Series',series)}${row('Adventure Time',genreIds(['Adventure','Fantasy','Sci-Fi'],{limit:10}))}</div></main>`);
      return;
    }
    $('#app').innerHTML=appFrame(`<main class="content-page"><div class="page-head"><h1>${t('new')}</h1></div><div class="rows">${row('Top 10 Series Today',rowSets.tv.slice(0,10),{top10:true})}${row('New on Streamora',['m28','m29','m30','m13','m12','m9','m23','m18'],{badge:'NEW'})}${row('Worth the Wait',['m7','m11','m17','m25','m31','m14','m20','m2'])}${row('Everyone’s Watching',rowSets.trending)}</div></main>`);
  }
  function renderGridPage(title,items,empty){ $('#app').innerHTML=appFrame(`<main class="content-page"><div class="page-head"><h1>${esc(title)}</h1></div>${items.length?`<div class="catalog-grid">${items.map(renderCard).join('')}</div>`:`<div class="empty-state"><div><h2>Nothing here yet</h2><p>${esc(empty)}</p><a class="streamora-button primary" href="browse.html">Browse titles</a></div></div>`}</main>`); }
  function renderMyList(){ renderGridPage(t('list'),pdata().myList.map(id=>visibleById(id)).filter(Boolean),'Add movies and shows with the + button and they’ll appear here.'); }
  function renderSearch(){ const q=new URLSearchParams(location.search).get('q')||'',p=currentProfile(); $('#app').innerHTML=appFrame(`<main class="content-page search-page ${p.kids?'kids-page':''}"><div class="search-page-head"><h1>${p.kids?'Search Kids & Family':t('search')}</h1><div class="big-search">${icons.search}<input id="bigSearchInput" type="search" value="${esc(q)}" placeholder="Search by title, genre or type" autocomplete="off"></div><div class="search-result-info" id="searchInfo"></div></div><div id="searchResults"></div></main>`); updateSearch(q); setTimeout(()=>$('#bigSearchInput')?.focus(),0); }
  function updateSearch(q){ const needle=q.trim().toLowerCase(); const pool=visibleCatalog(); const results=needle?pool.filter(x=>[x.title,x.type,...x.genres].join(' ').toLowerCase().includes(needle)):pool.slice(0,18); $('#searchInfo').textContent=needle?`${results.length} result${results.length===1?'':'s'} for “${q.trim()}”`:'Popular searches'; $('#searchResults').innerHTML=results.length?`<div class="catalog-grid">${results.map(renderCard).join('')}</div>`:`<div class="empty-state"><div><h2>No matches</h2><p>Try another title or genre.</p></div></div>`; }

  function renderAccount(){ const a=currentAccount(),p=currentProfile(),s=settings(); $('#app').innerHTML=`<div class="app-shell">${header()}<main class="account-page"><div class="account-wrap"><h1>Account</h1><section class="account-section"><div class="account-section-title">Membership & Billing</div><div><div class="account-row"><strong>${esc(a.email)}</strong><button data-action="change-email">Change email</button></div><div class="account-row"><span>Password: ••••••••</span><button data-action="change-password">Change password</button></div><div class="account-row"><span>Premium preview plan</span><span>4K + local demo playback</span></div></div></section><section class="account-section"><div class="account-section-title">Profile Controls</div><div><div class="account-profile"><img src="${p.avatar}" alt=""><div><strong>${esc(p.name)}</strong><div>${p.kids?'Kids profile':'Standard profile'} · ${p.maturity}</div></div></div><div class="account-row"><span>Profile name</span><button data-action="edit-profile-name">Edit</button></div><div class="account-row"><span>Viewing restrictions</span><span>${p.kids?'Kids catalogue only':`Up to ${p.maturity}`}</span></div></div></section><section class="account-section"><div class="account-section-title">Settings</div><div><label class="setting-row"><span>Autoplay next title</span><input id="autoplaySetting" type="checkbox" ${s.autoplay?'checked':''}></label><label class="setting-row"><span>Show hover details while browsing</span><input id="previewSetting" type="checkbox" ${s.previews?'checked':''}></label><label class="setting-row"><span>Display language</span><select id="languageSetting"><option ${s.language==='English'?'selected':''}>English</option><option ${s.language==='Spanish'?'selected':''}>Spanish</option><option ${s.language==='Urdu'?'selected':''}>Urdu</option></select></label><button class="danger-button" id="resetDemoBtn">Reset demo data</button></div></section></div></main>${mobileNav()}${footer()}</div>`; }

  function renderProfiles(){ const profiles=accountProfiles(); $('#app').innerHTML=`<main class="profile-select-page"><div class="profiles-logo-wrap"><img src="images/brand/logo.svg" alt="Streamora"></div><div class="profiles-center"><h1>Who’s watching?</h1><div class="profiles-grid">${profiles.map(p=>`<button class="profile-choice" data-switch-profile="${p.id}"><img src="${p.avatar}" alt="${esc(p.name)}"><span>${esc(p.name)}</span><small>${esc(profileTaste(p).label)} · ${p.maturity}</small></button>`).join('')}</div><a class="manage-profiles" href="account.html">Manage Profiles</a></div></main>`; }

  let lastFocused=null;
  function detailModal(item){ if(!visibleById(item.id)) return toast('This title is not available for this profile.'); lastFocused=document.activeElement; const d=pdata(),saved=d.myList.includes(item.id),rating=d.ratings[item.id]; const html=`<div class="modal-backdrop" id="detailBackdrop"><article class="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detailTitle"><div class="modal-hero"><img src="${item.hero}" alt="${esc(item.title)} backdrop"><button class="modal-close" id="modalClose" aria-label="Close">×</button><div class="modal-hero-content"><h2 class="modal-title" id="detailTitle">${esc(item.title)}</h2><div class="modal-action-row"><button class="streamora-button secondary" data-play="${item.id}">${icons.play} ${t('play')}</button><button class="circle-action ${saved?'active':''}" data-list-toggle="${item.id}" aria-label="Toggle My List">${saved?icons.check:icons.plus}</button><button class="circle-action ${rating==='like'?'active':''}" data-rate="like" data-id="${item.id}" aria-label="Like">${icons.like}</button><button class="circle-action ${rating==='dislike'?'active':''}" data-rate="dislike" data-id="${item.id}" aria-label="Not for me">${icons.dislike}</button></div></div></div><div class="modal-grid"><div><div class="modal-meta"><span class="match">${item.match}% Match</span><span>${item.year}</span><span class="maturity">${item.maturity}</span><span>${item.duration}</span><span>HD</span></div><p>${esc(item.description)}</p></div><div class="modal-side"><div><strong>Genres:</strong> ${item.genres.join(', ')}</div><div><strong>Profile access:</strong> ${currentProfile().kids?'Kids-safe':'Standard'}</div><div><strong>This title is:</strong> ${currentProfile().kids?'Fun, family-friendly, adventurous':'Suspenseful, polished, binge-worthy'}</div></div></div></article></div>`; document.body.insertAdjacentHTML('beforeend',html); document.body.classList.add('modal-open'); $('#modalClose').focus(); }
  function closeModal(){ const el=$('#detailBackdrop'); if(el){el.remove();document.body.classList.remove('modal-open');lastFocused?.focus?.();} }
  function trapModal(e){ if(e.key==='Escape'){closeModal();return;} if(e.key!=='Tab')return; const modal=$('.detail-modal'); if(!modal)return; const f=$$('button,a,input,select,[tabindex]:not([tabindex="-1"])',modal).filter(x=>!x.disabled); if(!f.length)return; const first=f[0],last=f[f.length-1]; if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();} else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();} }

  let playerItem=null;
  function play(item){ if(!visibleById(item.id)) return toast('This title is not available for this profile.'); closeModal(); playerItem=item; const start=pdata().continueWatching[item.id]||0; const html=`<div class="player-overlay" id="playerOverlay"><video id="demoVideo" src="videos/demo-preview.mp4" autoplay controls playsinline></video><div class="player-top"><button class="player-back" id="playerBack" aria-label="Back">${icons.back}</button><div><div class="player-title">${esc(item.title)}</div><div class="player-label">Local demo preview</div></div></div></div>`; document.body.insertAdjacentHTML('beforeend',html); document.body.classList.add('modal-open'); const v=$('#demoVideo'); v.addEventListener('loadedmetadata',()=>{ if(start>0&&start<98)v.currentTime=v.duration*(start/100); }); v.addEventListener('timeupdate',()=>{ if(v.duration){ const pct=Math.min(97,Math.round(v.currentTime/v.duration*100)); if(pct>1){pdata().continueWatching[item.id]=pct;save();} } }); v.addEventListener('ended',()=>{ const d=pdata(); delete d.continueWatching[item.id]; if(!d.watched.includes(item.id))d.watched.unshift(item.id); save(); if(settings().autoplay){ const nextId=recommendations().find(id=>id!==item.id); if(nextId){closePlayer(false);toast('Autoplaying next recommended title');setTimeout(()=>play(byId[nextId]),250);return;} } closePlayer();toast('Finished — moved to Watch Again'); }); }
  function closePlayer(saveProgress=true){ const el=$('#playerOverlay'); if(el)el.remove(); document.body.classList.remove('modal-open'); playerItem=null; }

  function toggleList(id){ const item=visibleById(id); if(!item)return; const d=pdata(),i=d.myList.indexOf(id); if(i>=0){d.myList.splice(i,1);toast('Removed from My List');}else{d.myList.unshift(id);toast('Added to My List');} save(); refreshCurrent(); }
  function rate(id,r){ if(!visibleById(id))return; const d=pdata(); d.ratings[id]=d.ratings[id]===r?null:r; if(d.ratings[id]===null)delete d.ratings[id]; save(); toast(r==='like'?'Recommendations updated':'We’ll show fewer titles like this'); refreshCurrent(); }
  function refreshCurrent(){ if($('#detailBackdrop')){const openId=$('#detailBackdrop [data-play]')?.dataset.play;closeModal();if(openId&&byId[openId])detailModal(byId[openId]);return;} renderPage(); }

  function initLogin(){
    const remembered=localStorage.getItem(REMEMBER_KEY); if(remembered)$('#loginEmail').value=remembered;
    $$('[data-toggle-password]').forEach(btn=>btn.addEventListener('click',()=>{ const inp=document.getElementById(btn.dataset.togglePassword); const show=inp.type==='password'; inp.type=show?'text':'password'; btn.textContent=show?'Hide':'Show';btn.setAttribute('aria-label',show?'Hide password':'Show password'); }));
    $('[data-fill-demo]')?.addEventListener('click',()=>{$('#loginEmail').value='demo@stream.local';$('#loginPassword').value='demo123';$('#loginPassword').focus();});
    $('#needHelpBtn')?.addEventListener('click',()=>toast('Use the demo sign-in or create a local account.'));
    $('#showSignup')?.addEventListener('click',()=>$('#signupCard').classList.remove('hidden')); $('#closeSignup')?.addEventListener('click',()=>$('#signupCard').classList.add('hidden'));
    $('#signinForm')?.addEventListener('submit',e=>{e.preventDefault(); const email=$('#loginEmail').value.trim(),pass=$('#loginPassword').value; const acc=state.accounts.find(a=>a.email.toLowerCase()===email.toLowerCase()&&a.password===pass); if(!acc){$('#loginError').textContent='Incorrect email/username or password.';return;} $('#loginError').textContent=''; state.sessionAccountId=acc.id; save(); if($('#rememberMe').checked)localStorage.setItem(REMEMBER_KEY,email);else localStorage.removeItem(REMEMBER_KEY); location.href='profiles.html';});
    $('#signupForm')?.addEventListener('submit',e=>{e.preventDefault(); const name=$('#signupName').value.trim(),email=$('#signupEmail').value.trim(),pass=$('#signupPassword').value; if(name.length<2||!email.includes('@')||pass.length<6){$('#signupError').textContent='Enter a name, valid email and password of at least 6 characters.';return;} if(state.accounts.some(a=>a.email.toLowerCase()===email.toLowerCase())){$('#signupError').textContent='That local email already exists.';return;} const aid=id('a'),p1=id('p'),pk=id('p'); const newProfiles=[{id:p1,accountId:aid,name,avatar:'images/profiles/profile-2.svg',kids:false,maturity:'18+'},{id:pk,accountId:aid,name:'Kids',avatar:'images/profiles/profile-4.svg',kids:true,maturity:'7+'}]; state.accounts.push({id:aid,email,password:pass,name,profileIds:[p1,pk]}); state.profiles.push(...newProfiles); state.profileData[p1]=profileDefaults();state.profileData[pk]=profileDefaults();state.accountSettings[aid]={autoplay:true,previews:true,language:'English'};state.sessionAccountId=aid;save();location.href='profiles.html';});
  }

  let eventsBound=false;
  function commonEvents(){
    if(eventsBound) return;
    eventsBound=true;
    window.addEventListener('scroll',()=>$('#topNav')?.classList.toggle('scrolled',scrollY>25),{passive:true});
    document.addEventListener('click',e=>{
      const switcher=e.target.closest('[data-switch-profile]'); if(switcher){const pid=switcher.dataset.switchProfile;const a=currentAccount();if(a?.profileIds.includes(pid)){state.currentProfileByAccount[a.id]=pid;save();location.href='browse.html';}return;}
      const playBtn=e.target.closest('[data-play]'); if(playBtn){e.preventDefault();e.stopPropagation();const item=visibleById(playBtn.dataset.play);if(item)play(item);else toast('This title is unavailable for this profile.');return;}
      const list=e.target.closest('[data-list-toggle]'); if(list){e.preventDefault();e.stopPropagation();toggleList(list.dataset.listToggle);return;}
      const r=e.target.closest('[data-rate]'); if(r){e.preventDefault();e.stopPropagation();rate(r.dataset.id,r.dataset.rate);return;}
      const open=e.target.closest('[data-open]'); if(open){e.preventDefault();e.stopPropagation();const item=visibleById(open.dataset.open);if(item)detailModal(item);else toast('This title is unavailable for this profile.');return;}
      const rowNav=e.target.closest('[data-scroll-row]'); if(rowNav){const el=document.getElementById(rowNav.dataset.scrollRow);el?.scrollBy({left:Number(rowNav.dataset.dir)*el.clientWidth*.85,behavior:'smooth'});return;}
      const foot=e.target.closest('[data-footer-action]'); if(foot){toast(`${foot.dataset.footerAction} is a demo-only link.`);return;}
      if(e.target.id==='serviceCodeBtn'){toast('Service Code: STRM-2026-DEMO');return;}
      if(e.target.id==='modalClose'){closeModal();return;} if(e.target.id==='detailBackdrop'){closeModal();return;} if(e.target.closest('#playerBack')){closePlayer();return;}
      if(e.target.id==='profileMenuBtn'){const m=$('#profileMenu'),b=$('#profileMenuBtn'); const will=m.hasAttribute('hidden'); if(will)m.removeAttribute('hidden');else m.setAttribute('hidden','');b.setAttribute('aria-expanded',String(will));return;}
      if(e.target.id==='bellBtn'||e.target.closest('#bellBtn')){const panel=$('#notificationPanel'),b=$('#bellBtn'); const will=panel.hasAttribute('hidden'); if(will){panel.removeAttribute('hidden');(pdata().notifications||[]).forEach(n=>n.read=true);save();$('.notification-dot')?.remove();}else panel.setAttribute('hidden','');b.setAttribute('aria-expanded',String(will));return;}
      if(!e.target.closest('.profile-menu-wrap')){$('#profileMenu')?.setAttribute('hidden','');$('#profileMenuBtn')?.setAttribute('aria-expanded','false');}
      if(!e.target.closest('.notification-wrap')){$('#notificationPanel')?.setAttribute('hidden','');$('#bellBtn')?.setAttribute('aria-expanded','false');}
      if(e.target.id==='signOutBtn'){state.sessionAccountId=null;save();location.href='index.html';return;}
      const act=e.target.closest('[data-action]'); if(act){accountAction(act.dataset.action);return;}
    });
    document.addEventListener('keydown',e=>{ if($('.detail-modal')){trapModal(e);return;} });
    document.addEventListener('change',e=>{
      if(e.target.id==='genreSelect'){const isTV=page==='tv-shows',title=isTV?t('tv'):t('movies'),ids=isTV?rowSets.tv:rowSets.movies;$('#categoryRows').innerHTML=categoryRows(title,ids,e.target.value);}
      if(e.target.id==='autoplaySetting'){settings().autoplay=e.target.checked;save();toast(`Autoplay ${e.target.checked?'enabled':'disabled'}.`);}
      if(e.target.id==='previewSetting'){settings().previews=e.target.checked;save();toast(`Hover details ${e.target.checked?'enabled':'disabled'}.`);}
      if(e.target.id==='languageSetting'){settings().language=e.target.value;save();location.reload();}
    });
    document.addEventListener('input',e=>{if(e.target.id==='bigSearchInput')updateSearch(e.target.value);});
    document.addEventListener('click',e=>{if(e.target.id==='resetDemoBtn'&&confirm('Reset all Streamora demo data on this browser?')){state=freshState();save();location.href='index.html';}});
  }

  function accountAction(action){ const a=currentAccount(),p=currentProfile(); if(action==='change-email'){const v=prompt('New local demo email:',a.email);if(v&&v.includes('@')&&!state.accounts.some(x=>x.id!==a.id&&x.email.toLowerCase()===v.toLowerCase())){a.email=v.trim();save();renderPage();toast('Email updated.');}} if(action==='change-password'){const v=prompt('New local demo password (6+ characters):','');if(v&&v.length>=6){a.password=v;save();toast('Password updated.');}} if(action==='edit-profile-name'){const v=prompt('Profile name:',p.name);if(v&&v.trim()){p.name=v.trim().slice(0,24);save();renderPage();toast('Profile updated.');}} }

  function renderPage(){ if(!requireSession())return; if(page==='profiles')renderProfiles(); else if(page==='browse')renderBrowse(); else if(page==='tv-shows'||page==='movies')renderCategory(page); else if(page==='new-popular')renderNewPopular(); else if(page==='my-list')renderMyList(); else if(page==='search')renderSearch(); else if(page==='account')renderAccount(); commonEvents(); }

  if(page==='login') initLogin(); else renderPage();
})();
