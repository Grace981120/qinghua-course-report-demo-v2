import {literacyData as data} from './literacy-data.js?v=reviewed-literacy-v1';
import {renderDimensionSummary} from './dimension-summary-runtime.js?v=316-r785';
import {initEvidenceListOverflow} from './evidence-list-overflow-runtime.js?v=316-r785';
import {initAnalysisEvidenceDrawer} from './analysis-evidence-runtime.js?v=asr-v2';
import {recordingData} from './recording-data.js?v=316-r785';
import {evidenceQuoteText,evidenceTimeMS} from './evidence-part.js?v=316-r785';

const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset = name => `assets/figma/literacy-${name}.svg`;
const note = '';
const sortByTime = list => list.sort((a,b)=>String(a.time).split(':').map(Number).reduce((x,v)=>x*60+v,0)-String(b.time).split(':').map(Number).reduce((x,v)=>x*60+v,0));
data.civic.items.forEach(item=>sortByTime(item.examples));
data.sections.forEach(section=>sortByTime(section.examples));
data.advanced.items.forEach(item=>sortByTime(item.examples));
const civicAsr=Object.fromEntries(data.civic.items.flatMap(item=>item.examples.map(e=>[e.time,e.text])));
const advancedAsr=Object.fromEntries(data.advanced.items.flatMap(item=>item.examples.map(e=>[e.time,e.text])));

function literacyEvidenceRows(item,index,kind){
 return '<div class="content-examples">'+item.examples.map((example,exampleIndex)=>
   '<button type="button" class="content-example" data-literacy-'+kind+'="'+index+'" data-example="'+exampleIndex+'" aria-label="查看'+escapeHTML(item.name)+' '+evidenceTimeMS(example.time)+' '+escapeHTML(item.name)+'课堂证据：'+escapeHTML(example.evidenceTitle)+'"><span class="content-time"><img src="assets/figma/content-img.svg" width="14" height="14" alt=""><time>'+evidenceTimeMS(example.time)+'</time></span><span class="content-example-copy">'+escapeHTML(example.evidenceTitle)+'</span>'+(kind==='civic'?'<span class="literacy-civic-category" data-category="'+escapeHTML(example.category||'')+'">'+escapeHTML(example.category||'')+'</span>':'')+'</button>'
 ).join('')+'</div>';
}
function civicCard(item,index){
 return '<article class="content-detail-card"><div class="content-card-heading"><h3>'+escapeHTML(item.name)+'</h3><span class="content-card-count">'+item.examples.length+' 条</span></div>'+literacyEvidenceRows(item,index,'civic')+'</article>';
}
function advancedCard(item,index){
 const body=item.examples.length?literacyEvidenceRows(item,index,'advanced'):'<button type="button" class="literacy-advanced-empty" data-literacy-advanced="'+index+'" data-example="0" aria-label="查看'+escapeHTML(item.name)+'：'+escapeHTML(item.empty)+'">'+escapeHTML(item.empty)+'</button>';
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
    {value:civicRichnessCount,unit:'项',label:'思政元素丰富性',target:'values'},
    ...data.advanced.items.map((item,index)=>({value:item.examples.length,unit:'项',label:item.name,target:'advanced-'+index})),
    ...['critical','communication','collaboration'].map(id=>{const section=data.sections.find(item=>item.id===id);return {value:section.examples.length,unit:'项',label:section.name,target:id};})
  ];
  root.innerHTML=`${renderDimensionSummary({id:'literacy',title:'教学素养',score:data.score,summary:data.summary,metrics:summaryMetrics})}
    <section class="card section" aria-labelledby="literacy-analysis-title">
      <div class="section-heading"><h2 id="literacy-analysis-title">教学素养</h2></div>
      <div class="attitude-insight"><img src="${asset('ai')}" width="16" height="16" alt=""><p>${data.insight}</p></div>
      <div class="literacy-skill-grid">${skillSections.map(s=>`<article class="content-detail-card" id="literacy-${s.id}" aria-labelledby="literacy-${s.id}-title">
        <div class="content-card-heading"><h3 id="literacy-${s.id}-title">${s.name}</h3><span class="content-card-count">${s.examples.length} 条</span></div><p class="literacy-card-summary">${s.id==='collaboration' && !s.examples.length ? '课堂缺乏小组协作任务，不利于培养学生团队合作的能力，建议设置小组学习任务或项目，培养学生有效沟通、协作解决问题的能力。' : s.id==='communication' && !s.examples.length ? '本课节为学生提供的口头或书面表达观点的机会较少，建议增加互动环节，鼓励学生清晰、准确、有条理地表达自己的理解和见解。' : s.summary}</p>
        ${s.examples.length ? `<div class="content-examples">${s.examples.map((e,i)=>`<button class="content-example" data-literacy-example="${s.id}" data-example="${i}" aria-label="查看${s.name} ${evidenceTimeMS(e.time)}课堂证据：${escapeHTML(e.evidenceTitle)}"><span class="content-time"><img src="${asset('clock')}" width="14" height="14" alt=""><time>${evidenceTimeMS(e.time)}</time></span><span>${escapeHTML(e.evidenceTitle)}</span></button>`).join('')}</div>` : ""}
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
