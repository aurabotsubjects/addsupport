/* ============================================================
   STEADY — shared code for the teacher hub and the student app
   ============================================================ */

/* ---------- Icons ----------
   Each icon looks for a picture in /images/<folder>/<key>.png first.
   If the picture isn't there yet, it shows the emoji instead.      */
const ICONS = {
  subjects: {
    devotions:{e:'📖',n:'Devotions'}, bible:{e:'✝️',n:'Bible'}, chapel:{e:'⛪',n:'Chapel'},
    maths:{e:'➗',n:'Maths'}, reading:{e:'📚',n:'Reading'}, writing:{e:'✏️',n:'Writing'},
    spelling:{e:'🔤',n:'Spelling'}, topic:{e:'🌏',n:'Topic'}, science:{e:'🔬',n:'Science'},
    tereo:{e:'🗣️',n:'Te Reo Māori'}, pe:{e:'⚽',n:'PE'}, sport:{e:'🏃',n:'Sport'},
    art:{e:'🎨',n:'Art'}, music:{e:'🎵',n:'Music'}, library:{e:'🏛️',n:'Library'},
    computers:{e:'💻',n:'iPads / Computers'}, assembly:{e:'🎤',n:'Assembly'},
    quiet:{e:'🎧',n:'Quiet time'}, groupwork:{e:'👥',n:'Group work'},
    morningtea:{e:'🍎',n:'Morning tea'}, lunch:{e:'🥪',n:'Lunch'},
    break:{e:'☕',n:'Break'}, hometime:{e:'🏠',n:'Home time'}, trip:{e:'🚌',n:'Trip / Visit'},
    other:{e:'⭐',n:'Other'}
  },
  moods: {
    happy:{e:'😊',n:'Happy'}, calm:{e:'😌',n:'Calm'}, excited:{e:'🤩',n:'Excited'},
    proud:{e:'😎',n:'Proud'}, tired:{e:'😴',n:'Tired'}, confused:{e:'😕',n:'Confused'},
    worried:{e:'😟',n:'Worried'}, sad:{e:'😢',n:'Sad'}, frustrated:{e:'😤',n:'Frustrated'},
    angry:{e:'😠',n:'Angry'}, overwhelmed:{e:'🤯',n:'Overwhelmed'}, noisy:{e:'🙉',n:'Too noisy'}
  },
  behaviour: {
    green:{e:'👍',n:'Great choices'}, orange:{e:'🔔',n:'Needs reminders'}, red:{e:'✋',n:'Tough time'}
  }
};
const BEHAVIOUR = {
  green:{c:'#5E9E72',soft:'#E3F0E6',label:'Green',words:'Great choices'},
  orange:{c:'#DB9437',soft:'#FBEBD3',label:'Orange',words:'Needs reminders'},
  red:{c:'#C9645A',soft:'#F6E0DD',label:'Red',words:'Tough time'}
};
const MOOD_SIZE = {small:'A little', medium:'Medium', big:'A lot'};

function iconHTML(folder, key, cls='ic'){
  const d = (ICONS[folder]||{})[key] || {e:key && key.length<=4 ? key : '⭐'};
  if(!ICONS[folder] || !ICONS[folder][key]) return `<span class="${cls} emo">${d.e}</span>`;
  return `<span class="${cls}"><img src="images/${folder}/${key}.png" alt="" onerror="this.parentNode.classList.add('emo');this.parentNode.textContent='${d.e}'"></span>`;
}
function iconName(folder,key){ return ((ICONS[folder]||{})[key]||{}).n || key; }

