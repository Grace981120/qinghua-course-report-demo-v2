import {recordingData} from './recording-data.js';
import {formatTime} from './attitude-data.js?v=rules761-20261224e';
import {EVIDENCE_ASR_FALLBACK} from './evidence-part.js?v=wording-compliance-20261224b';

const safe=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rates=[['0.5','0.5×'],['1','1×'],['1.25','1.25×'],['1.5','1.5×'],['2','2×']];

export function initManagementEvidenceDrawer({events,types,duration}) {
  document.body.insertAdjacentHTML('beforeend',`<button class="management-evidence-backdrop" type="button" aria-label="关闭课堂管理详情" tabindex="-1" hidden></button>
    <aside class="goal-evidence-drawer management-evidence-drawer" id="management-evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="management-evidence-title" aria-hidden="true" tabindex="-1" inert hidden>
      <header class="goal-evidence-header"><h2 id="management-evidence-title">课堂管理</h2><button class="goal-evidence-close" type="button" aria-label="关闭课堂管理详情">×</button></header>
      <div class="goal-evidence-media"><div class="goal-evidence-player"><video class="goal-evidence-video" playsinline preload="metadata" poster="assets/recording-no-signal.png" aria-label="课堂管理视频"></video>
        <div class="goal-evidence-feed-grid" hidden aria-hidden="true"><img src="assets/recording-no-signal.png" alt=""><img src="assets/recording-no-signal.png" alt=""><img src="assets/recording-no-signal.png" alt=""></div><div class="goal-evidence-caption" hidden></div>
        <div class="goal-evidence-controls"><div class="goal-evidence-scrub"><span class="goal-evidence-progress" aria-hidden="true"></span><input type="range" min="0" max="${duration}" step="1" value="0" aria-label="课堂管理视频播放进度"></div><div class="goal-evidence-control-row"><div class="goal-evidence-control-left"><button type="button" class="goal-evidence-toggle" aria-label="播放视频" title="播放 / 暂停"><img src="assets/figma/recording-img4.svg" alt="" width="24" height="24"><span class="goal-evidence-pause-icon" aria-hidden="true" hidden></span></button><output>00:00 / ${formatTime(duration)}</output></div><div class="goal-evidence-control-right"><div class="goal-evidence-speed"><button type="button" data-video-action="speed" aria-label="播放倍速" aria-haspopup="menu" aria-expanded="false">倍速</button><div class="goal-evidence-speed-menu" role="menu" aria-label="播放倍速" hidden>${rates.map(([value,label])=>`<button type="button" role="menuitemradio" data-rate="${value}" aria-checked="${value==='1'}">${label}</button>`).join('')}</div></div><button type="button" class="goal-evidence-caption-toggle" data-video-action="captions" aria-label="开启字幕" aria-pressed="false" title="字幕">字幕</button><button type="button" class="goal-evidence-control-button" data-video-action="mute" aria-label="静音" aria-pressed="false" title="音量"><img src="assets/figma/recording-imgIc.svg" alt="" width="24" height="24"></button><button type="button" class="goal-evidence-control-button" data-video-action="layout" aria-label="切换为三路画面" aria-pressed="false" title="画面布局"><img src="assets/figma/recording-imgIc1.svg" alt="" width="24" height="24"></button><button type="button" class="goal-evidence-control-button" data-video-action="fullscreen" aria-label="全屏播放" title="全屏"><img src="assets/figma/recording-imgIc3.svg" alt="" width="24" height="24"></button></div></div></div>
      </div><div class="goal-evidence-timeline"><div class="goal-evidence-ticks">${Array.from({length:7},(_,i)=>{const t=i*duration/6;return `<span style="left:${(t/duration*100).toFixed(2)}%">${formatTime(t)}</span>`;}).join('')}</div><div class="goal-evidence-track"><span class="goal-evidence-playhead" aria-hidden="true"></span><div class="goal-evidence-markers" aria-label="课堂管理事件时间点">${events.map((event,index)=>`<button type="button" class="goal-evidence-marker management-evidence-marker" data-event="${index}" style="left:${(event.time/duration*100).toFixed(2)}%;--event-color:${types[event.type].color}" aria-label="${formatTime(event.time)} ${safe(types[event.type].name)}：${safe(recordingData.transcript.find(row=>Math.abs(row.time-event.time)<=1&&row.originalText.trim()===event.text.trim())?.text||event.text)}" title="${formatTime(event.time)} · ${safe(types[event.type].name)}"></button>`).join('')}</div></div></div>
      </div><div class="goal-evidence-tabs management-evidence-tabs" role="tablist" aria-label="课堂管理事件类型">${['全部',...types.map(type=>type.name)].map((name,index)=>`<button type="button" role="tab" id="management-evidence-tab-${index}" data-management-tab="${index}" aria-controls="management-evidence-panel" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${safe(name)}</button>`).join('')}</div><div class="goal-evidence-content management-evidence-content"><section class="goal-evidence-section" id="management-evidence-panel" role="tabpanel" aria-labelledby="management-evidence-tab-0"><div class="goal-evidence-list management-evidence-list"></div></section></div>
    </aside>`);

  const drawer=document.querySelector('#management-evidence-drawer');
  const backdrop=document.querySelector('.management-evidence-backdrop');
  const video=drawer.querySelector('video');
  const toggle=drawer.querySelector('.goal-evidence-toggle');
  const seek=drawer.querySelector('input[type="range"]');
  const output=drawer.querySelector('output');
  const progress=drawer.querySelector('.goal-evidence-progress');
  const playhead=drawer.querySelector('.goal-evidence-playhead');
  const list=drawer.querySelector('.management-evidence-list');
  const content=drawer.querySelector('.management-evidence-content');
  const caption=drawer.querySelector('.goal-evidence-caption');
  const grid=drawer.querySelector('.goal-evidence-feed-grid');
  const speedMenu=drawer.querySelector('.goal-evidence-speed-menu');
  const speedTrigger=drawer.querySelector('[data-video-action="speed"]');
  let lastFocus=null;

  function update() {
    if(video.currentTime>duration){video.pause();video.currentTime=duration;}
    const time=Math.min(duration,Math.max(0,video.currentTime||0));
    seek.value=String(Math.floor(time));seek.setAttribute('aria-valuetext',`${formatTime(time)}，总时长 ${formatTime(duration)}`);
    output.textContent=`${formatTime(time)} / ${formatTime(duration)}`;
    progress.style.width=`${time/duration*100}%`;playhead.style.left=`${time/duration*100}%`;
    toggle.setAttribute('aria-label',video.paused?'播放视频':'暂停视频');toggle.querySelector('img').hidden=!video.paused;toggle.querySelector('span').hidden=video.paused;
    const active=events.findLast(event=>event.time<=time);
    caption.textContent=recordingData.transcript.findLast(row=>row.time<=time)?.text||'';
    drawer.querySelectorAll('.management-evidence-marker').forEach(marker=>marker.classList.toggle('is-active',Boolean(active&&Number(marker.dataset.event)===events.indexOf(active))));
    list.querySelectorAll('[data-event]').forEach(item=>{
      const selected=Boolean(active&&Number(item.dataset.event)===events.indexOf(active));
      item.classList.toggle('is-active',selected);if(selected)item.setAttribute('aria-current','true');else item.removeAttribute('aria-current');
    });
  }
  function seekTo(seconds,play=false) {
    const target=Math.max(0,Math.min(duration,Number(seconds)||0));
    if(video.readyState===0)video.addEventListener('loadedmetadata',()=>{video.currentTime=target;update();if(play)video.play().catch(()=>{});},{once:true});
    else {video.currentTime=target;update();if(play)video.play().catch(()=>{});}
  }
  function selectType(index,focus=false) {
    if(index<-1||index>=types.length)return;
    const tabs=[...drawer.querySelectorAll('[data-management-tab]')];
    tabs.forEach((tab,i)=>{const selected=i===index+1;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;});
    drawer.querySelector('#management-evidence-panel').setAttribute('aria-labelledby',tabs[index+1].id);
    const visible=events.map((event,eventIndex)=>({event,eventIndex})).filter(({event})=>index===-1||event.type===index);
    list.innerHTML=visible.length?visible.map(({event,eventIndex})=>`<button type="button" class="goal-evidence-item management-evidence-item" data-event="${eventIndex}" aria-label="播放 ${formatTime(event.time)} 的${safe(types[event.type].name)}事件"><span class="goal-evidence-item-meta"><span class="goal-evidence-play" aria-hidden="true">▶</span><time>${formatTime(event.time)}</time><span class="management-evidence-type" style="--event-color:${types[event.type].color}">${safe(types[event.type].name)}</span></span><span class="goal-evidence-quote">${safe(event.text&&event.text.trim()?event.text:EVIDENCE_ASR_FALLBACK)}</span></button>`).join(''):'<p class="goal-evidence-empty">本课堂未识别到对应的课堂管理事件。</p>';
    content.scrollTop=0;update();
    if(focus)tabs[index+1].focus();
  }
  function open(typeIndex=0,eventIndex) {
    if(!types[typeIndex])return;
    if(document.body.classList.contains('ai-drawer-open'))document.querySelector('.ai-drawer-close')?.click();
    lastFocus=document.activeElement;
    drawer.hidden=false;backdrop.hidden=false;drawer.removeAttribute('inert');drawer.setAttribute('aria-hidden','false');document.body.classList.add('management-evidence-open');
    selectType(-1);
    seekTo(eventIndex===undefined?0:events[eventIndex].time);
    drawer.querySelector('.goal-evidence-close').focus();
  }
  function close(){video.pause();drawer.hidden=true;backdrop.hidden=true;drawer.setAttribute('inert','');drawer.setAttribute('aria-hidden','true');document.body.classList.remove('management-evidence-open');if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus();}
  drawer.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(!button.closest('.goal-evidence-speed')){speedMenu.hidden=true;speedTrigger.setAttribute('aria-expanded','false');}
    if(button.classList.contains('goal-evidence-close')){close();return;}
    if(button.dataset.managementTab!==undefined){selectType(Number(button.dataset.managementTab)-1);return;}
    if(button.classList.contains('goal-evidence-toggle')){if(video.paused)video.play().catch(()=>{});else video.pause();return;}
    if(button.dataset.videoAction==='speed'){speedMenu.hidden=!speedMenu.hidden;button.setAttribute('aria-expanded',String(!speedMenu.hidden));return;}
    if(button.dataset.rate!==undefined){video.playbackRate=Number(button.dataset.rate);speedTrigger.textContent=button.dataset.rate==='1'?'倍速':button.textContent;speedMenu.querySelectorAll('[data-rate]').forEach(option=>option.setAttribute('aria-checked',String(option===button)));speedMenu.hidden=true;speedTrigger.setAttribute('aria-expanded','false');speedTrigger.focus();return;}
    if(button.dataset.videoAction==='captions'){const enabled=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(enabled));button.setAttribute('aria-label',enabled?'关闭字幕':'开启字幕');caption.hidden=!enabled;update();return;}
    if(button.dataset.videoAction==='mute'){video.muted=!video.muted;button.setAttribute('aria-pressed',String(video.muted));button.setAttribute('aria-label',video.muted?'取消静音':'静音');return;}
    if(button.dataset.videoAction==='layout'){grid.hidden=!grid.hidden;button.setAttribute('aria-pressed',String(!grid.hidden));button.setAttribute('aria-label',grid.hidden?'切换为三路画面':'切换为教师画面');return;}
    if(button.dataset.videoAction==='fullscreen'){const player=drawer.querySelector('.goal-evidence-player');if(document.fullscreenElement)document.exitFullscreen?.()?.catch(()=>{});else player.requestFullscreen?.()?.catch(()=>{});return;}
    if(button.dataset.event!==undefined){const selected=events[Number(button.dataset.event)];seekTo(selected.time,true);}
  });
  seek.addEventListener('input',()=>seekTo(seek.value));
  video.addEventListener('click',()=>{if(video.paused)video.play().catch(()=>{});else video.pause();});
  for(const type of ['loadedmetadata','timeupdate','play','pause','seeked','ended'])video.addEventListener(type,update);

  drawer.addEventListener('keydown',event=>{
    const tab=event.target.closest?.('[data-management-tab]');
    if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const current=Number(tab.dataset.managementTab),count=types.length+1,next=event.key==='Home'?0:event.key==='End'?count-1:(current+(event.key==='ArrowRight'?1:-1)+count)%count;selectType(next-1,true);return;}
    if(event.key==='Escape'&&!speedMenu.hidden){event.preventDefault();speedMenu.hidden=true;speedTrigger.setAttribute('aria-expanded','false');speedTrigger.focus();return;}
    if(event.key==='Escape'){event.preventDefault();close();return;}
    if(event.key==='Tab'){const focusable=[...drawer.querySelectorAll('button:not([disabled]):not([tabindex="-1"]),input:not([disabled])')].filter(el=>!el.closest('[hidden]'));const first=focusable[0],last=focusable[focusable.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}
  });
  return open;
}
