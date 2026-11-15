/* ============================================================
   管理端视图
   ============================================================ */

const ADMIN_VIEWS = {
  dashboard: adminDashboard,
  data: adminData,
  flow: adminFlow,
  allocate: adminAllocate,
  waitpool: adminWaitpool,
};

function adminDashboard() {
  const totalStudents = 240;
  const admitted = 186;
  const rate = Math.round((admitted / totalStudents) * 100);

  const labStats = DATA.LABS.map(l => {
    const teachers = DATA.TEACHERS.filter(t => t.lab === l.id);
    const totalQuota = teachers.reduce((s, t) => s + t.quota, 0);
    const taken = teachers.reduce((s, t) => s + t.taken, 0);
    const pct = Math.round((taken / totalQuota) * 100);
    return `
      <div class="card">
        <div class="flex-between">
          <div class="card__title" style="color:${l.color}">${l.name}</div>
          <span class="tag tag--gray">${teachers.length} 位导师</span>
        </div>
        <div class="flex-between mt-sm" style="font-size:12px">
          <span class="soft">已录 ${taken} / ${totalQuota}</span>
          <span class="mono" style="color:${l.color}">${pct}%</span>
        </div>
        <div class="progress mt-sm"><div class="progress__fill" style="width:${pct}%;background:linear-gradient(90deg,${l.color},var(--green))"></div></div>
      </div>
    `;
  }).join("");

  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">Admin Console</div>
      <h1 class="view-head__title">数据总览</h1>
      <div class="view-head__desc">AI+PBL 师生双向选择系统 · 整体录取进度与各实训室情况。</div>
    </div>

    <div class="grid grid-4 mb">
      <div class="stat"><div class="stat__ic" style="background:var(--cyan-soft);color:var(--cyan)">◉</div><div class="stat__label">参选学生</div><div class="stat__value">${totalStudents}</div></div>
      <div class="stat"><div class="stat__ic" style="background:var(--green-soft);color:var(--green)">✓</div><div class="stat__label">已录取</div><div class="stat__value">${admitted}</div><div class="stat__delta">第一轮匹配率 ${rate}%</div></div>
      <div class="stat"><div class="stat__ic" style="background:var(--amber-soft);color:var(--amber)">⇄</div><div class="stat__label">待调剂</div><div class="stat__value" style="color:var(--amber)">42</div><div class="stat__delta is-down">待分流处理</div></div>
      <div class="stat"><div class="stat__ic" style="background:var(--red-soft);color:var(--red)">◷</div><div class="stat__label">待选池</div><div class="stat__value" style="color:var(--red)">12</div><div class="stat__delta is-down">需约谈安置</div></div>
    </div>

    <div class="grid" style="grid-template-columns: 260px 1fr; gap:16px">
      <div class="card center">
        <div class="card__title mb">整体录取率</div>
        <div class="ring" style="--pct:${rate};margin:10px auto">
          <div style="text-align:center">
            <div class="ring__val">${rate}%</div>
            <div class="ring__lbl">MATCHED</div>
          </div>
        </div>
        <div class="soft mt" style="font-size:12px">第一轮录取结束</div>
      </div>
      <div class="card">
        <div class="card__title mb-sm"><span style="color:var(--cyan)">▦</span> 各实训室录取进度</div>
        <div class="grid grid-2 stagger">${labStats}</div>
      </div>
    </div>

    <div class="grid grid-3 mt">
      <div class="card"><div class="card__title" style="color:var(--blue)">▶</div><div class="stat__value" style="font-size:22px;margin-top:8px">第一轮</div><div class="soft mt-sm">初选进行中</div></div>
      <div class="card"><div class="card__title" style="color:var(--amber)">⟳</div><div class="stat__value" style="font-size:22px;margin-top:8px">3 轮</div><div class="soft mt-sm">配置补录轮数</div></div>
      <div class="card"><div class="card__title" style="color:var(--teal)">★</div><div class="stat__value" style="font-size:22px;margin-top:8px">6 / 6</div><div class="soft mt-sm">实训室已配置</div></div>
    </div>
  `;
}

/* ---------- 基础数据 ---------- */
function adminData() {
  const rows = DATA.TEACHERS.map(t => {
    const l = labMeta(t.lab);
    const r = remain(t);
    return `
      <tr>
        <td><b>${t.name}</b></td>
        <td>${l.name}</td>
        <td>${t.title}</td>
        <td class="mono">${t.quota}</td>
        <td class="mono"><span style="color:var(--green)">${t.taken}</span></td>
        <td class="mono"><b style="color:${r === 0 ? 'var(--red)' : r <= 3 ? 'var(--amber)' : 'var(--green)'}">${r}</b></td>
        <td><button class="btn btn--ghost btn--sm">编辑</button></td>
      </tr>
    `;
  }).join("");

  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">Data Management</div>
      <h1 class="view-head__title">基础数据</h1>
      <div class="view-head__desc">管理实训室、导师与学生基础数据，设置每位导师的名额上限。</div>
    </div>

    <div class="flex gap mb">
      <button class="btn btn--primary btn--sm">+ 新增导师</button>
      <button class="btn btn--ghost btn--sm">+ 新增实训室</button>
      <button class="btn btn--ghost btn--sm">导入学生名单</button>
      <div style="margin-left:auto"><input class="input" style="width:220px" placeholder="搜索导师 / 实训室" /></div>
    </div>

    <div class="card">
      <div class="card__title"><span style="color:var(--cyan)">▦</span> 导师与名额配置</div>
      <div class="table-wrap mt">
        <table>
          <thead><tr><th>导师</th><th>实训室</th><th>职称</th><th>名额上限</th><th>已录取</th><th>剩余</th><th>操作</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
  `;
}

