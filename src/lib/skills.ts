import type { SkillDefinition } from "./types";

/**
 * Curated skill dictionary for Japan IT / web-application engineering roles.
 * Each entry carries English and Japanese aliases as they actually appear in
 * postings (e.g. React / リアクト, requirement definition / 要件定義), so the
 * local analyzer works on EN, JA, and mixed-language job ads.
 */
export const SKILL_DICTIONARY: SkillDefinition[] = [
  // ---- Frontend ----
  {
    id: "react",
    label: "React",
    labelJa: "React",
    category: "Frontend",
    aliases: ["react", "react.js", "reactjs", "リアクト"],
    tipEn:
      "Build one small React app with hooks and deploy it; link it on your resume.",
    tipJa:
      "Hooksを使った小さなReactアプリを1つ作って公開し、履歴書にリンクを載せましょう。",
  },
  {
    id: "typescript",
    label: "TypeScript",
    labelJa: "TypeScript",
    category: "Frontend",
    aliases: ["typescript", "タイプスクリプト"],
    tipEn: "Convert an existing JS project to TypeScript with strict mode on.",
    tipJa:
      "既存のJSプロジェクトをstrictモードのTypeScriptに移行してみましょう。",
  },
  {
    id: "javascript",
    label: "JavaScript",
    labelJa: "JavaScript",
    category: "Frontend",
    aliases: ["javascript", "ecmascript", "es6", "ジャバスクリプト"],
    tipEn:
      "Brush up on ES6+, async/await, and array methods; they come up in interviews.",
    tipJa:
      "ES6+、async/await、配列メソッドは面接で聞かれやすいので復習しましょう。",
  },
  {
    id: "vue",
    label: "Vue.js",
    labelJa: "Vue.js",
    category: "Frontend",
    aliases: ["vue", "vue.js", "vuejs", "nuxt"],
    tipEn:
      "Your React component thinking transfers — build a weekend Vue/Nuxt demo.",
    tipJa:
      "Reactのコンポーネント設計の考え方は活かせます。週末にVue/Nuxtのデモを作りましょう。",
  },
  {
    id: "nextjs",
    label: "Next.js",
    labelJa: "Next.js",
    category: "Frontend",
    aliases: ["next.js", "nextjs"],
    tipEn:
      "Rebuild a portfolio page in Next.js to learn routing, SSR/SSG basics.",
    tipJa:
      "ポートフォリオをNext.jsで作り直し、ルーティングとSSR/SSGの基礎を学びましょう。",
  },
  {
    id: "html-css",
    label: "HTML / CSS",
    labelJa: "HTML / CSS",
    category: "Frontend",
    aliases: ["html", "css", "html5", "css3", "scss", "sass", "コーディング"],
    tipEn: "Practice responsive layouts with Flexbox/Grid without a framework.",
    tipJa:
      "フレームワークなしでFlexbox/Gridのレスポンシブレイアウトを練習しましょう。",
  },
  {
    id: "tailwind",
    label: "Tailwind CSS",
    labelJa: "Tailwind CSS",
    category: "Frontend",
    aliases: ["tailwind"],
    tipEn: "Restyle an existing page with Tailwind utility classes for a day.",
    tipJa: "既存ページをTailwindのユーティリティクラスで書き換えてみましょう。",
  },
  {
    id: "responsive",
    label: "Responsive design",
    labelJa: "レスポンシブデザイン",
    category: "Frontend",
    aliases: ["responsive", "レスポンシブ", "スマホ対応", "モバイルファースト"],
    tipEn:
      "Audit a past project on mobile widths and note the fixes you would make.",
    tipJa: "過去の制作物をスマホ幅で確認し、改善点をメモしておきましょう。",
  },
  {
    id: "accessibility",
    label: "Accessibility (a11y)",
    labelJa: "アクセシビリティ",
    category: "Frontend",
    aliases: ["accessibility", "a11y", "アクセシビリティ", "wcag"],
    tipEn: "Learn semantic HTML, ARIA basics, and keyboard navigation checks.",
    tipJa:
      "セマンティックHTML、ARIAの基礎、キーボード操作の確認方法を学びましょう。",
  },

  // ---- Backend ----
  {
    id: "nodejs",
    label: "Node.js",
    labelJa: "Node.js",
    category: "Backend",
    aliases: ["node.js", "nodejs", "node js"],
    tipEn:
      "Build a small Express/Fastify API with validation and error handling.",
    tipJa: "バリデーションとエラーハンドリング付きの小さなAPIを作りましょう。",
  },
  {
    id: "rest-api",
    label: "REST API",
    labelJa: "REST API",
    category: "Backend",
    aliases: ["rest api", "restful", "api開発", "api設計", "web api"],
    tipEn: "Document one API you built: endpoints, auth, and error responses.",
    tipJa:
      "作ったAPIのエンドポイント・認証・エラー応答をドキュメント化しましょう。",
  },
  {
    id: "php",
    label: "PHP",
    labelJa: "PHP",
    category: "Backend",
    aliases: ["php", "laravel", "wordpress"],
    tipEn:
      "Very common in Japan web production — a Laravel tutorial project helps.",
    tipJa:
      "日本のWeb制作で多い技術です。Laravelのチュートリアル作品があると強いです。",
  },
  {
    id: "java",
    label: "Java",
    labelJa: "Java",
    category: "Backend",
    aliases: ["java", "spring boot", "spring"],
    tipEn:
      "Common in SIer/enterprise roles; a Spring Boot CRUD demo is a good start.",
    tipJa:
      "SIer・エンタープライズ系で多い技術です。Spring BootのCRUDデモから始めましょう。",
  },
  {
    id: "python",
    label: "Python",
    labelJa: "Python",
    category: "Backend",
    aliases: ["python", "django", "flask", "fastapi"],
    tipEn: "Automate one repetitive task with Python and write about it.",
    tipJa: "繰り返し作業を1つPythonで自動化し、記事にまとめましょう。",
  },
  {
    id: "csharp",
    label: "C# / .NET",
    labelJa: "C# / .NET",
    category: "Backend",
    aliases: ["c#", ".net", "asp.net", "csharp"],
    tipEn:
      "If targeting enterprise roles, an ASP.NET Core sample shows intent.",
    tipJa:
      "エンタープライズ系を目指すならASP.NET Coreのサンプルが意欲を示します。",
  },
  {
    id: "ruby",
    label: "Ruby / Rails",
    labelJa: "Ruby / Rails",
    category: "Backend",
    aliases: ["ruby", "rails", "ruby on rails"],
    tipEn:
      "Popular with Tokyo startups — the Rails tutorial is a solid weekend project.",
    tipJa:
      "東京のスタートアップで人気です。Railsチュートリアルが週末課題に最適です。",
  },
  {
    id: "go",
    label: "Go",
    labelJa: "Go",
    category: "Backend",
    aliases: ["golang", "go言語"],
    tipEn: "Build a tiny HTTP service in Go to show backend breadth.",
    tipJa: "Goで小さなHTTPサービスを作り、バックエンドの幅を示しましょう。",
  },

  // ---- Languages (programming) ----
  {
    id: "sql",
    label: "SQL",
    labelJa: "SQL",
    category: "Languages",
    aliases: ["sql"],
    tipEn:
      "Practice JOINs, GROUP BY, and indexing basics — common screening topics.",
    tipJa: "JOIN、GROUP BY、インデックスの基礎は選考で頻出です。",
  },

  // ---- Database ----
  {
    id: "mysql",
    label: "MySQL",
    labelJa: "MySQL",
    category: "Database",
    aliases: ["mysql", "mariadb"],
    tipEn:
      "Design a small schema (users/orders) and explain your normalisation choices.",
    tipJa:
      "小さなスキーマを設計し、正規化の判断理由を説明できるようにしましょう。",
  },
  {
    id: "postgresql",
    label: "PostgreSQL",
    labelJa: "PostgreSQL",
    category: "Database",
    aliases: ["postgresql", "postgres"],
    tipEn:
      "Your MySQL knowledge transfers; note the differences you have read about.",
    tipJa: "MySQLの知識は活かせます。違いを調べてメモしておきましょう。",
  },
  {
    id: "mongodb",
    label: "MongoDB",
    labelJa: "MongoDB",
    category: "Database",
    aliases: ["mongodb", "mongo", "nosql"],
    tipEn:
      "Try modelling one feature in documents vs tables and compare trade-offs.",
    tipJa:
      "1つの機能をドキュメント型とテーブル型でモデリングし比較しましょう。",
  },
  {
    id: "redis",
    label: "Redis",
    labelJa: "Redis",
    category: "Database",
    aliases: ["redis"],
    tipEn:
      "Learn caching patterns: cache-aside, TTL, and invalidation pitfalls.",
    tipJa:
      "キャッシュパターン（cache-aside、TTL、無効化の注意点）を学びましょう。",
  },

  // ---- Cloud & DevOps ----
  {
    id: "aws",
    label: "AWS",
    labelJa: "AWS",
    category: "Cloud & DevOps",
    aliases: ["aws", "amazon web services", "ec2", "s3", "lambda"],
    tipEn:
      "Deploy a static site + API on AWS free tier; consider Cloud Practitioner.",
    tipJa:
      "AWS無料枠で静的サイト+APIをデプロイしましょう。Cloud Practitionerも検討を。",
  },
  {
    id: "gcp",
    label: "Google Cloud (GCP)",
    labelJa: "Google Cloud (GCP)",
    category: "Cloud & DevOps",
    aliases: ["gcp", "google cloud", "firebase"],
    tipEn: "Firebase Hosting/Auth is a fast way to show GCP familiarity.",
    tipJa: "Firebase Hosting/AuthはGCPへの理解を示す手軽な方法です。",
  },
  {
    id: "docker",
    label: "Docker",
    labelJa: "Docker",
    category: "Cloud & DevOps",
    aliases: ["docker", "コンテナ"],
    tipEn:
      "Containerise one of your projects with a Dockerfile + compose file.",
    tipJa:
      "自分のプロジェクト1つをDockerfile + composeでコンテナ化しましょう。",
  },
  {
    id: "cicd",
    label: "CI/CD",
    labelJa: "CI/CD",
    category: "Cloud & DevOps",
    aliases: ["ci/cd", "github actions", "jenkins", "circleci", "自動デプロイ"],
    tipEn: "Add a GitHub Actions workflow that runs tests/build on every push.",
    tipJa:
      "pushのたびにテスト/ビルドを実行するGitHub Actionsを追加しましょう。",
  },
  {
    id: "linux",
    label: "Linux",
    labelJa: "Linux",
    category: "Cloud & DevOps",
    aliases: ["linux", "ubuntu", "サーバー構築", "サーバ構築"],
    tipEn: "Be ready to explain basic commands, permissions, and log checking.",
    tipJa: "基本コマンド、権限、ログ確認を説明できるようにしましょう。",
  },
  {
    id: "kubernetes",
    label: "Kubernetes",
    labelJa: "Kubernetes",
    category: "Cloud & DevOps",
    aliases: ["kubernetes", "k8s"],
    tipEn:
      "Learn the concepts (Pod/Service/Deployment) even before hands-on use.",
    tipJa: "実務前でも概念（Pod/Service/Deployment）を理解しておきましょう。",
  },

  // ---- Tools & Process ----
  {
    id: "git",
    label: "Git / GitHub",
    labelJa: "Git / GitHub",
    category: "Tools & Process",
    aliases: ["git", "github", "gitlab", "バージョン管理"],
    tipEn: "Keep a tidy GitHub profile: pinned repos with clear READMEs.",
    tipJa:
      "GitHubプロフィールを整え、READMEの分かりやすいリポジトリをピン留めしましょう。",
  },
  {
    id: "agile",
    label: "Agile / Scrum",
    labelJa: "アジャイル / スクラム",
    category: "Tools & Process",
    aliases: ["agile", "scrum", "アジャイル", "スクラム", "スプリント"],
    tipEn:
      "Describe how your team planned sprints, reviews, and retrospectives.",
    tipJa:
      "チームのスプリント計画・レビュー・振り返りの進め方を説明できるようにしましょう。",
  },
  {
    id: "testing",
    label: "Testing (unit/E2E)",
    labelJa: "テスト（単体/E2E）",
    category: "Tools & Process",
    aliases: [
      "unit test",
      "jest",
      "vitest",
      "playwright",
      "cypress",
      "単体テスト",
      "テストコード",
      "e2e",
    ],
    tipEn:
      "Add Vitest unit tests to a portfolio project — reviewers notice this.",
    tipJa:
      "ポートフォリオにVitestの単体テストを追加しましょう。評価者が注目します。",
  },
  {
    id: "figma",
    label: "Figma",
    labelJa: "Figma",
    category: "Tools & Process",
    aliases: ["figma", "デザインカンプ"],
    tipEn:
      "Practice turning a Figma design into pixel-faithful, responsive code.",
    tipJa:
      "Figmaデザインをレスポンシブに忠実にコーディングする練習をしましょう。",
  },
  {
    id: "jira",
    label: "Jira / Backlog",
    labelJa: "Jira / Backlog",
    category: "Tools & Process",
    aliases: ["jira", "backlog", "課題管理", "チケット管理"],
    tipEn: "Mention ticket-based workflow experience in your highlights.",
    tipJa: "チケットベースの開発フロー経験をアピールポイントに書きましょう。",
  },
  {
    id: "code-review",
    label: "Code review",
    labelJa: "コードレビュー",
    category: "Tools & Process",
    aliases: [
      "code review",
      "コードレビュー",
      "プルリクエスト",
      "pull request",
    ],
    tipEn:
      "Give an example of feedback you gave/received that improved code quality.",
    tipJa: "コード品質が上がったレビュー指摘・被指摘の具体例を用意しましょう。",
  },
  {
    id: "requirements",
    label: "Requirements definition",
    labelJa: "要件定義",
    category: "Tools & Process",
    aliases: [
      "requirements definition",
      "requirement definition",
      "要件定義",
      "基本設計",
      "詳細設計",
    ],
    tipEn:
      "Highly valued in Japan SI: describe any spec/design documents you wrote.",
    tipJa:
      "日本のSIで重視されます。作成した仕様書・設計書があれば具体的に書きましょう。",
  },
  {
    id: "system-design",
    label: "System design",
    labelJa: "システム設計",
    category: "Tools & Process",
    aliases: [
      "system design",
      "architecture design",
      "システム設計",
      "アーキテクチャ設計",
      "設計経験",
    ],
    tipEn:
      "Prepare a diagram of a system you built and the trade-offs you chose.",
    tipJa:
      "構築したシステムの構成図と、選んだトレードオフを説明できるようにしましょう。",
  },
  {
    id: "security",
    label: "Web security",
    labelJa: "Webセキュリティ",
    category: "Tools & Process",
    aliases: ["security", "セキュリティ", "脆弱性", "xss", "csrf", "owasp"],
    tipEn: "Review XSS/CSRF/SQL injection basics and how you prevent them.",
    tipJa: "XSS/CSRF/SQLインジェクションの基礎と対策を復習しましょう。",
  },
  {
    id: "performance",
    label: "Performance tuning",
    labelJa: "パフォーマンスチューニング",
    category: "Tools & Process",
    aliases: [
      "performance tuning",
      "performance optimization",
      "パフォーマンス",
      "高速化",
      "表示速度",
    ],
    tipEn: "Measure a page with Lighthouse and document one improvement.",
    tipJa: "Lighthouseで計測し、改善事例を1つドキュメント化しましょう。",
  },

  // ---- Workplace / Japan-specific ----
  {
    id: "japanese-n2",
    label: "Japanese (JLPT N2+)",
    labelJa: "日本語（JLPT N2以上）",
    category: "Workplace",
    aliases: [
      "jlpt n2",
      "jlpt n1",
      "n2以上",
      "n1",
      "日本語能力試験n2",
      "ビジネスレベル日本語",
      "日本語ビジネスレベル",
    ],
    tipEn:
      "This posting asks N2+. State your current level honestly and your study plan.",
    tipJa:
      "この求人はN2以上を求めています。現在のレベルと学習計画を正直に伝えましょう。",
  },
  {
    id: "japanese-n3",
    label: "Japanese (JLPT N3+)",
    labelJa: "日本語（JLPT N3以上）",
    category: "Workplace",
    aliases: ["jlpt n3", "n3以上", "日本語能力試験n3", "日常会話レベル"],
    tipEn:
      "N3 is often the floor for Japan IT roles — keep studying toward it.",
    tipJa: "N3は日本のIT求人の目安になることが多いです。学習を続けましょう。",
  },
  {
    id: "english",
    label: "English communication",
    labelJa: "英語コミュニケーション",
    category: "Workplace",
    aliases: [
      "english communication",
      "business english",
      "英語力",
      "英語でのコミュニケーション",
      "toeic",
    ],
    tipEn:
      "Highlight English docs/meetings you have handled; add TOEIC if you have it.",
    tipJa:
      "英語のドキュメント・会議対応経験をアピールしましょう。TOEICがあれば記載を。",
  },
  {
    id: "communication",
    label: "Communication skills",
    labelJa: "コミュニケーション能力",
    category: "Workplace",
    aliases: [
      "communication skills",
      "コミュニケーション能力",
      "コミュニケーションスキル",
      "報連相",
    ],
    tipEn:
      "Prepare a STAR story about aligning with stakeholders (報連相 in JP teams).",
    tipJa:
      "関係者と認識を合わせた経験をSTAR法で話せるようにしましょう（報連相）。",
  },
  {
    id: "teamwork",
    label: "Team development",
    labelJa: "チーム開発",
    category: "Workplace",
    aliases: [
      "team development",
      "チーム開発",
      "チームでの開発",
      "複数名での開発",
    ],
    tipEn: "Note team size, your role, and how work was divided.",
    tipJa: "チーム規模、自分の役割、分担の仕方を具体的に書きましょう。",
  },
  {
    id: "customer-facing",
    label: "Client-facing / negotiation",
    labelJa: "顧客折衝",
    category: "Workplace",
    aliases: ["client-facing", "顧客折衝", "クライアント対応", "顧客対応"],
    tipEn:
      "Describe any direct client meetings, demos, or support you handled.",
    tipJa: "顧客との打ち合わせ・デモ・サポート対応の経験を書きましょう。",
  },
  {
    id: "mentoring",
    label: "Mentoring / leadership",
    labelJa: "メンバー育成 / リーダー経験",
    category: "Workplace",
    aliases: [
      "mentoring",
      "mentor",
      "leadership",
      "リーダー経験",
      "メンバー育成",
      "マネジメント経験",
      "チームリーダー",
    ],
    tipEn:
      "Even informal help counts: onboarding, pairing, reviewing juniors\u2019 code.",
    tipJa: "オンボーディング支援やペアプロなど、非公式な支援も立派な経験です。",
  },
  {
    id: "web-app",
    label: "Web application development",
    labelJa: "Webアプリケーション開発",
    category: "Workplace",
    aliases: [
      "web application",
      "webアプリケーション",
      "webアプリ開発",
      "業務システム開発",
      "webシステム開発",
    ],
    tipEn:
      "Frame your experience as end-to-end web app delivery, not just pages.",
    tipJa: "「ページ制作」ではなくWebアプリ全体の開発経験として伝えましょう。",
  },
];
