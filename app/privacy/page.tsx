import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy — Chapterly",
  description: "How Chapterly collects, uses, and protects your data.",
};

export default function PrivacyPolicy() {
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
        <article className="bg-white rounded-3xl border border-stone-200/80 shadow-xs p-7 sm:p-10 md:p-12">
          <header className="mb-10 pb-8 border-b border-stone-100">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-stone-400 mb-2">
              Legal
            </p>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-950 mb-3">
              Privacy Policy
            </h1>
            <p className="text-sm text-stone-500 font-medium">
              Last updated: December 25, 2026
            </p>
          </header>

          <div className="space-y-8 text-stone-600 leading-relaxed text-[15.5px]">
            <section>
              <p>
                Thank you for using{" "}
                <strong className="text-stone-900">Chapterly</strong>. Your
                privacy matters to us. This Privacy Policy explains what
                information we collect, how we use it, and the controls you have
                when using the Chapterly iOS and iPadOS application and website
                (&ldquo;Chapterly,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
                &ldquo;our&rdquo;).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                1. Information We Collect
              </h2>
              <p className="mb-3">
                We collect only what is necessary to provide and sync your
                reading library:
              </p>
              <ul className="list-disc pl-5 space-y-2 marker:text-stone-400">
                <li>
                  <strong className="text-stone-900">Account Information:</strong>{" "}
                  Your email address and optional display name (managed securely
                  through Clerk authentication).
                </li>
                <li>
                  <strong className="text-stone-900">Your Reading Content:</strong>{" "}
                  Books, page counts, reading progress, goal dates, reading
                  activity logs, saved quotes/highlights, and any book cover
                  photos you choose to upload (stored in Convex cloud storage so
                  your library syncs across your iPhone and iPad).
                </li>
                <li>
                  <strong className="text-stone-900">
                    Optional Device Permissions:
                  </strong>{" "}
                  Camera and Photo Library access (only when you choose to add a
                  book cover photo), and Microphone / Speech Recognition access
                  (only when you tap Voice-to-Text to dictate a quote).
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                2. How We Use Your Information
              </h2>
              <ul className="list-disc pl-5 space-y-2 marker:text-stone-400">
                <li>Authenticate your account and sync your library across devices.</li>
                <li>Display your reading progress, streaks, and saved highlights.</li>
                <li>Respond to support requests you send directly to us.</li>
              </ul>
              <p className="mt-4 p-4 rounded-2xl bg-[#FAF9F6] border border-stone-200/70 text-sm">
                We <strong className="text-stone-900">never</strong> sell, rent,
                or share your personal data or reading library with advertisers
                or data brokers.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                3. No Ad Tracking or Location Data
              </h2>
              <p>
                Chapterly does not use third-party advertising SDKs, cross-app
                tracking, or geolocation collection. On our marketing website
                (chapterly.xyz), we use privacy-friendly, cookieless Vercel
                Analytics solely to understand aggregate page visits.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                4. Subscriptions &amp; Purchases
              </h2>
              <p>
                If you purchase an optional subscription or in-app upgrade
                through the Apple App Store, payment processing is handled
                exclusively by Apple. We do not receive or store your credit
                card or billing information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                5. Account &amp; Data Deletion
              </h2>
              <p>
                You can permanently delete your account at any time inside the
                app under{" "}
                <strong className="text-stone-900">
                  Profile &rarr; Delete Account
                </strong>
                . Deleting your account permanently removes your profile, books,
                quotes, and reading activity from our servers. You may also
                request deletion by emailing us below.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                6. Data Security &amp; Children&apos;s Privacy
              </h2>
              <p className="mb-3">
                We use industry-standard encryption in transit (HTTPS/TLS) and
                reputable cloud infrastructure (Clerk and Convex) to safeguard
                your data.
              </p>
              <p>
                Chapterly is intended for users aged{" "}
                <strong className="text-stone-900">13 and older</strong>. We do
                not knowingly collect personal data from children under 13.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                7. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy as Chapterly evolves. Material
                updates will be reflected by the &ldquo;Last updated&rdquo; date
                at the top of this page.
              </p>
            </section>

            <section className="pt-6 border-t border-stone-100">
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                8. Contact Us
              </h2>
              <p className="mb-4">
                Questions about your privacy or data? Reach out anytime:
              </p>
              <a
                href="mailto:chapterly01@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-950 text-white text-sm font-semibold hover:bg-stone-800 transition-colors"
              >
                <Mail className="w-4 h-4" />
                chapterly01@gmail.com
              </a>
            </section>
          </div>
        </article>

        <footer className="mt-8 text-center text-xs text-stone-400 flex items-center justify-center gap-4">
          <span>© {new Date().getFullYear()} Chapterly</span>
          <span>·</span>
          <Link href="/terms" className="hover:text-stone-700">
            Terms of Use
          </Link>
          <span>·</span>
          <Link href="/support" className="hover:text-stone-700">
            Support
          </Link>
        </footer>
      </main>
    </div>
  );
}
