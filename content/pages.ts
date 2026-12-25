import type { Locale } from "./i18n";

export const deploymentCopy = {
  en: {
    eyebrow: "Three ways to deploy",
    title: "Choose how Mantle runs for your organisation.",
    intro: "Every option uses the same Mantle workspace and governance controls. The difference is who manages the environment, where data is kept and which AI models are connected.",
    audienceLabel: "Best for",
    common: "The same employee experience, data controls, human approvals and evidence records come with every option.",
    options: [
      { name: "Mantle Managed", label: "Fastest to launch", description: "Mantle provides and runs the workspace, approved AI connection and product updates. Your team signs in and starts working without setting up its own model account.", features: ["Mantle-managed AI and infrastructure", "Built-in data treatment, approvals and records", "Simple onboarding for teams"], audience: "SMEs, professional teams and first pilots" },
      { name: "Mantle Private Cloud", label: "Dedicated environment", description: "Mantle is deployed in a dedicated cloud environment with the organisation's chosen region, storage and access controls. Mantle can operate it with the client's technology team.", features: ["Dedicated application and data environment", "Customer-selected region, storage and keys", "Stronger network and access controls"], audience: "Banks, law firms and regulated organisations" },
      { name: "Bring Your Own Model", label: "Maximum model choice", description: "Connect OpenAI, Anthropic Claude, Google Gemini, Microsoft Azure OpenAI or privately hosted models with AES-256 encrypted server-side keys. Employees keep one familiar workspace while the organisation retains its own contracts and routing policies.", features: ["Live encrypted BYOM keys (OpenAI, Claude, Gemini, Azure)", "Keep Mantle policies, custom watchlists, approvals and audit logs", "Switch model routes without retraining staff"], audience: "Organisations with existing AI contracts or internal models" },
    ],
  },
  "zh-hk": {
    eyebrow: "三種部署方式",
    title: "選擇最適合公司的使用方式。",
    intro: "三個方案均使用同一個 Mantle 工作平台及管控功能，分別在系統由誰管理、資料存放位置及可連接的 AI 模型上提供不同選擇。",
    audienceLabel: "適合",
    common: "無論選擇哪個方案，員工操作方式、資料管控、人工審批及使用紀錄都保持一致。",
    options: [
      { name: "Mantle Managed", label: "最快開始使用", description: "Mantle 負責準備及管理工作平台、獲准使用的 AI 連接和系統更新。團隊登入即可使用，毋須自行開設或設定模型帳戶。", features: ["AI 及系統由 Mantle 管理", "內置資料處理、審批及使用紀錄", "團隊可快速開始試用"], audience: "中小企、專業團隊及首次 AI 試行" },
      { name: "Mantle Private Cloud", label: "專屬環境", description: "Mantle 部署在公司的專屬雲端環境，可按要求選擇地區、儲存方式及存取權限，並由 Mantle 與客戶的技術團隊共同管理。", features: ["專屬應用程式及資料環境", "按客戶要求設定地區、儲存及密鑰", "更嚴格的網絡及存取管控"], audience: "銀行、律師事務所及受監管機構" },
      { name: "Bring Your Own Model", label: "模型選擇更靈活", description: "透過 AES-256 伺服器加密密鑰即時連接 OpenAI、Anthropic Claude、Google Gemini、Microsoft Azure OpenAI 或企業內部模型。員工繼續使用同一個工作平台，公司保留原有合約及路由規則。", features: ["支援 OpenAI、Claude、Gemini 及 Azure 企業加密密鑰", "保留 Mantle 政策、自訂監察詞彙、審批及審計紀錄", "更換模型時毋須員工重新學習"], audience: "已有 AI 合約、雲端服務或內部模型的公司" },
    ],
  },
  "zh-cn": {
    eyebrow: "三种部署方式",
    title: "选择最适合企业的使用方式。",
    intro: "三个方案均使用同一个 Mantle 工作平台及管控功能，区别在于系统由谁管理、数据存放位置及可连接的 AI 模型。",
    audienceLabel: "适合",
    common: "无论选择哪个方案，员工操作方式、数据管控、人工审批及使用记录都保持一致。",
    options: [
      { name: "Mantle Managed", label: "最快开始使用", description: "Mantle 负责准备及管理工作平台、已批准的 AI 连接和系统更新。团队登录即可使用，无需自行开设或配置模型账户。", features: ["AI 及系统由 Mantle 管理", "内置数据处理、审批及使用记录", "团队可快速开始试用"], audience: "中小企业、专业团队及首次 AI 试点" },
      { name: "Mantle Private Cloud", label: "专属环境", description: "Mantle 部署在企业的专属云端环境，可按要求选择地区、存储方式及访问权限，并由 Mantle 与客户的技术团队共同管理。", features: ["专属应用及数据环境", "按客户要求配置地区、存储及密钥", "更严格的网络及访问管控"], audience: "银行、律师事务所及受监管机构" },
      { name: "Bring Your Own Model", label: "模型选择更灵活", description: "通过 AES-256 服务器端加密密钥实时接入 OpenAI、Anthropic Claude、Google Gemini、Microsoft Azure OpenAI 或私有部署模型。员工继续使用同一工作平台，企业完整保留自有合同与路由策略。", features: ["支持 OpenAI、Claude、Gemini 与 Azure 加密密钥直连", "保留 Mantle 策略、自定义词库、审批与审计记录", "切换模型路线无需员工重新学习"], audience: "已有 AI 合同、云服务或内部模型的企业" },
    ],
  },
} as const satisfies Record<Locale, object>;

