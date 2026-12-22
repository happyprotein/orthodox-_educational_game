// Ni jote — Slučaj II: Carigrad 379–381. Scenario i podaci.
window.STORY2 = (function () {
const C = {
  KOSMA: { n: 'Kozma', p: 'kosma' },
  GRIGORIJE: { n: 'Grigorije Bogoslov', p: 'grigorije' },
  OLIMPIJADA: { n: 'Olimpijada', p: 'olimpijada' },
  EVAGRIJE: { n: 'Đakon Evagrije', p: 'evagrije' },
  MELETIJE: { n: 'Meletije Antiohijski', p: 'meletije' },
  GNISKI: { n: 'Grigorije Niski', p: 'grigorije_niski' },
  TEODOSIJE: { n: 'Car Teodosije', p: 'teodosije' },
  DEMOFIL: { n: 'Demofil', p: 'demofil' },
  ELEVSIJE: { n: 'Elevsije Kizički', p: 'elevsije' },
  EVNOMIJANAC: { n: 'Evnomijev učenik', p: 'evnomijanac' },
  MAKSIM: { n: 'Maksim', p: 'maksim' },
  IRINA: { n: 'Irina', p: 'irina' },
  PEKAR: { n: 'Pekar Nikon', p: 'pekar' },
  TEODOR: { n: 'Teodor', p: 'teodor' },
  NIL: { n: 'Starac Nil', p: 'starac_nil' },
  JOVAN: { n: 'Jovan Hronograf', p: 'jovan', f: 'r' },
  NEKTARIJE: { n: 'Nektarije', p: 'nektarije' },
  EPISKOP: { n: 'Jedan episkop', p: null },
  EGIPCANIN: { n: 'Egipatski episkop', p: null },
  MORNAR: { n: 'Kormilar', p: null },
  GLAS: { n: 'Glas iz gomile', p: null },
};

const EV = {
  e1: { i: 'kamen', n: 'Kamen sa vaskršnjeg bdjenja', d: 'Kamen koji je vaskršnje noći uletio kroz prozor Anastasije. Kozma ga je sačuvao.' },
  e2: { i: 'apologija', n: 'Evnomijeva „Apologija“', d: 'Evnomije: „Bog je nerođenost (ἀγεννησία). To nije Njegova osobina, nego sama Njegova suština.“' },
  e3: { i: 'kodeks', n: 'Izlazak 33,20–23', d: '„Lica mojega ne možeš vidjeti… Vidjećeš me s leđa, a lice moje neće se vidjeti.“ Tako Bog odgovara Mojsiju.' },
  e4: { i: 'tablica', n: 'Pitanje o mravu', d: 'Od Grigorija, episkopa Nise, brata Vasilijevog: „Znaš li suštinu mrava? Ako ne znaš ni mrava, kako se hvališ da znaš suštinu Boga?“ (Protiv Evnomija; prenosi se i kao Vasilijevo Pismo 16.)' },
  e5: { i: 'tablica', n: 'Ime „Otac“', d: 'Grigorijeva bilješka: „Otac“ nije ime suštine, ni ime dejstva, nego ime odnosa (σχέσις) prema Sinu.' },
  e6: { i: 'kodeks', n: 'Jovan 1,18', d: '„Boga niko nije vidio nikad. Jedinorodni Sin, koji je u naručju Očevu, On Ga objavi.“' },
  e7: { i: 'kljuc', n: 'Ključ Anastasije', d: 'Bronzani ključ od vrata kapele. Otac Grigorije ga je prošle jeseni dao Maksimu, „da dolazi na molitvu kad hoće“.' },
  e8: { i: 'pramen', n: 'Pramen kose i makaze', d: 'Nađeno na podu kuće jednog frulaša: odsječeni uvojci duge filosofske kose i makaze.' },
  e9: { i: 'pismo_egipat', n: 'Pismo sa pečatom lađe', d: 'Maksimovo pismo u Aleksandriju, nikad poslato. Moli da „braća dođu tiho, prije nego Grigorije ojača“.' },
  e10: { i: 'kodeks', n: 'Jovan 15,26', d: '„A kad dođe Utješitelj, kojega ću vam ja poslati od Oca, Duh istine, koji od Oca ishodi…“' },
  e11: { i: 'krstionica', n: 'Krsna formula', d: '„Idite i naučite sve narode krsteći ih u ime Oca i Sina i Svetoga Duha.“ (Matej 28,19)' },
  e12: { i: 'kodeks', n: 'Djela 5,3–4', d: 'Petar Ananiji: „Zašto napuni sotona srce tvoje da slažeš Duhu Svetome?… Nisi slagao ljudima, nego Bogu.“' },
  e13: { i: 'diptih', n: 'Doksologija sa Duhom', d: 'Vasilije je u Kesariji molitvu završavao: „Slava Ocu sa Sinom, sa Duhom Svetim.“ Zbog toga su ga optuživali.' },
  e14: { i: 'edikt', n: 'Carski edikt iz Soluna', d: 'Teodosije, februar 380: svi narodi neka drže vjeru koju je apostol Petar predao Rimljanima. Ko ne drži, neka se zove jeretik.' },
};

const TEO = {
  posle: { n: 'Poslije Nikeje', t: `Nikeja nije okončala spor. Car Konstancije i poslije njega Valent podržavali su one koji su izbjegavali riječ „jednosuštan“. Iz arijanstva su izrasla tri krila.\n\nOmiji su govorili da je Sin „sličan“ Ocu, i ništa više. Omiusijani su govorili da je Sin „sličan po suštini“, i mnoge od njih će Kapadokijci privesti nikejskoj vjeri. Anomiji, učenici Aetija i Evnomija, govorili su otvoreno da je Sin „nesličan“ Ocu.\n\nU Carigradu su četrdeset godina sve crkve držali arijanci.`, s: 'Sokrat Sholastik, Crkvena istorija 2–5' },
  apofatika: { n: 'Bog se po suštini ne zna', t: `Evnomije je tvrdio da zna Božiju suštinu jednako kao Bog. Kapadokijci odgovaraju: Bog je poznat, ali ne po suštini.\n\nGrigorije kaže da je Mojsije, ušavši u oblak, vidio samo „pozadinu“ Božiju, ono što je od Boga okrenuto ka nama. Vasilije piše: „Mi znamo Boga našega po Njegovim dejstvima (ἐνέργειαι), a Njegovoj suštini ne tvrdimo da se približavamo. Dejstva Njegova silaze do nas, a suština Njegova ostaje nepristupna.“\n\nOvo nije neznanje, nego poštovanje. Bog kojega bi um mogao obuhvatiti bio bi manji od uma.`, s: 'Grigorije Bogoslov, Slovo 28; Vasilije Veliki, Pismo 234' },
  odnos: { n: '„Otac“ je ime odnosa', t: `Evnomije kaže: Bog je nerođen, Sin je rođen, dakle su različite suštine.\n\nGrigorije odgovara da „Otac“ nije ime suštine, niti ime dejstva, nego ime odnosa (σχέσις): kako se Otac odnosi prema Sinu. „Nerođen“ nije ni to: ono samo poriče uzrok, i kaže kako Otac postoji (τρόπος ὑπάρξεως, način postojanja), a ne šta je Bog. Isto tako „rođen“ kaže kako postoji Sin, a ne da je druge prirode.\n\nAdam nije rođen, a Set jeste. Ipak su obojica ljudi.`, s: 'Grigorije Bogoslov, Slovo 29,16; 31,11' },
  ipostas: { n: 'Jedna suština, tri ipostasi', t: `Kapadokijci su razdvojili dvije riječi koje su se do tada koristile gotovo kao jedna: οὐσία (suština) i ὑπόστασις (ipostas, lično postojanje).\n\nSuština je ono što je zajedničko: Otac, Sin i Duh su jedan Bog. Ipostas je Onaj koji tu suštinu ima na svoj, neponovljiv način: Otac, Sin, Duh Sveti. A ono po čemu se razlikuju zove se ipostasno svojstvo (ὑποστατικὴ ἰδιότης): Otac je nerođen, Sin je rođen, Duh ishodi. Kao tri svjetla koja se ne dijele, nego daju jednu svjetlost.\n\nTako je ono što je u Nikeji izgledalo kao sukob riječi postalo jasno: ni jedan Bog u tri maske, ni tri boga.`, s: 'Pismo 38 (pod Vasilijevim imenom, vjerovatno Grigorija Niskog); Vasilije Veliki, Pismo 236; Grigorije Bogoslov, Slovo 39,11' },
  osam: { n: 'Osam pomisli', t: `Evagrije, Grigorijev đakon, sabrao je iskustvo pustinjskih otaca u učenje o osam pomisli (λογισμοί): stomakougađanje, blud, srebroljublje, tuga, gnjev, uninije (ἀκηδία), kenodoksija i gordost. Zapisao ga je tek kasnije, kao monah u Egiptu. Ovdje ga naslućuje.\n\nTuga dolazi kad se ne ispuni ono čemu smo se nadali. Uninije je „podnevni demon“: sve postaje besmisleno, a ćelija tijesna. Gordost dolazi posljednja, kad su ostale pobijeđene, i pripisuje pobjedu sebi.\n\nEvagrije savjetuje da se pomisli odgovori stihom iz Pisma, kao što je Gospod odgovarao u pustinji. To je ἀντίρρησις, protivrječenje. Istok je uglavnom zadržao osam pomisli, a Zapad ih je, od Grigorija Velikog, sveo na sedam.`, s: 'Evagrije Pontijski, Praktikos 6–14; Antiritik; Jovan Kasijan, Ustanove 5–12' },
  sjenka: { n: 'Konstantinova sjenka', t: `Od Konstantina car saziva sabore i potvrđuje njihove odluke. Teodosije je otišao dalje: ediktom iz Soluna 380. godine propisao je koju vjeru treba da drže svi narodi carstva.\n\nTo je Crkvi vratilo hramove, ali je otvorilo pitanje koje se neće zatvoriti: da li je istina istinita zato što je car potvrdi? Grigorije je primio crkvu iz careve ruke, ali je od nje odstupio kad je vidio da se episkopi bore za mjesta, a ne za vjeru.\n\nIstina ne zavisi od pobjede. Ni od poraza.`, s: 'Codex Theodosianus 16,1,2; Grigorije Bogoslov, Pjesma o svom životu' },
  postepeno: { n: 'Postepeno otkrivanje', t: `Duhoborci su govorili: Pismo nigdje ne kaže otvoreno da je Duh Bog. Grigorije odgovara da se Bog otkrivao postepeno, kao što se oči navikavaju na svjetlost.\n\nStari zavjet je jasno propovijedao Oca, a Sina tamnije. Novi zavjet je jasno javio Sina, a božanstvo Duha nagovijestio. Sada Duh živi među nama i daje jasnije svjedočanstvo o Sebi. Da je sve rečeno odjednom, slabi bi se slomili pod teretom.\n\nZato ono što nije izgovoreno slovima nije zbog toga nepoznato. Crkva to zna iz Duha kojim živi.`, s: 'Grigorije Bogoslov, Slovo 31,26–27' },
  ishodjenje: { n: 'Rođenje i ishođenje', t: `Duhoborci su postavljali zamku: Duh je ili nerođen, pa imamo dva Oca, ili rođen, pa imamo dva Sina, ili je stvoren.\n\nGrigorije odgovara riječju samoga Gospoda: Duh „od Oca ishodi“ (ἐκπορεύεται, Jovan 15,26). Ishođenje nije rođenje, nego treći način postojanja iz Oca. Ni Sin ni Duh nisu manji zato što imaju Oca za uzrok.\n\nA šta je ishođenje? Grigorije kaže: objasni mi ti nerođenost Oca, pa ću ja tebi objasniti rođenje Sina i ishođenje Duha, pa da obojica poludimo zavirujući u tajne Božije.`, s: 'Grigorije Bogoslov, Slovo 31,7–9' },
  duh_bog: { n: 'Duh obožuje', t: `Kao što je Atanasije branio Sina iz spasenja, tako Kapadokijci brane Duha: krštavamo se u ime Oca i Sina i Svetoga Duha. Ako je Duh stvorenje, onda smo kršteni u ime stvorenja.\n\nGrigorije pita: ako je Duh moga reda, kako me može učiniti bogom? I na drugom mjestu: ako Duh nije Bog, neka najprije sam postane Bog, pa neka onda obožuje mene.\n\nZaključak je jasan: ko obožuje, nije stvorenje.`, s: 'Grigorije Bogoslov, Slovo 31,4; 31,28; 34,12; Vasilije Veliki, O Svetom Duhu 10' },
  doksologija: { n: 'Slava sa Duhom', t: `U Kesariji je Vasilije molitvu završavao: „Slava Ocu sa Sinom, sa Duhom Svetim“, a ne samo „kroz Sina, u Duhu“. Optužili su ga da uvodi novine.\n\nVasilije odgovara da Crkva ne slavi stvorenja. Ako Duha slavimo zajedno sa Ocem i Sinom, onda Ga ispovijedamo kao jednakog po časti. To je isto ono pravilo koje su znali i Oci u Nikeji: kako se Crkva moli, tako vjeruje.`, s: 'Vasilije Veliki, O Svetom Duhu 1; 25–27' },
  milost: { n: 'Pobjednik koji ne baca kamen', t: `Kad je Teodosije predao crkve pravoslavnima, arijanci su protjerani iz grada i molili su se pod zidinama. Mnogi pravoslavni su to smatrali pravednom osvetom za godine progona.\n\nGrigoriju su zamjerali što nikoga nije kaznio. On je Saboru odgovorio da mu je kao osveta bilo dovoljno to što je mogao da se osveti. Hristovu borbu, govorio je, treba voditi onako kako se borio Hristos, mirni i krotki.\n\nKo je bio progonjen, iskušava se dvaput: prvo u stradanju, a onda u pobjedi.`, s: 'Grigorije Bogoslov, Slovo 42,13 i 42,23', g: true },
  simvol: { n: 'Simvol iz 381.', t: `Drugi vaseljenski sabor dopunio je Nikejski simvol članom o Duhu Svetom: „I u Duha Svetoga, Gospoda, Životvornoga, Koji od Oca ishodi, Koji se sa Ocem i Sinom zajedno poštuje i slavi, Koji je govorio kroz proroke.“\n\nΚαὶ εἰς τὸ Πνεῦμα τὸ Ἅγιον, τὸ Κύριον, τὸ ζωοποιόν, τὸ ἐκ τοῦ Πατρὸς ἐκπορευόμενον, τὸ σὺν Πατρὶ καὶ Υἱῷ συμπροσκυνούμενον καὶ συνδοξαζόμενον, τὸ λαλῆσαν διὰ τῶν Προφητῶν.\n\nRiječ „Bog“ nije izgovorena, da bi se ostavila vrata otvorena kolebljivima. Ali sve što se kaže o Duhu govori se samo o Bogu: On je Gospod, On daje život, Njega slavimo sa Ocem i Sinom. Grigorije je želio da se kaže otvoreno. Crkva je to rekla tiše, ali nepogrešivo.`, s: 'Simvol vjere Prvog i Drugog vaseljenskog sabora', g: true },
  jona: { n: 'Bacite me u more', t: `Kad su egipatski episkopi osporili da Grigorije može biti episkop Carigrada, on nije branio svoje mjesto. Rekao je Saboru da će biti kao prorok Jona: iako nije kriv za buru, daje sebe za spasenje lađe.\n\nOprostio se od Carigrada i vratio u Nazijanz, gdje je pisao pjesme i molio se. Neko vrijeme je još vodio nazijansku crkvu, a onda se povukao na porodično imanje u Arijanzu. Tamo je umro oko 390. godine. Crkva ga zove Bogoslovom, jednim od samo trojice kojima je dala to ime.`, s: 'Grigorije Bogoslov, Slovo 42; Pjesma o svom životu' },
};

const MIN = { posle: 'teo/arijanstvo.webp', apofatika: 'teo/apofatika.webp', odnos: 'teo/otac.webp', ipostas: 'teo/tri_svjetla.webp', osam: 'teo/pomisli.webp', sjenka: 'bg/palata.jpg', postepeno: 'bg/cg_sunce.jpg', ishodjenje: 'teo/duh.webp', duh_bog: 'teo/krstenje.webp', doksologija: 'teo/doksologija.webp', milost: 'bg/pred_zidinama.jpg', simvol: 'ui/splash2.jpg', jona: 'bg/cg_oprostaj.jpg' };

const S = {};

S.uvod = [
  { mus: 'uvod' },
  { bg: 'biblioteka', ch: null },
  { cap: 'Velika Lavra, Sveta Gora' },
  { s: 'JOVAN', pos: 'c', t: 'Opet ti, putniče. Dobro je. Lampa još gori, a priča nije završena.' },
  { s: 'JOVAN', t: 'U Nikeji su Oci rekli da je Sin jednosuštan Ocu. Mislili su da je spor gotov. Nije bio.' },
  { bg: 'carigrad' },
  { s: 'JOVAN', pos: 'l', t: 'Konstantin je umro, a njegov sin Konstancije volio je episkope koji su izbjegavali riječ „jednosuštan“. Atanasije je opet i opet išao u izgnanstvo.' },
  { s: 'JOVAN', t: 'Arijanstvo se razgranalo. Jedni su govorili da je Sin „sličan“ Ocu. Drugi, Aetije i njegov učenik Evnomije, da je „nesličan“. Oni su bili najsmjeliji: tvrdili su da Boga znaju do kraja.' },
  { teo: 'posle' },
  { s: 'JOVAN', pos: 'r', sym: 'vrana', t: 'U Carigradu, novoj prijestonici, četrdeset godina sve su crkve bile arijanske. Car Valent progonio je pravoslavne sve do svoje smrti kod Adrijanopolja 378. godine.' },
  { s: 'JOVAN', t: 'A onda je stiglo novo pitanje. Ako je Sin Bog, šta je sa Duhom Svetim? Mnogi koji su primili Nikeju nisu htjeli da Duha zovu Bogom. Zvali su ih duhoborci.' },
  { s: 'JOVAN', pos: 'c', sym: 'golub', t: 'Tri prijatelja iz Kapadokije, Vasilije Veliki, njegov brat Grigorije Niski i njihov drug Grigorije iz Nazijanza, uzeli su na sebe ovu borbu. Vasilije je umro na početku 379. godine.' },
  { s: 'JOVAN', t: 'Iste godine mala pravoslavna zajednica Carigrada pozvala je Grigorija da im bude pastir. Bio je bolešljiv, stidljiv i nije volio gradove. Ipak je došao.' },
  { s: 'JOVAN', t: 'Ovo nisu akta, putniče. Ovo su zapisi jednog čteca iz njegove male crkve. Zvao se Kozma.' },
  { mus: 'auto' },
  { go: 'prolog' },
];

S.prolog = [
  { bg: 'kareja', ch: null },
  { cap: 'Kareja, Sveta Gora, jesen 1340.' },
  { s: 'TEODOR', t: 'Oče, opet sam ga slušao. Kalabrijca. Ovaj put nisam se rugao. Samo sam slušao.' },
  { s: 'NIL', t: 'I šta je rekao?' },
  { s: 'TEODOR', t: 'Da Boga možemo poznati samo posredno, iz stvorenog, i po onome što On nije. Da je i svjetlost na Tavoru stvorena. Da isihasti, kad kažu da vide Božiju svjetlost, misle da su vidjeli Boga.' },
  { s: 'TEODOR', t: 'A ja sam se zbunio, oče. Jer to da se Bog ne zna… to i Oci govore. Zar ne?' },
  { s: 'NIL', t: 'Govore.' },
  { s: 'TEODOR', t: 'Pa onda je on u pravu?' },
  { bg: 'kelija' },
  { n: 'Starac skida sa police drugi svezak, tanji od prvoga.' },
  { s: 'NIL', t: 'Ovdje nema akata. Ovo su zapisi jednog čteca iz Carigrada, iz vremena svetog Grigorija Bogoslova. Čitaj ih.' },
  { s: 'NIL', t: 'Grigorije se borio s čovjekom koji je tvrdio da Boga zna potpuno. Tvoj Kalabrijac tvrdi da nas do samoga Boga ništa ne dovodi, samo do Njegovih stvorenih tragova. Vidjećeš da je istina negdje gdje nijedan od njih ne gleda.' },
  { s: 'TEODOR', t: 'Gdje, oče?' },
  { s: 'NIL', t: 'Jedna stranica dnevno, Teodore.' },
  { go: 'dolazak' },
];

S.dolazak = [
  { bg: 'carigrad', ch: null },
  { card: ['Slučaj II', 'Duh koji neće da bude imenovan'] },
  { cap: 'Carigrad, proljeće 379.' },
  { n: 'Grad cara Konstantina. Hipodrom, palata, porfirni stub na Forumu. I ni jedna crkva u kojoj se Sin zove jednosuštnim Ocu.' },
  { bg: 'anastasija' },
  { n: 'Osim jedne sobe. U kući Grigorijevih rođaka, glavna dvorana pretvorena je u kapelu. Grigorije ju je nazvao Anastasija, Vaskrsenje.' },
  { s: 'KOSMA', t: '(Dvije godine sam čtec u crkvi koja nema crkvu. Sad imamo sobu. I episkopa koji kašlje.)' },
  { s: 'GRIGORIJE', t: 'Kozma. Tvoja tablica je opet puna. Šta si zapisao danas?' },
  { s: 'KOSMA', t: 'Šta su govorili na pijaci, oče. Pekar me pitao je li Sin rođen iz postojećeg ili iz nepostojećeg. Ja sam samo htio hljeb.' },
  { s: 'GRIGORIJE', t: 'Ovaj grad o Bogu priča više nego što se Bogu moli. To je njegova bolest.' },
  { s: 'GRIGORIJE', t: 'O Bogu ne treba bogosloviti svako, ni uvijek, ni pred svakim. Prvo se očisti, pa onda govori. Zapiši i to.' },
  { s: 'OLIMPIJADA', t: 'Oče, donijela sam hljebove za krštenike. I ulje. Za Vaskrs će ih biti više od dvadeset.' },
  { s: 'GRIGORIJE', t: 'Olimpijada je, Kozma, najbogatija djevojka u Carigradu, a nosi hljeb kao sluškinja. Gledaj je i uči.' },
  { s: 'OLIMPIJADA', t: 'Ne slušaj ga, Kozma. On uvijek hvali druge da ne bi morao da jede.' },
  { s: 'EVAGRIJE', t: '(ulazi) Oče, arijanci su opet bili ispred vrata. Kažu da će na Vaskrs doći da vide „kako se klanjaju trojici bogova“.' },
  { s: 'GRIGORIJE', t: 'Neka dođu. Vrata su otvorena svakome ko hoće da se moli.' },
  { s: 'EVAGRIJE', t: 'Ne dolaze da se mole, oče.' },
  { go: 'vaskrs' },
];

S.vaskrs = [
  { bg: 'krstionica', ch: null, mus: 'tisina' },
  { cap: 'Vaskršnja noć' },
  { n: 'Svijeće oko krstionice. Krštenici u bijelim haljinama. Grigorije čita molitvu nad vodom.' },
  { s: 'GRIGORIJE', t: 'Hristos vaskrse iz mrtvih. Danas je dan Vaskrsenja, braćo. Prosvijetlimo se.' },
  { n: 'Jedan po jedan, krštenici silaze u vodu. „Krštava se sluga Božiji u ime Oca, amin. I Sina, amin. I Svetoga Duha, amin.“' },
  { give: 'e11' },
  { n: 'Tada se napolju čuju koraci. Mnogo koraka. Baklje kroz prozor.' },
  { bg: 'cg_kamenovanje' },
  { s: 'GLAS', t: 'Tritejisti! Mnogobošci! Izlazite!' },
  { n: 'Kamenje udara u zid. Jedan kamen proleti kroz prozor i padne kraj krstionice. Krštenici se zbijaju oko oltara.' },
  { s: 'KOSMA', t: '(Sakrij djecu. Svijeće. Ne daj da se svijeće ugase.)' },
  { n: 'Grigorije ne prekida molitvu. Glas mu drhti, ali ne staje.' },
  { bg: 'anastasija_kamenje' },
  { n: 'Do zore su otišli. Niko nije poginuo. Na podu je ostalo kamenje, a na vratima trag sjekire.' },
  { give: 'e1' },
  { s: 'KOSMA', t: 'Oče, prepoznao sam dvojicu. Mogu da odem do eparha. Neka ih kazni.' },
  { choice: [
    { t: '„Moraju da plate za ovo.“', do: [
      { set: 'gnjev' },
      { s: 'KOSMA', t: 'Napali su krštenike, oče! Djecu! Moraju da plate.' },
      { s: 'GRIGORIJE', t: 'Moraju, sine. Ali ne nama.' },
      { trez: -1 } ] },
    { t: 'Ćuti i pokupi kamenje', do: [
      { n: 'Skupljaš kamenje u korpu. Ruke ti se tresu.' },
      { s: 'GRIGORIJE', t: 'Dobro je, Kozma. Ćutanje nekad govori više od propovijedi.' } ] },
  ] },
  { s: 'GRIGORIJE', t: 'Ne idi eparhu. Nećemo vraćati kamenje. Ako hoćemo da im pokažemo koji je Bog istinit, pokazaćemo im to krotošću, ne sudom.' },
  { s: 'KOSMA', t: '(A ja sam ipak sačuvao jedan kamen. Ne znam zašto.)' },
  { mus: 'auto' },
  { go: 'poziv' },
];

S.poziv = [
  { bg: 'anastasija', ch: null },
  { cap: 'Carigrad, zima 379/380.' },
  { n: 'Mjeseci prolaze. Anastasija je sve punija. Grigorije propovijeda o Trojici, a ljudi dolaze i iz drugih krajeva grada.' },
  { s: 'EVAGRIJE', t: 'Oče, ovo je pribijeno na naša vrata.' },
  { n: 'Evagrije razvija svitak.' },
  { s: 'EVAGRIJE', t: '„Učenik Evnomijev poziva onoga iz Nazijanza na raspravu na Forumu. Neka dokaže ako može da Sin nije nesličan Ocu. Ili neka prizna da ne zna šta obožava.“' },
  { s: 'GRIGORIJE', t: '(kašlje) Forum. Gomila, vika i pekari koji raspravljaju o rođenju. Ne mogu, Evagrije. Jedva stojim.' },
  { s: 'EVAGRIJE', t: 'Ako ne dođemo, reći će da se bojimo.' },
  { s: 'GRIGORIJE', t: 'Onda će ići Kozma.' },
  { s: 'KOSMA', t: 'Ja? Oče, ja sam čtec. Ja čitam ono što su drugi napisali.' },
  { s: 'GRIGORIJE', t: 'Zato i ideš ti. Ti ćeš govoriti tuđim riječima, Pismom i Ocima, a ne svojima. Evnomijanci najviše vole da se nadmeću pameću. Ti nemoj.' },
  { s: 'GRIGORIJE', t: 'Imaš vremena do proljeća. Obiđi grad. Saslušaj sve, i one koji su s nama i one koji nisu. Pa se vrati.' },
  { note: 'Obiđi mjesta u gradu i sakupi dokaze. Sve što nađeš ide u Kodeks. Kad sve obiđeš, rasprava na Forumu počinje.' },
  { hub: 'HUB' },
];

S.HUB = {
  title: 'Carigrad, prije rasprave',
  intro: 'Carigrad je pun episkopa, pekara i glasina. Kuda ćeš prvo?',
  places: [
    { id: 'anastasija', n: 'Anastasija, kod oca Grigorija', bg: 'anastasija' },
    { id: 'pekara', n: 'Pijaca kod pekare', bg: 'pekara' },
    { id: 'forum', n: 'Forum Konstantinov', bg: 'forum' },
    { id: 'arijanska_crkva', n: 'Velika crkva, kod Demofila', bg: 'arijanska_crkva' },
    { id: 'olimpijada', n: 'Olimpijadina kuća', bg: 'olimpijadina_kuca' },
    { id: 'luka', n: 'Luka', bg: 'luka_carigrad' },
  ],
  exit: { n: 'Na Forum', go: 'noc1', need: 6, lock: 'Grigorije: „Saslušaj sve, pa se vrati.“' },
};

S.anastasija = [
  { bg: 'anastasija', ch: null },
  { n: 'Grigorije sjedi kraj prozora, umotan u ćebe, i piše.' },
  { s: 'KOSMA', t: 'Oče, šta da kažem kad mi kaže: Bog je nerođen, Sin je rođen, dakle nisu iste suštine?' },
  { s: 'GRIGORIJE', t: 'Pitaj ga šta znači riječ „Otac“. Je li to ime suštine?' },
  { s: 'KOSMA', t: 'Pa… valjda jeste?' },
  { s: 'GRIGORIJE', t: 'Nije. Ni ime dejstva. „Otac“ je ime odnosa, σχέσις. Kaže kako se Otac odnosi prema Sinu, a ne šta je Bog.' },
  { s: 'GRIGORIJE', t: 'Adam nije rođen, a Set jeste. Je li zato Set druge prirode od Adama? Rođenost i nerođenost govore o načinu postojanja, a ne o suštini.' },
  { give: 'e5' },
  { s: 'GRIGORIJE', t: 'I ponesi ovo. Izlazak, trideset i treća glava. Mojsije moli da vidi Boga. Pročitaj šta mu Bog odgovara.' },
  { give: 'e3' },
  { s: 'GRIGORIJE', t: 'I nemoj da se trudiš da ga nadmudriš. Ako dobiješ samo raspravu, nisi dobio ništa.' },
  { s: 'KOSMA', t: '(To mi je rekao i kad sam nadmudrio Evagrija oko Aristotela. Mislim da ni tada nije govorio o Aristotelu.)' },
  { hub: 1 },
];

S.pekara = [
  { bg: 'pekara', ch: null },
  { s: 'PEKAR', t: 'Kozma! Čteče! Dođi, rješavaj spor. Mušterija kaže da je Otac veći, a Sin manji. Je li tako?' },
  { s: 'KOSMA', t: 'Nikone, ja sam došao po dva hljeba.' },
  { s: 'PEKAR', t: 'Hljeb ćeš dobiti. Ali prvo mi reci: ako je Sin rođen, onda je postojalo vrijeme kad Ga nije bilo, je l’ tako?' },
  { s: 'PEKAR', t: 'Ja ne znam, ja sam pekar. Ali ovdje se svi svađaju. Mjenjač novca ti uz kusur održi predavanje o Nerođenom. Kupalište, isto.' },
  { choice: [
    { t: '„A tvoj hljeb? Je li bilo vrijeme kad nije bio pečen?“', do: [
      { s: 'PEKAR', t: 'Pa jeste. Prije nego sam ga stavio u peć.' },
      { s: 'KOSMA', t: 'Eto vidiš, Nikone. Tvoj hljeb je od tebe stvoren. Sin nije stvoren, nego rođen. To je druga stvar.' },
      { s: 'PEKAR', t: 'Hm. A ja sam mislio da je hljeb najveća tajna na svijetu.' } ] },
    { t: '„O tome ne treba svako i uvijek, Nikone.“', do: [
      { s: 'KOSMA', t: 'Otac Grigorije kaže: o Bogu ne treba bogosloviti svako, ni uvijek, ni pred svakim.' },
      { s: 'PEKAR', t: 'Pa ko onda? Samo episkopi? A Hristos je bio sin drvodjelje.' },
      { s: 'KOSMA', t: '(…On ima pravo, i ne znam šta da mu kažem.)' } ] },
  ] },
  { s: 'PEKAR', t: 'Čuj, ovdje dolazi onaj Evnomijev učenik. Kupuje hljeb i odmah pita: znaš li ti šta je Bog? Pa kaže: ja znam. Znam Ga kao što On zna samoga sebe.' },
  { s: 'KOSMA', t: 'Tako je rekao? Kao što On zna samoga sebe?' },
  { s: 'PEKAR', t: 'Tako. A ja ne znam ni šta je kvasac, a pečem trideset godina. Evo ti dva hljeba. I jedan za onog bolesnog episkopa vašeg. Neka jede.' },
  { set: 'hint' },
  { hub: 1 },
];

S.forum = [
  { bg: 'forum', ch: null },
  { n: 'Na Forumu, ispod porfirnog stuba, mladić u zelenom ogrtaču govori gomili. U ruci mu je svitak.' },
  { s: 'EVNOMIJANAC', t: 'Bog je prost. U Njemu nema dijelova. Zato ono što Bog jeste može se reći jednom riječju: nerođen. Nerođenost je Njegova suština.' },
  { s: 'EVNOMIJANAC', t: 'A Sin? Sin je rođen. Rođeni nije nerođeni. To ne kažem ja, to kaže logika. Ko je protiv logike, protiv je Boga koji je logiku dao.' },
  { s: 'GLAS', t: 'A šta kaže Nazijanzin?' },
  { s: 'EVNOMIJANAC', t: 'Nazijanzin kaže da se Bog ne može znati. Pa šta onda obožava? Samarjani su se klanjali onome što ne znaju. Mi se klanjamo onome što znamo.' },
  { n: 'Primjećuje te.' },
  { s: 'EVNOMIJANAC', t: 'Ah, čtec iz Anastasije. Uzmi, čitaj. Ovo je Evnomijeva „Apologija“. Pa mi reci na proljeće šta je u njoj pogrešno.' },
  { give: 'e2' },
  { s: 'KOSMA', t: '(Jasan je. Hladan i jasan. Kao staklo.)' },
  { hub: 1 },
];

S.arijanska_crkva = [
  { bg: 'arijanska_crkva', ch: null },
  { n: 'Velika crkva. Zlato, mermer, srebrne kandila. I prazni redovi, osim nekoliko staraca.' },
  { s: 'DEMOFIL', t: 'Ti si iz one sobe kod Grigorija. Uđi, ne boj se. Ovdje se ne baca kamenje.' },
  { s: 'KOSMA', t: '(Ali kod nas se baca.)' },
  { s: 'DEMOFIL', t: 'Znam šta misliš. Za Vaskrs su neki moji ljudi pretjerali. Žao mi je. Ali razumij ih. Vaš Grigorije uči da postoje trojica jednakih, a mi smo naučili da je Bog jedan.' },
  { s: 'DEMOFIL', t: 'Ja nisam Evnomije, mladiću. Ja ne kažem da je Sin nesličan. Sličan je Ocu. Po Pismu. Zašto vam to nije dosta?' },
  { choice: [
    { t: '„Sličan znači drugi.“', do: [
      { s: 'KOSMA', t: 'Zato što je i čovjek sličan Bogu, preosvećeni, po obrazu. Ako je Sin samo sličan, onda je drugi, a ne Bog.' },
      { s: 'DEMOFIL', t: 'To ste naučili od Atanasija. Lijepo zvuči. Ali ja ne volim riječi koje nema u Pismu.' } ] },
    { t: '„Zašto ste ostali bez vjernih?“', do: [
      { s: 'KOSMA', t: 'Ako je vaša vjera tako jasna, preosvećeni, zašto je crkva prazna, a naša soba puna?' },
      { s: 'DEMOFIL', t: '(smiješi se umorno) Zato što je vaš Grigorije pjesnik, a ja sam samo episkop. I zato što se vjetar okreće. Novi car je sa Zapada, a Zapad drži Nikeju.' },
      { s: 'DEMOFIL', t: 'Ali vjera se ne mjeri brojem ljudi u crkvi, mladiću. To zapamti, jer će ti trebati kad vi budete pobijedili.' } ] },
  ] },
  { s: 'DEMOFIL', t: 'A Evnomiju reci od mene: „Boga niko nije vidio nikad.“ Tako piše kod Jovana. Ni on, ni vi, ni ja. Zato ja ne pravim definicije.' },
  { give: 'e6' },
  { s: 'KOSMA', t: '(Mislio sam da ću ovdje naći neprijatelja. Našao sam umornog starca.)' },
  { hub: 1 },
];

S.olimpijada = [
  { bg: 'olimpijadina_kuca', ch: null },
  { n: 'U dvorištu Olimpijadine kuće korpe sa hljebom čekaju siromahe. Ona sama raspoređuje.' },
  { s: 'OLIMPIJADA', t: 'Kozma! Otac Grigorije mi je rekao da ideš na Forum. Čekaj, imam nešto za tebe.' },
  { n: 'Donosi presavijen list.' },
  { s: 'OLIMPIJADA', t: 'Prepisala sam iz pisma Grigorija, episkopa Nise, Vasilijevog mlađeg brata. Vasilije je započeo borbu s Evnomijem, a on je sada nastavlja.' },
  { s: 'OLIMPIJADA', t: 'On pita: znaš li ti suštinu mrava? Kako diše, kako vidi, kako zna put do mravinjaka? Ne znaš. A hvališ se da znaš suštinu Boga?' },
  { give: 'e4' },
  { s: 'KOSMA', t: 'Zašto ti ovo radiš, Olimpijada? Mogla bi da živiš kao druge plemkinje.' },
  { s: 'OLIMPIJADA', t: 'Druge plemkinje imaju ogledala. Ja imam ove korpe. Mislim da sam bolje prošla.' },
  { hub: 1 },
];

S.luka = [
  { bg: 'luka_carigrad', ch: null },
  { n: 'Velike žitne lađe iz Aleksandrije istovaraju se na kejevima. Mornari, vreće, galebovi.' },
  { n: 'Kraj jedne lađe stoji čovjek duge, kovrdžave, riđe kose, u bijelom filosofskom ogrtaču, sa štapom.' },
  { s: 'MAKSIM', t: 'Mladi brate! Ti si iz Anastasije, je li? Ja sam Maksim, filosof iz Aleksandrije. Kinik po ogrtaču, a hrišćanin po srcu.' },
  { s: 'MAKSIM', t: 'Došao sam da služim velikom Grigoriju. Čuo sam da je bolestan i da mu treba pomoć. Pastir ne može sam.' },
  { s: 'KOSMA', t: 'Otac Grigorije voli da ima ljude oko sebe. Dođi na molitvu.' },
  { s: 'MAKSIM', t: 'Hoću. Svake večeri, ako mi dozvoli. A mornari su moji zemljaci, nose mi pisma iz Egipta.' },
  { n: 'Jedan kormilar ga tapše po ramenu i nešto mu dobacuje na koptskom. Maksim se nasmije.' },
  { s: 'KOSMA', t: '(Simpatičan je. Previše simpatičan? Ne. Grijeh je tako misliti o bratu.)' },
  { set: 'maksim' },
  { hub: 1 },
];

S.noc1 = [
  { bg: 'kosmina_soba', ch: null, mus: 'tisina' },
  { n: 'Noć prije rasprave. Kozma ne može da spava. U sobi iznad kapele samo kandilo pred ikonom.' },
  { s: 'EVAGRIJE', t: '(na vratima) I ja sam budan. Ne ulazi u razgovor sa svakom mišlju, Kozma. To je ono što demoni hoće.' },
  { s: 'EVAGRIJE', t: 'Pomisao dođe kao prilog, kao slika. Presijeci je odmah, jednim stihom iz Pisma, kao što je Gospod odgovorio u pustinji. Tako rade monasi u Egiptu. Ako počneš da se s njom raspravljaš svojim riječima, već si izgubio pola bitke.' },
  { s: 'EVAGRIJE', t: 'Večeras će ti doći tuga. Ona je pametna. Govoriće istinu, samo dovoljno tužno da te slomi.' },
  { teo: 'osam' },
  { mini: 'pomisli:tuga' },
  { mus: 'auto' },
  { go: 'r1_uvod' },
];

S.r1_uvod = [
  { bg: 'forum', ch: null },
  { card: ['Rasprava I', 'Ko zna Boga?'] },
  { n: 'Proljeće. Forum je pun. Neki su došli zbog vjere, neki zbog predstave, a neki samo zato što je sunčano.' },
  { s: 'EVNOMIJANAC', t: 'Gdje je Nazijanzin? Poslao je dječaka. Dobro. Logika važi i za dječake.' },
  { s: 'EVAGRIJE', t: '(tiho) Ne odgovaraj na podsmijeh. Slušaj šta tvrdi, i nađi gdje sebi protivrječi.' },
  { pov: 'show' },
  { note: 'Gomila je sudija. Pečati gore desno pokazuju koliko te još sluša. Pogrešan dokaz će te koštati jedan pečat.' },
  { testimony: 'r1' },
];

S.T = {};
S.T.r1 = {
  title: 'Svjedočenje: „Znam Boga“',
  who: 'EVNOMIJANAC',
  st: [
    '„Bog je jedan i prost. U Njemu nema dijelova ni sastava.“',
    '„Zato je ono što Bog jeste jedna stvar: nerođenost. To je sama Njegova suština.“',
    '„Tu suštinu ja znam. Znam Boga kao što On zna samoga sebe.“',
    '„Sin je rođen. Rođeni nije nerođeni. Dakle, Sin je druge suštine, nesličan Ocu.“',
    '„Ko kaže da se Bog ne može znati, taj ne zna šta obožava.“',
  ],
  press: {
    0: [
      { s: 'KOSMA', t: 'Prost, bez dijelova. U tome se slažemo.' },
      { s: 'EVNOMIJANAC', t: 'Naravno da se slažemo. Ja polazim od onoga što svi priznaju. Zato sam uvijek u pravu.' },
    ],
    1: [
      { s: 'KOSMA', t: 'Nerođenost je suština? A ne način na koji Otac postoji?' },
      { s: 'EVNOMIJANAC', t: 'Kad bi bila samo osobina, Bog bi bio složen od suštine i osobina. A Bog je prost. Vidiš? Logika.' },
      { s: 'KOSMA', t: '(Čekaj. Ako je „nerođen“ samo riječ o tome kako Otac postoji… šta mi je otac Grigorije rekao o imenu „Otac“?)' },
    ],
    2: [
      { s: 'KOSMA', t: 'Znaš Boga kao što On zna sebe? Potpuno?' },
      { s: 'EVNOMIJANAC', t: 'Potpuno. Bog o svojoj suštini ne zna ništa više od mene. Zašto bi? Suština je jedna riječ, a ja je znam.' },
      { s: 'GLAS', t: 'Bogohulstvo!' },
      { s: 'EVNOMIJANAC', t: 'Ne, prijatelju. Logika.' },
      { s: 'KOSMA', t: '(Je li ikad iko od svetih vidio Boga licem u lice? Šta je Bog rekao Mojsiju?)' },
    ],
    '2b': [
      { s: 'EVNOMIJANAC', t: 'Mojsije je bio prorok starog zakona. Mi znamo više od njega. Razum je napredovao.' },
      { s: 'KOSMA', t: '(Razum. Dobro. Koliko daleko dopire njegov razum? Do mrava, recimo?)' },
    ],
    3: [
      { s: 'KOSMA', t: 'Rođen, dakle druge suštine?' },
      { s: 'EVNOMIJANAC', t: 'Ako je biti nerođen suština Boga, onda onaj ko je rođen nema tu suštinu. Jednostavno je.' },
      { s: 'KOSMA', t: '(Jednostavno je samo ako je „nerođen“ ime suštine. Nije li to ime odnosa?)' },
    ],
    '3b': [
      { s: 'EVNOMIJANAC', t: 'Pa ako „Otac“ nije suština, onda je u Bogu nešto pored suštine. Bog je složen. Pobijedio sam.' },
      { s: 'KOSMA', t: '(Ne. Odnos nije dio. Otac je cio Bog, i Sin je cio Bog. Samo im je odnos različit.)' },
    ],
    4: [
      { s: 'KOSMA', t: 'Mi se klanjamo onome što ne znamo?' },
      { s: 'EVNOMIJANAC', t: 'Sam Gospod je rekao Samarjanki: vi se klanjate onome što ne znate, a mi onome što znamo. Ko ne zna Božiju suštinu, Samarjanin je.' },
      { s: 'KOSMA', t: '(Ali kako ga znamo? Kroz definiciju, ili kroz Sina?)' },
    ],
  },
  layers: [
    { at: 2, ev: 'e3', rep: [2, '„Mojsije je vidio samo pozadinu. Ali mi danas znamo više od Mojsija.“', '2b'], teo: 'apofatika', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'Mojsije je bio prijatelj Božiji. Govorio je s Njim kao čovjek s čovjekom. I zamolio je da vidi Njegovu slavu.' },
      { s: 'KOSMA', t: 'A Bog mu je rekao: lica mojega ne možeš vidjeti. Vidjećeš me s leđa. I Mojsije je ušao u oblak i vidio samo ono što je od Boga okrenuto prema nama.' },
      { s: 'KOSMA', t: 'Ti znaš Boga bolje od Mojsija?' },
      { fx: 'shake', who: 'EVNOMIJANAC' },
      { n: 'Žamor u gomili.' },
      { s: 'EVNOMIJANAC', t: 'Mojsije je bio prorok starog zakona. Mi znamo više. Razum je napredovao.' },
    ] },
    { at: 2, ev: 'e4', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'Onda mi reci, pošto ti razum dopire do suštine Božije. Kakva je suština mrava?' },
      { s: 'EVNOMIJANAC', t: 'Mrava? Šta mi tu…' },
      { s: 'KOSMA', t: 'Kako diše? Kako zna put do mravinjaka? Kakva je suština tvoje duše, kojom misliš? Ne znaš ni mrava, ni sebe. A znaš suštinu Onoga koji je stvorio i mrava i tebe?' },
      { fx: 'shake', who: 'EVNOMIJANAC' },
      { s: 'GLAS', t: 'Hah! Mrav ga pobijedio!' },
      { s: 'EVAGRIJE', t: '(tiho) To je pitanje episkopa Nise. Dobro je. Sad ga ne puštaj.' },
      { pov: 1 },
    ] },
    { at: 3, ev: 'e5', rep: [3, '„Ako ‘Otac’ nije ime suštine, onda je u Bogu nešto pored suštine. Onda je Bog složen.“', '3b'], teo: 'odnos', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'Ti kažeš: nerođenost je suština Božija. Ali „nerođen“ kaže samo da nema uzroka, a ne šta Bog jeste. A „Otac“ nije ime suštine. To je ime odnosa prema Sinu.' },
      { s: 'KOSMA', t: 'Adam nije rođen, a Set jeste. Je li Set zato druge prirode od Adama? Je li manje čovjek?' },
      { fx: 'shake', who: 'EVNOMIJANAC' },
      { s: 'EVNOMIJANAC', t: 'Adam i Set su ljudi. A ljudi nisu Bog.' },
      { s: 'KOSMA', t: 'Upravo. Ako je i kod ljudi rođenje samo način na koji postojiš, a ne druga priroda, zašto bi kod Boga bilo drugačije?' },
      { s: 'EVNOMIJANAC', t: '(dugo ćuti) … Onda je u Bogu nešto pored suštine. Onda je Bog složen.' },
    ] },
  ],
  bonus: { at: 4, ev: 'e6', then: [
    { fx: 'stani' },
    { s: 'KOSMA', t: '„Boga niko nije vidio nikad. Jedinorodni Sin, koji je u naručju Očevu, On Ga objavi.“' },
    { s: 'KOSMA', t: 'Mi se klanjamo onome što znamo, da. Ali Ga ne znamo iz definicije, nego iz Sina. Ko vidi Sina, vidi Oca. Ne „nerođenost“, nego Oca.' },
    { s: 'EVNOMIJANAC', t: 'Lijepo. Ali to je pobožnost, a ne dokaz.' },
    { s: 'GLAS', t: 'Pusti ga, neka govori!' }, { pov: 1 },
  ] },
  special: {
    e2: [{ s: 'EVNOMIJANAC', t: 'Citiraš mi moju knjigu? Hvala. Tamo sve piše tačno.' }, { n: 'Smijeh kod porfirnog stuba.' }],
    'e2@1': [{ s: 'EVNOMIJANAC', t: 'Da, to piše u Apologiji. Drago mi je što si čitao. Ali gdje je protivrječnost?' }, { s: 'KOSMA', t: '(Njegove riječi neće srušiti njega samog. Treba mi nešto što imenuje odnos.)' }],
  },
  wrong: [
    [{ s: 'GLAS', t: 'Kakve to veze ima? Govori jasno, čteče!' }],
    [{ s: 'EVNOMIJANAC', t: 'Lijepo, ali ne vidim kako to pobija ono što sam rekao.' }, { n: 'Gomila mrmlja.' }],
    [{ s: 'EVAGRIJE', t: '(tiho) Ne to, Kozma. Pročitaj još jednom šta tvrdi.' }],
  ],
  done: 'r1_finale',
};

