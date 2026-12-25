import type { Locale } from "../content/i18n";

const deliveryCopy = {
  en: {
    badge: "Live Module · Mantle Delivery",
    title: "Mantle Delivery: governed AI for executive project reporting & sign-offs",
    lead: "Built with dedicated views for Executive / CEO, PMO / Delivery Lead and Risk & Compliance. Teams drop in weekly notes or Excel trackers—Mantle masks confidential client, vendor and regulatory details before AI proposes structured plan diffs, tracks Budget vs. Actual spend, dispatches automated 08:30 HKT morning briefs with 1-click dual sign-off links, and exports editable POAP & Steering Committee PowerPoint packs.",
    steps: [
      { num: "01", title: "Collect & mask", body: "Drop in weekly notes or Excel trackers; Mantle masks client names, vendor fees and regulatory refs before AI." },
      { num: "02", title: "AI diff & budget", body: "Review AI-proposed workstream %, milestone and task updates alongside live Budget vs. Actual variance." },
      { num: "03", title: "Dual sign-off", body: "Sponsor and Delivery Lead approve material Go-Live or budget shifts via signed links with full audit proof." },
      { num: "04", title: "08:30 brief & .pptx", body: "Send automated 08:30 HKT executive email digests and export editable POAP & SteerCo .pptx decks." },
    ],
    emailHeader: "08:30 Executive Brief · Core Banking Migration",
    emailBadge: "DATA MASKED BEFORE AI",
    approvalLabel: "Needs approval",
    approvalTitle: "Move Go-Live date: 15 Oct → 29 Oct",
    approvalMeta: "Sponsor ✓ Approved  ·  Delivery Lead ⏳ Pending (2-approver rule)",
    actionLabel: "Budget vs. Actual",
    actionBody: "HK$12.4M spent of HK$18.5M plan (+3.8% forecast variance) · Confirm UAT sign-off before Fri 17:00",
    protectedLabel: "Protected inside Mantle",
    protectedTokens: ["[CLIENT_01]", "[VENDOR_FEE_01]", "[HKMA_REF_01]"],
    poapHeader: "Plan on a Page (POAP) · SteerCo Pack",
    poapBadge: "EDITABLE .PPTX",
    poapStatusLabel: "Overall status · Budget HK$12.4M / HK$18.5M",
    poapStatusValue: "AMBER · 1 decision pending · 3 role views",
    workstreams: [
      { name: "Regulatory readiness", pct: 88, state: "On track" },
      { name: "Parallel run & UAT", pct: 64, state: "At risk" },
      { name: "Staff training", pct: 76, state: "On track" },
      { name: "Go-Live & hypercare", pct: 35, state: "Pending sign-off" },
    ],
    poapFooter: "Synced to cloud project record · Audit ID MNT-DEL-001 · Governance Proof (.json)",
    horizonKicker: "Mantle Control Plane Horizon · From Data to Decisions to Agent Spend",
    horizon: [
      {
        stage: "Now · Live Platform",
        tone: "green",
        title: "1. Data Governance & BYOM",
        body: "Live AI Workspace with custom confidential watchlists, exact-payload approval and AES-256 encrypted BYOM keys for OpenAI, Claude, Gemini & Azure.",
      },
      {
        stage: "Now · Live Module",
        tone: "blue",
        title: "2. Decision & Project Governance",
        body: "Mantle Delivery with Executive/PMO/Risk views, Budget vs. Actual, automated 08:30 HKT briefs, dual sign-offs & editable .pptx decks.",
      },
      {
        stage: "Roadmap · Planned",
        tone: "amber",
        title: "3. Action & Spend Governance",
        body: "Non-custodial spend caps, vendor allowlists and Finance approvals as organisations deploy autonomous AI agents.",
      },
    ],
    disclaimer: "Live across Mantle Intelligence — supports cloud persistence, role-based Executive/PMO/Risk views, Budget vs. Actual tracking and automated 08:30 HKT brief delivery.",
  },
  "zh-hk": {
    badge: "現已推出 · Mantle Delivery",
    title: "Mantle Delivery：受管控的項目匯報與高層審批 AI 助手",
    lead: "內置行政總裁、項目管理處（PMO）及風險合規三套專屬視角。團隊提交每週進度或上載 Excel 後，Mantle 會先遮蔽客戶、供應商報價及監管編號，再由 AI 建議精確進度更新、追蹤預算與實際開支、自動寄發附帶簽批連結的 08:30 早報電郵，並匯出可編輯單頁計劃書（POAP）及指導委員會 PowerPoint 簡報。",
    steps: [
      { num: "01", title: "收集並遮蔽資料", body: "貼上每週紀錄或上載 Excel，在 AI 接觸前自動遮蔽客戶名稱、報價及監管編號。" },
      { num: "02", title: "AI 比對與預算", body: "覆核 AI 建議的工作流進度、里程碑及任務更新，同步掌握預算與實際開支偏差。" },
      { num: "03", title: "雙重正式審批", body: "重大上線日期或預算改動須由贊助人及交付主管透過簽署連結確認，留存審計證據。" },
      { num: "04", title: "08:30 早報及簡報", body: "自動寄發 08:30 高層早報電郵，並一鍵匯出可編輯 POAP 及 SteerCo .pptx 簡報。" },
    ],
    emailHeader: "08:30 高層摘要 · 核心銀行系統遷移",
    emailBadge: "送往 AI 前已遮蔽敏感資料",
    approvalLabel: "待批准決定",
    approvalTitle: "調整上線日期：10 月 15 日 → 10 月 29 日",
    approvalMeta: "項目贊助人 ✓ 已批准  ·  交付主管 ⏳ 待確認（雙人審批規則）",
    actionLabel: "預算與實際開支",
    actionBody: "已開支 HK$12.4M / 預算 HK$18.5M（預測偏差 +3.8%）· 於星期五 17:00 前確認 UAT 簽核",
    protectedLabel: "已在 Mantle 內受保護",
    protectedTokens: ["[客戶_01]", "[供應商報價_01]", "[監管編號_01]"],
    poapHeader: "單頁計劃書（POAP）· 指導委員會簡報",
    poapBadge: "可編輯 .PPTX",
    poapStatusLabel: "項目總體狀態 · 預算 HK$12.4M / HK$18.5M",
    poapStatusValue: "黃燈 · 1 項決定待批 · 三角色專屬視角",
    workstreams: [
      { name: "監管合規準備", pct: 88, state: "進度正常" },
      { name: "並行運行及 UAT", pct: 64, state: "存在風險" },
      { name: "員工培訓", pct: 76, state: "進度正常" },
      { name: "上線及護航期", pct: 35, state: "待審批" },
    ],
    poapFooter: "與雲端項目紀錄同步 · 審計編號 MNT-DEL-001 · 合規證明（.json）",
    horizonKicker: "Mantle 企業管控平台演進 · 由資料管控、決策簽批，延伸至 AI 助手開支守則",
    horizon: [
      {
        stage: "現已推出 · 核心平台",
        tone: "green",
        title: "1. 資料管控與多模型 BYOM",
        body: "AI 文件平台內置自訂機密詞彙、傳送前淨化確認，並以 AES-256 加密密鑰連接 OpenAI、Claude、Gemini 及 Azure。",
      },
      {
        stage: "現已推出 · 核心模組",
        tone: "blue",
        title: "2. 決策與項目管控",
        body: "Mantle Delivery 支援高層／PMO／合規三視角、預算對實際開支、08:30 自動早報、雙重簽批及 .pptx 匯出。",
      },
      {
        stage: "路線圖 · 規劃中",
        tone: "amber",
        title: "3. 行動與開支管控",
        body: "以非託管方式為企業 AI 助手設定消費上限、核准供應商名單及財務審批閘口。",
      },
    ],
    disclaimer: "現已於 Mantle Intelligence 平台全面推出 — 支援雲端同步、三角色視角、預算追蹤及每日 08:30 早報寄發。",
  },
  "zh-cn": {
    badge: "现已上线 · Mantle Delivery",
    title: "Mantle Delivery：受管控的项目汇报与高管审批 AI 助手",
    lead: "内置高管/CEO、项目管理处（PMO）与风险合规三套专属视角。团队粘贴每周更新或上传 Excel 后，Mantle 会先遮蔽客户名称、供应商报价及监管编号，再由 AI 提出精确进度 diff、追踪预算对比实际支出、自动派发附带一键签批链接的 08:30 早报邮件，并导出可编辑单页计划书（POAP）与指导委员会 PowerPoint 汇报。",
    steps: [
      { num: "01", title: "收集并遮蔽数据", body: "粘贴每周纪要或上传 Excel，在 AI 接触前自动遮蔽客户名称、报价与监管编号。" },
      { num: "02", title: "AI 比对与预算", body: "复核 AI 建议的工作流进度、里程碑及任务更新，同步掌控预算对比实际支出偏差。" },
      { num: "03", title: "双重正式审批", body: "重大上线日期或预算调整须由赞助人及交付负责人通过签名链接确认，完整留证。" },
      { num: "04", title: "08:30 早报与汇报", body: "自动发送 08:30 高管早报邮件，并一键导出可编辑 POAP 及 SteerCo .pptx 演示文稿。" },
    ],
    emailHeader: "08:30 高管摘要 · 核心银行系统迁移",
    emailBadge: "送往 AI 前已遮蔽敏感数据",
    approvalLabel: "待批准决定",
    approvalTitle: "调整上线日期：10 月 15 日 → 10 月 29 日",
    approvalMeta: "项目赞助人 ✓ 已批准  ·  交付负责人 ⏳ 待确认（双人审批规则）",
    actionLabel: "预算与实际支出",
    actionBody: "已支出 HK$12.4M / 预算 HK$18.5M（预测偏差 +3.8%）· 于周五 17:00 前确认 UAT 签核",
    protectedLabel: "已在 Mantle 内受保护",
    protectedTokens: ["[客户_01]", "[供应商报价_01]", "[监管编号_01]"],
    poapHeader: "单页计划书（POAP）· 指导委员会汇报",
    poapBadge: "可编辑 .PPTX",
    poapStatusLabel: "项目总体状态 · 预算 HK$12.4M / HK$18.5M",
    poapStatusValue: "黄灯 · 1 项决定待批 · 三角色专属视角",
    workstreams: [
      { name: "监管合规准备", pct: 88, state: "进度正常" },
      { name: "并行运行及 UAT", pct: 64, state: "存在风险" },
      { name: "员工培训", pct: 76, state: "进度正常" },
      { name: "上线及护航期", pct: 35, state: "待审批" },
    ],
    poapFooter: "与云端项目记录同步 · 审计编号 MNT-DEL-001 · 合规证明（.json）",
    horizonKicker: "Mantle 企业管控平台演进 · 从数据管控、决策签批，延伸至智能代理开支守则",
    horizon: [
      {
        stage: "现已上线 · 核心平台",
        tone: "green",
        title: "1. 数据管控与多模型 BYOM",
        body: "AI 文档工作空间内置自定义机密词库、发送前净化确认，并以 AES-256 加密密钥直连 OpenAI、Claude、Gemini 与 Azure。",
      },
      {
        stage: "现已上线 · 核心模块",
        tone: "blue",
        title: "2. 决策与项目管控",
        body: "Mantle Delivery 支持高管/PMO/合规三视角、预算对比实际支出、08:30 自动早报、双重签批与 .pptx 导出。",
      },
      {
        stage: "路线图 · 规划中",
        tone: "amber",
        title: "3. 行动与开支管控",
        body: "以非托管方式为企业 AI 代理设定消费上限、核准供应商名单及财务审批闸口。",
      },
    ],
    disclaimer: "现已在 Mantle Intelligence 平台全面上线 — 支持云端同步、三角色视角、预算追踪与每日 08:30 早报派发。",
  },
} as const;

