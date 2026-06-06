import { useState, useEffect, useRef } from "react";
import { LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";

const GOLD = "#D4A54A";
const GOLD_L = "#EDD9A3";
const GOLD_D = "#8B6914";
const GREEN = "#34D399";
const GREEN_BG = "rgba(52,211,153,0.1)";
const RED = "#F87171";
const RED_BG = "rgba(248,113,113,0.1)";
const BLUE = "#60A5FA";
const BLUE_BG = "rgba(96,165,250,0.1)";
const AMBER = "#FBBF24";
const AMBER_BG = "rgba(251,191,36,0.1)";
const CYAN = "#22D3EE";
const SURFACE = "#0E1219";
const SURFACE2 = "#141921";
const SURFACE3 = "#1A2030";
const SURFACE4 = "#212940";
const BORDER = "rgba(255,255,255,0.06)";
const TEXT = "#E8E6E1";
const TEXT_M = "#8891A5";
const TEXT_D = "#4D566A";

const sentimentData = [
  { d: "May 1", s: 58, m: 32 }, { d: "May 5", s: 61, m: 34 }, { d: "May 9", s: 59, m: 36 },
  { d: "May 13", s: 63, m: 38 }, { d: "May 17", s: 60, m: 41 }, { d: "May 21", s: 65, m: 43 },
  { d: "May 25", s: 67, m: 45 }, { d: "May 29", s: 66, m: 47 }, { d: "Jun 2", s: 70, m: 48 },
  { d: "Jun 6", s: 72, m: 51 },
];

const topicData = [
  { d: "Mon", roads: 1400, water: 800, youth: 1100, health: 600 },
  { d: "Tue", roads: 1300, water: 1200, youth: 1050, health: 700 },
  { d: "Wed", roads: 1500, water: 1600, youth: 1200, health: 650 },
  { d: "Thu", roads: 1600, water: 2100, youth: 1150, health: 850 },
  { d: "Fri", roads: 1550, water: 1900, youth: 1300, health: 800 },
  { d: "Sat", roads: 1700, water: 1400, youth: 1250, health: 900 },
  { d: "Sun", roads: 1650, water: 1100, youth: 1400, health: 750 },
];

const crisisData = [
  { t: "12am", pos: 320, neg: 120 }, { t: "2am", pos: 280, neg: 110 },
  { t: "4am", pos: 260, neg: 100 }, { t: "6am", pos: 250, neg: 780 },
  { t: "8am", pos: 280, neg: 720 }, { t: "10am", pos: 310, neg: 640 },
  { t: "12pm", pos: 340, neg: 560 }, { t: "2pm", pos: 360, neg: 510 },
  { t: "4pm", pos: 370, neg: 480 }, { t: "6pm", pos: 360, neg: 520 },
  { t: "8pm", pos: 350, neg: 500 }, { t: "10pm", pos: 345, neg: 490 },
];

const postPerf = [
  { title: "Road repair project update — Sector 4", plat: "IG", eng: "12.4K", sent: +81, delta: "+340%" },
  { title: "Visited flood-affected families in Andheri", plat: "FB", eng: "18.7K", sent: +88, delta: "+520%" },
  { title: "Youth skill development scheme results", plat: "X", eng: "4.2K", sent: +74, delta: "+180%" },
  { title: "Happy Republic Day message", plat: "IG", eng: "8.1K", sent: +42, delta: "+20%" },
  { title: "Budget discussion in Assembly", plat: "FB", eng: "3.6K", sent: +35, delta: "-10%" },
  { title: "Statement on hospital construction", plat: "X", eng: "6.9K", sent: -12, delta: "+290%" },
];

const radarData = [
  { trait: "Accessible", you: 81, avg: 52 }, { trait: "Hardworking", you: 74, avg: 48 },
  { trait: "Trustworthy", you: 61, avg: 45 }, { trait: "Visible", you: 78, avg: 40 },
  { trait: "Decisive", you: 55, avg: 50 }, { trait: "Honest", you: 63, avg: 42 },
];

const pieData = [
  { name: "Core supporters", value: 44, color: GREEN },
  { name: "Soft supporters", value: 28, color: GOLD },
  { name: "Undecided", value: 15, color: TEXT_M },
  { name: "Soft critics", value: 9, color: AMBER },
  { name: "Hard critics", value: 4, color: RED },
];

const dmCategories = [
  { cat: "Complaints", count: 47, color: RED, icon: "⚡" },
  { cat: "Support", count: 31, color: GREEN, icon: "💚" },
  { cat: "Media", count: 12, color: BLUE, icon: "📰" },
  { cat: "Volunteers", count: 8, color: GOLD, icon: "🤝" },
  { cat: "Events", count: 5, color: CYAN, icon: "📅" },
  { cat: "Urgent", count: 3, color: RED, icon: "🚨" },
];

const navItems = [
  { id: "command", label: "Command center", icon: "◉" },
  { id: "voice", label: "Public voice", icon: "◈" },
  { id: "trends", label: "Trends", icon: "◆" },
  { id: "identity", label: "Your identity", icon: "◇" },
  { id: "crisis", label: "Crisis & DMs", icon: "⬡" },
  { id: "brief", label: "AI brief", icon: "✦" },
];

function MetricCard({ label, value, delta, deltaDir, accent, sub, delay }) {
  return (
    <div style={{
      background: SURFACE2, borderRadius: 14, padding: "18px 16px", position: "relative",
      overflow: "hidden", border: `1px solid ${BORDER}`, flex: 1, minWidth: 0,
      animation: `fadeUp 0.5s ease ${delay}s both`,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
      <div style={{ fontSize: 11, color: TEXT_M, textTransform: "uppercase", letterSpacing: "0.7px", marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 30, fontWeight: 700, color: accent, fontFamily: "'Instrument Serif', serif", lineHeight: 1 }}>{value}</div>
      {delta && <div style={{ fontSize: 11, marginTop: 6, color: deltaDir === "up" ? GREEN : RED }}>{deltaDir === "up" ? "↑" : "↓"} {delta}</div>}
      {sub && <div style={{ fontSize: 10, color: TEXT_D, marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

function BarMeter({ label, pct, color, delay = 0 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, animation: `fadeUp 0.4s ease ${delay}s both` }}>
      <div style={{ fontSize: 12, color: TEXT, width: 120, flexShrink: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label}</div>
      <div style={{ flex: 1, height: 6, background: SURFACE4, borderRadius: 3, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 3, transition: "width 1s ease" }} />
      </div>
      <div style={{ fontSize: 11, color: TEXT_M, width: 32, textAlign: "right" }}>{pct}%</div>
    </div>
  );
}

function QuoteCard({ text, meta, sentiment, badges, delay = 0 }) {
  const col = sentiment === "pos" ? GREEN : sentiment === "neg" ? RED : GOLD;
  return (
    <div style={{
      background: SURFACE2, border: `1px solid ${BORDER}`, borderLeft: `3px solid ${col}`,
      borderRadius: "0 10px 10px 0", padding: "12px 16px", marginBottom: 10,
      animation: `fadeUp 0.4s ease ${delay}s both`,
    }}>
      <div style={{ fontSize: 13, color: "#CCC8C0", lineHeight: 1.65, fontStyle: "italic" }}>"{text}"</div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
        <span style={{ fontSize: 11, color: TEXT_D }}>{meta}</span>
        {badges && badges.map((b, i) => (
          <span key={i} style={{
            fontSize: 10, padding: "2px 8px", borderRadius: 10,
            background: b.type === "g" ? GREEN_BG : b.type === "r" ? RED_BG : b.type === "b" ? BLUE_BG : AMBER_BG,
            color: b.type === "g" ? GREEN : b.type === "r" ? RED : b.type === "b" ? BLUE : AMBER,
            border: `1px solid ${b.type === "g" ? "rgba(52,211,153,0.2)" : b.type === "r" ? "rgba(248,113,113,0.2)" : b.type === "b" ? "rgba(96,165,250,0.2)" : "rgba(251,191,36,0.2)"}`,
          }}>{b.label}</span>
        ))}
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return <div style={{ fontSize: 12, fontWeight: 600, color: TEXT_M, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 14, marginTop: 6 }}>{children}</div>;
}

function Card({ children, style = {} }) {
  return <div style={{ background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: 14, padding: 18, ...style }}>{children}</div>;
}

function ChartCard({ title, children, style = {} }) {
  return (
    <Card style={style}>
      <div style={{ fontSize: 12, fontWeight: 600, color: TEXT_M, textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 16 }}>{title}</div>
      {children}
    </Card>
  );
}

function TrendChip({ label, dir }) {
  const col = dir === "up" ? GREEN : dir === "down" ? RED : TEXT_M;
  const bg = dir === "up" ? GREEN_BG : dir === "down" ? RED_BG : "transparent";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4, padding: "5px 14px", borderRadius: 20,
      fontSize: 12, background: bg, color: col, border: `1px solid ${dir === "up" ? "rgba(52,211,153,0.2)" : dir === "down" ? "rgba(248,113,113,0.2)" : BORDER}`,
      cursor: "pointer", transition: "transform 0.15s",
    }}>
      {dir === "up" ? "↑" : dir === "down" ? "↓" : "–"} {label}
    </span>
  );
}

const tooltipStyle = { contentStyle: { background: SURFACE3, border: `1px solid ${BORDER}`, borderRadius: 10, fontSize: 12, color: TEXT }, itemStyle: { color: TEXT_M }, labelStyle: { color: GOLD_L, fontWeight: 600, marginBottom: 4 } };

function CommandView() {
  return (
    <>
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <MetricCard label="Sentiment score" value="+72" delta="+4 this week" deltaDir="up" accent={GREEN} sub="Scale: −100 to +100" delay={0.1} />
        <MetricCard label="Public approval" value="72%" delta="+2.3% vs last month" deltaDir="up" accent={GOLD} sub="Weighted composite" delay={0.15} />
        <MetricCard label="People talking" value="51.2K" delta="+14% this week" deltaDir="up" accent={BLUE} sub="All platforms combined" delay={0.2} />
        <MetricCard label="Follower growth" value="+3.8K" delta="This week" deltaDir="up" accent={CYAN} sub="Net new followers" delay={0.25} />
      </div>

      <Card style={{ marginBottom: 16, animation: "fadeUp 0.5s ease 0.3s both" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: TEXT }}>Positive vs negative audience</span>
          <span style={{ fontSize: 20, fontWeight: 700, color: GOLD, fontFamily: "'Instrument Serif', serif" }}>72% positive</span>
        </div>
        <div style={{ height: 12, background: SURFACE4, borderRadius: 6, overflow: "hidden", display: "flex" }}>
          <div style={{ width: "72%", height: "100%", background: `linear-gradient(90deg, ${GREEN}, #2dd4a0)`, borderRadius: "6px 0 0 6px" }} />
          <div style={{ width: "28%", height: "100%", background: `linear-gradient(90deg, ${RED}, #ef4444)`, borderRadius: "0 6px 6px 0" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 11, color: TEXT_M }}>
          <span>36.9K supportive voices</span><span>14.3K critical voices</span>
        </div>
      </Card>

      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        {[{ n: "Instagram", s: "+74", v: "18.4K mentions", c: "#E1306C" }, { n: "Facebook", s: "+71", v: "21.1K mentions", c: "#1877F2" }, { n: "X / Twitter", s: "+58", v: "8.7K mentions", c: TEXT_M }, { n: "News", s: "+63", v: "142 articles", c: BLUE }]
          .map((p, i) => (
            <Card key={i} style={{ flex: 1, textAlign: "center", animation: `fadeUp 0.4s ease ${0.35 + i * 0.05}s both` }}>
              <div style={{ fontSize: 11, color: TEXT_M, marginBottom: 4 }}>{p.n}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: p.c, fontFamily: "'Instrument Serif', serif" }}>{p.s}</div>
              <div style={{ fontSize: 10, color: TEXT_D, marginTop: 2 }}>{p.v}</div>
            </Card>
          ))}
      </div>

      <ChartCard title="Sentiment trend — last 30 days" style={{ marginBottom: 16, animation: "fadeUp 0.5s ease 0.5s both" }}>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={sentimentData}>
            <defs>
              <linearGradient id="gG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={GREEN} stopOpacity={0.2} /><stop offset="100%" stopColor={GREEN} stopOpacity={0} /></linearGradient>
              <linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={GOLD} stopOpacity={0.15} /><stop offset="100%" stopColor={GOLD} stopOpacity={0} /></linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="d" tick={{ fontSize: 10, fill: TEXT_D }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: TEXT_D }} axisLine={false} tickLine={false} domain={[50, 80]} />
            <Tooltip {...tooltipStyle} />
            <Area type="monotone" dataKey="s" stroke={GREEN} fill="url(#gG)" strokeWidth={2} name="Sentiment" dot={{ r: 3, fill: GREEN }} />
            <Area type="monotone" dataKey="m" stroke={GOLD} fill="url(#gB)" strokeWidth={1.5} strokeDasharray="4 3" name="Mentions (K)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", gap: 16, marginTop: 4, fontSize: 11, color: TEXT_M }}>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 10, height: 3, background: GREEN, borderRadius: 2, display: "inline-block" }} /> Sentiment score</span>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 10, height: 3, background: GOLD, borderRadius: 2, display: "inline-block", borderBottom: "1px dashed " + GOLD }} /> Mention volume (K)</span>
        </div>
      </ChartCard>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Card style={{ borderTop: `2px solid ${GREEN}`, animation: "fadeUp 0.5s ease 0.55s both" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: GREEN, textTransform: "uppercase", letterSpacing: "0.7px", marginBottom: 12 }}>▲ Top praises today</div>
          {[{ t: "Road infrastructure", q: "Finally fixing our roads. Real work, visible change." },
            { t: "Youth skill scheme", q: "My son got a job through the programme. Thank you." },
            { t: "Personal accessibility", q: "He actually reads DMs. Rare for a politician." }]
            .map((item, i) => (
              <div key={i} style={{ padding: "8px 0", borderBottom: i < 2 ? `1px solid ${BORDER}` : "none", fontSize: 12, color: "#C8C4BC", lineHeight: 1.55 }}>
                <div style={{ fontSize: 10, color: TEXT_M, marginBottom: 2, fontWeight: 600 }}>{item.t}</div>
                {item.q}
              </div>
            ))}
        </Card>
        <Card style={{ borderTop: `2px solid ${RED}`, animation: "fadeUp 0.5s ease 0.6s both" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: RED, textTransform: "uppercase", letterSpacing: "0.7px", marginBottom: 12 }}>▼ Top complaints today</div>
          {[{ t: "Water shortage — Area 7", q: "11 days without water. How many more months?" },
            { t: "Hospital delay", q: "Promised in 2023. Still nothing in 2026." },
            { t: "Power cuts — Ward 12", q: "Load shedding every night. Is this governance?" }]
            .map((item, i) => (
              <div key={i} style={{ padding: "8px 0", borderBottom: i < 2 ? `1px solid ${BORDER}` : "none", fontSize: 12, color: "#C8C4BC", lineHeight: 1.55 }}>
                <div style={{ fontSize: 10, color: TEXT_M, marginBottom: 2, fontWeight: 600 }}>{item.t}</div>
                {item.q}
              </div>
            ))}
        </Card>
      </div>
    </>
  );
}