S.r1_finale = [
  { bg: 'forum', ch: null },
  { s: 'EVNOMIJANAC', t: 'Dobro, čteče. Ne znam suštinu mrava. Ali to ne dokazuje da je Sin jednak Ocu.' },
  { s: 'KOSMA', t: 'Ne dokazuje. Samo dokazuje da ti ne znaš Boga kako si rekao. A ako ne znaš suštinu, ne možeš ni da kažeš da je Sin druge suštine.' },
  { s: 'KOSMA', t: 'Mi ne kažemo da Boga ne znamo nikako. Znamo Ga po onome što čini, po Njegovoj ljubavi, po Sinu koji je postao čovjek. Ali Ga ne zatvaramo u jednu riječ.' },
  { n: 'Evnomijanac skuplja svitke. Pogleda te, i prvi put se ne smije.' },
  { s: 'EVNOMIJANAC', t: 'Dođi jednom da pričamo bez gomile. Ne da me ubijediš. Samo da pričamo.' },
  { bg: 'anastasija' },
  { s: 'GRIGORIJE', t: 'Čuo sam. Evagrije mi je sve ispričao. Mrav, je li?' },
  { s: 'KOSMA', t: 'Mrav episkopa Nise, oče.' },
  { s: 'GRIGORIJE', t: 'Vasilije bi se smijao svome bratu. Ovih dana propovijedam baš o tome. Zapisuju moja slova o bogoslovlju, pet njih. Prvo kaže da o Bogu ne govori svako. Drugo da se Bog po suštini ne zna.' },
  { s: 'GRIGORIJE', t: 'Ali jedno mi reci: kako ti je bilo kad je ućutao?' },
  { choice: [
    { t: '„Dobro. Zaslužio je.“', do: [
      { s: 'GRIGORIJE', t: 'Onda si pobijedio čovjeka, a nisi ga dobio. Pazi, Kozma. Ta radost je slatka i otrovna.' },
      { trez: -1 } ] },
    { t: '„Žao mi ga je bilo.“', do: [
      { s: 'GRIGORIJE', t: 'To je bio Duh Sveti u tebi. Čuvaj tu žalost. Ona je pametnija od svih argumenata.' },
      { set: 'zalost' } ] },
  ] },
  { teo: 'ipostas' },
  { go: 'atos1' },
];

