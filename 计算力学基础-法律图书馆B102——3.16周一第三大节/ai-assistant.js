const pageNames={overview:'报告总览',attitude:'教学态度',content:'教学内容',method:'教学方法',literacy:'教学素养'};

export function initAiAssistant({toast}){
  const trigger=document.getElementById('ai-assistant-trigger');
  const drawer=document.getElementById('ai-assistant-drawer');
  const form=document.getElementById('ai-composer');
  const input=document.getElementById('ai-question');
  const count=document.getElementById('ai-question-count');
  const welcome=document.getElementById('ai-welcome');
  const messages=document.getElementById('ai-chat-messages');
  let lastFocus=null;

  function activePage(){return (location.hash.slice(1).split('-')[0]||'overview');}
  function open(){
    lastFocus=document.activeElement;
    window.dispatchEvent(new Event('report:open-ai'));
    document.body.classList.add('ai-drawer-open');
    window.dispatchEvent(new Event('recording:collapse-for-ai'));
    trigger.setAttribute('aria-expanded','true');
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden','false');
    window.setTimeout(()=>input.focus(),260);
  }
  function close(){
    document.body.classList.remove('ai-drawer-open');
    trigger.setAttribute('aria-expanded','false');
    drawer.setAttribute('aria-hidden','true');
    drawer.setAttribute('inert','');
    if(drawer.contains(document.activeElement)) (lastFocus instanceof HTMLElement?lastFocus:trigger).focus();
  }
  function answerFor(question){
    const page=pageNames[activePage()]||'当前页面';
    if(question.includes('实际')||question.includes('工作场景')) return `结合${page}，可以用“荷载—剪力—弯矩关系—支座反力—弯矩图绘制—叠加法”串联知识点。课堂已结合实训困境、北京高端住宅项目与行业结构分化讲述弯矩图知识，建议在叠加法环节请学生结合真实住宅项目说明绘图步骤与方法选用依据。`;
    if(question.includes('思政')) return `本课思政以校友成长故事创设奋斗教育情境，自然衔接专业知识，涉及社会观察、文化素养、学科历史与校友情谊（累计 3分55秒）。可延续这一路径：借工程制图职业要求与校友案例，让学生说明结构人应承担的职业责任与科学精神。`;
    if(question.includes('产教')) return `建议延续课堂已有的生产案例线索：结合北京高端住宅项目与行业结构分化，让学生分析住宅项目中的弯矩计算与结构设计需求，说明课堂方法（微分关系法、叠加法）在实际工程计算中的应用。课堂已推荐周末实地观察高端住宅项目样板间（高福里、悦隽、建发海燕、瑧云），可顺势布置观察任务。`;
    if(question.includes('学生')||question.includes('学习情况')) return `从报告看，课堂为讲授型（Rt ≈ 0.70、Ch ≈ 0.26），识别到 11 次学生回答、多为简短应答，未识别到小组协作；审辩思维累计 2分33秒（取矩位置设问、理论假定边界剖析、范式对比），独立表达事件未识别、协作能力未识别。建议在叠加法与分段法选择处请学生说明绘图思路，并配合 7 张弯矩图课后任务与匿名互评检验掌握情况。`;
    return `我已结合${page}和《计算力学基础》课程报告整理这个问题。建议先明确弯矩图绘制的知识、能力与素质目标，再结合荷载—剪力—弯矩关系、支座反力与叠加法等知识点，通过课后绘制 7 张弯矩图并匿名互评核验学生掌握情况。`;
  }
  function appendMessage(role,text,pending=false){
    const item=document.createElement('article');
    item.className=`ai-message ai-message-${role}${pending?' is-pending':''}`;
    item.innerHTML=role==='assistant'?`<span class="ai-message-avatar"><img src="assets/figma/ai-assistant/ai-avatar.png" alt=""></span><div><strong>AI 教评助手</strong><p></p></div>`:`<div><strong>我的问题</strong><p></p></div>`;
    item.querySelector('p').textContent=text;
    messages.append(item);
    messages.scrollTop=messages.scrollHeight;
    return item;
  }
  function ask(question){
    const text=question.trim();
    if(!text){toast('请输入问题后再发送');input.focus();return;}
    welcome.hidden=true;messages.hidden=false;
    appendMessage('user',text);
    const pending=appendMessage('assistant','正在结合当前报告分析…',true);
    input.value='';count.textContent='0/300';
    window.setTimeout(()=>{pending.classList.remove('is-pending');pending.querySelector('p').textContent=answerFor(text);messages.scrollTop=messages.scrollHeight;},420);
  }

  trigger.addEventListener('click',()=>document.body.classList.contains('ai-drawer-open')?close():open());
  document.querySelectorAll('[data-ai-close]').forEach(button=>button.addEventListener('click',close));
  drawer.querySelectorAll('[data-ai-prompt]').forEach(button=>button.addEventListener('click',()=>ask(button.dataset.aiPrompt||'')));
  input.addEventListener('input',()=>{count.textContent=`${input.value.length}/300`;});
  input.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();ask(input.value);}});
  form.addEventListener('submit',event=>{event.preventDefault();ask(input.value);});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.body.classList.contains('ai-drawer-open')) close();});
}
