import {installVerifiedAsr,verifiedDialogMarkup} from '../verified-asr.js?v=verified16';
import {recordingData as verifiedRecording,recordingTime as verifiedTime} from './recording-data.js';
import {courseData} from './course-data.js';
import {analysisResults} from './course-analysis-results.js';
import {initRecording} from './recording.js?v=pose16';
import {literacyData} from './literacy-data.js?v=literacy-skills-summary-20261208';
import {initLiteracy} from './assets/dimension4-bundle.js';
import {effectData} from './effect-data.js?v=effect-summary-20261208';
import {initEffect} from './effect.js?v=student-charts-click-20261216';
import {methodData} from './method-data.js?v=teaching-behavior-20261216';
import {initMethod} from './method.js?v=speech-linear-values-20261225-v3';
import {contentData} from './content-data.js?v=practice-cases-20261216';
import {initContent} from './content.js?v=verified16';
import {attitudeData} from './attitude-data.js?v=abnormal-timeline-20261221';
import {initAttitude,seatedText} from './attitude.js?v=pose16';
import {initReportSectionNav} from './report-section-nav.js?v=overview-active-20261221';
import {initAiAssistant} from './ai-assistant.js?v=ai-collapse-20261210';
import {initCourseOutlineDialog} from './course-outline-dialog.js?v=20261214';
import {rubricData} from './rubric-data.js?v=remove-patrol-20261231';
for(const indicator of rubricData[0].indicators){
  for(const point of indicator.points){
    if(point.name==='教师就坐时长') point.performance=seatedText;
  }
}
import {initReportFloatingActions,setReportFloatingActionsPage,getReportTextEdits} from './report-floating-actions.js?v=recording-toolbar-20261210';

const dimensions = [
  {name:'教学态度',score:attitudeData.score,weight:25,description:attitudeData.description,insight:attitudeData.summary,metrics:attitudeData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学内容',score:contentData.score,weight:20,description:contentData.description,insight:contentData.summary,metrics:contentData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学方法',score:methodData.score,weight:20,description:methodData.description,insight:methodData.summary,metrics:methodData.sections.filter(s=>s.id!=='multimedia').map(s=>[s.name,s.observation,s.status])},
  {name:'教学素养',score:literacyData.score,weight:15,description:literacyData.description,insight:literacyData.summary,metrics:literacyData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学效果',score:effectData.score,weight:20,description:effectData.description,insight:effectData.summary,metrics:effectData.sections.map(s=>[s.name,s.observation,s.status])}
];
const overallScore = 72.9;
const comparisonScores = {
  course:[78.5,76.2,79.1,70.4,68.8],
  college:[86.0,84.5,83.2,78.0,80.1],
  school:[84.8,82.6,81.7,76.3,78.5]
};
const comparisonRanges = [
  {id:'course',label:'本课程均分'},
  {id:'college',label:'本学院均分'},
  {id:'school',label:'全校均分'}
];
let selectedComparison = 'school';
const overviewInsights = [
  {id:'highlights',title:'课堂亮点',items:[
    {title:'CDF提供统一刻画工具',description:'课程从混合型随机变量出发，说明CDF如何统一描述离散、连续及混合型随机变量。'},
    {title:'分布转换路径清晰',description:'围绕随机变量函数Y=g(X)，课堂反复训练CDF转换与PDF求导两条求解路径。'},
    {title:'数学例题覆盖广',description:'课程覆盖正态、指数、伽马分布及随机向量联合分布、边缘分布和独立性判定。'}
  ]},
  {id:'improvements',title:'可提升',items:[
    {title:'增加学生推导与回答',description:'第二部分记录教师提问 7分51秒，学生回答为0秒。建议每个核心概念后安排学生口述或板演推导。'},
    {title:'显性呈现教学目标',description:'两段报告均提示未明确陈述本课节目标和重难点，建议导入时呈现知识、能力与素养目标。'},
    {title:'设置协作任务',description:'课堂以讲授型活动为主，建议围绕CDF法与PDF法的适用条件设置小组比较和互评。'}
  ]}
];
const $ = selector => document.querySelector(selector);
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
let shownSeries = [true,true,true];
let toastTimer;
function toast(message) { $('#toast').textContent = message; $('#toast').classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('show'),2800); }