S.atos1 = [
  { bg: 'kelija', ch: null },
  { cap: 'Sveta Gora, 1340.' },
  { s: 'TEODOR', t: 'Oče! Ovo je… Bog se po suštini ne zna. To kaže i Grigorije. Isto kao Varlaam!' },
  { s: 'NIL', t: 'Čitaj dalje rečenicu iz Vasilijevog pisma.' },
  { s: 'TEODOR', t: '„Znamo Boga našega po Njegovim dejstvima, a Njegovoj suštini ne tvrdimo da se približavamo. Dejstva Njegova silaze do nas…“' },
  { s: 'TEODOR', t: '…Dejstva silaze do nas. Ali Varlaam kaže da je sve što do nas silazi stvoreno.' },
  { s: 'NIL', t: 'A Vasilije?' },
  { s: 'TEODOR', t: '(dugo ćuti) Vasilije kaže da po dejstvima znamo Boga. Ne nešto stvoreno, nego Boga.' },
  { s: 'NIL', t: 'Stranica dnevno, Teodore. Nemoj trčati pred Ocima.' },
  { go: 'maksim_noc' },
];

S.maksim_noc = [
  { bg: 'kosmina_soba', ch: null, mus: 'tisina' },
  { cap: 'Carigrad, ljeto 380.' },
  { n: 'Grigorije je opet bolestan. Leži u kući rođaka. Kozma spava u sobici iznad kapele.' },
  { n: 'Usred noći budi ga šapat odozdo. Mnogo glasova. Strani naglasak. Zveckanje metala.' },
  { s: 'KOSMA', t: '(Ko je u crkvi u ovo doba? Vrata su zaključana.)' },
  { bg: 'anastasija' },
  { n: 'Silaziš. U kapeli gori svijeća. Nekoliko episkopa u egipatskim odeždama stoji oko jednog čovjeka koji kleči kraj oltara. Neko mu makazama siječe dugu kovrdžavu kosu.' },
  { s: 'KOSMA', t: 'Maksime?!' },
  { s: 'EGIPCANIN', t: 'Brzo! Čitaj molitvu, brate, brzo!' },
  { n: 'Kozma zvoni zvonom. Za nekoliko minuta u kapeli su sveštenici, susjedi i Olimpijadine sluge sa bakljama.' },
  { s: 'GLAS', t: 'Kakva je ovo noćna hirotonija? Napolje!' },
  { n: 'Egipćani bježe, vukući Maksima polu-ošišanog za sobom. U zoru, kapela je prazna. Na podu su uvojci kose.' },
  { s: 'EVAGRIJE', t: '(dolazi trčeći) Kozma! Šta se desilo?' },
  { s: 'KOSMA', t: 'Pokušali su da hirotonišu Maksima za episkopa Carigrada. U našoj crkvi. Dok otac Grigorije leži bolestan.' },
  { s: 'EVAGRIJE', t: 'Ko ih je pustio unutra? Moramo znati prije nego što Grigorije ustane. On će htjeti da sve oprosti, a mi moramo znati istinu.' },
  { mus: 'auto' },
  { note: 'Istraži šta se desilo prije nego što Maksim ode caru. Obiđi sva mjesta.' },
  { hub: 'HUB2' },
];

