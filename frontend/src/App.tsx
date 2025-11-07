import React, { useMemo, useState } from "react";
import { AlertTriangle, Bot, Globe2, Link2, Network, ShieldCheck, Zap } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, Area, AreaChart
} from "recharts";

type TabKey = 'home' | 'features' | 'dashboard' | 'reports' | 'contact';

const trendData = [
  { date: "Oct 10", propaganda: 9, bots: 3, velocity: 1.2 },
  { date: "Oct 15", propaganda: 12, bots: 4, velocity: 1.8 },
  { date: "Oct 20", propaganda: 18, bots: 6, velocity: 2.4 },
  { date: "Oct 25", propaganda: 25, bots: 9, velocity: 3.3 },
  { date: "Oct 30", propaganda: 22, bots: 8, velocity: 2.9 },
  { date: "Nov 04", propaganda: 31, bots: 12, velocity: 4.1 },
];

const campaigns = [
  { id: "C-1097", topic: "Fuel Price Rumors", lang: ["hi","mr"], posts: 432, bots: 0.37, mttdHours: 5.6, risk: 0.82 },
  { id: "C-1125", topic: "Election Boycott Hashtag", lang: ["bn","en"], posts: 689, bots: 0.44, mttdHours: 3.1, risk: 0.91 },
  { id: "C-1142", topic: "Celebrity Health Hoax", lang: ["en","hi"], posts: 201, bots: 0.22, mttdHours: 11.4, risk: 0.63 },
];

const alerts = [
  { id: 1, type: "High", title: "Coordinated hashtag spike detected", time: "2m ago" },
  { id: 2, type: "Medium", title: "Duplicate meme cluster (28 imgs)", time: "12m ago" },
  { id: 3, type: "High", title: "Bot-like retweet ring (17 accts)", time: "29m ago" },
];

const influencers = [
  { handle: "@trendwatcher", score: 0.91, community: "News/Politics" },
  { handle: "@fastfacts", score: 0.84, community: "General" },
  { handle: "@memelord", score: 0.77, community: "Humor/Memes" },
];

function RiskPill({ value }: { value: number }) {
  const color = value > 0.85 ? "bg-red-600" : value > 0.7 ? "bg-orange-500" : value > 0.5 ? "bg-yellow-500" : "bg-green-600";
  const label = value > 0.85 ? "Severe" : value > 0.7 ? "High" : value > 0.5 ? "Elevated" : "Low";
  return (
    <span className={`text-xs px-2 py-1 rounded-full text-white ${color}`}>{label} {(value*100).toFixed(0)}%</span>
  );
}