/* ---------- 流程控制 ---------- */
function adminFlow() {
  const rows = State.adminPhases.map((p, i) => {
    const color = p.status === "done" ? "var(--green)" : p.status === "active" ? "var(--cyan)" : "var(--text-mute)";
    const tagCls = p.status === "done" ? "green" : p.status === "active" ? "cyan" : "gray";
    const statusText = p.status === "done" ? "已完成" : p.status === "active" ? "进行中" : "未开启";
    return `
      <div class="phase-row">
        <div class="phase-row__num" style="color:${color}">${i + 1}</div>
        <div style="flex:1">
          <div style="font-weight:600">${p.name}</div>
          <div class="soft" style="font-size:11px">${p.status === "active" ? "当前阶段，可关闭" : p.status === "done" ? "已关闭" : "待开启"}</div>
        </div>
        <span class="tag tag--${tagCls}">${statusText}</span>
        ${p.status === "locked" ? `<button class="btn btn--primary btn--sm" data-open="${p.key}">开启</button>` : ""}
        ${p.status === "active" ? `<button class="btn btn--danger btn--sm" data-close="${p.key}">关闭</button>` : ""}
        ${p.status === "done" ? `<button class="btn btn--ghost btn--sm" disabled>已关闭</button>` : ""}
      </div>
    `;
  }).join("");

  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">Flow Control</div>
      <h1 class="view-head__title">流程控制</h1>
      <div class="view-head__desc">按序开放与关闭各流程阶段，控制补录轮次节奏。每轮录取后触发调剂分流。</div>
    </div>

    <div class="grid grid-3 mb">
      <div class="stat"><div class="stat__label">当前轮次</div><div class="stat__value" style="color:var(--cyan)">第 ${State.round} 轮</div></div>
      <div class="stat"><div class="stat__label">配置补录轮数</div><div class="stat__value">3 <span class="soft" style="font-size:16px">轮</span></div></div>
      <div class="stat"><div class="stat__label">已完成阶段</div><div class="stat__value" style="color:var(--green)">${State.adminPhases.filter(p => p.status === "done").length}</div></div>
    </div>

    <div class="card">
      <div class="card__title"><span style="color:var(--amber)">▶</span> 流程阶段开关</div>
      <div class="mt">${rows}</div>
    </div>

    <div class="grid grid-2 mt">
      <div class="card">
        <div class="card__title"><span style="color:var(--orange)">📢</span> 公布剩余名额</div>
        <div class="soft mt-sm" style="font-size:13px">向未录取学生公布所有导师当前剩余名额，引导下一轮补录填报。</div>
        <button class="btn btn--amber mt">公布第一轮剩余名额</button>
      </div>
      <div class="card">
        <div class="card__title"><span style="color:var(--teal)">⇄</span> 启动调剂分流</div>
        <div class="soft mt-sm" style="font-size:13px">本轮录取结束后启动：①调剂范围内导师选生 ②剩余学生系统统筹。</div>
        <button class="btn btn--primary mt">启动第一轮调剂分流</button>
      </div>
    </div>
  `;
}

VIEW_BINDERS["admin:flow"] = () => {
  document.querySelectorAll("[data-open]").forEach(b => {
    b.onclick = () => {
      const p = State.adminPhases.find(x => x.key === b.dataset.open);
      p.status = "active";
      // 关闭同阶段其他 active
      State.adminPhases.forEach(x => { if (x.key !== p.key && x.status === "active") x.status = "done"; });
      renderView(); toast(`已开启：${p.name}`);
    };
  });
  document.querySelectorAll("[data-close]").forEach(b => {
    b.onclick = () => {
      const p = State.adminPhases.find(x => x.key === b.dataset.close);
      p.status = "done"; renderView(); toast(`已关闭：${p.name}`);
    };
  });
};

/* ---------- 系统统筹 ---------- */
function adminAllocate() {
  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">System Allocation</div>
      <h1 class="view-head__title">系统统筹</h1>
      <div class="view-head__desc">每轮录取后，对未被任何导师选中的服从调剂学生，由系统按优先级统筹安置。</div>
    </div>

    <div class="grid grid-2 mb">
      <div class="card">
        <div class="card__title" style="color:var(--green)">① 第一优先级 · 实训室内</div>
        <div class="soft mt-sm" style="font-size:13px">安置到志愿导师所属实训室的有名额导师。</div>
        <div class="mt flex-between"><span class="soft">参与学生</span><b>18 人</b></div>
        <div class="mt flex-between"><span class="soft">可安置名额</span><b style="color:var(--green)">23 个</b></div>
        <div class="progress mt-sm"><div class="progress__fill" style="width:78%"></div></div>
      </div>
      <div class="card">
        <div class="card__title" style="color:var(--blue)">② 第二优先级 · 全院</div>
        <div class="soft mt-sm" style="font-size:13px">安置到全校任意有名额导师（仅服从校内调剂的学生）。</div>
        <div class="mt flex-between"><span class="soft">参与学生</span><b>12 人</b></div>
        <div class="mt flex-between"><span class="soft">可安置名额</span><b style="color:var(--green)">15 个</b></div>
        <div class="progress mt-sm"><div class="progress__fill" style="width:80%;background:linear-gradient(90deg,var(--blue),var(--cyan))"></div></div>
      </div>
    </div>

    <div class="card">
      <div class="flex-between">
        <div>
          <div class="card__title" style="margin:0"><span style="color:var(--cyan)">⟳</span> 第一轮 · 系统统筹</div>
          <div class="card__sub">未被导师选中的服从调剂学生共 ${18 + 12} 人，其中仅服从实训室内 6 人，服从校内 12 人</div>
        </div>
        <button class="btn btn--primary" id="runAllocate">▶ 启动系统统筹</button>
      </div>

      <div class="table-wrap mt">
        <table>
          <thead><tr><th>优先级</th><th>参与学生数</th><th>可安置名额</th><th>预计安置</th><th>未安置去向</th></tr></thead>
          <tbody>
            <tr><td><span class="tag tag--green">实训室内</span></td><td>18</td><td>23</td><td style="color:var(--green)">18</td><td class="soft">—</td></tr>
            <tr><td><span class="tag tag--blue">全院</span></td><td>12</td><td>15</td><td style="color:var(--green)">12</td><td class="soft">—</td></tr>
            <tr><td><span class="tag tag--gray">不服从调剂</span></td><td>12</td><td>—</td><td style="color:var(--red)">0</td><td><span class="tag tag--orange">下一轮补录</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="card mt">
      <div class="card__title"><span style="color:var(--amber)">⚠</span> 统筹规则说明</div>
      <div class="soft mt-sm" style="font-size:13px;line-height:1.9">
        · 仅服从实训室内、第一优先级未安置的 → <b>不进入第二级</b>，直接进入下一轮补录 / 待选池<br>
        · 不服从调剂的 → <b>不参与统筹</b>，直接下一轮 / 待选池<br>
        · 同优先级内多人竞争同一名额时，按面试成绩 + 填报时间排序（待确认规则）
      </div>
    </div>
  `;
}

