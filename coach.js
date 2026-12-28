window.createCoach = function (ns, workout, look) {
  const key = ns + 'coach-1';
  const empty = {profile:{goal:160,protein:130},log:{}};
  let data, box, tab = 'Food', selected, draft, question = '', error = '', note = null, wheel, ring, cook = null, showCook, showFit, fit = '', barDay = '', dish = {Lunch:'',Dinner:''}, ticks = new Set();
  try { data = JSON.parse(localStorage.getItem(key)) || empty; }
  catch { data = empty; error = 'Saved data could not be read.'; }
  function save(next) {
    try { localStorage.setItem(key, JSON.stringify(next)); data = next; return true; }
    catch { error = 'Storage is unavailable. Changes were not saved.'; return false; }
  }
  function node(parent,tag,text,cls) {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    if (cls) el.className = cls;
    parent.append(el);
    return el;
  }
  function btn(parent,text,action,cls) {
    const b = node(parent,'button',text,cls);
    b.type = 'button';
    b.onclick = () => { error = ''; action(); };
    return b;
  }
  function field(parent,label,v,type='text') {
    const wrap = node(parent,'label',label);
    const el = node(wrap,type==='area'?'textarea':'input');
    if (type!=='area') el.type = type;
    el.value = v ?? '';
    el.maxLength = type==='area'?1200:180;
    if (type==='number') { el.min=0; el.step='any'; el.inputMode='decimal'; }
    return el;
  }
  function totals(rows) {
    return rows.reduce((a,m)=>({calories:a.calories+m.calories,protein:a.protein+m.protein}),{calories:0,protein:0});
  }
  const dishSrc = pic => window.FS_ART?.['plates/'+pic+'.webp'] || 'art/plates/'+pic+'.webp';
  function plate(parent,pic,m) {
    if(!pic){const d=node(parent,'div',null,'dish is-plain');if(m?.mark)node(d,'b',m.mark);else if(m){node(d,'b',m.empty?'Log your first meal':num(m.protein)+' g',m.empty?'is-empty':'');if(!m.empty)node(d,'span',m.name);}return d;}
    const img=node(parent,'img',null,'dish');img.src=dishSrc(pic);img.alt='';img.draggable=false;img.decoding='async';
    img.onerror=()=>{img.style.visibility='hidden';};
    return img;
  }
  /* ---------- plate wheel: dishes roll past like plates on a counter. One finger, a flick, arrows or a tap on a neighbor. ---------- */
  function createWheel(onPick,onTap) {
    const el=document.createElement('div');el.className='wheel';el.tabIndex=0;el.setAttribute('role','slider');
    let list=[],els=[],pos=0,target=0,vel=0,frame=0,last=0,drag=null,picked='',loop=true;
    const key2=d=>d.id||d.pic, sig=l=>l.map(d=>key2(d)+(d.pic||'')+(d.protein??'')).join();
    const size=()=>Math.min(el.clientWidth*.56,el.clientHeight*.88), gap=()=>size()*.84;
    const at=i=>((i%list.length)+list.length)%list.length;
    function draw() {
      const s=size(),g=gap(),n=list.length,r=el.querySelector('.ring');
      if(r)r.style.width=r.style.height=s*1.09+'px';
      els.forEach((e,i)=>{
        let d=i-pos;if(loop){d=n>1?(d%n+n)%n:0;if(d>n/2)d-=n;}
        const a=Math.abs(d);
        e.style.width=e.style.height=s+'px';
        e.style.transform='translate(-50%,-50%) translateX('+d*g+'px) rotate('+(still()?0:d*g/(s/2)*57.3*.55)+'deg) scale('+(1-Math.min(a,2)*.3)+')';
        e.style.opacity=Math.max(0,1-Math.max(0,a-.15)*.62);e.style.zIndex=10-Math.round(a*3);
      });
    }
    function settle() {
      const id=list[at(Math.round(target))];
      if(id&&key2(id)!==picked){picked=key2(id);el.setAttribute('aria-valuenow',at(Math.round(target))+1);el.setAttribute('aria-valuetext',id.name);onPick(picked);}
    }
    function tick(t) {
      frame=0;if(!el.isConnected)return;
      const dt=Math.min(.032,(t-(last||t-16))/1000);last=t;
      vel+=((target-pos)*170-vel*22)*dt;pos+=vel*dt;
      if(Math.abs(target-pos)<.001&&Math.abs(vel)<.01){pos=target;vel=0;last=0;draw();return;}
      draw();frame=requestAnimationFrame(tick);
    }
    function go(to){target=loop?to:Math.max(0,Math.min(list.length-1,to));settle();if(still()){pos=to;vel=0;draw();}else if(!frame){last=0;frame=requestAnimationFrame(tick);}}
    el.onpointerdown=e=>{
      if(drag||e.button)return;
      cancelAnimationFrame(frame);frame=0;last=0;vel=0;
      drag={id:e.pointerId,x:e.clientX,from:pos,t:e.timeStamp,px:e.clientX,v:0,moved:false};el.setPointerCapture(e.pointerId);
    };
    el.onpointermove=e=>{
      if(!drag||e.pointerId!==drag.id)return;
      if(Math.abs(e.clientX-drag.x)>6)drag.moved=true;
      const dt=Math.max(1,e.timeStamp-drag.t);
      drag.v=drag.v*.6+(e.clientX-drag.px)/dt*.4;drag.px=e.clientX;drag.t=e.timeStamp;
      if(list.length>1){pos=drag.from-(e.clientX-drag.x)/gap();draw();}
    };
    el.onpointerup=el.onpointercancel=e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const d=drag;drag=null;
      const off=(e.clientX-el.getBoundingClientRect().left-el.clientWidth/2)/gap();
      if(!d.moved&&e.type==='pointerup'&&Math.abs(off)<.55){go(Math.round(pos));onTap(at(Math.round(target)));return;}
      if(list.length<2)return;
      if(!d.moved&&e.type==='pointerup'){
        go(Math.round(pos)+(Math.abs(off)>.55?Math.sign(off):0));return;
      }
      const v=e.timeStamp-d.t>90?0:-d.v*1000/gap();
      vel=v;go(Math.max(Math.round(d.from)-2,Math.min(Math.round(d.from)+2,Math.round(pos+v*.16))));
    };
    el.onkeydown=e=>{if(e.key==='Enter'){onTap(at(Math.round(target)));return;}const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&list.length>1){e.preventDefault();go(target+d);pos=target;vel=0;draw();}};
    new ResizeObserver(draw).observe(el);
    return {el,showing(id){return list.some(d=>key2(d)===id);},go(id){const i=list.findIndex(d=>key2(d)===id);if(i>=0)go(i);},set(next,pic,wrap=true) {
      loop=wrap;
      const same=sig(next)===sig(list);
      if(!same){list=next;el.replaceChildren();els=list.map(d=>plate(el,d.pic,d));el.setAttribute('aria-valuemin',1);el.setAttribute('aria-valuemax',list.length);}
      if(!same||pic!==picked){pos=target=Math.max(0,list.findIndex(d=>key2(d)===pic));vel=0;picked=pic;}
      el.setAttribute('aria-label',list.length>1?'Swipe through dishes':'Dish');el.setAttribute('aria-valuenow',at(Math.round(target))+1);el.setAttribute('aria-valuetext',list[at(Math.round(target))].name);
      draw();requestAnimationFrame(draw);
    }};
  }
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !look().motion;
  /* ---------- cooking: one step at a time, a photo of what the pan should look like, a timer drawn as a ring around it ---------- */
  let clockTick=0, awake, sound;
  const mmss = s => Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  const left = t => t.held ?? Math.max(0,Math.ceil((t.end-Date.now())/1000));
  function startCooking(name,steps,meal,i=0) {
    cook={name,steps,meal,i,timer:null}; question=''; error=''; note=null;
    navigator.wakeLock?.request('screen').then(l=>{if(cook)awake=l;else l.release();}).catch(()=>{});
    render(); box.querySelector('.cook-title')?.focus({preventScroll:true});
  }
  function stopCooking() {
    cook=null; showCook=null; question=''; clearInterval(clockTick); awake?.release().catch(()=>{}); awake=null; wheel?.el.remove();
  }
  function chime() {
    try { [0,.28,.56].forEach(t=>{const o=sound.createOscillator(),g=sound.createGain(),at=sound.currentTime+t;o.frequency.value=880;g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.25,at+.02);g.gain.exponentialRampToValueAtTime(.0001,at+.24);o.connect(g).connect(sound.destination);o.start(at);o.stop(at+.26);}); } catch {}
    try { navigator.vibrate?.([120,80,120]); } catch {}
  }
  function runTimer() {
    clearInterval(clockTick);
    clockTick=setInterval(()=>{
      const t=cook?.timer;if(!t)return clearInterval(clockTick);
      if(!left(t)&&!t.rang){t.rang=true;clearInterval(clockTick);chime();showCook?.();}
      else paintTimer();
    },250);
  }
  function paintTimer() {
    const t=cook?.timer;if(!box?.isConnected)return;
    box.querySelectorAll('[data-clock]').forEach(e=>{const s=mmss(t?left(t):0);if(e.textContent!==s)e.textContent=s;});
    if(!ring)return;
    const on=t&&t.i===cook.i&&!t.rang, part=on?left(t)/t.secs*100:0;
    ring.innerHTML=on?'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48"/><circle class="on" cx="50" cy="50" r="48" pathLength="100" stroke-dasharray="'+part+' 100"/></svg>':'';
  }
  function cookPage(deck) {
    const top=node(deck,'div',null,'cook-top');
    node(top,'span',cook.name);btn(top,'Exit',()=>{stopCooking();render();});
    const bar=node(deck,'div',null,'cook-bar');bar.setAttribute('aria-hidden','true');cook.steps.forEach(()=>node(bar,'i'));
    if(error) node(deck,'p',error,'notice').role='alert';
    const page=node(deck,'div',null,'page'), body=node(page,'div',null,'cook-step');
    const nav=node(deck,'div',null,'cook-nav');
    showCook=moved=>{
      const {steps,i,timer:t}=cook, s=steps[i], last=i===steps.length-1;
      [...bar.children].forEach((e,n)=>e.classList.toggle('is-on',n<=i));
      body.replaceChildren();nav.replaceChildren();
      const h=node(body,'h2',s.title,'cook-title');h.tabIndex=-1;
      node(body,'p',s.text,'cook-text');
      if(s.secs){
        const mine=t?.i===i, row=node(body,'div',null,'cook-timer');
        if(!mine)btn(row,'Start '+mmss(s.secs)+' timer',()=>{
          sound||=window.AudioContext?new AudioContext():null;sound?.resume?.();
          cook.timer={i,secs:s.secs,end:Date.now()+s.secs*1000};runTimer();showCook();
        },'primary');
        else if(t.rang){node(row,'strong','Time’s up').setAttribute('role','status');btn(row,'1 more minute',()=>{cook.timer={i,secs:60,end:Date.now()+60000};runTimer();showCook();});}
        else {
          node(row,'strong',mmss(left(t))).dataset.clock='';
          btn(row,t.held!=null?'Resume':'Pause',()=>{if(t.held!=null){t.end=Date.now()+t.held*1000;delete t.held;runTimer();}else{t.held=left(t);clearInterval(clockTick);}showCook();});
          btn(row,'Reset',()=>{cook.timer=null;clearInterval(clockTick);showCook();});
        }
      }
      if(t&&t.i!==i){
        const b=btn(body,'',()=>wheel.go('s'+t.i),'cook-other');
        node(b,'span',steps[t.i].title);const v=node(b,'strong',t.rang?'Time’s up':mmss(left(t)));if(!t.rang)v.dataset.clock='';
      }
      const back=btn(nav,'Back',()=>wheel.go('s'+(i-1)));back.disabled=!i;
      btn(nav,last?'Log this meal':'Next step',()=>{
        if(!last)return wheel.go('s'+(i+1));
        const meal=cook.meal;stopCooking();edit(meal,null);
      },'primary');
      paintTimer();
      if(moved&&!still())body.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:200,easing:'cubic-bezier(.23,1,.32,1)'});
    };
    showCook();
  }
  let ringWas = 0;
  const num = n => Math.round(n).toLocaleString('en-US');
  /* the stage is always food: dishes that fit what is left today on Food, recipes on Ideas, the dish on a review screen. Profile keeps the title. */
  function drawStage(total,p,rows) {
    let el=box.querySelector('.coach-stage');
    if(!el){el=document.createElement('div');el.className='coach-stage';box.prepend(el);node(el,'h1','Coach');}
    const food=!draft&&!cook&&tab==='Food', fits=food?fitting(total,p,rows):[];
    const shown=cook?cook.steps.map((s,i)=>({id:'s'+i,name:s.title,pic:s.pic,mark:'Step '+(i+1)})):draft?draft.pic&&[draft]:food?(fits.length?fits.map(r=>({pic:r[6],name:r[0]})):(rows.length?rows:[{name:'Nothing logged yet',empty:true}]).map((m,i)=>({...m,id:'m'+i}))):tab==='Ideas'&&allowed(p).length?ranked(p).map(r=>({pic:r.recipe[6],name:r.recipe[0]})):null;
    box.classList.toggle('has-wheel',!!shown);
    ring?.remove();ring=null;
    if(!shown){wheel?.el.remove();return;}
    wheel||=createWheel(id=>{
      if(cook){if(cook.timer?.rang)cook.timer=null;cook.i=+id.slice(1);showCook?.(true);}
      else if(tab==='Ideas'){dish[occasion]=id;showDish?.();}
      else if(tab==='Food'&&!/^m\d+$/.test(id)){fit=id;showFit?.();}
    },i=>{
      if(draft||cook||tab!=='Food')return;
      const r=byPic(fit);
      if(r&&wheel.showing(fit))cookRecipe(r);
      else {const m=data.log[workout().today]?.[i];edit(m||{},m?i:null);}
    });
    if(wheel.el.parentNode!==el)el.append(wheel.el);
    if(tab==='Ideas'&&!draft&&!cook&&!shown.some(d=>d.pic===dish[occasion]))dish[occasion]=shown[0].pic;
    if(fits.length&&!fits.some(r=>r[6]===fit))fit=fits[0][6];
    wheel.set(shown,cook?'s'+cook.i:draft?draft.pic:food?fits.length?fit:shown.at(-1).id:dish[occasion],!cook);
    if(cook||food&&+p.protein){ring=document.createElement('div');ring.className='ring';ring.setAttribute('aria-hidden','true');wheel.el.append(ring);}
    if(food&&ring)drawRing(total.protein/+p.protein,fits.length?byPic(fit)[3]/+p.protein:0);
  }
  /* solid arc: protein eaten. Pale arc: what the dish in front would add. */
  function drawRing(eaten,adds) {
    const part=Math.min(1,eaten), to=Math.min(1,eaten+adds), arc=(cls,n)=>n?'<circle class="'+cls+'" cx="50" cy="50" r="48" pathLength="100" stroke-dasharray="'+n*100+' 100"/>':'';
    ring.innerHTML='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48"/>'+(adds?arc('adds',to):'')+arc('on',part)+'</svg>';
    const on=ring.querySelector('.on');
    if(on&&!still()&&part!==ringWas)on.animate([{strokeDasharray:ringWas*100+' 100'},{strokeDasharray:part*100+' 100'}],{duration:600,easing:'cubic-bezier(.23,1,.32,1)'});
    ringWas=part;
  }
  function switchTo(name) {
    if(cook)stopCooking();
    tab=name; selected=null; draft=null; question=''; note=null; barDay=''; render();
  }
  function edit(m,i) {
    note=null; draft={...m}; selected=i; render();
  }
  // One serving. Macros are for the plated dish. Steps: title, what to do, seconds on the timer. Raw meat and seafood carry their safe finish.
  const recipes = {
    Lunch: [
      ['Lemon chicken tabbouleh', 25, 495, 44, '5½ oz raw chicken breast, ¼ cup dry bulgur, 1 cucumber, 1 tomato, ¼ cup parsley, ½ lemon, 2 tsp olive oil', [
        ['Soak the bulgur', 'Pour ½ cup boiling water over the bulgur with a pinch of salt. Cover and leave it until the water is gone, then fluff with a fork.', 720],
        ['Sear the chicken', 'Heat 1 tsp oil in a pan over medium-high. Salt and pepper the chicken. Cook 5 to 6 minutes a side, until the thickest part reads 165°F.', 660],
        ['Rest and dice', 'Move the chicken to a board and leave it alone so the juices stay in. Then cut it into bite-size cubes.', 300],
        ['Chop the fresh side', 'Dice the cucumber and tomato small. Chop the parsley fine, stems and all.', 0],
        ['Toss and squeeze', 'Mix everything in a wide bowl with the lemon juice and the last 1 tsp of oil. Taste and add salt.', 0]
      ], 'tabbouleh'],
      ['Smoky black bean tacos', 15, 510, 26, '3 corn tortillas, ¾ cup canned black beans, ½ cup shredded cabbage, ¼ avocado, ⅓ cup plain Greek yogurt, ½ lime, ½ tsp smoked paprika', [
        ['Mix the lime yogurt', 'Squeeze half the lime juice into the yogurt with a pinch of salt. Stir until it drips off a spoon. Add water if it is stiff.', 0],
        ['Warm and mash the beans', 'Drain the beans. Warm them over medium heat with the paprika and 2 tbsp water, then mash about half with a fork.', 240],
        ['Char the tortillas', 'Lay them in a hot dry pan, about 30 seconds a side, until they bend easily and pick up dark spots.', 60],
        ['Build', 'Beans first, then cabbage, then sliced avocado. Finish with the lime yogurt and the rest of the lime.', 0]
      ], 'tacos'],
      ['Ginger tuna rice bowl', 10, 465, 37, '4 oz canned light tuna, ¾ cup cooked brown rice, ½ cup shelled edamame, ½ cucumber, 1 tsp grated ginger, 1 tbsp rice vinegar, 1 tsp sesame oil', [
        ['Stir the dressing', 'Mix the ginger, rice vinegar and sesame oil in a small bowl.', 0],
        ['Heat the edamame and rice', 'Microwave the edamame with a splash of water until steaming hot all the way through. Heat the rice the same way.', 120],
        ['Slice and drain', 'Slice the cucumber thin. Drain the tuna well and break it into big flakes.', 0],
        ['Layer and pour', 'Rice at the bottom, then tuna, edamame and cucumber in sections. Pour the dressing over right before you eat.', 0]
      ], 'tuna-bowl'],
      ['Spiced lentils with eggs', 20, 470, 32, '2 eggs, ¾ cup canned lentils, 1 cup crushed tomatoes, 2 cups spinach, ½ tsp cumin, 1 tsp olive oil', [
        ['Bloom the cumin', 'Warm the oil in a small pan over medium. Stir in the cumin until it smells toasty.', 30],
        ['Simmer the sauce', 'Add the tomatoes and drained lentils with a pinch of salt. Let it bubble gently until thick.', 300],
        ['Wilt the spinach', 'Stir in the spinach a handful at a time until it collapses.', 60],
        ['Cook the eggs', 'Make two wells and crack an egg into each. Cover and turn the heat to low until the whites and yolks are firm.', 420],
        ['Finish', 'Take it off the heat. Add black pepper and eat it straight from the pan.', 0]
      ], 'lentils'],
      ['Turkey and apple crunch wrap', 10, 490, 40, '1 large whole wheat tortilla, 4 oz cooked turkey breast, ½ apple, ½ cup shredded carrots, 1 cup baby spinach, 3 tbsp hummus', [
        ['Slice the apple', 'Cut the apple into thin half moons so the wrap rolls without tearing.', 0],
        ['Warm the tortilla', 'Heat it in a dry pan, about 20 seconds a side, until soft.', 40],
        ['Fill it', 'Spread the hummus to the edges. Layer spinach, turkey, apple and carrots across the middle.', 0],
        ['Roll and toast', 'Fold the sides in and roll it tight. Toast it seam side down over medium until golden.', 120],
        ['Cut and serve', 'Rest it a minute, then cut it on the diagonal.', 0]
      ], 'wrap']
    ],
    Dinner: [
      ['Miso salmon with broccoli', 20, 585, 39, '6½ oz raw salmon fillet, 1 cup cooked brown rice, 1½ cups broccoli florets, 1 tsp white miso, ½ lime, 1 tsp olive oil', [
        ['Mix the glaze', 'Stir the miso with the lime juice and 1 tbsp warm water until smooth.', 0],
        ['Start the salmon', 'Pat it dry. Heat half the oil over medium-high and lay it skin side down. Leave it alone until the skin is crisp.', 300],
        ['Flip and glaze', 'Turn it and spoon the glaze on top. Cook until it reads 145°F and flakes with a fork.', 180],
        ['Cook the broccoli', 'Move the salmon to a plate. Add the rest of the oil, the broccoli and 2 tbsp water. Cover until bright green and just tender.', 300],
        ['Plate it', 'Heat the rice, add the broccoli and set the salmon on top. Spoon over any glaze left in the pan.', 0]
      ], 'salmon'],
      ['Harissa chicken and chickpeas', 25, 575, 48, '5½ oz raw chicken breast, ½ cup canned chickpeas, 3 tbsp dry couscous, 1 zucchini, 1 tsp harissa, 2 tsp olive oil, ½ lemon', [
        ['Cover the couscous', 'Pour 3 tbsp boiling water over the couscous with a pinch of salt. Cover it, then fluff with a fork.', 300],
        ['Sear the chicken', 'Heat 1 tsp oil over medium-high. Season the chicken and cook 5 to 6 minutes a side, until it reads 165°F. Rest it on a board.', 660],
        ['Brown the zucchini', 'Same pan, last 1 tsp of oil. Add diced zucchini in one layer and let it take color before you stir.', 300],
        ['Simmer with harissa', 'Stir in the drained chickpeas, harissa and ¼ cup water. Simmer until it turns thick and glossy.', 240],
        ['Slice and serve', 'Slice the chicken. Spoon the chickpeas over the couscous, add the chicken and squeeze the lemon over it.', 0]
      ], 'harissa'],
      ['Thai basil tofu skillet', 20, 560, 34, '7 oz extra-firm tofu, ¾ cup cooked brown rice, 1 red bell pepper, ½ cup shelled edamame, 1 garlic clove, ¼ cup basil, 1 tsp reduced-sodium soy sauce, 2 tsp olive oil', [
        ['Dry and cube the tofu', 'Press the tofu in a towel until it stops leaking. Cut it into 1 inch cubes. Dry tofu is what gets crisp.', 120],
        ['Sear until golden', 'Heat the oil over medium-high. Add the tofu in one layer and turn it every couple of minutes.', 480],
        ['Add the vegetables', 'Add the sliced pepper, minced garlic and edamame. Keep it moving until the pepper bends and the edamame is hot.', 240],
        ['Soy and basil', 'Pour in the soy sauce and toss. Turn off the heat, then fold in the basil so it stays green.', 0],
        ['Serve over rice', 'Heat the rice and spoon everything on top.', 0]
      ], 'tofu'],
      ['Lime shrimp and sweet potato', 20, 515, 40, '6½ oz raw peeled shrimp, 1 medium sweet potato, ½ cup canned black beans, 1 cup shredded cabbage, ¼ avocado, ½ lime, ¼ tsp cumin', [
        ['Cook the sweet potato', 'Pierce it all over with a fork. Microwave it, turning halfway, until a knife slides in. Add a minute at a time if it needs it.', 420],
        ['Dress the cabbage', 'Toss the cabbage with half the lime juice and a pinch of salt. It softens while you cook.', 0],
        ['Warm the beans', 'Drain the beans and heat them with the cumin and a splash of water until steaming. Set them aside.', 180],
        ['Sear the shrimp', 'Pat the shrimp dry. Cook in a hot nonstick pan, about 2 minutes a side, until pink and solid white inside.', 240],
        ['Split and fill', 'Split the potato. Pile in the beans and shrimp. Serve with the cabbage, avocado and the rest of the lime.', 0]
      ], 'shrimp'],
      ['Rosemary beef and white beans', 20, 555, 46, '5½ oz raw lean steak, ¾ cup canned white beans, 1 cup cherry tomatoes, 2 cups kale, 1 garlic clove, ½ tsp rosemary, 2 tsp olive oil', [
        ['Sear the steak', 'Pat it dry, add salt and pepper. Heat 1 tsp oil until it shimmers. Cook 3 to 4 minutes a side for a 1 inch steak, until it reads 145°F.', 420],
        ['Let it rest', 'Put the steak on a board and give it at least 3 minutes before you cut.', 180],
        ['Burst the tomatoes', 'Same pan, medium heat, last 1 tsp of oil. Cook the garlic and rosemary 30 seconds, then add the tomatoes until they pop.', 300],
        ['Beans and kale', 'Add the drained beans, kale and ¼ cup water. Cover until the kale is tender.', 240],
        ['Slice and serve', 'Slice the steak thin, against the grain. Lay it over the beans with any juices from the board.', 0]
      ], 'steak']
    ]
  };
  let occasion='Lunch', showDish;
  /* what each dish contains, read from its ingredients. Miso and soy sauce are usually brewed with grain, hummus has tahini. */
  const CONTAINS={tabbouleh:['Wheat'],tacos:['Milk'],'tuna-bowl':['Fish','Soy','Sesame'],lentils:['Eggs'],wrap:['Wheat','Sesame'],salmon:['Fish','Soy','Wheat'],harissa:['Wheat'],tofu:['Soy','Wheat'],shrimp:['Shellfish'],steak:[]};
  const ALLERGENS={Milk:/milk|dairy|lactose|yogurt|cheese/i,Eggs:/egg/i,Fish:/(?<!shell)fish|salmon|tuna/i,Shellfish:/shell ?fish|shrimp|prawn|crab|lobster/i,Wheat:/wheat|gluten|celiac/i,Soy:/soy|tofu|edamame/i,Sesame:/sesame|tahini/i,Peanuts:/peanut/i,'Tree nuts':/(?<!pea)\bnuts?\b|tree nut|almond|walnut|cashew|pecan|pistachio/i};
  const written=p=>(p.allergies||'').split(/[,;\n]+/).map(s=>s.trim()).filter(s=>s&&!/^(none|no|n\/a)$/i.test(s));
  const avoids=p=>p.avoid||Object.keys(ALLERGENS).filter(k=>written(p).some(t=>ALLERGENS[k].test(t)));
  const others=p=>written(p).filter(t=>!Object.values(ALLERGENS).some(r=>r.test(t)));
  const safe=(r,p)=>{const a=avoids(p),list=r[4].toLowerCase();return !CONTAINS[r[6]].some(x=>a.includes(x))&&!others(p).some(t=>list.includes(t.toLowerCase().replace(/(?<=o)es$|s$/,'')));};
  const allowed=(p,when=occasion)=>recipes[when].filter(r=>safe(r,p));
  const byPic=pic=>Object.values(recipes).flat().find(r=>r[6]===pic);
  /* dishes for what is left today: this meal's list, closest to the protein gap first, over-budget ones last */
  function fitting(total,p,rows) {
    const gap=+p.protein?+p.protein-total.protein:60, room=+p.calories?+p.calories-total.calories:Infinity;
    if(gap<=0)return [];
    const had=rows.map(m=>m.pic), when=new Date().getHours()<15?'Lunch':'Dinner';
    const far=r=>Math.abs(r[3]-gap)+(r[2]>room?1000:0);
    const open=list=>list.filter(r=>!had.includes(r[6]));
    let list=open(allowed(p,when));
    if(!list.length)list=open(allowed(p,when==='Lunch'?'Dinner':'Lunch'));
    return list.sort((a,b)=>far(a)-far(b));
  }
  const mealOf=([name,,calories,protein,detail,,pic])=>({name,calories,protein,pic,detail});
  const stepsOf=([,,,,,steps,pic])=>steps.map(([title,text,secs],i)=>({title,text,secs,pic:i===steps.length-1?pic:'steps/'+pic+'-'+i}));
  const cookRecipe=(r,i=0)=>startCooking(r[0],stepsOf(r),mealOf(r),i);
  const terms=()=>[...new Set(question.toLowerCase().split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean))];
  function ranked(p) {
    return allowed(p).map(recipe=>({recipe,hits:terms().filter(t=>{const list=recipe[4].toLowerCase(),one=t.replace(/(?<=o)es$|s$/,'');return list.includes(t)||one.length>2&&list.includes(one);})})).sort((a,b)=>b.hits.length-a.hits.length);
  }
  function ideas(page,p) {
    const choice=node(page,'div',null,'meter');
    for(const name of Object.keys(recipes)){
      const b=btn(choice,name,()=>{occasion=name;render();});
      b.setAttribute('aria-pressed',name===occasion);
    }
    const input=field(page,'Ingredients on hand',question);
    input.placeholder='Chicken, rice, cucumber…';
    const list=node(page,'div',null,'dishcard');
    function show(){
      list.replaceChildren();
      const all=ranked(p), skipped=recipes[occasion].length-all.length, odd=others(p);
      const warn=()=>{
        if(skipped)node(list,'small',skipped+(skipped===1?' dish is':' dishes are')+' hidden for your allergies.');
        if(odd.length)node(list,'p','For '+odd.join(', ')+', only the ingredient names were checked. Read every label.','notice');
        else if(avoids(p).length)node(list,'small','Checked by ingredient, not by brand. Read the labels.');
      };
      if(!all.length){node(list,'p','Every '+occasion.toLowerCase()+' dish has something you avoid.');warn();return;}
      const hit=all.find(r=>r.recipe[6]===dish[occasion])||all[0], r=hit.recipe, hits=hit.hits, [name,time,calories,protein,ingredients,,pic]=r;
      node(list,'h2',name);
      const nums=node(list,'dl',null,'macros');
      for(const [v,k] of [[time,'min'],[calories,'kcal'],[protein,'g protein']]){const d=node(nums,'div');node(d,'dd',v);node(d,'dt',k);}
      if(terms().length)node(list,'small',hits.length?'Uses '+hits.join(', '):'Nothing you listed is in this one.',hits.length?'matches':'');
      const cookSteps=stepsOf(r);
      const acts=node(list,'div',null,'dish-acts');
      btn(acts,'Cook this',()=>cookRecipe(r),'primary');
      btn(acts,'Log it',()=>edit(mealOf(r),null));
      node(list,'h3','Ingredients');
      const items=node(list,'div',null,'ticks');
      ingredients.split(/, (?=[\d¼½¾⅓⅔])/).forEach(text=>{
        const id=pic+text,b=btn(items,text,()=>{ticks.has(id)?ticks.delete(id):ticks.add(id);b.setAttribute('aria-pressed',ticks.has(id));});
        b.setAttribute('aria-pressed',ticks.has(id));
      });
      node(list,'h3','How to cook it');
      const how=node(list,'div',null,'how');
      cookSteps.forEach((s,i)=>{const b=btn(how,null,()=>cookRecipe(r,i));plate(b,s.pic);node(b,'span',s.title);if(s.secs)node(b,'small',s.secs<60?s.secs+' sec':Math.round(s.secs/60)+' min');});
      node(list,'small','One serving. Rice and beans start cooked, from a pouch, a can or leftovers. Photos are computer-made to show the idea.');
      warn();
    }
    showDish=show;
    input.oninput=()=>{
      question=input.value;
      const r=ranked(p);if(r.length){dish[occasion]=r[0].recipe[6];wheel?.set(r.map(x=>({pic:x.recipe[6],name:x.recipe[0]})),dish[occasion]);}
      show();
    };
    page.insertBefore(list,page.children[2]);
    show();
  }
  /* a ruler under a fixed mark. Drag, flick or arrow keys; it saves when you let go. */
  function ruler(parent,{label,unit,min,max,step,major,value,start,say,clear,onSet}) {
    const NOTCH=11, row=node(parent,'div',null,'gauge'), head=node(row,'div',null,'gauge-top');
    node(head,'span',label);const out=node(head,'b'), told=node(row,'small');
    const el=document.createElement('div');el.className='gauge-rule';row.insertBefore(el,told);el.tabIndex=0;el.setAttribute('role','slider');el.setAttribute('aria-label',label);el.setAttribute('aria-valuemin',min);el.setAttribute('aria-valuemax',max);
    const strip=node(el,'i'), at=v=>(v-min)/step*NOTCH, every=major/step*NOTCH;
    strip.style.width=at(max)+2+'px';strip.style.backgroundSize=every+'px 16px, '+NOTCH+'px 9px';
    for(let v=min;v<=max;v+=major)node(strip,'em',num(v)).style.left=at(v)+'px';
    let now=value??start, set=value!=null, drag=null;
    const snap=v=>Math.max(min,Math.min(max,min+Math.round((v-min)/step)*step));
    const slide=v=>{strip.style.transform='translateX('+-at(v)+'px)';};
    function show(v) {
      if(v!==now)try{navigator.vibrate?.(4);}catch{}
      now=v;out.replaceChildren(set?num(v):'Not set');if(set)node(out,'small',' '+unit);
      el.setAttribute('aria-valuenow',v);el.setAttribute('aria-valuetext',set?num(v)+' '+unit:'Not set');
      told.textContent=set?say(v):'Drag to set';row.classList.toggle('is-off',!set);if(wipe)wipe.hidden=!set;
    }
    const keep=v=>{set=true;show(snap(v));slide(now);if(!onSet(now)){told.textContent=error;}};
    const wipe=clear&&btn(head,'Clear',()=>{set=false;show(start);slide(start);onSet('');});
    el.onpointerdown=e=>{if(drag||e.button)return;drag={id:e.pointerId,x:e.clientX,px:e.clientX,t:e.timeStamp,v:0,from:now,was:set};el.setPointerCapture(e.pointerId);el.classList.add('is-held');};
    el.onpointermove=e=>{
      if(!drag||e.pointerId!==drag.id)return;
      drag.v=drag.v*.6+(e.clientX-drag.px)/Math.max(1,e.timeStamp-drag.t)*.4;drag.px=e.clientX;drag.t=e.timeStamp;
      if(Math.abs(e.clientX-drag.x)<4)return;
      const raw=Math.max(min-step*2,Math.min(max+step*2,drag.from-(e.clientX-drag.x)/NOTCH*step));set=true;slide(raw);show(snap(raw));
    };
    el.onpointerup=el.onpointercancel=e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const d=drag, dx=e.clientX-d.x;drag=null;el.classList.remove('is-held');
      if(e.type==='pointercancel'||Math.abs(dx)<4){set=d.was;show(d.from);slide(d.from);return;}
      keep(d.from-(dx+(e.timeStamp-d.t>80?0:d.v*140))/NOTCH*step);
    };
    el.onkeydown=e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:major/step,PageDown:-major/step}[e.key];if(k){e.preventDefault();keep(now+k*step);}};
    show(now);slide(now);
    return {refresh:()=>show(now)};
  }
  function profilePage(page,p) {
    const put=(k,v)=>{const ok=save({...data,profile:{...data.profile,[k]:v}});weight?.refresh();return ok;};
    const val=k=>+data.profile[k]||null, board=node(page,'div',null,'gauges');
    let weight;
    const toGoal=()=>{const w=val('weight'),g=val('goal');return !w||!g?'':w===g?'At your goal':Math.abs(g-w)+' lb to '+(g>w?'gain':'lose');};
    weight=ruler(board,{label:'Weight',unit:'lb',min:80,max:400,step:1,major:10,value:val('weight'),start:val('goal')||160,say:toGoal,onSet:v=>put('weight',v)});
    ruler(board,{label:'Goal weight',unit:'lb',min:80,max:400,step:1,major:10,value:val('goal'),start:160,say:()=>'',onSet:v=>put('goal',v)});
    ruler(board,{label:'Protein a day',unit:'g',min:50,max:300,step:5,major:25,value:val('protein'),start:130,say:v=>'About '+Math.ceil(v/40)+' meals at 40 g each',onSet:v=>put('protein',v)});
    ruler(board,{label:'Calories a day',unit:'kcal',min:1000,max:5000,step:50,major:250,value:val('calories'),start:2200,say:v=>'About '+num(v/3)+' a meal over 3 meals',clear:true,onSet:v=>put('calories',v)});
    node(page,'h2','Foods to avoid');
    const tags=node(page,'div',null,'tags'), tally=node(page,'p');tally.setAttribute('role','status');
    const count=()=>{const all=Object.values(recipes).flat(),n=all.filter(r=>safe(r,data.profile)).length;tally.textContent=n===all.length?'All '+n+' dishes are open to you.':n+' of '+all.length+' dishes fit. The rest stay hidden in Food and Ideas.';};
    for(const k of Object.keys(ALLERGENS)){
      const b=btn(tags,k,()=>{const a=avoids(data.profile),on=!a.includes(k);put('avoid',on?[...a,k]:a.filter(x=>x!==k));b.setAttribute('aria-pressed',on);count();});
      b.setAttribute('aria-pressed',avoids(p).includes(k));
    }
    const extra=field(page,'Anything else',others(p).join(', '));extra.placeholder='Garlic, avocado…';
    extra.onchange=()=>{const a=avoids(data.profile);save({...data,profile:{...data.profile,avoid:[...new Set([...a,...Object.keys(ALLERGENS).filter(k=>ALLERGENS[k].test(extra.value))])],allergies:extra.value.trim()}});tags.childNodes.forEach(b=>b.setAttribute('aria-pressed',avoids(data.profile).includes(b.textContent)));count();};
    count();
    node(page,'p','Changes save on their own, in this browser only.');
    btn(page,'Clear coach data',()=>{if(confirm('Delete all meals and your profile on this device? Workout checks will stay.')){if(save(empty))switchTo('Food');else render();}});
  }
  const dayOf=(today,back)=>{const d=new Date(today+'T12:00');d.setDate(d.getDate()-back);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
  function foodPage(page,p,day,rows,total) {
    const meter=node(page,'dl',null,'fuel'), goal=+p.protein;
    for(const [k,title,unit] of [['protein','Protein','g'],['calories','Calories','']]){
      const g=+p[k], cell=node(meter,'div'), gap=g-total[k];
      node(cell,'dt',title);
      const v=node(cell,'dd');node(v,'b',num(total[k]));if(g)node(v,'span','of '+num(g)+(unit&&' '+unit));else if(unit)node(v,'span',unit);
      node(cell,'dd',g?gap>0?num(gap)+(unit&&' '+unit)+' to go':'Goal met':'No goal set','left');
    }
    const add=m=>{if(save({...data,log:{...data.log,[day]:[...rows,m]}}))note={text:m.name+' logged',undo:rows};render();};
    if(note){
      const n=node(page,'div',null,'note');node(n,'span',note.text).setAttribute('role','status');
      const was=note.undo;btn(n,'Undo',()=>{note=null;save({...data,log:{...data.log,[day]:was}});render();});
    }
    if(fitting(total,p,rows).length){
      const card=node(page,'div',null,'dishcard fit');
      showFit=()=>{
        const r=byPic(fit), after=total.protein+r[3];
        card.replaceChildren();
        node(card,'h2',r[0]);
        node(card,'p',num(r[3])+' g protein, '+num(r[2])+' kcal, '+r[1]+' min.'+(goal?after>=goal?' Finishes your protein for today.':' Brings you to '+num(after)+' of '+num(goal)+' g.':''));
        const acts=node(card,'div',null,'dish-acts');
        btn(acts,'Cook this',()=>cookRecipe(r),'primary');btn(acts,'Log it',()=>edit(mealOf(r),null));
        if(ring&&goal)drawRing(total.protein/goal,r[3]/goal);
      };
      showFit();
    }else {showFit=null;if(rows.length&&goal&&total.protein>=goal)node(page,'p','Protein is done for today. The plates above are what got you there.');}
    btn(page,'Log something else',()=>edit({},null));
    const seen=new Set(), again=Object.keys(data.log).sort().reverse().flatMap(k=>(data.log[k]||[]).slice().reverse()).filter(m=>{const k=m.name.toLowerCase();return !seen.has(k)&&seen.add(k);}).slice(0,8);
    if(again.length){
      node(page,'h2','Eat it again');
      const strip=node(page,'div',null,'again');
      again.forEach(m=>{const b=btn(strip,null,()=>add({...m}));b.setAttribute('aria-label','Log '+m.name+' again, '+num(m.protein)+' g protein');if(m.pic)plate(b,m.pic);else node(b,'div',num(m.protein)+' g','dish is-plain');node(b,'span',m.name);});
    }
    if(rows.length){
      node(page,'h2','Today’s meals');
      rows.forEach((m,i)=>{
        const entry=btn(page,m.name,()=>edit(m,i),'entry');
        if(m.pic){entry.classList.add('has-dish');plate(entry,m.pic);}
        node(entry,'small',num(m.calories)+' kcal, '+num(m.protein)+' g protein');
      });
    }
    const week=[6,5,4,3,2,1,0].map(n=>{const d=dayOf(day,n),list=data.log[d]||[];return {d,list,...totals(list)};});
    if(week.some(w=>w.list.length)){
      node(page,'h2','Protein, last 7 days');
      const top=Math.max(goal||0,...week.map(w=>w.protein))||1, chart=node(page,'div',null,'bars'), line=node(page,'p',null,'bars-say');line.setAttribute('role','status');
      if(goal){const g=node(chart,'i',null,'bars-goal');g.style.setProperty('--at',goal/top);node(g,'span',num(goal)+' g goal');}
      const name=(w,style)=>new Date(w.d+'T12:00').toLocaleDateString('en-US',{weekday:style});
      const pick=w=>{barDay=w.d;[...chart.querySelectorAll('button')].forEach((b,i)=>b.setAttribute('aria-pressed',week[i].d===w.d));line.textContent=(w.d===day?'Today':name(w,'long'))+': '+(w.list.length?num(w.protein)+' g protein, '+num(w.calories)+' kcal, '+w.list.length+(w.list.length===1?' meal':' meals'):'nothing logged');};
      week.forEach(w=>{const b=btn(chart,null,()=>pick(w));b.setAttribute('aria-label',name(w,'long')+', '+num(w.protein)+' g');const bar=node(b,'i');bar.style.setProperty('--h',w.protein/top);if(goal&&w.protein>=goal)bar.className='is-met';node(b,'span',name(w,'short'));});
      pick(week.find(w=>w.d===barDay)||week[6]);
    }
  }
  function render() {
    if (!box?.isConnected) return;
    const day=workout().today, rows=data.log[day]||[], p=data.profile;
    const total=totals(rows);
    [...box.children].forEach(c=>{if(!c.matches('.coach-stage'))c.remove();});
    box.dataset.tab=draft?'Edit':tab;
    drawStage(total,p,rows);
    const deck=node(box,'div',null,'coach-deck');
    box.classList.toggle('is-cooking',!!cook);
    if(cook){cookPage(deck);return;}
    const tabs=node(deck,'div',null,'tabs');
    for(const t of ['Food','Ideas','Profile']){
      const b=btn(tabs,t,()=>switchTo(t));
      b.setAttribute('aria-pressed',t===tab);
    }
    if(error) node(deck,'p',error,'notice').role='alert';
    const page=node(deck,'div',null,'page');
    if (draft) {
      node(page,'h2',selected==null?'Review meal':'Edit meal');
      if(draft.detail) node(page,'p',draft.detail);
      const name=field(page,'Meal',draft.name);
      const pair=node(page,'div',null,'meter');
      const cal=field(pair,'Calories',draft.calories,'number'), protein=field(pair,'Protein (g)',draft.protein,'number');
      if(+draft.calories||+draft.protein){
        const base={calories:+draft.calories||0,protein:+draft.protein||0}, row=node(page,'div',null,'portions');
        row.setAttribute('role','group');row.setAttribute('aria-label','Portion');
        for(const [k,label] of [[.5,'Half'],[1,selected==null?'One':'Same'],[1.5,'1½'],[2,'Double']]){
          const b=btn(row,label,()=>{cal.value=Math.round(base.calories*k);protein.value=Math.round(base.protein*k);row.childNodes.forEach(x=>x.setAttribute('aria-pressed',x===b));});
          b.setAttribute('aria-pressed',k===1);
        }
      }
      btn(page,'Save meal',()=>{
        if (!name.value.trim()||!cal.value||!protein.value||+cal.value<0||+protein.value<0||+cal.value>20000||+protein.value>1000){
          error='Check the meal name and both amounts.';node(page,'p',error,'notice');return;
        }
        const list=rows.slice();
        list[selected??list.length]={name:name.value.trim(),calories:Math.round(+cal.value),protein:Math.round(+protein.value),...(draft.pic&&{pic:draft.pic})};
        if(save({...data,log:{...data.log,[day]:list}}))switchTo('Food');
        else node(page,'p',error,'notice');
      },'primary');
      btn(page,'Cancel',()=>{draft=null;render();});
      if(selected!=null)btn(page,'Remove meal',()=>{
        if(confirm('Remove this meal?') && save({...data,log:{...data.log,[day]:rows.filter((_,i)=>i!==selected)}}))switchTo('Food');
      });
      return;
    }
    if(tab==='Profile')return profilePage(page,p);
    if(tab==='Ideas')return ideas(page,p);
    foodPage(page,p,day,rows,total);
  }
  return el=>{box=el;render();};
};
