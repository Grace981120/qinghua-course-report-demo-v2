import {recordingData,recordingTime} from './recording-data.js?v=asr-audit-20261231g';

const escapeHTML=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const timeSeconds=value=>typeof value==='number'?value:String(value).split(':').map(Number).reduce((total,part)=>total*60+part,0);
// 弹窗证据统一显示课堂原始转写，卡片正文仍使用总结语句。
const evidenceQuote=example=>{
  const target=timeSeconds(example?.time);
  const transcript=Array.isArray(recordingData.transcript)?recordingData.transcript:[];
  const row=transcript.reduce((best,current)=>!best||Math.abs(Number(current.time)-target)<Math.abs(Number(best.time)-target)?current:best,null);
  return row?.text||'';
};

/** The same video, timeline, tabs and evidence cards used by the teaching-goal drawer. */
export function initAnalysisEvidenceDrawer({id,title,groups,showTabs=true,renderTopic,scrollToCaseOnOpen=false}){
  // 仅展示有可核验课堂原话的证据，避免标题与空证据卡片混淆。
  // 保留报告卡片传入的原始序号，避免隐藏空分类后点击到错误的抽屉标签。
  groups=groups.map((group,originalIndex)=>({
    ...group,
    originalIndex,
    topics:group.topics.map((topic,originalIndex)=>({
      ...topic,
      originalIndex,
      examples:(topic.examples||[]).map((example,originalIndex)=>({...example,originalIndex}))
        .filter(example=>String(example?.text??example?.asr??'').trim()).filter(example=>evidenceQuote(example))
    })).filter(topic=>topic.examples.length)
  })).filter(group=>group.topics.length);
  const records=groups.flatMap((group,groupIndex)=>group.topics.flatMap((topic,topicIndex)=>topic.examples.map((example,exampleIndex)=>({
    ...example,time:timeSeconds(example.time),groupIndex,topicIndex,exampleIndex
  })))).sort((a,b)=>a.time-b.time);
  const byLocation=(groupIndex,topicIndex,exampleIndex)=>records.find(record=>record.groupIndex===groupIndex&&record.topicIndex===topicIndex&&record.exampleIndex===exampleIndex);
  const prefix=`${id}-evidence`;
  document.body.insertAdjacentHTML('beforeend',`<button class="goal-evidence-backdrop analysis-evidence-backdrop" data-analysis-backdrop="${id}" type="button" aria-label="关闭${escapeHTML(title)}详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer analysis-evidence-drawer" id="${prefix}-drawer" role="dialog" aria-modal="true" aria-labelledby="${prefix}-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="${prefix}-title">${escapeHTML(title)}</h2><button class="goal-evidence-close" type="button" aria-label="关闭${escapeHTML(title)}详情">×</button></header>
      <div class="goal-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="assets/recording-no-signal.png" aria-label="${escapeHTML(title)}课堂视频"></video>
        <div class="goal-evidence-feed-grid" hidden aria-hidden="true"><img src="assets/recording-no-signal.png" alt=""><img src="assets/recording-no-signal.png" alt=""><img src="assets/recording-no-signal.png" alt=""></div>
        <div class="goal-evidence-caption" hidden></div>
        <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input type="range" min="0" max="${recordingData.duration}" step="1" value="0" aria-label="${escapeHTML(title)}视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button class="goal-evidence-toggle" type="button" aria-label="播放视频" title="播放 / 暂停"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>00:00 / ${recordingTime(recordingData.duration)}</output></div><div class="goal-evidence-control-right"><div class="goal-evidence-speed"><button type="button" data-video-action="speed" aria-label="播放倍速" aria-haspopup="menu" aria-expanded="false">倍速</button><div class="goal-evidence-speed-menu" role="menu" aria-label="播放倍速" hidden>${[['0.5','0.5×'],['1','1×'],['1.25','1.25×'],['1.5','1.5×'],['2','2×']].map(([value,label])=>`<button type="button" role="menuitemradio" data-rate="${value}" aria-checked="${value==='1'}">${label}</button>`).join('')}</div></div><button type="button" class="goal-evidence-caption-toggle" data-video-action="captions" aria-label="开启字幕" aria-pressed="false" title="字幕">字幕</button><button type="button" class="goal-evidence-control-button" data-video-action="mute" aria-label="静音" aria-pressed="false" title="音量"><img src="assets/figma/recording-imgIc.svg" alt="" width="24" height="24"></button><button type="button" class="goal-evidence-control-button" data-video-action="layout" aria-label="切换为三路画面" aria-pressed="false" title="画面布局"><img src="assets/figma/recording-imgIc1.svg" alt="" width="24" height="24"></button><button type="button" class="goal-evidence-control-button" data-video-action="fullscreen" aria-label="全屏播放" title="全屏"><img src="assets/figma/recording-imgIc3.svg" alt="" width="24" height="24"></button></div></div></div>
      </div><div class="goal-evidence-timeline"><div class="goal-evidence-ticks">${Array.from({length:7},(_,i)=>{const t=recordingData.duration*i/6;return `<span>${recordingTime(t)}</span>`}).join('')}</div><div class="goal-evidence-track"><span class="goal-evidence-playhead" aria-hidden="true"></span><div class="goal-evidence-markers" aria-label="${escapeHTML(title)}证据时间点">${records.map(record=>`<button type="button" class="goal-evidence-marker" data-evidence-time="${record.time}" data-group="${record.groupIndex}" data-topic="${record.topicIndex}" data-example="${record.exampleIndex}" style="left:${(record.time/recordingData.duration*100).toFixed(2)}%" aria-label="定位到 ${recordingTime(record.time)}，${escapeHTML(groups[record.groupIndex].topics[record.topicIndex].title)}" title="${recordingTime(record.time)}"></button>`).join('')}</div></div></div></div>
      ${showTabs?`<div class="goal-evidence-tabs" role="tablist" aria-label="${escapeHTML(title)}分类">${groups.map((group,index)=>`<button type="button" role="tab" id="${prefix}-tab-${index}" data-analysis-tab="${index}" aria-controls="${prefix}-section-${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${escapeHTML(group.label)}</button>`).join('')}</div>`:''}
      <div class="goal-evidence-content">${groups.map((group,groupIndex)=>`<section class="goal-evidence-section" id="${prefix}-section-${groupIndex}" ${showTabs?`role="tabpanel" aria-labelledby="${prefix}-tab-${groupIndex}"`:''} ${groupIndex?'hidden':''}>${group.topics.map((topic,topicIndex)=>`<div class="analysis-evidence-topic" data-analysis-topic="${groupIndex}-${topicIndex}">${topic.kicker?`<span class="analysis-evidence-kicker">${escapeHTML(topic.kicker)}</span>`:''}<h3>${escapeHTML(topic.title)}${topic.tag?`<span class="analysis-evidence-topic-tag" data-category="${escapeHTML(topic.tag)}">${escapeHTML(topic.tag)}</span>`:''}</h3>${renderTopic?.(topic,groupIndex,topicIndex)??`<div class="goal-evidence-list">${topic.examples.map((example,exampleIndex)=>`<button type="button" class="goal-evidence-item" data-evidence-time="${timeSeconds(example.time)}" data-group="${groupIndex}" data-topic="${topicIndex}" data-example="${exampleIndex}" aria-label="播放 ${recordingTime(timeSeconds(example.time))} 的${escapeHTML(topic.title)}课堂证据"><span class="goal-evidence-item-meta"><span class="goal-evidence-play" aria-hidden="true">▶</span><time>${recordingTime(timeSeconds(example.time))}</time></span><span class="goal-evidence-quote">${escapeHTML(evidenceQuote(example))}</span></button>`).join('')}</div>`}</div>`).join('')}</section>`).join('')}</div>
    </aside>`);

  const drawer=document.getElementById(`${prefix}-drawer`);
  const backdrop=document.querySelector(`[data-analysis-backdrop="${id}"]`);
  const video=drawer.querySelector('video');
  const content=drawer.querySelector('.goal-evidence-content');
  const seek=drawer.querySelector('input[type="range"]');
  const progress=drawer.querySelector('.goal-evidence-progress');
  const playhead=drawer.querySelector('.goal-evidence-playhead');
  const output=drawer.querySelector('output');
  const toggle=drawer.querySelector('.goal-evidence-toggle');
  const caption=drawer.querySelector('.goal-evidence-caption');
  const speedMenu=drawer.querySelector('.goal-evidence-speed-menu');
  const speedTrigger=drawer.querySelector('[data-video-action="speed"]');
  const feedGrid=drawer.querySelector('.goal-evidence-feed-grid');
  let lastFocus=null;

  function updatePlayer(){
    const time=Math.min(recordingData.duration,Math.max(0,video.currentTime||0));
    seek.value=String(Math.floor(time));
    seek.setAttribute('aria-valuetext',`${recordingTime(time)}，总时长 ${recordingTime(recordingData.duration)}`);
    progress.style.width=`${time/recordingData.duration*100}%`;
    playhead.style.left=`${time/recordingData.duration*100}%`;
    output.textContent=`${recordingTime(time)} / ${recordingTime(recordingData.duration)}`;
    toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');
    toggle.querySelector('img').hidden=!video.paused;
    toggle.querySelector('span').hidden=video.paused;
    caption.textContent=recordingData.transcript.findLast(row=>row.time<=time)?.text||'';
    const active=records.findLast(record=>record.time<=time);
    drawer.querySelectorAll('.goal-evidence-item,.goal-evidence-marker').forEach(element=>{
      const selected=Boolean(active&&Number(element.dataset.evidenceTime)===active.time&&Number(element.dataset.group)===active.groupIndex&&Number(element.dataset.topic)===active.topicIndex&&Number(element.dataset.example)===active.exampleIndex);
      element.classList.toggle('is-active',selected);
      if(selected)element.setAttribute('aria-current','true');else element.removeAttribute('aria-current');
    });
  }
  function jumpTo(time,play=false){
    const target=Math.min(recordingData.duration,Math.max(0,Number(time)||0));
    if(video.readyState===0)video.addEventListener('loadedmetadata',()=>{video.currentTime=target;updatePlayer();if(play)video.play().catch(()=>{});},{once:true});
    else{video.currentTime=target;updatePlayer();if(play)video.play().catch(()=>{});}
  }
  function selectTab(index,focus=false){
    if(!groups[index])return;
    drawer.querySelectorAll('[data-analysis-tab]').forEach((tab,tabIndex)=>{
      const selected=tabIndex===index;
      tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;
      drawer.querySelector(`#${prefix}-section-${tabIndex}`).hidden=!selected;
      if(selected&&focus)tab.focus();
    });
    content.scrollTop=0;
  }
  function scrollToTopic(groupIndex,topicIndex){
    const topic=drawer.querySelector(`[data-analysis-topic="${groupIndex}-${topicIndex}"]`);
    if(topic)content.scrollTop+=topic.getBoundingClientRect().top-content.getBoundingClientRect().top-16;
  }
  function open(groupIndex=0,topicIndex=0,exampleIndex=0){
    groupIndex=groups.findIndex((group,index)=>group.originalIndex===groupIndex||(group.originalIndex===undefined&&index===groupIndex));
    topicIndex=groups[groupIndex]?.topics.findIndex((topic,index)=>topic.originalIndex===topicIndex||(topic.originalIndex===undefined&&index===topicIndex))??-1;
    const topic=groups[groupIndex]?.topics[topicIndex];
    if(!topic)return;
    exampleIndex=topic.examples.findIndex((example,index)=>example.originalIndex===exampleIndex||(example.originalIndex===undefined&&index===exampleIndex));
    // 主题入口默认定位到第一条可用证据。
    if(exampleIndex<0)exampleIndex=0;
    const record=byLocation(groupIndex,topicIndex,exampleIndex);
    document.querySelector('.goal-evidence-drawer:not([hidden]) .goal-evidence-close')?.click();
    document.querySelector('.ai-drawer-open .ai-drawer-close')?.click();
    lastFocus=document.activeElement;
    drawer.hidden=false;backdrop.hidden=false;drawer.removeAttribute('inert');drawer.setAttribute('aria-hidden','false');
    document.body.classList.add('goal-evidence-open');
    video.pause();selectTab(groupIndex);jumpTo(record?.time??0);
    requestAnimationFrame(()=>{
      scrollToTopic(groupIndex,topicIndex);
      if(scrollToCaseOnOpen&&exampleIndex>0){
        const row=content.querySelector(`.goal-evidence-item[data-group="${groupIndex}"][data-topic="${topicIndex}"][data-example="${exampleIndex}"]`);
        const card=row?.closest('.practice-evidence-case');
        if(card)content.scrollTop+=card.getBoundingClientRect().top-content.getBoundingClientRect().top-16;
      }
      drawer.querySelector('.goal-evidence-close').focus();
    });
  }
  function close(){
    video.pause();drawer.hidden=true;backdrop.hidden=true;drawer.setAttribute('inert','');drawer.setAttribute('aria-hidden','true');
    document.body.classList.remove('goal-evidence-open');
    if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();
  }
  drawer.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(!button.closest('.goal-evidence-speed')){speedMenu.hidden=true;speedTrigger.setAttribute('aria-expanded','false');}
    if(button.classList.contains('goal-evidence-close'))return close();
    if(button.dataset.analysisTab!==undefined){const index=Number(button.dataset.analysisTab);selectTab(index);jumpTo(byLocation(index,0,0)?.time??0);return;}
    if(button.classList.contains('goal-evidence-toggle')){video.paused?video.play().catch(()=>{}):video.pause();return;}
    if(button.dataset.videoAction==='speed'){speedMenu.hidden=!speedMenu.hidden;button.setAttribute('aria-expanded',String(!speedMenu.hidden));return;}
    if(button.dataset.rate!==undefined){video.playbackRate=Number(button.dataset.rate);speedTrigger.textContent=button.dataset.rate==='1'?'倍速':button.textContent;speedMenu.querySelectorAll('[data-rate]').forEach(option=>option.setAttribute('aria-checked',String(option===button)));speedMenu.hidden=true;speedTrigger.setAttribute('aria-expanded','false');return;}
    if(button.dataset.videoAction==='captions'){const enabled=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(enabled));button.setAttribute('aria-label',enabled?'关闭字幕':'开启字幕');caption.hidden=!enabled;updatePlayer();return;}
    if(button.dataset.videoAction==='mute'){video.muted=!video.muted;button.setAttribute('aria-pressed',String(video.muted));button.setAttribute('aria-label',video.muted?'取消静音':'静音');return;}
    if(button.dataset.videoAction==='layout'){feedGrid.hidden=!feedGrid.hidden;button.setAttribute('aria-pressed',String(!feedGrid.hidden));button.setAttribute('aria-label',feedGrid.hidden?'切换为三路画面':'切换为教师画面');return;}
    if(button.dataset.videoAction==='fullscreen'){const player=drawer.querySelector('.goal-evidence-player');document.fullscreenElement?document.exitFullscreen?.()?.catch(()=>{}):player.requestFullscreen?.()?.catch(()=>{});return;}
    if(button.dataset.evidenceTime!==undefined){const groupIndex=Number(button.dataset.group),topicIndex=Number(button.dataset.topic);selectTab(groupIndex);scrollToTopic(groupIndex,topicIndex);jumpTo(button.dataset.evidenceTime,true);}
  });
  seek.addEventListener('input',()=>jumpTo(seek.value));
  for(const type of ['loadedmetadata','timeupdate','play','pause','seeked','ended'])video.addEventListener(type,updatePlayer);
  video.addEventListener('click',()=>video.paused?video.play().catch(()=>{}):video.pause());
  backdrop.addEventListener('click',close);
  drawer.addEventListener('keydown',event=>{
    if(event.target.matches('[data-analysis-tab]')&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
      event.preventDefault();const current=Number(event.target.dataset.analysisTab);
      const next=event.key==='Home'?0:event.key==='End'?groups.length-1:(current+(event.key==='ArrowRight'?1:-1)+groups.length)%groups.length;
      selectTab(next,true);jumpTo(byLocation(next,0,0)?.time??0);return;
    }
    if(event.key==='Escape'&&!speedMenu.hidden){event.preventDefault();speedMenu.hidden=true;speedTrigger.setAttribute('aria-expanded','false');speedTrigger.focus();return;}
    if(event.key==='Escape'){event.preventDefault();close();return;}
    if(event.key==='Tab'){
      const focusable=[...drawer.querySelectorAll('button:not([disabled]):not([tabindex="-1"]),input:not([disabled])')].filter(element=>element.getClientRects().length);
      if(event.shiftKey&&document.activeElement===focusable[0]){event.preventDefault();focusable.at(-1).focus();}
      else if(!event.shiftKey&&document.activeElement===focusable.at(-1)){event.preventDefault();focusable[0].focus();}
    }
  });
  return open;
}