VIEW_BINDERS["admin:allocate"] = () => {
  const b = $("#runAllocate");
  if (b) b.onclick = () => {
    b.textContent = "统筹中..."; b.disabled = true;
    setTimeout(() => {
      toast("系统统筹完成：实训室内安置 18 人，全院安置 12 人，12 人进入下一轮补录");
      b.textContent = "✓ 统筹完成";
    }, 1200);
  };
};

/* ---------- 待选池 ---------- */
function adminWaitpool() {
  const rows = DATA.WAITPOOL.map(s => `
    <tr>
      <td><b>${s.name}</b></td>
      <td class="mono">${s.sid}</td>
      <td><span class="tag tag--red">${s.rounds} 轮未录</span></td>
      <td class="soft">${s.reason}</td>
      <td><span class="tag tag--amber">待约谈</span></td>
      <td>
        <button class="btn btn--ghost btn--sm">约谈</button>
        <button class="btn btn--primary btn--sm">人工安置</button>
      </td>
    </tr>
  `).join("");

  return `
    <div class="view-head fade-in">
      <div class="view-head__eyebrow">Wait Pool</div>
      <h1 class="view-head__title">待选池</h1>
      <div class="view-head__desc">最后一轮补录与调剂后仍未安置的学生进入待选池，由学校约谈后人工安置。</div>
    </div>

    <div class="grid grid-4 mb">
      <div class="stat"><div class="stat__label">待选池人数</div><div class="stat__value" style="color:var(--red)">${DATA.WAITPOOL.length}</div></div>
      <div class="stat"><div class="stat__label">已约谈</div><div class="stat__value" style="color:var(--amber)">0</div></div>
      <div class="stat"><div class="stat__label">已安置</div><div class="stat__value" style="color:var(--green)">0</div></div>
      <div class="stat"><div class="stat__label">剩余名额</div><div class="stat__value" style="color:var(--cyan)">38</div></div>
    </div>

    <div class="card">
      <div class="flex-between mb">
        <div class="card__title" style="margin:0"><span style="color:var(--red)">◷</span> 待选池学生名单</div>
        <div class="flex gap-sm">
          <button class="btn btn--ghost btn--sm">导出名单</button>
          <button class="btn btn--amber btn--sm">批量约谈</button>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>姓名</th><th>学号</th><th>经历轮次</th><th>未安置原因</th><th>状态</th><th>操作</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
  `;
}
