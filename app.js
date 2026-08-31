// ----------------------------------------------------
// DATABASE OF STAGES, RECOMMENDATIONS AND CHATBOT DATA
// ----------------------------------------------------
const stagesData = [
    {
        id: 0,
        name: "Tehotenstvo",
        ageLabel: "Termín pred nami",
        avatar: "assets/avatar_pregnancy.jpg",
        title: "Ahoj budúca mamička a ocko!",
        greeting: "Teším sa, že som s vami už od samého začiatku! Volám sa Eliška a spoločne sa pripravíme na ten najkrajší príchod vášho bábätka. Vyberte si tému, ktorá vás zaujíma, alebo mi napíšte vašu otázku.",
        advice: {
            physical: `
                <h4 class="advice-section-title">Veľkosť bábätka počas tehotenstva</h4>
                <div style="margin-bottom:16px; text-align:center;">
                    <img src="assets/baby_fruit_size.jpg" alt="Porovnanie veľkosti bábätka k ovociu" style="width:100%; border-radius:12px; box-shadow:0 4px 12px rgba(0,0,0,0.05); margin-bottom: 12px;">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 8px; text-align: left; background: var(--bg-card); padding: 12px; border-radius: 12px; font-size: 11px; border: 1px solid var(--border-card);">
                        <div><strong>1. fáza (8. týždeň):</strong><br>🍓 Malina<br><span style="color:var(--text-muted);">(cca 1.6 cm, 1 g)</span></div>
                        <div><strong>2. fáza (12. týždeň):</strong><br>🍋 Limetka<br><span style="color:var(--text-muted);">(cca 5.4 cm, 14 g)</span></div>
                        <div><strong>3. fáza (20. týždeň):</strong><br>🍌 Banán<br><span style="color:var(--text-muted);">(cca 25 cm, 300 g)</span></div>
                        <div><strong>4. fáza (28. týždeň):</strong><br>🍆 Baklažán<br><span style="color:var(--text-muted);">(cca 38 cm, 1 kg)</span></div>
                        <div><strong>5. fáza (40. týždeň):</strong><br>🍉 Melón<br><span style="color:var(--text-muted);">(cca 51 cm, 3.5 kg)</span></div>
                    </div>
                </div>
                <h4 class="advice-section-title" style="margin-top:16px;">Zmeny vo vašom tele</h4>
                <p style="margin-bottom:12px; color:var(--text-muted);">Tehotenstvo je obdobie neuveriteľných fyzických zmien. Vaše telo vytvára nový život:</p>
                <ul class="advice-list">
                    <li><strong>1. trimester:</strong> Môže sa objaviť ranná nevoľnosť, únava a citlivosť na pachy. Tvorí sa placenta a dôležité orgány bábätka.</li>
                    <li><strong>2. trimester:</strong> Často označovaný ako najpríjemnejší. Bruško začína rásť, ustupujú nevoľnosti a pocítite prvé pohyby (okolo 20. týždňa).</li>
                    <li><strong>3. trimester:</strong> Bábätko rýchlo priberá. Môžete pociťovať záťaž na chrbticu, opuchy nôh a poslíčkov (Braxton-Hicksove kontrakcie).</li>
                </ul>
            `,
            mental: `
                <h4 class="advice-section-title">Hormóny a emócie</h4>
                <p style="margin-bottom:12px; color:var(--text-muted);">Psychické zdravie je rovnako dôležité ako to fyzické:</p>
                <ul class="advice-list">
                    <li><strong>Emocionálny kolotoč:</strong> Rýchle zmeny nálad sú kvôli hormónom (estrogén a progesterón) úplne prirodzené.</li>
                    <li><strong>Príprava na novú rolu:</strong> Je normálne cítiť obavy z pôrodu a z toho, či budete dobrým rodičom. Hovorte o svojich pocitoch s partnerom.</li>
                    <li><strong>Psychohygiena:</strong> Doprajte si dostatok spánku, čítajte knihy o rodičovstve s nadhľadom a vyhýbajte sa strašidelným pôrodným príbehom na internete.</li>
                </ul>
            `,
            nutrition: `
                <h4 class="advice-section-title">Čo jesť a čomu sa vyhnúť</h4>
                <p style="margin-bottom:12px; color:var(--text-muted);">Strava ovplyvňuje zdravie matky aj vývoj plodu:</p>
                <ul class="advice-list">
                    <li><strong>Dôležité živiny:</strong> Kyselina listová (prevencia vývojových chýb), železo (tvorba krvi), vápnik (kosti a zuby) and Omega-3 (vývoj mozgu).</li>
                    <li><strong>Pravidlo kvality:</strong> Neplatí, že musíte "jesť za dvoch". Dôležitá je nutričná hustota jedla – čerstvá zelenina, celozrnné obilniny, chudé mäso a ryby.</li>
                    <li><strong>Zakázané potraviny:</strong> Surové mäso a ryby (sushi), nepasterizované syry a mliečne výrobky, surové vajcia (riziko salmonelózy a listeriózy), a striktne sa vyhýbajte alkoholu a nadmernému kofeínu.</li>
                </ul>
            `,
            tips: `
                <h4 class="advice-section-title">Praktické kroky pred narodením</h4>
                <ul class="advice-list">
                    <li><strong>Výber pediatra:</strong> Začnite hľadať lekára pre dieťa už v 30. týždni tehotenstva. Zavolajte mu a overte si, či vás po pôrode prijme.</li>
                    <li><strong>Kurz predpôrodnej prípravy:</strong> Pomôže vám aj partnerovi spoznať priebeh pôrodu a základy starostlivosti o novorodenca.</li>
                    <li><strong>Taška do pôrodnice:</strong> Pripravte si ju okolo 35. týždňa. Nezabudnite na doklady (tehotenskú knižku), veci pre seba a pre bábätko na cestu domov.</li>
                </ul>
            `
        },
        checklist: [
            "Kúpiť a pravidelne užívať tehotenské vitamíny (kyselina listová, D, DHA)",
            "Absolvovať pravidelné poradne u gynekológa a screeningové ultrazvuky",
            "Vybrať a kontaktovať budúceho pediatra pre bábätko",
            "Pripraviť výbavičku (postieľka, kočík, prvé oblečenie veľkosti 56 a 62)",
            "Zbaliť si tašku do pôrodnice pre seba aj bábätko",
            "Vybaviť materskú dovolenku v Sociálnej poisťovni"
        ],
        mustHave: [
            "Kyselina listová and prenatálne tehotenské vitamíny",
            "Tehotenský preukaz (noste ho všade so sebou)",
            "Komfortné bezšvové spodné prádlo a tehotenské oblečenie",
            "Detská postieľka s kvalitným a pevným matracom",
            "Detská autosedačka (vajíčko) s novorodeneckou vložkou",
            "Základné novorodenecké oblečenie (body, dupačky veľkosti 56 a 62)",
            "Šetrný prací gél pre novorodencov a citlivú pokožku"
        ],
        niceToHave: [
            "Veľký tehotenský vankúš na dojčenie (uľahčí spánok na boku v 3. trimestri)",
            "Monitor dychu bábätka (pre pocit bezpečia v postieľke)",
            "Plienkový kôš so špeciálnou technológiou uzatvárania pachov",
            "Elektronická opatrovateľka (baby monitor / pestúnka)",
            "Špeciálna kozmetika proti striám pre nastávajúcu mamičku"
        ],
        milestones: [
            "Prekonanie 1. trimestra (týždeň 13) 🎉",
            "Prvé pohyby bábätka v brušku 💓",
            "Úspešný veľký ultrazvuk v 20. týždni 🔍",
            "Určenie pohlavia bábätka 👧/👦",
            "Glukózový tolerančný test (OGTT) 🧪",
            "Prekročenie 30. týždňa tehotenstva 🤰"
        ],
        chat: [
            {
                q: "Čo si zbaliť do pôrodnice?",
                a: "Zbaľ si: tehotenskú knižku, občiansky preukaz a sobášny list (alebo zápis o otcovstve). Pre seba: 2-3 nočné košele na dojčenie, popôrodné nohavičky a vložky, uteráky, podprsenku na dojčenie a osobné hygienické potreby. Pre bábätko: jednorazové plienky (veľkosť 1), vlhčené obrúsky, detské body a oblečenie na prepustenie."
            },
            {
                q: "Aké vitamíny sú kľúčové v tehotenstve?",
                a: "Najdôležitejšia je kyselina listová (ideálne v aktívnej forme folátu) v prvom trimestri. Počas celého tehotenstva je skvelé dopĺňať vitamín D, železo (ak zistia chudokrvnosť), jód, horčík (proti kŕčom v nohách a tvrdnutiu bruška) a Omega-3 mastné kyseliny (DHA) pre vývoj mozgu."
            },
            {
                q: "Kedy si vybrať pediatra?",
                a: "Približne v 7. až 8. mesiaci tehotenstva. Vyhľadaj si pediatra v okolí (podľa recenzií či odporúčaní), zavolaj mu a spýtaj sa, či berie nových pacientov a aký je postup, keď sa bábätko narodí."
            }
        ]
    },
    {
        id: 1,
        name: "Novorodenec",
        ageLabel: "0 - 1 mesiac",
        avatar: "assets/avatar_newborn.jpg",
        title: "Vitaj na svete, drobček!",
        greeting: "Mám len pár dní, učím sa dýchať, spoznávam tvoju vôňu a hlas. Svet vonku je pre mňa obrovský a hlučný. Ja, tvoja asistentka Eliška, ti pomôžem zorientovať sa v prvých dňoch po pôrode.",
        advice: {
            physical: `
                <h4 class="advice-section-title">Prvé dni a zmeny tela</h4>
                <p style="margin-bottom:12px; color:var(--text-muted);">Novorodenec sa adaptuje na život mimo maternice:</p>
                <ul class="advice-list">
                    <li><strong>Hmotnostný úbytok:</strong> V prvých 3-4 dňoch je normálne, ak bábätko schudne 7-10% svojej pôrodnej váhy. Do 10. dňa by ju malo získať späť.</li>
                    <li><strong>Pokožka a pupočný pahýľ:</strong> Pokožka sa môže lúpať, čistí sa. Pupočný pahýľ udržujte v suchu a čistote, kým sám neodpadne (zvyčajne za 1-3 týždne).</li>
                    <li><strong>Zmysly:</strong> Bábätko vidí neostro, najlepšie na vzdialenosť 20-30 cm (vzdialenosť k tvári matky pri dojčení). Reaguje na známe zvuky a upokojuje sa vašou vôňou.</li>
                </ul>
            `,
            mental: `
                <h4 class="advice-section-title">Potreba bezpečia a bonding</h4>
                <ul class="advice-list">
                    <li><strong>Štvrtý trimester:</strong> Prvé tri mesiace života bábätka sa často označujú ako štvrtý trimester. Potrebuje tesnú blízkosť, teplo a hojdanie, ktoré pripomína maternicu.</li>
                    <li><strong>Plač ako komunikácia:</strong> Plačom novorodenec nemanipuluje. Vyjadruje ním hlad, únavu, zimu, mokrú plienku alebo potrebu kontaktu.</li>
                    <li><strong>Dotyk a spánok:</strong> Nosenie na rukách, hladkanie a kontakt koža na kožu pomáhajú stabilizovať srdcový tep dieťatka a budovať silné citové puto.</li>
                </ul>
            `,
            nutrition: `
                <h4 class="advice-section-title">Kŕmenie na požiadanie</h4>
                <ul class="advice-list">
                    <li><strong>Materské mlieko:</strong> Pršie 2-3 dni sa tvorí kolostrum – husté mlieko plné protilátok. Okolo 3. až 5. dňa nastupuje plná laktácia.</li>
                    <li><strong>Frekvencia dojčenia:</strong> Dojčite na požiadanie, nie podľa hodín. Novorodenec sa môže chcieť dojčiť 8 až 12-krát za deň.</li>
                    <li><strong>Správne prisatie:</strong> Prisatie nesmie bolieť. Ak cítite bolesť, upravte polohu alebo kontaktujte certifikovanú laktačnú poradkyňu.</li>
                </ul>
            `,
            tips: `
                <h4 class="advice-section-title">Základná hygiena a bezpečnosť</h4>
                <ul class="advice-list">
                    <li><strong>Kúpanie:</strong> Netreba kúpať každý deň, stačí 2-3x týždenne. Čistá voda je pre citlivú pokožku najlepšia, mydlo používajte minimálne.</li>
                    <li><strong>Spánok na chrbte:</strong> Dieťatko vždy ukladajte spať na chrbát na pevný matrac. Z postieľky odstráňte vankúše, plyšové hračky a mantinely kvôli bezpečnosti.</li>
                    <li><strong>Prechádzky:</strong> Ak je vonku pekné počasie, na prvú krátku prechádzku môžete ísť už po prepustení z pôrodnice. V zime začínajte postupne vetraním pri okne.</li>
                </ul>
            `
        },
        checklist: [
            "Ohlásiť prepustenie z pôrodnice pediatrovi do 24 hodín",
            "Absolvovať prvú novorodeneckú prehliadku u pediatra",
            "Zaregistrovať dieťatko na zdravotnej poisťovni a požiadať o rodný list na matrike",
            "Pravidelne podávať predpísaný Vitamín D (od 2. týždňa) a prípadne Vitamín K",
            "Čistiť pupočný pahýľ podľa pokynov lekára",
            "Zabezpečiť dostatok oddychu pre mamičku počas šestonedelia"
        ],
        mustHave: [
            "Jednorazové plienky veľkosť 1 (min. 2-3 balenia)",
            "Vlhčené utierky bez parfumu a jemné vatové tampóny",
            "60% lieh na pupok a detský teplomer s ohybnou špičkou",
            "Lanolínová masť na bradavky pre mamičku a krém proti zapareninám pre bábätko",
            "Zavinovačka pre pevný spánok a 5 ks bavlnených plienok",
            "Kočík a vanička na kúpanie bábätka"
        ],
        niceToHave: [
            "Hniezdočko pre bábätko na bezpečné spanie na gauči alebo posteli",
            "Detská váha na kontrolu úbytku a prírastku hmotnosti",
            "Cumlík pre novorodencov",
            "Pestúnka s kamerou",
            "Rukavičky proti poškriabaniu nechtami"
        ],
        milestones: [
            "Udržanie očného kontaktu na chvíľu 👀",
            "Prvé otočenie hlavičky za zvukom 👂",
            "Zahojenie pupočného pahýľa 🩹",
            "Prvý krátky úsmev (zatiaľ nevedomý) 😊",
            "Dosiahnutie pôrodnej hmotnosti po úbytku ⚖️"
        ],
        chat: [
            {
                q: "Ako často má novorodenec spať a bdieť?",
                a: "Novorodenci spia v priemere 16 až 18 hodín denne. Ich spánok je však rozdelený do kratších úsekov (2-4 hodiny) cez deň aj v noci, pretože majú malý žalúdok a potrebujú často jesť. Fáza bdenia trvá zvyčajne len 45 až 60 minút vrátane kŕmenia a prebaľovania."
            },
            {
                q: "Čo robiť, ak má dieťatko koliku a plače?",
                a: "Kolika je často spôsobená nezrelosťou čriev a prehĺtaním vzduchu. Pomáha: nosenie v polohe na tigríka (bruškom na predlaktí), jemná masáž bruška v smere hodinových ručičiek, prikladanie teplého obkladu, cvičenie nožičkami k brušku, dbanie na odgrgnutie po kŕmení, prípadne kvapky s laktázou či simetikonóm po porade s lekárom."
            },
            {
                q: "Kedy môžeme ísť s novorodencom prvýkrát von?",
                a: "Ak je dieťatko zdravé a narodilo sa v termíne, v lete môžete ísť na krátku prechádzku (15-30 min) takmer hneď. V zime najprv dieťa naobliekajte a dajte spinkať pri otvorenom okne (tzv. zvykanie), a na prechádzku choďte po cca 7-10 dňoch, ak nie je teplota pod -5 °C."
            }
        ]
    },
    {
        id: 2,
        name: "Dojča",
        ageLabel: "1 - 12 mesiacov",
        avatar: "assets/avatar_infant.jpg",
        title: "Už sa plazím a objavujem svet!",
        greeting: "Rastiem ako z vody! Volám sa Eliška a spoločne prejdeme obdobím zavádzania prvých príkrmov, prvých zúbkov a lozenia po celom byte. Pozri sa na rady, ktoré som si pre teba pripravila.",
        advice: {
            physical: `
                <h4 class="advice-section-title">Hrubá motorika a zúbky</h4>
                <ul class="advice-list">
                    <li><strong>Pohybový vývoj:</strong> Okolo 3. mesiaca dieťatko spoľahlivo pasie koníčky. Okolo 6. mesiaca sa pretáča z chrbátika na bruško. Medzi 7. a 10. mesiacom sa učí liezť, sedieť a okolo 1. roka sa stavia na nôžky.</li>
                    <li><strong>Čas na brušku (Tummy Time):</strong> Dávajte bábätko na pevný podklad na bruško niekoľkokrát denne počas bdenia – posilňuje to krčné a chrbtové svaly dôležité pre sedenie a lozenie.</li>
                    <li><strong>Rast zubov:</strong> Prvé zúbky (rezáky) sa prerezávajú najčastejšie medzi 6. a 8. mesiacom. Môže to sprevádzať zvýšené slintanie, nervozita či hryzenie vecí.</li>
                </ul>
            `,
            mental: `
                <h4 class="advice-section-title">Komunikácia a prvé slová</h4>
                <ul class="advice-list">
                    <li><strong>Sociálny úsmev:</strong> Okolo 2. mesiaca sa bábätko začína vedome usmievar na vašu tvár. Okolo 6. mesiaca reaguje na svoje meno.</li>
                    <li><strong>Džavotanie:</strong> Okolo 4.-6. mesiaca začína vyslovovať slabiky (ba-ba, ma-ma). Na konci 1. roka vie spojiť slabiku s osobou (cielené 'mama', 'tata').</li>
                    <li><strong>Separačná úzkosť:</strong> Okolo 8. mesiaca si dieťa začína uvedomovať, že matka je samostatná bytosť. Môže začať plakať, keď odídete z miestnosti. Je to znak zdravého mentálneho vývoja.</li>
                </ul>
            `,
            nutrition: `
                <h4 class="advice-section-title">Prvé príkrmy a strava</h4>
                <p style="margin-bottom:12px; color:var(--text-muted);">Prechod z mliečnej stravy na pevnú:</p>
                <ul class="advice-list">
                    <li><strong>Kedy začať:</strong> Výlučne dojčené deti od ukončeného 6. mesiaca. Deti na UM od ukončeného 4. až 5. mesiaca. Dieťa musí stabilne držať hlavičku a javiť záujem o jedlo.</li>
                    <li><strong>Prvá zelenina:</strong> Začíname na obed jednodruhovou varenou zeleninou (mrkva, zemiak, tekvica, zemiak). Jeden druh dávame 3 dni po sebe, aby sme sledovali alergické reakcie.</li>
                    <li><strong>Pridávanie ďalších zložiek:</strong> Po 2-3 týždňoch pridávame chudé mäso (králik, morka, teľacie) a lepok. Ovocie zavádzame až po zelenine, aby si dieťa nezvyklo iba na sladkú chuť.</li>
                    <li><strong>Pitný režim:</strong> S príkrmami začnite ponúkať dojčenskú vodu z pohára (nie z fľašky so cumľom), aby sa dieťa učilo piť.</li>
                </ul>
            `,
            tips: `
                <h4 class="advice-section-title">Bezpečnosť domova a spánok</h4>
                <ul class="advice-list">
                    <li><strong>Zabezpečenie domácnosti:</strong> Keď sa dieťa začne plaziť, dajte kryty na elektrické zásuvky, chráňte ostré rohy nábytku a schody zaistite zábranou. Odstráňte z dosahu drobné predmety a chemikálie.</li>
                    <li><strong>Spánkový režim:</strong> Vytvorte si pevný večerný rituál (kúpanie, knižka, dojčenie/mliečko, spánok). Pomôže to dieťaťu lepšie prespať noc.</li>
                    <li><strong>Hračky:</strong> Podporujte rozvoj hračkami zodpovedajúcimi veku – hrkálky, kontrastné knižky, neskôr kocky a zvukové hračky.</li>
                </ul>
            `
        },
        checklist: [
            "Absolvovať preventívne prehliadky u pediatra (podľa očkovacieho kalendára)",
            "Absolvovať prvé povinné očkovanie (v 3. a 5. mesiaci)",
            "Začať s prvými príkrmami (zelenina -> mäso -> lepok -> ovocie)",
            "Kúpiť prvé hryzadlo na uľahčenie prerezávania zúbkov",
            "Zabezpečiť elektrické zásuvky a ostré rohy v byte",
            "Prejsť z hlbokej vaničky kočíka na športovú časť"
        ],
        mustHave: [
            "Plastová alebo silikónová detská lyžička",
            "Bryndáky so záchytným vačkom na jedlo",
            "Jedálenská stolička s bezpečnostnými popruhmi",
            "Detské hryzadlá (chladené vodou) pre úľavu zúbkov",
            "Záslepky do elektrických zásuviek a poistky na skrinky",
            "Športový kočík (keď dieťa vyrastie z vaničky)"
        ],
        niceToHave: [
            "Hrazdička pre rozvoj zmyslov a tummy time hry",
            "Detský nosič alebo šatka (ak radi chodíte bez kočíka)",
            "Cestovná skladacia postieľka na výlety",
            "Odsávačka hlienov na domáci vysávač",
            "Hrnček s 360-stupňovým náustkom na učenie pitia vody"
        ],
        milestones: [
            "Cielený sociálny úsmev (okolo 2. mesiaca) 😄",
            "Stabilné pasenie koníčkov (okolo 3-4. mesiaca) 🐢",
            "Úchop hračky oboma rukami (okolo 4. mesiaca) 🧸",
            "Pretočenie sa z chrbta na bruško (okolo 5-6. mesiaca) 🔄",
            "Prvá ochutnávka zeleninového príkrmu (okolo 6. mesiaca) 🥕",
            "Samostatný sed bez opory (okolo 7-8. mesiaca) 🧘",
            "Začiatok štvornožkovania / lozenia (okolo 8-9. mesiaca) 🚼",
            "Prvý zúbok vonku! (okolo 6-8. mesiaca) 🦷",
            "Postavenie sa pri nábytku (okolo 10. mesiaca) 🪜",
            "Prvé cielené slovo (mama/tata, okolo 12. mesiaca) 🗣️"
        ],
        chat: [
            {
                q: "Aké potraviny sú silné alergény a kedy ich zaviesť?",
                a: "Alergény (ako lepok, vajcia, arašidové maslo, ryby, mliečne výrobky) sa odporúča zaviesť v tzv. 'imunologickom okne' medzi ukončeným 4. a 7. mesiacom života, ideálne počas pokračujúceho dojčenia. Zavádzajte ich po malých množstvách a vždy len jeden nový alergén naraz."
            },
            {
                q: "Čo robiť, keď dieťa odmieta príkrmy?",
                a: "Netlačte naňho a nenúťte ho nasilu jesť. Spočiatku je príkrm len o spoznávaní nových chutí a textúr. Ak vypľuje mrkvu, skúste to znova o pár dní. Jedlo ponúkajte, keď je dieťa dobre naladené, nie príliš unavené alebo hladné. Buďte trpezliví, niekedy treba potravinu ponúknuť aj 10-15krát."
            },
            {
                q: "Ako podporiť dieťatko v lození?",
                a: "Motivujte ho dávaním zaujímavých hračiek kúsok mimo jeho dosah počas hry na brušku. Nedávajte dieťa do chodítok (pavúkov) ani ho nestavajte na nohy, kým to neurobí samo – škodí to vývoju chrbtice. Dajte mu dostatok voľného priestoru na podlahe (napr. na penovej podložke)."
            }
        ]
    },
    {
        id: 3,
        name: "Batoľa",
        ageLabel: "1 - 3 roky",
        avatar: "assets/avatar_toddler.jpg",
        title: "Ja sám! Skúmam svet na vlastných nohách.",
        greeting: "Už viem behať, skákať a chodiť. Volám sa Eliška a budem stáť pri tebe počas obdobia vzdoru a pri učení sa na nočník. Napíš mi, čo ťa trápi alebo s čím potrebuješ poradiť.",
        advice: {
            physical: `
                <h4 class="advice-section-title">Chôdza, beh a motorika</h4>
                <p style="margin-bottom:12px; color:var(--text-muted);">Zvoľte konkrétnu podfázu v bočnom paneli pre podrobné informácie. Batoľa sa učí ovládať svoje telo:</p>
                <ul class="advice-list">
                    <li><strong>12 - 18 mesiacov:</strong> Prvé krôčiky, stavanie 2 kociek, držanie lyžice, ukázanie prstom.</li>
                    <li><strong>18 - 24 mesiacov:</strong> Rýchly beh, cúvanie, stavanie 4-6 kociek, vyzliekanie.</li>
                    <li><strong>24 - 36 mesiacov:</strong> Skákanie znožmo, chodenie po schodoch, trojkolka, kreslenie čiary a kruhu.</li>
                </ul>
            `,
            mental: `
                <h4 class="advice-section-title">Obdobie vzdoru a rozvoj reči</h4>
                <p style="margin-bottom:12px; color:var(--text-muted);">Rastie nezávislosť a komunikačné schopnosti:</p>
                <ul class="advice-list">
                    <li><strong>Reč:</strong> Od prvých slov po spájanie slov do dvojslovných a neskôr trojslovných viet.</li>
                    <li><strong>Hnev a emócie:</strong> Obdobie vzdoru vrcholí okolo 2. roku. Dieťa zažíva silné emócie, ktoré sa učí zvládať.</li>
                    <li><strong>Napodobňovanie:</strong> Dieťa intenzívne imituje správanie dospelých.</li>
                </ul>
            `,
            nutrition: `
                <h4 class="advice-section-title">Prechod na rodinnú stravu</h4>
                <p style="margin-bottom:12px; color:var(--text-muted);">Strava sa stáva pestrejšou, no dbajte na zdravé návyky:</p>
                <ul class="advice-list">
                    <li><strong>Pravidelnosť:</strong> 5 jedál denne. Dôležitý je dostatok zeleniny, vápnika a zdravých tukov.</li>
                    <li><strong>Menej soli a cukru:</strong> Vyhýbajte sa sladeným nápojom a prebytočnému soleniu.</li>
                </ul>
            `,
            tips: `
                <h4 class="advice-section-title">Tréning na nočník a režim</h4>
                <p style="margin-bottom:12px; color:var(--text-muted);">Užitočné rady pre denný život:</p>
                <ul class="advice-list">
                    <li><strong>Nočník:</strong> Odúčanie od plienok riešte bez tlaku, len keď je bábätko pripravené (spravidla medzi 20-30. mesiacom).</li>
                    <li><strong>Zuby:</strong> Čistenie 2x denne detskou kefkou a pastou s fluoridom. Dočisťovať by mal rodič.</li>
                </ul>
            `
        },
        substages: [
            {
                name: "12 - 18 mesiacov",
                advice: {
                    physical: `
                        <h4 class="advice-section-title">Chôdza a prvý pohyb (12 - 18 mes.)</h4>
                        <ul class="advice-list">
                            <li><strong>Prvé krôčiky:</strong> Väčšina detí začína samostatne chodiť medzi 12. a 15. mesiacom. Chôdza naboso po nerovnom povrchu pomáha budovať klenbu.</li>
                            <li><strong>Jemná motorika:</strong> Dieťa začína stavať vežu z dvoch kociek, rado vhadzuje predmety do otvorov a učí sa držať lyžicu.</li>
                            <li><strong>Bezpečnosť:</strong> Domácnosť musí byť chránená – schody zaistite zábranami, zakryte elektrické zásuvky a ostré rohy nábytku.</li>
                        </ul>
                    `,
                    mental: `
                        <h4 class="advice-section-title">Objavovanie a prvé slová (12 - 18 mes.)</h4>
                        <ul class="advice-list">
                            <li><strong>Prvé slová:</strong> Dieťa začína vyslovovať prvé cielené jednoslabičné slová a napodobňuje zvuky zvierat.</li>
                            <li><strong>Ukazovanie prstom:</strong> Dieťa komunikuje ukazovaním prstom na predmety, ktoré chce alebo ktoré ho zaujali.</li>
                            <li><strong>Hra:</strong> Objavuje príčinu a následok – rado hádže veci na zem a sleduje, čo sa stane.</li>
                        </ul>
                    `,
                    nutrition: `
                        <h4 class="advice-section-title">Prechod na rodinnú stravu (12 - 18 mes.)</h4>
                        <ul class="advice-list">
                            <li><strong>Spoločné stolovanie:</strong> Strava môže byť podobná rodinnej, ale s minimom soli a úplne bez ostrého korenia.</li>
                            <li><strong>Pitie z pohára:</strong> Učte dieťa piť z otvoreného pohára namiesto fľaše so cumľom.</li>
                            <li><strong>Frekvencia jedál:</strong> Ponúkajte 5 menších jedál denne. Dôležitý je dostatok vápnika a zdravých tukov.</li>
                        </ul>
                    `,
                    tips: `
                        <h4 class="advice-section-title">Praktické tipy pre rodičov (12 - 18 mes.)</h4>
                        <ul class="advice-list">
                            <li><strong>Prvé topánočky:</strong> Kupujte až vtedy, keď dieťa urobí prvé kroky v priestore. Podrážka musí byť ohybná a päta pevná.</li>
                            <li><strong>Hranice:</strong> Začnite zavádzať jednoduché, ale konzistentné hranice. Hovorte krátke a jasné pokyny.</li>
                        </ul>
                    `
                },
                milestones: [
                    "Prvé samostatné kroky v priestore 🚶",
                    "Pitie z pohára s malou pomocou 🥤",
                    "Používanie gest (kývanie na rozlúčku) 👋",
                    "Stavanie veže z 2 kociek 🧱",
                    "Ukázanie na žiadaný predmet prstom ☝️"
                ]
            },
            {
                name: "18 - 24 mesiacov",
                advice: {
                    physical: `
                        <h4 class="advice-section-title">Stabilita a aktívny beh (18 - 24 mes.)</h4>
                        <ul class="advice-list">
                            <li><strong>Beh a chôdza:</strong> Chôdza je už stabilná, dieťa začína behať, učí sa cúvať a kopať do lopty bez straty rovnováhy.</li>
                            <li><strong>Stavanie a manipulácia:</strong> Vie postaviť vežu zo 4-6 kociek, listuje v knižkách po jednej stránke a rado čmára na papier.</li>
                            <li><strong>Sebaobsluha:</strong> Snaží sa samostatne vyzliecť jednoduché oblečenie a pomáha pri obliekaní.</li>
                        </ul>
                    `,
                    mental: `
                        <h4 class="advice-section-title">Slovná explózia a napodobňovanie (18 - 24 mes.)</h4>
                        <ul class="advice-list">
                            <li><strong>Rýchly rozvoj reči:</strong> Slovná zásoba sa rýchlo rozširuje. Dieťa začína spájať dve slová (napr. "tata tu", "daj mlieko").</li>
                            <li><strong>Imitácia:</strong> Dieťa intenzívne napodobňuje činnosti dospelých (upratovanie, varenie, telefonovanie).</li>
                            <li><strong>Uvedomenie si seba:</strong> Začína chápať vlastnú identitu, často používa slovo "ja" a "moje".</li>
                        </ul>
                    `,
                    nutrition: `
                        <h4 class="advice-section-title">Rozvíjanie chuti a odmietanie (18 - 24 mes.)</h4>
                        <ul class="advice-list">
                            <li><strong>Selektívnosť v jedle:</strong> Môže sa objaviť odmietanie určitých potravín (neofóbia). Ponúkajte jedlo bez nátlaku, choďte príkladom.</li>
                            <li><strong>Samostatné jedenie:</strong> Nechajte dieťa jesť lyžičkou a rukami, aj keď to znamená neporiadok. Rozvíja to motoriku a nezávislosť.</li>
                        </ul>
                    `,
                    tips: `
                        <h4 class="advice-section-title">Obdobie vzdoru a nočník (18 - 24 mes.)</h4>
                        <ul class="advice-list">
                            <li><strong>Prvé záchvaty hnevu:</strong> Vzdor je prirodzená reakcia na preťaženie emóciami. Zachovajte pokoj, nekričte a dieťa v záchvate nekarhajte.</li>
                            <li><strong>Zoznámenie s nočníkom:</strong> Ak dieťa prejavuje záujem, môžete zakúpiť nočník a nechať ho na ňom posedieť bez tlaku a očakávaní.</li>
                        </ul>
                    `
                },
                milestones: [
                    "Bezpečný beh bez padania 🏃",
                    "Hovorenie aspoň 10-20 slov 🗣️",
                    "Snaženie sa jesť lyžičkou 🥄",
                    "Napodobňovanie domácich prác (upratovanie, varenie) 🧹",
                    "Stavanie veže zo 4 kociek 🧱"
                ]
            },
            {
                name: "24 - 36 mesiacov",
                advice: {
                    physical: `
                        <h4 class="advice-section-title">Skákanie a koordinácia (24 - 36 mes.)</h4>
                        <ul class="advice-list">
                            <li><strong>Skákanie a rovnováha:</strong> Dieťa dokáže skočiť znožmo, učí sa kráčať po schodoch striedaním nôh a rado jazdí na trojkolke či odrážadle.</li>
                            <li><strong>Jemná motorika:</strong> Vie nakresliť zvislú čiaru a kruh, učí sa strihať detskými nožnicami a stavia zložitejšie skladačky.</li>
                        </ul>
                    `,
                    mental: `
                        <h4 class="advice-section-title">Vety a otázky 'Čo je to?' (24 - 36 mes.)</h4>
                        <ul class="advice-list">
                            <li><strong>Hovorenie vo vetách:</strong> Spája 3 a viac slov, učí sa básničky a pesničky a začína klásť otázky "Čo je to?" a neskôr "Prečo?".</li>
                            <li><strong>Sociálna hra:</strong> Začína sa hrať vedľa iných detí (paralelná hra) a postupne sa učí deliť o hračky.</li>
                        </ul>
                    `,
                    nutrition: `
                        <h4 class="advice-section-title">Stravovacie návyky (24 - 36 mes.)</h4>
                        <ul class="advice-list">
                            <li><strong>Zdravé desiate:</strong> Sladkosti nahrádzajte ovocím a zeleninou. Vyhýbajte sa sladeným nápojom.</li>
                            <li><strong>Spoločné menu:</strong> Dieťa je už plnohodnotnú rodinnú stravu, dbajte však na dostatok bielkovín, vápnika a vitamínov.</li>
                        </ul>
                    `,
                    tips: `
                        <h4 class="advice-section-title">Odúčanie plienok a spánok (24 - 36 mes.)</h4>
                        <ul class="advice-list">
                            <li><strong>Tréning na nočník:</strong> Väčšina detí sa v tomto období úspešne odnaučí od plienok počas dňa. Buďte trpezliví, chváľte úspechy a nehody prehliadajte.</li>
                            <li><strong>Obmedzenie obrazoviek:</strong> Čas pred obrazovkami (mobil, TV, tablet) by nemal presiahnuť 1 hodinu denne. Pred spaním obrazovky úplne vypnite.</li>
                        </ul>
                    `
                },
                milestones: [
                    "Chôdza po schodoch striedaním nôh 🪜",
                    "Spájanie 2-3 slov do jednoduchých viet 💬",
                    "Prvé úspešné cikanie do nočníka 🚽",
                    "Samostatné vyzlečenie jednoduchého oblečenia 👕",
                    "Kreslenie zvislej čiary alebo kruhu ✏️"
                ]
            }
        ],
        checklist: [
            "Absolvovať preventívnu prehliadku u pediatra v 18. mesiaci a v 3 rokoch",
            "Navštíviť prvýkrát zubnú ambulanciu (okolo 1. až 1.5 roka)",
            "Kúpiť prvé kvalitné topánočky s pevnou pätou pre chôdzu vonku",
            "Pripraviť nočník a začať s tréningom (v čase pripravenosti)",
            "Prejsť na detskú zubnú pastu s fluoridom a učiť dieťa vypľúvať ju",
            "Prispôsobiť režim dňa jednému poobedňajšiemu spánku"
        ],
        mustHave: [
            "Detský nočník s anatomickým tvarom",
            "Detská zubná kefka s jemnými štetinkami a zubná pasta (s fluoridom)",
            "Topánočky s ohybnou podrážkou a pevným členkom pre prvé kroky vonku",
            "Schodisková bezpečnostná bránka (ak máte dom so schodmi)",
            "Zábrana na bežnú postieľku (pri prechode na veľkú posteľ)"
        ],
        niceToHave: [
            "Odrážadlo na trénovanie stability a rovnováhy",
            "Malý batôžtek na prechádzky (dieťa si učí nosiť vlastnú hračku)",
            "Stupienok k umývadlu v kúpeľni",
            "Plastové hračky do pieskoviska a vedierko",
            "Tréningové nohavičky na odúčanie plienok"
        ],
        chat: [
            {
                q: "Čo robiť pri hysterickom záchvate hnevu v obchode?",
                a: "Zachovajte pokoj (váš krik situáciu len zhorší). Presuňte dieťa na bezpečné a pokojnejšie miesto. Nekarhajte ho ani sa nesnažte logicky argumentovať (v záchvate to nevníma). Buďte blízko, chráňte ho pred zranením. Keď búrka prejde, pevne ho objímte a pomenujte emóciu: 'Hneval si sa, lebo som nekúpila autíčko. Rozumiem.'"
            },
            {
                q: "Kedy a ako začať odúčať od plienok?",
                a: "Najlepší čas býva medzi 20. a 30. mesiacom. Dieťa by malo vedieť vyjadriť, že ciká/kaká, a mať záujem o nočník. Kúpte pekný nočník, nechajte dieťa bez plienky počas teplých dní, pravidelne mu ponúkajte možnosť vycikať sa. Chváľte za úspech, nehody ignorujte a nikdy dieťa netrestajte."
            },
            {
                q: "Dieťa odmieta jesť zeleninu. Ako na to?",
                a: "Batoľatá prechádzajú fázou neofóbie (strach z nového jedla). Choďte príkladom a jedzte zeleninu sami. Zapojte dieťa do prípravy (napr. umývanie zeleniny). Ponúkajte ju v rôznych formách (pyré, polievka, placky, nakrájaná na tvary). Netlačte naňho – niekedy musí dieťa jedlo vidieť 10-krát, kým ho ochutná."
            }
        ]
    },
    {
        id: 4,
        name: "Predškolák",
        ageLabel: "3 - 6 rokov",
        avatar: "assets/avatar_preschooler.jpg",
        title: "Som veľký predškolák! Chystám sa do škôlky.",
        greeting: "Viem už kresliť, strihať a rozprávať básničky. Volám sa Eliška a pomôžem vám zvládnuť nástup do materskej školy a zápis do základnej školy. Napíšte mi, čo sa chcete o mne alebo predškolskom veku dozvedieť.",
        advice: {
            physical: `
                <h4 class="advice-section-title">Hrubá motorika, šport a jemná motorika</h4>
                <ul class="advice-list">
                    <li><strong>Pohybové zručnosti:</strong> Dieťa v tomto veku vie skákať na jednej nohe, hádzať a chytať loptu, učí sa bicyklovať bez pomocných koliesok, lyžovať či plávať. Podporujte pobyt na čerstvom vzduchu.</li>
                    <li><strong>Jemná motorika a kreslenie:</strong> Predškolák správne drží ceruzku (trojhranný úchop), vie strihať nožnicami pozdĺž čiary, vyfarbovať bez pretiahnutia a nakresliť postavu človeka s hlavou, trupom a končatinami.</li>
                    <li><strong>Sebaobsluha:</strong> Dieťa sa dokáže samostatne obliecť, obuť (okrem šnúrok), použiť toaletu, spláchnuť a umyť si ruky mydlom.</li>
                </ul>
            `,
            mental: `
                <h4 class="advice-section-title">Rozvoj myslenia, reč a socializácia</h4>
                <ul class="advice-list">
                    <li><strong>Vek otázok 'Prečo?':</strong> Dieťa aktívne skúma logiku sveta. Trpezlivo odpovedajte na jeho zvedavé otázky, podporuje to jeho kritické myslenie.</li>
                    <li><strong>Výslovnosť a reč:</strong> Slovná zásoba presahuje 1000 slov. Reč by mala byť čistá a gramaticky správna. Ak dieťa po 4. roku nesprávne vyslovuje hlásky (najmä R, L, sykavky), je vhodné navštíviť logopéda.</li>
                    <li><strong>Kolektív a rovesníci:</strong> Hra sa mení na kooperatívnu – deti sa hrajú spoločne, učia sa deliť o hračky, spolupracovať a vyrovnávať sa s prehrou v hre.</li>
                </ul>
            `,
            nutrition: `
                <h4 class="advice-section-title">Pestrosť a zdravé stravovacie návyky</h4>
                <ul class="advice-list">
                    <li><strong>Pravidelnosť a pestrosť:</strong> Zabezpečte pestrú stravu bohatú na celozrnné výrobky, chudé bielkoviny, vápnik a veľa čerstvej zeleniny a ovocia.</li>
                    <li><strong>Zdravý vzťah k jedlu:</strong> Neodmeňujte dieťa sladkosťami a nepoužívajte jedlo ako trest. Zapájajte dieťa do nakupovania a prípravy jednoduchých jedál.</li>
                    <li><strong>Sladené nápoje a cukor:</strong> Minimalizujte konzumáciu sladených limonád a priemyselne spracovaných sladkostí. Najlepším nápojom zostáva čistá voda.</li>
                </ul>
            `,
            tips: `
                <h4 class="advice-section-title">Príprava na materskú a základnú školu</h4>
                <ul class="advice-list">
                    <li><strong>Nástup do škôlky:</strong> Trénujte krátke odlúčenia. Rozprávajte sa o škôlke pozitívne, no realisticky. Nastavte spoločne rannú rutinu.</li>
                    <li><strong>Digitálny čas (Screen Time):</strong> Obmedzte sledovanie televízie, tabletov a telefónov na maximálne 1 hodinu denne. Vyberajte iba edukatívny a vekovo vhodný obsah. Nepovoľujte obrazovky pred spaním.</li>
                    <li><strong>Príprava na školu:</strong> Precvičujte určovanie pravej/ľavej strany, geometrické tvary, rozoznávanie prvej hlásky v slove a počítanie do 10.</li>
                </ul>
            `
        },
        checklist: [
            "Podať prihlášku a absolvovať zápis do materskej školy",
            "Absolvovať preventívnu prehliadku u pediatra v 5 rokoch (pred nástupom do školy)",
            "Absolvovať preventívnu prehliadku u zubného lekára 2-krát ročne",
            "Učiť dieťa správnemu držaniu ceruzky a strihaniu nožnicami",
            "Absolvovať zápis do základnej školy (okolo 6. roku)",
            "Naučiť dieťa bicyklovať sa alebo jazdiť na kolobežke"
        ],
        mustHave: [
            "Ergonomický ruksak do škôlky na prezuvky a náhradné oblečenie",
            "Detské nožnice so zaoblenými hrotmi",
            "Pracovné zošity pre predškolákov (rozvoj grafomotoriky a logiky)",
            "Športová obuv s priedušným povrchom na detské ihrisko",
            "Detská fľaša na vodu z nezávadného plastu / nerezu, odolná voči vyliatiu"
        ],
        niceToHave: [
            "Bicykel bez pomocných koliesok alebo kolobežka",
            "Jednoduché stolové spoločenské hry na učenie rešpektovania pravidiel",
            "Písací detský stôl a stolička prispôsobená výške dieťaťa",
            "Knihy so zameraním na encyklopedické a zvedavé témy ('Prečo?')",
            "Detský jednoduchý fotoaparát na zachytenie vlastného pohľadu na svet"
        ],
        milestones: [
            "Samostatné oblečenie sa vrátane gombíkov a zipsu 🧥",
            "Správny trojprstý úchop ceruzky ✍️",
            "Strihanie nožnicami pozdĺž čiary ✂️",
            "Jazda na bicykli bez pomocných koliesok 🚲",
            "Spoznanie a pomenovanie základných farieb a tvarov 🎨",
            "Počítanie aspoň do 10 🔢",
            "Čistá výslovnosť všetkých hlások vrátane R a L 🗣️"
        ],
        chat: [
            {
                q: "Ako uľahčiť dieťaťu adaptáciu na škôlku?",
                a: "Začnite s postupným zvykaním (napr. na pol dňa). Lúčenie by malo byť krátke, pevné a láskavé – dlhé lúčenie dieťa traumatizuje. Uistite ho, že sa poňho vrátite (napr. 'po spaní'). Doma sa o škôlke rozprávajte, pýtajte sa na kamarátov a doprajte dieťaťu po škôlke čas na spoločný oddych a uvoľnenie emócií."
            },
            {
                q: "Kedy je potrebný logopéd?",
                a: "Ak dieťa po 3. roku vôbec netvorí vety, nerozumie pokynom alebo výrazne zaostáva. Po 4. roku je návšteva vhodná, ak má dieťa ťažkosti s výslovnosťou hlások (sykavky, L, R, mäkčene) alebo ak mu okolie nerozumie. Včasná návšteva logopéda uľahčí nástup do základnej školy."
            },
            {
                q: "Ako riešiť strach a nočné mory u predškolákov?",
                a: "V tomto veku je rozvinutá fantázia, čo vedie k strachu z tmy, strašidiel či zlodejov. Strach nezľahčujte ani sa dieťaťu nesmejte. Pred spaním čítajte len pokojné rozprávky, kúpte malé nočné svetielko alebo 'sprej proti strašidlám' (voda vo flakóne). Uistite ho, že doma je v bezpečí."
            }
        ]
    }
];