S.HUB2 = {
  title: 'Istraga: noćna hirotonija',
  intro: 'Grad još spava. Gdje ćeš prvo?',
  places: [
    { id: 'm_anastasija', n: 'Anastasija, vrata kapele', bg: 'anastasija' },
    { id: 'm_frulas', n: 'Kuća frulaša', bg: 'kuca_frulasa' },
    { id: 'm_luka', n: 'Luka, žitne lađe', bg: 'luka_carigrad' },
    { id: 'm_olimpijada', n: 'Olimpijadina kuća', bg: 'olimpijadina_kuca' },
  ],
  exit: { n: 'Suoči se s Maksimom', go: 'maksim_uvod', need: 4, lock: 'Evagrije: „Još ne znamo dovoljno.“' },
};

S.m_anastasija = [
  { bg: 'anastasija', ch: null },
  { n: 'Vrata kapele su netaknuta. Nema traga obijanja.' },
  { s: 'EVAGRIJE', t: 'Neko je imao ključ. Ključ imaju samo otac Grigorije, ja i… Kozma, gdje je treći ključ?' },
  { s: 'KOSMA', t: 'U bravi. Iznutra.' },
  { n: 'Vadiš bronzani ključ. Na kožnom remenu je urezan znak: grčko slovo M.' },
  { give: 'e7' },
  { s: 'EVAGRIJE', t: 'M. Otac Grigorije je prošle jeseni dao ključ Maksimu, „da dolazi na molitvu kad hoće“. Bio je toliko srećan što filosof postaje hrišćanin. Čak ga je i pohvalio u propovijedi.' },
  { s: 'KOSMA', t: '(Pohvalio ga je pred svima. A sad…)' },
  { hub: 1 },
];

