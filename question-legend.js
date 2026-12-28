const legendLabels={
  wait:['3秒以内','3–5秒','5秒以上'],
  answerBuild:['前结构','单点结构','多点结构','关联结构','抽象拓展结构'],
  answer:['5秒以内','5–15秒','15秒以上'],
  feedback:['简单肯定','针对肯定','激励','否定','重复']
};

export function emptyQuestionDonut(key, ratio, colors) {
  const labels = ratio.labels?.length ? ratio.labels : legendLabels[key];
  const legend = labels.map((label, i) =>
    `<span><i style="background:${colors[i]}"></i>${label}</span>`
  ).join('');
  return `<div class="method-donut">
    <svg width="220" height="180" viewBox="0 0 220 180" role="img" aria-label="${ratio.title}：未识别到占比数据，显示空图表">
      <circle cx="110" cy="84" r="51.5" fill="none" stroke="#eef1f4" stroke-width="17"/>
    </svg>
  </div><div class="method-legend method-legend-empty">${legend}</div>`;
}
