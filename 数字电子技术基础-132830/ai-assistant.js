import {courseData} from './course-data.js?v=dz132830-20261225-r11';

const pageNames={recording:'课程实录',overview:'报告总览',attitude:'教学态度',content:'教学内容',method:'教学方法',literacy:'教学素养',effect:'教学效果'};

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
    if(question.includes('实际')||question.includes('工作场景')) return `结合${page}，本课理论联系实际共 6 处：宿舍 USB 扩展坞的接口电气隔离、芯片散热产业演进、OD 门接口电平协作、USB-C 传输门、汽车传感器共享总线与消防烟感总线等。建议继续用学生身边的接口扩展场景引入 OD 门与总线共享，请学生说明自己的设备里哪些模块用了类似技术。`;
    if(question.includes('思政')) return `本课识别到 4 处课程思政，涉及工程规范、团队协作、工程严谨与科学思维：与非门连线规范的零容忍要求、模块接口电平未协商的协作案例、上拉电阻取值留余量的工程作风提醒、模块化复用的科学思维引导。与专业知识结合自然，但多为规范提醒，缺少情境化价值引领。建议在其后安排接口电平协商任务，要求各组写明统一标准的责任分工，以书面作业与课堂发言记录核验其规范意识。`;
    if(question.includes('产教')) return `本课已有芯片散热产业案例：CPU 与 GPU 高集成度下的散热方式演进，从风冷受限到液冷、浸没式冷却，再到贵州山洞数据中心。建议把散热产业数据整理成课堂计算任务，让学生估算芯片功耗增长对数据中心制冷的影响，并补充国产液冷技术攻关中工程师坚守质量底线的案例。`;
    if(question.includes('学生')||question.includes('学习情况')) return `从报告看，课堂以教师讲授与连续追问为主：提问 16 处、学生回答 4 处，候答时间均集中在 3 秒以内，部分学生未获充分表达机会；审辩思维 5 分 32 秒、表达能力 1 分 46 秒、合作能力 2 分 36 秒。建议延长候答时间，多安排学生完整说明推理过程，并明确小组分工。`;
    return `我已结合${page}和《${courseData.title}》课程报告整理这个问题。本课以 CMOS 反相器互补结构与 OD 门、三态门总线应用为主线，建议围绕互补关系、噪声容限与总线共享机制核验学生理解，并结合书面作业核对内部结构。`;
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
