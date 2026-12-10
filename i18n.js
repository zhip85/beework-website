/* BeeWork project site — bilingual (zh source <-> en) */
(function () {
  'use strict';

  var DICT = {
    "跳到主要内容": "Skip to main content",
    "产品能力": "Product",
    "工作原理": "How it works",
    "技术架构": "Architecture",
    "AI 门户": "AI portal",
    "快速开始": "Quickstart",
    "开源许可": "License",
    "GitHub 仓库": "GitHub repository",
    "企业级 · 多租户 · 源码可用": "Enterprise · Multi-tenant · Source-available",
    "把企业的 AI 能力，": "Build, publish, and operate",
    "安全地构建、发布与运营": "enterprise AI — securely",
    "BeeWork 是一个面向企业的多租户 AI 智能体平台。在同一控制台里创建智能体与流程、挂载知识与能力、完成安全与术语编排，经审批发布到网站、H5 和开放 API，并持续运营与治理。": "BeeWork is a multi-tenant AI agent platform for enterprises. Create agents and flows, attach knowledge and capabilities, enforce security and terminology policies, then publish with approval to websites, H5, and open APIs — all from one console, with ongoing operations and governance.",
    "在 GitHub 查看源码": "View source on GitHub",
    "智能体": "Agents",
    "流程画布": "Flow canvas",
    "知识库": "Knowledge base",
    "能力中心": "Capability hub",
    "渠道发布": "Channel publishing",
    "AI 员工门户": "AI employee portal",
    "核心产品闭环已可运行；功能与进度以仓库任务看板与开发进度为准。": "The core product loop is operational; see the repository's task board and development status for current functionality and progress.",
    "beework.local / 智能体工作台": "beework.local / Agent workspace",
    "工作台": "Workspace",
    "能力": "Capabilities",
    "渠道": "Channels",
    "运营": "Operations",
    "+ 新建": "+ New",
    "在线智能体": "Live agents",
    "今日会话": "Sessions today",
    "回答满意度": "Satisfaction",
    "客户成功助手": "Customer success agent",
    "Agent · 已发布": "Agent · Published",
    "运行中": "Running",
    "合同审阅流程": "Contract review flow",
    "Chatflow · 审批中": "Chatflow · In review",
    "待审批": "Pending approval",
    "周报数据汇总": "Weekly report summary",
    "Workflow · 已发布": "Workflow · Published",
    "创建": "Create",
    "编排": "Orchestrate",
    "测试": "Test",
    "审批": "Approve",
    "发布": "Publish",
    "审批已通过": "Approved",
    "· 版本 V12": "· Version V12",
    "PII 已脱敏后进入模型": "PII redacted before model calls",
    "平台形态": "Platform surfaces",
    "租户控制台": "Tenant console",
    "· 构建与治理": "· Build & govern",
    "· 全员使用": "· For everyone",
    "平台运营后台": "Platform operations",
    "· SaaS 运营": "· SaaS operations",
    "基于": "Built on",
    "构建": "",
    "从智能体构建，到企业级治理的一体化平台": "One platform from agent building to enterprise governance",
    "构建、知识、能力、渠道、运营与平台管理放在同一套控制面中，减少工具割裂，让 AI 能力真正进入业务流程。": "Building, knowledge, capabilities, channels, operations, and platform management share one control plane — fewer disconnected tools, more AI actually embedded in business processes.",
    "智能体与流程画布": "Agents and flow canvas",
    "Agent、Chatflow、Workflow 共享统一工作台。节点画布、调试预览、试运行与版本管理，覆盖从简单指令到复杂流程的构建需求。": "Agent, Chatflow, and Workflow share one workspace. Node canvas, debug preview, dry runs, and versioning cover everything from simple instructions to complex flows.",
    "版本回滚": "Version rollback",
    "知识与能力中心": "Knowledge and capabilities",
    "知识库、FAQ、文档解析与回答引用；Skill、MCP、API 插件与外部流程连接统一挂载，按需绑定到智能体。": "Knowledge bases, FAQs, document parsing, and answer citations; Skills, MCP, API plugins, and external flow connections mount uniformly and bind to agents on demand.",
    "API 插件": "API plugins",
    "渠道与体验": "Channels and experience",
    "网站挂件、H5 与开放 API 统一发布。平台、租户、智能体、渠道四级体验继承，配合组件库与体验编辑器保持一致。": "Publish to website widgets, H5, and open APIs. Four-level experience inheritance (platform, tenant, agent, channel) keeps delivery consistent with the component library and experience editor.",
    "网站挂件": "Website widget",
    "开放 API": "Open API",
    "体验继承": "Experience inheritance",
    "编排与治理": "Orchestration and governance",
    "请求进入模型前执行安全基线、PII 识别与脱敏、术语表与问题改写、长期记忆，以及 L2 意图判断与 L3 规划。": "Before any model call: security baselines, PII detection and redaction, terminology and query rewriting, long-term memory, plus L2 intent routing and L3 planning.",
    "PII 脱敏": "PII redaction",
    "术语表": "Terminology",
    "长期记忆": "Long-term memory",
    "意图路由": "Intent routing",
    "运营与追踪": "Operations and tracing",
    "实时会话、会话详情、反馈与质量分，配合 Langfuse 调用追踪，把回答质量与运行成本放进同一视图。": "Live sessions, session details, feedback, and quality scores, with Langfuse tracing, bring answer quality and operating cost into one view.",
    "实时会话": "Live sessions",
    "反馈质量分": "Feedback scores",
    "调用追踪": "Call tracing",
    "用量统计": "Usage analytics",
    "租户创建与生命周期（含双人复核）、套餐权益与配额、模型目录与 LiteLLM 同步、平台级安全基线与审计。": "Tenant creation and lifecycle with dual approval, plan entitlements and quotas, a model catalog synced with LiteLLM, platform-level security baselines, and audit.",
    "多租户": "Multi-tenant",
    "套餐配额": "Plan quotas",
    "模型目录": "Model catalog",
    "平台审计": "Platform audit",
    "从一句指令，到一次受控的企业级发布": "From a single instruction to a controlled enterprise release",
    "五个阶段构成完整闭环，每一步都有对应的测试、审批与可追溯记录。": "Five stages form a complete loop, each with testing, approval, and a traceable record.",
    "选择 Agent、Chatflow 或 Workflow，用向导定义身份、指令与边界。": "Choose Agent, Chatflow, or Workflow, and define identity, instructions, and boundaries with a guided setup.",
    "创建向导": "Guided creation",
    "挂载知识库与能力，编排安全、术语、记忆与意图路由。": "Attach knowledge and capabilities; orchestrate security, terminology, memory, and intent routing.",
    "四级体验继承": "Four-level inheritance",
    "测试台与测试用例、调试预览与试运行，确认回答与引用。": "Test bench and test cases, debug preview, and dry runs to verify answers and citations.",
    "测试台": "Test bench",
    "审批驱动的发布，不可变版本、版本对比与一键回滚。": "Approval-driven publishing with immutable versions, diffing, and one-click rollback.",
    "审批发布": "Approval publishing",
    "分发到渠道与员工门户，持续观察会话、反馈、用量与追踪。": "Distribute to channels and the employee portal; continuously observe sessions, feedback, usage, and traces.",
    "持续治理": "Continuous governance",
    "自研控制面，开放引擎协作": "An in-house control plane, open engines",
    "BeeWork 自研控制面与 LangGraph 运行时；模型网关、知识引擎与调用追踪使用成熟开源产品的官方镜像或云服务，平台只调用它们的 HTTP API。": "BeeWork builds its own control plane and LangGraph runtime; the model gateway, knowledge engine, and tracing use official images or cloud services of mature open-source products, accessed only through their HTTP APIs.",
    "体验层": "Experience",
    "网站挂件 / H5": "Website widget / H5",
    "渠道与开放接口": "Channels and APIs",
    "开放 API /v1": "Open API /v1",
    "事件 Webhook": "Event webhooks",
    "智能体控制面": "Agent control plane",
    "版本与发布": "Versions and releases",
    "权限与审计": "Permissions and audit",
    "编排 OC": "Orchestration (OC)",
    "安全基线": "Security baseline",
    "PII 识别": "PII detection",
    "术语与改写": "Terminology and rewriting",
    "L2 / L3 路由规划": "L2 / L3 routing and planning",
    "运行时": "Runtime",
    "LangGraph 运行时": "LangGraph runtime",
    "受控工具执行器": "Governed tool executor",
    "超时 / 重试 / 熔断": "Timeouts / retries / circuit breaking",
    "后台任务 Worker": "Background worker",
    "第三方引擎": "Third-party engines",
    "LiteLLM 模型网关": "LiteLLM model gateway",
    "Dify 知识引擎": "Dify knowledge engine",
    "Langfuse 追踪": "Langfuse tracing",
    "RAGFlow（可选）": "RAGFlow (optional)",
    "基础设施": "Infrastructure",
    "对象存储": "Object storage",
    "KMS 信封加密": "KMS envelope encryption",
    "边界清晰：": "Clear boundaries:",
    "模型调用只经 LiteLLM，知识检索只经知识引擎，调用追踪只经 Langfuse；BeeWork 不重建这些能力，也不读写它们的内部存储。": "Model calls go only through LiteLLM, retrieval only through the knowledge engine, and tracing only through Langfuse; BeeWork neither rebuilds these capabilities nor reads or writes their internal storage.",
    "让每位员工，都有一个 AI 工作入口": "Give every employee an AI entry point for work",
    "管理员把已发布的智能体、Chatflow 与 Workflow 上架为门户应用，配置品牌、导航与可见范围；员工在统一入口里对话、发起项目、发现 AI 应用。": "Admins publish released agents, Chatflows, and Workflows as portal apps, configuring branding, navigation, and visibility; employees chat, start projects, and discover AI apps from one place.",
    "应用上架与下架：": "Publishing and unpublishing:",
    "管理员决定哪些资源进入门户，以及谁能看到。": "Admins decide which resources enter the portal and who can see them.",
    "席位与成员分配：": "Seats and membership:",
    "门户席位独立于控制台席位，按合同授予、按成员分配。": "Portal seats are separate from console seats, granted by contract and assigned per member.",
    "使用分析与治理：": "Usage analytics and governance:",
    "查看使用情况，并把品牌、导航和会话能力做成可配置策略。": "Review usage and turn branding, navigation, and conversation capabilities into configurable policies.",
    "响应式体验：": "Responsive experience:",
    "桌面与移动端一致可用，个人中心从账号菜单进入。": "Works consistently on desktop and mobile, with the profile under the account menu.",
    "员工 AI 门户": "Employee AI portal",
    "你好，今天想用 AI 完成什么？": "Hi — what would you like to get done with AI today?",
    "从企业已上架的 AI 应用开始，或直接发起一次对话。": "Start from an approved AI app, or just start a conversation.",
    "帮我整理本周销售会议的要点…": "Summarize this week's sales meeting highlights…",
    "发送": "Send",
    "会议纪要": "Meeting notes",
    "合同审阅": "Contract review",
    "销售分析": "Sales analysis",
    "知识问答": "Knowledge Q&A",
    "客户助手": "Customer assistant",
    "周报生成": "Weekly report",
    "已为你汇总 3 个项目的本周进展，并标注了": "I've summarized progress across 3 projects this week and flagged",
    "2 处待确认风险": "2 risks to confirm",
    "。需要我生成周报草稿吗？": ". Want me to draft the weekly report?",
    "安全与治理": "Security and governance",
    "企业级治理，写进产品底座": "Enterprise governance, built into the foundation",
    "多租户隔离、服务端权限、审计与密钥管理不是附加项，而是每个写操作的默认要求。": "Tenant isolation, server-side permissions, audit, and key management aren't add-ons — they're the default requirement for every write operation.",
    "租户隔离与服务端权限": "Tenant isolation and server-side permissions",
    "组织、角色与成员由数据库复合外键约束，不会跨租户；每个接口在服务端校验有效权限，前端导航隐藏不能替代鉴权。": "Organizations, roles, and members are constrained by composite foreign keys and cannot cross tenants; every endpoint verifies effective permissions server-side — hiding navigation is never a substitute.",
    "PII 与安全基线": "PII and security baselines",
    "请求进入模型前执行识别、脱敏与平台 / 租户策略；上传文件可接入病毒扫描，把风险挡在运行时之外。": "Detection, redaction, and platform/tenant policies run before requests reach the model; uploads can be virus-scanned, keeping risk outside the runtime.",
    "审计与合规能力": "Audit and compliance",
    "SHA-256 哈希链审计日志与导出，登录失败锁定、会话超时与 MFA；保留期清理每日执行，可手动触发。": "SHA-256 hash-chained audit logs and export, login lockout, session timeouts, and MFA; retention cleanup runs daily and can be triggered manually.",
    "密钥、数据与可观测": "Keys, data, and observability",
    "KMS 信封加密与密钥轮换、对象存储适配、备份与恢复；Prometheus 与 Grafana 提供平台级指标与告警基础。": "KMS envelope encryption and key rotation, object storage adapters, backup and restore; Prometheus and Grafana provide platform-level metrics and alerting.",
    "本机拉起一套完整环境": "Bring up a complete environment locally",
    "需要 Docker Desktop 与 Docker Compose v2。默认启动前端、API、Worker、PostgreSQL、Valkey、LiteLLM 与本地邮件服务。": "Requires Docker Desktop and Docker Compose v2. By default it starts the frontend, API, worker, PostgreSQL, Valkey, LiteLLM, and a local mail service.",
    "从示例复制配置，默认密码仅用于本地开发。": "Copy the sample config; default passwords are for local development only.",
    "前端工作台，AI 员工门户位于": "Frontend workspace; the AI employee portal is at",
    "后端 API 文档（OpenAPI）与健康检查。": "Backend API docs (OpenAPI) and health checks.",
    "Mailpit，本地接收邀请等邮件。": "Mailpit for local emails such as invitations.",
    "复制": "Copy",
    "# 获取源码": "# Clone the repository",
    "# 准备本地配置": "# Prepare local configuration",
    "# 启动全部服务": "# Start all services",
    "前端": "Frontend",
    "源码可用，按需商用": "Source-available, commercial use on request",
    "BeeWork 以 Apache License 2.0 为基础，附加三条条件发布，属于源码可用（source-available）许可。": "BeeWork is released under the Apache License 2.0 plus three conditions — a source-available license.",
    "免费使用": "Free to use",
    "自用、学习与交付": "Self-use, learning, and delivery",
    "个人学习与研究": "Personal learning and research",
    "企业或集团内部使用": "Internal use by an enterprise or group",
    "集成商为每个客户独立部署，并保留 BeeWork 标识": "Integrators deploy separately for each customer and keep BeeWork branding",
    "需要商业授权": "Commercial license required",
    "多租户运营与平台组件": "Multi-tenant operations and platform components",
    "用同一套部署向本企业以外的多个客户提供服务": "Serving multiple customers outside your organization from one deployment",
    "去除或替换 BeeWork 标识与版权信息": "Removing or replacing BeeWork branding and copyright notices",
    "使用平台版组件（租户开通、套餐、配额与计费）": "Using platform-edition components (tenant provisioning, plans, quotas, and billing)",
    "商业授权联系：": "Commercial licensing:",
    "合作与咨询：": "Partnerships and inquiries: ",
    "· 详见仓库": "· See the repository's",
    "与": "and",
    "商业授权说明": "commercial licensing terms",
    "。对外请按“BeeWork Open Source License 发布”表述。": ". Describe it externally as \"released under the BeeWork Open Source License\".",
    "开放源码，等你一起构建企业 AI 的基础设施": "Open source. Build the infrastructure for enterprise AI with us.",
    "查看代码、任务看板与开发进度，从本地环境开始体验完整闭环。": "Explore the code, task board, and development status, and experience the complete loop locally.",
    "前往 GitHub": "Go to GitHub",
    "查看快速开始": "View quickstart",
    "面向企业的多租户 AI 智能体平台。构建、编排、发布并运营企业 AI 能力。": "A multi-tenant AI agent platform for enterprises. Build, orchestrate, publish, and operate enterprise AI.",
    "产品": "Product",
    "文档": "Docs",
    "任务看板": "Task board",
    "开发进度": "Development status",
    "工程规范": "Engineering guide",
    "项目": "Project",
    "参与贡献": "Contributing",
    "商业授权联系": "Commercial licensing",
    "Copyright © 2026 李智 (Li Zhi) · BeeWork Open Source License": "Copyright © 2026 Li Zhi · BeeWork Open Source License",
    "本页为 BeeWork 项目介绍站点，功能与进度以仓库为准。": "This is the BeeWork project site; functionality and progress follow the repository."
  };

  var EXTRA = {
    '已复制': 'Copied',
    '打开导航菜单': 'Open navigation menu',
    '关闭导航菜单': 'Close navigation menu'
  };

  var META = {
    zh: {
      title: 'BeeWork · 企业级多租户 AI 智能体平台',
      desc: 'BeeWork 是面向企业的多租户 AI 智能体平台：在同一控制台创建智能体与流程、挂载知识库与能力、完成安全与术语编排，经审批发布到网站、H5 与开放 API，并通过 AI 员工门户让全员使用。',
      ogTitle: 'BeeWork · 企业级多租户 AI 智能体平台',
      ogDesc: '构建智能体、编排治理、审批发布、运营追踪，一套平台完成企业 AI 能力的全生命周期。'
    },
    en: {
      title: 'BeeWork · Enterprise Multi-tenant AI Agent Platform',
      desc: 'BeeWork is a multi-tenant AI agent platform for enterprises. Build agents and flows, attach knowledge and capabilities, enforce security and terminology policies, publish with approval to websites, H5, and open APIs, and let every employee use them through the AI portal.',
      ogTitle: 'BeeWork · Enterprise Multi-tenant AI Agent Platform',
      ogDesc: 'Build agents, orchestrate governance, publish with approval, and trace operations — one platform for the full lifecycle of enterprise AI.'
    }
  };

  var STORAGE_KEY = 'beework-site-lang';
  var originals = new WeakMap();
  var current = 'zh';

  function detectLang() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { saved = null; }
    if (saved === 'zh' || saved === 'en') return saved;
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i] || '').toLowerCase();
      if (l.indexOf('zh') === 0) return 'zh';
      if (l.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }

  function lookup(core, lang) {
    if (lang === 'en') {
      if (Object.prototype.hasOwnProperty.call(DICT, core)) return DICT[core];
      if (Object.prototype.hasOwnProperty.call(EXTRA, core)) return EXTRA[core];
    }
    return core;
  }

  function translateTextNode(node, lang) {
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    var orig = originals.get(node);
    var core = orig.trim();
    if (!core) return;
    var lead = orig.slice(0, orig.indexOf(core));
    var trail = orig.slice(orig.indexOf(core) + core.length);
    node.nodeValue = lead + lookup(core, lang) + trail;
  }

  function walk(root, lang) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var p = node.parentNode;
      if (!p) continue;
      if (p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE' || p.nodeName === 'NOSCRIPT') continue;
      if (p.id === 'copyBtn' || p.getAttribute('data-i18n-skip') === '1') continue;
      translateTextNode(node, lang);
    }
  }

  function t(key) {
    return lookup(key, current);
  }

  function syncAria(lang) {
    var isEn = lang === 'en';
    var brand = document.querySelector('.nav-inner .brand');
    if (brand) brand.setAttribute('aria-label', isEn ? 'BeeWork home' : 'BeeWork 首页');
    var nav = document.querySelector('.nav-inner nav');
    if (nav) nav.setAttribute('aria-label', isEn ? 'Main navigation' : '主导航');
    var group = document.querySelector('.lang-switch');
    if (group) group.setAttribute('aria-label', isEn ? 'Language' : '语言');
    var toggle = document.getElementById('menuToggle');
    if (toggle) {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-label', isEn
        ? (open ? 'Close navigation menu' : 'Open navigation menu')
        : (open ? '关闭导航菜单' : '打开导航菜单'));
    }
    var buttons = document.querySelectorAll('.lang-btn');
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].setAttribute('aria-pressed', String(buttons[j].getAttribute('data-lang-btn') === lang));
    }
  }

  function apply(lang, persist) {
    current = lang === 'en' ? 'en' : 'zh';
    document.documentElement.lang = current === 'en' ? 'en' : 'zh-CN';
    var meta = META[current];
    document.title = meta.title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', meta.desc);
    var ot = document.querySelector('meta[property="og:title"]');
    if (ot) ot.setAttribute('content', meta.ogTitle);
    var od = document.querySelector('meta[property="og:description"]');
    if (od) od.setAttribute('content', meta.ogDesc);

    walk(document.body, current);

    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && copyBtn.getAttribute('data-copied') !== '1') {
      copyBtn.textContent = current === 'en' ? 'Copy' : '复制';
    }

    syncAria(current);
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, current); } catch (e) { /* ignore */ }
    }
  }

  function bind() {
    var buttons = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        apply(this.getAttribute('data-lang-btn'), true);
      });
    }
    apply(detectLang());
  }

  window.beeworkI18n = { apply: apply, t: t, getLang: function () { return current; } };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