/* ---------- Time helpers ---------- */
const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday'];
const pad = n => String(n).padStart(2,'0');
function toMin(hhmm){ if(!hhmm) return 0; const [h,m]=hhmm.split(':').map(Number); return h*60+m; }
function nowMin(d=new Date()){ return d.getHours()*60+d.getMinutes()+d.getSeconds()/60; }
function fmt12(hhmm){ if(!hhmm) return ''; let [h,m]=hhmm.split(':').map(Number); const ap=h>=12?'pm':'am'; h=h%12||12; return `${h}:${pad(m)}${ap}`; }
function tm(ms){ const d=new Date(ms); return fmt12(pad(d.getHours())+':'+pad(d.getMinutes())); }
function todayKey(d=new Date()){ return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
function weekdayIndex(d=new Date()){ const i=d.getDay()-1; return (i>=0&&i<5)?i:-1; }
function durText(mins){
  mins=Math.max(0,Math.round(mins));
  if(mins<60) return `${mins} min`;
  const h=Math.floor(mins/60), m=mins%60;
  return m?`${h} hr ${m} min`:`${h} hr`;
}
function clockText(secs){ secs=Math.max(0,Math.round(secs)); const h=Math.floor(secs/3600), m=Math.floor(secs%3600/60), s=secs%60; return h?`${h}:${pad(m)}:${pad(s)}`:`${m}:${pad(s)}`; }
function uid(){ return Math.random().toString(36).slice(2,9); }
function esc(s){ return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* ---------- Safe storage ---------- */
const store = {
  get(k,def){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):def; }catch(e){ return def; } },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
};

/* ---------- Gentle sound (no loud alarms) ---------- */
let _ac;
function chime(kind='soft'){
  try{
    _ac = _ac || new (window.AudioContext||window.webkitAudioContext)();
    const notes = kind==='alert' ? [523,659,784] : kind==='done' ? [784,659,523] : [659,880];
    notes.forEach((f,i)=>{
      const o=_ac.createOscillator(), g=_ac.createGain();
      o.type='sine'; o.frequency.value=f;
      const t=_ac.currentTime+i*0.18;
      g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(0.12,t+0.03); g.gain.exponentialRampToValueAtTime(0.001,t+0.6);
      o.connect(g).connect(_ac.destination); o.start(t); o.stop(t+0.65);
    });
  }catch(e){}
}

/* ---------- Visual timer disc (Time-Timer style) ----------
   Coloured wedge that shrinks as time runs out.                    */
function discSVG(fraction, colour='#4E8F93', size=200, ticks=true){
  fraction=Math.max(0,Math.min(1,fraction));
  const r=size/2, cx=r, cy=r, R=r*0.86;
  let wedge='';
  if(fraction>=0.999) wedge=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${colour}"/>`;
  else if(fraction>0.001){
    const a=fraction*2*Math.PI, x=cx+R*Math.sin(a), y=cy-R*Math.cos(a);
    // wedge runs anticlockwise from 12 o'clock, like a real Time Timer
    wedge=`<path d="M${cx},${cy} L${cx},${cy-R} A${R},${R} 0 ${fraction>0.5?1:0} 0 ${2*cx-x},${y} Z" fill="${colour}"/>`;
  }
  let t='';
  if(ticks) for(let i=0;i<12;i++){ const a=i/12*2*Math.PI; t+=`<line x1="${cx+R*0.93*Math.sin(a)}" y1="${cy-R*0.93*Math.cos(a)}" x2="${cx+R*Math.sin(a)}" y2="${cy-R*Math.cos(a)}" stroke="#23313F" stroke-opacity=".25" stroke-width="${size/110}"/>`; }
  return `<svg viewBox="0 0 ${size} ${size}" width="100%" height="100%"><circle cx="${cx}" cy="${cy}" r="${r*0.97}" fill="#fff" stroke="#E4DED2" stroke-width="${size/60}"/>${wedge}${t}<circle cx="${cx}" cy="${cy}" r="${size/28}" fill="#23313F"/></svg>`;
}

