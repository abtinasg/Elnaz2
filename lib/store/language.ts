import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Locale } from "@/types";

interface LanguageState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (fa: string, en: string) => string;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      locale: "fa",

      setLocale: (locale) => {
        set({ locale });
        // Update HTML dir attribute
        if (typeof document !== "undefined") {
          document.documentElement.setAttribute("lang", locale);
          document.documentElement.setAttribute("dir", locale === "fa" ? "rtl" : "ltr");
        }
      },

      t: (fa, en) => {
        return get().locale === "fa" ? fa : en;
      },
    }),
    {
      name: "language-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
