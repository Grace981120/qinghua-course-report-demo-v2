import {installVerifiedAsr,verifiedDialogMarkup} from '../verified-asr.js?v=optimized1';
import {recordingData as verifiedRecording,recordingTime as verifiedTime} from './recording-data.js?v=dz132830-20261225-r11';
import {courseData} from './course-data.js?v=dz132830-20261225-r11';
import {mergedReportData} from './merged-report-data.js?v=dz132830-20261225-r11';
import {literacyData} from './literacy-data.js?v=reviewed-literacy-v1';
import {initLiteracy} from './assets/dimension4-module.js';
import {effectData} from './effect-data.js?v=dz132830-20261225-r11';
import {initEffect} from './effect.js?v=dz132830-20261225-r11';
import {methodData} from './method-data.js?v=dz132830-20261225-r11';
import {initMethod, teachingMethodCount} from './method.js?v=speech-linear-values-20261225-v3';
import {contentData} from './content-data.js?v=dz132830-20261225-r11';
import {initContent} from './content.js?v=verified16';
import {attitudeData} from './attitude-data.js?v=dz132830-20261225-r11';
import {initAttitude,seatedText} from './attitude.js?v=pose16-dress-fix1-body-label-v1';
import {initReportSectionNav} from './report-section-nav.js?v=dz132830-20261225-r11';
import {initAiAssistant} from './ai-assistant.js?v=dz132830-20261225-r11';
import {rubricData} from './rubric-data.js?v=remove-patrol-20261231';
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
const dimensionScores = [0, 1, 2, 3].map(rubricDimensionScore);
const dimensionPageData = [attitudeData, contentData, methodData, literacyData];
dimensionPageData.forEach((data, index) => { data.score = dimensionScores[index]; });
import {initReportFloatingActions,setReportFloatingActionsPage,getReportTextEdits} from './report-floating-actions.js?v=dz132830-20261225-r11';

