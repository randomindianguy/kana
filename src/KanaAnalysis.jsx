import { useState } from "react";

const C = {
  bg: "#F0F0F0",
  card: "#FFFFFF",
  cardHover: "#FAFAFA",
  text: "#1A1A1A",
  textSoft: "#4A4A4A",
  textMuted: "#888",
  textLight: "#AAA",
  salmon: "#F5A490",
  salmonDeep: "#E08870",
  salmonBg: "#FFF0EC",
  teal: "#2A7B6F",
  tealBg: "#EEFAF6",
  navy: "#1B3A4B",
  black: "#1C1C1C",
  border: "#E8E8E8",
  borderLight: "#F0F0F0",
};

const f = {
  h: "'Plus Jakarta Sans', -apple-system, sans-serif",
  b: "'Plus Jakarta Sans', -apple-system, sans-serif",
  m: "'JetBrains Mono', monospace",
};

const fontLink = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap";

// ─── Little Helpers ──────────────────────────────────────

const Pill = ({ children, color = C.textMuted }) => (
  <span style={{
    display: "inline-block", fontSize: 10, fontFamily: f.m, fontWeight: 500,
    letterSpacing: "0.06em", textTransform: "uppercase", color,
    background: `${color}12`, padding: "4px 10px", borderRadius: 20,
  }}>{children}</span>
);

const Card = ({ children, style = {}, onClick, hover = false }) => {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: C.card,
        borderRadius: 16,
        padding: 24,
        cursor: onClick ? "pointer" : "default",
        transition: "all 0.25s ease",
        transform: hover && hov ? "translateY(-2px)" : "none",
        boxShadow: hov && hover ? "0 8px 30px rgba(0,0,0,0.06)" : "0 1px 3px rgba(0,0,0,0.04)",
        ...style,
      }}
    >{children}</div>
  );
};

const Aside = ({ children }) => (
  <p style={{
    fontFamily: f.b, fontSize: 13, color: C.textMuted, fontStyle: "italic",
    margin: "16px 0", lineHeight: 1.6, paddingLeft: 16,
    borderLeft: `2px solid ${C.salmon}`,
  }}>{children}</p>
);

const NextBtn = ({ onClick, label, teaser }) => (
  <Card hover onClick={onClick} style={{
    marginTop: 52, background: C.black, cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "space-between",
  }}>
    <div>
      <div style={{ fontFamily: f.m, fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: C.salmon, marginBottom: 8 }}>
        Next 
      </div>
      <div style={{ fontFamily: f.h, fontSize: 18, fontWeight: 700, color: "#FFF", marginBottom: 4 }}>{label}</div>
      <div style={{ fontFamily: f.b, fontSize: 14, color: "#777" }}>{teaser}</div>
    </div>
    <span style={{ fontSize: 28, color: C.salmon }}>→</span>
  </Card>
);

// ─── Data ────────────────────────────────────────────────

const roxSteps = [
  { n: 1, label: "Account research agents", desc: "Useful enough to justify connecting data", tag: "wedge", tc: C.teal },
  { n: 2, label: "Calendar integration", desc: "Sellers see pre-call context" },
  { n: 3, label: "Email integration", desc: "Communication patterns enrich profiles" },
  { n: 4, label: "CRM integration", desc: "Pipeline data flows into unified view" },
  { n: 5, label: "Slack + support tickets", desc: "Cross-functional signals surface" },
  { n: 6, label: "Full data warehouse", desc: "System of record. Switching = irrational.", tag: "lock-in", tc: C.salmon },
];

const kanaQs = [
  { id: 1, q: "Which agent earns the first integration?", a: "Synthetic audience expansion has urgency — third-party data is degrading now. But analytics agents show value fastest. Campaign management requires deepest stack access." },
  { id: 2, q: "Which integration makes the second rational?", a: "If the wedge connects to the CDP, next is the ad platform. If CRM first, it's analytics. Sequence depends on the wedge." },
  { id: 3, q: "Where does data gravity accumulate?", a: "When agent configs, audience segments, and campaign learnings compound in one place, switching becomes irrational. How many campaigns until that threshold?" },
  { id: 4, q: "What's the 'calendar moment' for marketing?", a: "Rox's calendar integration made agents ambient — part of daily workflow, not a tool you check. What's the marketing equivalent?" },
];

