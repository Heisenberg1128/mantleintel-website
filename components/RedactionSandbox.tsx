"use client";

import { useMemo, useState } from "react";
import { localizedPath, type Locale } from "../content/i18n";

type Treatment = "mask" | "remove" | "keep";

type SandboxRule = {
  id: string;
  category: string;
  tokenPrefix: string;
  defaultAction: Treatment;
  regex: RegExp;
};

const RULES: SandboxRule[] = [
  {
    id: "secret",
    category: "Credential / API Key",
    tokenPrefix: "CREDENTIAL",
    defaultAction: "remove",
    regex: /\b(?:sk-[a-z0-9_-]{8,}|AKIA[0-9A-Z]{12,}|Bearer\s+[A-Za-z0-9._-]{10,})\b/gi,
  },
  {
    id: "hkid",
    category: "HKID Number",
    tokenPrefix: "HKID",
    defaultAction: "mask",
    regex: /\b[A-Z]{1,2}\d{6}\([0-9A]\)/g,
  },
  {
    id: "account",
    category: "Bank Account / IBAN",
    tokenPrefix: "ACCOUNT",
    defaultAction: "mask",
    regex: /\b(?:\d{3}-\d{6}-\d{3}|HK\d{2}[A-Z]{4}\d{8,14})\b/g,
  },
  {
    id: "email",
    category: "Email Address",
    tokenPrefix: "EMAIL",
    defaultAction: "mask",
    regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
  },
  {
    id: "phone",
    category: "Phone Number",
    tokenPrefix: "PHONE",
    defaultAction: "mask",
    regex: /\+852\s?\d{4}\s?\d{4}\b/g,
  },
  {
    id: "amount",
    category: "Commercial Figure",
    tokenPrefix: "AMOUNT",
    defaultAction: "mask",
    regex: /\b(?:HK\$|US\$)\s?\d+(?:\.\d+)?[MK]?\b/g,
  },
  {
    id: "regulatory",
    category: "Regulatory / Deal Code",
    tokenPrefix: "PRIVILEGED",
    defaultAction: "remove",
    regex: /\b(?:HKMA supervisory review|SFC inspection|Project Phoenix|Project Horizon)\b/gi,
  },
  {
    id: "person",
    category: "Individual / Entity Name",
    tokenPrefix: "ENTITY",
    defaultAction: "mask",
    regex: /\b(?:Raymond Cheung|Catherine Ng|David Kwok|Meridian FinTech Ltd|Harbour Holdings)\b/g,
  },
];

const SCENARIOS: Record<
  Locale,
  Array<{ id: string; label: string; text: string }>
> = {
  en: [
    {
      id: "credit",
      label: "HK Bank Credit Memo",
      text: "Credit review for Raymond Cheung (HKID A482910(3), r.cheung@harbourholdings.hk). Proposed facility HK$48.5M via HSBC settlement account 808-492103-838. Note: subject to pending HKMA supervisory review.",
    },
    {
      id: "steerco",
      label: "M&A SteerCo Update",
      text: "Project Phoenix weekly update from Catherine Ng (+852 9128 4410): Vendor integration spend reached HK$14.2M. Staging key sk-live-9482a7f1c0 rotated after UAT sign-off.",
    },
    {
      id: "contract",
      label: "Vendor Contract Clause",
      text: "Master Services Agreement with Meridian FinTech Ltd (Signatory: David Kwok, dkwok@meridian.hk). Annual fee US$1.8M wired to IBAN HK89HSBC0048192044 within 14 days.",
    },
  ],
  "zh-hk": [
    {
      id: "credit",
      label: "香港銀行信貸審批",
      text: "客戶 Raymond Cheung（HKID A482910(3)，電郵 r.cheung@harbourholdings.hk）申請信貸額度 HK$48.5M，結算戶口 808-492103-838。備註：須配合 HKMA supervisory review 跟進。",
    },
    {
      id: "steerco",
      label: "併購督導委員會簡報",
      text: "Project Phoenix 每週更新（Catherine Ng，+852 9128 4410）：系統整合開支達 HK$14.2M，測試密鑰 sk-live-9482a7f1c0 須於上線前撤銷。",
    },
    {
      id: "contract",
      label: "供應商合約條款",
      text: "與 Meridian FinTech Ltd（簽署人：David Kwok，dkwok@meridian.hk）簽訂服務協議，年費 US$1.8M 匯入戶口 HK89HSBC0048192044。",
    },
  ],
  "zh-cn": [
    {
      id: "credit",
      label: "香港银行信贷审批",
      text: "客户 Raymond Cheung（HKID A482910(3)，邮箱 r.cheung@harbourholdings.hk）申请授信额度 HK$48.5M，结算账户 808-492103-838。备注：需配合 HKMA supervisory review 跟进。",
    },
    {
      id: "steerco",
      label: "并购督导委员会简报",
      text: "Project Phoenix 每周更新（Catherine Ng，+852 9128 4410）：系统整合支出达 HK$14.2M，测试密钥 sk-live-9482a7f1c0 须在上线前撤销。",
    },
    {
      id: "contract",
      label: "供应商合同条款",
      text: "与 Meridian FinTech Ltd（签署人：David Kwok，dkwok@meridian.hk）签署服务协议，年费 US$1.8M 汇入账户 HK89HSBC0048192044。",
    },
  ],
};

