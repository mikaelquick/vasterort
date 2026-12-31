// What people say. One conversation is one line: them | him | them, and so on. At most 62 characters between the bars, and each part ends with . ? or !
// OWN belongs to one single person (shop and place in CAST in people.js), and each of them has something they cannot let go of. The rest is shared by everybody of the same kind.
const talk = s => s.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split('|').map((q, i) => i % 2 ? ['DU', q.trim()] : q.trim()));
const book = o => Object.fromEntries(Object.entries(o).map(([k, s]) => [k, talk(s)]));
export const OWN = book({
  // Apoteket: diagnoses everybody / counts her pills / has eaten something from the shelf
  'hjartat:1': `Du har tre dagar kvar.|Att leva?|Att hämta ut receptet.
    Öppna munnen.|Aaa.|Stäng. Fy fan.
    Har du ont någonstans?|Överallt.|Bra. Då är du inte död.
    Jag har googlat dina symtom.|Och?|Jag har slutat äta lunch.
    Biverkningen är döden.|Och verkningen?|Lite torr i munnen.`,
  'hjartat:2': `Jag tar nio tabletter om dagen.|Mot vad?|Mot min dotter.
    Den gula är för hjärtat.|Och den blå?|Den hittade jag på golvet.
    Min doktor sa att jag skulle dö först.|Och?|Han står där ute och dreglar.
    Vill du ha en halstablett?|Gärna.|Den är använd.`,
  'hjartat:3': `Jag åt något från nedersta hyllan.|Vad då?|Det var till hundar. Pälsen glänser.
    Jag spikade mig i foten.|När?|Varje dag. Man får rutin.
    Får man sy själv?|Nej.|Då glömmer du det du ser.
    Plåster är för mesar.|Du blöder ju.|Det är rost.`,
  // Pressbyrån: the hot dogs / steals and is proud of it
  'pressbyran:0': `Korven har snurrat sedan i mars.|Är den god?|Den har fått ett namn.
    Två för tjugo.|Två vad?|Fråga inte innan du ätit.
    Kaffet är från i går.|Det går bra.|Koppen också.
    En zombie köpte snus i morse.|Betalade han?|Jämna pengar. Du kan lära dig.
    Lotten vann tre miljoner.|Grattis!|Banken är uppäten.`,
  'pressbyran:1': `Jag snor inget.|Det prasslar i byxorna.|Det är personligt.
    Jag har ätit godis i elva dagar.|Hur mår du?|Jag kan höra färger.
    Kollar du kassan åt mig?|Varför?|Bara titta åt andra hållet.
    Min mamma sa var hemma till åtta.|Klockan är tolv.|Mamma är också ute. Utan huvud.`,
  // Espresso House: hates every order / writes a review / endless meeting
  'espresso:0': `Namn till koppen?|Jag beställde inget.|Då skriver jag Fegis.
    Jag gjorde ett hjärta i skummet.|Fint.|Det var ett riktigt.
    Mjölken har blivit ost.|Då tar jag den.|Osten har blivit något annat.
    Stor eller liten?|Liten.|Allt är litet hos dig.
    Wifi kostar extra.|Finns det wifi?|Nej. Men det kostar extra.`,
  'espresso:1': `Jag ger stället en stjärna.|Varför?|Ingen dog vid mitt bord. Tråkigt.
    Jag beställde i tisdags.|Vad då?|Jag har glömt. Men jag är arg.
    Du får sitta här.|Snällt.|När jag har gått. Och det gör jag inte.
    Kanelbullen rörde sig.|Åt du den?|Den började.`,
  'espresso:2': `Kan du ta det i chatten?|Vi står bredvid varandra.|Jag är inte närvarande.
    Chefen har ätit upp avdelningen.|Hemskt.|Vi fick äntligen budget.
    Jag jobbar hemifrån.|Det här är ett kafé.|Hemma ligger min fru. I tre rum.
    Vi måste synka.|Om vad?|Vem som blir uppäten först. Du leder.`,
  // Kjell & Company: cables / tests batteries with his tongue
  'kjell:0': `Du behöver en adapter.|Till vad?|Till din personlighet.
    Har du provat att starta om?|Vad då?|Dig själv.
    Vi har kabeln du söker.|Jag söker ingen kabel.|Alla söker en kabel.
    Garantin gäller inte zombier.|Vad gäller den?|Inget. Läs baksidan.
    Kvitto?|Jag köpte inget.|Då får du inte lämna tillbaka något.`,
  'kjell:1': `Jag provar batterier med tungan.|Känns det?|Vad heter jag nu igen?
    Min radio säger att vi ska dö.|Vilken kanal?|Den är inte på.
    Jag söker en propp.|Till vad?|Till frun. Hon låter.
    Förr lagade man saker.|Med vad?|Hat.`,
  // Gina Tricot: judges his body / looks for her child
  'gina:0': `Den overallen är från i fjol.|Från nittiofyra.|Det var ett dåligt år.
    Vi har inte din storlek.|Vilken är det?|Ledsen.
    Allt är femtio procent.|Vad är fel på det?|Halva är uppätet.
    Den där färgen gör dig blek.|Jag är trött.|Nej. Du är ful i den.
    Zombien provade tre toppar.|Köpte han?|Han hade i alla fall stil.`,
  'gina:1': `Har du sett min son?|Hur ser han ut?|Grå. Äter folk. Fin pojke.
    Han fick ett A i matte.|Kul.|Sedan åt han läraren.
    Jag ska ha en klänning.|Till vad?|Min egen begravning. Den är i kväll.
    Barn är en gåva.|Vackert sagt.|Kvittot är borta.`,
  // Hemtex: the curtains / sleeps among the cushions
  'hemtex:0': `Den gardinen är ful.|Den är ju ny.|Fula saker är också nya. Se på dig.
    Jag köpte lakan till maken.|Fint av dig.|Han ligger still nu.
    Känn på tyget.|Mjukt.|Det var min arm.
    Fyrtio kuddar har jag hemma.|Varför?|Någon måste kväva katten.|Va?|I kärlek, din idiot.`,
  'hemtex:1': `Jag sover i påslakanet.|Är det skönt?|Ingen hittar en där. Förrän nu.
    Den mattan döljer allt.|Fläckar?|Per och Anita.
    Ljuset doftar vanilj.|Det luktar bränt.|Per rökte.
    Kudden är hård.|Vad är den fylld med?|Hyresgäster.`,
  // Interflora: hates love / buys flowers for people who are not dead yet
  'interflora:0': `Rosor är för folk som ljugit.|Inte alltid.|Då köper du två buketter.
    Den växten äter kött.|Vad heter den?|Kent. Det var min man.
    Vill du skriva ett kort?|Vad ska det stå?|Förlåt, som alla andra.
    Kransar går bäst nu.|Förstår det.|Du kan få förboka.
    Jag pratar med blommorna.|Svarar de?|De ber mig sluta.`,
  'interflora:1': `En krans, tack.|Till vem?|Till dig. Jag väntar.
    Min fru älskade tulpaner.|Beklagar.|Hon lever. Hon har slutat tycka om saker.
    Jag är allergisk mot allt här.|Varför är du här?|Hemma är jag allergisk mot henne.
    Femtio år har vi varit gifta.|Grattis.|Du var inte där.`,
  // Synsam: does not see anything / wants to look clever
  'synsam:0': `Läs nedersta raden.|Jag ser ingen tavla.|Då behöver du glasögon. Och en tavla.
    Du har fina ögon.|Tack.|Synd på resten.
    Bättre nu, eller nu?|Samma.|Fel svar.
    Jag är själv blind på ena ögat.|Vilket?|Det jag tittar på dig med.
    Zombier köper aldrig bågar.|De ser väl bra?|De ser igenom dig. Det gör jag med.`,
  'synsam:1': `Ser jag smart ut i de här?|Nej.|Då tar jag två par.
    Jag ser sämre med dem.|Varför har du dem?|För att slippa se dig.
    Pupillerna är olika stora.|Är det farligt?|Bara för den andra.`,
  // Lindex: whispers secrets / measures everybody
  'lindex:0': `Hon i kassan är en zombie.|Säkert?|Nej, men hon är från Hässelby.
    Säg inget till någon.|Om vad?|Bra. Precis så.
    Jag har bytt hylla på allt.|Varför?|Någon måste lida mer än jag.
    De lyssnar på oss.|Vilka?|Strumporna.`,
  'lindex:1': `Åttio centimeter.|Vad då?|Kistan du behöver.
    Underkläderna är slut.|Det är okej.|Det säger du. Det luktar något annat.
    Jag mäter folk med ögonen.|Hur går det?|Du är kortare än du tror. Överallt.
    Tre för två.|Tre vad?|Fingrar. Jag tappade två.
    Har du medlemskort?|Nej.|Ingen tycker om dig alltså.`,
  // Stadium: personal trainer from hell / runs away from everything
  'stadium:0': `Tio armhävningar. Nu.|Här?|Zombierna gjorde tolv.
    Smärta är svaghet som lämnar kroppen.|Det är blod.|Svagt blod.
    Vad tar du i bänk?|Jag sitter på bänkar.|Det syns bakifrån.
    Skorna gör dig snabbare.|På riktigt?|Nej. Det gör rädslan.
    Jag dricker sex ägg om dagen.|Råa?|Med skal. För ilskan.`,
  'stadium:1': `Jag behöver inte vara snabbast.|Inte?|Bara snabbare än du.
    Coachen sa att jag har talang.|För vad?|Att gå hem.
    Jag tränar inför maran.|Den är inställd.|Då vann jag.
    Känn på vaden.|Helst inte.|Zombien ville.`,
  // Normal: nothing is normal here / collects samples
  'normal:0': `Det här är en normal butik.|Du har blod på näsan.|Det är normalt.
    Tandkräm, femton spänn.|Billigt.|Tänderna följer med.
    Vi har bara ena vägen genom butiken.|Varför?|Ingen kommer tillbaka ändå.
    Jag ler hela dagen.|Trevligt.|Jag kan inte sluta. Hjälp mig.
    Schampot luktar kokos.|Gott.|Kokosen luktar Bengt.`,
  'normal:1': `Jag köpte sextio tvålar.|Varför?|Minnen går inte bort med en.
    Smaka på den här.|Vad är det?|Jag vågade inte själv.
    Mina barn är så lugna i dag.|Skönt.|Jag har inte kollat varför.
    Min yngste bits.|Så är det med små barn.|Han är trettiofyra.`,
  // KICKS: honest about faces / paints the dead
  'kicks:0': `Jag kan dölja allt det där.|Vad då?|Pekar inte. Vill inte ta i det.
    Vilken hudtyp har du?|Normal.|Nej, gullet.
    Parfymen heter Natt.|Vad luktar den?|Tunnelbana.
    Jag sminkade en zombie.|Varför?|Han fick ett jobb. Du då?
    Mascaran är vattenfast.|Bra om man gråter.|Du får två.`,
  'kicks:1': `Jag provar alla läppstift.|De är ju använda.|Äntligen har jag kysst någon.
    Jag ser tio år yngre ut.|Än vad då?|Än dig, din fan.
    Ögonbrynen är målade.|Fina.|De är målade på fel sida.
    Skönhet kommer inifrån.|Fint sagt.|Jag har sett inifrån. Det ljög.`,
  // O'Learys: bartender / the wall / bets on everything / waits for the match / birthday party
  'olearys:0': `Matchen är inställd.|Vilken match?|Alla. Målvakten åt domaren.
    Happy hour är slut.|När var den?|Nittiosju.
    Vingarna är heta.|Vad är det för fågel?|Den hade skor.
    Dricks är frivilligt.|Då avstår jag.|Att spotta i glaset är också frivilligt.
    Jag lyssnar gärna på folks problem.|Jag har ett...|Folks, sa jag.`,
  'olearys:1': `Jag byggde baren.|Den lutar.|Det är du som är nykter.
    Jag bowlade med ett huvud.|Hur gick det?|Strike. Han blev glad.
    Tre öl till lunch.|Och till middag?|Vad är middag?
    Den balken bär hela huset.|Den är av.|Säg det inte till huset.`,
  'olearys:2': `Jag satsar hundra på dig.|Att jag vinner?|Var tror du att du är?
    Oddset på dig är fyrtio.|Är det bra?|För mig.
    Jag slog rekordet i flipper.|Snyggt.|Alla andra är döda. Det räknas.
    Får jag dina skor?|Nej.|Sen, menar jag.`,
  'olearys:3': `Snart börjar matchen.|Tv:n är trasig.|Snart, sa jag.
    Domaren är köpt.|Vilken domare?|Han i skogen med hornen.
    Jag har suttit här sedan i torsdags.|Behöver du hjälp?|En öl och en ny stjärt.
    Femtioåtta, det var fotboll.|Var du där?|Nej. Jag var full.`,
  'olearys:4': `Det är barnkalas här.|Jag ser inga barn.|De gömmer sig. Sedan i maj.
    Clownen bet någon.|Var han smittad?|Nej, han var från Råcksta.
    Tårtan är slut.|Synd.|Födelsedagsbarnet också.
    Vill du leka?|Leka vad?|Tysta leken. Du förlorade.`,
  // Nostalgipalatset: collector / looks for herself in old things
  'nostalgi:0': `Den serietidningen kostar tusen.|Den är trasig.|Det är du med. Du är gratis.
    Allt var bättre på åttiotalet.|Vad då?|Folk dog en gång.
    Jag har alla kassetter.|Har du en bandspelare?|Ut.
    Rör den inte.|Jag andades bara.|På en originalkartong!
    Min samling är mitt barn.|Har du barn?|De såldes i förpackning.`,
  'nostalgi:1': `Den dockan hade jag som liten.|Söt.|Hon berättade saker.
    Det där är min farmor.|Det är en lampa.|Hon har blivit bättre.
    Jag säljer min ungdom.|För hur mycket?|Fyrtio spänn. Pruta inte.
    Minnen har inget pris.|Vackert.|Jo, tolv kronor. Det står där.`,
  // Clas Ohlson: a tool for everything / builds something nobody may ask about
  'clas:0': `Vi har skruv.|Jag behöver ett vapen.|Vi har stor skruv.
    Den borren går genom allt.|Provat?|Kollegan hette Tomas.
    Katalogen är min bibel.|Vad står det i den?|Kom inte in fem i sex.
    En hammare löser allt.|Inte kärlek.|Du slår för löst.
    Behöver du en stege?|Till vad?|För att nå upp till andra.`,
  'clas:1': `Jag bygger en grej.|Vad då?|Den har plats för en. Hur lång är du?
    Sågen är slö.|Köp en ny.|Den har varit med om för mycket.
    Fyra kilo spik, tack.|Vad ska du bygga?|Ett förhållande.
    Silvertejp håller ihop allt.|Allt?|Känn inte på min hals.`,
  // Flying Tiger: buys things nobody needs
  'tiger:0': `Jag köpte en ananas som lyser.|Varför?|Jag har ingen att prata med.
    Allt kostar tio kronor.|Vad gör den där?|Tio kronor. Lyssnar du?
    Den här håller en vecka.|Bara?|Det räcker. Se dig omkring.
    Suddgummit ser ut som en kiwi.|Och?|Jag har ätit fyra.
    Jag hatar mitt liv.|Oj.|Men titta, en liten hatt till ägget!`,
  // Baronen: bartender and the builder by the window (the old man has his own)
  'jmtobak:0': `Legitimation.|Du såg mig i går.|Du ser äldre ut i dag.
    Fingrarna ur godiset.|Jag provsmakar.|Du har provsmakat i en kvart.
    Vill du ha en lott?|Vad vinner man?|Pengar. Du kan elda med dem.
    Vi säljer fyrverkerier.|Till nyår?|Till vad du vill. Jag frågar inte.`,
  'jmtobak:1': `Jag har druckit elva energidryckar.|Hur känns det?|Jag kan höra kylskåpet tänka.
    Rör inte de sura.|Är de dina?|De är de enda som bryr sig om mig.`,
  'tegel:0': `Välkommen till Tegelhögen. Skor på.|Är det öppet?|Vi har aldrig stängt. Vi hann inte.
    Du är lite gammal för en ungdomsgård.|Jag är ung i kroppen.|Jag ser hur du går.
    Pensionärerna hade pingis när det började.|Hur gick det för dem?|De vann.
    Vill du ha en macka?|Vad är det på?|Hopp.`,
  'tegel:1': `Sparka på bollen.|Räknas mål?|Målet står på scenen. Tänk själv.
    Vi har en låt på gång i studion.|Vad handlar den om?|Västerort. Och zombies. Mest Västerort.
    Jag är målvakt.|Du står mitt i salen.|Därför har vi aldrig vunnit.`,
  'bio:0': `En biljett.|Vad går det?|De levande döda.|Den ser jag gratis utanför.
    Popcorn?|Hur gamla är de?|Vilket år är det?
    Salong ett. Förbi duken och uppför backen.|Backen?|Huset är byggt i en kulle. Klaga på femtiotalet.
    Mobilen av.|Det finns inget nät.|Vi säger det ändå.`,
  'bio:1': `Sch.|Jag sa inget.|Du andas.
    Är den bra?|Jag har sett den fyrahundra gånger.|Och?|Han i hatten dör.
    Det sitter någon i rad fyra.|Där är tomt.|Det är det alla säger.`,
  'baron:0': `Han har skrikit sedan nittiotvå.|Om vad?|Först om räkor.
    Vi har en öl kvar.|Då tar jag den.|Den är hans. Prova, om du vågar.
    Jag är egentligen skådis.|Vad har du spelat?|Nöjd.
    Toaletten är trasig.|Vad gör ni då?|Baronen är inte bara ett namn.
    Köket är stängt.|Varför?|Kocken är på menyn.`,
  'baron:2': `Jag sitter här för tystnaden.|Han skriker ju.|Du har inte träffat min fru.
    En öl till sedan går jag.|När sa du det först?|Två tusen elva.
    Han där är min bästa vän.|Vad heter han?|Vet inte. Vågar inte fråga.
    Jag har spytt i fönstret.|När?|Du står i det.`
});
// ---- by the clothes they wear
export const KINDS = book({
  staff: `Kan jag hjälpa dig? Nej, det tror jag inte.|Jag tittar bara.|Titta någon annanstans.
    Vi stänger om en minut.|Du är ju inlåst.|Just därför.
    Provrummet är upptaget.|Av vem?|Fråga inte. Och öppna inte.
    Kunden har alltid rätt.|Tack.|Du är ingen kund.
    Jag är inte ens anställd här.|Va?|Jag kom in för att gömma mig.
    Påse?|Jag har inget.|Till huvudet, menar jag.
    Min chef är en zombie.|Sedan när?|Han fick aldrig någon riktig förändring.
    Du är nummer åttiofyra.|Det är tomt här.|Sjuttio. Vänta på din tur.`,
  tant: `Så där gick man inte klädd förr.|Det är en overall.|Det är en pyjamas.
    Du står i vägen.|För vad?|För allt.
    Jag överlevde kriget.|Vilket krig?|Bostadsrättsföreningen.
    Mina knän känner regn.|Regnar det snart?|Blod, säger vänster.
    Du liknar min första man.|Var han snygg?|Han drunknade i en skål.
    Jag har begravt fyra katter.|Beklagar.|En av dem ångrar jag.`,
  gubbe: `Det var bättre förr.|Före zombierna?|Före dig.
    Har du inget jobb?|Jag räddar Vällingby.|Det är inget jobb.
    Jag hör dåligt.|Ska jag tala högre?|Nej. Mindre.
    Min granne blev zombie.|Märktes det?|Han började hälsa.
    Jag har testamenterat allt.|Till vem?|Till duvorna. De ringer åtminstone.
    Ryggen är slut.|Vad har hänt?|Åttio år av folk som du.`,
  bygg: `Jag har rast.|Hur länge då?|Sedan nittiotre.
    Det där taket har jag byggt.|Det läcker.|Det är du som läcker.
    Det blir klart till fredag.|Vilken fredag?|Fråga inte så dumt.
    Hjälmen räddade mitt liv.|Vad hände?|Frun kastade en gryta.
    Vi hittade ett skelett i grunden.|Ringde ni någon?|Vi gjuter fort, vi.
    Det är inte mitt fel.|Vad då?|Vi börjar där.`,
  ung: `Fula skor.|De är nya.|Ännu värre.
    Spring fortare nästa gång.|Såg du mig?|Alla såg dig. Vi skrattade.
    Du luktar pappa.|Din pappa?|Allas pappa.
    Min lärare blev uppäten.|Sorgligt.|Provet blev inställt. Tack Gud.
    Vad är du, femtio?|Trettiotvå.|Samma sak.
    Jag har filmat när du dog.|När då?|Alla gångerna.`,
  sjal: `Jag var före dig i kön.|Det finns ingen kö.|Inte med den attityden.
    Du luktar surströmming.|Det är min parfym.|Det märks.
    Jag har sett dig springa.|Imponerad?|Jag har sett kylskåp springa bättre.
    Min syster gifte sig med en tandläkare.|Bra för henne.|Han åt upp henne. Fina tänder.
    Hjälp mig med påsen.|Vad är i den?|Då bär jag själv.
    Jag drömde om dig.|Vad gjorde jag?|Rann.`,
  kontor: `Jag sitter i möte.|Du står i en affär.|Mejla mig.
    Har du bokat tid?|För vad?|För att störa mig.
    Jag har utmattning.|Vila då.|Jag har inte tid förrän i juni.
    Vi får ta det efter apokalypsen.|När är den slut?|Q tre.
    Min kollega åt en kollega.|Vad sa chefen?|Bra initiativ.
    Slipsen håller ihop mig.|Hur då?|Bokstavligen. Dra inte.`,
  mamma: `Tyst, barnen sover.|Vilka barn?|De som du väckte.
    Torka av fötterna.|Det är blod.|Jag frågade inte.
    Har du ätit i dag?|En korv.|Ingen vill ha dig, förstår jag.
    Jag har inte sovit sedan nittio.|Barnen?|Nej, ilskan.
    Vet din mamma var du är?|Nej.|Hon låter smart.
    Jag räknar till tre.|Och sedan?|Ingen har överlevt till tre.`,
  arg: `VAD VILL DU?|Bara säga hej.|HEJ? HEJ? VAD ÄR DET FÖR BRA MED DET?
    DU SITTER I MIN SOL!|Vi är inomhus.|JUST DET! VEMS FEL ÄR DET?
    ÖLEN KOSTAR FEMTIOFEM SPÄNN!|Det är ju en pub.|NITTIOTRE KOSTADE DEN TJUGO! TJUGO!
    HELA LIVET! HELA JÄVLA LIVET!|Vad är det med livet?|DET TAR ALDRIG SLUT!
    BUSSEN! ETTHUNDRANITTON! ALDRIG I TID!|Det finns inga förare. De är zombies.|DET VAR DE FÖRUT OCKSÅ!
    UNGDOMAR! OVERALLER! MUSIK!|Du är alldeles röd i ansiktet.|JAG ÄR INTE RÖD! DU ÄR RÖD!
    TA AV DIG MÖSSAN INOMHUS!|Du har ju mössa.|MIN ÄR ARG!
    VET DU VAD SOM ÄR FEL MED VÄLLINGBY?|Zombierna?|NEJ! ALLT ANNAT!
    DUVORNA! DE VET NÅGOT!|Vad vet de?|DE SVARAR INTE! DET ÄR DET SOM ÄR FEL!
    JAG FYLLDE ÅR I TISDAGS!|Grattis!|INGEN KOM! JAG HADE LÅST DÖRREN!
    LÄKAREN SA ATT JAG SKA TA DET LUGNT!|Gör det då.|JAG ÄR LUGN! DET HÄR ÄR LUGN!
    SOMMARTID! VEM BAD OM DEN?|Bönderna?|VILKA BÖNDER? NÄMN EN!
    JAG HAR SKRIVIT TILL KUNGEN!|Vad svarade han?|HAN TACKADE! FEGT!
    EN ZOMBIE SATT PÅ MIN STOL!|Vad gjorde du?|JAG SKREK! HAN FLYTTADE TILL HÄSSELBY!`,
  // the town is free, and they are nearly friendly
  fest: `De är borta! Allihop!|Tack vare mig.|Tack vare att du hade tur.
    Jag dansar av glädje.|Det ser ut som kramp.|Det är båda.
    Du räddade oss.|Det var så lite.|Ja, det tyckte vi med.
    Kan du göra en vindmölla?|Nej.|Tråkmåns. Rädda världen kan han.
    Jag har inte dansat sedan 1987.|Det syns.|Du syns också. Tyvärr.
    Tant vann förra rundan.|Mot vem?|Mot sin höft.
    Min granne var en zombie.|Var?|Nu är han bara tråkig.
    I dag är allt gratis.|Verkligen?|Nej. Men du trodde det.
    Kramas får du göra med någon annan.|Jag bad inte om det.|Bra. Du luktar strid.
    Du blir nog staty.|På riktigt?|Duvorna behöver någonstans att sitta.
    Vem vinner tävlingen?|Han på huvudet.|Han ramlade bara.
    Jag snurrade på huvudet.|Imponerande.|Jag halkade. Säg inget.`,
  out: `Jag tar luft. Du förstör den.|Är det inte farligt här?|Bara sedan du kom.
    Gå inte in. Det är fullt.|Det är ju tomt.|Fullt av folk som slipper dig.
    Ser jag en zombie så springer jag in.|Och jag då?|Du blir kvar. Det är planen.
    Himlen är lila i dag.|Det är strålningen.|Den gör dig smalare. Stå kvar.
    Jag röker inte.|Det ryker ju.|Det är jag.
    Fin kväll.|Folk äter varandra.|De har i alla fall någon.
    Stå inte så nära.|Smittar du?|Nej. Jag skäms.
    Han där nere vinkade.|Vilken?|Armen. Den låg för sig själv.
    Jag väntar på bussen.|Den går inte.|Bra. Jag vill ingenstans.`,
  // everybody has a bit of this
  all: `Har du en tia?|Till vad?|Jag samlar på besvikelser.
    Du har något på kinden.|Var?|Resten av ansiktet.
    Jag gillar dig.|Tack!|Jag övade på en lögn.
    Såg du månen?|Ja.|Den såg dig. Den vände sig om.
    Jag har gett upp hoppet.|När?|När du kom in.
    Får jag säga en sak?|Visst.|Nej, jag orkar inte.
    Allt ordnar sig.|Tror du det?|Nej, jag läste det på en mugg.
    Min terapeut blev zombie.|Vad sa han?|Samma sak som förut.
    De döda är trevligare.|De äter folk.|De lyssnar först.
    Hur mår du?|Bra, tack.|Det var ingen riktig fråga.
    Jag bet en zombie.|Va?|Han blev som jag. Stackarn.
    Tror du på livet efter döden?|De går ju där ute.|Det var det jag var rädd för.
    Jag har slutat räkna dagarna.|Varför?|De räknade tillbaka.
    Du är vår enda chans.|Jag vet.|Det är därför jag gråter.
    Jag hör röster.|Vad säger de?|De frågar när du går.
    Lukta på min hand.|Nej.|Klokt. Jag vet inte heller vems den är.`
});
// ---- the first time at the counter: a real piece of advice
export const TIP = book({
  pressbyran: `Köp något eller gå.|Det är zombies där ute.|Då stänger du dörren efter dig.`,
  espresso: `Nej, vi har inte havremjölk.|Jag sa inget.|Slå på en bil så går de efter larmet. Gå efter den du med.`,
  interflora: `Rör inte blommorna.|Något tips?|De blinda ser inget men hör allt. Så håll tyst.`,
  olearys: `Du får inget att dricka.|Hur slår man Stinsen?|Parera tills han går ner på knä. Sen har du bråttom.`,
  jmtobak: `Det kostar 5,99 hektot.|Världen har gått under.|Då blir det 6,99.`,
  tegel: `Skriv upp dig på listan.|Något tips?|Göm dig inte på scenen. Där syns man. Det är hela idén.`,
  bio: `Är du ensam?|Något tips?|Salongen har två ingångar. Är du jagad, spring runt duken.`,
  baron: `Bry dig inte om honom.|Är han alltid så där?|Nej. Idag är han på bra humör.`,
  nostalgi: `Fingrarna bort från hyllan.|Har du något att slå med?|Det ligger skräp på stan. Ta ett, lämna ditt. Jag städar inte.`,
  clas: `Vi har rast. Alltid.|Något tips?|Slå på en bil så tjuter larmet. Då springer de dit, inte hit.`,
  kjell: `Du har säkert tappat kvittot.|Något tips?|Håll dig i mörkret så syns du inte. Skönt för alla.`,
  stadium: `Du ser otränad ut.|Jag springer ju jämt.|Spring och tryck k:C så glider du. Snyggare än så blir det inte.`
});
// ---- the armed ones, by name
export const ARMED = book({
  'JÄGAREN': `Jag jagar älg.|I Vällingby?|Den jagade mig först.
    Du trampar som en ko.|Tack.|Kor är tystare.
    Har du licens på det där?|Har du?|Den åt de upp.
    Jag har en älg på väggen.|Fint.|Den blinkade i morse.
    Min hund blev zombie.|Vad gjorde du?|Han går fint i koppel nu.
    Jag äter det jag skjuter.|Även zombier?|Man får koka länge.
    Skogen talar till mig.|Vad säger den?|Hyran är försenad.
    Ligg i ett dike i nio timmar.|Varför?|Du behöver tänka på vem du är.`,
  'MORMODERN': `Stå rak när jag pratar.|Är den laddad?|Det märker du.
    Jag ska bara köpa garn.|Med hagelgevär?|Det är dyrt garn.
    Du är för mager.|Jag springer mycket.|Fega gör det.
    Jag stickade en tröja till en zombie.|Passade den?|Efter att jag tagit armen.
    Vill du ha en karamell?|Ja, tack.|Den är från morfar. Ur fickan. Ur kistan.
    Jag har åtta barnbarn.|Så trevligt.|Sju. Jag råkade ladda om.
    Kom och hälsa på någon gång.|Vad bjuds det på?|Kaffe. Sedan gräver du.
    Pussa mormor på kinden.|Nej tack.|Klick, sa det i geväret.`,
  'VÄKTAREN': `Legitimation.|Jag räddar staden.|Så ser du inte ut på bilden.
    Ingen springer här.|De döda springer.|De har tillstånd.
    Jag får tolv spänn i timmen.|För det här?|Före skatt.
    Jag har sett allt på kamerorna.|Allt?|Du petar dig i näsan bakom Coop.
    Jag ville bli polis.|Vad hände?|Jag kunde stava.
    Ställ dig mot väggen.|Varför?|Du är i vägen för min utsikt.
    Tre personer har rymt i natt.|Varifrån?|Bårhuset. Jag skrev ut dem.
    Jag bär vapen men inget ansvar.|Är det lagligt?|Fråga mitt ansvar.`,
  'BUDET': `En pizza till Baronen.|Är den varm?|Den var det i tisdags.
    Dörrkoden, tack.|Jag bor inte här.|Det syns på skorna.
    Dricks?|Nej.|Då såg jag inga zombies bakom dig.
    Någon beställde ett finger.|En fingerbiff?|Jag sa vad jag sa.
    Jag har fått en stjärna.|För vad?|Kunden levde. Han var besviken.
    Appen säger att du är död.|Det är jag inte.|Appen har aldrig fel.
    Jag åt en bit av pizzan.|Bara en?|En bit var kvar.
    Kunden åt upp min cykel.|Var han hungrig?|Han gav fem stjärnor.`,
  'JÄGARENS BROR': `Har du sett min bror?|Ja.|Säg inget mer.
    Han sköt sämre än jag.|Säkert?|Han är ju död.
    Jag ärvde stugan.|Fin?|Det bor en älg i den. Vi delar säng.
    Mamma tyckte bäst om honom.|Usch.|Nu har hon inget val.
    Vi var tvillingar.|Ni är inte lika.|Inte längre.`,
  'FARMODERN': `Mormor sköt alltid snett.|Beklagar.|Jag fick geväret.
    Nu är det jag som köper garn.|Samma garn?|Hennes var fult.
    Hon och jag delade på en karl.|Vem fick honom?|Hon tog överdelen.
    Jag bakar i morgon.|Vad då?|Beror på vem som kommer.
    Jag är snällare än mormor.|Skönt.|Jag varnar först. Det var det.`,
  'VIKARIEN': `Jag hoppar in i dag.|Var är den ordinarie?|Sjuk. Väldigt.
    Elva spänn i timmen.|Den förra fick tolv.|Den förra fick mer än så.
    Jag har ingen utbildning.|Det syns.|Pistolen är också vikarie.
    Uniformen var varm när jag fick den.|Varm?|Och lite blöt.
    Vad gör den här knappen?|Rör den inte!|För sent. Hej då, Råcksta.`,
  'NYA BUDET': `Den förra blev sen.|Hur sen?|Kommer inte.
    Jag tog över rutten.|Går det bra?|Den slutar i en mage.
    Jag har hans telefon.|Ringer någon?|Hans mamma. Jag låtsas vara han.
    Sushi till Solursgången.|Den luktar.|Den levde när jag fick den.
    Jag cyklar mot rött.|Finns det något annat?|Inte på handtagen.`
});
// everyone's own first, then what is common, a little of each, from a different place in the list for every person
export function planTalk(own, kind, i) { const a = [...own || []], b = [...KINDS[kind] || KINDS.staff], c = KINDS.all, out = []; const turn = (l, k) => l.slice(k % l.length).concat(l.slice(0, k % l.length)), B = turn(b, i * 3), C = turn(c, i * 5); while (a.length || B.length) { out.push(...a.splice(0, 2)); if (B.length) out.push(B.shift()); if (C.length) out.push(C.shift()); } return out.concat(C); }
export const all = () => [OWN, KINDS, TIP, ARMED].flatMap(o => Object.values(o)).flat();