S.m_frulas = [
  { bg: 'kuca_frulasa', ch: null },
  { n: 'Siromašna kuća jednog frulaša, nedaleko od kapele. Frule na zidu. Prevrnuta zdjela.' },
  { s: 'KOSMA', t: '(Komšije kažu da su Egipćani dovde dotrčali u zoru. I tu završili hirotoniju.)' },
  { n: 'Na podu: uvojci duge riđe kose. Makaze.' },
  { give: 'e8' },
  { s: 'KOSMA', t: '(Episkopa Carigrada hirotonisali su u kući frulaša, među zdjelama, poluošišanog. Ni oltara, ni naroda, ni sveštenstva grada.)' },
  { s: 'KOSMA', t: '(Hirotonija se ne vrši u tajnosti, kao krađa. Vrši se pred Crkvom, jer je Crkva prima.)' },
  { hub: 1 },
];

S.m_luka = [
  { bg: 'luka_carigrad', ch: null },
  { s: 'MORNAR', t: 'Opet ti, mladiću? Ako tražiš filosofa, otišao je jutros. Na brod za Solun. Kaže, ide caru.' },
  { s: 'KOSMA', t: 'Caru? Zašto?' },
  { s: 'MORNAR', t: 'Da ga car potvrdi, valjda. Ja ne znam crkvene poslove. Ja znam samo da sam mu nosio pisma u Aleksandriju cijelu zimu. A ovo jedno nije stiglo da pošalje.' },
  { n: 'Kormilar ti pruža presavijeno pismo sa crvenim pečatom u obliku lađe.' },
  { s: 'MORNAR', t: 'Uzmi ga. Meni ne treba. A meni se nije svidjelo kako ste ih noćas jurili po ulici. Ni kako su oni jurili tamo.' },
  { give: 'e9' },
  { s: 'KOSMA', t: '(„Neka braća dođu tiho, prije nego Grigorije ojača.“ Prije nego ojača.)' },
  { hub: 1 },
];

S.m_olimpijada = [
  { bg: 'olimpijadina_kuca', ch: null },
  { s: 'OLIMPIJADA', t: 'Moje sluge su ih istjerale, Kozma. Nije bilo lijepo. Jedan egipatski starac je pao na stepenicama.' },
  { s: 'OLIMPIJADA', t: 'Ali to nije ono što me muči. Muči me otac Grigorije. On je volio Maksima. Hranio ga je za svojim stolom.' },
  { s: 'KOSMA', t: 'Šta da mu kažemo?' },
  { s: 'OLIMPIJADA', t: 'Istinu. Ali ne da bismo osudili Maksima, nego da bi Crkva znala šta je bilo. Ako je hirotonija bila u tajnosti, onda nije bila Crkvina.' },
  { s: 'OLIMPIJADA', t: 'I Kozma… ne raduj se. Otac Grigorije će patiti više zbog svoje lakovjernosti nego zbog Maksimove izdaje.' },
  { set: 'olimp' },
  { hub: 1 },
];

S.maksim_uvod = [
  { bg: 'anastasija', ch: null },
  { n: 'Maksim nije otišao. Brod za Solun kasni zbog vjetra. Pred večernje, ulazi u Anastasiju, ponosno, sa svježe podšišanom kosom.' },
  { s: 'MAKSIM', t: 'Brate Kozma. Vidim da me gledaš kao lopova. Hoćeš da čuješ kako je bilo? Reći ću ti.' },
  { s: 'GRIGORIJE', t: '(ulazi polako, oslonjen na Evagrija) I ja hoću da čujem, Maksime.' },
  { testimony: 'mt' },
];

S.T.mt = {
  title: 'Svjedočenje: „Bio sam pozvan“',
  who: 'MAKSIM',
  st: [
    '„Nisam provalio. Vrata su bila otvorena.“',
    '„Episkopi iz Aleksandrije došli su sami, po volji papa Petra. Ja ih nisam zvao.“',
    '„Hirotonija je bila zakonita, u crkvi, pred oltarom.“',
    '„Grigorije je bolestan i umoran. Ja sam samo htio da Crkvi dam pastira.“',
  ],
  press: {
    0: [
      { s: 'KOSMA', t: 'Otvorena? U ponoć?' },
      { s: 'MAKSIM', t: 'Crkva Božija treba uvijek da bude otvorena, brate. Zar to ne propovijeda i Grigorije?' },
    ],
    '0b': [
      { s: 'MAKSIM', t: 'Dao mi ga je Grigorije, svojom rukom. Ne mogu biti lopov u kući u koju sam pozvan.' },
      { s: 'GRIGORIJE', t: '(tiho) Dao sam. Da dolaziš na molitvu.' },
    ],
    1: [
      { s: 'KOSMA', t: 'Došli su sami, iz Egipta, baš kad je otac Grigorije pao u postelju?' },
      { s: 'MAKSIM', t: 'Bog upravlja vremenom, ne ja. Petar Aleksandrijski je otac Crkve. Ja sam samo poslušao.' },
    ],
    2: [
      { s: 'KOSMA', t: 'Zakonita? Pred oltarom?' },
      { s: 'MAKSIM', t: 'Pred oltarom Anastasije. Gdje bi drugo? Vidio si i sam.' },
      { s: 'KOSMA', t: '(Vidio sam početak. Ali gdje je bio kraj?)' },
    ],
    3: [
      { s: 'KOSMA', t: 'Htio si da daš pastira Crkvi. Sebe.' },
      { s: 'MAKSIM', t: 'Ako sam sposoban, zašto ne? Grigorije je veliki pjesnik. Ali Carigradu treba neko ko zna da se bori.' },
      { s: 'GRIGORIJE', t: '(ćuti)' },
    ],
  },
  layers: [
    { at: 0, ev: 'e7', rep: [0, '„Dobro, imao sam ključ. Ali ključ mi je dao sam Grigorije.“', '0b'], then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'Vrata nisu bila otvorena. Bila su otključana. Ovim ključem, na kome je tvoje slovo. Našli smo ga u bravi, iznutra.' },
      { fx: 'shake', who: 'MAKSIM' },
      { s: 'MAKSIM', t: 'Dobro, imao sam ključ. Ali dao mi ga je sam Grigorije. Pozvan sam.' },
    ] },
    { at: 1, ev: 'e9', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'Nisi ih zvao? Ovo je tvoje pismo, Maksime, koje nisi stigao da pošalješ. „Neka braća dođu tiho, prije nego Grigorije ojača.“' },
      { s: 'KOSMA', t: 'Pisao si cijele zime. Kormilar je nosio tvoja pisma u Aleksandriju.' },
      { fx: 'shake', who: 'MAKSIM' },
      { s: 'MAKSIM', t: '… Pisao sam papi Petru o stanju Crkve. To je moja dužnost.' },
      { s: 'EVAGRIJE', t: '„Prije nego ojača“ nije stanje Crkve. To je stanje Grigorijeve bolesti.' },
    ] },
    { at: 2, ev: 'e8', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'Hirotonija je počela pred oltarom. Ali nije se tamo završila. Narod vas je istjerao u zoru, i završili ste je u kući jednog frulaša, među zdjelama.' },
      { s: 'KOSMA', t: 'Tamo smo našli tvoju kosu, i makaze. Bez naroda, bez sveštenstva ovoga grada. Episkop koga Crkva nije vidjela.' },
      { fx: 'shake', who: 'MAKSIM' },
      { n: 'Maksim prvi put ne nalazi riječi. Dotakne podšišanu kosu.' },
    ] },
  ],
  special: {
    e1: [{ s: 'MAKSIM', t: 'Kamen? Ja nisam bacao kamenje, brate. Ja sam filosof.' }],
  },
  wrong: [
    [{ s: 'GRIGORIJE', t: 'Kozma, ne optužuj naslijepo. Ako hoćeš istinu, traži je pažljivo.' }],
    [{ s: 'MAKSIM', t: 'Šta to dokazuje? Ništa. Vidiš, oče, kako me progone.' }],
  ],
  done: 'maksim_finale',
};

S.maksim_finale = [
  { bg: 'anastasija', ch: null },
  { s: 'MAKSIM', t: 'Idem caru. On će odlučiti ko je episkop Carigrada.' },
  { s: 'GRIGORIJE', t: 'Idi, Maksime. Ali znaj ovo: nisi mi ništa ukrao. Mjesto nije bilo moje. Ukrao si samo jedno prijateljstvo, a to mi je žao više nego tebi.' },
  { n: 'Maksim izlazi. Vrata se tiho zatvaraju.' },
  { s: 'GRIGORIJE', t: '(sjeda teško) Pohvalio sam ga pred cijelom crkvom, Kozma. Rekao sam da je filosof koji je pronašao Hrista. Bio sam slijep od radosti što me neko voli.' },
  { s: 'GRIGORIJE', t: 'Zapiši to. Neka se zna da je i Grigorije bio lakovjeran. Možda će to nekome biti korisnije od mojih slova o Trojici.' },
  { s: 'KOSMA', t: '(Zapisujem. Ruka mi drhti.)' },
  { n: 'Car Teodosije, u Solunu, odbio je da primi Maksima. Egipatski episkopi su se vratili kući. Petar Aleksandrijski je kasnije poricao da je išta znao.' },
  { go: 'evnomije2' },
];

