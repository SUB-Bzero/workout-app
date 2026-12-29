/* PULSE — Your Perfect Workout App (accounts + cloud sync via Supabase) */
'use strict';

/* ================= DATA ================= */
const MUSCLES = ['Chest','Back','Legs','Shoulders','Arms','Core','Glutes','Full Body','Posture'];
const FOCUS_LABELS = {Chest:'🫁 Chest',Back:'🦾 Back',Legs:'🦵 Legs',Shoulders:'🏋️ Shoulders',Arms:'💪 Arms',Core:'🧱 Core',Glutes:'🍑 Glutes'};

const EXERCISES = [
  // Chest
  {name:'Push-Ups',muscle:'Chest',equip:'bodyweight',diff:'beginner',cue:'Straight line head to heels, chest to fist height.'},
  {name:'Wall Push-Up',muscle:'Chest',equip:'bodyweight',diff:'beginner',cue:'Hands on a wall at chest height, heels stay down, chest to the wall.'},
  {name:'Kneeling Push-Up',muscle:'Chest',equip:'bodyweight',diff:'beginner',cue:'Knees down, straight line knees to head, full range.'},
  {name:'Wide Push-Up',muscle:'Chest',equip:'bodyweight',diff:'beginner',cue:'Hands wider than shoulders, chest between hands at the bottom.'},
  {name:'Decline Push-Ups',muscle:'Chest',equip:'calisthenics',diff:'intermediate',cue:'Feet on a bench or chair, chest to floor, hips locked straight.'},
  {name:'Archer Push-Ups',muscle:'Chest',equip:'calisthenics',diff:'advanced',cue:'Very wide hands, shift weight onto one arm, other arm stays straight.'},
  {name:'Pseudo Planche Push-Up',muscle:'Chest',equip:'calisthenics',diff:'advanced',cue:'Hands at ribs fingers back, lean shoulders far past the wrists.'},
  {name:'Chest Dips',muscle:'Chest',equip:'calisthenics',diff:'intermediate',cue:'Lean forward slightly, elbows 45°.'},
  // Back
  {name:'Pull-Ups',muscle:'Back',equip:'calisthenics',diff:'advanced',cue:'Full hang, chin over bar, control the negative.'},
  {name:'Australian Row',muscle:'Back',equip:'calisthenics',diff:'beginner',cue:'Body straight under a low bar, pull chest to bar, heels planted.'},
  {name:'Towel Door Row',muscle:'Back',equip:'bodyweight',diff:'beginner',cue:'Loop a towel around a sturdy door handle, lean back with straight arms, row yourself in.'},
  {name:'Floor Y-T-W Raise',muscle:'Back',equip:'bodyweight',diff:'beginner',cue:'Face down: raise your arms into a Y, then a T, then a W — squeeze the mid-back each time.'},
  // Legs
  {name:'Bodyweight Squat',muscle:'Legs',equip:'bodyweight',diff:'beginner',cue:'Sit between your heels, chest up.'},
  {name:'Squat Pulse',muscle:'Legs',equip:'bodyweight',diff:'beginner',cue:'Hold the bottom position and pulse up and down — thighs on fire.'},
  {name:'Walking Lunges',muscle:'Legs',equip:'bodyweight',diff:'beginner',cue:'Long stride, torso tall, knee hovers.'},
  {name:'Bulgarian Split Squat',muscle:'Legs',equip:'bodyweight',diff:'intermediate',cue:'Rear foot on a chair, torso slight lean, front shin vertical.'},
  {name:'Cossack Squat',muscle:'Legs',equip:'bodyweight',diff:'intermediate',cue:'Wide stance, shift side to side — one leg bends as the other stays straight.'},
  {name:'Single-Leg Romanian Deadlift',muscle:'Legs',equip:'bodyweight',diff:'intermediate',cue:'Balance on one leg, hinge forward with a flat back, other leg trails behind.'},
  {name:'Sliding Leg Curl',muscle:'Legs',equip:'bodyweight',diff:'intermediate',cue:'Heels on a towel, bridge up, slide the heels out and pull them back in.'},
  {name:'Calf Raises',muscle:'Legs',equip:'bodyweight',diff:'beginner',cue:'Full stretch at bottom, pause at top.'},
  // Shoulders
  {name:'Pike Push-Ups',muscle:'Shoulders',equip:'bodyweight',diff:'intermediate',cue:'Hips high, head to floor between hands.'},
  {name:'Wall Slides',muscle:'Shoulders',equip:'bodyweight',diff:'beginner',cue:'Back and arms flat against a wall, slide arms overhead without losing contact.'},
  {name:'Wall Angels',muscle:'Shoulders',equip:'bodyweight',diff:'beginner',cue:'Stand tall, press arms up and down a wall like a snow angel, ribs down.'},
  {name:'Plank Shoulder Taps',muscle:'Shoulders',equip:'bodyweight',diff:'intermediate',cue:'High plank, tap each shoulder with the opposite hand — hips dead still.'},
  // Arms
  {name:'Diamond Push-Ups',muscle:'Arms',equip:'bodyweight',diff:'intermediate',cue:'Hands under sternum, elbows tight.'},
  {name:'Towel Curl',muscle:'Arms',equip:'bodyweight',diff:'beginner',cue:'Stand on a towel, hold both ends, curl against your own leg\'s resistance.'},
  {name:'Reverse Plank',muscle:'Arms',equip:'bodyweight',diff:'beginner',iso:1,tMin:20,tMax:40,cue:'Hands behind you, face up, hips lifted, arms locked — feel the triceps work.'},
  // Core
  {name:'Plank',muscle:'Core',equip:'bodyweight',diff:'beginner',iso:1,tMin:30,tMax:60,cue:'Ribs down, glutes squeezed, breathe.'},
  {name:'Dead Bug',muscle:'Core',equip:'bodyweight',diff:'beginner',cue:'Lower back glued to floor.'},
  {name:'Bird Dog',muscle:'Core',equip:'bodyweight',diff:'beginner',cue:'On all fours, extend opposite arm and leg slowly, hips level.'},
  {name:'Russian Twists',muscle:'Core',equip:'bodyweight',diff:'beginner',cue:'Rotate ribcage, not just arms.'},
  {name:'Reverse Crunch',muscle:'Core',equip:'bodyweight',diff:'beginner',cue:'Lie back, curl knees over hips, lift the pelvis — no momentum.'},
  {name:'Flutter Kicks',muscle:'Core',equip:'bodyweight',diff:'beginner',cue:'Legs straight and hovering, quick small kicks, lower back glued down.'},
  {name:'V-Ups',muscle:'Core',equip:'bodyweight',diff:'intermediate',cue:'Lie flat, snap hands and feet up to meet at the top, lower with control.'},
  {name:'Side Plank Dips',muscle:'Core',equip:'bodyweight',diff:'intermediate',cue:'From a side plank, dip the hip to a hover and drive it back up.'},
  {name:'V-Sit Hold',muscle:'Core',equip:'bodyweight',diff:'intermediate',iso:1,tMin:15,tMax:40,cue:'Balance on your sit bones, legs and arms up in a V, chest proud.'},
  // Glutes
  {name:'Glute Bridge',muscle:'Glutes',equip:'bodyweight',diff:'beginner',cue:'Heels close, drive through heels.'},
  {name:'Frog Pump',muscle:'Glutes',equip:'bodyweight',diff:'beginner',cue:'Heels together, knees wide, pump the hips up and down with glute squeezes.'},
  {name:'Donkey Kickback',muscle:'Glutes',equip:'bodyweight',diff:'beginner',cue:'On all fours, kick one heel to the ceiling without arching the back.'},
  {name:'Curtsy Lunge',muscle:'Glutes',equip:'bodyweight',diff:'intermediate',cue:'Step behind and across, sink down, drive back to standing.'},
  {name:'Stair Step-Up',muscle:'Glutes',equip:'bodyweight',diff:'beginner',cue:'Face a stair or step, drive up through the top heel, control the way down.'},
  // Calisthenics & bodyweight expansion (bar/rig moves = calisthenics, not 'bodyweight')
  {name:'Chin-Ups',muscle:'Back',equip:'calisthenics',diff:'intermediate',cue:'Underhand grip, shoulder-width, drive elbows down to your ribs.'},
  {name:'Wide-Grip Pull-Ups',muscle:'Back',equip:'calisthenics',diff:'advanced',cue:'Wide grip, pull chest to bar, full hang between reps.'},
  {name:'Australian Row',muscle:'Back',equip:'calisthenics',diff:'beginner',cue:'Body straight under a low bar, pull chest to bar, heels planted.'},
  {name:'Decline Push-Ups',muscle:'Chest',equip:'calisthenics',diff:'intermediate',cue:'Feet on a bench or chair, chest to floor, hips locked straight.'},
  {name:'Archer Push-Ups',muscle:'Chest',equip:'calisthenics',diff:'advanced',cue:'Very wide hands, shift weight onto one arm, other arm stays straight.'},
  {name:'Pseudo Planche Push-Up',muscle:'Chest',equip:'calisthenics',diff:'advanced',cue:'Hands at ribs fingers back, lean shoulders far past the wrists.'},
  {name:'Handstand Hold',muscle:'Shoulders',equip:'calisthenics',diff:'advanced',iso:1,tMin:15,tMax:45,cue:'Back to the wall, hollow body, push the floor away hard.'},
  {name:'Wall Handstand Push-Up',muscle:'Shoulders',equip:'calisthenics',diff:'advanced',cue:'Lower your head toward the floor, press back up, ribs tucked.'},
  {name:'Bench Dips',muscle:'Arms',equip:'calisthenics',diff:'beginner',cue:'Hands on a bench or chair behind you, elbows back, full lockout.'},
  {name:'Jump Squat',muscle:'Legs',equip:'bodyweight',diff:'beginner',cue:'Quarter squat, explode upward, land soft and absorb.'},
  {name:'Assisted Pistol Squat',muscle:'Legs',equip:'calisthenics',diff:'advanced',cue:'One leg out straight, sink to a chair behind you, knee tracks toes.'},
  {name:'Shrimp Squat',muscle:'Legs',equip:'calisthenics',diff:'advanced',cue:'Hold the rear foot, sink straight down, torso tall.'},
  {name:'Nordic Curl Negative',muscle:'Legs',equip:'calisthenics',diff:'advanced',cue:'Anchor your heels, lower your torso as slowly as possible.'},
  {name:'Wall Sit',muscle:'Legs',equip:'bodyweight',diff:'beginner',iso:1,tMin:30,tMax:60,cue:'Thighs parallel to the floor, knees at 90°, breathe through the burn.'},
  {name:'Single-Leg Glute Bridge',muscle:'Glutes',equip:'bodyweight',diff:'beginner',cue:'One foot planted, drive through the heel, squeeze hard at the top.'},
  {name:'Hanging Knee Raises',muscle:'Core',equip:'calisthenics',diff:'intermediate',cue:'Hang tall, curl knees to chest with zero swinging.'},
  {name:'Toes-to-Bar',muscle:'Core',equip:'calisthenics',diff:'advanced',cue:'Raise straight legs to touch the bar, lower with control.'},
  {name:'L-Sit',muscle:'Core',equip:'calisthenics',diff:'advanced',iso:1,tMin:10,tMax:30,cue:'Support on parallettes or floor, legs straight out, shoulders down.'},
  {name:'Dragon Flag',muscle:'Core',equip:'calisthenics',diff:'advanced',cue:'Hold a post behind you, body rigid, lower from the shoulders only.'},
  {name:'Hollow Body Hold',muscle:'Core',equip:'bodyweight',diff:'beginner',iso:1,tMin:20,tMax:45,cue:'Lower back glued to floor, arms and legs hovering off the ground.'},
  {name:'Side Plank',muscle:'Core',equip:'bodyweight',diff:'beginner',iso:1,tMin:20,tMax:40,cue:'Stack your feet, hips high, body one straight line.'},
  {name:'Burpees',muscle:'Full Body',equip:'bodyweight',diff:'intermediate',cue:'Squat, kick back to plank, chest to floor, jump up explosively.'},
  {name:'Bear Crawl',muscle:'Full Body',equip:'bodyweight',diff:'beginner',cue:'Knees hovering, move opposite hand and foot together, back flat.'},
  {name:'Mountain Climbers',muscle:'Full Body',equip:'bodyweight',diff:'beginner',cue:'Plank position, drive knees fast, hips stay low and still.'},
  {name:'Superman Hold',muscle:'Full Body',equip:'bodyweight',diff:'beginner',iso:1,tMin:20,tMax:40,cue:'Lie face down, lift arms and legs, squeeze glutes hard.'},
  {name:'Crab Walk',muscle:'Full Body',equip:'bodyweight',diff:'beginner',cue:'Crab position, walk forward and back, hips high, chest open.'},
  {name:'Muscle-Up Progression',muscle:'Full Body',equip:'calisthenics',diff:'advanced',cue:'Explosive pull-up, transition over the bar, finish in a dip support.'},
  // Zero-equipment add-ons (floor + wall only)
  {name:'Kneeling Push-Up',muscle:'Chest',equip:'bodyweight',diff:'beginner',cue:'Knees down, straight line knees to head, full range.'},
  {name:'Wide Push-Up',muscle:'Chest',equip:'bodyweight',diff:'beginner',cue:'Hands wider than shoulders, chest between hands at the bottom.'},
  {name:'Back Extension',muscle:'Back',equip:'bodyweight',diff:'beginner',cue:'Lie face down, lift chest and ribs off the floor, squeeze the mid-back.'},
  {name:'Reverse Snow Angel',muscle:'Back',equip:'bodyweight',diff:'beginner',cue:'Face down, sweep straight arms from hips to overhead without touching down.'},
  {name:'Prone Swimmer',muscle:'Back',equip:'bodyweight',diff:'intermediate',cue:'Face down, flutter straight arms up and down like swimming, chest lifted.'},
  // Posture & looks
  {name:'Chin Tucks',muscle:'Posture',equip:'bodyweight',diff:'beginner',cue:'Glide your chin straight back (double-chin motion), hold 3s. Fixes forward neck.'},
  {name:'Thoracic Extension',muscle:'Posture',equip:'bodyweight',diff:'beginner',cue:'Lie over a rolled towel at mid-back, let the chest open over it, arms overhead.'},
  {name:'Doorway Chest Stretch',muscle:'Posture',equip:'bodyweight',diff:'beginner',cue:'Forearm on a door frame, step through, open the chest. 30s per side.'},
];
const EXBYNAME = {};
EXERCISES.forEach(e=>EXBYNAME[e.name]=e);
const EQ_LABELS = {gym:'Full Gym', dumbbells:'Dumbbells', calisthenics:'Calisthenics', bodyweight:'No Equipment'};
const slugify = n => n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
const fmtTarget = e => e.timeMin ? `${e.sets} × ${e.timeMin}–${e.timeMax}s` : `${e.sets} × ${e.repsMin}–${e.repsMax}`;

