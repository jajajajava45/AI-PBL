/* ============================================================
   教师端视图
   ============================================================ */

const TEACHER_VIEWS = {
  dashboard: teacherDashboard,
  candidates: teacherCandidates,
  adjustment: teacherAdjustment,
  admitted: teacherAdmitted,
};

function teacherDashboard() {
  const me = labOf(State.currentUser.teacher.id);
  const l = labMeta(me.lab);
  const r = remain(me);
  const pct = Math.round((me.taken / me.quota) * 100);

  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">Teacher Portal · ${me.name} 老师</div>
      <h1 class="view-head__title">招生概览</h1>
      <div class="view-head__desc">${l.name} · ${me.research}。在名额上限内选拔学生，并在每轮后从调剂范围内补充名额。</div>
    </div>

    <div class="grid grid-4 mb">
      <div class="stat">
        <div class="stat__ic" style="background:var(--cyan-soft);color:var(--cyan)">◉</div>
        <div class="stat__label">名额上限</div>
        <div class="stat__value">${me.quota}</div>
      </div>
      <div class="stat">
        <div class="stat__ic" style="background:var(--green-soft);color:var(--green)">✓</div>
        <div class="stat__label">已录取</div>
        <div class="stat__value">${me.taken}</div>
        <div class="stat__delta">本轮新增 3 人</div>
      </div>
      <div class="stat">
        <div class="stat__ic" style="background:var(--amber-soft);color:var(--amber)">✦</div>
        <div class="stat__label">剩余名额</div>
        <div class="stat__value" style="color:var(--amber)">${r}</div>
        <div class="stat__delta is-down">${r <= 3 ? "名额紧张" : "名额充足"}</div>
      </div>
      <div class="stat">
        <div class="stat__ic" style="background:var(--purple-soft);color:var(--purple)">⇄</div>
        <div class="stat__label">调剂可选</div>
        <div class="stat__value">8</div>
        <div class="stat__delta">待选调剂生</div>
      </div>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <div class="card__title"><span style="color:var(--cyan)">◐</span> 名额使用进度</div>
        <div class="mt">
          <div class="flex-between mb-sm"><span class="soft">已录取 / 名额上限</span><span class="mono">${me.taken} / ${me.quota}</span></div>
          <div class="progress"><div class="progress__fill ${r <= 3 ? "progress__fill--amber" : ""}" style="width:${pct}%"></div></div>
        </div>
        <div class="grid grid-2 mt">
          <div class="card" style="background:var(--surface-2)">
            <div class="stat__label">本轮候选生</div>
            <div class="stat__value" style="font-size:24px">${(DATA.PICKS[me.id] || []).length}</div>
            <div class="soft" style="font-size:11px">选择我为志愿的学生</div>
          </div>
          <div class="card" style="background:var(--surface-2)">
            <div class="stat__label">本轮已选</div>
            <div class="stat__value" style="font-size:24px;color:var(--green)">${State.selectedStudents.length}</div>
            <div class="soft" style="font-size:11px">待学生终选确认</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card__title"><span style="color:var(--amber)">⌖</span> 流程节点</div>
        <div class="timeline mt" style="padding-left:0">
          ${[
            { c: "var(--green)", n: "①", d: "学生填报志愿", s: "已完成" },
            { c: "var(--green)", n: "②", d: "组织面试", s: "已完成" },
            { c: "var(--cyan)", n: "③", d: "选拔候选生", s: "进行中" },
            { c: "var(--text-mute)", n: "④", d: "学生终选确认", s: "待开始" },
            { c: "var(--text-mute)", n: "⑤", d: "调剂范围内选生", s: "待开始" },
          ].map(x => `
            <div class="tl-item" style="padding:8px 0">
              <div class="tl-item__badge" style="background:${x.c};width:32px;height:32px;font-size:13px">${x.n}</div>
              <div class="tl-item__body" style="padding:8px 14px;min-height:0">
                <div class="flex-between">
                  <span style="font-weight:600;font-size:13px">${x.d}</span>
                  <span class="tag tag--gray">${x.s}</span>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

/* ---------- 我的候选生 ---------- */
function teacherCandidates() {
  const me = labOf(State.currentUser.teacher.id);
  const ids = DATA.PICKS[me.id] || [];
  const r = remain(me);

  const rows = ids.map(sid => {
    const s = DATA.STUDENTS.find(x => x.id === sid);
    const picked = State.selectedStudents.includes(sid);
    return `
      <tr>
        <td><b>${s.name}</b></td>
        <td class="mono">${s.sid}</td>
        <td><span class="tag tag--cyan">GPA ${s.gpa}</span></td>
        <td><span class="tag tag--blue">面试 ${s.score}</span></td>
        <td><input class="input" style="width:90px" placeholder="评分" /></td>
        <td>
          <button class="btn btn--sm ${picked ? "btn--primary" : ""}" data-pick="${sid}" ${picked ? "" : ""}>
            ${picked ? "✓ 已选" : "选择"}
          </button>
        </td>
      </tr>
    `;
  }).join("");

  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">My Candidates</div>
      <h1 class="view-head__title">我的候选生</h1>
      <div class="view-head__desc">仅显示选择了你作为志愿的学生。在剩余名额 ${r} 人内进行选拔。</div>
    </div>

    <div class="card mb">
      <div class="flex-between">
        <div>
          <div class="card__title" style="margin:0"><span style="color:var(--cyan)">✦</span> 第一轮 · 候选生名单</div>
          <div class="card__sub">共 ${ids.length} 名学生选择了你，剩余名额 ${r} 人</div>
        </div>
        <div class="flex gap-sm">
          <button class="btn btn--ghost btn--sm">导出名单</button>
          <button class="btn btn--primary btn--sm" id="submitPicks">提交选拔结果</button>
        </div>
      </div>
    </div>

    <div class="table-wrap">
      <table>
        <thead><tr><th>姓名</th><th>学号</th><th>GPA</th><th>面试成绩</th><th>导师评分</th><th>操作</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>

    <div class="mt">
      <div class="flex-between mb-sm">
        <span class="soft">本轮已选 <b style="color:var(--green)">${State.selectedStudents.length}</b> / ${r} 人</span>
        <span class="mono muted">${r - State.selectedStudents.length} 个名额剩余</span>
      </div>
      <div class="progress"><div class="progress__fill" style="width:${(State.selectedStudents.length / Math.max(r,1)) * 100}%"></div></div>
    </div>
  `;
}

VIEW_BINDERS["teacher:candidates"] = () => {
  const me = labOf(State.currentUser.teacher.id);
  const r = remain(me);
  document.querySelectorAll("[data-pick]").forEach(b => {
    b.onclick = () => {
      const sid = b.dataset.pick;
      if (State.selectedStudents.includes(sid)) {
        State.selectedStudents = State.selectedStudents.filter(s => s !== sid);
      } else {
        if (State.selectedStudents.length >= r) { toast("已达剩余名额上限"); return; }
        State.selectedStudents.push(sid);
      }
      renderView();
    };
  });
  const sb = $("#submitPicks");
  if (sb) sb.onclick = () => toast(`已提交选拔结果（${State.selectedStudents.length} 人），等待学生终选`);
};

/* ---------- 调剂选生 ---------- */
function teacherAdjustment() {
  const me = labOf(State.currentUser.teacher.id);
  const l = labMeta(me.lab);
  const r = remain(me);
  // 模拟调剂候选生（服从调剂且未录取的学生）
  const pool = [
    { id: "a1", name: "冯子涵", sid: "2023110201", gpa: 3.5, adj: "实训室内", lab: l.name },
    { id: "a2", name: "褚明远", sid: "2023110202", gpa: 3.7, adj: "校内", lab: "全院" },
    { id: "a3", name: "卫清欢", sid: "2023110203", gpa: 3.6, adj: "实训室内", lab: l.name },
    { id: "a4", name: "蒋思辰", sid: "2023110204", gpa: 3.8, adj: "校内", lab: "全院" },
    { id: "a5", name: "沈知夏", sid: "2023110205", gpa: 3.4, adj: "实训室内", lab: l.name },
    { id: "a6", name: "韩沐风", sid: "2023110206", gpa: 3.9, adj: "校内", lab: "全院" },
    { id: "a7", name: "杨书瑶", sid: "2023110207", gpa: 3.5, adj: "校内", lab: "全院" },
    { id: "a8", name: "朱景行", sid: "2023110208", gpa: 3.6, adj: "实训室内", lab: l.name },
  ];

  const cards = pool.map(s => {
    const tagColor = s.adj === "实训室内" ? "green" : "blue";
    return `
      <div class="teacher-card" data-adjpick="${s.id}">
        <div class="teacher-card__head">
          <div class="teacher-avatar" style="--accent:${l.color}">${s.name.charAt(0)}</div>
          <div>
            <div class="teacher-name">${s.name}</div>
            <div class="teacher-lab mono">${s.sid}</div>
          </div>
        </div>
        <div class="teacher-card__meta">
          <span class="tag tag--cyan">GPA ${s.gpa}</span>
          <span class="tag tag--${tagColor}">${s.adj}调剂</span>
          <span class="tag tag--gray">来自 ${s.lab}</span>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">Adjustment Pool</div>
      <h1 class="view-head__title">调剂选生</h1>
      <div class="view-head__desc">每轮录取后，你可以从调剂范围内的未录取学生中主动选择，补充剩余名额。候选范围 = 服从调剂且符合范围（实训室内 / 全校）。</div>
    </div>

    <div class="grid grid-4 mb">
      <div class="stat"><div class="stat__label">剩余名额</div><div class="stat__value" style="color:var(--amber)">${r}</div></div>
      <div class="stat"><div class="stat__label">实训室内候选</div><div class="stat__value" style="color:var(--green)">${pool.filter(s => s.adj === "实训室内").length}</div></div>
      <div class="stat"><div class="stat__label">校内候选</div><div class="stat__value" style="color:var(--blue)">${pool.filter(s => s.adj === "校内").length}</div></div>
      <div class="stat"><div class="stat__label">本轮已选调剂</div><div class="stat__value" style="color:var(--cyan)">0</div></div>
    </div>

    <div class="card mb">
      <div class="card__title"><span style="color:var(--teal)">⇄</span> 第一轮 · 调剂候选池</div>
      <div class="card__sub">以下学生服从调剂且在你的可选范围内，点击卡片选择录取</div>
      <div class="grid grid-4 stagger mt">${cards}</div>
    </div>
  `;
}

VIEW_BINDERS["teacher:adjustment"] = () => {
  const r = remain(labOf(State.currentUser.teacher.id));
  document.querySelectorAll("[data-adjpick]").forEach(c => {
    c.onclick = () => {
      if (State.selectedStudents.length >= r) { toast("已达剩余名额上限"); return; }
      c.style.opacity = "0.4"; c.style.pointerEvents = "none";
      toast("已选择该调剂生");
    };
  });
};

/* ---------- 录取名单 ---------- */
function teacherAdmitted() {
  const me = labOf(State.currentUser.teacher.id);
  const ids = DATA.ADMITTED[me.id] || ["s1", "s3", "s10"];
  const rows = ids.map(sid => {
    const s = DATA.STUDENTS.find(x => x.id === sid) || { name: "录取生", sid: sid, gpa: 3.5 };
    return `
      <tr>
        <td><b>${s.name}</b></td>
        <td class="mono">${s.sid}</td>
        <td><span class="tag tag--cyan">GPA ${s.gpa}</span></td>
        <td><span class="tag tag--green">志愿录取</span></td>
        <td>—</td>
      </tr>
    `;
  }).join("");

  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">Admission List</div>
      <h1 class="view-head__title">录取名单</h1>
      <div class="view-head__desc">包含通过志愿录取与调剂录取的全部学生。</div>
    </div>

    <div class="card">
      <div class="flex-between mb">
        <div>
          <div class="card__title" style="margin:0"><span style="color:var(--green)">★</span> ${me.name} 老师 · 最终录取名单</div>
          <div class="card__sub">共 ${ids.length} 人 / 名额上限 ${me.quota} 人</div>
        </div>
        <div class="flex gap-sm">
          <button class="btn btn--ghost btn--sm">导出 Excel</button>
          <button class="btn btn--primary btn--sm">通知入组</button>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>姓名</th><th>学号</th><th>GPA</th><th>录取方式</th><th>备注</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
  `;
}