S.evnomije2 = [
  { bg: 'forum', ch: null },
  { cap: 'Carigrad, jesen 380.' },
  { n: 'Sumrak na Forumu. Trgovci skupljaju tende. Kraj porfirnog stuba sjedi mladić u zelenom ogrtaču, sam, bez svitaka.' },
  { s: 'EVNOMIJANAC', t: 'Čtec od mrava. Došao si. Mislio sam da nećeš.' },
  { s: 'KOSMA', t: 'Rekao si: da pričamo bez gomile. Evo, nema gomile.' },
  { if: 'zalost', then: [
    { s: 'EVNOMIJANAC', t: 'Evagrije mi je rekao da ti je bilo žao kad sam ućutao. Niko mi to nikad nije rekao. Obično se raduju.' },
  ], else: [
    { s: 'EVNOMIJANAC', t: 'Tvoji su se tada smijali. Ti si izgledao zadovoljno. Ne zamjeram ti. I ja bih bio.' },
  ] },
  { s: 'EVNOMIJANAC', t: 'Hoćeš da ti kažem zašto volim Evnomija? Ne zbog logike. Zbog straha.' },
  { s: 'KOSMA', t: 'Straha?' },
  { s: 'EVNOMIJANAC', t: 'Bojim se Boga kojeg ne mogu da definišem. Ako Ga ne mogu zatvoriti u riječ, kako znam da me neće prevariti? Kako znam da je to On, a ne moja mašta?' },
  { s: 'EVNOMIJANAC', t: 'Kod vas je Bog tama i oblak. Kod nas je jasan kao račun. Račun me ne voli, ali me bar ne plaši.' },
  { choice: [
    { t: '„Bog se ne zna definicijom, nego licem.“', do: [
      { s: 'KOSMA', t: 'Ni tvoju majku ne znaš definicijom. Ne znaš njenu suštinu. Pa ipak je znaš bolje od ikoga, jer te voli.' },
      { s: 'KOSMA', t: 'Mi ne znamo šta je Bog. Ali znamo Ko je. Pokazao nam je lice, u Sinu. To nije oblak. To je čovjek koji je plakao nad Lazarem.' },
      { s: 'EVNOMIJANAC', t: '(dugo ćuti) …Lice. To se ne može dokazati.' },
      { s: 'KOSMA', t: 'Ne može. Može se samo sresti.' },
      { set: 'lice' } ] },
    { t: '„Strah je pomisao. Presijeci je.“', do: [
      { s: 'KOSMA', t: 'Đakon Evagrije kaže da je strah pomisao. Ne treba se s njom raspravljati, nego je presjeći stihom iz Pisma.' },
      { s: 'EVNOMIJANAC', t: 'Lako je reći. Ti imaš oca Grigorija. Ja imam samo svoje silogizme.' },
      { s: 'KOSMA', t: '(Ovo nije bio dobar odgovor. Bio je tačan, ali nije bio za njega.)' } ] },
  ] },
  { s: 'EVNOMIJANAC', t: 'Neću preći k vama, čteče. Ne sutra, a možda ni nikad. Ali kad sljedeći put budem govorio na Forumu… sjetiću se mrava.' },
  { s: 'KOSMA', t: 'Kako se zoveš? Nikad mi nisi rekao.' },
  { s: 'EVNOMIJANAC', t: 'Teofil. Smiješno, zar ne? „Onaj koji voli Boga.“ Hajde, idi. Pada mrak.' },
  { go: 'car' },
];

S.car = [
  { bg: 'palata', ch: null },
  { cap: 'Carigrad, 24. novembar 380.' },
  { n: 'Car Teodosije ulazi u Carigrad. U Solunu je teško obolio, krstio se, i ozdravio. Već u februaru izdao je edikt o vjeri.' },
  { give: 'e14' },
  { s: 'TEODOSIJE', t: 'Demofile. Ispovijedaš li vjeru Nikeje, onu koju drže Damas u Rimu i Petar u Aleksandriji?' },
  { s: 'DEMOFIL', t: 'Ne, gospodaru. Ispovijedam vjeru koju sam ispovijedao četrdeset godina.' },
  { s: 'TEODOSIJE', t: 'Onda napusti crkve ovoga grada. Ne tražim tvoju krv. Tražim crkve.' },
  { s: 'DEMOFIL', t: 'Pisano je: kad vas gone u jednom gradu, bježite u drugi. Ja ću služiti pod zidinama.' },
  { n: 'Demofil izlazi uspravno. Car se okreće Grigoriju.' },
  { s: 'TEODOSIJE', t: 'Oče Grigorije. Bog ti predaje ovu crkvu mojim rukama.' },
  { s: 'KOSMA', t: '(Mojim rukama. Bog… mojim rukama. Ovo mi nešto smeta, a ne znam šta.)' },
  { choice: [
    { t: 'Zapitaj se: da li istina zavisi od cara?', do: [
      { s: 'KOSMA', t: '(Kad je car bio arijanac, bili smo progonjeni. Sad je car pravoslavan, pa smo mi u carskim crkvama. Da li bi vjera bila manje istinita da je car ostao arijanac?)' },
      { s: 'EVAGRIJE', t: '(tiho) Dobro pitanje. Ne govori ga naglas. Ne danas.' },
      { teo: 'sjenka' } ] },
    { t: 'Raduj se pobjedi', do: [
      { s: 'KOSMA', t: '(Konačno! Četrdeset godina u sobama, a sad katedrala!)' },
    ] },
  ] },
  { go: 'ulazak' },
];

S.ulazak = [
  { bg: 'cg_sunce', ch: null },
  { n: 'Jutro je mračno. Teški oblaci leže nad gradom kao da je zima. Vojnici duž ulica, arijanci po krovovima. Gledaju ćutke.' },
  { n: 'Grigorije ide pored cara, mali i blijed, u običnoj odeždi. Kozma nosi Jevanđelje iza njih.' },
  { s: 'GLAS', t: 'Vidi! Čak i nebo se mršti na njega!' },
  { n: 'Tada, baš kad su stigli do vrata crkve, oblaci se razmaknu. Jedan zrak sunca padne na povorku.', sym: 'zrak' },
  { s: 'GLAS', t: '…Grigorija za episkopa! Grigorija!' },
  { s: 'GRIGORIJE', t: '(tiho, Kozmi) Ne vjeruj suncu ni oblacima, Kozma. Ni gomili. Ona je juče bacala kamenje.' },
  { go: 'zidine' },
];

S.zidine = [
  { bg: 'pred_zidinama', ch: null },
  { n: 'Nekoliko dana kasnije. Pod zidinama grada, arijanci služe na otvorenom, pred drvenim krstom.' },
  { s: 'KOSMA', t: '(Došao sam samo da vidim. Ne znam zašto.)' },
  { n: 'Kraj jednog zavežljaja sjedi djevojka sa pletenicama. Oči su joj crvene od plača.' },
  { s: 'IRINA', t: 'Došao si da gledaš? Ti si iz one sobe. Grigorijev pisar.' },
  { s: 'IRINA', t: 'Moj otac je sveštenik. Bio. Dvadeset godina je služio u Svetim apostolima. Juče su ga izbacili s jednim zavežljajem. Danas spavamo ovdje.' },
  { s: 'IRINA', t: 'Je li vam sad lakše? Je li vam Bog sad zadovoljan?' },
  { s: 'KOSMA', t: '(Kamen. Još ga nosim u torbi. Kamen sa Vaskrsa.)' },
  { choice: [
    { t: '„Vi ste nas kamenovali na Vaskrs.“', do: [
      { set: 'kamen' },
      { s: 'KOSMA', t: 'Na Vaskrs su tvoji kamenovali krštenike. Ovaj kamen je pao kraj krstionice. Djeca su plakala.' },
      { s: 'IRINA', t: 'Nije moj otac bacao. Ni ja. Ali eto, sad je red na vas.' },
      { n: 'Okreće se od tebe.' },
      { trez: -1 } ] },
    { t: 'Spusti kamen na zemlju', do: [
      { set: 'milost' },
      { n: 'Vadiš kamen iz torbe i ostavljaš ga na zemlji, pored njenog zavežljaja.' },
      { s: 'IRINA', t: 'Šta je to?' },
      { s: 'KOSMA', t: 'Kamen koji je na Vaskrs uletio u našu crkvu. Čuvao sam ga. Mislio sam da ću ga nekome vratiti.' },
      { s: 'KOSMA', t: 'Neću. Otac Grigorije kaže da je dovoljna osveta to što možeš da se osvetiš. Imate li hljeba?' },
      { s: 'IRINA', t: '(dugo ćuti) …Nemamo od juče.' },
      { s: 'KOSMA', t: 'Pekar Nikon peče i za one koji se s njim ne slažu. Doći ću sutra.' },
      { teo: 'milost' } ] },
  ] },
  { s: 'IRINA', t: 'Idi, pisaru. Zapiši kako izgleda kad pobijedite.' },
  { go: 'noc2' },
];

S.noc2 = [
  { bg: 'kosmina_soba', ch: null, mus: 'tisina' },
  { n: 'Noć. Carigrad je pravoslavan. Kozma je čtec katedrale.' },
  { s: 'EVAGRIJE', t: 'Večeras dolazi najlukavija, Kozma. Gordost. Ona dolazi kad su ostale pobijeđene, i pripisuje pobjedu tebi.' },
  { mini: 'pomisli:gordost' },
  { mus: 'auto' },
  { go: 'atos2' },
];

S.atos2 = [
  { bg: 'kelija', ch: null },
  { s: 'TEODOR', t: 'Oče, kad je Kozma ostavio kamen… Ja to ne bih uradio. Ja bih ga bacio.' },
  { s: 'NIL', t: 'Znam.' },
  { s: 'TEODOR', t: 'I mislim… da sam Varlaamu bacao kamenje. Riječima. Mislio sam da branim isihaste.' },
  { s: 'NIL', t: 'Branio si sebe, Teodore. Istina se ne brani kamenjem. Ona se ne brani ni pobjedom.' },
  { s: 'NIL', t: 'Sad čitaj o Saboru. Tu će se boriti za Duha Svetoga. Pažljivo.' },
  { go: 'sabor' },
];

S.sabor = [
  { bg: 'sabor381', ch: null },
  { card: ['Drugi vaseljenski sabor', 'Carigrad, maj 381.'] },
  { n: 'Oko sto pedeset episkopa sa Istoka. Predsjedava Meletije Antiohijski, starac koji je triput išao u izgnanstvo.' },
  { s: 'MELETIJE', t: 'Braćo. Vjera Nikeje je naša vjera. Ali danas moramo reći i ono što se u Nikeji nije reklo: ko je Duh Sveti.' },
  { s: 'MELETIJE', t: 'Pozvali smo i braću koja Duha ne zovu Bogom. Elevsije iz Kizika je sa njima. Neka govore.' },
  { s: 'GNISKI', t: '(Kozmi, tiho) Ti si onaj čtec od mrava? Taj mrav je moj. Olimpijada ti ga je pozajmila. A jednom ću pisati i o vašim pekarima. Kad pitaš za hljeb, kažu ti da je Otac veći. Ovaj grad je bogoslovska pijaca.' },
  { s: 'KOSMA', t: 'Pekar Nikon je moj prijatelj, preosvećeni.' },
  { s: 'GNISKI', t: 'Onda pozdravi Nikona. Takvi ljudi su bolji od nas, jer im je stalo.' },
  { s: 'GNISKI', t: 'I uzmi ovo. Bratova diptih-tablica iz Kesarije. Na njoj je doksologija zbog koje su ga napadali. Možda ti zatreba.' },
  { give: 'e13' },
  { go: 'meletije_smrt' },
];

S.meletije_smrt = [
  { bg: 'meletije_odaja', ch: null, mus: 'tisina' },
  { n: 'Ali već u prvim danima Sabora, Meletije je pao u postelju.' },
  { s: 'MELETIJE', t: 'Grigorije… ti preuzmi Sabor. Ti znaš o Duhu više od svih nas.' },
  { s: 'GRIGORIJE', t: 'Oče, ja nisam za ovo. Ja sam za pustinju i pjesme.' },
  { s: 'MELETIJE', t: 'Zato i jesi za ovo.' },
  { n: 'Meletije Antiohijski upokojio se nekoliko dana kasnije. Nadgrobno slovo izgovorio je Grigorije Niski. Ožalio ga je cio grad.' },
  { s: 'KOSMA', t: '(Ko će sad držati episkope zajedno?)' },
  { mus: 'auto' },
  { go: 'priprema' },
];

