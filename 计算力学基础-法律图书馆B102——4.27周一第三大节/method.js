import {questionClassifications, classificationChart} from '../question-classification.js';
import {interactionCharts} from '../interaction-charts.js';
import {emptyQuestionDonut} from '../question-legend.js';
import {speechSeries} from './speech-series.js';
import {methodData as data,methodColors,methodTime,methodDuration,rowDuration} from './method-data.js?v=method-axis-count-v2';
import {renderDimensionSummary} from './dimension-summary.js?v=dimension-title-24-20261211';
import {donutSegmentAttributes} from './attitude.js?v=copy-clean-20261225';
import {initAnalysisEvidenceDrawer} from './analysis-evidence.js?v=mmss-revert-20261225-evidence-index-v1';
import {initEvidenceListOverflow} from './evidence-list-overflow.js';
import {initMethodBehaviorEvidenceDrawer} from './method-behavior-evidence.js?v=copy-clean-20261225';
import {initMethodLanguageEvidenceDrawer} from './method-language-evidence.js?v=mmss-revert-20261225';
import {recordingData} from './recording-data.js?v=mmss-revert-20261225';
const asset=name=>`assets/figma/method-${name}.svg`;
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(name,w,h,cls='')=>`<img class="${cls}" src="${asset(name)}" width="${w}" height="${h}" alt="">`;
const note='<div class="dialog-note">数据与证据均来自本节课；未识别到数据的项会注明。</div>';
// 时间戳统一 hh:mm（不显示秒）：解析 mm:ss 或 hh:mm:ss 字符串后按 methodTime 输出
const timeSeconds=value=>String(value).split(':').map(Number).reduce((total,part)=>total*60+part,0);
const hhmm=value=>methodTime(timeSeconds(value));
function donut(key){
  const d=data.ratios[key];
  if (!d.values?.length || d.values.every(value => Number(value) === 0)) {
    return emptyQuestionDonut(key, d, methodColors);
  }
  let start=0;
  const slices=d.values.map((value,i)=>{if(!value)return '';const a=(start+value/2)/100*Math.PI*2-Math.PI/2;const x=110+Math.cos(a)*85,y=84+Math.sin(a)*78;const path=donutSegmentAttributes(start,value-.8,220,60,43);start+=value;return `<path ${path} fill="${methodColors[i]}" data-method-ratio="${key}" data-index="${i}" data-corner-radius="4" role="button" tabindex="0" aria-label="${d.title}：${d.labels[i]} ${value}%，查看详情"/><text x="${x.toFixed(2)}" y="${y.toFixed(2)}" dominant-baseline="middle" text-anchor="middle">${value}%</text>`;}).join('');
  return `<div class="method-donut"><svg width="220" height="180" viewBox="0 0 220 180" role="group" aria-label="${d.title}">${slices}</svg></div><div class="method-legend">${d.labels.map((label,i)=>`<button data-method-ratio="${key}" data-index="${i}" aria-label="${d.title}：${label} ${d.values[i]}%，查看详情"><i style="background:${methodColors[i]}"></i>${label}</button>`).join('')}</div>`;
}
function timeline(key,label){
  const rows=data[key],board=key==='board',gap=[45,10];
  return `<div class="method-timeline-scroll" tabindex="0" role="group" aria-label="${label}，窄屏可横向滚动"><div class="method-timeline ${board?'method-board-timeline':''}">${rows.map((r,i)=>`<div class="method-timeline-row" data-method-row="${key}-${i}">${board?'':`<span class="method-row-name">${r.name}</span>`}<div class="method-track">${[...r.segments].sort((x,y)=>x[0]-y[0]).map(([a,b],j)=>`<button style="left:${a/data.duration*100}%;width:${(b-a)/data.duration*100}%;--segment-color:${r.color}" data-method-segment="${key}" data-row="${i}" data-index="${j}" aria-label="${r.name} ${methodTime(a)}至${methodTime(b)}，查看片段" title="${r.name} · ${methodTime(a)}–${methodTime(b)}"></button>`).join('')}</div>${board?'':`<span class="method-row-duration">${methodDuration(rowDuration(r))}</span>`}</div>`).join('')}<div class="method-axis">${Array.from({length:7},(_,i)=>`<span>${methodTime(i*data.duration/6)}</span>`).join('')}</div></div></div>`;
}
function classroomTimeline(){
 let lastGroupLabel='';
 const behaviorRows=data.behavior.filter(row=>row.name!=='教师巡堂' && !/^学生行为(?:（S）)?$/.test(row.name));
 const rows=behaviorRows.map((row,index)=>{
  const groupLabel=row.group==='teacher'?'教师行为':'学生行为';
  const groupChanged=index===0||behaviorRows[index-1]?.group!==row.group;
  const groupHeading=groupChanged&&groupLabel!==lastGroupLabel?(lastGroupLabel=groupLabel,`<h3 class="method-classroom-group">${groupLabel}</h3>`):'';
  const group=groupHeading;
  const segments=row.segments.map(([start,end],segmentIndex)=>`<button type="button" style="left:${start/data.duration*100}%;width:${(end-start)/data.duration*100}%;--segment-color:${row.color}" data-method-segment="behavior" data-row="${index}" data-index="${segmentIndex}" aria-label="${esc(row.name)} ${methodTime(start)}至${methodTime(end)}，查看片段" title="${esc(row.name)} · ${methodTime(start)}–${methodTime(end)}"></button>`).join('');
  return `${group}<div class="method-timeline-row" data-method-row="behavior-${index}"><span class="method-row-name" title="${esc(row.description)}">${esc(row.name)}</span><div class="method-track">${segments}</div><span class="method-row-duration">${methodDuration(rowDuration(row))}</span></div>`;
 }).join('');
 const axis=Array.from({length:7},(_,index)=>`<span>${methodTime(index*data.duration/6)}</span>`).join('');
 return `<div class="method-timeline-scroll" tabindex="0" role="group" aria-label="教学行为时序图，窄屏可横向滚动"><div class="method-timeline method-classroom-timeline">${rows}<div class="method-axis">${axis}</div></div></div>`;
}
const questionTypes = questionClassifications(data.classifications);
function classification(mode='bloom'){
  return classificationChart(mode, questionTypes[mode], methodColors);
}
// 师生互动按原始记录每 30 秒采样，多段课堂按播放顺序合并。
const interactionActions = 'SSSTSSSSSSTTSTSSTSSSSTTTTTTTTTTTTTTTTSTTTTTTTTTSTTTTSTTTTTTTTSTTTTTTTTTTTSTTTSTTTTTSTSTTTTTTTTTSSSSSSSSTTSTSSTTTTTTTTTSTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTSTTSTTTTTTSTSTTTTTTSTTTTTSSS';
function interactionTimeline(){
  const it=data.interaction;
  if(!it||!it.rows||!it.rows.length)return '<div class="method-raw-unavailable">本课堂未识别到师生互动时序数据。</div>';
  const summary=`<div class="attitude-insight"><p>本课堂互动类型为${esc(it.type)}。下方为师生行为时序图，横轴为课堂时间，可横向滚动查看。</p></div>`;
  const rows=it.rows.map(r=>`<div class="method-timeline-row"><span class="method-row-name">${esc(r.name)}</span><div class="method-track">${r.segments.map(([a,b])=>`<button type="button" tabindex="-1" style="left:${a/data.duration*100}%;width:${Math.max((b-a)/data.duration*100,0.3)}%;--segment-color:${r.color};cursor:default" aria-label="${esc(r.name)} ${methodTime(a)}至${methodTime(b)}"></button>`).join('')}</div><span class="method-row-duration">${methodDuration(rowDuration(r))}</span></div>`).join('');
  const axis=Array.from({length:7},(_,i)=>`<span>${methodTime(i*data.duration/6)}</span>`).join('');
  return `${summary}<div class="method-timeline-scroll" tabindex="0" role="group" aria-label="师生互动行为时序图，窄屏可横向滚动"><div class="method-timeline">${rows}<div class="method-axis">${axis}</div></div></div>`;
}
const languagePlot = {left: 98, right: 578, top: 16, bottom: 140, width: 590, height: 174};

