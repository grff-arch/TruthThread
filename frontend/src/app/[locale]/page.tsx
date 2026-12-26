
import {Link} from "@/i18n/navigation";
import {useTranslations} from "next-intl";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const difficulties = ["Easy", "Medium", "Hard", "Expert"];

export default function Home() {
  const t = useTranslations("HomePage");

  return (
    <main className="min-h-screen bg-[#090A0D] text-[#E5E5E5]">

      {/* HEADER */}
      <header className="flex items-center justify-between border-b border-white/5 px-8 py-6">

        <Link href="/" className="text-xl font-bold tracking-[0.25em]">
          TRUTH <span className="text-[#762B32]">THREAD</span>
        </Link>

        <nav className="hidden gap-8 text-sm text-gray-500 md:flex">
          <Link href="/" className="transition hover:text-white">
            {t("home")}
          </Link>

          <Link href="/cases" className="transition hover:text-white">
            {t("cases")}
          </Link>

          <Link href="/how-to-play" className="transition hover:text-white">
            {t("howToPlay")}
          </Link>

          <Link href="/about" className="transition hover:text-white">
            {t("about")}
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />

          <Link
            href="/login"
            className="rounded-md border border-[#762B32] px-5 py-2.5 text-sm transition hover:bg-[#762B32]/20"
          >
            {t("signIn")}
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section
        className="relative overflow-hidden border-b border-white/10"
        style={{
          backgroundImage: "url('/city-noir.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090A0D] via-[#090A0D]/85 to-[#090A0D]/30" />

        <div className="relative mx-auto max-w-6xl px-8 py-32">

          <p className="mb-6 text-xs uppercase tracking-[0.45em] text-[#98565B]">
            {t("eyebrow")}
          </p>

          <h2 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            {t("title")}

            <span className="block text-[#8B343C]">
              {t("subtitle")}
            </span>
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
            {t("description")}
          </p>

          <Link
            href="/cases"
            className="mt-10 inline-block rounded-md bg-[#762B32] px-8 py-4 text-sm font-semibold transition hover:bg-[#913B43]"
          >
            {t("explore")} →
          </Link>

        </div>
      </section>

      {/* DIFFICULTY SECTION */}
      <section className="mx-auto max-w-6xl px-8 py-20">

        <div className="mb-8">

          <p className="text-xs uppercase tracking-[0.3em] text-gray-600">
            {t("difficultySubtitle")}
          </p>

          <h3 className="mt-3 text-2xl font-bold">
            {t("difficultyTitle")}
          </h3>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {difficulties.map((level) => (

            <div
              key={level}
              className="rounded-lg border border-white/5 bg-[#11141A] p-7 transition hover:border-[#762B32]"
            >

              <p className="text-xl font-semibold">
                {level}
              </p>

              <p className="mt-3 text-sm text-gray-600">
                {t("difficultyDescription")}
              </p>

            </div>

          ))}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 px-8 py-8">

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs tracking-wider text-gray-600 md:flex-row">

          <p>
            © 2026 TRUTH THREAD. ALL RIGHTS RESERVED.
          </p>

          <p>
            {t("footerSlogan")}
          </p>

        </div>

      </footer>

    </main>
  );
}
