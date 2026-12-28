const asset = name => `assets/figma/method-interaction-img${name}.svg`;
const ticks = render => Array.from({ length: 6 }, (_, i) => render(i)).join('');
const position = value => Number(value.toFixed(2));

// Some reports store separate cumulative percentages for T and S.
// Only the axis that changed identifies the action, each sample still spans 30 seconds.
function sampledActions(points) {
  let teacher = 0;
  let student = 0;
  let actions = '';
  for (const [t, s] of points) {
    if (t > teacher) actions += 'T';
    if (s > student) actions += 'S';
    teacher = t;
    student = s;
  }
  return actions;
}

function cumulativeChart(duration, actions) {
  const limit = Math.ceil(duration / 300) * 5;
  const units = limit * 2;
  let teacher = 0;
  let student = 0;
  // Each sample represents 30 seconds. Consecutive samples on one axis form a single step.
  let path = 'M22 253';
  for (const run of actions.match(/T+|S+/g)) {
    if (run[0] === 'T') {
      teacher += run.length;
      path += 'H' + position(22 + teacher * 229 / units);
    } else {
      student += run.length;
      path += 'V' + position(253 - student * 228 / units);
    }
  }
  return `<svg class="method-analysis-svg" width="283" height="284" viewBox="-12 0 295 284" role="img" aria-label="S-T分析，教师行为与学生行为累计轨迹">
    <g stroke="#e9ecf0">${ticks(i => `<path d="M22 ${position(25+i*45.6)}H251 M${position(22+i*45.8)} 25V253"/>`)}</g>
    <image href="${asset('Union')}" x="42" y="26" width="208" height="208"/>
    <defs><linearGradient id="method-st-fill" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#1D70F2" stop-opacity=".8"/><stop offset="1" stop-color="#1D70F2" stop-opacity="0"/>
    </linearGradient></defs>
    <path d="${path}V253Z" fill="url(#method-st-fill)"/>
    <path d="${path}" fill="none" stroke="#1D70F2" stroke-width="2.5"/>
    ${ticks(i => `<text x="${position(22+i*45.8)}" y="279" text-anchor="middle">${i*limit/5}</text>
      <text x="10" y="${position(258-i*45.6)}" text-anchor="end">${i*limit/5}</text>`)}
    <text x="7" y="15">S</text><text x="266" y="279">T</text>
  </svg>`;
}

function interactionTypeChart(rt, ch, type) {
  const markerX = position(26 + rt * 230);
  const markerY = position(260 - ch * 230);
  const regions = [
    ['混合型',141,195,'#1d70f2'], ['讲授型',206,195,'#ff5656'],
    ['练习型',76,195,'#b67e20'], ['对话型',141,98,'#009d60']
  ];
  // Region labels use Lecture 5's fixed coordinates independently of the course marker.
  function regionLabel([name, x, y, color]) {
    const letters = [...name].map((letter, i) => `<tspan x="${x}" dy="${i ? 18 : 0}">${letter}</tspan>`);
    return `<text x="${x}" y="${y}" style="fill:${color}" text-anchor="middle">${letters.join('')}</text>`;
  }
  return `<svg class="method-analysis-svg" width="283" height="284" viewBox="-12 0 295 284" role="img" aria-label="Rt-Ch分析，${type}，Rt ${rt}，Ch ${ch}">
    <g stroke="#e9ecf0">${Array.from({length:11}, (_,i) => `<path d="M26 ${25+i*23}H257 M${26+i*23} 25V256"/>`).join('')}</g>
    <image href="${asset('Intersect')}" x="26.5" y="118" width="68.5" height="137"/>
    <image href="${asset('Intersect1')}" x="188" y="118" width="68.5" height="137"/>
    <rect x="95" y="163" width="93" height="92" fill="#1D70F2" fill-opacity=".3"/>
    <image href="${asset('Intersect2')}" x="95" y="25" width="93" height="138"/>
    <image href="${asset('Vector13')}" x="26" y="25" width="231" height="231"/>
    ${regions.map(regionLabel).join('')}
    <image href="${asset('Ellipse24')}" x="${position(markerX-6)}" y="${position(markerY-6)}" width="12" height="12"/>
    ${ticks(i => `<text x="${26+i*46}" y="279" text-anchor="middle">${i ? (i/5).toFixed(1) : 0}</text><text x="18" y="${260-i*46}" text-anchor="end">${i ? (i/5).toFixed(1) : 0}</text>`)}
    <text x="2" y="15">Ch</text><text x="269" y="279">Rt</text>
  </svg>`;
}

export function interactionCharts(data, actions, metrics = data.interaction ?? data.interactionRTCH) {
  const samples = actions ?? data.interaction?.stActions ?? sampledActions(data.interactionST);
  const rt = Array.isArray(metrics.rt) ? metrics.rt[0] : metrics.rt;
  const ch = Array.isArray(metrics.ch) ? metrics.ch[0] : metrics.ch;
  const type = data.sections.find(section => section.id === 'interaction').status;
  const charts = [
    ['st', 'S-T分析', cumulativeChart(data.duration, samples)],
    ['rt', 'Rt-Ch分析', interactionTypeChart(rt, ch, type)]
  ];
  return `<div class="method-interaction-grid">${charts.map(([key,title,chart]) => `
    <div>
      <h3>${title}<button class="method-info" data-method-info="${key}" aria-label="${title}说明"><img src="${asset('Icon')}" width="11.667" height="11.667" alt=""></button></h3>
      <button class="method-chart-button" data-method-info="${key}" aria-label="查看${title}详情">${chart}</button>
    </div>`).join('')}</div>`;
}
