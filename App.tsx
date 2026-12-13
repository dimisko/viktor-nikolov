
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { LEVELS } from './levels.ts';
import { GameState, Level, NPC, DialogueNode, Clue, Location } from './types.ts';
import { LText, UI, useI18n, LangToggle } from './i18n.tsx';

// --- STYLED COMPONENTS ---

const Button: React.FC<{ 
  onClick: () => void; 
  children: React.ReactNode; 
  disabled?: boolean; 
  variant?: 'primary' | 'danger' | 'ghost' | 'success' | 'dossier' | 'paper';
  className?: string;
}> = ({ onClick, children, disabled, variant = 'primary', className = "" }) => {
  const baseStyles = "px-3 py-2 sm:px-4 sm:py-2 font-mono text-[10px] sm:text-xs transition-all duration-200 uppercase tracking-tighter border flex items-center gap-2 justify-center leading-tight";
  const variants = {
    primary: "bg-amber-900/20 text-amber-500 border-amber-900/50 hover:bg-amber-900/40",
    danger: "bg-red-900/20 text-red-500 border-red-900/50 hover:bg-red-900/40",
    success: "bg-green-900/20 text-green-500 border-green-900/50 hover:bg-green-900/40",
    ghost: "text-zinc-500 border-transparent hover:text-zinc-300 hover:border-zinc-800",
    dossier: "bg-zinc-800 text-zinc-300 border-zinc-700 hover:bg-zinc-700",
    paper: "bg-[#d9c5a3] text-black border-[#b09b78] hover:bg-[#c9b593]"
  };
  return (
    <button 
      onClick={onClick} 
      disabled={disabled} 
      className={`${baseStyles} ${variants[variant]} ${disabled ? 'opacity-20 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

// --- PERSISTENT IMAGE ASSETS ---

const DB_NAME = "viktor_nikolov_assets";
const DB_VERSION = 1;
const STORE_NAME = "images";

const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE_NAME);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

const getAsset = async (key: string): Promise<string | null> => {
  const db = await openDB();
  return new Promise((resolve) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => resolve(null);
  });
};

const setAsset = async (key: string, value: string): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put(value, key);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

const PersistentImage: React.FC<{ 
  assetKey: string; 
  source: string; 
  className?: string; 
  aspectRatio?: '1:1' | '16:9' | '4:3' | '9:16'
}> = ({ assetKey, source, className = "", aspectRatio = "1:1" }) => {
  return (
    <div className={`relative group ${className}`}>
      <img src={source} className={`w-full h-full object-cover grayscale brightness-75 contrast-125 group-hover:brightness-90 transition-all duration-700`} alt="Evidence" />
      <div className="absolute inset-0 bg-black/20 mix-blend-multiply pointer-events-none" />
      <div className="absolute inset-0 border border-white/10 pointer-events-none" />
    </div>
  );
};

// --- APP UI ---

const DossierHeader: React.FC<{ level: Level; migraine: number }> = ({ level, migraine }) => {
  const { t } = useI18n();
  const viktor = level.npcs['viktor'];
  return (
    <header className="bg-[#e6dcc5] text-zinc-900 border-b-2 border-[#b09b78] shadow-lg sticky top-0 z-[60] w-full">
      <div className="p-3 md:p-4 flex flex-col space-y-2">
        <div className="flex justify-between items-start gap-3">
          <div className="flex gap-3 items-center min-w-0">
            <div className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 bg-black/20 border border-black/10 overflow-hidden shadow-inner">
               <PersistentImage assetKey="npc_viktor" source={viktor.imageSource} className="w-full h-full" />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-1.5 py-0.5 bg-red-800 text-white text-[8px] font-bold shrink-0">{t(UI.topSecret)}</span>
                <h1 className="text-sm md:text-xl font-bold tracking-tighter uppercase truncate leading-tight">{t(level.title)}</h1>
              </div>
              <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest">{t(UI.assignedTo)}</p>
            </div>
          </div>
          
          <div className="shrink-0 flex flex-col items-end gap-1.5">
            <LangToggle tone="paper" />
            <p className="text-[7px] sm:text-[8px] font-bold uppercase tracking-widest text-zinc-600 mb-0.5 whitespace-nowrap">{t(UI.migraine)}</p>
            <div className="w-16 sm:w-24 h-1.5 sm:h-2 bg-black/10 border border-black/20 overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${migraine > 75 ? 'bg-red-700' : 'bg-amber-800'}`} 
                style={{ width: `${migraine}%` }}
              />
            </div>
          </div>
        </div>
        
        <div className="border-t border-black/10 pt-1.5">
          <p className="text-[10px] md:text-[11px] font-mono font-bold leading-snug opacity-80 text-zinc-800">
            {t(level.caseFile)}
          </p>
        </div>
      </div>
    </header>
  );
};