const GOAL_INFO = {
  muscle:{label:'Build Muscle',sets:{beginner:[3,8,12],intermediate:[4,8,12],advanced:[4,6,10]},rest:90,note:'Progressive overload: add weight or a rep each week.'},
  fatloss:{label:'Lose Fat',sets:{beginner:[3,12,15],intermediate:[3,12,15],advanced:[4,12,15]},rest:45,note:'Supersets + short rest. Keep protein high, slight calorie deficit.'},
  strength:{label:'Get Strong',sets:{beginner:[4,5,5],intermediate:[5,3,6],advanced:[5,3,5]},rest:150,note:'Heavy compounds first. Add 2.5kg when you hit top reps.'},
  tone:{label:'Tone Up',sets:{beginner:[3,12,15],intermediate:[3,12,15],advanced:[3,10,12]},rest:60,note:'Controlled tempo, mind-muscle connection, stay consistent.'},
};

const SPLITS = {
  2:['Full Body A','Full Body B'],
  3:['Full Body A','Full Body B','Full Body C'],
  4:['Upper A','Lower A','Upper B','Lower B'],
  5:['Push','Pull','Legs','Upper','Lower'],
  6:['Push A','Pull A','Legs A','Push B','Pull B','Legs B'],
};
const SPLIT_MUSCLES = {
  'Full Body A':['Chest','Back','Legs','Core'],'Full Body B':['Legs','Shoulders','Arms','Glutes'],
  'Full Body C':['Chest','Back','Glutes','Arms','Core'],
  'Upper A':['Chest','Back','Shoulders','Arms'],'Lower A':['Legs','Glutes','Core'],
  'Upper B':['Chest','Back','Shoulders','Arms'],'Lower B':['Legs','Glutes','Core'],
  'Push':['Chest','Shoulders','Arms'],'Pull':['Back','Arms','Core'],'Legs':['Legs','Glutes','Core'],
  'Push A':['Chest','Shoulders','Arms'],'Pull A':['Back','Arms'],'Legs A':['Legs','Glutes'],
  'Push B':['Chest','Shoulders','Arms'],'Pull B':['Back','Arms','Core'],'Legs B':['Legs','Glutes','Core'],
  'Full Body D':['Legs','Shoulders','Arms','Core'],
  'Full Body E':['Back','Chest','Glutes','Core'],
  'Full Body F':['Chest','Back','Legs','Shoulders','Glutes'],
};
const SPLITS_FULLBODY = {
  2:['Full Body A','Full Body B'],
  3:['Full Body A','Full Body B','Full Body C'],
  4:['Full Body A','Full Body B','Full Body C','Full Body D'],
  5:['Full Body A','Full Body B','Full Body C','Full Body D','Full Body E'],
  6:['Full Body A','Full Body B','Full Body C','Full Body D','Full Body E','Full Body F'],
};
function resolveSplit(p){
  const pref = p.splitPref || 'auto';
  if(pref==='fullbody') return SPLITS_FULLBODY[p.days] || SPLITS_FULLBODY[3];
  if(pref==='classic') return SPLITS[p.days] || SPLITS[4];
  if(p.equip==='calisthenics' || p.equip==='bodyweight') return SPLITS_FULLBODY[p.days] || SPLITS_FULLBODY[3];
  return SPLITS[p.days] || SPLITS[4];
}

/* ================= PROGRESSION ENGINE (monthly program cycles) ================= */
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* Ordered easiest → hardest. Exercises in a chain upgrade/downgrade by PERFORMANCE, never random-swapped. */
const PROGRESSION_CHAINS = [
  ['Wall Push-Up','Kneeling Push-Up','Wide Push-Up','Push-Ups','Decline Push-Ups','Archer Push-Ups','Pseudo Planche Push-Up'],
  ['Wall Slides','Wall Angels','Pike Push-Ups','Handstand Hold','Wall Handstand Push-Up'],
  ['Bodyweight Squat','Squat Pulse','Cossack Squat','Assisted Pistol Squat','Shrimp Squat'],
  ['Walking Lunges','Curtsy Lunge','Bulgarian Split Squat'],
  ['Frog Pump','Glute Bridge','Single-Leg Glute Bridge'],
  ['Sliding Leg Curl','Nordic Curl Negative'],
  ['Floor Y-T-W Raise','Towel Door Row','Australian Row','Chin-Ups','Wide-Grip Pull-Ups','Muscle-Up Progression'],
  ['Bird Dog','Dead Bug','Flutter Kicks','Reverse Crunch','Russian Twists','V-Ups','Dragon Flag'],
  ['Plank','Side Plank','Side Plank Dips','Hollow Body Hold','L-Sit'],
  ['Bench Dips','Diamond Push-Ups'],
  ['Wall Sit','Jump Squat'],
];
function chainInfo(name){
  for(const chain of PROGRESSION_CHAINS){ const i=chain.indexOf(name); if(i>=0) return {chain, i}; }
  return null;
}
function equipAllowed(e, equip){
  if(equip==='gym') return true;
  if(equip==='dumbbells') return e.equip==='dumbbells'||e.equip==='bodyweight';
  if(equip==='calisthenics') return e.equip==='calisthenics'||e.equip==='bodyweight';
  return e.equip==='bodyweight'||e.equip===equip;
}
function monthCycle(p){
  if(!p) return {cycle:0, weekInCycle:0, isDeload:false};
  const start = p.programStart ? new Date(p.programStart+'T12:00:00') : (p.createdAt? new Date(p.createdAt+'T12:00:00') : new Date());
  const days = Math.max(0, Math.floor((Date.now()-start.getTime())/864e5));
  const cycle = Math.floor(days/28);
  const weekInCycle = Math.min(3, Math.floor((days%28)/7));
  return {cycle, weekInCycle, isDeload: weekInCycle===3};
}
/* Deload week: -1 set (min 2) and -30% hold time — where adaptation actually happens */
function cycleAdj(e, p){
  if(!monthCycle(p).isDeload) return e;
  return {...e, sets:Math.max(2, e.sets-1), timeMin:e.timeMin?Math.max(10,Math.round(e.timeMin*0.7)):null, timeMax:e.timeMin?Math.max(15,Math.round(e.timeMax*0.7)):null};
}
function perfFor(name, sinceDays=21){
  const since=new Date(Date.now()-sinceDays*864e5).toISOString().slice(0,10);
  const hits=[];
  [...state.workouts].filter(w=>w.date>=since).sort((a,b)=>a.date.localeCompare(b.date)).forEach(w=>{
    const d=(w.detail||[]).find(x=>x.name===name);
    if(d&&d.log&&d.log.length) hits.push(Math.max(...d.log.map(s=>+s.r||0)));
  });
  return hits;
}
/* ---- Level gating: beginners earn hard moves through chains, never start with them ---- */
const DIFF_RANK = {beginner:1, intermediate:2, advanced:3};
const LEVEL_MAX = {beginner:1, intermediate:2, advanced:3};
function gateExercise(e, p){
  const max = LEVEL_MAX[p.level] || 2;
  if((DIFF_RANK[e.diff]||3) <= max) return e;
  const ci = chainInfo(e.name);
  if(ci){
    for(const n of ci.chain){ const m=EXBYNAME[n]; if(m && (DIFF_RANK[m.diff]||3)<=max && equipAllowed(m,p.equip)) return m; }
  }
  const alts = EXERCISES.filter(x=>x.muscle===e.muscle && x.name!==e.name && (DIFF_RANK[x.diff]||3)<=max && equipAllowed(x,p.equip) && !chainInfo(x.name));
  return alts.length ? alts[0] : e;
}
function evalChainStep(name, target){ /* +1 promote, -1 demote, 0 stay */
  const ci=chainInfo(name); if(!ci || target==null) return 0;
  const hits=perfFor(name); if(hits.length<2) return 0;
  const recent=hits.slice(-3);
  const top = target.timeMax!=null ? target.timeMax : target.repsMax;
  const bottom = target.repsMin||0;
  if(recent.filter(h=>h>=top).length>=2 && ci.i<ci.chain.length-1) return 1;
  if(recent.filter(h=>h<bottom).length>=2 && ci.i>0) return -1;
  return 0;
}

/* ================= STATE ================= */
const LS = {profile:'pulse_profile_v1',photos:'pulse_photos_v1',logs:'pulse_logs_v1',measures:'pulse_measures_v1',plan:'pulse_plan_v1',workouts:'pulse_workouts_v1',habits:'pulse_habits_v1',future:'pulse_future_v1',offline:'pulse_offline_mode'};
let state = {profile:null, photos:[], logs:[], measures:[], plan:null, workouts:[], habits:[], future:[]};
let pendingPhoto = null, currentWorkout = null, logMode = 'weight', camStream = null, restInt = null;
let client = null, user = null, pendingName = null, localSnapshot = null;

function loadState(){
  try{
    state.profile = JSON.parse(localStorage.getItem(LS.profile)) || null;
    state.photos = JSON.parse(localStorage.getItem(LS.photos)) || [];
    state.logs = JSON.parse(localStorage.getItem(LS.logs)) || [];
    state.measures = JSON.parse(localStorage.getItem(LS.measures)) || [];
    state.plan = JSON.parse(localStorage.getItem(LS.plan)) || null;
    state.workouts = JSON.parse(localStorage.getItem(LS.workouts)) || [];
    state.habits = JSON.parse(localStorage.getItem(LS.habits)) || [];
    if(!Array.isArray(state.habits)) state.habits = [];
    state.future = JSON.parse(localStorage.getItem(LS.future)) || [];
    if(!Array.isArray(state.future)) state.future = [];
  }catch(e){ /* fresh */ }
}
function saveAll(){
  localStorage.setItem(LS.profile, JSON.stringify(state.profile));
  localStorage.setItem(LS.photos, JSON.stringify(state.photos));
  localStorage.setItem(LS.logs, JSON.stringify(state.logs));
  localStorage.setItem(LS.measures, JSON.stringify(state.measures));
  localStorage.setItem(LS.plan, JSON.stringify(state.plan));
  localStorage.setItem(LS.workouts, JSON.stringify(state.workouts));
  localStorage.setItem(LS.habits, JSON.stringify(state.habits));
  localStorage.setItem(LS.future, JSON.stringify(state.future.slice(-2)));
}
const $ = id => document.getElementById(id);
const todayStr = () => new Date().toISOString().slice(0,10);
const fmtDate = d => new Date(d+'T12:00:00').toLocaleDateString('en-ZA',{day:'numeric',month:'short',year:'numeric'});
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function toast(msg){ const t=$('toast'); t.textContent=msg; t.classList.remove('hidden'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.add('hidden'),3200); }
function confetti(){ const c=$('confetti'); c.classList.remove('hidden'); setTimeout(()=>c.classList.add('hidden'),1600); }

/* ================= CLOUD SYNC (Supabase) ================= */
function setSync(mode){
  const pill=$('syncPill'); if(!pill) return;
  pill.className='sync-pill '+(mode==='synced'?'ok':mode==='offline'?'off':'');
  pill.title={synced:'All changes saved to your account',syncing:'Syncing…',offline:'Cloud unreachable — changes kept on this device',local:'Offline mode — no account connected'}[mode];
  pill.textContent={synced:'☁️',syncing:'⏳',offline:'⚠️',local:'📴'}[mode];
}
const cloudReady = () => !!(client && user);

async function upsertProfileRow(){
  const p=state.profile; if(!p||!cloudReady()) return;
  await client.from('profiles').upsert({user_id:user.id,name:p.name,age:p.age,sex:p.sex,goal:p.goal,focus:p.focus,level:p.level,equip:p.equip,days:p.days,split_pref:p.splitPref||'auto',program_start:p.programStart||todayStr(),last_cycle:p.lastCycle||0,height:p.height,weight:p.weight,waist:p.waist,chest:p.chest,updated_at:new Date().toISOString()});
}
async function upsertPlanRow(){
  if(!cloudReady()) return;
  await client.from('plans').upsert({user_id:user.id,plan:state.plan||[],updated_at:new Date().toISOString()});
}
async function upsertPhotoRow(ph){
  if(!cloudReady()) return;
  await client.from('photos').upsert({id:ph.id,user_id:user.id,date:ph.date,data_url:ph.dataUrl,weight:ph.weight,note:ph.note||''});
}
async function upsertMeasureRow(m){
  if(!cloudReady()) return;
  await client.from('measurements').upsert({id:m.date,user_id:user.id,date:m.date,weight:m.weight,chest:m.chest,waist:m.waist,arms:m.arms,thighs:m.thighs,hips:m.hips});
}
async function upsertWorkoutRow(w){
  if(!cloudReady()) return;
  await client.from('workouts').upsert({id:w.id,user_id:user.id,date:w.date,plan_day_id:w.planDayId,title:w.title,volume:w.volume,sets:w.sets,detail:w.detail||[]});
}
async function syncAll(){
  if(!cloudReady()){ setSync('local'); return; }
  setSync('syncing');
  try{
    await upsertProfileRow(); await upsertPlanRow();
    for(const m of state.measures) await upsertMeasureRow(m);
    for(const w of state.workouts) await upsertWorkoutRow(w);
    for(const p of state.photos) await upsertPhotoRow(p);
    for(const f of state.future) await upsertFutureRow(f);
    for(const h of state.habits) await client.from('habits').upsert({id:user.id+':'+h.date,user_id:user.id,date:h.date,items:h.items});
    setSync('synced');
  }catch(e){ console.warn('sync failed',e); setSync('offline'); }
}
function guard(promise, quiet){
  if(!promise) return Promise.resolve();
  return promise.then(({error})=>{
    if(error){ console.warn('Supabase error:', error.message); if(!quiet){ setSync('offline'); toast('⚠️ Sync failed — data kept on this device'); } throw error; }
    setSync('synced');
  }).catch(e=>{ if(!quiet) setSync('offline'); });
}

