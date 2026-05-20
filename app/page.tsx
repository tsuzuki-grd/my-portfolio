import Link from "next/link";
import { ArrowRight, Code2, Layers, Zap } from "lucide-react";

const skills = [
  { name: "TypeScript", level: 90 },
  { name: "React / Next.js", level: 85 },
  { name: "Node.js", level: 80 },
  { name: "Tailwind CSS", level: 85 },
];

const works = [
  {
    title: "ECサイト リニューアル",
    description: "Next.js + TypeScript で構築した大規模ECサイトのリニューアル。パフォーマンス改善とUI/UXの向上を実現。",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "社内管理ダッシュボード",
    description: "リアルタイムデータ可視化を備えた社内向けダッシュボードアプリケーション。",
    tech: ["React", "Node.js", "PostgreSQL"],
  },
  {
    title: "モバイル向けWebアプリ",
    description: "PWA対応のモバイルファーストなWebアプリケーション。オフライン機能も実装。",
    tech: ["React", "PWA", "TypeScript"],
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent" />
        <div className="relative max-w-5xl mx-auto px-6 py-32 md:py-44">
          <p className="text-blue-400 font-mono text-sm mb-4 tracking-widest uppercase">
            Hello, I&apos;m
          </p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Taro Yamada
            <span className="block text-blue-400">Developer.</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
            フロントエンドを中心に、使いやすく美しいWebアプリケーションを作ることが好きです。
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-3 rounded-full transition-colors"
            >
              自己紹介を見る
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white font-medium px-6 py-3 rounded-full transition-colors"
            >
              お問い合わせ
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Code2, title: "クリーンなコード", desc: "可読性と保守性を重視したコードを書きます。" },
              { icon: Layers, title: "モダンな技術スタック", desc: "最新のフレームワークとツールを活用します。" },
              { icon: Zap, title: "パフォーマンス重視", desc: "高速で快適なユーザー体験を追求します。" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-6">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-50 dark:bg-blue-900/30 rounded-2xl mb-4">
                  <Icon className="text-blue-600 dark:text-blue-400" size={28} />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-slate-800 dark:text-slate-200">{title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800 dark:text-slate-200">
            スキル
          </h2>
          <div className="max-w-xl mx-auto space-y-5">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-1.5">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {skill.name}
                  </span>
                  <span className="text-sm text-slate-500">{skill.level}%</span>
                </div>
                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Works */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800 dark:text-slate-200">
            制作実績
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {works.map((work) => (
              <div
                key={work.title}
                className="border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-200"
              >
                <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">
                  {work.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
                  {work.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {work.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">一緒に何か作りませんか？</h2>
          <p className="text-blue-100 mb-8 text-lg">
            プロジェクトのご相談、お気軽にどうぞ。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 rounded-full transition-colors"
          >
            お問い合わせする
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
