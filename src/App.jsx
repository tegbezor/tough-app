import React, { useState, useEffect, useCallback } from 'react';
import {
  Dumbbell, Home as HomeIcon, Building2, Flame, Check, ChevronDown,
  ChevronRight, RotateCcw, TrendingUp, Settings as SettingsIcon,
  CalendarDays, ListChecks, Trash2, Moon, Coffee, User, LogIn, Info, LogOut,
  Github, Mail, Trophy, Repeat, Scale, Timer, Plus
} from 'lucide-react';

/* ---------------------------------------------------------
   EXERCISE DATABASE
--------------------------------------------------------- */
const EXERCISES = [
  { id: 'pu1', name: 'Push-Ups', muscle: 'push', tier: 'bodyweight', reps: '12-15', trackWeight: false },
  { id: 'pu2', name: 'Pike Push-Ups', muscle: 'push', tier: 'bodyweight', reps: '8-12', trackWeight: false },
  { id: 'pu3', name: 'Dumbbell Shoulder Press', muscle: 'push', tier: 'home', reps: '10-12', trackWeight: true },
  { id: 'pu4', name: 'Dumbbell Chest Press', muscle: 'push', tier: 'home', reps: '10-12', trackWeight: true },
  { id: 'pu5', name: 'Barbell Bench Press', muscle: 'push', tier: 'gym', reps: '8-10', trackWeight: true },
  { id: 'pu6', name: 'Cable Tricep Pushdown', muscle: 'push', tier: 'gym', reps: '12-15', trackWeight: true },
  { id: 'pu7', name: 'Incline Dumbbell Press', muscle: 'push', tier: 'home', reps: '10-12', trackWeight: true },
  { id: 'pu8', name: 'Dips (bench)', muscle: 'push', tier: 'bodyweight', reps: '10-15', trackWeight: false },

  { id: 'pl1', name: 'Bodyweight Rows (table/bar)', muscle: 'pull', tier: 'bodyweight', reps: '10-12', trackWeight: false },
  { id: 'pl2', name: 'Superman Hold', muscle: 'pull', tier: 'bodyweight', reps: '12-15', trackWeight: false },
  { id: 'pl3', name: 'Dumbbell Bent-Over Row', muscle: 'pull', tier: 'home', reps: '10-12', trackWeight: true },
  { id: 'pl4', name: 'Resistance Band Pull-Apart', muscle: 'pull', tier: 'home', reps: '15-20', trackWeight: false },
  { id: 'pl5', name: 'Lat Pulldown', muscle: 'pull', tier: 'gym', reps: '10-12', trackWeight: true },
  { id: 'pl6', name: 'Seated Cable Row', muscle: 'pull', tier: 'gym', reps: '10-12', trackWeight: true },
  { id: 'pl7', name: 'Pull-Ups / Assisted Pull-Ups', muscle: 'pull', tier: 'gym', reps: '6-10', trackWeight: false },
  { id: 'pl8', name: 'Dumbbell Reverse Fly', muscle: 'pull', tier: 'home', reps: '12-15', trackWeight: true },

  { id: 'lg1', name: 'Bodyweight Squats', muscle: 'legs', tier: 'bodyweight', reps: '15-20', trackWeight: false },
  { id: 'lg2', name: 'Walking Lunges', muscle: 'legs', tier: 'bodyweight', reps: '12 each leg', trackWeight: false },
  { id: 'lg3', name: 'Glute Bridges', muscle: 'legs', tier: 'bodyweight', reps: '15-20', trackWeight: false },
  { id: 'lg4', name: 'Dumbbell Goblet Squat', muscle: 'legs', tier: 'home', reps: '10-12', trackWeight: true },
  { id: 'lg5', name: 'Dumbbell Romanian Deadlift', muscle: 'legs', tier: 'home', reps: '10-12', trackWeight: true },
  { id: 'lg6', name: 'Barbell Back Squat', muscle: 'legs', tier: 'gym', reps: '8-10', trackWeight: true },
  { id: 'lg7', name: 'Leg Press', muscle: 'legs', tier: 'gym', reps: '10-12', trackWeight: true },
  { id: 'lg8', name: 'Leg Curl Machine', muscle: 'legs', tier: 'gym', reps: '12-15', trackWeight: true },
  { id: 'lg9', name: 'Step-Ups (bench/box)', muscle: 'legs', tier: 'home', reps: '12 each leg', trackWeight: false },

  { id: 'co1', name: 'Plank', muscle: 'core', tier: 'bodyweight', reps: '30-45s', trackWeight: false },
  { id: 'co2', name: 'Bicycle Crunches', muscle: 'core', tier: 'bodyweight', reps: '15-20', trackWeight: false },
  { id: 'co3', name: 'Mountain Climbers', muscle: 'core', tier: 'bodyweight', reps: '20-30', trackWeight: false },
  { id: 'co4', name: 'Dead Bug', muscle: 'core', tier: 'bodyweight', reps: '10 each side', trackWeight: false },
  { id: 'co5', name: 'Hanging Knee Raises', muscle: 'core', tier: 'gym', reps: '10-15', trackWeight: false },
  { id: 'co6', name: 'Cable Woodchopper', muscle: 'core', tier: 'gym', reps: '12 each side', trackWeight: true },
  { id: 'co7', name: 'Weighted Russian Twist', muscle: 'core', tier: 'home', reps: '20 total', trackWeight: true },

  { id: 'fb1', name: 'Burpees', muscle: 'full', tier: 'bodyweight', reps: '10-15', trackWeight: false },
  { id: 'fb2', name: 'Jumping Jacks', muscle: 'full', tier: 'bodyweight', reps: '30-45s', trackWeight: false },
  { id: 'fb3', name: 'Dumbbell Thrusters', muscle: 'full', tier: 'home', reps: '10-12', trackWeight: true },
  { id: 'fb4', name: 'Kettlebell / Dumbbell Swings', muscle: 'full', tier: 'home', reps: '15-20', trackWeight: true },
  { id: 'fb5', name: 'Rowing Machine (cal)', muscle: 'full', tier: 'gym', reps: '1-2 min', trackWeight: false },
];

