"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "fr" | "ar";

export interface Translations {
  topBanner: string;
  nav: {
    nouveautes: string;
    bijoux: string;
    creations: string;
    collections: string;
    savoirFaire: string;
    surMesure: string;
    moissanite: string;
    notreHistoire: string;
    guideTaille: string;
    livraison: string;
    contact: string;
  };
  search: {
    placeholder: string;
    title: string;
    noResults: string;
    quickLinks: string;
  };
  manifesto: {
    lead: string;
    body: string;
  };
  bestsellers: {
    title: string;
    viewAll: string;
    currency: string;
    collectionsTitle: string;
    exploreAll: string;
    collectionLabel: string;
    sectionTitle: string;
    viewJewel: string;
  };
  footer: {
    tagline: string;
    boutique: {
      title: string;
      all: string;
      news: string;
      rings: string;
      necklaces: string;
      custom: string;
    };
    service: {
      title: string;
      delivery: string;
      sizeGuide: string;
      orderInstagram: string;
      orderWhatsApp: string;
    };
    maison: {
      title: string;
      savoirFaire: string;
      instagram: string;
    };
    bottom: {
      rights: string;
      legal: string;
      privacy: string;
      payment: string;
    };
  };
  common: {
    orderWhatsApp: string;
    orderInstagram: string;
    viewCollection: string;
    currency: string;
    freeDelivery: string;
    certifiedSilver: string;
    cashOnDelivery: string;
  };
}

