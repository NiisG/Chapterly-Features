import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Use — Chapterly",
  description: "Terms and Conditions for using Chapterly on iPhone and iPad.",
};

export default function TermsOfUse() {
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
              Terms of Use
            </h1>
            <p className="text-sm text-stone-500 font-medium">
              Last updated: December 25, 2026
            </p>
          </header>

          <div className="space-y-8 text-stone-600 leading-relaxed text-[15.5px]">
            <section>
              <p>
                Welcome to <strong className="text-stone-900">Chapterly</strong>.
                These Terms of Use (&ldquo;Terms&rdquo;) govern your access to
                and use of the Chapterly mobile application on iOS and iPadOS
                and the Chapterly website (chapterly.xyz). By creating an
                account or using Chapterly, you agree to these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                1. Description of Service
              </h2>
              <p>
                Chapterly is a personal reading companion that lets you organize
                books, track reading progress and streaks, capture quotes via
                text or voice dictation, upload custom book covers, use focus
                timers, and share quote cards.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                2. Eligibility &amp; Accounts
              </h2>
              <ul className="list-disc pl-5 space-y-2 marker:text-stone-400">
                <li>You must be at least 13 years old to use Chapterly.</li>
                <li>
                  You are responsible for maintaining the confidentiality of
                  your account credentials.
                </li>
                <li>
                  You may delete your account and associated data at any time
                  from <strong className="text-stone-900">Profile &rarr; Delete Account</strong>.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                3. Your Content
              </h2>
              <p className="mb-3">
                You retain full ownership of all books, notes, quotes, and
                images you save in Chapterly. You grant us a limited license
                solely to store, sync, and display your content to you within
                the app.
              </p>
              <p>
                You agree not to upload unlawful, infringing, or abusive
                content.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                4. Subscriptions &amp; In-App Purchases
              </h2>
              <p>
                Chapterly may offer optional paid subscriptions or upgrades
                (&ldquo;Chapterly Pro&rdquo;) via the Apple App Store. Where
                applicable, payment is charged to your Apple Account at
                confirmation of purchase. Subscriptions automatically renew
                unless canceled at least 24 hours before the end of the current
                billing period in your Apple Account Settings. Refunds are
                managed by Apple in accordance with App Store policies.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                5. Intellectual Property
              </h2>
              <p>
                All rights, title, and interest in the Chapterly software,
                brand, logo, and design belong to Nishant Gautam / Chapterly.
                You may not copy, modify, distribute, or reverse-engineer the
                app.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                6. Privacy
              </h2>
              <p>
                Your use of Chapterly is also governed by our{" "}
                <Link
                  href="/privacy"
                  className="text-stone-950 font-semibold underline underline-offset-4 hover:text-stone-600"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                7. Disclaimer &amp; Limitation of Liability
              </h2>
              <p>
                Chapterly is provided &ldquo;as is&rdquo; and &ldquo;as
                available&rdquo; without warranties of any kind. To the maximum
                extent permitted by law, Chapterly and its developer are not
                liable for any indirect, incidental, or consequential damages,
                including loss of data or inability to access the service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                8. Changes to These Terms
              </h2>
              <p>
                We may update these Terms periodically. Continued use of
                Chapterly after changes are posted constitutes acceptance of the
                updated Terms.
              </p>
            </section>

            <section className="pt-6 border-t border-stone-100">
              <h2 className="text-xl font-bold text-stone-950 mb-3">
                9. Contact
              </h2>
              <p className="mb-4">
                Have questions or feedback about these Terms? Contact us at:
              </p>
              <a
                href="mailto:gautamniish@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-950 text-white text-sm font-semibold hover:bg-stone-800 transition-colors"
              >
                <Mail className="w-4 h-4" />
                gautamniish@gmail.com
              </a>
            </section>
          </div>
        </article>

        <footer className="mt-8 text-center text-xs text-stone-400 flex items-center justify-center gap-4">
          <span>© {new Date().getFullYear()} Chapterly</span>
          <span>·</span>
          <Link href="/privacy" className="hover:text-stone-700">
            Privacy Policy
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
