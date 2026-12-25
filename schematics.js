/* 原创示意图（SVG）：三大泵型剖视 + 五个实际工况流程 */
window.PUMP_SVG = (function () {
  let n = 0;
  const F = 'font-family="Segoe UI,PingFang SC,Microsoft YaHei,sans-serif"';
  function defs(p) {
    return `<defs>
      <marker id="${p}-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2563eb"/></marker>
      <marker id="${p}-t" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0d9488"/></marker>
      <marker id="${p}-o" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#d97706"/></marker>
      <marker id="${p}-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#64748b"/></marker>
    </defs>`;
  }
  function svg(w, h, p, inner) {
    return `<svg class="sch" viewBox="0 0 ${w} ${h}" role="img" xmlns="http://www.w3.org/2000/svg" ${F}>${defs(p)}${inner}</svg>`;
  }
  const flow = (p, d, mk = "a", w = 5) => `<path class="sv-flow" d="${d}" style="stroke-width:${w}px;marker-end:url(#${p}-${mk})"/>`;
  const label = (x, y, t, anchor = "start", cls = "sv-t") => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${t}</text>`;
  const leader = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="sv-lead"/>`;
  const dot = (x, y, r = 2.6, c = "#b45309") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".85"/>`;

  /* ---------------- 离心泵 ---------------- */
  function centrifugal() {
    const p = "c" + (++n);
    const vanes = [0, 60, 120, 180, 240, 300].map(a =>
      `<path d="M225 199 Q 250 184 273 197" class="sv-vane" transform="rotate(${a} 225 215)"/>`).join("");
    const inner = `
      <line x1="26" y1="346" x2="614" y2="346" class="sv-ground"/>
      <rect x="176" y="320" width="372" height="14" rx="4" fill="var(--sv-steel)" opacity=".55"/>
      <!-- motor -->
      <rect x="472" y="168" width="128" height="112" rx="12" fill="var(--sv-accent)"/>
      ${Array.from({ length: 9 }, (_, i) => `<line x1="${486 + i * 12}" y1="182" x2="${486 + i * 12}" y2="266" stroke="rgba(255,255,255,.25)" stroke-width="3"/>`).join("")}
      <rect x="512" y="154" width="46" height="16" rx="4" fill="var(--sv-accent)" opacity=".85"/>
      <text x="536" y="300" text-anchor="middle" class="sv-t">电机</text>
      <!-- coupling -->
      <rect x="414" y="196" width="58" height="56" rx="6" fill="var(--sv-steel)" opacity=".55" stroke="var(--sv-dark)" stroke-dasharray="5 4"/>
      <!-- bearing housing -->
      <rect x="338" y="184" width="80" height="72" rx="10" fill="var(--sv-shell2)" stroke="var(--sv-dark)" stroke-width="2"/>
      <text x="378" y="228" text-anchor="middle" class="sv-t2">轴承箱</text>
      <!-- shaft -->
      <line x1="252" y1="220" x2="420" y2="220" stroke="var(--sv-dark)" stroke-width="7" stroke-linecap="round"/>
      <!-- volute casing -->
      <circle cx="225" cy="215" r="94" fill="var(--sv-shell)" stroke="var(--sv-dark)" stroke-width="2.6"/>
      <!-- discharge nozzle (radial, top) -->
      <rect x="203" y="46" width="64" height="92" fill="var(--sv-shell)" stroke="var(--sv-dark)" stroke-width="2.6"/>
      <rect x="192" y="36" width="86" height="12" rx="3" fill="var(--sv-steel)" stroke="var(--sv-dark)"/>
      <rect x="252" y="90" width="16" height="8" fill="var(--sv-shell)" stroke="var(--sv-dark)"/>
      <!-- suction pipe (axial) -->
      <rect x="40" y="199" width="95" height="34" fill="var(--sv-liquid)" opacity=".38" stroke="var(--sv-dark)" stroke-width="2.4"/>
      <rect x="126" y="188" width="13" height="56" rx="2" fill="var(--sv-steel)" stroke="var(--sv-dark)"/>
      <!-- impeller -->
      <circle cx="225" cy="215" r="56" fill="var(--sv-shell2)" stroke="var(--sv-dark)" stroke-width="2"/>
      ${vanes}
      <circle cx="225" cy="215" r="15" fill="var(--sv-dark)"/>
      <!-- seal -->
      <rect x="286" y="200" width="20" height="40" rx="3" fill="var(--sv-amber)" opacity=".55" stroke="var(--sv-dark)"/>
      <!-- flow -->
      ${flow(p, "M 48 216 L 168 216")}
      ${flow(p, "M 232 190 C 252 168 246 140 238 122 L 236 56")}
      <!-- labels -->
      ${leader(150, 318, 186, 262)}${label(150, 332, "蜗壳（蜗牛壳）", "middle")}
      ${leader(84, 148, 172, 186)}${label(82, 142, "叶轮", "middle")}
      ${leader(542, 120, 500, 166)}${label(544, 114, "电机", "middle")}
      ${leader(418, 150, 388, 186)}${label(420, 142, "泵轴 + 轴承", "middle")}
      ${leader(360, 292, 300, 236)}${label(362, 306, "密封", "start")}
      ${label(34, 186, "进口（轴向）", "start")}
      ${leader(310, 52, 268, 62)}${label(314, 50, "出口（径向）", "start")}
      ${label(320, 384, "离心泵：液体轴向进入叶轮中心 → 被甩向四周 → 沿蜗壳从顶部排出", "middle", "sv-cap")}
    `;
    return svg(640, 400, p, inner);
  }

  /* ---------------- 轴流泵 ---------------- */
  function axial() {
    const p = "a" + (++n);
    const blade = `<path d="M320 300 C 286 282 262 292 252 306 C 276 310 300 310 320 306 Z" class="sv-vane2"/>
                   <path d="M320 300 C 354 282 378 292 388 306 C 364 310 340 310 320 306 Z" class="sv-vane2"/>
                   <path d="M320 300 C 306 270 292 262 280 262 C 288 278 300 294 314 304 Z" class="sv-vane2" opacity=".7"/>
                   <path d="M320 300 C 334 270 348 262 360 262 C 352 278 340 294 326 304 Z" class="sv-vane2" opacity=".7"/>`;
    const inner = `
      <line x1="26" y1="372" x2="614" y2="372" class="sv-ground"/>
      <!-- motor -->
      <rect x="258" y="16" width="124" height="70" rx="11" fill="var(--sv-teal)"/>
      ${Array.from({ length: 8 }, (_, i) => `<line x1="${272 + i * 13}" y1="28" x2="${272 + i * 13}" y2="74" stroke="rgba(255,255,255,.25)" stroke-width="3"/>`).join("")}
      <rect x="240" y="86" width="160" height="11" rx="3" fill="var(--sv-steel)" stroke="var(--sv-dark)"/>
      <!-- column -->
      <rect x="283" y="97" width="74" height="152" fill="var(--sv-shell)" stroke="var(--sv-dark)" stroke-width="2.4"/>
      <!-- outlet elbow -->
      <rect x="357" y="108" width="136" height="34" fill="var(--sv-shell)" stroke="var(--sv-dark)" stroke-width="2.4"/>
      <rect x="486" y="100" width="10" height="50" rx="2" fill="var(--sv-steel)" stroke="var(--sv-dark)"/>
      <!-- shaft -->
      <line x1="320" y1="97" x2="320" y2="270" stroke="var(--sv-dark)" stroke-width="6" stroke-linecap="round"/>
      <rect x="304" y="100" width="32" height="14" rx="3" fill="var(--sv-steel)" stroke="var(--sv-dark)"/>
      <!-- guide vanes -->
      <rect x="258" y="238" width="124" height="46" fill="var(--sv-shell2)" stroke="var(--sv-dark)" stroke-width="2.2"/>
      ${[276, 300, 324, 348].map((x, i) => `<path d="M${x} 244 L${x + 12} 278" class="sv-lead" stroke-width="2.4"/>`).join("")}
      <!-- impeller -->
      <ellipse cx="320" cy="300" rx="62" ry="22" fill="var(--sv-liquid)" opacity=".22"/>
      ${blade}
      <ellipse cx="320" cy="300" rx="15" ry="9" fill="var(--sv-dark)"/>
      <!-- bell mouth -->
      <path d="M262 322 L236 358 L404 358 L378 322 Z" fill="var(--sv-liquid)" opacity=".33" stroke="var(--sv-dark)" stroke-width="2.4"/>
      <rect x="230" y="356" width="180" height="8" rx="3" fill="var(--sv-steel)" stroke="var(--sv-dark)"/>
      <!-- flow -->
      ${flow(p, "M 320 354 L 320 334", "t")}
      ${flow(p, "M 320 318 L 320 292", "t")}
      ${flow(p, "M 320 268 L 320 112", "t")}
      ${flow(p, "M 344 125 L 502 125", "t")}
      <!-- labels -->
      ${leader(430, 40, 366, 44)}${label(434, 36, "电机", "start")}
      ${leader(440, 190, 358, 170)}${label(444, 194, "排出管（水沿轴向上，再弯出）", "start")}
      ${leader(440, 262, 336, 258)}${label(444, 266, "导叶体（整流）", "start")}
      ${leader(470, 320, 366, 302)}${label(474, 324, "螺旋桨叶轮（2–7 片大桨叶）", "start")}
      ${leader(160, 258, 282, 190)}${label(156, 262, "立式长轴", "end")}
      ${label(320, 392, "轴流泵：立式长轴 + 直筒泵体（没有蜗壳）+ 螺旋桨叶轮 —— 大流量·低扬程", "middle", "sv-cap")}
      ${label(40, 330, "进水喇叭口", "start")}${label(40, 346, "（轴向进）", "start")}
    `;
    return svg(640, 400, p, inner);
  }

  /* ---------------- 混流泵 ---------------- */
  function mixed() {
    const p = "m" + (++n);
    const inner = `
      <line x1="26" y1="336" x2="614" y2="336" class="sv-ground"/>
      <rect x="120" y="312" width="330" height="13" rx="4" fill="var(--sv-steel)" opacity=".55"/>
      <!-- inlet -->
      <rect x="34" y="176" width="106" height="40" fill="var(--sv-liquid)" opacity=".38" stroke="var(--sv-dark)" stroke-width="2.4"/>
      <rect x="128" y="166" width="12" height="60" rx="2" fill="var(--sv-steel)" stroke="var(--sv-dark)"/>
      <!-- casing -->
      <ellipse cx="258" cy="196" rx="106" ry="92" fill="var(--sv-shell)" stroke="var(--sv-dark)" stroke-width="2.6"/>
      <!-- angled outlet -->
      <g transform="rotate(-38 320 150)">
        <rect x="300" y="128" width="190" height="44" fill="var(--sv-shell)" stroke="var(--sv-dark)" stroke-width="2.6"/>
        <rect x="480" y="120" width="10" height="60" rx="2" fill="var(--sv-steel)" stroke="var(--sv-dark)"/>
      </g>
      <path d="M 388 70 A 150 150 0 0 0 420 140" class="sv-lead" stroke-width="1.6"/>
      ${label(446, 78, "斜向出口 ≈30–60°", "start")}
      <!-- impeller -->
      <circle cx="258" cy="196" r="58" fill="var(--sv-shell2)" stroke="var(--sv-dark)" stroke-width="2"/>
      <path d="M258 196 L 300 178 Q 318 196 300 214 Z" fill="var(--sv-dark)" opacity=".85"/>
      ${[0, 72, 144, 216, 288].map(a => `<path d="M258 182 Q 290 170 306 188" class="sv-vane" transform="rotate(${a} 258 196)"/>`).join("")}
      <circle cx="258" cy="196" r="13" fill="var(--sv-dark)"/>
      <!-- flow -->
      ${flow(p, "M 42 196 L 196 196")}
      ${flow(p, "M 282 168 L 360 112 L 448 66", "a")}
      <!-- labels -->
      ${label(34, 160, "进口（轴向）", "start")}
      ${leader(150, 292, 200, 250)}${label(148, 306, "混流式叶轮（斜流）", "middle")}
      ${leader(520, 240, 420, 170)}${label(524, 244, "出口斜着走", "middle")}
      ${label(320, 318, "混流泵：轴向进 → 斜向出（离心与轴流的中间型）", "middle", "sv-cap")}
    `;
    return svg(640, 360, p, inner);
  }

  /* ---------------- 渣浆泵 ---------------- */
  function slurry() {
    const p = "s" + (++n);
    const vanes = [0, 90, 180, 270].map(a => `<path d="M275 192 Q 305 176 326 196" class="sv-vane3" transform="rotate(${a} 275 208)"/>`).join("");
    const dots = [[70, 196], [96, 212], [120, 200], [205, 170], [230, 240], [256, 160], [300, 250], [320, 178], [358, 238], [258, 92], [270, 74], [278, 110], [196, 214], [238, 202]]
      .map(([x, y]) => dot(x, y)).join("");
    const inner = `
      <line x1="26" y1="356" x2="614" y2="356" class="sv-ground"/>
      <rect x="110" y="330" width="486" height="15" rx="4" fill="var(--sv-steel)" opacity=".55"/>
      <!-- outer casing + liner -->
      <rect x="150" y="112" width="252" height="192" rx="30" fill="var(--sv-shell2)" stroke="var(--sv-dark)" stroke-width="2.8"/>
      <rect x="172" y="134" width="208" height="148" rx="18" fill="var(--sv-amber)" opacity=".28" stroke="var(--sv-dark)" stroke-dasharray="6 4"/>
      <!-- suction -->
      <rect x="34" y="178" width="118" height="56" fill="var(--sv-liquid)" opacity=".35" stroke="var(--sv-dark)" stroke-width="2.4"/>
      <rect x="140" y="166" width="15" height="80" rx="2" fill="var(--sv-steel)" stroke="var(--sv-dark)"/>
      ${label(34, 164, "进口（轴向·大法兰）", "start")}
      <!-- discharge -->
      <rect x="236" y="44" width="86" height="76" fill="var(--sv-shell2)" stroke="var(--sv-dark)" stroke-width="2.6"/>
      <rect x="224" y="34" width="110" height="13" rx="3" fill="var(--sv-steel)" stroke="var(--sv-dark)"/>
      ${leader(330, 46, 322, 40)}${label(336, 48, "出口（径向）", "start")}
      <!-- impeller -->
      <circle cx="275" cy="208" r="60" fill="var(--sv-shell)" stroke="var(--sv-dark)" stroke-width="2"/>
      ${vanes}
      <circle cx="275" cy="208" r="16" fill="var(--sv-dark)"/>
      <!-- seal -->
      <rect x="398" y="186" width="38" height="58" rx="4" fill="var(--sv-steel)" stroke="var(--sv-dark)"/>
      ${[402, 410, 418, 426].map(x => `<line x1="${x}" y1="190" x2="${x}" y2="240" class="sv-lead"/>`).join("")}
      <!-- bearing box -->
      <rect x="436" y="168" width="90" height="86" rx="9" fill="var(--sv-shell)" stroke="var(--sv-dark)" stroke-width="2.4"/>
      <text x="481" y="244" text-anchor="middle" class="sv-t2">粗轴承箱</text>
      <!-- shaft + pulley -->
      <line x1="320" y1="208" x2="530" y2="208" stroke="var(--sv-dark)" stroke-width="7" stroke-linecap="round"/>
      <circle cx="544" cy="208" r="34" fill="var(--sv-steel)" stroke="var(--sv-dark)" stroke-width="2.4"/>
      <circle cx="544" cy="208" r="10" fill="var(--sv-dark)"/>
      <!-- flow + particles -->
      ${flow(p, "M 42 206 L 200 206", "o")}
      ${flow(p, "M 282 178 L 282 56", "o")}
      ${dots}
      <!-- labels -->
      ${leader(120, 304, 180, 286)}${label(118, 318, "双泵壳 + 可换内衬", "middle")}
      ${leader(360, 300, 322, 246)}${label(362, 314, "宽流道·少叶片叶轮", "start")}
      ${leader(478, 306, 430, 244)}${label(480, 318, "副叶轮 / 填料密封", "start")}
      ${leader(544, 268, 544, 244)}${label(544, 290, "皮带轮 / 减速机", "middle")}
      ${leader(250, 150, 208, 168)}${label(250, 146, "内衬（高铬 / 橡胶 / 碳化硅）", "start")}
      ${label(320, 384, "渣浆泵：本质是离心泵（轴进径出）+ 耐磨内衬/宽流道；棕色点 = 固体颗粒", "middle", "sv-cap")}
    `;
    return svg(640, 400, p, inner);
  }

  /* =============== 工况流程示意图 =============== */
  function node(x, y, w, h, fill, stroke) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke || "var(--sv-dark)"}" stroke-width="2.2"/>`;
  }
  function pumpIcon(x, y, r, color, p, labelTxt, sub) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="var(--sv-dark)" stroke-width="2"/>
      <path d="M ${x - r * 0.42} ${y - r * 0.34} L ${x + r * 0.46} ${y} L ${x - r * 0.42} ${y + r * 0.34} Z" fill="#fff" opacity=".92"/>
      <text x="${x}" y="${y + r + 20}" text-anchor="middle" class="sv-t2">${labelTxt}</text>
      ${sub ? `<text x="${x}" y="${y + r + 38}" text-anchor="middle" class="sv-sub">${sub}</text>` : ""}`;
  }

  function evap() {
    const p = "e" + (++n);
    const inner = `
      <!-- vessel -->
      ${node(80, 46, 132, 222, "var(--sv-shell)")}
      <path d="M80 268 L212 268 L146 316 L80 268 Z" fill="var(--sv-shell)" stroke="var(--sv-dark)" stroke-width="2.2"/>
      <rect x="83" y="120" width="126" height="146" fill="var(--sv-liquid)" opacity=".3"/>
      ${[100, 130, 160, 190].map((x, i) => dot(x, 150 + (i % 2) * 40 + i * 8, 3, "#b45309")).join("")}
      ${[120, 160, 180].map((x, i) => dot(x, 236 - i * 22, 2.6, "#b45309")).join("")}
      <text x="146" y="70" text-anchor="middle" class="sv-t2">蒸发结晶器</text>
      <!-- vapor -->
      <path d="M146 44 V 20" class="sv-flow" style="stroke:#f97316;stroke-width:4px;marker-end:url(#${p}-o)"/>
      ${label(162, 26, "二次蒸汽", "start")}
      <!-- heater -->
      ${node(372, 110, 168, 86, "var(--sv-shell2)")}
      ${[132, 150, 168, 184].map(y => `<line x1="384" y1="${y}" x2="528" y2="${y}" class="sv-lead" stroke-width="2.4"/>`).join("")}
      <text x="456" y="88" text-anchor="middle" class="sv-t2">加热室</text>
      <path d="M430 50 V 104" class="sv-flow" style="stroke:#f97316;stroke-width:4px;marker-end:url(#${p}-o)"/>
      ${label(444, 54, "生蒸汽", "start")}
      <!-- pump -->
      ${pumpIcon(290, 286, 22, "var(--sv-teal)", p, "循环泵 ZW", "轴流式 · 低扬程大流量")}
      <!-- pipes -->
      ${flow(p, "M 146 316 V 286 H 266", "t")}
      ${flow(p, "M 314 286 H 430 V 200", "t")}
      ${flow(p, "M 372 138 H 232 V 130 H 214", "t")}
      ${label(474, 244, "晶浆（含盐）", "start")}
      ${label(474, 262, "强制循环：", "start", "sv-sub")}
      ${label(474, 278, "罐 → 泵 → 加热室 → 罐", "start", "sv-sub")}
      ${label(320, 380, "盐化工 / 制盐 · 蒸发结晶：轴流泵负责大流量循环，扬程只需克服加热室 + 管路阻力", "middle", "sv-cap")}
    `;
    return svg(640, 392, p, inner);
  }

  function process() {
    const p = "pr" + (++n);
    const inner = `
      ${node(36, 112, 120, 150, "var(--sv-shell)")}
      <rect x="39" y="160" width="114" height="99" fill="var(--sv-liquid)" opacity=".32"/>
      <text x="96" y="98" text-anchor="middle" class="sv-t2">储罐 / 中间槽</text>
      ${pumpIcon(262, 246, 25, "var(--sv-accent)", p, "离心流程泵", "ZE (OH2) / HZ (OH1)")}
      ${node(376, 100, 116, 120, "var(--sv-shell2)")}
      ${[122, 142, 162, 182, 200].map(y => `<path d="M386 ${y} q 14 -10 28 0 t 28 0 t 28 0" class="sv-lead" stroke-width="2.2"/>`).join("")}
      <text x="434" y="86" text-anchor="middle" class="sv-t2">换热器</text>
      ${node(532, 40, 76, 260, "var(--sv-shell)")}
      ${[80, 120, 160, 200, 240, 280].map(y => `<line x1="542" y1="${y}" x2="598" y2="${y}" class="sv-lead" stroke-width="2"/>`).join("")}
      <text x="570" y="322" text-anchor="middle" class="sv-t2">反应 / 精馏塔</text>
      ${flow(p, "M 96 264 V 296 H 232")}
      ${flow(p, "M 288 246 H 336 V 160 H 372")}
      ${flow(p, "M 492 160 H 528")}
      ${label(40, 180, "介质：酸 / 碱 / 盐 / 溶剂", "start", "sv-sub")}
      ${label(40, 200, "材质：316L / 双相钢 / 衬里", "start", "sv-sub")}
      ${label(40, 220, "密封：单/双端面机封", "start", "sv-sub")}
      ${label(320, 356, "化工装置流程输送：中高扬程、连续运行 —— 离心流程泵是主力（API610 OH2 / OH1）", "middle", "sv-cap")}
    `;
    return svg(640, 376, p, inner);
  }

  function fgd() {
    const p = "f" + (++n);
    const inner = `
      ${node(96, 34, 150, 270, "var(--sv-shell)")}
      <rect x="99" y="214" width="144" height="87" fill="var(--sv-liquid)" opacity=".32"/>
      ${[96, 138, 180].map(y => `<line x1="110" y1="${y}" x2="232" y2="${y}" stroke="var(--sv-accent)" stroke-width="3.5" stroke-dasharray="2 8" stroke-linecap="round"/>`).join("")}
      ${[124, 160, 196].map(x => [100, 142, 184].map(y => `<circle cx="${x}" cy="${y}" r="2.2" fill="#2563eb"/>`).join("")).join("")}
      <text x="96" y="20" text-anchor="start" class="sv-t2">吸收塔（喷淋塔）</text>
      ${flow(p, "M 30 262 H 92", "g")}
      ${label(30, 250, "烟气进", "start")}
      ${pathUp(p)}
      ${pumpIcon(360, 270, 23, "var(--sv-amber)", p, "浆液循环泵 ZTD", "渣浆泵 · 耐磨耐蚀")}
      ${flow(p, "M 246 294 H 332", "o")}
      ${flow(p, "M 386 270 V 138 H 250", "o")}
      ${[150, 200, 250].map(x => `<path d="M ${x} 138 l -6 14 M ${x} 138 l 0 16 M ${x} 138 l 6 14" stroke="#2563eb" stroke-width="2" fill="none"/>`).join("")}
      ${label(396, 130, "喷淋层", "start")}
      ${label(398, 246, "石膏浆液（固含 10–20%）", "start", "sv-sub")}
      ${label(320, 378, "湿法烟气脱硫：浆液循环泵把石灰石/石膏浆液连续打上喷淋层 —— 磨蚀 + 腐蚀，选 ZTD", "middle", "sv-cap")}
    `;
    return svg(640, 392, p, inner);
  }
  function pathUp(p) {
    return `<path d="M 214 34 V 12" class="sv-flow" style="stroke:#64748b;stroke-width:4px;marker-end:url(#${p}-g)"/>` + label(228, 18, "净烟气", "start");
  }

  function mine() {
    const p = "mi" + (++n);
    const inner = `
      <!-- ball mill -->
      ${node(36, 170, 132, 86, "var(--sv-shell)")}
      <circle cx="70" cy="213" r="22" fill="var(--sv-steel)" opacity=".5"/>
      <text x="102" y="146" text-anchor="middle" class="sv-t2">球磨机</text>
      <!-- cyclone -->
      <path d="M108 36 H 184 L 168 84 H 124 Z" fill="var(--sv-shell)" stroke="var(--sv-dark)" stroke-width="2.2"/>
      <rect x="132" y="84" width="28" height="26" fill="var(--sv-shell2)" stroke="var(--sv-dark)" stroke-width="2"/>
      <text x="146" y="24" text-anchor="middle" class="sv-t2">旋流器</text>
      ${pumpIcon(300, 230, 26, "var(--sv-amber)", p, "渣浆泵 ZJY / ZZ", "双泵壳 · 可换内衬")}
      ${flow(p, "M 168 196 V 230 H 268", "o", 5)}
      ${flow(p, "M 326 230 H 392 V 96 H 170", "o", 5)}
      ${flow(p, "M 184 70 H 236 V 130 H 268", "o", 4)}
      ${flow(p, "M 392 180 H 470 V 280 H 506", "o", 5)}
      <!-- tailings pond -->
      <path d="M 502 280 L 508 330 L 610 330 L 604 280 Z" fill="#b45309" opacity=".38" stroke="var(--sv-dark)" stroke-width="2.2"/>
      <text x="556" y="352" text-anchor="middle" class="sv-t2">尾矿库 / 浓密机</text>
      ${[[200, 250], [250, 250], [370, 140], [440, 250], [480, 292], [520, 306], [560, 316]].map(([x, y]) => dot(x, y, 3, "#b45309")).join("")}
      ${label(430, 60, "矿浆 / 尾矿", "start")}
      ${label(430, 78, "高固含 · 粗颗粒 · 强磨蚀", "start", "sv-sub")}
      ${label(320, 366, "选矿 / 尾矿输送：渣浆泵 = 离心泵 + 厚泵壳 / 高铬或橡胶内衬 + 宽流道叶轮", "middle", "sv-cap")}
    `;
    return svg(640, 386, p, inner);
  }

  function water() {
    const p = "w" + (++n);
    const inner = `
      <!-- intake -->
      ${node(30, 224, 150, 100, "var(--sv-liquid)")}
      <path d="M36 250 q 12 -8 24 0 t 24 0 t 24 0 t 24 0 t 24 0" class="sv-lead" stroke="#2563eb" stroke-width="2" fill="none"/>
      <text x="105" y="348" text-anchor="middle" class="sv-t2">取水池 / 河道</text>
      <!-- pump pit -->
      <rect x="232" y="92" width="128" height="232" fill="none" stroke="var(--sv-dark)" stroke-width="2.4" stroke-dasharray="6 4"/>
      <rect x="262" y="64" width="68" height="46" rx="8" fill="var(--sv-teal)"/>
      <rect x="286" y="110" width="20" height="150" fill="var(--sv-shell2)" stroke="var(--sv-dark)" stroke-width="2"/>
      <line x1="296" y1="110" x2="296" y2="266" stroke="var(--sv-dark)" stroke-width="4"/>
      <ellipse cx="296" cy="272" rx="32" ry="10" fill="var(--sv-dark)" opacity=".55"/>
      <path d="M262 284 L248 306 L344 306 L330 284 Z" fill="var(--sv-liquid)" opacity=".35" stroke="var(--sv-dark)" stroke-width="2"/>
      <text x="34" y="130" text-anchor="start" class="sv-t2">轴流泵 / 混流泵</text>
      <text x="34" y="148" text-anchor="start" class="sv-sub">立式长轴 · 低扬程大流量</text>
      ${flow(p, "M 176 276 H 246", "t")}
      ${flow(p, "M 296 262 V 100", "t")}
      ${flow(p, "M 318 86 H 440", "t")}
      <!-- cooling tower -->
      <path d="M 440 60 Q 470 40 500 60 L 526 250 L 414 250 Z" fill="var(--sv-shell)" stroke="var(--sv-dark)" stroke-width="2.4"/>
      <ellipse cx="470" cy="62" rx="36" ry="11" fill="var(--sv-shell2)" stroke="var(--sv-dark)" stroke-width="2"/>
      <circle cx="470" cy="62" r="14" fill="none" stroke="var(--sv-dark)" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="470" y="276" text-anchor="middle" class="sv-t2">冷却塔 / 管网</text>
      ${label(560, 60, "上塔", "start", "sv-sub")}
      <!-- return -->
      ${flow(p, "M 470 300 V 334 H 196 V 312", "t")}
      ${label(330, 362, "大流量 · 低扬程：循环水站优先轴流/混流；扬程再高一些 → 离心或混流", "middle", "sv-cap")}
      ${label(320, 382, "", "middle")}
    `;
    return svg(640, 376, p, inner);
  }

  /* =============== 第 1 课：装置扬程 H 由哪几段组成 =============== */
  function system() {
    const p = "sy" + (++n);
    const inner = `
      <!-- suction tank -->
      ${node(28, 232, 150, 104, "var(--sv-shell)")}
      <rect x="31" y="268" width="144" height="65" fill="var(--sv-liquid)" opacity=".32"/>
      <text x="103" y="222" text-anchor="middle" class="sv-t2">吸入池 / 低位槽</text>
      <text x="103" y="356" text-anchor="middle" class="sv-sub">液面高度 z₁（位能）</text>
      <!-- pump -->
      ${pumpIcon(268, 296, 24, "var(--sv-accent)", p, "泵", "电 → 轴功率 → 液体能量")}
      ${flow(p, "M 178 300 H 242")}
      <!-- discharge pipe up to tank -->
      ${flow(p, "M 294 296 H 380 V 98 H 470")}
      <!-- top tank -->
      ${node(470, 58, 146, 112, "var(--sv-shell2)")}
      <rect x="473" y="110" width="140" height="57" fill="var(--sv-liquid)" opacity=".32"/>
      <text x="543" y="44" text-anchor="middle" class="sv-t2">高位槽 / 塔器 / 换热器</text>
      <text x="543" y="190" text-anchor="middle" class="sv-sub">液面高度 z₂ · 顶部压力 p₂</text>
      <!-- Δz arrow -->
      <line x1="444" y1="110" x2="444" y2="268" stroke="#64748b" stroke-width="2" marker-start="url(#${p}-g)" marker-end="url(#${p}-g)"/>
      ${label(458, 180, "Δz 高度差", "start")}
      ${label(458, 198, "（净提升，米）", "start", "sv-sub")}
      <!-- losses labels -->
      ${label(40, 330, "吸入管路损失 h_f,吸", "start", "sv-sub")}
      ${label(308, 122, "排出管路 + 弯头/阀门损失 h_f,排", "start", "sv-sub")}
      ${label(308, 140, "换热器 / 塔器 / 喷头等设备阻力", "start", "sv-sub")}
      <!-- formula -->
      ${label(320, 382, "所需扬程 H = Δz + (p₂−p₁)/(ρg) + h_f,吸 + h_f,排 + 设备阻力 —— 不只是「高度差」", "middle", "sv-cap")}
    `;
    return svg(640, 396, p, inner);
  }

  /* =============== 第 11 课：全生命周期成本对比（示例算例） =============== */
  function tco() {
    const p = "tc" + (++n);
    const S = 4; // px per 万元
    const x0 = 150;
    const rows = [
      { name: "A 方案（报价低）", buy: 8, elec: 90, wear: 5, y: 118, color: "var(--sv-accent)" },
      { name: "B 方案（效率高）", buy: 9.5, elec: 84, wear: 3, y: 208, color: "var(--sv-teal)" },
    ];
    const bar = rows.map(r => {
      const w1 = r.buy * S, w2 = r.elec * S, w3 = r.wear * S;
      const total = r.buy + r.elec + r.wear;
      return `
        <rect x="${x0 - 118}" y="${r.y}" width="10" height="46" rx="3" fill="${r.color}"/>
        <text x="${x0 - 102}" y="${r.y + 20}" class="sv-t2">${r.name}</text>
        <text x="${x0 - 102}" y="${r.y + 40}" class="sv-sub">5 年总成本 ${total} 万</text>
        <rect x="${x0}" y="${r.y}" width="${w1}" height="46" fill="#2563eb"/>
        <rect x="${x0 + w1}" y="${r.y}" width="${w2}" height="46" fill="#d97706"/>
        <rect x="${x0 + w1 + w2}" y="${r.y}" width="${w3}" height="46" fill="#64748b"/>
        <text x="${x0 + w1 + w2 / 2}" y="${r.y + 28}" text-anchor="middle" fill="#fff" class="sv-sub">5 年电费 ${r.elec} 万</text>
        <text x="${x0 + w1 + w2 + w3 + 8}" y="${r.y + 29}" class="sv-t2">${total} 万</text>`;
    }).join("");
    const legend = `
      <rect x="150" y="44" width="14" height="14" rx="3" fill="#2563eb"/><text x="170" y="56" class="sv-sub">采购价</text>
      <rect x="240" y="44" width="14" height="14" rx="3" fill="#d97706"/><text x="260" y="56" class="sv-sub">5 年电费</text>
      <rect x="340" y="44" width="14" height="14" rx="3" fill="#64748b"/><text x="360" y="56" class="sv-sub">5 年易损件 + 停机</text>`;
    const inner = `
      ${legend}
      ${bar}
      ${label(30, 300, "采购价：A 8.0 万 / B 9.5 万；年电费：A 18.0 万 / B 16.8 万；易损件 + 停机 5 年：A 5.0 万 / B 3.0 万", "start", "sv-sub")}
      ${label(320, 340, "示例算例（非真实报价）：B 采购价贵 1.5 万，但 5 年总成本反而省 6.5 万", "middle", "sv-cap")}
      ${label(320, 362, "年运行 6000 h · 电价 0.6 元/度 —— 便宜但费电、易损件勤的泵，全生命周期总账更贵", "middle", "sv-sub")}
    `;
    return svg(640, 380, p, inner);
  }

  return { centrifugal, axial, mixed, slurry, evap, process, fgd, mine, water, system, tco };
})();
