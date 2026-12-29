"use client";

import { useLanguageStore } from "@/stores/language-store";

export default function LanguageSwitcher() {
  const language = useLanguageStore((state) => state.language);
  const setLanguage = useLanguageStore((state) => state.setLanguage);

  return (
    <button
      onClick={() => setLanguage(language === "bn" ? "en" : "bn")}
      className="rounded-lg border px-3 py-2 text-sm font-medium"
    >
      {language === "bn" ? "English" : "বাংলা"}
    </button>
  );
}