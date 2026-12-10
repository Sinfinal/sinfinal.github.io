const LANG_KEY = 'sinfinal_portfolio_lang_v1';

const DICT = {
  en: {
    pageTitle: 'Sinfinal — Open Source Works',
    navWorks: 'Works',
    navArchive: 'Archive',
    navFocus: 'Focus',
    heroTitle: 'Precision tools,<br />built to outlast hype.',
    heroLead: 'Independent open-source work across Rust visual engines, browser darkrooms, and AI agent tooling.',
    ctaWorks: 'Selected Works',
    ctaGithub: 'github.com/Sinfinal',
    worksTitle: 'Selected Works',
    descSafelight: 'Zero-build analog darkroom and browser-local BYOK AI photography studio with pixel-level film grading, 64-bin RGB histogram, and a pinned 35mm storyboard reel.',
    descKadro: 'Pure-Rust headless Figma, Flexbox/Grid auto-layout, diagram, chart, and deterministic visual-lint engine built for AI agents — CLI, Live Studio, and 5-tool MCP server.',
    openLive: 'Open Studio',
    openPlayground: 'Live Playground',
    viewSource: 'Source',
    archiveTitle: 'Archive Index',
    descPatch: 'Automated Anolis OS ANCK Linux kernel CVE hot-patch synthesis, Agent decisioning, and kpatch verification platform.',
    descCareer: 'Multi-agent career workflow and job-application orchestration platform.',
    descIm: 'Distributed instant messaging architecture and real-time gateway service.',
    descBluebell: 'Go backend community API service with Redis ranking and JWT auth.',
    focusTitle: 'Focus',
    focus1Title: 'Visual & Layout Engines',
    focus1Desc: 'Deterministic layout in Rust and WebAssembly, vector/PDF export, pixel-level HTML5 Canvas rendering, and restrained motion systems.',
    focus2Title: 'AI Agent Tooling',
    focus2Desc: 'Model Context Protocol (MCP) servers, structured RAG verification pipelines, and browser-local BYOK workspaces without proxy lock-in.',
    focus3Title: 'Systems Engineering',
    focus3Desc: 'Linux kernel hot-patching workflows, distributed messaging backends, and zero-dependency static web architecture.',
    langSwitch: '中文',
  },
  zh: {
    pageTitle: 'Sinfinal — 开源作品集',
    navWorks: '代表作',
    navArchive: '归档索引',
    navFocus: '方向',
    heroTitle: '以工程与克制，<br />打磨本地优先工具。',
    heroLead: '专注于 Rust 视觉排版引擎、浏览器实时暗房与 AI Agent 工具链的独立开源项目。',
    ctaWorks: '浏览代表作',
    ctaGithub: 'github.com/Sinfinal',
    worksTitle: '代表作',
    descSafelight: '零构建胶片感 AI 摄影与浏览器实时 Canvas 暗房工作台，内置像素级调色、64 档 RGB 直方图、物理分屏拉帘与 35mm 分镜胶卷。',
    descKadro: '面向 AI Agent 的纯 Rust 无头视觉引擎，支持 Flexbox/Grid 自动布局、图表、架构图、12 项确定性视觉检查与 5 工具 MCP 服务。',
    openLive: '打开暗房',
    openPlayground: '在线演练场',
    viewSource: '查看源码',
    archiveTitle: '归档索引',
    descPatch: '面向 Anolis OS ANCK 内核 CVE 的热补丁自动生成与验证平台，集成 RAG 检索、Agent 决策与 kpatch 构建。',
    descCareer: '多 Agent 协作的求职工作流与编排平台。',
    descIm: '分布式 IM 即时通讯架构与实时网关服务。',
    descBluebell: '基于 Go、Redis 热度排行与 JWT 鉴权的社区后端服务。',
    focusTitle: '专注方向',
    focus1Title: '视觉与排版引擎',
    focus1Desc: '基于 Rust / WebAssembly 的确定性排版与矢量渲染、HTML5 Canvas 像素级图像处理及克制的动效体系。',
    focus2Title: 'AI Agent 工具链',
    focus2Desc: 'MCP 服务协议、结构化 RAG 校验流水线与无后端锁定的浏览器本地 BYOK 工作台。',
    focus3Title: '系统工程',
    focus3Desc: 'Linux 内核热补丁自动化流程、分布式即时通讯后端与零依赖静态 Web 架构。',
    langSwitch: 'EN',
  },
};

function detectLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'en' || q === 'zh') return q;
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {}
  return (navigator.language || 'en').toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

let lang = detectLang();

function applyLang() {
  const dict = DICT[lang] || DICT.en;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = dict.pageTitle;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = dict[el.dataset.i18n];
    if (val) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const val = dict[el.dataset.i18nHtml];
    if (val) el.innerHTML = val;
  });
  const btn = document.getElementById('btnLang');
  if (btn) btn.textContent = dict.langSwitch;
}

async function hydrateStars() {
  try {
    const res = await fetch('https://api.github.com/users/Sinfinal/repos?per_page=30&type=owner');
    if (!res.ok) return;
    const repos = await res.json();
    const map = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
    document.querySelectorAll('[data-repo-stars]').forEach((el) => {
      const repo = map.get(el.dataset.repoStars.toLowerCase());
      if (repo && typeof repo.stargazers_count === 'number' && repo.stargazers_count > 0) {
        el.textContent = `★ ${repo.stargazers_count}`;
      }
    });
  } catch {}
}

applyLang();
document.getElementById('btnLang')?.addEventListener('click', () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {}
  applyLang();
});
hydrateStars();
