/* ============================================================
   学生端视图
   ============================================================ */

const STUDENT_VIEWS = {
  dashboard: studentDashboard,
  pick: studentPick,
  interview: studentInterview,
  final: studentFinal,
  result: studentResult,
};

/* ---------- 流程概览（核心时间线，改编自参考图） ---------- */
function studentDashboard() {
  const activeStep = 3; // 当前在"意向填报"
  const items = DATA.PHASES.map((p, i) => {
    const idx = i + 1;
    const status = idx < activeStep ? "done" : idx === activeStep ? "active" : "locked";
    const dot = status === "done" ? "✓" : status === "active" ? "●" : "○";
    const dotColor = status === "done" ? "var(--green)" : status === "active" ? "var(--cyan)" : "var(--text-mute)";
    return `
      <div class="tl-item is-${status}">
        <div class="tl-item__badge" style="background:${p.color}">${p.n}</div>
        <div class="tl-item__body">
          <div class="tl-item__head">
            <div class="tl-item__title">
              <span class="tl-status-dot" style="background:${dotColor}"></span>${p.title}
            </div>
            <div class="tl-item__time">${p.time}</div>
          </div>
          <div class="tl-item__desc">${p.desc}</div>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">Student Portal · ${State.currentUser.student.name}</div>
      <h1 class="view-head__title">实训进组选拔流程</h1>
      <div class="view-head__desc">双向选择 · 分轮录取 · 统筹调剂。请按照时间节点完成各阶段操作，关注每轮录取后的调剂分流状态。</div>
    </div>

    <div class="grid grid-4 mb">
      <div class="stat">
        <div class="stat__ic" style="background:var(--cyan-soft);color:var(--cyan)">◉</div>
        <div class="stat__label">当前阶段</div>
        <div class="stat__value" style="color:var(--cyan);font-size:22px">意向填报</div>
        <div class="stat__delta">距截止 03:42:18</div>
      </div>
      <div class="stat">
        <div class="stat__ic" style="background:var(--amber-soft);color:var(--amber)">✦</div>
        <div class="stat__label">已选志愿</div>
        <div class="stat__value">${State.volunteers.length}<span class="soft" style="font-size:16px"> / 3</span></div>
        <div class="stat__delta">平行志愿，不分先后</div>
      </div>
      <div class="stat">
        <div class="stat__ic" style="background:var(--green-soft);color:var(--green)">⇄</div>
        <div class="stat__label">调剂意愿</div>
        <div class="stat__value" style="font-size:18px">${State.adjustment.lab || State.adjustment.school ? "已设置" : "未设置"}</div>
        <div class="stat__delta ${State.adjustment.lab || State.adjustment.school ? "" : "is-down"}">
          ${[State.adjustment.lab && "实训室内", State.adjustment.school && "全校"].filter(Boolean).join(" + ") || "不服从调剂"}
        </div>
      </div>
      <div class="stat">
        <div class="stat__ic" style="background:var(--purple-soft);color:var(--purple)">★</div>
        <div class="stat__label">录取状态</div>
        <div class="stat__value" style="font-size:18px">选拔中</div>
        <div class="stat__delta">第一轮 · 初选阶段</div>
      </div>
    </div>

    <div class="card">
      <div class="card__title">
        <span style="color:var(--cyan)">⌖</span> 学生实训室进组选拔流程
      </div>
      <div class="card__sub">共 8 个阶段，当前处于第 ${activeStep} 阶段</div>
      <div class="timeline mt">
        <div class="timeline__line"></div>
        ${items}
      </div>
    </div>
  `;
}

/* ---------- 选择导师 ---------- */
function studentPick() {
  const labSections = DATA.LABS.map(lab => {
    const teachers = DATA.TEACHERS.filter(t => t.lab === lab.id);
    const cards = teachers.map(t => {
      const sel = State.volunteers.includes(t.id);
      const r = remain(t);
      const rClass = r === 0 ? "is-full" : r <= 3 ? "is-low" : "";
      return `
        <div class="teacher-card ${sel ? "is-selected" : ""}" data-tid="${t.id}" style="--accent:${lab.color}">
          <div class="teacher-card__head">
            <div class="teacher-avatar" style="--accent:${lab.color}">${t.name.charAt(0)}</div>
            <div>
              <div class="teacher-name">${t.name} <span class="tag tag--gray" style="margin-left:4px">${t.title}</span></div>
              <div class="teacher-lab">${lab.name}</div>
            </div>
          </div>
          <div class="teacher-card__research"><b>研究方向：</b>${t.research}</div>
          <div class="teacher-card__meta">
            <span class="quota">剩余 <span class="quota__remain ${rClass}">${r}</span> / ${t.quota}</span>
            <span class="tag tag--gray">${t.exp.slice(0, 14)}…</span>
          </div>
        </div>
      `;
    }).join("");
    return `
      <div class="lab-card mb" style="--accent:${lab.color}">
        <div class="lab-card__accent"></div>
        <div class="flex-between mb-sm">
          <div>
            <div class="lab-card__name" style="color:${lab.color}">${lab.name}</div>
            <div class="lab-card__count">${lab.count} 位导师 · ${lab.tag}</div>
          </div>
        </div>
        <div class="grid grid-3 stagger">${cards}</div>
      </div>
    `;
  }).join("");

  const slots = [0, 1, 2].map(i => {
    const tid = State.volunteers[i];
    if (tid) {
      const t = labOf(tid); const l = labMeta(t.lab);
      return `
        <div class="vol-slot is-filled">
          <div class="vol-slot__num">${i + 1}</div>
          <div class="teacher-avatar" style="--accent:${l.color};width:32px;height:32px;font-size:13px">${t.name.charAt(0)}</div>
          <div>
            <div style="font-weight:600">${t.name} <span class="tag tag--gray">${t.title}</span></div>
            <div class="soft" style="font-size:11px">${l.name}</div>
          </div>
          <button class="btn btn--ghost btn--sm" style="margin-left:auto" data-remove="${tid}">移除</button>
        </div>
      `;
    }
    return `
      <div class="vol-slot">
        <div class="vol-slot__num">${i + 1}</div>
        <div class="soft">点击下方导师卡片选择第 ${i + 1} 志愿（平行志愿，不分先后）</div>
      </div>
    `;
  }).join("");

  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">Volunteer Selection</div>
      <h1 class="view-head__title">选择导师</h1>
      <div class="view-head__desc">跨实训室选择最多 3 名导师作为平行志愿，不分先后。请同时设置你的调剂意愿。</div>
    </div>

    <div class="grid" style="grid-template-columns: 1fr 320px; gap:20px">
      <div>
        <!-- 已选志愿 -->
        <div class="card mb">
          <div class="card__title"><span style="color:var(--cyan)">✦</span> 我的志愿（${State.volunteers.length}/3）</div>
          <div class="card__sub">3 个志愿平行对待，录取概率相同</div>
          <div class="mt" style="display:flex;flex-direction:column;gap:10px">${slots}</div>
        </div>

        <!-- 调剂意愿 -->
        <div class="card">
          <div class="card__title"><span style="color:var(--amber)">⇄</span> 调剂意愿设置</div>
          <div class="card__sub">可多选、单选或不选。都不勾选 = 不服从调剂，每轮后直接进入下一轮 / 待选池</div>
          <div class="mt checkbox-group">
            <label class="checkbox ${State.adjustment.lab ? "is-checked" : ""}">
              <input type="checkbox" data-adj="lab" ${State.adjustment.lab ? "checked" : ""} />
              <span class="checkbox__box"></span>
              <div>
                <div class="checkbox__text">☐ 服从<b style="color:var(--green)">实训室内部</b>调剂</div>
                <div class="checkbox__sub">安置到志愿导师所属实训室的有名额导师（第一优先级）</div>
              </div>
            </label>
            <label class="checkbox ${State.adjustment.school ? "is-checked" : ""}">
              <input type="checkbox" data-adj="school" ${State.adjustment.school ? "checked" : ""} />
              <span class="checkbox__box"></span>
              <div>
                <div class="checkbox__text">☐ 服从<b style="color:var(--blue)">校内</b>调剂</div>
                <div class="checkbox__sub">安置到全校任意有名额导师（第二优先级，已包含实训室内范围）</div>
              </div>
            </label>
          </div>
        </div>
      </div>

      <!-- 右侧：导师列表 -->
      <div style="max-height: calc(100vh - 200px); overflow-y: auto; padding-right: 4px">
        ${labSections}
      </div>
    </div>
  `;
}

VIEW_BINDERS["student:pick"] = () => {
  document.querySelectorAll(".teacher-card").forEach(c => {
    c.onclick = () => {
      const tid = c.dataset.tid;
      if (State.volunteers.includes(tid)) {
        State.volunteers = State.volunteers.filter(v => v !== tid);
        toast("已移除该志愿");
      } else {
        if (State.volunteers.length >= 3) { toast("最多选择 3 名导师"); return; }
        State.volunteers.push(tid);
        toast("已添加志愿");
      }
      renderView();
    };
  });
  document.querySelectorAll("[data-remove]").forEach(b => {
    b.onclick = (e) => { e.stopPropagation(); State.volunteers = State.volunteers.filter(v => v !== b.dataset.remove); renderView(); };
  });
  document.querySelectorAll("[data-adj]").forEach(cb => {
    cb.onchange = () => { State.adjustment[cb.dataset.adj] = cb.checked; renderView(); };
  });
};

/* ---------- 面试安排 ---------- */
function studentInterview() {
  const rows = State.volunteers.map((tid, i) => {
    const t = labOf(tid); const l = labMeta(t.lab);
    return `
      <tr>
        <td><span class="tag tag--cyan">志愿 ${i + 1}</span></td>
        <td><b>${t.name}</b> <span class="muted">${t.title}</span></td>
        <td>${l.name}</td>
        <td class="mono">11月2日 ${13 + i * 2}:00 — ${14 + i * 2}:00</td>
        <td>实训室 ${l.short} · 3 楼 ${301 + i} 室</td>
        <td><span class="tag tag--amber">待参加</span></td>
      </tr>
    `;
  }).join("") || `<tr><td colspan="6" class="center muted" style="padding:30px">尚未选择志愿，请先到"选择导师"页面填报</td></tr>`;

  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">Interview Schedule</div>
      <h1 class="view-head__title">面试安排</h1>
      <div class="view-head__desc">3 名志愿导师均需面试。面试考察学习态度、逻辑思维、编程基础和时间投入。</div>
    </div>

    <div class="card">
      <div class="flex-between mb">
        <div class="card__title" style="margin:0"><span style="color:var(--orange)">❖</span> 第一轮面试时间表</div>
        <span class="tag tag--orange">11月2日 12:00 — 11月3日 17:00</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>志愿</th><th>导师</th><th>所属实训室</th><th>面试时间</th><th>地点</th><th>状态</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>

    <div class="grid grid-3 mt">
      <div class="card card--hover">
        <div class="card__title" style="color:var(--green)">✓ 面试须知</div>
        <div class="soft mt-sm" style="font-size:12.5px;line-height:1.7">
          · 请提前 10 分钟到达面试地点<br>
          · 携带学生证 / 校园卡<br>
          · 可准备个人项目作品集（可选）
        </div>
      </div>
      <div class="card card--hover">
        <div class="card__title" style="color:var(--amber)">★ 考察要点</div>
        <div class="soft mt-sm" style="font-size:12.5px;line-height:1.7">
          · 学习态度与主动性<br>
          · 逻辑思维与问题分析<br>
          · 编程基础与动手能力<br>
          · 时间投入承诺
        </div>
      </div>
      <div class="card card--hover">
        <div class="card__title" style="color:var(--cyan)">ⓘ 结果通知</div>
        <div class="soft mt-sm" style="font-size:12.5px;line-height:1.7">
          面试结束后由导师在系统中提交拟录取名单。<br>
          收到 ≥2 个意向需在终选阶段自主确认 1 位。
        </div>
      </div>
    </div>
  `;
}

/* ---------- 最终确认 ---------- */
function studentFinal() {
  const picks = State.pickedBy.map(tid => {
    const t = labOf(tid); const l = labMeta(t.lab);
    const sel = State.finalChoice === tid;
    return `
      <div class="card card--hover ${sel ? "is-selected" : ""}" data-final="${tid}" style="border-color:${sel ? "var(--cyan)" : ""}">
        <div class="flex">
          <div class="teacher-avatar" style="--accent:${l.color}">${t.name.charAt(0)}</div>
          <div style="margin-left:12px;flex:1">
            <div class="teacher-name">${t.name} <span class="tag tag--gray">${t.title}</span></div>
            <div class="teacher-lab">${l.name}</div>
            <div class="soft mt-sm" style="font-size:12px">研究方向：${t.research}</div>
          </div>
          <div class="tag tag--green">✓ 已向你发出拟录取</div>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">Final Confirmation</div>
      <h1 class="view-head__title">最终确认</h1>
      <div class="view-head__desc">你收到了 ${State.pickedBy.length} 位导师的拟录取意向。请在规定时间内选择 1 位导师作为最终去向，逾期未确认视为放弃。</div>
    </div>

    <div class="card mb">
      <div class="flex-between">
        <div>
          <div class="card__title" style="margin:0"><span style="color:var(--amber)">◆</span> 请选择你的最终去向</div>
          <div class="card__sub">仅可选择 1 位，确认后不可更改</div>
        </div>
        <span class="tag tag--amber">⏱ 剩余 02:35:12</span>
      </div>
    </div>

    <div class="grid grid-2 stagger">${picks}</div>

    <div class="mt" style="text-align:center">
      <button class="btn btn--primary btn--sm" id="confirmFinal" ${State.finalChoice ? "" : "disabled"}>
        确认选择 ${State.finalChoice ? labOf(State.finalChoice).name + " 导师" : ""}
      </button>
    </div>
  `;
}

VIEW_BINDERS["student:final"] = () => {
  document.querySelectorAll("[data-final]").forEach(c => {
    c.onclick = () => { State.finalChoice = c.dataset.final; renderView(); };
  });
  const btn = $("#confirmFinal");
  if (btn) btn.onclick = () => { toast("已提交最终确认，等待导师端同步"); };
};

/* ---------- 录取结果 ---------- */
function studentResult() {
  const tid = State.finalChoice || "t1";
  const t = labOf(tid); const l = labMeta(t.lab);
  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">Admission Result</div>
      <h1 class="view-head__title">录取结果</h1>
    </div>

    <div class="result-hero">
      <div class="result-hero__seal">✓</div>
      <div style="font-family:var(--font-display);font-weight:700;font-size:26px;margin-bottom:6px">恭喜你已成功录取！</div>
      <div class="soft">你将加入以下实训室开展 AI+PBL 项目实训</div>

      <div class="grid grid-3 mt-lg" style="max-width:680px;margin:28px auto 0">
        <div class="card" style="text-align:left">
          <div class="stat__label">所属实训室</div>
          <div class="teacher-name" style="color:${l.color};margin-top:4px">${l.name}</div>
        </div>
        <div class="card" style="text-align:left">
          <div class="stat__label">指导导师</div>
          <div class="teacher-name" style="margin-top:4px">${t.name} <span class="tag tag--gray">${t.title}</span></div>
        </div>
        <div class="card" style="text-align:left">
          <div class="stat__label">研究方向</div>
          <div class="soft" style="margin-top:4px;font-size:13px">${t.research}</div>
        </div>
      </div>
    </div>

    <div class="grid grid-2 mt">
      <div class="card">
        <div class="card__title"><span style="color:var(--cyan)">⌖</span> 录取流程时间线</div>
        <div class="timeline mt" style="padding-left:0">
          ${[
            { t: "已完成", c: "var(--green)", n: 3, d: "意向填报" },
            { t: "已完成", c: "var(--green)", n: 4, d: "导师面试" },
            { t: "已完成", c: "var(--green)", n: 5, d: "最终确认" },
            { t: "进行中", c: "var(--cyan)", n: 8, d: "结果公示 · 1天" },
          ].map(x => `
            <div class="tl-item is-done" style="padding:8px 0">
              <div class="tl-item__badge" style="background:${x.c};width:32px;height:32px;font-size:13px">${x.n}</div>
              <div class="tl-item__body" style="padding:8px 14px;min-height:0">
                <div class="flex-between">
                  <span style="font-weight:600;font-size:13px">${x.d}</span>
                  <span class="tag" style="background:${x.c}22;color:${x.c}">${x.t}</span>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="card">
        <div class="card__title"><span style="color:var(--amber)">★</span> 入组须知</div>
        <div class="soft mt" style="font-size:13px;line-height:1.9">
          · 公示期为 1 天，如有异议请联系教务办<br>
          · 公示无异议后正式入组，签订实训协议<br>
          · 入组后第一周召开实训室启动会<br>
          · 请按时参加 PBL 项目开题与周会<br>
          · 实训期间遵守实训室管理规范
        </div>
        <button class="btn btn--primary mt">下载入组通知</button>
      </div>
    </div>
  `;
}