const agents = [
  { id: "audience", name: "Audience", full: "Audience Targeting", tagline: "Synthetic data replaces degrading third-party data", urgency: "High", ttv: "Days", stack: "Medium", setup: ["Connect CDP or CRM", "Import existing segments", "Define campaign objectives"], core: "Agent generates expanded audience using synthetic data that outperforms third-party segments", aha: "First campaign using Kana-built audience outperforms incumbent segments on ROAS", next: "Ad platform (Meta, Google) for closed-loop measurement", verdict: "Strongest wedge. Third-party data deprecation is hair-on-fire. Output is immediately measurable. Lowest setup friction.", vLabel: "STRONGEST WEDGE", vColor: C.teal, vBg: C.tealBg },
  { id: "analytics", name: "Analytics", full: "Analytics Agent", tagline: "Real-time performance explanations", urgency: "High", ttv: "Hours", stack: "High", setup: ["Connect analytics platforms", "Connect ad platforms", "Map KPI definitions"], core: "Agent surfaces a performance anomaly and explains why before the team notices", aha: "Analyst gets an actionable insight they would've missed or found 48hrs later", next: "Campaign management tools for recommendations and execution", verdict: "Fastest time-to-value but deepest initial stack access. Best as agent #2 after trust is built.", vLabel: "STRONG — WITH CAVEATS", vColor: "#3B6FC4", vBg: "#EBF1FA" },
  { id: "campaign", name: "Campaign", full: "Campaign Management", tagline: "Cross-channel orchestration", urgency: "Medium", ttv: "Weeks", stack: "Very High", setup: ["Connect all ad platforms", "Connect CRM + CDP", "Connect creative assets", "Map budget rules"], core: "Agent autonomously reallocates budget across channels based on real-time performance", aha: "A reallocation the team would've made — but 3 days faster with better data", next: "Reporting layer, then finance for budget reconciliation", verdict: "Highest value once established, most setup. This is the expansion agent, not the wedge.", vLabel: "EXPANSION AGENT", vColor: C.salmonDeep, vBg: C.salmonBg },
  { id: "engagement", name: "Engagement", full: "Customer Engagement", tagline: "Lifecycle optimization", urgency: "Medium", ttv: "Weeks", stack: "High", setup: ["Connect CRM", "Connect email/messaging", "Connect product analytics", "Define lifecycle stages"], core: "Agent identifies at-risk customers and triggers retention interventions before churn signals appear", aha: "A customer saved that would've churned under old workflow", next: "Support systems, then product analytics for deeper triggers", verdict: "Strong retention value but needs behavioral data that accumulates. Better as month-3 expansion.", vLabel: "EXPANSION AGENT", vColor: C.salmonDeep, vBg: C.salmonBg },
  { id: "visibility", name: "AI Visibility", full: "AI Visibility (AEO)", tagline: "Ensure LLMs recommend your brand", urgency: "Emerging", ttv: "Weeks", stack: "Low", setup: ["Define brand taxonomy", "Connect CMS", "Map competitor landscape"], core: "Agent monitors how LLMs and answer engines represent the brand and identifies gaps", aha: "Team discovers their brand is invisible in AI answers — gets a concrete fix", next: "Content platforms for optimization, then SEO tools", verdict: "Novel, differentiated. Low setup friction. But the buyer might differ — could be a parallel entry, not sequential.", vLabel: "WILDCARD", vColor: "#7B5EA7", vBg: "#F3EFF8" },
];

const pilotTypes = [
  { id: "recurring", label: "Recurring", desc: "Same setup across 3+ pilots with minimal variation", action: "Productize — build as a template", examples: ["Audience expansion from CRM → Meta Lookalike replacement", "Weekly anomaly digest for marketing leads", "Churn risk scoring from usage data"], color: C.teal },
  { id: "variant", label: "Variants", desc: "Similar core logic, adapted per customer's stack", action: "Productize the core, keep edges configurable", examples: ["Campaign optimization — same logic, different ad APIs", "Attribution modeling — same framework, different channels", "Budget reallocation — same triggers, different approvals"], color: C.salmonDeep },
  { id: "bespoke", label: "Bespoke", desc: "Unique to this customer's infrastructure", action: "Keep configurable — this is what 'loosely coupled' is for", examples: ["Custom data warehouse schemas", "Industry-specific compliance", "Legacy system adapters"], color: C.navy },
];