const IntroScreen: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  const { lang, t } = useI18n();
  return (
  <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center p-4 sm:p-8 space-y-8 animate-in fade-in duration-1000 overflow-y-auto">
    <div className="max-w-2xl w-full border border-zinc-800 p-6 sm:p-8 bg-zinc-900/30 space-y-6 my-auto">
      <div className="flex justify-between items-start border-b border-zinc-800 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 tracking-tighter">{t(UI.confidential)}</h2>
          <p className="text-[8px] sm:text-[10px] text-amber-600 uppercase tracking-widest">{t(UI.department)}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <LangToggle />
          <span className="text-zinc-600 font-mono text-[10px] sm:text-xs">
            LOG_{String(new Date().getMonth() + 1).padStart(2, '0')}-{new Date().getFullYear()}
          </span>
        </div>
      </div>
      
      <div className="space-y-4 font-mono text-[10px] sm:text-xs text-zinc-400 leading-relaxed max-h-[50vh] overflow-y-auto pr-2">
        {lang === 'mk' ? (<>
        <p><span className="text-zinc-100 font-bold uppercase">ПРОЛОГОТ:</span> Ти си млад детектив префрлен од Битола. Скопје е понасилно и мириса на стар пепел од цигари.</p>
        <p>Доделен си на <span className="text-zinc-100">Главниот Инспектор Виктор Николов</span>. Тој е легенда, но корупцијата му дала трајна, оневозможувачка мигрена.</p>
        <p><span className="text-red-600 font-bold uppercase">СЛУЧАЈОТ:</span> Петар Стојанов, претприемач, бил пронајден мртов во 3:00 наутро на Камен Мост. Оставен да го земе Вардар. Без сведоци.</p>
        <p>Виктор чека. Пази глава. <span className="text-zinc-100 font-bold uppercase underline">ВАЖНО:</span> Ако си заглавен или ти треба насока за докази, врати се во станицата и <span className="text-zinc-100 font-bold">РАЗГОВАРАЈ СО ВИКТОР</span> директно. Тој знае како дише овој град.</p>
        </>) : (<>
        <p><span className="text-zinc-100 font-bold uppercase">PROLOGUE:</span> You are a young detective transferred from Bitola. Skopje is more violent, and it smells of stale cigarette ash.</p>
        <p>You've been assigned to <span className="text-zinc-100">Chief Inspector Viktor Nikolov</span>. He's a legend, but the corruption has given him a permanent, crippling migraine.</p>
        <p><span className="text-red-600 font-bold uppercase">THE CASE:</span> Petar Stojanov, a developer, was found dead at 3:00 a.m. on the Stone Bridge. Left for the Vardar to take. No witnesses.</p>
        <p>Viktor is waiting. Watch your head. <span className="text-zinc-100 font-bold uppercase underline">IMPORTANT:</span> If you're stuck or need a lead on evidence, go back to the station and <span className="text-zinc-100 font-bold">TALK TO VIKTOR</span> directly. He knows how this city breathes.</p>
        </>)}
      </div>

      <div className="pt-4">
        <Button onClick={onStart} variant="primary" className="w-full py-4 text-xs sm:text-sm font-bold tracking-[0.2em]">{t(UI.startInvestigation)}</Button>
      </div>
    </div>
  </div>
  );
};