async function loadFromCloud(){
  if(!cloudReady()) return;
  setSync('syncing');
  const [prof, pho, mea, wor, pln, hab, fut] = await Promise.all([
    client.from('profiles').select('*').eq('user_id',user.id).maybeSingle(),
    client.from('photos').select('*').eq('user_id',user.id).order('date'),
    client.from('measurements').select('*').eq('user_id',user.id).order('date'),
    client.from('workouts').select('*').eq('user_id',user.id).order('date'),
    client.from('plans').select('*').eq('user_id',user.id).maybeSingle(),
    client.from('habits').select('*').eq('user_id',user.id).order('date'),
    client.from('future_self').select('*').eq('user_id',user.id).order('date',{ascending:false}).limit(5),
  ]);
  if(prof.data){
    state.profile = {name:prof.data.name||'Athlete',age:prof.data.age||28,sex:prof.data.sex||'male',goal:prof.data.goal||'muscle',
      focus:Array.isArray(prof.data.focus)?prof.data.focus:['Chest','Back','Legs'],level:prof.data.level||'beginner',equip:prof.data.equip||'gym',
      days:prof.data.days||4,splitPref:prof.data.split_pref||'auto',programStart:prof.data.program_start||prof.data.created_at?.slice(0,10)||todayStr(),lastCycle:prof.data.last_cycle||0,height:prof.data.height,weight:prof.data.weight,waist:prof.data.waist,chest:prof.data.chest,createdAt:todayStr()};
  }
  state.photos = (pho.data||[]).map(r=>({id:r.id,date:r.date,dataUrl:r.data_url,weight:r.weight,note:r.note||''}));
  state.measures = (mea.data||[]).map(r=>({id:r.date,date:r.date,weight:r.weight,chest:r.chest,waist:r.waist,arms:r.arms,thighs:r.thighs,hips:r.hips}));
  state.workouts = (wor.data||[]).map(r=>({id:r.id,date:r.date,planDayId:r.plan_day_id,title:r.title,volume:r.volume,sets:r.sets,detail:r.detail||[]}));
  state.plan = pln.data?.plan || null;
  state.habits = (hab.data||[]).map(r=>({id:r.id,date:r.date,items:Array.isArray(r.items)?r.items:[]}));
  state.future = (fut.data||[]).map(r=>({id:r.id,date:r.date,sourceDataUrl:r.source_data_url,resultDataUrl:r.result_data_url,note:r.note})).sort((a,b)=>a.date.localeCompare(b.date));
  if(state.profile && (!state.plan || planNeedsRebuild(state.profile))){
    state.plan = generatePlan(state.profile);
    if(cloudReady()) upsertPlanRow();
  }
  saveAll();
}
function hasLocalData(){ return !!(localSnapshot && localSnapshot.profile); }
async function pushLocalToCloud(){
  state = JSON.parse(JSON.stringify(localSnapshot));
  if(!state.plan || planNeedsRebuild(state.profile)) state.plan = generatePlan(state.profile);
  saveAll(); await syncAll();
  toast('☁️ Imported your local data into your account');
}

/* ================= BOOT / ROUTES ================= */
function showOnboarding(prefillName){
  $('authScreen').classList.add('hidden'); $('app').classList.add('hidden');
  $('onboarding').classList.remove('hidden');
  if(prefillName) $('obName').value = prefillName;
}
function showAuthScreen(){
  $('app').classList.add('hidden'); $('onboarding').classList.add('hidden');
  $('authScreen').classList.remove('hidden');
}
function enterLocalApp(){
  $('authScreen').classList.add('hidden'); $('onboarding').classList.add('hidden');
  $('app').classList.remove('hidden');
  if(state.profile && (!state.plan || planNeedsRebuild(state.profile))) state.plan = generatePlan(state.profile);
  setSync(cloudReady()?'synced':'local');
  renderAll();
}
async function enterCloudApp(isNewSignup){
  $('authScreen').classList.add('hidden');
  try{
    await loadFromCloud();
    if(!state.profile){
      if(hasLocalData()){ await pushLocalToCloud(); $('app').classList.remove('hidden'); renderAll(); return; }
      showOnboarding(isNewSignup ? (pendingName||'') : (user.email||'').split('@')[0]);
      return;
    }
    $('app').classList.remove('hidden'); renderAll();
  }catch(e){
    console.warn('cloud load failed', e); setSync('offline');
    toast('⚠️ Couldn\'t reach the cloud — showing local data');
    enterLocalApp();
  }
}

/* ================= AUTH ================= */
let authMode = 'signin';
function setAuthMode(m){
  authMode = m;
  $('tabSignin').classList.toggle('on', m==='signin');
  $('tabSignup').classList.toggle('on', m==='signup');
  $('authNameWrap').classList.toggle('hidden', m==='signin');
  $('authSubmit').textContent = m==='signin' ? 'Sign in' : 'Create my account';
  $('authTitle').innerHTML = m==='signin' ? 'Welcome <span class="lime">back.</span>' : 'Start your <span class="lime">transformation.</span>';
  $('authSubtitle').textContent = m==='signin' ? 'Sign in to sync your photos, workouts & progress across devices.' : 'Free account. Your photos & logs stay private to you.';
  $('authError').classList.add('hidden');
}
function showAuthError(msg){ const el=$('authError'); el.textContent=msg; el.classList.remove('hidden'); }
function authBtnBusy(busy){ const b=$('authSubmit'); b.disabled=busy; if(busy){ b.dataset.old=b.textContent; b.textContent='Please wait…'; } else b.textContent=b.dataset.old||authMode; }

async function doAuth(){
  const email=$('authEmail').value.trim(), pass=$('authPass').value;
  if(!email || !pass){ showAuthError('Enter your email and password.'); return; }
  if(authMode==='signup' && pass.length<6){ showAuthError('Password must be at least 6 characters.'); return; }
  authBtnBusy(true);
  try{
    if(authMode==='signin'){
      const {error} = await client.auth.signInWithPassword({email, password:pass});
      if(error){
        if((error.message||'').toLowerCase().includes('not confirmed')){ showVerify(email, '📧 Your email isn\'t verified yet. Click the link we sent you, then continue.'); authBtnBusy(false); return; }
        throw error;
      }
      const {data:{session}} = await client.auth.getSession();
      user = session.user;
      await enterCloudApp(false);
      toast('👋 Welcome back!');
    }else{
      pendingName = $('authName').value.trim();
      const {data, error} = await client.auth.signUp({email, password:pass});
      if(error) throw error;
      if(data.session){
        user = data.user;
        await enterCloudApp(true);
        toast('🎉 Account created — let\'s set you up!');
      }else{
        showVerify(email, '📧 Almost there! We sent a verification link to your inbox.');
        authBtnBusy(false); return;
      }
    }
  }catch(e){
    showAuthError(e.message || 'Something went wrong — try again.');
  }
  authBtnBusy(false);
}
async function doReset(){
  const email=$('authEmail').value.trim();
  if(!email){ showAuthError('Enter your email above first, then tap forgot password.'); return; }
  authBtnBusy(true);
  try{
    const {error} = await client.auth.resetPasswordForEmail(email);
    if(error) throw error;
    $('authError').classList.add('hidden');
    toast('📧 Reset link sent — check your inbox');
  }catch(e){ showAuthError(e.message); }
  authBtnBusy(false);
}
async function doGoogle(){
  if(!client){ showAuthError('Cloud unavailable — try again later.'); return; }
  try{
    const {error} = await client.auth.signInWithOAuth({provider:'google', options:{redirectTo: window.location.origin}});
    if(error) throw error;
  }catch(e){
    showAuthError('Google sign-in is not configured yet. One-time setup: in Supabase Dashboard → Authentication → Providers → Google, paste your Google OAuth Client ID + Secret (free at console.cloud.google.com → OAuth consent + credentials). Until then, use email sign-in or the magic link below.');
  }
}
async function doMagic(){
  const email=$('authEmail').value.trim();
  if(!email){ showAuthError('Type your email above first, then tap "Email me a sign-in link".'); return; }
  authBtnBusy(true);
  try{
    const {error} = await client.auth.signInWithOtp({email, options:{redirectTo: window.location.origin}});
    if(error) throw error;
    $('authError').classList.add('hidden');
    showVerify(email, '✉️ Magic link sent! Open it on this device to sign in instantly.');
  }catch(e){ showAuthError(e.message||'Could not send the link.'); }
  authBtnBusy(false);
}
function showVerify(email, msg){
  $('authFormWrap').classList.add('hidden');
  $('verifyPanel').classList.remove('hidden');
  $('vpEmail').textContent = email;
  const p=$('verifyPanel').querySelector('p');
  if(msg) p.innerHTML = msg+'<br><br>Then press the button below.';
}
function backToAuth(){
  $('verifyPanel').classList.add('hidden');
  $('authFormWrap').classList.remove('hidden');
  $('authError').classList.add('hidden');
  authBtnBusy(false);
}
async function resendVerification(){
  const email=$('vpEmail').textContent;
  try{
    await client.auth.resend({type:'signup', email});
    toast('📧 Verification email re-sent — check spam too');
  }catch(e){ toast(e.message||'Could not resend — wait a minute and try again'); }
}
async function checkVerified(){
  authBtnBusy(true);
  try{
    const {data:{session}} = await client.auth.getSession();
    if(session?.user){
      user = session.user;
      $('verifyPanel').classList.add('hidden');
      $('authFormWrap').classList.remove('hidden');
      await enterCloudApp(false);
      toast('✅ Email verified — welcome in!');
    } else {
      toast('Not verified yet — tap the link in your inbox first, then press Continue.');
    }
  }catch(e){ toast('Something went wrong — try again'); }
  authBtnBusy(false);
}
async function signOut(){
  if(client){ await client.auth.signOut(); }
  localStorage.removeItem(LS.offline);
  location.reload();
}
function continueOffline(){
  localStorage.setItem(LS.offline,'1');
  if(state.profile){ enterLocalApp(); } else { showOnboarding(); }
}
function goAccount(){
  localStorage.removeItem(LS.offline);
  setAuthMode('signin'); showAuthScreen();
}

/* ================= ONBOARDING ================= */
let ob = {sex:'male',goal:'muscle',focus:['Chest','Back','Legs'],level:'beginner',equip:'gym',days:4,split:'auto'};
function segInit(id, key){
  if(!$(id)) return;
  $(id).querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
    $(id).querySelectorAll('button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); ob[key]=b.dataset.v;
  }));
}
function chipInit(el, selected, max){
  el.innerHTML = Object.keys(FOCUS_LABELS).map(m=>`<button type="button" class="chip ${selected.includes(m)?'on':''}" data-m="${m}">${FOCUS_LABELS[m]}</button>`).join('');
  el.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>{
    const m=c.dataset.m; const i=ob.focus.indexOf(m);
    if(i>=0){ ob.focus.splice(i,1); c.classList.remove('on'); }
    else{ if(ob.focus.length>=max){ toast('Pick up to '+max+' focus muscles'); return; } ob.focus.push(m); c.classList.add('on'); }
  }));
}
function obNext(step){
  document.querySelectorAll('.ob-step').forEach(s=>s.classList.toggle('hidden', +s.dataset.step!==step));
  $('obBar').style.width = (step*25)+'%';
}
async function finishOnboarding(skip){
  const num = id => { const v=parseFloat($(id).value); return isNaN(v)?null:v; };
  state.profile = {
    name: $('obName').value.trim() || pendingName || 'Athlete',
    age: num('obAge')||28, sex: ob.sex, goal: ob.goal, focus:[...ob.focus],
    level: ob.level, equip: ob.equip, days: +ob.days, splitPref: ob.split||'auto',
    height: num('obHeight'), weight: num('obWeight'), waist: num('obWaist'), chest: num('obChest'),
    programStart: todayStr(), lastCycle: 0,
    createdAt: todayStr(),
  };
  if(state.profile.weight) state.measures.push({id:todayStr(),date:todayStr(),weight:state.profile.weight,chest:state.profile.chest,waist:state.profile.waist,arms:null,thighs:null,hips:null});
  state.plan = generatePlan(state.profile);
  saveAll();
  $('onboarding').classList.add('hidden'); $('app').classList.remove('hidden');
  renderAll(); toast('⚡ Your plan is ready — let\'s go!');
  await syncAll();
}
function segVal(id){ const b=$(id).querySelector('button.on'); return b?b.dataset.v:null; }

