
import { create } from "zustand";
import { persist } from "zustand/middleware";

type Language = "bn" | "en";

type LanguageStore = {
  language: Language;
  setLanguage: (language: Language) => void;
};

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set) => ({
      language: "bn",

      setLanguage: (language) => set({ language }),
    }),
    {
      name: "dokanpulse-language",
    },
  ),
);