const WALKMAN_TRACKS = [
  { title: "I was made for lovin' you - KISS", context: { mk: "Виктор тапка со прстите на воланот. 'Класика за еден нереден град.'", en: "Viktor drums his fingers on the wheel. 'A classic for a messy city.'" } },
  { title: "Can't Fight the Moonlight - LeAnn Rimes", context: { mk: "Гледа кон Камен Мост. 'Некои работи не можеш да ги победиш, партнер.'", en: "He looks toward the Stone Bridge. 'Some things you can't beat, partner.'" } },
  { title: "In the army now - Status Quo", context: { mk: "Му потсетува на задолжителната служба во 90-тите. Тежок воздух, тешки чизми.", en: "It reminds him of military service in the '90s. Heavy air, heavy boots." } },
  { title: "Va Va Voom - Nicki Minaj", context: { mk: "Потиснува ретка насмевка. 'Младите во станицата го пуштаат ова. Е... заразно е.'", en: "He suppresses a rare smile. 'The kids at the station play this. It's... catchy.'" } },
  { title: "Running up that hill - Placebo", context: { mk: "Виктор воздивнува. 'Секогаш се качуваш, никогаш не стигнуваш до врвот.'", en: "Viktor sighs. 'Always climbing, never reaching the top.'" } },
  { title: "It's no good - Depeche Mode", context: { mk: "Нотите му помагаат да го блокира ѕвонењето во черепот.", en: "The notes help him block out the ringing in his skull." } },
  { title: "A hard day's night - Les Crossaders", context: { mk: "Секоја ноќ во Скопје е тежок работен ден.", en: "Every night in Skopje is a hard day's work." } },
  { title: "Ante Up - M.O.P.", context: { mk: "Битот паѓа. Очите на Виктор се заоструваат. 'Време е да притиснеме на осомничените.'", en: "The beat drops. Viktor's eyes sharpen. 'Time to lean on the suspects.'" } },
  { title: "Skandal - Toni Zen", context: { mk: "Локален скопски вајб. 'Тони го познава овој град подобро од повеќето од нас.'", en: "Local Skopje vibe. 'Toni knows this city better than most of us.'" } },
  { title: "The Temple of The King - Rainbow", context: { mk: "Ги затвора очите. Овој секогаш го намалува болот.", en: "He closes his eyes. This one always eases the pain." } },
  { title: "The best is yet to come - Sinatra", context: { mk: "Чиста иронија. Во овој оддел, најдоброто обично е затворено досие.", en: "Pure irony. In this department, the best is usually a closed file." } },
  { title: "Mother - Danzig", context: { mk: "Мисли за мајките кои никогаш не добиле правда. Тоа го поттикнува.", en: "He thinks of the mothers who never got justice. It drives him." } },
  { title: "Say you will - Foreigner", context: { mk: "Виктор мрмори по мелодијата. 'Рок од 80-тите... единственото нешто кое не се менува.'", en: "Viktor hums along. ''80s rock... the only thing that never changes.'" } },
  { title: "Safari song - Greta van Fleet", context: { mk: "Енергија. Сурова сила. Ја чувствува мигрената дека малку се повлекува.", en: "Energy. Raw power. He feels the migraine retreat a little." } },
  { title: "Lust for life - Iggy Pop", context: { mk: "И покрај корупцијата, Виктор сè уште има малку од ова останато.", en: "Despite the corruption, Viktor still has a little of this left." } },
  { title: "Ace of Spades - Motorhead", context: { mk: "Го засилува звукот. 'Лими го разбираше коцкањето во овој тип на професија.'", en: "He turns it up. 'Lemmy understood the gamble in this line of work.'" } },
  { title: "Brave new world - Iron maiden", context: { mk: "Гледа кон новите стаклени згради. 'Нема ништо храбро во тоа, Стив.'", en: "He looks at the new glass towers. 'Nothing brave about that, Steve.'" } },
  { title: "My one and only love - John Coltrane", context: { mk: "Саксофонот ја смирува бурата во главата. Совршенство.", en: "The saxophone calms the storm in his head. Perfection." } },
  { title: "Take a look around - Limp Bizkit", context: { mk: "Темата на Невозможна Мисија за мисија која изгледа невозможна.", en: "The Mission: Impossible theme for a mission that looks impossible." } },
  { title: "Back in black - AC/DC", context: { mk: "Последното враќање. 'Назад на работа,' мрмори тој.", en: "The final comeback. 'Back to work,' he mutters." } },
  { title: "Ain't talkin' bout love - Van Halen", context: { mk: "Виктор се сеќава на неговата прва кожна јакна. Некаде е во кутија.", en: "Viktor remembers his first leather jacket. It's in a box somewhere." } },
  { title: "In Walks Barbarella - Clutch", context: { mk: "Грув. Чудно. Исто како ноќта во Дебар Маало.", en: "Groovy. Strange. Just like the night in Debar Maalo." } },
  { title: "O Children - Nick Cave", context: { mk: "Темнината на нумерата одговара на длабочината на Вардар.", en: "The darkness of the track matches the depth of the Vardar." } },
  { title: "Bella Stella - Highland", context: { mk: "Малку опера за да се облагороди местото на злосторство.", en: "A little opera to dignify the crime scene." } },
  { title: "Caught out in the rain - Beth Hart", context: { mk: "Секој детектив во Скопје бил тука. Буквално и преносно.", en: "Every detective in Skopje has been there. Literally and figuratively." } },
  { title: "Sound of da police - KRS-One", context: { mk: "Се смее тивко. 'Вуп-вуп... тоа сме ние, партнер.'", en: "He laughs quietly. 'Woop-woop... that's us, partner.'" } },
  { title: "Bella Ciao", context: { mk: "Химна за оние кои продолжуваат да се борат за доброто.", en: "An anthem for those who keep fighting for what's right." } },
  { title: "Movin' On - Tom Meighan", context: { mk: "Виктор го проверува часовникот. Мораме да продолжуваме да се движиме.", en: "Viktor checks his watch. We have to keep moving." } },
  { title: "Hells Bells - AC/DC", context: { mk: "Ѕвоното што бие. Или за жртвата или за убиецот.", en: "The bell tolls. Either for the victim or for the killer." } },
  { title: "Don't Stop Belivin' - Journey", context: { mk: "'Верувај во доказите,' вели Виктор. 'Останатото е само шум.'", en: "'Believe in the evidence,' says Viktor. 'The rest is just noise.'" } }
];

// --- PWA INSTALL PROMPT ---

