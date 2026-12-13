import { Level } from './types.ts';

export const LEVELS: Record<number, Level> = {
  1: {
    id: 1,
    title: { mk: "Skopje Noir", en: "Skopje Noir" },
    caseFile: {
      mk: "ЖРТВА: Петар Стојанов (44). ПРОНАЈДЕН: Камен Мост @ 03:00. ПРИЧИНА: Тап удар / Лацерација. ЗАБЕЛЕШКИ: Жртвата беше врвен градски претприемач. Паричникот не е пронајден. Знаци на борба.",
      en: "VICTIM: Petar Stojanov (44). FOUND: Stone Bridge @ 03:00. CAUSE: Blunt force / Laceration. NOTES: The victim was a top city developer. Wallet not recovered. Signs of a struggle."
    },
    motives: {
      revenge: { mk: "Лична освета", en: "Personal revenge" },
      business: { mk: "Деловна ривалност", en: "Business rivalry" },
      passion: { mk: "Злосторство од страст", en: "Crime of passion" },
      accident: { mk: "Случајна смрт", en: "Accidental death" }
    },
    locations: {
      "police_station": {
        id: "police_station",
        name: { mk: "МВР Скопје - Централна Станица", en: "Skopje Police - Central Station" },
        imageSource: "/assets/locations/police_station.jpg",
        description: {
          mk: "Станицата мириса на влажен бетон и евтин тутун. Виктор седи зад бирото, со главата во раце. Ова е единственото место во Скопје каде вистината се чувствува како товар, а не тајна.",
          en: "The station smells of damp concrete and cheap tobacco. Viktor sits behind his desk, head in his hands. This is the only place in Skopje where the truth feels like a burden rather than a secret."
        },
        npcs: ["viktor", "kiril"],
        searches: [
          {
            id: "s1",
            description: {
              mk: "Бирото на Виктор крие итна резерва силни аналгетици. Му даваш два. Дишењето му се смирува.",
              en: "Viktor's desk hides an emergency stash of strong painkillers. You hand him two. His breathing settles."
            },
            clueId: "migraine_relief"
          }
        ],
        isInitial: true
      },
      "stone_bridge": {
        id: "stone_bridge",
        name: { mk: "Камен Мост (место на злосторство)", en: "Stone Bridge (crime scene)" },
        imageSource: "/assets/locations/stone_bridge.jpg",
        description: {
          mk: "Полициска лента се вивори на ветерот. Вардар беснее долу. Местото каде паднал Стојанов е обележано со темна дамка. Центарот на градот оваа ноќ е студен.",
          en: "Police tape whips in the wind. The Vardar rages below. The spot where Stojanov fell is marked by a dark stain. The city centre is cold tonight."
        },
        npcs: [],
        searches: [
          {
            id: "s2",
            description: {
              mk: "Забележуваш траги од гуми близу пешачката зона. Тешки шари, веројатно скап теренец. Нема полициски возила овде сè уште.",
              en: "You spot tyre tracks near the pedestrian zone. Heavy tread, probably an expensive SUV. No police vehicles have been here yet."
            },
            clueId: "tire_track"
          },
          {
            id: "s3",
            description: {
              mk: "Фрлена покрај канта за отпад е влажна сметка од 'Кафана Тренд' во Дебар Маало, датирана минатата ноќ.",
              en: "Tossed beside a bin is a damp receipt from 'Kafana Trend' in Debar Maalo, dated last night."
            },
            clueId: "receipt"
          }
        ],
        isInitial: true
      },
      "debar_maalo": {
        id: "debar_maalo",
        name: { mk: "Дебар Маало - Кафана Тренд", en: "Debar Maalo - Kafana Trend" },
        imageSource: "/assets/locations/debar_maalo.jpg",
        description: {
          mk: "Боемската улица е тивка сега. 'Тренд' е празен, но мирисот на скара сè уште трае. Тука ги поминал последните часови Стојанов.",
          en: "The bohemian street is quiet now. 'Trend' is empty, but the smell of the grill still lingers. This is where Stojanov spent his last hours."
        },
        npcs: ["waiter"],
        searches: [
          {
            id: "s4",
            description: {
              mk: "Зад куп менија, наоѓаш картичка за резервација на 'Хотел Арка', Соба 402, резервирана на 'Елена П.'",
              en: "Behind a stack of menus you find a reservation card for 'Hotel Arka', Room 402, booked under 'Elena P.'"
            },
            clueId: "hotel_card"
          }
        ]
      },
      "hotel_arka": {
        id: "hotel_arka",
        name: { mk: "Хотел Арка - Соба 402", en: "Hotel Arka - Room 402" },
        imageSource: "/assets/locations/hotel_arka.jpg",
        description: {
          mk: "Луксузен бутик хотел во Стариот Базар. Соба 402 е чиста, но има остаток на скап парфем. Стојанов очигледно ја користел за 'приватни' работи.",
          en: "A luxury boutique hotel in the Old Bazaar. Room 402 is clean, but a trace of expensive perfume remains. Stojanov clearly used it for 'private' business."
        },
        npcs: [],
        searches: [
          {
            id: "s5",
            description: {
              mk: "Под ноќнaта масичка наоѓаш златна манжетна со гравура 'С'. Се совпаѓа со онаа што недостасува од телото на жртвата.",
              en: "Under the nightstand you find a gold cufflink engraved with an 'S'. It matches the one missing from the victim's body."
            },
            clueId: "cufflink"
          },
          {
            id: "s6",
            description: {
              mk: "Скриено во сефот на собата (кој бил оставен отворен), наоѓаш документи кои покажуваат дека Стојанов ја уценувал Марија Маркова со досиеа за проневерата на нејзиниот сопруг.",
              en: "Hidden in the room safe (left open), you find documents showing Stojanov was blackmailing Marija Markova with files on her husband's embezzlement."
            },
            clueId: "blackmail_docs"
          }
        ]
      },
      "vardar_galleys": {
        id: "vardar_galleys",
        name: { mk: "Галии на реката Вардар", en: "Vardar River Galleys" },
        imageSource: "/assets/locations/vardar_galleys.jpg",
        description: {
          mk: "Дрвените туристички бродови изгледаат како духови во темнината. Чуварски пост стои на крајот на шеталиштето, со единечна ламба која гори. Некој бил овде минатата ноќ.",
          en: "The wooden tourist boats look like ghosts in the dark. A guard post stands at the end of the promenade, a single lamp burning. Someone was here last night."
        },
        npcs: ["guard"],
        searches: [
          {
            id: "s7",
            description: {
              mk: "На чуварскиот пост наоѓаш истрошен дневник оставен отворен на бирото. Записот од минатата ноќ гласи: '02:58 — Жена, темен мантил, носи нешто завиткано. Голем темен теренец, насока Водно.' Ристо не измислувал.",
              en: "At the guard post you find a worn logbook left open on the desk. Last night's entry reads: '02:58 — Woman, dark coat, carrying something wrapped. Large dark SUV, heading to Vodno.' Risto wasn't making it up."
            },
            clueId: "guard_logbook"
          }
        ]
      },
      "markov_residence": {
        id: "markov_residence",
        name: { mk: "Имотот на Маркови", en: "The Markov Estate" },
        imageSource: "/assets/locations/markov_residence.jpg",
        description: {
          mk: "Тврдина од стакло и мермер на Водно. Домот на Горан Марков и неговата сопруга Марија. Парите не можат да ја скријат напнатоста во воздухот.",
          en: "A fortress of glass and marble on Vodno. Home of Goran Markov and his wife Marija. Money can't hide the tension in the air."
        },
        npcs: ["markov", "marija"],
        searches: [
          {
            id: "s8",
            description: {
              mk: "Во ходникот на кабинетот, отворена кутија со кадифена облога означена 'Свечено Отворање: Скопје Ист Плаза'. Сребрената мистрија која треба да биде таму ја нема. Некој ја отстранил неодамна — кадифето сè уште го чува неговиот облик.",
              en: "In the study hallway, an open velvet-lined case labelled 'Grand Opening: Skopje East Plaza'. The silver trowel that belongs in it is gone. Someone removed it recently — the velvet still holds its shape."
            },
            clueId: "missing_statuette"
          },
          {
            id: "s9",
            description: {
              mk: "Втор преглед на имотот. Ја проверуваш гаражата. Зад лабава плоча покрај работната маса, цврсто завиткана во крпа за чистење — сребрената мистрија. Гравурата гласи 'Скопје Ист Плаза'. Крвта на рачката едвај се исушила.",
              en: "A second sweep of the estate. You check the garage. Behind a loose panel by the workbench, wrapped tight in a cleaning rag — the silver trowel. The engraving reads 'Skopje East Plaza'. The blood on the handle has barely dried."
            },
            clueId: "murder_weapon"
          }
        ]
      }
    },
    npcs: {
      "viktor": {
        id: "viktor",
        name: { mk: "Главен инспектор Виктор Николов", en: "Chief Inspector Viktor Nikolov" },
        role: { mk: "Партнер", en: "Partner" },
        description: { mk: "Висок, изморен, и вечно со рацете на слепоочниците.", en: "Tall, worn out, and forever pressing his temples." },
        imageSource: "/assets/characters/viktor.jpg",
        initialNode: "v_start",
        dialogue: {
          "v_start": {
            id: "v_start",
            speaker: { mk: "Виктор", en: "Viktor" },
            text: {
              mk: "Мозокот ми вибрира. Овој град е премногу бучен за правда. Што пронадје во случајот со Стојанов?",
              en: "My brain is buzzing. This city is too loud for justice. What have you found on the Stojanov case?"
            },
            options: [
              { text: { mk: "Ми треба свеж поглед на ова.", en: "I need a fresh pair of eyes on this." }, nextId: "v_help" },
              { text: { mk: "Кои се нашите главни осомничени?", en: "Who are our main suspects?" }, nextId: "v_suspects" },
              { text: { mk: "Ќе продолжам да копам.", en: "I'll keep digging." }, nextId: "v_exit" }
            ]
          },
          "v_help": {
            id: "v_help",
            speaker: { mk: "Виктор", en: "Viktor" },
            text: { mk: "[DYNAMIC_HINT]", en: "[DYNAMIC_HINT]" },
            options: [{ text: { mk: "Разбрано.", en: "Got it." }, nextId: "v_start" }]
          },
          "v_suspects": {
            id: "v_suspects",
            speaker: { mk: "Виктор", en: "Viktor" },
            text: {
              mk: "Марков е очигледниот избор — деловна ривалност. Но неговата сопруга Марија... таа секогаш била тивкиот партнер. А Стојанов беше познат по жени. Жените беа и негова слабост и негова потпора.",
              en: "Markov is the obvious pick — business rivalry. But his wife Marija... she's always been the silent partner. And Stojanov was known for his women. Women were both his weakness and his support."
            },
            options: [{ text: { mk: "Ќе го имам предвид тоа.", en: "I'll keep that in mind." }, nextId: "v_start" }]
          },
          "v_exit": {
            id: "v_exit",
            speaker: { mk: "Виктор", en: "Viktor" },
            text: {
              mk: "Оди. Не дозволувај Вардар да ја однесе вистината пред да можеме да ја фатиме.",
              en: "Go. Don't let the Vardar carry off the truth before we can catch it."
            },
            options: []
          }
        }
      },
      "kiril": {
        id: "kiril",
        name: { mk: "Д-р Кирил Павлов", en: "Dr. Kiril Pavlov" },
        role: { mk: "Судски Медицински Вештак", en: "Forensic Medical Examiner" },
        description: { mk: "Клиничен, остар и нестрплив.", en: "Clinical, sharp and impatient." },
        imageSource: "/assets/characters/kiril.jpg",
        initialNode: "s_start",
        dialogue: {
          "s_start": {
            id: "s_start",
            speaker: { mk: "Кирил", en: "Kiril" },
            text: {
              mk: "Лабораторијата е во неред. Зафатен сум. Ако немаш нешто физичко од местото на злосторство, излези.",
              en: "The lab is a mess. I'm busy. Unless you have something physical from the crime scene, get out."
            },
            options: [
              { text: { mk: "Анализирај ја сребрената мистрија.", en: "Analyse the silver trowel." }, nextId: "s_trowel", requirement: { clueId: "murder_weapon" } },
              { text: { mk: "Провери ја манжетната за ДНК.", en: "Check the cufflink for DNA." }, nextId: "s_cufflink_lab", requirement: { clueId: "cufflink" } },
              { text: { mk: "Ќе те оставам на работа.", en: "I'll let you get back to work." }, nextId: "s_exit" }
            ]
          },
          "s_trowel": {
            id: "s_trowel",
            speaker: { mk: "Кирил", en: "Kiril" },
            text: {
              mk: "Дај ми го. (Ја пудрира рачката). Токму она што го мислев. Отпечатоци. Дај да проверам... Поклопување. Марија Маркова. Ја имаш, детективу.",
              en: "Give it here. (He dusts the handle.) Just what I thought. Prints. Let me check... A match. Marija Markova. You've got her, detective."
            },
            options: [{
              text: { mk: "Одлично.", en: "Excellent." }, nextId: "s_start", onSelect: () => {
                window.dispatchEvent(new CustomEvent('discover_clue', { detail: 'fingerprints' }));
              }
            }]
          },
          "s_cufflink_lab": {
            id: "s_cufflink_lab",
            speaker: { mk: "Кирил", en: "Kiril" },
            text: {
              mk: "Оваа златна 'С' има клетки на кожа фатени во гравурата. ДНК секвенцерот не лаже. Нејзина е. Се борела со него кога умрел.",
              en: "This gold 'S' has skin cells caught in the engraving. The DNA sequencer doesn't lie. It's hers. She struggled with him when he died."
            },
            options: [{
              text: { mk: "Добра работа, Кирил.", en: "Good work, Kiril." }, nextId: "s_start", onSelect: () => {
                window.dispatchEvent(new CustomEvent('discover_clue', { detail: 'forensic_report' }));
              }
            }]
          },
          "s_exit": {
            id: "s_exit",
            speaker: { mk: "Кирил", en: "Kiril" },
            text: { mk: "И затвори ја вратата кога ќе излезеш.", en: "And close the door on your way out." },
            options: []
          }
        }
      },
      "waiter": {
        id: "waiter",
        name: { mk: "Лазо", en: "Lazo" },
        role: { mk: "Келнер", en: "Waiter" },
        description: { mk: "Знае премногу, зборува премалку.", en: "Knows too much, says too little." },
        imageSource: "/assets/characters/waiter.jpg",
        initialNode: "l_start",
        dialogue: {
          "l_start": {
            id: "l_start",
            speaker: { mk: "Лазо", en: "Lazo" },
            text: {
              mk: "Стојанов? Бил тука со жена. Не неговата сопруга. Изгледала скапо и многу, многу лута. Заминале брзо.",
              en: "Stojanov? He was here with a woman. Not his wife. She looked expensive and very, very angry. They left in a hurry."
            },
            options: [
              { text: { mk: "Каде се упатиле?", en: "Where were they headed?" }, nextId: "l_info" },
              { text: { mk: "Морам да одам.", en: "I have to go." }, nextId: "l_exit" }
            ]
          },
          "l_info": {
            id: "l_info",
            speaker: { mk: "Лазо", en: "Lazo" },
            text: {
              mk: "Таа спомена 'Соба 402'. Не го фатив хотелот, но рече дека е 'близу Базарот'. Арка одговара.",
              en: "She mentioned 'Room 402'. I didn't catch the hotel, but she said it was 'near the Bazaar'. Arka fits."
            },
            options: [
              { text: { mk: "Корисно. Благодарам.", en: "Useful. Thanks." }, nextId: "l_start" },
              { text: { mk: "Видување, Лазо.", en: "See you, Lazo." }, nextId: "l_exit" }
            ]
          },
          "l_exit": {
            id: "l_exit",
            speaker: { mk: "Лазо", en: "Lazo" },
            text: { mk: "Внимавај на себе, детективу.", en: "Watch yourself, detective." },
            options: []
          }
        }
      },
      "guard": {
        id: "guard",
        name: { mk: "Ристо", en: "Risto" },
        role: { mk: "Ноќен чувар", en: "Night watchman" },
        description: { mk: "Уморни очи кои виделе премногу од Скопје по полноќ.", en: "Tired eyes that have seen too much of Skopje after midnight." },
        imageSource: "/assets/characters/guard.jpg",
        initialNode: "g_start",
        dialogue: {
          "g_start": {
            id: "g_start",
            speaker: { mk: "Ристо", en: "Risto" },
            text: {
              mk: "Работам дванаесет-часовни смени на овие галии. Гледам многу работи. Ако немаш причина да зборувам, имам тури за правење.",
              en: "I work twelve-hour shifts on these galleys. I see a lot of things. If you've got no reason for me to talk, I've got rounds to make."
            },
            options: [
              { text: { mk: "Пронајдовме траги од теренец кај мостот.", en: "We found SUV tracks by the bridge." }, nextId: "g_witness", requirement: { clueId: "tire_track" } },
              { text: { mk: "Ќе те оставам на работа.", en: "I'll let you get back to work." }, nextId: "g_exit" }
            ]
          },
          "g_witness": {
            id: "g_witness",
            speaker: { mk: "Ристо", en: "Risto" },
            text: {
              mk: "Да. Околу 3 наутро. Жена која брзо оди од мостот — темен мантил, штикли. Не беше облечена за прошетка. Носеше нешто завиткано под рака. Се качи во голем темен теренец паркиран на Кеј. Замина кон Водно.",
              en: "Yeah. Around 3 a.m. A woman walking fast from the bridge — dark coat, heels. Not dressed for a stroll. She had something wrapped under her arm. Got into a big dark SUV parked on the Quay. Drove off toward Vodno."
            },
            options: [
              { text: { mk: "Можеш ли да ја опишеш подетално?", en: "Can you describe her in more detail?" }, nextId: "g_desc" },
              { text: { mk: "Го запишал ли ова?", en: "Did you write this down?" }, nextId: "g_log" }
            ]
          },
          "g_desc": {
            id: "g_desc",
            speaker: { mk: "Ристо", en: "Risto" },
            text: {
              mk: "Висока. Негувана, дури и во тој час. Типот на жена која живее зад високи порти. Не и го видов лицето доволно јасно за да кажам повеќе.",
              en: "Tall. Well put-together, even at that hour. The kind of woman who lives behind high gates. I didn't see her face clearly enough to say more."
            },
            options: [{ text: { mk: "Тоа е доволно. Благодарам.", en: "That's enough. Thanks." }, nextId: "g_start" }]
          },
          "g_log": {
            id: "g_log",
            speaker: { mk: "Ристо", en: "Risto" },
            text: {
              mk: "Запишано е во дневникот на постот. '02:58 — жена, темен мантил, темен теренец, насока Водно.' Јас не измислувам.",
              en: "It's in the post logbook. '02:58 — woman, dark coat, dark SUV, heading to Vodno.' I don't make things up."
            },
            options: [{ text: { mk: "Ќе го проверам постот.", en: "I'll check the post." }, nextId: "g_start" }]
          },
          "g_exit": {
            id: "g_exit",
            speaker: { mk: "Ристо", en: "Risto" },
            text: { mk: "Внимавај на водата, детективу. Таа носи работи.", en: "Mind the water, detective. It carries things away." },
            options: []
          }
        }
      },
      "markov": {
        id: "markov",
        name: { mk: "Горан Марков", en: "Goran Markov" },
        role: { mk: "Деловен партнер", en: "Business partner" },
        description: { mk: "Човек кој купува градови и ги гори мостовите.", en: "A man who buys cities and burns bridges." },
        imageSource: "/assets/characters/markov.jpg",
        initialNode: "m_start",
        dialogue: {
          "m_start": {
            id: "m_start",
            speaker: { mk: "Горан", en: "Goran" },
            text: {
              mk: "Стојанов беше паразит. Но јас не го убив. Јас сум деловен човек, не убиец. Прашај ја жена ми ако сакаш карактерна референца.",
              en: "Stojanov was a parasite. But I didn't kill him. I'm a businessman, not a murderer. Ask my wife if you want a character reference."
            },
            options: [
              { text: { mk: "Каде е Марија?", en: "Where is Marija?" }, nextId: "m_wife" },
              { text: { mk: "Што е со трагите од гуми?", en: "What about the tyre tracks?" }, nextId: "m_tires", requirement: { clueId: "tire_track" } },
              { text: { mk: "Ќе се видиме.", en: "We'll be in touch." }, nextId: "m_exit" }
            ]
          },
          "m_wife": {
            id: "m_wife",
            speaker: { mk: "Горан", en: "Goran" },
            text: {
              mk: "Горе е. Беше... погодена од веста. Биле 'блиски' некогаш.",
              en: "She's upstairs. She was... affected by the news. They were 'close' once."
            },
            options: [{ text: { mk: "Ќе одам да ја најдам.", en: "I'll go find her." }, nextId: "m_start" }]
          },
          "m_tires": {
            id: "m_tires",
            speaker: { mk: "Горан", en: "Goran" },
            text: {
              mk: "Имам G-Wagon. Исто така и половина Водно. Ти треба повеќе од оттиссоци на шари од гуми за да ме затвориш, детективу.",
              en: "I drive a G-Wagon. So does half of Vodno. You'll need more than tread marks to lock me up, detective."
            },
            options: [{ text: { mk: "Ќе видиме.", en: "We'll see." }, nextId: "m_start" }]
          },
          "m_exit": {
            id: "m_exit",
            speaker: { mk: "Горан", en: "Goran" },
            text: { mk: "Излези од мојата куќа.", en: "Get out of my house." },
            options: []
          }
        }
      },
      "marija": {
        id: "marija",
        name: { mk: "Марија Маркова", en: "Marija Markova" },
        role: { mk: "Сопругата", en: "The wife" },
        description: { mk: "Облечена во жалосна црнина. Очите и се суви и студени.", en: "Dressed in mourning black. Her eyes are dry and cold." },
        imageSource: "/assets/characters/marija.jpg",
        initialNode: "mr_start",
        dialogue: {
          "mr_start": {
            id: "mr_start",
            speaker: { mk: "Марија", en: "Marija" },
            text: {
              mk: "Петар беше будала. Мислеше дека може да ме искористи за да го уништи Горан. Не сфатил дека во Скопје, луѓе како мене не се користат.",
              en: "Petar was a fool. He thought he could use me to destroy Goran. He never understood that in Skopje, people like me don't get used."
            },
            options: [
              { text: { mk: "Објасни го присуството во Хотел Арка.", en: "Explain your presence at Hotel Arka." }, nextId: "mr_confront", requirement: { clueId: "hotel_card" } },
              { text: { mk: "Ова манжетна ти е позната?", en: "Does this cufflink look familiar?" }, nextId: "mr_cufflink", requirement: { clueId: "cufflink" } },
              { text: { mk: "Ги пронајдов твоите документи за уцена.", en: "I found the blackmail documents." }, nextId: "mr_blackmail", requirement: { clueId: "blackmail_docs" } },
              { text: { mk: "Ја пронајдовме мистријата скриена во вашата гаража.", en: "We found the trowel hidden in your garage." }, nextId: "mr_weapon_deny", requirement: { clueId: "murder_weapon" } },
              { text: { mk: "Го пронајдовме оружјето за убиство. Признај.", en: "We found the murder weapon. Confess." }, nextId: "mr_weapon", requirement: { clueId: "fingerprints" } },
              { text: { mk: "Збогум.", en: "Goodbye." }, nextId: "mr_exit" }
            ]
          },
          "mr_weapon_deny": {
            id: "mr_weapon_deny",
            speaker: { mk: "Марија", en: "Marija" },
            text: {
              mk: "Во нашата гаража. (Пауза — предолга.) Некој го ставил таму. Петар имал клуч за имотот — можел сам да го преместил. Не можеш да ме поврзеш со тој мост.",
              en: "In our garage. (A pause — too long.) Someone put it there. Petar had a key to the estate — he could have moved it himself. You can't tie me to that bridge."
            },
            options: [{ text: { mk: "Еден сведок веќе го направи тоа.", en: "A witness already has." }, nextId: "mr_start" }]
          },
          "mr_confront": {
            id: "mr_confront",
            speaker: { mk: "Марија", en: "Marija" },
            text: {
              mk: "Имавме историја. Грешка. Но Петар сакал повеќе од само моето друштво — ја сакал империјата на Горан. Се закануваше дека ќе не разоткрие. Дојдов да го молам да запре.",
              en: "We had history. A mistake. But Petar wanted more than my company — he wanted Goran's empire. He threatened to expose us. I came to beg him to stop."
            },
            options: [{ text: { mk: "Разбирам.", en: "I see." }, nextId: "mr_start" }]
          },
          "mr_cufflink": {
            id: "mr_cufflink",
            speaker: { mk: "Марија", en: "Marija" },
            text: {
              mk: "Златно 'С'. Да, ги носеше секој ден. Беше опседнат со сопственото име. Не сум го видела тоа со недели.",
              en: "A gold 'S'. Yes, he wore them every day. He was obsessed with his own name. I haven't seen that in weeks."
            },
            options: [{ text: { mk: "Лажеш.", en: "You're lying." }, nextId: "mr_start" }]
          },
          "mr_blackmail": {
            id: "mr_blackmail",
            speaker: { mk: "Марија", en: "Marija" },
            text: {
              mk: "Ме принудуваше да крадам досиеа. Ќе го пратеше Горан во затвор и ќе ме оставеше без ништо. Но тоа не е причина да се убие човек, нели?",
              en: "He forced me to steal files. He would have sent Goran to prison and left me with nothing. But that's no reason to kill a man, is it?"
            },
            options: [
              { text: { mk: "За некој со твојот темперамент — апсолутно.", en: "For someone with your temper — absolutely." }, nextId: "mr_start" },
              { text: { mk: "Кутијата за изложба во ходникот е празна.", en: "The display case in the hallway is empty." }, nextId: "mr_missing", requirement: { clueId: "missing_statuette" } }
            ]
          },
          "mr_missing": {
            id: "mr_missing",
            speaker: { mk: "Марија", en: "Marija" },
            text: {
              mk: "Петар ја обожуваше таа мистрија — тоа беше негов проект, неговото име на него. Мора да го зел последниот пат кога беше тука. Не забележав дека го нема.",
              en: "Petar adored that trowel — it was his project, his name on it. He must have taken it the last time he was here. I didn't notice it was gone."
            },
            options: [{ text: { mk: "Го пронајдовме. Во твојата гаража. Покриено со негова крв.", en: "We found it. In your garage. Covered in his blood." }, nextId: "mr_start", requirement: { clueId: "murder_weapon" } }]
          },
          "mr_weapon": {
            id: "mr_weapon",
            speaker: { mk: "Марија", en: "Marija" },
            text: {
              mk: "Отпечатоците... (Се урива на столот) Беше толку тешко... и остро. Се смееше на тој мост. Рече дека сум само фигура во неговиот план за развој. Не го планирав... само не можев да го оставам да ја гради империјата врз моите коски.",
              en: "The prints... (She collapses into the chair.) It was so heavy... and sharp. He was laughing on that bridge. He said I was just a pawn in his development plan. I didn't plan it... I just couldn't let him build his empire on my bones."
            },
            options: [{ text: { mk: "Готово е, Марија.", en: "It's over, Marija." }, nextId: "mr_exit" }]
          },
          "mr_exit": {
            id: "mr_exit",
            speaker: { mk: "Марија", en: "Marija" },
            text: { mk: "Немам повеќе ништо да кажам на полицијата.", en: "I have nothing more to say to the police." },
            options: []
          }
        }
      }
    },
    clues: {
      "tire_track": {
        id: "tire_track",
        name: { mk: "Траги од гуми на теренец", en: "SUV tyre tracks" },
        imageSource: "/assets/evidence/tire_track.jpg",
        description: { mk: "Тешки шари пронајдени на Камен Мост. Се совпаѓаат со Г-Вагонот на Горан Марков.", en: "Heavy tread found at the Stone Bridge. Matches Goran Markov's G-Wagon." }
      },
      "receipt": {
        id: "receipt",
        name: { mk: "Сметка од кафана", en: "Kafana receipt" },
        imageSource: "/assets/evidence/receipt.jpg",
        description: { mk: "Сметка од Дебар Маало. Води до Лазо, келнерот.", en: "A receipt from Debar Maalo. Leads to Lazo, the waiter." }
      },
      "hotel_card": {
        id: "hotel_card",
        name: { mk: "Картичка за хотел Арка", en: "Hotel Arka card" },
        imageSource: "/assets/evidence/hotel_card.jpg",
        description: { mk: "Пронајдена во Дебар Маало. Споменува Соба 402.", en: "Found in Debar Maalo. Mentions Room 402." }
      },
      "cufflink": {
        id: "cufflink",
        name: { mk: "Манжетна со буквата 'С'", en: "'S' cufflink" },
        imageSource: "/assets/evidence/cufflink.jpg",
        description: { mk: "Пронајдена во Хотел Арка. Се совпаѓа со онаа што недостасува на жртвата.", en: "Found at Hotel Arka. Matches the one missing from the victim." }
      },
      "blackmail_docs": {
        id: "blackmail_docs",
        name: { mk: "Досиеа за уцена", en: "Blackmail files" },
        imageSource: "/assets/evidence/blackmail_docs.jpg",
        description: { mk: "Докажува дека Стојанов ја принудувал Марија да шпионира против нејзиниот сопруг.", en: "Proves Stojanov was forcing Marija to spy on her husband." }
      },
      "murder_weapon": {
        id: "murder_weapon",
        name: { mk: "Сребрена мистрија", en: "Silver trowel" },
        imageSource: "/assets/evidence/murder_weapon.jpg",
        description: {
          mk: "Пронајдено скриено во гаражата на Маркови, завиткано во крпа за чистење. Крвта на рачката едвај се исушила. Потребна е лабораториска анализа.",
          en: "Found hidden in the Markovs' garage, wrapped in a cleaning rag. The blood on the handle has barely dried. Lab analysis required."
        }
      },
      "fingerprints": {
        id: "fingerprints",
        name: { mk: "Отпечатоци на Марија", en: "Marija's fingerprints" },
        imageSource: "/assets/evidence/fingerprints.jpg",
        description: { mk: "Форензичко поклопување: отпечатоците на Марија Маркова пронајдени на оружјето за убиство.", en: "Forensic match: Marija Markova's fingerprints found on the murder weapon." }
      },
      "forensic_report": {
        id: "forensic_report",
        name: { mk: "Лабораториски извештај", en: "Lab report" },
        imageSource: "/assets/evidence/forensic_report.jpg",
        description: { mk: "Клетки на кожа на копчата за манжетни обезбедуваат ДНК поклопување за Марија Маркова.", en: "Skin cells on the cufflink provide a DNA match for Marija Markova." }
      },
      "missing_statuette": {
        id: "missing_statuette",
        name: { mk: "Празна кутија за изложба", en: "Empty display case" },
        imageSource: "/assets/evidence/missing_statuette.jpg",
        description: { mk: "Кутијата за изложба на сребрена мистрија е празна во куќата на Маркови.", en: "The silver trowel's display case in the Markov house is empty." }
      },
      "guard_logbook": {
        id: "guard_logbook",
        name: { mk: "Дневник на чуварот", en: "Watchman's logbook" },
        imageSource: "/assets/evidence/guard_logbook.jpg",
        description: { mk: "Запис од 02:58: 'Жена, темен мантил, голем темен теренец, насока Водно.' Напишано со рака на Ристо.", en: "Entry at 02:58: 'Woman, dark coat, large dark SUV, heading to Vodno.' In Risto's handwriting." }
      },
      "migraine_relief": {
        id: "migraine_relief",
        name: { mk: "Аналгетици", en: "Painkillers" },
        imageSource: "/assets/evidence/migraine_relief.jpg",
        description: { mk: "Лековите на Виктор. Неопходни за да остане фокусиран.", en: "Viktor's medication. Essential to keep him focused." }
      }
    },
    solution: {
      killerId: "marija",
      motiveId: "revenge",
      evidenceId: "murder_weapon"
    }
  }
};
