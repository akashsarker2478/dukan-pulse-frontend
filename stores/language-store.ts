
import { create } from "zustand";

type Language = "bn" | "en";

type LanguageStore = {
  language: Language;
  setLanguage: (language: Language) => void;
};

export const useLanguageStore = create<LanguageStore>((set) => ({
  language: "bn",

  setLanguage: (language) => set({ language }),
})); 