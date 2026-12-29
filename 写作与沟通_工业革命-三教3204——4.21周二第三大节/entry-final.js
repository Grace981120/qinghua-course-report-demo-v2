import {installVerifiedAsr,verifiedDialogMarkup} from '../verified-asr.js?v=optimized1';
import {recordingData as verifiedRecording,recordingTime as verifiedTime} from './recording-data.js?v=mmss-20261225';
import {courseData} from './course-data.js?lecture12-rebuild=3';
import {mergedReportData} from './merged-report-data.js?merged=2';
import {literacyData} from './literacy-data.js?v=reviewed-literacy-v1';
import {initLiteracy} from './assets/dimension4-bundle.js?v=reviewed-literacy-v1';
import {effectData} from './effect-data.js?v=mmss-20261225';
// 本课仅展示四个维度，课堂效果只参与总分计算。
import {methodData} from './method-data.js?v=method-axis-count-v2';
import {initMethod, teachingMethodCount} from './method.js?v=board-seconds-v4';
import {contentData} from './content-data.js?v=subject-time-v2';
import {initContent} from './content.js?v=subject-time-v2';
import {attitudeData} from './attitude-data.js?v=sensitive-clean-v2';
import {initAttitude,seatedText} from './attitude.js?v=management-match-v1';
import {initReportSectionNav} from './report-section-nav.js?v=overview-active-20261221';
import {initAiAssistant} from './ai-assistant.js?v=audit-20261224b';
import {rubricData} from './rubric-data.js?v=subject-count-v4';
// 课程思政案例复核后，课堂表现次数与报告实际案例同步。
for (const indicator of rubricData[3]?.indicators || []) {
  if (indicator.name === '课程思政') {
    const richness = indicator.points.find(point => /丰富性/.test(point.name));
    if (richness) richness.performance = '提及课程思政' + (literacyData.civic.items[0]?.examples.length || 0) + '次';
  }
}
for(const indicator of rubricData[0].indicators){
  for(const point of indicator.points){
    if(point.name==='教师就坐时长') point.performance=seatedText;
  }
}

const rubricDimensionScore = dimensionIndex => {
  let score = 0, max = 0;
  for (const indicator of rubricData[dimensionIndex]?.indicators || []) {
    for (const point of indicator.points || []) {
      if (point.scored && point.score != null && point.max != null) { score += Number(point.score); max += Number(point.max); }
    }
  }
  return max ? score / max * 100 : null;
};
const methodPoints = rubricData[2].indicators.flatMap(item=>item.points);
const counts = new Map([[34, '语气词'+methodData.language[3].value+'次'],[35,'高频词'+methodData.language[2].value+'次'],[36,'常用口头禅'+methodData.language[4].value+'次'],[43,'运用'+teachingMethodCount+'种教学方法']]);
for(const point of methodPoints) if(counts.has(point.sourceRow)) point.performance=counts.get(point.sourceRow);
const dimensionScores = [0, 1, 2, 3].map(rubricDimensionScore);
const dimensionPageData = [attitudeData, contentData, methodData, literacyData];
dimensionPageData.forEach((data, index) => { data.score = dimensionScores[index]; });
import {initReportFloatingActions,setReportFloatingActionsPage,getReportTextEdits} from './report-floating-actions.js?v=toolbar-cleanup-20261224';

