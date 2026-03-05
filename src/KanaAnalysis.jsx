import { useState } from "react";

// Kana's actual palette: cream bg, deep navy text, salmon/coral accent, black contrast sections
const C = {
  cream: "#FAF6F1",
  creamDark: "#F0EBE4",
  white: "#FFFFFF",
  black: "#1A1A1A",
  blackSection: "#1C1C1C",
  navy: "#1B3A4B",
  navyDeep: "#0F2530",
  text: "#1A1A1A",
  textSoft: "#4A4A4A",
  textMuted: "#7A7A7A",
  textLight: "#A0A0A0",
  salmon: "#F5A490",
  salmonLight: "#FAC4B8",
  salmonBg: "#F9C8BC",
  salmonSection: "#F5B8AA",
  teal: "#2A7B6F",
  tealLight: "#E8F4F0",
  border: "#E2DDD6",
  borderLight: "#EDE8E2",
  surfaceCard: "#FFFFFF",
};

const f = {
  heading: "'Plus Jakarta Sans', -apple-system, sans-serif",
  body: "'Plus Jakarta Sans', -apple-system, sans-serif",
  mono: "'JetBrains Mono', 'Fira Code', monospace",
};

const fontLink = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap";

// ─── Shared Components ───────────────────────────────────

const Tag = ({ children, variant = "default" }) => {
  const styles = {
    default: { color: C.navy, bg: `${C.navy}10`, border: `${C.navy}20` },
    salmon: { color: C.salmon, bg: `${C.salmon}18`, border: `${C.salmon}30` },
    teal: { color: C.teal, bg: C.tealLight, border: `${C.teal}25` },
    dark: { color: C.white, bg: C.blackSection, border: C.blackSection },
  };
  const s = styles[variant] || styles.default;
  return (
    <span style={{
      display: "inline-block", fontSize: 10, fontFamily: f.mono, fontWeight: 500,
      letterSpacing: "0.08em", textTransform: "uppercase", color: s.color,
      background: s.bg, border: `1px solid ${s.border}`, padding: "4px 10px", borderRadius: 20,
    }}>{children}</span>
  );
};

const Divider = () => <div style={{ height: 1, background: C.border, margin: "40px 0" }} />;

const SectionLabel = ({ children, dark }) => (
  <div style={{
    fontFamily: f.mono, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase",
    color: dark ? C.textLight : C.textMuted, marginBottom: 14,
  }}>{children}</div>
);

const Callout = ({ children, type = "insight" }) => {
  const isQuestion = type === "question";
  return (
    <div style={{
      padding: "20px 24px",
      background: isQuestion ? C.tealLight : `${C.salmon}12`,
      borderRadius: 12,
      margin: "24px 0",
      borderLeft: `3px solid ${isQuestion ? C.teal : C.salmon}`,
    }}>
      <div style={{
        fontFamily: f.mono, fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase",
        color: isQuestion ? C.teal : C.salmon, marginBottom: 8, fontWeight: 600,
      }}>{type}</div>
      <div style={{
        fontFamily: f.body, fontSize: 14, lineHeight: 1.65, color: C.text,
      }}>{children}</div>
    </div>
  );
};

const NextTabButton = ({ onClick, teaser, label }) => (
  <div onClick={onClick} style={{
    marginTop: 56, padding: "24px 28px", background: C.blackSection, borderRadius: 14,
    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between",
    transition: "transform 0.2s ease",
  }}
    onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
    onMouseLeave={(e) => e.currentTarget.style.transform = "none"}
  >
    <div>
      <div style={{
        fontFamily: f.mono, fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase",
        color: C.salmon, marginBottom: 8,
      }}>Continue reading</div>
      <div style={{
        fontFamily: f.heading, fontSize: 18, fontWeight: 700, color: C.white, marginBottom: 4,
      }}>{label}</div>
      <div style={{
        fontFamily: f.body, fontSize: 14, color: "#999", fontStyle: "italic",
      }}>{teaser}</div>
    </div>
    <div style={{
      fontSize: 28, color: C.salmon, marginLeft: 24, fontWeight: 300,
    }}>→</div>
  </div>
);

// ─── Data ────────────────────────────────────────────────

const roxSteps = [
  { id: 1, label: "Account research agents", desc: "Useful enough to justify connecting data", type: "wedge" },
  { id: 2, label: "Calendar integration", desc: "Sellers see pre-call context", type: "int" },
  { id: 3, label: "Email integration", desc: "Communication patterns enrich account profiles", type: "int" },
  { id: 4, label: "CRM integration", desc: "Pipeline data flows into unified view", type: "int" },
  { id: 5, label: "Slack + support tickets", desc: "Cross-functional signals surface account health", type: "int" },
  { id: 6, label: "Full data warehouse", desc: "System of record established. Switching becomes irrational.", type: "lock" },
];