// ----------------------------------------------------
// STATE VARIABLES
// ----------------------------------------------------
let currentUser = null;
let currentStage = 0;
let activeAdviceTab = 'physical';
let activeMainTab = 'tasks';
let activeGearSubtab = 'must';
let activeCalcSubtab = 'fever';
let activeToddlerSubstage = 0;
let children = [];
let activeChildId = null;
let milestones = [];
let customTasks = { 0: [], 1: [], 2: [], 3: [], 4: [] };
let customGear = { 0: [], 1: [], 2: [], 3: [], 4: [] };
let activeCommunitySubtab = 'feed';
let activeChatFriendEmail = null;
let currentAppPage = 'dashboard';
let activeSidebarTab = 'gear';
let activeRecipeFilter = 'all';

// ----------------------------------------------------
// DOM ELEMENTS
// ----------------------------------------------------
const landingPage = document.getElementById('landingPage');
const appContainer = document.getElementById('appContainer');
const authModal = document.getElementById('authModal');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const authTabLogin = document.getElementById('authTabLogin');
const authTabRegister = document.getElementById('authTabRegister');
const loginError = document.getElementById('loginError');
const registerError = document.getElementById('registerError');
const welcomeUserText = document.getElementById('welcomeUserText');

const assistantAvatar = document.getElementById('assistantAvatar');
const assistantStageTag = document.getElementById('assistantStageTag');
const assistantTitle = document.getElementById('assistantTitle');
const assistantGreeting = document.getElementById('assistantGreeting');
const guideStageTitle = document.getElementById('guideStageTitle');
const checklistItems = document.getElementById('checklistItems');
const gearChecklistItems = document.getElementById('gearChecklistItems');
const chatHistory = document.getElementById('chatHistory');
const chatQuickReplies = document.getElementById('chatQuickReplies');
const chatInput = document.getElementById('chatInput');
const profileBtnText = document.getElementById('profileBtnText');
const babySummaryText = document.getElementById('babySummaryText');
const milestonesList = document.getElementById('milestonesList');
const timelineProgress = document.getElementById('timelineProgress');