// to the one who has just shot at them, while the white flag is still up. SLAG is for those he has hit with the club instead
export const ARGA = talk(`Du sköt på mig! Är du blind eller bara dum?|Lite av varje.|Det syns på kläderna.
  Ser jag död ut?|Ärligt talat?|Svara inte på det!
  Tack för kulan. Jag hade önskat mig strumpor.|Till jul kanske.|Du är inte bjuden.
  Grattis, du missade någon som står STILL.|Jag blev nervös.|DU blev nervös?!
  Varför sköt du mig?!|Du såg misstänkt ut.|Jag står och ANDAS!
  Zombies är de gröna, ditt geni.|Alla är lite gröna här.|Det är lysrören!
  Jag överlevde bomben. Och så kommer du.|Förlåt.|Bomben bad också om ursäkt.
  Fin hjälte vi fick. Skjuter kunderna.|Det var ett varningsskott.|Varning för vad? Dig?
  Vad har jag gjort dig?!|Inget än.|Då väntar man, idiot!
  Se, en vit flagga. Ska jag stava den åt dig?|Gärna.|D, U, M. Dum.
  Det där var min favoritjacka!|Den är hel.|Den är KRÄNKT!
  Siktar du med ögonen eller med röven?|Det varierar.|Det märks.
  Jaha. Och vem ska städa om du träffar?|Någon annan.|Typiskt din generation.
  Vet du vad en kula kostar? Slösa på dig själv!|Hårt sagt.|Du SKÖT mig nyss!
  Du kunde ha dödat mig!|Men det gjorde jag inte.|Vill du ha en medalj?
  Jag ringer polisen!|Han är en zombie.|Han lyssnar bättre än du!
  Min puls är tvåhundra, ditt as.|Bra kondition.|Jag har pacemaker!
  Var det för min frisyr?|Delvis.|Säg det då! Skjut inte!
  Skjuter du på allt som rör sig?|Du stod still.|Ännu värre!
  Åh, en man med pistol. Så originellt.|Jag har hagelgevär också.|Så klart du har.
  Nästa gång kan du väl säga hej?|Hej.|FÖR SENT!
  Jag trodde att zombierna var de korkade.|Det är de.|De har aldrig skjutit mig.
  Du har skrämt bort min sista hjärncell.|Var bor den nu?|Inte hos dig i alla fall.
  Bra jobbat. Vill du sparka på en duva också?|Finns det någon?|Gå härifrån!`);