/* ================= PLAN GENERATOR ================= */
function pickExercises(muscles, equip, count, used, opts={}){
  const inPool = e => equipAllowed(e, equip);
  const maxRank = LEVEL_MAX[opts.level] || 2;
  const pool = EXERCISES.filter(e=>muscles.includes(e.muscle) && inPool(e) && (DIFF_RANK[e.diff]||3)<=maxRank);
  const rng = opts.rng || (()=>0); // deterministic by default; Math.random when shuffling
  const avoid = opts.avoid || new Set();
  const sorted = pool.slice().sort((a,b)=> (a.equip===equip?-1:0)-(b.equip===equip?-1:0));
  const out=[]; const seen=new Set(used||[]);
  const perMuscle={}; const cap = Math.max(2, Math.ceil(count/3)); // spread the day across muscles
  // pass 1: prefer fresh exercises not in the previous program (monthly variety), respecting equip order
  for(const pass of [0,1,2]){
    for(const e of sorted){
      if(out.length>=count) break;
      if(seen.has(e.name)) continue;
      if(pass<2 && (perMuscle[e.muscle]||0)>=cap) continue;
      if(pass===0 && (avoid.has(e.name) || e.equip!==equip && equip!=='gym')) continue;
      if(pass===1 && avoid.has(e.name)) continue;
      if(pass===2 && rng()>=0.85) continue;
      out.push(e); seen.add(e.name); perMuscle[e.muscle]=(perMuscle[e.muscle]||0)+1;
    }
    if(out.length>=count) break;
  }
  if(out.length<count) for(const e of EXERCISES){ if(out.length>=count) break; if(!seen.has(e.name) && muscles.includes(e.muscle) && inPool(e) && (DIFF_RANK[e.diff]||3)<=maxRank){ out.push(e); seen.add(e.name);} }
  return out;
}
function generatePlan(p, opts={}){
  const split = resolveSplit(p);
  const g = GOAL_INFO[p.goal];
  const [setsBase, repsMinBase, repsMaxBase] = g.sets[p.level];
  const mc = monthCycle(p);
  const cycle = opts.cycle ?? mc.cycle;
  const rest = Math.max(45, g.rest - cycle*10); // density progression: rest drops 10s per month
  const sets = mc.isDeload && !opts.skipDeload ? Math.max(2, setsBase-1) : setsBase;
  const used=[];
  const rng = opts.rng || (()=>0);
  const avoid = opts.avoid || new Set();
  return split.map((title,i)=>{
    const muscles = SPLIT_MUSCLES[title] || ['Full Body'];
    const ordered = [...p.focus.filter(f=>muscles.includes(f)), ...muscles.filter(m=>!p.focus.includes(m))];
    const exs = pickExercises(ordered, p.equip, p.days>=5?5:6, used, {rng, avoid, level:p.level});
    const gated=[]; const seenG=new Set();
    for(const e of exs){
      const ge=gateExercise(e,p);
      if(!seenG.has(ge.name)){ gated.push(ge); seenG.add(ge.name); }
    }
    if(gated.length<3){
      const fill=pickExercises(ordered, p.equip, gated.length+2, used.concat(gated.map(g=>g.name)), {rng, avoid, level:p.level});
      for(const e of fill){ const ge=gateExercise(e,p); if(!seenG.has(ge.name)){ gated.push(ge); seenG.add(ge.name); } if(gated.length>=3) break; }
    }
    gated.forEach(e=>used.push(e.name));
    return {
      id:'d'+i, title, dayLabel:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]||'Day '+(i+1),
      focus: ordered.slice(0,3).join(' · '),
      exercises: gated.map(e=>({name:e.name,muscle:e.muscle,equip:e.equip,cue:e.cue,diff:e.diff,sets,repsMin:e.iso?null:repsMinBase,repsMax:e.iso?null:repsMaxBase,
        timeMin:e.iso?e.tMin:null,timeMax:e.iso?e.tMax:null,rest:e.iso?Math.min(rest,60):rest})),
    };
  });
  p.planMeta={v:2,level:p.level,goal:p.goal,equip:p.equip,days:p.days};
}
function planNeedsRebuild(p){
  if(!p) return false;
  const m=p.planMeta;
  return !m || m.v!==2 || m.level!==p.level || m.goal!==p.goal || m.equip!==p.equip || m.days!==p.days;
}
/* Monthly program check: on a new 28-day cycle, promote/demote chained exercises
   by performance, swap ~30% of non-chained exercises for fresh stimulus. */
async function checkProgramCycle(){
  const p=state.profile; if(!p||!state.plan) return;
  if(!p.programStart){ p.programStart=p.createdAt||todayStr(); p.lastCycle=p.lastCycle||0; saveAll(); }
  const mc=monthCycle(p);
  if(mc.cycle <= (p.lastCycle||0)) return;
  const promotions=[], demotions=[];
  const repl={};
  state.plan.forEach(d=>d.exercises.forEach(e=>{
    if(repl[e.name]!==undefined) return;
    const verdict=evalChainStep(e.name, e);
    if(verdict!==0){
      const ci=chainInfo(e.name);
      const nextName=ci.chain[ci.i+verdict];
      const next=EXBYNAME[nextName];
      // promotions are earned one rung at a time, but never leapfrog past level+1 (beginner → intermediate max)
      const allowed = next && equipAllowed(next, p.equip) && nextName!==e.name
        && (DIFF_RANK[next.diff]||3) <= (LEVEL_MAX[p.level]||2)+1;
      if(allowed){
        repl[e.name]=next;
        (verdict===1?promotions:demotions).push({from:e.name,to:nextName});
        return;
      }
    }
    // monthly variety for non-chained exercises (~30%)
    if(!chainInfo(e.name) && mulberry32(mc.cycle*7919 + e.name.length*131)()<0.3){
      const inPlan=new Set(state.plan.flatMap(dd=>dd.exercises.map(x=>x.name)));
      const alts=EXERCISES.filter(x=>x.muscle===e.muscle && x.name!==e.name && !inPlan.has(x.name) && equipAllowed(x,p.equip) && !chainInfo(x.name) && (DIFF_RANK[x.diff]||3) <= (LEVEL_MAX[p.level]||2));
      if(alts.length){ const pick=alts[Math.floor(Math.random()*alts.length)]; repl[e.name]=pick; }
    }
  }));
  if(Object.keys(repl).length){
    state.plan=state.plan.map(d=>({...d, exercises:d.exercises.map(e=> repl[e.name]? {...e, name:repl[e.name].name, cue:repl[e.name].cue, equip:repl[e.name].equip, muscle:repl[e.name].muscle} : e)}));
  }
  p.lastCycle=mc.cycle;
  saveAll();
  state.coachUpgrade={month:mc.cycle+1, promotions, demotions, varied:Object.keys(repl).length};
  renderAll(); toast(`🎉 Coach Pulse upgraded your program — Month ${mc.cycle+1}!`);
  await syncAll();
}
async function regeneratePlan(){
  if(!state.profile) return;
  const p=state.profile;
  const prevNames=new Set((state.plan||[]).flatMap(d=>d.exercises.map(e=>e.name)));
  p.programStart=todayStr(); p.lastCycle=0; // fresh cycle with the new program
  state.plan=generatePlan(p, {rng:Math.random, avoid:prevNames});
  saveAll(); renderAll(); toast('↻ Fresh program generated — new exercise mix, month 1 restarts');
  await syncAll();
}

/* ================= LOOKMAX MODE ================= */
const HABITS = [
  {k:'sleep',l:'😴 Sleep 8 hours',d:'Growth hormone peaks in deep sleep — the #1 looks-max lever'},
  {k:'water',l:'💧 Drink 3L water',d:'Skin hydration, kills false hunger, better lifts'},
  {k:'mew',l:'🦷 Mew all day (tongue on palate)',d:'Jawline posture — teeth together, lips sealed, breathe through the nose'},
  {k:'posture',l:'🧍 Posture check ×10',d:'Chin tuck + shoulders back, every time you pick up your phone'},
  {k:'sun',l:'☀️ 20 min sunlight',d:'Vitamin D, circadian rhythm, healthy skin tone'},
  {k:'nosugar',l:'🍭 Zero processed sugar',d:'Clear skin + fastest fat-loss accelerator'},
  {k:'skincare',l:'🧼 Cleanse + moisturise + SPF',d:'Consistency beats expensive products'},
  {k:'cold',l:'🚿 Finish your shower cold',d:'Circulation, alertness, one discipline rep before 9am'},
];
const LOOK_TIPS = [
  'Jawline is made in the kitchen: your face sharpens as body-fat drops. Track weight + waist, the mirror follows.',
  'Forward-neck posture costs you centimetres of visible jaw. Chin tucks daily = instant profile upgrade.',
  'Photos: light from a window above eye level, jaw forward then slightly down — definition shows instantly.',
  'Sleep is when your face recovers. 8 hours beats any cream on the market.',
  'Rounded shoulders hide your chest and traps. The posture protocol opens you up in weeks.',
  'Water + no sugar for 14 days and your skin tells you thank you.',
  'Consistency is the whole secret: boring daily habits beat intense bursts. Streaks compound like interest.',
];
const POSTURE_ROUTINE = ['Chin Tucks','Wall Angels','Thoracic Extension','Doorway Chest Stretch','Dead Bug'];
function todayHabit(){ const t=todayStr(); let h=state.habits.find(x=>x.date===t); if(!h){ h={id:t,date:t,items:[]}; state.habits.push(h); } return h; }
function habitStreak(){
  const done=new Set(state.habits.filter(h=>h.items.length>=5).map(h=>h.date));
  let s=0; const d=new Date(); if(!done.has(todayStr())) d.setDate(d.getDate()-1);
  while(done.has(d.toISOString().slice(0,10))){ s++; d.setDate(d.getDate()-1); }
  return s;
}
function toggleHabit(k){
  const h=todayHabit();
  const i=h.items.indexOf(k);
  if(i>=0) h.items.splice(i,1); else h.items.push(k);
  saveAll(); renderLooks(); renderDashboard();
  if(cloudReady()) guard(client.from('habits').upsert({id:user.id+':'+h.date,user_id:user.id,date:h.date,items:h.items}));
  const all=HABITS.length===h.items.length;
  if(all) confetti(), toast('✨ Perfect looks-max day! The grind is showing.');
}
function renderLooks(){
  const p=state.profile; if(!p) return;
  $('habitDateBadge').textContent = fmtDate(todayStr());
  // habits
  const h=todayHabit();
  $('habitList').innerHTML = HABITS.map(x=>`
    <label class="habit-row ${h.items.includes(x.k)?'done':''}">
      <input type="checkbox" ${h.items.includes(x.k)?'checked':''} onchange="toggleHabit('${x.k}')">
      <span class="habit-main">${x.l}<small>${x.d}</small></span>
    </label>`).join('');
  const streak=habitStreak();
  $('habitStreakBadge').textContent = '🔥 '+streak;
  const week=new Date(Date.now()-7*864e5).toISOString().slice(0,10);
  const last7=state.habits.filter(x=>x.date>=week);
  const avg=last7.length?Math.round(last7.reduce((s,x)=>s+x.items.length,0)/last7.length/ HABITS.length *100):0;
  $('habitStats').innerHTML=`<div class="chart-stats"><span>Streak <b>${streak} day${streak===1?'':'s'}</b></span><span>Today <b>${h.items.length}/${HABITS.length}</b></span><span>7-day avg <b>${avg}%</b></span></div><p class="muted small" style="margin-top:10px">A day counts when 5+ habits are done. ${avg>=70?'Elite consistency — your face and frame are compounding 📈':'Aim for 70%+ — the mirror notices in 2 weeks.'}</p>`;
  // coach look tip of the day
  const tip=LOOK_TIPS[Math.floor(Date.now()/864e5)%LOOK_TIPS.length];
  $('looksCoach').innerHTML=`<div class="card coach-card"><div class="coach-head"><div class="coach-avatar">🧑‍🏫</div><div><b class="coach-name">COACH PULSE</b><br><small class="muted">Looks-max tip of the day</small></div></div><p class="coach-msg">✨ ${tip}</p></div>`;
  // face tracker
  const ms=[...state.measures].sort((a,b)=>a.date.localeCompare(b.date));
  const lastM=ms[ms.length-1];
  const el=$('faceTracker');
  if(!lastM||!lastM.weight){ el.innerHTML='<p class="muted">Log your weight + waist (Progress tab) and I\'ll project exactly when your face leans out.</p>'; }
  else{
    const w=lastM.weight, h=p.height||175;
    const bmi=w/((h/100)**2);
    let bf=null;
    const waist=lastM.waist, chest=lastM.chest;
    if(waist&&chest){ const ratio=waist/chest; bf=Math.round((p.sex==='male'?(ratio*38-14):(ratio*42-20))+(bmi-22)*0.6); bf=Math.max(6,Math.min(38,bf)); }
    const targetBF = p.sex==='female'?21:13;
    const wms=ms.filter(m=>m.weight);
    let rate=0.5;
    if(wms.length>=3){ const first=wms[0], lastW=wms[wms.length-1]; const weeks=Math.max(1,(new Date(lastW.date)-new Date(first.date))/(7*864e5)); rate=(first.weight-lastW.weight)/weeks; }
    if(bf!=null){
      const kgToLose=Math.max(0,(bf-targetBF)/100*w);
      const weeks=rate>0.05?Math.ceil(kgToLose/rate):null;
      const prog=Math.max(0,Math.min(100,Math.round((1-Math.max(0,bf-targetBF)/Math.max(1,(30-targetBF)))*100)));
      el.innerHTML=`<div class="chart-stats"><span>Body fat <b>${bf}%</b></span><span>Rate <b>${rate>0?'-'+rate.toFixed(1):'+'+Math.abs(rate).toFixed(1)} kg/wk</b></span><span>Goal <b>${targetBF}%</b></span></div>
      <div class="face-bar"><i style="width:${prog}%"></i></div>
      <p class="coach-msg" style="margin-top:10px">${bf<=targetBF?`🎯 <b>You're at jawline territory (${bf}% BF).</b> Now it's posture + photography — and the habits panel.`:weeks?`Estimated <b>${weeks} week${weeks===1?'':'s'}</b> to visible jawline definition at your current pace (~${kgToLose.toFixed(1)} kg to go). ${rate<=0.05?'Start a slight deficit — Coach\'s calorie target in your analysis is your guide.':'Keep going exactly as you are.'}`:'Weigh in 2+ times to project your face-lean timeline.'}</p>`;
    } else el.innerHTML='<p class="muted">Add waist + chest measurements to unlock the face-lean projection.</p>';
  }
  // posture routine
  $('postureList').innerHTML=POSTURE_ROUTINE.map(n=>{ const e=EXBYNAME[n]; if(!e) return ''; return `
    <div class="ex-row">${exImg(n,'ex-thumb')}
      <div class="ex-info"><b class="ex-link" onclick="openExDetail('${esc(n)}')">${esc(n)} ›</b><small>${esc(e.cue)}</small></div>
    </div>`; }).join('');
  renderFuture();
}
function startRoutine(title, names){
  const p=state.profile; if(!p) return;
  const holds={'Thoracic Extension':[30,45],'Doorway Chest Stretch':[30,45],'Wall Angels':[20,40],'Chin Tucks':[30,45]};
  const exercises=names.map(n=>{ const e=EXBYNAME[n]; if(!e) return null;
    const hold=holds[n];
    return {name:e.name,muscle:e.muscle,equip:e.equip,cue:e.cue,sets:hold?2:2,repsMin:hold?null:10,repsMax:hold?null:15,timeMin:hold?hold[0]:null,timeMax:hold?hold[1]:null,rest:30}; }).filter(Boolean);
  currentWorkout={dayId:'look', title, exercises:exercises.map(e=>({...e, log:Array.from({length:e.sets},()=>({weight:'',reps:'',done:false}))}))};
  $('wmTitle').textContent=title; $('wmSub').textContent='Boring daily reps — posture is a habit, not a workout';
  renderWorkoutModal(); $('workoutModal').classList.remove('hidden');
}
function startPostureRoutine(){ startRoutine('🧍 Posture Protocol', POSTURE_ROUTINE); }