const TIER_ORDER = { bodyweight: 0, home: 1, gym: 2 };
const tierAllows = (exerciseTier, userTier) => TIER_ORDER[exerciseTier] <= TIER_ORDER[userTier];

const DAY_TEMPLATES = {
  3: ['full', 'full', 'full'],
  4: ['upper', 'lower', 'upper', 'lower'],
  5: ['push', 'pull', 'legs', 'upper', 'lower'],
  6: ['push', 'pull', 'legs', 'push', 'pull', 'legs'],
};
const DAY_LABELS = {
  full: 'Full Body', upper: 'Upper Body', lower: 'Lower Body',
  push: 'Push Day', pull: 'Pull Day', legs: 'Leg Day',
};

function pickN(pool, n, offset) {
  if (pool.length === 0) return [];
  const out = []; const used = new Set();
  let i = offset % pool.length; let guard = 0;
  while (out.length < Math.min(n, pool.length) && guard < pool.length * 2) {
    if (!used.has(i)) { out.push(pool[i]); used.add(i); }
    i = (i + 1) % pool.length; guard++;
  }
  return out;
}

function buildDayExercises(type, tier, offset) {
  const poolFor = (m) => EXERCISES.filter(e => e.muscle === m && tierAllows(e.tier, tier));
  let picks = [];
  if (type === 'full') {
    picks = [...pickN(poolFor('push'), 1, offset), ...pickN(poolFor('pull'), 1, offset + 1),
      ...pickN(poolFor('legs'), 1, offset + 2), ...pickN(poolFor('full'), 1, offset),
      ...pickN(poolFor('core'), 1, offset + 1)];
  } else if (type === 'upper') {
    picks = [...pickN(poolFor('push'), 2, offset), ...pickN(poolFor('pull'), 2, offset + 1), ...pickN(poolFor('core'), 1, offset)];
  } else if (type === 'lower') {
    picks = [...pickN(poolFor('legs'), 3, offset), ...pickN(poolFor('core'), 1, offset + 1)];
  } else if (type === 'push') {
    picks = [...pickN(poolFor('push'), 3, offset), ...pickN(poolFor('core'), 1, offset)];
  } else if (type === 'pull') {
    picks = [...pickN(poolFor('pull'), 3, offset), ...pickN(poolFor('core'), 1, offset)];
  } else if (type === 'legs') {
    picks = [...pickN(poolFor('legs'), 4, offset), ...pickN(poolFor('core'), 1, offset)];
  }
  const seen = new Set();
  return picks.filter(e => e && !seen.has(e.id) && seen.add(e.id)).map(e => ({ ...e, sets: 3 }));
}

// Spread `days` workout slots evenly across a 7-day week, filling the rest with Rest Days.
function buildWeekSchedule(tier, days) {
  const workoutTypes = DAY_TEMPLATES[days] || DAY_TEMPLATES[3];
  const n = workoutTypes.length;
  const posSet = new Set();
  for (let i = 0; i < n; i++) posSet.add(Math.round((i * 7) / n));
  let positions = Array.from(posSet).sort((a, b) => a - b);
  let filler = 0;
  while (positions.length < n) {
    if (!positions.includes(filler)) positions.push(filler);
    filler++;
  }
  positions = positions.sort((a, b) => a - b);

  const week = Array.from({ length: 7 }, (_, i) => ({
    id: `rest-${i}`, rest: true, type: 'rest', label: 'Rest Day', exercises: [],
  }));
  positions.forEach((p, idx) => {
    const type = workoutTypes[idx];
    week[p] = {
      id: `day-${p}`, rest: false, type, label: DAY_LABELS[type],
      exercises: buildDayExercises(type, tier, idx * 3),
    };
  });
  return week;
}