// Modals children/lock/chat widgets
const childrenModal = document.getElementById('childrenModal');
const childrenListContainer = document.getElementById('childrenListContainer');
const addChildFormContainer = document.getElementById('addChildFormContainer');
const showAddChildBtn = document.getElementById('showAddChildBtn');
const lockModal = document.getElementById('lockModal');
const lockModalIcon = document.getElementById('lockModalIcon');
const lockModalTitle = document.getElementById('lockModalTitle');
const lockModalMessage = document.getElementById('lockModalMessage');

// Floating Chat
const chatWidgetToggle = document.getElementById('chatWidgetToggle');
const chatWidgetAvatar = document.getElementById('chatWidgetAvatar');
const chatWidgetWindow = document.getElementById('chatWidgetWindow');

// Calculators Inputs/Outputs
const calcWeightInput = document.getElementById('calcWeightInput');
const dosageParacetamolVal = document.getElementById('dosageParacetamolVal');
const dosageIbuprofen2Val = document.getElementById('dosageIbuprofen2Val');
const dosageIbuprofen4Val = document.getElementById('dosageIbuprofen4Val');
const vaxTableBody = document.getElementById('vaxTableBody');
const sleepCalcIntro = document.getElementById('sleepCalcIntro');
const sleepStatsList = document.getElementById('sleepStatsList');
const sleepTimelineContainer = document.getElementById('sleepTimelineContainer');
const toddlerSubtabsContainer = document.getElementById('toddlerSubtabsContainer');
const milestonesChecklistItems = document.getElementById('milestonesChecklistItems');

// ----------------------------------------------------
// INITIALIZATION
// ----------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    checkUserSession();
});

// ----------------------------------------------------
// AUTHENTICATION LOGIC
// ----------------------------------------------------
function initializeMockUsers() {
    let users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    const mockUsers = [
        { name: "Jana Nováková", role: "mama", email: "jana@example.com", password: "password123", isMock: true },
        { name: "Peter Kováč", role: "otec", email: "peter@example.com", password: "password123", isMock: true },
        { name: "Lucia Balážová", role: "mama", email: "lucia@example.com", password: "password123", isMock: true },
        { name: "Martin Horváth", role: "otec", email: "martin@example.com", password: "password123", isMock: true }
    ];

    let updated = false;
    mockUsers.forEach(mu => {
        if (!users.find(u => u.email === mu.email)) {
            users.push(mu);
            updated = true;
            
            // Also generate their child!
            let mockChildren = [];
            const today = new Date();
            if (mu.email === "jana@example.com") {
                // Samko, 10 months old (Dojča)
                const birthdate = new Date();
                birthdate.setMonth(today.getMonth() - 10);
                mockChildren.push({
                    id: 101,
                    name: "Samko",
                    gender: "chlapec",
                    birthdate: birthdate.toISOString().split('T')[0],
                    isBorn: true
                });
            } else if (mu.email === "peter@example.com") {
                // Elenka, 2 years old (Batoľa)
                const birthdate = new Date();
                birthdate.setFullYear(today.getFullYear() - 2);
                mockChildren.push({
                    id: 102,
                    name: "Elenka",
                    gender: "dieva",
                    birthdate: birthdate.toISOString().split('T')[0],
                    isBorn: true
                });
            } else if (mu.email === "lucia@example.com") {
                // Očakávané bábätko, in 3 months (Tehotenstvo)
                const birthdate = new Date();
                birthdate.setMonth(today.getMonth() + 3);
                mockChildren.push({
                    id: 103,
                    name: "očakávané bábätko",
                    gender: "nevieme",
                    birthdate: birthdate.toISOString().split('T')[0],
                    isBorn: false
                });
            } else if (mu.email === "martin@example.com") {
                // Hanka, 4 years old (Predškolák)
                const birthdate = new Date();
                birthdate.setFullYear(today.getFullYear() - 4);
                mockChildren.push({
                    id: 104,
                    name: "Hanka",
                    gender: "dieva",
                    birthdate: birthdate.toISOString().split('T')[0],
                    isBorn: true
                });
            }
            localStorage.setItem(`babysteps_children_${mu.email}`, JSON.stringify(mockChildren));
            localStorage.setItem(`babysteps_active_child_id_${mu.email}`, mockChildren[0].id.toString());
        }
    });

    if (updated) {
        localStorage.setItem('babysteps_users', JSON.stringify(users));
    }
}

function checkUserSession() {
    initializeMockUsers();
    initializeCommunityPosts();
    const savedUser = localStorage.getItem('babysteps_current_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showApp();
    } else {
        showLanding();
    }
}

function showApp() {
    landingPage.style.display = 'none';
    appContainer.style.display = 'block';
    
    const roleLabel = currentUser.role === 'mama' ? 'mama' : 'otec';
    welcomeUserText.textContent = `Prihlásený/á: ${roleLabel} ${currentUser.name}`;
    
    loadChildren();
    initializeNewUserCommunity(currentUser.email);
    navigateToPage('dashboard');
    updateCommunityBadges();
}

function showLanding() {
    landingPage.style.display = 'flex';
    appContainer.style.display = 'none';
    currentUser = null;
}

function openAuthModal(mode) {
    authModal.classList.add('active');
    switchAuthTab(mode);
}

function closeAuthModal() {
    authModal.classList.remove('active');
    loginForm.reset();
    registerForm.reset();
    loginError.style.display = 'none';
    registerError.style.display = 'none';
}

function switchAuthTab(mode) {
    if (mode === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        authTabLogin.classList.add('active');
        authTabRegister.classList.remove('active');
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        authTabLogin.classList.remove('active');
        authTabRegister.classList.add('active');
    }
}

function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value.trim();
    const role = document.querySelector('input[name="parentRole"]:checked').value;
    const email = document.getElementById('registerEmail').value.trim().toLowerCase();
    const password = document.getElementById('registerPassword').value;

    let users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    
    if (users.find(u => u.email === email)) {
        registerError.style.display = 'block';
        return;
    }

    const newUser = { name, role, email, password };
    users.push(newUser);
    localStorage.setItem('babysteps_users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('babysteps_current_user', JSON.stringify(currentUser));
    
    closeAuthModal();
    showApp();
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        loginError.style.display = 'block';
        return;
    }

    currentUser = user;
    localStorage.setItem('babysteps_current_user', JSON.stringify(currentUser));
    
    closeAuthModal();
    showApp();
}

function logout() {
    localStorage.removeItem('babysteps_current_user');
    showLanding();
}

// ----------------------------------------------------
// MULTI-CHILDREN PROFILE LOGIC (Scoped per Parent)
// ----------------------------------------------------
function loadChildren() {
    const savedChildren = localStorage.getItem(`babysteps_children_${currentUser.email}`);
    children = savedChildren ? JSON.parse(savedChildren) : [];
    
    const savedActiveId = localStorage.getItem(`babysteps_active_child_id_${currentUser.email}`);
    activeChildId = savedActiveId ? parseInt(savedActiveId) : null;
    
    if (activeChildId && !children.find(c => c.id === activeChildId)) {
        activeChildId = children.length > 0 ? children[0].id : null;
    }
    if (!activeChildId && children.length > 0) {
        activeChildId = children[0].id;
    }
    
    updateActiveChildData();
}

function updateActiveChildData() {
    const activeChild = children.find(c => c.id === activeChildId);
    
    if (activeChild) {
        const isBorn = activeChild.isBorn !== undefined ? activeChild.isBorn : (new Date(activeChild.birthdate) <= new Date());
        const autoStage = determineStageByAge(activeChild.birthdate, isBorn);
        currentStage = autoStage;
        
        loadMilestones(activeChild.id);
        loadCustomTasks(activeChild.id);
        loadCustomGear(activeChild.id);
        
        updateProfileUI(activeChild);
        prepopulateCalculators(activeChild);
    } else {
        activeChildId = null;
        currentStage = 0; 
        loadMilestones('default');
        loadCustomTasks('default');
        loadCustomGear('default');
        
        profileBtnText.textContent = "Moje deti (Žiadne)";
        babySummaryText.textContent = "Pridajte si profil dieťatka a začnite sledovať jeho rast.";
        prepopulateCalculators(null);
    }

    switchStage(currentStage);
}

function getPregnancyWeekAndFruit(birthdateStr) {
    const birth = new Date(birthdateStr);
    const today = new Date();
    if (birth <= today) return null;
    
    const diffTime = birth - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const remainingWeeks = Math.floor(diffDays / 7);
    const currentWeek = 40 - remainingWeeks;
    
    if (currentWeek < 1) return { week: 1, fruit: "makové zrnko 🌱" };
    if (currentWeek > 40) return { week: 40, fruit: "melón 🍉" };
    
    let fruit = "makové zrnko 🌱";
    if (currentWeek >= 6 && currentWeek <= 7) fruit = "hrášok 🟢";
    else if (currentWeek >= 8 && currentWeek <= 9) fruit = "malina 🍓";
    else if (currentWeek >= 10 && currentWeek <= 11) fruit = "jahoda 🍓";
    else if (currentWeek >= 12 && currentWeek <= 14) fruit = "limetka 🍋";
    else if (currentWeek >= 15 && currentWeek <= 17) fruit = "jablko 🍎";
    else if (currentWeek >= 18 && currentWeek <= 22) fruit = "banán 🍌";
    else if (currentWeek >= 23 && currentWeek <= 27) fruit = "cuketa 🥒";
    else if (currentWeek >= 28 && currentWeek <= 31) fruit = "baklažán 🍆";
    else if (currentWeek >= 32 && currentWeek <= 35) fruit = "ananás 🍍";
    else if (currentWeek >= 36) fruit = "melón 🍉";
    
    return { week: currentWeek, fruit: fruit };
}

function determineStageByAge(birthdateStr, isBorn) {
    if (isBorn === false) return 0;
    const birth = new Date(birthdateStr);
    const today = new Date();
    
    if (birth > today) return 0;
    
    let ageMonths = (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth());
    if (today.getDate() < birth.getDate()) ageMonths--;
    
    if (ageMonths < 1) return 1;
    else if (ageMonths < 12) return 2;
    else if (ageMonths < 36) return 3;
    else return 4;
}

function updateProfileUI(child) {
    let genderEmoji = "👶";
    if (child.gender === 'chlapec') genderEmoji = "👦";
    else if (child.gender === 'dieva') genderEmoji = "👧";

    const displayName = child.name ? child.name : `Drobček (${child.nameOptions.split(',')[0].trim()})`;
    profileBtnText.textContent = `${genderEmoji} ${displayName}`;

    const birth = new Date(child.birthdate);
    const today = new Date();
    let ageText = "";
    
    if (birth > today) {
        const diffDays = Math.ceil(Math.abs(birth - today) / (1000 * 60 * 60 * 24));
        const weeks = Math.floor(diffDays / 7);
        const days = diffDays % 7;
        ageText = `Očakávaný termín o ${weeks}t a ${days}d pre: ${displayName}`;
    } else {
        let ageYears = today.getFullYear() - birth.getFullYear();
        let ageMonths = today.getMonth() - birth.getMonth();
        let ageDays = today.getDate() - birth.getDate();
        
        if (ageDays < 0) {
            ageMonths--;
            ageDays += 30;
        }
        if (ageMonths < 0) {
            ageYears--;
            ageMonths += 12;
        }

        if (ageYears > 0) {
            let rText = ageYears === 1 ? 'rok' : (ageYears < 5 ? 'roky' : 'rokov');
            let mText = ageMonths === 1 ? 'mesiac' : (ageMonths < 5 ? 'mesiace' : 'mesiacov');
            ageText = `${displayName} má ${ageYears} ${rText} a ${ageMonths} ${mText}`;
        } else if (ageMonths > 0) {
            let mText = ageMonths === 1 ? 'mesiac' : (ageMonths < 5 ? 'mesiace' : 'mesiacov');
            ageText = `${displayName} má ${ageMonths} ${mText}`;
        } else {
            let dText = ageDays === 1 ? 'deň' : (ageDays < 5 ? 'dni' : 'dní');
            ageText = `${displayName} má ${ageDays} ${dText}`;
        }
    }
    
    babySummaryText.textContent = ageText;
}

function openChildrenModal() {
    childrenModal.classList.add('active');
    renderChildrenList();
    toggleAddChildForm(children.length === 0);
}

function closeChildrenModal() {
    childrenModal.classList.remove('active');
}

function toggleAddChildForm(show) {
    if (show) {
        addChildFormContainer.style.display = 'block';
        showAddChildBtn.style.display = 'none';
    } else {
        addChildFormContainer.style.display = 'none';
        showAddChildBtn.style.display = 'block';
        document.getElementById('profileForm').reset();
    }
}

function renderChildrenList() {
    childrenListContainer.innerHTML = '';
    
    if (children.length === 0) {
        childrenListContainer.innerHTML = `
            <div class="empty-state" style="padding: 20px;">
                <p style="font-size: 14px;">Zatiaľ ste nepridali žiadne deti. Kliknite na tlačidlo nižšie.</p>
            </div>
        `;
        return;
    }
    
    children.forEach(child => {
        const item = document.createElement('div');
        const isActive = child.id === activeChildId;
        item.className = `child-list-item ${isActive ? 'active' : ''}`;
        
        let genderEmoji = "👶";
        if (child.gender === 'chlapec') genderEmoji = "👦";
        else if (child.gender === 'dieva') genderEmoji = "👧";
        
        const birth = new Date(child.birthdate);
        const today = new Date();
        let ageSummary = "";
        
        if (birth > today) {
            const diffDays = Math.ceil(Math.abs(birth - today) / (1000 * 60 * 60 * 24));
            ageSummary = `Termín o ${diffDays} dní`;
        } else {
            let months = (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth());
            if (today.getDate() < birth.getDate()) months--;
            
            if (months >= 12) {
                const yrs = Math.floor(months / 12);
                const remainingM = months % 12;
                ageSummary = `${yrs} ${yrs === 1 ? 'rok' : 'roky'} ${remainingM > 0 ? remainingM + 'm' : ''}`;
            } else if (months > 0) {
                ageSummary = `${months} m`;
            } else {
                const diffDays = Math.ceil(Math.abs(today - birth) / (1000 * 60 * 60 * 24));
                ageSummary = `${diffDays} dní`;
            }
        }
        
        const displayNames = child.name ? child.name : `Výber: ${child.nameOptions}`;
        
        item.innerHTML = `
            <div class="child-item-info">
                <div class="child-item-name">${genderEmoji} ${displayNames}</div>
                <div class="child-item-meta">🎂 ${new Date(child.birthdate).toLocaleDateString('sk-SK')} (${ageSummary})</div>
            </div>
            <div class="child-item-actions">
                <button class="btn-select-child" onclick="${isActive ? '' : `selectChild(${child.id})`}" ${isActive ? 'disabled' : ''}>
                    ${isActive ? 'Vybrané ✓' : 'Zvoliť'}
                </button>
                <button class="btn-delete-child" onclick="deleteChild(${child.id})" title="Odstrániť profil">&times;</button>
            </div>
        `;
        childrenListContainer.appendChild(item);
    });
}

function saveProfile(event) {
    event.preventDefault();
    const name = document.getElementById('childName').value.trim();
    const nameOptions = document.getElementById('childNameOptions').value.trim();
    const gender = document.getElementById('childGender').value;
    const birthdate = document.getElementById('childBirthdate').value;
    
    if (!name && !nameOptions) {
        alert("Prosím zadajte aspoň meno alebo zoznam zvažovaných mien!");
        return;
    }

    const birthDateObj = new Date(birthdate);
    const today = new Date();
    birthDateObj.setHours(0,0,0,0);
    today.setHours(0,0,0,0);
    const isBorn = birthDateObj <= today;

    const newChild = {
        id: Date.now(),
        name: name,
        nameOptions: nameOptions,
        gender: gender,
        birthdate: birthdate,
        isBorn: isBorn
    };

    children.push(newChild);
    localStorage.setItem(`babysteps_children_${currentUser.email}`, JSON.stringify(children));
    
    activeChildId = newChild.id;
    localStorage.setItem(`babysteps_active_child_id_${currentUser.email}`, activeChildId);
    
    toggleAddChildForm(false);
    loadChildren();
    closeChildrenModal();
}

function openAnnounceBirthModal() {
    const activeChild = children.find(c => c.id === activeChildId);
    if (!activeChild) return;
    
    document.getElementById('birthChildName').value = activeChild.name || "";
    document.getElementById('birthChildGender').value = activeChild.gender !== 'nevieme' ? activeChild.gender : 'chlapec';
    document.getElementById('birthChildDate').value = new Date().toISOString().split('T')[0];
    
    document.getElementById('announceBirthModal').classList.add('active');
}

function closeAnnounceBirthModal() {
    document.getElementById('announceBirthModal').classList.remove('active');
}

function handleAnnounceBirth(event) {
    event.preventDefault();
    const activeChild = children.find(c => c.id === activeChildId);
    if (!activeChild) return;
    
    const realName = document.getElementById('birthChildName').value.trim();
    const realGender = document.getElementById('birthChildGender').value;
    const realBirthdate = document.getElementById('birthChildDate').value;
    
    activeChild.name = realName;
    activeChild.gender = realGender;
    activeChild.birthdate = realBirthdate;
    activeChild.isBorn = true;
    
    localStorage.setItem(`babysteps_children_${currentUser.email}`, JSON.stringify(children));
    
    closeAnnounceBirthModal();
    loadChildren();
}

function selectChild(childId) {
    activeChildId = childId;
    localStorage.setItem(`babysteps_active_child_id_${currentUser.email}`, activeChildId);
    loadChildren();
    closeChildrenModal();
}

function deleteChild(childId) {
    if (confirm("Naozaj chcete natrvalo odstrániť tento profil dieťatka so všetkými jeho záznamami?")) {
        localStorage.removeItem(`babysteps_milestones_${currentUser.email}_c${childId}`);
        localStorage.removeItem(`custom_checklist_${currentUser.email}_c${childId}`);
        
        for (let s = 0; s < 5; s++) {
            for (let i = 0; i < 20; i++) {
                localStorage.removeItem(`checklist_${currentUser.email}_c${childId}_s${s}_i${i}`);
                localStorage.removeItem(`checklist_gear_${currentUser.email}_c${childId}_s${s}_i${i}_must`);
                localStorage.removeItem(`checklist_gear_${currentUser.email}_c${childId}_s${s}_i${i}_nice`);
            }
        }
        
        children = children.filter(c => c.id !== childId);
        localStorage.setItem(`babysteps_children_${currentUser.email}`, JSON.stringify(children));
        
        if (activeChildId === childId) {
            activeChildId = children.length > 0 ? children[0].id : null;
            localStorage.setItem(`babysteps_active_child_id_${currentUser.email}`, activeChildId || '');
        }
        
        loadChildren();
        renderChildrenList();
    }
}

// ----------------------------------------------------
// TIMELINE INTERACTIONS & LOCKING
// ----------------------------------------------------
function handleTimelineClick(clickedStageId) {
    const activeChild = children.find(c => c.id === activeChildId);
    if (!activeChild) {
        switchStage(clickedStageId);
        return;
    }
    
    const isBorn = activeChild.isBorn !== undefined ? activeChild.isBorn : (new Date(activeChild.birthdate) <= new Date());
    const autoStage = determineStageByAge(activeChild.birthdate, isBorn);
    if (clickedStageId === autoStage) {
        switchStage(clickedStageId);
    } else {
        openLockModal(clickedStageId, autoStage, activeChild);
    }
}

function openLockModal(clickedStageId, autoStage, child) {
    lockModal.classList.add('active');
    
    const clickedStageName = stagesData[clickedStageId].name;
    const currentStageName = stagesData[autoStage].name;
    const displayName = child.name ? child.name : `Drobček`;
    
    if (clickedStageId > autoStage) {
        lockModalIcon.textContent = "🔒";
        lockModalTitle.textContent = `Fáza "${clickedStageName}" je zamknutá`;
        lockModalMessage.innerHTML = `K tejto fáze vývoja sa dostaneme, keď tvoj drobček <strong>${displayName}</strong> trošku vyrastie! 🌱<br><br>Momentálne sa nachádzate v období <strong>"${currentStageName}"</strong>. Odomkne sa to automaticky podľa veku.`;
    } else {
        lockModalIcon.textContent = "✨";
        lockModalTitle.textContent = `Fáza "${clickedStageName}" je úspešne za vami`;
        lockModalMessage.innerHTML = `Obdobie <strong>"${clickedStageName}"</strong> už máte so svojím dieťatkom úspešne za sebou! 💖<br><br>Sústreďme sa teraz na to, čo vás čaká v prítomnom období <strong>"${currentStageName}"</strong>. Spomienky si však môžete kedykoľvek zapísať do denníka nižšie!`;
    }
}

