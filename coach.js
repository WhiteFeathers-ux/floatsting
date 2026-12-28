window.createCoach = function (ns, workout, look) {
  const endpoint = location.origin === 'http://127.0.0.1:18735' ? '/coach/ask' : null;
  const key = ns + 'coach-1';
  const empty = {profile:{goal:160,protein:130},log:{},chat:[]};
  let data, box, tab = 'Food', selected, draft, question = '', photo, token = '', busy = false, error = '', result, status = '', wheel, ring, dish = {Lunch:'',Dinner:''}, ticks = new Set();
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
  const dishSrc = pic => window.FS_ART?.['meals/'+pic+'.webp'] || 'art/meals/'+pic+'.webp';
  function plate(parent,pic,m) {
    if(!pic){const d=node(parent,'div',null,'dish is-plain');if(m){node(d,'b',m.empty?'Log your first meal':num(m.protein)+' g',m.empty?'is-empty':'');if(!m.empty)node(d,'span',m.name);}return d;}
    const img=node(parent,'img',null,'dish');img.src=dishSrc(pic);img.alt='';img.draggable=false;img.decoding='async';
    img.onerror=()=>{img.style.visibility='hidden';};
    return img;
  }
  /* ---------- plate wheel: dishes roll past like plates on a counter. One finger, a flick, arrows or a tap on a neighbor. ---------- */
  function createWheel(onPick,onTap) {
    const el=document.createElement('div');el.className='wheel';el.tabIndex=0;el.setAttribute('role','slider');
    let list=[],els=[],pos=0,target=0,vel=0,frame=0,last=0,drag=null,picked='';
    const key2=d=>d.id||d.pic, sig=l=>l.map(d=>key2(d)+(d.pic||'')+(d.protein??'')).join();
    const size=()=>Math.min(el.clientWidth*.56,el.clientHeight*.88), gap=()=>size()*.84;
    const at=i=>((i%list.length)+list.length)%list.length;
    function draw() {
      const s=size(),g=gap(),n=list.length,r=el.querySelector('.ring');
      if(r)r.style.width=r.style.height=s*1.09+'px';
      els.forEach((e,i)=>{
        let d=n>1?((i-pos)%n+n)%n:0;if(d>n/2)d-=n;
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
    function go(to){target=to;settle();if(still()){pos=to;vel=0;draw();}else if(!frame){last=0;frame=requestAnimationFrame(tick);}}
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
    el.onkeydown=e=>{if(e.key==='Enter'){onTap(at(Math.round(target)));return;}const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&list.length>1){e.preventDefault();pos=target+d;go(target+d);draw();}};
    new ResizeObserver(draw).observe(el);
    return {el,set(next,pic) {
      const same=sig(next)===sig(list);
      if(!same){list=next;el.replaceChildren();els=list.map(d=>plate(el,d.pic,d));el.setAttribute('aria-valuemin',1);el.setAttribute('aria-valuemax',list.length);}
      if(!same||pic!==picked){pos=target=Math.max(0,list.findIndex(d=>key2(d)===pic));vel=0;picked=pic;}
      el.setAttribute('aria-label',list.length>1?'Swipe through dishes':'Dish');el.setAttribute('aria-valuenow',at(Math.round(target))+1);el.setAttribute('aria-valuetext',list[at(Math.round(target))].name);
      draw();requestAnimationFrame(draw);
    }};
  }
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !look().motion;
  let ringWas = 0;
  const num = n => Math.round(n).toLocaleString('en-US');
  /* the stage is always food: today's plates on Food, recipes on Ideas, the dish on a review screen. Chat and Profile only keep the title. */
  function drawStage(total,p,rows) {
    let el=box.querySelector('.coach-stage');
    if(!el){el=document.createElement('div');el.className='coach-stage';box.prepend(el);node(el,'h1','Coach');}
    const food=!draft&&tab==='Food';
    const shown=draft?draft.pic&&[draft]:food?(rows.length?rows:[{name:'Nothing logged yet',empty:true}]).map((m,i)=>({...m,id:'m'+i})):tab==='Ideas'&&!hidesRecipes(p)?ranked().map(r=>({pic:r.recipe[6],name:r.recipe[0]})):null;
    box.classList.toggle('has-wheel',!!shown);
    ring?.remove();
    if(!shown){wheel?.el.remove();return;}
    wheel||=createWheel(id=>{if(tab==='Ideas'){dish[occasion]=id;showDish?.();}},i=>{if(draft)return;if(tab==='Food')data.log[workout().today]?.[i]?edit(data.log[workout().today][i],i):edit({},null);});
    if(wheel.el.parentNode!==el)el.append(wheel.el);
    if(tab==='Ideas'&&!draft&&!shown.some(d=>d.pic===dish[occasion]))dish[occasion]=shown[0].pic;
    wheel.set(shown,draft?draft.pic:food?shown.at(-1).id:dish[occasion]);
    if(food&&+p.protein){
      const part=Math.min(1,total.protein/+p.protein);
      ring=document.createElement('div');ring.className='ring';ring.setAttribute('aria-hidden','true');
      ring.innerHTML='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48"/>'+(part?'<circle class="on" cx="50" cy="50" r="48" pathLength="100" stroke-dasharray="'+part*100+' 100"/>':'')+'</svg>';
      wheel.el.append(ring);
      const on=ring.querySelector('.on');
      if(on&&!still()&&part!==ringWas)on.animate([{strokeDasharray:ringWas*100+' 100'},{strokeDasharray:part*100+' 100'}],{duration:600,easing:'cubic-bezier(.23,1,.32,1)'});
      ringWas=part;
    }
  }
  function switchTo(name) {
    tab=name; selected=null; draft=null; photo=null; result=null; question=''; render();
  }
  function edit(m,i) {
    draft={...m}; selected=i; render();
  }
  async function resize(file) {
    if (!file || !file.type.startsWith('image/') || file.size>25000000) throw Error('Choose an image under 25 MB.');
    const img = new Image(), url = URL.createObjectURL(file);
    try {
      img.src=url;
      await img.decode();
      const c=document.createElement('canvas'), scale=Math.min(1,1024/Math.max(img.width,img.height));
      c.width=Math.max(1,Math.round(img.width*scale)); c.height=Math.max(1,Math.round(img.height*scale));
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      return c.toDataURL('image/jpeg',.8);
    } finally { URL.revokeObjectURL(url); }
  }
  // Single-serving recipes. Grains, legumes and meat are measured cooked.
  const recipes = {
    Lunch: [
      ['Lemon chicken tabbouleh',15,495,44,'4 oz cooked chicken breast, ¾ cup cooked bulgur, 1 cucumber, 1 tomato, ¼ cup parsley, ½ lemon, 2 tsp olive oil','Dice the chicken and vegetables. Toss with bulgur and chopped parsley. Whisk the lemon juice with oil and fold it through.','tabbouleh'],
      ['Smoky black bean tacos',15,510,26,'3 corn tortillas, ¾ cup cooked black beans, ½ cup shredded cabbage, ¼ avocado, ⅓ cup plain Greek yogurt, ½ lime, ½ tsp smoked paprika','Warm the beans with paprika and a splash of water, then lightly mash. Toast tortillas in a dry pan. Fill with beans, cabbage and avocado. Finish with lime yogurt.','tacos'],
      ['Ginger tuna rice bowl',10,465,37,'4 oz canned light tuna, ¾ cup cooked brown rice, ½ cup shelled cooked edamame, ½ cucumber, 1 tsp grated ginger, 1 tbsp rice vinegar, 1 tsp sesame oil','Drain the tuna. Stir ginger, vinegar and oil together. Layer rice, tuna, edamame and sliced cucumber in a bowl and drizzle with dressing.','tuna-bowl'],
      ['Spiced lentils with eggs',20,470,32,'2 eggs, ¾ cup cooked lentils, 1 cup crushed tomatoes, 2 cups spinach, ½ tsp cumin, 1 tsp olive oil','Simmer tomatoes, lentils and cumin in oil for 5 minutes. Stir in spinach. Make two wells, crack in eggs and cover over low heat until both whites and yolks are firm.','lentils'],
      ['Turkey and apple crunch wrap',10,490,40,'1 large whole wheat tortilla, 4 oz cooked turkey breast, ½ apple, ½ cup shredded carrots, 1 cup baby spinach, 3 tbsp hummus','Warm the tortilla, spread with hummus and add sliced turkey, thin apple slices, carrots and spinach. Tuck in the sides, roll tightly and toast seam down.','wrap']
    ],
    Dinner: [
      ['Miso salmon with broccoli',20,585,39,'5 oz cooked salmon, 1 cup cooked brown rice, 1½ cups broccoli florets, 1 tsp white miso, ½ lime, 1 tsp olive oil','Sauté broccoli in oil for 4 minutes. Add a splash of water and cover until tender. Mix miso with lime juice and a spoonful of warm water. Spoon over salmon and serve with broccoli and rice.','salmon'],
      ['Harissa chicken and chickpeas',20,575,48,'4 oz cooked chicken breast, ½ cup cooked chickpeas, ½ cup cooked couscous, 1 zucchini, 1 tsp harissa, 2 tsp olive oil, ½ lemon','Brown diced zucchini in oil. Stir in chickpeas, harissa and a splash of water and simmer until thick. Spoon over couscous with sliced chicken and squeeze lemon over the top.','harissa'],
      ['Thai basil tofu skillet',20,560,34,'7 oz extra-firm tofu, ¾ cup cooked brown rice, 1 red bell pepper, ½ cup shelled cooked edamame, 1 garlic clove, ¼ cup basil, 1 tsp reduced-sodium soy sauce, 2 tsp olive oil','Pat tofu dry, cube and sear in oil until golden. Add sliced pepper, minced garlic and edamame. Stir-fry until tender, then add soy sauce. Fold in basil off the heat and serve over rice.','tofu'],
      ['Lime shrimp and sweet potato',20,515,40,'5 oz cooked shrimp, 1 medium sweet potato, ½ cup cooked black beans, 1 cup shredded cabbage, ¼ avocado, ½ lime, ¼ tsp cumin','Pierce and microwave the potato for 5–9 minutes, turning halfway, until soft. Warm the beans with cumin. Split the potato and fill with beans and shrimp. Serve with lime-dressed cabbage and avocado.','shrimp'],
      ['Rosemary beef and white beans',20,555,46,'4 oz cooked lean steak, ¾ cup cooked white beans, 1 cup cherry tomatoes, 2 cups kale, 1 garlic clove, ½ tsp rosemary, 2 tsp olive oil','Soften minced garlic and rosemary in oil. Add tomatoes and cook until they burst. Stir in kale, beans and a splash of water. Cover until tender and top with thinly sliced steak.','steak']
    ]
  };
  let occasion='Lunch', showDish;
  const hidesRecipes=p=>!!p.allergies && !/^(none|no|n\/a)$/i.test(p.allergies);
  const terms=()=>[...new Set(question.toLowerCase().split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean))];
  function ranked() {
    return recipes[occasion].map(recipe=>({recipe,hits:terms().filter(t=>{const list=recipe[4].toLowerCase(),one=t.replace(/(?<=o)es$|s$/,'');return list.includes(t)||one.length>2&&list.includes(one);})})).sort((a,b)=>b.hits.length-a.hits.length);
  }
  function ideas(page,p) {
    const choice=node(page,'div',null,'meter');
    for(const name of Object.keys(recipes)){
      const b=btn(choice,name,()=>{occasion=name;result=null;render();});
      b.setAttribute('aria-pressed',name===occasion);b.disabled=busy;
    }
    const input=field(page,'Ingredients on hand',question);
    input.placeholder='Chicken, rice, cucumber…';
    input.disabled=busy;
    const list=node(page,'div',null,'dishcard');
    function show(){
      list.replaceChildren();
      if(hidesRecipes(p)){
        node(list,'p','Offline recipes are hidden because you listed food allergies. Check ingredients and labels before cooking any suggested meal.','notice');
        return;
      }
      const all=ranked(), {recipe:[name,time,calories,protein,ingredients,steps,pic],hits}=all.find(r=>r.recipe[6]===dish[occasion])||all[0];
      node(list,'h2',name);
      const nums=node(list,'dl',null,'macros');
      for(const [v,k] of [[time,'min'],[calories,'kcal'],[protein,'g protein']]){const d=node(nums,'div');node(d,'dd',v);node(d,'dt',k);}
      if(terms().length)node(list,'small',hits.length?'Uses '+hits.join(', '):'Nothing you listed is in this one.',hits.length?'matches':'');
      btn(list,'Log this meal',()=>edit({name,calories,protein,pic,detail:ingredients},null),'primary').disabled=busy;
      node(list,'h3','Ingredients');
      const items=node(list,'div',null,'ticks');
      ingredients.split(/, (?=[\d¼½¾⅓⅔])/).forEach(text=>{
        const id=pic+text,b=btn(items,text,()=>{ticks.has(id)?ticks.delete(id):ticks.add(id);b.setAttribute('aria-pressed',ticks.has(id));});
        b.setAttribute('aria-pressed',ticks.has(id));
      });
      node(list,'h3','Method');
      const ol=node(list,'ol');steps.split(/(?<=\.) (?=[A-Z])/).forEach(t=>node(ol,'li',t));
      node(list,'small','One serving. The time assumes grains, beans, meat and seafood are already cooked. Photos are computer-made to show the idea.');
    }
    showDish=show;
    const custom=node(page,'div',null,'recipes');
    input.oninput=()=>{
      question=input.value;result=null;custom.replaceChildren();
      if(!hidesRecipes(p)){const r=ranked();dish[occasion]=r[0].recipe[6];wheel?.set(r.map(x=>({pic:x.recipe[6],name:x.recipe[0]})),dish[occasion]);}
      show();
    };
    if(token){
      btn(page,busy?'Working…':'Ask Claude for '+occasion.toLowerCase()+' ideas',()=>ask('ideas'),'primary').disabled=busy;
      review(page,'ideas');
      if(result){
        node(custom,'p',result.answer,'msg');
        for(const m of result.meals){
          const card=node(custom,'div',null,'panel');node(card,'strong',m.name);
          node(card,'p',m.detail);node(card,'small','Estimate: '+num(m.calories)+' kcal, '+num(m.protein)+' g protein');
          btn(card,'Review and log',()=>edit(m,null));
        }
      }
    }
    page.insertBefore(list,page.children[2]);
    show();
  }
  function payload(task) {
    const context=workout(), day=context.today;
    return {task,occasion:task==='ideas'?occasion:undefined,question,profile:data.profile,workout:context,
      foodToday:(data.log[day]||[]).map(({name,calories,protein})=>({name,calories,protein})),
      recent:Object.keys(data.log).sort().filter(k=>k<day).slice(-7).map(date=>({date,...totals(data.log[date])})),
      chat:task==='chat'?data.chat.slice(-3):[],image:task==='estimate'?photo?.split(',')[1]:undefined};
  }
  function review(parent,task) {
    const d=node(parent,'details',null,'sent'); node(d,'summary','See exactly what gets sent');
    const pre=node(d,'pre'); pre.tabIndex=0;
    d.ontoggle=()=>{
      if(!d.open)return;
      const {task:_,image,...rest}=payload(task);
      pre.textContent=JSON.stringify(rest,null,1).replace(/[{}[\]"]/g,'').replace(/,$/gm,'').replace(/^\s*\n/gm,'')+(image?'\n photo: attached, '+num(image.length*.75/1024)+' KB':'');
    };
  }
  async function ask(task) {
    if (busy) return;
    if (!endpoint) { error='Claude isn’t available in this copy. You can still log meals.'; render(); return; }
    if (!token) { error='Connect Claude in Profile first. You can still log meals.'; render(); return; }
    if (task!=='ideas' && !question.trim() && !photo) { error=task==='chat'?'Type a question first.':'Describe the meal or add a photo first.'; render(); return; }
    busy=true; result=null;
    const sent=payload(task);
    render();
    try {
      const response=await fetch(endpoint,{method:'POST',cache:'no-store',redirect:'error',
        headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},
        body:JSON.stringify(sent),signal:AbortSignal.timeout(100000)});
      if (response.status===401) { token=status=''; throw Error('That access code was not accepted. Enter it again in Profile.'); }
      if (response.status===503) token=status='';
      const answer=await response.json();
      if (!response.ok) throw Error(answer.error||'Claude is unavailable.');
      status='ok';
      if (task==='chat') {
        const chat=[...data.chat,{question,answer:answer.answer}].slice(-25);
        if (!save({...data,chat})) result=answer;
        question='';
      } else result=answer;
      photo=null;
    } catch(e) { error=e.name==='TimeoutError'?'Claude took too long. That request may still count toward today’s limit.':e instanceof SyntaxError||e instanceof TypeError?'Couldn’t reach the coach server. Your log still works.':e.message; }
    finally { busy=false; render(); }
  }
  function render() {
    if (!box?.isConnected) return;
    const day=workout().today, rows=data.log[day]||[], p=data.profile;
    const total=totals(rows);
    [...box.children].forEach(c=>{if(!c.matches('.coach-stage'))c.remove();});
    box.dataset.tab=draft?'Edit':tab;
    drawStage(total,p,rows);
    const deck=node(box,'div',null,'coach-deck');
    const tabs=node(deck,'div',null,'tabs');
    for(const t of ['Food','Ideas','Chat','Profile']){
      const b=btn(tabs,t,()=>switchTo(t));
      b.setAttribute('aria-pressed',t===tab); b.disabled=busy;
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
    if (tab==='Profile') {
      node(page,'h2','Goals and preferences');
      const form=node(page,'form',null,'panel');
      const fields={};
      for (const [k,label] of Object.entries({weight:'Weight (lb)',goal:'Goal (lb)',height:'Height (in)',age:'Age',calories:'Daily calories',protein:'Daily protein (g)'})){
        fields[k]=field(form,label,p[k],'number');
      }
      fields.allergies=field(form,'Food allergies',p.allergies);
      fields.preferences=field(form,'Preferences and limits',p.preferences,'area');
      node(form,'button','Save profile','primary').type='submit';
      form.onsubmit=e=>{
        e.preventDefault();
        if(save({...data,profile:Object.fromEntries(Object.entries(fields).map(([k,f])=>[k,f.value.trim()]))}))switchTo('Food');
        else node(form,'p',error,'notice');
      };
      node(page,'h2','Claude');
      if (!endpoint) node(page,'p','Not available in this copy. Logging and recipes work without it.');
      else {
        node(page,'p',!token?'Not connected.':status==='ok'?'Connected. Claude answered this session.':'Code entered, not tested yet. The first question you send will check it.','state').dataset.state=token?status||'entered':'off';
        if(token)btn(page,'Disconnect',()=>{token=status='';render();});
        else {
          const code=field(page,'Coach access code','','password');code.autocomplete='off';
          btn(page,'Use code this session',()=>{
            if(/^(?!sk-)[A-Za-z0-9_-]{32,128}$/i.test(code.value.trim())){token=code.value.trim();status='';}
            else error='That isn’t a coach access code. Use the one setup printed, not an API key or password.';
            render();
          });
        }
        node(page,'p','Every request goes through your Mac mini to Claude. It includes your profile, this week’s workouts, counts for the last three weeks, today’s meals and totals for the last seven logged days. Chat adds the last three exchanges. A photo is sent only if you attach one, and this app doesn’t keep it.');
      }
      node(page,'p','Your profile, meals and chats are saved only in this browser.');
      btn(page,'Clear coach data',()=>{if(confirm('Delete all meals, profile and chats on this device? Workout checks will stay.')){if(save(empty)){token=status='';switchTo('Food');}else render();}});
      return;
    }
    if(tab==='Food'){
      const meter=node(page,'dl',null,'fuel');
      for(const [k,title,unit] of [['protein','Protein','g'],['calories','Calories','']]){
        const goal=+p[k], cell=node(meter,'div'), gap=goal-total[k];
        node(cell,'dt',title);
        const v=node(cell,'dd');node(v,'b',num(total[k]));if(goal)node(v,'span','of '+num(goal)+(unit&&' '+unit));else if(unit)node(v,'span',unit);
        node(cell,'dd',goal?gap>0?num(gap)+(unit&&' '+unit)+' to go':'Goal met':'No goal set','left');
      }
      btn(page,'Log a meal',()=>edit({},null),'primary').disabled=busy;
    }
    if(tab==='Ideas') return ideas(page,p);
    const task=tab==='Food'?'estimate':'chat';
    if(task==='chat'){
      node(page,'h2','Ask about your plan');page.classList.add('is-chat');
      for(const c of data.chat){node(page,'p',c.question);node(page,'p',c.answer,'msg');}
    }
    if(token){
    const input=field(page,task==='estimate'?'Or describe it and let Claude estimate':'Your question',question,'area');
    input.oninput=()=>{question=input.value;};input.disabled=busy;
    if(task==='estimate'&&!busy){
      if(photo){node(page,'img').src=photo;btn(page,'Remove photo',()=>{photo=null;render();});}
      else {
        const label=node(page,'label','Add meal photo','file'), file=node(label,'input');
        file.type='file';file.accept='image/*';
        file.onchange=async()=>{if(!file.files.length)return;busy=true;render();try{photo=await resize(file.files[0]);}catch{error='Could not read the photo. Try a smaller JPEG.';}finally{busy=false;render();}};
      }
    }
    btn(page,busy?'Working…':task==='estimate'?'Estimate with Claude':'Send to Claude',()=>ask(task),task==='chat'?'primary':'').disabled=busy;
    review(page,task);
    } else if(task==='chat'){
      node(page,'p',endpoint?'Chat needs Claude. Enter your coach access code in Profile to start.':'Chat needs Claude, which isn’t available in this copy.');
      if(endpoint)btn(page,'Open Profile',()=>switchTo('Profile'),'primary');
    }
    if(result){
      node(page,'p',result.answer,'msg');
      for(const m of result.meals){
        const card=node(page,'div',null,'panel');node(card,'strong',m.name);
        node(card,'p',m.detail);node(card,'small','Estimate: '+num(m.calories)+' kcal, '+num(m.protein)+' g protein');
        btn(card,'Review and log',()=>edit(m,null));
      }
      if(task!=='chat')page.querySelector('.msg')?.scrollIntoView({block:'nearest'});
    }
    if(tab==='Food'){
      node(page,'h2','Today’s meals');
      if(!rows.length)node(page,'p','Nothing logged yet. The ring around the plate fills as you reach your protein goal.');
      rows.forEach((m,i)=>{
        const entry=btn(page,m.name,()=>edit(m,i),'entry');
        entry.disabled=busy;
        if(m.pic){entry.classList.add('has-dish');plate(entry,m.pic);}
        node(entry,'small',num(m.calories)+' kcal, '+num(m.protein)+' g protein');
      });
    }
    if(task==='chat')page.scrollTop=page.scrollHeight;
  }
  return el=>{box=el;render();};
};
