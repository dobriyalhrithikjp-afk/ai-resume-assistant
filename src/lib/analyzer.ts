import { SKILL_DICTIONARY } from "./skills";
import type {
  AnalysisResult,
  CandidateProfile,
  ExtractedSkill,
  GeneratedDocuments,
  SkillDefinition,
} from "./types";

/**
 * Provider architecture
 * ---------------------
 * The UI only depends on `ResumeAssistantProvider`. Today the app ships with
 * `LocalAnalyzerProvider`: a deterministic, offline analyzer (curated EN/JA
 * skill dictionary + weighted keyword matching + templates). It makes NO
 * network calls and needs NO API key — it is not an LLM and does not pretend
 * to be one.
 *
 * To plug in a real LLM later, implement this same interface (e.g.
 * `OpenAiProvider` calling your own backend proxy so the key never ships to
 * the browser) and swap it in `createProvider()`. No UI changes required.
 */
export interface ResumeAssistantProvider {
  readonly id: string;
  readonly label: string;
  analyze(
    profile: CandidateProfile,
    jobPosting: string,
  ): Promise<AnalysisResult>;
}

export function createProvider(): ResumeAssistantProvider {
  return new LocalAnalyzerProvider();
}

// ---------------------------------------------------------------------------
// Matching helpers
// ---------------------------------------------------------------------------

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Count alias mentions. ASCII aliases use word-ish boundaries so "java" does
 * not match inside "javascript" and "go" style false positives are avoided;
 * Japanese aliases match as substrings (Japanese has no word spacing).
 */
export function countMentions(text: string, alias: string): number {
  const haystack = text.toLowerCase();
  const needle = alias.toLowerCase();
  const isAscii = [...needle].every((c) => c.charCodeAt(0) < 128);
  if (!isAscii) {
    let count = 0;
    let idx = haystack.indexOf(needle);
    while (idx !== -1) {
      count += 1;
      idx = haystack.indexOf(needle, idx + needle.length);
    }
    return count;
  }
  const pattern = new RegExp(
    `(?<![a-z0-9+#.])${escapeRegExp(needle)}(?![a-z0-9+#])`,
    "g",
  );
  return haystack.match(pattern)?.length ?? 0;
}

function skillMentions(text: string, skill: SkillDefinition): number {
  // Aliases overlap ("react" inside "react.js"); take the max, not the sum,
  // so one mention is never double-counted.
  return Math.max(0, ...skill.aliases.map((a) => countMentions(text, a)));
}

function profileText(profile: CandidateProfile): string {
  return [
    profile.targetRole,
    profile.skills.join(", "),
    profile.highlights.join("\n"),
    profile.japaneseLevel,
  ].join("\n");
}

/**
 * Japanese-level awareness: a profile stating "JLPT N4" should not match a
 * posting asking for N2/N3, and an N2 holder does satisfy an N3 requirement.
 * Returns true/false when the skill is a JLPT requirement, else null.
 */
function jlptMatch(profile: CandidateProfile, skillId: string): boolean | null {
  if (skillId !== "japanese-n2" && skillId !== "japanese-n3") return null;
  const m = profile.japaneseLevel.toUpperCase().match(/N([1-5])/);
  if (!m) return false;
  const level = Number(m[1]); // lower number = higher proficiency
  return skillId === "japanese-n2" ? level <= 2 : level <= 3;
}

function extractCompany(job: string): string | null {
  const patterns = [
    /(?:company|employer)\s*[:：]\s*([^\n,]{2,60})/i,
    /(?:会社名|企業名)\s*[:：]\s*([^\n、,]{2,60})/,
    /(?:at|join)\s+([A-Z][A-Za-z0-9&.\- ]{1,40}?)(?:\s+in\s|\s+as\s|,|\.|!|\n)/,
    /株式会社[^\s、。\n]{1,30}/,
  ];
  for (const p of patterns) {
    const m = job.match(p);
    if (m) return (m[1] ?? m[0]).trim();
  }
  return null;
}

function extractRole(job: string, fallback: string): string {
  const patterns = [
    /(?:job title|position|role|職種|募集職種)\s*[:：]\s*([^\n]{2,70})/i,
  ];
  for (const p of patterns) {
    const m = job.match(p);
    if (m) return m[1].trim();
  }
  const firstLine = job
    .split("\n")
    .map((l) => l.trim())
    .find(Boolean);
  if (firstLine && firstLine.length <= 70 && !/[。.]$/.test(firstLine)) {
    return firstLine;
  }
  return fallback;
}

// ---------------------------------------------------------------------------
// Template-based document generation (honest: templates, not an LLM)
// ---------------------------------------------------------------------------