function VoiceView() {
  const [tab, setTab] = useState("love");
  return (
    <>
      <div style={{ display: "flex", gap: 6, marginBottom: 18 }}>
        {[["love", "What they love about you", GREEN], ["hate", "What they criticise about you", RED]].map(([id, label, col]) => (
          <button key={id} onClick={() => setTab(id)} style={{
            padding: "7px 18px", borderRadius: 20, border: `1px solid ${tab === id ? col : BORDER}`,
            background: tab === id ? (id === "love" ? GREEN_BG : RED_BG) : "transparent",
            color: tab === id ? col : TEXT_M, fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: 500, transition: "all 0.2s",
          }}>{label}</button>
        ))}
      </div>

      {tab === "love" ? (
        <>
          <SectionTitle>Topics people praise you for (by volume)</SectionTitle>
          <Card style={{ marginBottom: 16 }}>
            {[["Infrastructure work", 88], ["Youth employment", 74], ["Personal accessibility", 68], ["Community presence", 61], ["Honest communication", 54]]
              .map(([l, p], i) => <BarMeter key={i} label={l} pct={p} color={GREEN} delay={i * 0.05} />)}
          </Card>
          <SectionTitle>What real people are writing</SectionTitle>
          <QuoteCard text="The road in sector 4 finally has a repair crew. I've been posting about this for 2 years. Thank you for listening." meta="Instagram · 2.1K likes · Mumbai North" badges={[{ label: "Infrastructure", type: "g" }, { label: "Supporter", type: "g" }]} delay={0.1} />
          <QuoteCard text="Say what you want, this man actually shows up. Visited our colony during floods when no one else came." meta="Facebook · 4.7K shares · Andheri West" badges={[{ label: "Presence", type: "g" }, { label: "Influencer", type: "b" }]} delay={0.2} />
          <QuoteCard text="My daughter got selected in the skill development scheme. Life changing. This is what politics should look like." meta="X · 890 RT · Pune" badges={[{ label: "Youth scheme", type: "g" }, { label: "Potential voter", type: "a" }]} delay={0.3} />
          <QuoteCard text="He's the only one in our area who responds within a week. Other leaders? Forget it." meta="Facebook · 1.8K reactions · Borivali" badges={[{ label: "Accessibility", type: "g" }, { label: "Core supporter", type: "g" }]} delay={0.4} />
        </>
      ) : (
        <>
          <SectionTitle>Top complaints being raised (by volume)</SectionTitle>
          <Card style={{ marginBottom: 16 }}>
            {[["Water shortage — Area 7", 82], ["Hospital not built", 71], ["Power cuts — Ward 12", 65], ["Broken promises", 48], ["Corruption rumours", 29]]
              .map(([l, p], i) => <BarMeter key={i} label={l} pct={p} color={i < 3 ? RED : AMBER} delay={i * 0.05} />)}
          </Card>
          <SectionTitle>What critics are actually saying</SectionTitle>
          <QuoteCard text="Area 7 has had no water for 11 days. I have written to your office 4 times. What exactly are you doing?" meta="Facebook · 6.8K reactions · Area 7" sentiment="neg" badges={[{ label: "Water crisis", type: "r" }, { label: "Urgent", type: "r" }]} delay={0.1} />
          <QuoteCard text="The hospital was announced in your 2023 manifesto. It's 2026. Still an empty plot of land. Stop making promises you can't keep." meta="X · 2.1K RT · Santacruz" sentiment="neg" badges={[{ label: "Healthcare", type: "r" }, { label: "Persistent critic", type: "r" }]} delay={0.2} />
          <QuoteCard text="Load shedding from 8pm to midnight every day in Ward 12. Is this your vision of development?" meta="Instagram · 3.2K likes · Ward 12" sentiment="neg" badges={[{ label: "Power cuts", type: "a" }, { label: "New complaint", type: "r" }]} delay={0.3} />
          <QuoteCard text="Bhaiya log bhi bol rahe hain — paani nahi aata, hospital nahi bana, aur ye phir bhi selfie le rahe hain." meta="Facebook · 2.4K reactions · Dahisar" sentiment="neg" badges={[{ label: "Perception gap", type: "r" }, { label: "Viral", type: "a" }]} delay={0.4} />
        </>
      )}
    </>
  );
}