const scoreByName = Object.fromEntries(mergedReportData.dimensions.map(item=>[item.name,item.score]));
// 各页标题沿用总览按量表计算的维度分。
[attitudeData,contentData,methodData,literacyData].forEach((data,i)=>{
  data.score=Number(dimensionScores[i].toFixed(1));
});
const dimensions = [
  {name:'教学态度',score:dimensionScores[0],description:attitudeData.description,insight:attitudeData.summary,metrics:attitudeData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学内容',score:dimensionScores[1],description:contentData.description,insight:contentData.summary,metrics:contentData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学方法',score:dimensionScores[2],description:methodData.description,insight:methodData.summary,metrics:methodData.sections.filter(s=>s.id!=='multimedia').map(s=>[s.name,s.observation,s.status])},
  {name:'教学素养',score:dimensionScores[3],description:literacyData.description,insight:literacyData.summary,metrics:literacyData.sections.map(s=>[s.name,s.observation,s.status])}
];
const effectPlatformScore = mergedReportData.parts?.[0]?.data?.dimensions?.find(item=>item.dimensionName==='课堂效果')?.score ?? mergedReportData.dimensions?.find(item=>item.dimensionName==='课堂效果')?.score ?? 0;
const overallScore = (dimensionScores.reduce((total,value)=>total+value,0) + effectPlatformScore) / 5;
document.querySelector('.overview-score-label strong').textContent=overallScore.toFixed(1);
const overviewInsights = [
 {id:'highlights',title:'课堂亮点',items:[
  {title:'从记忆实验引出写作方法',description:'教师请学生回忆购物清单，再用分类后的清单说明如何组织信息，引出金字塔原理。'},
  {title:'结合范文讲解文献综述',description:'教师对比逐篇罗列和分类评述两种写法，说明如何从已有研究中找出尚未解决的问题。'},
  {title:'用小组互评练习修改',description:'教师请学生共读竞聘演讲稿，商量两到三条修改意见。'}
 ]},
 {id:'improvements',title:'可提升',items:[
  {title:'给提问留出思考时间',description:'教师平均语速为280字/分钟。比较两篇摘要时，可先让学生圈出各自的核心观点，再请他们说明判断依据。'},
  {title:'细化海报互评要求',description:'海报交流时，可请每组指出一处论据与观点衔接不清的地方，并提出修改建议。'},
  {title:'检查提纲中的论证关系',description:'讲评五个板块的写作提纲时，可请学生选取一个分论点，说明它如何支持中心观点。'}
 ]}
];
const $ = selector => document.querySelector(selector);
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
let toastTimer;
function toast(message) { $('#toast').textContent = message; $('#toast').classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('show'),2800); }
function renderOverviewInsights() {
  const icons = {
    highlights:'<svg class="overview-insight-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/></svg>',
    improvements:'<svg class="overview-insight-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 9-6 6"/><path d="M9 9h6v6"/><path d="M4 20V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14"/><path d="M22 20H2"/></svg>'
  };
  $('#overview-insights').innerHTML = overviewInsights.map(group=>`<section class="overview-insight-module overview-insight-${group.id}" aria-labelledby="overview-${group.id}-title"><h3 id="overview-${group.id}-title">${icons[group.id]}${escapeHTML(group.title)}</h3><div class="overview-insight-list">${group.items.map(item=>`<article class="overview-insight-item"><h4>${escapeHTML(item.title)}</h4><p>${escapeHTML(item.description)}</p></article>`).join('')}</div></section>`).join('');
}
function renderDimensionCards(target) {
  target.innerHTML = dimensions.map((dimension,index) => {
    const needsImprovement=dimension.score<80;
    return `<button class="dimension-card" data-dimension="${index}" aria-haspopup="dialog" aria-controls="detail-dialog" aria-label="${dimension.name} ${dimension.score.toFixed(1)}分；查看观测点评分"><span class="card-arrow" aria-hidden="true">↗</span><div class="dimension-card-top"><strong class="dimension-score">${dimension.score.toFixed(1)}</strong><h3>${dimension.name}</h3><span class="tag ${needsImprovement?'orange':''}">${needsImprovement?'可提升':'优势'}</span></div></button>`;
  }).join('');
}
function renderDimensions() {
  renderDimensionCards($('#dimensions'));
}
function renderRadar() {
  const center = [175,135], radius = 96;
  const point = (i,amount) => [center[0] + Math.sin(i*Math.PI*2/4)*radius*amount,center[1]-Math.cos(i*Math.PI*2/4)*radius*amount];
  const polygon = values => values.map((v,i) => point(i,v/100).map(n=>n.toFixed(2)).join(',')).join(' ');
  const values = dimensions.map(d=>d.score);
  const labels = [[175,21,'middle'],[271,135,'start'],[175,249,'middle'],[79,135,'end']];
  const ringRadii = [.2,.4,.6,.8,1];
  const radarBands = ringRadii.slice().reverse().map((r,i)=>`<circle cx="175" cy="135" r="${radius*r}" fill="${i%2===0?'#f1f4f8':'#fcfdff'}"/>`).join('');
  const radarOutlines = ringRadii.map(r=>`<circle cx="175" cy="135" r="${radius*r}" fill="none" stroke="#e3e8ef" stroke-width="1"/>`).join('');
  $('#radar').innerHTML = `<svg viewBox="0 0 350 270" role="img" aria-labelledby="radar-title"><title id="radar-title">AI 教评得分 ${overallScore.toFixed(1)} 分；四维得分：${values.map((v,j)=>dimensions[j].name+Number(v).toFixed(1)+'分').join('，')}</title>${radarBands}${radarOutlines}${dimensions.map((d,i)=>`<line x1="175" y1="135" x2="${point(i,1)[0]}" y2="${point(i,1)[1]}" stroke="#e9ecf0"/>`).join('')}<polygon points="${polygon(values)}" fill="#1d70f2" fill-opacity=".12" stroke="#1d70f2" stroke-width="2"/>${values.map((v,i)=>`<circle cx="${point(i,v/100)[0]}" cy="${point(i,v/100)[1]}" r="2.6" fill="#1d70f2" stroke="white" stroke-width="1"/>`).join('')}${labels.map(([x,y,anchor],i)=>`<g class="axis-label" data-dimension="${i}"><text x="${x}" y="${y}" text-anchor="${anchor}">${dimensions[i].name}</text><text class="value" x="${x}" y="${y+16}" text-anchor="${anchor}">${dimensions[i].score.toFixed(1)}</text></g>`).join('')}</svg>`;
}
function openDialog(title,body,eyebrow='评价详情',options={}) {
  body=verifiedDialogMarkup(title,body,eyebrow,verifiedRecording,verifiedTime);
  if(body===null)return;
  const dialog = $('#detail-dialog');
  const gradePopover = $('#rubric-grade-popover');
  if (gradePopover) gradePopover.hidden = true;
  const isRubric = options.kind==='rubric';
  dialog.classList.toggle('rubric-dialog',isRubric);
  if (isRubric) { dialog.removeAttribute('aria-labelledby'); dialog.setAttribute('aria-label','四维观测点评分'); }
  else { dialog.removeAttribute('aria-label'); dialog.setAttribute('aria-labelledby','dialog-title'); }
  $('#dialog-title').textContent = title;
  $('#dialog-eyebrow').textContent = eyebrow;
  $('#dialog-eyebrow').hidden = !eyebrow;
  const subtitle = $('#dialog-subtitle');
  subtitle.textContent = options.subtitle || '';
  subtitle.hidden = !options.subtitle;
  const headerTabs = $('#dialog-header-tabs');
  headerTabs.innerHTML = options.headerTabs || '';
  headerTabs.hidden = !options.headerTabs;
  $('#dialog-body').innerHTML = body;
  if (!dialog.open) dialog.showModal();
}
const dimensionRoutes = ['attitude','content','method','literacy','effect'];
const formatRubricScore = value => Number.isInteger(value) ? String(value) : value.toFixed(1);
function renderRubricPanel(index) {
  const dimension = dimensions[index];
  const indicators = rubricData[index].indicators;
  const cards = indicators.map((indicator,indicatorIndex)=>{
    const rows = indicator.points.map((point,pointIndex)=>{
      if(point.hidden)return '';
      const scoreLabel = point.scored ? `<strong>${point.score===null?'—':formatRubricScore(point.score)}</strong><span> / ${point.max} 分</span>` : '<strong>不计分</strong>';
      const score = point.scored && point.grades.length ? `<button type="button" class="rubric-point-score ${point.score<8?'is-below':''}" data-rubric-score="${index}-${indicatorIndex}-${pointIndex}" aria-label="${escapeHTML(point.name)}：${point.score} 分，满分 ${point.max} 分；查看评分档位" aria-describedby="rubric-grade-popover">${scoreLabel}<span class="rubric-score-hint" aria-hidden="true">ⓘ</span></button>` : `<div class="rubric-point-score is-unscored">${scoreLabel}</div>`;
      return `<div class="rubric-point-row"><div class="rubric-point-name"><span>观测点 ${String(pointIndex+1).padStart(2,'0')}</span><h5>${escapeHTML(point.name)}</h5></div><div class="rubric-point-performance"><span>课堂表现</span><p>${escapeHTML(point.name==='运用教学方法的种类' ? `运用${teachingMethodCount}种教学方法` : point.performance)}</p></div><div class="rubric-point-result">${score}</div></div>`;
    }).join('');
    const action = indicator.target ? `<button type="button" data-rubric-dimension="${index}" data-rubric-target="${escapeHTML(indicator.target)}" aria-label="查看${escapeHTML(indicator.name)}详细分析">查看分析 <span aria-hidden="true">↗</span></button>` : '';
    return `<article class="rubric-indicator-card" aria-labelledby="rubric-indicator-${index}-${indicatorIndex}"><div class="rubric-indicator-head"><div class="rubric-indicator-heading"><h4 id="rubric-indicator-${index}-${indicatorIndex}">${escapeHTML(indicator.name)}</h4></div>${action}</div><div class="rubric-point-list">${rows}</div></article>`;
  }).join('');
  return `<div class="rubric-dimension-summary"><div class="rubric-score-rule"><p>维度分 = 该维度下计分观测点的实际得分之和 ÷ 计分观测点的满分之和 × 100。维度得分保留 1 位小数。</p></div><div class="rubric-dimension-score"><strong>${dimension.score.toFixed(1)}</strong><span> / 100 分</span></div></div><div class="rubric-indicator-list">${cards}</div><p class="rubric-note">课堂表现与观测点判档依据本节课实际表现；无证据项不计分。</p>`;
}
function showRubricGradePopover(trigger) {
  const [dimensionIndex,indicatorIndex,pointIndex] = trigger.dataset.rubricScore.split('-').map(Number);
  const point = rubricData[dimensionIndex]?.indicators[indicatorIndex]?.points[pointIndex];
  const popover = $('#rubric-grade-popover');
  if (!point?.grades.length || !popover) return;
  popover.innerHTML = `<div class="rubric-grade-title"><strong>${escapeHTML(point.name)}</strong><span>${point.scored?'评分档位':'参考档位 · 不计分'}</span></div><div class="rubric-grade-list">${point.grades.map(grade=>`<div class="rubric-grade-row ${point.scored&&grade.level===point.matchedGrade?'is-matched':''}"><b>${grade.level} 档</b><span>${escapeHTML(grade.condition)}</span><strong>${formatRubricScore(grade.score)} 分</strong></div>`).join('')}</div>`;
  popover.hidden = false;
  const rect = trigger.getBoundingClientRect();
  const width = popover.offsetWidth, height = popover.offsetHeight;
  const dialogRect = $('#detail-dialog').getBoundingClientRect();
  const left = Math.min(Math.max(rect.right-width,dialogRect.left+12),dialogRect.right-width-12);
  const below = rect.bottom+10+height < Math.min(window.innerHeight-12,dialogRect.bottom-12);
  popover.style.left = `${left}px`;
  popover.style.top = `${below?rect.bottom+10:Math.max(dialogRect.top+12,rect.top-height-10)}px`;
}
function hideRubricGradePopover() {
  const popover = $('#rubric-grade-popover');
  if (popover) popover.hidden = true;
}
function setRubricDimension(index,focusTab=false) {
  if (!Number.isInteger(index) || index<0 || index>=dimensions.length) return;
  hideRubricGradePopover();
  const tabs = [...document.querySelectorAll('#detail-dialog [data-rubric-tab]')];
  tabs.forEach((tab,i)=>{
    const active = i===index;
    tab.setAttribute('aria-selected',String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  const panel = $('#rubric-panel');
  panel.setAttribute('aria-labelledby',`rubric-tab-${index}`);
  panel.innerHTML = renderRubricPanel(index);
  $('#dialog-body').scrollTop = 0;
  const strip = tabs[index].parentElement;
  if (strip.scrollWidth>strip.clientWidth) {
    const stripRect = strip.getBoundingClientRect();
    const tabRect = tabs[index].getBoundingClientRect();
    strip.scrollLeft += tabRect.left-stripRect.left-(strip.clientWidth-tabRect.width)/2;
  }
  if (focusTab) tabs[index].focus();
}
function dimensionDialog(index) {
  if (!Number.isInteger(index) || !dimensions[index]) return;
  const tabs = dimensions.map((dimension,i)=>`<button type="button" role="tab" id="rubric-tab-${i}" data-rubric-tab="${i}" aria-controls="rubric-panel" aria-selected="${i===index}" tabindex="${i===index?0:-1}"><span>${escapeHTML(dimension.name)}</span></button>`).join('');
  openDialog('',`<div id="rubric-panel" role="tabpanel" tabindex="0" aria-labelledby="rubric-tab-${index}"></div>`,'',{kind:'rubric',headerTabs:tabs});
  setRubricDimension(index);
}
function scoringDialog() {
  openDialog('AI 教评得分说明',`<p>AI 教评得分是对本课节教学表现的综合评价得分，满分 100 分。下表为各评价维度的本课节得分。</p><table class="detail-table"><thead><tr><th>评价维度</th><th>本课节得分</th></tr></thead><tbody>${dimensions.map(d=>`<tr><td>${d.name}</td><td>${d.score.toFixed(1)}</td></tr>`).join('')}</tbody></table><h3>AI 教评得分：${overallScore.toFixed(1)} 分</h3>`,'');
}
function exportReport() {
  const report = {title:`${courseData.title}课堂评价报告`,course:courseData.title,topic:courseData.topic,teacher:courseData.teacher,date:courseData.date,courseInfo:courseData,demo:false,score:overallScore,dimensions,rubric:rubricData,overviewInsights,attitude:attitudeData,content:contentData,method:methodData,literacy:literacyData,effect:effectData,reportTextEdits:getReportTextEdits()};
  const blob = new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'});
  const url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url; link.download = `课堂评价报告-${courseData.title}-DEMO.json`; document.body.append(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000); toast('报告数据已导出');
}
document.addEventListener('click',event=>{
  const routeLink=event.target.closest('a[href^="#"]');
  if(routeLink && /^#(overview|attitude(?:-(?:basics|attendance|dress|sensitive|body|posture|management|abnormal))?|content(?:-(?:goals|challenges|features|practice))?|method(?:-(?:behavior|language|questions|board|interaction|homework|multimedia|teaching-methods))?|literacy(?:-(?:critical|communication|collaboration|values|advanced(?:-[0-2])?))?|effect(?:-(?:participation|monitoring|pyramid|anomalies|actions|expressions))?)$/.test(routeLink.getAttribute('href'))) {
    event.preventDefault();navigate(routeLink.getAttribute('href'));return;
  }
  const target = event.target.closest('button, [data-dimension]');
  if (!target) return;
  if (target.dataset.rubricScore !== undefined) { showRubricGradePopover(target); return; }
  if (target.dataset.rubricTab !== undefined) { setRubricDimension(Number(target.dataset.rubricTab)); return; }
  if (target.dataset.rubricTarget !== undefined) {
    const route = dimensionRoutes[Number(target.dataset.rubricDimension)];
    if (route) { $('#detail-dialog').close();navigate(`#${route}-${target.dataset.rubricTarget}`); }
    return;
  }
  if (target.dataset.dimension !== undefined) return dimensionDialog(Number(target.dataset.dimension));
  switch(target.dataset.action) {
    case 'back-to-top': window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}); break;
    case 'close': $('#detail-dialog').close(); break;
    case 'scoring': scoringDialog(); break;
    case 'export': openDialog('导出课堂评价报告',`<p>可将当前报告导出为数据文件，或使用浏览器打印功能保存为 PDF。导出内容包含当前报告中的评价数据、课堂证据与改进建议。</p><div class="dialog-actions"><button class="secondary-button" data-action="export-json">下载报告数据</button><button class="primary-button" data-action="print">打印 / 保存 PDF</button></div>`,'报告导出');break;
    case 'export-json':exportReport();$('#detail-dialog').close();break;
    case 'print':$('#detail-dialog').close();window.print();break;
  }
});
$('#detail-dialog').addEventListener('pointerover',event=>{
  const trigger = event.target.closest?.('[data-rubric-score]');
  if (trigger && !trigger.contains(event.relatedTarget)) showRubricGradePopover(trigger);
});
$('#detail-dialog').addEventListener('pointerout',event=>{
  const trigger = event.target.closest?.('[data-rubric-score]');
  if (trigger && !trigger.contains(event.relatedTarget)) hideRubricGradePopover();
});
$('#detail-dialog').addEventListener('focusin',event=>{
  const trigger = event.target.closest?.('[data-rubric-score]');
  if (trigger) showRubricGradePopover(trigger);
});
$('#detail-dialog').addEventListener('focusout',event=>{
  if (event.target.closest?.('[data-rubric-score]')) hideRubricGradePopover();
});
$('#dialog-body').addEventListener('scroll',hideRubricGradePopover,{passive:true});
document.addEventListener('keydown',event=>{
  const tab = event.target.closest?.('#detail-dialog [data-rubric-tab]');
  if (!tab || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
  event.preventDefault();
  const current = Number(tab.dataset.rubricTab);
  const next = event.key==='Home' ? 0 : event.key==='End' ? dimensions.length-1 : (current+(event.key==='ArrowRight'?1:-1)+dimensions.length)%dimensions.length;
  setRubricDimension(next,true);
});
$('#detail-dialog').addEventListener('click',event=>{if(event.target===$('#detail-dialog')){const r=event.target.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)event.target.close();}});
let sectionNav;
function navigate(hash) {
  if(location.hash!==hash) history.pushState(null,'',hash);
  renderRoute(true);
}
function renderRoute(scroll=false) {
  const isAttitude=/^#attitude(?:-(basics|attendance|dress|sensitive|body|posture|management|abnormal))?$/.test(location.hash);
  const isContent=/^#content(?:-(summary|goals|challenges|features|practice|depth-breadth|knowledge-errors))?$/.test(location.hash);
  const isMethod=/^#method(?:-(summary|behavior|language|questions|board|interaction|homework|multimedia|teaching-methods))?$/.test(location.hash);
  const isLiteracy=/^#literacy(?:-(summary|critical|communication|collaboration|values|advanced(?:-[0-2])?))?$/.test(location.hash);
  const isEffect=/^#effect(?:-(summary|participation|monitoring|pyramid|anomalies|actions|expressions))?$/.test(location.hash);
  const page=isAttitude?'attitude':isContent?'content':isMethod?'method':isEffect?'effect':isLiteracy?'literacy':'overview';
  setReportFloatingActionsPage(page);
  if($('#detail-dialog').open) $('#detail-dialog').close();
  ['overview','attitude','content','method','literacy','effect'].forEach(id=>{$('#'+id).hidden=id!==page;});
  sectionNav?.sync(page);
  document.querySelectorAll('.topbar nav a').forEach(link=>{
    const active=link.getAttribute('href')==='#'+page;
    link.classList.toggle('active',active);
    if(active) link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  });
  document.title=`${courseData.title} · ${{overview:'报告总览',attitude:'教学态度',content:'教学内容',method:'教学方法',literacy:'教学素养',effect:'教学效果'}[page]} · 课堂评价报告`;
  if(scroll) {
    const target=page!=='overview' && location.hash!=='#'+page?document.getElementById(location.hash.slice(1)):null;
    if(target) target.scrollIntoView({block:'start',behavior:'instant'});else window.scrollTo({top:0,behavior:'instant'});
    sectionNav?.updateActive();
    const heading=(target || $('#'+page)).querySelector('h1,h2,h3');
    heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});
  }
}
window.addEventListener('hashchange',()=>renderRoute(true));
window.addEventListener('popstate',()=>renderRoute(true));
const topbar=document.querySelector('.topbar');
function syncTopbarBackground(){topbar.classList.toggle('is-scrolled',window.scrollY>8);}
window.addEventListener('scroll',syncTopbarBackground,{passive:true});
syncTopbarBackground();
document.querySelector('.course-meta').innerHTML=[[`授课老师：`,courseData.teacher],[`学院：`,courseData.college],[`教室：`,courseData.classroom],[`班级：`,courseData.className],[`时间：`,courseData.schedule]].map(([label,value])=>`<span>${label}${escapeHTML(value)}</span>`).join('');
const runInitializer=(name,fn)=>{try{fn();}catch(error){console.error(`${name}初始化失败`,error);}};
function renderDimensionPage(index, initialize) {
  initialize();
  const heading = document.querySelector(`#${dimensionRoutes[index]} .attitude-summary-intro h1 strong`);
  if (heading) heading.textContent = dimensions[index].score.toFixed(1);
}

renderOverviewInsights();renderDimensions();runInitializer('教学态度',()=>renderDimensionPage(0,()=>initAttitude({openDialog})));runInitializer('教学内容',()=>renderDimensionPage(1,()=>initContent({openDialog,navigate})));runInitializer('教学方法',()=>renderDimensionPage(2,()=>initMethod({openDialog})));runInitializer('教学素养',()=>renderDimensionPage(3,()=>initLiteracy({openDialog})));runInitializer('AI助手',()=>initAiAssistant({toast}));runInitializer('浮动操作',()=>initReportFloatingActions({openDialog,toast}));sectionNav=initReportSectionNav({navigate});renderRadar();renderRoute(/^#literacy-/.test(location.hash));
setTimeout(()=>renderRoute(true),0);

installVerifiedAsr(verifiedRecording,verifiedTime);