function languageChart(kind, drawer=false) {
  const speed = kind === 'speed';
  const title = speed ? '语速' : '音量';
  const unit = speed ? '字/分钟' : 'dB';
  const [low, high, max] = speed ? [120, 260, 400] : [60, 85, 100];
  const {left, right, top, bottom, width, height} = languagePlot;
  const duration = data.duration * 1000;
  const x = ms => (left + ms / duration * (right - left)).toFixed(3);
  const y = value => (bottom - value / max * (bottom - top)).toFixed(3);

  // Use the platform's timestamped samples on a linear numeric scale.
  // Each video part starts a new path; unsampled gaps are left blank.
  const path = speechSeries.map((part, index) => {
    const end = Math.min(duration, speechSeries[index + 1]?.offset ?? duration);
    let previousEnd = null;
    let previousTime = null;
    if (speed) {
      return part.speed.map(([start, finish, value]) => {
        const a = part.offset + start;
        const b = Math.min(part.offset + finish, end);
        if (b <= a) return '';
        const command = previousEnd === a ? 'V' + y(value) : 'M' + x(a) + ' ' + y(value);
        previousEnd = b;
        return command + ' H' + x(b);
      }).join(' ');
    }
    const points = part.volume.filter(([time]) => part.offset + time <= end);
    return points.map(([time, value]) => {
      const command = previousTime !== null && time - previousTime <= 30000 ? 'L' : 'M';
      previousTime = time;
      return command + x(part.offset + time) + ' ' + y(value);
    }).join(' ');
  }).join(' ');

  const ticks = [0, low, high, max].map(value => {
    const yy = Number(y(value));
    return `<line x1="${left}" x2="${right}" y1="${yy}" y2="${yy}" stroke="#e5e9ee" ${value ? 'stroke-dasharray="5 5"' : ''}/><text x="${left - 8}" y="${yy + 4}" text-anchor="end" class="method-language-axis-label">${value}</text>`;
  }).join('');
  const bands = speed ? ['偏慢', '适中', '偏快'] : ['偏小', '适中', '偏大'];
  const bandLabels = [low / 2, (low + high) / 2, (high + max) / 2].map((value, index) =>
    `<text x="0" y="${Number(y(value)) + 4}" class="method-language-axis-label">${bands[index]}</text>`
  ).join('');
  const axis = Array.from({length: 7}, (_, index) =>
    `<text x="${left + index * (right - left) / 6}" y="164" text-anchor="${index === 0 ? 'start' : index === 6 ? 'end' : 'middle'}" class="method-language-time">${methodTime(index * data.duration / 6)}</text>`
  ).join('');
  const description = speed
    ? '每个阶梯表示原始语速采样区间，偏慢≤120，偏快≥260 字/分钟。'
    : '按原始音量采样时间绘制折线，偏小≤60，偏大≥85 dB。';
  const hitStyle = `position:absolute;left:${left / width * 100}%;top:${top / height * 100}%;width:${(right-left) / width * 100}%;height:${(bottom-top) / height * 100}%;background:transparent;border:0;padding:0`;
  const hit = drawer
    ? `<div data-language-sample-hit tabindex="0" role="slider" aria-label="查看${title}采样值" aria-valuemin="0" aria-valuemax="${Math.floor(data.duration)}" aria-valuenow="0" style="${hitStyle}"></div>`
    : `<button type="button" class="method-language-chart-hit" data-language-sample-hit data-method-language-chart="${kind}" style="${hitStyle}" aria-label="查看${title}图表详情"></button>`;
  return `<div class="method-language-chart" data-language-chart-kind="${kind}" ${drawer ? `id="method-language-chart-${kind}" role="tabpanel" aria-labelledby="method-language-chart-tab-${kind}" ${speed ? '' : 'hidden'}` : ''}>
    <h3>${title}（${unit}）</h3>
    <div class="method-language-chart-plot">
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${title}随课堂时间变化，单位${unit}">
        <desc>${description}</desc>
        ${ticks}${bandLabels}
        <path d="${path}" fill="none" stroke="#1d70f2" stroke-width="1.4" stroke-linejoin="round"/>
        <line data-language-sample-cursor x1="${left}" x2="${left}" y1="${top}" y2="${bottom}" stroke="#1d70f2" stroke-dasharray="3 3" opacity="0"/>
        ${axis}
      </svg>
      ${hit}
      <div class="chart-hover-tooltip" data-language-sample-tooltip role="status" hidden></div>
    </div>
  </div>`;
}

