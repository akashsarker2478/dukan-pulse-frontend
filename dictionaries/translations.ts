
export const translations = {
  bn: {
    features: "ফিচারসমূহ",
    pricing: "মূল্য",
    about: "আমাদের সম্পর্কে",
    contact: "যোগাযোগ",
    login: "লগইন",
    getStarted: "শুরু করুন",

    hero: {
      title: "আপনার ব্যবসা, এখন আরও স্মার্ট।",
      subtitle: "বিক্রি থেকে লাভ—সব এক জায়গায়।",
      description:
        "আপনার দোকানের POS, Inventory এবং বাকি ব্যবস্থাপনা করুন একটি প্ল্যাটফর্ম থেকেই।",

      primaryButton: "শুরু করুন",
      demoButton: "Live Demo দেখুন",

      dashboardTitle: "আপনার ব্যবসার চিত্র",
      dashboardLabel: "ডেমো প্রিভিউ",

      sales: {
        title: "আজকের বিক্রি",
        description: "আজকের মোট বিক্রি",
      },

      profit: {
        title: "আজকের লাভ",
        description: "আজকের মোট আনুমানিক লাভ",
      },

      dueCollection: {
        title: "বাকি আদায়",
        description: "আজকের মোট বাকি আদায়",
      },

      notification: {
        title: "নতুন নোটিফিকেশন",
        badge: "নতুন",
        message: "বাকি পরিশোধ হয়েছে",
        description: "একজন কাস্টমার বাকি পরিশোধ করেছেন।",
      },
    },
  },

  en: {
    features: "Features",
    pricing: "Pricing",
    about: "About Us",
    contact: "Contact",
    login: "Login",
    getStarted: "Get Started",

    hero: {
      title: "Your Business, Now Smarter.",
      subtitle: "From Sales to Profit — All in One Place.",
      description:
        "Manage your shop's POS, inventory, and due payments from a single platform.",

      primaryButton: "Get Started",
      demoButton: "Explore Live Demo",

      dashboardTitle: "Your Business Overview",
      dashboardLabel: "Demo Preview",

      sales: {
        title: "Today's Sales",
        description: "Total sales today",
      },

      profit: {
        title: "Today's Profit",
        description: "Estimated profit today",
      },

      dueCollection: {
        title: "Due Collection",
        description: "Total due collected today",
      },

      notification: {
        title: "New Notification",
        badge: "New",
        message: "Due Payment Received",
        description: "A customer has paid their outstanding due.",
      },
    },
  },
};

export function getTranslation(language: "bn" | "en") {
  return translations[language];
}
