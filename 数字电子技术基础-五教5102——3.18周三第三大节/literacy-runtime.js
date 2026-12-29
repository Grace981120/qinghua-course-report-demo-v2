import {literacyData as data} from './literacy-data.js?v=reviewed-literacy-v1';
import {renderDimensionSummary} from './dimension-summary-runtime.js?v=rules-761l-20261225';
import {initEvidenceListOverflow} from './evidence-list-overflow-runtime.js?v=rules-761l-20261225';
import {initAnalysisEvidenceDrawer} from './analysis-evidence-runtime.js?v=asr-v2';
import {recordingData} from './recording-data.js?v=rules-761l-20261225';

const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset = name => `assets/figma/literacy-${name}.svg`;
const note = '';
const civicAsr=Object.fromEntries(data.civic.items.flatMap(item=>item.examples.map(e=>[e.time,e.text])));
const advancedAsr=Object.fromEntries(data.advanced.items.flatMap(item=>item.examples.map(e=>[e.time,e.text])));

// 页面批注整改（Grace 2026-12-24 批注四，规则 §11 阶段五行 412）：报告页正文不直接显示 ASR 原话，改为显示总结；ASR 逐字原话仅保留于证据抽屉（证据弹窗）。
// 高阶性/创新性/挑战度卡：计数 + 分类总结（literacy-data.js summary，与评分表计数一致）+ 证据入口；课程思政卡：计数 + 证据入口（总结由 section summary 承载）；表达能力卡（asrExamples）：总结 + 证据入口。
function literacyEvidenceButton(name,index,kind,count){
 return '<button type="button" class="literacy-card-evidence" data-literacy-'+kind+'="'+index+'" data-example="0" aria-label="查看'+escapeHTML(name)+'课堂证据，共 '+count+' 条">查看课堂证据 <span aria-hidden="true">›</span></button>';
}
function civicCard(item,index){
 const rows=item.examples.map((example,exampleIndex)=>`<button type="button" class="content-example literacy-civic-example" data-literacy-civic="${index}" data-example="${exampleIndex}" aria-label="查看${escapeHTML(item.name)} ${escapeHTML(example.time)}课堂证据"><span class="content-time"><img src="${asset('clock')}" width="14" height="14" alt=""><time>${escapeHTML(example.time)}</time></span><span class="content-example-copy">${escapeHTML(example.evidenceTitle)}</span><span class="literacy-civic-category">${escapeHTML(example.category||'课程思政')}</span></button>`).join('');
 return `<article class="content-detail-card"><div class="content-card-heading"><h3>${escapeHTML(item.name)}</h3><span class="content-card-count">${item.examples.length} 条</span></div><div class="content-examples literacy-civic-examples">${rows}</div></article>`;
}
function advancedCard(item,index){
 const rows=item.examples.map((example,exampleIndex)=>`<button type="button" class="content-example literacy-advanced-example" data-literacy-advanced="${index}" data-example="${exampleIndex}" aria-label="查看${escapeHTML(item.name)} ${escapeHTML(example.time)}课堂证据"><span class="content-time"><img src="${asset('clock')}" width="14" height="14" alt=""><time>${escapeHTML(example.time)}</time></span><span class="content-example-copy">${escapeHTML(example.evidenceTitle)}</span></button>`).join('');
 const body=item.examples.length?`<div class="content-examples literacy-advanced-examples">${rows}</div>`:`<button type="button" class="literacy-advanced-empty" data-literacy-advanced="${index}" data-example="0" aria-label="查看${escapeHTML(item.name)}：${escapeHTML(item.empty)}">${escapeHTML(item.empty)}</button>`;
 return `<article class="content-detail-card" id="literacy-advanced-${index}"><div class="content-card-heading"><h3>${escapeHTML(item.name)}</h3><span class="content-card-count">${item.examples.length} 条</span></div>${body}</article>`;
}
function civicSection(){
 return '<section class="card section" id="literacy-values" aria-labelledby="literacy-values-title"><div class="section-heading"><h2 id="literacy-values-title">'+escapeHTML(data.civic.title)+'</h2></div><div class="attitude-insight"><img src="'+asset('ai')+'" width="16" height="16" alt=""><p>'+escapeHTML((data.civic.items.find(item => item.name.includes('丰富性')) || data.civic.items[0])?.examples?.length ? data.civic.summary : '建议教师在教学中融入家国情怀、社会责任、文化自信等育人元素，实现知识传授、能力培养与价值引领的有机统一。')+'</p></div><div class="content-feature-grid">'+data.civic.items.map(civicCard).join('')+'</div></section>';
}

