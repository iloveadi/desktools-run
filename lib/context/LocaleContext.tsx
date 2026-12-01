"use client";

/**
 * lib/context/LocaleContext.tsx
 * ─────────────────────────────────────────────────────────────
 * Global locale state for desktools.run.
 *
 * - Provides { locale, setLocale, t } to all child components
 * - `t(key)` returns the translated string for the current locale
 * - Persists the selected language to localStorage
 */

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { translations, type Locale, type Translations } from "@/lib/i18n";

const TOOL_TITLE_KEY_MAP: Record<string, string> = {
  "background-remover": "backgroundRemover.title",
  "base64": "base64.title",
  "color-converter": "colorGen.title",
  "cron-parser": "cronParser.title",
  "csv-to-json": "csvToJson.title",
  "exif-remover": "exifRemover.title",
  "favicon-generator": "faviconGen.title",
  "hash-generator": "hashGen.title",
  "image-compress": "imageCompress.title",
  "image-converter": "imageConverter.title",
  "image-resizer": "imageResizer.title",
  "image-to-pdf": "imageToPdf.title",
  "image-watermark": "imageWatermark.title",
  "json-formatter": "jsonFormatter.title",
  "jwt-decoder": "jwtDecoder.title",
  "markdown-preview": "markdownPreview.title",
  "password-generator": "passwordGen.title",
  "pdf-compress": "pdfCompress.title",
  "pdf-merger": "pdfMerger.title",
  "pdf-protect": "pdfProtect.title",
  "pdf-split": "pdfSplit.title",
  "pdf-unlock": "pdfUnlock.title",
  "qr-generator": "qrGenerator.title",
  "regex-tester": "regexTester.title",
  "text-case": "textCase.title",
  "text-diff": "textDiff.title",
  "unit-converter": "unitConverter.title",
  "url-encoder": "urlEncoder.title",
  "word-count": "wordCount.title",
};

// ── Context shape ──────────────────────────────────────────────
interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: keyof Translations) => string;
}

// ── Create context ─────────────────────────────────────────────
const LocaleContext = createContext<LocaleContextValue>({
  locale: "ko",
  setLocale: () => {},
  t: (key) => translations.ko[key] || translations.en[key] || key,
});

function detectSystemLocale(): Locale {
  if (typeof window === "undefined" || !navigator) return "ko";

  const languages = navigator.languages || [
    navigator.language || (navigator as any).userLanguage,
  ];
  for (const lang of languages) {
    if (!lang) continue;
    const lower = lang.toLowerCase();
    if (lower.startsWith("ko")) return "ko";
    if (lower.startsWith("ja")) return "ja";
    if (lower.startsWith("zh")) return "zh";
    if (lower.startsWith("es")) return "es";
    if (lower.startsWith("fr")) return "fr";
    if (lower.startsWith("en")) return "en";
  }
  return "ko";
}

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "ko";
  try {
    const saved = localStorage.getItem("desktools-locale") as Locale | null;
    if (saved && saved in translations) {
      return saved;
    }
    return detectSystemLocale();
  } catch {
    return "ko";
  }
}

// ── Provider ───────────────────────────────────────────────────
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ko");
  const pathname = usePathname();

  useEffect(() => {
    // Sync html lang attribute and state on mount if needed
    const initial = getInitialLocale();
    setLocaleState(initial);
    if (typeof document !== "undefined") {
      document.documentElement.lang = initial;
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    localStorage.setItem("desktools-locale", next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
  }, []);

  // Translate function — falls back to English if key missing
  const t = useCallback(
    (key: keyof Translations): string => {
      return translations[locale]?.[key] || translations.en[key] || key;
    },
    [locale]
  );

  // Dynamically update document.title for tool pages when locale/route changes
  // Guard with MutationObserver against Next.js hydration overwriting <title> back to English
  useEffect(() => {
    if (typeof document === "undefined" || !pathname) return;
    const match = pathname.match(/^\/tools\/([^/]+)\/?$/);
    if (!match) return;
    const slug = match[1];
    const titleKey = TOOL_TITLE_KEY_MAP[slug];
    if (!titleKey) return;

    const translatedTitle = t(titleKey);
    if (!translatedTitle || translatedTitle === titleKey) return;

    const expectedTitle = `${translatedTitle} | desktools.run`;
    let isUpdating = false;

    const applyTitle = () => {
      if (isUpdating || document.title === expectedTitle) return;
      isUpdating = true;
      document.title = expectedTitle;
      isUpdating = false;
    };

    applyTitle();

    const observer = new MutationObserver(() => {
      applyTitle();
    });
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      observer.disconnect();
    };
  }, [locale, pathname, t]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────────────────
export function useLocale() {
  return useContext(LocaleContext);
}
