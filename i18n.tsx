import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'mk' | 'en';
export const LANGS: Lang[] = ['mk', 'en'];

/** Text in every supported language. */
export type LText = Record<Lang, string>;

const STORAGE_KEY = 'lang';

const detectLang = (): Lang => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'mk' || saved === 'en') return saved;
  const browser = (navigator.languages?.[0] || navigator.language || '').toLowerCase();
  return browser.startsWith('mk') ? 'mk' : 'en';
};

/** Interface strings shared by every case. */
export const UI = {
  topSecret: { mk: 'СТРОГО ДОВЕРЛИВО', en: 'TOP SECRET' },
  assignedTo: { mk: 'ДОДЕЛЕНО: ИНСПЕКТОР ВИКТОР НИКОЛОВ', en: 'ASSIGNED: INSPECTOR VIKTOR NIKOLOV' },
  migraine: { mk: 'МИГРЕНАТА НА ВИКТОР', en: "VIKTOR'S MIGRAINE" },
  confidential: { mk: 'ДОВЕРЛИВО', en: 'CONFIDENTIAL' },
  department: { mk: 'Одд. Тешки Кривични Дела', en: 'Major Crimes Division' },
  startInvestigation: { mk: 'ЗАПОЧНИ ИСТРАГА', en: 'START INVESTIGATION' },
  installQuestion: { mk: 'Инсталирај ја апликацијата на телефонот?', en: 'Install the app on your phone?' },
  yes: { mk: 'ДА', en: 'YES' },
  no: { mk: 'НЕ', en: 'NO' },
  newEvidence: { mk: 'НОВ ДОКАЗ', en: 'NEW EVIDENCE' },
  mapUpdated: { mk: 'КАРТАТА АЖУРИРАНА: НОВА ЛОКАЦИЈА ИДЕНТИФИКУВАНА', en: 'MAP UPDATED: NEW LOCATION IDENTIFIED' },
  searchDone: { mk: 'Пребарувањето завршено. Нема нови докази.', en: 'Search complete. No new evidence.' },
  nowPlaying: { mk: 'СЕ ПУШТА', en: 'NOW PLAYING' },
  migraineReduced: { mk: 'МИГРЕНАТА НАМАЛЕНА', en: 'MIGRAINE REDUCED' },
  caseSolved: { mk: 'СЛУЧАЈ РЕШЕН', en: 'CASE CLOSED' },
  caseCold: { mk: 'СЛУЧАЈОТ ОЛАДИ', en: 'THE CASE WENT COLD' },
  reopen: { mk: 'ПОВТОРНО ОТВОРИ ДОСИЕ', en: 'REOPEN THE FILE' },
  endConversation: { mk: 'ЗАВРШИ РАЗГОВОР', en: 'END CONVERSATION' },
  searchArea: { mk: 'ПРЕБАРАЈ ОБЛАСТ', en: 'SEARCH AREA' },
  talkTo: { mk: 'РАЗГОВАРАЈ СО', en: 'TALK TO' },
  question: { mk: 'ИСПРАШАЈ', en: 'QUESTION' },
  exploreLocations: { mk: 'Истражи локации', en: 'Explore locations' },
  evidenceLocker: { mk: 'Трезор за докази', en: 'Evidence locker' },
  noEvidence: { mk: 'Нема собрани докази', en: 'No evidence collected' },
  fileWarrant: { mk: 'ПОДНЕСИ НАЛОГ', en: 'FILE WARRANT' },
  finalDossier: { mk: 'ФИНАЛНО ДОСИЕ ЗА АПСЕЊЕ', en: 'FINAL ARREST DOSSIER' },
  pickSuspectMotiveWeapon: { mk: 'Избери осомничен, мотив и оружје.', en: 'Choose a suspect, a motive and a weapon.' },
  suspectId: { mk: 'ID НА ОСОМНИЧЕН', en: 'SUSPECT ID' },
  motive: { mk: 'МОТИВ', en: 'MOTIVE' },
  evidenceWeapon: { mk: 'ДОКАЗ (ОРУЖЈЕ)', en: 'EVIDENCE (WEAPON)' },
  choose: { mk: '-- ИЗБЕРИ --', en: '-- SELECT --' },
  cancel: { mk: 'ОТКАЖИ', en: 'CANCEL' },
  executeWarrant: { mk: 'ИЗВРШИ НАЛОГ', en: 'EXECUTE WARRANT' },
  language: { mk: 'Јазик', en: 'Language' },
} satisfies Record<string, LText>;

interface I18n {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (text: LText) => string;
}

const I18nContext = createContext<I18n | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(detectLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    localStorage.setItem(STORAGE_KEY, l);
    setLangState(l);
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: (text) => text[lang] }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = (): I18n => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
};

/** MK / EN switch. */
export const LangToggle: React.FC<{ tone?: 'paper' | 'dark'; className?: string }> = ({ tone = 'dark', className = '' }) => {
  const { lang, setLang, t } = useI18n();
  const styles = tone === 'paper'
    ? { box: 'border-black/30 text-zinc-900', active: 'bg-zinc-900 text-[#e6dcc5]' }
    : { box: 'border-zinc-700 text-zinc-300', active: 'bg-amber-600 text-black' };
  return (
    <div className={`flex border text-[9px] font-bold ${styles.box} ${className}`} role="group" aria-label={t(UI.language)}>
      {LANGS.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`px-2 py-1 uppercase ${lang === l ? styles.active : 'opacity-60 hover:opacity-100'}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
};