function TrendsView() {
  return (
    <>
      <SectionTitle>Trending right now — about you</SectionTitle>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        <TrendChip label="#WaterCrisisArea7" dir="up" />
        <TrendChip label="#RoadRepair2026" dir="up" />
        <TrendChip label="Youth Skill Programme" dir="up" />
        <TrendChip label="#ResignNow" dir="down" />
        <TrendChip label="Hospital Promise" dir={null} />
        <TrendChip label="Community Visit Floods" dir="up" />
        <TrendChip label="Power Cuts Ward12" dir="down" />
        <TrendChip label="Election 2027 Polls" dir={null} />
      </div>

      <ChartCard title="Topic volume — last 7 days" style={{ marginBottom: 16 }}>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={topicData} barGap={2}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="d" tick={{ fontSize: 10, fill: TEXT_D }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: TEXT_D }} axisLine={false} tickLine={false} />
            <Tooltip {...tooltipStyle} />
            <Bar dataKey="roads" name="Roads & infra" fill={GREEN} radius={[3, 3, 0, 0]} />
            <Bar dataKey="water" name="Water crisis" fill={RED} radius={[3, 3, 0, 0]} />
            <Bar dataKey="youth" name="Youth scheme" fill={BLUE} radius={[3, 3, 0, 0]} />
            <Bar dataKey="health" name="Healthcare" fill={AMBER} radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", gap: 14, marginTop: 6, fontSize: 11, color: TEXT_M, flexWrap: "wrap" }}>
          {[["Roads & infra", GREEN], ["Water crisis", RED], ["Youth scheme", BLUE], ["Healthcare", AMBER]].map(([l, c]) => (
            <span key={l} style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 8, height: 8, background: c, borderRadius: 2, display: "inline-block" }} />{l}</span>
          ))}
        </div>
      </ChartCard>

      <SectionTitle>Misinformation being spread about you</SectionTitle>
      <Card style={{ borderLeft: `3px solid ${AMBER}`, borderRadius: "0 14px 14px 0", marginBottom: 12, padding: 16 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <span style={{ fontSize: 18 }}>⚠</span>
          <div>
            <div style={{ fontSize: 13, color: TEXT, lineHeight: 1.6, fontWeight: 500 }}>"He diverted hospital funds to personal account"</div>
            <div style={{ fontSize: 12, color: TEXT_M, marginTop: 4, lineHeight: 1.6 }}>Circulating in 23 posts. Originated from 1 anonymous account. Flagged as <span style={{ color: RED, fontWeight: 600 }}>UNVERIFIED</span>. Recommend issuing a factual clarification.</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
              <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: AMBER_BG, color: AMBER }}>Misinformation</span>
              <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: RED_BG, color: RED }}>Action needed</span>
              <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: BLUE_BG, color: BLUE }}>Facebook + WhatsApp</span>
            </div>
          </div>
        </div>
      </Card>
      <Card style={{ borderLeft: `3px solid ${TEXT_D}`, borderRadius: "0 14px 14px 0", marginBottom: 16, padding: 16 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <span style={{ fontSize: 18 }}>ℹ</span>
          <div>
            <div style={{ fontSize: 13, color: TEXT, lineHeight: 1.6, fontWeight: 500 }}>"He never attended Parliament sessions"</div>
            <div style={{ fontSize: 12, color: TEXT_M, marginTop: 4, lineHeight: 1.6 }}>Partially false. Your attendance: 87% (above national average of 76%). Spreading in 9 posts on X.</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: AMBER_BG, color: AMBER }}>Partially false</span>
              <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, background: GREEN_BG, color: GREEN }}>Low risk</span>
            </div>
          </div>
        </div>
      </Card>

      <SectionTitle>Your post performance — what worked</SectionTitle>
      <Card>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead><tr style={{ borderBottom: `1px solid ${BORDER}` }}>
              {["Post", "Platform", "Engagement", "Sentiment", "vs Avg"].map(h => (
                <th key={h} style={{ padding: "6px 8px", textAlign: "left", color: TEXT_D, fontWeight: 500, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {postPerf.map((r, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${BORDER}` }}>
                  <td style={{ padding: "10px 8px", color: TEXT, maxWidth: 250, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.title}</td>
                  <td style={{ padding: "10px 8px", color: TEXT_M }}>{r.plat}</td>
                  <td style={{ padding: "10px 8px", color: GOLD }}>{r.eng}</td>
                  <td style={{ padding: "10px 8px", color: r.sent > 0 ? GREEN : RED, fontWeight: 600 }}>{r.sent > 0 ? "+" : ""}{r.sent}</td>
                  <td style={{ padding: "10px 8px", color: r.delta.startsWith("+") ? GREEN : RED }}>{r.delta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

function IdentityView() {
  return (
    <>
      <SectionTitle>How the public perceives you</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
        <ChartCard title="Your public personality" style={{ display: "flex", flexDirection: "column" }}>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData} outerRadius={75}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="trait" tick={{ fontSize: 11, fill: TEXT_M }} />
              <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
              <Radar name="You" dataKey="you" stroke={GOLD} fill={GOLD} fillOpacity={0.15} strokeWidth={2} />
              <Radar name="Avg politician" dataKey="avg" stroke={TEXT_D} fill={TEXT_D} fillOpacity={0.05} strokeWidth={1} strokeDasharray="4 3" />
              <Tooltip {...tooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", fontSize: 11, color: TEXT_M, marginTop: 4 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 10, height: 3, background: GOLD, display: "inline-block", borderRadius: 2 }} />You</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 10, height: 3, background: TEXT_D, display: "inline-block", borderRadius: 2, borderBottom: `1px dashed ${TEXT_D}` }} />Average politician</span>
          </div>
        </ChartCard>

        <ChartCard title="Audience breakdown">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} stroke="transparent" />)}
              </Pie>
              <Tooltip {...tooltipStyle} formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 4 }}>
            {pieData.map((d, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: TEXT_M }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                <span style={{ flex: 1 }}>{d.name}</span>
                <span style={{ fontWeight: 600, color: d.color }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Card>
          <div style={{ fontSize: 11, color: TEXT_M, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12, fontWeight: 600 }}>Work people credit you for</div>
          {[["Roads & infrastructure", 88, BLUE], ["Youth employment", 72, BLUE], ["Flood relief response", 66, BLUE], ["Education access", 44, BLUE], ["Healthcare delivery", 21, RED]]
            .map(([l, p, c], i) => <BarMeter key={i} label={l} pct={p} color={c} delay={i * 0.05} />)}
        </Card>
        <Card>
          <div style={{ fontSize: 11, color: TEXT_M, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12, fontWeight: 600 }}>Geographic support strength</div>
          {[["Mumbai North", 84, GOLD], ["Andheri", 76, GOLD], ["Borivali", 68, GOLD], ["Malad", 54, AMBER], ["Area 7", 31, RED]]
            .map(([l, p, c], i) => <BarMeter key={i} label={l} pct={p} color={c} delay={i * 0.05} />)}
        </Card>
      </div>
    </>
  );
}

function CrisisView() {
  return (
    <>
      <div style={{
        background: RED_BG, border: `1px solid rgba(248,113,113,0.2)`, borderRadius: 14,
        padding: "14px 18px", marginBottom: 16, display: "flex", alignItems: "center", gap: 14,
        animation: "fadeUp 0.4s ease 0.1s both",
      }}>
        <span style={{ fontSize: 24, flexShrink: 0 }}>⚠</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: RED }}>Active alert — Water crisis (Area 7)</div>
          <div style={{ fontSize: 12, color: "#C8C4BC", marginTop: 3 }}>Negative mentions up 340% in 6 hours. 6,800 unique users. Trending on Facebook + Instagram.</div>
        </div>
        <div style={{ padding: "5px 14px", background: RED, color: "#fff", borderRadius: 8, fontSize: 12, fontWeight: 700, flexShrink: 0 }}>LEVEL 2</div>
      </div>

      <ChartCard title="Sentiment spike — last 12 hours" style={{ marginBottom: 16 }}>
        <ResponsiveContainer width="100%" height={170}>
          <AreaChart data={crisisData}>
            <defs>
              <linearGradient id="gRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={RED} stopOpacity={0.2} /><stop offset="100%" stopColor={RED} stopOpacity={0} /></linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="t" tick={{ fontSize: 10, fill: TEXT_D }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: TEXT_D }} axisLine={false} tickLine={false} />
            <Tooltip {...tooltipStyle} />
            <Area type="monotone" dataKey="pos" stroke={GREEN} fill="url(#gG)" strokeWidth={1.5} name="Positive" dot={false} />
            <Area type="monotone" dataKey="neg" stroke={RED} fill="url(#gRed)" strokeWidth={2} name="Negative" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <SectionTitle>DMs received today</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 16 }}>
        {dmCategories.map((d, i) => (
          <Card key={i} style={{ textAlign: "center", animation: `fadeUp 0.4s ease ${0.1 + i * 0.05}s both` }}>
            <div style={{ fontSize: 18, marginBottom: 4 }}>{d.icon}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: d.color, fontFamily: "'Instrument Serif', serif" }}>{d.count}</div>
            <div style={{ fontSize: 11, color: TEXT_M }}>{d.cat}</div>
          </Card>
        ))}
      </div>

      <SectionTitle>Flagged — needs your attention</SectionTitle>
      <QuoteCard text="My mother needs urgent medical help and the government hospital is turning people away. I have nowhere to go. Please help." meta="Facebook DM · Received 2h ago" sentiment="neg" badges={[{ label: "Urgent", type: "r" }, { label: "Awaiting reply", type: "a" }]} delay={0.1} />
      <QuoteCard text="This is Ritu Sharma from NDTV. We are running a story on the Area 7 water issue tonight. Would you like to comment?" meta="Instagram DM · 45 min ago" sentiment="neg" badges={[{ label: "Media request", type: "b" }, { label: "Deadline tonight", type: "r" }]} delay={0.2} />
      <QuoteCard text="Sir, I run an NGO in Malad. We have 200 volunteers ready to help with water distribution if you provide tankers." meta="X DM · 3h ago" sentiment="pos" badges={[{ label: "Volunteer offer", type: "g" }, { label: "Actionable", type: "b" }]} delay={0.3} />
    </>
  );
}

function BriefView() {
  const sections = [
    {
      title: "What people love about you", color: GREEN, items: [
        "Your personal response during the Andheri floods is the single most shared story about you this month — 4,700 shares and rising. This is your strongest brand moment right now.",
        "The Sector 4 road repair is generating strong organic praise. People are tagging friends and saying they 'finally see change.' This is rare — infrastructure rarely goes viral. Amplify it.",
        "The youth skill scheme has a vocal support base. Beneficiaries are sharing personal stories that are converting undecided followers to supporters. Three accounts with 50K+ followers shared organically.",
      ],
    },
    {
      title: "What people dislike about you", color: RED, items: [
        "Area 7 water shortage is now your single biggest reputation risk. Trending 3 consecutive days. Your silence is being read as indifference — every hour you don't respond, the narrative hardens.",
        "The unbuilt hospital is derailing your positive messaging. People bring it up under every unrelated post you make. It has become a reflexive counter-argument against any claim you make.",
        "Load shedding complaints in Ward 12 are new and accelerating — up 180% this week. Still small enough to address before it becomes another Area 7.",
      ],
    },
    {
      title: "What voters want from you", color: AMBER, items: [
        "3,200 people have specifically asked about the hospital timeline this week. A clear update — even if the answer is 'delayed' — would reduce complaints by an estimated 40% based on past patterns.",
        "Area 7 residents want a visible response: a personal visit, a live video, a named person they can call. Not a press release. Not a tweet. Physical presence.",
        "Voters aged 22–30 are asking about job creation beyond the current scheme. The scheme is popular but feels limited — they want scale.",
      ],
    },
    {
      title: "Recommended actions for today", color: BLUE, items: [
        "Post a video update on the Area 7 water situation. Announce a date or action — even a temporary tanker deployment. Assign a staffer to respond to DMs on this topic for the next 48 hours.",
        "Reply to the NDTV media request before 5pm — the story runs tonight with or without you. Your comment controls the narrative. Without it, they use critic quotes.",
        "Issue a one-line hospital status update. Based on historical data, even a brief update cuts complaint volume by 30–40% for 2 weeks.",
        "Amplify the flood response story with a personal behind-the-scenes post. Your approval numbers spike +3 to +5 points every time you demonstrate physical on-ground presence.",
      ],
    },
  ];

  return (
    <Card style={{ background: "linear-gradient(180deg, #161D2C 0%, #111520 100%)", border: `1px solid ${BORDER}`, borderRadius: 18, padding: 24 }}>
      <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 20, color: GOLD_L, marginBottom: 6 }}>Your AI morning brief</div>
      <div style={{ fontSize: 12, color: TEXT_D, marginBottom: 24 }}>Saturday, June 6, 2026 · Generated from 51,200 data points across 3 platforms</div>

      {sections.map((sec, si) => (
        <div key={si} style={{ marginBottom: si < sections.length - 1 ? 24 : 0, animation: `fadeUp 0.5s ease ${0.1 + si * 0.1}s both` }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: sec.color, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 16, height: 2, background: sec.color, display: "inline-block", borderRadius: 1 }} />
            {sec.title}
          </div>
          {sec.items.map((item, ii) => (
            <div key={ii} style={{
              display: "flex", gap: 10, padding: "10px 0",
              borderBottom: ii < sec.items.length - 1 ? `1px solid ${BORDER}` : "none",
              fontSize: 13, color: "#C8C4BC", lineHeight: 1.65,
            }}>
              <span style={{ color: TEXT_D, flexShrink: 0, marginTop: 1 }}>→</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      ))}
    </Card>
  );
}

export default function PoliticalDashboard() {
  const [activeTab, setActiveTab] = useState("command");
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 60000); return () => clearInterval(t); }, []);

  const views = { command: CommandView, voice: VoiceView, trends: TrendsView, identity: IdentityView, crisis: CrisisView, brief: BriefView };
  const ActiveView = views[activeTab];

  return (
    <div style={{
      display: "flex", minHeight: "100vh", background: SURFACE, color: TEXT,
      fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse2 { 0%,100% { opacity:1; box-shadow: 0 0 0 0 rgba(52,211,153,0.5); } 50% { opacity:.7; box-shadow: 0 0 0 6px rgba(52,211,153,0); } }
        * { box-sizing: border-box; scrollbar-width: thin; scrollbar-color: ${SURFACE4} transparent; }
        *::-webkit-scrollbar { width: 5px; } *::-webkit-scrollbar-track { background: transparent; } *::-webkit-scrollbar-thumb { background: ${SURFACE4}; border-radius: 10px; }
      `}</style>

      {/* Sidebar */}
      <div style={{
        width: 220, background: SURFACE2, borderRight: `1px solid ${BORDER}`,
        display: "flex", flexDirection: "column", flexShrink: 0, position: "sticky", top: 0, height: "100vh",
      }}>
        <div style={{ padding: "20px 18px 16px", borderBottom: `1px solid ${BORDER}` }}>
          <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 17, color: GOLD_L, lineHeight: 1.2 }}>Political</div>
          <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 17, color: GOLD_L, lineHeight: 1.2 }}>Intelligence</div>
          <div style={{ fontSize: 10, color: TEXT_D, marginTop: 6, letterSpacing: "2px", textTransform: "uppercase" }}>Dashboard</div>
        </div>

        <div style={{ padding: "16px 12px", borderBottom: `1px solid ${BORDER}` }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
            background: SURFACE3, borderRadius: 10,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              background: `linear-gradient(135deg, ${GOLD_D}, ${GOLD})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 14, fontWeight: 700, color: "#0E1219",
            }}>RK</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: TEXT }}>Rajesh Kumar</div>
              <div style={{ fontSize: 10, color: TEXT_D }}>MP · Mumbai North</div>
            </div>
          </div>
        </div>

        <nav style={{ flex: 1, padding: "12px 10px" }}>
          {navItems.map((item) => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} style={{
              display: "flex", alignItems: "center", gap: 10, width: "100%",
              padding: "10px 12px", border: "none", borderRadius: 8,
              background: activeTab === item.id ? SURFACE4 : "transparent",
              color: activeTab === item.id ? GOLD_L : TEXT_M,
              fontSize: 13, cursor: "pointer", fontFamily: "inherit", textAlign: "left",
              transition: "all 0.15s", marginBottom: 2, fontWeight: activeTab === item.id ? 600 : 400,
              position: "relative",
            }}>
              {activeTab === item.id && <div style={{ position: "absolute", left: 0, top: "20%", bottom: "20%", width: 3, background: GOLD, borderRadius: 2 }} />}
              <span style={{ fontSize: 14, opacity: activeTab === item.id ? 1 : 0.5 }}>{item.icon}</span>
              {item.label}
              {item.id === "crisis" && <span style={{ marginLeft: "auto", width: 7, height: 7, background: RED, borderRadius: "50%", animation: "pulse2 1.8s ease-in-out infinite" }} />}
            </button>
          ))}
        </nav>

        <div style={{ padding: "14px 18px", borderTop: `1px solid ${BORDER}`, fontSize: 10, color: TEXT_D }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
            <span style={{ width: 6, height: 6, background: GREEN, borderRadius: "50%", animation: "pulse2 1.8s ease infinite" }} />
            <span style={{ color: GREEN, fontSize: 11 }}>Live monitoring</span>
          </div>
          Updated {time.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Header */}
        <div style={{
          position: "sticky", top: 0, zIndex: 10,
          padding: "14px 28px", borderBottom: `1px solid ${BORDER}`,
          background: "rgba(14,18,25,0.85)", backdropFilter: "blur(12px)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 600, margin: 0, color: TEXT }}>
              {navItems.find(n => n.id === activeTab)?.label}
            </h1>
            <p style={{ fontSize: 11, color: TEXT_D, margin: "3px 0 0" }}>
              All platforms · {time.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {["Today", "7 days", "30 days", "90 days"].map((r, i) => (
              <button key={r} style={{
                padding: "5px 12px", borderRadius: 6, border: `1px solid ${i === 2 ? GOLD_D : BORDER}`,
                background: i === 2 ? "rgba(212,165,74,0.08)" : "transparent",
                color: i === 2 ? GOLD : TEXT_M, fontSize: 11, cursor: "pointer", fontFamily: "inherit",
              }}>{r}</button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "20px 28px 40px", maxWidth: 900 }} key={activeTab}>
          <ActiveView />
        </div>
      </div>
    </div>
  );
}
