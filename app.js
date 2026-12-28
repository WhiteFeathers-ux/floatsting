(function (global) {
'use strict';

const WORKOUTS = {
  "upper": {
    "type": "up",
    "name": "Upper",
    "tag": "Chest + Back + Core",
    "freq": "Upper",
    "short": "Upper",
    "ex": [
      [
        "1",
        "Incline Barbell Bench Press",
        "3×6–10 · 2–3m"
      ],
      [
        "2",
        "Chest-Supported Row",
        "3×8–12 · 2m"
      ],
      [
        "3",
        "Incline Dumbbell Press",
        "2×8–12 · 2m"
      ],
      [
        "4",
        "Lat Pulldown",
        "3×8–12 · 2m"
      ],
      [
        "5",
        "Lateral Raise",
        "3×12–20 · 60–90s"
      ],
      [
        "6",
        "Kneeling Ab-Wheel Rollout",
        "2×6–10 · 90s"
      ]
    ],
    "note": "16 working sets. Lat pulldown: pull elbows down toward the hips and let the arms rise to a full stretch at the top. Lateral raise: lead with the elbow and stop just above shoulder height. Complete each exercise before moving on. Rollouts: brace ribs over pelvis and move only as far as possible without the lower back arching. Start with a short kneeling range or a stability-ball rollout. Stop before losing trunk position; add range before load. Aim for 45–60 minutes; allow up to 65 with warm-ups and equipment waits. Do not shorten compound rest just to finish."
  },
  "lower": {
    "type": "lo",
    "name": "Lower",
    "tag": "Legs + Abs",
    "freq": "Lower",
    "short": "Lower",
    "ex": [
      [
        "1",
        "Hack Squat",
        "3×6–10 · 2–3m"
      ],
      [
        "2",
        "Romanian Deadlift",
        "3×8–10 · 2–3m"
      ],
      [
        "3",
        "Seated Leg Curl",
        "2×10–15 · 90s"
      ],
      [
        "4",
        "Leg Extension",
        "2×10–15 · 90s"
      ],
      [
        "5",
        "Standing Calf Raise",
        "3×10–15 · 90s"
      ],
      [
        "6",
        "Cable Crunch",
        "3×10–15 · 90s"
      ],
      [
        "7",
        "Lateral Raise",
        "2×12–20 · 60s"
      ]
    ],
    "note": "18 working sets. Lateral raise (cable or seated dumbbell): light load, lead with the elbow, stop before any shoulder pinch. Back squat is an alternative if a hack squat is unavailable; keep the choice consistent. Warm up separately for the hinge. Curl ribs toward pelvis during crunches. Add the smallest load once all sets reach 15 clean reps with 1–2 reps left. Aim for 45–60 minutes; allow up to 65 with warm-ups and equipment waits. Do not shorten compound rest just to finish."
  },
  "full": {
    "type": "full",
    "name": "Full Body",
    "tag": "Legs + Push + Pull",
    "freq": "Full Body",
    "short": "Full Body",
    "ex": [
      [
        "1",
        "Leg Press",
        "3×8–12 · 2–3m"
      ],
      [
        "2",
        "Incline Dumbbell Press",
        "3×8–12 · 2m"
      ],
      [
        "3",
        "Lat Pulldown",
        "3×8–12 · 2m"
      ],
      [
        "4",
        "Seated Leg Curl",
        "3×10–15 · 90s"
      ],
      [
        "5",
        "Chest-Supported Row",
        "3×8–12 · 2m"
      ],
      [
        "6",
        "Lateral Raise",
        "2×12–20 · 60s"
      ],
      [
        "7",
        "Pallof Press",
        "2×10–12/side · 60–90s"
      ]
    ],
    "note": "19 working sets. Warm up before the leg press and again before pressing. Keep rows chest-supported. For the Pallof press, pause for two seconds with arms extended and keep your hips still. Train both sides."
  },
  "flash": {
    "type": "lo",
    "name": "Cardio Day",
    "tag": "Cardio + Functional",
    "freq": "Cardio Day",
    "short": "Cardio Day",
    "ex": [
      [
        "1",
        "Bike or Incline Walk",
        "25 min",
        "easy, can talk"
      ],
      [
        "2",
        "Sled Push",
        "3×20 m · 60s"
      ],
      [
        "3",
        "Farmer Carry",
        "3×30s · 60s"
      ],
      [
        "4",
        "Half-Kneeling Cable Chop",
        "3×10/side · 60s"
      ],
      [
        "5",
        "Side Plank",
        "5×10s/side",
        "bent knees"
      ],
      [
        "6",
        "Bird Dog",
        "5×10s/side",
        "back flat"
      ],
      [
        "7",
        "Curl-Up",
        "5×10s",
        "small lift"
      ],
      [
        "8",
        "Dead Bug",
        "2×8/side",
        "low back down"
      ]
    ],
    "note": "About 55 minutes with a 5 minute warm-up.<br><br><b>Cardio:</b> stay easy enough to talk in full sentences. Walk if sitting bothers your back.<br><br><b>Strength:</b> do moves 2, 3 and 4 as a circuit, 3 rounds. Keep the chop light and your trunk still.<br><br><b>Abs and back:</b> hold each rep 10 seconds and keep breathing. Curl-Up: one knee bent, hands under your lower back.<br><br><b>No gym:</b> brisk walk or easy jog, step-ups 8 per leg, carry two loaded bags, and a band chop.<br><br>Stop anything that makes back pain worse."
  },
  "rest": {
    "type": "rest",
    "name": "Full Rest",
    "tag": "Recover",
    "freq": "Rest",
    "short": "Full rest",
    "ex": [],
    "note": "Nothing scheduled. Easy walking or gentle mobility is optional. Keep meals, protein and sleep consistent."
  }
};
const ROTATION = [
  ['upper','lower','rest','flash','full','flash','rest']
];
/* Swimming is paused (Black, 2026-12-28). Set true to bring both swims back on their old days. */
const SWIMMING = false;
const CARDIO = [
  null,
  {
    "short": "Swim A",
    "note": "<b>60-minute pool block: technique and easy endurance.</b>  Use a supervised 25-metre or 25-yard pool; each 25 below is one length in that pool. Choose a shorter teaching area with an instructor if a length is not yet comfortable. Rest 30–60 seconds after each length, longer until breathing is comfortable. The clock is a time budget, not a deadline. Stop a block when its repetitions or time budget are reached; spare time is for recovery or instructor feedback, not extra lengths.<br><br><b>0–5 min:</b> Check in, choose one technique cue with an instructor, and settle breathing at the wall.<br><b>5–15 min:</b> 4 × 25 easy freestyle.<br><b>15–30 min:</b> 4 × 25 easy technique swimming. Focus on relaxed exhalation into the water and a comfortable breath to the side; breathe whenever needed.<br><b>30–50 min:</b> 6 × 25 easy freestyle, effort 3–4/10. Keep every length controlled.<br><b>50–55 min:</b> 2 × 25 very easy.<br><b>55–60 min:</b> Recover and record total distance, longest comfortable repeat and one technique cue.<br><br><b>Starting dose:</b> The full outline is 400 metres/yards, including rests within the hour. For the first two visits, use half the repeats in every block if needed (200 total). A one-hour lesson can replace either session. End early if control fades; filling an hour is not the goal.<br><br><b>Progress only after two comfortable sessions:</b> Add 2 × 25 to the main set (50 total), or replace a pair of 25s with one 50 at the same total distance. Change one thing at a time; do not also reduce rest or increase speed. The hour remains the cap.<br><br><b>Pool safety:</b> No breath-holding, hyperventilation, underwater-distance challenges, paddles or butterfly sets in this beginner block. Stop for shoulder pain, dizziness or loss of breathing control. Use an instructor for skill development."
  },
  null,
  null,
  null,
  {
    "short": "Swim B",
    "note": "<b>60-minute pool block: repeatable pace and technique.</b>  Use a supervised 25-metre or 25-yard pool; each 25 below is one length in that pool. Choose a shorter teaching area with an instructor if a length is not yet comfortable. Rest 30–60 seconds after each length, longer until breathing is comfortable. The clock is a time budget, not a deadline. Stop a block when its repetitions or time budget are reached; spare time is for recovery or instructor feedback, not extra lengths.<br><br><b>0–5 min:</b> Check shoulder comfort and review the technique cue.<br><b>5–15 min:</b> 4 × 25 easy freestyle.<br><b>15–30 min:</b> 4 × 25 relaxed freestyle with consistent breathing and smooth strokes.<br><b>30–50 min:</b> 2 rounds of 3 × 25 freestyle. If the whole session stays controlled, make the middle length of each round moderate (5/10), with the others easy. Rest 30–60 seconds after each length and 2 minutes between rounds. No sprints.<br><b>50–55 min:</b> 2 × 25 very easy.<br><b>55–60 min:</b> Recover and record distance, effort and whether the final length stayed as smooth as the first.<br><br><b>Starting dose:</b> The full outline is 400 metres/yards, including rests within the hour. For the first two visits, use half the repeats in every block if needed (200 total). A one-hour lesson can replace either session. End early if control fades; filling an hour is not the goal.<br><br><b>Progress only after two comfortable sessions:</b> Add 2 × 25 to the main set (50 total), or replace a pair of 25s with one 50 at the same total distance. Change one thing at a time; do not also reduce rest or increase speed. The hour remains the cap.<br><br><b>Pool safety:</b> No breath-holding, hyperventilation, underwater-distance challenges, paddles or butterfly sets in this beginner block. Stop for shoulder pain, dizziness or loss of breathing control. Use an instructor for skill development."
  },
  null
];
const BACK = {
  "lead": "About 10 minutes, 3 to 5 days a week. Hold each rep 10 seconds and keep breathing.",
  "moves": [
    [
      "Side Plank",
      "5 per side",
      "Elbow under shoulder, knees bent to start, hips in one line."
    ],
    [
      "Bird Dog",
      "5 per side",
      "Reach opposite arm and leg. Keep your back flat."
    ],
    [
      "Curl-Up",
      "5",
      "One knee bent, hands under your lower back. Lift only head and shoulders."
    ],
    [
      "Glute Bridge",
      "2×10",
      "Drive through the heels and squeeze at the top."
    ]
  ],
  "care": "While your back hurts, go lighter on Romanian deadlifts and skip cable crunches. Stop any move that makes it worse.",
  "flags": "Get emergency care for weakness or numbness in both legs, numbness around the groin, or bladder or bowel changes."
};
const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const LONG = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const KEYS = ['mon','tue','wed-rest','thu','fri-full','sat-cardio','sun'];
/* Cast: one fighter per kind of day, Tide owns the pool. Presentation only. */
const FIGHTERS = {
  upper: { key: 'gale', name: 'Gale', kanji: '風', color: '#5ef2a0', label: 'Upper', title: 'Wood sage' },
  lower: { key: 'fang', name: 'Fang', kanji: '牙', color: '#ff3b6b', label: 'Lower', title: 'Wolf huntress' },
  push: { key: 'ember', name: 'Ember', kanji: '炎', color: '#ff7a3d', label: 'Rest', title: 'Raven flame' },
  pull: { key: 'volt', name: 'Volt', kanji: '雷', color: '#ffe14a', label: 'Full Body', title: 'Storm dancer' },
  legs: { key: 'granite', name: 'Granite', kanji: '岩', color: '#b48cff', label: 'Cardio', title: 'Sand guardian' },
  pool: { key: 'tide', name: 'Tide', kanji: '水', color: '#22d3ee', label: 'On break', title: 'Sea turtle sage' },
  rest: { key: 'still', name: 'Still', kanji: '静', color: '#bcd6ff', label: 'Rest', title: 'Twin lion guardian' },
  flash: { key: 'flash', name: 'Flash', kanji: '閃', color: '#5b8cff', label: 'Cardio', title: 'Toad sage' }
};
// Sessions with matching routines still have separate art and progress when moved.
const CAST_BY_ORIGIN = ['upper','lower','push','flash','pull','legs','rest'];
const fighterOf = d => FIGHTERS[CAST_BY_ORIGIN[d.origin]] || FIGHTERS.rest;
/* scene art shown on each fighter's own day: art/scenes/<key>-<n>.webp */
/* face x (0..1) for scenes whose subject is off center, so every face lands in the same spot */
const SCENE_FX = {"flash-7":0.55,"flash-8":0.45,"fang-13":0.46,"ember-13":0.53,"volt-13":0.53,"granite-14":0.58,"tide-7":0.45,"still-12":0.45,"ember-11":0.52,"volt-11":0.48,"still-10":0.52,"granite-8":0.46,"ember-10":0.39,"fang-1":0.43,"fang-3":0.64,"fang-6":0.45,"fang-7":0.38,"fang-8":0.42,"gale-3":0.41,"still-5":0.37,"still-8":0.59,"volt-4":0.65,"volt-6":0.42,"volt-7":0.3,"fang-14":0.56,"fang-15":0.53,"fang-16":0.55,"ember-14":0.49,"ember-15":0.5,"ember-16":0.52,"volt-14":0.55,"volt-15":0.54,"volt-16":0.54,"still-14":0.49,"still-13":0.44,"still-15":0.45,"fang-17":0.51,"fang-19":0.43,"fang-18":0.49,"ember-18":0.5,"ember-20":0.51,"ember-17":0.51,"ember-19":0.31,"volt-17":0.49,"volt-18":0.51,"volt-19":0.42,"still-19":0.47,"still-16":0.46,"still-18":0.5,"still-17":0.48,"fang-20":0.56,"fang-21":0.51,"fang-22":0.55,"fang-23":0.51,"fang-24":0.49,"fang-25":0.43,"still-20":0.46,"still-21":0.5,"still-22":0.31,"ember-21":0.47,"granite-15":0.48};
/* Rotating portraits share the same setting per fighter; earlier scenes stay in art/scenes */
const SCENES = { gale: [7], fang: [20,23,21,25,24,22], ember: [14,18,15,21,17,19], volt: [14,17,15,18,16,19], granite: [15], tide: [7], still: [13,22,14,20,18,21], flash: [9] };
const POSE_VIEWS = ['today', 'week', 'guide', 'victory'];
const fid = f => Object.keys(FIGHTERS).find(k => FIGHTERS[k] === f);
const heroArt = (f, inner) => '<div class="fs-hero-art" aria-hidden="true"><span class="fs-kanji">' + f.kanji + '</span>' + inner + '</div><button class="fs-art-open" data-act="castsheet" data-k="' + fid(f) + '" aria-label="View ' + f.name + '"></button>';
const isSwim = d => !!d.cardio && /swim/i.test(d.cardio.short) && !/optional/i.test(d.cardio.short);

const svg = (d, extra) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + d + '</svg>';
const ICON = {
  coach: svg('<path d="M4 4h16v13H9l-5 4zM8 9h8m-8 4h5"/>'),
  today: svg('<path d="M4 8v8m4-11v14m8-14v14m4-11v8M8 12h8M2 12h2m16 0h2"/>'),
  week: svg('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18"/>'),
  check: svg('<path d="m5 12 4 4L19 6"/>', ' stroke-width="2.4"'),
  chev: svg('<path d="m9 6 6 6-6 6"/>', ' class="fs-chev"'),
  back: svg('<path d="m15 6-6 6 6 6"/>'),
  note: svg('<path d="M5 4h14v12l-4 4H5zM15 20v-4h4M8 9h8M8 13h5"/>', ' class="fs-ico"'),
  swim: svg('<path d="M2 16c2-3 4 3 6 0s4 3 6 0 4 3 8 0M2 20c2-3 4 3 6 0s4 3 6 0 4 3 8 0M5 11l5-4 5 4m-5-4 3-4"/><circle cx="18" cy="6" r="2"/>', ' class="fs-ico"'),
  run: svg('<path d="M3 12h4l2-6 4 12 2-6h6"/>', ' class="fs-ico"'),
  body: svg('<circle cx="12" cy="4.5" r="2.2"/><path d="M5 9h14M12 7v7M9 21l3-7 3 7"/>', ' class="fs-ico"'),
  close: svg('<path d="m6 6 12 12M18 6 6 18"/>'),
  play: svg('<path d="M8 5v14l11-7z" fill="currentColor"/>'),
  pause: svg('<path d="M8 5v14M16 5v14"/>', ' stroke-width="3"')
};

function weekStart(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d;
}
function dateKey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function shortDate(d) { return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }
function splitRx(pr) { const p = pr.split(' · '); return [p[0], p[1] || 'as needed']; }
function splitCardio(note) {
  const m = /^<b>(.*?)<\/b>\s*(.*)$/.exec(note);
  return m ? [m[1].replace(/\.$/, ''), m[2]] : [note, ''];
}

function mount(root, opts) {
  opts = opts || {};
  const NS = opts.ns || 'floatsting:';
  const now = opts.now ? new Date(opts.now) : new Date();
  let todayIdx = (now.getDay() + 6) % 7;
  let monday = weekStart(now);
  const S = {
    view: opts.view || 'today', day: opts.day == null ? null : opts.day,
    preview: !!opts.preview, checks: {}, orders: {}, storageError: !!opts.storageError,
    sheet: opts.sheet || null, sheetFrom: null,
  };
  function art(f, d, view) {
    d = d || shownDay();
    const context = view || S.view;
    let pose = { today: 0, week: 1, guide: 2, victory: 3 }[context] || 0;
    const alternate = f.key === 'tide' && d.origin === 5;
    const extra = alternate && pose < 2;
    const file = f.key === 'fang' ? 'fang-garnet-poses.webp' : f.key + (extra ? '-pair' : '') + '-poses.webp';
    const w = extra ? 1536 : 1122, h = extra ? 1024 : 1402;
    const cw = w / 2, ch = extra ? h : f.key === 'tide' ? (pose < 2 ? 670 : 728) : h / 2;
    const x = (pose % 2) * cw, y = extra ? 0 : f.key === 'tide' ? (pose < 2 ? 0 : 674) : Math.floor(pose / 2) * ch;
    const faces = {
      gale: [[50,22],[50,22],[48,23],[49,23]],
      fang: [[51,25],[48,25],[52,26],[58,23]],
      ember: [[47,28],[42,29],[51,29],[42,29]],
      volt: [[49,30],[46,28],[56,31],[54,32]],
      still: [[49,27],[44,20],[49,29],[40,26]],
      tide: [[59,36],[58,25],[54,23],[59,24]],
      granite: [[49,22],[52,20],[51,23],[46,20]],
      flash: [[58,22],[53,28],[56,27],[54,29]]
    };
    const face = extra ? [[53,26],[57,26]][pose] : faces[f.key][pose];
    const src = global.FS_ART ? global.FS_ART[file] : 'art/' + file;
    const phase = ['gale','fang','ember','volt','still','tide','granite','flash'].indexOf(f.key) * .7 + pose * .4;
    return '<svg class="fs-art fs-art-' + f.key + '" data-pose="' + f.key + '-' + (extra ? pose + 4 : pose) + '" style="--art-phase:-' + phase + 's;--zoom:270%;--fx:-' + face[0] + '%;--fy:-' + face[1] + '%" width="' + cw + '" height="' + ch + '" viewBox="0 0 ' + cw + ' ' + ch + '" preserveAspectRatio="xMidYMin slice" overflow="hidden" aria-hidden="true">' +
      '<ellipse class="fs-art-energy" cx="' + cw*.5 + '" cy="' + ch*.55 + '" rx="' + cw*.35 + '" ry="' + ch*.3 + '" fill="' + f.color + '" opacity=".06"/>' +
      '<g class="fs-figure"><svg width="' + cw + '" height="' + ch + '" viewBox="' + [x,y,cw,ch].join(' ') + '" overflow="hidden"><image href="' + src + '" width="' + w + '" height="' + h + '"/></svg></g></svg>';

  }
  const av = (f, cls, d, view) => '<span class="fs-av' + (cls ? ' ' + cls : '') + '" style="--el:' + f.color + '" aria-hidden="true">' + art(f, d, view) + '</span>';

  function read(key, fallback) {
    try { const v=localStorage.getItem(NS+key); return v===null?fallback:JSON.parse(v); }
    catch(e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(NS+key,JSON.stringify(value)); S.storageError=false; }
    catch(e) { S.storageError=true; }
  }
  /* width block inserted Straight-Arm Pulldown at Pull row 2; shift saved Pull checks once so they stay on the same exercise */
  if (!read('width-v1', false)) {
    try {
      Object.keys(localStorage).filter(k => k.indexOf(NS + 'checks:swim-core-v5:') === 0).forEach(k => {
        const wk = JSON.parse(localStorage.getItem(k));
        if (wk && Array.isArray(wk.fri)) { wk.fri = wk.fri.map(i => Number.isInteger(i) && i >= 2 ? i + 1 : i); localStorage.setItem(k, JSON.stringify(wk)); }
      });
    } catch(e) {}
    write('width-v1', true);
  }
  S.artMotion =read('character-motion', true) !== false;

  function weekOf(preview) { const w = new Date(monday); if (preview) w.setDate(w.getDate() + 7 * Number(preview)); return w; }
  function weekOrder(preview) {
    const k = dateKey(weekOf(preview));
    if (!S.orders[k]) {
      const saved = read('order:swim-core-v5:' + k, null);
      S.orders[k] = Array.isArray(saved) && saved.length === 7 && new Set(saved).size === 7 && saved.every(i => Number.isInteger(i) && i >= 0 && i < 7) ? saved : [0,1,2,3,4,5,6];
    }
    return S.orders[k];
  }
  function swapSessions(preview, from, to) {
    if (![from,to].every(i => Number.isInteger(i) && i >= 0 && i < 7)) return;
    const order = weekOrder(preview).slice();
    [order[from],order[to]] = [order[to],order[from]];
    S.orders[dateKey(weekOf(preview))] = order;
    write('order:swim-core-v5:' + dateKey(weekOf(preview)), order);
  }
  function planFor(preview) {
    const week = weekOf(preview);
    const weeks = Math.round((Date.UTC(week.getFullYear(), week.getMonth(), week.getDate()) - Date.UTC(2026, 8, 21)) / 604800000);
    const rotation = ((weeks % ROTATION.length) + ROTATION.length) % ROTATION.length;
    return weekOrder(preview).map((origin, i) => {
      const id = ROTATION[rotation][origin];
      const date = new Date(week); date.setDate(date.getDate() + i);
      return Object.assign({}, WORKOUTS[id], { id: id, cardio: SWIMMING ? CARDIO[origin] : null, key: KEYS[origin], origin: origin, idx: i, date: date, rotation: rotation, preview: preview });
    });
  }
  function weekChecks(preview) {
    const k=dateKey(weekOf(preview));
    if (!Object.prototype.hasOwnProperty.call(S.checks,k)) {
      let saved=read('checks:swim-core-v5:'+k,null);
      if (saved===null) {
        const previous=read('checks:swim-build-v4:'+k,{});
        const changed={upper:[5],lower:[]};
        saved={};
        planFor(preview).forEach(d=>{
          if (changed[d.id] && Array.isArray(previous?.[d.key])) saved[d.key]=previous[d.key].filter(i=>Number.isInteger(i)&&i>=0&&i<d.ex.length&&!changed[d.id].includes(i));
        });
        write('checks:swim-core-v5:'+k,saved);
      }
      S.checks[k]=saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{};
    }
    return S.checks[k];
  }
  function done(d) {
    const arr=weekChecks(d.preview)[d.key];
    return Array.isArray(arr)?[...new Set(arr.filter(i=>Number.isInteger(i)&&i>=0&&i<d.ex.length))]:[];
  }
  function setDone(d,arr) {
    const wk=weekChecks(d.preview); wk[d.key]=arr;
    write('checks:swim-core-v5:'+dateKey(weekOf(d.preview)),wk);
  }
  function backDone(d) { return weekChecks(d.preview)[d.key + ':back'] === true; }
  function swimDone(d) { return isSwim(d) && weekChecks(d.preview)[d.key + ':swim'] === true; }

  /* sets on the exercise in play: load one plate per finished set, rest runs on its own, the last plate checks the exercise */
  let rest = null;
  const setCount = rx => { const m = /^(\d+)×/.exec(rx[0]); return m ? +m[1] : 0; };
  const restSecs = t => { const m = /^(\d+)(?:–\d+)?(m|s)/.exec(t); return m ? +m[1] * (m[2] === 'm' ? 60 : 1) : 0; };
  const setsDone = (d, i) => { const v = (weekChecks(d.preview)[d.key + ':sets'] || {})[i]; return Number.isInteger(v) && v > 0 ? v : 0; };
  function setSets(d, i, n) {
    const wk = weekChecks(d.preview), all = Object.assign({}, wk[d.key + ':sets']);
    if (n) all[i] = n; else delete all[i];
    wk[d.key + ':sets'] = all; write('checks:swim-core-v5:' + dateKey(weekOf(d.preview)), wk);
  }
  const clock = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  const restLeft = () => rest ? Math.max(0, Math.ceil((rest.end - Date.now()) / 1000)) : 0;
  function setsHTML(d, i, rx) {
    const n = setCount(rx); if (!n) return '';
    const k = Math.min(setsDone(d, i), n - 1), mine = rest && rest.day === dateKey(d.date), left = mine ? restLeft() : 0;
    let h = '<div class="fs-sets" role="group" aria-label="Sets">';
    for (let s = 0; s < n; s++) h += '<button class="fs-disc' + (s === k ? ' is-now' : '') + '" data-act="set" data-idx="' + d.idx + '" data-i="' + i + '" data-p="' + (s + 1) + '" aria-pressed="' + (s < k) + '" aria-label="Set ' + (s + 1) + '"><span>' + (s + 1) + '</span></button>';
    return h + (left ? '<button class="fs-rest-run" data-act="skiprest" aria-label="Skip rest"><b data-rest>' + clock(left) + '</b><small>Skip rest</small><i style="animation-duration:' + rest.secs + 's;animation-delay:-' + (rest.secs - left) + 's"></i></button>'
      : '<p class="fs-rest-run">' + (mine && k ? '<b>Go</b><small>Rest is up</small>' : '<small>Tap after each set</small>') + '</p>') + '</div>' + dialHTML(d, i);
  }
  /* weight on the exercise in play: a ruler dragged under a fixed mark, 5 lb a notch. The last different day stays in view as the number to beat. */
  const LOADED = /Press|Row|Pulldown|Raise|Squat|Deadlift|Leg Curl|Extension|Crunch|Chop|Carry|Sled/, NOTCH = 14, TOP = 200;
  const weights = read('weights-v1', {}) || {};
  function weightOf(name, day) {
    const log = weights[name] || {}, days = Object.keys(log).sort(), before = days.filter(k => k < day).pop();
    return { now: log[day] ?? null, last: before ? log[before] : null, start: log[day] ?? (before ? log[before] : 45) };
  }
  function dialHTML(d, i) {
    const name = d.ex[i][1]; if (!LOADED.test(name)) return '';
    const w = weightOf(name, dateKey(d.date));
    return '<div class="fs-dial" role="slider" tabindex="0" aria-label="Weight in pounds" aria-valuemin="0" aria-valuemax="' + TOP * 5 + '" aria-valuenow="' + w.start + '" data-name="' + name + '" data-day="' + dateKey(d.date) + '"><i class="fs-ruler" style="transform:translateX(' + -w.start / 5 * NOTCH + 'px)"></i>' +
      '<b><span data-lb>' + w.start + '</span> lb</b><small>' + (w.last == null ? 'Drag to set' : 'Last ' + w.last) + '</small></div>';
  }
  function setDial(el, v, save) {
    v = Math.max(0, Math.min(TOP * 5, Math.round(v / 5) * 5));
    if (+el.getAttribute('aria-valuenow') !== v) { el.setAttribute('aria-valuenow', v); el.querySelector('[data-lb]').textContent = v; try { if (navigator.vibrate) navigator.vibrate(4); } catch (e) {} }
    if (save) { (weights[el.dataset.name] = weights[el.dataset.name] || {})[el.dataset.day] = v; write('weights-v1', weights); el.querySelector('.fs-ruler').style.transform = 'translateX(' + -v / 5 * NOTCH + 'px)'; }
    return v;
  }
  function startRest(secs, d) {
    clearInterval(startRest.t); rest = secs ? { day: dateKey(d.date), secs: secs, end: Date.now() + secs * 1000 } : null;
    if (rest) startRest.t = setInterval(() => {
      const left = restLeft(), el = root.querySelector('[data-rest]');
      if (el && left) el.textContent = clock(left);
      if (!left) {
        clearInterval(startRest.t);
        if (el) { const box = el.closest('.fs-rest-run'); const p = document.createElement('p'); p.className = 'fs-rest-run is-go'; p.setAttribute('role', 'status'); p.innerHTML = '<b>Go</b><small>Rest is up</small>'; box.replaceWith(p); }
        try { if (navigator.vibrate) navigator.vibrate([60, 60, 60]); } catch (e) {}
      }
    }, 250);
  }

  /* ---------- views ---------- */
  function dayHTML(d, back) {
    const n = d.ex.length, dn = done(d), isRest = !n, f = fighterOf(d);
    let h = '<div class="fs-col fs-md-detail" style="--el:' + f.color + '">';
    const stamp = ', ' + shortDate(d.date) + (d.preview ? ' · Next week' : '');
    if (back) h += '<div class="fs-backrow"><button class="fs-back" data-act="back">' + ICON.back + back + '</button></div>';
    h += '<header class="fs-head fs-hero"><div class="fs-hero-text">' +
      '<h1 class="fs-h1">' + d.name + '</h1><p class="fs-sub">' + (isRest ? 'Nothing scheduled today' : d.tag.replace(/ \+ /g, ', ')) + '</p>' +
      '<p class="fs-eyebrow fs-meta">' + LONG[d.idx] + stamp + '</p></div>' +
      heroArt(f, art(f, d)) + '</header>';
    if (S.storageError) h += '<p class="fs-notice" role="status">Progress could not be saved on this device. Keep this page open to retain these checks for now.</p>';
    if (isRest) {
      h += '<button class="fs-move" data-act="move" data-idx="' + d.idx + '">Move rest day</button>';
      const plan = planFor(d.preview);
      let nx = plan.slice(d.idx + 1).find(p => p.ex.length), when;
      if (nx) when = LONG[nx.idx]; else { nx = planFor(Number(d.preview) + 1).find(p => p.ex.length); when = 'Next ' + LONG[nx.idx]; }
      h += '<div class="fs-rest"><div class="fs-rest-art" aria-hidden="true"><span class="fs-kanji">' + f.kanji + '</span>' + art(f, d) + '</div><p>' + d.note + '</p></div>' +
        '<p class="fs-next">' + av(fighterOf(nx), '', nx) + '<span>Next session</span><b>' + when + ' · ' + nx.name + (nx.cardio ? ', ' + nx.cardio.short.toLowerCase() : '') + '</b></p>';
      return h + '</div>';
    }
    const full = dn.length === n;
    h += '<div class="fs-prog"><span class="fs-bar"><i style="width:' + (dn.length / n * 100) + '%"></i></span>' +
      '<span class="fs-count' + (full ? ' is-done' : '') + '">' + (full ? 'Complete' : dn.length + ' of ' + n) + '</span>' +
      (dn.length ? '<button class="fs-reset" data-act="reset" data-idx="' + d.idx + '">Reset</button>' : '') + '</div>';
    const up = d.ex.findIndex((e, i) => dn.indexOf(i) < 0);
    h += '<ul class="fs-ex">' + d.ex.map((e, i) => {
      const rx = splitRx(e[2]), on = dn.indexOf(i) >= 0;
      return '<li><button class="fs-row' + (opts.focusDemo === i ? ' is-focus' : '') + (i === up ? ' is-next' : '') + '" style="--i:' + i + '" data-act="check" data-idx="' + d.idx + '" data-i="' + i + '" aria-pressed="' + on + '">' +
        '<span class="fs-box"><span>' + e[0] + '</span>' + ICON.check + '</span><span class="fs-name">' + e[1] + '</span>' +
        '<span class="fs-rx"><b>' + rx[0] + '</b><small>' + (e[3] || 'rest ' + rx[1]) + '</small></span></button>' + (i === up ? setsHTML(d, i, rx) + '<button class="fs-show" data-act="body" data-idx="' + d.idx + '" data-i="' + i + '">' + bodyThumb(e[1], f) + '<span><b>See it in 3D</b><small>Form and muscles</small></span></button>' : '') + '</li>';
    }).join('') + '</ul>';
    h += '<div class="fs-links">';
    if (d.cardio) {
      const c = splitCardio(d.cardio.note), sw = /swim/i.test(d.cardio.short) && !/optional/i.test(d.cardio.short);
      h += '<button class="fs-link' + (sw ? ' is-pool" style="--el:' + FIGHTERS.pool.color : '') + '" data-act="sheet" data-sheet="cardio" data-idx="' + d.idx + '">' + (sw ? '<span class="fs-wart" aria-hidden="true">' + art(FIGHTERS.pool, d) + '</span>' + av(FIGHTERS.pool, '', d) : ICON.run) +
        '<span class="fs-sumtext"><b>' + d.cardio.short + '</b><small>' + c[0].replace(/^[^:]*:\s*/, '') + '</small></span>' + ICON.chev + '</button>';
    }
    if (d.id !== 'flash') h += '<button class="fs-link fs-backlink' + (backDone(d) ? ' is-done' : '') + '" data-act="sheet" data-sheet="back" data-idx="' + d.idx + '">' + (backDone(d) ? ICON.check : ICON.run) + '<span class="fs-sumtext"><b>Back routine</b><small>' + (backDone(d) ? 'Done today' : '10 minutes') + '</small></span>' + ICON.chev + '</button>';
    h += '<div class="fs-noteactions"><button class="fs-link" data-act="sheet" data-sheet="note" data-idx="' + d.idx + '">' + ICON.note +
      '<span class="fs-sumtext"><b>Session notes</b></span></button><button class="fs-move" data-act="move" data-idx="' + d.idx + '">Move session</button></div></div>';
    /* swim days: Tide stands with the day's fighter. Same action as the swim row, so it stays out of the tab order. */
    if (isSwim(d)) h += '<button class="fs-partner" data-act="partner" data-idx="' + d.idx + '" tabindex="-1" aria-hidden="true">' + av(FIGHTERS.pool, '', d) + '<b>' + d.cardio.short + '</b></button>';
    return h + '</div>';
  }

  function weekListHTML() {
    const plan = planFor(S.preview), a = plan[0].date, b = plan[6].date;
    const sel = S.day == null ? (S.preview ? 0 : todayIdx) : S.day;
    const hd = plan[sel], hf = fighterOf(hd);
    return '<div class="fs-col fs-md-list"><header class="fs-weekhead"><div class="fs-head fs-band fs-weekhero" style="--el:' + hf.color + '"><div class="fs-hero-text"><h1 class="fs-h1">' + (S.preview ? 'Next week' : 'This week') + '</h1>' +
      '<p class="fs-sub">' + shortDate(a) + ' to ' + shortDate(b) + '</p><p class="fs-eyebrow fs-meta">' + (!S.preview && hd.idx === todayIdx ? 'Today' : DAYS[hd.idx]) + ' · ' + hd.name + '</p></div>' + heroArt(hf, art(hf, hd)) + '</div>' +
      '<div class="fs-seg" role="group" aria-label="Week"><button data-act="seg" data-preview="0" aria-pressed="' + !S.preview + '">This week</button><button data-act="seg" data-preview="1" aria-pressed="' + S.preview + '">Next week</button></div></header>' +
      '<p class="fs-tally"><span><b>' + plan.filter(d => d.ex.length && d.id !== 'flash').length + '</b> lifts</span>' + (SWIMMING ? '<span class="is-pool"><b>' + plan.filter(isSwim).length + '</b> swims</span>' : '') + '<span class="is-cardio"><b>' + plan.filter(d => d.id === 'flash').length + '</b> cardio</span><span class="is-rest"><b>' + plan.filter(d => !d.ex.length).length + '</b> rest</span></p>' +
      '<ul class="fs-week">' + plan.map(d => {
        const n = d.ex.length, dn = done(d).length, isToday = !S.preview && d.idx === todayIdx;
        const side = !n ? '<span class="fs-wside is-resttag">Rest</span>' : dn === n ? '<span class="fs-wside is-done">' + ICON.check + 'Done</span>' : dn ? '<span class="fs-wside">' + dn + ' of ' + n + '</span>' : '';
        return '<li><button class="fs-wrow' + (isToday ? ' is-today' : '') + (n ? '' : ' is-rest') + '" style="--el:' + fighterOf(d).color + '" data-act="openday" data-idx="' + d.idx + '"' + (d.idx === sel ? ' aria-current="true"' : '') + '>' +
          '<span class="fs-wart" aria-hidden="true">' + art(fighterOf(d), d) + '</span><span class="fs-date"><small>' + DAYS[d.idx] + '</small><b>' + d.date.getDate() + '</b></span>' + av(fighterOf(d), '', d) +
          '<span class="fs-wmain"><b>' + d.name + '</b><small>' + (isToday ? 'Today' + (d.cardio ? ' · ' : '') : '') + (d.cardio ? d.cardio.short + (swimDone(d) ? ' ✓' : '') : (n || isToday ? '' : 'Recover')) + '</small></span>' + (isSwim(d) ? av(FIGHTERS.pool, 'is-mini', d) : '') + side + ICON.chev + '</button></li>';
      }).join('') + '</ul><button class="fs-link fs-bodylink" data-act="bodyweek">' + ICON.body + '<span class="fs-sumtext"><b>Muscle map</b><small>What ' + (S.preview ? 'next' : 'this') + ' week works, in 3D</small></span>' + ICON.chev + '</button><p class="fs-draghint">Hold a day, then drag it onto another to swap them.</p>' +
      '<button class="fs-art-toggle" data-act="artmotion" aria-pressed="' + S.artMotion + '">' + (S.artMotion ? 'Pause art' : 'Animate art') + '</button></div>';
  }

  function sheetHTML() {
    if (!S.sheet) return '';
    let eyebrow, title, body, pool = false;
    if (S.sheet.kind === 'cast') {
      const f = FIGHTERS[S.sheet.k] || FIGHTERS.rest, n = f.key === 'tide' ? 6 : 4, p = Math.min(S.sheet.pose || 0, n - 1);
      const pd = i => i < 4 ? [{ origin: -1 }, POSE_VIEWS[i]] : [{ origin: 5 }, POSE_VIEWS[i - 4]];
      let poses = '';
      for (let i = 0; i < n; i++) poses += '<button data-act="castpose" data-p="' + i + '" aria-pressed="' + (i === p) + '" aria-label="Pose ' + (i + 1) + '">' + av(f, '', pd(i)[0], pd(i)[1]) + '</button>';
      return '<div class="fs-sheetwrap" data-act="closesheet"><div class="fs-sheet is-gallery" role="dialog" aria-modal="true" aria-label="' + f.name + '" style="--el:' + f.color + '">' +
        '<div class="fs-gallery" aria-hidden="true"><span class="fs-kanji">' + f.kanji + '</span>' + art(f, pd(p)[0], pd(p)[1]) + '</div>' +
        '<p class="fs-eyebrow fs-meta">' + f.label + ' · ' + f.title + '</p>' +
        '<div class="fs-poses" role="group" aria-label="Poses">' + poses + '</div>' +
        '<div class="fs-poses is-cast" role="group" aria-label="Fighters">' + Object.keys(FIGHTERS).map(k => '<button data-act="castsheet" data-k="' + k + '" aria-pressed="' + (FIGHTERS[k] === f) + '" aria-label="' + FIGHTERS[k].name + '" style="--el:' + FIGHTERS[k].color + '">' + av(FIGHTERS[k], '', { origin: -1 }, 'guide') + '</button>').join('') + '</div>' +
        '<button class="fs-sheet-close" data-act="closesheet" data-close>Done</button></div></div>';
    }
    if (S.sheet.kind === 'move') {
      const plan = planFor(S.sheet.preview), d = plan[S.sheet.idx];
      eyebrow = shortDate(plan[0].date) + ' to ' + shortDate(plan[6].date); title = 'Move ' + d.name;
      body = '<p class="fs-sheet-lead">Swap with another day. Saved checks move with the session.</p>' +
        (!S.sheet.preview && d.idx !== todayIdx ? '<button class="fs-btn is-primary" data-act="swap" data-to="' + todayIdx + '">Train today · swap with ' + plan[todayIdx].name + '</button>' : '') +
        '<div class="fs-move-list">' + plan.filter(p => p.idx !== d.idx).map(p => '<button class="fs-link" data-act="swap" data-to="' + p.idx + '">' + av(fighterOf(p), '', p) + '<span class="fs-sumtext"><b>' + LONG[p.idx] + '</b><small>' + p.name + (p.cardio ? ' + ' + p.cardio.short : '') + '</small></span>' + ICON.chev + '</button>').join('') + '</div>' +
        '<p class="fs-hint">This week only. Three lifts, two cardio and functional days and two rest days stay in the plan.</p>';
    } else if (S.sheet.kind === 'back') {
      const d = planFor(S.sheet.preview)[S.sheet.idx];
      eyebrow = LONG[d.idx] + ' · ' + d.name; title = 'Back routine';
      body = '<p class="fs-sheet-lead">' + BACK.lead + '</p><button class="fs-btn" data-act="bodyback" data-idx="' + d.idx + '">See the moves in 3D</button><ol class="fs-moves">' + BACK.moves.map(m => '<li><b>' + m[0] + '</b><span>' + m[1] + '</span><small>' + m[2] + '</small></li>').join('') + '</ol><p>' + BACK.care + '</p><p class="fs-hint">' + BACK.flags + '</p>' +
        '<button class="fs-btn is-primary" data-act="checkback" aria-pressed="' + backDone(d) + '">' + (backDone(d) ? 'Done ✓ · Undo' : 'Mark routine done') + '</button>';
    } else {
      const d = planFor(S.sheet.preview)[S.sheet.idx], isCardio = S.sheet.kind === 'cardio', c = isCardio ? splitCardio(d.cardio.note) : null;
      eyebrow = LONG[d.idx] + ' · ' + d.name; title = isCardio ? d.cardio.short : 'Session notes'; pool = isCardio && isSwim(d);
      body = isCardio ? '<p class="fs-sheet-lead">' + c[0] + '.</p><p>' + c[1] + '</p>' : '<p>' + d.note + '</p>';
      if (pool) body += '<button class="fs-btn is-primary" data-act="checkswim" aria-pressed="' + swimDone(d) + '">' + (swimDone(d) ? 'Swim complete ✓ · Undo' : 'Mark swim complete') + '</button>';
    }
    return '<div class="fs-sheetwrap" data-act="closesheet"><div class="fs-sheet" role="dialog" aria-modal="true" aria-label="' + title.replace(/"/g, '') + '">' +
      (pool ? '<div class="fs-sheet-art" style="--el:' + FIGHTERS.pool.color + '" aria-hidden="true"><span class="fs-kanji">' + FIGHTERS.pool.kanji + '</span>' + art(FIGHTERS.pool, planFor(S.sheet.preview)[S.sheet.idx]) + '</div>' : '') +
      '<h2 class="fs-h2">' + title + '</h2><p class="fs-eyebrow fs-meta">' + eyebrow + '</p>' + body + '<button class="fs-sheet-close" data-act="closesheet" data-close>Done</button></div></div>';
  }

  function stageHTML(d) {
    const f = fighterOf(d);
    return '<aside class="fs-stage" style="--el:' + f.color + '" aria-hidden="true"><span class="fs-kanji">' + f.kanji + '</span>' + art(f, d) +
      (isSwim(d) ? '<span class="fs-stage-pool">' + av(FIGHTERS.pool, '', d) + '<b>' + d.cardio.short + '</b></span>' : '') +
      '<p><small>' + d.name + '</small></p></aside>';
  }
  function shownDay() {
    if (S.view !== 'week') return planFor(false)[todayIdx];
    return planFor(S.preview)[S.day == null ? (S.preview ? 0 : todayIdx) : S.day];
  }
  const coach = global.createCoach?.(NS, () => ({ today: dateKey(planFor(false)[todayIdx].date) }), () => ({ color: fighterOf(planFor(false)[todayIdx]).color, motion: S.artMotion }));
  function mainHTML() {
    if (S.view === 'coach') return '<section class="coach"></section>';

    const d = shownDay();
    if (S.view === 'today') return '<div class="fs-md has-detail">' + weekListHTML() + dayHTML(d, '') + stageHTML(d) + '</div>';
    return '<div class="fs-md' + (S.day == null ? '' : ' has-detail') + '">' + weekListHTML() + dayHTML(d, 'Week') + stageHTML(d) + '</div>';
  }

  /* ---------- paint ---------- */
  root.innerHTML = '<div class="fs-shell"><main class="fs-main" data-main></main><div data-sheethost></div><nav class="fs-nav" aria-label="App navigation">' +
    [['today', 'Today'], ['week', 'Week'], ['coach', 'Coach']].map(v => '<button data-act="nav" data-view="' + v[0] + '">' + ICON[v[0]] + '<span>' + v[1] + '</span></button>').join('') + '</nav><div class="fs-backdrop" data-backdrop aria-hidden="true"></div></div>';
  const elMain = root.querySelector('[data-main]'), elSheet = root.querySelector('[data-sheethost]'), elBack = root.querySelector('[data-backdrop]');
  let lastScreen = '', lastEnter = '';
  const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (opts.intro !== false && !reduceMotion) {
    const f0 = fighterOf(planFor(false)[todayIdx]), intro = document.createElement('div');
    intro.className = 'fs-intro'; intro.setAttribute('aria-hidden', 'true'); intro.style.setProperty('--el', f0.color);
    intro.innerHTML = '<i></i><b>' + f0.kanji + '</b><strong>Float &amp; Sting</strong>';
    root.firstElementChild.appendChild(intro);
    intro.addEventListener('animationend', ev => { if (ev.target === intro) intro.remove(); });
    setTimeout(() => intro.remove(), 2400);
  }

  function keyOf(el) {
    if (!el || !el.dataset || !el.dataset.act) return null;
    return '[data-act="' + el.dataset.act + '"]' + ['idx', 'i', 'view', 'topic', 'preview', 'k', 'd', 'p', 'gi', 'sheet', 'to'].map(k => el.dataset[k] != null ? '[data-' + k + '="' + el.dataset[k] + '"]' : '').join('');
  }
  /* phones: the standing figure beside the workout column. The day's fighter in the tab's pose. Repainted only when it changes. */
  let lastBack = '';
  function paintBackdrop() {
    const d = shownDay(), own = fighterOf(d);
    let f = own; const view = S.view;
    const mine = ((opts.scenes || {})[f.key] || SCENES[f.key]);
    /* swim days share the stage with Tide, alternating scenes */
    const scenes = mine && (isSwim(d) && f === own ? [].concat.apply([], mine.map((n, i) => [[f.key, n], ['tide', SCENES.tide[i % SCENES.tide.length]]])) : mine.map(n => [f.key, n]));
    const key = f.key + '|' + view + '|' + d.origin + (scenes ? '|scenes' : '');
    root.firstElementChild.style.setProperty('--el2', f.color);
    if (key === lastBack) return;
    lastBack = key;
    clearInterval(sceneTick); sceneTick = null;
    elBack.innerHTML = '<span class="fs-kanji">' + f.kanji + '</span>' + (scenes ? '<div class="fs-scenes" data-n="0"><img class="fs-scene is-on" alt="" decoding="async" style="--fx:' + sceneFx(scenes[0]) + '" src="' + sceneSrc(scenes[0]) + '"></div>' : art(f, d, view));
    elBack.classList.remove('is-in'); void elBack.offsetWidth; elBack.classList.add('is-in');
    sceneList = scenes || [];
    if (sceneList.length > 1) sceneTick = setInterval(nextScene, 5000);
  }
  /* every day the stage cycles that fighter's scene art every 5 seconds; it holds still while art is paused, hidden or reduced */
  let sceneTick = null, sceneList = [];
  const sceneFx = kn => SCENE_FX[kn[0] + '-' + kn[1]] || 0.5;
  const sceneSrc = kn => { const file = 'scenes/' + kn[0] + '-' + kn[1] + '.webp'; return global.FS_ART && global.FS_ART[file] || 'art/' + file; };
  function nextScene(tapped) {
    if (!root.isConnected) { clearInterval(sceneTick); return; }
    const box = elBack.querySelector('.fs-scenes');
    if (!box || box.dataset.busy || tapped !== true && (!S.artMotion || document.hidden || reduceMotion)) return;
    const n = (+box.dataset.n + 1) % sceneList.length, img = new Image();
    img.className = 'fs-scene'; img.alt = ''; img.decoding = 'async'; img.style.setProperty('--fx', sceneFx(sceneList[n])); box.dataset.busy = '1';
    img.onload = () => {
      delete box.dataset.busy;
      if (!box.isConnected) return;
      const old = box.querySelector('.fs-scene.is-on');
      box.appendChild(img); box.dataset.n = n; void img.offsetWidth; img.classList.add('is-on');
      if (old) { old.classList.remove('is-on'); setTimeout(() => old.remove(), 1000); }
    };
    img.onerror = () => { delete box.dataset.busy; box.dataset.n = n; };
    img.src = sceneSrc(sceneList[n]);
  }
  function render() {
    root.classList.toggle('is-art-paused', !S.artMotion || document.hidden);
    const screen = S.view + '|' + S.day + '|' + S.preview;
    elMain.classList.toggle('is-enter', screen !== lastEnter); lastEnter = screen;
    const fk = root.contains(document.activeElement) ? keyOf(document.activeElement) : null, st = elMain.scrollTop;
    elMain.innerHTML = mainHTML();
    root.firstElementChild.dataset.view = S.view;
    root.firstElementChild.style.setProperty('--el', fighterOf(shownDay()).color);
    if (S.view === 'coach') {
      clearInterval(sceneTick);
      lastBack = '';
      elBack.innerHTML = '';
      if (coach) coach(elMain.firstElementChild);
      else elMain.textContent = 'Reopen the app online to load Coach.';
    } else paintBackdrop();
    elSheet.innerHTML = sheetHTML();
    elMain.inert=!!S.sheet; root.querySelector('.fs-nav').inert=!!S.sheet;
    root.querySelectorAll('.fs-nav button').forEach(b => { if (b.dataset.view === S.view) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    elMain.scrollTop = screen === lastScreen ? st : 0; lastScreen = screen;
    if (S.sheet && opts.autofocus !== false) { const cl = elSheet.querySelector('[data-close]'); if (cl) cl.focus({ preventScroll: true }); }
    else if (fk) { const f = root.querySelector(fk); if (f) f.focus({ preventScroll: true }); }
  }
  /* ---------- check-off effects: finite, pointer only, drawn over the row, never block input ---------- */
  const FORMS = {
    upper: { w: 3, main: ['M0 14 Q50 -4 100 9'], trail: ['M10 17 Q55 4 96 13', 'M4 8 Q40 0 80 4'] },
    lower: { w: 4, main: ['M32 -2 L20 22', 'M54 -2 L42 22', 'M76 -2 L64 22'], trail: ['M0 13 L100 8', 'M10 5 L90 3'] },
    push: { w: 3.5, main: ['M0 12 C15 2 22 18 36 9 S58 2 70 10 S90 14 100 6'], trail: ['M0 15 C15 5 22 21 36 12 S58 5 70 13 S90 17 100 9', 'M0 9 C15 -1 22 15 36 6 S58 -1 70 7 S90 11 100 3'] },
    pull: { w: 3, main: ['M0 12 L22 6 L30 14 L52 5 L60 13 L82 6 L100 10'], trail: ['M30 14 L41 20', 'M60 13 L73 19'] },
    flash: { w: 3.5, main: ['M0 13 L30 8 L26 15 L64 6 L60 13 L100 4'], trail: ['M0 8 L70 3', 'M10 18 L92 12'] },
    legs: { w: 5, main: ['M0 11 L100 9'], trail: ['M38 10 L44 2 L51 5', 'M62 10 L68 18 L77 15'] }
  };
  const EASE = 'cubic-bezier(.6,0,.2,1)';
  const fxPath = (d, k, n, w, color) => '<path data-k="' + k + '" data-n="' + n + '" d="' + d + '" stroke="' + color + '" stroke-width="' + w + '" vector-effect="non-scaling-stroke" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1"/>';
  const fxSvg = inner => '<svg viewBox="0 0 100 20" preserveAspectRatio="none" fill="none" stroke-linejoin="miter">' + inner + '</svg>';
  function drawStroke(p, dur, delay, hold) {
    return p.animate([{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1, offset: hold }, { strokeDashoffset: 0, opacity: 0 }], { duration: dur, delay: delay, easing: EASE, fill: 'both' });
  }
  function playCheck(row, id) {
    const form = FORMS[id];
    if (!form || reduceMotion || !row || !row.animate) return;
    const color = FIGHTERS[id].color, fx = document.createElement('span');
    fx.className = 'fs-fx'; fx.setAttribute('aria-hidden', 'true'); fx.style.setProperty('--el', color);
    fx.innerHTML = fxSvg(form.main.map((d, n) => fxPath(d, 'm', n, form.w, color)).join('') + form.trail.map((d, n) => fxPath(d, 't', n, 1.5, n ? color : '#efe9dc')).join('')) +
      '<i class="fs-fx-ring"></i>' + [0, 1, 2, 3, 4].map(n => '<i class="fs-fx-spark" data-n="' + n + '"></i>').join('');
    row.appendChild(fx);
    fx.querySelectorAll('path').forEach(p => {
      const main = p.dataset.k === 'm', n = +p.dataset.n;
      drawStroke(p, main ? 420 : 380, main ? n * 45 : 70 + n * 60, main ? .58 : .5);
    });
    fx.querySelector('.fs-fx-ring').animate([{ transform: 'scale(.6)', opacity: 1 }, { transform: 'scale(1.9)', opacity: 0 }], { duration: 300, easing: 'ease-out', fill: 'both' });
    fx.querySelectorAll('.fs-fx-spark').forEach(s => {
      const n = +s.dataset.n, ang = -1.1 + n * .55, r = 26 + (n % 2) * 12;
      s.animate([{ transform: 'translate(0,0) rotate(45deg) scale(1)', opacity: 1 }, { transform: 'translate(' + Math.round(Math.cos(ang) * r) + 'px,' + Math.round(Math.sin(ang) * r) + 'px) rotate(45deg) scale(.2)', opacity: 0 }], { duration: 320, delay: 40, easing: 'ease-out', fill: 'both' });
    });
    const box = row.querySelector('.fs-box');
    if (box) box.animate([{ transform: 'scale(.7)' }, { transform: 'scale(1.2)', offset: .55 }, { transform: 'scale(1)' }], { duration: 220, easing: 'cubic-bezier(.2,1.4,.4,1)' });
    const k = document.createElement('b');
    k.className = 'fs-fx-kanji'; k.textContent = FIGHTERS[id].kanji; fx.appendChild(k);
    k.animate([{ transform: 'translate(-50%,-50%) scale(2.8)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .3 }, { transform: 'translate(-50%,-50%) scale(1.2)', opacity: 0 }], { duration: 640, easing: 'cubic-bezier(.2,1.2,.3,1)', fill: 'both' });
    impact();
    setTimeout(() => fx.remove(), 760);
  }
  /* the hit lands on the whole screen: a short shake and the fighter flares. Finite, never blocks input. */
  function impact() {
    const shell = root.firstElementChild;
    shell.classList.remove('fs-hit'); void shell.offsetWidth; shell.classList.add('fs-hit');
    clearTimeout(impact.t); impact.t = setTimeout(() => shell.classList.remove('fs-hit'), 650);
    try { if (navigator.vibrate) navigator.vibrate(14); } catch (e) {}
  }
  /* victory card: the fighter takes the full screen when a session or swim is finished. Tap or wait to continue. */
  function playVictory(f, d, title, sub) {
    if (reduceMotion) return;
    const shell = root.firstElementChild, old = shell.querySelector('.fs-victory');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 'fs-victory'; el.setAttribute('role', 'status'); el.style.setProperty('--el', f.color);
    el.innerHTML = '<span class="fs-v-kanji" aria-hidden="true">' + f.kanji + '</span><div class="fs-v-art" aria-hidden="true">' + art(f, d, 'victory') + '</div>' +
      '<i class="fs-v-slash" aria-hidden="true"></i><i class="fs-v-slash is-b" aria-hidden="true"></i>' +
      '<div class="fs-v-text"><strong>' + title + '</strong><span>' + sub + '</span></div><p class="fs-v-hint" aria-hidden="true">Tap to continue</p>';
    shell.appendChild(el);
    const close = () => { if (!el.isConnected || el.classList.contains('is-out')) return; el.classList.add('is-out'); setTimeout(() => el.remove(), 280); };
    el.addEventListener('click', close);
    setTimeout(close, 3000);
    try { if (navigator.vibrate) navigator.vibrate([24, 50, 36]); } catch (e) {}
  }
  function playFinish(hero, id) {
    if (reduceMotion || !hero || !hero.animate) return;
    const f = FIGHTERS[id] || FIGHTERS.rest, old = hero.querySelector('.fs-finish'), el = document.createElement('div');
    if (old) old.remove();
    el.className = 'fs-finish'; el.setAttribute('aria-hidden', 'true'); el.style.setProperty('--el', f.color);
    el.innerHTML = fxSvg(fxPath('M-4 17 L104 3', 'm', 0, 5, f.color) + fxPath('M-4 3 L104 17', 'm', 1, 3, '#efe9dc')) + '<b class="fs-kanji">' + f.kanji + '</b><strong>Session complete</strong>';
    hero.appendChild(el);
    el.animate([{ opacity: 0 }, { opacity: 1, offset: .07 }, { opacity: 1, offset: .82 }, { opacity: 0 }], { duration: 1700, fill: 'both' });
    el.querySelectorAll('path').forEach((p, n) => drawStroke(p, 560, 60 + n * 110, .46));
    el.querySelector('b').animate([{ transform: 'scale(2.4)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300, delay: 200, easing: 'cubic-bezier(.2,1.3,.3,1)', fill: 'both' });
    el.querySelector('strong').animate([{ transform: 'translateY(8px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, delay: 400, easing: 'ease-out', fill: 'both' });
    setTimeout(() => el.remove(), 1760);
  }
  /* ---------- 3D body ---------- */
  /* Performs each exercise and lights the muscles it works. The model and its code load on first use. */
  const slug = n => n.toLowerCase().replace(/[^a-z]+/g, '-');
  function bodyThumb(name, f) {
    const file = 'body/t/' + slug(name) + '-' + f.key + '.webp';
    return '<img class="fs-bthumb" alt="" loading="lazy" decoding="async" width="56" height="56" src="' + (global.FS_ART && global.FS_ART[file] || 'art/' + file) + '" onerror="this.style.visibility=\'hidden\'">';
  }
  const bodyCode = () => global.createBody ? Promise.resolve() : new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = 'body.js'; s.onload = ok; s.onerror = () => { s.remove(); no(Error('offline')); }; document.head.appendChild(s);
  });
  /* sets per muscle in a week: planned, and finished so far. Only muscles an exercise works hard count; a group of 10 second holds counts as one set. */
  function weekSets(body, preview) {
    const out = { plan: new Map(), done: new Map(), planList: [], doneList: [] };
    planFor(preview).forEach(d => { const dn = done(d); d.ex.forEach((e, i) => {
      const rx = splitRx(e[2]), held = /×10s/.test(rx[0]), n = held ? 1 : setCount(rx), did = dn.indexOf(i) >= 0 ? n : held ? 0 : Math.min(n, setsDone(d, i)); if (!n || !body.has(e[1])) return;
      out.planList.push([e[1], n]); if (did) out.doneList.push([e[1], did]);
      body.muscles(e[1], .6).forEach(g => { out.plan.set(g, (out.plan.get(g) || 0) + n); out.done.set(g, (out.done.get(g) || 0) + did); });
    }); });
    return out;
  }
  let bodyOpen = null;
  function openBody(a, from) {
    if (bodyOpen) return;
    const preview = S.sheet ? S.sheet.preview : S.view === 'today' ? false : S.preview, week = a === 'bodyweek';
    const d = week ? shownDay() : planFor(preview)[+from.dataset.idx], f = fighterOf(d);
    const list = week ? [] : a === 'bodyback' ? BACK.moves.map(m => [m[0], m[1]]) : d.ex.map(e => [e[1], splitRx(e[2])[0]]);
    let at = week ? 0 : +from.dataset.i || 0, body = null, gone = false, mode = '';
    const el = document.createElement('section'), back = keyOf(from), $ = q => el.querySelector(q);
    el.className = 'fs-body'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.tabIndex = -1; el.setAttribute('aria-label', week ? 'Muscle map' : 'Exercise in 3D'); el.style.setProperty('--el', f.color);
    el.innerHTML = '<header><div><h2 data-name></h2><p data-meta></p></div><button data-b="close" aria-label="Close">' + ICON.close + '</button></header>' +
      '<div class="fs-body-stage" data-stage role="img" aria-label="3D body. Drag to turn it."><p class="fs-body-wait" data-wait role="status">Loading the 3D body</p><p class="fs-body-tag" data-tag role="status"></p></div>' +
      '<div class="fs-body-foot"><p class="fs-body-cue" data-cue></p>' +
      (week ? '<div class="fs-seg" role="group" aria-label="Sets"><button data-b="done">Done so far</button><button data-b="plan">Full plan</button></div>' : '') +
      '<div class="fs-body-chips" data-chips role="group" aria-label="Muscles"></div>' +
      (week ? '' : '<div class="fs-body-play"><button data-b="play" aria-label="Pause">' + ICON.pause + '</button><input type="range" min="0" max="100" value="0" aria-label="Move through the exercise" data-scrub></div>' +
        '<div class="fs-body-strip" data-strip role="group" aria-label="Exercises">' + list.map((e, i) => '<button data-b="go" data-n="' + i + '">' + (a === 'bodyback' ? '' : bodyThumb(e[0], f)) + '<span>' + e[0] + '</span></button>').join('') + '</div>') +
      '<details><summary>3D body credits</summary><p>human-muscle-rig © 2026 Robin Neubauer, licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Adapted from BodyParts3D, © The Database Center for Life Science, licensed under CC Attribution 4.0 International (<a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">source</a>). Recolored and posed for this app.</p></details></div>';
    const behind = [elMain, elSheet, root.querySelector('.fs-nav')], shell = root.firstElementChild;
    behind.forEach(b => { b.inert = true; }); shell.appendChild(el); shell.classList.add('has-body');
    bodyOpen = () => {
      if (gone) return; gone = true; bodyOpen = null; if (body) body.destroy();
      behind.forEach(b => { b.inert = false; }); shell.classList.remove('has-body'); document.removeEventListener('keydown', esc, true);
      if (reduceMotion) el.remove(); else el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease-out', fill: 'forwards' }).onfinish = () => el.remove();
      render(); const b = back && root.querySelector(back); if (b) b.focus({ preventScroll: true });
    };
    const esc = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); bodyOpen(); } };
    document.addEventListener('keydown', esc, true);
    const chips = rows => { $('[data-chips]').innerHTML = rows.map(r => '<button data-b="muscle" data-g="' + r[0] + '" aria-pressed="false">' + r[0] + (r[1] == null ? '' : ' <b>' + r[1] + '</b>') + '</button>').join(''); };
    const tag = t => { const p = $('[data-tag]'); p.textContent = t || ''; p.classList.toggle('is-on', !!t); clearTimeout(tag.t); if (t) tag.t = setTimeout(() => p.classList.remove('is-on'), 2600); };
    const focus = g => { body.focus(g); el.querySelectorAll('[data-b="muscle"]').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === g)); };
    const playing = on => { const b = $('[data-b="play"]'); if (!b) return; b.innerHTML = on ? ICON.pause : ICON.play; b.setAttribute('aria-label', on ? 'Pause' : 'Play'); };
    function show(n) {
      at = n; const e = list[n];
      $('[data-name]').textContent = e[0]; $('[data-meta]').textContent = (a === 'bodyback' ? 'Back routine' : d.name) + ' · ' + (n + 1) + ' of ' + list.length + ' · ' + e[1]; tag('');
      el.querySelectorAll('[data-b="go"]').forEach((b, i) => { if (i === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      const now = $('[aria-current]'), strip = $('[data-strip]'); strip.scrollTo({ left: now.offsetLeft - (strip.clientWidth - now.offsetWidth) / 2, behavior: body && !reduceMotion ? 'smooth' : 'auto' });
      if (!body || !body.has(e[0])) return;
      const go = body.playing; body.show(e[0]); if (!go) { body.seek(.48); $('[data-scrub]').value = 48; }
      $('[data-cue]').textContent = body.cue(e[0]); chips(body.muscles(e[0]).map(g => [g]));
    }
    function showWeek(m) {
      const w = weekSets(body, preview); mode = m || (w.doneList.length ? 'done' : 'plan');
      body.heat(mode === 'done' ? w.doneList : w.planList, 11); tag('');
      el.querySelectorAll('.fs-seg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.b === mode));
      chips([...w.plan].sort((x, y) => y[1] - x[1]).map(r => [r[0], mode === 'done' ? w.done.get(r[0]) + ' of ' + r[1] : r[1]]));
      $('[data-cue]').textContent = mode === 'plan' ? 'Sets per muscle for the week. Stronger color means more work.' : w.doneList.length ? 'Sets you have finished, out of the plan.' : 'Nothing checked off yet. Finished sets light up here.';
    }
    if (week) { $('[data-name]').textContent = 'Muscle map'; $('[data-meta]').textContent = preview ? 'Next week' : 'This week'; } else show(at);
    el.addEventListener('click', ev => {
      const b = ev.target.closest('[data-b]'); if (!b) return; ev.stopPropagation(); const k = b.dataset.b;
      if (k === 'close') bodyOpen();
      else if (k === 'retry') start();
      else if (k === 'go') show(+b.dataset.n);
      else if (!body) return;
      else if (k === 'play') { body.play(!body.playing); playing(body.playing); }
      else if (k === 'muscle') focus(body.focused === b.dataset.g ? null : b.dataset.g);
      else showWeek(k);
    });
    el.addEventListener('input', ev => { if (body && ev.target.matches('[data-scrub]')) { body.seek(ev.target.value / 100); playing(false); } });
    async function start() {
      const wait = $('[data-wait]'); wait.hidden = false; wait.textContent = 'Loading the 3D body';
      try {
        await bodyCode();
        const b = await global.createBody($('[data-stage]'), { src: x => global.FS_ART && global.FS_ART[x] || 'art/' + x, color: f.color, motion: !reduceMotion, onTap: m => {
          if (!m) return tag(''); const g = m.group || m.name;
          if (m.lit && m.group && el.querySelector('[data-g="' + g + '"]')) focus(body.focused === g ? null : g);
          tag(week ? g + (m.lit ? ': worked' : ': not worked yet') : g + (m.lit ? ': working' : ': not the target here'));
        } });
        if (gone) return b.destroy();
        body = b; wait.hidden = true; if (!week) { body.play(!reduceMotion && S.artMotion); playing(body.playing); body.onTick = u => { $('[data-scrub]').value = u * 100; }; }
        if (week) showWeek(); else show(at);
        if (!reduceMotion) $('canvas').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
      } catch (e) { if (!gone) wait.innerHTML = 'The 3D body didn’t load. Check your connection.<button class="fs-btn" data-b="retry">Try again</button>'; }
    }
    el.focus({ preventScroll: true });
    if (!reduceMotion) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
    start();
  }
  /* ---------- events ---------- */
  root.addEventListener('click', ev => {
    const el = ev.target.closest('[data-act]'); if (!el || !root.contains(el)) return;
    const a = el.dataset.act; let finished = null;
    if (a.indexOf('body') === 0) { openBody(a, el); return; }
    if (a === 'closesheet' && el.classList.contains('fs-sheetwrap') && ev.target !== el) return;
    if (a === 'artmotion') { S.artMotion = !S.artMotion; write('character-motion', S.artMotion); }
    else if (a === 'castsheet') { if (!S.sheet || S.sheet.kind !== 'cast') S.sheetFrom = keyOf(el); S.sheet = { kind: 'cast', k: el.dataset.k, pose: 0 }; }
    else if (a === 'castpose' && S.sheet?.kind === 'cast') { S.sheet.pose = +el.dataset.p; }
    else if (a === 'move') { S.sheet = { kind: 'move', idx: +el.dataset.idx, preview: S.view === 'today' ? false : S.preview }; S.sheetFrom = keyOf(el); }
    else if (a === 'swap' && S.sheet?.kind === 'move') {
      const preview = S.sheet.preview, to = +el.dataset.to;
      swapSessions(preview, S.sheet.idx, to); S.sheet = null; S.preview = preview; S.day = to;
      S.view = !preview && to === todayIdx ? 'today' : 'week';
    }
    else if (a === 'checkback' && S.sheet?.kind === 'back') {
      const d = planFor(S.sheet.preview)[S.sheet.idx], wk = weekChecks(d.preview);
      wk[d.key + ':back'] = !backDone(d); write('checks:swim-core-v5:' + dateKey(weekOf(d.preview)), wk);
    }
    else if (a === 'checkswim' && S.sheet?.kind === 'cardio') {
      const d = planFor(S.sheet.preview)[S.sheet.idx], wk = weekChecks(d.preview);
      wk[d.key + ':swim'] = !swimDone(d); write('checks:swim-core-v5:' + dateKey(weekOf(d.preview)), wk);
    }
    else if (a === 'sheet') { S.sheet = { kind: el.dataset.sheet, idx: +el.dataset.idx, preview: S.view === 'today' ? false : S.preview }; S.sheetFrom = keyOf(el); }
    else if (a === 'partner') { S.sheet = { kind: 'cardio', idx: +el.dataset.idx, preview: S.view === 'today' ? false : S.preview }; S.sheetFrom = '[data-act="sheet"][data-sheet="cardio"][data-idx="' + el.dataset.idx + '"]'; }
    else if (a === 'closesheet') { S.sheet = null; }
    else if (a === 'nav') { S.sheet = null; if (S.view === el.dataset.view) S.day = null; S.view = el.dataset.view; if (S.view === 'today') { S.preview = false; S.day = null; } }
    else if (a === 'skiprest') { startRest(0); }
    else if (a === 'set') {
      const d = planFor(S.view === 'today' ? false : S.preview)[+el.dataset.idx], i = +el.dataset.i, p = +el.dataset.p, rx = splitRx(d.ex[i][2]), had = setsDone(d, i);
      const n = p <= had ? p - 1 : p;
      if (n >= setCount(rx)) { setSets(d, i, 0); const arr = done(d).slice(); if (arr.indexOf(i) < 0) arr.push(i); setDone(d, arr); finished = i; }
      else setSets(d, i, n);
      startRest(n > had && !(finished != null && done(d).length === d.ex.length) ? restSecs(rx[1]) : 0, d);
    }
    else if (a === 'check') { const d = planFor(S.view === 'today' ? false : S.preview)[+el.dataset.idx], arr = done(d).slice(), i = +el.dataset.i, at = arr.indexOf(i); if (at >= 0) { arr.splice(at, 1); startRest(0); } else arr.push(i); setDone(d, arr); setSets(d, i, 0); }
    else if (a === 'reset') { const d = planFor(S.view === 'today' ? false : S.preview)[+el.dataset.idx]; setDone(d, []); const wk = weekChecks(d.preview); delete wk[d.key + ':sets']; write('checks:swim-core-v5:' + dateKey(weekOf(d.preview)), wk); startRest(0); }
    else if (a === 'openday') { if (S.view === 'today') S.view = 'week'; S.day = +el.dataset.idx; }
    else if (a === 'back') { S.day = null; }
    else if (a === 'seg') { S.view='week'; S.preview = el.dataset.preview === '1'; S.day = null; }
    render();
    if (a === 'set' && finished == null && ev.detail > 0 && !reduceMotion) {
      const b = root.querySelector(keyOf(el));
      if (b && b.getAttribute('aria-pressed') === 'true') b.animate([{ transform: 'translateX(26px) scale(1.12)' }, { transform: 'translateX(-3px)', offset: .7 }, { transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.23,1,.32,1)' });
    }
    if ((a === 'check' || finished != null) && ev.detail > 0) {
      /* detail is 0 for keyboard activation: state still changes, the moving effect is skipped */
      const row = root.querySelector(finished != null ? '[data-act="check"][data-idx="' + el.dataset.idx + '"][data-i="' + finished + '"]' : keyOf(el));
      if (row && row.getAttribute('aria-pressed') === 'true') {
        const d = planFor(S.view === 'today' ? false : S.preview)[+el.dataset.idx];
        playCheck(row, CAST_BY_ORIGIN[d.origin]);
        if (done(d).length === d.ex.length) playVictory(fighterOf(d), d, 'Session complete', d.name + ' · ' + d.ex.length + ' of ' + d.ex.length);
      }
    }
    if (a === 'checkswim' && ev.detail > 0 && S.sheet?.kind === 'cardio') {
      const d = planFor(S.sheet.preview)[S.sheet.idx];
      if (swimDone(d)) playVictory(FIGHTERS.pool, d, 'Swim complete', LONG[d.idx] + ' · ' + d.cardio.short);
    }
    if (a === 'closesheet' && S.sheetFrom) { const f = root.querySelector(S.sheetFrom); if (f) f.focus({ preventScroll: true }); }
  });
  /* tap the art: next scene, or the fighter flares when the day has a single one */
  elMain.addEventListener('click', ev => {
    if (S.view === 'coach' || S.sheet || ev.target.closest('button,a,li,p,h1,.fs-prog,.fs-links')) return;
    const col = elMain.querySelector('.fs-ex,.fs-week,.fs-rest'), edge = col && col.getBoundingClientRect().right;
    if (!edge || ev.clientX < edge) return;
    if (sceneList.length > 1) { clearInterval(sceneTick); nextScene(true); sceneTick = setInterval(nextScene, 5000); }
    else if (!reduceMotion) impact();
  });
  /* the dial */
  let dial = null;
  root.addEventListener('pointerdown', ev => {
    const el = ev.target.closest('.fs-dial'); if (!el || dial || ev.button) return;
    dial = { el: el, id: ev.pointerId, x: ev.clientX, from: +el.getAttribute('aria-valuenow'), v: 0, px: ev.clientX, t: ev.timeStamp };
    try { el.setPointerCapture(ev.pointerId); } catch (e) {}
    el.classList.add('is-held');
  });
  root.addEventListener('pointermove', ev => {
    if (!dial || ev.pointerId !== dial.id) return;
    dial.v = dial.v * .6 + (ev.clientX - dial.px) / Math.max(1, ev.timeStamp - dial.t) * .4; dial.px = ev.clientX; dial.t = ev.timeStamp;
    const raw = Math.max(-10, Math.min(TOP * 5 + 10, dial.from - (ev.clientX - dial.x) / NOTCH * 5));
    dial.el.querySelector('.fs-ruler').style.transform = 'translateX(' + -raw / 5 * NOTCH + 'px)'; setDial(dial.el, raw);
  });
  const dropDial = ev => {
    if (!dial || ev.pointerId !== dial.id) return;
    const s = dial, dx = ev.clientX - s.x; dial = null; s.el.classList.remove('is-held');
    if (ev.type === 'pointercancel') { setDial(s.el, s.from); s.el.querySelector('.fs-ruler').style.transform = 'translateX(' + -s.from / 5 * NOTCH + 'px)'; return; }
    setDial(s.el, s.from - (dx + (ev.timeStamp - s.t > 80 ? 0 : s.v * 120)) / NOTCH * 5, true);
  };
  root.addEventListener('pointerup', dropDial); root.addEventListener('pointercancel', dropDial);
  /* hold a day in the list, drag it onto another, let go: the two sessions trade places. Move session does the same without dragging. */
  let lift = null, eatClick = false;
  elMain.addEventListener('pointerdown', ev => {
    const row = ev.target.closest('.fs-wrow'); eatClick = false; if (!row || lift || ev.button) return;
    lift = { row: row, id: ev.pointerId, y: ev.clientY, x: ev.clientX, on: false, over: null };
    lift.t = setTimeout(() => {
      lift.on = true; sw = null; row.classList.add('is-lifted'); row.closest('.fs-week').classList.add('is-sorting');
      try { row.setPointerCapture(lift.id); if (navigator.vibrate) navigator.vibrate(18); } catch (e) {}
    }, 280);
  });
  elMain.addEventListener('pointermove', ev => {
    if (!lift || ev.pointerId !== lift.id) return;
    if (!lift.on) { if (Math.abs(ev.clientY - lift.y) > 8 || Math.abs(ev.clientX - lift.x) > 8) { clearTimeout(lift.t); lift = null; } return; }
    lift.row.style.transform = 'translateY(' + (ev.clientY - lift.y) + 'px) scale(1.03)';
    const over = [...elMain.querySelectorAll('.fs-wrow')].find(r => { if (r === lift.row) return false; const b = r.getBoundingClientRect(); return ev.clientY >= b.top && ev.clientY < b.bottom; }) || null;
    if (over !== lift.over) { if (lift.over) lift.over.classList.remove('is-target'); if (over) over.classList.add('is-target'); lift.over = over; }
  });
  const dropDay = ev => {
    if (!lift || ev.pointerId !== lift.id) return;
    clearTimeout(lift.t); const s = lift; lift = null;
    if (!s.on) return;
    eatClick = true; setTimeout(() => { eatClick = false; }, 60);
    s.row.style.transform = ''; s.row.classList.remove('is-lifted'); s.row.closest('.fs-week').classList.remove('is-sorting');
    if (s.over) s.over.classList.remove('is-target');
    if (ev.type !== 'pointerup' || !s.over) return;
    const from = +s.row.dataset.idx, to = +s.over.dataset.idx;
    swapSessions(S.preview, from, to); render(); elMain.classList.remove('is-enter');
    if (!reduceMotion) [from, to].forEach(i => { const r = root.querySelector('.fs-wrow[data-idx="' + i + '"]'); if (r) r.animate([{ transform: 'scale(.96)', opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.23,1,.32,1)' }); });
  };
  elMain.addEventListener('pointerup', dropDay); elMain.addEventListener('pointercancel', dropDay);
  elMain.addEventListener('touchmove', ev => { if (lift && lift.on) ev.preventDefault(); }, { passive: false });
  elMain.addEventListener('contextmenu', ev => { if (ev.target.closest('.fs-wrow')) ev.preventDefault(); });
  root.addEventListener('click', ev => { if (eatClick) { eatClick = false; ev.stopPropagation(); ev.preventDefault(); } }, true);
  /* swipe: days on Today and a day page, this and next week on the list. The page follows the finger, then the next one comes from that side. */
  let sw = null;
  const steps = dir => S.view === 'week' && S.day == null ? S.preview === (dir < 0) : S.view === 'today' || S.view === 'week' ? shownDay().idx + dir >= 0 && shownDay().idx + dir <= 6 : false;
  elMain.addEventListener('touchstart', ev => {
    const t = ev.touches[0];
    sw = ev.touches.length > 1 || S.sheet || S.view === 'coach' || t.clientX < 24 || ev.target.closest('.fs-dial') || elMain.clientWidth > 899 ? null : { x: t.clientX, y: t.clientY, t: ev.timeStamp, dx: 0, on: false };
  }, { passive: true });
  elMain.addEventListener('touchmove', ev => {
    if (!sw || lift && lift.on) return;
    const t = ev.touches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y, page = elMain.firstElementChild;
    if (!sw.on) { if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { sw = null; return; } if (Math.abs(dx) < 12) return; sw.on = true; }
    sw.dx = dx;
    if (page && !reduceMotion) page.style.transform = 'translateX(' + dx * (steps(-Math.sign(dx)) ? .5 : .12) + 'px)';
  }, { passive: true });
  function endSwipe(ev) {
    const s = sw, page = elMain.firstElementChild; sw = null;
    if (!s || !s.on) return;
    const dir = -Math.sign(s.dx), go = ev.type === 'touchend' && (Math.abs(s.dx) > 70 || Math.abs(s.dx) / Math.max(1, ev.timeStamp - s.t) > .45) && steps(dir);
    if (go) {
      if (S.view === 'week' && S.day == null) S.preview = !S.preview;
      else {
        const to = shownDay().idx + dir;
        if (S.view === 'today') S.preview = false;
        S.day = to; S.view = !S.preview && to === todayIdx ? 'today' : 'week'; if (S.view === 'today') S.day = null;
      }
      render(); elMain.classList.remove('is-enter');
    }
    const el = elMain.firstElementChild;
    if (!el) return;
    el.style.transform = '';
    if (!reduceMotion) el.animate([{ transform: 'translateX(' + (go ? dir * 56 : s.dx * .5) + 'px)', opacity: go ? 0 : 1 }, { transform: 'none', opacity: 1 }], { duration: go ? 260 : 200, easing: 'cubic-bezier(.23,1,.32,1)' });
  }
  elMain.addEventListener('touchend', endSwipe, { passive: true });
  elMain.addEventListener('touchcancel', endSwipe, { passive: true });
  root.addEventListener('keydown', ev => {
    const knob = ev.target.closest && ev.target.closest('.fs-dial'), step = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[ev.key];
    if (knob && step) { ev.preventDefault(); setDial(knob, +knob.getAttribute('aria-valuenow') + step, true); return; }
    if(ev.key==='Tab'&&S.sheet){const all=[...elSheet.querySelectorAll('button,a[href]')];const first=all[0],last=all[all.length-1];if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus();}else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus();}}
    if (ev.key === 'Escape' && S.sheet) { S.sheet = null; render(); const f = S.sheetFrom && root.querySelector(S.sheetFrom); if (f) f.focus({ preventScroll: true }); } });

  function refreshDate(){
    if(opts.now)return;
    const next=new Date(),w=weekStart(next),idx=(next.getDay()+6)%7;
    if(dateKey(w)!==dateKey(monday)||idx!==todayIdx){monday=w;todayIdx=idx;S.day=null;S.sheet=null;render();}
  }
  document.addEventListener('visibilitychange',()=>{root.classList.toggle('is-art-paused', !S.artMotion || document.hidden);if(document.visibilityState==='visible'){refreshDate();}});
  window.addEventListener('focus',refreshDate);
  setInterval(refreshDate,30000);
  render();
  return { state: S, render: render, fx: { check: playCheck, finish: playFinish, victory: id => playVictory(FIGHTERS[id] || FIGHTERS.rest, shownDay(), 'Session complete', (FIGHTERS[id] || FIGHTERS.rest).label) } };
}

global.FloatSting = { mount: mount };
})(window);

if(document.getElementById('app')){
window.floatStingApp=FloatSting.mount(document.getElementById('app'));
/* no pinch or double-tap zoom: iOS ignores user-scalable, so its gesture events are cancelled too */
['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault();},{passive:false});
/* iOS double-tap zoom fallback; controls are left alone so quick taps still register */
(()=>{let last=0;document.addEventListener('touchend',e=>{const now=Date.now();if(now-last<300&&!e.target.closest('button,a,[data-act],input,select,textarea'))e.preventDefault();last=now;},{passive:false});})();
/* portrait only where the browser allows a lock (installed Android); iOS gets the turn-upright screen in app.css */
try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('portrait').catch(()=>{});}catch(e){}
if('serviceWorker' in navigator){
  /* a new deploy takes over mid-session; reload once so the phone runs it now, not on the next launch */
  let hadController=!!navigator.serviceWorker.controller,reloaded=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!hadController){hadController=true;return;}if(!reloaded){reloaded=true;location.reload();}});
  window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
}
