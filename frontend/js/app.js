/* ============================================================
   主应用 — 状态、路由、侧边栏、工具函数
   ============================================================ */

const State = {
  role: "student",          // student | teacher | admin
  view: "dashboard",        // 当前视图
  currentUser: { student: { name: "林子轩", id: "2023110101" }, teacher: { name: "陈志远", id: "t1" }, admin: { name: "管理员", id: "admin" } },
  // 学生侧
  volunteers: [],           // 已选导师 id 数组（最多3）
  adjustment: { lab: false, school: false },
  pickedBy: ["t1", "t4"],   // 哪些导师选中了当前学生（模拟）
  finalChoice: null,
  // 老师侧
  selectedStudents: [],     // 本轮已选学生
  // 管理员侧
  adminPhases: JSON.parse(JSON.stringify(DATA.ADMIN_PHASES)),
  round: 1,
};

/* ---------- 工具 ---------- */
const $ = (sel) => document.querySelector(sel);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

function labOf(tid) { return DATA.TEACHERS.find(t => t.id === tid); }
function labMeta(lid) { return DATA.LABS.find(l => l.id === lid); }
function remain(t) { return t.quota - t.taken; }

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("is-show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("is-show"), 2400);
}

function openModal(html) {
  const m = $("#modal"); m.innerHTML = html; m.classList.add("is-open");
  m.addEventListener("click", e => { if (e.target === m) closeModal(); });
}
function closeModal() { $("#modal").classList.remove("is-open"); }

/* ---------- 角色与导航 ---------- */
const NAV = {
  student: [
    { key: "dashboard", label: "流程概览", ic: "◉" },
    { key: "pick", label: "选择导师", ic: "✦" },
    { key: "interview", label: "面试安排", ic: "❖" },
    { key: "final", label: "最终确认", ic: "◆", badge: "2" },
    { key: "result", label: "录取结果", ic: "★" },
  ],
  teacher: [
    { key: "dashboard", label: "招生概览", ic: "◉" },
    { key: "candidates", label: "我的候选生", ic: "✦" },
    { key: "adjustment", label: "调剂选生", ic: "⇄", badge: "8" },
    { key: "admitted", label: "录取名单", ic: "★" },
  ],
  admin: [
    { key: "dashboard", label: "数据总览", ic: "◉" },
    { key: "data", label: "基础数据", ic: "▦" },
    { key: "flow", label: "流程控制", ic: "▶" },
    { key: "allocate", label: "系统统筹", ic: "⟳" },
    { key: "waitpool", label: "待选池", ic: "◷" },
  ],
};

function renderSidebar() {
  const sb = $("#sidebar");
  const items = NAV[State.role];
  sb.innerHTML = `
    <div class="sidebar__section-label">${State.role === "student" ? "学生工作台" : State.role === "teacher" ? "导师工作台" : "管理控制台"}</div>
    ${items.map(it => `
      <div class="nav-item ${State.view === it.key ? "is-active" : ""}" data-view="${it.key}">
        <span class="nav-item__ic">${it.ic}</span>
        <span>${it.label}</span>
        ${it.badge ? `<span class="nav-item__badge">${it.badge}</span>` : ""}
      </div>
    `).join("")}
  `;
  sb.querySelectorAll(".nav-item").forEach(n => {
    n.onclick = () => { State.view = n.dataset.view; renderSidebar(); renderView(); };
  });
}

function setRole(role) {
  State.role = role;
  State.view = "dashboard";
  document.querySelectorAll(".role-btn").forEach(b => b.classList.toggle("is-active", b.dataset.role === role));
  // 更新顶部用户信息
  const u = State.currentUser[role];
  $("#userName").textContent = u.name;
  $("#userId").textContent = u.id;
  $("#userAvatar").textContent = u.name.charAt(0);
  $("#roundValue").textContent = role === "admin" ? `第 ${State.round} 轮 · 流程管控` : role === "teacher" ? "第一轮 · 导师选拔" : "第一轮 · 初选进行中";
  renderSidebar();
  renderView();
}

/* ---------- 视图分发 ---------- */
function renderView() {
  const main = $("#main");
  let html = "";
  if (State.role === "student") html = STUDENT_VIEWS[State.view] ? STUDENT_VIEWS[State.view]() : "";
  else if (State.role === "teacher") html = TEACHER_VIEWS[State.view] ? TEACHER_VIEWS[State.view]() : "";
  else html = ADMIN_VIEWS[State.view] ? ADMIN_VIEWS[State.view]() : "";
  main.innerHTML = html;
  bindViewEvents();
}

/* ---------- 事件绑定（由各视图模块扩展） ---------- */
const VIEW_BINDERS = {};
function bindViewEvents() {
  const fn = VIEW_BINDERS[`${State.role}:${State.view}`];
  if (fn) fn();
}

/* ---------- 初始化 ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".role-btn").forEach(b => b.onclick = () => setRole(b.dataset.role));
  setRole("student");
});