const scoreByName = Object.fromEntries(mergedReportData.dimensions.map(item=>[item.name,item.score]));
const dimensions = [
  {name:'教学态度',score:dimensionScores[0],weight:25,description:attitudeData.description,insight:attitudeData.summary,metrics:attitudeData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学内容',score:dimensionScores[1],weight:20,description:contentData.description,insight:contentData.summary,metrics:contentData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学方法',score:dimensionScores[2],weight:20,description:methodData.description,insight:methodData.summary,metrics:methodData.sections.filter(s=>s.id!=='multimedia').map(s=>[s.name,s.observation,s.status])},
  {name:'教学素养',score:dimensionScores[3],weight:15,description:literacyData.description,insight:literacyData.summary,metrics:literacyData.sections.map(s=>[s.name,s.observation,s.status])}
];
const effectPlatformScore = mergedReportData.parts?.[0]?.data?.dimensions?.find(item=>item.dimensionName==='课堂效果')?.score ?? mergedReportData.dimensions?.find(item=>item.dimensionName==='课堂效果')?.score ?? 0;
const overallScore = (dimensionScores.reduce((total,value)=>total+value,0) + effectPlatformScore) / 5;
const overviewInsights = [
 {id:'highlights',title:'课堂亮点',items:[
  {title:'提问设计丰富、审辩氛围浓',description:'课堂运用启发式、讨论式、演示、任务驱动与案例 5 类教学方法；16 处提问覆盖 4MAT 4 种问类（为什么 4、是什么 6、怎么做 2、如果 4）与布鲁姆记忆至评价 5 个认知层级，反相器上下管能否互换、OD 门电平定义权移交、三态门总线共享等反例讨论支撑审辩思维 5分32秒。'},
  {title:'理论联系实际频繁',description:'6 次理论联系实际：宿舍 USB 扩展坞接口隔离、芯片散热产业演进、OD 门接口电平协作、USB-C 传输门、汽车传感器共享总线与消防烟感总线等工程与生活案例。'},
  {title:'教学素养多环节落地',description:'教学素养得分 87.5：审辩思维提问 5分32秒、口头表达邀请 1分46秒、小组讨论 2分36秒；本节课识别到模块接口协调与团队协作的育人情境。'}
 ]},
 {id:'improvements',title:'可提升',items:[
  {title:'强化目标导引',description:'本课堂未识别到明确表达的课程目标，学生认知锚点缺失。建议首屏 PPT 用‘三句话目标卡’呈现：知识（掌握 CMOS 反相器互补结构与 OD 门、三态门原理）、能力（设计总线共享接口电路）、素养（理解定义权移交的系统思维），每模块结束时回扣目标达成度。'},
  {title:'延长候答时间',description:'识别到的 4 处候答时间均不足 3 秒，学生应答 2 处不足 5 秒，压缩了组织思路的空间。建议关键提问后默数 3 秒再点名，或先同桌互说再邀请分享，让不同类型学生都有完整表达机会。'},
  {title:'优化概念讲解与理解反馈',description:'课堂平均语速为 280 字/分钟，建议在高阻态、接口电平与总线共享等关键概念后安排简短判断题，依据学生回答调整讲解节奏。'}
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
const dimensionRoutes = ['attitude','content','method','literacy'];
const formatRubricScore = value => Number.isInteger(value) ? String(value) : value.toFixed(1);
function renderRubricPanel(index) {
  const dimension = dimensions[index];
  const indicators = rubricData[index].indicators;
  const cards = indicators.map((indicator,indicatorIndex)=>{
    // §7.4：无人脸库或未识别到教师时不显示「是否本人授课」等观测点（过滤课堂表现为空的观测点）；编号保持连续，评分弹窗仍按原始索引映射。
    const visiblePoints = indicator.points.filter(point=>point.performance!=='');
    const rows = visiblePoints.map((point,displayIndex)=>{
      const pointIndex = indicator.points.indexOf(point);
      const scoreLabel = point.scored ? `<strong>${point.score===null?'—':formatRubricScore(point.score)}</strong><span> / ${point.max} 分</span>` : '<strong>不计分</strong>';
      const score = point.scored && point.grades.length ? `<button type="button" class="rubric-point-score ${point.score<8?'is-below':''}" data-rubric-score="${index}-${indicatorIndex}-${pointIndex}" aria-label="${escapeHTML(point.name)}：${point.score} 分，满分 ${point.max} 分；查看评分档位" aria-describedby="rubric-grade-popover">${scoreLabel}<span class="rubric-score-hint" aria-hidden="true">ⓘ</span></button>` : `<div class="rubric-point-score is-unscored">${scoreLabel}</div>`;
      return `<div class="rubric-point-row"><div class="rubric-point-name"><span>观测点 ${String(displayIndex+1).padStart(2,'0')}</span><h5>${escapeHTML(point.name)}</h5></div><div class="rubric-point-performance"><span>课堂表现</span><p>${escapeHTML(point.name==='运用教学方法的种类' ? `运用${teachingMethodCount}种教学方法` : point.performance)}</p></div><div class="rubric-point-result">${score}</div></div>`;
    }).join('');
    const action = indicator.target ? `<button type="button" data-rubric-dimension="${index}" data-rubric-target="${escapeHTML(indicator.target)}" aria-label="查看${escapeHTML(indicator.name)}详细分析">查看分析 <span aria-hidden="true">↗</span></button>` : '';
    return `<article class="rubric-indicator-card" aria-labelledby="rubric-indicator-${index}-${indicatorIndex}"><div class="rubric-indicator-head"><div class="rubric-indicator-heading"><h4 id="rubric-indicator-${index}-${indicatorIndex}">${escapeHTML(indicator.name)}</h4></div>${action}</div><div class="rubric-point-list">${rows}</div></article>`;
  }).join('');
  return `<div class="rubric-dimension-summary"><div class="rubric-score-rule"><p>维度分 = 该维度下计分观测点的实际得分之和 ÷ 计分观测点的满分之和 × 100。维度得分保留 1 位小数。</p></div><div class="rubric-dimension-score"><strong>${dimension.score.toFixed(1)}</strong><span> / 100 分</span></div></div><div class="rubric-indicator-list">${cards}</div><p class="rubric-note">课堂表现与观测点判档依据本节课观测情况；未识别到证据的项目会单独注明。</p>`;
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
  openDialog('AI 教评得分说明',`<p>总分 ${overallScore.toFixed(1)} 为五个评价维度的平均分：教学态度 80.0、教学内容 90.0、教学方法 86.7、教学素养 87.5、课堂效果 85.0。课堂效果的学习参与度、学情监测、学习金字塔与学生行为等分项不作为报告指标展示，因此本报告展示教学态度、教学内容、教学方法与教学素养四个维度的得分。</p><table class="detail-table"><thead><tr><th>评价维度</th><th>本节课得分</th></tr></thead><tbody>${dimensions.map(d=>`<tr><td>${d.name}</td><td>${d.score.toFixed(1)}</td></tr>`).join('')}<tr><td>课堂效果（分项不展示）</td><td>85.0</td></tr></tbody></table><h3>AI 教评得分：${overallScore.toFixed(1)} 分</h3>`,'');
}
function exportReport() {
  const report = {title:'数字电子技术基础课堂评价报告',course:courseData.title,topic:courseData.topic,teacher:courseData.teacher,date:courseData.date,courseInfo:courseData,demo:false,score:overallScore,dimensions,rubric:rubricData,overviewInsights,attitude:attitudeData,content:contentData,method:methodData,literacy:literacyData,effect:effectData,reportTextEdits:getReportTextEdits()};
  const blob = new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'});
  const url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url; link.download = '课堂评价报告-数字电子技术基础-132830-DEMO.json'; document.body.append(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000); toast('报告数据已导出');
}
document.addEventListener('click',event=>{
  const routeLink=event.target.closest('a[href^="#"]');
  if(routeLink && /^#(overview|attitude(?:-(?:basics|attendance|dress|sensitive|body|posture|management|abnormal))?|content(?:-(?:goals|challenges|features|practice))?|method(?:-(?:behavior|language|questions|board|interaction|homework|teaching-methods))?|literacy(?:-(?:critical|communication|collaboration|values|advanced(?:-[0-2])?))?|effect(?:-(?:participation|monitoring|pyramid|anomalies|actions|expressions))?)$/.test(routeLink.getAttribute('href'))) {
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
  const isMethod=/^#method(?:-(summary|behavior|language|questions|board|interaction|homework|teaching-methods))?$/.test(location.hash);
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