function closeLockModal() {
    lockModal.classList.remove('active');
}

// ----------------------------------------------------
// STAGE VIEW UPDATE LOGIC
// ----------------------------------------------------
function switchStage(stageId) {
    currentStage = stageId;
    const stage = stagesData[stageId];
    
    const activeChild = children.find(c => c.id === activeChildId);
    const isBorn = activeChild ? (activeChild.isBorn !== undefined ? activeChild.isBorn : (new Date(activeChild.birthdate) <= new Date())) : null;
    const autoStage = activeChild ? determineStageByAge(activeChild.birthdate, isBorn) : null;
    
    const steps = document.querySelectorAll('.timeline-step');
    steps.forEach((step, idx) => {
        step.classList.remove('active', 'completed', 'locked');
        
        if (activeChild) {
            if (idx === autoStage) {
                step.classList.add('active');
            } else {
                step.classList.add('locked');
            }
        } else {
            if (idx === stageId) {
                step.classList.add('active');
            } else if (idx < stageId) {
                step.classList.add('completed');
            }
        }
    });

    const activeIndexForProgress = activeChild ? autoStage : stageId;
    const progressPercent = (activeIndexForProgress / 4) * 84; 
    timelineProgress.style.width = `${progressPercent}%`;

    // Update CSS Theme Colors
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', `var(--stage-${stageId + 1}-primary)`);
    root.style.setProperty('--theme-gradient', `var(--stage-${stageId + 1}-gradient)`);
    root.style.setProperty('--theme-bg-soft', `var(--stage-${stageId + 1}-soft)`);

    // Update Assistant Greetings & Floating Chat Toggle icon
    chatWidgetAvatar.src = stage.avatar;
    if (activeChild) {
        const firstOpt = activeChild.name ? activeChild.name : activeChild.nameOptions.split(',')[0].trim();
        if (autoStage === 0) {
            assistantTitle.textContent = `Pripravujeme sa na príchod: ${firstOpt}`;
            
            // Calculate pregnancy week dynamically
            const pregInfo = getPregnancyWeekAndFruit(activeChild.birthdate);
            if (pregInfo) {
                assistantGreeting.innerHTML = `Ahoj! Ja som tvoja virtuálna asistentka Eliška. Veľmi sa teším, že rastiem spolu s tebou. Momentálne sa pripravujeme na príchod drobčeka, ktorého meno zvažujete ako "${firstOpt}". Zistite, čo všetko vás v tehotenstve čaká.<br><br>
                <div style="background: rgba(255,255,255,0.9); color: var(--text-main); padding: 12px 16px; border-radius: 12px; border-left: 5px solid var(--theme-primary); font-size: 13px; font-weight: 700; display: inline-block; box-shadow:0 4px 12px rgba(0,0,0,0.05); margin-top:8px;">
                    ✨ Tvoje bábätko je momentálne v <strong>${pregInfo.week}. týždni tehotenstva</strong> a je veľké asi ako <strong>${pregInfo.fruit}</strong>!
                </div>`;
            } else {
                assistantGreeting.innerHTML = `Ahoj! Ja som tvoja virtuálna asistentka Eliška. Veľmi sa teším, že rastiem spolu s tebou. Momentálne sa pripravujeme na príchod drobčeka, ktorého meno zvažujete ako "${firstOpt}". Zistite, čo všetko vás v tehotenstve čaká.`;
            }
            
            if (activeChild.isBorn === false) {
                assistantGreeting.innerHTML += `<br><br>
                <div style="margin-top: 12px;">
                    <button class="btn-primary" onclick="openAnnounceBirthModal()" style="width: auto; padding: 8px 16px; margin: 0; font-size: 13px;">
                        🎉 Dieťatko sa už narodilo! (Oznámiť narodenie)
                    </button>
                </div>`;
            }
        } else {
            assistantTitle.textContent = `Ahoj, ja som tvoj/a malý/á ${firstOpt}!`;
            assistantGreeting.textContent = `Už som vo fáze "${stage.name}". Ja, tvoja asistentka Eliška, ti ukážem, čo všetko sa práve učím a ako mi môžeš pomôcť v zdravom raste. Napíš mi otázku nižšie.`;
        }
    } else {
        assistantTitle.textContent = `Ahoj, som tvoja asistentka Eliška!`;
        assistantGreeting.textContent = stage.greeting;
    }

    assistantAvatar.src = stage.avatar;
    assistantAvatar.alt = stage.name;
    assistantStageTag.textContent = stage.name;

    // Update Contents
    if (guideStageTitle) {
        guideStageTitle.textContent = stage.name;
    }
    
    // Toggle toddler subtabs container
    if (toddlerSubtabsContainer) {
        if (stageId === 3) {
            toddlerSubtabsContainer.style.display = 'flex';
            if (activeChild) {
                const birth = new Date(activeChild.birthdate);
                const today = new Date();
                let ageMonths = (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth());
                if (today.getDate() < birth.getDate()) ageMonths--;
                
                if (ageMonths >= 12 && ageMonths < 18) {
                    activeToddlerSubstage = 0;
                } else if (ageMonths >= 18 && ageMonths < 24) {
                    activeToddlerSubstage = 1;
                } else if (ageMonths >= 24 && ageMonths < 36) {
                    activeToddlerSubstage = 2;
                } else {
                    activeToddlerSubstage = 0;
                }
            } else {
                activeToddlerSubstage = 0;
            }
            switchToddlerSubstage(activeToddlerSubstage);
        } else {
            toddlerSubtabsContainer.style.display = 'none';
        }
    }

    renderAdviceContent();
    renderChecklist();
    renderGearChecklist();
    renderMilestonesChecklist();
    
    // Calculators
    updateVaccinationSchedule(activeChild);
    updateSleepSchedule(activeChild);

    // Hide calculators tab if in pregnancy stage
    const calcTabBtn = document.getElementById('tab-main-calculators');
    if (stageId === 0) {
        if (calcTabBtn) calcTabBtn.style.display = 'none';
        if (activeMainTab === 'calculators') {
            switchMainTab('tasks');
        }
    } else {
        if (calcTabBtn) calcTabBtn.style.display = 'inline-block';
    }

    resetChatbot();
}

// ----------------------------------------------------
// MAIN CONTENT TAB SYSTEM (Tasks / Milestones / Calculators)
// ----------------------------------------------------
function switchMainTab(tabName) {
    activeMainTab = tabName;
    
    const tabs = ['tasks', 'milestones', 'calculators'];
    tabs.forEach(tab => {
        const btn = document.getElementById(`tab-main-${tab}`);
        const content = document.getElementById(`main-content-${tab}`);
        
        if (btn && content) {
            if (tab === tabName) {
                btn.classList.add('active');
                content.classList.add('active');
            } else {
                btn.classList.remove('active');
                content.classList.remove('active');
            }
        }
    });
}

function switchToddlerSubstage(substageId) {
    activeToddlerSubstage = substageId;
    
    // Update button active styles visually
    for (let i = 0; i < 3; i++) {
        const btn = document.getElementById(`toddlerSubstageBtn-${i}`);
        if (btn) {
            if (i === substageId) {
                btn.style.borderColor = 'var(--theme-primary)';
                btn.style.background = 'var(--theme-bg-soft)';
                btn.style.color = 'var(--theme-primary)';
            } else {
                btn.removeAttribute('style');
                btn.style.padding = '6px 12px';
                btn.style.fontSize = '11px';
                btn.style.margin = '0';
                btn.style.borderRadius = '12px';
            }
        }
    }
    
    renderAdviceContent();
    renderMilestonesChecklist();
}

function renderMilestonesChecklist() {
    milestonesChecklistItems.innerHTML = '';
    const scopeId = activeChildId ? activeChildId : 'default';
    
    let list = [];
    let keyPrefix = `checklist_milestone_${currentUser.email}_c${scopeId}_s${currentStage}`;
    
    if (currentStage === 3) {
        const substage = stagesData[3].substages[activeToddlerSubstage];
        list = substage ? substage.milestones : [];
        keyPrefix = `checklist_milestone_${currentUser.email}_c${scopeId}_s3_sub${activeToddlerSubstage}`;
    } else {
        const stage = stagesData[currentStage];
        list = stage ? stage.milestones : [];
    }
    
    if (!list || list.length === 0) {
        milestonesChecklistItems.innerHTML = `<li style="font-size:13px; color:var(--text-muted); padding: 8px 12px;">Pre túto fázu nie sú definované žiadne vývojové míľniky.</li>`;
        return;
    }
    
    list.forEach((itemText, idx) => {
        const itemKey = `${keyPrefix}_i${idx}`;
        const isChecked = localStorage.getItem(itemKey) === 'true';
        
        const li = document.createElement('li');
        li.className = 'checklist-item';
        li.innerHTML = `
            <input type="checkbox" class="checklist-checkbox" id="${itemKey}" 
                ${isChecked ? 'checked' : ''} onchange="toggleChecklist('${itemKey}')">
            <label for="${itemKey}" class="checklist-text">${itemText}</label>
        `;
        milestonesChecklistItems.appendChild(li);
    });
}

// ----------------------------------------------------
// GEAR CHECKLIST LOGIC
// ----------------------------------------------------
function switchGearSubtab(subtab) {
    activeGearSubtab = subtab;
    const mustBtn = document.getElementById('gearMustTabBtn');
    const niceBtn = document.getElementById('gearNiceTabBtn');
    
    if (subtab === 'must') {
        mustBtn.style.borderColor = 'var(--theme-primary)';
        mustBtn.style.background = 'var(--theme-bg-soft)';
        mustBtn.style.color = 'var(--theme-primary)';
        niceBtn.removeAttribute('style');
    } else {
        niceBtn.style.borderColor = 'var(--theme-primary)';
        niceBtn.style.background = 'var(--theme-bg-soft)';
        niceBtn.style.color = 'var(--theme-primary)';
        mustBtn.removeAttribute('style');
    }
    renderGearChecklist();
}

function renderGearChecklist() {
    const stage = stagesData[currentStage];
    gearChecklistItems.innerHTML = '';
    
    const list = activeGearSubtab === 'must' ? stage.mustHave : stage.niceToHave;
    const scopeId = activeChildId ? activeChildId : 'default';
    
    // 1. Predefined Gear items
    if (list && list.length > 0) {
        list.forEach((itemText, idx) => {
            const itemKey = `checklist_gear_${currentUser.email}_c${scopeId}_s${currentStage}_i${idx}_${activeGearSubtab}`;
            const isChecked = localStorage.getItem(itemKey) === 'true';

            const li = document.createElement('li');
            li.className = 'checklist-item';
            li.innerHTML = `
                <input type="checkbox" class="checklist-checkbox" id="${itemKey}" 
                    ${isChecked ? 'checked' : ''} onchange="toggleChecklist('${itemKey}')">
                <label for="${itemKey}" class="checklist-text">${itemText}</label>
            `;
            gearChecklistItems.appendChild(li);
        });
    }

    // 2. Custom Gear items
    const stageCustomGear = customGear[currentStage] || [];
    const filteredCustomGear = stageCustomGear.filter(item => item.type === activeGearSubtab);
    
    filteredCustomGear.forEach((item) => {
        const li = document.createElement('li');
        li.className = 'checklist-item checklist-item-custom';
        li.innerHTML = `
            <input type="checkbox" class="checklist-checkbox" id="custom_gear_${item.id}" 
                ${item.checked ? 'checked' : ''} onchange="toggleCustomGearItem(${item.id})">
            <label for="custom_gear_${item.id}" class="checklist-text">${item.text}</label>
            <button class="checklist-delete-btn" onclick="deleteCustomGearItem(${item.id})" title="Vymazať položku" style="background:none; border:none; color:#ff3b30; cursor:pointer; font-weight:bold; font-size:16px; margin-left:auto; padding:0 4px;">&times;</button>
        `;
        gearChecklistItems.appendChild(li);
    });

    if (gearChecklistItems.children.length === 0) {
        gearChecklistItems.innerHTML = `<li style="font-size:13px; color:var(--text-muted);">Žiadne položky vo výbavičke.</li>`;
    }
}

// ----------------------------------------------------
// TASKS CHECKLIST LOGIC (Scoped by Child ID)
// ----------------------------------------------------
function renderChecklist() {
    const stage = stagesData[currentStage];
    checklistItems.innerHTML = '';
    
    const scopeId = activeChildId ? activeChildId : 'default';

    // 1. Predefined Checklist items
    stage.checklist.forEach((itemText, idx) => {
        const itemKey = `checklist_${currentUser.email}_c${scopeId}_s${currentStage}_i${idx}`;
        const isChecked = localStorage.getItem(itemKey) === 'true';

        const li = document.createElement('li');
        li.className = 'checklist-item';
        li.innerHTML = `
            <input type="checkbox" class="checklist-checkbox" id="${itemKey}" 
                ${isChecked ? 'checked' : ''} onchange="toggleChecklist('${itemKey}')">
            <label for="${itemKey}" class="checklist-text">${itemText}</label>
        `;
        checklistItems.appendChild(li);
    });

    // 2. Custom Checklist items
    const stageCustomTasks = customTasks[currentStage] || [];
    stageCustomTasks.forEach((task) => {
        const li = document.createElement('li');
        li.className = 'checklist-item checklist-item-custom';
        li.innerHTML = `
            <input type="checkbox" class="checklist-checkbox" id="custom_${task.id}" 
                ${task.checked ? 'checked' : ''} onchange="toggleCustomTask(${task.id})">
            <label for="custom_${task.id}" class="checklist-text">${task.text}</label>
            <button class="checklist-delete-btn" onclick="deleteCustomTask(${task.id})" title="Vymazať úlohu">&times;</button>
        `;
        checklistItems.appendChild(li);
    });
}

function addCustomTask(event) {
    event.preventDefault();
    const input = document.getElementById('customTaskInput');
    const taskText = input.value.trim();
    if (!taskText) return;

    const newTask = {
        id: Date.now(),
        text: taskText,
        checked: false
    };

    if (!customTasks[currentStage]) {
        customTasks[currentStage] = [];
    }

    customTasks[currentStage].push(newTask);
    saveCustomTasks();
    renderChecklist();
    input.value = '';
}

function toggleCustomTask(taskId) {
    const taskList = customTasks[currentStage] || [];
    const task = taskList.find(t => t.id === taskId);
    if (task) {
        task.checked = !task.checked;
        saveCustomTasks();
        renderChecklist();
    }
}

function deleteCustomTask(taskId) {
    customTasks[currentStage] = (customTasks[currentStage] || []).filter(t => t.id !== taskId);
    saveCustomTasks();
    renderChecklist();
}

function saveCustomTasks() {
    const scopeId = activeChildId ? activeChildId : 'default';
    localStorage.setItem(`custom_checklist_${currentUser.email}_c${scopeId}`, JSON.stringify(customTasks));
}

function loadCustomTasks(scopeId = 'default') {
    const saved = localStorage.getItem(`custom_checklist_${currentUser.email}_c${scopeId}`);
    if (saved) {
        customTasks = JSON.parse(saved);
    } else {
        customTasks = { 0: [], 1: [], 2: [], 3: [], 4: [] };
    }
}

// ----------------------------------------------------
// HANDBOOK INFO SIDEBAR ADVICE TABS
// ----------------------------------------------------
function switchAdviceTab(tabName) {
    activeAdviceTab = tabName;
    const tabs = document.querySelectorAll('.advice-tab');
    tabs.forEach(tab => {
        if (tab.id === `tab-${tabName}`) tab.classList.add('active');
        else tab.classList.remove('active');
    });
    renderAdviceContent();
}

function renderAdviceContent() {
    const stage = stagesData[currentStage];
    const tabs = ['physical', 'mental', 'nutrition', 'tips'];
    
    tabs.forEach(tab => {
        const contentDiv = document.getElementById(`advice-${tab}`);
        if (contentDiv) {
            if (tab === activeAdviceTab) {
                if (currentStage === 3) {
                    contentDiv.innerHTML = stage.substages[activeToddlerSubstage].advice[tab];
                } else {
                    contentDiv.innerHTML = stage.advice[tab];
                }
                contentDiv.classList.add('active');
            } else {
                contentDiv.classList.remove('active');
            }
        }
    });
}

// ----------------------------------------------------
// PARENT TOOLS & CALCULATORS LOGIC
// ----------------------------------------------------
function switchCalcSubtab(subtab) {
    activeCalcSubtab = subtab;
    const tabs = ['fever', 'vax', 'sleep'];
    tabs.forEach(tab => {
        const btn = document.getElementById(`tab-calc-${tab}`);
        const panel = document.getElementById(`calc-${tab}`);
        if (tab === subtab) {
            btn.classList.add('active');
            panel.classList.add('active');
        } else {
            btn.classList.remove('active');
            panel.classList.remove('active');
        }
    });
}

function prepopulateCalculators(child) {
    if (child) {
        // Look for the last weight entered in milestones
        const weightMilestone = milestones.find(m => m.weight !== null);
        if (weightMilestone) {
            calcWeightInput.value = parseFloat(weightMilestone.weight) / 1000; // g to kg
        } else {
            // approximation based on stage
            const autoStage = determineStageByAge(child.birthdate);
            const weights = [3.5, 4.2, 7.5, 12, 16];
            calcWeightInput.value = weights[autoStage];
        }
    } else {
        calcWeightInput.value = '';
    }
    calculateSyrupDosage();
}

function calculateSyrupDosage() {
    const weight = parseFloat(calcWeightInput.value);
    
    if (isNaN(weight) || weight <= 0) {
        dosageParacetamolVal.textContent = "- ml";
        dosageIbuprofen2Val.textContent = "- ml";
        dosageIbuprofen4Val.textContent = "- ml";
        return;
    }

    // Formulas:
    // Paracetamol (15 mg/kg per dose). Panadol is 24mg/1ml -> ml = (weight * 15) / 24
    const paracetamolMl = (weight * 15) / 24;
    dosageParacetamolVal.textContent = `${paracetamolMl.toFixed(1)} ml`;

    // Ibuprofen (10 mg/kg per dose)
    // Nurofen 2% is 20mg/1ml -> ml = (weight * 10) / 20 = weight / 2
    const ibuprofen2Ml = weight / 2;
    dosageIbuprofen2Val.textContent = `${ibuprofen2Ml.toFixed(1)} ml`;

    // Nurofen 4% is 40mg/1ml -> ml = (weight * 10) / 40 = weight / 4
    const ibuprofen4Ml = weight / 4;
    dosageIbuprofen4Val.textContent = `${ibuprofen4Ml.toFixed(1)} ml`;
}

function updateVaccinationSchedule(child) {
    vaxTableBody.innerHTML = '';
    
    if (!child || !child.birthdate) {
        document.getElementById('vaxCalculatorIntro').textContent = "Pridajte a zvoľte profil dieťaťa pre vygenerovanie presných termínov očkovania.";
        vaxTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:20px; color:var(--text-muted);">Žiadne aktívne dieťa.</td></tr>`;
        return;
    }

    const birth = new Date(child.birthdate);
    document.getElementById('vaxCalculatorIntro').innerHTML = `Vygenerovaný očkovací kalendár v SR pre dieťatko <strong>${child.name || 'Drobček'}</strong> (nar. ${birth.toLocaleDateString('sk-SK')}):`;

    const addMonths = (date, months) => {
        const d = new Date(date);
        d.setMonth(d.getMonth() + months);
        return d;
    };
    
    const vaxEvents = [
        { age: "3. - 5. mesiac", desc: "Hexavakcína (1. dávka) + Pneumokoky (1. dávka)", type: "Povinné", mStart: 3, mEnd: 5 },
        { age: "5. - 7. mesiac", desc: "Hexavakcína (2. dávka) + Pneumokoky (2. dávka)", type: "Povinné", mStart: 5, mEnd: 7 },
        { age: "11. - 13. mesiac", desc: "Hexavakcína (3. dávka) + Pneumokoky (3. dávka)", type: "Povinné", mStart: 11, mEnd: 13 },
        { age: "15. - 18. mesiac", desc: "MMR (1. dávka - spalničky, príušnice, ružienka)", type: "Povinné", mStart: 15, mEnd: 18 },
        { age: "6. rok", desc: "DTaP + IPV (preočkovanie - záškrt, tetanus, čierny kašeľ, detská obrna)", type: "Povinné preočkovanie", mStart: 60, mEnd: 72 },
        { age: "13. rok", desc: "DTaP + IPV + Tdap (preočkovanie)", type: "Povinné preočkovanie", mStart: 144, mEnd: 156 }
    ];

    const today = new Date();

    vaxEvents.forEach((evt, idx) => {
        const dStart = addMonths(birth, evt.mStart);
        const dEnd = addMonths(birth, evt.mEnd);
        
        const key = `vax_completed_${currentUser.email}_c${child.id}_idx${idx}`;
        const isCompleted = localStorage.getItem(key) === 'true';
        const isOverdue = !isCompleted && today > dEnd;
        
        const dateRangeStr = `${dStart.toLocaleDateString('sk-SK')} až ${dEnd.toLocaleDateString('sk-SK')}`;
        const dateDisplay = isOverdue 
            ? `<span style="color:#ff3b30; font-weight:bold;">${dateRangeStr} <span title="Po termíne!" style="cursor:help;">❗</span></span>` 
            : dateRangeStr;
            
        const row = document.createElement('tr');
        row.style.borderBottom = '1px solid var(--border-line)';
        if (isOverdue) {
            row.style.backgroundColor = 'rgba(255, 59, 48, 0.05)';
        }
        row.innerHTML = `
            <td style="padding: 12px 6px;"><strong>${evt.age}</strong></td>
            <td style="padding: 12px 6px;">${evt.desc}</td>
            <td style="padding: 12px 6px;"><span class="milestone-badge" style="background: var(--theme-bg-soft); color: var(--theme-primary); padding: 4px 8px; border-radius: 6px;">${evt.type}</span></td>
            <td style="padding: 12px 6px;">${dateDisplay}</td>
            <td style="padding: 12px 6px; text-align: center;">
                <input type="checkbox" id="vax_chk_${child.id}_${idx}" ${isCompleted ? 'checked' : ''} 
                    onchange="toggleVaxCompleted(${child.id}, ${idx})" style="width: 18px; height: 18px; cursor: pointer; accent-color: var(--theme-primary);">
            </td>
        `;
        vaxTableBody.appendChild(row);
    });
}

function toggleVaxCompleted(childId, idx) {
    const key = `vax_completed_${currentUser.email}_c${childId}_idx${idx}`;
    const chk = document.getElementById(`vax_chk_${childId}_${idx}`);
    if (chk) {
        localStorage.setItem(key, chk.checked);
        const child = children.find(c => c.id === childId);
        updateVaccinationSchedule(child);
    }
}