export const SLAG = talk(`Aj! Slog du mig med ett TRÄ?|Det låg nära till hands.|Det gör min fot också!
  Var det där en hälsning?|En kort en.|Mina hälsningar brukar inte svullna.
  Slår du folk ofta?|Bara på vardagar.|Det är söndag!
  Mamma hade rätt om folk i mjukisbyxor.|Vad sa hon?|Precis det här!
  Jag har ryggskott, ditt monster!|Nu har du två.|Det var inte roligt.
  Känner du dig stark nu?|Lite.|Du slog en obeväpnad i keps!
  Jag har betalat skatt i fyrtio år för det här?|Tack.|Jag vill ha tillbaka den!
  Slå på de döda! De klagar inte!|Du klagar jättebra.|Jag har knappt börjat!`);

// when he has died and wakes up beside the one he last saved with. They fetched him back, and they will never let him forget it.
// By save point: Gunilla (every third part is Amina's), Marisol the runner, Britt-Marie who cleans, Ebele who has no time
export const DOD = [talk(`Vi hämtade tillbaka dig. Igen.|Tack.|Tacka inte. Vi drog lott och förlorade.
  Du var död. Det klädde dig.|Hur fick ni liv i mig?|Gunilla sjöng. Du vaknade i protest.
  Välkommen tillbaka från döden.|Hur var jag?|Tyst. Vi saknar det redan.
  Jag blåste liv i dig. Mun mot mun.|Åh nej.|Det var värre för henne.
  Vi släpade hem dig i benen.|Därför har jag ont i huvudet?|Nej, det är tomrummet.
  Vi röstade om att väcka dig.|Och?|Ett ja och ett nej. Hunden avgjorde.
  Döden ringde. Den vill inte ha dig.|Vad sa ni?|Att vi inte har något kvitto.
  Tre minuter död. Nytt rekord?|Räknar ni?|Vi har en bingobricka.
  Amina startade ditt hjärta med startkablar.|Fungerar det?|På en Volvo, ja.
  Du dog. Vi fick laga dig. Som vanligt.|Med vad?|Tejp och låga förväntningar.`),
talk(`Jag sprang och hämtade din själ. Den satt på en bänk.|Vad gjorde den?|Flåsade. Efter tjugo meter.
  Du dog långsammare än du springer. Imponerande.|Tack för att du väckte mig.|Jag behövde något att skratta åt.
  Jag tryckte på ditt bröst i tio minuter.|Du räddade mig!|Nej, det var mitt armpass.
  Vet du vem som drog dig ur döden?|Du?|Rätt. Första rätta svaret i dag.
  Döden hann ikapp dig. Döden går med rullator!|Den lurade mig.|Den vinkade först!
  Upp och hoppa, liket!|Hur länge var jag borta?|Fyra varv. Jag sprang runt dig.
  Jag gav dig en örfil så vaknade du.|En?|Den första hjälpte. De andra var till mig.
  Tillbaka från döden, och ändå så blek.|Jag var ju död.|Skyll inte på det. Du såg ut så förut.`),
talk(`Jag väckte dig från de döda. Med fönsterputs.|Smakar det därför så här?|Du var smutsig inuti också.
  Dog du med skorna på? På min nytvättade gata?|Förlåt.|Jag tog tillbaka dig för att skura.
  Jag vände på dig. Då började du andas.|Tack, Britt-Marie.|Jag letade efter växel.
  Du låg och dog mitt i vägen. Hur tänkte du?|Jag tänkte inte.|Nej, det syntes när jag tittade in.
  Himlen skickade tillbaka dig.|Varför då?|Du hade inte torkat av fötterna.
  Jag dammsög dig så hjärtat startade.|Går det?|Jag tömde påsen också. Där var ditt mod.
  Välkommen tillbaka. Du har blod på kragen.|Jag dog!|Kallt vatten och salt. Sluta gnäll.
  Jag bad en bön för dig.|Vad fint.|Den handlade om en annan. Men du vaknade.`),
talk(`Jag drog dig ur döden. Det tog hela lunchen.|Tack.|Du är skyldig mig en smörgås.
  Du är vid liv. Varsågod. Nästa!|Var jag verkligen död?|Ja. Du var bättre på det än på det här.
  Jag sa åt döden att släppa dig.|Och den lydde?|Alla lyder mig. Utom du.
  Upp. Jag väcker inte folk gratis.|Vad kostar det?|Din värdighet. Den räckte nästan.
  Du dog. Jag suckade. Du vaknade.|Suckade du liv i mig?|Det var en mycket besviken suck.
  Tredje gången gillt, brukar man säga.|Är det tredje gången?|Jag slutade räkna. Och bry mig.
  Jag bad förfäderna om en hjälte.|Och fick mig?|De har börjat skämta med mig.
  Du såg så fridfull ut som död.|Varför väckte du mig då?|Avund.`)];
