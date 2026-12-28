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
  async function ask(task) {
    if (busy) return;
    const context=workout(), day=context.today;
    if (!endpoint) { error='Offline preview. Claude is locked.'; render(); return; }
    if (!token) { error='Connect Claude in Profile first. You can still log meals manually.'; render(); return; }
    if (!question.trim() && !photo) { error='Add a question, ingredients or a meal first.'; render(); return; }
    busy=true; result=null;
    const payload={task,question,profile:data.profile,workout:context,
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
    const task=tab==='Food'?'estimate':tab==='Ideas'?'ideas':'chat';
    if(task==='chat'){
      node(page,'h2','Ask about your plan');
      for(const c of data.chat){node(page,'p',c.question);node(page,'p',c.answer,'msg');}
    }
    if(task==='ideas')node(page,'h2','Three meal ideas');
    const input=field(page,task==='estimate'?'What did you eat?':task==='ideas'?'Ingredients on hand':'Your question',question,'area');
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
    btn(page,busy?'Working…':task==='estimate'?'Estimate with Claude':task==='ideas'?'Suggest meals':'Send to Claude',()=>ask(task),'primary').disabled=busy;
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