export function initLiteracy({openDialog}) {
  const root=document.querySelector('#literacy');
  const openCivicEvidence=initAnalysisEvidenceDrawer({id:'literacy-civic',title:'课程思政',groups:data.civic.items.map(item=>({label:item.name,topics:item.examples.map(example=>({title: example.evidenceTitle,tag:example.category,examples:[{time:example.time,asr:civicAsr[example.time]}]}))}))});
  const skillSections=data.sections.filter(section=>section.id!=='values');
  const openSkillEvidence=skillSections.map(section=>initAnalysisEvidenceDrawer({id:`literacy-${section.id}-evidence`,title:section.name,groups:[{label:section.name,topics: section.examples.map(example => ({title: example.evidenceTitle, examples: [(example=>({time:example.time,asr:recordingData.transcript.find(row=>row.time===example.time.split(':').map(Number).reduce((total,part)=>total*60+part,0))?.text||example.text}))(example)]}))}]}));
  const openAdvancedEvidence=data.advanced.items.map(item=>initAnalysisEvidenceDrawer({id:`literacy-advanced-${item.name}`,title:item.name,groups:[{label:item.name,topics: item.examples.map(example => ({title: example.evidenceTitle, examples: [(example=>({time:example.time,asr:advancedAsr[example.time]||example.text}))(example)]}))}]}));
  const civicRichnessCount=data.civic.items.length?1:0;
  const summaryMetrics=[
    {value:civicRichnessCount,unit:'个',label:'课程思政情境',target:'values'},
    ...data.advanced.items.map((item,index)=>({value:item.examples.length,unit:'项',label:item.name,target:'advanced-'+index})),
    ...['critical','communication','collaboration'].map(id=>{const section=data.sections.find(item=>item.id===id);return {value:section.examples.length,unit:'项',label:section.name,target:id};})
  ];
  root.innerHTML=`${renderDimensionSummary({id:'literacy',title:'教学素养',score:data.score,summary:data.summary,metrics:summaryMetrics})}
    <section class="card section" aria-labelledby="literacy-analysis-title">
      <div class="section-heading"><h2 id="literacy-analysis-title">教学素养</h2></div>
      <div class="attitude-insight"><img src="${asset('ai')}" width="16" height="16" alt=""><p>${data.insight}</p></div>
      <div class="literacy-skill-grid">${skillSections.map(s=>`<article class="content-detail-card" id="literacy-${s.id}" aria-labelledby="literacy-${s.id}-title">
        <div class="content-card-heading"><h3 id="literacy-${s.id}-title">${s.name}</h3><span class="content-card-count">${s.examples.length} 次</span></div><p class="literacy-card-summary">${s.id==='collaboration' && !s.examples.length ? '课堂缺乏小组协作任务，不利于培养学生团队合作的能力，建议设置小组学习任务或项目，培养学生有效沟通、协作解决问题的能力。' : s.id==='communication' && !s.examples.length ? '本课节为学生提供的口头或书面表达观点的机会较少，建议增加互动环节，鼓励学生清晰、准确、有条理地表达自己的理解和见解。' : s.summary}</p>
        ${s.asrExamples?`<button type="button" class="literacy-card-evidence" data-literacy-example="${s.id}" data-example="0" aria-label="查看${s.name}课堂证据，共 ${s.examples.length} 次">查看课堂证据 <span aria-hidden="true">›</span></button>`:`<div class="content-examples">${s.examples.map((e,i)=>`<button class="content-example" data-literacy-example="${s.id}" data-example="${i}" aria-label="查看${s.name} ${e.time}课堂证据：${escapeHTML(e.evidenceTitle)}"><span class="content-time"><img src="${asset('clock')}" width="14" height="14" alt=""><time>${e.time}</time></span><span>${escapeHTML(e.evidenceTitle)}</span></button>`).join('')}</div>`}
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
      openAdvancedEvidence[Number(button.dataset.literacyAdvanced)](0,Number(button.dataset.example),0);return;
    }

    const sectionIndex=skillSections.findIndex(section=>section.id===button.dataset.literacyExample);
    if(sectionIndex>=0)openSkillEvidence[sectionIndex](0,Number(button.dataset.example),0);
  });
}
