"use client";

import {useLocale} from "next-intl";
import {usePathname, useRouter} from "@/i18n/navigation";
import {useTransition} from "react";

const languages = [
  {code: "en", label: "EN"},
  {code: "ru", label: "RU"},
  {code: "de", label: "DE"},
  {code: "fr", label: "FR"},
  {code: "es", label: "ES"},
];

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function changeLanguage(newLocale: string) {
    startTransition(() => {
      router.replace(pathname, {locale: newLocale});
    });
  }

  return (
    <select
      value={locale}
      disabled={isPending}
      onChange={(event) => changeLanguage(event.target.value)}
      aria-label="Select language"
      className="rounded-md border border-white/10 bg-[#11141A] px-3 py-2 text-sm text-gray-400 outline-none"
    >
      {languages.map((language) => (
        <option key={language.code} value={language.code}>
          {language.label}
        </option>
      ))}
    </select>
  );
}