export function DeliveryShowcase({ locale = "en" }: { locale?: Locale }) {
  const d = deliveryCopy[locale];
  return (
    <div className="delivery-showcase" aria-label={d.title}>
      <div className="delivery-head">
        <span className="delivery-badge">{d.badge}</span>
        <h3>{d.title}</h3>
        <p>{d.lead}</p>
      </div>

      <ol className="delivery-steps">
        {d.steps.map((step) => (
          <li key={step.num}>
            <span>{step.num}</span>
            <strong>{step.title}</strong>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>

      <div className="delivery-mockups">
        <article className="delivery-card delivery-card-brief">
          <header>
            <strong>{d.emailHeader}</strong>
            <span className="delivery-pill delivery-pill-green">{d.emailBadge}</span>
          </header>
          <div className="delivery-brief-block delivery-brief-approval">
            <small>{d.approvalLabel}</small>
            <strong>{d.approvalTitle}</strong>
            <span>{d.approvalMeta}</span>
          </div>
          <div className="delivery-brief-block">
            <small>{d.actionLabel}</small>
            <p>{d.actionBody}</p>
          </div>
          <div className="delivery-brief-protected">
            <small>{d.protectedLabel}</small>
            <div>
              {d.protectedTokens.map((token) => (
                <code key={token}>{token}</code>
              ))}
            </div>
          </div>
        </article>

        <article className="delivery-card delivery-card-poap">
          <header>
            <strong>{d.poapHeader}</strong>
            <span className="delivery-pill delivery-pill-blue">{d.poapBadge}</span>
          </header>
          <div className="delivery-poap-status">
            <small>{d.poapStatusLabel}</small>
            <strong>{d.poapStatusValue}</strong>
          </div>
          <ul className="delivery-bars">
            {d.workstreams.map((ws) => (
              <li key={ws.name}>
                <div>
                  <span>{ws.name}</span>
                  <em>{ws.state}</em>
                </div>
                <i className="delivery-bar-track" aria-hidden="true">
                  <b style={{ width: `${ws.pct}%` }} />
                </i>
              </li>
            ))}
          </ul>
          <footer>{d.poapFooter}</footer>
        </article>
      </div>

      <div className="control-horizon" aria-label={d.horizonKicker}>
        <p className="control-horizon-kicker">{d.horizonKicker}</p>
        <div className="control-horizon-grid">
          {d.horizon.map((item) => (
            <article key={item.title} className="control-horizon-card">
              <span className={`control-horizon-pill control-horizon-pill-${item.tone}`}>{item.stage}</span>
              <strong>{item.title}</strong>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>

      <p className="delivery-disclaimer">{d.disclaimer}</p>
    </div>
  );
}
