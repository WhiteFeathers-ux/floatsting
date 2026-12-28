window.createCoach = function (ns, workout) {
  const endpoint = location.origin === 'http://127.0.0.1:8735' ? '/coach/ask' : null;
  const key = ns + 'coach-1';
  const empty = {profile:{goal:160,protein:130},log:{},chat:[]};
  let data, box, tab = 'Food', selected, draft, question = '', photo, token = '', busy = false, error = '', result;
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
      ['Lemon chicken tabbouleh',15,495,44,'4 oz cooked chicken breast, ¾ cup cooked bulgur, 1 cucumber, 1 tomato, ¼ cup parsley, ½ lemon, 2 tsp olive oil','Dice the chicken and vegetables. Toss with bulgur and chopped parsley. Whisk the lemon juice with oil and fold it through.'],
      ['Smoky black bean tacos',15,510,26,'3 corn tortillas, ¾ cup cooked black beans, ½ cup shredded cabbage, ¼ avocado, ⅓ cup plain Greek yogurt, ½ lime, ½ tsp smoked paprika','Warm the beans with paprika and a splash of water, then lightly mash. Toast tortillas in a dry pan. Fill with beans, cabbage and avocado. Finish with lime yogurt.'],
      ['Ginger tuna rice bowl',10,465,37,'4 oz canned light tuna, ¾ cup cooked brown rice, ½ cup shelled cooked edamame, ½ cucumber, 1 tsp grated ginger, 1 tbsp rice vinegar, 1 tsp sesame oil','Drain the tuna. Stir ginger, vinegar and oil together. Layer rice, tuna, edamame and sliced cucumber in a bowl and drizzle with dressing.'],
      ['Spiced lentils with eggs',20,470,32,'2 eggs, ¾ cup cooked lentils, 1 cup crushed tomatoes, 2 cups spinach, ½ tsp cumin, 1 tsp olive oil','Simmer tomatoes, lentils and cumin in oil for 5 minutes. Stir in spinach. Make two wells, crack in eggs and cover over low heat until both whites and yolks are firm.'],
      ['Turkey and apple crunch wrap',10,490,40,'1 large whole wheat tortilla, 4 oz cooked turkey breast, ½ apple, ½ cup shredded carrots, 1 cup baby spinach, 3 tbsp hummus','Warm the tortilla, spread with hummus and add sliced turkey, thin apple slices, carrots and spinach. Tuck in the sides, roll tightly and toast seam down.']
    ],
    Dinner: [
      ['Miso salmon with broccoli',20,585,39,'5 oz cooked salmon, 1 cup cooked brown rice, 1½ cups broccoli florets, 1 tsp white miso, ½ lime, 1 tsp olive oil','Sauté broccoli in oil for 4 minutes. Add a splash of water and cover until tender. Mix miso with lime juice and a spoonful of warm water. Spoon over salmon and serve with broccoli and rice.'],
      ['Harissa chicken and chickpeas',20,575,48,'4 oz cooked chicken breast, ½ cup cooked chickpeas, ½ cup cooked couscous, 1 zucchini, 1 tsp harissa, 2 tsp olive oil, ½ lemon','Brown diced zucchini in oil. Stir in chickpeas, harissa and a splash of water and simmer until thick. Spoon over couscous with sliced chicken and squeeze lemon over the top.'],
      ['Thai basil tofu skillet',20,560,34,'7 oz extra-firm tofu, ¾ cup cooked brown rice, 1 red bell pepper, ½ cup shelled cooked edamame, 1 garlic clove, ¼ cup basil, 1 tsp reduced-sodium soy sauce, 2 tsp olive oil','Pat tofu dry, cube and sear in oil until golden. Add sliced pepper, minced garlic and edamame. Stir-fry until tender, then add soy sauce. Fold in basil off the heat and serve over rice.'],
      ['Lime shrimp and sweet potato',20,515,40,'5 oz cooked shrimp, 1 medium sweet potato, ½ cup cooked black beans, 1 cup shredded cabbage, ¼ avocado, ½ lime, ¼ tsp cumin','Pierce and microwave the potato for 5–9 minutes, turning halfway, until soft. Warm the beans with cumin. Split the potato and fill with beans and shrimp. Serve with lime-dressed cabbage and avocado.'],
      ['Rosemary beef and white beans',20,555,46,'4 oz cooked lean steak, ¾ cup cooked white beans, 1 cup cherry tomatoes, 2 cups kale, 1 garlic clove, ½ tsp rosemary, 2 tsp olive oil','Soften minced garlic and rosemary in oil. Add tomatoes and cook until they burst. Stir in kale, beans and a splash of water. Cover until tender and top with thinly sliced steak.']
    ]
  };
  let occasion='Lunch';
  function ideas(page,p) {
    const choice=node(page,'div',null,'meter');
    for(const name of Object.keys(recipes)){
      const b=btn(choice,name,()=>{occasion=name;result=null;render();});
      b.setAttribute('aria-pressed',name===occasion);b.disabled=busy;
    }
    const input=field(page,'Ingredients on hand',question);
    input.placeholder='Chicken, rice, cucumber…';
    input.disabled=busy;
    const list=node(page,'div',null,'recipes');
    function show(){
      list.replaceChildren();
      if(p.allergies && !/^(none|no|n\/a)$/i.test(p.allergies)){
        node(list,'p','Offline recipes are hidden because you listed food allergies. Check ingredients and labels before cooking any suggested meal.','notice');
        return;
      }
      const terms=[...new Set(question.toLowerCase().split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean))];
      const ranked=recipes[occasion].map(recipe=>({recipe,hits:terms.filter(t=>recipe[4].toLowerCase().includes(t))})).sort((a,b)=>b.hits.length-a.hits.length);
      node(list,'h2','5 '+occasion.toLowerCase()+' choices');
      node(list,'small',terms.length?(ranked[0].hits.length?'Best ingredient matches first. Check each list for extras.':'No exact matches. Try a shorter ingredient name.'):'List ingredients separated by commas to rank these recipes.');
      node(list,'small','One serving each. Times assume cooked grains, beans, meat and seafood. Offline recipes don’t apply profile preferences.');
      for(const {recipe:[name,time,calories,protein,ingredients,steps],hits} of ranked){
        const card=node(list,'details',null,'panel');
        const title=node(card,'summary',name);
        node(title,'small',time+' min · ~'+calories+' kcal · '+protein+' g protein');
        if(hits.length)node(title,'small','Uses '+hits.join(', '),'matches');
        node(card,'strong','Ingredients');node(card,'p',ingredients);
        node(card,'strong','Method');node(card,'p',steps);
        btn(card,'Review and log',()=>edit({name,calories,protein,detail:ingredients},null)).disabled=busy;
      }
    }
    const custom=node(page,'div',null,'recipes');
    input.oninput=()=>{question=input.value;result=null;custom.replaceChildren();show();};
    if(token){
      btn(page,busy?'Working…':'Ask Claude for '+occasion.toLowerCase()+' ideas',()=>ask('ideas'),'primary').disabled=busy;
      if(result){
        node(custom,'p',result.answer,'msg');
        for(const m of result.meals){
          const card=node(custom,'div',null,'panel');node(card,'strong',m.name);
          node(card,'p',m.detail);node(card,'small','Estimate · '+m.calories+' kcal · '+m.protein+' g protein');
          btn(card,'Review and log',()=>edit(m,null));
        }
      }
    } else node(page,'small','Offline cookbook · Claude is disconnected');
    page.append(list);
    show();
  }
  async function ask(task) {
    if (busy) return;
    const context=workout(), day=context.today;
    if (!endpoint) { error='Offline preview. Claude is locked.'; render(); return; }
    if (!token) { error='Connect Claude in Profile first. You can still log meals manually.'; render(); return; }
    if (task!=='ideas' && !question.trim() && !photo) { error='Add a question, ingredients or a meal first.'; render(); return; }
    busy=true; result=null;
    const payload={task,occasion:task==="ideas"?occasion:undefined,question,profile:data.profile,workout:context,
      foodToday:(data.log[day]||[]).map(({name,calories,protein})=>({name,calories,protein})),
      recent:Object.keys(data.log).sort().filter(k=>k<day).slice(-7).map(date=>({date,...totals(data.log[date])})),
      chat:task==='chat'?data.chat.slice(-3):[],image:photo?.split(',')[1]};
    render();
    try {
      const response=await fetch(endpoint,{method:'POST',cache:'no-store',redirect:'error',
        headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},
        body:JSON.stringify(payload),signal:AbortSignal.timeout(48000)});
      if (response.status===401) { token=''; throw Error('Check your access code in Profile.'); }
      const answer=await response.json();
      if (!response.ok) throw Error(answer.error||'Claude is unavailable.');
      if (task==='chat') {
        const chat=[...data.chat,{question,answer:answer.answer}].slice(-25);
        if (!save({...data,chat})) result=answer;
        question='';
      } else result=answer;
      photo=null;
    } catch(e) { error=e instanceof SyntaxError || e instanceof TypeError?'Coach is offline. Your log is still available.':e.message; }
    finally { busy=false; render(); }
  }
  function render() {
    if (!box?.isConnected) return;
    const day=workout().today, rows=data.log[day]||[], p=data.profile;
    box.replaceChildren();
    const head=node(box,'header');
    node(head,'h1','Coach'); node(head,'small',day);
    const tabs=node(box,'div',null,'tabs');
    for(const t of ['Food','Ideas','Chat','Profile']){
      const b=btn(tabs,t,()=>switchTo(t));
      b.setAttribute('aria-pressed',t===tab); b.disabled=busy;
    }
    if(error) node(box,'p',error,'notice').role='alert';
    const page=node(box,'div',null,'page');
    if (draft) {
      node(page,'h2',selected==null?'Review meal':'Edit meal');
      if(draft.detail) node(page,'p',draft.detail);
      const name=field(page,'Meal',draft.name);
      const pair=node(page,'div',null,'meter');
      const cal=field(pair,'Calories',draft.calories,'number'), protein=field(pair,'Protein (g)',draft.protein,'number');
      btn(page,'Save meal',()=>{
        if (!name.value.trim()||!cal.value||!protein.value||+cal.value<0||+protein.value<0||+cal.value>20000||+protein.value>1000){
          error='Check the meal name and both amounts.';node(page,'p',error,'notice');return;
        }
        const list=rows.slice();
        list[selected??list.length]={name:name.value.trim(),calories:Math.round(+cal.value),protein:Math.round(+protein.value)};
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
      node(page,'h2','Private connection');
      if (!endpoint) node(page,'p','Offline preview. Claude is locked until included credits are verified.');
      else {
      node(page,'p','Use your coach access code. Never enter an API key or Claude password.');
      const code=field(page,'Access code','','password');code.autocomplete='off';
      btn(page,token?'Disconnect':'Use code this session',()=>{
        if(token)token='';
        else if(/^(?!sk-)[A-Za-z0-9_-]{32,128}$/i.test(code.value))token=code.value;
        else error='Use the private coach code from setup.';
        render();
      });
      }
      node(page,'p','Your entries stay in this browser. Each request shares your profile, current week, three prior weeks of workout counts, today’s meals, seven logged days of totals and any attached photo with the coach server and Claude. Chat includes the last three exchanges. This app does not save photos.');
      btn(page,'Clear coach data',()=>{if(confirm('Delete all meals, profile and chats on this device? Workout checks will stay.')){if(save(empty)){token='';switchTo('Food');}else render();}});
      return;
    }
    if(tab==='Food'){
      const total=totals(rows),meter=node(page,'div',null,'meter');
      for(const [k,title] of [['calories','Calories'],['protein','Protein (g)']]){
        const cell=node(meter,'div',null,'panel');
        node(cell,'small',title);node(cell,'b',total[k]);node(cell,'small',p[k]?'Goal '+p[k]:'Set goal in Profile');
      }
      btn(page,'+ Log manually',()=>edit({},null)).disabled=busy;
    }
    if(tab==='Ideas') return ideas(page,p);
    const task=tab==='Food'?'estimate':'chat';
    if(task==='chat'){
      node(page,'h2','Ask about your plan');
      for(const c of data.chat){node(page,'p',c.question);node(page,'p',c.answer,'msg');}
    }
    const input=field(page,task==='estimate'?'What did you eat?':'Your question',question,'area');
    input.oninput=()=>{question=input.value;};input.disabled=busy;
    if(task==='estimate'&&!busy){
      if(photo){node(page,'img').src=photo;btn(page,'Remove photo',()=>{photo=null;render();});}
      else {
        const label=node(page,'label','Add meal photo','file'), file=node(label,'input');
        file.type='file';file.accept='image/*';
        file.onchange=async()=>{if(!file.files.length)return;busy=true;render();try{photo=await resize(file.files[0]);}catch{error='Could not read the photo. Try a smaller JPEG.';}finally{busy=false;render();}};
      }
    }
    if(!token)node(page,'small','Claude is disconnected. See Profile for setup.');
    btn(page,busy?'Working…':task==='estimate'?'Estimate with Claude':'Send to Claude',()=>ask(task),'primary').disabled=busy;
    if(result){
      node(page,'p',result.answer,'msg');
      for(const m of result.meals){
        const card=node(page,'div',null,'panel');node(card,'strong',m.name);
        node(card,'p',m.detail);node(card,'small','Estimate · '+m.calories+' kcal · '+m.protein+' g protein');
        btn(card,'Review and log',()=>edit(m,null));
      }
      if(task!=='chat')page.querySelector('.msg').scrollIntoView({block:'nearest'});
    }
    if(tab==='Food'){
      node(page,'h2','Today’s meals');
      if(!rows.length)node(page,'p','No meals logged yet.');
      rows.forEach((m,i)=>{
        const entry=btn(page,m.name,()=>edit(m,i),'entry');
        entry.disabled=busy;
        node(entry,'small',m.calories+' kcal · '+m.protein+' g protein');
      });
    }
    if(task==='chat')page.scrollTop=page.scrollHeight;
  }
  return el=>{box=el;render();};
};
