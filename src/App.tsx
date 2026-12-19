import { useEffect, useMemo, useRef, useState } from "react";
import {
  Briefcase,
  Check,
  Copy,
  Download,
  FileText,
  Gauge,
  Languages,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Target,
  Trash2,
  UserRound,
} from "lucide-react";
import { createProvider } from "./lib/analyzer";
import { DEMO_PROFILE, SAMPLE_POSTINGS } from "./lib/samples";
import { STRINGS, type UiLang } from "./lib/i18n";
import type { AnalysisResult, CandidateProfile } from "./lib/types";
import "./App.css";

const PROFILE_KEY = "ai-resume-assistant:profile:v1";
const LANG_KEY = "ai-resume-assistant:lang:v1";
const provider = createProvider();

type TabId = "summary" | "cover" | "selfPr" | "bullets";

function loadProfile(): CandidateProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw)
      return { ...DEMO_PROFILE, ...(JSON.parse(raw) as CandidateProfile) };
  } catch {
    /* corrupted storage -> fall back to demo */
  }
  return DEMO_PROFILE;
}

function download(filename: string, text: string) {
  const url = URL.createObjectURL(
    new Blob([text], { type: "text/plain;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function ScoreRing({ score }: { score: number }) {
  const r = 52;
  const circumference = 2 * Math.PI * r;
  const color = score >= 70 ? "#0e9f6e" : score >= 45 ? "#d97706" : "#dc2626";
  return (
    <div className="score-ring" role="img" aria-label={`Match score ${score}%`}>
      <svg viewBox="0 0 128 128" width="128" height="128">
        <circle cx="64" cy="64" r={r} className="ring-track" />
        <circle
          cx="64"
          cy="64"
          r={r}
          className="ring-value"
          stroke={color}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - score / 100)}
        />
      </svg>
      <div className="score-number" style={{ color }}>
        {score}
        <span>%</span>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<UiLang>(() =>
    localStorage.getItem(LANG_KEY) === "ja" ? "ja" : "en",
  );
  const t = STRINGS[lang];
  const [profile, setProfile] = useState<CandidateProfile>(loadProfile);
  const [job, setJob] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [tab, setTab] = useState<TabId>("summary");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);
  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const patch = (p: Partial<CandidateProfile>) =>
    setProfile((prev) => ({ ...prev, ...p }));

  async function analyze() {
    if (!job.trim() || busy) return;
    setBusy(true);
    try {
      const r = await provider.analyze(profile, job);
      setResult(r);
      setTab("summary");
      requestAnimationFrame(() =>
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      );
    } finally {
      setBusy(false);
    }
  }

  const documents = useMemo(() => {
    if (!result) return null;
    return {
      summary: result.documents.summaryEn,
      cover: result.documents.coverLetterEn,
      selfPr: result.documents.selfPrJa,
      bullets: result.documents.bulletsEn,
    } satisfies Record<TabId, string>;
  }, [result]);

  async function copyText(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(id);
    setTimeout(() => setCopied((c) => (c === id ? null : c)), 1800);
  }

  function downloadAll() {
    if (!result || !documents) return;
    const md = [
      `# Application documents — ${profile.name}`,
      ``,
      `- Target role: ${result.roleGuess ?? profile.targetRole}`,
      `- Company: ${result.companyGuess ?? "(not detected)"}`,
      `- Match score: ${result.matchScore}% (local analyzer, ${result.providerId})`,
      `- Matched: ${result.matched.map((m) => m.skill.label).join(", ") || "—"}`,
      `- Missing: ${result.missing.map((m) => m.skill.label).join(", ") || "—"}`,
      ``,
      `## Professional summary`,
      ``,
      documents.summary,
      ``,
      `## Cover letter (EN)`,
      ``,
      documents.cover,
      ``,
      `## 自己PR (JA)`,
      ``,
      documents.selfPr,
      ``,
      `## Suggested resume bullets`,
      ``,
      documents.bullets,
      ``,
    ].join("\n");
    download("application-documents.md", md);
  }

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-inner">
          <div>
            <div className="brand">
              <span className="brand-mark">
                <Sparkles size={22} />
              </span>
              <h1>AI Resume &amp; Cover-Letter Assistant</h1>
            </div>
            <p className="tagline">{t.tagline}</p>
            <p className="honest">{t.honest}</p>
          </div>
          <div className="lang-toggle" role="group" aria-label="UI language">
            <Languages size={16} />
            <button
              className={lang === "en" ? "active" : ""}
              onClick={() => setLang("en")}
            >
              EN
            </button>
            <button
              className={lang === "ja" ? "active" : ""}
              onClick={() => setLang("ja")}
            >
              日本語
            </button>
          </div>
        </div>
      </header>

      <main className="layout">
        <div className="column">
          <section className="card" aria-labelledby="profile-h">
            <h2 id="profile-h">
              <UserRound size={18} /> {t.step1}
            </h2>
            <div className="grid-2">
              <label>
                {t.name}
                <input
                  value={profile.name}
                  onChange={(e) => patch({ name: e.target.value })}
                />
              </label>
              <label>
                {t.targetRole}
                <input
                  value={profile.targetRole}
                  onChange={(e) => patch({ targetRole: e.target.value })}
                />
              </label>
              <label>
                {t.years}
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={profile.yearsExperience}
                  onChange={(e) =>
                    patch({ yearsExperience: Number(e.target.value) || 0 })
                  }
                />
              </label>
              <label>
                {t.location}
                <input
                  value={profile.location}
                  onChange={(e) => patch({ location: e.target.value })}
                />
              </label>
              <label>
                {t.japaneseLevel}
                <select
                  value={profile.japaneseLevel}
                  onChange={(e) => patch({ japaneseLevel: e.target.value })}
                >
                  {[
                    "JLPT N5",
                    "JLPT N4",
                    "JLPT N3",
                    "JLPT N2",
                    "JLPT N1",
                    "Native / ビジネスレベル",
                  ].map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              {t.skills}
              <textarea
                rows={3}
                value={profile.skills.join(", ")}
                onChange={(e) =>
                  patch({
                    skills: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
              />
            </label>
            <label>
              {t.highlights}
              <textarea
                rows={5}
                value={profile.highlights.join("\n")}
                onChange={(e) =>
                  patch({ highlights: e.target.value.split("\n") })
                }
              />
            </label>
            <div className="row-between">
              <span className="hint">{t.saved}</span>
              <button
                className="ghost"
                onClick={() => setProfile(DEMO_PROFILE)}
              >
                <RotateCcw size={14} /> {t.reset}
              </button>
            </div>
          </section>

          <section className="card" aria-labelledby="job-h">
            <h2 id="job-h">
              <Briefcase size={18} /> {t.step2}
            </h2>
            <p className="hint">{t.loadSample}</p>
            <div className="sample-row">
              {SAMPLE_POSTINGS.map((s) => (
                <button
                  key={s.id}
                  className="chip-btn"
                  onClick={() => setJob(s.body)}
                >
                  {lang === "ja" ? s.titleJa : s.title}
                </button>
              ))}
            </div>
            <textarea
              className="job-input"
              rows={14}
              placeholder={t.jobPlaceholder}
              value={job}
              onChange={(e) => setJob(e.target.value)}
            />
            <div className="row-between">
              <span className="hint">
                {job.length} {t.chars}
              </span>
              <div className="actions">
                <button
                  className="ghost"
                  onClick={() => {
                    setJob("");
                    setResult(null);
                  }}
                  disabled={!job}
                >
                  <Trash2 size={14} /> {t.clear}
                </button>
                <button
                  className="primary"
                  onClick={analyze}
                  disabled={!job.trim() || busy}
                >
                  <Target size={16} /> {busy ? t.analyzing : t.analyze}
                </button>
              </div>
            </div>
          </section>
        </div>

        <div className="column" ref={resultsRef}>
          <section className="card results" aria-labelledby="results-h">
            <h2 id="results-h">
              <Gauge size={18} /> {t.step3}
            </h2>

            {!result && (
              <div className="empty">
                <FileText size={40} strokeWidth={1.4} />
                <h3>{t.emptyTitle}</h3>
                <p>{t.emptyBody}</p>
              </div>
            )}

            {result && documents && (
              <>
                {result.extracted.length === 0 ? (
                  <p className="notice">{t.noSkillsFound}</p>
                ) : (
                  <>
                    <div className="score-row">
                      <ScoreRing score={result.matchScore} />
                      <div>
                        <h3>{t.matchScore}</h3>
                        <p className="hint">
                          {t.detected}: {t.role}「{result.roleGuess}」
                          {result.companyGuess && (
                            <>
                              {" "}
                              · {t.company}「{result.companyGuess}」
                            </>
                          )}
                        </p>
                        <p className="hint">{t.howScore}</p>
                        <p className="hint">
                          {result.matched.length}/{result.extracted.length}{" "}
                          skills · provider: <code>{result.providerId}</code>
                        </p>
                      </div>
                    </div>

                    <h3 className="section-label ok">
                      <Check size={16} /> {t.matched} ({result.matched.length})
                    </h3>
                    {result.matched.length ? (
                      <div className="chips">
                        {result.matched.map((m) => (
                          <span
                            key={m.skill.id}
                            className="chip ok"
                            title={m.skill.category}
                          >
                            {lang === "ja" ? m.skill.labelJa : m.skill.label}
                            <small>×{m.mentions}</small>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="hint">{t.noneMatched}</p>
                    )}

                    <h3 className="section-label warn">
                      <Lightbulb size={16} /> {t.missing} (
                      {result.missing.length})
                    </h3>
                    {result.missing.length ? (
                      <ul className="missing-list">
                        {result.missing.map((m) => (
                          <li key={m.skill.id}>
                            <span className="chip warn">
                              {lang === "ja" ? m.skill.labelJa : m.skill.label}
                              <small>
                                ×{m.mentions} {t.mentions}
                              </small>
                            </span>
                            <span>
                              {lang === "ja" ? m.skill.tipJa : m.skill.tipEn}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="hint">{t.noneMissing}</p>
                    )}
                  </>
                )}

                <div className="tabs" role="tablist">
                  {(Object.keys(t.tabs) as TabId[]).map((id) => (
                    <button
                      key={id}
                      role="tab"
                      aria-selected={tab === id}
                      className={tab === id ? "tab active" : "tab"}
                      onClick={() => setTab(id)}
                    >
                      {t.tabs[id]}
                    </button>
                  ))}
                </div>

                <div className="doc-actions">
                  <button
                    className="ghost"
                    onClick={() => copyText(tab, documents[tab])}
                  >
                    {copied === tab ? <Check size={14} /> : <Copy size={14} />}{" "}
                    {copied === tab ? t.copied : t.copy}
                  </button>
                  <button
                    className="ghost"
                    onClick={() => download(`${tab}.txt`, documents[tab])}
                  >
                    <Download size={14} /> {t.downloadTxt}
                  </button>
                  <button className="ghost" onClick={downloadAll}>
                    <Download size={14} /> {t.downloadAll}
                  </button>
                </div>

                <pre className="document">{documents[tab]}</pre>
              </>
            )}
          </section>
        </div>
      </main>

      <footer className="footer">
        Local-first portfolio project · React + Vite + TypeScript · No data
        leaves your browser · Demo profile only — always edit generated text
        before sending it.
      </footer>
    </div>
  );
}