const readyChecks = [
  { id: 1, label: "Unified customer IDs", desc: "Fragmented records = contradictory agent recommendations.", severity: "blocker" },
  { id: 2, label: "Data freshness < 24hrs", desc: "Real-time agents on stale data = false confidence.", severity: "blocker" },
  { id: 3, label: "One clean integration path", desc: "At least one well-maintained API to demonstrate value.", severity: "risk" },
  { id: 4, label: "Champion with authority", desc: "Someone who can act on recommendations without 3 layers of approval.", severity: "risk" },
  { id: 5, label: "Success metric defined upfront", desc: "If the team can't define 'working' before deployment, they won't recognize it after.", severity: "risk" },
];

const patternMatches = [
  { id: "dual", kana: "CMO buys. Analysts use it daily.", label: "Dual-persona activation", mine: "Built B2B learning where companies bought but engineers had to engage. Found the segment where learner motivation = company outcome. Hit 4.6/5 CSAT on mandatory corporate training.", so: "Kana's metrics need to track analyst adoption, not just CMO purchase.", color: C.teal },
  { id: "scale", kana: "Every pilot pulls the roadmap differently.", label: "Scale vs. bespoke", mine: "Conversion problem — obvious fix was training each rep. Rejected that (recurring tax). Built scalable expert videos that work regardless of who's on the call. 14% lift, ~$200K. Now standard practice.", so: "Find the structural fix for N+1 customers, not the bespoke fix for customer N.", color: C.salmonDeep },
  { id: "test", kana: "Multiple agents compete for eng resources.", label: "Validate before committing", mine: "VP Sales wanted Product Marketing. I wanted Growth PM. 2-week webinar test instead of 6-month build. 3x demand signal. Launched in 2 months, 4.8/5 rating.", so: "When feedback pulls five ways, design the cheapest test that separates signal from noise.", color: "#3B6FC4" },
  { id: "no", kana: "Not every prospect should be a pilot.", label: "The constraint isn't yours to solve", mine: "Spent months optimizing a course where I couldn't control instructor quality. CSAT improved (4.19→4.65) but product was sunsetted. Lesson: identify constraints early.", so: "Deploying agents on broken data = same pattern. The PM's job includes saying 'not yet.'", color: "#7B5EA7" },
];

// ─── Tab 1: Path Dependence ──────────────────────────────