// in front of the hatch: Korv-Göte himself, and the one who has taken over for him when you are Göte
export const DODGRILL = talk(`Du låg och dog framför min lucka.|Tack för att du drog hit mig.|Du skrämde kunderna. Alla noll.
  Jag väckte dig med stekspaden.|Därför luktar jag lök?|Nej, så luktade du innan.
  Du var död i fyra minuter.|Ringde du ambulansen?|Jag har korv på grillen. Man prioriterar.
  Vakna. Du ligger på min senapslinje.|Din vad?|Kön. Ställ dig i den eller gå.
  Jag gav dig mun mot mun.|Med senap?|Var glad att det inte var ketchup.
  Döden kom förbi och köpte en läsk.|Och mig då?|Dig lämnade han i pant.
  Du dog nära min grill. Det drar ner betyget.|Förlåt.|En stjärna. Det stod så om dig också.
  Jag trodde du var en köttbit.|Vad fick dig att ändra dig?|Du såg för seg ut.`),
DODVIK = talk(`Chefen! Du låg död på uteserveringen.|Hur går det med grillen?|Bättre när du var död.
  Jag väckte dig med friteringskorgen.|Det förklarar rutorna i ansiktet.|De klär dig.
  Du dog mitt i lunchrusningen.|Kom det någon?|En hund. Den sniffade och gick.
  Får jag ut lönen nu när du lever?|Nej.|Då skulle jag ha låtit dig ligga.
  Du var borta. Jag höjde priserna.|Och kunderna?|De dog också.`);