function updateSleepSchedule(child) {
    sleepStatsList.innerHTML = '';
    sleepTimelineContainer.innerHTML = '';

    let childAgeMonths = 0;
    let displayName = "Dieťatko";
    
    if (child) {
        displayName = child.name || "Drobček";
        const birth = new Date(child.birthdate);
        const today = new Date();
        if (birth <= today) {
            childAgeMonths = (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth());
            if (today.getDate() < birth.getDate()) childAgeMonths--;
        } else {
            childAgeMonths = -1; // Pregnancy
        }
    }

    if (childAgeMonths < 0) {
        sleepCalcIntro.textContent = "Tehotenstvo: Bábätko v brušku spí takmer neustále. Užite si nerušený spánok aj vy!";
        sleepStatsList.innerHTML = `<li>Doprajte si 8-10 hodín spánku denne.</li><li>Spite na ľavom boku pre lepší prietok živín.</li>`;
        return;
    }

    // Database of sleep regimes
    let sleepDb = {
        newborn: {
            title: "Novorodenec (0 - 1 mesiac)",
            sleepHrs: "16 - 18 hodín",
            wakeWindow: "45 - 60 minút",
            naps: "4 - 5 spánkov denne",
            schedule: [
                { type: "wake", label: "Prebudenie, kŕmenie, prebaľovanie", duration: "1 hodina" },
                { type: "sleep", label: "Dopoludňajší spánok", duration: "2 hodiny" },
                { type: "wake", label: "Aktívne bdenie, kŕmenie", duration: "45 min" },
                { type: "sleep", label: "Poludňajší dlhý spánok", duration: "3 hodiny" },
                { type: "wake", label: "Bdenie a kontakt", duration: "1 hodina" },
                { type: "sleep", label: "Podvečerný šlofík", duration: "1.5 hodiny" }
            ]
        },
        infantYoung: {
            title: "Mladšie dojča (1 - 6 mesiacov)",
            sleepHrs: "14 - 15 hodín",
            wakeWindow: "1.5 - 2 hodiny",
            naps: "3 - 4 spánky denne",
            schedule: [
                { type: "wake", label: "Ranné prebudenie, kŕmenie", duration: "1.5 hodiny" },
                { type: "sleep", label: "Ranný spánok", duration: "1.5 hodiny" },
                { type: "wake", label: "Hra na brušku, kŕmenie", duration: "2 hodiny" },
                { type: "sleep", label: "Obedný hlavný spánok", duration: "2 hodiny" },
                { type: "wake", label: "Prechádzka, kŕmenie", duration: "2 hodiny" },
                { type: "sleep", label: "Popoludňajší spánok", duration: "1 hodina" }
            ]
        },
        infantOld: {
            title: "Staršie dojča (6 - 12 mesiacov)",
            sleepHrs: "13 - 14 hodín",
            wakeWindow: "2.5 - 3.5 hodiny",
            naps: "2 spánky denne",
            schedule: [
                { type: "wake", label: "Budíček, ranné kŕmenie / príkrm", duration: "3 hodiny" },
                { type: "sleep", label: "Dopoludňajší spánok", duration: "1.5 hodiny" },
                { type: "wake", label: "Obed, hra na zemi, bdenie", duration: "3 hodiny" },
                { type: "sleep", label: "Popoludňajší spánok", duration: "1.5 hodiny" },
                { type: "wake", label: "Bdenie, večerný rituál", duration: "3.5 hodiny" }
            ]
        },
        toddler: {
            title: "Batoľa (1 - 3 roky)",
            sleepHrs: "11 - 13 hodín",
            wakeWindow: "4 - 5.5 hodiny",
            naps: "1 spánok denne",
            schedule: [
                { type: "wake", label: "Prebudenie, raňajky, aktívna hra", duration: "5 hodín" },
                { type: "sleep", label: "Popoludňajší spánok po obede", duration: "2 hodiny" },
                { type: "wake", label: "Desiata, ihrisko, večerná hygiena", duration: "5.5 hodiny" }
            ]
        },
        preschooler: {
            title: "Predškolák (3 - 6 rokov)",
            sleepHrs: "10 - 12 hodín",
            wakeWindow: "Celý deň",
            naps: "Popobedný odpočinok (voliteľný)",
            schedule: [
                { type: "wake", label: "Aktívny deň v škôlke / doma", duration: "6 hodín" },
                { type: "sleep", label: "Oddych v postieľke (knižka/spánok)", duration: "1 hodina" },
                { type: "wake", label: "Šport, hra, rodinný večer", duration: "7 hodín" }
            ]
        }
    };

    let activeRegime = sleepDb.newborn;
    if (childAgeMonths >= 1 && childAgeMonths < 6) activeRegime = sleepDb.infantYoung;
    else if (childAgeMonths >= 6 && childAgeMonths < 12) activeRegime = sleepDb.infantOld;
    else if (childAgeMonths >= 12 && childAgeMonths < 36) activeRegime = sleepDb.toddler;
    else if (childAgeMonths >= 36) activeRegime = sleepDb.preschooler;

    sleepCalcIntro.innerHTML = `Vygenerovaný spánkový režim pre dieťa <strong>${displayName}</strong> (vek: ${childAgeMonths} mesiacov) podla režimu <strong>${activeRegime.title}</strong>:`;

    // Render Stats
    sleepStatsTitle.textContent = `${activeRegime.title}`;
    sleepStatsList.innerHTML = `
        <li><strong>Celkový denný spánok:</strong> ${activeRegime.sleepHrs}</li>
        <li><strong>Dĺžka bdelého okna:</strong> ${activeRegime.wakeWindow}</li>
        <li><strong>Počet spánkov:</strong> ${activeRegime.naps}</li>
        <li style="margin-top: 10px; font-size:11px; color:var(--text-muted);">
            💡 Bdelé okno je čas, kedy je dieťa hore (vrátane kŕmenia) od prebudenia po ďalšie zaspatie.
        </li>
    `;

    // Render timeline elements
    activeRegime.schedule.forEach(item => {
        const block = document.createElement('div');
        block.className = `sleep-time-block ${item.type}`;
        
        const emoji = item.type === 'sleep' ? '💤' : '☀️';
        block.innerHTML = `
            <span class="sleep-icon">${emoji}</span>
            <span class="sleep-label">${item.label}</span>
            <span class="sleep-duration">${item.duration}</span>
        `;
        sleepTimelineContainer.appendChild(block);
    });
}

// ----------------------------------------------------
// FLOATING CHAT WIDGET CONTROL LOGIC
// ----------------------------------------------------
function toggleChatWidget() {
    chatWidgetWindow.classList.toggle('active');
    
    // Automatically reset/greet if opening
    if (chatWidgetWindow.classList.contains('active')) {
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }
}

// ----------------------------------------------------
// JOURNAL / MILESTONES (Scoped per Child)
// ----------------------------------------------------
function addMilestone(event) {
    event.preventDefault();
    const title = document.getElementById('milestoneTitle').value.trim();
    const date = document.getElementById('milestoneDate').value;
    const weight = document.getElementById('milestoneWeight').value;
    const height = document.getElementById('milestoneHeight').value;
    
    const stage = stagesData[currentStage];
    const newMilestone = {
        id: Date.now(),
        title: title,
        date: date,
        weight: weight || null,
        height: height || null,
        stageName: stage.name
    };
    
    milestones.unshift(newMilestone);
    saveMilestones();
    renderMilestones();
    
    // Prepopulate calculators in case weight changed
    if (weight && activeChildId) {
        const activeChild = children.find(c => c.id === activeChildId);
        prepopulateCalculators(activeChild);
    }
    
    document.getElementById('milestoneForm').reset();
}

function deleteMilestone(id) {
    milestones = milestones.filter(m => m.id !== id);
    saveMilestones();
    renderMilestones();
}

function saveMilestones() {
    const scopeId = activeChildId ? activeChildId : 'default';
    localStorage.setItem(`babysteps_milestones_${currentUser.email}_c${scopeId}`, JSON.stringify(milestones));
}

function loadMilestones(scopeId = 'default') {
    const saved = localStorage.getItem(`babysteps_milestones_${currentUser.email}_c${scopeId}`);
    if (saved) {
        milestones = JSON.parse(saved);
    } else {
        milestones = [
            {
                id: 1,
                title: "Vytvorenie profilu v aplikácii BabySteps",
                date: new Date().toISOString().split('T')[0],
                weight: null,
                height: null,
                stageName: "Tehotenstvo"
            }
        ];
        saveMilestones();
    }
    renderMilestones();
}