function Stat({ icon: Icon, label, value, sub }: any) {
  return (
    <div className="p-5 bg-white/70 dark:bg-zinc-900/70 rounded-2xl shadow-sm border border-zinc-200/40 dark:border-zinc-800">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800"><Icon className="w-5 h-5"/></div>
        <div>
          <div className="text-sm text-zinc-500">{label}</div>
          <div className="text-2xl font-semibold tracking-tight">{value}</div>
          {sub && <div className="text-xs text-zinc-500 mt-1">{sub}</div>}
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h3 className="text-xl md:text-2xl font-semibold tracking-tight">{title}</h3>
      {subtitle && <p className="text-sm text-zinc-500 mt-1">{subtitle}</p>}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [inputUrl, setInputUrl] = useState("");
  const [analyzeMsg, setAnalyzeMsg] = useState<string | null>(null);

  const velocitySeries = useMemo(() => trendData.map(d => ({ date: d.date, velocity: d.velocity })), []);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) {
      setAnalyzeMsg("Please paste a social post URL to analyze.");
      return;
    }
    setAnalyzeMsg("Queued for analysis: you'll get an alert if it links to any coordinated cluster.");
    setInputUrl("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-950 dark:to-black text-zinc-900 dark:text-zinc-100">
      <header className="sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/70 dark:bg-zinc-950/60 border-b border-zinc-200/40 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5"/>
            <span className="font-semibold tracking-tight">SatyaNetra</span>
            <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800">MVP</span>
          </div>
          <nav className="flex items-center gap-2 text-sm">
            {[{k:'home',label:'Home'},{k:'features',label:'Features'},{k:'dashboard',label:'Dashboard'},{k:'reports',label:'Reports'},{k:'contact',label:'Contact'}].map(t => (
              <button key={t.k} onClick={() => setActiveTab(t.k as TabKey)} className={`px-3 py-1.5 rounded-xl border transition ${activeTab===t.k? 'border-zinc-900 dark:border-zinc-300' : 'border-transparent hover:border-zinc-300 dark:hover:border-zinc-700'}`}>{t.label}</button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 md:py-12">
        {activeTab === 'home' && (
          <section>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
                  The Eye of Truth for<br/>Multilingual, Multimodal Threats
                </h1>
                <p className="mt-4 text-zinc-600 dark:text-zinc-400 max-w-[60ch]">
                  Detect propaganda in text & memes, map bot networks, and get early warnings—all tailored for the Indic information ecosystem.
                </p>
                <div className="mt-6 flex gap-3">
                  <a href="#" onClick={() => setActiveTab('dashboard')} className="px-4 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black">Open Demo Dashboard</a>
                  <a href="#" onClick={() => setActiveTab('features')} className="px-4 py-2 rounded-xl border">See Features</a>
                </div>
                <div className="mt-8 grid grid-cols-3 gap-4">
                  <Stat icon={Globe2} label="Languages" value="10+" sub="Indic-first"/>
                  <Stat icon={Network} label="Communities" value="24" sub="Auto-detected"/>
                  <Stat icon={Zap} label="MTTD" value="3.1h" sub="Mean time to detect"/>
                </div>
              </div>
              <div className="p-4 md:p-6 rounded-2xl bg-white/70 dark:bg-zinc-900/70 border border-zinc-200/40 dark:border-zinc-800 shadow-sm">
                <SectionHeader title="Signal Overview" subtitle="Trending propaganda signals & bot activity"/>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData}>
                      <defs>
                        <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="currentColor" stopOpacity={0.25} />
                          <stop offset="100%" stopColor="currentColor" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date"/>
                      <YAxis/>
                      <Tooltip/>
                      <Area type="monotone" dataKey="propaganda" stroke="currentColor" fillOpacity={1} fill="url(#g1)"/>
                      <Line type="monotone" dataKey="bots" stroke="currentColor" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'features' && (
          <section>
            <SectionHeader title="Built for India. Ready for the world." subtitle="Multilingual analysis · Meme & OCR pipeline · CIB/Network maps · Explainability & reports"/>
            <div className="grid md:grid-cols-3 gap-5">
              <div className="p-5 rounded-2xl border bg-white/70 dark:bg-zinc-900/70">
                <div className="flex items-center gap-2 mb-3"><Globe2 className="w-5 h-5"/><h4 className="font-semibold">Multilingual NLP</h4></div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Indic-first text pipelines to detect propaganda techniques across Hindi, Marathi, Bengali & more.</p>
              </div>
              <div className="p-5 rounded-2xl border bg-white/70 dark:bg-zinc-900/70">
                <div className="flex items-center gap-2 mb-3"><AlertTriangle className="w-5 h-5"/><h4 className="font-semibold">Meme & OCR Analysis</h4></div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Fuse visual + text signals to catch harmful memes and near-duplicates across clusters.</p>
              </div>
              <div className="p-5 rounded-2xl border bg-white/70 dark:bg-zinc-900/70">
                <div className="flex items-center gap-2 mb-3"><Network className="w-5 h-5"/><h4 className="font-semibold">CIB Detection</h4></div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">Uncover synchronized posting, bot rings, and influence graphs powered by graph analytics.</p>
              </div>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl border bg-white/70 dark:bg-zinc-900/70">
                <h4 className="font-semibold mb-3">Key Influencers</h4>
                <ul className="space-y-2">
                  {influencers.map((i)=> (
                    <li key={i.handle} className="flex items-center justify-between text-sm">
                      <span>{i.handle} <span className="text-zinc-500">· {i.community}</span></span>
                      <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800">Score {(i.score*100).toFixed(0)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-5 rounded-2xl border bg-white/70 dark:bg-zinc-900/70">
                <h4 className="font-semibold mb-3">Alerts</h4>
                <ul className="space-y-2">
                  {alerts.map(a => (
                    <li key={a.id} className="text-sm flex items-center justify-between">
                      <span className="flex items-center gap-2"><AlertTriangle className="w-4 h-4"/> {a.title}</span>
                      <span className="text-xs text-zinc-500">{a.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'dashboard' && (
          <section>
            <SectionHeader title="Operational Dashboard" subtitle="Live signals, campaign table, and quick analysis entry"/>
            <div className="grid lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 space-y-5">
                <div className="p-5 rounded-2xl border bg-white/70 dark:bg-zinc-900/70">
                  <h4 className="font-semibold mb-3">Campaign Risk Over Time</h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={trendData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date"/>
                        <YAxis/>
                        <Tooltip/>
                        <Legend/>
                        <Line type="monotone" dataKey="propaganda" stroke="currentColor" />
                        <Line type="monotone" dataKey="bots" stroke="currentColor" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="p-5 rounded-2xl border bg-white/70 dark:bg-zinc-900/70 overflow-x-auto">
                  <h4 className="font-semibold mb-3">Active Campaigns</h4>
                  <table className="min-w-full text-sm">
                    <thead className="text-left text-zinc-500">
                      <tr>
                        <th className="py-2 pr-4">ID</th>
                        <th className="py-2 pr-4">Topic</th>
                        <th className="py-2 pr-4">Lang</th>
                        <th className="py-2 pr-4">Posts</th>
                        <th className="py-2 pr-4">Bot Ratio</th>
                        <th className="py-2 pr-4">MTTD</th>
                        <th className="py-2 pr-4">Risk</th>
                      </tr>
                    </thead>
                    <tbody>
                      {campaigns.map(c => (
                        <tr key={c.id} className="border-t border-zinc-200/40 dark:border-zinc-800">
                          <td className="py-2 pr-4 font-medium">{c.id}</td>
                          <td className="py-2 pr-4">{c.topic}</td>
                          <td className="py-2 pr-4">{c.lang.join(', ')}</td>
                          <td className="py-2 pr-4">{c.posts}</td>
                          <td className="py-2 pr-4">{(c.bots*100).toFixed(0)}%</td>
                          <td className="py-2 pr-4">{c.mttdHours}h</td>
                          <td className="py-2 pr-4"><RiskPill value={c.risk}/></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-5">
                <div className="p-5 rounded-2xl border bg-white/70 dark:bg-zinc-900/70">
                  <h4 className="font-semibold mb-3">Velocity Index</h4>
                  <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={velocitySeries}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date"/>
                        <YAxis/>
                        <Tooltip/>
                        <Bar dataKey="velocity" fill="currentColor" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="p-5 rounded-2xl border bg-white/70 dark:bg-zinc-900/70">
                  <h4 className="font-semibold mb-3 flex items-center gap-2"><Link2 className="w-4 h-4"/> Quick Analyze</h4>
                  <form onSubmit={handleAnalyze} className="space-y-3">
                    <input value={inputUrl} onChange={e=>setInputUrl(e.target.value)} placeholder="Paste a social post URL" className="w-full px-3 py-2 rounded-xl border bg-transparent"/>
                    <button className="px-3 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black w-full">Queue Analysis</button>
                  </form>
                  {analyzeMsg && <p className="text-xs text-zinc-500 mt-2">{analyzeMsg}</p>}
                </div>
                <div className="p-5 rounded-2xl border bg-white/70 dark:bg-zinc-900/70">
                  <h4 className="font-semibold mb-3 flex items-center gap-2"><Bot className="w-4 h-4"/> Bot Signals</h4>
                  <ul className="text-sm space-y-2">
                    <li>• Retweet-ring similarity: <b>0.78</b></li>
                    <li>• Hashtag sequence overlap: <b>0.66</b></li>
                    <li>• URL-domain repetition: <b>0.71</b></li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'reports' && (
          <section>
            <SectionHeader title="Auto Reports" subtitle="Export one-click executive summaries for stakeholders"/>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl border bg-white/70 dark:bg-zinc-900/70">
                <h4 className="font-semibold">Weekly Intelligence Summary</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Top narratives · Bot rings · Key influencers · Risk drill-down</p>
                <div className="mt-4 flex gap-3">
                  <button className="px-3 py-2 rounded-xl border">Download PDF</button>
                  <button className="px-3 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black">Export CSV</button>
                </div>
              </div>
              <div className="p-5 rounded-2xl border bg-white/70 dark:bg-zinc-900/70">
                <h4 className="font-semibold">Campaign Brief (One-Pager)</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">For editors, clients, or monitoring cells</p>
                <div className="mt-4 flex gap-3">
                  <button className="px-3 py-2 rounded-xl border">Download PDF</button>
                  <button className="px-3 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black">Share Link</button>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'contact' && (
          <section>
            <SectionHeader title="Contact" subtitle="Have a dataset or use case? Let's collaborate."/>
            <form className="grid md:grid-cols-2 gap-4 max-w-3xl">
              <input placeholder="Name" className="px-3 py-2 rounded-xl border bg-transparent"/>
              <input placeholder="Email" className="px-3 py-2 rounded-xl border bg-transparent"/>
              <input placeholder="Organization" className="px-3 py-2 rounded-xl border bg-transparent md:col-span-2"/>
              <textarea placeholder="Message" className="px-3 py-2 rounded-xl border bg-transparent md:col-span-2" rows={5}/>
              <button className="px-4 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black md:col-span-2">Send</button>
            </form>
          </section>
        )}
      </main>

      <footer className="mt-12 border-t border-zinc-200/40 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-6 text-sm text-zinc-500">
          © {new Date().getFullYear()} SatyaNetra · Built for the Indic info ecosystem
        </div>
      </footer>
    </div>
  );
}
