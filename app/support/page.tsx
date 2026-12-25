import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MessageCircle, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Support — Chapterly",
  description: "Get help with Chapterly on iPhone and iPad.",
};

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <nav className="sticky top-0 bg-white/80 backdrop-blur-xl border-b border-stone-200/80 z-50 h-16">
        <div className="max-w-3xl mx-auto px-4 h-full flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-950 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/chapterly-logo.png"
              alt="Chapterly"
              className="w-7 h-7 rounded-lg object-cover"
            />
            <span className="font-bold text-base">Chapterly</span>
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-12 md:py-16">
        <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xs p-7 sm:p-10 md:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-stone-400 mb-2">
            Help Center
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-950 mb-4">
            Chapterly Support
          </h1>
          <p className="text-stone-600 text-base md:text-lg leading-relaxed mb-10">
            Need help with your library, syncing across iPhone and iPad, or have
            a feature idea? We read every message and usually reply within 24
            hours.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <a
              href="mailto:chapterly01@gmail.com?subject=Chapterly%20Support"
              className="p-6 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 hover:border-stone-400 transition-colors flex flex-col gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-stone-950 text-white flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-stone-950 mb-1">Email Support</h2>
                <p className="text-sm text-stone-600">chapterly01@gmail.com</p>
              </div>
            </a>

            <a
              href="https://x.com/Chapterly_"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 hover:border-stone-400 transition-colors flex flex-col gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-stone-950 text-white flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-stone-950 mb-1">X / Twitter</h2>
                <p className="text-sm text-stone-600">@Chapterly_</p>
              </div>
            </a>
          </div>

          <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200/70 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-stone-700 shrink-0 mt-0.5" />
            <div className="text-sm text-stone-600 leading-relaxed">
              <strong className="text-stone-900">Account Deletion:</strong> You
              can permanently delete your account and all data anytime inside
              Chapterly under{" "}
              <strong className="text-stone-900">Profile &rarr; Delete Account</strong>
              , or email us and we will process it for you.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