function renderMilestones() {
    milestonesList.innerHTML = '';
    
    if (milestones.length === 0) {
        milestonesList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📝</div>
                <p>Zatiaľ nemáte zapísané žiadne míľniky. Použite formulár vľavo na zaznamenanie prvého úspechu!</p>
            </div>
        `;
        return;
    }
    
    milestones.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    milestones.forEach(m => {
        const card = document.createElement('div');
        card.className = 'milestone-card';
        
        let metaHtml = "";
        if (m.weight || m.height) {
            metaHtml += `<span style="margin-right:8px;">⚖️ ${m.weight ? m.weight + ' g' : '-'}</span>`;
            metaHtml += `<span>📏 ${m.height ? m.height + ' cm' : '-'}</span>`;
        }
        
        const d = new Date(m.date);
        const formattedDate = d.toLocaleDateString('sk-SK');
        
        card.innerHTML = `
            <div class="milestone-info">
                <h4>${m.title}</h4>
                <div class="milestone-meta">
                    <span class="milestone-badge">${m.stageName}</span>
                    <span>📅 ${formattedDate}</span>
                    ${metaHtml ? `<div style="margin-left: 8px; color:var(--text-muted); display:inline-block;">${metaHtml}</div>` : ''}
                </div>
            </div>
            <button class="delete-btn" onclick="deleteMilestone(${m.id})" title="Vymazať záznam">&times;</button>
        `;
        milestonesList.appendChild(card);
    });
}

// ----------------------------------------------------
// HELPER FOR SAVING CHECKBOXES
// ----------------------------------------------------
function toggleChecklist(key) {
    const checkbox = document.getElementById(key);
    if (checkbox) {
        localStorage.setItem(key, checkbox.checked);
    }
}

// ----------------------------------------------------
// CHATBOT CHAT FLOW & ELISKA RESPONSES
// ----------------------------------------------------
function resetChatbot() {
    chatHistory.innerHTML = '';
    
    const stage = stagesData[currentStage];
    
    // Welcome message from Eliška
    const welcomeMsg = document.createElement('div');
    welcomeMsg.className = 'chat-message assistant-message';
    welcomeMsg.style.cssText = "align-self: flex-start; background: var(--bg-card); border: 1px solid var(--border-card); color: var(--text-main); padding: 10px 14px; border-radius: 15px 15px 15px 0; margin-bottom: 8px; max-width: 80%; font-size: 13px; line-height: 1.4;";
    welcomeMsg.innerHTML = `<div class="message-content">${stage.greeting}</div>`;
    chatHistory.appendChild(welcomeMsg);
    
    // Quick replies
    chatQuickReplies.innerHTML = '';
    stage.chat.forEach(item => {
        const btn = document.createElement('button');
        btn.className = 'quick-reply-btn';
        btn.style.cssText = "background: var(--theme-bg-soft); border: 1px solid var(--theme-primary); color: var(--theme-primary); border-radius: 15px; padding: 6px 12px; font-size: 11px; cursor: pointer; margin: 2px; transition: all 0.2s;";
        btn.textContent = item.q;
        btn.onclick = () => {
            chatInput.value = item.q;
            sendUserMessage(null);
        };
        chatQuickReplies.appendChild(btn);
    });
    
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function sendUserMessage(event) {
    if (event) event.preventDefault();
    const question = chatInput.value.trim();
    if (!question) return;

    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message user-message';
    userMsg.style.cssText = "align-self: flex-end; background: var(--theme-primary); color: white; padding: 10px 14px; border-radius: 15px 15px 0 15px; margin-bottom: 8px; max-width: 80%; font-size: 13px; line-height: 1.4; margin-left: auto;";
    userMsg.innerHTML = `<div class="message-content">${question}</div>`;
    chatHistory.appendChild(userMsg);
    
    chatInput.value = '';
    chatHistory.scrollTop = chatHistory.scrollHeight;

    // Show typing indicator
    const typing = document.createElement('div');
    typing.className = 'chat-message assistant-message typing-indicator';
    typing.style.cssText = "align-self: flex-start; background: var(--bg-card); border: 1px solid var(--border-card); color: var(--text-muted); padding: 10px 14px; border-radius: 15px 15px 15px 0; margin-bottom: 8px; max-width: 80%; font-size: 13px; font-style: italic;";
    typing.innerHTML = `<div class="message-content">Eliška píše...</div>`;
    chatHistory.appendChild(typing);
    chatHistory.scrollTop = chatHistory.scrollHeight;

    setTimeout(() => {
        chatHistory.removeChild(typing);
        
        const answer = generateEliskaResponse(question, currentStage);
        const assistantMsg = document.createElement('div');
        assistantMsg.className = 'chat-message assistant-message';
        assistantMsg.style.cssText = "align-self: flex-start; background: var(--bg-card); border: 1px solid var(--border-card); color: var(--text-main); padding: 10px 14px; border-radius: 15px 15px 15px 0; margin-bottom: 8px; max-width: 80%; font-size: 13px; line-height: 1.4;";
        assistantMsg.innerHTML = `<div class="message-content">${answer}</div>`;
        chatHistory.appendChild(assistantMsg);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }, 800);
}

function generateEliskaResponse(question, stageId) {
    const qLower = question.toLowerCase();
    
    // Slovak NLP Keywords matching
    const foodRegex = /(príkrm|prikrm|jedl|strav|kojen|mliek|pit|čaj|vod|dojče|dojče|krm|alerg)/i;
    const sleepRegex = /(spá|spa|noc|bud|režim|okn|bden|šlofík|zasp|postieľ)/i;
    const teethRegex = /(zub|dasn|hryz|kefk|pasta)/i;
    const tantrumRegex = /(vzdor|hne|zlo|plač|plač|hyster|emóc|emoc)/i;
    const kindergartenRegex = /(škôlk|skolk|škol|kolekt|zápis|zapis)/i;
    const doctorRegex = /(lekár|lekar|pediat|poradn|očko|ocko|vakc|prevent|prehliadk)/i;

    if (foodRegex.test(qLower)) {
        if (stageId === 0) {
            return "V tehotenstve dbajte na vyváženú stravu bohatú na kyselinu listovú, železo a vápnik. Vyhýbajte sa surovému mäsu, nepasterizovaným syrom a alkoholu.";
        } else if (stageId === 1) {
            return "Novorodenec pije výhradne materské alebo dojčenské mlieko. Dojčite na požiadanie, zvyčajne 8-12x denne. Zatiaľ neponúkajte žiadnu vodu ani čaje.";
        } else if (stageId === 2) {
            return "Príkrmy zavádzame od ukončeného 6. mesiaca (pri umelom mlieku od 4-5. mesiaca). Začnite jednodruhovou zeleninou (mrkva, zemiak, cuketa) varenou vo vode, potom pridajte chudé mäso a lepok.";
        } else if (stageId === 3) {
            return "Batoľa už prechádza na rodinnú stravu, no šetrite so soľou, cukrom a korením. Pozor na celé orechy alebo bobule hrozna bez nakrájania kvôli vysokému riziku vdýchnutia!";
        } else {
            return "Predškolák by mal mať pestrú a vyváženú stravu. Obmedzujte sladené nápoje a priemyselné sladkosti. Najlepším nápojom je čistá voda a dôležité je tiež spoločné rodinné stolovanie.";
        }
    }

    if (sleepRegex.test(qLower)) {
        if (stageId === 0) {
            return "V tehotenstve je ideálna poloha na spánok na ľavom boku s podporným vankúšom. Doprajte si veľa oddychu a spánku, kým môžete!";
        } else if (stageId === 1) {
            return "Novorodenec spí v priemere 16 až 18 hodín denne, ale spánok je rozložený do kratších 2-4 hodinových cyklov cez deň aj noc. Dieťatko vždy ukladajte spať na chrbát na pevný matrac.";
        } else if (stageId === 2) {
            return "Dojča potrebuje cca 14-15 hodín spánku denne. Okolo 6. mesiaca sa spánok začína stabilizovať a cez deň dieťa spí 2-3 krát. Zavedenie pevného večerného rituálu výrazne napomáha lepšiemu zaspávaniu.";
        } else if (stageId === 3) {
            return "Batoľa potrebuje 11 až 13 hodín spánku denne. Okolo 12-18 mesiacov prechádza na 1 poobedňajší spánok (trvajúci cca 1.5 - 2 hodiny).";
        } else {
            return "Predškolák potrebuje 10-12 hodín nočného spánku. Poobedný odpočinok v škôlke je pre mnohé deti stále užitočný na dobitie energie, ale netreba ich nútiť nasilu spať, stačí oddych v postieľke s knižkou.";
        }
    }

    if (teethRegex.test(qLower)) {
        if (stageId === 0) {
            return "Zúbky bábätka sa začínajú vyvíjať už v maternici. Pre ich správny vývoj dbajte na dostatočný prísun vápnika, fosforu a vitamínu D vo svojej tehotenskej strave.";
        } else if (stageId === 1) {
            return "U novorodencov sa zuby v ústach bežne nenachádzajú, ale ich vývoj hlboko v ďasnách intenzívne pokračuje. Netreba zatiaľ nič čistiť.";
        } else if (stageId === 2) {
            return "Prvé zúbky (zvyčajne dolné rezáky) sa prerezávajú medzi 6. a 8. mesiacom. Na bolesť pomáha chladené hryzadlo, jemná masáž ďasien alebo špeciálne upokojujúce gély. Začnite čistiť hneď ako vykukne prvý zúbok!";
        } else if (stageId === 3) {
            return "Batoľaťu čistite zuby dvakrát denne mäkkou kefkou a detskou zubnou pastou s fluoridom (veľkosť hrášku). Zuby čistite a dočisťujte vy, dieťa ešte nemá dostatočnú motoriku.";
        } else {
            return "Predškolák by mal ovládať základy techniky čistenia, ale dočisťovanie zubov je úlohou rodičov až do cca 8 rokov! Navštívte zubného lekára dvakrát ročne v rámci prevencie.";
        }
    }

    if (tantrumRegex.test(qLower)) {
        if (stageId === 0) {
            return "Plač novorodenca je jediným komunikačným nástrojom. Po pôrode pomáha bonding a okamžité reagovanie na plač, čím budujete pocit bezpečia a istoty.";
        } else if (stageId === 1) {
            return "Novorodenec plače, pretože potrebuje jedlo, spánok, suchú plienku, teplo, alebo len vašu blízkosť. Rozmaznať novorodenca nosením nie je možné, reagujte na plač okamžite.";
        } else if (stageId === 2) {
            return "Dojča plače pri únave, preťažení podnetmi alebo pri prerezávaní zúbkov. Okolo 8. mesiaca prichádza separačná úzkosť, kedy dieťa silno plače pri odchode mamičky. Je to znak správneho vývoja, buďte trpezliví.";
        } else if (stageId === 3) {
            return "Obdobie vzdoru vrcholí medzi 2. a 3. rokom. Záchvat hnevu (tantrum) je preťaženie nervovej sústavy, kedy dieťa nevie spracovať silnú emóciu. Nekričte, neargumentujte. Zabezpečte bezpečie a po búrke ho objímte.";
        } else {
            return "Predškolák sa už učí svoje emócie regulovať a pomenovať. Pomôžte mu slovami: 'Vidím, že ťa to hnevá...'. Nastavte jasné hranice a pravidlá, ale komunikujte ich s rešpektom a bez trestov.";
        }
    }

    if (kindergartenRegex.test(qLower)) {
        if (stageId < 3) {
            return "Téma škôlky a kolektívu je pre vaše dieťatko ešte vzdialená. V tomto období budujte bezpečnú vzťahovú väzbu a postupne ho zoznamujte s rovesníkmi na ihrisku.";
        } else if (stageId === 3) {
            return "Batoľa sa pripravuje na škôlku rozvojom sebaobsluhy (pitie z pohára, jedenie lyžicou, odúčanie od plienok). Okolo 3. roku podávate prihlášku do materskej školy.";
        } else {
            return "Nástup do škôlky uľahčíte trénovaním krátkych odlúčení a pozitívnym, no realistickým rozprávaním o škôlke. Pre predškolákov v 5-6 rokoch je povinné predprimárne vzdelávanie, kde sa pripravujú na zápis do ZŠ.";
        }
    }

    if (doctorRegex.test(qLower)) {
        if (stageId === 0) {
            return "Budúceho pediatra pre dieťatko si vyberte a kontaktujte okolo 30.-32. týždňa tehotenstva. Po pôrode ho musíte ohlásiť do 24 hodín.";
        } else if (stageId === 1) {
            return "U novorodenca sú poradne veľmi dôležité: prvá prebieha u vás doma alebo v ambulancii do 48 hodín po prepustení, ďalšie v 2. a 4. týždni. Sleduje sa rast hmotnosti, žltačka a reflexy.";
        } else if (stageId === 2) {
            return "V dojčenskom veku prebiehajú poradne a prehliadky často (zvyčajne v 2., 3., 5., 6., 8., 10. a 12. mesiaci). Súčasťou sú aj povinné očkovania (Hexa a Pneumokoky v 3. a 5. mesiaci). Presné termíny si pozrite v záložke Kalkulačky.";
        } else if (stageId === 3) {
            return "Prehliadky u pediatra prebiehajú v 18. mesiaci a potom v 3 rokoch. Nezabudnite tiež navštíviť prvýkrát zubára na preventívnu prehliadku, keď vyjdú prvé zuby.";
        } else {
            return "Veľmi dôležitá preventívna prehliadka u pediatra je v 5 rokoch. Zahŕňa meranie tlaku, kontrolu zraku, sluchu, reči a posúdenie školskej zrelosti pred zápisom do základnej školy.";
        }
    }

    // Advanced search: If regex doesn't match, let's scan stagesData
    const cleanWords = qLower.replace(/[?.!,]/g, " ").split(/\s+/).filter(w => w.length > 3);
    const activeStage = stagesData[stageId];
    
    if (cleanWords.length > 0) {
        // 1. Scan active stage chat items for matching keywords
        for (let chatItem of activeStage.chat) {
            const match = cleanWords.some(word => chatItem.q.toLowerCase().includes(word));
            if (match) {
                return chatItem.a;
            }
        }

        // 2. Scan active stage advice HTML for matching sentences
        const cleanHtml = (html) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
        const adviceSections = ['physical', 'mental', 'nutrition', 'tips'];
        let adviceMatches = [];

        for (let sec of adviceSections) {
            let text = "";
            if (stageId === 3) {
                const substage = activeStage.substages[activeToddlerSubstage];
                text = cleanHtml(substage.advice[sec]);
            } else {
                text = cleanHtml(activeStage.advice[sec]);
            }
            
            // Split into sentences
            const sentences = text.split(/[.?!]/).map(s => s.trim()).filter(s => s.length > 15);
            for (let sentence of sentences) {
                const overlapCount = cleanWords.filter(word => sentence.toLowerCase().includes(word)).length;
                if (overlapCount > 0) {
                    adviceMatches.push({ sentence, overlap: overlapCount });
                }
            }
        }

        if (adviceMatches.length > 0) {
            adviceMatches.sort((a, b) => b.overlap - a.overlap);
            const topMatches = adviceMatches.slice(0, 2).map(m => `• ${m.sentence}.`);
            return `K tejto téme som vo fáze <strong>${activeStage.name}</strong> našla tieto informácie:<br><br>${topMatches.join('<br>')}`;
        }

        // 3. Scan other stages' chats or advices
        for (let sId = 0; sId < stagesData.length; sId++) {
            if (sId === stageId) continue;
            const stage = stagesData[sId];
            
            for (let chatItem of stage.chat) {
                const match = cleanWords.some(word => chatItem.q.toLowerCase().includes(word));
                if (match) {
                    return `Túto tému rozoberáme podrobnejšie vo fáze <strong>${stage.name}</strong>. Eliška tam radí:<br><br>"${chatItem.a}"`;
                }
            }
        }
    }

    const suggestions = activeStage.chat.map(c => `<li>"${c.q}"</li>`).join('');
    return `Prepáčte, na túto otázku nepoznám priamu odpoveď. V aktuálnej fáze (<strong>${activeStage.name}</strong>) sa ma však môžete opýtať napríklad na:<br><ul style="padding-left:20px; margin-top:8px;">${suggestions}</ul>`;
}

// ----------------------------------------------------
// COMMUNITY / SOCIAL NETWORK LOGIC
// ----------------------------------------------------
function getChatKey(email1, email2) {
    return 'babysteps_chat_' + (email1 < email2 ? `${email1}_${email2}` : `${email2}_${email1}`);
}

function initializeNewUserCommunity(email) {
    if (!localStorage.getItem(`babysteps_comm_init_${email}`)) {
        localStorage.setItem(`babysteps_comm_init_${email}`, "true");
        
        // Lucia Balážová sends a request to the user automatically
        let received = JSON.parse(localStorage.getItem(`babysteps_requests_received_${email}`) || '[]');
        if (!received.includes('lucia@example.com')) {
            received.push('lucia@example.com');
            localStorage.setItem(`babysteps_requests_received_${email}`, JSON.stringify(received));
        }
        
        let sent = JSON.parse(localStorage.getItem(`babysteps_requests_sent_lucia@example.com`) || '[]');
        if (!sent.includes(email)) {
            sent.push(email);
            localStorage.setItem(`babysteps_requests_sent_lucia@example.com`, JSON.stringify(sent));
        }

        // Pre-populate chat history with Lucia
        const chatKey = getChatKey(email, 'lucia@example.com');
        let chatMessages = JSON.parse(localStorage.getItem(chatKey) || '[]');
        if (chatMessages.length === 0) {
            chatMessages.push({
                sender: 'lucia@example.com',
                receiver: email,
                text: "Ahoj! Všimla som si, že si tiež na BabySteps. Sme v rovnakej fáze? Ja čakám bábätko za 3 mesiace. 🤰",
                timestamp: Date.now() - 3600000 // 1 hour ago
            });
            localStorage.setItem(chatKey, JSON.stringify(chatMessages));
            
            // Mark as unread
            let unread = JSON.parse(localStorage.getItem(`babysteps_unread_${email}`) || '[]');
            if (!unread.includes('lucia@example.com')) {
                unread.push('lucia@example.com');
                localStorage.setItem(`babysteps_unread_${email}`, JSON.stringify(unread));
            }
        }
    }
}

function switchCommunitySubtab(subtabName) {
    activeCommunitySubtab = subtabName;
    const subtabs = ['feed', 'inzercia', 'find', 'friends', 'chats'];
    subtabs.forEach(tab => {
        const btn = document.getElementById(`tab-comm-${tab}`);
        const content = document.getElementById(`comm-content-${tab}`);
        if (btn && content) {
            if (tab === subtabName) {
                btn.classList.add('active');
                content.classList.add('active');
                content.style.display = 'block';
            } else {
                btn.classList.remove('active');
                content.classList.remove('active');
                content.style.display = 'none';
            }
        }
    });
    
    renderCommunity();
}

function renderCommunity() {
    if (!currentUser) return;
    
    if (activeCommunitySubtab === 'feed') {
        renderCommunityFeed();
    } else if (activeCommunitySubtab === 'inzercia') {
        renderClassifiedsOnly();
    } else if (activeCommunitySubtab === 'find') {
        renderAllParents();
    } else if (activeCommunitySubtab === 'friends') {
        renderFriendsAndRequests();
    } else if (activeCommunitySubtab === 'chats') {
        renderFriends();
    }
    
    updateCommunityBadges();
}

function renderFriends() {
    const friends = JSON.parse(localStorage.getItem(`babysteps_friends_${currentUser.email}`) || '[]');
    const container = document.getElementById('activeFriendsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (friends.length === 0) {
        container.innerHTML = '<div style="font-size: 12px; color: var(--text-muted); padding: 8px 0; line-height: 1.4;">Zatiaľ nemáte žiadnych priateľov. Pridajte si ich v záložke "Nájsť rodičov"!</div>';
        document.getElementById('activeChatHeader').textContent = 'Vyberte priateľa zo zoznamu pre začatie konverzácie.';
        document.getElementById('activeChatMessages').innerHTML = '';
        document.getElementById('activeChatForm').style.display = 'none';
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    const unread = JSON.parse(localStorage.getItem(`babysteps_unread_${currentUser.email}`) || '[]');
    
    friends.forEach(friendEmail => {
        const friend = users.find(u => u.email === friendEmail);
        if (!friend) return;
        
        // Find friend child to show phase
        const friendChildren = JSON.parse(localStorage.getItem(`babysteps_children_${friendEmail}`) || '[]');
        let stageLabel = "";
        if (friendChildren.length > 0) {
            const fc = friendChildren[0];
            const isBorn = fc.isBorn !== undefined ? fc.isBorn : (new Date(fc.birthdate) <= new Date());
            const stageId = determineStageByAge(fc.birthdate, isBorn);
            const stages = ["Tehotenstvo", "Novorodenec", "Dojča", "Batoľa", "Predškolák"];
            stageLabel = stages[stageId] || "";
        }
        
        const isUnread = unread.includes(friendEmail);
        const isActive = activeChatFriendEmail === friendEmail;
        
        const div = document.createElement('div');
        div.className = `chat-friend-item ${isActive ? 'active' : ''}`;
        div.onclick = () => {
            activeChatFriendEmail = friendEmail;
            
            // Remove from unread
            let updatedUnread = unread.filter(e => e !== friendEmail);
            localStorage.setItem(`babysteps_unread_${currentUser.email}`, JSON.stringify(updatedUnread));
            
            renderFriends();
            renderChatHistory(friendEmail);
            updateCommunityBadges();
        };
        
        const emoji = friend.role === 'mama' ? '👩‍🍼' : '👨‍🍼';
        div.innerHTML = `
            <div style="display:flex; flex-direction:column; gap:2px; flex-grow:1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                <span class="chat-friend-name" style="overflow: hidden; text-overflow: ellipsis;">${emoji} ${friend.name}</span>
                <span class="chat-friend-meta">${stageLabel || (friend.role === 'mama' ? 'Mama' : 'Otec')}</span>
            </div>
            ${isUnread ? '<span class="chat-badge" style="margin-left: 6px; flex-shrink: 0;">Nový</span>' : ''}
        `;
        container.appendChild(div);
    });
    
    // If active friend email is not in friends list anymore
    if (activeChatFriendEmail && !friends.includes(activeChatFriendEmail)) {
        activeChatFriendEmail = null;
    }
    
    if (activeChatFriendEmail) {
        renderChatHistory(activeChatFriendEmail);
    } else {
        document.getElementById('activeChatHeader').textContent = 'Vyberte priateľa zo zoznamu pre začatie konverzácie.';
        document.getElementById('activeChatMessages').innerHTML = '';
        document.getElementById('activeChatForm').style.display = 'none';
    }
}

function renderChatHistory(friendEmail) {
    const chatKey = getChatKey(currentUser.email, friendEmail);
    const messages = JSON.parse(localStorage.getItem(chatKey) || '[]');
    const users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    const friend = users.find(u => u.email === friendEmail);
    if (!friend) return;
    
    // Header
    const emoji = friend.role === 'mama' ? '👩‍🍼' : '👨‍🍼';
    document.getElementById('activeChatHeader').textContent = `Chat s: ${emoji} ${friend.name} (${friendEmail})`;
    
    // Form visible
    document.getElementById('activeChatForm').style.display = 'flex';
    
    // Messages list
    const msgContainer = document.getElementById('activeChatMessages');
    msgContainer.innerHTML = '';
    
    if (messages.length === 0) {
        msgContainer.innerHTML = '<div style="font-size: 13px; color: var(--text-muted); text-align: center; margin-top: 40px;">Žiadne správy. Napíšte prvú správu!</div>';
        return;
    }
    
    messages.forEach(msg => {
        const isSent = msg.sender === currentUser.email;
        const bubble = document.createElement('div');
        bubble.className = `msg-bubble ${isSent ? 'sent' : 'received'}`;
        
        const date = new Date(msg.timestamp);
        const timeStr = date.toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' });
        
        bubble.innerHTML = `
            <div>${msg.text}</div>
            <span class="msg-time" style="color: ${isSent ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)'};">${timeStr}</span>
        `;
        msgContainer.appendChild(bubble);
    });
    
    // Scroll to bottom
    setTimeout(() => {
        msgContainer.scrollTop = msgContainer.scrollHeight;
    }, 50);
}

function sendFriendMessage(event) {
    event.preventDefault();
    if (!currentUser || !activeChatFriendEmail) return;
    
    const input = document.getElementById('activeChatInput');
    const text = input.value.trim();
    if (!text) return;
    
    const chatKey = getChatKey(currentUser.email, activeChatFriendEmail);
    let messages = JSON.parse(localStorage.getItem(chatKey) || '[]');
    
    const newMessage = {
        sender: currentUser.email,
        receiver: activeChatFriendEmail,
        text: text,
        timestamp: Date.now()
    };
    
    messages.push(newMessage);
    localStorage.setItem(chatKey, JSON.stringify(messages));
    
    input.value = '';
    
    renderChatHistory(activeChatFriendEmail);
    
    // Simulate auto-reply if the recipient is a mock user!
    const users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    const recipient = users.find(u => u.email === activeChatFriendEmail);
    if (recipient && recipient.isMock) {
        simulateReply(activeChatFriendEmail);
    }
}

function simulateReply(friendEmail) {
    // Schedule a reply in 1.5 seconds
    setTimeout(() => {
        if (!currentUser) return;
        
        // Double check if they are still friends
        const friends = JSON.parse(localStorage.getItem(`babysteps_friends_${currentUser.email}`) || '[]');
        if (!friends.includes(friendEmail)) return;
        
        const chatKey = getChatKey(currentUser.email, friendEmail);
        let messages = JSON.parse(localStorage.getItem(chatKey) || '[]');
        
        // Pick appropriate response
        let replyPool = [];
        if (friendEmail === "jana@example.com") {
            replyPool = [
                "Ahoj! Samko práve začína loziť, je to celkom divoké. Ako ste na tom vy? 👶",
                "Práve riešim príkrmy. Chutila vašim detičkám mrkva alebo začínate tekvicou? 🥕",
                "Ahoj, my teraz veľa nespíme, rastú nám prvé zúbky. Máte nejaké overené rady? 🦷",
                "Dnes sme boli na kontrole u pediatra, Samko pekne priberá. Má už skoro 9 kíl! ⚖️",
                "Boli ste už vonku v tomto počasí? Ja občas neviem, ako ho obliecť do kočíka. ☀️"
            ];
        } else if (friendEmail === "peter@example.com") {
            replyPool = [
                "Ahoj! Elenka má 2 roky a jej momentálne najobľúbenejšie slovo je 'NIE'. Máte s tým tiež skúsenosť? 😅",
                "Zdravím, boli sme dnes na ihrisku, vyskúšali sme tú novú šmýkačku a bolo super. 🛝",
                "Ahoj, práve sa učíme chodiť na nočník, je to celkom beh na dlhé trate. Držíme si palce! 🚽",
                "Dnes som varil obed pre celú rodinu a malá mi 'pomáhala'. Kuchyňa vyzerá ako po výbuchu! 🧑‍🍳",
                "Ahoj! Aké knižky čítate pred spaním? Hľadáme niečo nové s peknými obrázkami. 📚"
            ];
        } else if (friendEmail === "lucia@example.com") {
            replyPool = [
                "Ahoj! Som v 6. mesiaci tehotenstva a pomaly vyberám kočík. Máte nejaké overené značky a rady? 🤰",
                "Ahoj, dnes ma poriadne kopalo bábätko. Je to úžasný pocit, aj keď niekedy neviem zaspať. ❤️",
                "Zdravím! Mávate niekedy ranné nevoľnosti aj v druhom trimestri? Mne stále občas býva ťažko. 🤢",
                "Začala som si pripravovať tašku do pôrodnice. Máte nejaký zoznam, na čo nezabudnúť? 🎒",
                "Vyberáme meno pre bábätko, ale s partnerom sa nevieme zhodnúť. Ako ste to riešili vy? 🤔"
            ];
        } else if (friendEmail === "martin@example.com") {
            replyPool = [
                "Ahoj! Hanka už chodí do škôlky, strašne rýchlo to letí. Zvykali si vaše deti rýchlo? 🎒",
                "Zdravím! Riešili ste už prvý bicykel bez pomocných koliesok? Hanka sa dosť bojí, ale chcela by. 🚲",
                "Ahoj, hľadáme nejaké pekné rozprávky na čítanie. U nás teraz letia dinosaury a princezené. 🦖",
                "Ahoj! Plánujete nejaký výlet cez víkend? My radi chodíme do lesa, aspoň sa malá unaví. 🌲",
                "Pracujem teraz z domu a malá sa neustále dožaduje pozornosti. Je to niekedy náročný multitasking! 💻"
            ];
        } else {
            replyPool = [
                "Ahoj! Ďakujem za správu. Ako sa darí vašim detičkám? 😊",
                "Zaujímavé! My momentálne prechádzame celkom náročným obdobím, ale učíme sa za pochodu. 🧸",
                "Ahoj! Súhlasím, každé obdobie s deťmi má niečo do seba, aj keď je to občas vyčerpávajúce. 🚀"
            ];
        }
        
        const randomReply = replyPool[Math.floor(Math.random() * replyPool.length)];
        
        const replyMessage = {
            sender: friendEmail,
            receiver: currentUser.email,
            text: randomReply,
            timestamp: Date.now()
        };
        
        messages.push(replyMessage);
        localStorage.setItem(chatKey, JSON.stringify(messages));
        
        // Set as unread if the chat window is not currently open with this friend
        if (activeChatFriendEmail !== friendEmail) {
            let unread = JSON.parse(localStorage.getItem(`babysteps_unread_${currentUser.email}`) || '[]');
            if (!unread.includes(friendEmail)) {
                unread.push(friendEmail);
                localStorage.setItem(`babysteps_unread_${currentUser.email}`, JSON.stringify(unread));
            }
        }
        
        // Re-render
        if (activeMainTab === 'community') {
            renderCommunity();
        } else {
            updateCommunityBadges();
        }
    }, 1500);
}

function renderAllParents() {
    const container = document.getElementById('allParentsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    const users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    const friends = JSON.parse(localStorage.getItem(`babysteps_friends_${currentUser.email}`) || '[]');
    const sentRequests = JSON.parse(localStorage.getItem(`babysteps_requests_sent_${currentUser.email}`) || '[]');
    const receivedRequests = JSON.parse(localStorage.getItem(`babysteps_requests_received_${currentUser.email}`) || '[]');
    
    // Filter out current user
    let otherParents = users.filter(u => u.email !== currentUser.email);
    
    // Search filter
    const searchInput = document.getElementById('parentSearchInput');
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    if (query) {
        otherParents = otherParents.filter(parent => {
            const nameMatch = parent.name.toLowerCase().includes(query);
            const cityMatch = parent.city ? parent.city.toLowerCase().includes(query) : false;
            
            // Stage match
            const parentChildren = JSON.parse(localStorage.getItem(`babysteps_children_${parent.email}`) || '[]');
            let stageMatch = false;
            if (parentChildren.length > 0) {
                const fc = parentChildren[0];
                const isBorn = fc.isBorn !== undefined ? fc.isBorn : (new Date(fc.birthdate) <= new Date());
                const stageId = determineStageByAge(fc.birthdate, isBorn);
                const stages = ["tehotenstvo", "novorodenec", "dojča", "dojca", "batoľa", "batola", "predškolák", "predskolak"];
                const stageName = (stages[stageId] || "").toLowerCase();
                stageMatch = stageName.includes(query);
            }
            return nameMatch || cityMatch || stageMatch;
        });
    }
    
    if (otherParents.length === 0) {
        container.innerHTML = '<div style="font-size: 13px; color: var(--text-muted); grid-column: 1/-1;">Žiadni rodičia nevyhovujú vyhľadávaniu.</div>';
        return;
    }
    
    otherParents.forEach(parent => {
        const card = document.createElement('div');
        card.className = 'parent-card';
        card.style.cursor = 'pointer';
        card.onclick = () => openParentProfileDetail(parent.email);
        
        // Find their children
        const parentChildren = JSON.parse(localStorage.getItem(`babysteps_children_${parent.email}`) || '[]');
        let childrenHtml = '<span style="color:var(--text-muted); font-size:11px;">Bez zapísaných detí</span>';
        if (parentChildren.length > 0) {
            const childInfo = parentChildren.map(c => {
                const isBorn = c.isBorn !== undefined ? c.isBorn : (new Date(c.birthdate) <= new Date());
                const stageId = determineStageByAge(c.birthdate, isBorn);
                const stages = ["Tehotenstvo", "Novorodenec", "Dojča", "Batoľa", "Predškolák"];
                const stageName = stages[stageId] || "";
                return `<strong>${c.name}</strong> (${stageName})`;
            }).join(', ');
            childrenHtml = `<span style="font-size:11px; color:var(--text-muted);">Dieťa: ${childInfo}</span>`;
        }
        
        const isFriend = friends.includes(parent.email);
        const hasSent = sentRequests.includes(parent.email);
        const hasReceived = receivedRequests.includes(parent.email);
        
        let buttonHtml = '';
        if (isFriend) {
            buttonHtml = `<button class="btn-secondary" style="margin:0; font-size:12px; padding:6px 12px; border-color:var(--theme-primary); color:var(--theme-primary);" onclick="event.stopPropagation(); activeChatFriendEmail='${parent.email}'; switchCommunitySubtab('chats');">💬 Napísať správu</button>`;
        } else if (hasSent) {
            buttonHtml = `<button class="btn-secondary" disabled style="margin:0; font-size:12px; padding:6px 12px; opacity:0.6; cursor:not-allowed;">⌛ Žiadosť odoslaná</button>`;
        } else if (hasReceived) {
            buttonHtml = `<button class="btn-primary" style="margin:0; font-size:12px; padding:6px 12px;" onclick="event.stopPropagation(); acceptFriendRequest('${parent.email}')">✅ Prijať žiadosť</button>`;
        } else {
            buttonHtml = `<button class="btn-primary" style="margin:0; font-size:12px; padding:6px 12px;" onclick="event.stopPropagation(); sendFriendRequest('${parent.email}')">➕ Pridať do priateľov</button>`;
        }
        
        const emoji = parent.role === 'mama' ? '👩‍🍼' : '👨‍🍼';
        const parentRoleLabel = parent.role === 'mama' ? 'Mama' : 'Otec';
        card.innerHTML = `
            <div class="parent-info">
                <span class="parent-role">${parentRoleLabel}</span>
                <span class="parent-name">${emoji} ${parent.name}</span>
                <div class="parent-child">${childrenHtml}</div>
            </div>
            <div style="margin-top:10px; display:flex; justify-content:flex-end;">
                ${buttonHtml}
            </div>
        `;
        container.appendChild(card);
    });
}

function sendFriendRequest(receiverEmail) {
    if (!currentUser) return;
    
    // Add to sent requests for current user
    let sent = JSON.parse(localStorage.getItem(`babysteps_requests_sent_${currentUser.email}`) || '[]');
    if (!sent.includes(receiverEmail)) {
        sent.push(receiverEmail);
        localStorage.setItem(`babysteps_requests_sent_${currentUser.email}`, JSON.stringify(sent));
    }
    
    // Add to received requests for recipient
    let received = JSON.parse(localStorage.getItem(`babysteps_requests_received_${receiverEmail}`) || '[]');
    if (!received.includes(currentUser.email)) {
        received.push(currentUser.email);
        localStorage.setItem(`babysteps_requests_received_${receiverEmail}`, JSON.stringify(received));
    }
    
    renderCommunity();
    
    // Simulate auto-accept for mock parents!
    const users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    const receiver = users.find(u => u.email === receiverEmail);
    if (receiver && receiver.isMock) {
        setTimeout(() => {
            if (!currentUser) return;
            acceptFriendRequestSimulated(receiverEmail, currentUser.email);
        }, 2000);
    }
}

function acceptFriendRequestSimulated(mockEmail, userEmail) {
    // Mock user accepts the user's request
    // Remove from mock's received list
    let mockReceived = JSON.parse(localStorage.getItem(`babysteps_requests_received_${mockEmail}`) || '[]');
    mockReceived = mockReceived.filter(e => e !== userEmail);
    localStorage.setItem(`babysteps_requests_received_${mockEmail}`, JSON.stringify(mockReceived));
    
    // Remove from user's sent list
    let userSent = JSON.parse(localStorage.getItem(`babysteps_requests_sent_${userEmail}`) || '[]');
    userSent = userSent.filter(e => e !== mockEmail);
    localStorage.setItem(`babysteps_requests_sent_${userEmail}`, JSON.stringify(userSent));
    
    // Add to mock's friends list
    let mockFriends = JSON.parse(localStorage.getItem(`babysteps_friends_${mockEmail}`) || '[]');
    if (!mockFriends.includes(userEmail)) {
        mockFriends.push(userEmail);
        localStorage.setItem(`babysteps_friends_${mockEmail}`, JSON.stringify(mockFriends));
    }
    
    // Add to user's friends list
    let userFriends = JSON.parse(localStorage.getItem(`babysteps_friends_${userEmail}`) || '[]');
    if (!userFriends.includes(mockEmail)) {
        userFriends.push(mockEmail);
        localStorage.setItem(`babysteps_friends_${userEmail}`, JSON.stringify(userFriends));
    }
    
    // Trigger notification banner or alert!
    const users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    const mockUser = users.find(u => u.email === mockEmail);
    if (mockUser) {
        showToastNotification(`${mockUser.name} prijal/a tvoju žiadosť o priateľstvo! 🎉`);
    }
    
    // Re-render
    if (activeMainTab === 'community') {
        renderCommunity();
    } else {
        updateCommunityBadges();
    }
}

function showToastNotification(message) {
    const toast = document.createElement('div');
    toast.style.cssText = 'position:fixed; bottom:20px; right:20px; background:#4cd964; color:white; padding:16px 24px; border-radius:12px; z-index:99999; font-family:sans-serif; font-size:14px; box-shadow:0 4px 12px rgba(0,0,0,0.2); font-weight:700; transition: opacity 0.5s ease;';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

function acceptFriendRequest(senderEmail) {
    if (!currentUser) return;
    
    // Remove from current user's received
    let received = JSON.parse(localStorage.getItem(`babysteps_requests_received_${currentUser.email}`) || '[]');
    received = received.filter(e => e !== senderEmail);
    localStorage.setItem(`babysteps_requests_received_${currentUser.email}`, JSON.stringify(received));
    
    // Remove from sender's sent
    let sent = JSON.parse(localStorage.getItem(`babysteps_requests_sent_${senderEmail}`) || '[]');
    sent = sent.filter(e => e !== currentUser.email);
    localStorage.setItem(`babysteps_requests_sent_${senderEmail}`, JSON.stringify(sent));
    
    // Add to current user's friends
    let friends = JSON.parse(localStorage.getItem(`babysteps_friends_${currentUser.email}`) || '[]');
    if (!friends.includes(senderEmail)) {
        friends.push(senderEmail);
        localStorage.setItem(`babysteps_friends_${currentUser.email}`, JSON.stringify(friends));
    }
    
    // Add to sender's friends
    let senderFriends = JSON.parse(localStorage.getItem(`babysteps_friends_${senderEmail}`) || '[]');
    if (!senderFriends.includes(currentUser.email)) {
        senderFriends.push(currentUser.email);
        localStorage.setItem(`babysteps_friends_${senderEmail}`, JSON.stringify(senderFriends));
    }
    
    // Set active friend chat to the newly accepted friend so they can chat immediately!
    activeChatFriendEmail = senderEmail;
    switchCommunitySubtab('chats');
    
    renderCommunity();
}

function declineFriendRequest(senderEmail) {
    if (!currentUser) return;
    
    // Remove from current user's received
    let received = JSON.parse(localStorage.getItem(`babysteps_requests_received_${currentUser.email}`) || '[]');
    received = received.filter(e => e !== senderEmail);
    localStorage.setItem(`babysteps_requests_received_${currentUser.email}`, JSON.stringify(received));
    
    // Remove from sender's sent
    let sent = JSON.parse(localStorage.getItem(`babysteps_requests_sent_${senderEmail}`) || '[]');
    sent = sent.filter(e => e !== currentUser.email);
    localStorage.setItem(`babysteps_requests_sent_${senderEmail}`, JSON.stringify(sent));
    
    renderCommunity();
}

function renderFriendRequests() {
    const container = document.getElementById('friendRequestsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    const received = JSON.parse(localStorage.getItem(`babysteps_requests_received_${currentUser.email}`) || '[]');
    
    if (received.length === 0) {
        container.innerHTML = '<div style="font-size: 13px; color: var(--text-muted); text-align: center; padding: 20px;">Žiadne prijaté žiadosti o priateľstvo.</div>';
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    
    received.forEach(senderEmail => {
        const sender = users.find(u => u.email === senderEmail);
        if (!sender) return;
        
        const item = document.createElement('div');
        item.className = 'request-item';
        
        const emoji = sender.role === 'mama' ? '👩‍🍼' : '👨‍🍼';
        const senderRoleLabel = sender.role === 'mama' ? 'Mama' : 'Otec';
        
        // Find their children info
        const senderChildren = JSON.parse(localStorage.getItem(`babysteps_children_${senderEmail}`) || '[]');
        let childrenHtml = '';
        if (senderChildren.length > 0) {
            const sc = senderChildren[0];
            const isBorn = sc.isBorn !== undefined ? sc.isBorn : (new Date(sc.birthdate) <= new Date());
            const stageId = determineStageByAge(sc.birthdate, isBorn);
            const stages = ["Tehotenstvo", "Novorodenec", "Dojča", "Batoľa", "Predškolák"];
            const stageName = stages[stageId] || "";
            childrenHtml = ` | Dieťa: <strong>${sc.name}</strong> (${stageName})`;
        }
        
        item.innerHTML = `
            <div style="font-size:13px; color:var(--text-main);">
                <strong>${emoji} ${sender.name}</strong> (${senderRoleLabel}${childrenHtml})
            </div>
            <div style="display:flex; gap:8px;">
                <button class="btn-primary" style="margin:0; font-size:12px; padding:6px 12px;" onclick="acceptFriendRequest('${senderEmail}')">✅ Prijať</button>
                <button class="btn-secondary" style="margin:0; font-size:12px; padding:6px 12px;" onclick="declineFriendRequest('${senderEmail}')">❌ Odmietnuť</button>
            </div>
        `;
        container.appendChild(item);
    });
}

function updateCommunityBadges() {
    if (!currentUser) return;
    
    // Friend requests badge
    const received = JSON.parse(localStorage.getItem(`babysteps_requests_received_${currentUser.email}`) || '[]');
    
    // Tab Request Badge
    const requestBadge = document.getElementById('comm-request-badge');
    if (requestBadge) {
        if (received.length > 0) {
            requestBadge.textContent = received.length;
            requestBadge.style.display = 'inline-block';
        } else {
            requestBadge.style.display = 'none';
        }
    }
    
    // Inner Friends tab Request Badge
    const innerRequestBadge = document.getElementById('friends-request-badge');
    if (innerRequestBadge) {
        if (received.length > 0) {
            innerRequestBadge.textContent = received.length;
            innerRequestBadge.style.display = 'inline-block';
        } else {
            innerRequestBadge.style.display = 'none';
        }
    }
    
    // Unread messages badge
    const unread = JSON.parse(localStorage.getItem(`babysteps_unread_${currentUser.email}`) || '[]');
    
    // Chats Tab Badge
    const chatsBadge = document.getElementById('comm-unread-badge');
    if (chatsBadge) {
        if (unread.length > 0) {
            chatsBadge.textContent = unread.length;
            chatsBadge.style.display = 'inline-block';
        } else {
            chatsBadge.style.display = 'none';
        }
    }

    // Header Message Badge
    const headerBadge = document.getElementById('header-unread-badge');
    if (headerBadge) {
        if (unread.length > 0) {
            headerBadge.textContent = unread.length;
            headerBadge.style.display = 'inline-block';
        } else {
            headerBadge.style.display = 'none';
        }
    }
    
    // Main Community Tab Badge (shows sum of unread messages and incoming requests)
    const mainBadge = document.getElementById('comm-unread-badge-main');
    if (mainBadge) {
        const totalAlerts = received.length + unread.length;
        if (totalAlerts > 0) {
            mainBadge.textContent = totalAlerts;
            mainBadge.style.display = 'inline-block';
        } else {
            mainBadge.style.display = 'none';
        }
    }

    renderFloatingChatHeads();
}

function navigateToPage(pageName) {
    currentAppPage = pageName;
    const dashView = document.getElementById('dashboardView');
    const commView = document.getElementById('communityView');
    const recipesView = document.getElementById('recipesView');
    const dashBtn = document.getElementById('navDashboardBtn');
    const commBtn = document.getElementById('navCommunityBtn');
    const recipesBtn = document.getElementById('navRecipesBtn');
    
    if (!dashView || !commView || !recipesView || !dashBtn || !commBtn || !recipesBtn) return;
    
    // Hide all views first
    dashView.style.display = 'none';
    commView.style.display = 'none';
    recipesView.style.display = 'none';
    
    // Reset all buttons styling
    [dashBtn, commBtn, recipesBtn].forEach(btn => {
        btn.style.borderColor = 'var(--border-card)';
        btn.style.background = 'var(--bg-card)';
        btn.style.color = 'var(--text-main)';
    });
    
    if (pageName === 'dashboard') {
        dashView.style.display = 'block';
        
        dashBtn.style.borderColor = 'var(--theme-primary)';
        dashBtn.style.background = 'var(--theme-bg-soft)';
        dashBtn.style.color = 'var(--theme-primary)';
        
        updateActiveChildData();
    } else if (pageName === 'community') {
        commView.style.display = 'block';
        
        commBtn.style.borderColor = 'var(--theme-primary)';
        commBtn.style.background = 'var(--theme-bg-soft)';
        commBtn.style.color = 'var(--theme-primary)';
        
        renderCommunity();
    } else if (pageName === 'recipes') {
        recipesView.style.display = 'block';
        
        recipesBtn.style.borderColor = 'var(--theme-primary)';
        recipesBtn.style.background = 'var(--theme-bg-soft)';
        recipesBtn.style.color = 'var(--theme-primary)';
        
        renderRecipes();
    }
}

function loadCustomGear(childId) {
    const scopeId = childId ? childId : 'default';
    const saved = localStorage.getItem(`custom_gear_${currentUser.email}_c${scopeId}`);
    if (saved) {
        customGear = JSON.parse(saved);
    } else {
        customGear = { 0: [], 1: [], 2: [], 3: [], 4: [] };
    }
}

function saveCustomGear(childId) {
    const scopeId = childId ? childId : 'default';
    localStorage.setItem(`custom_gear_${currentUser.email}_c${scopeId}`, JSON.stringify(customGear));
}

function addCustomGearItem(event) {
    event.preventDefault();
    if (!currentUser) return;
    
    const input = document.getElementById('customGearInput');
    if (!input) return;
    
    const text = input.value.trim();
    if (!text) return;
    
    const scopeId = activeChildId ? activeChildId : 'default';
    const newItem = {
        id: Date.now(),
        text: text,
        checked: false,
        type: activeGearSubtab // 'must' or 'nice'
    };
    
    if (!customGear[currentStage]) {
        customGear[currentStage] = [];
    }
    customGear[currentStage].push(newItem);
    saveCustomGear(activeChildId);
    
    input.value = '';
    renderGearChecklist();
}

function toggleCustomGearItem(itemId) {
    if (!currentUser) return;
    
    if (customGear[currentStage]) {
        const item = customGear[currentStage].find(i => i.id === itemId);
        if (item) {
            item.checked = !item.checked;
            saveCustomGear(activeChildId);
        }
    }
    renderGearChecklist();
}

function deleteCustomGearItem(itemId) {
    if (!currentUser) return;
    
    if (customGear[currentStage]) {
        customGear[currentStage] = customGear[currentStage].filter(i => i.id !== itemId);
        saveCustomGear(activeChildId);
    }
    renderGearChecklist();
}

function renderFloatingChatHeads() {
    const container = document.getElementById('floatingChatHeadsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Only show when outside the Community page (e.g. on Dashboard)
    if (currentAppPage === 'community' || !currentUser) {
        return;
    }
    
    const unread = JSON.parse(localStorage.getItem(`babysteps_unread_${currentUser.email}`) || '[]');
    const users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    
    unread.forEach(friendEmail => {
        const friend = users.find(u => u.email === friendEmail);
        if (!friend) return;
        
        const chatHead = document.createElement('div');
        chatHead.className = 'floating-chat-head';
        chatHead.title = `Nová správa od: ${friend.name}`;
        chatHead.onclick = () => {
            activeChatFriendEmail = friendEmail;
            
            // Mark as read when clicking chat head
            let updatedUnread = unread.filter(e => e !== friendEmail);
            localStorage.setItem(`babysteps_unread_${currentUser.email}`, JSON.stringify(updatedUnread));
            
            switchCommunitySubtab('chats');
            navigateToPage('community');
            updateCommunityBadges();
        };
        
        const emoji = friend.role === 'mama' ? '👩‍🍼' : '👨‍🍼';
        chatHead.innerHTML = `
            <span>${emoji}</span>
            <span class="floating-chat-head-badge">!</span>
        `;
        
        container.appendChild(chatHead);
    });
}


// ----------------------------------------------------
// EDIT PARENT PROFILE LOGIC
// ----------------------------------------------------
function openParentProfileModal() {
    if (!currentUser) return;
    
    const emailDisp = document.getElementById('parentEmailDisplay');
    const nameInput = document.getElementById('parentNameInput');
    const roleMama = document.getElementById('parentRoleMama');
    const roleOtec = document.getElementById('parentRoleOtec');
    const phoneInput = document.getElementById('parentPhoneInput');
    const cityInput = document.getElementById('parentCityInput');
    const bioInput = document.getElementById('parentBioInput');
    
    if (emailDisp) emailDisp.value = currentUser.email;
    if (nameInput) nameInput.value = currentUser.name || '';
    if (currentUser.role === 'mama') {
        if (roleMama) roleMama.checked = true;
    } else {
        if (roleOtec) roleOtec.checked = true;
    }
    if (phoneInput) phoneInput.value = currentUser.phone || '';
    if (cityInput) cityInput.value = currentUser.city || '';
    if (bioInput) bioInput.value = currentUser.bio || '';
    
    document.getElementById('parentProfileModal').classList.add('active');
}

function closeParentProfileModal() {
    document.getElementById('parentProfileModal').classList.remove('active');
}

function saveParentProfile(event) {
    event.preventDefault();
    if (!currentUser) return;
    
    const name = document.getElementById('parentNameInput').value.trim();
    const role = document.querySelector('input[name="parentRoleInput"]:checked').value;
    const phone = document.getElementById('parentPhoneInput').value.trim();
    const city = document.getElementById('parentCityInput').value.trim();
    const bio = document.getElementById('parentBioInput').value.trim();
    
    if (!name) return;
    
    // 1. Update currentUser local object
    currentUser.name = name;
    currentUser.role = role;
    currentUser.phone = phone;
    currentUser.city = city;
    currentUser.bio = bio;
    
    // 2. Update currentUser in localStorage session
    localStorage.setItem('babysteps_current_user', JSON.stringify(currentUser));
    
    // 3. Update in babysteps_users database list
    let users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    const idx = users.findIndex(u => u.email === currentUser.email);
    if (idx !== -1) {
        users[idx].name = name;
        users[idx].role = role;
        users[idx].phone = phone;
        users[idx].city = city;
        users[idx].bio = bio;
        localStorage.setItem('babysteps_users', JSON.stringify(users));
    }
    
    // 4. Update UI labels
    const roleLabel = currentUser.role === 'mama' ? 'mama' : 'otec';
    welcomeUserText.textContent = `Prihlásený/á: ${roleLabel} ${currentUser.name}`;
    
    closeParentProfileModal();
    showToastNotification("Profil rodiča bol úspešne uložený! 💾");
}

// ----------------------------------------------------
// RECIPES ENGINE
// ----------------------------------------------------
const predefinedRecipes = [
    // Tehotenstvo (Stage 0)
    {
        id: "p0_1",
        name: "Smoothie pre budúcich rodičov",
        stage: 0,
        ingredients: "1 banán, 150g jahôd, 1 hrsť špenátu, 200ml mandľového mlieka, 1 lyžica chia semienok",
        instructions: "Všetky ingrediencie vložte do mixéra a rozmixujte dohladka. Vynikajúci zdroj kyseliny listovej a železa.",
        isCustom: false
    },
    {
        id: "p0_2",
        name: "Tekvicová krémová polievka",
        stage: 0,
        ingredients: "500g tekvica Hokkaido, 1 cibuľa, 2 strúčiky cesnaku, 1 lyžica olivového oleja, zeleninový vývar, štipka zázvoru",
        instructions: "Tekvicu nakrájajte, orestujte s cibuľou a cesnakom. Zalejte vývarom, uvarte domäkka a rozmixujte.",
        isCustom: false
    },
    // Novorodenec (Stage 1)
    {
        id: "p1_1",
        name: "Laktačné ovsené sušienky",
        stage: 1,
        ingredients: "2 hrnčeky ovsených vločiek, 2 banány, 2 lyžice ľanových semienok, 1 lyžica kokosového oleja",
        instructions: "Popučte banány, zmiešajte s vločkami a semienkami. Vytvarujte sušienky a pečte pri 180°C cca 15 minút.",
        isCustom: false
    },
    // Dojča (Stage 2)
    {
        id: "p2_1",
        name: "Prvá mrkvička (Jednozložkový príkrm)",
        stage: 2,
        ingredients: "1 väčšia mrkva, pár kvapiek kvalitného olivového alebo repkového oleja, dojčenská voda",
        instructions: "Mrkvu očistite, nakrájajte a uvarte na pare domäkka. Rozmixujte alebo popučte s trochou vody z varenia a primiešajte pár kvapiek oleja.",
        isCustom: false
    },
    {
        id: "p2_2",
        name: "Jablkovo-banánové pyré",
        stage: 2,
        ingredients: "1 sladké jablko, 1/2 zrelého banánu",
        instructions: "Jablko ošúpte, nakrájajte a poduste s trochou vody cca 5 minút. Pridajte banán a spoločne rozmixujte na jemnú kašu.",
        isCustom: false
    },
    // Batoľa (Stage 3)
    {
        id: "p3_1",
        name: "Detské lievance bez cukru",
        stage: 3,
        ingredients: "1 zrelý banán, 1 vajce, 3 lyžice špaldovej múky, štipka škorice",
        instructions: "Popučte banán, vmiešajte vajce, múku a škoricu. Pečte na suchej alebo jemne potretej panvici malé lievančeky z oboch strán.",
        isCustom: false
    },
    {
        id: "p3_2",
        name: "Zeleninové rizoto s kuracím mäsom",
        stage: 3,
        ingredients: "50g ryže, 30g kuracích pŕs, 1 lyžica hrášku, 1 mrkva, olivový olej",
        instructions: "Mäso a mrkvu nakrájajte nadrobno a uvarte. Zmiešajte s uvarenou ryžou a hráškom, pokvapkajte olejom.",
        isCustom: false
    },
    // Predškolák (Stage 4)
    {
        id: "p4_1",
        name: "Tvarohový dezert s ovocím",
        stage: 4,
        ingredients: "250g jemného tvarohu, 1 lyžica medu alebo javorového sirupu, čerstvé maliny alebo čučoriedky",
        instructions: "Tvaroh vymiešajte so sladidlom dohladka. Navrstvite do pohárov s čerstvým ovocím.",
        isCustom: false
    }
];

function filterRecipes(stageFilter) {
    activeRecipeFilter = stageFilter;
    
    // Update active class on filter buttons
    const filters = ['all', 0, 1, 2, 3, 4];
    filters.forEach(f => {
        const btn = document.getElementById(`recipeFilterBtn-${f}`);
        if (btn) {
            if (f === stageFilter) {
                btn.classList.add('active');
                btn.style.borderColor = 'var(--theme-primary)';
                btn.style.background = 'var(--theme-bg-soft)';
                btn.style.color = 'var(--theme-primary)';
            } else {
                btn.classList.remove('active');
                btn.style.borderColor = 'var(--border-card)';
                btn.style.background = 'var(--bg-card)';
                btn.style.color = 'var(--text-main)';
            }
        }
    });
    
    renderRecipes();
}

function addCustomRecipe(event) {
    event.preventDefault();
    if (!currentUser) return;
    
    const nameInput = document.getElementById('recipeNameInput');
    const stageSelect = document.getElementById('recipeStageSelect');
    const ingredientsInput = document.getElementById('recipeIngredientsInput');
    const instructionsInput = document.getElementById('recipeInstructionsInput');
    
    if (!nameInput || !stageSelect || !ingredientsInput || !instructionsInput) return;
    
    const name = nameInput.value.trim();
    const stage = parseInt(stageSelect.value);
    const ingredients = ingredientsInput.value.trim();
    const instructions = instructionsInput.value.trim();
    
    if (!name || !ingredients || !instructions) return;
    
    const customList = JSON.parse(localStorage.getItem(`custom_recipes_${currentUser.email}`) || '[]');
    const newRecipe = {
        id: "c_" + Date.now(),
        name,
        stage,
        ingredients,
        instructions,
        isCustom: true
    };
    
    customList.push(newRecipe);
    localStorage.setItem(`custom_recipes_${currentUser.email}`, JSON.stringify(customList));
    
    // Clear inputs
    nameInput.value = '';
    ingredientsInput.value = '';
    instructionsInput.value = '';
    
    renderRecipes();
    showToastNotification("Vlastný recept bol pridaný! 🍳");
}

function deleteCustomRecipe(recipeId) {
    if (!currentUser) return;
    
    let customList = JSON.parse(localStorage.getItem(`custom_recipes_${currentUser.email}`) || '[]');
    customList = customList.filter(r => r.id !== recipeId);
    localStorage.setItem(`custom_recipes_${currentUser.email}`, JSON.stringify(customList));
    
    renderRecipes();
    showToastNotification("Vlastný recept bol odstránený.");
}

function renderRecipes() {
    const container = document.getElementById('recipesContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    const searchVal = document.getElementById('recipeSearchInput') ? document.getElementById('recipeSearchInput').value.toLowerCase().trim() : '';
    
    // Load custom recipes
    const customList = currentUser ? JSON.parse(localStorage.getItem(`custom_recipes_${currentUser.email}`) || '[]') : [];
    
    // Combine lists
    const allList = [...predefinedRecipes, ...customList];
    
    // Filter by stage suitability
    let filtered = allList;
    if (activeRecipeFilter !== 'all') {
        filtered = allList.filter(r => r.stage === activeRecipeFilter);
    }
    
    // Filter by search query
    if (searchVal) {
        filtered = filtered.filter(r => 
            r.name.toLowerCase().includes(searchVal) || 
            r.ingredients.toLowerCase().includes(searchVal) ||
            r.instructions.toLowerCase().includes(searchVal)
        );
    }
    
    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; padding: 32px; text-align: center; color: var(--text-muted);">
                <span style="font-size: 32px; display: block; margin-bottom: 8px;">🥣</span>
                Nenašli sa žiadne recepty vyhovujúce filtrom.
            </div>
        `;
        return;
    }
    
    const stagesNames = ["Tehotenstvo", "Novorodenec", "Dojča", "Batoľa", "Predškolák"];
    
    filtered.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        
        const deleteButtonHtml = recipe.isCustom 
            ? `<button class="recipe-delete-btn" onclick="deleteCustomRecipe('${recipe.id}')" title="Vymazať recept">&times;</button>`
            : '';
            
        card.innerHTML = `
            ${deleteButtonHtml}
            <span class="recipe-stage-badge stage-${recipe.stage}">${stagesNames[recipe.stage]}</span>
            <h4 class="recipe-title">${recipe.name}</h4>
            <div class="recipe-ingredients">
                <strong>Suroviny:</strong> ${recipe.ingredients}
            </div>
            <div class="recipe-instructions">
                <strong>Postup:</strong> ${recipe.instructions}
            </div>
        `;
        
        container.appendChild(card);
    });
}

