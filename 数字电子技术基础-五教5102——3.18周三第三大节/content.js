import {contentData as data} from './content-data.js?v=subject-time-v2';
import {renderDimensionSummary} from './dimension-summary.js?v=rules-761l-20261225';
import {initGoalEvidenceDrawer} from './goal-evidence.js?v=rules-761l-20261225';
import {initContentEvidenceDrawer} from './content-evidence.js?v=rules-761l-20261225';
import {initAnalysisEvidenceDrawer} from './analysis-evidence.js?v=rules-761l-20261225-evidence-index-v1';
import {recordingData} from './recording-data.js?v=rules-761l-20261225';
import {initEvidenceListOverflow} from './evidence-list-overflow.js?v=rules-761l-20261225';

data.depthBreadth = Array.isArray(data.depthBreadth) ? data.depthBreadth.slice(0, 20) : [];

const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset = name => `assets/figma/content-${name}.svg`;
const note = '';
const depthExplanations={
  '记忆':'讲解知识的名称、定义、特征或基本结论。',
  '运用':'结合具体情境，解释或示范如何运用概念、程序或原理解决问题。',
  '发现':'展开比较、推理、验证或归纳过程，呈现如何得出新的概念、方法或规律。'
};
const timeSeconds=value=>String(value).split(':').map(Number).reduce((total,part)=>total*60+part,0);
function practiceEvidenceTopics(){
  return data.practice.map(practice=>{
    let exampleIndex=0;
    const cases=practice.examples.map(example=>({
      title:example.text,
      type:example.type,
      asrRows:(example.asrTimes??[example.time]).map(time=>({
        time,
        text:recordingData.transcript.find(row=>row.time===timeSeconds(time))?.text||'',
        exampleIndex:exampleIndex++
      }))
    })).filter(item=>item.asrRows.some(row=>String(row.text||'').trim()));
    return {title:practice.knowledge,cases,examples:cases.flatMap(item=>item.asrRows)};
  });
}
function renderPracticeEvidence(topic,groupIndex,topicIndex){
  return `<div class="practice-evidence-cases">${topic.cases.map(item=>`<article class="practice-evidence-case"><div class="practice-evidence-asr">${item.asrRows.filter(row=>String(row.text||'').trim()).map(row=>`<button type="button" class="goal-evidence-item practice-evidence-row" data-evidence-time="${timeSeconds(row.time)}" data-group="${groupIndex}" data-topic="${topicIndex}" data-example="${row.exampleIndex}" aria-label="播放 ${row.time} 的课堂原文"><span class="goal-evidence-item-meta"><span class="goal-evidence-play" aria-hidden="true">▶</span><time>${escapeHTML(row.time)}</time></span><span class="goal-evidence-quote">${escapeHTML(row.text)}</span></button>`).join('')}</div></article>`).join('')}</div>`;
}
function outcomeMap(kind) {
  const goals=kind==='goals';
  if(goals&&!data.goalGroups.length) return '<div class="method-raw-unavailable">本课堂未识别到教师明确呈现的教学目标，无法评估。</div>';
  if(!goals&&!data.challenges.length) return '<div class="method-raw-unavailable">本课堂未识别到教师显性呈现的教学重难点，无法评估。</div>';
  const goalGroups=[...data.goalGroups];
  ['知识目标','能力目标','素质目标'].forEach(title=>{if(!goalGroups.some(group=>group.title===title))goalGroups.push({title,items:[]});});
  const groups=goals?goalGroups:[
    {title:'重点',items:data.challenges.slice(0,3).map(text=>({text:text.replace(/^重点：/,'')}))},
    {title:'难点',items:data.challenges.slice(3).map(text=>({text:text.replace(/^难点：/,'')}))}
  ];
  const title=goals?'教学目标':'教学重难点';
  const branch=`<svg focusable="false" aria-hidden="true"><defs><linearGradient id="content-branch-${kind}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="120"><stop stop-color="#1d70f2"/><stop offset=".58" stop-color="#8ab7fa"/><stop offset="1" stop-color="#d6e5ff"/></linearGradient></defs><g fill="none" stroke="url(#content-branch-${kind})" stroke-width="10" opacity=".72" stroke-linecap="butt" stroke-linejoin="round"><path class="content-outcome-trunk"/>${groups.map(()=>'<path class="content-outcome-branch"/>').join('')}</g></svg>`;
  return `<div class="content-outcome ${goals?'is-triple':'is-pair'}" role="group" aria-label="${title}">
    <div class="content-outcome-branches" aria-hidden="true">${branch}</div>
    <div class="content-outcome-groups">${groups.map((group,groupIndex)=>`<div class="content-outcome-group"><div class="content-card-heading"><h3>${group.title}</h3><span class="content-card-count">${group.items.length} 条</span></div><div class="content-outcome-items">${group.items.map((item,itemIndex)=>{
      const index=goals?groupIndex:groupIndex*3+itemIndex;
      return `<button type="button" class="content-outcome-item" data-content-node="${kind}" data-index="${index}" aria-label="查看${title}：${escapeHTML(item.text)}"><span class="content-outcome-text">${escapeHTML(item.text)}</span></button>`;
    }).join('')}</div></div>`).join('')}</div>
  </div>`;
}
function alignOutcomeBranches(root) {
  const resizeObserver = new ResizeObserver(entries => {
    entries.forEach(({target:outcome}) => {
      const branch = outcome.querySelector('.content-outcome-branches');
      const svg = branch.querySelector('svg');
      const {width,height,left} = branch.getBoundingClientRect();
      if (!width || !height) return;

      const center = width / 2;
      const groups = [...outcome.querySelectorAll('.content-outcome-group')];
      const paths = svg.querySelectorAll('.content-outcome-branch');
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      svg.querySelector('linearGradient').setAttribute('y2',height);
      const targets = groups.map(group => {
        const rect = group.getBoundingClientRect();
        return rect.left + rect.width / 2 - left;
      });
      const innerY = 42;
      const outerY = height - 40;
      const radius = 40;
      const branches = targets.map(target => {
        const dx = target - center;
        if (Math.abs(dx) < 1) return null;
        const diagonal = Math.hypot(dx, outerY - innerY);
        const unitX = dx / diagonal;
        const unitY = (outerY - innerY) / diagonal;
        const tangent = radius * Math.tan(Math.acos(unitY) / 2);
        const sweepIn = dx > 0 ? 0 : 1;
        const sweepOut = dx > 0 ? 1 : 0;
        return {
          tangent,
          path: `M${center} ${innerY - tangent}
            A${radius} ${radius} 0 0 ${sweepIn} ${center + unitX * tangent} ${innerY + unitY * tangent}
            L${target - unitX * tangent} ${outerY - unitY * tangent}
            A${radius} ${radius} 0 0 ${sweepOut} ${target} ${outerY + tangent}
            V${height}`
        };
      });
      const firstBranch = branches.find(Boolean);
      svg.querySelector('.content-outcome-trunk').setAttribute('d',`M${center} 0 V${groups.length%2 ? height : innerY - firstBranch.tangent}`);
      targets.forEach((target,index) => {
        paths[index].setAttribute('d', branches[index]?.path || '');
      });
    });
  });
  root.querySelectorAll('.content-outcome').forEach(outcome => resizeObserver.observe(outcome));
}
// 页面批注整改六（Grace 2026-12-25）：页面 aria 与可见 copy 一律用总结性语句（summary，缺省回落 text——practice 的 text 即总结），
// 逐字 ASR 只进证据弹窗（弹窗数据经 recordingData.transcript 取数）。
function exampleRows(examples,kind,index) {
  return `<div class="content-examples">${examples.length?examples.map((e,i)=>{const label=e.summary??e.text;return `<button class="content-example" data-content-example="${kind}" data-index="${index}" data-example="${i}" aria-label="查看${e.time}${e.type?`${escapeHTML(e.type)}类`:''}课堂证据：${escapeHTML(label)}"><span class="content-time"><img src="${asset('img')}" width="14" height="14" alt=""><time>${e.time}</time></span><span class="content-example-copy">${escapeHTML(label)}</span>${e.type?`<span class="content-example-type is-${e.type==='生活'?'life':'production'}">${escapeHTML(e.type)}</span>`:''}</button>`;}).join(''):'<span class="method-raw-unavailable">未识别到相关证据。</span>'}</div>`;
}
function depthBreadthTable() {
  const levels=['记忆','运用','发现'];
  const grouped=levels.map(level=>data.depthBreadth.map((point,index)=>({point,index})).filter(({point})=>point.depth===level));
  const rows=levels.map((level,rowIndex)=>`<tr>${rowIndex===0?`<td class="content-depth-scale" rowspan="${levels.length}"><div class="content-depth-scale-content"><span>浅</span><span class="content-depth-arrow" aria-hidden="true"></span><span>深</span></div></td>`:''}<th scope="row"><span class="content-depth-level is-${level==='记忆'?'memory':level==='运用'?'application':'discovery'}" title="${depthExplanations[level]}">${level}</span></th><td><div class="content-depth-points">${grouped[rowIndex].length?grouped[rowIndex].map(({point,index})=>`<button type="button" class="content-depth-table-point" data-depth-index="${index}" aria-label="查看知识点${escapeHTML(point.title)}，讲解层级${level}">${escapeHTML(point.title)}</button>`).join(''):'<span class="content-depth-empty">未涉及</span>'}</div></td></tr>`).join('');
  return `<div class="content-depth-table-wrap"><table class="content-depth-table"><caption class="sr-only">内容深度与广度：从浅到深展示各层级知识点</caption><colgroup><col class="content-depth-scale-col"><col class="content-depth-level-col"><col></colgroup><thead><tr><th scope="col">深度</th><th scope="col">层级</th><th scope="col">广度</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function knowledgeErrorCards() {
  return `<div class="content-depth-grid content-error-grid">${data.knowledgeErrors.map((error,index)=>`<button type="button" class="content-depth-card content-error-card" data-error-index="${index}" aria-label="查看 ${escapeHTML(error.time)} 的知识性错误：${escapeHTML(error.title)}"><span class="content-time content-depth-time"><img src="${asset('img')}" width="14" height="14" alt=""><time>${escapeHTML(error.time)}</time></span><strong>${escapeHTML(error.title)}</strong><span class="content-error-source ${error.source==='PPT'?'is-ppt':'is-asr'}">${escapeHTML(error.source)}</span></button>`).join('')}</div>`;
}
export function initContent({openDialog,navigate}) {
  const root=document.querySelector('#content');
  const openGoalEvidence=initGoalEvidenceDrawer({goals:data.goals,goalGroups:data.goalGroups});
  const openContentEvidence=initContentEvidenceDrawer({depthBreadth:data.depthBreadth,knowledgeErrors:data.knowledgeErrors});
  // 3.18 未识别到教学重难点，证据时间随数据为空；如后续补充证据，在此按"每条 3 个时间点"配置。
  const challengeTimes=[];
  const openChallengeEvidence=initAnalysisEvidenceDrawer({id:'content-challenge',title:'教学重难点',groups:['重点','难点'].map((label,groupIndex)=>({label,topics:data.challenges.slice(groupIndex*3,groupIndex*3+3).map((title,topicIndex)=>({title:title.replace(/^(重点|难点)：/,''),examples:challengeTimes[groupIndex*3+topicIndex].map(time=>({time,text:recordingData.transcript.find(row=>row.time===time)?.text||''}))}))}))});
  const openFeatureEvidence=initAnalysisEvidenceDrawer({id:'content-feature',title:'学科特点',groups:data.features.map(feature=>({label:feature.name,topics:[{title:feature.name,examples:feature.examples.map(example=>({
    ...example,
    asr:recordingData.transcript.find(row=>row.time===example.time.split(':').map(Number).reduce((total,part)=>total*60+part,0))?.text||example.text
  }))}]}))});
  const openPracticeEvidence=initAnalysisEvidenceDrawer({id:'content-practice',title:'理论联系实际',showTabs:false,scrollToCaseOnOpen:true,groups:[{label:'知识',topics:practiceEvidenceTopics()}],renderTopic:renderPracticeEvidence});
  const summaryMetrics=[
    {value:data.goals.length,unit:'项',label:'教学目标',target:'goals'},
    {value:data.challenges.length,unit:'项',label:'教学重难点',target:'challenges'},
    {value:data.practice.reduce((total,practice)=>total+practice.examples.length,0),unit:'次',label:'理论联系实际',target:'practice'},
    {value:data.depthBreadth.length,unit:'个',label:'内容深度与广度',target:'depth-breadth'},
    {value:data.knowledgeErrors.length,unit:'处',label:'知识性错误',target:'knowledge-errors',tone:data.knowledgeErrors.length?'attention':''},
    {value:data.features.reduce((total,feature)=>total+feature.examples.length,0),unit:'次',label:'学科特点',target:'features'}
  ];
  const contents={
    goals:outcomeMap('goals'),
    challenges:outcomeMap('challenges'),
    features:`<div class="content-feature-grid">${data.features.map((f,i)=>`<article class="content-detail-card"><div class="content-card-heading"><h3>${escapeHTML(f.name)}</h3><span class="content-card-count">${f.examples.length} 次</span></div>${exampleRows(f.examples,'features',i)}</article>`).join('')}</div>`,
    practice:`<div class="content-practice-grid">${data.practice.map((p,i)=>`<article class="content-detail-card"><span class="content-label">知识</span><div class="content-card-heading"><h3>${escapeHTML(p.knowledge)}</h3><span class="content-card-count">${p.examples.length} 次</span></div><span class="content-label">案例</span>${exampleRows(p.examples,'practice',i)}</article>`).join('')}</div>`,
    'depth-breadth':depthBreadthTable(),
    'knowledge-errors':knowledgeErrorCards()
  };
  // 页面批注整改（Grace 2026-12-24 22:23）：教学目标/教学重难点无识别数据时整板块不渲染（「无法评估」空态与板块一并隐藏，改进建议已由总览「可提升」承载）；
  // 理论联系实际不渲染零案例的分组（实践环节 0 条不生成卡片，平台未识别即不显示）。
  const visibleSections=data.sections.filter(s=>!(s.id==='practice'&&!data.practice.some(p=>p.examples.length)));
  root.innerHTML=`${renderDimensionSummary({id:'content',title:'教学内容',score:data.score,summary:data.summary,metrics:summaryMetrics})}
    ${visibleSections.map(s=>`<section class="card section" id="content-${s.id}" aria-labelledby="content-${s.id}-title"><div class="section-heading"><h2 id="content-${s.id}-title">${s.name}</h2></div><div class="attitude-insight"><img src="${asset('img111111')}" width="16" height="16" alt=""><p>${s.id==='goals'&&data.goals.length?`共呈现 ${data.goals.length} 个教学目标。`:''}${s.summary}</p></div>${contents[s.id]}</section>`).join('')}
    <footer><span><span class="status-dot"></span>课堂评价报告由人工智能生成，仅供参考</span><a class="text-button muted" href="#overview">返回报告总览 ↑</a></footer>`;
  initEvidenceListOverflow(root);
  alignOutcomeBranches(root);
  root.addEventListener('click',event=>{
    const button=event.target.closest('[data-content-node],[data-content-all],[data-content-example],[data-depth-index],[data-error-index]');
    if(!button) return;
    if(button.dataset.errorIndex!==undefined) {
      openContentEvidence('error',Number(button.dataset.errorIndex));
      return;
    }
    if(button.dataset.depthIndex!==undefined) {
      openContentEvidence('depth',Number(button.dataset.depthIndex));
      return;
    }
    const {contentNode,contentAll,contentExample,index,example}=button.dataset;
    if(contentNode || contentAll) {
      const kind=contentNode||contentAll, section=data.sections.find(s=>s.id===kind);
      if(kind==='goals') {openGoalEvidence(contentNode?Number(index):0);return;}
      if(kind==='challenges'){const target=contentNode?Number(index):0;openChallengeEvidence(Math.floor(target/3),target%3);return;}
      const items=contentNode?[data[kind][Number(index)]]:data[kind];
      openDialog(contentNode?`${section.name} · ${Number(index)+1}`:section.name,`<ol class="content-dialog-list" ${contentNode?`start="${Number(index)+1}"`:''}>${items.map(t=>`<li>${escapeHTML(t)}</li>`).join('')}</ol><h3>分析与建议</h3><p>${section.summary}</p>${note}`,'教学内容 / '+section.name);
      return;
    }
    const group=data[contentExample][Number(index)],record=group.examples[Number(example)];
    if(contentExample==='features'){openFeatureEvidence(Number(index),0,Number(example));return;}
    if(contentExample==='practice'){
      const firstAsrIndex=group.examples.slice(0,Number(example)).reduce((total,item)=>total+(item.asrTimes?.length??1),0);
      openPracticeEvidence(0,Number(index),firstAsrIndex);
      return;
    }
    const title=contentExample==='features'?group.name:'理论联系实际';
    openDialog(`${title} · 课堂证据`,`<div class="content-evidence-time"><img src="${asset('img')}" width="14" height="14" alt=""><time>${record.time}</time><span>课堂时间点</span>${record.type?`<span class="content-example-type is-${record.type==='生活'?'life':'production'}">${escapeHTML(record.type)}</span>`:''}</div>${group.knowledge?`<h3>关联知识</h3><p>${group.knowledge}</p>`:''}<h3>课堂记录</h3><p>${record.text}</p>${note}`,'教学内容 / '+title);
  });
}