S.priprema = [
  { bg: 'kosmina_soba', ch: null },
  { n: 'Noć prije rasprave sa duhoborcima. Grigorije šalje Kozmi svoje bilješke, a Evagrije dolazi da ih zajedno pročitaju.' },
  { s: 'EVAGRIJE', t: 'Elevsije će reći: Duh je ili rođen ili nerođen. To je njegova zamka. Gledaj šta je Gospod rekao o Duhu na Tajnoj večeri.' },
  { give: 'e10' },
  { s: 'EVAGRIJE', t: 'I reći će: Pismo nigdje ne zove Duha Bogom. Tu ti treba apostol Petar i Ananija.' },
  { s: 'EVAGRIJE', t: 'A otac Grigorije je o tome propovijedao prošle godine: Bog se otkrivao postepeno, kao što se oči navikavaju na svjetlost.' },
  { teo: 'postepeno' },
  { give: 'e12' },
  { s: 'KOSMA', t: 'Evagrije, ti bi to bolje uradio od mene.' },
  { s: 'EVAGRIJE', t: 'Možda. Ali ja volim da pobjeđujem. Zato ne treba ja da idem.' },
  { go: 'r2_uvod' },
];

S.r2_uvod = [
  { bg: 'sabor381', ch: null },
  { card: ['Rasprava II', 'Ko je Duh Sveti?'] },
  { s: 'GRIGORIJE', t: 'Braćo, ja sam slab, i glas mi je slab. Moj čtec Kozma nosi moje bilješke. Pustite ga da pita umjesto mene.' },
  { s: 'ELEVSIJE', t: 'Čtec? Dobro. Neka pita. Ja sam podvižnik trideset godina, i nemam čega da se stidim.' },
  { s: 'EVAGRIJE', t: '(tiho) Elevsije nije Evnomije, Kozma. On je pošten. On se boji da ne doda Pismu. Ne ponižavaj ga. Pokaži mu Pismo.' },
  { pov: 'show' },
  { testimony: 'r2' },
];

S.T.r2 = {
  title: 'Svjedočenje: „O Duhu“',
  who: 'ELEVSIJE',
  st: [
    '„Ispovijedamo Oca i Sina. Duha poštujemo, ali Ga ne zovemo Bogom.“',
    '„Pismo nigdje ne kaže: Duh je Bog. Ja ne dodajem Pismu.“',
    '„Duh je ili nerođen ili rođen. Ako je nerođen, imamo dva Oca. Ako je rođen, imamo dva Sina.“',
    '„Zato je Duh stvorenje, najviši od služiteljskih duhova.“',
    '„Klanjamo se Ocu kroz Sina, u Duhu. Ne Duhu.“',
  ],
  press: {
    0: [
      { s: 'KOSMA', t: 'Poštujete, ali ne zovete Bogom. Zašto?' },
      { s: 'ELEVSIJE', t: 'Zato što ne znam da je Bog. A što ne znam, ne govorim. To je smirenje, mladiću.' },
    ],
    1: [
      { s: 'KOSMA', t: 'Pismo ne kaže otvoreno?' },
      { s: 'ELEVSIJE', t: 'Pokaži mi stih: „Duh je Bog.“ Nema ga. Za Sina ima: „i Bog bješe Riječ“. Za Duha nema.' },
      { s: 'GRIGORIJE', t: '(tiho, sa svog mjesta) Kozma. Sjeti se šta sam propovijedao. Stari zavjet je jasno javio Oca, a Sina tamno. Novi je javio Sina, a Duha nagovijestio. Bog nas je navikavao na svjetlost postepeno.' },
      { teo: 'postepeno' },
      { s: 'KOSMA', t: '(Dobro. Ali on traži stih. Ima li stiha u kome se ono što se kaže Duhu kaže Bogu?)' },
    ],
    2: [
      { s: 'KOSMA', t: 'Ili nerođen ili rođen?' },
      { s: 'ELEVSIJE', t: 'Postoje samo ta dva načina. Treći ne znam. Ili je drugi Otac, ili drugi Sin, ili je stvorenje. Biraj.' },
      { s: 'KOSMA', t: '(Samo dva? Šta je Gospod rekao o Duhu na Tajnoj večeri?)' },
    ],
    '2b': [
      { s: 'ELEVSIJE', t: 'Pa šta je ishođenje? Objasni mi ga!' },
      { s: 'GRIGORIJE', t: '(ustaje, polako) Objasni ti meni, Elevsije, nerođenost Oca, pa ću ja tebi objasniti rođenje Sina i ishođenje Duha. Pa da obojica poludimo zavirujući u tajne Božije.' },
      { n: 'Tišina. Pa tihi smijeh u klupama, i Elevsije se prvi put nasmiješi.' },
    ],
    3: [
      { s: 'KOSMA', t: 'Stvorenje? Kao anđeli?' },
      { s: 'ELEVSIJE', t: 'Najviši od svih. Služitelj Sinov, kao što su anđeli služitelji. Šta je u tome nepošteno?' },
      { s: 'KOSMA', t: '(Ali u čije ime smo kršteni? U ime služitelja?)' },
    ],
    4: [
      { s: 'KOSMA', t: 'Ne klanjate se Duhu?' },
      { s: 'ELEVSIJE', t: 'Klanjam se u Duhu. Ne Duhu. Tako su govorili stari, i tako ja govorim. Novine ne volim.' },
      { s: 'KOSMA', t: '(A kako je Vasilije završavao molitvu? Kako se Crkva moli?)' },
    ],
  },
  layers: [
    { at: 2, ev: 'e10', rep: [2, '„Ishođenje? Šta je to ishođenje? Objasni mi ga!“', '2b'], teo: 'ishodjenje', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'Nisu samo dva načina, preosvećeni. Sam Gospod je rekao: „Duh istine, koji od Oca ishodi.“' },
      { s: 'KOSMA', t: 'Ne rođen. Ne nerođen. Ishodi. Treći način postojanja iz Oca. Ni drugi Otac, ni drugi Sin.' },
      { fx: 'shake', who: 'ELEVSIJE' },
      { s: 'ELEVSIJE', t: 'Ishođenje? Šta je to ishođenje? Objasni mi ga!' },
    ] },
    { at: 3, ev: 'e11', teo: 'duh_bog', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'Preosvećeni, u čije ime ste kršteni? I u čije ime vi krštavate?' },
      { s: 'ELEVSIJE', t: 'U ime Oca i Sina i Svetoga Duha. Kao što je Gospod zapovjedio.' },
      { s: 'KOSMA', t: 'Gospod nas nije krstio u ime Oca, Sina i jednog anđela. Ako je Duh stvorenje, onda smo kršteni u ime stvorenja, zajedno sa Bogom.' },
      { s: 'KOSMA', t: 'I krštenje nas obožuje. Ali ako je Duh moga reda, kako me može učiniti bogom? Neka najprije sam postane Bog, pa neka onda obožuje mene.' },
      { fx: 'shake', who: 'ELEVSIJE' },
      { n: 'Elevsije sjeda. Dugo gleda u pod.' },
    ] },
    { at: 1, ev: 'e12', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'Tražite stih, preosvećeni. Apostol Petar kaže Ananiji: „Zašto napuni sotona srce tvoje da slažeš Duhu Svetome?“ I odmah zatim: „Nisi slagao ljudima, nego Bogu.“' },
      { s: 'KOSMA', t: 'Ko slaže Duhu, slagao je Bogu. Pismo to ne kaže jednom riječju, ali kaže jednom rečenicom.' },
      { fx: 'shake', who: 'ELEVSIJE' },
      { pov: 1 },
    ] },
  ],
  bonus: { at: 4, ev: 'e13', teo: 'doksologija', then: [
    { fx: 'stani' },
    { s: 'KOSMA', t: 'Vasilije Veliki je u Kesariji molitvu završavao: „Slava Ocu sa Sinom, sa Duhom Svetim.“ Optužili su ga za novine. A on je pitao: zar Crkva slavi stvorenja?' },
    { s: 'KOSMA', t: 'Kako se Crkva moli, tako vjeruje. Ako Duha slavimo sa Ocem i Sinom, onda Ga ispovijedamo kao jednakog po časti.' },
    { s: 'ELEVSIJE', t: 'Vasilije… Poznavao sam ga. Bio je podvižnik kakav nisam ja.' }, { pov: 1 },
  ] },
  special: {
    e14: [{ s: 'ELEVSIJE', t: 'Carski edikt? Vjera se ne dokazuje carskim pečatom, mladiću. Sramota za vas što to iznosite.' }, { s: 'GRIGORIJE', t: '(tiho) Tu je u pravu, Kozma.' }],
    e3: [{ s: 'ELEVSIJE', t: 'Mojsije i oblak. Lijepo. Ali ja i ne tvrdim da znam Boga. Upravo zato ne govorim više nego što piše.' }],
  },
  wrong: [
    [{ s: 'GRIGORIJE', t: 'Kozma, Sabor ne sluša nagađanja. Pažljivo.' }],
    [{ s: 'ELEVSIJE', t: 'Ne vidim kako to pobija ono što sam rekao.' }, { n: 'Mrmljanje u klupama.' }],
    [{ s: 'EPISKOP', t: 'Pustite čteca da se pripremi pa neka dođe sutra.' }],
  ],
  done: 'r2_finale',
};

S.r2_finale = [
  { bg: 'sabor381', ch: null },
  { s: 'ELEVSIJE', t: 'Dobro si govorio, mladiću. Ali ja ne mogu da potpišem. Rekao sam to svojim ljudima prije dvadeset godina, i ne mogu sad da ih izdam.' },
  { s: 'ELEVSIJE', t: 'Radije ću ispovijedati arijanstvo nego jednosuštnost Duha. Bar sam dosljedan.' },
  { n: 'Elevsije ustaje. Sa njim ustaju trideset i šest episkopa i napuštaju Sabor.' },
  { s: 'KOSMA', t: '(Pobijedio sam u raspravi. A on je otišao. Ovo ne liči na pobjedu.)' },
  { s: 'GRIGORIJE', t: 'Rasprava se ne dobija da bi neko otišao, Kozma. Ali ponekad ode. Moli se za njega.' },
  { n: 'Sabor sada piše član o Duhu Svetom. Grigorije daje Kozmi da složi tekst iz bilješki.' },
  { mini: 'simvol' },
  { go: 'egipcani' },
];

S.simvol_found = [
  { s: 'KOSMA', t: '„I u Duha Svetoga, Gospoda, Životvornoga, Koji od Oca ishodi, Koji se sa Ocem i Sinom zajedno poštuje i slavi, Koji je govorio kroz proroke.“' },
  { s: 'KOSMA', t: 'Oče… ovdje ne piše „Bog“.' },
  { s: 'GRIGORIJE', t: 'Ne piše. Htio sam da piše. Episkopi su htjeli da ostave vrata otvorena kolebljivima.' },
  { s: 'GRIGORIJE', t: 'Ali pogledaj: Gospod. Životvorni. Slavi se sa Ocem i Sinom. Sve što se ovdje kaže o Duhu, kaže se samo o Bogu. Crkva je rekla istinu tiše nego ja. Ali ju je rekla.' },
  { teo: 'simvol' },
];
S.simvol_missed = [
  { s: 'GRIGORIJE', t: '(uzima tablicu) Ne, sine. „Gospoda, Životvornoga, Koji od Oca ishodi, Koji se sa Ocem i Sinom zajedno poštuje i slavi, Koji je govorio kroz proroke.“' },
  { s: 'GRIGORIJE', t: 'Nijedna riječ o stvorenju ni o služitelju. Duh nije sluga. On je Gospod.' },
];

S.egipcani = [
  { bg: 'luka_carigrad', ch: null },
  { n: 'Krajem maja u luku stiže egipatska lađa. Timotej Aleksandrijski i episkopi Egipta dolaze, kasno, na Sabor.' },
  { s: 'EGIPCANIN', t: 'Ko je Grigorije da predsjedava? Hirotonisan je za Sasim, a sad je u Carigradu. Kanon Nikeje zabranjuje prelazak sa katedre na katedru.' },
  { s: 'KOSMA', t: 'Pa vi ste prošle godine hirotonisali Maksima ovdje noću, u kući frulaša!' },
  { s: 'EVAGRIJE', t: '(hvata ga za ruku) Kozma. Ne.' },
  { bg: 'sabor381' },
  { n: 'Danima se vodi spor. Ne o Duhu, ne o Trojici, nego o tome ko će sjediti na kojoj stolici.' },
  { go: 'oprostaj' },
];