/* ---- Future Self: photo → AI projection of what the protocol builds ---- */
const FUTURE_NOTE = 'Sharper jawline, upright neck, clear skin, healthy glow — what weeks of the protocol + daily habits build on your frame. AI projection for motivation; nobody sees these but you.';
function wireFutureInput(id){
  const el=$(id); if(!el) return;
  el.addEventListener('change', e=>{
    const f=e.target.files[0]; if(!f) return;
    const r=new FileReader();
    r.onload=()=>handleFutureFile(r.result);
    r.readAsDataURL(f);
    e.target.value='';
  });
}
function futureInputsHTML(){ return `
  <label class="btn-primary file-btn">📷 Take photo<input type="file" id="futureCamInput" accept="image/*" capture="environment" hidden></label>
  <label class="btn-ghost file-btn">🖼️ From gallery<input type="file" id="futureGalInput" accept="image/*" hidden></label>`; }
function wireFutureInputs(){ wireFutureInput('futureCamInput'); wireFutureInput('futureGalInput'); }
async function handleFutureFile(dataUrl){
  if(!state.profile) return;
  const compressed=await compressImage(dataUrl, 720, 0.8);
  const date=todayStr();
  const id=(user? user.id : 'local')+':'+date;
  const row={id, date, sourceDataUrl:compressed, resultDataUrl:null, note:null};
  const i=state.future.findIndex(x=>x.date===date);
  if(i>=0) state.future[i]=row; else state.future.push(row);
  saveAll(); renderLooks();
  toast('🔮 Submitted! Coach is conjuring your future self…');
  if(cloudReady()){ await guard(upsertFutureRow(row)); }
  else toast('📴 Saved on this device — sign in so Coach\'s lab can reach it');
}
function upsertFutureRow(row){
  if(!cloudReady()) return Promise.resolve();
  return client.from('future_self').upsert({id:row.id,user_id:user.id,date:row.date,source_data_url:row.sourceDataUrl,result_data_url:row.resultDataUrl||null,status:row.resultDataUrl?'done':'pending',note:row.note||null});
}
async function checkFutureLab(){
  if(!cloudReady()){ toast('📴 Sign in so Coach can deliver your projection'); return; }
  setSync('syncing');
  try{
    const {data,error}=await client.from('future_self').select('*').eq('user_id',user.id).order('date',{ascending:false}).limit(5);
    if(error) throw error;
    state.future=(data||[]).map(r=>({id:r.id,date:r.date,sourceDataUrl:r.source_data_url,resultDataUrl:r.result_data_url,note:r.note})).sort((a,b)=>a.date.localeCompare(b.date));
    saveAll(); setSync('synced'); renderLooks();
    const latest=state.future[state.future.length-1];
    if(latest&&latest.resultDataUrl){ confetti(); toast('✨ Your future self is ready!'); }
    else if(latest) toast('⏳ Still in the lab — give it a few minutes');
  }catch(e){ console.warn(e); setSync('offline'); toast('⚠️ Couldn\'t reach the lab'); }
}
function renderFuture(){
  const el=$('futureBody'); if(!el) return;
  const row=state.future[state.future.length-1];
  if(!row){
    el.innerHTML=`<p class="muted small">Take one clean front-facing photo (good light, neutral face). Coach conjures what the LookMax protocol builds from <b>your</b> face: sharper jawline, upright neck, clear skin, healthy glow. Projections land here a few minutes after you submit.</p>
      <div class="future-actions">${futureInputsHTML()}</div>`;
    wireFutureInputs(); return;
  }
  if(row.resultDataUrl){
    el.innerHTML=`<div class="future-grid">
        <figure><img src="${row.sourceDataUrl}" alt="Today"><figcaption>📸 Today</figcaption></figure>
        <figure class="after"><img src="${row.resultDataUrl}" alt="Future self"><figcaption>🔮 You, lookmaxed</figcaption></figure>
      </div>
      <p class="muted small" style="margin-top:10px">${esc(row.note||FUTURE_NOTE)}</p>
      <div class="future-actions">${futureInputsHTML()}</div>`;
    wireFutureInputs(); return;
  }
  el.innerHTML=`<div class="future-pending"><img src="${row.sourceDataUrl}" alt="Submitted photo"><div><b>⏳ In Coach's lab…</b><br><small class="muted">Your projection lands here in a few minutes. Submitted ${fmtDate(row.date)}.</small></div></div>
    <button class="btn-ghost" onclick="checkFutureLab()">↻ Check the lab</button>`;
}

/* ================= COACH PULSE (personal trainer) ================= */
function lastPerf(name){
  const list=[...state.workouts].sort((a,b)=>b.date.localeCompare(a.date));
  for(const w of list){
    const d=(w.detail||[]).find(x=>x.name===name);
    if(d&&d.log&&d.log.length) return {date:w.date, bestReps:Math.max(...d.log.map(s=>+s.r||0)), bestW:Math.max(...d.log.map(s=>+s.w||0)), sets:d.log.length};
  }
  return null;
}
function renderCoach(){
  const p=state.profile; const el=$('coachCard'); if(!p||!el) return;
  const plan=state.plan||[];
  const mc=monthCycle(p);
  const weekAgo=new Date(Date.now()-7*864e5).toISOString().slice(0,10);
  const thisWeek=state.workouts.filter(w=>w.date>=weekAgo).length;
  const last=state.workouts.length?[...state.workouts].sort((a,b)=>b.date.localeCompare(a.date))[0]:null;
  const daysSince=last?Math.round((Date.now()-new Date(last.date+'T12:00:00'))/864e5):null;
  const next=plan.find(dd=>!state.workouts.some(w=>w.planDayId===dd.id&&w.date>=weekAgo))||plan[0];
  const firstName=p.name.split(' ')[0];
  let msg;
  if(!last) msg=`Welcome ${esc(firstName)} — I'm your coach. I've built you a ${p.days}-day full-body program using nothing but floor and wall. Let's start now with <b>${esc(next?next.title:'your first session')}</b>. I'll count every set with you.`;
  else if(daysSince===0) msg=`Session done — great work, ${esc(firstName)} 💪 Now recover: protein in, water up, 8 hours of sleep. Next up: <b>${esc(next?next.title:'your next session')}</b>.`;
  else if(daysSince===1) msg=`You're ${thisWeek}/${p.days} sessions into the week. Today's mission: <b>${esc(next?next.title:'training')}</b>. Goal: beat last time by 1 rep on every push.`;
  else if(daysSince<=3) msg=`Rest is part of the plan — today we train: <b>${esc(next?next.title:'your session')}</b>. Slow, controlled negatives. That's where strength is built.`;
  else msg=`${daysSince} days off — no guilt. We restart now, perfect form on every rep: <b>${esc(next?next.title:'your plan')}</b>.`;
  if(mc.isDeload) msg=`🛌 <b>Deload week</b> (Week 4 of your cycle) — I've cut your sets and hold times ~30%. Move, don't grind. This week is when your body turns work into gains. Next month I'm promoting your strongest exercises.`;
  const cue = next?next.exercises[Math.floor(Date.now()/864e5)%next.exercises.length]:null;
  const cueHtml = cue?`<div class="coach-tip">💡 <b>Form cue of the day — ${esc(cue.name)}:</b> ${esc(cue.cue)}</div>`:'';
  let upgradeHtml='';
  if(state.coachUpgrade){
    const u=state.coachUpgrade;
    upgradeHtml=`<div class="coach-upgrade">🎉 <b>PROGRAM UPGRADED — Month ${u.month}</b><br>${u.promotions.length?`⬆️ Promoted: <b>${u.promotions.map(x=>esc(x.from)+' → '+esc(x.to)).join(', ')}</b><br>`:''}${u.varied?`🔄 ${u.varied} exercise${u.varied===1?'':'s'} rotated for fresh stimulus<br>`:''}<span class="muted small">Rest times reduced 10s · this month harder than last.</span></div>`;
    if(!u.promotions.length && !u.varied) upgradeHtml='';
  }
  el.innerHTML=`<div class="card coach-card"><div class="coach-head"><div class="coach-avatar">🧑‍🏫</div><div><b class="coach-name">COACH PULSE</b><br><small class="muted">Your personal trainer · Month ${mc.cycle+1}, Week ${mc.weekInCycle+1}/4${mc.isDeload?' · deload':''}</small></div><span class="badge" style="margin-left:auto">🔥 ${thisWeek}/${p.days} this week</span></div><p class="coach-msg">${msg}</p>${upgradeHtml}${cueHtml}<p class="muted small" style="margin-top:12px">${thisWeek>=p.days?'Target smashed this week — I\'m raising the bar next week 📈':`${p.days-thisWeek} more session${p.days-thisWeek===1?'':'s'} to hit your weekly target — schedule ${p.days-thisWeek===1?'it':'them'} today.`}</p></div>`;
}
function renderWeeklyReview(){
  const p=state.profile; const el=$('weeklyReview'); if(!p||!el) return;
  const weekAgo=new Date(Date.now()-7*864e5).toISOString().slice(0,10);
  const wk=state.workouts.filter(w=>w.date>=weekAgo);
  const vol=wk.reduce((s,w)=>s+(w.volume||0),0);
  const sets=wk.reduce((s,w)=>s+(w.sets||0),0);
  let msg;
  if(!wk.length) msg='No sessions yet this week. Start today — even one session beats zero. I\'ll be watching 😉';
  else if(wk.length>=p.days) msg=`🔥 ${wk.length} sessions, ${vol.toLocaleString()} kg moved, ${sets} sets completed. Target hit! Next week I want +1 rep on your hardest exercises, or 3-second negatives.`;
  else msg=`${wk.length}/${p.days} sessions done. ${vol.toLocaleString()} kg volume so far. ${p.days-wk.length} to go — book them in your calendar now, future-you will thank you.`;
  el.innerHTML=`<div class="chart-stats"><span>Sessions <b>${wk.length}/${p.days}</b></span><span>Volume <b>${vol.toLocaleString()} kg</b></span><span>Sets <b>${sets}</b></span></div><p class="coach-msg" style="margin-top:10px">${msg}</p>`;
}
/* ================= RENDER: DASHBOARD ================= */
function renderDashboard(){
  const p = state.profile; if(!p) return;
  $('todayLine').textContent = new Date().toLocaleDateString('en-ZA',{weekday:'long',day:'numeric',month:'long'});
  $('greetName').textContent = p.name.split(' ')[0];
  $('avatarBtn').textContent = (p.name[0]||'A').toUpperCase();
  const days = new Set(state.workouts.map(w=>w.date));
  let streak=0; const d=new Date(); if(!days.has(todayStr())) d.setDate(d.getDate()-1);
  while(days.has(d.toISOString().slice(0,10))){ streak++; d.setDate(d.getDate()-1); }
  $('streakNum').textContent = streak;
  const ms = [...state.measures].sort((a,b)=>a.date.localeCompare(b.date));
  const last = ms[ms.length-1];
  $('statWeight').textContent = last && last.weight ? last.weight+' kg' : '—';
  if(ms.length>=2 && last.weight && ms[0].weight){
    const diff = +(last.weight - ms[0].weight).toFixed(1);
    const el=$('statWeightDelta'); el.textContent = (diff>0?'+':'')+diff+' kg total';
    el.className = diff>0?'up':'down';
  } else $('statWeightDelta').textContent = ms.length? 'log more to see trend':'';
  const weekAgo = new Date(Date.now()-7*864e5).toISOString().slice(0,10);
  $('statWorkouts').textContent = state.workouts.filter(w=>w.date>=weekAgo).length;
  $('statVolume').textContent = state.workouts.reduce((s,w)=>s+(w.volume||0),0).toLocaleString()+' kg';
  $('statPhotos').textContent = state.photos.length;
  const doneToday = state.workouts.some(w=>w.date===todayStr());
  const plan = state.plan||[];
  const nextDay = plan.find(dd=>!state.workouts.some(w=>w.planDayId===dd.id && w.date>=weekAgo)) || plan[0];
  const tw = $('todayWorkout');
  if(nextDay){
    tw.innerHTML = `<div class="card today-card ${doneToday?'today-done':''}">
      <span class="badge">${doneToday?'✅ DONE TODAY':'TODAY\'S WORKOUT'}</span>
      <h2 style="margin-top:10px">${esc(nextDay.title)}</h2>
      <p class="muted">${esc(nextDay.focus)} · ${nextDay.exercises.length} exercises · ~${nextDay.exercises.length*6} min</p>
      <div class="today-ex">${nextDay.exercises.slice(0,4).map(e=>`<span>${esc(e.name)}</span>`).join('')}${nextDay.exercises.length>4?`<span>+${nextDay.exercises.length-4} more</span>`:''}</div>
      <button class="btn-primary" onclick="startWorkout('${nextDay.id}')">${doneToday?'Train again →':'Start workout →'}</button>
    </div>`;
  }
  $('focusList').innerHTML = p.focus.map((m,i)=>`
    <div class="focus-item"><div><b>${FOCUS_LABELS[m]||m}</b><br><small>${i===0?'Top priority — train first each week':i<3?'Priority focus':'Extra attention'}</small></div>
    <div class="focus-bar"><i style="width:${Math.max(18, 92-i*11)}%"></i></div></div>`).join('');
  const prot = p.weight ? Math.round(p.weight * (p.goal==='fatloss'?2.2:2.0)) : '—';
  const cals = estimateCalories(p);
  $('proteinBox').innerHTML = `🥩 <b>${prot}g protein/day</b> · 🔥 <b>${cals} kcal</b> target<br><span class="muted">${GOAL_INFO[p.goal].note}</span>`;
  drawLineChart($('dashChart'), ms.filter(m=>m.weight).map(m=>({x:m.date,y:m.weight})), '#C8F542');
  $('dashChartNote').textContent = ms.length>=2 ? `${ms[0].weight} → ${last.weight} kg` : '';
  // LookMax strip on dashboard
  const lookStrip=$('looksStrip');
  if(lookStrip){
    const hs=habitStreak(); const h=todayHabit();
    const missing=HABITS.length-h.items.length;
    lookStrip.innerHTML = `<div class="card looks-strip">
      <div><b>✨ LookMax</b><br><small class="muted">${hs>0?`🔥 ${hs}-day streak · `:''}${missing===0?'All habits done today — elite.':missing+' habits left today'}</small></div>
      <button class="btn-dark" onclick="showView('looks')">Open ✨</button>
    </div>`;
  }
  renderCoach();
}
function estimateCalories(p){
  if(!p.weight||!p.height) return '—';
  const bmr = p.sex==='male' ? 10*p.weight+6.25*p.height-5*p.age+5 : 10*p.weight+6.25*p.height-5*p.age-161;
  const act = 1.55 + (p.days-3)*0.05;
  let c = Math.round(bmr*act);
  if(p.goal==='fatloss') c-=400; if(p.goal==='muscle') c+=300;
  return c.toLocaleString();
}