function bindLanguageSampleHover(chart) {
  const speed = chart.dataset.languageChartKind === 'speed';
  const hit = chart.querySelector('[data-language-sample-hit]');
  const tooltip = chart.querySelector('[data-language-sample-tooltip]');
  const cursor = chart.querySelector('[data-language-sample-cursor]');
  const {left, right} = languagePlot;
  const duration = data.duration * 1000;
  let current = 0;

  function sampleAt(ms) {
    const part = [...speechSeries].reverse().find(item => item.offset <= ms);
    if (!part) return null;
    const relative = ms - part.offset;
    if (speed) {
      const interval = part.speed.find(([start, end]) => start <= relative && relative < end);
      if (!interval) return null;
      const [start, end, value] = interval;
      return `${methodTime((part.offset + start) / 1000)}–${methodTime(Math.min(duration, part.offset + end) / 1000)} · ${value} 字/分钟`;
    }
    const sample = part.volume.reduce((nearest, point) =>
      !nearest || Math.abs(point[0] - relative) < Math.abs(nearest[0] - relative) ? point : nearest, null);
    if (!sample || Math.abs(sample[0] - relative) > 15000) return null;
    return `${methodTime((part.offset + sample[0]) / 1000)} · ${sample[1]} dB`;
  }

  function show(ms, clientX, clientY) {
    current = Math.max(0, Math.min(duration, ms));
    const message = sampleAt(current) || `${methodTime(current / 1000)} · 暂无采样数据`;
    tooltip.textContent = message;
    tooltip.hidden = false;
    const x = left + current / duration * (right - left);
    cursor.setAttribute('x1', x);
    cursor.setAttribute('x2', x);
    cursor.setAttribute('opacity', '1');
    const bounds = tooltip.getBoundingClientRect();
    tooltip.style.left = `${Math.max(8, Math.min(innerWidth - bounds.width - 8, clientX + 12))}px`;
    tooltip.style.top = `${Math.max(8, clientY - bounds.height - 12)}px`;
    if (hit.getAttribute('role') === 'slider') {
      hit.setAttribute('aria-valuenow', String(Math.floor(current / 1000)));
      hit.setAttribute('aria-valuetext', message);
    }
  }
  function hide() {
    tooltip.hidden = true;
    cursor.setAttribute('opacity', '0');
  }
  hit.addEventListener('pointermove', event => {
    const rect = hit.getBoundingClientRect();
    if (rect.width) show((event.clientX - rect.left) / rect.width * duration, event.clientX, event.clientY);
  });
  hit.addEventListener('pointerleave', hide);
  hit.addEventListener('blur', hide);
  hit.addEventListener('click', hide);
  hit.addEventListener('keydown', event => {
    if (event.key === 'Escape') return hide();
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const rect = hit.getBoundingClientRect();
    const step = speed ? 60000 : 30000;
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? duration
      : current + (event.key === 'ArrowRight' ? step : -step);
    show(next, rect.left + Math.max(0, Math.min(duration, next)) / duration * rect.width, rect.top);
  });
}
function languageWords(index){
 const item=data.language[index];
 return `<section class="method-language-words"><div class="method-language-words-heading"><h3>${esc(item.name)}</h3><button type="button" data-method-language="${index}">查看详情 <span aria-hidden="true">›</span></button></div><div class="method-language-word-grid" style="--word-count:${Math.min(item.words.length,5)}">${item.words.slice(0,5).map((word,wordIndex)=>`<button type="button" data-method-language="${index}" data-method-language-word="${wordIndex}" aria-label="查看${esc(item.name)}“${esc(word.text)}”${word.count}次的课堂原话"><span>${esc(word.text)}</span><strong>${word.count}<small>次</small></strong></button>`).join('')}</div></section>`;
}
const teachingMethods=(()=>{
 const existing=(data.teachingMethods||[]).filter(method=>method.name!=='讲授法');
 const evidence=existing.flatMap(method=>method.examples||[]).filter(example=>example&&((example.asr||example.text||'').trim()));
 const examples=evidence.slice(0,3).map(example=>({...example,text:example.text||'教师围绕本课堂知识进行讲解。',asr:example.asr||example.text||''}));
 return [...existing,{name:'讲授法',examples}];
})();

