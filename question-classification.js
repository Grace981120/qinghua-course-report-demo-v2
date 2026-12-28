const categories = {
  bloom: ['记忆', '理解', '应用', '分析', '评价', '创造'],
  mat: ['为什么', '是什么', '怎么做', '如果']
};

const aliases = {
  运用: '应用', 为何: '为什么', 是何: '是什么', 如何: '怎么做',
  怎么样: '怎么做', 若何: '如果', 假设情形: '如果'
};

function categoryName(label) {
  const name = label.split('（')[0];
  return aliases[name] ?? name;
}

export function questionClassifications(source) {
  const result = {};
  for (const [mode, labels] of Object.entries(categories)) {
    const raw = source[mode];
    // Keep each example paired with its original count when sorting and filling gaps.
    const names = raw.labels.map(categoryName);
    const indices = labels.map(label => names.indexOf(label));
    const values = indices.map(index => raw.values[index] ?? 0);
    const examples = indices.map(index => raw.examples?.[index]);
    const groups = [];
    if (mode === 'bloom') {
      const lower = values[0] + values[1] + values[2];
      const higher = values[3] + values[4] + values[5];
      groups.push(`初阶（${lower}次）`, `高阶（${higher}次）`);
    }
    result[mode] = {
      name: raw.name || (mode === 'bloom' ? '布鲁姆分类' : '四何分类'),
      labels, values, examples, groups
    };
  }
  return result;
}

export function classificationChart(mode, classification, colors) {
  const {labels, values, groups} = classification;
  const headings = groups.length ? groups : ['四类提问'];
  const scale = Math.max(15, ...values);
  const bars = labels.map((label, index) => {
    const count = values[index];
    return `<button type="button" data-method-question="${mode}" data-index="${index}" aria-label="${label} ${count}次，查看详情">
      <span class="method-bar-value">${count}次</span>
      <i style="--method-bar-height:${count/scale*80}%;background:${colors[index]}"></i>
      <span class="method-bar-label">${label}</span>
    </button>`;
  });
  return `<div class="method-classification ${mode === 'mat' ? 'is-mat' : ''}" style="--bar-count:${labels.length}">
    <div class="method-bar-groups">${headings.map(title => `<span>${title}</span>`).join('')}</div>
    <div class="method-bars">${bars.join('')}</div>
  </div>`;
}