const listEn = (items: string[]) =>
  items.length <= 1
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

function generateDocuments(
  profile: CandidateProfile,
  matched: ExtractedSkill[],
  missing: ExtractedSkill[],
  company: string | null,
  role: string,
): GeneratedDocuments {
  const top = matched.slice(0, 6).map((m) => m.skill.label);
  const topJa = matched.slice(0, 6).map((m) => m.skill.labelJa);
  const years = profile.yearsExperience;
  const companyEn = company?.replace(/\.$/, "") ?? "your company";
  const highlights = profile.highlights.filter(Boolean);
  const firstHighlight =
    highlights[0] ?? "building and maintaining web applications end to end";

  const summaryEn = [
    `${profile.targetRole} with ${years} year${years === 1 ? "" : "s"} of IT / web development experience, based in ${profile.location}. ` +
      (top.length
        ? `Core strengths relevant to this role include ${listEn(top)}. `
        : "") +
      `Recent work includes ${firstHighlight.charAt(0).toLowerCase()}${firstHighlight.slice(1).replace(/\.$/, "")}. ` +
      `Japanese: ${profile.japaneseLevel}, actively studying toward the next level. ` +
      `Looking to contribute to ${companyEn} as a ${role} while growing into broader full-stack responsibility.`,
    "",
    missing.length
      ? `Growth areas for this role (be ready to discuss honestly): ${missing
          .slice(0, 4)
          .map((m) => m.skill.label)
          .join(", ")}.`
      : "This posting\u2019s extracted keywords are fully covered by the current profile.",
  ].join("\n");

  const coverLetterEn = [
    `Dear Hiring Manager,`,
    "",
    `I am writing to apply for the ${role} position at ${companyEn}. With ${years} years of experience in IT and web application development, I have built and maintained production web systems` +
      (top.length ? ` using ${listEn(top.slice(0, 4))}` : "") +
      `, and I am excited by the opportunity to bring that experience to your team in Japan.`,
    "",
    highlights.length
      ? `In my recent work, I have ${highlights
          .slice(0, 2)
          .map(
            (h) =>
              h.replace(/\.$/, "").charAt(0).toLowerCase() +
              h.replace(/\.$/, "").slice(1),
          )
          .join("; and ")}. ` +
        `I care about readable code, small reviewable changes, and communicating early when requirements are unclear.`
      : `I care about readable code, small reviewable changes, and communicating early when requirements are unclear.`,
    "",
    `Living and working in Japan, I am studying Japanese (${profile.japaneseLevel} currently) so I can collaborate smoothly with Japanese-speaking teammates and stakeholders, while contributing in English where needed. ` +
      (missing.length
        ? `I am also actively building skills in ${listEn(missing.slice(0, 2).map((m) => m.skill.label))} to close the remaining gaps for this role.`
        : `My current skill set aligns closely with the requirements in your posting.`),
    "",
    `Thank you for your consideration. I would welcome the chance to discuss how I can contribute to ${companyEn}.`,
    "",
    `Sincerely,`,
    profile.name,
    `${profile.targetRole} · ${profile.location}`,
  ].join("\n");

  const selfPrJa = [
    `■ 自己PR`,
    `IT・Web開発の実務経験${years}年。${profile.location === "Japan" ? "日本" : profile.location}を拠点に、Webアプリケーションの開発・運用に携わってきました。` +
      (topJa.length
        ? `特に${topJa.slice(0, 4).join("、")}を用いた開発を得意としています。`
        : "") +
      `読みやすいコードと小さな単位でのレビューを心がけ、仕様が不明確な場合は早めに確認・相談することを大切にしています。`,
    "",
    `■ 活かせる経験・知識・技術`,
    ...(topJa.length
      ? topJa.map((s) => `・${s}`)
      : ["・Webアプリケーション開発全般"]),
    ...(highlights.length
      ? [
          "",
          "■ 実績・取り組み（プロフィール入力内容をそのまま掲載 — 日本語に書き換えてご利用ください）",
          ...highlights.slice(0, 4).map((h) => `・${h}`),
        ]
      : []),
    "",
    `■ 語学`,
    `・日本語：${profile.japaneseLevel}（継続学習中。日本語での業務コミュニケーション力の向上に取り組んでいます）`,
    `・英語：業務での読み書き・コミュニケーション対応可能`,
    "",
    `■ 志望動機（たたき台 — 応募先に合わせて書き換えてください）`,
    `${company ? `${company}様` : "貴社"}の${role}職に応募いたします。これまでのWeb開発経験を活かしつつ、` +
      (missing.length
        ? `${missing
            .slice(0, 2)
            .map((m) => m.skill.labelJa)
            .join("や")}などの技術にも挑戦し、`
        : "") +
      `チームに貢献しながら成長していきたいと考えています。何卒よろしくお願いいたします。`,
  ].join("\n");

  const strongVerbs = [
    "Built",
    "Delivered",
    "Improved",
    "Implemented",
    "Maintained",
    "Automated",
    "Developed",
    "Designed",
    "Created",
    "Led",
    "Managed",
    "Collaborated",
    "Worked",
    "Contributed",
    "Shipped",
    "Launched",
    "Reduced",
    "Increased",
    "Supported",
    "Wrote",
    "Migrated",
    "Refactored",
    "Tested",
    "Deployed",
    "Integrated",
    "Optimized",
    "Optimised",
  ];
  const bulletLines = (
    highlights.length
      ? highlights
      : ["Built and maintained production web application features"]
  ).map((h, i) => {
    const clean = h.replace(/^[-・•]\s*/, "").replace(/\.$/, "");
    const startsStrong = strongVerbs.some((v) =>
      clean.toLowerCase().startsWith(v.toLowerCase()),
    );
    const base = startsStrong
      ? clean
      : `${strongVerbs[i % strongVerbs.length]} ${clean.charAt(0).toLowerCase()}${clean.slice(1)}`;
    const relevant = matched
      .map((m) => m.skill.label)
      .filter((label) => !clean.toLowerCase().includes(label.toLowerCase()))
      .slice(i % 3, (i % 3) + 2);
    const keywordNote = relevant.length
      ? ` (keywords: ${relevant.join(", ")})`
      : "";
    return `• ${base} — add a measurable result here, e.g. [reduced load time by X% / served N users]${keywordNote}`;
  });
  const bulletsEn = [
    "Suggested resume bullets (edit the bracketed metrics with your real numbers — never invent them):",
    "",
    ...bulletLines,
    "",
    missing.length
      ? `Keywords from this posting not yet in your profile: ${missing.map((m) => m.skill.label).join(", ")}. Only add a keyword once you can talk about real experience with it.`
      : "All extracted keywords are already represented in your profile.",
  ].join("\n");

  return { summaryEn, coverLetterEn, selfPrJa, bulletsEn };
}

