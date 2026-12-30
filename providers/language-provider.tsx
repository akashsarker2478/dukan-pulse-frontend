
"use client";

import { useEffect, useState } from "react";
import { useLanguageStore } from "@/stores/language-store";

export default function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const unsubscribe =
      useLanguageStore.persist.onFinishHydration(() => {
        setIsHydrated(true);
      });

    if (useLanguageStore.persist.hasHydrated()) {
      queueMicrotask(() => {
        setIsHydrated(true);
      });
    }

    return unsubscribe;
  }, []);

  return (
    <div
      className="contents"
      style={{
        visibility: isHydrated ? "visible" : "hidden",
      }}
    >
      {children}
    </div>
  );
}
