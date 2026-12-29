export const translations = {
  bn: {
    features: "ফিচারসমূহ",
    pricing: "মূল্য",
    about: "আমাদের সম্পর্কে",
    contact: "যোগাযোগ",
    login: "লগইন",
    getStarted: "শুরু করুন",
  },

  en: {
    features: "Features",
    pricing: "Pricing",
    about: "About Us",
    contact: "Contact",
    login: "Login",
    getStarted: "Get Started",
  },
};

export function getTranslation(language: "bn" | "en") {
  return translations[language];
}