// what killed him, if it is something to be ashamed of
export const DODAV = book({
  polis: `Slagen av en polis med batong. Klassiskt.|Han är fyra meter lång!|Därför syns han på håll, geni.
    Polisen tog dig. Vi betalade borgen.|Hur mycket?|En bulle. Vi fick tillbaka på den.`,
  ra: `Du blev dödad av en älg.|Det var Skogsrået!|Älg med extra steg.
    Han stångade dig ihjäl. Vi plockade barr i en timme.|Tack för det.|Du doftar i alla fall gott nu.`,
  chef: `Ihjälslagen i mataffären. Pinsamt.|Det var mörkt!|Du låg på extrapris när vi hittade dig.
    Butikschefen gjorde köttfärs av dig.|Och ni satte ihop mig?|Ungefär. Räkna inte tårna.`,
  vagnvakt: `Påkörd av en kundvagn. I din ålder.|Det var fem stycken!|Då kunde du ha handlat.
    Vagnvakten tog dig. För en tia.|Jag hade ingen tia.|Nej. Och nu har du inga ben.`,
  styrelsen: `Styrelsen röstade om dig. Tre mot noll.|Fick jag inte rösta?|Du var död. Det räknas som frånvaro.
    En bil i huvudet. Du som inte ens har körkort.|Den kom uppifrån!|Den var felparkerad. Precis som du.`,
  grannfru: `Grannfrun högg dig i två.|Vilken bit är jag?|Den fula.
    Du gick på hennes gräs.|Det är kommunens gräs.|Säg det till yxan.`,
  galt: `Du blev uppäten av julskinkan.|Den var större än på bilden!|Du också. Innan.
    En gris föll på dig. Från himlen.|Varför flög den?|Varför stod du kvar?`,
  stins: `Stinsen tog dig. Du missade tåget också.|Vilket tåg?|Det till himlen. Vi drog av dig.
    Dödad med en spade. Han hade börjat gräva.|Ni hann i tid?|Vi övervägde att låta honom bli klar.`,
  hund: `Du dog av en hund.|Den var stor.|Den viftade på svansen när vi hämtade dig.`,
  mas: `Dödad av en MÅS?|Den kom uppifrån.|Vi fick jaga bort den. Den ville ha pommes.
    En fågel tog livet av dig. En fågel.|Säg det inte till någon.|Vi har redan satt upp lappar.`,
  gast: `Den där zombien är långsammare än min mormor.|Den överraskade mig.|Mormor är också död. Hon vinner ändå.
    Du blev biten av en som inte kan knyta skorna.|De var flera!|Tillsammans har de en halv hjärna.`,
  blind: `Du blev tagen av en som är BLIND.|Den hörde mig.|Hela Hässelby hörde dig.`,
  jatte: `Han är tjock som en buss. Du såg honom inte?|Han kom fort.|Bussar gör det. Man kliver åt sidan.`,
  plank: `Nedsparkad av en som inte ens har biljett.|Han hoppade över spärren!|Det gör alla. Du är den första som dog av det.`,
  kassa: `Dödad av en burk krossade tomater.|Hon kastade hårt!|Den var på extrapris. Precis som du.`,
  krypa: `Nedragen under en bil.|Det kom en hand!|Och du klev närmare för att titta. Såklart.`,
  mossa: `Du blev dödad av en buske.|Det var en svampplockare!|En buske med korg. Mycket bättre.`,
  rulla: `Du blev påkörd av en rullator.|Hon hade bråttom!|I två kilometer i timmen. Du hann inte undan.`,
  spark: `Överkörd av en elsparkcykel.|Han kom från ingenstans!|Han kom rakt fram. Man tar ett steg åt sidan.`,
  full: `Han var full, och du förlorade.|Han slog åt alla håll!|Och träffade ändå. Imponerande av er båda.`,
  skold: `Du slog på en sköld tills du dog.|Den satt i vägen.|Han har en baksida också. Den är helt oskyddad.
    Du bankade på skölden som en brevbärare.|Den går ju inte sönder!|Slå underifrån med k:V , så flyger den av honom.`
});
// he dies again and again: somewhere between the insults there is some good advice. The third part is the advice (at the square it is Amina who says it)
export const RAD = book({
  parry: `Du parerar med ansiktet. Det syns.|Hur ska jag göra då?|Vänta tills vapnet glimmar vitt. Tryck k:Space då. Inte innan.
    Du dör som om du fick betalt för det.|Han slår ju hela tiden!|Då glimmar det hela tiden. Tryck k:Space vid glimten, geni.
    Jag har sett dörrar som försvarar sig bättre.|Vad gör de?|De väntar. När det glimmar trycker du k:Space , så studsar slaget.`,
  glid: `Du står still när du skjuter. Som en papperskorg.|Vad ska jag göra då?|Spring med k:Shift , tryck k:C så glider du. Sikta m:r och skjut m:l på vägen.
    De äter dig för att du står kvar.|Jag siktar!|Sikta när du glider. k:Shift och k:C , sedan m:r och m:l . Då går allt långsammare.
    Vet du varför jag aldrig dör?|Du är för elak?|Jag rör på mig. Spring k:Shift , glid k:C och skjut med m:l . Prova.`,
  slag: `Du går fram till dem och väntar. Är det en kö?|Vad ska jag göra då?|Spring med k:Shift och slå med m:l i farten. Spring sedan vidare.
    Du slåss som en brevlåda.|Hur slåss en brevlåda?|Den står kvar. Spring med k:Shift och tryck m:l när du är nära.`,
  dojo: `Jag säger det snällt. Du behöver hjälp.|Var det där snällt?|Gå och träna. k:Esc , till startsidan och Träning. Där dör ingen. Inte ens du.
    Så här kan vi inte ha det. Min rygg håller inte.|Vad föreslår du?|Träning. Tryck k:Esc , så ligger den på startsidan. Gunilla har köpt ninjakläder.
    Du dör oftare än jag dricker kaffe.|Vad ska jag göra?|Tryck k:Esc , gå till startsidan och välj Träning. Säg inte att vi känner varandra.`
});
// dead again almost at once: they do not even bother to be nasty at length
export const REDAN = `Redan?|Jag hann inte ens sätta mig.|Du skämtar.|Nej. Bara nej.|Du lever för att irritera mig.|Snabbt jobbat.|Jag hade just torkat av mig.|Nästa gång får du ligga.|Ska vi skaffa dig en säng här?|Döden har bett om en paus.`.split('|');