const kanaQuestions = [
  { id: 1, label: "Which agent earns the first integration?", desc: "Synthetic audience expansion has urgency — third-party data is degrading now. But analytics agents show value fastest. Campaign management requires deepest stack access." },
  { id: 2, label: "Which integration makes the second rational?", desc: "If the wedge agent connects to the CDP, the next rational step is the ad platform. If it connects to the CRM first, it's the analytics layer. Sequence depends on the wedge." },
  { id: 3, label: "Where does data gravity accumulate?", desc: "When agent configurations, audience segments, and campaign learnings compound in one place, switching becomes irrational. The question: how many campaigns until that threshold?" },
  { id: 4, label: "What's the 'calendar moment' for marketing?", desc: "Rox's calendar integration made agents part of daily workflow. What's the equivalent for marketing teams — the integration that makes Kana ambient?" },
];

const agentTypes = [
  { id: "audience", name: "Audience Targeting", tagline: "Synthetic data replaces degrading third-party data", urgency: "High", urgencyColor: "#D94F4F", ttv: "Days", stack: "Medium", setup: ["Connect CDP or CRM", "Import existing audience segments", "Define campaign objectives"], core: "Agent generates expanded audience using synthetic data that outperforms existing third-party segments", aha: "First campaign using Kana-built audience outperforms incumbent segments on ROAS", next: "Ad platform (Meta, Google) for closed-loop performance measurement", verdict: "Strongest wedge candidate. Third-party data deprecation is a hair-on-fire problem. Output is immediately measurable. Lowest setup friction.", vType: "strong" },
  { id: "analytics", name: "Analytics Agent", tagline: "Real-time performance explanations", urgency: "High", urgencyColor: "#D94F4F", ttv: "Hours", stack: "High", setup: ["Connect analytics platforms", "Connect ad platforms", "Map KPI definitions"], core: "Agent surfaces a performance anomaly and explains why it happened before the team notices", aha: "Analyst gets an actionable insight they would have missed or found 48 hours later", next: "Campaign management tools for the agent to recommend and execute optimizations", verdict: "Fastest time-to-value but requires deepest initial stack access. Works best as a second agent after trust is established.", vType: "medium" },
  { id: "campaign", name: "Campaign Mgmt", tagline: "Cross-channel campaign orchestration", urgency: "Medium", urgencyColor: C.salmon, ttv: "Weeks", stack: "Very High", setup: ["Connect all ad platforms", "Connect CRM + CDP", "Connect creative asset systems", "Map budget allocation rules"], core: "Agent autonomously reallocates budget across channels based on real-time performance", aha: "A reallocation decision the team would have made — but 3 days faster and with better data", next: "Reporting layer, then finance systems for budget reconciliation", verdict: "Highest value once established, but requires most setup. This is the expansion agent, not the wedge.", vType: "later" },
  { id: "engagement", name: "Customer Engagement", tagline: "Lifecycle optimization at every touchpoint", urgency: "Medium", urgencyColor: C.salmon, ttv: "Weeks", stack: "High", setup: ["Connect CRM", "Connect email/messaging platforms", "Connect product analytics", "Define lifecycle stages"], core: "Agent identifies at-risk customers and triggers retention interventions before churn signals appear", aha: "A customer saved that would have churned under the old workflow", next: "Support systems, then product analytics for deeper behavioral triggers", verdict: "Strong retention value but requires rich behavioral data. Better as a month-3 expansion than a day-1 deployment.", vType: "later" },
  { id: "visibility", name: "AI Visibility", tagline: "Ensure LLMs recommend your brand", urgency: "Emerging", urgencyColor: C.teal, ttv: "Weeks", stack: "Low", setup: ["Define brand and product taxonomy", "Connect content management system", "Map competitor landscape"], core: "Agent monitors how LLMs and answer engines represent the brand and identifies gaps", aha: "Team discovers their brand is invisible in AI answers — and gets a concrete fix", next: "Content platforms for automated optimization, then SEO tools", verdict: "Novel and differentiated. Low setup friction. But the buyer may differ from other agents — could create a parallel entry point.", vType: "wildcard" },
];

const vStyles = {
  strong: { color: C.teal, bg: C.tealLight, label: "STRONGEST WEDGE" },
  medium: { color: "#3B6FC4", bg: "#EBF1FA", label: "STRONG — WITH CAVEATS" },
  later: { color: C.salmon, bg: `${C.salmon}15`, label: "EXPANSION AGENT" },
  wildcard: { color: "#7B5EA7", bg: "#F3EFF8", label: "PARALLEL ENTRY" },
};