/* ================= RENDER: PHOTO ================= */
function renderPhoto(){
  $('photoDateBadge').textContent = fmtDate(todayStr());
  const tl = $('timeline');
  $('timelineCount').textContent = state.photos.length+' check-ins';
  if(!state.photos.length){ tl.innerHTML='<p class="muted">No check-ins yet. Your first photo starts the story.</p>'; }
  else{
    tl.innerHTML = [...state.photos].sort((a,b)=>b.date.localeCompare(a.date)).map((ph,i)=>`
      <div class="tl-item"><img src="${ph.dataUrl}" alt="Check-in ${fmtDate(ph.date)}">
        ${i===0?'<span class="tl-badge">LATEST</span>':''}
        <button class="tl-del" onclick="deletePhoto('${ph.id}')" title="Delete">✕</button>
        <div class="tl-meta"><b>${fmtDate(ph.date)}</b>${ph.weight?ph.weight+' kg · ':''}${ph.note?esc(ph.note):''}</div>
      </div>`).join('');
  }
  renderCompare(); renderAnalysis();
}
function renderCompare(){
  const sorted=[...state.photos].sort((a,b)=>a.date.localeCompare(b.date));
  if(sorted.length<2){ $('compareBox').classList.add('hidden'); $('compareSelects').classList.add('hidden'); $('compareEmpty').classList.remove('hidden'); return; }
  $('compareEmpty').classList.add('hidden'); $('compareBox').classList.remove('hidden'); $('compareSelects').classList.remove('hidden');
  const opts = sorted.map(pp=>`<option value="${pp.id}">${fmtDate(pp.date)}</option>`).join('');
  const bs=$('compareBeforeSel'), as=$('compareAfterSel');
  if(bs.options.length !== sorted.length){ bs.innerHTML=opts; as.innerHTML=opts; bs.value=sorted[0].id; as.value=sorted[sorted.length-1].id; }
  const before=sorted.find(pp=>pp.id===bs.value)||sorted[0], after=sorted.find(pp=>pp.id===as.value)||sorted[sorted.length-1];
  $('compareBefore').src=before.dataUrl; $('compareAfter').src=after.dataUrl;
  $('compareBeforeLabel').textContent=fmtDate(before.date); $('compareAfterLabel').textContent=fmtDate(after.date);
  const box=$('compareBox'); $('compareBefore').style.width = box.clientWidth+'px';
}
async function deletePhoto(id){
  if(!confirm('Delete this check-in photo?')) return;
  state.photos=state.photos.filter(pp=>pp.id!==id); saveAll();
  renderPhoto(); renderDashboard(); toast('Photo deleted');
  if(cloudReady()) await guard(client.from('photos').delete().eq('id',id).eq('user_id',user.id));
}

async function handlePhotoFile(dataUrl){
  const compressed = await compressImage(dataUrl);
  pendingPhoto = compressed;
  $('photoPreview').src = compressed; $('photoPreview').classList.remove('hidden');
  $('photoEmpty').classList.add('hidden'); $('photoGuide').classList.remove('hidden');
  $('savePhotoBtn').classList.remove('hidden');
}
function wirePhotoInput(id){
  const el=$(id); if(!el) return;
  el.addEventListener('change', e=>{
    const f=e.target.files[0]; if(!f) return;
    const r=new FileReader();
    r.onload=()=>handlePhotoFile(r.result);
    r.readAsDataURL(f);
    e.target.value=''; // allow re-selecting the same photo later
  });
}
wirePhotoInput('photoInput');
wirePhotoInput('galleryInput');
async function savePhoto(){
  if(!pendingPhoto){ toast('Take or upload a photo first'); return; }
  const lastM=[...state.measures].sort((a,b)=>b.date.localeCompare(a.date))[0];
  const entry={id:'p'+Date.now(), date:todayStr(), dataUrl:pendingPhoto, weight:lastM?lastM.weight:null, note:''};
  state.photos.push(entry);
  saveAll(); pendingPhoto=null;
  $('photoPreview').classList.add('hidden'); $('photoEmpty').classList.remove('hidden'); $('photoGuide').classList.add('hidden'); $('savePhotoBtn').classList.add('hidden');
  renderPhoto(); renderDashboard(); confetti(); toast('📸 Check-in saved!');
  if(cloudReady()) await guard(upsertPhotoRow(entry));
}
/* Camera */
async function openCamera(){
  try{
    camStream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});
    $('camVideo').srcObject=camStream; $('cameraModal').classList.remove('hidden');
  }catch(e){ toast('Camera not available — use Take / Upload instead'); }
}
function closeCamera(){ if(camStream) camStream.getTracks().forEach(t=>t.stop()); camStream=null; $('cameraModal').classList.add('hidden'); }
function capturePhoto(){
  const v=$('camVideo'), c=$('camCanvas');
  c.width=v.videoWidth||720; c.height=v.videoHeight||960;
  c.getContext('2d').drawImage(v,0,0,c.width,c.height);
  handlePhotoFile(c.toDataURL('image/jpeg',0.9));
  closeCamera(); toast('📸 Captured — tap Save check-in');
}
function compressImage(dataUrl, maxEdge=1000, q=0.82){
  return new Promise(resolve=>{
    const img=new Image();
    img.onload=()=>{
      const scale=Math.min(1, maxEdge/Math.max(img.width,img.height));
      const c=document.createElement('canvas');
      c.width=Math.round(img.width*scale); c.height=Math.round(img.height*scale);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      resolve(c.toDataURL('image/jpeg',q));
    };
    img.onerror=()=>resolve(dataUrl);
    img.src=dataUrl;
  });
}
$('compareRange').addEventListener('input', e=>{ $('compareBeforeWrap').style.width=e.target.value+'%'; });
$('compareBeforeSel').addEventListener('change', renderCompare);
$('compareAfterSel').addEventListener('change', renderCompare);
window.addEventListener('resize', ()=>{ if(!$('compareBox').classList.contains('hidden')) renderCompare(); });

/* ================= ANALYSIS ================= */
function renderAnalysis(){
  const p=state.profile; const el=$('analysisBody'); if(!p){ el.innerHTML='<p class="muted">Complete onboarding first.</p>'; return; }
  const ms=[...state.measures].sort((a,b)=>b.date.localeCompare(a.date));
  const last=ms[0];
  const w = last?.weight || p.weight, h=p.height, waist=last?.waist||p.waist, chest=last?.chest||p.chest;
  if(!w||!h){ el.innerHTML='<p class="muted">Add your height &amp; weight in Profile to unlock analysis.</p>'; return; }
  const bmi = +(w/((h/100)**2)).toFixed(1);
  let bf=null;
  if(waist && chest){ const ratio=waist/chest; bf = Math.round((p.sex==='male' ? (ratio*38-14) : (ratio*42-20)) + (bmi-22)*0.6); bf=Math.max(6,Math.min(38,bf)); }
  const leanMass = bf? +(w*(1-bf/100)).toFixed(1) : null;
  const cals = estimateCalories(p);
  const prot = Math.round(w*(p.goal==='fatloss'?2.2:2.0));
  const goalText = {muscle:'You\'re in a building phase — eat in a slight surplus and train focus muscles first.',fatloss:'You\'re in a cutting phase — high protein, slight deficit, keep strength up.',strength:'You\'re in a strength phase — heavy compounds, full recovery, eat at maintenance+.',tone:'You\'re in a recomposition phase — moderate calories, high protein, progressive training.'}[p.goal];
  const priorities = p.focus.map((m,i)=>{
    const tips={Chest:'Add incline press + flyes for upper-chest fullness.',Back:'Add pull-ups/rows for width and a V-taper.',Legs:'Squat + RDL + split squats — never skip leg day.',Shoulders:'Lateral raises 3×/week for capped delts.',Arms:'Superset curls + pushdowns twice a week.',Core:'Dead bugs + leg raises — visible abs are made in the kitchen.',Glutes:'Hip thrusts + step-ups, progressive overload.'};
    return `<div class="priority-item"><span class="p-num">${i+1}</span><span><b>${FOCUS_LABELS[m]||m}:</b> ${tips[m]||'Train it twice a week.'}</span></div>`;
  }).join('');
  el.innerHTML = `
    <div class="analysis-grid">
      <div class="a-stat"><span>BMI</span><b>${bmi}</b><small>${bmi<18.5?'Underweight':bmi<25?'Healthy range':bmi<30?'Overweight':'Obese'}</small></div>
      <div class="a-stat"><span>Body fat est.</span><b>${bf?bf+'%':'—'}</b><small>${bf?(bf<12?'Very lean':bf<18?'Athletic':bf<25?'Average':'High — focus on fat loss'):'Log waist + chest to estimate'}</small></div>
      <div class="a-stat"><span>Lean mass</span><b>${leanMass?leanMass+' kg':'—'}</b><small>${leanMass?'Muscle + organs + bone':'Needs body-fat estimate'}</small></div>
      <div class="a-stat"><span>Calories</span><b>${cals}</b><small>kcal / day target</small></div>
    </div>
    <div class="a-note">🧬 <b>${goalText}</b><br>🥩 Protein target: <b>${prot}g/day</b> · 💧 Water: ~${Math.round(w*0.04*10)/10}L/day</div>
    <div class="priority-list"><b style="font-size:.9rem">🎯 What you need to train (in order):</b>${priorities}</div>
    <p class="muted small" style="margin-top:12px">📸 Tip: your next photo in 2 weeks + same pose = the clearest proof of change. Estimates are guides, not medical advice.</p>`;
}

