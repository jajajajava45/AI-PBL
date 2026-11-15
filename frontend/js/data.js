/* ============================================================
   模拟数据 — 软件工程学院 6 个实训室
   ============================================================ */

const COLORS = {
  ai: "#22d3ee",
  bigdata: "#a78bfa",
  se: "#34d399",
  sec: "#f87171",
  cloud: "#60a5fa",
  mobile: "#fb923c",
};

const LABS = [
  { id: "ai", name: "人工智能实训室", short: "AI Lab", color: COLORS.ai, tag: "机器学习 / 大模型 / 计算机视觉", count: 4 },
  { id: "bigdata", name: "大数据与云计算实训室", short: "BigData", color: COLORS.bigdata, tag: "数据挖掘 / 分布式系统", count: 3 },
  { id: "se", name: "软件工程实训室", short: "SE", color: COLORS.se, tag: "架构设计 / DevOps / 质量工程", count: 4 },
  { id: "sec", name: "网络空间安全实训室", short: "Security", color: COLORS.sec, tag: "渗透测试 / 密码学 / 攻防", count: 3 },
  { id: "cloud", name: "云计算与系统实训室", short: "Cloud", color: COLORS.cloud, tag: "云原生 / 虚拟化 / 存储", count: 3 },
  { id: "mobile", name: "移动与智能终端实训室", short: "Mobile", color: COLORS.mobile, tag: "移动端开发 / IoT / 嵌入式", count: 3 },
];

const TEACHERS = [
  // AI
  { id: "t1", name: "陈志远", lab: "ai", title: "教授", research: "大语言模型对齐、多模态学习", quota: 16, taken: 11, exp: "12年AI方向研究，主持国家级项目3项" },
  { id: "t2", name: "林晓薇", lab: "ai", title: "副教授", research: "计算机视觉、图像生成", quota: 14, taken: 9, exp: "CV顶会论文20+篇" },
  { id: "t3", name: "王浩然", lab: "ai", title: "讲师", research: "强化学习、机器人决策", quota: 12, taken: 6, exp: "强化学习前沿算法研究" },
  { id: "t4", name: "赵思琪", lab: "ai", title: "副教授", research: "知识图谱、NLP推理", quota: 15, taken: 10, exp: "知识图谱与推理系统" },
  // BigData
  { id: "t5", name: "刘建国", lab: "bigdata", title: "教授", research: "分布式数据处理、流计算", quota: 16, taken: 14, exp: "大数据系统架构专家" },
  { id: "t6", name: "孙梦琪", lab: "bigdata", title: "副教授", research: "数据挖掘、推荐系统", quota: 14, taken: 12, exp: "推荐系统工业界经验" },
  { id: "t7", name: "周明轩", lab: "bigdata", title: "讲师", research: "图计算、社交网络分析", quota: 12, taken: 5, exp: "图神经网络与社交计算" },
  // SE
  { id: "t8", name: "黄文博", lab: "se", title: "教授", research: "软件架构、微服务设计", quota: 16, taken: 15, exp: "大型系统架构设计20年" },
  { id: "t9", name: "吴佳怡", lab: "se", title: "副教授", research: "DevOps、持续交付", quota: 14, taken: 8, exp: "DevOps实践与教学" },
  { id: "t10", name: "郑天宇", lab: "se", title: "讲师", research: "软件测试、质量保证", quota: 12, taken: 7, exp: "自动化测试方向" },
  { id: "t11", name: "冯雪婷", lab: "se", title: "副教授", research: "需求工程、形式化方法", quota: 14, taken: 9, exp: "形式化验证研究" },
  // Security
  { id: "t12", name: "许正阳", lab: "sec", title: "教授", research: "网络攻防、渗透测试", quota: 16, taken: 13, exp: "国家级网络安全专家" },
  { id: "t13", name: "何静雯", lab: "sec", title: "副教授", research: "密码学、区块链安全", quota: 14, taken: 10, exp: "密码协议设计" },
  { id: "t14", name: "曹睿", lab: "sec", title: "讲师", research: "恶意代码分析、逆向工程", quota: 12, taken: 4, exp: "恶意样本分析经验丰富" },
  // Cloud
  { id: "t15", name: "邓子昂", lab: "cloud", title: "教授", research: "云原生、容器编排", quota: 16, taken: 11, exp: "Kubernetes贡献者" },
  { id: "t16", name: "韩若曦", lab: "cloud", title: "副教授", research: "分布式存储、一致性协议", quota: 14, taken: 9, exp: "分布式系统研究" },
  { id: "t17", name: "宋子轩", lab: "cloud", title: "讲师", research: "边缘计算、资源调度", quota: 12, taken: 6, exp: "边缘计算方向" },
  // Mobile
  { id: "t18", name: "谢雨桐", lab: "mobile", title: "教授", research: "移动端架构、跨平台开发", quota: 16, taken: 12, exp: "移动应用架构专家" },
  { id: "t19", name: "唐俊杰", lab: "mobile", title: "副教授", research: "IoT、嵌入式系统", quota: 14, taken: 7, exp: "物联网系统设计" },
  { id: "t20", name: "罗思颖", lab: "mobile", title: "讲师", research: "可穿戴设备、人机交互", quota: 12, taken: 5, exp: "HCI与可穿戴研究" },
];