/* ---------- Default data for a new student ---------- */
function defaultWeek(){
  const afternoon=['topic','pe','art','science','sport'];
  return DAYS.map((d,i)=>[
    {id:uid(),start:'09:00',end:'09:20',title:'Devotions',icon:'devotions',note:''},
    {id:uid(),start:'09:20',end:'10:30',title:'Maths',icon:'maths',note:''},
    {id:uid(),start:'10:30',end:'11:00',title:'Morning tea',icon:'morningtea',note:'Eat first, then play'},
    {id:uid(),start:'11:00',end:'11:45',title:'Reading',icon:'reading',note:''},
    {id:uid(),start:'11:45',end:'12:30',title:'Writing',icon:'writing',note:''},
    {id:uid(),start:'12:30',end:'13:30',title:'Lunch',icon:'lunch',note:'Eat for 10 minutes first'},
    {id:uid(),start:'13:30',end:'15:00',title:iconName('subjects',afternoon[i]),icon:afternoon[i],note:''}
  ]);
}
function defaultRoutines(){
  const r=(title,icon,steps)=>({id:uid(),title,icon,steps:steps.map(s=>({text:s[1],icon:s[0]}))});
  return [
    r('Start of the day','🎒',[['🎒','Hang up your bag'],['📘','Put your book bag in the tray'],['💧','Fill up your drink bottle'],['🪑','Sit at your desk'],['📱','Open Steady and check your day']]),
    r('Packing up','🧹',[['✏️','Put pencils back in your case'],['📚','Put books in your tray'],['🗑️','Pick up 3 things off the floor'],['🪑','Push your chair in'],['🎒','Get your bag and line up']]),
    r('Starting my maths','➗',[['📗','Get your maths book and a pencil'],['📅','Write the date and title'],['👀','Read the first question twice'],['✍️','Have a go — it is OK to make mistakes'],['✋','Stuck? Try one more time, then ask for help']]),
    r('When I am stuck','🤔',[['🔁','Read the instructions again'],['👀','Look at the example'],['🙋','Ask a buddy quietly'],['💬','Send Mr Clark a message'],['➡️','Skip it and come back later']]),
    r('Going to the library','🏛️',[['📕','Bring your library book'],['🚶','Walk quietly in the line'],['🔁','Return your book in the box'],['🔍','Choose a new book'],['🪪','Issue it at the desk']]),
    r('Lining up','🚶',[['🛑','Stop what you are doing'],['🪑','Push in your chair'],['🚶','Walk to the door'],['👣','Stand one behind the other'],['🤫','Wait quietly for the teacher']])
  ];
}
function newStudent(name){
  return {
    id:uid(), name, week:defaultWeek(),
    breaks:{morningtea:'10:30',lunch:'12:30',home:'15:00'},
    behaviour:{}, /* { 'YYYY-MM-DD': [ {t, level, note} ] } */
    todos:[
      {id:uid(),text:'Check my schedule',icon:'📅',done:false},
      {id:uid(),text:'Finish my maths page',icon:'➗',done:false},
      {id:uid(),text:'Read for 15 minutes',icon:'📚',done:false}
    ],
    routines:defaultRoutines(),
    passwords:[{id:uid(),label:'iPad / Google login',user:'',pass:'',open:false,until:0}],
    firstThen:null,
    messages:[], moods:[], activity:[],
    settings:{showBehaviour:true, sounds:true, startGreen:true, openMinutes:3, dayNote:''}
  };
}

/* Today's schedule for a student (handles weekends / days off) */
function todaySchedule(st, d=new Date()){
  const i=weekdayIndex(d); return i<0?[]:(st.week[i]||[]);
}
function currentItem(list, m=nowMin()){ return list.find(x=>toMin(x.start)<=m && m<toMin(x.end)); }
function nextItem(list, m=nowMin()){ return list.find(x=>toMin(x.start)>m); }

/* ---------- Connection (PeerJS / WebRTC — same setup as the Buzzer app) ----------
   The free PeerJS server only does the first handshake; after that the
   hub and the iPad talk directly to each other.                         */
const TURN_SERVERS = [
  // { urls:['turn:YOUR.TURN.HOST:443?transport=tcp'], username:'USER', credential:'PASS' }
];
const PEER_OPTS = {
  config:{
    iceServers:[
      {urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},
      {urls:'stun:stun.cloudflare.com:3478'},
      {urls:'stun:global.stun.twilio.com:3478'},
      ...TURN_SERVERS
    ],
    iceCandidatePoolSize:4
  }
};
const ID_PREFIX = 'addsupport-v1-';

function makeQR(el,url,size){
  el.innerHTML='';
  if(typeof QRCode==='undefined'){ el.textContent=url; return; }
  new QRCode(el,{text:url,width:size,height:size,colorDark:'#23313F',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});
}
