import {literacyData as data} from './literacy-data.js?v=reviewed-literacy-v1';
import {renderDimensionSummary} from './dimension-summary-runtime.js?v=dimension-title-24-20261211';
import {initEvidenceListOverflow} from './evidence-list-overflow-runtime.js';
import {initAnalysisEvidenceDrawer} from './analysis-evidence-runtime.js?v=asr-v2';
import {recordingData} from './recording-data.js?lecture12-rebuild=5';

const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset = name => `assets/figma/literacy-${name}.svg`;
const note = '';
const civicAsr=Object.fromEntries(data.civic.items.flatMap(item=>item.examples.map(e=>[e.time,e.asr])));
const advancedAsr=Object.fromEntries(data.advanced.items.flatMap(item=>item.examples.map(e=>[e.time,e.asr])));
const summaryText=example=>example.summary||({'00:14:00':'用衰变能量级检查计算结果，培养科学自查习惯。','00:26:00':'通过追问基态判定依据，强调结论需要数据验证。','00:27:00':'要求查表核对母核、子核和α粒子的基态质量过剩。','00:33:00':'用不同核素的衰变能范围说明数量级判断。','00:41:00':'结合科学家事迹拓展核物理学习视野。','00:59:00':'介绍我国中子源设施及其材料结构研究应用。','01:13:00':'联系地浸采铀现场，说明长半衰期与放射性活度的关系。'}[example.time]||example.text);

// 页面批注整改（Grace 第十轮，规则 §5.1 行 152 / §11 阶段五行 412）：报告页正文不直接显示 ASR 原话，改为计数/归纳总结 + 证据入口；ASR 逐字原话仅保留于证据抽屉（证据弹窗）。时间标签统一 hh:mm。
function literacyEvidenceButton(name,index,kind,count){
 return '<button type="button" class="literacy-card-evidence" data-literacy-'+kind+'="'+index+'" data-example="0" aria-label="查看'+escapeHTML(name)+'课堂证据，共 '+count+' 条">查看课堂证据 <span aria-hidden="true">›</span></button>';
}
function civicCard(item,index){
 const rows=item.examples.map((example,exampleIndex)=>'<button type="button" class="content-example literacy-evidence-row" data-literacy-civic="'+index+'" data-example="'+exampleIndex+'"><span class="content-time"><time>'+escapeHTML(example.time)+'</time></span><span class="content-example-copy">'+escapeHTML(example.evidenceTitle)+'</span><span class="content-example-type is-civic" data-category="'+escapeHTML(example.category)+'">'+escapeHTML(example.category)+'</span></button>').join('');
 return '<article class="content-detail-card"><div class="content-card-heading"><h3>'+escapeHTML(item.name)+'</h3><span class="content-card-count">'+item.examples.length+' 条</span></div>'+(item.examples.length?'<div class="content-examples">'+rows+'</div>':'<p class="content-depth-empty">本节课未检测到相关内容。</p>')+'</article>';
}
function advancedCard(item,index){
 const rows=item.examples.map((example,exampleIndex)=>'<button type="button" class="content-example literacy-evidence-row" data-literacy-advanced="'+index+'" data-example="'+exampleIndex+'"><span class="content-time"><time>'+escapeHTML(example.time)+'</time></span><span class="content-example-copy">'+escapeHTML(example.evidenceTitle)+'</span></button>').join('');
 const body=item.examples.length?'<p class="literacy-card-summary">'+escapeHTML(item.summary)+'</p><div class="content-examples">'+rows+'</div>':'<button type="button" class="literacy-advanced-empty" data-literacy-advanced="'+index+'" data-example="0" aria-label="查看'+escapeHTML(item.name)+'：'+escapeHTML(item.empty)+'">'+escapeHTML(item.empty)+'</button>';
 return '<article class="content-detail-card" id="literacy-advanced-'+index+'"><div class="content-card-heading"><h3>'+escapeHTML(item.name)+'</h3><span class="content-card-count">'+item.examples.length+' 条</span></div>'+body+'</article>';
}
function civicSection(){
 return '<section class="card section" id="literacy-values" aria-labelledby="literacy-values-title"><div class="section-heading"><h2 id="literacy-values-title">'+escapeHTML(data.civic.title)+'</h2></div><div class="attitude-insight"><img src="'+asset('ai')+'" width="16" height="16" alt=""><p>'+escapeHTML((data.civic.items.find(item => item.name.includes('丰富性')) || data.civic.items[0])?.examples?.length ? data.civic.summary : '建议教师在教学中融入家国情怀、社会责任、文化自信等育人元素，实现知识传授、能力培养与价值引领的有机统一。')+'</p></div><div class="content-feature-grid">'+data.civic.items.map(civicCard).join('')+'</div></section>';
}

