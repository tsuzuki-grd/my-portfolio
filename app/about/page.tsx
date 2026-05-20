import { Briefcase, GraduationCap, Heart } from "lucide-react";

const experiences = [
  {
    period: "2022年 - 現在",
    company: "株式会社テックスタジオ",
    role: "フロントエンドエンジニア",
    desc: "Next.js / TypeScript を使ったWebアプリケーション開発。チームリードとしてコードレビュー・設計も担当。",
  },
  {
    period: "2020年 - 2022年",
    company: "株式会社クリエイトラボ",
    role: "Webエンジニア",
    desc: "React を使ったSPA開発やREST API設計・実装を経験。",
  },
  {
    period: "2018年 - 2020年",
    company: "フリーランス",
    role: "Webデベロッパー",
    desc: "中小企業向けのWebサイト・ECサイト構築を多数担当。",
  },
];

const hobbies = ["写真撮影", "ハイキング", "読書", "自作キーボード", "コーヒー"];

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="mb-16">
        <p className="text-blue-600 dark:text-blue-400 font-mono text-sm uppercase tracking-widest mb-3">
          About Me
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-6">
          山田 太郎
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
          フロントエンドエンジニアとして6年以上の経験を持ちます。ユーザーが使いやすく、
          パフォーマンスの高いWebアプリケーションを作ることに情熱を持っています。
          チームでの開発が得意で、コミュニケーションを大切にしています。
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-10 mb-20">
        {/* Profile image placeholder */}
        <div className="md:col-span-1">
          <div className="aspect-square rounded-3xl bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-slate-800 flex items-center justify-center text-6xl">
            👨‍💻
          </div>
        </div>

        {/* Stats */}
        <div className="md:col-span-2 grid grid-cols-2 gap-4 content-start">
          {[
            { value: "6+", label: "年の経験" },
            { value: "50+", label: "完了プロジェクト" },
            { value: "20+", label: "満足いただいたクライアント" },
            { value: "3", label: "オープンソース貢献" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800"
            >
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                {value}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <section className="mb-20">
        <div className="flex items-center gap-3 mb-8">
          <Briefcase className="text-blue-600 dark:text-blue-400" size={24} />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">職歴</h2>
        </div>
        <div className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-700 space-y-10">
          {experiences.map((exp, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-[1.625rem] top-0 w-4 h-4 rounded-full bg-blue-600 dark:bg-blue-400 border-4 border-white dark:border-slate-950" />
              <p className="text-xs text-blue-600 dark:text-blue-400 font-mono mb-1">
                {exp.period}
              </p>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-lg">
                {exp.company}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-2">{exp.role}</p>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {exp.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-20">
        <div className="flex items-center gap-3 mb-8">
          <GraduationCap className="text-blue-600 dark:text-blue-400" size={24} />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">学歴</h2>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800">
          <p className="text-xs text-blue-600 dark:text-blue-400 font-mono mb-1">2014年 - 2018年</p>
          <h3 className="font-semibold text-slate-800 dark:text-slate-200">
            〇〇大学 情報工学部
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">情報工学科 卒業</p>
        </div>
      </section>

      {/* Hobbies */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <Heart className="text-blue-600 dark:text-blue-400" size={24} />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">趣味・関心</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {hobbies.map((hobby) => (
            <span
              key={hobby}
              className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium"
            >
              {hobby}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