const COPY: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    inputLabel: string;
    outputLabel: string;
    localBadge: string;
    safeBadge: string;
    detectedTitle: string;
    emptyDetected: string;
    cta: string;
    mask: string;
    remove: string;
    keep: string;
  }
> = {
  en: {
    eyebrow: "60-SECOND LIVE GOVERNANCE CHECK",
    title: "See what Mantle stops before your text reaches an AI model",
    subtitle:
      "Pick a Hong Kong banking or corporate sample — or type your own fictional text. Screening runs 100% inside your browser with zero data sent externally.",
    inputLabel: "Original Internal Text (Never leaves Mantle)",
    outputLabel: "Exact Sanitized Payload Sent to Approved LLM",
    localBadge: "Local in browser",
    safeBadge: "Policy-verified",
    detectedTitle: "Click any detected field to change treatment",
    emptyDetected: "No sensitive patterns detected in the current text.",
    cta: "Book a pilot with HKMA / SFC policy packs",
    mask: "Mask",
    remove: "Remove",
    keep: "Keep",
  },
  "zh-hk": {
    eyebrow: "60 秒即時治理測試",
    title: "親眼看看資料送往 AI 模型前，Mantle 如何先行把關",
    subtitle:
      "選擇香港銀行或企業範本，或自行輸入虛構內容。所有篩查完全於本機瀏覽器執行，絕不傳送任何資料至外部伺服器。",
    inputLabel: "內部原始內容（絕不離開 Mantle）",
    outputLabel: "送往獲批 AI 模型的確切淨化內容",
    localBadge: "瀏覽器本機篩查",
    safeBadge: "已通過政策核查",
    detectedTitle: "點擊任何偵測項目，即時切換處理方式",
    emptyDetected: "目前內容未偵測到敏感資料模式。",
    cta: "預約 HKMA / SFC 合規試點",
    mask: "遮蔽",
    remove: "移除",
    keep: "保留",
  },
  "zh-cn": {
    eyebrow: "60 秒实时治理测试",
    title: "亲眼看看数据发往 AI 模型前，Mantle 如何先行把关",
    subtitle:
      "选择香港银行或企业范本，或自行输入虚构内容。所有筛查完全在本地浏览器运行，绝不向外部服务器发送任何数据。",
    inputLabel: "内部原始内容（绝不离开 Mantle）",
    outputLabel: "发往获批 AI 模型的确切净化内容",
    localBadge: "浏览器本地筛查",
    safeBadge: "已通过政策核查",
    detectedTitle: "点击任意检测项，实时切换处理方式",
    emptyDetected: "当前文本未检测到敏感数据模式。",
    cta: "预约 HKMA / SFC 合规试点",
    mask: "遮蔽",
    remove: "移除",
    keep: "保留",
  },
};

type MatchItem = {
  key: string;
  value: string;
  category: string;
  token: string;
  defaultAction: Treatment;
};