const pilotPatterns = [
  { id: "recurring", label: "Recurring", desc: "Same agent setup appears across 3+ pilots with minimal variation", action: "Candidate for productization — build as a template", examples: ["Audience expansion from CRM → Meta Lookalike replacement", "Weekly performance anomaly digest for marketing leads", "Churn risk scoring from product usage data"], color: C.teal },
  { id: "variant", label: "Recurring + Variants", desc: "Similar core logic, adapted per customer's stack or workflow", action: "Productize the core, keep the edges configurable", examples: ["Campaign optimization — same logic, different ad platform APIs", "Attribution modeling — same framework, different channel mix", "Budget reallocation — same triggers, different approval workflows"], color: C.salmon },
  { id: "bespoke", label: "Genuinely Bespoke", desc: "Configuration unique to this customer's infrastructure", action: "Keep configurable — this is what 'loosely coupled' is for", examples: ["Custom data warehouse schema integrations", "Industry-specific compliance workflows", "Legacy system adapters for non-standard martech stacks"], color: C.navy },
];

const checks = [
  { id: 1, label: "Unified customer IDs exist", desc: "If customer records are fragmented with no unified ID, agents produce contradictory recommendations.", risk: "blocker" },
  { id: 2, label: "Data freshness < 24 hours", desc: "Real-time agents on stale data give teams false confidence in outdated signals.", risk: "blocker" },
  { id: 3, label: "At least one clean integration path", desc: "The pilot needs one well-maintained API connection to demonstrate value.", risk: "risk" },
  { id: 4, label: "Internal champion with workflow authority", desc: "Someone who can act on agent recommendations without 3 layers of approval.", risk: "risk" },
  { id: 5, label: "Clear success metric defined pre-pilot", desc: "If the team can't articulate what 'working' looks like before deployment, they won't recognize it after.", risk: "risk" },
];

const patterns = [
  { id: "dual", kana: "CMO buys Kana. Marketing analysts use it daily.", label: "The dual-persona activation problem", mine: "Built a B2B learning product where companies bought training but individual engineers had to engage with it. Found the segment where learner motivation and company outcome were the same thing — hit 4.6/5 CSAT on mandatory corporate training.", insight: "Kana's activation metrics need to track analyst adoption, not just CMO purchase.", color: C.teal },
  { id: "scalable", kana: "Every pilot pulls the roadmap differently.", label: "Scaling what works vs. solving per customer", mine: "Faced a conversion problem where the obvious fix was training each rep. Rejected that — recurring tax. Built a scalable credibility asset (expert videos) that works regardless of who's on the call. 14% conversion lift, ~$200K revenue. Now standard practice.", insight: "Find the structural fix that works at N+1 customers, not the bespoke fix for customer N.", color: C.salmon },
  { id: "validate", kana: "Multiple agent types compete for engineering.", label: "Validating before committing resources", mine: "VP Sales wanted Product Marketing. I wanted Growth PM. Proposed a 2-week webinar test instead of a 6-month build. 3x demand signal. Launched in 2 months, 4.8/5 rating.", insight: "When feedback pulls the roadmap five ways, design the cheapest test that separates signal from noise.", color: "#3B6FC4" },
  { id: "constraint", kana: "Not every prospect should become a pilot.", label: "When the constraint isn't yours to solve", mine: "Spent months optimizing a course where I couldn't control instructor quality. CSAT improved (4.19→4.65), but the product was sunsetted. Lesson: identify non-negotiable constraints early.", insight: "Deploying agents on broken data infrastructure is the same pattern. Say 'not yet' to protect the product.", color: "#7B5EA7" },
];

// ─── Tab Components ──────────────────────────────────────