const Tab1 = ({ onNext }) => {
  const [expQ, setExpQ] = useState(null);
  return (
    <div>
      <div style={{ marginBottom: 44, textAlign: "center" }}>
        
        <h2 style={{ fontFamily: f.h, fontSize: 30, fontWeight: 800, color: C.text, margin: "0 0 14px", lineHeight: 1.15 }}>
          Manufacturing <span style={{ color: C.salmon }}>Path Dependence</span>
        </h2>
        <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: C.textMuted, maxWidth: 560, margin: "0 auto" }}>
          Kana's founders have built and exited three companies on the same thesis. The strategy is right. The question is how to execute it in marketing — where everything is messier.
        </p>
      </div>

      <div style={{ fontFamily: f.m, fontSize: 10, color: C.textLight, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Why marketing is harder</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 36 }}>
        {[
          { l: "Sales stacks", v: "5–8 tools", s: "CRM, email, calendar, Gong, LinkedIn" },
          { l: "Marketing stacks", v: "15–30+ tools", s: "CDPs, DSPs, analytics, email, social, CMS, attribution, creative..." },
          { l: "Sales buyer", v: "One person", s: "VP Sales / CRO with clear P&L ownership" },
          { l: "Marketing buyer", v: "A committee", s: "CMO + performance + brand + content + ops" },
        ].map((x, i) => (
          <Card key={i} style={{ padding: 20 }}>
            
            <div style={{ fontFamily: f.m, fontSize: 10, color: C.textLight, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 4 }}>{x.l}</div>
            <div style={{ fontFamily: f.h, fontSize: 20, fontWeight: 800, color: C.text, marginBottom: 4 }}>{x.v}</div>
            <div style={{ fontFamily: f.b, fontSize: 13, color: C.textMuted, lineHeight: 1.4 }}>{x.s}</div>
          </Card>
        ))}
      </div>

      <Aside>More fragmentation = more integrations needed for lock-in. But also more "tool soup" pain. The complexity is both the obstacle and the opportunity.</Aside>

      {/* Rox block */}
      <Card style={{ background: C.black, marginTop: 32, marginBottom: 36, padding: 28 }}>
        <div style={{ fontFamily: f.m, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "#555", marginBottom: 6 }}>Reference case</div>
        <div style={{ fontFamily: f.h, fontSize: 18, fontWeight: 700, color: "#FFF", marginBottom: 12 }}>Rox · AI-native CRM · $50M raised</div>
        <p style={{ fontFamily: f.b, fontSize: 14, color: "#999", lineHeight: 1.65, marginBottom: 20 }}>
          Building the system of record for revenue teams by sequencing integrations deliberately. Same strategic game as Kana — different terrain.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {roxSteps.map((s, i) => (
            <div key={s.n} style={{ display: "flex", alignItems: "stretch" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 28, flexShrink: 0 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: "50%",
                  background: s.tag === "lock-in" ? C.salmon : s.tag === "wedge" ? C.teal : "#333",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: f.m, fontSize: 10, fontWeight: 600, color: "#FFF",
                }}>{s.n}</div>
                {i < roxSteps.length - 1 && <div style={{ width: 1, flex: 1, background: "#333", minHeight: 16 }} />}
              </div>
              <div style={{ paddingLeft: 14, paddingBottom: i < roxSteps.length - 1 ? 14 : 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontFamily: f.b, fontSize: 14, fontWeight: 600, color: "#FFF" }}>{s.label}</span>
                  {s.tag && <span style={{ fontFamily: f.m, fontSize: 9, color: s.tc, letterSpacing: "0.05em", textTransform: "uppercase", fontWeight: 600 }}>{s.tag}</span>}
                </div>
                <div style={{ fontFamily: f.b, fontSize: 12, color: "#666", marginTop: 2 }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", fontFamily: f.m, fontSize: 9, color: "#444", letterSpacing: "0.1em", marginTop: 14 }}>EACH STEP EARNS THE NEXT</div>
      </Card>

      {/* Kana questions */}
      <div style={{ fontFamily: f.m, fontSize: 10, color: C.textLight, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>So what's Kana's version?</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {kanaQs.map((q) => (
          <Card key={q.id} hover onClick={() => setExpQ(expQ === q.id ? null : q.id)} style={{ padding: "16px 20px", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: f.b, fontSize: 15, fontWeight: 600, color: expQ === q.id ? C.salmonDeep : C.text }}>{q.q}</span>
              <span style={{ fontSize: 16, color: C.textLight, transform: expQ === q.id ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
            </div>
            {expQ === q.id && (
              <div style={{ fontFamily: f.b, fontSize: 14, color: C.textSoft, lineHeight: 1.7, marginTop: 14, paddingTop: 14, borderTop: `1px solid ${C.border}` }}>{q.a}</div>
            )}
          </Card>
        ))}
      </div>

      <NextBtn onClick={onNext} label="The Activation Ladder" teaser="Five agent types. Five paths to value. Which one opens the door?" />
    </div>
  );
};

// ─── Tab 2: Activation Ladder ────────────────────────────

const Tab2 = ({ onNext }) => {
  const [sel, setSel] = useState("audience");
  const a = agents.find((x) => x.id === sel);
  return (
    <div>
      <div style={{ marginBottom: 44, textAlign: "center" }}>
        
        <h2 style={{ fontFamily: f.h, fontSize: 30, fontWeight: 800, color: C.text, margin: "0 0 14px", lineHeight: 1.15 }}>The <span style={{ color: C.salmon }}>Activation</span> Ladder</h2>
        <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: C.textMuted, maxWidth: 560, margin: "0 auto" }}>
          Each agent type has a totally different path to "wow, we need this." The PM problem: which one starts the chain reaction?
        </p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {agents.map((x) => (
          <button key={x.id} onClick={() => setSel(x.id)} style={{
            fontFamily: f.b, fontSize: 13, fontWeight: sel === x.id ? 700 : 500,
            color: sel === x.id ? "#FFF" : C.textSoft,
            background: sel === x.id ? C.black : C.card,
            border: "none", borderRadius: 10, padding: "10px 16px",
            cursor: "pointer", transition: "all 0.15s",
            boxShadow: sel === x.id ? "none" : "0 1px 3px rgba(0,0,0,0.04)",
          }}>{x.name}</button>
        ))}
      </div>

      <Card style={{ padding: 28, marginBottom: 24 }}>
        <h3 style={{ fontFamily: f.h, fontSize: 24, fontWeight: 800, color: C.text, margin: "0 0 4px" }}>{a.full}</h3>
        <div style={{ fontFamily: f.b, fontSize: 14, color: C.textMuted, marginBottom: 20 }}>{a.tagline}</div>

        <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
          {[
            { l: "Urgency", v: a.urgency },
            { l: "Time to value", v: a.ttv },
            { l: "Stack depth", v: a.stack },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, background: C.bg, borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
              <div style={{ fontFamily: f.m, fontSize: 9, color: C.textLight, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 3 }}>{s.l}</div>
              <div style={{ fontFamily: f.h, fontSize: 15, fontWeight: 700, color: C.text }}>{s.v}</div>
            </div>
          ))}
        </div>

        <div style={{ height: 1, background: C.border, margin: "0 0 24px" }} />

        <div style={{ fontFamily: f.m, fontSize: 10, color: C.textLight, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Activation flow</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
          {[
            { n: "1", l: "Setup", c: a.setup.map((s, i) => <div key={i} style={{ fontFamily: f.b, fontSize: 12, color: C.textMuted, lineHeight: 1.5, padding: "2px 0" }}>• {s}</div>) },
            { n: "2", l: "Core Action", c: <div style={{ fontFamily: f.b, fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>{a.core}</div> },
            { n: "3", l: "Aha Moment", c: <div style={{ fontFamily: f.b, fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>{a.aha}</div> },
          ].map((p) => (
            <div key={p.n}>
              <div style={{ marginBottom: 8 }}>
                
                <span style={{ fontFamily: f.m, fontSize: 10, color: C.textMuted, marginLeft: 6, letterSpacing: "0.05em", textTransform: "uppercase" }}>{p.l}</span>
              </div>
              {p.c}
            </div>
          ))}
        </div>

        <div style={{ background: C.bg, borderRadius: 10, padding: "12px 16px", marginBottom: 20 }}>
          <div style={{ fontFamily: f.m, fontSize: 9, color: C.textLight, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>Integration this earns →</div>
          <div style={{ fontFamily: f.b, fontSize: 14, color: C.text }}>{a.next}</div>
        </div>

        <div style={{ background: a.vBg, borderRadius: 10, padding: "14px 18px" }}>
          <div style={{ fontFamily: f.m, fontSize: 10, fontWeight: 600, color: a.vColor, marginBottom: 6 }}>{a.vLabel}</div>
          <div style={{ fontFamily: f.b, fontSize: 13, color: C.textSoft, lineHeight: 1.65 }}>{a.verdict}</div>
        </div>
      </Card>

      <Aside>The meta-framework: activation isn't "agent deployed." It's "first decision made using agent output that the team couldn't have made without it."</Aside>

      <NextBtn onClick={onNext} label="From Pilots to Platform" teaser="When does a recurring config become a product feature?" />
    </div>
  );
};

// ─── Tab 3: Pilots ───────────────────────────────────────

const Tab3 = ({ onNext }) => {
  const [selP, setSelP] = useState("recurring");
  const [ck, setCk] = useState({});
  const toggle = (id) => setCk((p) => ({ ...p, [id]: !p[id] }));
  const cnt = Object.values(ck).filter(Boolean).length;
  const score = cnt === 5 ? "Ready" : cnt >= 3 ? "Proceed carefully" : "Not yet";

  return (
    <div>
      <div style={{ marginBottom: 44, textAlign: "center" }}>
        
        <h2 style={{ fontFamily: f.h, fontSize: 30, fontWeight: 800, color: C.text, margin: "0 0 14px", lineHeight: 1.15 }}>From Pilots to <span style={{ color: C.salmon }}>Platform</span></h2>
        <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: C.textMuted, maxWidth: 560, margin: "0 auto" }}>
          "Configurable" is the right strategy. The hard part: knowing when to productize and when to let it stay flexible.
        </p>
      </div>

      <div style={{ fontFamily: f.m, fontSize: 10, color: C.textLight, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>The productization threshold</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {pilotTypes.map((p) => (
          <button key={p.id} onClick={() => setSelP(p.id)} style={{
            flex: 1, fontFamily: f.b, fontSize: 13, fontWeight: selP === p.id ? 700 : 500,
            color: selP === p.id ? "#FFF" : C.textSoft,
            background: selP === p.id ? p.color : C.card,
            border: "none", borderRadius: 10, padding: "10px 14px", cursor: "pointer",
            transition: "all 0.15s", textAlign: "left",
            boxShadow: selP === p.id ? "none" : "0 1px 3px rgba(0,0,0,0.04)",
          }}>{p.label}</button>
        ))}
      </div>

      {(() => {
        const p = pilotTypes.find((x) => x.id === selP);
        return (
          <Card style={{ marginBottom: 32 }}>
            <div style={{ fontFamily: f.b, fontSize: 15, color: C.textSoft, lineHeight: 1.7, marginBottom: 14 }}>{p.desc}</div>
            <div style={{ fontFamily: f.m, fontSize: 12, color: p.color, fontWeight: 600, marginBottom: 14 }}>→ {p.action}</div>
            {p.examples.map((e, i) => (
              <div key={i} style={{ fontFamily: f.b, fontSize: 13, color: C.textMuted, lineHeight: 1.5, padding: "2px 0" }}>• {e}</div>
            ))}
          </Card>
        );
      })()}

      <Aside>A config that looks bespoke in pilot 3 might reveal itself as recurring by pilot 12. The PM needs to instrument pilots to capture patterns — not just deliver them.</Aside>

      <div style={{ height: 1, background: C.border, margin: "36px 0" }} />

      <div style={{ fontFamily: f.m, fontSize: 10, color: C.textLight, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Pre-pilot readiness check</div>
      <p style={{ fontFamily: f.b, fontSize: 14, color: C.textMuted, marginBottom: 16 }}>
        Not every prospect should be a pilot. Bad agents on bad data = bad outcomes blamed on Kana.
      </p>
      <Card>
        {readyChecks.map((c) => (
          <div key={c.id} onClick={() => toggle(c.id)} style={{
            display: "flex", gap: 14, padding: "14px 0",
            borderBottom: c.id < 5 ? `1px solid ${C.borderLight}` : "none", cursor: "pointer",
          }}>
            <div style={{
              width: 22, height: 22, borderRadius: 6,
              border: `2px solid ${ck[c.id] ? C.teal : C.border}`,
              background: ck[c.id] ? C.tealBg : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0, transition: "all 0.15s",
            }}>
              {ck[c.id] && <span style={{ color: C.teal, fontSize: 14, fontWeight: 700 }}>✓</span>}
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                <span style={{ fontFamily: f.b, fontSize: 14, fontWeight: 600, color: ck[c.id] ? C.teal : C.text }}>{c.label}</span>
                <span style={{ fontFamily: f.m, fontSize: 10, color: C.textMuted }}>{c.severity}</span>
              </div>
              <div style={{ fontFamily: f.b, fontSize: 12, color: C.textMuted, lineHeight: 1.5 }}>{c.desc}</div>
            </div>
          </div>
        ))}
        <div style={{ marginTop: 18, padding: "12px 16px", background: C.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: f.m, fontSize: 10, color: C.textLight, letterSpacing: "0.06em", textTransform: "uppercase" }}>Readiness</span>
          <span style={{ fontFamily: f.h, fontSize: 15, fontWeight: 700, color: C.text }}>{cnt}/5 — {score}</span>
        </div>
      </Card>

      <NextBtn onClick={onNext} label="Why Sid?" teaser="I've solved structurally similar problems. Here's the pattern match." />
    </div>
  );
};

// ─── Tab 4: Why Sid? ─────────────────────────────────────

const Tab4 = () => {
  const [exp, setExp] = useState(null);
  return (
    <div>
      <div style={{ marginBottom: 44, textAlign: "center" }}>
        
        <h2 style={{ fontFamily: f.h, fontSize: 30, fontWeight: 800, color: C.text, margin: "0 0 14px", lineHeight: 1.15 }}>Why <span style={{ color: C.salmon }}>Sid?</span></h2>
        <p style={{ fontFamily: f.b, fontSize: 16, lineHeight: 1.7, color: C.textMuted, maxWidth: 560, margin: "0 auto" }}>
          Not a martech PM. A product manager with 4 years of B2B experience who keeps walking into unfamiliar domains and figuring them out.
        </p>
      </div>

      {/* Honest box */}
      <Card style={{ background: C.salmonBg, marginBottom: 36, border: "none" }}>
        <p style={{ fontFamily: f.b, fontSize: 15, color: C.black, lineHeight: 1.7, margin: "0 0 10px" }}>
          Tom and Vivek have 25+ years of martech expertise. I'm not going to tell them how marketing technology works.
        </p>
        <p style={{ fontFamily: f.b, fontSize: 15, color: C.black, lineHeight: 1.7, margin: 0, fontWeight: 600 }}>
          But every PM challenge in this analysis? I've solved a version of it in a different context. Here's the receipts:
        </p>
      </Card>

      <div style={{ fontFamily: f.m, fontSize: 10, color: C.textLight, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Pattern matches</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 40 }}>
        {patternMatches.map((p) => (
          <Card key={p.id} hover onClick={() => setExp(exp === p.id ? null : p.id)} style={{ padding: "18px 22px", cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: f.m, fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: p.color, marginBottom: 6, fontWeight: 600 }}>
                  Kana's challenge
                </div>
                <div style={{ fontFamily: f.b, fontSize: 13, color: C.textMuted, marginBottom: 8 }}>{p.kana}</div>
                <div style={{ fontFamily: f.h, fontSize: 16, fontWeight: 700, color: exp === p.id ? p.color : C.text }}>{p.label}</div>
              </div>
              <span style={{ fontSize: 16, color: C.textLight, transform: exp === p.id ? "rotate(45deg)" : "none", transition: "transform 0.2s", marginTop: 4 }}>+</span>
            </div>
            {exp === p.id && (
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: `1px solid ${C.border}` }}>
                <div style={{ fontFamily: f.m, fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: C.textLight, marginBottom: 8, fontWeight: 600 }}>What I did</div>
                <div style={{ fontFamily: f.b, fontSize: 14, color: C.textSoft, lineHeight: 1.7, marginBottom: 14 }}>{p.mine}</div>
                <div style={{ fontFamily: f.b, fontSize: 14, color: p.color, lineHeight: 1.6, fontWeight: 600 }}>→ {p.so}</div>
              </div>
            )}
          </Card>
        ))}
      </div>

      <div style={{ height: 1, background: C.border, margin: "0 0 36px" }} />

      <div style={{ fontFamily: f.m, fontSize: 10, color: C.textLight, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>What I'm looking for</div>
      <Card style={{ marginBottom: 32 }}>
        <p style={{ fontFamily: f.b, fontSize: 15, color: C.text, lineHeight: 1.7, margin: "0 0 12px", fontWeight: 600 }}>
          A product/growth internship where I test if my approach transfers across domains. 
        </p>
        <p style={{ fontFamily: f.b, fontSize: 15, color: C.textSoft, lineHeight: 1.7, margin: "0 0 12px" }}>
          You'd get someone with 4 years of PM reps who can contribute from day one. At my last company, I walked into a B2C org and built their B2B product from zero — it became a growth lever.
        </p>
        <p style={{ fontFamily: f.b, fontSize: 15, color: C.textMuted, lineHeight: 1.7, margin: 0 }}>
          Happy to be wrong about any of this. That's the point — first drafts meant to start a conversation, not end one.
        </p>
      </Card>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {[
          { label: "LinkedIn ↗", url: "https://www.linkedin.com/in/sidharthsundaram/", bg: C.black, color: "#FFF" },
          { label: "Portfolio ↗", url: "https://sidharthsundaram.com/", bg: C.salmonBg, color: C.salmonDeep },
          { label: "Email ↗", url: "mailto:sundar84@purdue.edu", bg: C.tealBg, color: C.teal },
        ].map((lk, i) => (
          <a key={i} href={lk.url} target="_blank" rel="noopener noreferrer" style={{
            fontFamily: f.m, fontSize: 12, fontWeight: 600, color: lk.color, textDecoration: "none",
            padding: "10px 18px", background: lk.bg, borderRadius: 10, transition: "all 0.15s",
          }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-1px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "none"}
          >{lk.label}</a>
        ))}
      </div>
    </div>
  );
};

// ─── Main ────────────────────────────────────────────────

const tabs = [
  { id: "t1", label: "Path Dependence", n: "01" },
  { id: "t2", label: "Activation", n: "02" },
  { id: "t3", label: "Pilots → Platform", n: "03" },
  { id: "t4", label: "Why Sid?", n: "04" },
];

export default function App() {
  const [tab, setTab] = useState("t1");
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
      <div style={{ background: C.bg, minHeight: "100vh", fontFamily: f.b }}>
        {/* Header */}
        <div style={{ padding: "24px 32px 0" }}>
          <Card style={{ maxWidth: 820, margin: "0 auto", borderRadius: 20, padding: "24px 32px 0", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Pill>Analysis</Pill>
                <span style={{ fontFamily: f.m, fontSize: 10, color: C.textLight }}>Mar 2026</span>
              </div>
            </div>
            <h1 style={{ fontFamily: f.h, fontSize: 32, fontWeight: 800, color: C.text, margin: "10px 0 6px", lineHeight: 1.1 }}>
              Kana: PM Challenges in Scaling <span style={{ color: C.salmon }}>Configurable AI Agents</span>
            </h1>
            <p style={{ fontFamily: f.b, fontSize: 14, color: C.textMuted, margin: "0 0 22px", maxWidth: 520, lineHeight: 1.6 }}>
              The founders built this strategy 3x before. This is about the operational complexity of executing it in marketing.
            </p>
            <div style={{ display: "flex", gap: 0, borderTop: `1px solid ${C.border}`, marginLeft: -32, marginRight: -32, paddingLeft: 32, paddingRight: 32 }}>
              {tabs.map((t) => (
                <button key={t.id} onClick={() => go(t.id)} style={{
                  fontFamily: f.b, fontSize: 13, fontWeight: tab === t.id ? 700 : 500,
                  color: tab === t.id ? C.text : C.textLight, background: "transparent", border: "none",
                  borderBottom: `2.5px solid ${tab === t.id ? C.salmonDeep : "transparent"}`,
                  padding: "12px 16px 14px", cursor: "pointer", transition: "all 0.15s",
                  display: "flex", alignItems: "center", gap: 6,
                }}>
                  <span style={{ fontFamily: f.m, fontSize: 10, color: tab === t.id ? C.salmonDeep : C.textLight }}>{t.n}</span>
                  {t.label}
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Content */}
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "32px 32px 80px" }}>
          {tab === "t1" && <Tab1 onNext={() => go("t2")} />}
          {tab === "t2" && <Tab2 onNext={() => go("t3")} />}
          {tab === "t3" && <Tab3 onNext={() => go("t4")} />}
          {tab === "t4" && <Tab4 />}
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", padding: "20px 32px 32px" }}>
          <div style={{ fontFamily: f.m, fontSize: 10, color: C.textLight, letterSpacing: "0.04em" }}>
            Built by Sidharth Sundaram · All frameworks are first drafts to be refined with real data · Happy to be wrong
          </div>
        </div>
      </div>
    </>
  );
}