// ====================================================
// NEW COMMUNITY FEATURES: FEED, CLASSIFIEDS, PROFILES
// ====================================================

function initializeCommunityPosts() {
    if (!localStorage.getItem('babysteps_posts')) {
        const initialPosts = [
            {
                id: 1,
                authorEmail: "jana@example.com",
                authorName: "Jana Nováková",
                authorRole: "mama",
                type: "status",
                content: "Ahoj všetci! Náš Samko dnes urobil prvé krôčiky! Sme naňho nesmierne hrdí. ❤️ Ubehlo to tak rýchlo, ešte pred chvíľou sme ho len nosili na rukách.",
                timestamp: Date.now() - 3 * 3600000,
                likes: ["peter@example.com"],
                comments: [
                    {
                        authorEmail: "peter@example.com",
                        authorName: "Peter Kováč",
                        authorRole: "otec",
                        content: "Gratulujeme! Super pocit, u nás to bolo podobné. 👶",
                        timestamp: Date.now() - 2.5 * 3600000
                    }
                ]
            },
            {
                id: 2,
                authorEmail: "peter@example.com",
                authorName: "Peter Kováč",
                authorRole: "otec",
                type: "inzercia",
                content: "Predám detskú postieľku s matracom, biele drevo, po jednom dieťati vo výbornom stave. K tomu darujem aj ochranné hniezdo. Len osobný odber.",
                price: "40€",
                location: "Bratislava",
                timestamp: Date.now() - 12 * 3600000,
                likes: [],
                comments: []
            },
            {
                id: 3,
                authorEmail: "lucia@example.com",
                authorName: "Lucia Balážová",
                authorRole: "mama",
                type: "status",
                content: "Ahoj maminky, akú autosedačku odporúčate pre 1-ročné bábätko? Sme zmätení z toľkých možností a testov. Budem vďačná za akúkoľvek osobnú skúsenosť! 😊",
                timestamp: Date.now() - 24 * 3600000,
                likes: ["jana@example.com", "martin@example.com"],
                comments: [
                    {
                        authorEmail: "jana@example.com",
                        authorName: "Jana Nováková",
                        authorRole: "mama",
                        content: "My sme kúpili Cybex a sme veľmi spokojní, je dosť polohovateľná.",
                        timestamp: Date.now() - 22 * 3600000
                    }
                ]
            },
            {
                id: 4,
                authorEmail: "martin@example.com",
                authorName: "Martin Horváth",
                authorRole: "otec",
                type: "inzercia",
                content: "Darujem za odvoz vaničku na kúpanie so stojanom, svetlomodrá farba, integrovaný teplomer.",
                price: "Darujem / Za odvoz",
                location: "Košice",
                timestamp: Date.now() - 48 * 3600000,
                likes: [],
                comments: []
            }
        ];
        localStorage.setItem('babysteps_posts', JSON.stringify(initialPosts));
    }
}