// ---------------------------------------------------------------------------
// Local provider
// ---------------------------------------------------------------------------

export class LocalAnalyzerProvider implements ResumeAssistantProvider {
  readonly id = "local-dictionary-v1";
  readonly label = "Local analyzer (no API key, runs in your browser)";

  async analyze(
    profile: CandidateProfile,
    jobPosting: string,
  ): Promise<AnalysisResult> {
    // Small delay so the UI can show an "analyzing" state; the work itself
    // is synchronous and instant.
    await new Promise((r) => setTimeout(r, 350));

    const pText = profileText(profile);
    // Skills that only appear under a "nice to have / 歓迎スキル" heading
    // weigh less than required skills, so the score reflects the real bar.
    const niceIdx = jobPosting.search(
      /nice to have|歓迎スキル|歓迎条件|尚可|あれば尚|preferred qualifications/i,
    );
    const requiredText =
      niceIdx === -1 ? jobPosting : jobPosting.slice(0, niceIdx);
    const extracted: ExtractedSkill[] = SKILL_DICTIONARY.flatMap((skill) => {
      const mentions = skillMentions(jobPosting, skill);
      if (mentions === 0) return [];
      const jlpt = jlptMatch(profile, skill.id);
      const matched = jlpt ?? skillMentions(pText, skill) > 0;
      const sectionFactor = skillMentions(requiredText, skill) > 0 ? 1 : 0.4;
      const weight = (1 + Math.min(mentions - 1, 3) * 0.25) * sectionFactor;
      return [{ skill, mentions, weight, matched }];
    }).sort((a, b) => b.weight - a.weight || b.mentions - a.mentions);

    const matched = extracted.filter((e) => e.matched);
    const missing = extracted.filter((e) => !e.matched);
    const totalWeight = extracted.reduce((s, e) => s + e.weight, 0);
    const matchedWeight = matched.reduce((s, e) => s + e.weight, 0);
    const matchScore =
      totalWeight === 0 ? 0 : Math.round((matchedWeight / totalWeight) * 100);

    const companyGuess = extractCompany(jobPosting);
    const roleGuess = extractRole(jobPosting, profile.targetRole);

    return {
      providerId: this.id,
      extracted,
      matched,
      missing,
      matchScore,
      companyGuess,
      roleGuess,
      documents: generateDocuments(
        profile,
        matched,
        missing,
        companyGuess,
        roleGuess,
      ),
      analyzedAt: new Date().toISOString(),
    };
  }
}
