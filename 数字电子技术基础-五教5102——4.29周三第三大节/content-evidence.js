import {recordingData,recordingTime} from './recording-data.js?v=429r4-20261224';

const safe=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const seconds=time=>{const [minutes,rest]=time.split(':').map(Number);return minutes*60+rest;};

export function initContentEvidenceDrawer({depthBreadth,knowledgeErrors}) {
  const groups={
    depth:{title:'内容深度与广度',items:depthBreadth.map(point=>({...point,evidenceTimes:point.evidenceTimes.map(seconds),time:seconds(point.evidenceTimes[0])}))},
    error:{title:'知识性错误',items:knowledgeErrors.map(error=>({...error,time:seconds(error.time)}))}
  };
  document.body.insertAdjacentHTML('beforeend',`<button class="content-evidence-backdrop" type="button" aria-label="关闭教学内容证据" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer content-evidence-drawer" id="content-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="content-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="content-evidence-title"></h2><button class="goal-evidence-close" type="button" aria-label="关闭教学内容证据">×</button></header>
      <div class="goal-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="assets/recording-no-signal.png" aria-label="教学内容课堂视频"></video>
        <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input type="range" min="0" max="${recordingData.duration}" step="1" value="0" aria-label="教学内容视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button class="goal-evidence-toggle" type="button" aria-label="播放视频" title="播放 / 暂停"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>00:00 / ${recordingTime(recordingData.duration)}</output></div><div class="goal-evidence-control-right"><button class="goal-evidence-control-button content-evidence-mute" type="button" aria-label="静音" aria-pressed="false" title="音量"><img src="assets/figma/recording-imgIc.svg" alt="" width="24" height="24"></button><button class="goal-evidence-control-button content-evidence-fullscreen" type="button" aria-label="全屏播放" title="全屏"><img src="assets/figma/recording-imgIc3.svg" alt="" width="24" height="24"></button></div></div></div>
      </div><div class="goal-evidence-timeline"><div class="goal-evidence-ticks">${Array.from({length:7},(_,i)=>{const t=recordingData.duration*i/6;return `<span>${recordingTime(t)}</span>`}).join('')}</div><div class="goal-evidence-track"><span class="goal-evidence-playhead" aria-hidden="true"></span><div class="goal-evidence-markers" aria-label="教学内容证据时间点"></div></div></div></div>
      <div class="goal-evidence-content content-evidence-content"><section class="content-evidence-detail" aria-live="polite"></section></div>
    </aside>`);

  const drawer=document.querySelector('#content-evidence-drawer');
  const backdrop=document.querySelector('.content-evidence-backdrop');
  const video=drawer.querySelector('video');
  const seek=drawer.querySelector('input[type="range"]');
  const output=drawer.querySelector('output');
  const progress=drawer.querySelector('.goal-evidence-progress');
  const playhead=drawer.querySelector('.goal-evidence-playhead');
  const markers=drawer.querySelector('.goal-evidence-markers');
  const detail=drawer.querySelector('.content-evidence-detail');
  const content=drawer.querySelector('.content-evidence-content');
  const toggle=drawer.querySelector('.goal-evidence-toggle');
  let kind='depth',selected=0,logicalTime=0,lastFocus=null;

  function paintPlayer(){
    seek.value=String(Math.floor(logicalTime));
    seek.setAttribute('aria-valuetext',`${recordingTime(logicalTime)}，总时长 ${recordingTime(recordingData.duration)}`);
    output.textContent=`${recordingTime(logicalTime)} / ${recordingTime(recordingData.duration)}`;
    const position=logicalTime/recordingData.duration*100;
    progress.style.width=`${position}%`;
    playhead.style.left=`${position}%`;
    toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');
    toggle.querySelector('img').hidden=!video.paused;
    toggle.querySelector('span').hidden=video.paused;
  }
  function seekTo(time,play=false){
    logicalTime=Math.max(0,Math.min(recordingData.duration,Number(time)||0));
    if(Number.isFinite(video.duration)&&video.duration>0) video.currentTime=Math.min(video.duration-.01,logicalTime/recordingData.duration*video.duration);
    paintPlayer();
    if(play)video.play().catch(()=>{});
  }
  function renderMarkers(){
    const colors={记忆:'#8291a4',运用:'#1d70f2',发现:'#a044b2'};
    markers.innerHTML=groups[kind].items.map((item,index)=>`<button type="button" class="goal-evidence-marker content-evidence-marker${index===selected?' is-active':''}" data-point="${index}" style="left:${(item.time/recordingData.duration*100).toFixed(2)}%;--marker-color:${kind==='error'?'#ff7626':colors[item.depth]}" aria-label="${recordingTime(item.time)} ${safe(item.title)}" title="${recordingTime(item.time)} · ${safe(item.title)}"></button>`).join('');
  }
  function renderDetail(){
    if(kind==='depth'){
      detail.innerHTML=groups.depth.items.map((point,index)=>{
        const rows=point.evidenceTimes.map(time=>({time,row:recordingData.transcript.findLast(record=>record.time<=time)})).filter(entry=>entry.row);
        return `<section class="content-evidence-depth-item" data-depth-section="${index}" aria-labelledby="content-depth-title-${index}"><div class="content-evidence-depth-heading"><span class="content-evidence-sparkle" aria-hidden="true">✦</span><h3 id="content-depth-title-${index}">${safe(point.title)}</h3><span class="content-evidence-category is-${point.depth==='记忆'?'memory':point.depth==='运用'?'application':'discovery'}">${safe(point.depth)}</span></div><div class="content-evidence-quotes">${rows.map(({time,row})=>`<button type="button" class="content-evidence-quote" data-seek="${time}" aria-label="播放 ${recordingTime(time)} 的课堂原话"><span class="goal-evidence-item-meta"><span class="goal-evidence-play" aria-hidden="true">▶</span><time>${recordingTime(time)}</time></span><span class="goal-evidence-quote">${safe(row.text)}</span></button>`).join('')}</div></section>`;
      }).join('');
    }else{
      detail.innerHTML=groups.error.items.map((item,index)=>{
        const evidence=item.screenshot
          ?`<img class="content-evidence-slide-image" src="${safe(item.screenshot)}" alt="${safe(item.title)}的课件截图" loading="lazy">`
          :`<span class="goal-evidence-quote">${safe(recordingData.transcript.find(row=>row.time===item.time)?.text||item.original)}</span>`;
        return `<section class="content-evidence-error-item" data-error-section="${index}" aria-labelledby="content-error-title-${index}"><div class="content-evidence-depth-heading"><span class="content-evidence-sparkle" aria-hidden="true">✦</span><h3 id="content-error-title-${index}">${safe(item.title)}</h3><span class="content-evidence-category ${item.source==='PPT'?'is-ppt':'is-error'}">${safe(item.source)}</span></div><button type="button" class="content-evidence-quote${item.screenshot?' content-evidence-slide':''}" data-seek="${item.time}" aria-label="播放 ${recordingTime(item.time)} 的错误片段"><span class="goal-evidence-item-meta"><span class="goal-evidence-play" aria-hidden="true">▶</span><time>${recordingTime(item.time)}</time></span>${evidence}</button><div class="content-evidence-correction"><h4>修正建议</h4><p>${safe(item.correction)}</p></div></section>`;
      }).join('');
    }
    detail.dataset.kind=kind;
  }
  function updateSelection(){
    markers.querySelectorAll('[data-point]').forEach(marker=>marker.classList.toggle('is-active',Number(marker.dataset.point)===selected));
    detail.querySelectorAll('[data-depth-section]').forEach(section=>section.classList.toggle('is-active',Number(section.dataset.depthSection)===selected));
    detail.querySelectorAll('[data-error-section]').forEach(section=>section.classList.toggle('is-active',Number(section.dataset.errorSection)===selected));
  }
  function updateQuoteHighlight(){
    if(kind!=='depth')return;
    const section=detail.querySelector(`[data-depth-section="${selected}"]`);
    const quotes=[...(section?.querySelectorAll('[data-seek]')||[])];
    const active=quotes.filter(quote=>Number(quote.dataset.seek)<=logicalTime).at(-1)||quotes[0];
    detail.querySelectorAll('.content-evidence-quote').forEach(quote=>quote.classList.toggle('is-active',quote===active));
  }
  function scrollToSelected(){
    const section=detail.querySelector(kind==='depth'?`[data-depth-section="${selected}"]`:`[data-error-section="${selected}"]`);
    if(!section)return;
    content.scrollTop+=section.getBoundingClientRect().top-content.getBoundingClientRect().top-12;
  }
  function select(index,play=false){
    if(!groups[kind].items[index])return;
    selected=index;
    if(detail.dataset.kind!==kind)renderDetail();
    updateSelection();seekTo(groups[kind].items[index].time,play);updateQuoteHighlight();scrollToSelected();
  }
  function open(group,index){
    if(!groups[group]?.items[index])return;
    document.querySelector('.ai-drawer-open .ai-drawer-close')?.click();
    document.querySelector('.outline-panel-open [data-outline-close]')?.click();
    lastFocus=document.activeElement;kind=group;selected=index;
    drawer.querySelector('#content-evidence-title').textContent=groups[group].title;
    drawer.hidden=false;backdrop.hidden=false;drawer.inert=false;drawer.setAttribute('aria-hidden','false');document.body.classList.add('content-evidence-open');
    video.pause();detail.dataset.kind='';renderMarkers();select(index);drawer.querySelector('.goal-evidence-close').focus();
  }
  function close(){
    video.pause();drawer.hidden=true;backdrop.hidden=true;drawer.inert=true;drawer.setAttribute('aria-hidden','true');document.body.classList.remove('content-evidence-open');
    if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();
  }
  drawer.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.classList.contains('goal-evidence-close'))return close();
    if(button.classList.contains('goal-evidence-toggle'))return video.paused?video.play().catch(()=>{}):video.pause();
    if(button.classList.contains('content-evidence-mute')){video.muted=!video.muted;button.setAttribute('aria-pressed',String(video.muted));button.setAttribute('aria-label',video.muted?'取消静音':'静音');return;}
    if(button.classList.contains('content-evidence-fullscreen')){if(document.fullscreenElement)document.exitFullscreen?.();else drawer.querySelector('.goal-evidence-player').requestFullscreen?.();return;}
    if(button.dataset.point!==undefined)return select(Number(button.dataset.point),true);
    if(button.dataset.seek!==undefined){const section=button.closest('[data-depth-section],[data-error-section]');selected=Number(section?.dataset.depthSection??section?.dataset.errorSection??selected);updateSelection();seekTo(Number(button.dataset.seek),true);updateQuoteHighlight();return;}
  });
  seek.addEventListener('input',()=>{const target=Number(seek.value);const items=groups[kind].items;selected=items.reduce((best,item,index)=>Math.abs(item.time-target)<Math.abs(items[best].time-target)?index:best,0);updateSelection();seekTo(target);updateQuoteHighlight();scrollToSelected();});
  video.addEventListener('loadedmetadata',()=>seekTo(logicalTime));
  video.addEventListener('timeupdate',()=>{if(video.duration>0&&!video.paused){logicalTime=video.currentTime/video.duration*recordingData.duration;paintPlayer();}});
  for(const name of ['play','pause','ended'])video.addEventListener(name,paintPlayer);
  backdrop.addEventListener('click',close);
  drawer.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();close();return;}
    if(event.key!=='Tab')return;
    const focusable=[...drawer.querySelectorAll('button:not([disabled]),input:not([disabled])')];
    const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  return open;
}