const PWAInstallPrompt: React.FC<{ onInstall: () => void; onNo: () => void }> = ({ onInstall, onNo }) => {
  const { t } = useI18n();
  return (
  <div className="fixed inset-0 bg-black/80 z-[110] flex items-center justify-center p-6 backdrop-blur-sm animate-in fade-in duration-300">
    <div className="w-full max-w-xs border border-zinc-800 bg-[#0a0a0a] p-6 space-y-5 animate-in zoom-in-95 duration-200 shadow-2xl">
      <p className="text-xs text-zinc-300 font-mono leading-relaxed">
        {t(UI.installQuestion)}
      </p>
      <div className="flex gap-3">
        <Button onClick={onInstall} variant="primary" className="flex-1 py-3">{t(UI.yes)}</Button>
        <Button onClick={onNo} variant="ghost" className="flex-1 py-3">{t(UI.no)}</Button>
      </div>
    </div>
  </div>
  );
};

const App: React.FC = () => {
  const { t } = useI18n();
  const [showIntro, setShowIntro] = useState(true);
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    const dismissed = localStorage.getItem('pwa_install_dismissed');
    if (isStandalone || dismissed) return;

    const show = () => setShowInstallPrompt(true);

    if ((window as any).__pwaInstallPrompt) {
      setInstallPrompt((window as any).__pwaInstallPrompt);
      show();
      return;
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e);
      show();
    };
    window.addEventListener('beforeinstallprompt', handler as EventListener);
    return () => window.removeEventListener('beforeinstallprompt', handler as EventListener);
  }, []);

  const handleInstall = async () => {
    setShowInstallPrompt(false);
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
    }
  };

  const handleNo = () => {
    localStorage.setItem('pwa_install_dismissed', '1');
    setShowInstallPrompt(false);
  };

  const getInitialGameState = (): GameState => {
    const initialLevel = LEVELS[1];
    const initialUnlocked = Object.values(initialLevel.locations)
      .filter(l => l.isInitial)
      .map(l => l.id);
    
    return {
      currentLevelId: 1,
      currentLocationId: "police_station",
      discoveredClues: [],
      discoveredSuspects: [],
      unlockedLocations: initialUnlocked,
      witnessInteractions: {},
      migraineLevel: 20,
      isGameOver: false,
      gameWon: null
    };
  };

  const [gameState, setGameState] = useState<GameState>(getInitialGameState);
  const [activeNPC, setActiveNPC] = useState<NPC | null>(null);
  const [currentDialogue, setCurrentDialogue] = useState<DialogueNode | null>(null);
  const [isAccusing, setIsAccusing] = useState(false);
  const [flavorText, setFlavorText] = useState<string | null>(null);
  const [walkmanTrackIndex, setWalkmanTrackIndex] = useState(-1);

  const currentLevel = useMemo(() => LEVELS[gameState.currentLevelId], [gameState.currentLevelId]);
  const currentLocation = useMemo(() => currentLevel.locations[gameState.currentLocationId], [currentLevel, gameState.currentLocationId]);

  useEffect(() => {
    const handleDiscoverClue = (e: any) => {
      const clueId = e.detail;
      if (clueId && !gameState.discoveredClues.includes(clueId)) {
        setGameState(prev => ({
          ...prev,
          discoveredClues: [...prev.discoveredClues, clueId]
        }));
        const clue = currentLevel.clues[clueId];
        setFlavorText(`${t(UI.newEvidence)}: ${clue ? t(clue.name) : clueId}`);
        setTimeout(() => setFlavorText(null), 3000);
      }
    };

    window.addEventListener('discover_clue', handleDiscoverClue);
    return () => window.removeEventListener('discover_clue', handleDiscoverClue);
  }, [gameState.discoveredClues, currentLevel, t]);

  useEffect(() => {
    const newUnlocked = [...gameState.unlockedLocations];
    const clues = gameState.discoveredClues;
    
    if (clues.includes('receipt') && !newUnlocked.includes('debar_maalo')) newUnlocked.push('debar_maalo');
    if (clues.includes('hotel_card') && !newUnlocked.includes('hotel_arka')) newUnlocked.push('hotel_arka');
    if (clues.includes('tire_track') && !newUnlocked.includes('vardar_galleys')) newUnlocked.push('vardar_galleys');
    if (clues.includes('cufflink') && !newUnlocked.includes('markov_residence')) newUnlocked.push('markov_residence');

    if (newUnlocked.length !== gameState.unlockedLocations.length) {
      setGameState(prev => ({ ...prev, unlockedLocations: newUnlocked }));
      setFlavorText(t(UI.mapUpdated));
      setTimeout(() => setFlavorText(null), 3000);
    }
  }, [gameState.discoveredClues]);

  const resetGame = () => {
    setGameState(getInitialGameState());
    setShowIntro(true);
    setActiveNPC(null);
    setCurrentDialogue(null);
    setIsAccusing(false);
    setWalkmanTrackIndex(-1);
    setFlavorText(null);
  };

  const getPartnerHint = (): LText => {
    const clues = gameState.discoveredClues;
    const loc = gameState.currentLocationId;

    if (loc === 'stone_bridge' && !clues.includes('receipt')) return { mk: "Пребарај кај контејнерот за отпад, партнер.", en: "Search by the bins, partner." };
    if (loc === 'debar_maalo' && !clues.includes('hotel_card')) return { mk: "Лазо крие нешто. Пребарај кај менијата.", en: "Lazo is hiding something. Search by the menus." };
    if (loc === 'hotel_arka' && (!clues.includes('cufflink') || !clues.includes('blackmail_docs'))) return { mk: "Провери го сефот и пребарај под мебелот.", en: "Check the safe and search under the furniture." };
    if (loc === 'vardar_galleys' && !clues.includes('guard_logbook')) return { mk: "Провери го чуварскиот пост. Дневникот може да има нешто.", en: "Check the guard post. The logbook might have something." };
    if (loc === 'markov_residence' && !clues.includes('missing_statuette')) return { mk: "Провери ја кутијата за изложба во ходникот.", en: "Check the display case in the hallway." };
    if (loc === 'markov_residence' && !clues.includes('murder_weapon')) return { mk: "Мора да го скрие некаде на имотот. Продолжи да пребаруваш.", en: "It has to be hidden somewhere on the estate. Keep searching." };

    if (!clues.includes('receipt')) return { mk: "Назад на Камен Мост. Пропуштивме нешто.", en: "Back to the Stone Bridge. We missed something." };
    if (!clues.includes('hotel_card')) return { mk: "Оди во Дебар Маало.", en: "Go to Debar Maalo." };
    if (!clues.includes('cufflink')) return { mk: "Арка. Соба 402. Трагата поинаку се лади.", en: "Arka. Room 402. Otherwise the trail goes cold." };
    if (!clues.includes('blackmail_docs')) return { mk: "Има уште нешто во таа хотелска соба. Провери го сефот.", en: "There's something else in that hotel room. Check the safe." };
    if (!clues.includes('guard_logbook')) return { mk: "Некој на галиите бил на дежурство минатата ноќ. Оди да прашаш.", en: "Someone at the galleys was on duty last night. Go and ask." };
    if (!clues.includes('missing_statuette')) return { mk: "Оди до имотот на Маркови.", en: "Go to the Markov estate." };
    if (!clues.includes('murder_weapon')) return { mk: "Темелно пребарај го имотот на Маркови. Не отишла далеку со него.", en: "Search the Markov estate thoroughly. She didn't get far with it." };
    if (!clues.includes('fingerprints')) return { mk: "Однеси ја мистријата кај Д-р Павлов во станицата.", en: "Take the trowel to Dr. Pavlov at the station." };

    return { mk: "Го имаме сè. Оди во Станицата за налогот.", en: "We have everything. Go to the Station for the warrant." };
  };

  const currentStatus = useMemo(() => getPartnerHint(), [gameState.discoveredClues, gameState.currentLocationId]);

  const handleSearch = () => {
    const locSearches = currentLocation.searches;
    const undiscovered = locSearches.filter(s => s.clueId && !gameState.discoveredClues.includes(s.clueId));
    
    if (undiscovered.length > 0) {
      const result = undiscovered[0];
      const migraineDelta = result.clueId === 'migraine_relief' ? -50 : 4;
      
      setGameState(prev => ({
        ...prev,
        discoveredClues: [...prev.discoveredClues, result.clueId!],
        migraineLevel: Math.max(0, Math.min(100, prev.migraineLevel + migraineDelta))
      }));
      setFlavorText(t(result.description));
    } else {
      setFlavorText(t(UI.searchDone));
    }
    setTimeout(() => setFlavorText(null), 4000);
  };

  const startDialogue = (npcId: string) => {
    const npc = currentLevel.npcs[npcId];
    setActiveNPC(npc);
    if (!gameState.discoveredSuspects.includes(npcId)) {
      setGameState(prev => ({ ...prev, discoveredSuspects: [...prev.discoveredSuspects, npcId] }));
    }
    
    if (npcId === 'viktor' && gameState.migraineLevel >= 100) {
      setCurrentDialogue({
        id: "v_incapacitated",
        speaker: { mk: "Виктор", en: "Viktor" },
        text: {
          mk: "Виктор ја стега главата, очите цврсто затворени. Те погледнува само за миг, се свиткува, и го свртува погледот. Притисокот во черепот е преголем; не може да се фокусира ни на твоите зборови.",
          en: "Viktor clutches his head, eyes squeezed shut. He glances at you for a moment, doubles over, and looks away. The pressure in his skull is too much; he can't even focus on your words."
        },
        options: []
      });
    } else {
      setCurrentDialogue(npc.dialogue[npc.initialNode]);
    }
  };

  const handleDialogueOption = (nextId: string, onSelect?: () => void) => {
    if (!activeNPC) return;
    
    if (onSelect) {
      onSelect();
    }

    if (!nextId || !activeNPC.dialogue[nextId]) {
      setActiveNPC(null);
      setCurrentDialogue(null);
      return;
    }

    let nextNode = activeNPC.dialogue[nextId];
    if (nextId === 'v_help') {
      nextNode = { ...nextNode, text: currentStatus };
      setGameState(prev => ({ ...prev, migraineLevel: Math.min(100, prev.migraineLevel + 8) }));
    }

    setCurrentDialogue(nextNode);
  };

  const handleAccusation = (killerId: string, motiveId: string, evidenceId: string) => {
    const isCorrect = 
      killerId === currentLevel.solution.killerId && 
      motiveId === currentLevel.solution.motiveId && 
      evidenceId === currentLevel.solution.evidenceId;

    setGameState(prev => ({ ...prev, isGameOver: true, gameWon: isCorrect }));
    setIsAccusing(false);
  };

  const toggleWalkman = () => {
    const nextIndex = (walkmanTrackIndex + 1) % WALKMAN_TRACKS.length;
    setWalkmanTrackIndex(nextIndex);
    const track = WALKMAN_TRACKS[nextIndex];
    
    setGameState(prev => ({
      ...prev,
      migraineLevel: Math.max(0, prev.migraineLevel - 5)
    }));

    setFlavorText(`📻 ${t(UI.nowPlaying)}: ${track.title} -- ${t(track.context)} (${t(UI.migraineReduced)})`);
    setTimeout(() => setFlavorText(null), 6000);
  };

  const availableDialogueOptions = useMemo(() => {
    if (!currentDialogue) return [];
    return currentDialogue.options.filter(opt => 
      !opt.requirement || (opt.requirement.clueId && gameState.discoveredClues.includes(opt.requirement.clueId))
    );
  }, [currentDialogue, gameState.discoveredClues]);

  if (showIntro) return <IntroScreen onStart={() => setShowIntro(false)} />;

  if (gameState.isGameOver) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4 sm:p-6 font-mono text-zinc-100 grainy overflow-y-auto">
        <div className="max-w-xl w-full border-2 border-zinc-800 p-6 sm:p-8 text-center space-y-6 bg-zinc-900/40 shadow-[0_0_50px_rgba(0,0,0,1)] my-auto">
          <h2 className={`text-3xl sm:text-5xl font-bold tracking-tighter ${gameState.gameWon ? 'text-green-500' : 'text-red-500'}`}>
            {gameState.gameWon ? t(UI.caseSolved) : t(UI.caseCold)}
          </h2>
          <div className="h-0.5 bg-zinc-800 w-full" />
          <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
            {gameState.gameWon
              ? t({
                  mk: "Марија Маркова беше приведена. Сребрената мистрија беше клучниот доказ. Виктор гледа кон светлините на градот: 'Добра работа, партнер. Кафето е од мене.'",
                  en: "Marija Markova was taken into custody. The silver trowel was the key piece of evidence. Viktor looks out at the city lights: 'Good work, partner. Coffee's on me.'"
                })
              : t({
                  mk: "Налогот беше одбиен. Маркови побегнаа во Грција. Виктор ја предаде значката. Скопје останува тивко.",
                  en: "The warrant was denied. The Markovs fled to Greece. Viktor turned in his badge. Skopje stays silent."
                })}
          </p>
          <Button onClick={resetGame} variant="primary" className="w-full sm:w-auto mx-auto py-4">{t(UI.reopen)}</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-4xl mx-auto flex flex-col border-x border-zinc-800 bg-[#0a0a0a] shadow-2xl relative grainy font-mono">
      <DossierHeader level={currentLevel} migraine={gameState.migraineLevel} />

      <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 md:space-y-8 pb-32">
        {flavorText && (
          <div className="fixed top-24 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:max-w-md bg-amber-950 text-amber-100 p-3 sm:p-4 border-2 border-amber-600 text-[9px] sm:text-xs z-[70] animate-in fade-in slide-in-from-top-2 duration-300 shadow-2xl uppercase text-center border-double">
            {flavorText}
          </div>
        )}

        {activeNPC && currentDialogue ? (
          <div className="border border-amber-900/30 bg-zinc-900/50 p-4 sm:p-6 space-y-4 sm:space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex gap-4 sm:gap-6 items-start">
               <div className="w-20 h-20 sm:w-28 sm:h-28 shrink-0 bg-black/40 border border-zinc-800 shadow-2xl rotate-1">
                  <PersistentImage assetKey={`npc_${activeNPC.id}`} source={activeNPC.imageSource} className="w-full h-full" />
               </div>
               <div>
                  <p className="text-[8px] sm:text-[10px] text-amber-500 uppercase tracking-[0.3em] mb-1">{t(activeNPC.role)}</p>
                  <h3 className="text-lg sm:text-2xl font-bold text-zinc-100">{t(activeNPC.name)}</h3>
                  <p className="text-[10px] text-zinc-500 mt-1">{t(activeNPC.description)}</p>
               </div>
            </div>
            <div className="py-3 sm:py-4 border-y border-zinc-800">
              <p className="text-zinc-300 leading-relaxed font-serif text-sm sm:text-lg">"{t(currentDialogue.text)}"</p>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {availableDialogueOptions.map((opt, i) => (
                <Button key={i} onClick={() => handleDialogueOption(opt.nextId, opt.onSelect)} className="text-left justify-start">
                  {t(opt.text)}
                </Button>
              ))}
              {availableDialogueOptions.length === 0 && (
                <Button variant="success" onClick={() => { setActiveNPC(null); setCurrentDialogue(null); }}>{t(UI.endConversation)}</Button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-6 md:space-y-8">
            <section className="space-y-4 sm:space-y-6">
              <div className="relative w-full aspect-video bg-zinc-900 border border-zinc-800 overflow-hidden shadow-2xl">
                 <PersistentImage assetKey={`loc_${currentLocation.id}`} source={currentLocation.imageSource} aspectRatio="16:9" className="w-full h-full" />
                 <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm border border-white/10 px-2 py-1 text-[8px] text-zinc-400 tracking-widest uppercase">
                    FILE_LOC_{currentLocation.id.toUpperCase()}
                 </div>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-1 h-6 sm:w-1.5 sm:h-8 bg-amber-600" />
                  <h2 className="text-xl sm:text-3xl font-bold text-zinc-100 tracking-tight uppercase">{t(currentLocation.name)}</h2>
                </div>
                <p className="text-zinc-400 leading-relaxed text-xs sm:text-sm md:text-base border-l border-zinc-800 pl-4 sm:pl-6">
                  {t(currentLocation.description)}
                </p>
              </div>
            </section>

            <section className="flex flex-col sm:flex-row gap-3">
              <Button onClick={handleSearch} variant="primary" className="flex-1 py-4 text-xs font-bold border-2">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                {t(UI.searchArea)}
              </Button>
              {currentLocation.npcs.map(nId => {
                const npc = currentLevel.npcs[nId];
                const label = nId === 'viktor'
                  ? `${t(UI.talkTo)} ${t({ mk: 'ВИКТОР', en: 'VIKTOR' })}`
                  : nId === 'kiril'
                    ? `${t(UI.talkTo)} ${t({ mk: 'Д-Р ПАВЛОВ', en: 'DR. PAVLOV' })}`
                    : `${t(UI.question)} ${t(npc.name).split(' ')[0]}`;
                return (
                  <Button key={nId} onClick={() => startDialogue(nId)} variant="dossier" className="flex-1 py-4 text-xs font-bold border-2">
                    {label}
                  </Button>
                );
              })}
            </section>

            <section className="space-y-3 sm:space-y-4 border-t border-zinc-900 pt-6">
              <h4 className="text-[9px] sm:text-[10px] text-zinc-600 uppercase tracking-[0.2em] font-bold">{t(UI.exploreLocations)}</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {gameState.unlockedLocations.map(locId => (
                  <Button 
                    key={locId} 
                    variant={gameState.currentLocationId === locId ? 'success' : 'ghost'}
                    className={`text-[8px] sm:text-[9px] py-2 sm:py-3 ${gameState.currentLocationId === locId ? 'border-2' : ''}`}
                    onClick={() => {
                      setGameState(prev => ({ ...prev, currentLocationId: locId, migraineLevel: Math.min(100, prev.migraineLevel + 1) }));
                      setActiveNPC(null); 
                      setCurrentDialogue(null);
                    }}
                  >
                    {t(currentLevel.locations[locId].name)}
                  </Button>
                ))}
              </div>
            </section>

            <section className="border-t border-zinc-900 pt-6 sm:pt-8">
              <h4 className="text-[9px] sm:text-[10px] text-zinc-600 uppercase tracking-[0.2em] font-bold mb-4">{t(UI.evidenceLocker)}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {gameState.discoveredClues.map(cId => {
                  const clue = currentLevel.clues[cId];
                  return (
                    <div key={cId} className="p-2 sm:p-3 border border-zinc-800 bg-zinc-900/30 rounded-sm flex items-start gap-3">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 bg-black/40 border border-zinc-800 overflow-hidden shadow-md">
                         <PersistentImage assetKey={`clue_${cId}`} source={clue.imageSource} className="w-full h-full" />
                      </div>
                      <div className="overflow-hidden min-w-0">
                        <h5 className="text-[10px] sm:text-[11px] font-bold text-amber-500 uppercase mb-0.5 truncate">{t(clue.name)}</h5>
                        <p className="text-[9px] sm:text-[10px] text-zinc-500 leading-tight line-clamp-2">"{t(clue.description)}"</p>
                      </div>
                    </div>
                  );
                })}
                {gameState.discoveredClues.length === 0 && (
                  <div className="col-span-1 sm:col-span-2 text-center py-6 sm:py-8 border border-dashed border-zinc-800 opacity-20 text-[8px] sm:text-[10px] uppercase tracking-widest">{t(UI.noEvidence)}</div>
                )}
              </div>
            </section>
          </div>
        )}
      </main>

      <footer className="p-3 sm:p-4 border-t border-zinc-800 bg-zinc-900/90 backdrop-blur-md sticky bottom-0 z-50 flex justify-between items-center gap-4">
        <div className="flex gap-2">
          <Button 
            variant="ghost" 
            className="text-[8px] sm:text-[9px] text-amber-500/80 p-2 sm:px-4 border-amber-900/30" 
            onClick={toggleWalkman}
          >
            <span>📻 WALKMAN</span>
          </Button>
        </div>
        
        {gameState.currentLocationId === 'police_station' && !activeNPC && (
          <Button variant="danger" className="px-4 sm:px-8 font-bold border-2 animate-pulse text-[10px] sm:text-xs" onClick={() => setIsAccusing(true)}>
            {t(UI.fileWarrant)}
          </Button>
        )}
      </footer>

      {showInstallPrompt && (
        <PWAInstallPrompt onInstall={handleInstall} onNo={handleNo} />
      )}

      {isAccusing && (
        <div className="fixed inset-0 bg-black/98 z-[100] flex items-center justify-center p-4 backdrop-blur-md overflow-y-auto">
          <div className="max-w-xl w-full border-2 border-red-900/50 bg-[#050505] p-6 sm:p-8 space-y-6 sm:space-y-8 animate-in zoom-in-95 duration-300 shadow-2xl my-auto">
            <div className="text-center space-y-2">
              <h2 className="text-xl sm:text-3xl font-bold text-red-600 uppercase tracking-tighter">{t(UI.finalDossier)}</h2>
              <p className="text-[8px] sm:text-[10px] text-zinc-500 uppercase font-mono tracking-widest">{t(UI.pickSuspectMotiveWeapon)}</p>
            </div>
            
            <AccusationForm 
              level={currentLevel} 
              onClose={() => setIsAccusing(false)} 
              onAccuse={handleAccusation}
              clues={gameState.discoveredClues}
              discoveredSuspects={gameState.discoveredSuspects}
            />
          </div>
        </div>
      )}
    </div>
  );
};

const AccusationForm: React.FC<{
  level: Level;
  onClose: () => void;
  onAccuse: (killer: string, motive: string, evidence: string) => void;
  clues: string[];
  discoveredSuspects: string[];
}> = ({ level, onClose, onAccuse, clues, discoveredSuspects }) => {
  const [killer, setKiller] = useState("");
  const [motive, setMotive] = useState("");
  const [evidence, setEvidence] = useState("");
  const { t } = useI18n();

  return (
    <div className="space-y-4 sm:space-y-6 font-mono">
      <div className="space-y-1 sm:space-y-2">
        <label className="text-[8px] sm:text-[10px] text-zinc-500 uppercase font-bold">{t(UI.suspectId)}</label>
        <select value={killer} onChange={e => setKiller(e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 p-2 sm:p-3 text-[10px] sm:text-xs uppercase outline-none focus:border-red-600 appearance-none rounded-none">
          <option value="">{t(UI.choose)}</option>
          {discoveredSuspects.filter(id => id !== 'viktor' && id !== 'kiril' && id !== 'waiter' && id !== 'guard').map(id => (
            <option key={id} value={id}>{t(level.npcs[id].name)}</option>
          ))}
        </select>
      </div>

      <div className="space-y-1 sm:space-y-2">
        <label className="text-[8px] sm:text-[10px] text-zinc-500 uppercase font-bold">{t(UI.motive)}</label>
        <select value={motive} onChange={e => setMotive(e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 p-2 sm:p-3 text-[10px] sm:text-xs uppercase outline-none focus:border-red-600 appearance-none rounded-none">
          <option value="">{t(UI.choose)}</option>
          {(Object.entries(level.motives) as [string, LText][]).map(([id, m]) => <option key={id} value={id}>{t(m)}</option>)}
        </select>
      </div>

      <div className="space-y-1 sm:space-y-2">
        <label className="text-[8px] sm:text-[10px] text-zinc-500 uppercase font-bold">{t(UI.evidenceWeapon)}</label>
        <select value={evidence} onChange={e => setEvidence(e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 p-2 sm:p-3 text-[10px] sm:text-xs uppercase outline-none focus:border-red-600 appearance-none rounded-none">
          <option value="">{t(UI.choose)}</option>
          {clues.map(cId => <option key={cId} value={cId}>{t(level.clues[cId].name)}</option>)}
        </select>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 pt-2">
        <Button variant="ghost" onClick={onClose} className="w-full py-3">{t(UI.cancel)}</Button>
        {killer && motive && evidence && (
          <Button
            variant="danger"
            className="w-full py-3"
            onClick={() => onAccuse(killer, motive, evidence)}
          >
            {t(UI.executeWarrant)}
          </Button>
        )}
      </div>
    </div>
  );
};

export default App;