export function initLiteracy({openDialog}) {
  const root=document.querySelector('#literacy');
  const openCivicEvidence=initAnalysisEvidenceDrawer({id:'literacy-civic',title:'课程思政',groups:data.civic.items.map(item=>({label:item.name,topics:item.examples.map(example=>({title: example.evidenceTitle,tag:example.category,examples:[{time:example.time,asr:civicAsr[example.time]}]}))}))});
  const skillSections=data.sections.filter(section=>section.id!=='values');
  const openSkillEvidence=initAnalysisEvidenceDrawer({id:'literacy-skills',title:'教学素养',groups:skillSections.map(section=>({label:section.name,topics:section.examples.map(example=>({title: example.evidenceTitle,examples:[{time:example.time,asr:recordingData.transcript.find(row=>row.time===example.time.split(':').map(Number).reduce((total,part)=>total*60+part,0))?.text||example.text}]}))}))});
  const openAdvancedEvidence=initAnalysisEvidenceDrawer({id:'literacy-advanced',title:data.advanced.title,groups:data.advanced.items.map(item=>({label:item.name,topics:item.examples.length?item.examples.map(example=>({title: example.evidenceTitle,examples:[{time:example.time,asr:advancedAsr[example.time]}]})):[{title:item.empty,examples:[]}]}))});
  const civicRichness=data.civic.items.find(item=>/丰富性/.test(item.name))||data.civic.items[0];
  const civicRichnessCount=civicRichness?.examples?.length||0;
  const summaryMetrics=[
    {value:civicRichnessCount,unit:'次',label:'课程思政',target:'values'},
    ...data.advanced.items.map((item,index)=>({value:item.examples.length,unit:'项',label:item.name,target:'advanced-'+index})),
    ...['critical','communication','collaboration'].map(id=>{const section=data.sections.find(item=>item.id===id);return {value:section.examples.length,unit:'次',label:section.name,target:id};})
  ];
  root.innerHTML=`${renderDimensionSummary({id:'literacy',title:'教学素养',score:data.score,summary:data.summary,metrics:summaryMetrics})}
    <section class="card section" aria-labelledby="literacy-analysis-title">
      <div class="section-heading"><h2 id="literacy-analysis-title">教学素养</h2></div>
      <div class="attitude-insight"><img src="${asset('ai')}" width="16" height="16" alt=""><p>${data.insight}</p></div>
      <div class="literacy-skill-grid">${skillSections.map(s=>`<article class="content-detail-card" id="literacy-${s.id}" aria-labelledby="literacy-${s.id}-title">
        <div class="content-card-heading"><h3 id="literacy-${s.id}-title">${s.name}</h3><span class="content-card-count">${s.examples.length} 条</span></div><p class="literacy-card-summary">${s.id==='collaboration' && !s.examples.length ? '课堂缺乏小组协作任务，不利于培养学生团队合作的能力，建议设置小组学习任务或项目，培养学生有效沟通、协作解决问题的能力。' : s.id==='communication' && !s.examples.length ? '本课节为学生提供的口头或书面表达观点的机会较少，建议增加互动环节，鼓励学生清晰、准确、有条理地表达自己的理解和见解。' : s.summary}</p>
        ${s.examples.length?`<div class="content-examples">${s.examples.map((example,exampleIndex)=>`<button type="button" class="content-example literacy-evidence-row" data-literacy-example="${s.id}" data-example="${exampleIndex}"><span class="content-time"><time>${escapeHTML(example.time)}</time></span><span class="content-example-copy">${escapeHTML(example.evidenceTitle)}</span></button>`).join('')}</div>`:''}
      </article>`).join('')}</div>
    </section>
    <section class="card section" id="literacy-advanced" aria-labelledby="literacy-advanced-title">
      <div class="section-heading"><h2 id="literacy-advanced-title">${escapeHTML(data.advanced.title)}</h2></div>
      <div class="attitude-insight"><img src="${asset('ai')}" width="16" height="16" alt=""><p>${escapeHTML(data.advanced.summary)}</p></div>
      <div class="literacy-advanced-grid"></div>
    </section>
    <footer><span><span class="status-dot"></span>课堂评价报告由人工智能生成，仅供参考</span><a class="text-button muted" href="#overview">返回报告总览 ↑</a></footer>`;
  root.querySelector('[aria-labelledby="literacy-analysis-title"]').insertAdjacentHTML('beforebegin',civicSection());
  root.querySelector('.literacy-advanced-grid').innerHTML=data.advanced.items.map(advancedCard).join('');
  initEvidenceListOverflow(root);
  root.addEventListener('click',event=>{
    const button=event.target.closest('[data-literacy-example],[data-literacy-civic],[data-literacy-advanced]');
    if(!button) return;
    if(button.dataset.literacyCivic!==undefined){openCivicEvidence(Number(button.dataset.literacyCivic),Number(button.dataset.example),0);return;}
    if(button.dataset.literacyAdvanced!==undefined){
      openAdvancedEvidence(Number(button.dataset.literacyAdvanced),Number(button.dataset.example),0);return;
    }

    const sectionIndex=skillSections.findIndex(section=>section.id===button.dataset.literacyExample);
    if(sectionIndex>=0)openSkillEvidence(sectionIndex,Number(button.dataset.example),0);
  });
}
