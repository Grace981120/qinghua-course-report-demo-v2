import {installVerifiedAsr,verifiedDialogMarkup} from '../verified-asr.js?v=verified16';
import {recordingData as verifiedRecording,recordingTime as verifiedTime} from './recording-data.js';
import {courseData} from './course-data.js';
import {initRecording} from './recording.js?v=signals-20261126';
import {literacyData} from './literacy-data.js?v=literacy-skills-summary-20261208';
import {initLiteracy} from './assets/dimension4-bundle.js';
import {effectData} from './effect-data.js?v=diagnosis-20260911';
import {initEffect} from './effect.js';
import {methodData} from './method-data.js?v=method-expanded-summary-20261208';
import {initMethod} from './method.js?v=speech-linear-values-20261225-v3';
import {contentData} from './content-data.js?v=content-summary-20261208';
import {initContent} from './content.js?v=verified16';
import {attitudeData} from './attitude-data.js?v=attitude-duration-hover-20261208';
import {initAttitude} from './attitude.js?v=pose16';
import {initAiAssistant} from './ai-assistant.js';
import {rubricData} from './rubric-data.js';


const dimensions = [
  {name:'教学态度',score:attitudeData.score,weight:25,description:attitudeData.description,insight:attitudeData.summary,metrics:attitudeData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学内容',score:contentData.score,weight:20,description:contentData.description,insight:contentData.summary,metrics:contentData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学方法',score:methodData.score,weight:20,description:methodData.description,insight:methodData.summary,metrics:methodData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学素养',score:literacyData.score,weight:15,description:literacyData.description,insight:literacyData.summary,metrics:literacyData.sections.map(s=>[s.name,s.observation,s.status])},
  {name:'教学效果',score:effectData.score,weight:20,description:effectData.description,insight:effectData.summary,metrics:effectData.sections.map(s=>[s.name,s.observation,s.status])}
];
const overallScore = 92.1;
const comparisonScores = {
  course:[88.4,90.6,84.5,88.2,87.8],
  school:[86.2,88.1,80.6,85.4,86.3]
};
const dimensionSections = [attitudeData.sections,contentData.sections,methodData.sections,literacyData.sections,effectData.sections];
const overviewInsights = [
  {id:'highlights',title:'课堂亮点',items:[
    {title:'临床案例主线清晰',description:'以 MYCIN、影像筛查、模拟病历摘要和医疗知识检索串联临床辅助决策，帮助学生把技术流程放回具体医疗问题中理解。'},
    {title:'重视证据与人工复核',description:'影像筛查环节区分模型标记与临床判断，并比较敏感度、特异度及误报漏报；知识检索环节要求核对引用是否真正支持结论。'},
    {title:'融入患者权益与医工协作',description:'小组从临床需求、算法验证和信息安全三个视角评议方案，讨论患者授权、最小必要使用和人工复核责任。'}
  ]},
  {id:'improvements',title:'有待提升',items:[
    {title:'强化学生证据表达',description:'课堂过程呈现教师与学生共九类行为；30 次提问中高阶提问仅 4 次。建议每 15 分钟加入一个开放问题，通过独立思考、同伴交流和全班分享，让学生说明判断依据。'},
    {title:'补齐模型验证练习',description:'影像筛查与知识检索案例已有讲解，学生独立核验的产出仍需增加。建议围绕同一模拟病例提交指标解释、来源核验和人工复核清单，检查知识能否迁移。'},
    {title:'明确课后任务标准',description:'已引导学生比较 MYCIN 与医疗大模型，但提交时间、形式和评价标准尚未明确。建议提供一页方案评议表，并在下次课检查临床价值、证据来源和隐私保护。'}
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
function renderDimensions() {
  $('#dimensions').innerHTML = dimensions.map((d,i) => {
    const comparisons = [['本课程',comparisonScores.course[i]],['全校课程',comparisonScores.school[i]]];
    const comparisonRows = comparisons.map(([label,baseline]) => {
      const difference = d.score-baseline;
      const result = Math.abs(difference)<.05 ? '持平' : `${difference>0?'高':'低'} ${Math.abs(difference).toFixed(1)} 分`;
      return `<div class="dimension-comparison-row"><span>${label} <b>${baseline.toFixed(1)}</b></span><strong class="${difference<0?'is-below':'is-above'}">${result}</strong></div>`;
    }).join('');
    return `<button class="dimension-card" data-dimension="${i}" aria-haspopup="dialog" aria-controls="detail-dialog" aria-label="${d.name} ${d.score.toFixed(1)}分，本课程 ${comparisonScores.course[i].toFixed(1)}分，全校课程 ${comparisonScores.school[i].toFixed(1)}分，查看观测点评分"><span class="card-arrow" aria-hidden="true">↗</span><h3>${d.name}</h3><span class="tag ${i===2?'orange':''}">${i===2?'可提升':'优秀'}</span><strong class="dimension-score">${d.score.toFixed(1)}</strong><p>${d.description}</p><div class="dimension-comparison" aria-hidden="true">${comparisonRows}</div></button>`;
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
  const isRubric = options.kind==='rubric';
  dialog.classList.toggle('rubric-dialog',isRubric);
  if (isRubric) { dialog.removeAttribute('aria-labelledby'); dialog.setAttribute('aria-label','五维观测点评分'); }
  else { dialog.removeAttribute('aria-label'); dialog.setAttribute('aria-labelledby','dialog-title'); }
  $('#dialog-title').textContent = title;
  $('#dialog-eyebrow').textContent = eyebrow;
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
  const sections = dimensionSections[index];
  const rules = rubricData[index];
  const total = rules.reduce((sum,rule)=>sum+rule.score,0);
  if (Math.abs(total-dimension.score)>.05) throw new Error(`${dimension.name}的观测点分值与维度总分不一致`);
  const cards = rules.map((rule,n)=>{
    const section = sections.find(item=>item.id===rule.id);
    if (!section) throw new Error(`缺少观测点：${rule.id}`);
    const attention = /待|可|关注|偏|不足|需/.test(section.status);
    return `<article class="rubric-point-card" aria-labelledby="rubric-point-${index}-${n}"><div class="rubric-point-head"><div><span class="rubric-point-index">观测点 ${String(n+1).padStart(2,'0')}</span><h4 id="rubric-point-${index}-${n}">${escapeHTML(section.name)}</h4></div><div class="rubric-point-score ${rule.score/rule.max<.9?'is-below':''}"><strong>${formatRubricScore(rule.score)}</strong><span> / ${formatRubricScore(rule.max)} 分</span></div></div><div class="rubric-point-fields"><div><span>课堂表现</span><p>${escapeHTML(section.observation)}</p></div><div><span>匹配标准</span><p>${escapeHTML(rule.criterion)}</p></div></div><div class="rubric-point-footer"><span class="rubric-status ${attention?'is-attention':''}">${escapeHTML(section.status)}</span><button type="button" data-rubric-dimension="${index}" data-rubric-target="${escapeHTML(section.id)}" aria-label="查看${escapeHTML(section.name)}详细分析">查看分析 <span aria-hidden="true">↗</span></button></div></article>`;
  }).join('');
  return `<div class="rubric-dimension-summary"><div><h3>${escapeHTML(dimension.name)}</h3><p>计分观测点 ${rules.length} 项 · 维度权重 ${dimension.weight}%</p></div><div class="rubric-dimension-score"><strong>${dimension.score.toFixed(1)}</strong><span> / 100 分</span></div></div><div class="rubric-point-grid">${cards}</div><p class="rubric-note">分项得分为演示拆分，合计与当前维度得分一致；实际评分以正式量表为准。</p>`;
}
function setRubricDimension(index,focusTab=false) {
  if (!Number.isInteger(index) || index<0 || index>=dimensions.length) return;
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
  const tabs = dimensions.map((dimension,i)=>`<button type="button" role="tab" id="rubric-tab-${i}" data-rubric-tab="${i}" aria-controls="rubric-panel" aria-selected="${i===index}" tabindex="${i===index?0:-1}"><span>${escapeHTML(dimension.name)}</span><strong>${dimension.score.toFixed(1)}</strong></button>`).join('');
  openDialog('',`<div id="rubric-panel" role="tabpanel" tabindex="0" aria-labelledby="rubric-tab-${index}"></div>`,'',{kind:'rubric',headerTabs:tabs});
  setRubricDimension(index);
}
function scoringDialog() {
  openDialog('综合得分说明',`<p>综合得分由五个评价维度加权计算，满分 100 分。雷达图中的“本课节”与维度得分使用同一组数据。</p><table class="detail-table"><thead><tr><th>评价维度</th><th>本课节得分</th><th>权重</th></tr></thead><tbody>${dimensions.map(d=>`<tr><td>${d.name}</td><td>${d.score}</td><td>${d.weight}%</td></tr>`).join('')}</tbody></table><h3>综合得分：92.11 → 92.1 分</h3><p>90 分及以上为优秀，80–89.9 分为可提升，80 分以下为需关注。</p><div class="dialog-note">本课程：同一课程课节的示例均值；全校课程：校级课程的示例均值。点击图例可显示或隐藏对比数据。本 DEMO 的分数、时间戳和结论均为演示数据。</div>`,'报告说明');
}
function outlineDialog() {
  const outline = [
    ['课程导入与目标','明确临床辅助决策的应用场景、学习目标与人工复核边界。'],
    ['医疗数据与规则推理','认识病历、影像和检验数据，理解 MYCIN 的规则推理机制。'],
    ['影像筛查与模型验证','结合混淆矩阵辨析敏感度、特异度、误报与漏报。'],
    ['病历摘要与知识检索','练习信息抽取、来源核验与带引用的回答生成。'],
    ['方案评议与课堂小结','从临床价值、证据可靠性和患者隐私评议智慧医疗方案。']
  ];
  openDialog('课堂大纲',`<p class="course-outline-intro">《${escapeHTML(courseData.title)}》· ${escapeHTML(courseData.topic)}</p><ol class="course-outline-list">${outline.map(([title,description],i)=>`<li><span>${String(i+1).padStart(2,'0')}</span><div><strong>${title}</strong><p>${description}</p></div></li>`).join('')}</ol>`,'课程实录 / 课堂大纲');
}
function exportReport() {
  const report = {title:'智慧医疗课堂评价报告',course:courseData.title,topic:courseData.topic,teacher:courseData.teacher,date:courseData.date,courseInfo:courseData,demo:true,score:overallScore,dimensions,rubric:rubricData,overviewInsights,attitude:attitudeData,content:contentData,method:methodData,literacy:literacyData,effect:effectData};
  const blob = new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'});
  const url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url; link.download = '课堂评价报告-智慧医疗-DEMO.json'; document.body.append(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000); toast('报告数据已导出');
}
document.addEventListener('click',event=>{
  const routeLink=event.target.closest('a[href^="#"]');
  if(routeLink && /^#(recording|overview|attitude(?:-(?:basics|attendance|dress|sensitive|body|posture|patrol|management))?|content(?:-(?:goals|challenges|features|practice))?|method(?:-(?:behavior|language|questions|board|interaction|homework|multimedia|teaching-methods))?|literacy(?:-(?:critical|communication|collaboration|values|advanced(?:-[0-2])?))?|effect(?:-(?:participation|monitoring|pyramid|anomalies|actions|expressions))?)$/.test(routeLink.getAttribute('href'))) {
    event.preventDefault();navigate(routeLink.getAttribute('href'));return;
  }
  const target = event.target.closest('button, [data-dimension]');
  if (!target) return;
  if (target.dataset.rubricTab !== undefined) { setRubricDimension(Number(target.dataset.rubricTab)); return; }
  if (target.dataset.rubricTarget !== undefined) {
    const route = dimensionRoutes[Number(target.dataset.rubricDimension)];
    if (route) { $('#detail-dialog').close();navigate(`#${route}-${target.dataset.rubricTarget}`); }
    return;
  }
  if (target.dataset.dimension !== undefined) return dimensionDialog(Number(target.dataset.dimension));
  if (target.dataset.series !== undefined) { const i=Number(target.dataset.series); if(shownSeries[i] && shownSeries.filter(Boolean).length===1) return toast('至少保留一组对比数据'); shownSeries[i]=!shownSeries[i]; target.classList.toggle('selected',shownSeries[i]); target.setAttribute('aria-pressed',String(shownSeries[i])); renderRadar(); return; }
  switch(target.dataset.action) {
    case 'close': $('#detail-dialog').close(); break;
    case 'scoring': scoringDialog(); break;
    case 'course': navigate('#recording'); break;
    case 'outline': outlineDialog(); break;
    case 'export': openDialog('导出课堂评价报告',`<p>可将当前报告导出为数据文件，或使用浏览器打印功能保存为 PDF。导出内容包含当前报告中的示例评价数据和改进建议。</p><div class="dialog-actions"><button class="secondary-button" data-action="export-json">下载报告数据</button><button class="primary-button" data-action="print">打印 / 保存 PDF</button></div>`,'报告导出');break;
    case 'export-json':exportReport();$('#detail-dialog').close();break;
    case 'print':$('#detail-dialog').close();window.print();break;
  }
});
document.addEventListener('keydown',event=>{
  const tab = event.target.closest?.('#detail-dialog [data-rubric-tab]');
  if (!tab || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
  event.preventDefault();
  const current = Number(tab.dataset.rubricTab);
  const next = event.key==='Home' ? 0 : event.key==='End' ? dimensions.length-1 : (current+(event.key==='ArrowRight'?1:-1)+dimensions.length)%dimensions.length;
  setRubricDimension(next,true);
});
$('#detail-dialog').addEventListener('click',event=>{if(event.target===$('#detail-dialog')){const r=event.target.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)event.target.close();}});
function navigate(hash) {
  if(location.hash!==hash) history.pushState(null,'',hash);
  renderRoute(true);
}
function renderRoute(scroll=false) {
  const isAttitude=/^#attitude(?:-(basics|attendance|dress|sensitive|body|posture|patrol|management))?$/.test(location.hash);
  const isContent=/^#content(?:-(goals|challenges|features|practice|depth-breadth|knowledge-errors))?$/.test(location.hash);
  const isMethod=/^#method(?:-(behavior|language|questions|board|interaction|homework|multimedia|teaching-methods))?$/.test(location.hash);
  const isLiteracy=/^#literacy(?:-(critical|communication|collaboration|values|advanced(?:-[0-2])?))?$/.test(location.hash);
  const isEffect=/^#effect(?:-(participation|monitoring|pyramid|anomalies|actions|expressions))?$/.test(location.hash);
  const page=location.hash==='#recording'?'recording':isAttitude?'attitude':isContent?'content':isMethod?'method':isEffect?'effect':isLiteracy?'literacy':'overview';
  if($('#detail-dialog').open) $('#detail-dialog').close();
  ['recording','overview','attitude','content','method','literacy','effect'].forEach(id=>{$('#'+id).hidden=id!==page;});
  document.querySelectorAll('.topbar nav a').forEach(link=>{
    const active=link.getAttribute('href')==='#'+page;
    link.classList.toggle('active',active);
    if(active) link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  });
  document.title=`${courseData.title} · ${{recording:'课程实录',overview:'报告总览',attitude:'教学态度',content:'教学内容',method:'教学方法',literacy:'教学素养',effect:'教学效果'}[page]} · 课堂评价报告`;
  if(scroll) {
    const target=page!=='overview' && location.hash!=='#'+page?document.getElementById(location.hash.slice(1)):null;
    if(target) target.scrollIntoView({block:'start',behavior:'instant'});else window.scrollTo({top:0,behavior:'instant'});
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
document.querySelector('.course-name')?.textContent && (document.querySelector('.course-name').textContent=`《${courseData.title}》`);
document.querySelector('.course-meta').innerHTML=[courseData.teacher,courseData.college,`${courseData.className}（应到 ${courseData.attendance.expected} 人 · 实到 ${courseData.attendance.present} 人）`,courseData.schedule].map(value=>`<span>${escapeHTML(value)}</span>`).join('');
renderOverviewInsights();renderDimensions();renderRadar();initAttitude({openDialog});initContent({openDialog,navigate});initMethod({openDialog});initEffect({openDialog});initLiteracy({openDialog});initRecording({openDialog,toast});initAiAssistant({toast});renderRoute(/^#literacy-/.test(location.hash));

installVerifiedAsr(verifiedRecording,verifiedTime);