/* ================= RENDER: PLAN ================= */
function exImg(name, cls){
  const slug=slugify(name);
  return `<img class="${cls}" src="img/ex/${slug}.jpg" alt="${esc(name)}" loading="lazy" onerror="this.style.display='none'">`;
}
/* Flipbook animator: cycles slug.jpg → slug-2.jpg → slug-3.jpg when extra frames exist */
function animEx(imgEl, name){
  const slug=slugify(name);
  const probe=src=>new Promise(res=>{const i=new Image(); i.onload=()=>res(src); i.onerror=()=>res(null); i.src=src;});
  Promise.all([probe(`img/ex/${slug}-2.jpg`), probe(`img/ex/${slug}-3.jpg`)]).then(([f2,f3])=>{
    const frames=[`img/ex/${slug}.jpg`,f2,f3].filter(Boolean);
    if(frames.length<2 || !imgEl.isConnected) return;
    clearInterval(imgEl._anim); imgEl.dataset.anim='1';
    let idx=0;
    imgEl._anim=setInterval(()=>{
      if(!imgEl.isConnected){ clearInterval(imgEl._anim); return; }
      idx=(idx+1)%frames.length; imgEl.src=frames[idx];
    }, 480);
  });
}
function stopAnims(){ document.querySelectorAll('img[data-anim]').forEach(el=>{ clearInterval(el._anim); delete el.dataset.anim; }); }
function openExDetail(name){
  const e=EXBYNAME[name]; if(!e) return;
  $('exmName').textContent = e.name;
  const slug=slugify(name);
  $('exmImgWrap').innerHTML = `<img id="exmImg" src="img/ex/${slug}.jpg" alt="${esc(name)}" onerror="this.parentElement.innerHTML='<div style=&quot;font-size:4rem;opacity:.3&quot;>🏋️</div>'">`;
  animEx($('exmImg'), name);
  $('exmTags').innerHTML = `<span>${e.muscle}</span><span>${EQ_LABELS[e.equip]||e.equip}</span><span>${e.diff}</span>`;
  $('exmCue').innerHTML = `<b style="color:var(--lime)">How to:</b> ${esc(e.cue)}`;
  const g = GOAL_INFO[state.profile?.goal||'muscle'].sets[state.profile?.level||'beginner'];
  const rest = GOAL_INFO[state.profile?.goal||'muscle'].rest;
  const bw = e.equip!=='gym'&&e.equip!=='dumbbells';
  const ci = chainInfo(e.name);
  const target = e.iso ? `${g[0]} sets × ${e.tMin}–${e.tMax} seconds · Rest ${rest}s` : `${g[0]} sets × ${g[1]}–${g[2]} reps · Rest ${rest}s`;
  const prog = bw ? ' · No weights? Progress by adding reps, slowing the tempo, or harder variations.' : ' · Add load when you hit top reps easily.';
  $('exmTarget').textContent = `Suggested target: ${target}${prog}${ci?` · Progression level ${ci.i+1}/${ci.chain.length} (upgrades monthly by performance)`:''}`;
  $('exModal').classList.remove('hidden');
}
function closeExModal(){ stopAnims(); $('exModal').classList.add('hidden'); }
function renderPlan(){
  const p=state.profile, plan=state.plan||[];
  const mc=monthCycle(p);
  $('planSub').textContent = p ? `${GOAL_INFO[p.goal].label} · ${p.level} · ${EQ_LABELS[p.equip]||p.equip} · ${p.days} days/week · Month ${mc.cycle+1}, Week ${mc.weekInCycle+1}/4${mc.isDeload?' · 🛌 Deload':''}` : '';
  const weekAgo=new Date(Date.now()-7*864e5).toISOString().slice(0,10);
  $('weekStrip').innerHTML = plan.map(dd=>{
    const done=state.workouts.some(w=>w.planDayId===dd.id && w.date>=weekAgo);
    return `<button class="day-pill ${done?'done':''}" onclick="document.getElementById('pd-${dd.id}').scrollIntoView({behavior:'smooth'})"><b>${dd.dayLabel}</b><small>${esc(dd.title)}</small></button>`;
  }).join('');
  $('planDays').innerHTML = plan.map(dd=>`
    <div class="plan-day" id="pd-${dd.id}">
      <div class="plan-day-head"><div><span class="badge">${dd.dayLabel}</span><h3 style="margin-top:8px">${esc(dd.title)}</h3><p class="muted small">${esc(dd.focus)}</p></div>
      <button class="btn-primary" onclick="startWorkout('${dd.id}')">Start →</button></div>
      ${dd.exercises.map((e,i)=>{
        const ce=cycleAdj(e,p);
        return `
        <div class="ex-row">${exImg(e.name,'ex-thumb')}<span class="ex-num">${i+1}</span>
          <div class="ex-info"><b class="ex-link" onclick="openExDetail('${esc(e.name)}')">${esc(e.name)} ›</b><small>${esc(e.cue)} · ${e.muscle} · ${EQ_LABELS[e.equip]||e.equip}${chainInfo(e.name)?' · 📈 lvl '+(chainInfo(e.name).i+1):''}</small></div>
          <div class="ex-sets"><b>${fmtTarget(ce)}</b><small>rest ${ce.rest}s${ce!==e?' · deload':''}</small></div>
          <button class="swap-btn" onclick="swapExercise('${dd.id}',${i})">⇄ Swap</button>
        </div>`;}).join('')}
    </div>`).join('');
  renderLibrary();
}
async function swapExercise(dayId, idx){
  const day=state.plan.find(dd=>dd.id===dayId); if(!day) return;
  const cur=day.exercises[idx];
  const max = LEVEL_MAX[state.profile.level] || 2;
  const ci=chainInfo(cur.name);
  if(ci){ // chained exercises swap UP/DOWN the chain, never sideways to something harder
    const curEx=EXBYNAME[cur.name]||cur;
    const rank=(DIFF_RANK[curEx.diff]||3);
    const step = rank>=max ? -1 : 1;
    const nextName = ci.chain[ci.i+step];
    const next = nextName?EXBYNAME[nextName]:null;
    if(next && equipAllowed(next,state.profile.equip)){
      day.exercises[idx]={...cur,name:next.name,cue:next.cue,equip:next.equip,diff:next.diff};
      saveAll(); renderPlan(); toast(step===1?`⇄ Stepped up to ${next.name} — earn it!`:`⇄ Eased to ${next.name}`);
      await syncAll(); return;
    }
    toast('This is already the right level for you — beat it twice and Coach promotes you');
    return;
  }
  const alts=EXERCISES.filter(e=>e.muscle===cur.muscle && e.name!==cur.name && (DIFF_RANK[e.diff]||3)<=max && (e.equip===state.profile.equip||e.equip==='bodyweight'));
  if(!alts.length){ toast('No alternative for this muscle with your equipment'); return; }
  const next=alts[Math.floor(Math.random()*alts.length)];
  day.exercises[idx]={...cur,name:next.name,cue:next.cue,equip:next.equip};
  saveAll(); renderPlan(); toast('⇄ Swapped to '+next.name);
  await syncAll();
}
function renderLibrary(){
  const q=($('libSearch').value||'').toLowerCase(), m=$('libMuscle').value, eq=$('libEquip').value;
  const list=EXERCISES.filter(e=>(!q||e.name.toLowerCase().includes(q))&&(!m||e.muscle===m)&&(!eq||e.equip===eq||(eq==='calisthenics'&&e.equip==='bodyweight')));
  $('libGrid').innerHTML = list.length? list.map(e=>`
    <div class="lib-card">${exImg(e.name,'lib-img')}<b class="ex-link" onclick="openExDetail('${esc(e.name)}')">${esc(e.name)} ›</b><small>${esc(e.cue)}</small>
    <div class="lib-tags"><span>${e.muscle}</span><span>${EQ_LABELS[e.equip]||e.equip}</span><span>${e.diff}</span></div></div>`).join('')
    : '<p class="muted">No exercises match your search.</p>';
}
$('libSearch').addEventListener('input', renderLibrary);
$('libMuscle').addEventListener('change', renderLibrary);
$('libEquip').addEventListener('change', renderLibrary);