// they keep count, boss by boss. {b} who it was, {n} how many times running ({N} first in a sentence), {h} how many blows he landed, {s} how many seconds he lived, {p} how much is left of the boss in per cent
export const STAT = book({
  // not one blow landed
  noll: `Du träffade {b} noll gånger. Noll.|Jag värmde upp.|Han vet inte ens att du var där.
    Vet du hur många gånger du träffade?|Några?|Vi räknade tillsammans. Det gick fort.
    {b} har inte en skråma.|Inte en enda?|Han undrar vem som hejade på honom.
    Du slog i luften hela tiden.|Luften började.|Luften vann också.
    Inte en träff. Hade du ögonen öppna?|Ett av dem.|Fel öga.`,
  // again, and again
  rad: `{N} gånger i rad mot {b}.|Jag lär mig.|Det gör han också. Han lär sig fortare.
    {n} förluster på raken. Vi har en tavla nu.|Vad står det på den?|Ditt namn och {n} streck.
    {b} {n}, du noll.|Det är inte avgjort.|Säg det till de andra liken av dig.
    Jag har hämtat dig hos {b} {n} gånger.|Hittar du dit?|Jag har börjat gå i sömnen.
    {N} gånger. Vill du ha klippkort?|Vad får man?|Den tionde döden är gratis.
    Samma boss, {n} gånger.|Nästa gång tar jag honom.|Det sa du {n} gånger också.`,
  // five or more
  många: `{N} gånger i rad. {b} har börjat sakna dig.|Fint av honom.|Han frågar när du kommer på fika.
    {N} gånger. Det är inte otur längre.|Vad är det då?|En personlighet.
    Vi slår vad om dig nu. {N} gånger i rad.|Vem vinner?|{b}. Han satsar på sig själv.
    {b} skickade blommor. {N} buketter.|Vad stod det på kortet?|Samma tid i morgon?`,
  // hardly there before it was over
  kort: `Du levde i {s} sekunder.|Det kändes längre.|Inte för oss. Vi hann inte sätta oss.
    {s} sekunder mot {b}. Jag kokar ägg längre.|Löskokta?|Råa. Som du.
    Det tog längre tid att hämta dig än att döda dig.|Hur lång tid?|{s} sekunder. Jag tog tid.`,
  // one or two or three
  få: `Du fick in {h}. Sen dog du.|De satt bra!|{b} trodde att det var en mygga.
    {b} fick {h} av dig. Du fick resten.|Det var jämnt.|Han har {p} procent kvar, geni.`,
  // so close
  nära: `{b} hade {p} procent kvar.|Så nära!|Nära räknas i boule. Du är inte bjuden.
    Bara {p} procent till. Och du dog ändå.|Säg inget mer.|{P} procent. {P}. Ynka. Procent.
    Han kunde knappt stå. Och du föll först.|Hur mycket var det kvar?|{p} procent. Jag mätte med linjal.`,
  // anything else
  kvar: `{b} har {p} procent kvar. Du har noll.|Jag tog en del i alla fall.|Han kallar det för ett bad.
    Du fick in {h}. Han träffade bättre.|Hur mycket är kvar av honom?|{p} procent. Av dig fick vi leta.`
});
export const TAL = 'noll en två tre fyra fem sex sju åtta nio tio elva tolv'.split(' '), VEM = { polis: 'Polisen', ra: 'Skogsrået', chef: 'Chefen', vagnvakt: 'Vagnvakten', styrelsen: 'Styrelsen', grannfru: 'Grannfrun', galt: 'Vildsvinet', stins: 'Stinsen' };