export const pageCopy = {
  en: {
    home: {
      plateTagline: "Trust is not assumed. It is governed.", plateTrust: "CONTROL → EVIDENCE → TRUST", plateContext: "ORGANISATIONAL CONTEXT", plateAi: "APPROVED AI",
      planesEyebrow: "Data governance for AI workflows", planesTitle: "Govern data before intelligence is invoked.", planesBody: "Mantle governs how organisational data is selected, classified, transformed, approved, exposed to AI systems, routed, retained and evidenced in the context of AI work.",
      whyEyebrow: "Why now?", whyTitle: "AI adoption is moving faster than enterprise control.", whyBody: "Employees already use multiple AI models. Agents are beginning to access systems and act on behalf of users. Governance has to move from model-level security to control over data, authority and action.",
      boundaryLabel: "01 · Governed boundary", boundaryLink: "See how it works", capabilitiesEyebrow: "Product capabilities", capabilitiesTitle: "Four controls that make AI usable.",
      realWork: "Real work", realWorkTitle: "Start with a workflow, not a transformation programme.",
      sequence: ["See", "Propose", "Approve", "Act", "Evidence"],
    },
    product: {
      eyebrow: "Enterprise AI Platform · AI Workspace & Mantle Delivery", title: "Useful AI work, through a trusted boundary.", intro: "Two daily enterprise modules in one platform: Governed AI Workspace (prompts, documents, custom policy watchlists and live multi-provider BYOM) and Mantle Delivery (executive project tracking, Budget vs. Actual, dual sign-offs and 08:30 HKT briefs).",
      demoEyebrow: "Product walkthrough", demoTitle: "See what leaves Mantle.", controlsEyebrow: "Control language", controlsTitle: "Clear treatments. Exact consequences.", capabilitiesEyebrow: "Product capabilities", capabilitiesTitle: "Control around intelligence.", architectureEyebrow: "Control plane architecture", architectureTitle: "Data → AI → action governance.",
    },
    how: { eyebrow: "How it works", title: "AI understands. Policy authorises. Evidence earns trust.", intro: "Mantle lets the task proceed while deterministic organisational policy controls data, model access and approvals—and leaves evidence that people can verify.", planesEyebrow: "Three governed planes", planesTitle: "Control what AI can see, receive and do." },
    cases: { eyebrow: "Use cases", title: "Put AI to work where trust matters most.", intro: "Start with one practical workflow where AI creates value and data, permissions or accountability cannot be left to assumption." },
    vision: {
      eyebrow: "Vision", title: "Intelligence will become abundant. Trust and authority will not.", intro: "The scarce enterprise layer is becoming context, permissions, authority and evidence—not access to another model.",
      today: "Today · Live Platform", todayTitle: "Govern what AI can see, route and decide.", todayBody: "AI Workspace and Mantle Delivery govern prompts, documents, custom policy watchlists, live multi-provider BYOM routing, Budget vs. Actual project tracking, dual sign-offs and immutable audit evidence.",
      tomorrow: "Tomorrow · Future direction", tomorrowTitle: "Govern what AI agents can do.", tomorrowBody: "Agent Workrooms are a direction under development for proposed actions, approvals, expiring authority and evidence.",
      planesEyebrow: "Data → AI → action", planesTitle: "A control layer for increasingly capable systems.",
    },
    company: {
      eyebrow: "Company", perspective: "Founding perspective", perspectiveTitle: "Built for organisations where trust is non-negotiable.",
      perspectiveBody: ["Mantle’s founding team combines institutional finance with hands-on operating experience across regulated financial services, corporate operations, digital assets, Web3, blockchain and emerging technology.", "That combination shapes a product designed to make AI useful inside real organisations—where data boundaries, delegated authority and accountable decisions matter."],
      hongKong: "Hong Kong", hongKongTitle: "Built in Hong Kong. Designed across jurisdictions.", hongKongBody: "Hong Kong combines global finance, regulated institutions, cross-border data considerations, universities, public bodies and enterprise technology adoption in one compact market—a strong place to build and validate governed AI workflows before expanding across Asia.",
    },
    contact: {
      eyebrow: "Request a pilot", title: "Bring one real AI workflow.", intro: "Start with one team and one real policy boundary. Tell us where useful AI work meets data, model or approval constraints.",
      fields: { name: "Name", organisation: "Organisation", email: "Work email", role: "Role", workflow: "What AI workflow are you exploring?", trap: "Leave this field empty", submit: "Send pilot request" },
      promiseEyebrow: "Private enquiry", promiseTitle: "Send it from here.", promiseBody: "Your note is delivered directly to the Mantle founding team. No external email application is required, and no personal mailbox is displayed on this site.",
      promiseList: ["One workflow is enough to start.", "We will only use your details to discuss a pilot or design-partner conversation.", "Submitting this form does not create a customer relationship."],
    },
    privacy: { title: "Privacy notice", intro: "This notice describes the limited information this public website may handle at its current stage.", sections: [
      { title: "Website information", body: ["The website may receive ordinary technical request information needed to deliver pages, such as IP address, browser type and request time, through its hosting provider.", "No invasive analytics or advertising trackers are enabled by default in this initial release."] },
      { title: "Pilot enquiries", body: ["If you contact Mantle about a pilot, the information you choose to provide may be used to understand and respond to your enquiry. Do not submit confidential, regulated or sensitive operational data through an initial website enquiry."] },
      { title: "Third-party services", body: ["The website, including its product demonstration video, is delivered through third-party hosting and domain services. The video is served directly from Mantle’s website and is not embedded from a public video-sharing channel."] },
      { title: "Questions", body: ["Privacy and website questions can be submitted through the contact form. This notice remains subject to qualified legal review as Mantle develops."] },
    ] },
    terms: { title: "Website terms", intro: "These preliminary terms cover use of the public Mantle Intelligence website.", sections: [
      { title: "Informational purpose", body: ["This website presents an early-stage company, its current prototype direction and its longer-term product vision. Content is provided for general information and design-partner conversations."] },
      { title: "Product status", body: ["References to prototypes, architecture in development and future Agent Workrooms are not promises that every capability is production-ready or generally available."] },
      { title: "No reliance", body: ["Nothing on this website is legal, regulatory, security, investment or other professional advice. Organisations should conduct their own assessment before relying on any product or workflow."] },
      { title: "Intellectual property", body: ["Unless otherwise stated, the website copy and design are presented as Mantle Intelligence materials. Third-party names remain the property of their respective owners."] },
      { title: "Changes", body: ["These terms may change as the company, website and product develop. A final version should be reviewed by qualified counsel before substantive commercial use."] },
    ] },
  },
  "zh-hk": {
    home: {
      plateTagline: "審閱文件、分析資料、草擬內容。", plateTrust: "保護資料 · 記錄操作 · 管理審批", plateContext: "公司資料", plateAi: "公司批准的 AI",
      planesEyebrow: "保護資料・管理 AI", planesTitle: "用 AI 前，先管好資料。", planesBody: "哪些資料可以交給 AI？可以使用哪個 AI？誰來批准？Mantle 把這些步驟放在同一個平台。",
      whyEyebrow: "為甚麼需要 Mantle", whyTitle: "員工已經在用 AI，公司也要看得清楚。", whyBody: "員工用不同 AI 工具處理文件時，公司需要知道分享了哪些資料、用了哪個 AI，以及由誰檢查結果。Mantle 把每一步記錄下來。",
      boundaryLabel: "01 · 傳送前檢查", boundaryLink: "看看如何運作", capabilitiesEyebrow: "產品功能", capabilitiesTitle: "四個功能，令團隊用 AI 更安心。",
      realWork: "工作例子", realWorkTitle: "由一項日常工作開始。",
      sequence: ["查看", "建議", "批准", "執行", "記錄"],
    },
    product: {
      eyebrow: "企業 AI 治理與項目平台 · 現已推出", title: "審閱文件、追蹤項目、管理審批，都在一個平台完成。", intro: "單一平台涵蓋兩大日常模組：受管控 AI 文件平台（提示詞與文件篩查、自訂機密詞彙及多模型加密 BYOM）及 Mantle Delivery 項目追蹤（高層視覺總覽、預算對實際開支、雙重簽批及 08:30 早報）。",
      demoEyebrow: "產品導覽", demoTitle: "交給 AI 前，先看看有甚麼內容。", controlsEyebrow: "資料處理", controlsTitle: "哪些資料保留、隱藏或刪除，由你決定。", capabilitiesEyebrow: "產品功能", capabilitiesTitle: "由檢查資料到雙重審批，每一步都看得見。", architectureEyebrow: "管控平台架構", architectureTitle: "管理資料、AI 及操作。",
    },
    how: { eyebrow: "如何運作", title: "上載文件、檢查資料、查看結果，每一步都清楚。", intro: "Mantle 先檢查資料，再由你確認交給 AI 的內容。有需要時，結果會交給指定人員批准。", planesEyebrow: "三個管理重點", planesTitle: "清楚管理 AI 可以看見、收到和執行甚麼。" },
    cases: { eyebrow: "應用例子", title: "用 AI 處理重要工作。", intro: "無論是審閱文件還是分析內部資料，Mantle 都會按公司的要求保護資料及管理審批。" },
    vision: {
      eyebrow: "未來發展", title: "AI 可以做得更多，公司仍要控制每一步。", intro: "當 AI 開始處理更多工作，公司需要清楚設定它可以使用哪些資料、執行哪些操作，以及何時要由人批准。",
      today: "現在 · 核心平台已推出", todayTitle: "管理 AI 可以看見、連接及協助決策的內容。", todayBody: "透過 AI 文件平台及 Mantle Delivery，統一管控敏感資料、多模型加密連接、項目進度與預算及雙重簽批紀錄。",
      tomorrow: "下一步 · 開發方向", tomorrowTitle: "管理 AI 可以執行甚麼。", tomorrowBody: "Agent Workrooms 會由 AI 提出操作建議，再由指定人員批准，並記錄每次操作。",
      planesEyebrow: "資料 → AI → 操作", planesTitle: "每次 AI 操作都有清楚權限及紀錄。",
    },
    company: {
      eyebrow: "關於 Mantle", perspective: "我們的想法", perspectiveTitle: "AI 要幫到團隊，公司也要知道發生了甚麼。",
      perspectiveBody: ["Mantle 團隊擁有金融、企業營運及科技產品經驗，明白公司對保密、審批及責任分工的要求。", "我們希望 AI 真正幫到團隊，同時，公司亦可清楚知道資料怎樣使用、工作由誰批准，以及結果怎樣產生。"],
      hongKong: "香港團隊", hongKongTitle: "在香港建立，服務亞洲及國際企業。", hongKongBody: "香港有金融、專業服務、教育及公共機構，也有大量跨境業務。我們由本地團隊的實際需要出發，建立更安全、清楚的 AI 工作方式。",
    },
    contact: {
      eyebrow: "預約", title: "看看 Mantle 怎樣幫到你的團隊。", intro: "告訴我們你想改善哪項工作，以及需要注意哪些保密或審批要求。我們會聯絡你，安排產品示範。",
      fields: { name: "姓名", organisation: "公司或機構", email: "工作電郵", role: "職位", workflow: "你希望 AI 幫你處理甚麼工作？", trap: "請留空此欄", submit: "送出" },
      promiseEyebrow: "聯絡 Mantle", promiseTitle: "我們會直接跟進。", promiseBody: "簡單介紹你的團隊及工作需要，我們會聯絡你安排下一步。",
      promiseList: ["先由一項日常工作開始便可以。", "你的資料只會用來跟進這次聯絡。", "提交表格不代表你已購買或試用產品。"],
    },
    privacy: { title: "私隱政策", intro: "本聲明說明你瀏覽網站或聯絡我們時，我們可能處理哪些資料。", sections: [
      { title: "網站技術資料", body: ["網站託管服務供應商可能會接收提供頁面所需的一般技術資料，例如 IP 地址、瀏覽器類型及請求時間。", "網站初期版本預設不啟用侵入式分析或廣告追蹤器。"] },
      { title: "預約", body: ["如果你聯絡 Mantle 預約產品示範，我們會使用你提供的資料跟進。首次聯絡請勿傳送機密、受監管或敏感的營運資料。"] },
      { title: "第三方服務", body: ["網站及產品示範影片均透過第三方託管及網域服務提供。影片由 Mantle 網站直接播放，並非嵌入任何公開影片分享頻道。"] },
      { title: "聯絡我們", body: ["如有私隱或網站相關問題，請使用聯絡表格。隨着 Mantle 發展，本聲明仍須由合資格法律顧問審閱。"] },
    ] },
    terms: { title: "網站使用條款", intro: "以下初步條款適用於 Mantle Intelligence 公開網站。", sections: [
      { title: "資訊用途", body: ["本網站介紹 Mantle 的業務、現有產品示範及未來發展。內容只供一般參考及合作討論。"] },
      { title: "產品狀態", body: ["網站提及的原型、開發中架構及未來 Agent Workrooms，不代表所有功能已正式推出或可供商業使用。"] },
      { title: "不構成專業意見", body: ["網站內容不構成法律、監管、安全、投資或其他專業意見。任何機構採用產品或流程前，均應自行評估。"] },
      { title: "知識產權", body: ["除非另有說明，網站文字及設計均以 Mantle Intelligence 資料呈現。第三方名稱的權利仍屬各自擁有人。"] },
      { title: "條款更新", body: ["條款可隨公司、網站及產品發展而更新。進行實質商業用途前，最終版本應由合資格法律顧問審閱。"] },
    ] },
  },
  "zh-cn": {
    home: {
      plateTagline: "信任不是默认条件，而是治理的结果。", plateTrust: "清晰管控 → 可验证证据 → 建立信任", plateContext: "企业上下文", plateAi: "获准 AI",
      planesEyebrow: "AI 工作流的数据治理", planesTitle: "先管好数据，再启用智能。", planesBody: "Mantle 以工作上下文为基础，管理企业数据如何被选取、分类、转换、审批、发送至 AI、路由、保存并形成证据。",
      whyEyebrow: "为什么是现在？", whyTitle: "AI 的采用速度，已经超过企业的管控能力。", whyBody: "员工已经在使用多种 AI 模型，AI 智能体也开始访问系统并代表用户执行工作。治理不能只停留在模型安全，还要管控数据、权限与行动。",
      boundaryLabel: "01 · 受控边界", boundaryLink: "了解工作原理", capabilitiesEyebrow: "产品能力", capabilitiesTitle: "四项核心控制，让企业放心使用 AI。",
      realWork: "实际工作", realWorkTitle: "从一个工作流开始，而不是先推动庞大转型。",
      sequence: ["查看", "建议", "批准", "执行", "留证"],
    },
    product: {
      eyebrow: "企业 AI 治理与项目平台 · 现已上线", title: "让实际 AI 工作，在可信边界内完成。", intro: "单一平台整合两大核心模块：受管控 AI 文档工作空间（提示词与文档筛查、自定义机密词库与多模型加密 BYOM）及 Mantle Delivery 项目追踪（高管可视化总览、预算对比实际支出、双重签批与 08:30 早报）。",
      demoEyebrow: "产品导览", demoTitle: "清楚看到哪些内容会离开 Mantle。", controlsEyebrow: "处理方式", controlsTitle: "简单清晰的选项，对应明确结果。", capabilitiesEyebrow: "产品能力", capabilitiesTitle: "为 AI 建立完整控制。", architectureEyebrow: "管控平台架构", architectureTitle: "数据 → AI → 行动治理。",
    },
    how: { eyebrow: "工作原理", title: "AI 负责理解，政策负责授权，证据建立信任。", intro: "Mantle 让工作继续进行，同时以企业政策管控数据、模型访问和审批，并留下可验证记录。", planesEyebrow: "三个治理层面", planesTitle: "管控 AI 可以看到、接收和执行什么。" },
    cases: { eyebrow: "应用场景", title: "在最需要信任的工作中充分利用 AI。", intro: "从一个实际工作流开始：AI 能创造价值，而数据、权限和问责不能依靠假设。" },
    vision: {
      eyebrow: "愿景", title: "智能将越来越普及，但信任与授权仍然稀缺。", intro: "企业真正需要掌握的，不是再多一个模型，而是上下文、权限、授权与证据。",
      today: "今天 · 核心平台已上线", todayTitle: "管控 AI 可以看到、连接并辅助决策的内容。", todayBody: "AI 文档工作空间与 Mantle Delivery 统一管控提示词、文档、自定义词库、多模型加密路由、项目预算追踪、双重签批与完整审计证据。",
      tomorrow: "未来 · 发展方向", tomorrowTitle: "管控 AI 智能体可以执行什么。", tomorrowBody: "Agent Workrooms 将探索建议行动、审批、限时授权和审计证据。",
      planesEyebrow: "数据 → AI → 行动", planesTitle: "为能力不断提升的系统建立控制层。",
    },
    company: {
      eyebrow: "关于我们", perspective: "创办理念", perspectiveTitle: "为信任不可妥协的机构而设计。",
      perspectiveBody: ["Mantle 创始团队结合机构金融经验与实际运营能力，背景涵盖受监管金融服务、企业运营、数字资产、Web3、区块链与新兴科技。", "这些经验塑造出一款面向真实企业环境的产品：AI 必须有用，同时数据边界、授权范围与决策责任必须清楚。"],
      hongKong: "香港", hongKongTitle: "立足香港，面向跨地域企业。", hongKongBody: "香港在一个紧密市场中汇聚全球金融、受监管机构、跨境数据议题、大学、公共机构与企业科技应用，是验证治理型 AI 工作流并拓展亚洲市场的理想起点。",
    },
    contact: {
      eyebrow: "申请试点", title: "带来一个真实 AI 工作流。", intro: "从一个团队和一条真实政策边界开始。告诉我们，您的工作在哪些地方同时需要 AI 效率与数据、模型或审批控制。",
      fields: { name: "姓名", organisation: "机构", email: "工作邮箱", role: "职位", workflow: "您希望探索哪一个 AI 工作流？", trap: "请留空此栏", submit: "提交试点申请" },
      promiseEyebrow: "保密咨询", promiseTitle: "直接在这里提交。", promiseBody: "您的信息会直接发送给 Mantle 创始团队，无需打开外部邮件程序，网站也不会公开任何私人邮箱。",
      promiseList: ["只需一个流程即可开始。", "您的资料只会用于讨论试点或设计伙伴合作。", "提交表格不代表建立客户关系。"],
    },
    privacy: { title: "隐私政策", intro: "本声明说明这个公开网站在现阶段可能处理的有限数据。", sections: [
      { title: "网站技术数据", body: ["网站托管服务商可能会接收提供页面所需的一般技术数据，例如 IP 地址、浏览器类型和请求时间。", "网站初期版本默认不启用侵入式分析或广告追踪器。"] },
      { title: "试点咨询", body: ["如果您联系 Mantle 咨询试点，我们可能会使用您主动提供的数据来理解并回复咨询。首次网站咨询请勿提交机密、受监管或敏感运营数据。"] },
      { title: "第三方服务", body: ["网站及产品演示视频均通过第三方托管及域名服务提供。视频由 Mantle 网站直接播放，并非嵌入任何公开视频分享频道。"] },
      { title: "咨询", body: ["隐私及网站相关问题可通过联系表格提交。随着 Mantle 发展，本声明仍须由合资格法律顾问审阅。"] },
    ] },
    terms: { title: "网站使用条款", intro: "以下初步条款适用于 Mantle Intelligence 公开网站。", sections: [
      { title: "信息用途", body: ["本网站介绍一家早期公司、现有原型方向及长期产品愿景。内容仅供一般参考与设计伙伴交流。"] },
      { title: "产品状态", body: ["网站提及的原型、开发中架构及未来 Agent Workrooms，不代表所有能力已可投入生产或普遍提供。"] },
      { title: "不构成专业意见", body: ["网站内容不构成法律、监管、安全、投资或其他专业意见。任何机构采用产品或流程前，均应自行评估。"] },
      { title: "知识产权", body: ["除非另有说明，网站文字和设计均以 Mantle Intelligence 资料呈现。第三方名称的权利仍归各自所有者。"] },
      { title: "条款更新", body: ["条款可随公司、网站及产品发展而更新。进行实质商业用途前，最终版本应由合资格法律顾问审阅。"] },
    ] },
  },
} as const satisfies Record<Locale, object>;