export const teachingMethodCount = teachingMethods.length;

export function initMethod({openDialog}){
 const root=document.querySelector('#method');
 const safeDrawer=(factory,fallback=()=>{})=>{try{return factory();}catch(error){console.error('教学方法证据抽屉初始化失败',error);return fallback;}};
 const openBehaviorEvidence=safeDrawer(()=>initMethodBehaviorEvidenceDrawer({behavior:data.behavior.filter(row=>row.name!=='教师巡堂' && !/^学生行为(?:（S）)?$/.test(row.name)),duration:data.duration}));
 const openLanguageEvidence=safeDrawer(()=>initMethodLanguageEvidenceDrawer(data.language,`${languageChart('speed',true)}${languageChart('volume',true)}`));
 const homeworkItems=(Array.isArray(data.homework)?data.homework:[]).map((item,index)=>({...item,name:index===0?'布置课后任务，鼓励课后思考':'提供拓展资源，鼓励自主学习'})).filter(item=>item.available&&Array.isArray(item.examples)&&item.examples.length);
 const openHomeworkEvidence=homeworkItems.length?initAnalysisEvidenceDrawer({id:'method-homework',title:'引导课后学习',showTabs:true,groups:homeworkItems.map(item=>({label:item.name,topics:[{title:(item.detail||`${item.name}（${item.examples.length}项）`).replace(/^(?:识别到|发现|检测到)\s*\d+\s*项[^：]*：/,'').trim(),examples:item.examples}]}))}):null;
 const openMethodEvidence=safeDrawer(()=>initAnalysisEvidenceDrawer({id:'method-teaching',title:'教学方法',groups:teachingMethods.map(method=>({label:method.name,topics:method.examples.map(example=>({title:example.text,examples:[{time:example.time,asr:recordingData.transcript.findLast(row=>row.time===timeSeconds(example.time))?.text||''}]}))}))}));
 const studentSegments=data.behavior.filter(row=>row.name!=='教师巡堂'&&row.group==='student').flatMap(row=>row.segments).sort((a,b)=>a[0]-b[0]);
 const studentActiveSeconds=studentSegments.reduce((total,[start,end])=>({seconds:total.seconds+Math.max(0,end-Math.max(start,total.end)),end:Math.max(total.end,end)}),{seconds:0,end:0}).seconds;
 const boardSeconds=rowDuration(data.board[0]);
 const boardEvents = data.board[0]?.segments ?? [];
 const boardDuration = boardEvents.reduce((sum, [start, end]) => sum + (end - start), 0);
 const boardTime = boardDuration < 60
   ? `${Number(boardDuration.toFixed(2))}秒`
   : `${Number((boardDuration / 60).toFixed(2))}分钟`;
 const boardSummary = boardDuration > 0
   ? `授课过程共进行${boardEvents.length}次板书，用时${boardTime}。`
   : '教师在本节课没有进行黑板板书';
 const summaryMetrics=[
  {value:'适中',label:'语速',target:'language'},
  {value:'适中',label:'音量',target:'language'},
  {value:data.language[3].value,unit:data.language[3].unit,label:'语气词',target:'language'},
  {value:data.questionTimeline[0].segments.length,unit:'次',label:'教学提问',target:'questions'},
  {value:homeworkItems.length,unit:'项',label:'引导课后学习',target:'homework'},
  {value:teachingMethods.length,unit:'类',label:'教学方法',target:'teaching-methods'},
  boardDuration > 0 && boardDuration < 60
    ? {value:boardTime,label:'课堂板书',target:'board'}
    : {value:methodDuration(rowDuration(data.board[0])),unit:'',label:'课堂板书',target:'board'},
  {value:data.sections.find(section=>section.id==='interaction').status,label:'课堂互动类型',target:'interaction'}
 ];
 const sectionBody={
  behavior:classroomTimeline(),
  language:data.sections.find(s=>s.name==='语言表达')?.status==='无法评估'?`<div class="method-raw-unavailable">当前无可用的语言表达评分。</div>`:`<div class="method-language-layout"><div class="method-language-charts">${languageChart('speed')}${languageChart('volume')}</div><div class="method-language-tables">${languageWords(2)}${languageWords(3)}${languageWords(4)}</div></div>`,
  questions:`<div class="method-question-layout"><div class="method-question-classifications"><div class="method-question-classification-header"><h3 class="method-question-type-title">提问类型</h3><div class="method-mode-tabs" role="tablist" aria-label="提问类型"><button type="button" role="tab" id="method-classification-tab-bloom" data-method-classification-tab="bloom" aria-selected="true" aria-controls="method-classification-bloom">布鲁姆分类</button><button type="button" role="tab" id="method-classification-tab-mat" data-method-classification-tab="mat" aria-selected="false" aria-controls="method-classification-mat" tabindex="-1">四何分类</button></div></div>${['bloom','mat'].map(key=>`<div class="method-question-classification" id="method-classification-${key}" role="tabpanel" aria-labelledby="method-classification-tab-${key}" ${key==='mat'?'hidden':''}>${classification(key)}</div>`).join('')}</div><div class="method-question-ratios">${['wait','answerBuild','answer','feedback'].map(k=>`<div class="method-question-ratio"><h3>${data.ratios[k].title}</h3>${donut(k)}</div>`).join('')}</div></div><h3 class="method-subheading">教学时序图</h3>${timeline('questionTimeline','教学时序图')}`,
  board:timeline('board','课堂板书时序图'),
  interaction:interactionCharts(data, interactionActions),
  homework:`<div class="method-homework-grid">${homeworkItems.map((h,i)=>`<button class="method-homework-card" data-method-homework="${i}" aria-label="${h.name}，查看详情"><span>${img('homework-img',16,16)}<strong>${h.name}</strong></span><span class="method-detail-link">查看详情${img('homework-img1',12,12)}</span></button>`).join('')}</div>`,
  multimedia:'<div class="method-raw-unavailable">多媒体运用板块已按规则移除。</div>',
  'teaching-methods':`<div class="method-teaching-grid">${teachingMethods.map((method,methodIndex)=>`<article class="content-detail-card"><div class="content-card-heading"><h3>${esc(method.name)}</h3><span class="content-card-count">${method.examples.length} 条</span></div><div class="content-examples"><span class="content-examples-caption">以下为课堂证据归纳，点击查看课堂原话</span>${method.examples.map((example,exampleIndex)=>`<button type="button" class="content-example" data-method-teaching="${methodIndex}" data-method-evidence="${exampleIndex}" aria-label="查看${esc(method.name)} ${hhmm(example.time)}课堂证据：${esc(example.text)}"><span class="content-time"><img src="assets/figma/content-img.svg" width="14" height="14" alt=""><time>${hhmm(example.time)}</time></span><span>${esc(example.text)}</span></button>`).join('')}</div></article>`).join('')}</div>`
 };
 root.innerHTML=`${renderDimensionSummary({id:'method',title:'教学方法',score:data.score,summary:data.summary,metrics:summaryMetrics})}${data.sections.filter(s=>s.id!=='multimedia').map(s=>`<section class="card section" id="method-${s.id}" aria-labelledby="method-${s.id}-title"><div class="section-heading"><h2 id="method-${s.id}-title">${s.name}</h2></div>${(s.summary || s.id==='board') && s.id!=='behavior'?`<div class="attitude-insight">${img('behavior-img111111',16,16.018)}<p>${s.id==='board' ? boardSummary : s.summary}</p></div>`:''}${sectionBody[s.id]}</section>`).join('')}<footer><span><span class="status-dot"></span>课堂评价报告由人工智能生成，仅供参考</span><a class="text-button muted" href="#overview">返回报告总览 ↑</a></footer>`;
 const languageAxisObserver=new ResizeObserver(entries=>{
  entries.forEach(({target:svg})=>{
   const width=svg.getBoundingClientRect().width;
   if(width)svg.style.setProperty('--method-language-axis-size',`${12*590/width}px`);
  });
 });
 document.querySelectorAll('.method-language-chart svg').forEach(svg=>languageAxisObserver.observe(svg));
 document.querySelectorAll('.method-language-chart').forEach(bindLanguageSampleHover);
 initEvidenceListOverflow(root);
 function setClassificationMode(mode,focus=false){
  root.querySelectorAll('[data-method-classification-tab]').forEach(button=>{
   const selected=button.dataset.methodClassificationTab===mode;
   button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;
   if(selected&&focus)button.focus();
  });
  root.querySelectorAll('.method-question-classification').forEach(panel=>{panel.hidden=panel.id!==`method-classification-${mode}`;});
 }
 root.querySelectorAll('[data-method-classification-tab]').forEach(button=>button.addEventListener('click',()=>setClassificationMode(button.dataset.methodClassificationTab)));
 function show(title,body){openDialog(title,body+note,'教学方法 / 分析详情');}
 root.addEventListener('click',event=>{
  const b=event.target.closest('[data-method-ratio],[data-method-segment],[data-method-language],[data-method-language-chart],[data-method-question],[data-method-info],[data-method-homework],[data-method-teaching]');if(!b)return;
  const ds=b.dataset,index=Number(ds.index);
  if(ds.methodLanguageChart){openLanguageEvidence('charts',ds.methodLanguageChart);return;}
  if(ds.methodTeaching!==undefined){openMethodEvidence(Number(ds.methodTeaching),Number(ds.methodEvidence),0);return;}
  if(ds.methodRatio){const ratio=data.ratios[ds.methodRatio];show(`${ratio.title} · ${ratio.labels[index]}`,`<div class="basic-dialog-value"><strong>${ratio.values[index]}<small>%</small></strong></div><table class="detail-table"><thead><tr><th>类别</th><th>占比</th></tr></thead><tbody>${ratio.labels.map((n,i)=>`<tr><td>${n}</td><td>${ratio.values[i]}%</td></tr>`).join('')}</tbody></table><p>${ds.methodRatio==='wait'?'候答时间指教师提出问题至学生开始回答之间的等待时间。可适当延长等待，为学生组织思路留出空间。':ds.methodRatio==='answerBuild'?'回答建构按前结构、单点结构、多点结构、关联结构与抽象拓展结构观察学生回答的组织层次。':ds.methodRatio==='answer'?'应答时间指学生开始回答至结束回答的持续时间。可通过追问理由和证据，鼓励完整表达。':ds.methodRatio==='feedback'?'评价类型反映教师回应学生回答的方式。可增加具体反馈，指出推理过程中的亮点与改进方向。':'该分类用于辅助课堂观察。'}</p>`);return;}
  if(ds.methodSegment){if(ds.methodSegment==='behavior'){openBehaviorEvidence(Number(ds.row),index);return;}const r=data[ds.methodSegment][Number(ds.row)],[a,z]=r.segments[index];show(`${r.name} · 片段 ${index+1}`,`<div class="content-evidence-time"><time>${methodTime(a)}–${methodTime(z)}</time><span>持续 ${methodDuration(z-a)}</span></div><h3>${r.description?'行为说明':'课堂观察'}</h3><p>${r.description?esc(r.description):r.name==='课堂板书'||r.name==='书写板书'?'教师通过板书梳理截面法、位移矢量分解与节点位移关系（u₁/u₂、v₁/v₂）的推导步骤，配合求解器演示矩阵位移法的求解逻辑。':r.name.includes('提问')?'教师围绕单元定位向量、单元方向（始端/末端）、二元体与几何构造分析、位移模态等发起提问，引导学生说明判断依据与求解思路。':r.name.includes('回答')||r.name.includes('汇报')?'学生结合例题说明几何构造判断与位移计算的依据，展示推导步骤或核验结果。':r.name.includes('评价')?'教师回应学生的分析，确认有效思路，并补充适用条件与结论边界。':r.name.includes('互动')?'师生围绕构造判断与位移关系交换观点，核对判断依据。':'教师围绕矩阵位移法与结构力学求解展开讲解。'}</p>`);return;}
  if(ds.methodLanguage!==undefined){const languageIndex=Number(ds.methodLanguage);if(languageIndex>=2){openLanguageEvidence(languageIndex-2,ds.methodLanguageWord===undefined?0:Number(ds.methodLanguageWord));return;}const l=data.language[languageIndex];show(l.name,`<div class="basic-dialog-value"><strong>${l.value}${typeof l.value==='number'?`<small>${l.unit||'个'}</small>`:''}</strong></div><p>${l.detail}</p>`);return;}
  if(ds.methodQuestion){
    const c=questionTypes[ds.methodQuestion];
    if(c.values[index]===0){
      show(`${c.name} · ${c.labels[index]}`, '<div class="basic-dialog-value"><strong>0<small>次</small></strong></div>');
      return;
    }
    show(`${c.name} · ${c.labels[index]}`,`<div class="basic-dialog-value"><strong>${c.values[index]}<small>次</small></strong></div><h3>提问示例</h3><p>${esc(c.examples[index])}</p><p>以上分类来自课堂对每个提问的${ds.methodQuestion==='bloom'?'布鲁姆认知层次':'四何类型'}识别，示例为该层级下的课堂提问原话。</p>`);return;}
  if(ds.methodInfo){show(ds.methodInfo==='st'?'S-T分析':'Rt-Ch分析',ds.methodInfo==='st'?interactionTimeline():'<p>本课堂互动类型为讲授型（Rt=0.77、Ch=0.23），共 195 个采样点（教师行为 151 次、学生行为 44 次）。Rt 为教师行为时间占比，Ch 为师生应答交互占比；二者共同界定讲授型、对话型、练习型与混合型四种互动形态。</p>');return;}
  if(ds.methodHomework!==undefined){if(openHomeworkEvidence)openHomeworkEvidence(Number(ds.methodHomework),0,0);return;}
 });
 root.addEventListener('keydown',e=>{
  const tab=e.target.closest('[data-method-classification-tab]');
  if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
   e.preventDefault();
   const mode=e.key==='Home'?'bloom':e.key==='End'?'mat':tab.dataset.methodClassificationTab==='bloom'?'mat':'bloom';
   setClassificationMode(mode,true);return;
  }
  if(e.target.matches('path[data-method-ratio]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));}
 });
}
