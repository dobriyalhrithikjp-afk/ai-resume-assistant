import type { CandidateProfile } from "./types";

/** Demo profile — sample data only, safe to edit. Persisted to localStorage. */
export const DEMO_PROFILE: CandidateProfile = {
  name: "Hrithik Dobriyal",
  targetRole: "Web Application Engineer",
  yearsExperience: 3,
  location: "Japan",
  japaneseLevel: "JLPT N4",
  skills: [
    "JavaScript",
    "TypeScript",
    "React",
    "HTML / CSS",
    "Node.js",
    "REST API",
    "MySQL",
    "SQL",
    "Git / GitHub",
    "Responsive design",
    "Web application development",
  ],
  highlights: [
    "Built and maintained production web application features with React and TypeScript",
    "Developed REST API endpoints with Node.js and MySQL for internal business tools",
    "Improved page load performance and responsive layout for mobile users",
    "Worked in a team development workflow with Git, pull requests, and code review",
  ],
};

export interface SamplePosting {
  id: string;
  title: string;
  titleJa: string;
  body: string;
}

export const SAMPLE_POSTINGS: SamplePosting[] = [
  {
    id: "frontend-tokyo",
    title: "Frontend Engineer — Tokyo (EN)",
    titleJa: "フロントエンドエンジニア — 東京（英語）",
    body: `Job Title: Frontend Engineer
Company: Sakura Web Labs K.K.
Location: Tokyo (hybrid)

About the role
We are hiring a Frontend Engineer to build customer-facing web applications used across Japan. You will work with designers in Figma and ship responsive, accessible interfaces.

Requirements
- 2+ years of experience with React and TypeScript
- Strong JavaScript, HTML and CSS skills; responsive design experience
- Experience consuming REST API endpoints and working with Git / GitHub
- Unit testing experience with Jest or Vitest is a plus
- Accessibility (a11y) awareness
- Communication skills in English; Japanese JLPT N3 or above is welcome
- Agile / Scrum team development experience

Nice to have
- Next.js, Tailwind CSS, CI/CD with GitHub Actions, AWS`,
  },
  {
    id: "web-engineer-ja",
    title: "Web Application Engineer — Osaka (JA)",
    titleJa: "Webアプリケーションエンジニア — 大阪（日本語）",
    body: `職種：Webアプリケーションエンジニア
会社名：株式会社みらいシステムズ
勤務地：大阪（リモート併用）


業務システム開発におけるWebアプリケーション開発を担当していただきます。
要件定義から基本設計、開発、テストまで幅広く関わることができます。


・JavaまたはPHPを用いたWebシステム開発経験（3年以上）
・MySQLまたはPostgreSQLを用いたデータベース設計・SQL
・HTML / CSS、JavaScriptによるフロントエンド開発
・Gitを用いたチーム開発経験
・日本語能力試験N2以上、またはビジネスレベル日本語
・顧客折衝・コミュニケーション能力


・React、TypeScriptの経験
・AWS、Docker、Linuxサーバー構築の経験
・コードレビュー、メンバー育成の経験`,
  },
  {
    id: "fullstack-remote",
    title: "Full-Stack Engineer — Remote Japan (EN)",
    titleJa: "フルスタックエンジニア — リモート（英語）",
    body: `Position: Full-Stack Engineer
Company: Northstar Cloud Japan
Location: Remote (Japan residents)

We build a SaaS platform for small businesses. As a Full-Stack Engineer you will own features end to end: React + TypeScript on the frontend, Node.js REST API services, and PostgreSQL data models.

Must have
- Web application development experience (3+ years)
- React, TypeScript, Node.js
- PostgreSQL and solid SQL
- Docker and CI/CD pipelines
- Testing discipline: unit test and E2E coverage
- English communication skills for a distributed team

Nice to have
- AWS (EC2, S3, Lambda), Redis, Kubernetes
- System design experience, performance tuning
- Mentoring junior engineers
- Japanese JLPT N3 or above`,
  },
];
