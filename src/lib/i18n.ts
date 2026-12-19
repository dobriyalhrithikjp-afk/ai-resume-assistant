export type UiLang = "en" | "ja";

export const STRINGS = {
  en: {
    tagline:
      "Tailor your resume to a Japan IT job posting — locally, with no API key.",
    honest:
      "Honest tech note: this demo runs a local keyword/skill analyzer in your browser (curated EN/JA dictionary + templates). It does not call an LLM or any external API. The code is architected behind a provider interface so a real LLM backend can be plugged in later.",
    step1: "1 · Your profile",
    step2: "2 · Job posting",
    step3: "3 · Analysis & documents",
    name: "Name",
    targetRole: "Target role",
    years: "Years of experience",
    location: "Location",
    japaneseLevel: "Japanese level",
    skills: "Skills (comma-separated)",
    highlights: "Experience highlights (one per line)",
    saved: "Profile auto-saves to this browser (localStorage).",
    reset: "Reset to demo profile",
    loadSample: "Load a sample posting:",
    jobPlaceholder: "Paste a job posting here (English, Japanese, or mixed)…",
    analyze: "Analyze & generate",
    analyzing: "Analyzing locally…",
    clear: "Clear",
    chars: "characters",
    emptyTitle: "No analysis yet",
    emptyBody:
      "Edit your profile, paste a job posting (or load a sample), then press “Analyze & generate”. You will get a match score, matched/missing keywords, and ready-to-edit documents in English and Japanese.",
    matchScore: "Match score",
    matched: "Matched skills",
    missing: "Missing skills & suggestions",
    noneMissing:
      "No missing keywords — every extracted skill is in your profile. 🎉",
    noneMatched:
      "No extracted skills match your profile yet. Check your skills list spelling, or treat this as a stretch role.",
    noSkillsFound:
      "No known skills were extracted from this posting. Try a fuller posting text, or check that it mentions concrete technologies.",
    mentions: "mentions",
    tabs: {
      summary: "Professional summary",
      cover: "Cover letter (EN)",
      selfPr: "自己PR (JA)",
      bullets: "Resume bullets",
    },
    copy: "Copy",
    copied: "Copied!",
    downloadTxt: "Download .txt",
    downloadAll: "Download all (.md)",
    detected: "Detected",
    company: "company",
    role: "role",
    howScore:
      "Score = weighted share of extracted skills found in your profile. Skills mentioned repeatedly in the posting weigh more.",
  },
  ja: {
    tagline:
      "日本のIT求人に合わせて履歴書を最適化 — APIキー不要、すべてブラウザ内で動作。",
    honest:
      "技術的な正直な注記：このデモはブラウザ内で動くローカルなキーワード／スキル分析（日英辞書＋テンプレート）です。LLMや外部APIは呼び出していません。将来LLMバックエンドを差し込めるよう、プロバイダ・インターフェースで設計しています。",
    step1: "1 · プロフィール",
    step2: "2 · 求人票",
    step3: "3 · 分析結果と書類",
    name: "氏名",
    targetRole: "希望職種",
    years: "経験年数",
    location: "勤務希望地",
    japaneseLevel: "日本語レベル",
    skills: "スキル（カンマ区切り）",
    highlights: "経験・アピールポイント（1行に1つ）",
    saved: "プロフィールはこのブラウザに自動保存されます（localStorage）。",
    reset: "デモプロフィールに戻す",
    loadSample: "サンプル求人を読み込む：",
    jobPlaceholder: "求人票をここに貼り付けてください（英語・日本語・混在OK）…",
    analyze: "分析して書類を生成",
    analyzing: "ローカルで分析中…",
    clear: "クリア",
    chars: "文字",
    emptyTitle: "まだ分析していません",
    emptyBody:
      "プロフィールを編集し、求人票を貼り付ける（またはサンプルを読み込む）して「分析して書類を生成」を押してください。マッチ度、一致／不足キーワード、英語・日本語の書類ドラフトが表示されます。",
    matchScore: "マッチ度",
    matched: "一致したスキル",
    missing: "不足スキルと対策",
    noneMissing:
      "不足キーワードはありません。抽出されたスキルはすべてプロフィールに含まれています。🎉",
    noneMatched:
      "一致するスキルがまだありません。スキル欄の表記を確認するか、背伸びの求人として捉えましょう。",
    noSkillsFound:
      "この求人票からは既知のスキルを抽出できませんでした。具体的な技術名を含む全文を貼り付けてみてください。",
    mentions: "回言及",
    tabs: {
      summary: "プロフェッショナル要約",
      cover: "カバーレター（EN）",
      selfPr: "自己PR（JA）",
      bullets: "履歴書の箇条書き",
    },
    copy: "コピー",
    copied: "コピーしました！",
    downloadTxt: ".txtをダウンロード",
    downloadAll: "すべてダウンロード（.md）",
    detected: "検出",
    company: "会社",
    role: "職種",
    howScore:
      "スコア＝抽出スキルのうちプロフィールに含まれる割合（求人票で繰り返し言及されるスキルほど重みが大きくなります）。",
  },
} as const;
