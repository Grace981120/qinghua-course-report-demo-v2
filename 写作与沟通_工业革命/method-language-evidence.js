import {recordingData,recordingTime} from './recording-data.js?writing-r16-20261225';

const safe=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
// 真语气词过滤口径（2026-12-25 词频审核，与词频计数一致，循数电3.18/计算力学3.16范式）：
// 呢含小句中话题停顿全部保留；吧剔除「对吧」「是吧」确认式（归入口头禅）；嘛剔除「干嘛」成分用字；呀剔除「哎呀」叹词成分；
// 句首或标点后仅保留「哦」「啦」应答式，其余单字语气词须为小句尾用法；哈剔除句首叹词与语句杂糅片段。
const PARTICLE_WORDS=new Set(['哈','呢','吧','呀','哦','嘛','啦','吗']);
const PARTICLE_NEXT_RE=/[呢吧哈嘛呀哦啦吗]/;
const PARTICLE_PUNCT_RE=/[，。？！、；：,.?!;:…—]/;
const PARTICLE_EXCLUDE_PREV={吧:['对','是'],嘛:['干'],呀:['哎']};
function particleHit(text,word,index){
  if(word==='呢')return true;
  const next=text[index+1]||'',prev=text[index-1]||'';
  const clauseFinal=index===text.length-1||PARTICLE_PUNCT_RE.test(next)||PARTICLE_NEXT_RE.test(next);
  if(!clauseFinal)return false;
  if((PARTICLE_EXCLUDE_PREV[word]||[]).includes(prev))return false;
  if(!prev||PARTICLE_PUNCT_RE.test(prev))return word==='哦'||word==='啦';
  return true;
}
function highlightWord(text,word){
  const content=String(text);
  let html='',start=0,index=content.indexOf(word);
  while(index!==-1){
    const hit=word.length===1&&PARTICLE_WORDS.has(word)?particleHit(content,word,index):true;
    html+=safe(content.slice(start,index))+(hit?`<mark class="method-language-hit">${safe(word)}</mark>`:'');
    start=index+word.length;
    index=content.indexOf(word,start);
  }
  return html+safe(content.slice(start));
}
const examples={};
function wordEvidence(word){
  const matches=recordingData.transcript.filter(row=>row.originalText.includes(word));
  const filtered=word.length===1&&PARTICLE_WORDS.has(word)?matches.filter(row=>{
    const text=row.originalText;let index=text.indexOf(word);
    while(index!==-1){if(particleHit(text,word,index))return true;index=text.indexOf(word,index+1);}
    return false;
  }):matches;
  const extra=examples[word];
  const supplements=(Array.isArray(extra)?extra:[extra]).filter(Boolean);
  return (filtered.length?filtered.concat(supplements.filter(row=>!filtered.some(match=>match.time===row.time))):supplements).sort((a,b)=>a.time-b.time);
}
function renderWordPanel(group,groupIndex){
  return `<div class="method-language-evidence-panel" id="method-language-panel-${groupIndex}" role="tabpanel" aria-labelledby="method-language-tab-${groupIndex}" ${groupIndex?'hidden':''}>
    ${group.detail?`<p class="method-language-evidence-detail">${safe(group.detail)}</p>`:''}
    <div class="method-language-evidence-words" role="group" aria-label="${safe(group.name)}词项">${group.words.map((word,wordIndex)=>`<button type="button" data-language-word="${wordIndex}" aria-pressed="${wordIndex===0}"><span>${safe(word.text)}</span><strong>${word.count}<small>次</small></strong></button>`).join('')}</div>
    <div class="method-language-evidence-results">${group.words.map((word,wordIndex)=>`<div class="method-language-evidence-term" data-language-word-panel="${wordIndex}" ${wordIndex?'hidden':''}>${wordEvidence(word.text).map(example=>`<button type="button" class="content-evidence-quote" data-language-seek="${example.time}" aria-label="播放 ${recordingTime(example.time)} 的${safe(word.text)}课堂原话"><span class="goal-evidence-item-meta"><span class="goal-evidence-play" aria-hidden="true">▶</span><time>${recordingTime(example.time)}</time></span><span class="goal-evidence-quote">${highlightWord(example.text,word.text)}</span></button>`).join('')}</div>`).join('')}</div>
  </div>`;
}