function renderOverviewInsights() {
  const icons = {
    highlights:'<svg class="overview-insight-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/></svg>',
    improvements:'<svg class="overview-insight-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 9-6 6"/><path d="M9 9h6v6"/><path d="M4 20V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14"/><path d="M22 20H2"/></svg>'
  };
  $('#overview-insights').innerHTML = overviewInsights.map(group=>`<section class="overview-insight-module overview-insight-${group.id}" aria-labelledby="overview-${group.id}-title"><h3 id="overview-${group.id}-title">${icons[group.id]}${escapeHTML(group.title)}</h3><div class="overview-insight-list">${group.items.map(item=>`<article class="overview-insight-item"><h4>${escapeHTML(item.title)}</h4><p>${escapeHTML(item.description)}</p></article>`).join('')}</div></section>`).join('');
}
function renderDimensionCards(target,ranges,{deltaInTag=false}={}) {
  target.innerHTML = dimensions.map((dimension,index) => {
    const comparisons = ranges.map(range => ({label:range.label,baseline:comparisonScores[range.id][index]}));
    const comparisonRows = comparisons.map(({label,baseline}) => {
      const difference = dimension.score-baseline;
      const isEqual = Math.abs(difference)<.05;
      const direction = isEqual ? '' : difference>0 ? '↑' : '↓';
      const result = isEqual ? '0' : `${direction} ${Math.abs(difference).toFixed(1)}`;
      return `<div class="dimension-comparison-row"><span class="dimension-comparison-label">${label}</span><span class="dimension-comparison-values"><b>${baseline.toFixed(1)}</b>${deltaInTag?'':`<strong class="${difference<0?'is-below':Math.abs(difference)<.05?'is-equal':'is-above'}" aria-label="${Math.abs(difference)<.05?'持平':`${difference>0?'高出':'低于'} ${Math.abs(difference).toFixed(1)}分`}">${result}</strong>`}</span></div>`;
    }).join('');
    const description = comparisons.map(({label,baseline})=>{const difference=dimension.score-baseline;return `${label} ${baseline.toFixed(1)}分，${Math.abs(difference)<.05?'持平':`${difference>0?'高出':'低于'} ${Math.abs(difference).toFixed(1)}分`}`;}).join('；');
    const selectedDifference=dimension.score-comparisons[0].baseline;
    const selectedEqual=Math.abs(selectedDifference)<.05;
    const selectedDirection=selectedEqual?'':selectedDifference>0?'↑':'↓';
    const deltaTag=deltaInTag?`<span class="dimension-tag-delta ${selectedDifference<0?'is-below':selectedEqual?'is-equal':'is-above'}">${selectedEqual?'0':`${selectedDirection} ${Math.abs(selectedDifference).toFixed(1)}`}</span>`:'';
    return `<button class="dimension-card" data-dimension="${index}" aria-haspopup="dialog" aria-controls="detail-dialog" aria-label="${dimension.name} ${dimension.score.toFixed(1)}分；${description}；查看观测点评分"><span class="card-arrow" aria-hidden="true">↗</span><div class="dimension-card-top"><strong class="dimension-score">${dimension.score.toFixed(1)}</strong><h3>${dimension.name}</h3><span class="tag ${selectedDifference<0?'orange':''}">${selectedEqual?'持平':selectedDifference<0?'可提升':'优势'}${deltaTag}</span></div><div class="dimension-comparison" aria-hidden="true">${comparisonRows}</div></button>`;
  }).join('');
}
function renderDimensions() {
  renderDimensionCards($('#dimensions'),comparisonRanges);
  const selectedRange = comparisonRanges.find(range=>range.id===selectedComparison);
  renderDimensionCards($('#dimensions-filtered'),[selectedRange],{deltaInTag:true});
  renderReferenceDimensionCard();
  $('#dimensions-filtered').setAttribute('aria-labelledby',`comparison-tab-${selectedRange.id}`);
  document.querySelectorAll('[data-comparison-tab]').forEach(tab=>{
    const active=tab.dataset.comparisonTab===selectedComparison;
    tab.setAttribute('aria-selected',String(active));
    tab.tabIndex=active?0:-1;
  });
}
function renderReferenceDimensionCard() {
  $('#dimension-reference-card').innerHTML=dimensions.map((dimension,index)=>{
    const comparisons=comparisonRanges.map(range=>{
      const baseline=comparisonScores[range.id][index];
      return {...range,baseline,difference:dimension.score-baseline};
    });
    const above=comparisons.filter(item=>item.difference>.05);
    const below=comparisons.filter(item=>item.difference<-.05);
    const equal=comparisons.filter(item=>Math.abs(item.difference)<.05);
    const summary=[above.length?`高于${above.map(item=>item.label.replace('均分','')).join('、')}均分`:'',below.length?`低于${below.map(item=>item.label.replace('均分','')).join('、')}均分`:'',equal.length?`与${equal.map(item=>item.label.replace('均分','')).join('、')}均分持平`:''].filter(Boolean).join('，')+'。';
    const statusText=below.length===comparisons.length?'低于全部均分':below.length>above.length?`低于 ${below.length} 项均分`:`高于 ${above.length} 项均分`;
    const status=below.length>above.length?'可提升':'优势';
    const rows=comparisons.map(({label,baseline,difference})=>{
      const isEqual=Math.abs(difference)<.05;
      const differenceClass=isEqual?'is-equal':difference<0?'is-below':'is-above';
      const result=isEqual?'0':`${difference<0?'↘ −':'↗ +'}${Math.abs(difference).toFixed(1)}`;
      return `<span class="dimension-reference-row"><span class="dimension-reference-baseline"><span>${label}</span><strong>${baseline.toFixed(1)}</strong></span><b class="${differenceClass}">${result}</b></span>`;
    }).join('');
    return `<button type="button" class="dimension-reference-card" data-dimension="${index}" aria-haspopup="dialog" aria-controls="detail-dialog" aria-label="${dimension.name} ${dimension.score.toFixed(1)} 分，${summary}查看观测点评分">
      <span class="dimension-reference-head"><strong>${dimension.name}</strong><span class="dimension-reference-badge ${status==='可提升'?'is-attention':''}">${statusText}</span></span>
      <span class="dimension-reference-primary"><span><strong>${dimension.score.toFixed(1)}</strong></span><span>本课节得分</span></span>
      <span class="dimension-reference-comparisons" aria-hidden="true"><span class="dimension-reference-row dimension-reference-labels"><span>对比基准</span><span>本课节差值</span></span>${rows}</span>
    </button>`;
  }).join('');
}
function renderRadar() {
  const center = [175,135], radius = 96;
  const point = (i,amount) => [center[0] + Math.sin(i*Math.PI*2/5)*radius*amount,center[1]-Math.cos(i*Math.PI*2/5)*radius*amount];
  const polygon = values => values.map((v,i) => point(i,v/100).map(n=>n.toFixed(2)).join(',')).join(' ');
  const values = [dimensions.map(d=>d.score),comparisonScores.course,comparisonScores.school];
  const colors = ['#1d70f2','#b4bac0','#e545d2'];
  const labels = [[175,21,'middle'],[286,99,'start'],[251,237,'middle'],[99,237,'middle'],[64,99,'end']];
  const ringRadii = [.2,.4,.6,.8,1];
  const radarBands = ringRadii.slice().reverse().map((r,i)=>`<circle cx="175" cy="135" r="${radius*r}" fill="${i%2===0?'#f1f4f8':'#fcfdff'}"/>`).join('');
  const radarOutlines = ringRadii.map(r=>`<circle cx="175" cy="135" r="${radius*r}" fill="none" stroke="#e3e8ef" stroke-width="1"/>`).join('');
  $('#radar').innerHTML = `<svg viewBox="0 0 350 270" role="img" aria-labelledby="radar-title"><title id="radar-title">AI 教评得分 ${overallScore.toFixed(1)} 分；五维评价对比：${values.map((series,i)=> shownSeries[i] ? ['本课节','本课程','全校课程'][i]+' '+series.map((v,j)=>dimensions[j].name+v+'分').join('，') : '').filter(Boolean).join('；')}</title>${radarBands}${radarOutlines}${dimensions.map((d,i)=>`<line x1="175" y1="135" x2="${point(i,1)[0]}" y2="${point(i,1)[1]}" stroke="#e9ecf0"/>`).join('')}${[1,2,0].map(i=>shownSeries[i]?`<polygon points="${polygon(values[i])}" fill="${colors[i]}" fill-opacity="${i===0?.12:.04}" stroke="${colors[i]}" stroke-width="${i===0?2:1.5}" ${i?'stroke-dasharray="3 3"':''}/>`:'').join('')}${shownSeries[0]?values[0].map((v,i)=>`<circle cx="${point(i,v/100)[0]}" cy="${point(i,v/100)[1]}" r="2.6" fill="#1d70f2" stroke="white" stroke-width="1"/>`).join(''):''}${labels.map(([x,y,anchor],i)=>`<g class="axis-label" data-dimension="${i}"><text x="${x}" y="${y}" text-anchor="${anchor}">${dimensions[i].name}</text><text class="value" x="${x}" y="${y+16}" text-anchor="${anchor}">${dimensions[i].score}</text></g>`).join('')}</svg>`;
}
function openDialog(title,body,eyebrow='评价详情',options={}) {
  body=verifiedDialogMarkup(title,body,eyebrow,verifiedRecording,verifiedTime);
  if(body===null)return;
  const dialog = $('#detail-dialog');
  const gradePopover = $('#rubric-grade-popover');
  if (gradePopover) gradePopover.hidden = true;
  const isRubric = options.kind==='rubric';
  dialog.classList.toggle('rubric-dialog',isRubric);
  if (isRubric) { dialog.removeAttribute('aria-labelledby'); dialog.setAttribute('aria-label','五维观测点评分'); }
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
      const scoreLabel = point.scored ? `<strong>${point.score===null?'—':formatRubricScore(point.score)}</strong><span> / ${point.max} 分</span>` : '<strong>不计分</strong>';
      const score = point.scored && point.grades.length ? `<button type="button" class="rubric-point-score ${point.score<8?'is-below':''}" data-rubric-score="${index}-${indicatorIndex}-${pointIndex}" aria-label="${escapeHTML(point.name)}：${point.score} 分，满分 ${point.max} 分；查看评分档位" aria-describedby="rubric-grade-popover">${scoreLabel}<span class="rubric-score-hint" aria-hidden="true">ⓘ</span></button>` : `<div class="rubric-point-score is-unscored">${scoreLabel}</div>`;
      return `<div class="rubric-point-row"><div class="rubric-point-name"><span>观测点 ${String(pointIndex+1).padStart(2,'0')}</span><h5>${escapeHTML(point.name)}</h5></div><div class="rubric-point-performance"><span>课堂表现</span><p>${escapeHTML(point.performance)}</p></div><div class="rubric-point-result">${score}</div></div>`;
    }).join('');
    const action = indicator.target ? `<button type="button" data-rubric-dimension="${index}" data-rubric-target="${escapeHTML(indicator.target)}" aria-label="查看${escapeHTML(indicator.name)}详细分析">查看分析 <span aria-hidden="true">↗</span></button>` : '';
    return `<article class="rubric-indicator-card" aria-labelledby="rubric-indicator-${index}-${indicatorIndex}"><div class="rubric-indicator-head"><div class="rubric-indicator-heading"><h4 id="rubric-indicator-${index}-${indicatorIndex}">${escapeHTML(indicator.name)}</h4></div>${action}</div><div class="rubric-point-list">${rows}</div></article>`;
  }).join('');
  return `<div class="rubric-dimension-summary"><div class="rubric-score-rule"><p>量表由一级维度、二级指标、三级观测点构成，根据各层配置自动计算得分。指标分和维度分均换算为百分制，保留 1 位小数。维度分 = 该维度下计分观测点的实际得分之和 ÷ 计分观测点的满分之和 × 100</p></div><div class="rubric-dimension-score"><strong>${dimension.score.toFixed(1)}</strong><span> / 100 分</span></div></div><div class="rubric-indicator-list">${cards}</div><p class="rubric-note">课堂表现与观测点判档为 DEMO 示例；评分档位取自《课堂得分》表。当前展示的维度分为报告演示数据，实际接入后按上述规则计算。</p>`;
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
  openDialog('AI 教评得分说明',`<p>AI 教评得分由五个评价维度加权计算，满分 100 分。</p><table class="detail-table"><thead><tr><th>评价维度</th><th>本课节得分</th><th>权重</th></tr></thead><tbody>${dimensions.map(d=>`<tr><td>${d.name}</td><td>${d.score.toFixed(1)}</td><td>${d.weight}%</td></tr>`).join('')}</tbody></table><h3>AI 教评得分：${overallScore.toFixed(1)} 分</h3>`,'');
}
function exportReport() {
  const report = {analysisResults, title:'Lecture 5 概率论课堂评价报告',course:courseData.title,topic:courseData.topic,teacher:courseData.teacher,date:courseData.date,courseInfo:courseData,demo:true,score:overallScore,dimensions,rubric:rubricData,overviewInsights,attitude:attitudeData,content:contentData,method:methodData,literacy:literacyData,effect:effectData,reportTextEdits:getReportTextEdits()};
  const blob = new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'});
  const url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url; link.download = '课堂评价报告-概率论与数理统计-DEMO.json'; document.body.append(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000); toast('报告数据已导出');
}
document.addEventListener('click',event=>{
  const routeLink=event.target.closest('a[href^="#"]');
  if(routeLink && /^#(recording|overview|attitude(?:-(?:basics|attendance|dress|sensitive|body|posture|management|abnormal))?|content(?:-(?:goals|challenges|features|practice))?|method(?:-(?:behavior|language|questions|board|interaction|homework|multimedia|teaching-methods))?|literacy(?:-(?:critical|communication|collaboration|values|advanced(?:-[0-2])?))?|effect(?:-(?:participation|monitoring|pyramid|anomalies|actions|expressions))?)$/.test(routeLink.getAttribute('href'))) {
    event.preventDefault();navigate(routeLink.getAttribute('href'));return;
  }
  const target = event.target.closest('button, [data-dimension]');
  if (!target) return;
  if (target.dataset.comparisonTab !== undefined) {
    selectedComparison=target.dataset.comparisonTab;
    renderDimensions();
    return;
  }
  if (target.dataset.rubricScore !== undefined) { showRubricGradePopover(target); return; }
  if (target.dataset.rubricTab !== undefined) { setRubricDimension(Number(target.dataset.rubricTab)); return; }
  if (target.dataset.rubricTarget !== undefined) {
    const route = dimensionRoutes[Number(target.dataset.rubricDimension)];
    if (route) { $('#detail-dialog').close();navigate(`#${route}-${target.dataset.rubricTarget}`); }
    return;
  }
  if (target.dataset.dimension !== undefined) return dimensionDialog(Number(target.dataset.dimension));
  if (target.dataset.series !== undefined) { const i=Number(target.dataset.series); if(shownSeries[i] && shownSeries.filter(Boolean).length===1) return toast('至少保留一组对比数据'); shownSeries[i]=!shownSeries[i]; target.classList.toggle('selected',shownSeries[i]); target.setAttribute('aria-pressed',String(shownSeries[i])); renderRadar(); return; }
  switch(target.dataset.action) {
    case 'back-to-top': window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}); break;
    case 'close': $('#detail-dialog').close(); break;
    case 'scoring': scoringDialog(); break;
    case 'course': navigate('#recording'); break;
    case 'export': openDialog('导出课堂评价报告',`<p>可将当前报告导出为数据文件，或使用浏览器打印功能保存为 PDF。导出内容包含当前报告中的示例评价数据和改进建议。</p><div class="dialog-actions"><button class="secondary-button" data-action="export-json">下载报告数据</button><button class="primary-button" data-action="print">打印 / 保存 PDF</button></div>`,'报告导出');break;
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
  const comparisonTab=event.target.closest?.('[data-comparison-tab]');
  if (comparisonTab && ['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) {
    event.preventDefault();
    const current=comparisonRanges.findIndex(range=>range.id===selectedComparison);
    const next=event.key==='Home'?0:event.key==='End'?comparisonRanges.length-1:(current+(event.key==='ArrowRight'?1:-1)+comparisonRanges.length)%comparisonRanges.length;
    selectedComparison=comparisonRanges[next].id;
    renderDimensions();
    document.querySelector(`[data-comparison-tab="${selectedComparison}"]`).focus();
    return;
  }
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
  const page=location.hash==='#recording'?'recording':isAttitude?'attitude':isContent?'content':isMethod?'method':isEffect?'effect':isLiteracy?'literacy':'overview';
  setReportFloatingActionsPage(page);
  if($('#detail-dialog').open) $('#detail-dialog').close();
  ['recording','overview','attitude','content','method','literacy','effect'].forEach(id=>{$('#'+id).hidden=id!==page;});
  sectionNav?.sync(page);
  if(page==='recording' && document.body.classList.contains('ai-drawer-open')) window.dispatchEvent(new Event('recording:collapse-for-ai'));
  document.querySelectorAll('.topbar nav a').forEach(link=>{
    const active=link.getAttribute('href')==='#'+page;
    link.classList.toggle('active',active);
    if(active) link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  });
  document.title=`${courseData.title} · ${{recording:'课程实录',overview:'报告总览',attitude:'教学态度',content:'教学内容',method:'教学方法',literacy:'教学素养',effect:'教学效果'}[page]} · 课堂评价报告`;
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
document.querySelector('.course-meta').innerHTML=[courseData.teacher,courseData.college,`${courseData.className}（实到 ${courseData.attendance.present} 人；应到人数未提供）`,courseData.schedule].map(value=>`<span>${escapeHTML(value)}</span>`).join('');
renderOverviewInsights();renderDimensions();renderRadar();initAttitude({openDialog});initContent({openDialog,navigate});initMethod({openDialog});initEffect({openDialog});initLiteracy({openDialog});initRecording({openDialog,toast});initAiAssistant({toast});initCourseOutlineDialog();initReportFloatingActions({openDialog,toast});sectionNav=initReportSectionNav({navigate});renderRoute(/^#literacy-/.test(location.hash));

installVerifiedAsr(verifiedRecording,verifiedTime);