const translations: Record<Language, Translations> = {
  fr: {
    topBanner: "Livraison disponible dans les 58 wilayas ✦ Paiement à la réception",
    nav: {
      nouveautes: "Nouveautés",
      bijoux: "Bijoux",
      creations: "Créations",
      collections: "Collections",
      savoirFaire: "Notre savoir-faire",
      surMesure: "Sur-Mesure",
      moissanite: "La Moissanite",
      notreHistoire: "Notre Histoire",
      guideTaille: "Guide des tailles",
      livraison: "Livraison & Paiement",
      contact: "Contact",
    },
    search: {
      placeholder: "Rechercher une bague, un collier, une pierre...",
      title: "Rechercher un bijou",
      noResults: "Aucun bijou ne correspond à votre recherche.",
      quickLinks: "Suggestions rapides :",
    },
    manifesto: {
      lead: "Bienvenue dans une nouvelle dimension joaillière.",
      body: "Celestia allie design méticuleux, artisanat d'exception et métaux précieux pour élever votre style et éveiller vos sens.",
    },
    bestsellers: {
      title: "BEST-SELLERS",
      viewAll: "Voir tous les bijoux",
      currency: "DA",
      collectionsTitle: "COLLECTIONS",
      exploreAll: "Tout explorer",
      collectionLabel: "Collection",
      sectionTitle: "Le bijou pensé comme une œuvre d'art à porter",
      viewJewel: "Voir le bijou",
    },
    footer: {
      tagline: "Chaque pièce est une fusion de matières précieuses et d'une vision contemporaine.",
      boutique: {
        title: "La boutique",
        all: "Tous les bijoux",
        news: "Nouveautés",
        rings: "Bagues",
        necklaces: "Colliers & Pendentifs",
        custom: "Collection Sur-Mesure",
      },
      service: {
        title: "À votre service",
        delivery: "Livraison 58 wilayas",
        sizeGuide: "Guide des tailles",
        orderInstagram: "Commander sur Instagram",
        orderWhatsApp: "Commander sur WhatsApp",
      },
      maison: {
        title: "La maison CELESTIA",
        savoirFaire: "Notre savoir-faire",
        instagram: "Instagram Officiel",
      },
      bottom: {
        rights: "© 2026 CELESTIA · Haute Joaillerie Algérie",
        legal: "Argent 925 Rhodié",
        privacy: "Moissanite VVS1",
        payment: "Livraison 58 wilayas (Anderson) · Paiement main à main",
      },
    },
    common: {
      orderWhatsApp: "Commander via WhatsApp",
      orderInstagram: "Commander sur Instagram DM",
      viewCollection: "Découvrir la Collection",
      currency: "DA",
      freeDelivery: "Livraison 58 wilayas",
      certifiedSilver: "Argent 925 certifié",
      cashOnDelivery: "Paiement à la réception",
    },
  },
  ar: {
    topBanner: "التوصيل متوفر لـ 58 ولاية ✦ الدفع عند الاستلام",
    nav: {
      nouveautes: "الجديد",
      bijoux: "مجوهرات",
      creations: "إبداعاتنا",
      collections: "تشكيلات",
      savoirFaire: "حرفتنا اليدوية",
      surMesure: "تفصيل حسب الطلب",
      moissanite: "المويسانيت",
      notreHistoire: "قصتنا",
      guideTaille: "دليل المقاسات",
      livraison: "التوصيل والدفع",
      contact: "تواصل معنا",
    },
    search: {
      placeholder: "ابحثي عن خاتم، قلادة، حجر كريم...",
      title: "البحث عن قطعة مجوهرات",
      noResults: "لم يتم العثور على أي قطعة مطابقة لبحثك.",
      quickLinks: "اقتراحات سريعة :",
    },
    manifesto: {
      lead: "مرحباً بكم في بُعد جديد للصياغة الراقية.",
      body: "تجمع سيليستيا بين التصميم المتقن، الحرفية الاستثنائية والمعادن الثمينة لترتقي بأناقتكِ وتوقظ حواسكِ.",
    },
    bestsellers: {
      title: "الأكثر مبيعاً",
      viewAll: "عرض كل المجوهرات",
      currency: "د.ج",
      collectionsTitle: "التشكيلات",
      exploreAll: "استكشاف الكل",
      collectionLabel: "تشكيلة",
      sectionTitle: "نصنع المجوهرات كفن للارتداء",
      viewJewel: "عرض القطعة",
    },
    footer: {
      tagline: "كل قطعة هي انسجام بين المعادن الثمينة والرؤية المعاصرة.",
      boutique: {
        title: "المتجر",
        all: "جميع المجوهرات",
        news: "أحدث الإبداعات",
        rings: "الخواتم",
        necklaces: "القلائد",
        custom: "تشكيلة حسب الطلب",
      },
      service: {
        title: "في خدمتكم",
        delivery: "التوصيل لـ 58 ولاية",
        sizeGuide: "دليل المقاسات",
        orderInstagram: "الطلب عبر انستغرام",
        orderWhatsApp: "الطلب عبر واتساب",
      },
      maison: {
        title: "دار سيليستيا",
        savoirFaire: "حرفتنا اليدوية",
        instagram: "حساب انستغرام الرسمي",
      },
      bottom: {
        rights: "© 2026 سيليستيا · صياغة راقية في الجزائر",
        legal: "فضة عيار 925 مطلية بالروديوم",
        privacy: "مويسانيت VVS1 معتمد",
        payment: "توصيل لـ 58 ولاية مع أندرسون · الدفع يد بيد",
      },
    },
    common: {
      orderWhatsApp: "طلب عبر واتساب",
      orderInstagram: "طلب عبر انستغرام",
      viewCollection: "استكشاف التشكيلة",
      currency: "د.ج",
      freeDelivery: "توصيل لـ 58 ولاية",
      certifiedSilver: "فضة 925 معتمدة",
      cashOnDelivery: "الدفع عند الاستلام",
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType>({
  language: "fr",
  setLanguage: () => {},
  t: translations.fr,
  dir: "ltr",
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState<Language>("fr");

  useEffect(() => {
    const saved = localStorage.getItem("celestia_lang") as Language;
    if (saved && (saved === "fr" || saved === "ar")) {
      setLanguageState(saved);
      document.documentElement.lang = saved === "ar" ? "ar-DZ" : "fr-DZ";
      document.documentElement.dir = saved === "ar" ? "rtl" : "ltr";
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("celestia_lang", lang);
    document.documentElement.lang = lang === "ar" ? "ar-DZ" : "fr-DZ";
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
        dir,
      }}
    >
      <div dir={dir} className={language === "ar" ? "font-sans arabic-mode" : ""}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