const PathTab = ({ onNext }) => {
  const [expQ, setExpQ] = useState(null);
  return (
    <div>
      <div style={{ marginBottom: 44 }}>
        <h2 style={{ fontFamily: f.heading, fontSize: 32, fontWeight: 800, color: C.text, margin: "0 0 16px", lineHeight: 1.15 }}>
          Manufacturing Path Dependence<br />in <span style={{ color: C.salmon }}>Marketing</span>
        </h2>
        <p style={{ fontFamily: f.body, fontSize: 16, lineHeight: 1.7, color: C.textSoft, maxWidth: 620 }}>
          Kana is playing the same strategic game as the best applied AI companies — using today's AI to earn data and integrations, building toward a system of record that compounds as models improve. The founders have run this play three times before. The PM question isn't <em>whether</em> this strategy is right. It's how to execute it in marketing, where the terrain is harder.
        </p>
      </div>

      <SectionLabel>Why marketing is harder terrain</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 40 }}>
        {[
          { l: "Sales stacks", v: "5–8 core tools", s: "CRM, email, calendar, Gong, LinkedIn — relatively consolidated" },
          { l: "Marketing stacks", v: "15–30+ tools", s: "CDPs, DSPs, analytics, email, social, CMS, attribution, creative — deeply fragmented" },
          { l: "Sales buyer", v: "VP Sales / CRO", s: "One decision-maker, clear P&L ownership" },
          { l: "Marketing buyer", v: "CMO + specialists", s: "Distributed authority across performance, brand, content, ops" },
        ].map((item, i) => (
          <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 20px" }}>
            <div style={{ fontFamily: f.mono, fontSize: 10, color: C.textMuted, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 6 }}>{item.l}</div>
            <div style={{ fontFamily: f.heading, fontSize: 20, fontWeight: 800, color: C.text, marginBottom: 6 }}>{item.v}</div>
            <div style={{ fontFamily: f.body, fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{item.s}</div>
          </div>
        ))}
      </div>

      <Callout>More fragmentation means more integrations needed to become the system of record. But it also means more "tool soup" pain — which is exactly the pain Kana is built to resolve. The complexity is both the obstacle and the opportunity.</Callout>

      <Divider />

      {/* Rox reference — dark branded block */}
      <div style={{ background: C.blackSection, borderRadius: 16, padding: "28px 30px", marginBottom: 40 }}>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontFamily: f.mono, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#666", marginBottom: 6 }}>Reference case</div>
          <div style={{ fontFamily: f.heading, fontSize: 16, fontWeight: 700, color: C.white, letterSpacing: "0.02em" }}>Rox · AI-native CRM · $50M raised</div>
        </div>
        <p style={{ fontFamily: f.body, fontSize: 15, color: "#CCC", lineHeight: 1.7, margin: "0 0 20px", maxWidth: 600 }}>
          Rox is building the system of record for revenue teams by deliberately sequencing their integration path. Each step earns the next. Same strategic game as Kana — different terrain.
        </p>

        {/* Steps as a static visual ladder, not cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {roxSteps.map((s, i) => (
            <div key={s.id} style={{ display: "flex", alignItems: "stretch" }}>
              {/* Left: line + dot */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 32, flexShrink: 0 }}>
                <div style={{
                  width: 24, height: 24, borderRadius: "50%",
                  background: s.type === "lock" ? C.salmon : s.type === "wedge" ? C.teal : "#2A3550",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: f.mono, fontSize: 10, fontWeight: 600, color: C.white, flexShrink: 0,
                }}>{s.id}</div>
                {i < roxSteps.length - 1 && (
                  <div style={{ width: 1, flex: 1, background: "#2A3550", minHeight: 20 }} />
                )}
              </div>
              {/* Right: content */}
              <div style={{ paddingLeft: 14, paddingBottom: i < roxSteps.length - 1 ? 16 : 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: f.body, fontSize: 14, fontWeight: 600, color: C.white }}>{s.label}</span>
                  {s.type === "wedge" && <span style={{ fontFamily: f.mono, fontSize: 9, color: C.teal, letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Wedge</span>}
                  {s.type === "lock" && <span style={{ fontFamily: f.mono, fontSize: 9, color: C.salmon, letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Lock-in</span>}
                </div>
                <div style={{ fontFamily: f.body, fontSize: 13, color: "#888", marginTop: 2, lineHeight: 1.4 }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", fontFamily: f.mono, fontSize: 10, color: "#555", letterSpacing: "0.1em", padding: "14px 0 0" }}>EACH STEP EARNS THE NEXT</div>
      </div>

      <Divider />

      <SectionLabel>PM questions for Kana's integration ladder</SectionLabel>
      <p style={{ fontFamily: f.body, fontSize: 14, color: C.textMuted, lineHeight: 1.6, marginBottom: 20, maxWidth: 580 }}>
        The founders understand path dependence. The operational challenge is designing the specific sequence for marketing.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {kanaQuestions.map((q) => (
          <div key={q.id} onClick={() => setExpQ(expQ === q.id ? null : q.id)}
            style={{
              background: expQ === q.id ? C.creamDark : C.white,
              border: `1px solid ${expQ === q.id ? C.salmonLight : C.border}`,
              borderRadius: 10, padding: "16px 20px", cursor: "pointer", transition: "all 0.2s",
            }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontFamily: f.body, fontSize: 15, fontWeight: 600, color: expQ === q.id ? C.salmon : C.text }}>{q.label}</div>
              <div style={{ fontFamily: f.body, fontSize: 18, color: C.textLight, transform: expQ === q.id ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</div>
            </div>
            {expQ === q.id && (
              <div style={{ fontFamily: f.body, fontSize: 14, color: C.textSoft, lineHeight: 1.7, marginTop: 14, paddingTop: 14, borderTop: `1px solid ${C.borderLight}` }}>{q.desc}</div>
            )}
          </div>
        ))}
      </div>
      <NextTabButton onClick={onNext} label="The Activation Ladder" teaser="Five agent types, five different paths to value. Which one opens the door?" />
    </div>
  );
};

const ActivationTab = ({ onNext }) => {
  const [sel, setSel] = useState("audience");
  const a = agentTypes.find((x) => x.id === sel);
  const vs = vStyles[a.vType];
  return (
    <div>
      <div style={{ marginBottom: 44 }}>
        <h2 style={{ fontFamily: f.heading, fontSize: 32, fontWeight: 800, color: C.text, margin: "0 0 16px", lineHeight: 1.15 }}>The Activation Ladder</h2>
        <p style={{ fontFamily: f.body, fontSize: 16, lineHeight: 1.7, color: C.textSoft, maxWidth: 620 }}>
          Each agent type has a different activation path — different setup, different core actions, different aha moments. The PM problem: which agent initiates the sequence that compounds?
        </p>
      </div>

      <SectionLabel>Select agent type</SectionLabel>
      <div style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap" }}>
        {agentTypes.map((x) => (
          <button key={x.id} onClick={() => setSel(x.id)}
            style={{
              fontFamily: f.body, fontSize: 13, fontWeight: sel === x.id ? 700 : 500,
              color: sel === x.id ? C.white : C.textSoft,
              background: sel === x.id ? C.blackSection : C.white,
              border: `1px solid ${sel === x.id ? C.blackSection : C.border}`,
              borderRadius: 8, padding: "10px 16px", cursor: "pointer", transition: "all 0.15s",
            }}>{x.name}</button>
        ))}
      </div>

      <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 14, padding: 28, marginBottom: 28 }}>
        <div style={{ marginBottom: 22 }}>
          <h3 style={{ fontFamily: f.heading, fontSize: 24, fontWeight: 800, color: C.text, margin: "0 0 4px" }}>{a.name}</h3>
          <div style={{ fontFamily: f.body, fontSize: 14, color: C.textMuted, fontStyle: "italic" }}>{a.tagline}</div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 28 }}>
          {[
            { l: "Buyer Urgency", v: a.urgency, c: a.urgencyColor },
            { l: "Time to Value", v: a.ttv, c: C.text },
            { l: "Stack Depth", v: a.stack, c: C.text },
          ].map((s, i) => (
            <div key={i} style={{ background: C.cream, borderRadius: 10, padding: "12px 16px", textAlign: "center" }}>
              <div style={{ fontFamily: f.mono, fontSize: 9, color: C.textMuted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>{s.l}</div>
              <div style={{ fontFamily: f.heading, fontSize: 18, fontWeight: 700, color: s.c }}>{s.v}</div>
            </div>
          ))}
        </div>

        <Divider />

        <SectionLabel>Activation flow</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 28 }}>
          {[
            { n: "1", l: "Setup", c: C.navy, content: a.setup.map((s, i) => <div key={i} style={{ fontFamily: f.body, fontSize: 13, color: C.textSoft, lineHeight: 1.5, padding: "3px 0 3px 18px", position: "relative" }}><span style={{ position: "absolute", left: 4, top: 9, width: 5, height: 5, borderRadius: "50%", background: C.border }} />{s}</div>) },
            { n: "2", l: "Core Action", c: C.teal, content: <div style={{ fontFamily: f.body, fontSize: 13, color: C.textSoft, lineHeight: 1.7 }}>{a.core}</div> },
            { n: "3", l: "Aha Moment", c: C.salmon, content: <div style={{ fontFamily: f.body, fontSize: 13, color: C.textSoft, lineHeight: 1.7 }}>{a.aha}</div> },
          ].map((p) => (
            <div key={p.n}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <span style={{ width: 22, height: 22, borderRadius: "50%", background: p.c, display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: f.mono, fontSize: 10, color: C.white, fontWeight: 600 }}>{p.n}</span>
                <span style={{ fontFamily: f.mono, fontSize: 10, color: p.c, letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>{p.l}</span>
              </div>
              {p.content}
            </div>
          ))}
        </div>

        <div style={{ background: C.cream, borderRadius: 10, padding: "14px 18px", marginBottom: 22 }}>
          <div style={{ fontFamily: f.mono, fontSize: 9, color: C.textMuted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>Integration this earns →</div>
          <div style={{ fontFamily: f.body, fontSize: 14, color: C.text, lineHeight: 1.5 }}>{a.next}</div>
        </div>

        <div style={{ borderTop: `1px solid ${C.borderLight}`, paddingTop: 18 }}>
          <span style={{ display: "inline-block", fontSize: 10, fontFamily: f.mono, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: vs.color, background: vs.bg, padding: "5px 12px", borderRadius: 20 }}>{vs.label}</span>
          <div style={{ fontFamily: f.body, fontSize: 14, color: C.textSoft, lineHeight: 1.7, marginTop: 12 }}>{a.verdict}</div>
        </div>
      </div>

      <Callout>Activation isn't "agent deployed." It's "first decision made using agent output that the team couldn't have made without it." The specific decision varies — a better audience, a faster insight, a saved customer — but the structure is consistent.</Callout>
      <NextTabButton onClick={onNext} label="From Pilots to Platform" teaser="Configurability is the right strategy. But when does a recurring configuration become a product feature?" />
    </div>
  );
};

const PilotsTab = ({ onNext }) => {
  const [selP, setSelP] = useState("recurring");
  const [ck, setCk] = useState({});
  const toggle = (id) => setCk((p) => ({ ...p, [id]: !p[id] }));
  const cnt = Object.values(ck).filter(Boolean).length;
  const score = cnt === 5 ? "Ready" : cnt >= 3 ? "Proceed with caution" : "Not ready";
  const scoreC = cnt === 5 ? C.teal : cnt >= 3 ? C.salmon : "#D94F4F";

  return (
    <div>
      <div style={{ marginBottom: 44 }}>
        <h2 style={{ fontFamily: f.heading, fontSize: 32, fontWeight: 800, color: C.text, margin: "0 0 16px", lineHeight: 1.15 }}>
          From Pilots to <span style={{ color: C.salmon }}>Platform</span>
        </h2>
        <p style={{ fontFamily: f.body, fontSize: 16, lineHeight: 1.7, color: C.textSoft, maxWidth: 620 }}>
          Configurability is the right strategy. The PM challenge is managing it at scale: knowing when a recurring configuration should graduate to a product feature, and when a pilot shouldn't start at all.
        </p>
      </div>

      <SectionLabel>The productization threshold</SectionLabel>
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {pilotPatterns.map((p) => (
          <button key={p.id} onClick={() => setSelP(p.id)} style={{
            flex: 1, fontFamily: f.body, fontSize: 13, fontWeight: selP === p.id ? 700 : 500,
            color: selP === p.id ? C.white : C.textSoft,
            background: selP === p.id ? p.color : C.white,
            border: `1px solid ${selP === p.id ? p.color : C.border}`,
            borderRadius: 8, padding: "10px 14px", cursor: "pointer", transition: "all 0.15s", textAlign: "left",
          }}>{p.label}</button>
        ))}
      </div>
      {(() => {
        const p = pilotPatterns.find((x) => x.id === selP);
        return (
          <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24, marginBottom: 36 }}>
            <div style={{ fontFamily: f.body, fontSize: 15, color: C.textSoft, lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</div>
            <div style={{ fontFamily: f.mono, fontSize: 12, color: p.color, marginBottom: 14, fontWeight: 600 }}>→ {p.action}</div>
            <div style={{ fontFamily: f.mono, fontSize: 9, color: C.textMuted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Examples</div>
            {p.examples.map((e, i) => (
              <div key={i} style={{ fontFamily: f.body, fontSize: 13, color: C.textMuted, lineHeight: 1.6, padding: "3px 0 3px 18px", position: "relative" }}>
                <span style={{ position: "absolute", left: 4, top: 9, width: 5, height: 5, borderRadius: "50%", background: p.color + "50" }} />{e}
              </div>
            ))}
          </div>
        );
      })()}

      <Callout>The discipline isn't choosing between configurable and productized — it's knowing when to reclassify. A configuration that appears bespoke in pilot 3 may reveal itself as recurring by pilot 12.</Callout>

      <Divider />

      <SectionLabel>Pre-pilot readiness diagnostic</SectionLabel>
      <p style={{ fontFamily: f.body, fontSize: 14, color: C.textMuted, lineHeight: 1.6, marginBottom: 20, maxWidth: 580 }}>
        Not every prospect should become a pilot. Deploying agents on broken data produces bad outcomes attributed to Kana.
      </p>
      <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24, marginBottom: 24 }}>
        {checks.map((c) => (
          <div key={c.id} onClick={() => toggle(c.id)} style={{
            display: "flex", gap: 14, padding: "16px 0",
            borderBottom: c.id < 5 ? `1px solid ${C.borderLight}` : "none", cursor: "pointer",
          }}>
            <div style={{
              width: 22, height: 22, borderRadius: 6,
              border: `2px solid ${ck[c.id] ? C.teal : C.border}`,
              background: ck[c.id] ? C.tealLight : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0, transition: "all 0.15s",
            }}>
              {ck[c.id] && <span style={{ color: C.teal, fontSize: 14, fontWeight: 700 }}>✓</span>}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontFamily: f.body, fontSize: 14, fontWeight: 600, color: ck[c.id] ? C.teal : C.text }}>{c.label}</span>
                <Tag variant={c.risk === "blocker" ? "salmon" : "default"}>{c.risk}</Tag>
              </div>
              <div style={{ fontFamily: f.body, fontSize: 13, color: C.textMuted, lineHeight: 1.6 }}>{c.desc}</div>
            </div>
          </div>
        ))}
        <div style={{ marginTop: 20, padding: "14px 18px", background: C.cream, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: f.mono, fontSize: 10, color: C.textMuted, letterSpacing: "0.08em", textTransform: "uppercase" }}>Readiness</span>
          <span style={{ fontFamily: f.heading, fontSize: 15, fontWeight: 700, color: scoreC }}>{cnt}/5 — {score}</span>
        </div>
      </div>

      <Callout type="question">The hardest PM judgment call: when a high-value prospect fails the readiness check, do you deploy anyway or pass on revenue to protect the product's reputation?</Callout>
      <NextTabButton onClick={onNext} label="Why Sid?" teaser="I've navigated structurally similar problems in a different domain. Here's the pattern match." />
    </div>
  );
};

const WhySidTab = () => {
  const [exp, setExp] = useState(null);
  return (
    <div>
      <div style={{ marginBottom: 44 }}>
        <h2 style={{ fontFamily: f.heading, fontSize: 32, fontWeight: 800, color: C.text, margin: "0 0 16px", lineHeight: 1.15 }}>
          Why <span style={{ color: C.salmon }}>Sid?</span>
        </h2>
        <p style={{ fontFamily: f.body, fontSize: 16, lineHeight: 1.7, color: C.textSoft, maxWidth: 620 }}>
          I'm not a martech PM. I'm a product manager with 4 years of experience building B2B products in EdTech, currently pursuing an MS in Engineering Management at Purdue and looking for a product/growth internship. Here's why that's relevant.
        </p>
      </div>

      {/* Honest framing - salmon section like Kana's coral sections */}
      <div style={{ background: C.salmonSection, borderRadius: 16, padding: "28px 32px", marginBottom: 40 }}>
        <p style={{ fontFamily: f.body, fontSize: 15, color: C.blackSection, lineHeight: 1.7, margin: "0 0 12px" }}>
          I don't have martech domain expertise. Tom and Vivek have 25+ years of it.
        </p>
        <p style={{ fontFamily: f.body, fontSize: 15, color: C.blackSection, lineHeight: 1.7, margin: 0, fontWeight: 600 }}>
          What I do have is a pattern of walking into unfamiliar B2B domains and solving structural product problems — the kind of problems this analysis is about. Every challenge in this artifact is one I've solved a version of in a different context.
        </p>
      </div>

      <SectionLabel>Pattern matches</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 40 }}>
        {patterns.map((p) => (
          <div key={p.id} onClick={() => setExp(exp === p.id ? null : p.id)} style={{
            background: exp === p.id ? C.creamDark : C.white,
            border: `1px solid ${exp === p.id ? p.color + "40" : C.border}`,
            borderRadius: 12, padding: "18px 22px", cursor: "pointer", transition: "all 0.2s",
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: f.mono, fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: p.color, marginBottom: 6, fontWeight: 600 }}>Kana's challenge</div>
                <div style={{ fontFamily: f.body, fontSize: 13, color: C.textMuted, marginBottom: 8 }}>{p.kana}</div>
                <div style={{ fontFamily: f.heading, fontSize: 16, fontWeight: 700, color: exp === p.id ? p.color : C.text }}>{p.label}</div>
              </div>
              <div style={{ fontSize: 18, color: C.textLight, transform: exp === p.id ? "rotate(45deg)" : "none", transition: "transform 0.2s", marginTop: 4 }}>+</div>
            </div>
            {exp === p.id && (
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: `1px solid ${C.borderLight}` }}>
                <div style={{ fontFamily: f.mono, fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: C.textMuted, marginBottom: 8, fontWeight: 600 }}>What I did</div>
                <div style={{ fontFamily: f.body, fontSize: 14, color: C.textSoft, lineHeight: 1.7, marginBottom: 16 }}>{p.mine}</div>
                <div style={{ fontFamily: f.body, fontSize: 14, color: p.color, lineHeight: 1.6, fontWeight: 600, fontStyle: "italic" }}>{p.insight}</div>
              </div>
            )}
          </div>
        ))}
      </div>

      <Divider />

      <SectionLabel>What I'm looking for</SectionLabel>
      <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 14, padding: "24px 28px", marginBottom: 36 }}>
        <p style={{ fontFamily: f.body, fontSize: 15, color: C.text, lineHeight: 1.7, margin: "0 0 12px", fontWeight: 600 }}>
          A product/growth internship where I can test whether my approach to structural problem-solving transfers across domains.
        </p>
        <p style={{ fontFamily: f.body, fontSize: 15, color: C.textSoft, lineHeight: 1.7, margin: "0 0 12px" }}>
          You'd get someone with 4 years of PM reps who can contribute from day one. At my last company, I walked into a B2C org and helped build their B2B product from zero — it became one of their growth levers.
        </p>
        <p style={{ fontFamily: f.body, fontSize: 15, color: C.textMuted, lineHeight: 1.7, margin: 0 }}>
          Happy to be wrong about anything in this analysis. These are first drafts meant to start a conversation, not end one.
        </p>
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {[
          { label: "LinkedIn", url: "https://www.linkedin.com/in/sidharthsundaram/" },
          { label: "Portfolio", url: "https://sidharthsundaram.com/" },
          { label: "Email", url: "mailto:sundar84@purdue.edu" },
        ].map((lk, i) => (
          <a key={i} href={lk.url} target="_blank" rel="noopener noreferrer" style={{
            fontFamily: f.mono, fontSize: 12, fontWeight: 500, color: C.blackSection, textDecoration: "none",
            padding: "10px 18px", background: C.salmonLight, borderRadius: 8, transition: "all 0.15s",
          }}
            onMouseEnter={(e) => e.currentTarget.style.background = C.salmon}
            onMouseLeave={(e) => e.currentTarget.style.background = C.salmonLight}
          >{lk.label} ↗</a>
        ))}
      </div>
    </div>
  );
};