S.oprostaj = [
  { bg: 'cg_oprostaj', ch: null, mus: 'tisina' },
  { n: 'Grigorije ustaje pred Saborom. Skida omofor i polaže ga na prazan tron.' },
  { s: 'GRIGORIJE', t: 'Braćo. Okupili ste se zbog vjere, a svađate se zbog mene. Ja to ne mogu da gledam.' },
  { s: 'GRIGORIJE', t: 'Biću vam kao prorok Jona. Buru nisam ja podigao, ali dajem sebe za spasenje lađe. Uzmite me i bacite u more.', sym: 'golub' },
  { s: 'GRIGORIJE', t: 'Nisam ni htio ovu katedru. Vraćam se u Nazijanz, svojim knjigama i svojoj tišini.' },
  { s: 'KOSMA', t: '(Ne! Pobijedili smo Evnomija. Pobijedili smo Maksima. Sabor je ispovijedio Duha. A on odlazi?)' },
  { choice: [
    { t: '„Oče, ostanite! Ne smijete dopustiti da pobijede!“', do: [
      { s: 'KOSMA', t: 'Oče, ostanite! Ako odete, oni su pobijedili!' },
      { s: 'GRIGORIJE', t: 'Ko, Kozma? Ko je pobijedio? Ovdje nema neprijatelja. Ima braće koja su se umorila. A ja ne želim da budem pobjeda nijedne strane.' },
      { trez: -1 } ] },
    { t: 'Ćuti, i poljubi mu ruku', do: [
      { n: 'Prilaziš i ljubiš mu ruku. Nemaš riječi.' },
      { s: 'GRIGORIJE', t: 'Hvala ti, sine. Ti si naučio ono što ja učim cijeli život: ponekad je odricanje jedina pobjeda koja ostaje.' },
    ] },
  ] },
  { teo: 'jona' },
  { n: 'Za novog episkopa Carigrada Sabor bira Nektarija, starog senatora, koji još nije bio ni kršten. Krštavaju ga, i za nekoliko dana postaje episkop.' },
  { mus: 'auto' },
  { go: 'noc3' },
];

S.noc3 = [
  { bg: 'kosmina_soba', ch: null, mus: 'tisina' },
  { n: 'Posljednja noć prije Grigorijevog odlaska. Kozma sjedi u svojoj sobici. Sve mu se čini besmislenim.' },
  { s: 'EVAGRIJE', t: '(na vratima) Ovo je uninije, Kozma. Podnevni demon, iako je ponoć. Govori ti da je sve uzalud, da odeš, da promijeniš ćeliju.' },
  { s: 'EVAGRIJE', t: 'Ne bježi iz ćelije. Ostani. Ćelija će te naučiti svemu.' },
  { mini: 'pomisli:akedija' },
  { mus: 'auto' },
  { go: 'epilog' },
];

S.epilog = [
  { bg: 'luka_carigrad', ch: null },
  { cap: 'Carigrad, jun 381.' },
  { n: 'Zora u luci. Grigorije ulazi u malu lađu za Kapadokiju. Ispraćaju ga samo nekolicina.' },
  { s: 'OLIMPIJADA', t: 'Oče, pišite mi. I jedite.' },
  { s: 'GRIGORIJE', t: 'Pisaću ti, kćeri. A ti nemoj da daš sve siromasima. Ostavi nešto i za sebe.' },
  { s: 'OLIMPIJADA', t: 'Nema šanse, oče.' },
  { s: 'GRIGORIJE', t: 'Kozma. Ostaješ ovdje. Nektarije je dobar čovjek, i trebaće mu neko ko zna gdje su knjige.' },
  { s: 'KOSMA', t: 'Oče… šta da zapišem na kraju?' },
  { s: 'GRIGORIJE', t: 'Zapiši da je Duh Sveti Gospod. Da ga slavimo sa Ocem i Sinom. I da je Grigorije otišao, a vjera ostala. Ostalo nije važno.' },
  { if: 'milost', then: [
    { n: 'Na keju, u daljini, stoji djevojka sa pletenicama i korpom hljeba. Gleda u lađu. Klimne ti glavom.' },
    { s: 'KOSMA', t: '(Irina. Nikon joj daje hljeb svako jutro. Nije došla u našu crkvu. Ali je došla ovamo.)' },
  ], else: [
    { s: 'KOSMA', t: '(Ponekad se sjetim one djevojke pod zidinama. Nisam joj se vratio.)' },
  ] },
  { n: 'Lađa isplovljava. Grigorije stoji na krmi i ne maše. Samo blagosilja grad, krstom, dok se ne izgubi u izmaglici.', sym: 'golub' },
  { bg: 'anastasija' },
  { n: 'Istog dana. U Anastasiji, koju sada niko ne zove katedralom, sjedi stariji čovjek u senatorskoj togi preko bijele krsne haljine. Krštenje mu je još mokro u kosi.' },
  { s: 'NEKTARIJE', t: 'Ti si Kozma? Grigorije mi je rekao da tebe pitam za sve. Sjedi. Ja sam Nektarije. Prije osam dana bio sam senator. Prije tri dana bio sam katihumen. Danas sam episkop. Pitaj me kako mi je.' },
  { s: 'KOSMA', t: 'Kako vam je, preosvećeni?' },
  { s: 'NEKTARIJE', t: 'Kao čovjeku koga su bacili u more da se nauči plivati. Reci mi jedno, sine, ali iskreno. Šta je to „ishođenje“? Cijeli Sabor o tome govori, a mene je sramota da pitam episkope.' },
  { s: 'KOSMA', t: 'Otac Grigorije je rekao Elevsiju: objasni mi ti nerođenost Oca, pa ću ja tebi objasniti ishođenje Duha, pa da obojica poludimo zavirujući u tajne Božije.' },
  { s: 'NEKTARIJE', t: '(nasmije se glasno) Onda ćemo nas dvojica ostati pri zdravoj pameti. To mi se sviđa.' },
  { s: 'NEKTARIJE', t: 'Ozbiljno, Kozma. Ja ne znam bogoslovlje. Znam samo da upravljam ljudima, i da se ljudi danas svađaju. Treba mi neko ko zna gdje su knjige, i ko će mi reći kad govorim glupost.' },
  { s: 'KOSMA', t: 'Ja sam samo čtec, preosvećeni.' },
  { s: 'NEKTARIJE', t: 'A ja sam samo senator. Pa vidiš gdje smo obojica. Bog izgleda voli da radi sa onim što ima.' },
  { mus: 'kraj' },
  { bg: 'kelija' },
  { cap: 'Sveta Gora, 1340.' },
  { s: 'TEODOR', t: 'Oče, završio sam. Grigorije je otišao, a vjera je ostala.' },
  { s: 'NIL', t: 'I šta si naučio o Varlaamu?' },
  { s: 'TEODOR', t: 'Da Evnomije kaže: Boga znam potpuno. A Varlaam kaže: Boga poznajem samo preko stvorenog, i sve što do mene dopire je stvoreno. A Oci kažu…' },
  { s: 'TEODOR', t: 'Oci kažu da Boga ne znamo po suštini, ali Ga znamo po dejstvima. I da ta dejstva nisu nešto stvoreno, nego sam Bog koji silazi do nas.' },
  { s: 'NIL', t: 'Svjetlost na Tavoru, Teodore?' },
  { s: 'TEODOR', t: '…Nije stvorena. To je Njegovo dejstvo, ἐνέργεια. Bog sam, koji se daje, iako Mu suština ostaje nedostupna.' },
  { s: 'NIL', t: '(prvi put se nasmiješi) To nije moje. To je Grigorijevo, i Vasilijevo, i Palamino. Mi samo čuvamo ono što su nam dali.' },
  { s: 'NIL', t: 'A sad idi da spavaš. Sutra počinjemo treći svezak.' },
  { bg: 'biblioteka' },
  { s: 'JOVAN', pos: 'l', t: 'Drugi vaseljenski sabor je dopunio Simvol. Ispovijedamo ga i danas, na svakoj Liturgiji, sa tim članom o Duhu Svetom.' },
  { s: 'JOVAN', t: 'Grigorije je umro oko 390. godine, na porodičnom imanju u Arijanzu, u tišini koju je cijelog života tražio. Crkva ga zove Bogoslovom. Tako zove samo trojicu: Jovana, njega, i Simeona Novog.' },
  { s: 'JOVAN', pos: 'c', sym: 'golub', t: 'Ali poslije Duha došlo je pitanje o Hristu samom, i o Njegovoj Majci. To je priča za Efes. Lampa mi se gasi, putniče. Do sljedećeg puta.' },
  { end: 1 },
];

const MINI = {
  pomisli: {
    sets: {
      tuga: [
        { t: ['Sve crkve u gradu su njihove.', 'Četrdeset godina, i nismo pomjerili ni kamen.', 'Uzalud se trudiš, Kozma.'] },
        { t: ['Otac Grigorije je bolestan.', 'Možda neće ni doživjeti proljeće.', 'Šta ćeš onda? Ostaćeš sam.'] },
        { g: 1, t: 'Zašto si žalosna, dušo moja? Uzdaj se u Boga.' },
        { t: ['Na Vaskrs su djeca plakala.', 'A Bog je ćutao.', 'Gdje je bio Bog te noći?'] },
      ],
      gordost: [
        { t: ['Ti si pobijedio Evnomija.', 'Ti si raskrinkao Maksima.', 'Bez tebe bi Grigorije bio izgubljen.'] },
        { t: ['Sad si čtec katedrale.', 'Car te vidio kraj Jevanđelja.', 'Uskoro ćeš biti đakon, pa episkop.'] },
        { g: 1, t: 'Šta imaš što nisi primio? A kad si primio, što se hvališ?' },
        { t: ['Irina je arijanka.', 'Ona je pogriješila, a ti si bio u pravu.', 'Neka sad osjeti kako je to.'] },
      ],
      akedija: [
        { t: ['Grigorije odlazi.', 'Sve je bilo uzalud.', 'Ostavi sve i idi u pustinju.'] },
        { t: ['Episkopi se svađaju za stolice.', 'Ova Crkva nije ono što si mislio.', 'Nema smisla moliti se ovdje.'] },
        { g: 1, t: 'Gospode, Ti si moja ćelija. Ostaću.' },
        { t: ['Sutra ćeš se pomoliti.', 'Večeras si previše umoran.', 'Bog zna da si umoran.'] },
      ],
    },
  },
  simvol: {
    q: 'Složi član Simvola o Duhu Svetom.',
    head: 'I u Duha Svetoga,',
    gr: ['Καὶ εἰς τὸ Πνεῦμα τὸ Ἅγιον', 'τὸ Κύριον', 'τὸ ζωοποιόν', 'τὸ ἐκ τοῦ Πατρὸς ἐκπορευόμενον', 'τὸ σὺν Πατρὶ καὶ Υἱῷ συμπροσκυνούμενον καὶ συνδοξαζόμενον', 'τὸ λαλῆσαν διὰ τῶν Προφητῶν'],
    parts: ['Gospoda', 'Životvornoga', 'Koji od Oca ishodi', 'Koji se sa Ocem i Sinom zajedno poštuje i slavi', 'Koji je govorio kroz proroke'],
    bad: ['stvorenoga', 'služitelja Sinovljeva', 'sličnoga Sinu'],
    why: ['Duh nije stvorenje. Ono što obožuje, nije stvoreno.', 'Tako govore duhoborci. Duh nije sluga, nego Gospod.', '„Sličan“ znači drugi. Ta jota je već pala u Nikeji.'],
  },
};

const BGTRACK = { carigrad: 'nikeja', anastasija: 'nikeja', krstionica: 'tisina', cg_kamenovanje: 'tisina', anastasija_kamenje: 'tisina', pekara: 'nikeja', forum: 'nikeja', arijanska_crkva: 'sabor', olimpijadina_kuca: 'nikeja', luka_carigrad: 'nikeja', kosmina_soba: 'tisina', kuca_frulasa: 'nikeja', palata: 'sabor', cg_sunce: 'sabor', pred_zidinama: 'tisina', sabor381: 'sabor', meletije_odaja: 'tisina', cg_oprostaj: 'tisina', kareja: 'atos' };

const VOICE = { KOSMA: [540, 'triangle'], GRIGORIJE: [300, 'triangle', .85], OLIMPIJADA: [640, 'triangle', .8], EVAGRIJE: [430, 'triangle'], MELETIJE: [225, 'triangle', .85], GNISKI: [340, 'triangle'], TEODOSIJE: [215, 'square', .5], DEMOFIL: [260, 'sawtooth', .45], ELEVSIJE: [255, 'square', .45], EVNOMIJANAC: [420, 'sawtooth', .45], MAKSIM: [360, 'sawtooth', .5], IRINA: [600, 'triangle', .8], PEKAR: [330, 'square', .5], EGIPCANIN: [280, 'square', .45], MORNAR: [240, 'square', .5], NEKTARIJE: [250, 'triangle', .8], GLAS: [310, 'square', .4] };

const UI = { sub: 'Slučaj II · Carigrad, 379–381.', endH: 'Kraj Slučaja II', tease: 'Slučaj III — Efes, 431.<br>Majka koju su htjeli da preimenuju.', docTitle: 'Ni jote — Slučaj II', povT: 'Povjerenje slušalaca', povUp: 'Povjerenje slušalaca raste', povLost: 'Slušaoci su te napustili' };

return { C, EV, TEO, S, MINI, MIN, BGTRACK, VOICE, UI, HERO: 'KOSMA', TITLEBG: 'carigrad' };
})();