/* ================= WORKOUT LOGGER ================= */
function coachLine(e){
  const lp=lastPerf(e.name); if(!lp) return '<p class="last-perf">🎯 First time logging this — set your baseline!</p>';
  const prev = lp.bestW?`${lp.bestW}kg × ${lp.bestReps}`:(e.timeMin?`${lp.bestReps}s`:`${lp.bestReps} reps`);
  const goal = e.timeMin?`hold ${lp.bestReps+5}s`:lp.bestW?`match ${lp.bestW}kg × ${lp.bestReps+1}`:`aim ${lp.bestReps+1}+ reps`;
  return `<p class="last-perf">🎯 Last time (${fmtDate(lp.date)}): ${lp.sets} sets · best ${prev} — today: <b>${goal}</b></p>`;
}
function startWorkout(dayId){
  const day=state.plan.find(dd=>dd.id===dayId); if(!day) return;
  currentWorkout={dayId, title:day.title, exercises:day.exercises.map(e0=>{ const e=cycleAdj(e0,state.profile); return {...e, log:Array.from({length:e.sets},()=>({weight:'',reps:'',done:false}))}; })};
  $('wmTitle').textContent=day.title; $('wmSub').textContent=day.focus+' · tap ✓ after each set';
  renderWorkoutModal(); $('workoutModal').classList.remove('hidden');
}
function renderWorkoutModal(){
  const w=currentWorkout; if(!w) return;
  let total=0, done=0;
  $('wmExercises').innerHTML=w.exercises.map((e,ei)=>{
    const bw = e.equip!=='gym'&&e.equip!=='dumbbells';
    const target = e.timeMin ? `${e.timeMin}–${e.timeMax}s` : `${e.repsMin}–${e.repsMax} reps`;
    return `
    <div class="wm-ex">${exImg(e.name,'wm-img')}<h4 class="ex-link" onclick="openExDetail('${esc(e.name)}')">${ei+1}. ${esc(e.name)} ›</h4><p class="cue">${esc(e.cue)} · Target ${target} · Rest ${e.rest}s</p>
    ${coachLine(e)}
    ${e.log.map((s,si)=>{ total++; if(s.done) done++; return `
      <div class="set-row ${s.done?'done':''}">
        <span class="set-num">${si+1}</span>
        <input type="number" inputmode="decimal" placeholder="${bw?'kg (opt)':'kg'}" value="${s.weight}" oninput="setLog(${ei},${si},'weight',this.value)">
        <input type="number" inputmode="numeric" placeholder="${e.timeMin?'secs':'reps'}" value="${s.reps}" oninput="setLog(${ei},${si},'reps',this.value)">
        <button class="set-check ${s.done?'done':''}" onclick="toggleSet(${ei},${si},${e.rest})">${s.done?'✓':'○'}</button>
      </div>`;}).join('')}
    </div>`;}).join('');
  document.querySelectorAll('#wmExercises .wm-img').forEach(img=>animEx(img, img.alt||''));
  $('wmBar').style.width=(total?Math.round(done/total*100):0)+'%';
}
function setLog(ei,si,k,v){ currentWorkout.exercises[ei].log[si][k]=v; }
function toggleSet(ei,si,rest){
  const s=currentWorkout.exercises[ei].log[si]; s.done=!s.done;
  if(s.done && rest) startRest(rest);
  renderWorkoutModal();
}
function startRest(sec){
  clearInterval(restInt); let left=sec;
  $('restTimer').classList.remove('hidden');
  const tick=()=>{ $('restTime').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0'); };
  tick(); restInt=setInterval(()=>{ left--; if(left<=0){ clearInterval(restInt); $('restTimer').classList.add('hidden'); toast('⏰ Rest over — next set!'); } else tick(); },1000);
}
function skipRest(){ clearInterval(restInt); $('restTimer').classList.add('hidden'); }
function closeWorkout(){ stopAnims(); skipRest(); currentWorkout=null; $('workoutModal').classList.add('hidden'); }
async function finishWorkout(){
  if(!currentWorkout) return;
  let volume=0, setsDone=0;
  currentWorkout.exercises.forEach(e=>e.log.forEach(s=>{ if(s.done){ setsDone++; volume+= (parseFloat(s.weight)||0)*(parseFloat(s.reps)||0); } }));
  if(!setsDone){ toast('Complete at least one set first'); return; }
  const entry={id:'w'+Date.now(), date:todayStr(), planDayId:currentWorkout.dayId, title:currentWorkout.title, volume:Math.round(volume), sets:setsDone,
    detail:currentWorkout.exercises.map(e=>({name:e.name, log:e.log.filter(s=>s.done).map(s=>({w:+s.weight||0,r:+s.reps||0}))}))};
  const prev=[...state.workouts].filter(w=>w.title===currentWorkout.title && w.date<todayStr()).sort((a,b)=>b.date.localeCompare(a.date))[0];
  state.workouts.push(entry);
  saveAll(); closeWorkout(); confetti();
  let debrief=' First session logged — baseline set! 📌';
  if(prev&&prev.volume>0){ const d=Math.round((entry.volume/prev.volume-1)*100); debrief=` ${d>=0?'📈 Volume up '+d+'%':'📉 Volume '+d+'%'} vs ${fmtDate(prev.date)} — ${d>=0?'keep stacking!':'we go again.'}`; }
  toast(`🎉 ${setsDone} sets · ${Math.round(volume).toLocaleString()} kg volume.${debrief} Coach: check tomorrow's mission in the morning!`);
  renderAll();
  if(cloudReady()) await guard(upsertWorkoutRow(entry));
}

/* ================= PROGRESS ================= */
function renderProgress(){
  const ms=[...state.measures].sort((a,b)=>a.date.localeCompare(b.date));
  drawLineChart($('weightChart'), ms.filter(m=>m.weight).map(m=>({x:m.date,y:m.weight})), '#C8F542');
  drawLineChart($('measureChart'), ms.filter(m=>m.waist).map(m=>({x:m.date,y:m.waist})), '#8B7CFF');
  const wms=ms.filter(m=>m.weight);
  if(wms.length>=2){
    const diff=+(wms[wms.length-1].weight-wms[0].weight).toFixed(1);
    $('weightStats').innerHTML=`<span>Start <b>${wms[0].weight} kg</b></span><span>Now <b>${wms[wms.length-1].weight} kg</b></span><span>Change <b>${diff>0?'+':''}${diff} kg</b></span>`;
  } else $('weightStats').innerHTML='<span class="muted">Log weight weekly to see your trend.</span>';
  const mms=ms.filter(m=>m.waist);
  if(mms.length>=2){
    const diff=+(mms[mms.length-1].waist-mms[0].waist).toFixed(1);
    $('measureStats').innerHTML=`<span>Waist <b>${mms[0].waist} → ${mms[mms.length-1].waist} cm</b></span><span>Change <b>${diff>0?'+':''}${diff} cm</b></span>`;
  } else $('measureStats').innerHTML='<span class="muted">Log waist + chest to track body composition.</span>';
  const prs={};
  state.workouts.forEach(w=>(w.detail||[]).forEach(dd=>dd.log.forEach(s=>{ if(s.w>0){ const k=dd.name; if(!prs[k]||s.w>prs[k].w) prs[k]={w:s.w,r:s.r,date:w.date}; } })));
  const prList=Object.entries(prs).sort((a,b)=>b[1].w-a[1].w).slice(0,8);
  $('prList').innerHTML = prList.length? prList.map(([n,v])=>`<div class="pr-item"><div><b>${esc(n)}</b><small>${fmtDate(v.date)} · ${v.r} reps</small></div><b>${v.w} kg</b></div>`).join('') : '<p class="muted">Complete workouts and log heavy sets — your PRs will appear here.</p>';
  const done=new Set(state.workouts.map(w=>w.date));
  let cells='';
  for(let i=27;i>=0;i--){ const dd=new Date(Date.now()-i*864e5); const ds=dd.toISOString().slice(0,10);
    cells+=`<div class="cons-day"><div class="cons-cell ${done.has(ds)?'hit':''}">${done.has(ds)?'✓':''}</div>${dd.getDate()}</div>`; }
  $('consistency').innerHTML=`<div class="cons-grid">${cells}</div><p class="muted small" style="margin-top:10px">${state.workouts.filter(w=>w.date>=new Date(Date.now()-28*864e5).toISOString().slice(0,10)).length} workouts in the last 28 days</p>`;
  renderWeeklyReview();
  $('measureTable').querySelector('tbody').innerHTML=[...ms].reverse().map(m=>`
    <tr><td>${fmtDate(m.date)}</td><td>${m.weight??'—'}</td><td>${m.chest??'—'}</td><td>${m.waist??'—'}</td><td>${m.arms??'—'}</td><td>${m.thighs??'—'}</td><td>${m.hips??'—'}</td>
    <td><button class="del-btn" onclick="deleteMeasure('${m.date}')">Delete</button></td></tr>`).join('') || '<tr><td colspan="8" class="muted">No measurements yet.</td></tr>';
}
async function deleteMeasure(date){
  if(!confirm('Delete this entry?')) return;
  state.measures=state.measures.filter(m=>m.date!==date); saveAll(); renderAll();
  if(cloudReady()) await guard(client.from('measurements').delete().eq('id',date).eq('user_id',user.id));
}

/* Line chart (canvas, no deps) */
function drawLineChart(canvas, data, color){
  if(!canvas) return;
  const dpr=window.devicePixelRatio||1, W=canvas.clientWidth||600, H=canvas.height||160;
  canvas.width=W*dpr; canvas.height=H*dpr;
  const ctx=canvas.getContext('2d'); ctx.scale(dpr,dpr);
  ctx.clearRect(0,0,W,H);
  if(data.length<2){
    ctx.fillStyle='#9CA3AF'; ctx.font='13px Inter'; ctx.textAlign='center';
    ctx.fillText(data.length===1?'Log one more entry to see your trend 📈':'No data yet — log your first entry', W/2, H/2);
    return;
  }
  const ys=data.map(dd=>dd.y), min=Math.min(...ys), max=Math.max(...ys), pad=(max-min)*0.25||1;
  const lo=min-pad, hi=max+pad;
  const X=i=>24+(W-48)*(i/(data.length-1)), Y=v=>H-26-(H-52)*((v-lo)/(hi-lo));
  ctx.strokeStyle='#26262B'; ctx.lineWidth=1;
  for(let i=0;i<4;i++){ const y=14+(H-40)*(i/3); ctx.beginPath(); ctx.moveTo(24,y); ctx.lineTo(W-24,y); ctx.stroke(); }
  ctx.strokeStyle=color; ctx.lineWidth=2.5; ctx.lineJoin='round'; ctx.beginPath();
  data.forEach((dd,i)=>{ i?ctx.lineTo(X(i),Y(dd.y)):ctx.moveTo(X(i),Y(dd.y)); }); ctx.stroke();
  ctx.lineTo(X(data.length-1),H-26); ctx.lineTo(X(0),H-26); ctx.closePath();
  ctx.fillStyle=color+'22'; ctx.fill();
  ctx.fillStyle=color;
  data.forEach((dd,i)=>{ ctx.beginPath(); ctx.arc(X(i),Y(dd.y),3.5,0,7); ctx.fill(); });
  ctx.fillStyle='#9CA3AF'; ctx.font='11px Inter'; ctx.textAlign='center';
  ctx.fillText(fmtDate(data[0].x), X(0)+18, H-8);
  ctx.fillText(fmtDate(data[data.length-1].x), X(data.length-1)-18, H-8);
  ctx.fillStyle='#F4F4F5'; ctx.font='bold 12px Inter';
  ctx.fillText(data[data.length-1].y+'', X(data.length-1), Y(data[data.length-1].y)-9);
}

/* ================= LOG MODAL ================= */
function openLogModal(mode){
  logMode=mode;
  $('logTitle').textContent = mode==='weight'?'⚖️ Log weight':'📏 Log measurements';
  const last=[...state.measures].sort((a,b)=>b.date.localeCompare(a.date))[0]||{};
  $('logBody').innerHTML = mode==='weight'
    ? `<label class="field"><span>Weight (kg)</span><input id="lgWeight" type="number" step="0.1" value="${last.weight||''}" placeholder="78.5"></label>
       <label class="field"><span>Date</span><input id="lgDate" type="date" value="${todayStr()}"></label>`
    : `<label class="field"><span>Date</span><input id="lgDate" type="date" value="${todayStr()}"></label>
       <div class="row2">
         <label class="field"><span>Weight (kg)</span><input id="lgWeight" type="number" step="0.1" value="${last.weight||''}"></label>
         <label class="field"><span>Chest (cm)</span><input id="lgChest" type="number" value="${last.chest||''}"></label>
       </div><div class="row2">
         <label class="field"><span>Waist (cm)</span><input id="lgWaist" type="number" value="${last.waist||''}"></label>
         <label class="field"><span>Arms (cm)</span><input id="lgArms" type="number" value="${last.arms||''}"></label>
       </div><div class="row2">
         <label class="field"><span>Thighs (cm)</span><input id="lgThighs" type="number" value="${last.thighs||''}"></label>
         <label class="field"><span>Hips (cm)</span><input id="lgHips" type="number" value="${last.hips||''}"></label>
       </div><p class="muted small">Measure at the same time of day, relaxed, tape snug but not tight.</p>`;
  $('logModal').classList.remove('hidden');
}
function closeLogModal(){ $('logModal').classList.add('hidden'); }
async function saveLog(){
  const num=id=>{ const v=parseFloat($(id)?.value); return isNaN(v)?null:v; };
  const date=$('lgDate').value||todayStr();
  const existing=state.measures.find(m=>m.date===date);
  const entry=existing||{id:date,date};
  entry.weight=num('lgWeight');
  if(logMode==='measure'){ entry.chest=num('lgChest'); entry.waist=num('lgWaist'); entry.arms=num('lgArms'); entry.thighs=num('lgThighs'); entry.hips=num('lgHips'); }
  if(!existing) state.measures.push(entry);
  saveAll(); closeLogModal(); renderAll(); toast('✓ Logged for '+fmtDate(date));
  if(cloudReady()) await guard(upsertMeasureRow(entry));
}

/* ================= PROFILE ================= */
function renderProfile(){
  const p=state.profile; if(!p) return;
  $('pfName').value=p.name; $('pfAge').value=p.age||''; $('pfHeight').value=p.height||'';
  $('pfGoal').value=p.goal; $('pfLevel').value=p.level; $('pfEquip').value=p.equip; $('pfDays').value=p.days;
  if($('pfSplit')) $('pfSplit').value = p.splitPref||'auto';
  const el=$('pfFocus');
  el.innerHTML=Object.keys(FOCUS_LABELS).map(m=>`<button type="button" class="chip ${p.focus.includes(m)?'on':''}" data-m="${m}">${FOCUS_LABELS[m]}</button>`).join('');
  el.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>{
    const m=c.dataset.m, i=p.focus.indexOf(m);
    if(i>=0) p.focus.splice(i,1); else { if(p.focus.length>=7){ toast('Max 7 focus muscles'); return; } p.focus.push(m); }
    c.classList.toggle('on');
  }));
  const acc=$('accountCard');
  if(user){
    acc.innerHTML = `<div class="card-head"><h3>👤 Account</h3><span class="badge">☁️ Cloud sync</span></div>
      <p style="font-weight:600;margin-bottom:4px">${esc(user.email)}</p>
      <p class="muted small" style="margin-bottom:12px">Your photos, workouts &amp; measurements sync to your private account automatically.</p>
      <button class="btn-ghost danger-btn" style="margin-top:0" onclick="signOut()">Sign out</button>`;
  } else {
    acc.innerHTML = `<div class="card-head"><h3>👤 Account</h3><span class="badge">📴 Offline mode</span></div>
      <p class="muted small" style="margin-bottom:12px">Your data lives only on this device. Create a free account to back it up in the cloud and access it anywhere.</p>
      <button class="btn-primary" onclick="goAccount()">Create free account →</button>`;
  }
}
async function saveProfile(){
  const p=state.profile;
  const changed = p.goal!==$('pfGoal').value || p.level!==$('pfLevel').value || p.equip!==$('pfEquip').value || p.days!==+$('pfDays').value || (p.splitPref&&$('pfSplit')&&p.splitPref!==$('pfSplit').value);
  p.name=$('pfName').value.trim()||p.name; p.age=+$('pfAge').value||p.age; p.height=+$('pfHeight').value||p.height;
  p.goal=$('pfGoal').value; p.level=$('pfLevel').value; p.equip=$('pfEquip').value; p.days=+$('pfDays').value;
  if($('pfSplit')) p.splitPref=$('pfSplit').value;
  if(changed){ p.programStart=todayStr(); p.lastCycle=0; } // changed goal/level/equipment = brand new program
  state.plan=generatePlan(p); saveAll(); renderAll(); toast(changed?'✓ Profile saved — brand-new program started (Month 1)':'✓ Profile saved — plan rebuilt for your new goal');
  await syncAll();
}
async function clearAll(){
  if(!confirm('Delete ALL your data (photos, workouts, measurements)? This cannot be undone.')) return;
  if(cloudReady()){
    try{
      await Promise.all([
        client.from('photos').delete().eq('user_id',user.id),
        client.from('measurements').delete().eq('user_id',user.id),
        client.from('workouts').delete().eq('user_id',user.id),
        client.from('plans').delete().eq('user_id',user.id),
        client.from('profiles').delete().eq('user_id',user.id),
      ]);
    }catch(e){ console.warn('cloud clear failed',e); }
  }
  Object.values(LS).forEach(k=>localStorage.removeItem(k));
  location.reload();
}
async function loadDemo(){
  const p=state.profile; if(!p) return;
  const today=new Date();
  const weights=[82.4,81.9,81.5,81.2,80.8,80.5,80.1,79.8];
  state.measures=weights.map((w,i)=>{ const dd=new Date(today- (weights.length-1-i)*7*864e5); const ds=dd.toISOString().slice(0,10); return {id:ds,date:ds,weight:w,chest:102-i*0.4,waist:88-i*0.8,arms:36, thighs:58, hips:96}; });
  state.workouts=[0,1,2,3,4,5].map(i=>{ const dd=new Date(today-(5-i)*864e5); const ds=dd.toISOString().slice(0,10); return {id:'dw'+i,date:ds,planDayId:'d'+(i%4),title:(state.plan?.[i%4]?.title||'Workout'),volume:3200+i*450,sets:18+i,detail:[{name:'Barbell Bench Press',log:[{w:60+i*2.5,r:8},{w:60+i*2.5,r:8}]},{name:'Barbell Squat',log:[{w:80+i*2.5,r:6}]}]}; });
  saveAll(); renderAll(); toast('✨ Demo data loaded — explore Progress!');
  await syncAll();
}
function exportData(){
  const blob=new Blob([JSON.stringify({profile:state.profile,photos:state.photos,measures:state.measures,workouts:state.workouts,plan:state.plan},null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='pulse-data-'+todayStr()+'.json'; a.click();
  toast('⬇️ Data exported');
}

/* ================= NAV / INIT ================= */
function showView(name){
  document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));
  $('view-'+name).classList.remove('hidden');
  document.querySelectorAll('.bottom-nav button').forEach(b=>b.classList.toggle('on', b.dataset.view===name));
  window.scrollTo({top:0,behavior:'smooth'});
  if(name==='progress') renderProgress();
  if(name==='photo') renderPhoto();
  if(name==='dashboard') renderDashboard();
  if(name==='plan') renderPlan();
  if(name==='profile') renderProfile();
  if(name==='looks') renderLooks();
}
function renderAll(){ renderDashboard(); renderPhoto(); renderPlan(); renderProgress(); renderProfile(); renderLooks(); checkProgramCycle(); }

function initOnboardingWidgets(){
  segInit('obSex','sex'); segInit('obGoal','goal'); segInit('obLevel','level'); segInit('obEquip','equip'); segInit('obDays','days'); segInit('obSplit','split');
  $('obGoal').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{ ob.goal=b.dataset.v; }));
  chipInit($('obFocus'), ob.focus, 7);
  $('libMuscle').innerHTML='<option value="">All muscles</option>'+MUSCLES.map(m=>`<option>${m}</option>`).join('');
  $('libEquip').innerHTML='<option value="">All equipment</option><option value="gym">Gym</option><option value="dumbbells">Dumbbells</option><option value="calisthenics">Calisthenics</option><option value="bodyweight">Bodyweight</option>';
}

async function init(){
  loadState();
  localSnapshot = JSON.parse(JSON.stringify(state));
  initOnboardingWidgets();
  if(window.supabase && typeof SUPABASE_URL!=='undefined' && !localStorage.getItem(LS.offline)){
    try{
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      client.auth.onAuthStateChange((event, session)=>{
        if(event==='SIGNED_OUT'){ user=null; location.reload(); }
      });
      const {data:{session}} = await client.auth.getSession();
      if(session?.user){ user=session.user; await enterCloudApp(false); return; }
      setAuthMode('signin'); showAuthScreen();
      return;
    }catch(e){ console.warn('supabase init failed, going offline', e); client=null; }
  }
  // offline / fallback mode
  if(state.profile){ enterLocalApp(); } else { showOnboarding(); }
}
document.addEventListener('DOMContentLoaded', init);
