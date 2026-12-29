// Word-frequency metrics still locate their evidence in the unedited speech.
export function applyAsrCorrections(rows, corrections) {
  if (rows.length !== corrections.length) throw new Error('优化转写与课堂发言数量不符');
  rows.forEach((row, index) => {
    const {id, time, role, after} = corrections[index];
    const speaker = row.speaker === '教师' ? '老师' : row.speaker;
    if (id !== index + 1 || time !== row.time || role !== speaker || !after.trim()) {
      throw new Error('转写与原始发言不匹配，句号 ' + (index + 1));
    }
    row.originalText = row.text;
    row.text = after;
  });
}

// Keep evidence tied to the recording in this report. Never use a summary as a quotation.
export function installVerifiedAsr(recordingData,recordingTime) {
  const rows=(recordingData.transcript||[]).filter(r=>Number.isFinite(Number(r.time))&&typeof r.text==='string'&&r.text.trim());
  const byTime=new Map();
  for(const row of rows){
    const list=byTime.get(Number(row.time))||[];
    list.push(row);byTime.set(Number(row.time),list);
  }
  const canonical=s=>String(s||'').replace(/\s+/g,'').trim();
  const unresolved=/待核[查验实]|未识别到.*(?:原话|转写|证据)|暂无.*(?:原话|转写|证据)|缺少.*(?:原话|转写)|无法.*(?:原话|转写)/;
  const quoteSelector='.goal-evidence-quote';
  const drawerSelector='.goal-evidence-drawer,.content-evidence-drawer,.method-language-evidence-drawer';
  const processed=new WeakSet();
  let lastTrigger=null;
  document.addEventListener('click',e=>{
    if(!e.target.closest(drawerSelector))lastTrigger=e.target.closest('button');
  },true);
  function verify(q){
    if(processed.has(q))return;
    processed.add(q);
    const b=q.closest('button');
    const key=['evidenceTime','seek','languageSeek'].find(k=>b?.dataset[k]!==undefined);
    const time=key?Number(b.dataset[key]):Number.NaN;
    const original=q.textContent.trim(),normalized=canonical(original);
    const candidates=byTime.get(time)||[];
    const matches=r=>canonical(r.text)===normalized || canonical(r.originalText)===normalized;
    // Prefer the exact quote at a shared timestamp; otherwise verify a nearby matching ASR.
    let row=candidates.find(matches);
    if(!row&&normalized.length>=6&&!unresolved.test(original)&&Number.isFinite(time)){
      row=rows.filter(r=>Math.abs(Number(r.time)-time)<=30&&matches(r))
        .sort((a,b)=>Math.abs(a.time-time)-Math.abs(b.time-time))[0];
    }
    if(!row&&normalized.length>=6&&!unresolved.test(original)&&Number.isFinite(time)){
      // Some annotations identify a segment within a longer ASR utterance. Accept only a matching substring.
      row=rows.filter(r=>Math.abs(Number(r.time)-time)<=30&&
        (canonical(r.originalText).includes(normalized)||canonical(r.text).includes(normalized)))
        .sort((a,b)=>Math.abs(a.time-time)-Math.abs(b.time-time))[0];
    }
    if(!row&&candidates.length&&!unresolved.test(original)&&original.length>=6)row=candidates[0];
    if(!row){
      (b||q).style.display='none';return;
    }
    if(row.text!==original)q.textContent=row.text;
    if(key&&Number(row.time)!==time){
      b.dataset[key]=String(row.time);
      const clock=b.querySelector('time');if(clock)clock.textContent=recordingTime(row.time);
      b.setAttribute('aria-label','播放 '+recordingTime(row.time)+' 的课堂原话');
    }
    q.dataset.verifiedAsr='true';
  }
  const hasQuote=el=>!!el.querySelector('[data-verified-asr="true"]');
  function audit(drawer){
    drawer.querySelectorAll(quoteSelector).forEach(verify);
    drawer.querySelectorAll('.goal-evidence-empty').forEach(el=>{el.style.display='none';});
    drawer.querySelectorAll('.analysis-evidence-topic,.practice-evidence-case').forEach(topic=>{if(!hasQuote(topic))topic.style.display='none';else topic.style.removeProperty('display');});
    drawer.querySelectorAll('.goal-evidence-section,.method-language-evidence-term').forEach(section=>{
      if(!section.querySelector(quoteSelector)&&!section.querySelector('.goal-evidence-empty'))return;
      const tab=section.id?drawer.querySelector('[aria-controls="'+section.id+'"]'):null;
      if(!hasQuote(section)){
        section.style.display='none';
        if(tab){tab.style.display='none';tab.disabled=true;}
      }
    });
    if(drawer.hidden)return;
    const content=drawer.querySelector('.goal-evidence-content,.method-language-evidence-content');
    if(!content||content.hidden)return; // Non-ASR chart-only drawers are unaffected.
    const visible=[...content.querySelectorAll('[data-verified-asr="true"]')].some(q=>q.getClientRects().length&&q.closest('button')?.style.display!=='none');
    if(!visible){
      // Close entries without actual quotations. Do not display an empty evidence panel.
      drawer.querySelector('.goal-evidence-close,.method-language-evidence-close')?.click();
      if(lastTrigger&&lastTrigger.isConnected)lastTrigger.setAttribute('aria-disabled','true');
    }
  }
  let queued=false;
  const run=()=>{queued=false;document.querySelectorAll(drawerSelector).forEach(audit);};
  const schedule=()=>{if(!queued){queued=true;queueMicrotask(run);}};
  new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
  document.addEventListener('click',e=>{
    const button=e.target.closest('button[aria-disabled="true"]');
    if(button){e.preventDefault();e.stopImmediatePropagation();}
  },true);
  schedule();
}

// Legacy demo dialogs also contain quotations outside the evidence drawers.
export function verifiedDialogMarkup(title,body,eyebrow,recordingData,recordingTime){
  if(!(/课堂证据|课堂原话|课堂转写/.test(title)||/<h3>课堂(?:记录|转写|原话)<\/h3>/.test(body)||eyebrow?.includes('知识性错误')))return body;
  const template=document.createElement('template');template.innerHTML=body;
  const rows=recordingData.transcript||[];
  const seconds=text=>text.trim().split(':').map(Number).reduce((t,n)=>t*60+n,0);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const source=[...template.content.querySelectorAll('time')].map(el=>seconds(el.textContent)).filter(Number.isFinite);
  const matching=source.flatMap(time=>rows.filter(row=>Number(row.time)===time&&row.text?.trim())).filter((r,i,a)=>a.findIndex(x=>x.time===r.time&&x.text===r.text)===i);
  if(!matching.length)return null;
  return '<h3>课堂转写</h3><div class="content-depth-asr-list">'+matching.map(row=>'<article><time>'+esc(recordingTime(row.time))+'</time><p>'+esc(row.text)+'</p></article>').join('')+'</div>';
}