function togglePostTypeFields() {
    const select = document.getElementById('postTypeSelect');
    const fields = document.getElementById('postInzerciaFields');
    if (select && fields) {
        if (select.value === 'inzercia') {
            fields.style.display = 'flex';
        } else {
            fields.style.display = 'none';
        }
    }
}

function createCommunityPost(event) {
    event.preventDefault();
    if (!currentUser) return;
    
    const contentInput = document.getElementById('postContentInput');
    const typeSelect = document.getElementById('postTypeSelect');
    const priceInput = document.getElementById('postPriceInput');
    const locationInput = document.getElementById('postLocationInput');
    
    const content = contentInput.value.trim();
    const type = typeSelect.value;
    
    if (!content) return;
    
    let posts = JSON.parse(localStorage.getItem('babysteps_posts') || '[]');
    
    const newPost = {
        id: Date.now(),
        authorEmail: currentUser.email,
        authorName: currentUser.name,
        authorRole: currentUser.role,
        type: type,
        content: content,
        timestamp: Date.now(),
        likes: [],
        comments: []
    };
    
    if (type === 'inzercia') {
        newPost.price = priceInput.value.trim() || 'Dohodou';
        newPost.location = locationInput.value.trim() || currentUser.city || 'SR';
    }
    
    posts.unshift(newPost);
    localStorage.setItem('babysteps_posts', JSON.stringify(posts));
    
    // Reset inputs
    contentInput.value = '';
    priceInput.value = '';
    locationInput.value = '';
    typeSelect.value = 'status';
    togglePostTypeFields();
    
    renderCommunity();
    showToastNotification("Príspevok bol úspešne pridaný! 🚀");
}

function toggleLikePost(postId) {
    if (!currentUser) return;
    let posts = JSON.parse(localStorage.getItem('babysteps_posts') || '[]');
    const post = posts.find(p => p.id === postId);
    if (post) {
        if (!post.likes) post.likes = [];
        
        const idx = post.likes.indexOf(currentUser.email);
        if (idx !== -1) {
            post.likes.splice(idx, 1);
        } else {
            post.likes.push(currentUser.email);
        }
        localStorage.setItem('babysteps_posts', JSON.stringify(posts));
        
        // Re-render only current subtab
        if (activeCommunitySubtab === 'feed') {
            renderCommunityFeed();
        } else if (activeCommunitySubtab === 'inzercia') {
            renderClassifiedsOnly();
        }
    }
}

function addPostComment(event, postId) {
    event.preventDefault();
    if (!currentUser) return;
    
    const input = document.getElementById(`comment-input-${postId}`) || document.getElementById(`comment-input-ad-${postId}`);
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;
    
    let posts = JSON.parse(localStorage.getItem('babysteps_posts') || '[]');
    const post = posts.find(p => p.id === postId);
    if (post) {
        if (!post.comments) post.comments = [];
        
        const newComment = {
            authorEmail: currentUser.email,
            authorName: currentUser.name,
            authorRole: currentUser.role,
            content: text,
            timestamp: Date.now()
        };
        
        post.comments.push(newComment);
        localStorage.setItem('babysteps_posts', JSON.stringify(posts));
        
        input.value = '';
        
        if (activeCommunitySubtab === 'feed') {
            renderCommunityFeed();
        } else if (activeCommunitySubtab === 'inzercia') {
            renderClassifiedsOnly();
        }
    }
}

function renderCommunityFeed() {
    const container = document.getElementById('communityFeedContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    let posts = JSON.parse(localStorage.getItem('babysteps_posts') || '[]');
    
    if (posts.length === 0) {
        container.innerHTML = '<div style="font-size: 13px; color: var(--text-muted); text-align: center; padding: 20px;">Na nástenke nie sú žiadne príspevky. Pridajte prvý!</div>';
        return;
    }
    
    posts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        
        const date = new Date(post.timestamp);
        const timeStr = date.toLocaleString('sk-SK', { dateStyle: 'short', timeStyle: 'short' });
        
        const authorEmoji = post.authorRole === 'mama' ? '👩‍🍼' : '👨‍🍼';
        const postTypeLabel = post.type === 'inzercia' ? 'Inzercia 🛒' : 'Status 📝';
        const isLiked = post.likes && post.likes.includes(currentUser.email);
        const likesCount = post.likes ? post.likes.length : 0;
        
        let classifiedHtml = '';
        if (post.type === 'inzercia') {
            classifiedHtml = `
                <div class="post-classified-info">
                    <span class="post-price">💰 ${post.price}</span>
                    <span class="post-location">📍 ${post.location}</span>
                </div>
            `;
        }
        
        let commentsHtml = '';
        if (post.comments && post.comments.length > 0) {
            const items = post.comments.map(c => {
                const cDate = new Date(c.timestamp);
                const cTimeStr = cDate.toLocaleString('sk-SK', { hour: '2-digit', minute: '2-digit' });
                const cEmoji = c.authorRole === 'mama' ? '👩‍🍼' : '👨‍🍼';
                return `
                    <div class="comment-item">
                        <span class="comment-author" onclick="openParentProfileDetail('${c.authorEmail}')">${cEmoji} ${c.authorName}</span>
                        <span>${c.content}</span>
                        <span class="comment-time">${cTimeStr}</span>
                    </div>
                `;
            }).join('');
            commentsHtml = `<div class="comments-list">${items}</div>`;
        }
        
        let contactSellerBtn = '';
        if (post.type === 'inzercia' && post.authorEmail !== currentUser.email) {
            contactSellerBtn = `
                <button class="post-action-btn" style="color: var(--theme-primary); margin-left: auto;" onclick="contactSeller('${post.authorEmail}')">
                    ✉️ Mám záujem
                </button>
            `;
        }
        
        card.innerHTML = `
            <div class="post-header">
                <div class="post-author-info">
                    <span class="post-author-avatar">${authorEmoji}</span>
                    <div>
                        <span class="post-author-name" onclick="openParentProfileDetail('${post.authorEmail}')">${post.authorName}</span>
                        <div class="post-meta">${timeStr}</div>
                    </div>
                </div>
                <div class="post-badges">
                    <span class="post-badge ${post.type}">${postTypeLabel}</span>
                </div>
            </div>
            <div class="post-content">${post.content}</div>
            ${classifiedHtml}
            <div class="post-actions">
                <button class="post-action-btn ${isLiked ? 'liked' : ''}" onclick="toggleLikePost(${post.id})">
                    👍 ${isLiked ? 'Páči sa mi' : 'Páči sa mi to'} (${likesCount})
                </button>
                <button class="post-action-btn" onclick="document.getElementById('comment-input-${post.id}').focus()">
                    💬 Komentovať (${post.comments ? post.comments.length : 0})
                </button>
                ${contactSellerBtn}
            </div>
            <div class="post-comments-section">
                ${commentsHtml}
                <form class="comment-input-form" onsubmit="addPostComment(event, ${post.id})">
                    <input type="text" id="comment-input-${post.id}" class="form-input comment-input" placeholder="Napíšte komentár..." required>
                </form>
            </div>
        `;
        
        container.appendChild(card);
    });
}

function renderClassifiedsOnly() {
    const container = document.getElementById('classifiedsFeedContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    let posts = JSON.parse(localStorage.getItem('babysteps_posts') || '[]');
    let ads = posts.filter(p => p.type === 'inzercia');
    
    const searchInput = document.getElementById('inzerciaSearchInput');
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    if (query) {
        ads = ads.filter(ad => {
            const contentMatch = ad.content.toLowerCase().includes(query);
            const locationMatch = ad.location ? ad.location.toLowerCase().includes(query) : false;
            const authorMatch = ad.authorName.toLowerCase().includes(query);
            return contentMatch || locationMatch || authorMatch;
        });
    }
    
    if (ads.length === 0) {
        container.innerHTML = '<div style="font-size: 13px; color: var(--text-muted); text-align: center; padding: 20px;">V inzercii nie sú žiadne položky zodpovedajúce vyhľadávaniu.</div>';
        return;
    }
    
    ads.forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        
        const date = new Date(post.timestamp);
        const timeStr = date.toLocaleString('sk-SK', { dateStyle: 'short', timeStyle: 'short' });
        const authorEmoji = post.authorRole === 'mama' ? '👨‍🍼' : '👩‍🍼';
        const isLiked = post.likes && post.likes.includes(currentUser.email);
        const likesCount = post.likes ? post.likes.length : 0;
        
        let commentsHtml = '';
        if (post.comments && post.comments.length > 0) {
            const items = post.comments.map(c => {
                const cDate = new Date(c.timestamp);
                const cTimeStr = cDate.toLocaleString('sk-SK', { hour: '2-digit', minute: '2-digit' });
                const cEmoji = c.authorRole === 'mama' ? '👩‍🍼' : '👨‍🍼';
                return `
                    <div class="comment-item">
                        <span class="comment-author" onclick="openParentProfileDetail('${c.authorEmail}')">${cEmoji} ${c.authorName}</span>
                        <span>${c.content}</span>
                        <span class="comment-time">${cTimeStr}</span>
                    </div>
                `;
            }).join('');
            commentsHtml = `<div class="comments-list">${items}</div>`;
        }
        
        let contactSellerBtn = '';
        if (post.authorEmail !== currentUser.email) {
            contactSellerBtn = `
                <button class="post-action-btn" style="color: var(--theme-primary); margin-left: auto;" onclick="contactSeller('${post.authorEmail}')">
                    ✉️ Mám záujem
                </button>
            `;
        }
        
        card.innerHTML = `
            <div class="post-header">
                <div class="post-author-info">
                    <span class="post-author-avatar">${authorEmoji}</span>
                    <div>
                        <span class="post-author-name" onclick="openParentProfileDetail('${post.authorEmail}')">${post.authorName}</span>
                        <div class="post-meta">${timeStr}</div>
                    </div>
                </div>
                <div class="post-badges">
                    <span class="post-badge inzercia">Inzercia 🛒</span>
                </div>
            </div>
            <div class="post-content">${post.content}</div>
            <div class="post-classified-info">
                <span class="post-price">💰 ${post.price}</span>
                <span class="post-location">📍 ${post.location}</span>
            </div>
            <div class="post-actions">
                <button class="post-action-btn ${isLiked ? 'liked' : ''}" onclick="toggleLikePost(${post.id})">
                    👍 ${isLiked ? 'Páči sa mi' : 'Páči sa mi to'} (${likesCount})
                </button>
                <button class="post-action-btn" onclick="document.getElementById('comment-input-ad-${post.id}').focus()">
                    💬 Komentovať (${post.comments ? post.comments.length : 0})
                </button>
                ${contactSellerBtn}
            </div>
            <div class="post-comments-section">
                ${commentsHtml}
                <form class="comment-input-form" onsubmit="addPostComment(event, ${post.id})">
                    <input type="text" id="comment-input-ad-${post.id}" class="form-input comment-input" placeholder="Napíšte komentár..." required>
                </form>
            </div>
        `;
        container.appendChild(card);
    });
}

function contactSeller(sellerEmail) {
    activeChatFriendEmail = sellerEmail;
    switchCommunitySubtab('chats');
    
    let unread = JSON.parse(localStorage.getItem(`babysteps_unread_${currentUser.email}`) || '[]');
    if (unread.includes(sellerEmail)) {
        let updatedUnread = unread.filter(e => e !== sellerEmail);
        localStorage.setItem(`babysteps_unread_${currentUser.email}`, JSON.stringify(updatedUnread));
    }
    
    let friends = JSON.parse(localStorage.getItem(`babysteps_friends_${currentUser.email}`) || '[]');
    if (!friends.includes(sellerEmail)) {
        friends.push(sellerEmail);
        localStorage.setItem(`babysteps_friends_${currentUser.email}`, JSON.stringify(friends));
        
        let sellerFriends = JSON.parse(localStorage.getItem(`babysteps_friends_${sellerEmail}`) || '[]');
        if (!sellerFriends.includes(currentUser.email)) {
            sellerFriends.push(currentUser.email);
            localStorage.setItem(`babysteps_friends_${sellerEmail}`, JSON.stringify(sellerFriends));
        }
    }
    
    navigateToPage('community');
}

function openParentProfileDetail(email) {
    const users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    const parent = users.find(u => u.email === email);
    if (!parent) return;
    
    const friends = JSON.parse(localStorage.getItem(`babysteps_friends_${currentUser.email}`) || '[]');
    const sentRequests = JSON.parse(localStorage.getItem(`babysteps_requests_sent_${currentUser.email}`) || '[]');
    const receivedRequests = JSON.parse(localStorage.getItem(`babysteps_requests_received_${currentUser.email}`) || '[]');
    const parentChildren = JSON.parse(localStorage.getItem(`babysteps_children_${email}`) || '[]');
    
    let childrenHtml = '<p style="color:var(--text-muted); font-size:13px; margin:0;">Tento rodič nemá priradené žiadne deti.</p>';
    if (parentChildren.length > 0) {
        const listItems = parentChildren.map(c => {
            const isBorn = c.isBorn !== undefined ? c.isBorn : (new Date(c.birthdate) <= new Date());
            const stageId = determineStageByAge(c.birthdate, isBorn);
            const stages = ["Tehotenstvo", "Novorodenec", "Dojča", "Batoľa", "Predškolák"];
            const stageName = stages[stageId] || "";
            const genderSymbol = c.gender === 'chlapec' ? '👦' : (c.gender === 'dieva' ? '👧' : '👶');
            return `<li style="margin-bottom: 6px;">${genderSymbol} <strong>${c.name}</strong> (${stageName})</li>`;
        }).join('');
        childrenHtml = `<h5 style="margin: 0 0 8px 0; font-size: 13px; font-weight:700;">Deti:</h5><ul style="margin: 0; padding-left: 20px; font-size: 13px;">${listItems}</ul>`;
    }
    
    const isFriend = friends.includes(email);
    const hasSent = sentRequests.includes(email);
    const hasReceived = receivedRequests.includes(email);
    
    let actionsHtml = '';
    if (email === currentUser.email) {
        actionsHtml = `<button class="btn-secondary" style="margin:0;" onclick="closeParentProfileDetailModal(); openParentProfileModal();">⚙️ Upraviť môj profil</button>`;
    } else if (isFriend) {
        actionsHtml = `
            <button class="btn-secondary" style="margin:0; color:#ff3b30; border-color:#ff3b30;" onclick="removeFriendFromProfile('${email}')">❌ Odobrať z priateľov</button>
            <button class="btn-primary" style="margin:0;" onclick="closeParentProfileDetailModal(); activeChatFriendEmail='${email}'; switchCommunitySubtab('chats');">💬 Napísať správu</button>
        `;
    } else if (hasSent) {
        actionsHtml = `<button class="btn-secondary" disabled style="margin:0; opacity:0.6; cursor:not-allowed;">⌛ Žiadosť odoslaná</button>`;
    } else if (hasReceived) {
        actionsHtml = `
            <button class="btn-secondary" style="margin:0;" onclick="declineFriendRequestFromProfile('${email}')">❌ Odmietnuť</button>
            <button class="btn-primary" style="margin:0;" onclick="acceptFriendRequestFromProfile('${email}')">✅ Prijať žiadosť</button>
        `;
    } else {
        actionsHtml = `<button class="btn-primary" style="margin:0;" onclick="sendFriendRequestFromProfile('${email}')">➕ Pridať do priateľov</button>`;
    }
    
    const emoji = parent.role === 'mama' ? '👩‍🍼' : '👨‍🍼';
    const roleLabel = parent.role === 'mama' ? 'Mama' : 'Otec';
    const cityText = parent.city || 'Neuvedené';
    const phoneText = parent.phone || 'Neuvedené';
    const bioText = parent.bio || 'Tento rodič zatiaľ neuviedol žiadne motto ani informácie o sebe.';
    
    const contentContainer = document.getElementById('parentProfileDetailContent');
    contentContainer.innerHTML = `
        <div class="profile-detail-header">
            <div class="profile-detail-avatar">${emoji}</div>
            <div class="profile-detail-meta">
                <h3 class="profile-detail-name">${parent.name}</h3>
                <span class="profile-detail-role">${roleLabel}</span>
            </div>
        </div>
        <div class="profile-detail-body">
            <div class="profile-info-row">
                <span class="profile-info-label">📍 Mesto:</span>
                <span class="profile-info-value">${cityText}</span>
            </div>
            <div class="profile-info-row">
                <span class="profile-info-label">📞 Kontakt:</span>
                <span class="profile-info-value">${phoneText}</span>
            </div>
            <div class="profile-info-row" style="flex-direction: column; gap: 4px;">
                <span class="profile-info-label">📝 O mne:</span>
                <span class="profile-info-value" style="font-style: italic; background: rgba(0,0,0,0.01); padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border-line);">${bioText}</span>
            </div>
            <div class="profile-detail-children" style="margin-top: 8px;">
                ${childrenHtml}
            </div>
        </div>
        <div class="profile-detail-actions">
            ${actionsHtml}
        </div>
    `;
    
    document.getElementById('parentProfileDetailModal').classList.add('active');
}

function closeParentProfileDetailModal() {
    document.getElementById('parentProfileDetailModal').classList.remove('active');
}

function sendFriendRequestFromProfile(email) {
    sendFriendRequest(email);
    openParentProfileDetail(email);
}

function acceptFriendRequestFromProfile(email) {
    acceptFriendRequest(email);
    closeParentProfileDetailModal();
}

function declineFriendRequestFromProfile(email) {
    declineFriendRequest(email);
    openParentProfileDetail(email);
}

function removeFriendFromProfile(email) {
    if (!confirm(`Naozaj chcete odobrať používateľa ${email} zo svojich priateľov?`)) return;
    
    let friends = JSON.parse(localStorage.getItem(`babysteps_friends_${currentUser.email}`) || '[]');
    friends = friends.filter(e => e !== email);
    localStorage.setItem(`babysteps_friends_${currentUser.email}`, JSON.stringify(friends));
    
    let targetFriends = JSON.parse(localStorage.getItem(`babysteps_friends_${email}`) || '[]');
    targetFriends = targetFriends.filter(e => e !== currentUser.email);
    localStorage.setItem(`babysteps_friends_${email}`, JSON.stringify(targetFriends));
    
    openParentProfileDetail(email);
    renderCommunity();
}

function renderFriendsAndRequests() {
    renderFriendRequests();
    
    const container = document.getElementById('friendsListDisplayContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    const friends = JSON.parse(localStorage.getItem(`babysteps_friends_${currentUser.email}`) || '[]');
    
    if (friends.length === 0) {
        container.innerHTML = '<div style="font-size: 13px; color: var(--text-muted); text-align: center; padding: 20px;">Nemáte priradených žiadnych priateľov.</div>';
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('babysteps_users') || '[]');
    
    friends.forEach(friendEmail => {
        const friend = users.find(u => u.email === friendEmail);
        if (!friend) return;
        
        const friendChildren = JSON.parse(localStorage.getItem(`babysteps_children_${friendEmail}`) || '[]');
        let stageLabel = "";
        if (friendChildren.length > 0) {
            const fc = friendChildren[0];
            const isBorn = fc.isBorn !== undefined ? fc.isBorn : (new Date(fc.birthdate) <= new Date());
            const stageId = determineStageByAge(fc.birthdate, isBorn);
            const stages = ["Tehotenstvo", "Novorodenec", "Dojča", "Batoľa", "Predškolák"];
            stageLabel = stages[stageId] || "";
        }
        
        const card = document.createElement('div');
        card.className = 'request-item';
        card.style.cursor = 'pointer';
        card.onclick = () => openParentProfileDetail(friendEmail);
        
        const emoji = friend.role === 'mama' ? '👩‍🍼' : '👨‍🍼';
        const roleLabel = friend.role === 'mama' ? 'Mama' : 'Otec';
        const stageText = stageLabel ? ` | Fáza: <strong>${stageLabel}</strong>` : '';
        
        card.innerHTML = `
            <div style="font-size:13px; color:var(--text-main);">
                <strong>${emoji} ${friend.name}</strong> (${roleLabel}${stageText})
            </div>
            <div style="display:flex; gap:8px;">
                <button class="btn-secondary" style="margin:0; font-size:12px; padding:6px 12px; border-color:var(--theme-primary); color:var(--theme-primary);" onclick="event.stopPropagation(); activeChatFriendEmail='${friendEmail}'; switchCommunitySubtab('chats');">💬 Chat</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function goToChatsShortcut() {
    activeChatFriendEmail = null;
    switchCommunitySubtab('chats');
    navigateToPage('community');
}

