export interface CandidateProfile {
  name: string;
  targetRole: string;
  yearsExperience: number;
  location: string;
  japaneseLevel: string;
  /** Comma-separated in the form; stored as a list. */
  skills: string[];
  /** One highlight per line in the form; stored as a list. */
  highlights: string[];
}

export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Languages"
  | "Database"
  | "Cloud & DevOps"
  | "Tools & Process"
  | "Workplace";

export interface SkillDefinition {
  id: string;
  label: string;
  labelJa: string;
  category: SkillCategory;
  /** English + Japanese aliases found in real job postings. Lowercase. */
  aliases: string[];
  /** Concrete, honest suggestion shown when the skill is missing. */
  tipEn: string;
  tipJa: string;
}

export interface ExtractedSkill {
  skill: SkillDefinition;
  mentions: number;
  /** 1 + 0.25 per extra mention (capped) — frequently-mentioned skills weigh more. */
  weight: number;
  matched: boolean;
}

export interface GeneratedDocuments {
  summaryEn: string;
  coverLetterEn: string;
  selfPrJa: string;
  bulletsEn: string;
}

export interface AnalysisResult {
  providerId: string;
  extracted: ExtractedSkill[];
  matched: ExtractedSkill[];
  missing: ExtractedSkill[];
  /** 0–100, weighted by mention frequency. */
  matchScore: number;
  companyGuess: string | null;
  roleGuess: string | null;
  documents: GeneratedDocuments;
  analyzedAt: string;
}