export function RedactionSandbox({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const scenarios = SCENARIOS[locale];
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const [text, setText] = useState(scenarios[0].text);
  const [overrides, setOverrides] = useState<Record<string, Treatment>>({});

  const matches = useMemo<MatchItem[]>(() => {
    const found: MatchItem[] = [];
    const seen = new Set<string>();
    const counters: Record<string, number> = {};

    for (const rule of RULES) {
      const re = new RegExp(rule.regex.source, rule.regex.flags);
      let m: RegExpExecArray | null;
      while ((m = re.exec(text)) !== null) {
        const value = m[0];
        const norm = value.toLowerCase();
        if (seen.has(norm)) continue;
        seen.add(norm);
        counters[rule.tokenPrefix] = (counters[rule.tokenPrefix] ?? 0) + 1;
        const num = String(counters[rule.tokenPrefix]).padStart(2, "0");
        found.push({
          key: `${rule.id}:${norm}`,
          value,
          category: rule.category,
          token: `⟦${rule.tokenPrefix}_${num}⟧`,
          defaultAction: rule.defaultAction,
        });
      }
    }
    return found;
  }, [text]);

  const sanitizedOutput = useMemo(() => {
    let out = text;
    const sorted = [...matches].sort((a, b) => b.value.length - a.value.length);
    for (const item of sorted) {
      const action = overrides[item.key] ?? item.defaultAction;
      if (action === "keep") continue;
      const replacement = action === "remove" ? "[REMOVED_BY_POLICY]" : item.token;
      out = out.split(item.value).join(replacement);
    }
    return out;
  }, [text, matches, overrides]);

  const protectedCount = matches.filter(
    (m) => (overrides[m.key] ?? m.defaultAction) !== "keep",
  ).length;

  return (
    <section className="sandbox-section section-pad" id="live-check">
      <div className="shell">
        <div className="section-heading narrow">
          <p className="eyebrow">{c.eyebrow}</p>
          <h2>{c.title}</h2>
          <p>{c.subtitle}</p>
        </div>

        <div className="sandbox-card">
          <div className="sandbox-scenarios" role="tablist">
            {scenarios.map((sc) => (
              <button
                className={activeId === sc.id ? "active" : ""}
                key={sc.id}
                onClick={() => {
                  setActiveId(sc.id);
                  setText(sc.text);
                  setOverrides({});
                }}
                type="button"
              >
                {sc.label}
              </button>
            ))}
          </div>

          <div className="sandbox-grid">
            <div className="sandbox-pane">
              <div className="sandbox-pane-head">
                <strong>{c.inputLabel}</strong>
                <span>{c.localBadge}</span>
              </div>
              <textarea
                aria-label={c.inputLabel}
                onChange={(e) => setText(e.target.value)}
                rows={5}
                value={text}
              />
            </div>

            <div className="sandbox-pane sandbox-pane-output">
              <div className="sandbox-pane-head">
                <strong>{c.outputLabel}</strong>
                <span className="sandbox-safe-pill">
                  {protectedCount} · {c.safeBadge}
                </span>
              </div>
              <pre>{sanitizedOutput}</pre>
            </div>
          </div>

          <div className="sandbox-controls">
            <small>{c.detectedTitle}</small>
            {matches.length === 0 ? (
              <p className="sandbox-empty">{c.emptyDetected}</p>
            ) : (
              <div className="sandbox-pills">
                {matches.map((item) => {
                  const action = overrides[item.key] ?? item.defaultAction;
                  return (
                    <div className={`sandbox-pill tone-${action}`} key={item.key}>
                      <div>
                        <span>{item.category}</span>
                        <code>{item.value}</code>
                      </div>
                      <div className="sandbox-pill-btns">
                        {(["mask", "remove", "keep"] as const).map((opt) => (
                          <button
                            className={action === opt ? "active" : ""}
                            key={opt}
                            onClick={() =>
                              setOverrides((prev) => ({ ...prev, [item.key]: opt }))
                            }
                            type="button"
                          >
                            {opt === "mask" ? c.mask : opt === "remove" ? c.remove : c.keep}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="sandbox-footer">
            <a className="button button-dark" href={localizedPath(locale, "contact")}>
              {c.cta} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
