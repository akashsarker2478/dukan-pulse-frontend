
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
        "আপনার দোকানের POS, Inventory এবং বাকি ব্যবস্থাপনা করুন একটি প্ল্যাটফর্ম থেকেই.",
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

    featuresSection: {
      badge: "আমাদের ফিচারসমূহ",
      title: "আপনার দোকানের সবকিছু",
      subtitle: "এখন এক জায়গায়।",
      description:
        "দৈনন্দিন বিক্রি থেকে শুরু করে স্টক, বাকি ও কর্মী ব্যবস্থাপনা—আপনার ব্যবসা পরিচালনার প্রয়োজনীয় সবকিছু এক প্ল্যাটফর্মে।",

      items: {
        pos: {
          title: "স্মার্ট POS",
          description:
            "সহজেই পণ্য বিক্রি করুন, অর্ডার তৈরি করুন এবং প্রতিটি বিক্রয়ের হিসাব রাখুন।",
        },

        inventory: {
          title: "ইনভেন্টরি ম্যানেজমেন্ট",
          description:
            "পণ্যের স্টক, ক্রয়মূল্য ও বিক্রয়মূল্য পরিচালনা করুন এবং স্টকের হিসাব রাখুন।",
        },

        due: {
          title: "বাকি ব্যবস্থাপনা",
          description:
            "কাস্টমারের বাকি হিসাব, পরিশোধ এবং বকেয়া টাকা সহজে পরিচালনা করুন।",
        },

        reports: {
          title: "বিক্রি ও লাভের রিপোর্ট",
          description:
            "দৈনিক বিক্রি, খরচ ও লাভের হিসাব দেখে ব্যবসার অবস্থা বুঝুন।",
        },

        staff: {
          title: "স্টাফ ম্যানেজমেন্ট",
          description:
            "কর্মীদের অ্যাকাউন্ট তৈরি করুন এবং তাদের দায়িত্ব অনুযায়ী Access নিয়ন্ত্রণ করুন।",
        },

        notifications: {
          title: "স্মার্ট নোটিফিকেশন",
          description:
            "গুরুত্বপূর্ণ ব্যবসায়িক আপডেট ও নোটিফিকেশন এক জায়গায় দেখুন।",
        },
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

    featuresSection: {
      badge: "Our Features",
      title: "Everything Your Shop Needs",
      subtitle: "In One Place.",
      description:
        "From daily sales to inventory, due payments, and staff management — manage your essential business operations from one platform.",

      items: {
        pos: {
          title: "Smart POS",
          description:
            "Sell products, create orders, and keep track of every transaction with ease.",
        },

        inventory: {
          title: "Inventory Management",
          description:
            "Manage products, purchase prices, selling prices, and keep track of your stock.",
        },

        due: {
          title: "Due Management",
          description:
            "Easily manage customer dues, payments, and outstanding balances.",
        },

        reports: {
          title: "Sales & Profit Reports",
          description:
            "Understand your business performance through daily sales, expenses, and profit reports.",
        },

        staff: {
          title: "Staff Management",
          description:
            "Create staff accounts and control access according to their responsibilities.",
        },

        notifications: {
          title: "Smart Notifications",
          description:
            "Keep important business updates and notifications in one place.",
        },
      },
    },
  },
};

export function getTranslation(language: "bn" | "en") {
  return translations[language];
}