export function initMethodLanguageEvidenceDrawer(language,chartMarkup){
  const groups=language.slice(2,5);
  const duration=recordingData.duration;
  document.body.insertAdjacentHTML('beforeend',`<button class="method-language-evidence-backdrop" type="button" aria-label="关闭语言表达详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer method-language-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="method-language-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="method-language-evidence-title">语言表达</h2><button class="goal-evidence-close" type="button" aria-label="关闭语言表达详情">×</button></header>
      <div class="goal-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="assets/recording-no-signal.png" aria-label="语言表达课堂视频"></video>
        <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input type="range" min="0" max="${duration}" step="1" value="0" aria-label="语言表达视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button class="goal-evidence-toggle" type="button" aria-label="播放视频" title="播放 / 暂停"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>00:00 / ${recordingTime(duration)}</output></div><div class="goal-evidence-control-right"><button class="goal-evidence-control-button" type="button" data-language-action="mute" aria-label="静音" aria-pressed="false" title="音量"><img src="assets/figma/recording-imgIc.svg" alt="" width="24" height="24"></button><button class="goal-evidence-control-button" type="button" data-language-action="fullscreen" aria-label="全屏播放" title="全屏"><img src="assets/figma/recording-imgIc3.svg" alt="" width="24" height="24"></button></div></div></div></div><div class="goal-evidence-timeline method-language-timeline" hidden><div class="goal-evidence-ticks">${Array.from({length:7},(_,i)=>{const t=recordingData.duration*i/6;return `<span>${recordingTime(t)}</span>`}).join('')}</div></div></div>
      <div class="goal-evidence-tabs method-language-evidence-tabs" role="tablist" aria-label="词语类型">${groups.map((group,index)=>`<button type="button" role="tab" id="method-language-tab-${index}" data-language-tab="${index}" aria-controls="method-language-panel-${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${safe(group.name)}</button>`).join('')}</div>
      <div class="goal-evidence-content method-language-evidence-content">${groups.map(renderWordPanel).join('')}</div>
      <div class="goal-evidence-content method-language-chart-content" hidden><div class="method-language-chart-stack">${chartMarkup}</div><div class="method-language-chart-switch" role="tablist" aria-label="图表类型"><button type="button" role="tab" id="method-language-chart-tab-speed" data-language-chart-tab="speed" aria-controls="method-language-chart-speed" aria-selected="true" tabindex="0">语速</button><button type="button" role="tab" id="method-language-chart-tab-volume" data-language-chart-tab="volume" aria-controls="method-language-chart-volume" aria-selected="false" tabindex="-1">音量</button></div></div>
    </aside>`);

  const drawer=document.querySelector('.method-language-evidence-drawer');
  const backdrop=document.querySelector('.method-language-evidence-backdrop');
  const video=drawer.querySelector('video');
  const seek=drawer.querySelector('input[type="range"]');
  const progress=drawer.querySelector('.goal-evidence-progress');
  const toggle=drawer.querySelector('.goal-evidence-toggle');
  let logicalTime=0,lastFocus=null;

  function paint(){
    const ratio=logicalTime/duration*100;
    seek.value=String(Math.floor(logicalTime));
    seek.setAttribute('aria-valuetext',`${recordingTime(Math.floor(logicalTime))}，总时长 ${recordingTime(duration)}`);
    progress.style.width=`${ratio}%`;
    drawer.querySelector('output').textContent=`${recordingTime(Math.floor(logicalTime))} / ${recordingTime(duration)}`;
    toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');
    toggle.querySelector('img').hidden=!video.paused;
    toggle.querySelector('span').hidden=video.paused;
  }
  function jump(time,play=false){
    logicalTime=Math.max(0,Math.min(duration,Number(time)||0));
    if(Number.isFinite(video.duration)&&video.duration>0)video.currentTime=Math.min(video.duration-.01,logicalTime/duration*video.duration);
    paint();if(play)video.play().catch(()=>{});
  }
  function selectTab(index,focus=false,wordIndex=0){
    if(!groups[index])return;
    drawer.querySelectorAll('[data-language-tab]').forEach((tab,tabIndex)=>{const active=tabIndex===index;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;if(active&&focus)tab.focus();});
    drawer.querySelectorAll('.method-language-evidence-panel').forEach((panel,panelIndex)=>{panel.hidden=panelIndex!==index;});
    selectWord(index,wordIndex);
  }
  function selectWord(groupIndex,wordIndex,focus=false){
    const panel=drawer.querySelector(`#method-language-panel-${groupIndex}`);
    if(!panel||!groups[groupIndex].words[wordIndex])return;
    panel.querySelectorAll('[data-language-word]').forEach((button,index)=>{const active=index===wordIndex;button.setAttribute('aria-pressed',String(active));if(active&&focus)button.focus();});
    panel.querySelectorAll('[data-language-word-panel]').forEach((results,index)=>{results.hidden=index!==wordIndex;});
    drawer.querySelectorAll('.content-evidence-quote.is-active').forEach(card=>card.classList.remove('is-active'));
    drawer.querySelector('.method-language-evidence-content').scrollTop=0;
  }
  function selectChart(kind,focus=false){
    if(kind!=='speed'&&kind!=='volume')return;
    drawer.querySelectorAll('[data-language-chart-tab]').forEach(tab=>{
      const active=tab.dataset.languageChartTab===kind;
      tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
      if(active&&focus)tab.focus();
    });
    drawer.querySelectorAll('[data-language-chart-kind]').forEach(chart=>{chart.hidden=chart.dataset.languageChartKind!==kind;});
  }
  function open(index=0,wordIndex=0){
    const charts=index==='charts';
    if(!charts&&!groups[index])return;
    document.querySelector('.ai-drawer-open .ai-drawer-close')?.click();
    document.querySelector('.outline-panel-open [data-outline-close]')?.click();
    lastFocus=document.activeElement;
    drawer.hidden=false;backdrop.hidden=false;drawer.inert=false;drawer.setAttribute('aria-hidden','false');document.body.classList.add('method-language-evidence-open');
    drawer.querySelector('#method-language-evidence-title').textContent=charts?'语速与音量':'语言表达';
    drawer.querySelector('.method-language-evidence-tabs').hidden=charts;
    drawer.querySelector('.method-language-evidence-content').hidden=charts;
    drawer.querySelector('.method-language-chart-content').hidden=!charts;
    drawer.querySelector('.method-language-timeline').hidden=!charts;
    video.pause();jump(0);
    if(charts){selectChart(wordIndex==='volume'?'volume':'speed');drawer.querySelector('.method-language-chart-content').scrollTop=0;}
    else selectTab(index,false,wordIndex);
    drawer.querySelector('.goal-evidence-close').focus();
  }
  function close(){
    video.pause();drawer.hidden=true;backdrop.hidden=true;drawer.inert=true;drawer.setAttribute('aria-hidden','true');document.body.classList.remove('method-language-evidence-open');
    if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();
  }
  drawer.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.classList.contains('goal-evidence-close'))return close();
    if(button.classList.contains('goal-evidence-toggle'))return video.paused?video.play().catch(()=>{}):video.pause();
    if(button.dataset.languageChartTab){selectChart(button.dataset.languageChartTab);return;}
    if(button.dataset.languageTab!==undefined){selectTab(Number(button.dataset.languageTab));return;}
    if(button.dataset.languageWord!==undefined){selectWord(Number(button.closest('.method-language-evidence-panel').id.split('-').at(-1)),Number(button.dataset.languageWord));return;}
    if(button.dataset.languageSeek!==undefined){drawer.querySelectorAll('.content-evidence-quote').forEach(card=>card.classList.toggle('is-active',card===button));jump(button.dataset.languageSeek,true);return;}
    if(button.dataset.languageAction==='mute'){video.muted=!video.muted;button.setAttribute('aria-pressed',String(video.muted));button.setAttribute('aria-label',video.muted?'取消静音':'静音');return;}
    if(button.dataset.languageAction==='fullscreen'){if(document.fullscreenElement)document.exitFullscreen?.();else drawer.querySelector('.goal-evidence-player').requestFullscreen?.();}
  });
  drawer.addEventListener('keydown',event=>{
    const chartTab=event.target.closest('[data-language-chart-tab]');
    if(chartTab&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
      event.preventDefault();selectChart(event.key==='Home'?'speed':event.key==='End'?'volume':chartTab.dataset.languageChartTab==='speed'?'volume':'speed',true);return;
    }
    const tab=event.target.closest('[data-language-tab]');
    if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
      event.preventDefault();const current=Number(tab.dataset.languageTab);
      selectTab(event.key==='Home'?0:event.key==='End'?groups.length-1:event.key==='ArrowRight'?(current+1)%groups.length:(current+groups.length-1)%groups.length,true);return;
    }
    if(event.key==='Escape'){event.preventDefault();close();return;}
    if(event.key!=='Tab')return;
    const focusable=[...drawer.querySelectorAll('button:not([disabled]):not([hidden]),input:not([disabled])')].filter(element=>element.getClientRects().length);
    const first=focusable[0],last=focusable.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  seek.addEventListener('input',()=>jump(seek.value));
  video.addEventListener('click',()=>video.paused?video.play().catch(()=>{}):video.pause());
  video.addEventListener('loadedmetadata',()=>jump(logicalTime));
  video.addEventListener('timeupdate',()=>{if(video.duration>0&&!video.paused){logicalTime=video.currentTime/video.duration*duration;paint();}});
  for(const type of ['play','pause','ended'])video.addEventListener(type,paint);
  backdrop.addEventListener('click',close);
  return open;
}