const STUDENTS = [
  { id: "s1", name: "林子轩", sid: "2023110101", gpa: 3.8, score: 88 },
  { id: "s2", name: "陈雨欣", sid: "2023110102", gpa: 3.6, score: 85 },
  { id: "s3", name: "王浩然", sid: "2023110103", gpa: 3.9, score: 92 },
  { id: "s4", name: "李思琪", sid: "2023110104", gpa: 3.5, score: 80 },
  { id: "s5", name: "张梓萱", sid: "2023110105", gpa: 3.7, score: 86 },
  { id: "s6", name: "刘子墨", sid: "2023110106", gpa: 3.4, score: 78 },
  { id: "s7", name: "赵雅婷", sid: "2023110107", gpa: 3.8, score: 89 },
  { id: "s8", name: "孙铭泽", sid: "2023110108", gpa: 3.6, score: 84 },
  { id: "s9", name: "周晓彤", sid: "2023110109", gpa: 3.3, score: 76 },
  { id: "s10", name: "吴俊豪", sid: "2023110110", gpa: 3.9, score: 94 },
];

/* 学生对老师的志愿选择（老师端看到的候选生） */
const PICKS = {
  t1: ["s1", "s3", "s5", "s7", "s10"],
  t2: ["s2", "s4", "s6", "s8"],
  t3: ["s1", "s5", "s9"],
  t4: ["s3", "s7", "s10"],
  t5: ["s2", "s6", "s8", "s9"],
  t6: ["s1", "s4", "s5"],
  t7: ["s3", "s7"],
  t8: ["s1", "s2", "s5", "s8", "s10"],
  t9: ["s4", "s6", "s9"],
  t10: ["s3", "s7"],
  t11: ["s1", "s5", "s8"],
  t12: ["s2", "s4", "s6", "s10"],
  t13: ["s1", "s7", "s9"],
  t14: ["s3", "s5"],
  t15: ["s2", "s6", "s8"],
  t16: ["s4", "s10"],
  t17: ["s1", "s7"],
  t18: ["s3", "s5", "s9"],
  t19: ["s2", "s6"],
  t20: ["s4", "s8", "s10"],
};

/* 流程阶段（学生侧时间线） */
const PHASES = [
  { n: 1, title: "集中宣讲", desc: "学院组织统一宣讲，由各实训室介绍项目方向、招录名额、培养安排与考核要求", time: "10月29日 14:00", color: "#34d399" },
  { n: 2, title: "实训室开放日", desc: "学生实地走访实训室，与导师、高年级学生交流，了解项目氛围和培养方式", time: "10月29日 — 10月30日", color: "#34d399" },
  { n: 3, title: "意向填报", desc: "学生最多填报 3 个平行导师意向，不分志愿先后；同时选择是否服从实训室内 / 全院调剂", time: "11月2日 08:00 — 12:00", color: "#fb923c" },
  { n: 4, title: "导师初选与面试", desc: "以实训室为单位统一组织面试，无论报名人数是否满额，所有报名学生均参加", time: "11月2日 12:00 — 11月3日 17:00", color: "#fb923c" },
  { n: 5, title: "拟录取与学生确认", desc: "仅收到 1 个拟录取意向的自动确认；收到 2 个及以上的在规定时间内自主选择唯一去向", time: "11月4日 08:00 — 12:00", color: "#60a5fa" },
  { n: 6, title: "分轮补录", desc: "学院公布剩余名额，未录取学生重新填报志愿；实训室统一组织面试、双向确认与顺位递补，依次完成第二轮和第三轮补录", time: "11月4日 12:00 — 11月5日 17:00", color: "#60a5fa" },
  { n: 7, title: "统筹调剂录取", desc: "三轮补录后剩余名额纳入全院调剂池，按优先级统筹安排：实训室内 → 全院实训室 → 约谈未服从调剂学生并作最终统筹", time: "11月6日 08:00 — 12:00", color: "#2dd4bf" },
  { n: 8, title: "结果公示与正式入组", desc: "学院汇总最终录取名单并公示，公示无异议后，学生正式加入实训室开展 AI+PBL 项目实训", time: "公示 1 天", color: "#2dd4bf" },
];

/* 管理员侧流程阶段开关 */
const ADMIN_PHASES = [
  { key: "briefing", name: "集中宣讲", status: "done" },
  { key: "open_day", name: "实训室开放日", status: "done" },
  { key: "r1_pick", name: "第一轮 · 学生初选", status: "active" },
  { key: "r1_interview", name: "第一轮 · 面试", status: "locked" },
  { key: "r1_teacher_pick", name: "第一轮 · 导师选学生", status: "locked" },
  { key: "r1_final", name: "第一轮 · 学生终选", status: "locked" },
  { key: "r1_diversion", name: "第一轮 · 调剂分流", status: "locked" },
  { key: "r2", name: "第二轮补录（全流程）", status: "locked" },
  { key: "r3", name: "第三轮补录（全流程）", status: "locked" },
  { key: "waitpool", name: "待选池 · 约谈安置", status: "locked" },
];

/* 待选池学生 */
const WAITPOOL = [
  { id: "wp1", name: "周晓彤", sid: "2023110109", reason: "三轮未录取且不服从调剂", rounds: 3 },
  { id: "wp2", name: "刘子墨", sid: "2023110106", reason: "仅服从实训室内调剂，统筹未安置", rounds: 3 },
  { id: "wp3", name: "李思琪", sid: "2023110104", reason: "服从校内调剂但名额已满", rounds: 3 },
];

/* 录取名单示例（老师端） */
const ADMITTED = {
  t1: ["s1", "s3", "s10"],
  t8: ["s2", "s5"],
};

const DATA = { LABS, TEACHERS, STUDENTS, PICKS, PHASES, ADMIN_PHASES, WAITPOOL, ADMITTED, COLORS };
