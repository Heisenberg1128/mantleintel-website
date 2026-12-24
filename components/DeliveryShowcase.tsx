import type { Locale } from "../content/i18n";

const deliveryCopy = {
  en: {
    badge: "Flagship Agent Workroom · Pilot concept",
    title: "Mantle Delivery: governed AI for executive project reporting & sign-offs",
    lead: "Teams drop in weekly workstream updates and RAID logs. Mantle masks confidential client, vendor and regulatory details before AI drafts the next-morning executive brief, tracks formal sign-offs, and exports an editable Plan on a Page (POAP) and Steering Committee PowerPoint pack.",
    steps: [
      { num: "01", title: "Collect & mask", body: "Screen weekly updates for client names, vendor fees and regulatory notes before AI sees them." },
      { num: "02", title: "Next-morning brief", body: "Draft one clear morning email per executive separating Approvals, Actions and Awareness." },
      { num: "03", title: "Dual sign-off", body: "Sponsor and Delivery Lead approve material date changes through signed links with full audit logs." },
      { num: "04", title: "Dashboard & .pptx", body: "Refresh the live executive dashboard and export an editable POAP or SteerCo deck from the approved plan." },
    ],
    emailHeader: "08:30 Executive Brief · Core Banking Migration",
    emailBadge: "DATA MASKED BEFORE AI",
    approvalLabel: "Needs approval",
    approvalTitle: "Move Go-Live date: 15 Oct → 29 Oct",
    approvalMeta: "Sponsor ✓ Approved  ·  Delivery Lead ⏳ Pending (2-approver rule)",
    actionLabel: "Action required",
    actionBody: "Confirm parallel-run UAT sign-off with Operations before Fri 17:00",
    protectedLabel: "Protected inside Mantle",
    protectedTokens: ["[CLIENT_01]", "[VENDOR_FEE_REMOVED]", "[HKMA_REF_REMOVED]"],
    poapHeader: "Plan on a Page (POAP) · SteerCo Pack",
    poapBadge: "EDITABLE .PPTX",
    poapStatusLabel: "Overall status",
    poapStatusValue: "AMBER · 1 decision pending",
    workstreams: [
      { name: "Regulatory readiness", pct: 88, state: "On track" },
      { name: "Parallel run & UAT", pct: 64, state: "At risk" },
      { name: "Staff training", pct: 76, state: "On track" },
      { name: "Go-Live & hypercare", pct: 35, state: "Pending sign-off" },
    ],
    poapFooter: "Synced to approved project record · Audit ID MNT-DEL-042",
    horizonKicker: "Mantle Control Plane Horizon · From Data to Decisions to Agent Spend",
    horizon: [
      {
        stage: "Now · Live prototype",
        tone: "green",
        title: "1. Data Governance",
        body: "Control what AI models see and receive before any prompt or confidential file leaves.",
      },
      {
        stage: "Next · Pilot concept",
        tone: "blue",
        title: "2. Decision Governance",
        body: "Scoped Agent Workrooms (Mantle Delivery) for executive briefs, POAP packs and dual sign-offs.",
      },
      {
        stage: "Future · Roadmap vision",
        tone: "amber",
        title: "3. Action & Spend Governance",
        body: "Non-custodial spend caps, vendor allowlists and Finance approvals as teams deploy autonomous AI agents.",
      },
    ],
    disclaimer: "Illustrative concept using synthetic project data — available for scoped design-partner pilots.",
  },
  "zh-hk": {
    badge: "旗艦 AI 助手工作室 · 概念預覽",
    title: "Mantle Delivery：受管控的項目匯報與高層審批 AI 助手",
    lead: "項目團隊提交每週進度及風險更新後，Mantle 會先隱藏敏感的客戶、供應商及監管資料，再由 AI 草擬翌晨高層摘要電郵、追蹤正式簽批，並直接匯出可編輯的單頁計劃書（POAP）及指導委員會 PowerPoint 簡報。",
    steps: [
      { num: "01", title: "收集並保護資料", body: "在 AI 接觸前，先篩查每週更新中的客戶名稱、供應商報價及監管備註。" },
      { num: "02", title: "翌晨高層摘要", body: "按每位高層權限自動整理早間電郵，清楚分開「待批准」、「需跟進」及「知悉事項」。" },
      { num: "03", title: "雙重正式審批", body: "重要日期改動須由項目贊助人及交付主管透過安全連結確認，全程留存審計紀錄。" },
      { num: "04", title: "儀表板及簡報", body: "批准後自動更新管理層儀表板，並由核准紀錄直接匯出可編輯 POAP 或 SteerCo 簡報。" },
    ],
    emailHeader: "08:30 高層摘要 · 核心銀行系統遷移",
    emailBadge: "送往 AI 前已遮蔽敏感資料",
    approvalLabel: "待批准決定",
    approvalTitle: "調整上線日期：10 月 15 日 → 10 月 29 日",
    approvalMeta: "項目贊助人 ✓ 已批准  ·  交付主管 ⏳ 待確認（雙人審批規則）",
    actionLabel: "需要跟進",
    actionBody: "於星期五 17:00 前與營運部確認並行測試（UAT）簽核結果",
    protectedLabel: "已在 Mantle 內受保護",
    protectedTokens: ["[客戶_01]", "[供應商報價已移除]", "[監管編號已移除]"],
    poapHeader: "單頁計劃書（POAP）· 指導委員會簡報",
    poapBadge: "可編輯 .PPTX",
    poapStatusLabel: "項目總體狀態",
    poapStatusValue: "黃燈 · 1 項決定待批",
    workstreams: [
      { name: "監管合規準備", pct: 88, state: "進度正常" },
      { name: "並行運行及 UAT", pct: 64, state: "存在風險" },
      { name: "員工培訓", pct: 76, state: "進度正常" },
      { name: "上線及護航期", pct: 35, state: "待審批" },
    ],
    poapFooter: "與核准項目紀錄同步 · 審計編號 MNT-DEL-042",
    horizonKicker: "Mantle 企業管控平台演進 · 由資料管控、決策簽批，延伸至 AI 助手開支守則",
    horizon: [
      {
        stage: "現已推出 · 互動原型",
        tone: "green",
        title: "1. 資料管控",
        body: "在任何指令或機密文件傳送前，清晰掌控 AI 模型可讀取的內容。",
      },
      {
        stage: "下一階段 · 概念試行",
        tone: "blue",
        title: "2. 決策與審批管控",
        body: "透過受管控 AI 助手工作室（Mantle Delivery）生成高層摘要、POAP 簡報及雙重正式簽批。",
      },
      {
        stage: "未來方向 · 路線圖願景",
        tone: "amber",
        title: "3. 行動與開支管控",
        body: "以非託管方式為企業 AI 助手設定消費上限、核准供應商名單及財務審批閘口。",
      },
    ],
    disclaimer: "以上為使用虛構項目資料的概念示範，現正開放設計夥伴試行討論。",
  },
  "zh-cn": {
    badge: "旗舰智能代理工作室 · 概念预览",
    title: "Mantle Delivery：受管控的项目汇报与高管审批 AI 助手",
    lead: "项目团队提交每周进度与风险更新后，Mantle 会先隐藏敏感的客户、供应商及监管信息，再由 AI 起草次晨高管摘要邮件、追踪正式签批，并直接导出可编辑的单页计划书（POAP）及指导委员会 PowerPoint 汇报。",
    steps: [
      { num: "01", title: "收集并保护数据", body: "在 AI 接触前，先筛查每周更新中的客户名称、供应商报价及监管备注。" },
      { num: "02", title: "次晨高管摘要", body: "按每位高管权限自动整理早间邮件，清晰区分“待批准”、“需跟进”及“知悉事项”。" },
      { num: "03", title: "双重正式审批", body: "重要日期调整须由项目赞助人及交付负责人通过安全链接确认，全程留存审计记录。" },
      { num: "04", title: "仪表板与汇报", body: "批准后自动更新管理层仪表板，并基于核准记录直接导出可编辑 POAP 或 SteerCo 演示文稿。" },
    ],
    emailHeader: "08:30 高管摘要 · 核心银行系统迁移",
    emailBadge: "送往 AI 前已遮蔽敏感数据",
    approvalLabel: "待批准决定",
    approvalTitle: "调整上线日期：10 月 15 日 → 10 月 29 日",
    approvalMeta: "项目赞助人 ✓ 已批准  ·  交付负责人 ⏳ 待确认（双人审批规则）",
    actionLabel: "需要跟进",
    actionBody: "于周五 17:00 前与运营部门确认并行测试（UAT）签核结果",
    protectedLabel: "已在 Mantle 内受保护",
    protectedTokens: ["[客户_01]", "[供应商报价已移除]", "[监管编号已移除]"],
    poapHeader: "单页计划书（POAP）· 指导委员会汇报",
    poapBadge: "可编辑 .PPTX",
    poapStatusLabel: "项目总体状态",
    poapStatusValue: "黄灯 · 1 项决定待批",
    workstreams: [
      { name: "监管合规准备", pct: 88, state: "进度正常" },
      { name: "并行运行及 UAT", pct: 64, state: "存在风险" },
      { name: "员工培训", pct: 76, state: "进度正常" },
      { name: "上线及护航期", pct: 35, state: "待审批" },
    ],
    poapFooter: "与核准项目记录同步 · 审计编号 MNT-DEL-042",
    horizonKicker: "Mantle 企业管控平台演进 · 从数据管控、决策签批，延伸至智能代理开支守则",
    horizon: [
      {
        stage: "现已推出 · 交互原型",
        tone: "green",
        title: "1. 数据管控",
        body: "在任何指令或机密文件发送前，清晰掌控 AI 模型可读取的内容。",
      },
      {
        stage: "下一阶段 · 概念试点",
        tone: "blue",
        title: "2. 决策与审批管控",
        body: "通过受管控智能代理工作室（Mantle Delivery）生成高管摘要、POAP 汇报与双重正式签批。",
      },
      {
        stage: "未来方向 · 路线图愿景",
        tone: "amber",
        title: "3. 行动与开支管控",
        body: "以非托管方式为企业 AI 代理设定消费上限、核准供应商名单及财务审批闸口。",
      },
    ],
    disclaimer: "以上为使用虚构项目数据的概念演示，现正开放设计伙伴试点讨论。",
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