/* ---------------------------------------------------------
   STORAGE HELPERS
--------------------------------------------------------- */
async function safeGet(key) {
  try {
    const raw = localStorage.getItem(`tough:${key}`);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}
async function safeSet(key, value) {
  try { localStorage.setItem(`tough:${key}`, JSON.stringify(value)); } catch (e) { /* no-op */ }
}
function todayISO() { return new Date().toISOString().slice(0, 10); }
function daysBetween(a, b) { return Math.round((new Date(b) - new Date(a)) / 86400000); }

/* ---------------------------------------------------------
   BRAND — TOUGH
--------------------------------------------------------- */
function Wordmark({ size = 'md' }) {
  const sizes = { sm: 'text-xs', md: 'text-lg', lg: 'text-3xl' };
  const dotSizes = { sm: 'w-1.5 h-1.5', md: 'w-2 h-2', lg: 'w-3 h-3' };
  return (
    <div className="inline-flex items-center gap-1.5">
      <span className={`${sizes[size]} font-mono font-extrabold tracking-[0.18em]`}>TOUGH</span>
      <div className={`${dotSizes[size]} rounded-full bg-[#c97b5a]`} />
    </div>
  );
}

const TAGLINES = [
  "Show up. That's the whole plan.",
  "Consistency beats intensity.",
  "Small reps, steady gains.",
  "You don't have to feel ready — just start.",
  "Rest counts as training too.",
  "Progress, not perfection.",
  "One session closer.",
];
function taglineForToday() {
  const day = Math.floor(Date.now() / 86400000);
  return TAGLINES[day % TAGLINES.length];
}

/* ---------------------------------------------------------
   REST TIMER — shows after each completed set
--------------------------------------------------------- */
function RestTimerBar({ active, seconds, onSkip, onAdd }) {
  if (!active) return null;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30 bg-[#4a3f35] text-[#fffaf3] rounded-full shadow-lg px-4 py-2.5 flex items-center gap-3">
      <Timer size={14} className="text-[#c97b5a]" />
      <span className="font-mono text-base font-bold tabular-nums w-10">{m}:{s.toString().padStart(2, '0')}</span>
      <button onClick={() => onAdd(15)} className="text-[10px] font-mono bg-white/10 px-2.5 py-1.5 rounded-full">+15s</button>
      <button onClick={onSkip} className="text-[10px] font-mono bg-[#c97b5a] px-3 py-1.5 rounded-full">skip</button>
    </div>
  );
}

/* ---------------------------------------------------------
   MAIN APP
--------------------------------------------------------- */
export default function GymApp() {
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('login');
  const [tab, setTab] = useState('today');

  const [authUser, setAuthUser] = useState(null); // { name, mode: 'account' | 'guest' }

  const [settings, setSettings] = useState(null);
  const [plan, setPlan] = useState([]); // 7-slot week schedule
  const [rotation, setRotation] = useState(0);
  const [logs, setLogs] = useState([]);

  const [draftTier, setDraftTier] = useState('home');
  const [draftDays, setDraftDays] = useState(4);

  const [setLog, setSetLog] = useState({});
  const [expanded, setExpanded] = useState(null);
  const [justFinished, setJustFinished] = useState(false);

  const [records, setRecords] = useState({});
  const [newPRs, setNewPRs] = useState([]);
  const [bodyLog, setBodyLog] = useState([]);

  const [restActive, setRestActive] = useState(false);
  const [restSeconds, setRestSeconds] = useState(0);

  useEffect(() => {
    (async () => {
      const auth = await safeGet('authUser');
      const s = await safeGet('settings');
      const p = await safeGet('plan');
      const r = await safeGet('rotation');
      const l = await safeGet('logs');
      const rec = await safeGet('records');
      const bw = await safeGet('bodyLog');
      setRecords(rec || {});
      setBodyLog(bw || []);
      if (auth) {
        setAuthUser(auth);
        if (s && p) {
          setSettings(s); setPlan(p); setRotation(r || 0); setLogs(l || []); setView('app');
        } else {
          setView('onboarding');
        }
      }
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (!restActive) return;
    if (restSeconds <= 0) { setRestActive(false); return; }
    const t = setTimeout(() => setRestSeconds(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [restActive, restSeconds]);

  function startRest(seconds = 90) {
    setRestSeconds(seconds);
    setRestActive(true);
  }
  function skipRest() { setRestActive(false); setRestSeconds(0); }
  function addRestTime(delta) { setRestSeconds(s => Math.max(0, s + delta)); }

  async function handleAuth(name) {
    const user = { name: name && name.trim() ? name.trim() : 'Friend', mode: 'account' };
    setAuthUser(user);
    await safeSet('authUser', user);
    setView(settings && plan.length ? 'app' : 'onboarding');
  }

  async function handleGuest() {
    const user = { name: 'Guest', mode: 'guest' };
    setAuthUser(user);
    await safeSet('authUser', user);
    setView(settings && plan.length ? 'app' : 'onboarding');
  }

  async function handleLogout() {
    await safeSet('authUser', null);
    setAuthUser(null);
    setView('login');
  }

  const initSetLogForDay = useCallback((day) => {
    const init = {};
    (day?.exercises || []).forEach(ex => {
      init[ex.id] = Array.from({ length: ex.sets }, () => ({ weight: '', reps: '', done: false }));
    });
    setSetLog(init);
  }, []);

  const currentDay = plan.length ? plan[rotation % plan.length] : null;

  useEffect(() => {
    if (currentDay && !currentDay.rest) initSetLogForDay(currentDay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentDay?.id, plan]);

  async function handleGenerate() {
    const newPlan = buildWeekSchedule(draftTier, draftDays);
    const newSettings = { tier: draftTier, days: draftDays };
    setSettings(newSettings); setPlan(newPlan); setRotation(0);
    await safeSet('settings', newSettings);
    await safeSet('plan', newPlan);
    await safeSet('rotation', 0);
    setView('app'); setTab('today');
  }

  function toggleSetDone(exId, idx) {
    setSetLog(prev => {
      const current = prev[exId][idx];
      const willBeDone = !current.done;
      if (willBeDone) startRest(90);
      return { ...prev, [exId]: prev[exId].map((s, i) => i === idx ? { ...s, done: willBeDone } : s) };
    });
  }
  function updateSetField(exId, idx, field, value) {
    setSetLog(prev => ({ ...prev, [exId]: prev[exId].map((s, i) => i === idx ? { ...s, [field]: value } : s) }));
  }

  function swapExercise(exIndex) {
    if (!currentDay) return;
    const ex = currentDay.exercises[exIndex];
    const tier = settings?.tier || 'bodyweight';
    const usedIds = new Set(currentDay.exercises.map(e => e.id));
    const pool = EXERCISES.filter(e => e.muscle === ex.muscle && tierAllows(e.tier, tier) && !usedIds.has(e.id));
    if (pool.length === 0) return;
    const newEx = pool[Math.floor(Math.random() * pool.length)];
    const dayIdx = rotation % plan.length;
    const updatedDay = {
      ...currentDay,
      exercises: currentDay.exercises.map((e, i) => i === exIndex ? { ...newEx, sets: e.sets } : e),
    };
    const newPlan = plan.map((d, i) => i === dayIdx ? updatedDay : d);
    setPlan(newPlan);
    safeSet('plan', newPlan);
    setSetLog(prev => {
      const copy = { ...prev };
      delete copy[ex.id];
      copy[newEx.id] = Array.from({ length: ex.sets }, () => ({ weight: '', reps: '', done: false }));
      return copy;
    });
    if (expanded === ex.id) setExpanded(newEx.id);
  }

  async function finishWorkout() {
    if (!currentDay || currentDay.rest) return;
    const record = {
      date: todayISO(), dayLabel: currentDay.label,
      exercises: currentDay.exercises.map(ex => ({ name: ex.name, sets: setLog[ex.id] || [] })),
    };

    const newRecords = { ...records };
    const prsHit = [];
    currentDay.exercises.forEach(ex => {
      if (!ex.trackWeight) return;
      const sets = setLog[ex.id] || [];
      const maxW = sets.reduce((m, s) => {
        const w = parseFloat(s.weight);
        return !isNaN(w) && w > m ? w : m;
      }, 0);
      if (maxW > 0) {
        const prevBest = newRecords[ex.id]?.weight || 0;
        if (maxW > prevBest) {
          newRecords[ex.id] = { name: ex.name, weight: maxW, date: todayISO() };
          prsHit.push(ex.name);
        }
      }
    });

    const newLogs = [record, ...logs];
    const newRotation = rotation + 1;
    setLogs(newLogs); setRotation(newRotation); setRecords(newRecords); setNewPRs(prsHit);
    await safeSet('logs', newLogs);
    await safeSet('rotation', newRotation);
    await safeSet('records', newRecords);
    setJustFinished(true);
    skipRest();
    setTimeout(() => { setJustFinished(false); setNewPRs([]); }, 3200);
  }

  async function addBodyWeight(weightStr) {
    const val = parseFloat(weightStr);
    if (isNaN(val) || val <= 0) return;
    const entry = { date: todayISO(), weight: val };
    const filtered = bodyLog.filter(e => e.date !== entry.date);
    const newLog = [entry, ...filtered].sort((a, b) => b.date.localeCompare(a.date));
    setBodyLog(newLog);
    await safeSet('bodyLog', newLog);
  }

  async function passRestDay() {
    const newRotation = rotation + 1;
    setRotation(newRotation);
    await safeSet('rotation', newRotation);
  }

  async function resetAll() {
    await safeSet('settings', null); await safeSet('plan', null);
    await safeSet('rotation', 0); await safeSet('logs', []);
    await safeSet('authUser', null); await safeSet('records', null); await safeSet('bodyLog', null);
    setSettings(null); setPlan([]); setLogs([]); setRotation(0);
    setAuthUser(null); setRecords({}); setBodyLog([]);
    setView('login');
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f3e9da] flex flex-col items-center justify-center gap-3">
        <Wordmark size="lg" />
        <div className="text-[#a89884] text-xs tracking-widest uppercase font-mono">loading your week...</div>
      </div>
    );
  }

  if (view === 'login') {
    return <Login onLogin={handleAuth} onGuest={handleGuest} />;
  }

  if (view === 'onboarding') {
    return <Onboarding draftTier={draftTier} setDraftTier={setDraftTier} draftDays={draftDays} setDraftDays={setDraftDays} onGenerate={handleGenerate} />;
  }

  const setsTotal = Object.values(setLog).reduce((a, arr) => a + arr.length, 0);
  const setsDone = Object.values(setLog).reduce((a, arr) => a + arr.filter(s => s.done).length, 0);

  return (
    <div className="min-h-screen bg-[#f3e9da] text-[#4a3f35] font-sans pb-28 max-w-md mx-auto relative">
      <header className="px-6 pt-8 pb-5 flex items-center justify-between">
        <div>
          <Wordmark size="sm" />
          <h1 className="text-3xl font-serif mt-2">
            {authUser?.mode === 'guest' ? "Let's settle in" : `Hey, ${authUser?.name || 'there'}`}
          </h1>
          <p className="text-xs text-[#a89884] italic mt-1">{taglineForToday()}</p>
        </div>
        <div className="flex items-center gap-1.5 bg-[#fffaf3] rounded-full px-3.5 py-2 shadow-sm shrink-0">
          <Flame size={15} className="text-[#c97b5a]" />
          <span className="font-mono text-sm font-semibold">{computeStreak(logs)}</span>
        </div>
      </header>

      <main className="px-6">
        {tab === 'today' && (
          <TodayView
            day={currentDay} setLog={setLog} expanded={expanded} setExpanded={setExpanded}
            toggleSetDone={toggleSetDone} updateSetField={updateSetField} swapExercise={swapExercise}
            setsDone={setsDone} setsTotal={setsTotal}
            finishWorkout={finishWorkout} passRestDay={passRestDay} justFinished={justFinished} newPRs={newPRs}
          />
        )}
        {tab === 'plan' && <PlanView plan={plan} currentIdx={rotation % (plan.length || 1)} />}
        {tab === 'progress' && <ProgressView logs={logs} records={records} bodyLog={bodyLog} onAddWeight={addBodyWeight} />}
        {tab === 'settings' && (
          <SettingsView
            draftTier={draftTier} setDraftTier={setDraftTier}
            draftDays={draftDays} setDraftDays={setDraftDays}
            onRegenerate={handleGenerate} onReset={resetAll}
            authUser={authUser} onLogout={handleLogout}
          />
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#fffaf3]/95 backdrop-blur border-t border-[#e6d8c2] flex items-stretch shadow-[0_-4px_16px_rgba(74,63,53,0.05)]">
        <TabBtn icon={CalendarDays} label="Today" active={tab === 'today'} onClick={() => setTab('today')} />
        <TabBtn icon={ListChecks} label="Week" active={tab === 'plan'} onClick={() => setTab('plan')} />
        <TabBtn icon={TrendingUp} label="Progress" active={tab === 'progress'} onClick={() => setTab('progress')} />
        <TabBtn icon={SettingsIcon} label="Settings" active={tab === 'settings'} onClick={() => setTab('settings')} />
      </nav>

      <RestTimerBar active={restActive} seconds={restSeconds} onSkip={skipRest} onAdd={addRestTime} />
    </div>
  );
}

/* ---------------------------------------------------------
   LOGIN / SIGN UP
--------------------------------------------------------- */
function Login({ onLogin, onGuest }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function submit(e) {
    e.preventDefault();
    onLogin(mode === 'signup' ? name : email.split('@')[0]);
  }

  return (
    <div className="min-h-screen bg-[#f3e9da] text-[#4a3f35] font-sans flex flex-col max-w-md mx-auto">
      <div className="px-7 pt-20 pb-8 text-center">
        <div className="w-16 h-16 rounded-3xl bg-[#c97b5a] flex items-center justify-center mx-auto mb-5 shadow-sm">
          <Dumbbell size={26} className="text-[#fffaf3]" />
        </div>
        <Wordmark size="md" />
        <p className="text-[#a89884] text-sm mt-3">Sign in to keep your plan and progress saved.</p>
      </div>

      <div className="px-7 flex-1">
        <div className="flex bg-[#ece3d3] rounded-2xl p-1 mb-6">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${mode === 'login' ? 'bg-[#fffaf3] text-[#4a3f35] shadow-sm' : 'text-[#a89884]'}`}
          >
            Log in
          </button>
          <button
            onClick={() => setMode('signup')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${mode === 'signup' ? 'bg-[#fffaf3] text-[#4a3f35] shadow-sm' : 'text-[#a89884]'}`}
          >
            Sign up
          </button>
        </div>

        <form onSubmit={submit} className="space-y-3">
          {mode === 'signup' && (
            <div className="bg-[#fffaf3] rounded-2xl px-4 py-3.5 shadow-sm flex items-center gap-3">
              <User size={16} className="text-[#a89884] shrink-0" />
              <input
                type="text" placeholder="Your name" value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-transparent outline-none text-sm w-full placeholder:text-[#c4b9a4]"
              />
            </div>
          )}
          <div className="bg-[#fffaf3] rounded-2xl px-4 py-3.5 shadow-sm flex items-center gap-3">
            <span className="text-[#a89884] text-sm shrink-0">@</span>
            <input
              type="email" placeholder="Email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent outline-none text-sm w-full placeholder:text-[#c4b9a4]"
            />
          </div>
          <div className="bg-[#fffaf3] rounded-2xl px-4 py-3.5 shadow-sm flex items-center gap-3">
            <span className="text-[#a89884] text-sm shrink-0">•••</span>
            <input
              type="password" placeholder="Password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-transparent outline-none text-sm w-full placeholder:text-[#c4b9a4]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#4a3f35] text-[#fffaf3] font-semibold py-4 rounded-3xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-sm mt-2"
          >
            <LogIn size={16} /> {mode === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>

        <p className="text-[10px] text-center text-[#c4b9a4] mt-3 leading-relaxed">
          This is a portfolio demo — accounts aren't verified, just saved locally so your plan sticks around.
        </p>
      </div>

      <div className="px-7 pb-10 pt-4">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-px bg-[#e6d8c2] flex-1" />
          <span className="text-[10px] uppercase tracking-widest text-[#c4b9a4] font-mono">or</span>
          <div className="h-px bg-[#e6d8c2] flex-1" />
        </div>
        <button
          onClick={onGuest}
          className="w-full bg-[#ece3d3] text-[#4a3f35] font-semibold py-4 rounded-3xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
        >
          Just show me the workouts <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   ONBOARDING
--------------------------------------------------------- */
function Onboarding({ draftTier, setDraftTier, draftDays, setDraftDays, onGenerate }) {
  const tiers = [
    { id: 'bodyweight', label: 'Bodyweight only', icon: Dumbbell, desc: 'No equipment needed' },
    { id: 'home', label: 'Home gym', icon: HomeIcon, desc: 'Dumbbells, bands' },
    { id: 'gym', label: 'Full gym', icon: Building2, desc: 'Machines, barbells, everything' },
  ];
  return (
    <div className="min-h-screen bg-[#f3e9da] text-[#4a3f35] font-sans flex flex-col max-w-md mx-auto">
      <div className="px-7 pt-16 pb-7">
        <Wordmark size="sm" />
        <div className="text-xs uppercase tracking-[0.25em] text-[#c97b5a] font-mono mt-4 mb-2">set up</div>
        <h1 className="text-4xl font-serif leading-tight">Build a plan<br/>that feels easy</h1>
        <p className="text-[#a89884] text-sm mt-3.5 leading-relaxed">A couple quick questions and we'll put together a calm, balanced week for you — rest days included.</p>
      </div>

      <div className="px-7 flex-1">
        <div className="mb-8">
          <div className="text-xs uppercase tracking-widest text-[#a89884] font-mono mb-3">equipment access</div>
          <div className="space-y-2.5">
            {tiers.map(t => {
              const Icon = t.icon;
              const active = draftTier === t.id;
              return (
                <button key={t.id} onClick={() => setDraftTier(t.id)}
                  className={`w-full flex items-center gap-3.5 px-4 py-4 rounded-3xl border transition-all text-left shadow-sm ${
                    active ? 'bg-[#c97b5a]/10 border-[#c97b5a]' : 'bg-[#fffaf3] border-transparent'
                  }`}>
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${active ? 'bg-[#c97b5a] text-[#fffaf3]' : 'bg-[#f3e9da] text-[#a89884]'}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{t.label}</div>
                    <div className="text-xs text-[#a89884] mt-0.5">{t.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-8">
          <div className="text-xs uppercase tracking-widest text-[#a89884] font-mono mb-3">days per week</div>
          <div className="flex gap-2.5">
            {[3, 4, 5, 6].map(d => (
              <button key={d} onClick={() => setDraftDays(d)}
                className={`flex-1 py-4 rounded-2xl font-mono text-lg font-bold transition-all shadow-sm ${
                  draftDays === d ? 'bg-[#c97b5a] text-[#fffaf3]' : 'bg-[#fffaf3] text-[#a89884]'
                }`}>
                {d}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#a89884] mt-3">The rest of your week fills in with rest days, spaced out evenly.</p>
        </div>
      </div>

      <div className="px-7 pb-10">
        <button onClick={onGenerate}
          className="w-full bg-[#4a3f35] text-[#fffaf3] font-semibold py-4 rounded-3xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-sm">
          Generate my week <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   TODAY VIEW
--------------------------------------------------------- */
function TodayView({ day, setLog, expanded, setExpanded, toggleSetDone, updateSetField, swapExercise, setsDone, setsTotal, finishWorkout, passRestDay, justFinished, newPRs }) {
  if (!day) return null;

  if (day.rest) {
    return (
      <div>
        <div className="bg-[#fffaf3] rounded-3xl p-7 text-center shadow-sm">
          <div className="w-14 h-14 rounded-full bg-[#e9e3d3] flex items-center justify-center mx-auto mb-4">
            <Moon size={22} className="text-[#8a9b6e]" />
          </div>
          <div className="text-xs uppercase tracking-widest text-[#a89884] font-mono mb-1">today</div>
          <h2 className="text-2xl font-serif mb-2">Rest Day</h2>
          <p className="text-sm text-[#a89884] leading-relaxed max-w-xs mx-auto">
            No workout scheduled. Stretch, walk, hydrate, or just do nothing — recovery is part of the plan too.
          </p>
        </div>
        <button onClick={passRestDay}
          className="w-full mt-6 bg-[#fffaf3] text-[#4a3f35] font-semibold py-4 rounded-3xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-sm">
          <Coffee size={16} /> Mark rest day done
        </button>
      </div>
    );
  }

  const pct = setsTotal ? Math.round((setsDone / setsTotal) * 100) : 0;

  return (
    <div>
      <div className="bg-[#fffaf3] rounded-3xl p-5 mb-5 flex items-center justify-between shadow-sm">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#a89884] font-mono">today's session</div>
          <div className="text-2xl font-serif mt-1">{day.label}</div>
          <div className="text-xs text-[#a89884] mt-1">{day.exercises.length} exercises</div>
        </div>
        <RingProgress pct={pct} />
      </div>

      <div className="space-y-3">
        {day.exercises.map((ex, exIdx) => {
          const sets = setLog[ex.id] || [];
          const isOpen = expanded === ex.id;
          const doneCount = sets.filter(s => s.done).length;
          return (
            <div key={ex.id} className="bg-[#fffaf3] rounded-3xl overflow-hidden shadow-sm">
              <div className="w-full flex items-center justify-between px-5 py-4">
                <button onClick={() => setExpanded(isOpen ? null : ex.id)} className="text-left flex-1">
                  <div className="font-semibold text-sm">{ex.name}</div>
                  <div className="text-xs text-[#a89884] font-mono mt-0.5">{ex.sets} sets &middot; {ex.reps}</div>
                </button>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-mono ${doneCount === sets.length ? 'text-[#8a9b6e]' : 'text-[#a89884]'}`}>{doneCount}/{sets.length}</span>
                  <button onClick={() => swapExercise(exIdx)} title="Swap this exercise" className="w-7 h-7 rounded-lg flex items-center justify-center text-[#a89884] hover:text-[#c97b5a]">
                    <Repeat size={14} />
                  </button>
                  <button onClick={() => setExpanded(isOpen ? null : ex.id)}>
                    <ChevronDown size={16} className={`text-[#a89884] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>
              {isOpen && (
                <div className="px-5 pb-5 space-y-2">
                  {sets.map((s, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="text-xs font-mono text-[#a89884] w-5">{idx + 1}</span>
                      {ex.trackWeight && (
                        <input type="number" inputMode="decimal" placeholder="kg" value={s.weight}
                          onChange={(e) => updateSetField(ex.id, idx, 'weight', e.target.value)}
                          className="bg-[#f3e9da] rounded-xl px-2.5 py-2.5 text-sm w-16 text-center font-mono outline-none focus:ring-1 focus:ring-[#c97b5a]" />
                      )}
                      <input type="text" inputMode="numeric" placeholder={ex.reps} value={s.reps}
                        onChange={(e) => updateSetField(ex.id, idx, 'reps', e.target.value)}
                        className="bg-[#f3e9da] rounded-xl px-2.5 py-2.5 text-sm flex-1 text-center font-mono outline-none focus:ring-1 focus:ring-[#c97b5a]" />
                      <button onClick={() => toggleSetDone(ex.id, idx)}
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          s.done ? 'bg-[#8a9b6e] text-[#fffaf3]' : 'bg-[#f3e9da] text-[#a89884]'
                        }`}>
                        <Check size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button onClick={finishWorkout}
        className="w-full mt-6 bg-[#c97b5a] text-[#fffaf3] font-semibold py-4 rounded-3xl active:scale-[0.98] transition-transform shadow-sm">
        {justFinished ? 'Saved ✓' : 'Finish & Save Workout'}
      </button>
      {justFinished && newPRs && newPRs.length > 0 && (
        <div className="bg-[#fdf0e0] border border-[#c97b5a]/30 rounded-2xl px-4 py-3 mt-3 flex items-start gap-2.5">
          <Trophy size={16} className="text-[#c97b5a] shrink-0 mt-0.5" />
          <div className="text-xs text-[#4a3f35]">
            <span className="font-semibold">New personal record{newPRs.length > 1 ? 's' : ''}:</span> {newPRs.join(', ')}
          </div>
        </div>
      )}
      {justFinished && (!newPRs || newPRs.length === 0) && (
        <div className="text-center text-xs text-[#8a9b6e] font-mono mt-3">Nice work. Take your rest seriously too.</div>
      )}
    </div>
  );
}

function RingProgress({ pct }) {
  const r = 26, c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div className="relative w-16 h-16 shrink-0">
      <svg width="64" height="64" className="-rotate-90">
        <circle cx="32" cy="32" r={r} stroke="#f3e9da" strokeWidth="6" fill="none" />
        <circle cx="32" cy="32" r={r} stroke="#c97b5a" strokeWidth="6" fill="none"
          strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.4s ease' }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-xs font-mono font-bold">{pct}%</div>
    </div>
  );
}

/* ---------------------------------------------------------
   PLAN VIEW (full week incl. rest days)
--------------------------------------------------------- */
function PlanView({ plan, currentIdx }) {
  return (
    <div className="space-y-3">
      <div className="text-xs uppercase tracking-widest text-[#a89884] font-mono mb-1">your week</div>
      {plan.map((day, idx) => (
        <div key={day.id}
          className={`rounded-3xl p-4 shadow-sm ${day.rest ? 'bg-[#ece3d3]' : 'bg-[#fffaf3]'} ${idx === currentIdx ? 'ring-1 ring-[#c97b5a]' : ''}`}>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              {day.rest && <Moon size={14} className="text-[#8a9b6e]" />}
              <div className="font-semibold text-sm">{day.label}</div>
            </div>
            {idx === currentIdx && <span className="text-[10px] uppercase tracking-wider font-mono text-[#c97b5a]">up next</span>}
          </div>
          {day.rest ? (
            <div className="text-xs text-[#a89884] mt-1">A day to recover &mdash; no exercises planned.</div>
          ) : (
            <div className="space-y-1 mt-2">
              {day.exercises.map(ex => (
                <div key={ex.id} className="flex justify-between text-xs text-[#a89884]">
                  <span>{ex.name}</span>
                  <span className="font-mono">{ex.sets}×{ex.reps}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------
   PROGRESS VIEW
--------------------------------------------------------- */
function computeStreak(logs) {
  if (!logs.length) return 0;
  const dates = [...new Set(logs.map(l => l.date))].sort().reverse();
  let streak = 0; let cursor = todayISO();
  for (const d of dates) {
    const diff = daysBetween(d, cursor);
    if (diff === 0 || diff === 1) { streak++; cursor = d; } else break;
  }
  return streak;
}

function ProgressView({ logs, records, bodyLog, onAddWeight }) {
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d.toISOString().slice(0, 10);
  });
  const doneSet = new Set(logs.map(l => l.date));
  const [weightInput, setWeightInput] = useState('');
  const recordList = Object.values(records || {}).sort((a, b) => b.weight - a.weight);
  const latestWeight = bodyLog && bodyLog[0];
  const prevWeight = bodyLog && bodyLog[1];
  const trend = latestWeight && prevWeight ? (latestWeight.weight - prevWeight.weight) : null;

  function submitWeight(e) {
    e.preventDefault();
    if (!weightInput) return;
    onAddWeight(weightInput);
    setWeightInput('');
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-[#fffaf3] rounded-3xl p-5 shadow-sm">
          <div className="text-2xl font-serif">{logs.length}</div>
          <div className="text-xs text-[#a89884] mt-1">workouts logged</div>
        </div>
        <div className="bg-[#fffaf3] rounded-3xl p-5 shadow-sm">
          <div className="text-2xl font-serif flex items-center gap-1.5">{computeStreak(logs)} <Flame size={16} className="text-[#c97b5a]" /></div>
          <div className="text-xs text-[#a89884] mt-1">day streak</div>
        </div>
      </div>

      <div className="text-xs uppercase tracking-widest text-[#a89884] font-mono mb-3">last 7 days</div>
      <div className="flex justify-between mb-6 bg-[#fffaf3] rounded-3xl p-4 shadow-sm">
        {last7.map(d => {
          const active = doneSet.has(d);
          const label = new Date(d).toLocaleDateString('en-US', { weekday: 'narrow' });
          return (
            <div key={d} className="flex flex-col items-center gap-1.5">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${active ? 'bg-[#8a9b6e] text-[#fffaf3]' : 'bg-[#f3e9da] text-[#a89884]'}`}>
                {active ? <Check size={14} /> : null}
              </div>
              <span className="text-[10px] text-[#a89884] font-mono">{label}</span>
            </div>
          );
        })}
      </div>

      <div className="text-xs uppercase tracking-widest text-[#a89884] font-mono mb-3">body weight</div>
      <div className="bg-[#fffaf3] rounded-3xl p-5 shadow-sm mb-6">
        <form onSubmit={submitWeight} className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-2 bg-[#f3e9da] rounded-xl px-3 py-2.5 flex-1">
            <Scale size={14} className="text-[#a89884] shrink-0" />
            <input
              type="number" inputMode="decimal" placeholder="Log today's weight (kg)"
              value={weightInput} onChange={(e) => setWeightInput(e.target.value)}
              className="bg-transparent outline-none text-sm w-full placeholder:text-[#c4b9a4]"
            />
          </div>
          <button type="submit" className="w-10 h-10 rounded-xl bg-[#4a3f35] text-[#fffaf3] flex items-center justify-center shrink-0">
            <Plus size={16} />
          </button>
        </form>
        {latestWeight ? (
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl font-serif">{latestWeight.weight} kg</div>
              <div className="text-xs text-[#a89884] font-mono">{latestWeight.date}</div>
            </div>
            {trend !== null && (
              <span className={`text-xs font-mono px-2.5 py-1 rounded-full ${trend > 0 ? 'bg-[#f3e9da] text-[#a89884]' : trend < 0 ? 'bg-[#e9efd9] text-[#8a9b6e]' : 'bg-[#f3e9da] text-[#a89884]'}`}>
                {trend > 0 ? `+${trend.toFixed(1)}` : trend.toFixed(1)} kg
              </span>
            )}
          </div>
        ) : (
          <p className="text-xs text-[#a89884]">No entries yet — log your weight to start tracking trends.</p>
        )}
      </div>

      <div className="text-xs uppercase tracking-widest text-[#a89884] font-mono mb-3">personal records</div>
      {recordList.length === 0 ? (
        <div className="text-sm text-[#a89884] bg-[#fffaf3] rounded-3xl p-6 text-center shadow-sm mb-6">
          No PRs yet — your heaviest logged sets will show up here.
        </div>
      ) : (
        <div className="space-y-2 mb-6">
          {recordList.map((r, i) => (
            <div key={i} className="bg-[#fffaf3] rounded-2xl px-5 py-3.5 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-2.5">
                <Trophy size={15} className="text-[#c97b5a]" />
                <span className="text-sm font-semibold">{r.name}</span>
              </div>
              <span className="text-sm font-mono font-bold">{r.weight} kg</span>
            </div>
          ))}
        </div>
      )}

      <div className="text-xs uppercase tracking-widest text-[#a89884] font-mono mb-3">history</div>
      {logs.length === 0 && (
        <div className="text-sm text-[#a89884] bg-[#fffaf3] rounded-3xl p-6 text-center shadow-sm">
          No workouts logged yet — finish today's session to start your history.
        </div>
      )}
      <div className="space-y-2">
        {logs.slice(0, 20).map((l, i) => (
          <div key={i} className="bg-[#fffaf3] rounded-2xl px-5 py-3.5 flex items-center justify-between shadow-sm">
            <div>
              <div className="text-sm font-semibold">{l.dayLabel}</div>
              <div className="text-xs text-[#a89884] font-mono">{l.date}</div>
            </div>
            <div className="text-xs text-[#a89884] font-mono">{l.exercises.length} exercises</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   SETTINGS VIEW
--------------------------------------------------------- */
function SettingsView({ draftTier, setDraftTier, draftDays, setDraftDays, onRegenerate, onReset, authUser, onLogout }) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const tiers = [
    { id: 'bodyweight', label: 'Bodyweight', icon: Dumbbell },
    { id: 'home', label: 'Home gym', icon: HomeIcon },
    { id: 'gym', label: 'Full gym', icon: Building2 },
  ];
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-[#a89884] font-mono mb-3">equipment access</div>
      <div className="flex gap-2 mb-6">
        {tiers.map(t => {
          const Icon = t.icon; const active = draftTier === t.id;
          return (
            <button key={t.id} onClick={() => setDraftTier(t.id)}
              className={`flex-1 flex flex-col items-center gap-1.5 py-3.5 rounded-2xl text-xs font-semibold shadow-sm ${
                active ? 'bg-[#c97b5a] text-[#fffaf3]' : 'bg-[#fffaf3] text-[#a89884]'
              }`}>
              <Icon size={16} />{t.label}
            </button>
          );
        })}
      </div>

      <div className="text-xs uppercase tracking-widest text-[#a89884] font-mono mb-3">days per week</div>
      <div className="flex gap-2 mb-6">
        {[3, 4, 5, 6].map(d => (
          <button key={d} onClick={() => setDraftDays(d)}
            className={`flex-1 py-3.5 rounded-2xl font-mono font-bold shadow-sm ${
              draftDays === d ? 'bg-[#c97b5a] text-[#fffaf3]' : 'bg-[#fffaf3] text-[#a89884]'
            }`}>
            {d}
          </button>
        ))}
      </div>

      <button onClick={onRegenerate}
        className="w-full bg-[#4a3f35] text-[#fffaf3] font-semibold py-4 rounded-3xl flex items-center justify-center gap-2 mb-3 shadow-sm">
        <RotateCcw size={16} /> Regenerate week
      </button>
      <p className="text-xs text-[#a89884] text-center mb-8">Your workout history is kept when you regenerate.</p>

      {!confirmReset ? (
        <button onClick={() => setConfirmReset(true)} className="w-full flex items-center justify-center gap-2 text-[#a89884] text-sm py-3">
          <Trash2 size={14} /> Reset all data
        </button>
      ) : (
        <div className="bg-[#fffaf3] rounded-3xl p-5 text-center shadow-sm mb-6">
          <p className="text-sm mb-3">This clears your plan and workout history. This can't be undone.</p>
          <div className="flex gap-2">
            <button onClick={() => setConfirmReset(false)} className="flex-1 py-2.5 rounded-2xl bg-[#f3e9da] text-sm">Cancel</button>
            <button onClick={onReset} className="flex-1 py-2.5 rounded-2xl bg-[#c97b5a] text-[#fffaf3] text-sm font-semibold">Reset</button>
          </div>
        </div>
      )}

      {authUser?.mode === 'account' && (
        <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 text-[#a89884] text-sm py-3 mb-2">
          <LogOut size={14} /> Log out
        </button>
      )}

      <div className="mt-6">
        <button
          onClick={() => setShowAbout(!showAbout)}
          className="w-full flex items-center justify-between bg-[#fffaf3] rounded-3xl px-5 py-4 shadow-sm"
        >
          <div className="flex items-center gap-2.5">
            <Info size={16} className="text-[#a89884]" />
            <span className="text-sm font-semibold">About this app</span>
          </div>
          <ChevronDown size={16} className={`text-[#a89884] transition-transform ${showAbout ? 'rotate-180' : ''}`} />
        </button>
        {showAbout && (
          <div className="bg-[#fffaf3] rounded-3xl px-5 py-5 shadow-sm mt-2 text-sm text-[#6e6153] leading-relaxed space-y-3">
            <Wordmark size="sm" />
            <p>Made by <span className="font-semibold text-[#4a3f35]">Treasure</span> — final-year Software Engineering student, built as a portfolio project.</p>
            <p>TOUGH is a generative workout planner: pick your equipment and days, and it builds a balanced weekly split with rest days woven in automatically — plus rest timers, exercise swaps, and personal record tracking.</p>
            <p className="italic text-[#8a9b6e]">Why I built this: most gym apps feel clinical. I wanted something that felt calm to open — a planner, not a drill sergeant.</p>
            <div className="flex flex-col gap-2 pt-1">
              <a href="https://github.com/your-username" target="_blank" rel="noreferrer"
                className="flex items-center gap-2 text-[#4a3f35] font-medium">
                <Github size={14} /> github.com/your-username
              </a>
              <a href="mailto:your.email@example.com"
                className="flex items-center gap-2 text-[#4a3f35] font-medium">
                <Mail size={14} /> your.email@example.com
              </a>
            </div>
            <p className="text-xs text-[#a89884] font-mono uppercase tracking-wide pt-1">React &middot; persistent storage &middot; v1.1.0</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   TAB BAR BUTTON
--------------------------------------------------------- */
function TabBtn({ icon: Icon, label, active, onClick }) {
  return (
    <button onClick={onClick} className="flex-1 flex flex-col items-center gap-1 py-3.5">
      <Icon size={19} className={active ? 'text-[#c97b5a]' : 'text-[#bcae98]'} />
      <span className={`text-[10px] font-mono uppercase tracking-wide ${active ? 'text-[#c97b5a]' : 'text-[#bcae98]'}`}>{label}</span>
    </button>
  );
}
