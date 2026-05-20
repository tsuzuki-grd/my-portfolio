"use client";

import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // TODO: 実際の送信処理をここに実装
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setStatus("sent");
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="mb-16">
        <p className="text-blue-600 dark:text-blue-400 font-mono text-sm uppercase tracking-widest mb-3">
          Contact
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-4">
          お問い合わせ
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-xl leading-relaxed">
          プロジェクトのご相談や質問など、お気軽にメッセージをお送りください。
          通常2〜3営業日以内にご返信いたします。
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-12">
        {/* Info */}
        <div className="md:col-span-2 space-y-6">
          {[
            {
              icon: Mail,
              label: "メールアドレス",
              value: "taro@example.com",
            },
            {
              icon: MapPin,
              label: "所在地",
              value: "東京都渋谷区",
            },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-11 h-11 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Icon className="text-blue-600 dark:text-blue-400" size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-0.5">{label}</p>
                <p className="text-slate-700 dark:text-slate-300 font-medium">{value}</p>
              </div>
            </div>
          ))}

          <div className="mt-8 p-5 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              フリーランス案件・副業・技術的なご相談など、どんな内容でもお気軽にどうぞ。
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-3">
          {status === "sent" ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <CheckCircle className="text-green-500 mb-4" size={56} />
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                送信しました！
              </h2>
              <p className="text-slate-500 dark:text-slate-400">
                お問い合わせありがとうございます。
                <br />
                近日中にご連絡いたします。
              </p>
              <button
                onClick={() => {
                  setStatus("idle");
                  setForm({ name: "", email: "", subject: "", message: "" });
                }}
                className="mt-8 text-blue-600 dark:text-blue-400 text-sm underline underline-offset-4"
              >
                別のメッセージを送る
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    お名前 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="山田 太郎"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    メールアドレス <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  件名 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="お問い合わせの件名"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  メッセージ <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="お問い合わせ内容をご記入ください..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-400 text-white font-medium px-6 py-3.5 rounded-xl transition-colors"
              >
                {status === "sending" ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    送信中...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    送信する
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