// ─── Main ────────────────────────────────────────────────

const tabs = [
  { id: "path", label: "Path Dependence", n: "01" },
  { id: "act", label: "Activation Ladder", n: "02" },
  { id: "pilot", label: "Pilots → Platform", n: "03" },
  { id: "sid", label: "Why Sid?", n: "04" },
];

export default function KanaAnalysis() {
  const [tab, setTab] = useState("path");
  const go = (id) => {
    setTab(id);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
      document.body.scrollTo({ top: 0, behavior: "smooth" });
    }, 50);
  };

  return (
    <>
      <link href={fontLink} rel="stylesheet" />
      <div style={{ background: C.cream, minHeight: "100vh", fontFamily: f.body }}>
        {/* Header */}
        <div style={{ borderBottom: `1px solid ${C.border}`, padding: "24px 32px 0", background: C.white }}>
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
              <Tag>Analysis</Tag>
              <span style={{ fontFamily: f.mono, fontSize: 10, color: C.textLight }}>March 2026</span>
            </div>
            <h1 style={{ fontFamily: f.heading, fontSize: 38, fontWeight: 800, color: C.text, margin: "10px 0 8px", lineHeight: 1.1 }}>
              Kana: PM Challenges in Scaling<br />
              <span style={{ color: C.salmon }}>Configurable AI Agents</span>
            </h1>
            <p style={{ fontFamily: f.body, fontSize: 15, color: C.textMuted, margin: "0 0 24px", maxWidth: 540, lineHeight: 1.6 }}>
              The founders built this strategy three times before. This analysis focuses on the operational complexity — where the stack is deeper, the buyer is more distributed, and path dependence is harder to manufacture.
            </p>
            <div style={{ display: "flex", gap: 0 }}>
              {tabs.map((t) => (
                <button key={t.id} onClick={() => go(t.id)} style={{
                  fontFamily: f.body, fontSize: 13, fontWeight: tab === t.id ? 700 : 500,
                  color: tab === t.id ? C.text : C.textMuted, background: "transparent", border: "none",
                  borderBottom: `2.5px solid ${tab === t.id ? C.salmon : "transparent"}`,
                  padding: "10px 18px 14px", cursor: "pointer", transition: "all 0.15s",
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                  <span style={{ fontFamily: f.mono, fontSize: 10, color: tab === t.id ? C.salmon : C.textLight }}>{t.n}</span>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ maxWidth: 780, margin: "0 auto", padding: "36px 32px 80px" }}>
          {tab === "path" && <PathTab onNext={() => go("act")} />}
          {tab === "act" && <ActivationTab onNext={() => go("pilot")} />}
          {tab === "pilot" && <PilotsTab onNext={() => go("sid")} />}
          {tab === "sid" && <WhySidTab />}
        </div>

        {/* Footer */}
        <div style={{ borderTop: `1px solid ${C.border}`, padding: "20px 32px", textAlign: "center", background: C.white }}>
          <div style={{ fontFamily: f.mono, fontSize: 10, color: C.textLight, letterSpacing: "0.06em" }}>
            Built by Sidharth Sundaram · Based on publicly available information · All frameworks are first drafts to be refined with real customer data
          </div>
        </div>
      </div>
    </>
  );
}
