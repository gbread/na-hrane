/* Databáze cvičení. Formát:
   = Skupina
   # id | úroveň 1-3 | minuty | c = cyklické, - = jednorázové | název | cíl | dávka
   > fáze | pokyn | váha na levé v % | bod tlaku pata 0 – špička 100 (nebo levá/pravá) | postoj | pohyb
   ! chyba; chyba
   ? tip
   Pohyb: "délka stočení° L.. R.." (x od osy těla; >  odkud kam; ~ vyboulení; :I :O :F :T hrana),
   b = vzad, r = rotace těla, c = špička obratu, ^ = vytočení nohou, k = kužel, p = puk, air = let */
const SRC = {};

SRC.zaklady = String.raw`
= Postoj a první kroky
#zakladni-postoj|1|3|-|Základní postoj|Najít stabilní polohu, ze které vychází všechno ostatní.|5× 20 s u mantinelu i bez něj
>Postav se|Chodidla na šířku boků, nože rovnoběžně, celá čepel na ledě.|50|50|up|0 0 L-9 R9
>Pokrč kolena|Kolena tlač dopředu nad špičky, kotníky ohni v botě. Záda rovná, pohled před sebe.|50|50|st|0 0 L-9 R9
>Najdi střed|Zhoupni se jemně na špičky a na paty a zastav přesně uprostřed nože.|50|55|st|0 0 L-9 R9
!Propnutá kolena; Pohled na nohy; Předklon z pasu místo pokrčení kolen
?Když ti někdo lehce strčí do ramen a nepohne s tebou, stojíš správně.
#pad-a-vstavani|1|4|-|Bezpečný pád a vstávání|Umět padat bez zranění a rychle vstát.|6× na každou stranu
>Snížit těžiště|Jakmile ztrácíš rovnováhu, jdi do dřepu. Čím níž, tím měkčí pád.|60|45|dq|40 0 L-9 R9
>Pád na bok|Vysedni doprava a dosedni na bok pravého stehna a hýždě. Ruce v pěst k tělu, brada na hrudník, nože drž nad ledem.|60|45|fall|40 0 zna_boku_stehna_a_hýždi
>Na všechny čtyři|Počkej, až dojedeš. Přetoč se na kolena a opři se rukama před sebou.|60|50|kn|0 0 zna_kolenou_a_rukou
>Polož brusli|Narovnej trup a levou postav celým nožem před sebe. Ruce opři o levé koleno.|60|50|hk|0 0 L-8,26 způl_na_pravém_koleni
>Vstaň|Zatlač rukama do kolena, zvedni se přes střed levého nože a pravou přistav vedle.|60|50|st|0 0 L-9 R9
!Pád dozadu na natažené ruce; Vstávání přes špičky nožů; Dlouhé ležení na ledě
?Nejdřív si to zkus v oblečení na koberci.
#chuze-na-ledu|1|4|c|Chůze na ledě|Zvyknout si přenášet váhu z nohy na nohu.|4× délka 10 m
>Krok levou|Špičky mírně od sebe. Celou váhu přenes na levou, pravou zvedni pár centimetrů.|100|50|pass|26 0 L-7
>Krok pravou|Polož pravou celým nožem a teprve potom odlehči levou.|0|50|pass|26 0 R7
!Našlapování na špičku; Dlouhé kroky; Tělo mezi nohama místo nad stojnou nohou
?Choď jako tučňák: malé kroky, špičky ven, kolena měkká.
#skluz-na-dvou|1|4|-|Skluz na dvou nohách|Udržet klidné tělo v pohybu.|8× 10 m
>Krok levou|Rozjeď se krátkými kroky. Špičky mírně ven, tlač do levé.|100|50|pass|30 0 L-7>-11:I
>Krok pravou|Pravou polož pod tělo a odtlač se.|0|50|pass|34 0 R7>11:I
>Skluz|Srovnej nože rovnoběžně, obě nohy nesou stejně. Ruce před tělem ve výšce pasu.|50|50|st|120 0 L-9 R9
>Podřep v jízdě|Pomalu se sniž a zase zvedni, stopy zůstanou rovné.|50|50|lo|100 0 L-9 R9
!Nohy se rozjíždějí; Váha na patách; Ruce za tělem
?Dvě rovnoběžné čáry na ledě znamenají, že stojíš na plochách nožů.
#skluz-na-jedne|1|5|c|Skluz na jedné noze|Naučit se stát celým tělem nad jedním nožem.|6× na každou nohu, výdrž 3 až 5 s
>Na levé|Koleno, kyčel a rameno srovnej nad levý nůž. Pravou zvedni ke kotníku.|100|50|pass|120 0 L0
>Výměna|Polož pravou vedle a na okamžik rozlož váhu napůl.|50|50|st|40 0 L-7 R7
>Na pravé|Přesuň boky nad pravý nůž a zvedni levou.|0|50|pass|120 0 R0
>Výměna|Vrať levou na led vedle pravé.|50|50|st|40 0 L-7 R7
!Úklon trupu místo přesunu boků; Propnuté stojné koleno; Volná noha daleko od těla
?Stopa se stáčí? Kotník padá dovnitř. Zatlač do malíkové hrany, dokud se nesrovná.
#poskoky|2|3|c|Poskoky z místa a v jízdě|Jistota v kotnících a měkké dopady.|3× 10 poskoků
>Podřep|Zatlač kolena dopředu, tlak na přední polovině nože.|50|60|lo|40 0 L-9 R9
>Odraz|Nahoru přes bříška chodidel, tělo zpevněné.|0|70|air|30 0 air
>Dopad|Přistaň na obě nohy a hned pokrč kolena.|50|60|lo|40 0 L-9 R9
!Dopad na propnuté nohy; Dopad na paty; Pohled dolů
?Stačí nadskočit tak, aby se pod nože vešel list papíru.
#pruzeni|1|3|c|Pružení v kolenou|Zapamatovat si měkká kolena a tlak do holení.|3× 15
>Dolů|Tlač kolena nad špičky, holeně se opřou do jazyků bot.|50|52|lo|0 0 L-9 R9
>Nahoru|Zvedni se jen napůl, kolena se nikdy nepropnou.|50|50|st|0 0 L-9 R9
!Předklon místo pokrčení; Zvednuté paty; Zadržený dech
?Představ si, že se nad hlavou pohybuje strop a ty se ho nesmíš dotknout.
#slapani-na-miste|1|3|c|Přešlapování na místě|Najít rovnováhu nad jednou nohou.|3× 20 kroků
>Stoj na levé|Celá váha na levé, pravou zvedni ke kotníku a napočítej do dvou.|100|50|pass|0 0 L-7
>Stoj na pravé|Pravou polož celým nožem a zvedni levou.|0|50|pass|0 0 R7
!Úkrok do strany při každém kroku; Dupání; Ruce svěšené za tělem
?Zpomaluj, dokud každou nohu neudržíš tři vteřiny.
#bocni-kroky|1|4|c|Kroky stranou|Naučit se odrazit hranou a přesunout tělo do strany.|4× 5 m na každou stranu
>Odtlač pravou|Stůj bokem ke směru. Zatlač vnitřní hranou pravé a levou vykroč do strany.|0|52|pass|12 0 R12>24:I r90,90
>Přines pravou|Přenes váhu na levou a pravou přisuň vedle ní.|100|52|pass|12 0 L-13>-1 r90,90
!Křížení nohou; Špičky vytočené ven; Trup se kýve
?Nože drž rovnoběžně, na ledě zůstávají krátké čárky vedle sebe.
#kroky-pres|2|5|c|Křížné kroky z místa|Příprava na překládání bez rychlosti.|4× 5 m na každou stranu
>Pravá přes levou|Stůj na levé. Pravou zvedni a polož ji až za levou.|100|52|pass|14 0 L-7>7 r90,90
>Levá zpod pravé|Stůj na pravé. Levou protáhni zadem a polož ji dál do strany.|0|52|pass|14 0 R-7>7 r90,90
!Přenesení nohy zadem místo předem; Propnutá kolena; Pohled na špičky
?Přidrž se mantinelu a zkus to nejdřív úplně pomalu.
#dotyk-ledu|1|4|c|Dotkni se ledu v jízdě|Snížit těžiště a zase vstát bez ztráty rovnováhy.|6× na délku hřiště
>Jeď rovně|Nohy na šířku boků, pohled dopředu.|50|50|st|70 0 L-9 R9
>Dotkni se|Sedni si do dřepu a prsty se lehce dotkni ledu vedle bot.|50|50|dp|70 0 L-9 R9
>Vstaň|Tlač přes střed nožů, hlava jde nahoru první.|50|50|st|60 0 L-9 R9
!Ohnutá záda místo dřepu; Váha na špičkách; Opření celou rukou
?Pro děti polož na led plyšáky a sbírejte je za jízdy.
#od-mantinelu|1|4|-|Odstrčení od mantinelu|Zažít první dlouhý skluz bez práce nohou.|8×
>Odstrč se|Zády k mantinelu, rukama se jemně odtlač.|50|50|st|40 0 L-9 R9
>Kluž|Nehýbej se. Kolena pokrčená, ruce ve výšce pasu před tělem.|50|50|st|140 0 L-9 R9
>Dojeď|Nech se zpomalit samotným ledem.|50|50|lo|50 0 L-9 R9
!Nohy se rozjíždějí; Záklon při odstrčení; Mávání rukama
?Počítej vteřiny, než zastavíš. Čím klidnější tělo, tím delší skluz.
= Jízda vpřed
#citrony|1|5|c|Citrony (rybičky) vpřed|Získat rychlost bez zvedání nohou a pocítit vnitřní hrany.|4× délka hřiště
>Rozevři|Paty u sebe, špičky od sebe. Pokrč kolena a tlač obě nohy do stran.|50|45|lo|60 0 L-6>-32:I R6>32:I
>Stáhni|Vytoč špičky k sobě, stehny stáhni nohy zpátky a pomalu se zvedej.|50|55|st|60 0 L-6:I R6:I
!Příliš široké rozevření; Propnutá kolena; Tlak jen špičkami
?Dolů při rozevírání, nahoru při stahování. Rytmus kolen dělá rychlost.
#pulcitrony|1|5|c|Půlcitrony jednou nohou|Oddělit nohu, která veze, od nohy, která tlačí.|3× 8 na každou nohu
>Tlač pravou|Levá jede rovně a nese většinu váhy. Pravou opiš půloblouk do strany.|70|50|st|60 0 L-6 R6>34:I
>Vrať pravou|Přitáhni pravou zpět pod tělo, váha zůstává nad levou.|80|50|st|60 0 L-6 R6:I
!Boky ujíždějí za tlačící nohou; Stojná noha se stáčí; Špička tlačící nohy v ledu
?Na levé koleno si v duchu polož sklenici vody.
#kolobezka|1|5|c|Koloběžka|Naučit se odraz celým nožem do strany.|4× 8 odrazů na nohu
>Odraz pravou|Pravou vytoč do V a zatlač do strany celou vnitřní hranou.|65|50|gl|50 0 L-2 R8>36:I
>Skluz na levé|Pravou zvedni a jeď na levé, dokud neztratíš rychlost.|100|50|gl|90 0 L-2
!Odraz dozadu přes zoubky; Krátký skluz; Vzpřímený postoj
?Poslouchej led: správný odraz krájí, špatný škrábe.
#odrazy-vpred|1|6|c|Střídavé odrazy vpřed|Základní bruslařský krok s plným přenosem váhy.|6× délka hřiště
>Odraz pravou, skluz na levé|Pravou natáhni do strany. Nos, koleno a špička levé jsou v jedné svislici.|100|50|gl|100 -16 L0 R6>34:I
>Přines pravou|Vrať pravou nízko nad ledem až ke kotníku levé.|100|50|pass|50 16 L0
>Odraz levou, skluz na pravé|Levou natáhni do strany a přesuň celé boky nad pravou.|0|50|gl|100 16 R0 L-6>-34:I
>Přines levou|Vrať levou pod tělo a připrav další odraz.|0|50|pass|50 -16 R0
!Nohy se nevracejí pod tělo; Dvě nohy na ledě po celou dobu; Kývání rameny
?Mezi odrazy počítej „jedna, dva“. Delší skluz znamená lepší přenos váhy.
#drep-v-jizde|2|4|-|Hluboký dřep v jízdě|Pohyblivost kotníků a stabilní střed těla.|6× výdrž 5 s
>Najeď|Rovný skluz na obou nohách, ruce před tělem.|50|50|st|60 0 L-9 R9
>Klesni|Kolena dopředu, hýždě k patám. Váhu drž nad středem nožů.|50|50|dp|110 0 L-9 R9
>Zvedni se|Vytlač se rovnoměrně z obou nohou bez předklonu.|50|52|st|60 0 L-9 R9
!Váha na patách a pád dozadu; Kulatá záda; Kolena padají dovnitř
?Natažené ruce vpřed fungují jako protizávaží.
#kaca|2|5|-|Kačenka (jízda v dřepu na jedné)|Síla stojné nohy a rovnováha.|4× na každou nohu
>Dřep|Na dvou nohách klesni úplně dolů.|50|50|dp|60 0 L-8 R8
>Vysuň pravou|Přenes váhu na levou a pravou natáhni před sebe těsně nad led.|100|48|sd|130 0 L0
>Vrať|Pravou polož zpět a vstaň z obou nohou.|50|50|lo|50 0 L-8 R8
!Volná noha se opírá o led; Záklon; Vstávání z jedné nohy dřív, než máš sílu
?Chyť se zespodu za pravé koleno, noha se nese snáz.
#cap|1|5|c|Čáp|Prodloužit skluz na jedné noze.|4× na každou nohu
>Čáp na levé|Pravou opři patou o kotník levé a jeď rovně.|100|50|pass|110 0 L0
>Výměna|Polož pravou vedle a srovnej se.|50|50|st|35 0 L-7 R7
>Čáp na pravé|Zvedni levou a drž boky rovně.|0|50|pass|110 0 R0
>Výměna|Polož levou vedle.|50|50|st|35 0 L-7 R7
!Bok padá na stranu volné nohy; Pohled na nohu; Propnuté koleno
?Kdo ujede na jedno odražení nejdál?
#koleno-nahoru|1|4|c|Zvedání kolen v jízdě|Rychle přenášet váhu a držet trup.|4× délka hřiště
>Pravé koleno|Jeď na levé, pravé koleno zvedni do výšky boků.|100|50|tk|60 0 L0
>Levé koleno|Polož pravou, přenes váhu a zvedni levé koleno.|0|50|tk|60 0 R0
!Záklon; Rychlé cupitání bez skluzu; Stojná noha propnutá
?Koleno se na okamžik dotkne protější dlaně.
#ruce-za-zady|2|5|c|Odrazy s rukama za zády|Naučit nohy pracovat bez pomoci paží.|6× délka hřiště
>Odraz pravou|Ruce polož na bedra. Pravou vytlač do strany až do natažení.|100|48|hgx|95 -14 L0 R6>34:I
>Přines pravou|Pravou vrať nízko nad ledem pod tělo.|100|50|hgy|45 14 L0
>Odraz levou|Levou vytlač do strany, ramena zůstanou v klidu.|0|48|hgx|95 14 R0 L-6>-34:I
>Přines levou|Levou vrať pod tělo.|0|50|hgy|45 -14 R0
!Kroucení ramen; Krátký odraz; Zvedání trupu mezi odrazy
?Polož si na záda rukavici a nenech ji spadnout.
#malo-odrazu|2|5|c|Co nejméně odrazů|Vytáhnout z každého odrazu maximum.|6× délka hřiště
>Dlouhý odraz pravou|Pokrč hluboko a tlač pravou, dokud není úplně natažená.|100|50|gl|150 -14 L0 R6>38:I
>Klid|Pravou přines pomalu, nech skluz doznít.|100|50|pass|70 14 L0
>Dlouhý odraz levou|Totéž na druhou stranu.|0|50|gl|150 14 R0 L-6>-38:I
>Klid|Levou přines pomalu pod tělo.|0|50|pass|70 -14 R0
!Spěch; Odraz špičkou; Mělké pokrčení
?Spočítej odrazy na délku hřiště a příště jeden uber.
#preskoc-hole|2|5|c|Překračování holí|Zvedat nohy v jízdě a neztratit rytmus.|6× přes 5 holí
>Překroč pravou|Jeď na levé, pravé koleno zvedni a přenes nohu přes hůl.|100|52|tk|55 0 L-3
>Překroč levou|Dopadni na pravou celým nožem a hned zvedni levou.|0|52|tk|55 0 R3
>Srovnej|Mezi holemi jeď krátce na obou.|50|50|st|45 0 L-8 R8
!Skok místo kroku; Dopad na špičku; Pohled jen na hůl
?Začni čárami na ledě, hole přidej, až to půjde bez zaváhání.
#vlacek|1|5|c|Vláček ve dvojici|Zesílit odraz tlačením partnera.|4× délka hřiště, pak výměna
>Tlač pravou|Ruce na bocích partnera, kolena hluboko, pravou tlač do strany.|85|52|gl|60 -8 L-3 R6>30:I
>Přines pravou|Pravou vrať pod tělo, tlak rukama nepovoluj.|100|52|pass|30 4 L-3
>Tlač levou|Stejně dlouhý odraz levou.|15|52|gl|60 8 R3 L-6>-30:I
>Přines levou|Levou vrať pod tělo.|0|52|pass|30 -4 R3
!Tlačení rovnýma nohama; Ruce na zádech partnera; Trhavý tah
?Partner vpředu stojí na obou nohách a v pluhu lehce přibrzďuje.
#stop-hra|1|6|c|Cukr, káva, limonáda|Rozjet se a zastavit na povel.|5 her
>Rozjezd levou|Krátký odraz levou do strany.|10|52|gl|40 0 R4 L-6>-24:I
>Přines levou|Vrať ji rychle pod tělo.|0|50|pass|20 0 R4
>Rozjezd pravou|Krátký odraz pravou.|90|52|gl|40 0 L-6 R4>24:I
>Přines pravou|Vrať ji pod tělo a poslouchej povel.|100|50|pass|20 0 L-6
>Stop|Na povel rozevři paty a zastav v pluhu.|50|42|lo|35 0 L-6>-22:I R6>22:I ^26
>Zkameň|Stůj v podřepu a nehni se.|50|50|st|0 0 L-22>-8 R22>8 ^0
!Zastavení o mantinel; Napřímení při brzdění; Pozdní reakce
?Kdo se po zastavení pohne, vrací se na start.
= Brzdění
#pluh|1|5|-|Pluh (sněhulák)|První spolehlivé zastavení.|10× z pomalé jízdy
>Skluz|Jeď rovně na obou nohách, kolena pokrčená.|50|50|st|70 0 L-8 R8
>Rozevři paty|Špičky k sobě, paty tlač do stran. Nože polož téměř na plochu, jen lehce na vnitřní hrany.|50|50|lo|50 0 L-22:I R22:I ^28
>Seškrábni led|Zvyšuj tlak do pat a sedni si níž, až zastavíš.|50|42|lo|25 0 L-26:I R26:I ^34
!Kolena u sebe; Příliš velká hrana, nůž se zakousne; Předklon
?Nejdřív u mantinelu z místa odtlačuj led a dělej hromádky sněhu.
#pulpluh|1|4|-|Půlpluh jednou nohou|Přechod mezi pluhem a hokejovou brzdou.|8× na každou nohu
>Skluz|Váha hlavně nad levou, pravou předsuň o půl brusle.|65|50|st|70 0 L-6 R8
>Vytoč pravou|Patu pravé vytlač ven, špičku dovnitř, a škrábej vnitřní hranou.|60|48|lo|60 0 L-6 R16,10:I ^R-40
>Dobrzdi|Přidej tlak do pravé a drž boky rovně.|50|48|lo|25 0 L-6 R18,10:I ^R-50
!Rotace celého těla; Váha úplně na brzdící noze hned na začátku; Propnuté koleno
?Pravá noha sune led před sebou jako lopata.
#t-brzda|2|5|-|Brzda do T|Elegantní zastavení na jedné noze.|8× na každou nohu
>Skluz na levé|Jeď na levé s pokrčeným kolenem.|100|50|pass|80 0 L0
>Přilož pravou|Pravou polož kolmo za patu levé, téměř bez váhy.|85|50/50|st|50 0 L0 R0,-20:O ^R80
>Přidej tlak|Škrábej vnější hranou pravé a postupně na ni přenášej váhu.|60|50/50|st|30 0 L0 R0,-20:O ^R85
!Brzdění vnitřní hranou, trhá to koleno; Zadní noha daleko od přední; Otočení boků
?Mysli na malíkovou stranu zadní nohy, ta má škrábat.
#brzda-vzad|1|5|-|Zastavení při jízdě vzad|Bezpečně zastavit pozpátku.|10×
>Skluz vzad|Kolena pokrčená, váha na předních částech nožů.|50|62|st|80 0 L-8 R8 b
>Špičky ven|Vytoč špičky do V a tlač vnitřními hranami do ledu.|50|62|lo|45 0 L-20:I R20:I b ^-38
>Zastav|Předkloň se jen mírně a drž kolena nad špičkami.|50|65|lo|20 0 L-22:I R22:I b ^-42
!Záklon; Brzdění zoubky; Pohled dolů místo dozadu
?Písmeno V se špičkami od sebe, v jízdě vpřed přesně obráceně.
#seskrabavani|1|3|c|Seškrabávání ledu|Ucítit, jak se nůž smýká po ledě.|3× 10 na každou nohu
>Odtlač pravou|Stůj na levé. Pravou posuň do strany celou plochou nože, ať vznikne hromádka sněhu.|80|50|st|0 0 L-6 R6>26:I
>Zpět|Pravou zvedni a vrať pod tělo.|100|50|pass|0 0 L-6
!Nůž postavený kolmo se zasekne; Příliš velký tlak; Pohyb jen špičkou
?Smyk jde, když je nůž skoro naplocho. Čím větší náklon hrany, tím víc brzdí.
#brzdeni-na-znacku|2|5|c|Brzdění na značku|Odhadnout brzdnou dráhu.|8×
>Rozjezd|Rozjeď se a jeď na obou nohách.|50|50|st|80 0 L-8 R8 ^0
>Začni brzdit|Paty tlač od sebe, kolena pokrč.|50|46|lo|45 0 L-8>-20:I R8>20:I ^26
>Zastav u čáry|Zvyš tlak do pat a sedni si níž.|50|42|lo|25 0 L-20>-25:I R20>25:I ^34
>Vrať nohy|Ve stoji srovnej nohy pod boky.|50|50|st|0 0 L-25>-8 R25>8 ^0
!Brzdění až na čáře; Propnutá kolena; Záklon
?Zkus stejnou čáru z menší a větší rychlosti a porovnej, kde musíš začít.
#brzda-vzad-jedna|2|5|-|Brzda vzad jednou nohou|Zastavit jízdu vzad s volným výhledem.|8× na každou nohu
>Skluz vzad|Jeď vzad na obou, váha na předních částech nožů.|50|62|st|80 0 L-7 R7 b
>Pravou za sebe|Váhu dej na levou. Pravou natáhni za tělo a vytoč špičku ven.|75|62|st|40 0 L-3 R7>12,-20:I b ^R60
>Přitlač|Hranou pravé škrábej led a postupně na ni přenes víc váhy.|60|62|lo|35 0 L-3 R12,-22:I b ^R72
!Pád dopředu přes špičky; Pravá příliš blízko; Rovné koleno
?Noha za tělem tě drží jako opora, trup nech mírně vpředu.
= Jízda vzad
#odtlaceni-vzad|1|4|-|První skluz vzad|Zvyknout si na váhu vepředu při couvání.|8× od mantinelu
>Odtlač se|Čelem k mantinelu se rukama lehce odstrč.|50|60|st|40 0 L-8 R8 b
>Jeď vzad|Tlak na bříškách chodidel, hrudník nahoru, pohled přes rameno.|50|62|st|130 0 L-8 R8 b
!Váha na patách; Propnuté nohy; Koukání na brusle
?Paty by měly být tak lehké, že pod ně zasuneš papír.
#citrony-vzad|1|5|c|Citrony vzad|Rozjet se dozadu bez pomoci mantinelu.|4× délka hřiště
>Paty ven|Špičky k sobě, pokrč kolena a tlač paty do stran.|50|58|lo|60 0 L-6>-32:I R6>32:I b
>Paty k sobě|Stáhni paty zpět pod tělo a zvedni se.|50|62|st|60 0 L-6:I R6:I b
!Tlak přes paty; Široké rozevření; Vzpřímená kolena
?První tlak vychází z kolen, ne z ramen.
#c-odrazy-vzad|2|6|c|Oblouky C vzad|Hlavní zdroj rychlosti při jízdě vzad.|4× délka hřiště
>C pravou|Levá veze rovně. Pravou patu vytoč ven a opiš celým nožem písmeno C.|65|60|lo|75 0 L-6 R6~34:I b
>C levou|Vrať pravou pod tělo a stejný oblouk udělej levou.|35|60|lo|75 0 R6 L-6~-34:I b
!Kroucení boky; C tažené jen špičkou; Obě nohy tlačí najednou
?Začni silně u paty a dokonči tlak na bříšku chodidla.
#skluz-vzad-jedna|2|5|c|Skluz vzad na jedné noze|Stabilita potřebná pro překládání vzad i dopady skoků.|6× na každou nohu
>Na levé|Celé boky nad levou, pravá natažená před tělem.|100|62|ba|120 0 L0 b
>Výměna|Pravou polož vedle a přenes váhu.|50|60|st|40 0 L-7 R7 b
>Na pravé|Boky nad pravou, levá natažená před tělem.|0|62|ba|120 0 R0 b
>Výměna|Levou polož vedle.|50|60|st|40 0 L-7 R7 b
!Trup se láme v pase; Volná noha táhne stranou; Váha na patě
?Představ si, že couváš po laně.
#vzad-chuze|1|4|c|Chůze vzad|Rozjet se vzad vlastní silou.|4× 10 m
>Levá|Špičky mírně k sobě. Zvedni pravou a přenes váhu na levou.|100|62|pass|28 0 L-7 b
>Pravá|Polož pravou za sebe a zvedni levou.|0|62|pass|28 0 R7 b
!Váha na patách; Dlouhé kroky; Kouká se jen na nohy
?Jakmile ucítíš skluz, nech ho chvíli jet na obou nohách.
#vzad-pulcitrony|1|5|c|Půlcitrony vzad|Naučit každou nohu tlačit zvlášť.|4× délka hřiště
>Tlač pravou|Levá jede rovně vzad, pravá opíše oblouk do strany.|70|62|lo|65 0 L-7 R7>30:I b
>Přitáhni pravou|Pravou stáhni zpátky po ledě.|75|62|st|50 0 L-7 R30>7:I b
>Tlač levou|Vystřídej nohy.|30|62|lo|65 0 L-7>-30:I R7 b
>Přitáhni levou|Levou stáhni zpátky.|25|62|st|50 0 L-30>-7:I R7 b
!Stojná noha zatáčí; Rovná kolena; Předklon v pase
?Stojná noha má nechat úplně rovnou čáru.
#vzad-slalom|2|5|c|Slalom vzad na dvou nohách|Zatáčet vzad jen koleny a boky.|4× 6 kuželů
>Oblouk doprava|Kolena a boky nakloň do oblouku, dívej se přes rameno.|40|62|st|75 65 L-8 R8 b k
>Oblouk doleva|Plynule se překlop na druhé hrany.|60|62|st|75 -65 L-8 R8 b k
!Otáčení ramen; Zvedání nohou; Pohled dopředu místo vzad
?Mezi kužely se lehce zvedni, do oblouku zase klesni.
#vzad-podrep|2|4|c|Dřep v jízdě vzad|Držet váhu na přední části nožů i v nízké poloze.|5×
>Skluz vzad|Nohy na šířku boků, hrudník nahoru.|50|62|st|80 0 L-9 R9 b
>Klesni|Pomalu do dřepu, ruce natáhni před sebe.|50|60|dp|90 0 L-9 R9 b
>Zvedni se|Tlač přes přední část nožů.|50|62|st|60 0 L-9 R9 b
!Zvednuté špičky; Zakulacená záda; Rychlé zhoupnutí
?Když ti ujíždějí nohy dopředu, sedáš si příliš na paty.
= Hrany a zatáčení
#naklony-hran|1|4|c|Přelévání hran z místa|Poznat vnitřní, vnější hranu a plochu nože.|3× 10 pomalu u mantinelu
>Vnitřní hrany|Kotníky vtlač k sobě, tlak pod palci.|50|50|st|0 0 L-13:I R13:I
>Plocha|Srovnej kotníky, tlak uprostřed.|50|50|st|0 0 L-13:F R13:F
>Vnější hrany|Kotníky od sebe, tlak pod malíčky.|50|50|st|0 0 L-13:O R13:O
!Pohyb celým trupem; Propnutá kolena; Váha na patách
?Každý nůž má dvě hrany a mezi nimi žlábek. Hledej, kdy držíš na jedné z nich.
#zataceni-na-dvou|1|5|c|Slalom na dvou nohách|Zatáčet náklonem kolen, ne rameny.|6× kolem 6 kuželů
>Oblouk vpravo|Obě kolena nakloň vpravo. Víc nese levá, vnější noha.|60|50|st|85 75 L-7 R7 k
>Oblouk vlevo|Zvedni se, překlop kolena a sniž se do oblouku vlevo. Víc nese pravá.|40|50|st|85 -75 L-7 R7 k
!Zatáčení rameny; Nohy se rozjíždějí; Pohled na nejbližší kužel
?Dívej se vždy o jeden kužel dál.
#kruh-odrazy|2|5|c|Odrážení na kruhu|Držet náklon do kruhu a tlačit vnější nohou.|3 kruhy na každou stranu
>Tlač pravou|Levá jede na vnější hraně uvnitř kruhu. Pravá tlačí od středu.|75|50|gl|66 -54 L0 R12>38:I
>Skluz na levé|Pravou přines k levé, tělo zůstává nakloněné do kruhu.|100|50|pass|44 -36 L0
!Vzpřímené tělo; Vnější rameno předbíhá; Stojná noha na vnitřní hraně
?Levou ruku miř do středu kruhu, pravou po obvodu před sebe.
#prekladani-vpred|2|8|c|Překládání vpřed|Zrychlovat v oblouku.|4 kruhy na každou stranu
>Odraz vnější nohou|Levá veze na vnější hraně, pravá tlačí vnitřní hranou od středu.|75|50|gl|60 -40 L-6>0:O R6>34:I
>Přelož pravou|Váha je celá na levé. Pravou zvedni a přenes ji přes špičku levé dovnitř kruhu.|100|50|pass|36 -24 L0>6:O
>Podtlač levou|Pravá dopadla uvnitř kruhu a nese. Levá se pod tělem odtlačí vnější hranou ven z kruhu.|15|50|gl|48 -32 L6>33:O R-6>0:I
>Přitáhni levou|Jeď na pravé. Levou zvedni, přines ji za patou pravé zpátky a polož ji dovnitř kruhu.|0|50|pass|36 -24 R0>6:I
!Našlapování na špičku; Druhý odraz chybí; Boky míří ven z kruhu
?Rychlost dělá podtlačení levou. Tlač, dokud nebude noha úplně natažená.
#prekladani-vzad|3|8|c|Překládání vzad|Zrychlovat v oblouku při jízdě vzad.|4 kruhy na každou stranu
>Odraz vnější nohou|Jedeš vzad, střed kruhu máš po pravé ruce. Pravá veze, levá tlačí od středu.|25|60|gl|60 -40 R6>0:O L-6>-34:I b
>Přelož levou|Váha je celá na pravé. Levou zvedni a přenes ji přes pravou dovnitř kruhu.|0|60|pass|36 -24 R0>-6:O b
>Podtlač pravou|Levá dopadla a nese. Pravá se pod tělem odtlačí vnější hranou.|85|60|gl|48 -32 R-6>-33:O L6>0:I b
>Přitáhni pravou|Jeď na levé, pravou zvedni a vrať ji dovnitř kruhu.|100|60|pass|36 -24 L0>-6:I b
!Pohled do ledu; Krok místo tlaku; Váha na patách
?Rameny se otoč do středu kruhu a dívej se, kam jedeš.
#vnejsi-obloucky|2|6|c|Oblouky po vnějších hranách|Udržet vnější hranu na jedné noze.|4× šířka hřiště
>Levá vnější|Odraz pravou, celé tělo nakloň vlevo do oblouku.|100|50|gl|130 -130 L-6
>Pravá vnější|Na ose se odraz levou a nakloň se vpravo.|0|50|gl|130 130 R6
!Lámání v pase; Oblouk utažený rotací ramen; Krátká výdrž
?Rameno, kyčel a kotník tvoří jednu nakloněnou čáru.
#vnitrni-obloucky|2|6|c|Oblouky po vnitřních hranách|Udržet vnitřní hranu bez pádu kotníku.|4× šířka hřiště
>Pravá vnitřní|Jeď na pravé, tlak pod palcem, oblouk vlevo.|0|50|gl|130 -130 R6
>Levá vnitřní|Přešlápni na levou, tlak pod palcem, oblouk vpravo.|100|50|gl|130 130 L-6
!Vbočené koleno; Volná noha na ledě; Příliš velký náklon
?Koleno drž nad druhým prstem na noze, hranu dělá náklon celého těla.
#kruh-na-dvou|1|5|c|Kruh na dvou nohách|Udržet stálý náklon po celém kruhu.|3 kruhy na každou stranu
>Nakloň se|Celé tělo nakloň do středu kruhu, levá nese o trochu víc.|60|50|st|55 -60 L-8:O R8:I
>Drž náklon|Hlava zůstává vodorovně, pohled po kruhu dopředu.|60|50|st|55 -60 L-8:O R8:I
!Zatáčení rameny; Nohy se sbíhají; Lámání v pase
?Rozjeď se, nakloň se a nech hrany, ať zatočí samy.
#preslap-kruh|1|5|c|Přešlapování na kruhu|Zvedat nohy v náklonu bez překládání.|3 kruhy na každou stranu
>Na vnitřní noze|Jeď na vnější hraně levé, pravou zvedni.|100|50|pass|50 -45 L0
>Na vnější noze|Polož pravou vedle a jeď na její vnitřní hraně.|0|50|pass|50 -45 R12
!Tělo se narovná při výměně; Kroky ven z kruhu; Krátké cupitání
?Vydrž na každé noze stejně dlouho. Na vnější hraně to bude těžší.
= Obraty
#obrat-na-dvou|2|5|-|Obrat na dvou nohách z jízdy vpřed do jízdy vzad|Otočit se bez ztráty rychlosti.|8× na každou stranu
>Skluz vpřed|Ruce natoč proti směru obratu, kolena pokrčená.|50|50|st|80 0 L-8 R8
>Odlehči a otoč|Lehce se zvedni a váhu dej na přední část nožů. Boky otoč vlevo.|50|68|up|40 0 L-8 R8 r0,-180
>Skluz vzad|Hned pokrč kolena a zastav rotaci rameny.|50|62|st|80 0 L-8 R8 b
!Obrat přes paty; Přetočení ramen; Propnuté dojetí
?Nahoru, otoč, dolů. Bez odlehčení se nože zaseknou.
#obrat-vzad-vpred|2|5|-|Obrat z jízdy vzad do jízdy vpřed|Plynule se rozjet dopředu.|8× na každou stranu
>Skluz vzad|Podívej se přes levé rameno.|50|62|st|80 0 L-8 R8 b
>Otevři boky|Váhu přenes na pravou, ta jede dál vzad. Boky otevři vlevo a levou vytoč špičkou do směru jízdy.|0|50|pass|45 0 t R-8>0 ^R180 r180,90
>Vykroč na levou|Levou polož před sebe a přenes na ni váhu, tělo se dotočí vpřed.|100|50|pass|50 0 t L-8,10>0,0 ^L0 r90,0
>Odraz pravou|Pravá dopadla vedle, hned se odraz a rozjeď se vpřed.|90|50|gl|90 0 L0 R7>34:I
!Obrat bez pohledu; Váha zůstane mezi nohama; Obrat na propnutých nohách
?Nejdřív hlava, pak ramena, boky a nakonec brusle.
#obrat-poskokem|2|4|-|Obrat s poskokem|Odvaha a jistota před trojkami a skoky.|3× 6
>Podřep|Na obou nohách se sniž, ruce mírně vpravo.|50|58|lo|60 0 L-8 R8
>Výskok s půlobratem|Vyskoč nízko a otoč boky i ramena vlevo.|0|70|air|50 0 air r0,-180
>Dopad vzad|Přistaň na přední část nožů a pokrč kolena.|50|64|lo|80 0 L-8 R8 b
!Dopad na paty; Rotace jen rameny; Vysoký výskok
?Začni přeskokem čáry na místě.
#otocka-na-miste|1|3|c|Otočka na místě|Zvyknout si na otáčení brusle po ledě.|5× na každou stranu
>Čtvrt vlevo|Odlehči paty a otoč obě brusle o čtvrt kruhu.|50|58|st|0 0 L-8 R8 r0,-90
>Půl|Znovu odlehči a otoč o další čtvrtinu.|50|58|st|0 0 L-8 R8 r-90,-180
>Tři čtvrtě|Ruce drž před tělem, hlava vede.|50|58|st|0 0 L-8 R8 r-180,-270
>Dokonči|Vrať se čelem dopředu.|50|58|st|0 0 L-8 R8 r-270,-360
!Otáčení na patách; Pohled dolů; Nohy u sebe
?Zkus stejnou otočku na čtyři, pak na dva a nakonec na jeden pohyb.
#vpred-vzad|2|6|c|Střídání jízdy vpřed a vzad|Spojit oba obraty na dvou nohách.|4× délka hřiště
>Vpřed|Klidný skluz, kolena pokrčená.|50|50|st|70 0 L-8 R8
>Obrat vzad|Zvedni se, odlehči a otoč boky vlevo.|50|62|up|40 0 L-8 R8 r0,-180
>Vzad|Pokrč kolena a dívej se přes rameno.|50|62|st|70 0 L-8 R8 b
>Obrat vpřed|Znovu odlehči a dotoč se vlevo dopředu.|50|58|up|40 0 L-8 R8 r-180,-360
!Trhnutí rameny; Obrat na propnutých nohách; Zastavení mezi obraty
?Drž stejný rytmus: pokrč, zvedni, otoč, pokrč.
`;

SRC.hokej = String.raw`
= Postoj a hrany
#hokejovy-postoj|1|4|-|Hokejový postoj|Připravenost na pohyb do všech směrů.|5× 30 s
>Široký základ|Nohy víc než na šířku ramen, vnitřní hrany v ledu.|50|55|hs|0 0 L-15:I R15:I
>Sedni si|Kolena nad špičky, hýždě dolů, hrudník nahoru. Hůl na ledě.|50|58|hl|0 0 L-15:I R15:I
>Vydrž|Hlava nahoře, lokty před tělem, tlak na přední polovině nože.|50|58|hl|0 0 L-15:I R15:I
!Ohnutá záda; Hlava dole; Úzký postoj
?Zepředu bys měl vidět rovnou čáru koleno, špička.
#prenos-vahy-bok|1|4|c|Přenos váhy z hrany na hranu|Výbušný posun do strany.|3× 12
>Nad levou|Sedni si nad levou, pravá natažená na vnitřní hraně.|85|55|hl|0 0 L-15:I R28:I
>Přes střed|Zůstaň nízko a přesuň boky.|50|55|hl|0 0 L-20:I R20:I
>Nad pravou|Sedni si nad pravou, levou natáhni.|15|55|hl|0 0 L-28:I R15:I
!Zvedání mezi stranami; Pohyb trupu bez boků; Hůl ve vzduchu
?Hlava jede po vodorovné čáře, nepohupuje se.
#jedna-noha-hrany|3|6|c|Vlnovka na jedné noze (vnitřní a vnější hrana)|Dokonalá kontrola jednoho nože.|4× na každou nohu
>Vnější hrana|Na levé noze nakloň koleno ven, oblouk vlevo.|100|50|hp|70 -90 L0
>Vnitřní hrana|Překlop koleno dovnitř, oblouk vpravo. Zrychluj pokrčením a natažením.|100|52|hp|70 90 L0
!Pomoc druhou nohou; Tuhé koleno; Švihání rameny
?Dolů v oblouku, nahoru na překlopení. Tak získáš rychlost bez odrazu.
#carving-c|2|6|c|Střídání vnitřních hran do C|Síla vnitřní hrany při odrazu.|4× délka hřiště
>C na pravé|Celá váha na vnitřní hraně pravé, hluboký oblouk vlevo.|0|52|hg|110 -120 R0
>C na levé|Odraz z pravé, dopad na vnitřní hranu levé, oblouk vpravo.|100|52|hg|110 120 L0
!Oblouk přerušený smykem; Mělké pokrčení; Vzpřímený trup
?Na konci oblouku má být nůž kolmo na směr hřiště, odtud se odraz.
#klek-v-jizde|2|4|c|Klek v jízdě|Dostat se dolů a rychle zpátky na nohy.|6× na každou stranu
>Nízká jízda|Rozjeď se a sniž těžiště.|50|50|hl|60 0 L-9 R9
>Klekni na pravé|Pravé koleno polož na led, levá zůstává celým nožem vpředu.|60|50|hk|70 0 L-8,26 způl_na_pravém_koleni
>Vyskoč nahoru|Zatlač přes levou a hned stůj v nízkém postoji.|60|54|hl|60 0 L-9 R9
!Dopad na koleno plnou vahou; Opření o hůl; Dlouhé vstávání
?Jen s chrániči kolen. Trenér může dávat povel písknutím.
#vnejsi-carving|2|6|c|Dlouhé vnější oblouky s holí|Věřit vnější hraně v hokejovém postoji.|4× délka hřiště
>Vnější levá|Jeď na levé vnější hraně, volná noha pod tělem, hůl na ledě.|100|50|hp|120 -110 L-6
>Vnější pravá|Odraz levou a překlop se na vnější hranu pravé.|0|50|hp|120 110 R6
!Vzpřímení mezi oblouky; Rotace ramen; Volná noha na ledě
?Vnitřní rameno jde do oblouku, hlava zůstává vodorovně.
#osmicka-na-jedne|3|6|c|Osmička na jedné noze|Přejít z hrany na hranu bez odrazu druhou nohou.|3× na každou nohu
>Kruh na vnější|Levá na vnější hraně, kruh vlevo.|100|50|hp|280 -360 L0:O
>Kruh na vnitřní|Uprostřed překlop koleno a opiš kruh vpravo na vnitřní hraně.|100|50|hp|280 360 L0:I
!Dotek druhou nohou; Ztráta rychlosti v přechodu; Rovné koleno
?Rychlost získáš zhoupnutím kolene, ne máváním rukou.
= Start a rychlost
#start-v|2|6|-|Start vpřed do V|Zrychlit co nejrychleji z místa.|8× 10 m, pauza 40 s
>Postav V|Paty u sebe, špičky ven, náklon dopředu, váha na bříškách.|50|72|hl|0 0 L-6:I R6:I ^-40
>První krok|Odraz se pravou do plného natažení. Levé koleno vystřel vpřed, špičku vytoč ven.|0|75|hr|34 0 R6>14,-12:I ^R38
>Druhý krok|Levá dopadla pod tělo a hned tlačí. Pravé koleno jde vpřed, bez skluzu.|100|75|hr|42 0 L-6>-16,-12:I ^L-32
>Třetí krok|Pravá dopadla a tlačí. Krok je delší, levá se chystá do skluzu.|0|66|hr|56 0 R6>20,-10:I ^R24
>Skluz|Přejdi do dlouhého skluzu na levé, pravá se natáhne za tělem.|100|56|hg|80 0 L-6>-3
!První krok do strany; Narovnání těla; Dlouhý skluz hned na začátku
?Skoč přes hůl položenou na ledě, první krok tak bude opravdu dopředu.
#start-prekrokem|3|6|-|Start překrokem do strany|Vyrazit z postoje bokem ke směru.|6× na každou stranu
>Bokem|Stojíš bokem ke směru jízdy, sniž se a nakloň vlevo.|50|60|hl|0 0 L-14:O R14:I r90,90
>Překroč|Levá se odtlačí vnější hranou, pravou švihni přes ni.|100|68|hr|34 0 L-14>8:O r90,64
>Vyraz|Pravá dopadla a tlačí. Levou vytoč špičkou do směru jízdy.|0|72|hr|46 0 R-10>10,-12:I r64,0
>Rychlý krok|Levá dopadla a hned tlačí, pravé koleno jde vpřed.|100|68|hr|46 0 L-6>-16,-12:I ^L-24
>Dlouhý odraz|Pravá se odtlačí až do konce.|0|62|hr|56 0 R6>20,-10:I ^R20
>Rozjeď|Přejdi do skluzu na levé.|100|58|hg|80 0 L-6>-3
!Skok do výšky; Hrudník zůstane bokem; Slabé podtlačení
?Dívej se do cíle dřív, než pohneš nohou.
#dlouhy-krok|1|6|c|Dlouhý hokejový krok|Maximální délka a účinnost odrazu.|6× délka hřiště na 70 %
>Skluz na levé, odraz pravou|Koleno levé v pravém úhlu. Pravá tlačí do strany a dokončí odraz přední částí nože.|100|52|hg|110 -14 L0 R6>40:I
>Návrat pravé|Nízko nad ledem pod střed těla.|100|50|hp|45 14 L0
>Skluz na pravé, odraz levou|Stejně na druhou stranu, boky zůstávají nízko.|0|52|hg|110 14 R0 L-6>-40:I
>Návrat levé|Brusle se téměř dotkne kotníku.|0|50|hp|45 -14 R0
!Odraz dozadu; Pohupování nahoru a dolů; Nohy se nevracejí pod tělo
?Počítej kroky na délku hřiště. Méně kroků při stejném čase znamená lepší techniku.
#frekvence|2|5|c|Rychlé nohy mezi modrými|Zvýšit frekvenci kroku.|6× 15 m naplno, pauza 45 s
>Odraz pravou|Krátký rychlý odraz, váha na levé.|85|62|hg|34 -8 L0 R6>24:I
>Vrať pravou|Okamžitý návrat pod boky.|100|62|hr|22 4 L0
>Odraz levou|Totéž na druhou stranu, ruce jdou dopředu a dozadu.|15|62|hg|34 8 R0 L-6>-24:I
>Vrať levou|Noha se vrací pod boky, další odraz začíná hned.|0|62|hr|22 -4 R0
!Zkrácení na úkor pokrčení; Ruce kříží tělo; Dupání
?Modrá až modrá naplno, zbytek hřiště volně.
#prekladani-zrychleni|2|6|c|Zrychlení překládáním na kruhu|Vyjet z oblouku rychleji, než jsi do něj vjel.|3× 2 kruhy na každou stranu
>Odraz pravou|Hůl vede dovnitř kruhu, vnitřní rameno níž. Levá veze na vnější hraně.|75|54|hg|60 -40 L-6>0:O R6>34:I
>Přeložení|Celá váha na levé, pravou zvedni a přenes daleko přes levou.|100|54|hp|36 -24 L0>6:O
>Podtlačení|Pravá dopadla a nese. Levou natáhni pod tělem až do konce.|15|56|hg|48 -32 L6>33:O R-6>0:I
>Návrat levé|Jeď na pravé, levou vrať nízko za její patou na vnitřní stranu kruhu a hned pokračuj odrazem.|0|54|hp|36 -24 R0>6:I
!Skákání při překladu; Vzpřímení na výjezdu; Hůl za tělem
?Druhý kruh musí být rychlejší než první. Změř si ho.
#prekladani-osma|2|8|c|Osmička přes dva kruhy|Překládat stejně dobře na obě strany.|3× 3 osmičky
>Vlevo: odraz pravou|Levá veze na vnější hraně, pravá tlačí od středu.|75|54|hg|60 -40 L-6>0:O R6>34:I x3
>Vlevo: přelož pravou|Celá váha na levé, pravou přenes přes ni.|100|54|hp|36 -24 L0>6:O x3
>Vlevo: podtlač levou|Pravá nese, levá tlačí pod tělem.|15|54|hg|48 -32 L6>33:O R-6>0:I x3
>Vlevo: vrať levou|Jeď na pravé, levou vrať na vnitřní stranu kruhu. Celý kruh jsou tři přeložení.|0|54|hp|36 -24 R0>6:I x3
>Vpravo: odraz levou|Na středu osmičky přejdi náklonem do druhého kruhu a přenes hůl. Pravá veze na vnější hraně, levá tlačí od středu.|25|54|hg|60 40 R6>0:O L-6>-34:I X3
>Vpravo: přelož levou|Celá váha na pravé, levou přenes přes ni.|0|54|hp|36 24 R0>-6:O X3
>Vpravo: podtlač pravou|Levá nese, pravá tlačí pod tělem.|85|54|hg|48 32 R-6>-33:O L6>0:I X3
>Vpravo: vrať pravou|Jeď na levé, pravou vrať na vnitřní stranu kruhu.|100|54|hp|36 24 L0>-6:I X3
!Slabší strana jen v dojezdu; Široký přejezd; Hlava dole
?Na slabší stranu přidej vždy jeden kruh navíc.
#sprint-brzda|2|6|-|Pendl modrá a červená|Kondice, brzda i start v jednom.|4× 40 s, pauza 90 s
>Sprint: levá|Krátký krok, levá tlačí a pravé koleno jde vpřed.|100|66|hr|40 0 L-6>-16,-10:I ^L-26
>Sprint: pravá|Pravá dopadla pod tělo a tlačí. Udělej tři krátké a dva dlouhé kroky.|0|66|hr|50 0 R6>18,-10:I ^R24
>Sprint: dlouhý odraz|Prodluž krok do skluzu.|100|60|hg|60 0 L-6>-10
>Brzda|Obě brusle kolmo, sníž těžiště.|60|55|hl|40 0 L-12:I R12:O r0,90
>Start zpět|Z levé hrany se odtlač opačným směrem, pravou vykroč.|100|68|hr|-34 0 L-12>-24:I r90,140
>První krok zpět|Pravá dopadla do nového směru a tlačí.|0|68|hr|-50 0 R8>20,-10:I r140,180
!Brzda vždy na stejnou stranu; Odpočinek po brzdě; Narovnání
?Obličej vždy ke stejné straně haly. Tak natrénuješ obě brzdy.
#start-z-kleku|2|5|-|Start z kleku|Vybušně vstát a hned zrychlit.|6×, pauza 40 s
>Obě kolena|Klekni na obě kolena, hůl před sebou.|60|50|kn|0 0 zna_kolenou_a_rukou
>Levá na led|Levou postav celým nožem před sebe.|60|55|hk|0 0 L-8,26 způl_na_pravém_koleni
>První krok|Zatlač levou a pravé koleno vystřel vpřed.|100|75|hr|36 0 L-8,26>-14,-10:I ^L-30
>Druhý krok|Pravá dopadla a hned tlačí.|0|72|hr|46 0 R6>18,-12:I ^R26
>Rozjeď|Přejdi do dlouhého odrazu.|100|58|hg|80 0 L-6>-4
!Vstávání přes špičky; Napřímení hned po zvednutí; Opření o hůl
?Střídej, která noha vstává první.
#preskoky-car|2|5|c|Přeskoky čar v jízdě|Výbušnost a pevný dopad v postoji.|4× délka hřiště
>Najeď|Nízký postoj, hůl na ledě.|50|55|hl|60 0 L-9 R9
>Přeskoč|Odraz z obou nohou, kolena vytáhni nahoru.|50|70|airk|45 0 air
>Dopadni a jeď|Dopad na obě, pokrč a hned pokračuj.|50|55|hl|55 0 L-9 R9
!Dopad na rovné nohy; Skok do dálky místo nahoru; Ztráta hole z ledu
?Nejdřív čára, pak hůl, nakonec nízká překážka.
#start-stop|2|6|c|Start, stop, start|Opakovaně zrychlit z nulové rychlosti.|6× 3 starty, pauza 60 s
>Krok levou|Levá tlačí, pravé koleno jde vpřed.|100|72|hr|36 0 L-6>-16,-12:I ^L-28
>Krok pravou|Pravá tlačí, trup zůstává v náklonu.|0|70|hr|44 0 R6>18,-12:I ^R24
>Skluz|Krátce jeď na levé.|100|56|hp|40 0 L-6
>Brzda|Otoč obě brusle kolmo a zatlač.|55|54|hl|38 0 L-10:I R10:O r0,90
>Srovnej se|Vytoč se zpět a připrav další start.|50|65|hl|0 0 L-9 R9 r90,0
!Dojíždění místo brzdy; Vzpřímení po zastavení; Start až po nádechu
?Mezi brzdou a startem nesmí být ani jeden nádech.
#tazeni|2|6|c|Tažení spoluhráče|Síla dlouhého odrazu proti odporu.|4× šířka hřiště
>Odraz pravou|Drž hůl, za kterou jede spoluhráč. Tlač pravou do úplného natažení.|80|56|hg|50 -10 L-3 R7>34:I
>Přines pravou|Rychle ji vrať pod tělo, zůstaň nízko.|100|56|hp|26 5 L-3
>Odraz levou|Stejně silně levou.|20|56|hg|50 10 R3 L-7>-34:I
>Přines levou|Levou vrať pod tělo.|0|56|hp|26 -5 R3
!Krátké kroky; Předklon od pasu; Trhání za hůl
?Spoluhráč brzdí v pluhu jen tak, abys udržel plynulý pohyb.
= Zastavení a změny směru
#hokejova-brzda|2|8|-|Hokejová brzda na obě nohy|Rychlé zastavení s okamžitou připraveností.|10× na každou stranu
>Najeď|Nohy na šířku ramen, nízký postoj.|50|50|hs|80 0 L-9 R9
>Odlehči a otoč|Krátce se zvedni a otoč boky i brusle o 90° vpravo.|50|55|hs|30 0 L-10 R10 r0,90
>Zatlač|Dřepni si a zatlač. Levá brzdí vnitřní hranou, pravá vnější.|60|52|hl|40 0 L-12:I R12:O r90,90
!Otočení ramen místo boků; Nohy u sebe; Náklon do směru jízdy
?Hrudník a hůl zůstávají natočené co nejvíc dopředu.
#brzda-jednou|3|6|-|Brzda na přední noze|Zastavit a mít volnou nohu pro start.|6× na každou stranu
>Najeď|Střední rychlost, nízko.|50|52|hs|70 0 L-9 R9
>Otoč na vnitřní hranu|Celou váhu přenes na levou, pravou zvedni.|95|52|hp|50 0 L-6:I r0,90
>Vyraz|Pravou vykroč zpět a odraz se levou.|60|70|hg|30 0 L-10:I R14>16:I r90,90
!Zadní noha pomáhá; Náklon přes přední nohu; Vysoký postoj
?Zkoušej nejdřív z chůze, potom přidávej rychlost.
#brzda-zadni|3|6|-|Brzda na zadní noze|Ovládnout vnější hranu ve smyku.|6× na každou stranu
>Najeď|Pomalu, váha uprostřed.|50|52|hs|70 0 L-9 R9
>Vnější hrana|Otoč se vpravo a brzdi jen pravou, její vnější hranou.|5|50|hp|50 0 R4:O r0,90
>Zastav|Tělo zůstává za pravou nohou proti směru jízdy.|10|50|hl|20 0 R4:O r90,90
!Pád přes brzdicí nohu; Příliš ostrá hrana; Rovné koleno
?Začni z krokové rychlosti. Tohle je nejtěžší z brzd.
#tesne-zatacky|2|6|c|Těsné zatáčky kolem kuželů|Otočit směr bez ztráty rychlosti.|5× 4 kužely
>Nájezd vlevo|Levou předsuň o celou brusli, hůl a ramena do zatáčky.|45|45|hl|120 -190 L-9,9:O R9,-7:I k
>Výjezd|Vnější pravou se odraz a zrychli ven ze zatáčky.|70|55|hg|60 0 L-8 R8>30:I
>Nájezd vpravo|Vyměň nohy, pravou předsuň.|55|45|hl|120 190 L-9,-7:I R9,9:O k
>Výjezd|Vyjeď nízko, odraz levou.|30|55|hg|60 0 L-8>-30:I R8
!Nohy vedle sebe; Smyk zadní brusle; Dlouhý dojezd
?Vnitřní noha řídí, vnější tlačí. Obě krájejí led bez škrábání.
#mohawk-hokej|3|6|-|Otevřené boky (heel to heel)|Vidět hřiště a měnit směr s pukem.|5× na každou stranu
>Najeď na pravou|Vnitřní hrana pravé, mírný oblouk vlevo.|0|50|hp|60 -40 R0
>Otevři boky|Pravá jede dál vpřed. Hrudník a boky otoč do středu oblouku, levé koleno vytoč ven.|0|50|hp|50 -40 t R0>0,6:I ^R0 r0,-75
>Patou k patě|Levou polož za pravou, patou k patě. Špičky míří od sebe a obě brusle jedou po jednom oblouku.|50|50|hl|110 -100 t R0,6>0,17:I L0,-19>0,-17:I ^R0 ^L180 r-75,-90
>Zavři boky|Váhu dej na pravou, levou zvedni a vytoč ji zpátky do směru jízdy.|0|54|hp|45 -25 t R0,17>6,0:I ^R0 r-90,0
>Vyjeď|Levá dopadla špičkou vpřed. Odraz se pravou a zrychli z oblouku.|80|56|hg|70 -30 L-6>-2:O R6>34:I
!Předklon; Kolena nejsou nad špičkami; Tlak na špičky
?Nejdřív si polohu zkus u mantinelu. Potřebuješ volné kyčle.
#hvezda|3|6|c|Hvězda na pěti kuželech|Reakce a kombinace všech směrů.|5× 30 s
>Sprint: levá|Výbušný krok, levá tlačí a pravé koleno jde vpřed.|100|66|hr|42 0 L-6>-16,-10:I ^L-26
>Sprint: pravá|Pravá dopadla a tlačí. Ke kuželu udělej tři kroky.|0|66|hr|46 0 R6>18,-10:I ^R24
>Těsná zatáčka|Kolem kuželu nízko, hůl na ledě.|45|46|hl|75 -200 L-9,9:O R9,-7:I k
>Zpět do středu|Levou se odraz a zrychli do středu.|30|62|hg|85 56 L-8>-30:I R8
>Přines levou|Vrať levou pod tělo a hned vyraz k dalšímu kuželu.|0|60|hp|40 0 R8>6
!Velké oblouky; Hlava u ledu; Vynechaný sprint
?Trenér ukazuje na kužel až ve chvíli, kdy jsi ve středu.
#brzda-obe-strany|2|6|c|Brzda na obě strany|Odstranit slabší stranu.|6× na každou stranu
>Najeď|Nízko, nohy na šířku ramen.|50|52|hs|70 0 L-9 R9
>Brzda doprava|Otoč boky vpravo, levá brzdí vnitřní hranou, pravá vnější.|58|54|hl|45 0 L-11:I R11:O r0,90
>Srovnej se|Vrať se do směru jízdy a znovu se rozjeď.|50|60|hs|0 0 L-9 R9 r90,0
>Najeď|Stejná rychlost jako poprvé.|50|52|hs|70 0 L-9 R9
>Brzda doleva|Otoč boky vlevo, teď brzdí vnitřní hranou pravá.|42|54|hl|45 0 L-11:O R11:I r0,-90
>Srovnej se|Vrať se do směru jízdy.|50|60|hs|0 0 L-9 R9 r-90,0
!Na slabší stranu jen poloviční otočení; Ramena se otáčejí s boky; Nohy u sebe
?Na slabší stranu udělej vždy dvě brzdy navíc.
#osma-tesna|2|6|c|Těsná osmička kolem dvou kuželů|Držet rychlost v nejmenším kruhu.|4× 30 s
>Kolem levého|Levou předsuň, hůl a ramena do kruhu.|45|46|hl|210 -360 L-9,9:O R9,-7:I kc
>Kolem pravého|Uprostřed vyměň nohy, pravou předsuň.|55|46|hl|210 360 L-9,-7:I R9,9:O kc
!Dojíždění bez tlaku; Pohled na kužel; Obě nohy vedle sebe
?Dívej se vždy na místo, kam pojedeš za půl kruhu.
#ctverec|2|8|c|Čtverec bez otáčení těla|Vpřed, bokem, vzad a bokem se stálým výhledem.|4× na každou stranu
>Vpřed|Jeď vpřed k prvnímu kuželu.|50|54|hs|80 0 L-9 R9
>Zastav|Hrudník zůstává stejným směrem, mění se jen směr pohybu.|50|52|hl|0 90 L-9 R9 r0,-90
>Bokem: odraz levou|Odtlač se levou, pravou vykroč do strany.|100|54|hp|14 0 L-6>-20:I r-90,-90 x3
>Bokem: přisuň levou|Přenes váhu na pravou a přines levou.|0|54|hp|14 0 R19>5 r-90,-90 x3
>Zastav|Stůj nízko a připrav se couvat.|50|56|hl|0 90 L-9 R9 r-90,-180
>Vzad|Couvej, hůl drž před sebou.|50|62|hb|80 0 L-9 R9 b
>Zastav|Znovu změna směru bez otočení hrudníku.|50|52|hl|0 90 L-9 R9 r-180,-270
>Bokem: odraz pravou|Odtlač se pravou, levou vykroč do strany.|0|54|hp|14 0 R6>20:I r-270,-270 X3
>Bokem: přisuň pravou|Přenes váhu na levou a přines pravou.|100|54|hp|14 0 L-19>-5 r-270,-270 X3
>Zastav|Srovnej se a začni nový čtverec.|50|54|hl|0 90 L-9 R9 r-270,-360
!Otáčení hrudníku do směru jízdy; Křížení nohou; Vzpřímení v rozích
?Dívej se celou dobu na trenéra, který ukazuje čísla.
= Jízda vzad a obrana
#hokej-vzad-c|1|6|c|Hokejové C vzad|Rychlá jízda vzad čelem ke hře.|6× délka hřiště
>C pravou|Seď nízko, zadní polovina nože zabere, přední dokončí.|60|60|hb|75 0 L-9 R9~38:I b
>C levou|Pravá se vrací pod tělo, levá už tlačí.|40|60|hb|75 0 R9 L-9~-38:I b
!Kroucení boky; Hrudník nad koleny; Obě ruce na holi před tělem ztuhlé
?Hůl jednou rukou před sebou, zadek jako na nízké židli.
#start-vzad|2|5|-|Start vzad překrokem|Rychle získat odstup od útočníka.|8× střídavě
>Postoj|Nízko, váha na přední části.|50|62|hb|0 0 L-13 R13 b
>Silné C|Pravou opiš prudké C a hlavu drž nahoře.|70|64|hb|55 0 L-9 R9~40:I b
>Překrok|Stáhni váhu na pravou a levou přenes přes ni.|0|62|hp|40 -20 R9>-4:O b
>Stáhni se|Levá dopadla a nese, pravá podtlačí. Pokračuj v oblouku vzad.|85|62|hb|60 -26 L12>4:I R-4>-26:O b
!Krok dozadu bez tlaku; Narovnání; Pohled na puk
?Sleduj hruď útočníka, ta neklame.
#pivot-vzad-vpred|2|6|-|Obrat obránce ze vzadu dopředu|Přejít do souboje bez ztráty rychlosti.|6× na každou stranu
>Couvej: C levou|Levou opiš C, mezera na délku hole.|35|62|hb|50 0 L-9~-36:I R9 b
>Couvej: C pravou|Totéž pravou, hruď proti útočníkovi.|65|62|hb|50 0 L-9 R9~36:I b
>Otevři boky|Celá váha na pravou, která jede dál vzad. Boky otevři vlevo a levou vytoč špičkou do nového směru.|0|56|hp|45 -14 t R-9>0 ^R180 r180,90
>Vykroč levou|Levou polož před sebe špičkou do směru jízdy, tělo se dotočí.|100|60|hr|45 -6 t L-8,10>-4,0 ^L0 r90,0
>Sprintuj|Odraz pravou a hned pokračuj dalším krokem.|85|64|hg|80 0 L-4>-2 R7>34:I
!Zády k útočníkovi; Obrat na obou nohách bez odrazu; Hůl nahoře
?První krok po obratu rozhoduje, dej do něj všechno.
#pivot-vpred-vzad|2|6|-|Obrat zepředu dozadu|Otočit se čelem ke hře v plné jízdě.|6× na každou stranu
>Jízda vpřed|Dva odrazy a skluz na pravé.|10|52|hp|80 0 R0
>Otevři boky|Pravá jede dál vpřed. Boky otoč vlevo a levou chystej patou do směru jízdy.|0|58|hp|40 0 t R0 ^R0 r0,-90
>Polož levou pozadu|Levou polož už pozadu, přenes na ni váhu a pravou přines za ní.|100|62|hp|40 0 t L-7,-10>0,0 ^L180 r-90,-180
>Tlač vzad|Okamžitě první C pravou.|65|62|hb|80 0 L0>-8 R8~36:I b
!Vysoký obrat; Pauza po obratu; Přetočení ramen
?Mysli na „otoč a hned tlač“, ne na „otoč a jeď“.
#mezera|3|6|c|Zrcadlo 1 na 1|Kontrolovat vzdálenost od útočníka.|6× 20 s ve dvojici
>Couvej vlevo|Překladem vzad sleduj soupeře doleva.|60|62|hb|70 -40 R4:O L-6:I b
>Srovnej|Ramena rovnoběžně, vzdálenost na hůl.|50|62|hb|50 0 L-10 R10 b
>Couvej vpravo|Stejně na druhou stranu.|40|62|hb|70 40 L-4:O R6:I b
>Srovnej|Dvě rychlá C a znovu mezera.|50|62|hb|50 0 L-10 R10 b
!Křížení nohou v těsné mezeře; Pohled na puk; Uzavřená mezera moc brzy
?Útočník mění rychlost, obránce nesmí být překvapený.
#c-vzad-jedna|1|5|c|C vzad jen jednou nohou|Vyrovnat sílu obou nohou.|2 délky na každou nohu
>C pravou|Levá jede rovně, pravá opíše velké C a vrátí se.|60|62|hb|80 0 L-8 R8~38:I b
>Doklouzni|Krátce srovnej postoj, hlava nahoře.|60|62|hb|40 0 L-8 R8 b
!Stojná noha se kroutí; Malé C; Předklon
?Kolik C potřebuješ od modré k modré? Porovnej obě nohy.
#bokem-obrance|2|5|c|Přešlapy obránce do stran|Udržet se čelem k útočníkovi.|6× šířka hřiště
>Odraz pravou|Hrudník vpřed, pravou se odtlač a levou vykroč.|0|56|hp|15 0 R12>27:I r90,90
>Přisuň pravou|Přenes váhu na levou, pravou přines pod tělo.|100|56|hp|15 0 L-13>2 r90,90
!Křížení nohou; Skákání; Hůl ve vzduchu
?Kolena drž pořád ve stejné výšce, jako bys jel pod nízkým stropem.
#couvej-vyraz|3|6|-|Couvej, zastav, vyraz|Skočit útočníkovi do prostoru.|6×, pauza 40 s
>Couvej|C odrazy vzad, mezera na délku hole.|50|62|hb|80 0 L-9 R9 b ^0
>Zabrzdi vzad|Špičky vytoč ven a zatlač vnitřními hranami.|50|64|hl|35 0 L-9>-20:I R9>20:I b ^-38
>Vyraz levou|Levá se odtlačí, pravé koleno jde proti útočníkovi.|100|74|hr|-36 0 L-10>-17,-12:I r180,180 ^L-30
>Druhý krok|Pravá dopadla a tlačí.|0|70|hr|-50 0 R6>18,-12:I r180,180 ^R24
>Dojeď|Drž hůl na ledě a čelo proti hráči.|100|56|hp|-60 0 L-6 r180,180
!Napřímení při brzdě; Dlouhý první krok; Hůl nahoře
?Vyraz až ve chvíli, kdy se útočník podívá na puk.
#vzad-do-stran|3|7|c|Překládání vzad do stran|Krýt celou šířku hřiště.|4× délka hřiště
>Vpravo: odraz levou|Couvej, pravá nese, levá tlačí ven.|25|60|hb|55 -30 R6>0:O L-6>-30:I b
>Vpravo: přelož levou|Stůj na pravé a levou přenes přes ni.|0|60|hp|34 -18 R0>-6:O b
>Vpravo: podtlač|Levá nese, pravá tlačí pod tělem.|85|60|hb|46 -25 R-6>-28:O L6>0:I b
>Vpravo: vrať pravou|Pravou polož vedle levé.|100|60|hp|34 -18 L0>-6 b
>Vlevo: odraz pravou|Změň směr, levá nese a pravá tlačí ven.|75|60|hb|55 30 L-6>0:O R6>30:I b
>Vlevo: přelož pravou|Stůj na levé a pravou přenes přes ni.|100|60|hp|34 18 L0>6:O b
>Vlevo: podtlač|Pravá nese, levá tlačí pod tělem.|15|60|hb|46 25 L6>28:O R-6>0:I b
>Vlevo: vrať levou|Levou polož vedle pravé.|0|60|hp|34 18 R0>6 b
!Otočení hrudníku do strany; Příliš mnoho přeložení; Narovnání při změně směru
?Na každou stranu stačí jedno přeložení, pak hned zpátky do středu.
= S pukem
#vedeni-puku|1|6|c|Vedení puku ve skluzu|Oddělit práci rukou od nohou.|6× délka hřiště
>Skluz s driblinkem|Měkké ruce, puk uprostřed čepele hole, hlava nahoře.|50|52|hs|110 0 L-9 R9 p
>Podřep s driblinkem|Pokrč kolena a dribluj širší.|50|54|hl|110 0 L-12 R12 p
!Pohled na puk; Pevné sevření spodní ruky; Lokty u těla
?Trenér ukazuje prsty a ty nahlas hlásíš číslo.
#slalom-s-pukem|2|6|c|Slalom s pukem|Vést puk mimo tělo v oblouku.|5× 6 kuželů
>Vpravo|Puk vedeš ven kolem kuželu, tělo jede vnitřkem.|60|50|hl|85 80 L-9 R9 k p
>Vlevo|Přetáhni puk před tělem a překlop hrany.|40|50|hl|85 -80 L-9 R9 k p
!Puk pod nohama; Zpomalení před kuželem; Široké oblouky
?Zkus stejnou trasu nejdřív bez puku a porovnej čas.
#kryti-puku|2|6|c|Krytí puku na jedné noze|Ubránit puk tělem.|4× na každou stranu
>Oblouk na levé|Puk na opačné straně než soupeř, volné koleno jako štít.|100|50|hp|130 -170 L0 p
>Výměna|Přešlápni a převeď puk na druhou stranu.|50|52|hs|40 0 L-8 R8 p
>Oblouk na pravé|Nízko, pravá na vnější hraně.|0|50|hp|130 170 R0 p
>Výměna|Zpět do základního postoje.|50|52|hs|40 0 L-8 R8 p
!Puk mezi tělem a soupeřem; Vysoké těžiště; Dvě nohy na ledě
?Ať tě spoluhráč v oblouku lehce tlačí do ramene.
#kliceni-tempo|3|6|c|Klička se změnou tempa|Dostat obránce z rovnováhy.|8× na kužel
>Zpomal|Srovnej se a nabídni puk vlevo.|65|50|hs|70 -15 L-9 R9 p
>Úkrok|Prudce zatlač vnitřní hranou levé a přesuň tělo vpravo.|75|60|hl|45 45 L-9>-30:I R9 p
>Vypal|Přenes váhu na pravou. Stáhni puk k sobě a levou vrať pod tělo.|0|60|hr|55 -15 R9>3 p
>Zrychli|Levá dopadla, odraz se pravou a jeď pryč.|85|62|hg|75 -15 L-8>-6 R3>30:I p
!Klička moc blízko; Přesun jen rukama; Stejné tempo po kličce
?Začni kličku na délku hole od obránce.
#prihravka-pohyb|2|6|-|Přihrávka v překládání|Přesnost v pohybu.|5 min ve dvojici
>Najeď|Oblouk vlevo, puk vedle špičky.|60|52|hs|70 -45 L-9 R9 p
>Přihraj|Přenes váhu ze zadní pravé na přední levou a hůl táhni po ledě k cíli.|85|58|hg|50 -25 L-4 R6>26:I
>Nabídni se|Čepel na led, dívej se na spoluhráče a pokračuj v nohách.|50|54|hs|80 -45 L-9 R9
!Úder místo tažení; Zastavené nohy; Hůl nad ledem po přihrávce
?Přihrávej na čepel spoluhráče před něj, ne na jeho nohy.
#strela-z-jizdy|2|6|-|Střela tahem v jízdě|Zapojit váhu nohou do střely.|15 střel
>Nájezd|Puk vedle zadní nohy, nízký postoj.|40|50|hs|70 0 L-9 R9 p
>Nabij pravou|Nákres platí pro hůl vpravo: zadní noha je pravá, na ni si sedni.|25|56|hl|35 0 L-9 R9:I p
>Přenes a vystřel|Všechna váha na přední levou, hůl ukazuje na cíl.|95|60|hg|70 0 L0
!Střela ze zadní nohy; Pohled na puk až do konce; Zvednuté tělo
?Kam míří čepel hole po střele, tam letí puk. Držíš hůl vlevo? Zapni zrcadlení.
#osma-s-pukem|2|6|c|Osmička s pukem|Vést puk na forhendu i bekhendu v náklonu.|3× 4 osmičky
>Kruh vlevo|Puk drž uvnitř kruhu, nohy pracují.|60|50|hs|240 -360 L-8:O R8:I p
>Kruh vpravo|Uprostřed převeď puk na druhou stranu čepele.|40|50|hs|240 360 L-8:I R8:O p
!Zastavení nohou při převodu; Pohled na puk; Puk příliš u těla
?Nejdřív bez kuželů s hlavou nahoře, teprve pak zmenšuj kruhy.
#siroke-vedeni|1|5|c|Široké vedení puku|Zapojit celé paže a dosah.|3× 45 s
>Doprava|Převeď puk co nejdál doprava, váha jde na pravou.|30|52|hl|60 0 L-14 R14 p
>Doleva|Puk přes celé tělo doleva, váha na levou.|70|52|hl|60 0 L-14 R14 p
!Lokty u těla; Rovné nohy; Bouchání do puku
?Horní ruka musí jít daleko od těla, jinak se puk nedostane dost do strany.
#puk-do-brusli|2|5|c|Puk do bruslí a zpět|Zpracovat nepřesnou přihrávku za jízdy.|10× na každou nohu
>Kluž|Hůl je na ledě, čekáš na puk.|50|52|hs|60 0 L-9 R9
>Nastav pravou|Váhu dej na levou, pravou špičku stoč dovnitř a puk si kopni dopředu.|85|50|hs|50 0 L-6 R9,8:I ^R-35
>Srovnej a převezmi|Pravou vrať pod tělo a puk si vezmi na hůl.|50|52|hs|60 0 L-9 R9 p ^0
!Zastavení kvůli puku; Kop místo natočení brusle; Hůl ve vzduchu
?Brusle jen změní směr puku, rychlost má z přihrávky.
#priklep|3|6|-|Střela příklepem v jízdě|Dostat do střely váhu celého těla.|15 střel
>Najeď|Puk měj mírně před tělem, nákres platí pro hůl vpravo.|45|50|hs|70 0 L-9 R9 p
>Nápřah|Hůl jen do výšky boků, váha na zadní pravou.|25|55|hl|35 0 L-9 R9:I p
>Udeř|Čepel narazí do ledu těsně před pukem, váha letí na levou.|90|60|hl|35 0 L-4 R9:I
>Doveď|Hůl ukazuje na cíl, jeď za střelou.|100|58|hg|60 0 L-4
!Nápřah nad hlavu; Úder přímo do puku; Pohled nahoru příliš brzy
?Síla vzniká z ohnutí hole o led, ne z máchnutí.
#jednorazovka|3|6|-|Jednorázová střela|Vystřelit bez zpracování puku.|15 střel
>Otevři se|Natoč hrudník k přihrávce, váha na zadní pravé.|25|54|hl|50 0 L-10 R10
>Naveď|Přihrávka přijíždí, začni přenášet váhu.|50|56|hl|25 0 L-10 R10 p
>Vystřel|Trefíš puk uprostřed mezi nohama, váha končí na levé.|90|60|hl|35 0 L-6 R10:I
!Rovná kolena; Čekání s holí na ledě; Puk až u zadní nohy
?Nejdřív bez pohybu nohou, jízdu přidej až po deseti čistých zásazích.
#najezd|3|7|-|Samostatný nájezd s kličkou|Zpomalit, naklonit brankáře a zakončit.|10×
>Rozjezd|Puk před tělem, hlava nahoře.|50|54|hs|80 0 L-9 R9 p
>Zpomal|Zmenši rychlost a ukaž střelu.|40|52|hl|45 0 L-9 R9 p
>Klička|Zatlač levou vnitřní hranou a přesuň se i s pukem vpravo.|70|58|hl|50 35 L-9>-28:I R9 p
>Zakonči|Jeď na pravé, natáhni ruce a zvedni puk nad beton.|5|54|hg|60 -20 R9>5 p
!Klička moc brzy; Zastavení nohou; Pohled jen na puk
?Změna rychlosti nachytá brankáře víc než rychlé ruce.
#bekhend|2|5|-|Přihrávka bekhendem v oblouku|Rozehrát na obě strany.|15 přihrávek
>Oblouk vlevo|Jeď na vnitřní hraně pravé, puk na bekhendové straně.|30|50|hs|90 -80 L-8:O R8:I p
>Přihraj|Přenes váhu na levou a puk táhni po ledě k cíli.|75|54|hl|50 -30 L-8:O R8:I p
>Dojeď|Hůl ukazuje na spoluhráče.|60|52|hs|60 0 L-9 R9
!Úder místo tahu; Zvednutá čepel; Pohled na puk až do konce
?Puk začíná u patky čepele a odchází ze špičky.
`;

SRC.kraso = String.raw`
= Držení a hrany
#drzeni-tela|1|4|-|Krasobruslařské držení|Vytažený trup a klidné paže v jízdě.|6× 15 m
>Vytáhni se|Temeno ke stropu, ramena dolů, lopatky k sobě.|50|50|up|60 0 L-7 R7
>Skluz na levé|Pravou natáhni dozadu, vytoč ji z kyčle a propni špičku.|100|48|gu|130 0 L0
!Ramena u uší; Prohnutá bedra; Volná noha zavěšená nízko
?Paže drž ve výšce pasu až prsou, jako bys je měl opřené o vodu.
#odrazy-kraso|1|6|c|Krasobruslařské odrazy na osmě|Měkké koleno a dlouhá čára volné nohy.|3× 2 kola
>Skluz na levé|Odraz celým nožem, ne zoubky. Koleno se plynule propíná.|100|48|gu|130 -40 L0 R6>28:I
>Spoj|Pravou přines pod tělo, paty k sobě, koleno hluboko.|100|50|lo1|45 -14 L0
>Skluz na pravé|Levá vzadu natažená, hrudník otevřený.|0|48|gu|130 40 R0 L-6>-28:I
>Spoj|Levou přines pod tělo a znovu pokrč, žádný spěch.|0|50|lo1|45 14 R0
!Odraz zoubky; Hlava dolů; Koleno stejně pokrčené po celý skluz
?Dýchej s koleny: dolů nádech, nahoru výdech.
#vnejsi-vpred-osa|2|7|c|Půlkruhy vpřed ven|Čistá vnější hrana s výměnou paží a volné nohy.|3× 6 půlkruhů
>Levá ven, začátek|Z T postoje se odraz pravou. Levé rameno a paže vpředu.|100|46|gu|85 -90 L-6
>Levá ven, výměna|V polovině přenes pravou nohu dopředu a prohoď paže.|100|50|ba|85 -90 L-6
>Pravá ven, začátek|Na ose nový odraz, pravé rameno vpředu.|0|46|gu|85 90 R6
>Pravá ven, výměna|Levá projde kolem stojné nohy dopředu.|0|50|ba|85 90 R6
!Půlkruh se zavírá příliš brzy; Vybočený bok; Odraz přes zoubky
?Všechny půlkruhy mají být stejně velké a začínat na čáře.
#vnitrni-vpred-osa|2|7|c|Půlkruhy vpřed dovnitř|Vnitřní hrana bez rotace boků.|3× 6 půlkruhů
>Pravá dovnitř, začátek|Levá paže vpředu, volná noha vzadu nad stopou.|0|48|gu|85 -90 R6
>Pravá dovnitř, výměna|Volnou nohu pomalu dopředu, paže vyměň.|0|50|ba|85 -90 R6
>Levá dovnitř, začátek|Stejně na druhé noze, pravá paže vpředu.|100|48|gu|85 90 L-6
>Levá dovnitř, výměna|Koleno se propíná společně s výměnou.|100|50|ba|85 90 L-6
!Volná noha křižuje stopu; Pád do kruhu; Trhnutí rameny
?Volná kyčel zůstává ve stejné výšce jako stojná.
#vzad-ven|3|7|c|Půlkruhy vzad ven|Hrana, na které přistává většina skoků.|3× 6 půlkruhů
>Pravá vzad ven|Oblouk vzad, pohled přes pravé rameno do kruhu.|0|62|ba|85 -90 R6 b
>Otevři|Levou nohu přenes dozadu a vytoč špičku ven.|0|60|ld|85 -90 R6 b
>Levá vzad ven|Přešlápni na levou, náklon na druhou stranu.|100|62|ba|85 90 L-6 b
>Otevři|Pravou přenes dozadu, držení jako při dopadu.|100|60|ld|85 90 L-6 b
!Váha na patě; Pohled do ledu; Bok ven z kruhu
?Vydrž poslední polohu tři doby. Je to přesná poloha dopadu skoku.
#vzad-dovnitr|3|7|c|Půlkruhy vzad dovnitř|Příprava na Salchow a flip.|3× 6 půlkruhů
>Levá vzad dovnitř|Tlak pod palcem, ramena klidná.|100|62|ba|170 -180 L-6 b
>Pravá vzad dovnitř|Přešlápni čistě z hrany na hranu.|0|62|ba|170 180 R6 b
!Přetočení ramen; Koleno dovnitř; Stopa se láme
?Čistou hranu poznáš ze stopy na ledě. Zastav se a prohlédni si ji.
#zmena-hrany|3|6|c|Změna hrany (vlnovka)|Plynule přejít z vnější hrany na vnitřní na jedné noze.|4× na každou nohu
>Levá ven|Pokrčené koleno, volná noha vzadu.|100|48|gu|100 -110 L0
>Překlop na dovnitř|Volná noha projde dopředu, náklon se plynule vymění.|100|50|ba|100 110 L0
!Trhnutí na změně; Dlouhá jízda po ploše; Rotace ramen místo náklonu
?Změna hrany trvá délku jednoho nože.
#osma-vpred-ven|2|7|c|Povinná osmička vpřed ven|Dva stejně velké kruhy po čisté hraně.|4×
>Levá vpřed ven|Jeden odraz a celý kruh vlevo na vnější hraně.|100|50|gu|280 -360 L0
>Pravá vpřed ven|Uprostřed přešlápni a opiš stejný kruh vpravo.|0|50|gu|280 360 R0
!Kruh se zavírá do spirály; Zhoupnutí boků; Druhý kruh menší než první
?V půli kruhu přenes volnou nohu dopředu a vyměň paže.
#osma-vpred-dovnitr|2|7|c|Povinná osmička vpřed dovnitř|Klidná vnitřní hrana po celém kruhu.|4×
>Pravá vpřed dovnitř|Kruh vlevo na vnitřní hraně pravé.|0|50|gu|280 -360 R0
>Levá vpřed dovnitř|Přešlápni a opiš kruh vpravo.|100|50|gu|280 360 L0
!Vbočené koleno; Rotace ramen do kruhu; Krátká výdrž
?Volná noha zůstává dlouho vzadu, jinak tě stočí dovnitř.
#osma-vzad-ven|3|8|c|Povinná osmička vzad ven|Kontrola nejdůležitější hrany pro skoky.|4×
>Pravá vzad ven|Celý kruh vzad na vnější hraně, pohled do kruhu.|0|62|ld|280 -360 R0 b
>Levá vzad ven|Uprostřed přešlápni a jeď druhý kruh.|100|62|ld|280 360 L0 b
!Pohled do ledu; Zvednuté rameno; Špička volné nohy dolů
?Vyznač si střed a vracej se k němu pokaždé stejnou stopou.
#svihove-oblouky|1|6|c|Švihové oblouky|Prodloužit hranu švihem volné nohy.|4× délka hřiště
>Levá, noha vzadu|Vnější hrana levé, pravá natažená za tělem.|100|50|gu|80 -40 L-6
>Švih dopředu|Pravou pomalu přenes dopředu, stojné koleno se zvedne.|100|52|ba|80 -40 L-6
>Pravá, noha vzadu|Přešlápni na vnější hranu pravé.|0|50|gu|80 40 R6
>Švih dopředu|Levou přenes dopředu ve stejném rytmu.|0|52|ba|80 40 R6
!Švih z kolene; Záklon; Hrana se narovná
?Volná noha jde z kyčle a míjí stojnou nohu těsně u kotníku.
#cross-rolls|2|6|c|Křížené oblouky|Přecházet z vnější hrany na vnější přes zkřížené nohy.|4× délka hřiště
>Pravou přes levou|Pravou polož zkříženě před levou rovnou na vnější hranu.|0|50|pass|85 60 R-9>0:O
>Levou přes pravou|Levou polož zkříženě před pravou, oblouk na druhou stranu.|100|50|pass|85 -60 L9>0:O
!Došlap na plochu nože; Rovná stopa mezi oblouky; Tvrdé přešlapy
?Náklon do nového oblouku začíná ještě před došlapem.
#chasse|1|5|c|Chassé na kruhu|Přisunout nohu bez křížení a neztratit hranu.|3 kruhy na každou stranu
>Levá vnější|Dlouhá vnější hrana levé.|100|50|gu|80 -65 L0
>Pravou vedle|Pravou polož těsně vedle a levou jen nadzvedni.|0|52|pass|42 -34 R12
>Levou zpět|Znovu na vnější hranu, pravá jde dozadu.|100|50|gu|26 -21 L0
!Zvednutá noha moc vysoko; Dupnutí; Ztráta náklonu
?Obě nohy jsou při přisunutí rovnoběžné a kotníky se skoro dotknou.
= Kroky a obraty
#trojka-vpred-ven|2|8|-|Trojka vpřed ven|Základní obrat na jedné noze.|8× na každou nohu
>Vnější hrana|Levá vpřed ven, ramena se předtáčejí do kruhu.|100|48|gu|90 -81 L0
>Obrat|Zvedni se v koleni a zhoupni tlak na přední část nože. Boky dotočí.|100|75|pass|20 -18 L0 r0,-180 c-9
>Výjezd vzad dovnitř|Pokrč koleno a zastav rotaci protitlakem ramen.|100|62|ba|90 -81 L0 b
!Obrat celým tělem najednou; Skok místo obratu; Volná noha švihá
?Stopa vypadá jako číslice 3 a její hrot míří do středu kruhu.
#trojka-vpred-dovnitr|2|8|-|Trojka vpřed dovnitř|Obrat z vnitřní hrany na vzad ven.|8× na každou nohu
>Vnitřní hrana|Pravá vpřed dovnitř, levé rameno vzadu.|0|48|gu|90 -81 R0
>Obrat|Tlak vpřed na bříško, volná pata u stojné paty.|0|75|pass|20 -18 R0 r0,-180 c-9
>Výjezd vzad ven|Hned dopadová poloha, levá noha vzadu.|0|62|ld|90 -81 R0 b
!Kopnutí volnou nohou; Obrat na propnuté noze bez pokrčení předem; Ztráta hrany
?Pokrč, propni, pokrč. Obrat se děje ve chvíli propnutí.
#trojka-vzad-ven|3|8|-|Trojka vzad ven|Obrat z jízdy vzad do jízdy vpřed přes patu.|6× na každou nohu
>Vzad ven|Pravá vzad ven, paže předtoč do kruhu.|0|60|ba|90 -81 R0 b
>Obrat|Tlak přenes k patě, špička se odlehčí a otočí.|0|25|pass|20 -18 R0 r180,0 c-9
>Vpřed dovnitř|Zastav rotaci a pokrč koleno.|0|50|gu|90 -81 R0
!Obrat na špičce; Záklon; Pohled dolů
?Obraty z jízdy vzad jdou přes patu, z jízdy vpřed přes špičku.
#mohawk|2|8|-|Mohawk vpřed dovnitř|Obrat s výměnou nohy na stejném typu hrany.|8× na každou stranu
>Pravá vpřed dovnitř|Jeď vpřed na vnitřní hraně pravé, oblouk se stáčí vlevo. Levá je natažená vzadu.|0|50|gu|80 -64 R0
>Otevři boky|Pravá jede dál vpřed po stejném oblouku. Boky a ramena otoč vlevo a levou přines patou k nártu pravé.|0|50|pass|50 -40 t R0:I ^R0 r0,-80
>Polož levou pozadu|Levou polož patou k nártu pravé, špičkou proti směru jízdy. Na okamžik stojíš na vnitřních hranách obou nohou.|50|52|st|26 -21 t R0:I L-7,-13:I ^R0 ^L180 r-80,-115
>Přešlápni na levou|Přenes celou váhu na levou a pravou hned zvedni. Teprve teď se tělo dotočí a jedeš vzad.|100|62|ba|50 -40 t L-7,-13>0,0:I ^L180 r-115,-180
>Levá vzad dovnitř|Drž vnitřní hranu levé na stejném oblouku, pravá je natažená.|100|62|ba|80 -64 L0 b
!Položení nohy daleko od těla; Zavřené kyčle; Předklon
?Zkoušej u mantinelu: patu k nártu, otoč, přešlápni.
#choctaw|3|8|-|Choctaw|Obrat s výměnou nohy i hrany.|6× na každou stranu
>Levá vpřed dovnitř|Hluboký oblouk vpravo na vnitřní hraně, hluboké koleno.|100|50|gu|90 81 L0
>Otevři boky|Levá jede dál vpřed. Boky otoč vpravo a pravou přines patou k nártu levé.|100|50|pass|45 36 t L0:I ^L0 r0,80
>Přešlápni|Pravou polož pozadu, špičkou proti směru jízdy, a prudce změň náklon.|50|55|lo|22 0 t L0:I R7,-13:O ^L0 ^R180 r80,120
>Pravá vzad ven|Celá váha na vnější hranu pravé. Oblouk se stáčí na opačnou stranu.|0|62|ld|55 -52 t R7,-13>0,0:O ^R180 r120,180
>Drž hranu|Volná noha je vzadu, trup vzpřímený.|0|62|ld|60 -57 R0 b
!Rovná stopa mezi hranami; Dvě nohy na ledě dlouho; Zvednutí těla
?Mohawk zůstává na stejném oblouku, choctaw přejde na opačný.
#bracket|3|8|-|Protitrojka (bracket)|Obrat proti přirozené rotaci.|6× na každou nohu
>Levá vpřed ven|Ramena natoč proti oblouku, ven z kruhu.|100|48|gu|90 -81 L0
>Obrat ven|Přes přední část nože, hrot stopy míří ven z kruhu.|100|75|pass|20 -18 L0 r0,180 c9
>Výjezd vzad dovnitř|Okamžitě srovnej boky a pokrč.|100|62|ba|90 -81 L0 b
!Obrat po ploše; Slabé předtočení; Změna oblouku
?Trojka má hrot dovnitř, bracket ven. Zkontroluj stopu.
#rocker|3|8|-|Zvrat (rocker)|Obrat na jedné noze se změnou oblouku.|5× na každou nohu
>Levá vpřed ven|Rotace jako do trojky.|100|48|gu|90 -80 L0
>Obrat|Přes přední část nože, hrot dovnitř prvního oblouku.|100|75|pass|20 0 L0 r0,-180 c-9
>Levá vzad ven|Náklon hned na druhou stranu, stejná hrana.|100|62|ld|90 80 L0 b
!Výjezd po vnitřní hraně; Přetočená ramena; Skok
?Vjezd i výjezd jsou na vnější hraně, jen oblouk se obrátí.
#counter|3|8|-|Protizvrat (counter)|Obrat proti rotaci se změnou oblouku.|5× na každou nohu
>Levá vpřed ven|Ramena natoč ven z kruhu.|100|48|gu|90 -80 L0
>Obrat|Přes přední část nože, hrot ven z prvního oblouku.|100|75|pass|20 0 L0 r0,180 c9
>Levá vzad ven|Přejdi rovnou do nového oblouku.|100|62|ld|90 80 L0 b
!Krátký nájezd; Dvojitá stopa; Tuhé koleno
?Nejdřív zvládni protitrojku, vjezd je stejný.
#twizzly|3|6|-|Twizzle|Souvislá rotace na jedné noze v pohybu.|5× na každou nohu
>Nájezd|Levá vpřed ven, těsná osa, paže připravené.|100|50|gu|70 -30 L0
>Rotace|Tlak těsně za zoubky, volná noha u kotníku. Točíš se a zároveň jedeš.|100|70|pass|120 0 L0 r0,-720
>Výjezd|Otevři paže a vyjeď po vnější hraně.|100|50|gu|80 -30 L0
!Trojka za trojkou místo plynulé rotace; Volná noha daleko; Zastavení na místě
?Hlavu nech dívat se do směru jízdy co nejdéle.
#krokova-pasaz|3|8|-|Krátká kroková pasáž|Spojit obraty do plynulého celku.|4× na obě strany
>Trojka|Levá vpřed ven s obratem na vzad dovnitř.|100|68|pass|80 -90 L0 r0,-180 c-9
>Přešlap|Přenes váhu na pravou vzad ven.|0|62|ld|60 -45 R0 b
>Otevři boky|Pravá jede dál vzad. Boky otevři vlevo a levou vytoč špičkou do směru jízdy.|0|56|pass|45 -30 t R0:O ^R180 r180,90
>Vykroč|Levou polož před sebe a jeď vpřed.|100|50|gu|80 60 t L-8,10>0,0 ^L0 r90,0
>Mohawk: otevři|Pravá vpřed dovnitř. Boky otoč vlevo a levou přines patou k nártu pravé.|0|54|pass|60 -55 t R0:I ^R0 r0,-80
>Mohawk: přešlápni|Levou polož pozadu, přenes na ni váhu a pravou zvedni.|100|60|ba|50 -45 t L-7,-13>0,0:I ^L180 r-80,-180
>Dojezd|Dlouhá hrana v držení.|100|62|ba|90 -70 L0>0 b
!Zastavení mezi prvky; Pohled dolů; Každý prvek v jiném rytmu
?Pusť si valčík a změň nohu na každou první dobu.
#trojka-vzad-dovnitr|3|7|-|Trojka vzad dovnitř|Přejít z jízdy vzad na vnější hranu vpřed.|6× na každou nohu
>Levá vzad dovnitř|Klidná hrana, ramena se začínají otáčet do kruhu.|100|62|ld|90 -81 L0 b
>Obrat|Tlak jde k patě, špička se odlehčí a otočí.|100|28|pass|20 -18 L0 r-180,-360 c-9
>Levá vpřed ven|Pokrč koleno a drž vnější hranu.|100|48|gu|90 -81 L0
!Skok přes obrat; Tlak na zoubcích; Boky zůstanou vzadu
?Nejdřív ramena, pak chvilku počkej a teprve potom otoč nohu.
#valcikove-trojky|2|8|c|Valčíkové trojky|Spojit trojku s hranou vzad do kruhu.|4 kruhy
>Levá vpřed ven|Nakloň se do kruhu, ramena předtáčej.|100|48|gu|80 -41 t L0 ^L0 r90,0
>Trojka|Zhoupni se na přední část nože a otoč se.|100|74|pass|28 -18 L0 r0,-180 c-9
>Levá vzad dovnitř|Krátce doznej po obratu.|100|62|pass|46 -23 L0 b
>Pravá vzad ven|Přešlápni na pravou a otevři se jako při dopadu.|0|62|ld|122 -62 R0 b
>Otevři boky|Pravá jede dál vzad, levou vytoč špičkou do směru jízdy.|0|56|pass|72 -36 t R0:O ^R180 r180,90
!Trojka mimo osu kruhu; Zastavení na hraně vzad; Pohled dolů
?Počítej na tři: hrana, trojka, vzad.
#pivot|1|4|c|Pivotka|Točit se kolem zoubku a pracovat s volnou nohou.|5× na každou stranu
>Zapíchni levý zoubek|Levou postav na zoubek, pravá jede po vnitřní hraně kolem ní.|40|85/50|lu|0 0 L0:T R32:I r0,-180
>Dokonči kruh|Ramena vedou, levá se jen otáčí na místě.|40|85/50|lu|0 0 L0:T R32:I r-180,-360
!Váha celá na zoubku; Trhavý rozjezd; Předklon
?Pravá kreslí kružnici jako kružítko, levá je hrot.
#kroky-na-zoubcich|1|4|c|Kroky na zoubcích|Najít zoubky a zpevnit kotníky.|4× šířka hřiště
>Levá|Zvedni patu a našlápni na zoubky levé.|100|92|pass|22 0 L-5:T
>Pravá|Vystřídej nohy, kolena propnutá, tělo vysoko.|0|92|pass|22 0 R5:T
!Zapíchnutí špičky v jízdě; Kývání; Pohled dolů
?Jen z místa nebo v úplně pomalé chůzi, za jízdy hrozí pád.
= Figury
#vaha|2|6|-|Váha (holubička)|Rovnováha s volnou nohou nad úrovní kyčle.|5× na každou nohu
>Najeď|Klidný skluz na levé, tělo vytažené.|100|50|gu|70 0 L0
>Skloň trup|Hrudník vpřed, pravá noha stoupá. Pohybují se současně jako houpačka.|100|55|sm|60 0 L0
>Drž|Stojná noha propnutá, hlava nahoře, noha nad kyčlí.|100|55|sp|120 0 L0
!Hlava dole; Trup klesá rychleji než noha; Pokrčená volná noha
?Nejdřív u mantinelu. Tlak těsně před středem nože, ne na zoubcích.
#mesic|3|6|-|Měsíc (spread eagle)|Jízda na obou nohách s vytočenými kyčlemi.|6× na každou stranu
>Najeď na pravou|Mírná vnitřní hrana pravé, levá volná.|0|50|gu|60 -40 R0
>Otevři boky|Pravá jede dál vpřed, boky a hrudník otoč do středu oblouku.|0|50|pass|45 -30 t R0>0,6:I ^R0 r0,-75
>Polož levou|Levou polož za pravou patou k patě. Špičky míří od sebe do jedné přímky.|50|45|up|45 -30 t R0,6>0,17:I L0,-22>0,-17:I ^R0 ^L180 r-75,-90
>Drž oblouk|Boky vpřed, hýždě zpevněné, paže do stran.|50|45|up|135 -90 t R0,17:I L0,-17:I ^R0 ^L180 r-90,-90
!Vystrčený zadek; Kolena propadlá dovnitř; Pohled dolů
?Pokud to kyčle nedovolí, začni v širokém postoji s pokrčenými koleny.
#mesicek-ina|3|6|-|Ina Bauer|Výrazná figura ve výpadu.|5× na každou stranu
>Najeď na levou|Přední koleno hluboko.|90|50|lu|70 -20 L0
>Polož pravou dozadu|Pravou za sebe na souběžnou stopu, špička vytočená ven.|65|50/45|lu|50 -20 L-5,14 R8,-14:I ^R150
>Drž|Přední noha pokrčená, zadní natažená, trup se otevírá vzad.|60|50/45|lu|130 -50 L-5,14 R8,-14:I ^R160
!Obě nohy v jedné stopě; Propadlá bedra; Váha jen na zadní noze
?Záklon přidej až ve chvíli, kdy udržíš nohy tři sekundy.
#vypad|1|5|-|Výpad v jízdě|Síla stehen a protažení třísel.|5× na každou nohu
>Skluz|Na obou nohách, ruce do stran.|50|50|st|60 0 L-7 R7
>Výpad|Levé koleno do pravého úhlu, pravou táhni vzadu po boku boty.|95|50|lu|130 0 L0
>Vrať se|Pravou přitáhni k levé, zvedej se rovně.|60|50|st|60 0 L-7 R7
!Koleno před špičkou; Zadní noha na noži; Předklon
?Trup drž svisle, jako by ti někdo táhl temeno nahoru.
#spirala-oblouk|2|6|-|Spirála na vnitřní hraně|Držet váhu v oblouku.|5× na každou nohu
>Najeď|Pravá vpřed dovnitř, tělo vytažené.|0|50|gu|70 -40 R0
>Zvedej nohu|Trup klesá a levá noha stoupá současně.|0|54|sm|60 -45 R0
>Drž oblouk|Noha nad kyčlí, náklon do kruhu.|0|54|sp|150 -115 R0
!Kyčel volné nohy se otevírá; Pokrčená stojná noha; Hrana se narovná
?Dívej se po oblouku dopředu, ne na led pod sebou.
#spirala-vzad|3|6|-|Spirála vzad|Rovnováha v poloze, kterou nevidíš.|5× na každou nohu
>Vzad ven|Pravá vzad ven v dopadovém držení.|0|62|ld|80 -50 R0 b
>Skloň se|Hrudník jde dolů, levá noha stoupá.|0|62|sm|60 -35 R0 b
>Drž|Paže do stran, stojná noha propnutá.|0|62|sp|130 -75 R0 b
!Prudké spuštění trupu; Váha na patě; Zvednutá brada a prohnutý krk
?Zkoušej ji až ve chvíli, kdy udržíš dopadovou polohu pět vteřin.
#hydroblade|3|6|-|Hydroblade|Extrémně nízká hrana s nataženou nohou.|5× na každou stranu
>Vnitřní hrana|Silný oblouk na pravé vnitřní hraně.|0|50|gu|80 -60 R0
>Klesni|Pokrč pravou co nejvíc, levou natáhni za tělo a ven.|0|50|hy|70 -65 R0
>Drž nízko|Hrudník nad kolenem, ruka jen těsně nad ledem.|0|50|hy|140 -140 R0
!Opření o ruku; Málo rychlosti; Pád z náklonu dovnitř
?Náklon roste až s rychlostí, z pomalé jízdy to nejde.
= Piruety
#pirueta-dve|1|6|-|Pirueta na dvou nohách|Najít osu rotace.|8×
>Příprava|Stůj na šířku boků, paže natoč vpravo.|50|58|st|0 0 L-8 R8
>Roztoč|Švihni pažemi vlevo a propni kolena.|50|62|up|0 0 L-7:I R7:O r0,-540
>Přitáhni paže|Ruce na hrudník, tlak za zoubky, rovnoměrně na obou nohách.|50|66|up|0 0 L-5 R5 r180,-900
>Vyjeď|Otevři paže, přenes váhu na pravou a vyjeď vzad.|0|62|ld|90 -70 R0>0 b
!Pohled dolů; Paže nad rameny; Putování po ledě
?Dívej se rovně do výšky očí, nezaostřuj na jeden bod.
#pirueta-jedna|2|8|-|Pirueta vzpřímená na jedné noze|Vycentrovaná rotace na levé noze.|8×
>Nájezd|Levá vpřed ven, zužující se oblouk, pravá noha zůstává vzadu.|100|50|gu|130 -200 L0
>Zahákni|Trojka na místě, tlak rychle před střed nože.|100|72|pass|14 -40 L0 r0,-180 c-6
>Centruj|Pravá noha projde do strany a před tělo. Točíš se na malém kroužku.|100|68|lf|0 0 L4:I r180,-900
>Zrychli|Stáhni paže i volnou nohu k tělu.|100|68|up1|0 0 L3:I r180,-1260
>Vyjeď|Pravá vzad ven, dopadové držení.|0|62|ld|90 -80 R0>0 b
!Uspěchané přitažení paží; Jízda na zoubku; Náklon mimo osu
?Dvě otáčky počkej s otevřenou pozicí, teprve pak zrychluj.
#pirueta-sed|3|8|-|Pirueta v sedě|Nízká poloha se stehnem vodorovně.|6×
>Nájezd|Levá vpřed ven, hluboké koleno.|100|50|gl|130 -200 L0
>Klesni|Pravou švihni obloukem a zároveň si sedni.|100|66|sd|14 -40 L0 r0,-180 c-6
>Drž sed|Stehno vodorovně, pravá noha vpředu, paže natažené.|100|62|sd|0 0 L5:I r180,-900
>Vstaň|Vytlač se do vzpřímené pozice a zrychli.|100|68|up1|0 0 L3:I r180,-900
>Vyjeď|Pravá vzad ven.|0|62|ld|90 -80 R0>0 b
!Pád na patu; Kulatá záda; Klesání až po ztrátě rychlosti
?Nejdřív zvládni kačenku v jízdě a dřep na jedné noze na suchu.
#pirueta-vaha|3|8|-|Pirueta ve váze|Rotace s trupem vodorovně.|6×
>Nájezd|Levá vpřed ven, silná hrana.|100|50|gl|140 -210 L0
>Skloň se|Hrudník dopředu a nahoru, pravá noha stoupá.|100|70|sm|14 -40 L0 r0,-180 c-6
>Drž|Noha ve výšce kyčle, stojná noha propnutá.|100|66|sp|0 0 L6:I r180,-900
>Vyjeď|Zvedni trup a přešlápni na pravou vzad ven.|0|62|ld|90 -80 R0>0 b
!Kopnutí nohou dřív než obrat; Hlava dole; Pokrčená stojná noha
?Mysli na délku od temene ke špičce, ne na výšku nohy.
#pirueta-vzad|3|8|-|Pirueta vzad|Rotační poloha pro všechny vícenásobné skoky.|8×
>Nájezd|Pravá vpřed dovnitř, zužující se oblouk.|0|50|gu|120 -190 R0
>Obrat|Přes přední část nože na vzad ven.|0|72|pass|14 -40 R0 r0,-180 c-6
>Překřiž|Točíš se na pravé, levá noha překřížená přes pravou.|0|68|up1|0 0 R3:O r180,-1260
>Vyjeď|Levou švihni dozadu a zůstaň na pravé.|0|62|ld|90 -80 R0 b
!Přechod na vnitřní hranu; Levý bok předbíhá; Křížení ve výšce kolene
?Zkoušej ji i na suchu s rotačním točítkem.
#pirueta-prechod|2|7|-|Ze dvou nohou na jednu|Přenést rotaci na jednu nohu bez vychýlení.|8×
>Příprava|Široký stoj, paže natočené vpravo.|50|58|st|0 0 L-9 R9
>Roztoč se|Švihni pažemi vlevo, otáčíš se na obou.|50|62|up|0 0 L-7:I R7:O r0,-720
>Zvedni pravou|Přesuň boky nad levou a pravou přilož ke kotníku.|100|68|up1|0 0 L-2:I r0,-900
>Vyjeď|Pravou polož vzad ven a otevři paže.|0|62|ld|90 -80 R0 b
!Zvednutí nohy bez přenosu váhy; Náklon stranou; Ruce od těla
?Pravou zvedni až ve chvíli, kdy se točíš na jednom místě.
#pirueta-zmena|3|8|-|Pirueta se změnou nohy|Pokračovat v rotaci na druhé noze.|6×
>Nájezd|Levá vpřed ven, zužující se oblouk.|100|50|gu|130 -200 L0
>Zahákni|Trojka na místě.|100|72|pass|14 -40 L0 r0,-180 c-6
>Toč na levé|Vycentruj a přitáhni pravou.|100|68|up1|0 0 L3:I r180,-900
>Přešlápni na pravou|Pravou polož těsně vedle a pokračuj ve stejné rotaci.|0|68|up1|0 0 R3:O r180,-900
>Vyjeď|Levou švihni dozadu a drž vnější hranu.|0|62|ld|90 -80 R0 b
!Dlouhý krok při výměně; Zastavení rotace; Vzpřímení na patu
?Výměna je malý krok pod tělo, ne skok do strany.
#pirueta-kombinace|3|9|-|Kombinace váha, sed, vzpřímeně|Měnit polohu bez ztráty osy.|5×
>Nájezd|Levá vpřed ven, silná hrana.|100|50|gl|130 -200 L0
>Zahákni|Skloň trup a zastav nájezd do rotace.|100|70|sm|14 -40 L0 r0,-180 c-6
>Váha|Trup i volná noha vodorovně.|100|66|sp|0 0 L5:I r180,-540
>Sed|Ohni koleno a pravou přenes před sebe.|100|62|sd|0 0 L5:I r180,-540
>Vzpřímeně|Vytlač se nahoru a přitáhni paže.|100|68|up1|0 0 L3:I r180,-900
>Vyjeď|Pravá vzad ven.|0|62|ld|90 -80 R0 b
!Zvedání přes patu; Zastavení mezi polohami; Příliš pomalý nájezd
?Každou polohu drž aspoň dvě otáčky, jinak ji nepočítej.
= Skoky
#kadetsky|2|7|-|Kadetský skok (trojkový)|První skok s dopadem na opačnou nohu.|10×
>Odraz|Levá vpřed ven, hluboké koleno, paže vzadu.|100|55|gl|80 -50 L0
>Vyšvihni|Pravé koleno nahoru, odraz přes zoubky.|100|85|tk|20 -8 L0
>Let|Půl otáčky, nohy krátce v rozkročení.|0|70|air|60 -10 air r0,-180
>Dopad|Pravá vzad ven, dopad přes bříško, pokrčit, levá vzad.|0|64|ld|110 -80 R0 b
!Rotace ještě na ledě; Dopad na dvě nohy; Předklon při dopadu
?Skoč nejdřív do délky, výška přijde sama.
#salchow|3|8|-|Salchow|Skok z levé vnitřní hrany vzad.|8×
>Vzad dovnitř|Po trojce jedeš na levé vzad dovnitř, pravá vzadu.|100|62|ld|80 -70 L0 b
>Švihni|Pravou obloukem dopředu, pokrčené koleno.|100|78|tk|25 -20 L0 b
>Let|Celá otáčka, váha nad pravou stranou.|0|70|airx|55 -10 air r180,-180
>Dopad|Pravá vzad ven, výdrž tři doby.|0|64|ld|110 -80 R0 b
!Přetočená trojka; Švih do strany; Odraz z plochy nože
?Po trojce chvíli počkej. Trpělivost udrží oblouk.
#toeloop|3|8|-|Toeloop|Zoubkový skok z pravé vnější hrany.|8×
>Vzad ven|Pravá vzad ven, levá noha se natahuje dozadu.|0|60|ld|80 -60 R0 b
>Zapíchni zoubek|Levý zoubek za tělo, váha se přetáhne přes něj.|40|62/85|gl|25 -12 R0 L-3,-20:T b
>Let|Celá otáčka, paže na hrudníku.|0|70|airx|55 -10 air r180,-180
>Dopad|Pravá vzad ven.|0|64|ld|110 -80 R0 b
!Zapíchnutí z boku; Rotace na zoubku před odrazem; Otevření paží moc brzy
?Zoubek slouží jako tyč skokana, neškrábe.
#rittberger|3|8|-|Rittberger (loop)|Odraz i dopad na stejné hraně.|8×
>Nájezd|Pravá vzad ven, levá lehce překřížená vpředu.|5|60|lo1|90 -80 R0 b
>Odraz|Stlač koleno a vyskoč přímo z hrany.|0|80|tk|15 -10 R0 b
>Let|Rotační poloha s překříženými nohami.|0|70|airx|45 -10 air r180,-180
>Dopad|Pravá vzad ven, paže otevřít.|0|64|ld|110 -80 R0 b
!Odraz z obou nohou; Přetočení ramen; Mělké koleno
?Sedni si do nájezdu jako na židli a pak vstaň do vzduchu.
#flip|3|8|-|Flip|Zoubkový skok z vnitřní hrany vzad.|8×
>Vzad dovnitř|Levá vzad dovnitř, krátká a rovná hrana.|100|62|ld|80 -35 L0 b
>Zapíchni zoubek|Pravý zoubek přímo za tělo.|60|66/85|gl|25 -8 L0 R3,-20:T b
>Let|Rotace vlevo, přenos na pravou stranu.|0|70|airx|55 -8 air r180,-180
>Dopad|Pravá vzad ven.|0|64|ld|110 -80 R0 b
!Změna na vnější hranu; Zoubek daleko do strany; Pohled na zoubek
?Mezi trojkou a odrazem nesmí být pauza ani druhý oblouk.
#lutz|3|8|-|Lutz|Zoubkový skok z vnější hrany proti rotaci.|6×
>Dlouhá vnější hrana|Levá vzad ven, oblouk vpravo, ramena klidná.|100|62|ld|130 40 L0 b
>Zapíchni zoubek|Pravý zoubek za tělo, hranu nezměň.|60|66/85|gl|22 6 L0 R3,-20:T b
>Let|Rotace vlevo proti oblouku nájezdu.|0|70|airx|55 0 air r180,-180
>Dopad|Pravá vzad ven, nový oblouk vlevo.|0|64|ld|110 -80 R0 b
!Překlopení na vnitřní hranu před odrazem; Předčasná rotace; Shrbená záda
?Tlak pod malíčkem levé drž, dokud se nezvedneš z ledu.
#axel|3|10|-|Axel|Jediný základní skok s odrazem vpřed, 1½ otáčky.|6×
>Nájezd|Z pravé vzad ven vykroč na levou vpřed ven.|100|52|gl|80 -40 L0
>Vyšvihni koleno|Pravé koleno a paže nahoru, odraz přes zoubky.|100|88|tk|20 -8 L0
>Přenes osu|Ve vzduchu převeď váhu nad pravou stranu a překřiž nohy.|0|70|airx|65 -8 air r0,-540
>Dopad|Pravá vzad ven, levou rázně dozadu.|0|64|ld|120 -80 R0 b
!Rotace dřív než výška; Švih nohou do strany; Zůstane se nad levou stranou
?Spoj dvě věci, které už umíš: kadetský skok a piruetu vzad. Zkoušej s trenérem.
#zajicek|1|5|c|Zaječí skok|První skok s dopadem na zoubek.|8×
>Skluz|Jeď na levé, pravá natažená vzadu.|100|50|gu|60 0 L0
>Švihni|Pravou švihni dopředu a odraz se.|100|80|tk|22 0 L0
>Let|Nohy jsou krátce v rozkročení.|0|70|spl|36 0 air
>Zoubek|Pravá dopadá krátce na zoubek.|0|90|pass|12 0 R5:T
>Odjezd|Hned pokračuj na levé.|100|50|gu|60 0 L0
!Dopad na plochý nůž; Dopad jen na jednu nohu; Předklon
?Rytmus je tá, dada: skok, zoubek, skluz.
#dopad-nacvik|1|5|c|Nácvik dopadové polohy|Zautomatizovat výjezd ze skoku.|10× na každou nohu
>Vzad na dvou|Skluz vzad, paže do stran.|50|62|st|40 -20 L-7 R7 b
>Přenes na pravou|Pokrč pravou a levou natáhni za tělo.|0|62|ld|100 -50 R7 b
>Drž|Koleno zůstává pokrčené, hrudník nahoře.|0|62|ld|100 -50 R7 b
!Propnuté koleno; Volná noha nízko a pokrčená; Paže za tělem
?Vydrž tři vteřiny. Každý dopad skoku má vypadat přesně takhle.
#poskoky-vzad|2|5|c|Poskoky vzad na dvou nohách|Zvyknout si na odraz i dopad při jízdě vzad.|3× 8 poskoků
>Podřep vzad|Váha na předních částech nožů.|50|64|lo|55 0 L-8 R8 b
>Odraz|Krátce nahoru přes špičky.|50|70|air|35 0 air b
>Dopad|Špičky, střed, pokrčit.|50|66|lo|55 0 L-8 R8 b
!Dopad na paty; Trup přepadá dozadu; Tvrdý dopad
?Dopad má být skoro neslyšný.
#pul-flip|2|6|-|Půlený flip|Odraz ze zoubku s půlobratem.|8×
>Vzad dovnitř|Levá vzad dovnitř, rovná a klidná.|100|62|ld|75 -30 L0 b
>Zapíchni zoubek|Pravý zoubek za tělo, váha se přesouvá dozadu.|60|66/85|gl|25 -8 L0 R3,-20:T b
>Let|Půl otáčky vlevo.|0|70|air|45 -5 air r-180,-360
>Dopad|Dopadni na pravý zoubek a hned vyjeď na levé vpřed.|100|60|gu|90 -20 L0
!Zoubek zapíchnutý stranou; Otáčení už na ledě; Dopad na obě nohy
?Slouží k nácviku odrazu, výška je důležitější než rotace.
#euler|2|6|-|Euler (půlený rittberger)|Spojovací skok mezi dva jiné.|8×
>Vzad ven|Pravá vzad ven, levá mírně vpředu.|0|62|lo1|75 -60 R0 b
>Odraz|Zhoupni se a odraz z pravé hrany.|0|78|up1|18 -12 R0 b
>Let|Celá malá otáčka nízko nad ledem.|0|70|airx|34 -10 air r180,-180
>Dopad|Levá vzad dovnitř, připravená na další odraz.|100|64|ld|100 -70 L0 b
!Dopad na vnější hranu; Velký oblouk letu; Zvednutá ramena
?Dopadáš na levou, takže můžeš hned pokračovat salchowem.
#roznozka|2|6|-|Skok s rozštěpem|Výška a rozsah bez velké rotace.|8×
>Vzad dovnitř|Levá vzad dovnitř, klidné paže.|100|62|ld|75 -30 L0 b
>Zoubek|Zapíchni pravý zoubek za sebe a pokrč obě nohy.|60|66/85|gl|24 -8 L0 R3,-20:T b
>Rozštěp|Vyskoč, půl otáčky a nohy rozraž do rozštěpu.|0|70|spl|46 -5 air r-180,-360
>Dopad|Přes zoubek na skluz vpřed.|100|58|gu|90 -20 L0
!Rozštěp dřív než výška; Předklon v letu; Tvrdý dopad
?Nejdřív nahoru, teprve potom nohy od sebe.
`;

SRC.inline = String.raw`
= Základ a bezpečí
#inline-postoj|1|4|-|Postoj a stabilní nohy|Rovné kotníky na všech čtyřech kolečkách.|5× 30 s na trávě, pak na asfaltu
>Na trávě|Kolečka na šířku ramen, kotníky svisle.|50|50|st|0 0 L-10 R10
>Podřep|Holeně tlač do jazyku boty, ruce před tělem.|50|52|lo|0 0 L-10 R10
>Předsuň nohu|Levou předsuň o půl brusle, stabilita vpřed i vzad se zlepší.|50|50|st|0 0 L-9,8 R9,-8
!Kotníky padají dovnitř; Záklon; Vedle sebe postavené nohy v jízdě přes nerovnosti
?Vždy helma, chrániče zápěstí, loktů a kolen. Na asfaltu se pád neklouže.
#inline-pad|1|4|-|Pád na chrániče|Padat dopředu na plast, ne na ruce.|8× na trávě
>Sniž se|Hluboký dřep, těžiště vpřed.|50|60|dp|30 0 L-10 R10
>Kolena|Dosedni na kolenní chrániče a klouzej.|50|75|dp|20 0 L-10 R10
>Zápěstí|Dlaně nahoru, prsty zvednuté, opři se o plast chráničů.|50|75|dp|10 0 L-10 R10
!Pád dozadu; Roztažené prsty na zemi; Křečovité zachraňování rovnováhy
?Pořadí: kolena, lokty, zápěstí. Hlava zůstává vzadu.
#inline-krok|1|6|c|Odraz a skluz|Střídavý krok celou řadou koleček.|6× 50 m
>Skluz na levé|Pravou odraz do strany všemi kolečky najednou.|100|48|gl|110 -14 L0 R6>34:I
>Návrat|Pravou přines pod tělo, polož ji téměř na střed.|100|50|pass|45 14 L0
>Skluz na pravé|Levá tlačí do strany, boky nízko.|0|48|gl|110 14 R0 L-6>-34:I
>Návrat|Levou přines pod tělo.|0|50|pass|45 -14 R0
!Odraz špičkou dozadu; Krátký skluz; Kývání trupu
?Na inlinech je nášlap mírně na vnější hranu, skluz se tím prodlouží.
#inline-citrony|1|5|c|Citrony na inlinech|Rozjezd bez zvedání nohou.|4× 30 m
>Rozevři|Špičky ven, zatlač přes paty do stran.|50|42|lo|60 0 L-6>-32:I R6>32:I
>Stáhni|Špičky k sobě a stehna stáhnou nohy zpět.|50|52|st|60 0 L-6:I R6:I
!Široké rozevření; Tlak špičkou; Propnutá kolena
?Kolečka drží víc než nůž na ledě, dělej užší rozsah.
#inline-nerovnosti|2|5|-|Přejezd nerovností|Projet spáru, mřížku nebo hrubý asfalt.|10 přejezdů
>Předsuň|Levou o celou brusli dopředu, kolena měkká.|50|48|st|60 0 L-6,12 R6,-12
>Odlehči přední|Váhu přesuň na zadní pravou, přední přejede volně.|30|45|st|50 0 L-6,12 R6,-12
>Přenes|Váha na levou, zadní dojede sama.|75|50|st|60 0 L-6,12 R6,-12
!Nohy vedle sebe; Ztuhlá kolena; Pohled pod nohy
?Spáru přejížděj co nejvíc kolmo.
#inline-trava|1|4|c|První kroky na trávě|Zvyknout si na výšku bruslí bez rozjetí.|5 min
>Krok levou|Špičky mírně ven, pravou zvedni a přenes váhu na levou.|100|50|pass|24 0 L-8
>Krok pravou|Polož pravou všemi kolečky naráz.|0|50|pass|24 0 R8
!Koukání na nohy; Rovná kolena; Dlouhé kroky
?Tráva kolečka zabrzdí. Na asfalt jdi, až se tu budeš cítit jistě.
#inline-jedna-noha|2|5|c|Skluz na jedné noze na inlinech|Udržet kolečka rovně pod tělem.|4× na každou nohu
>Na levé|Pravou nadzvedni ke kotníku, koleno stojné nohy nad špičkou.|100|50|pass|110 0 L0
>Výměna|Polož pravou vedle.|50|50|st|35 0 L-7 R7
>Na pravé|Totéž na pravé, ramena rovně.|0|50|pass|110 0 R0
>Výměna|Polož levou vedle.|50|50|st|35 0 L-7 R7
!Kotník padá dovnitř; Ruce za tělem; Zadržený dech
?Jeď po spáře nebo čáře a sleduj, jestli z ní nesjíždíš.
#inline-obrubnik|2|4|-|Vyjetí na obrubník|Překonat nízký schod bez zastavení.|6×
>Přijížděj|Pomalu a kolmo k hraně, váha na levé.|85|50|st|60 0 L-7 R7,4
>Přenes pravou|Zvedni pravou a polož ji celou na chodník.|100|50|tk|30 0 L-7
>Přenes váhu|Postav se na pravou a hned přines levou.|0|52|tk|30 0 R4
>Srovnej|Obě nohy vedle sebe, pokrč kolena.|50|50|st|50 0 L-8 R8
!Šikmý nájezd; Zakopnutí předním kolečkem; Pohled dolů
?Zkoušej u nízkého obrubníku a s volným místem za ním.
#inline-podrep|1|4|c|Podřepy v jízdě na inlinech|Zpevnit nohy pro nízký posed.|3× 8
>Jeď rovně|Nohy na šířku boků.|50|50|st|65 0 L-9 R9
>Podřep|Sedni si, ruce natáhni před sebe.|50|50|lo|75 0 L-9 R9
!Kolena se sbíhají; Zvednuté paty; Kulatá záda
?Dole vydrž dvě vteřiny, nahoru jdi rychle.
= Brzdění
#patni-brzda|1|6|-|Patní brzda|Nejbezpečnější brzda pro začátek.|15× z různé rychlosti
>Nůžky|Brzda je na pravé brusli. Pravou předsuň, levá nese váhu.|65|50/45|st|70 0 L-6,-10 R6,12
>Zvedni špičku|Špičku pravé nahoru, až se špalek dotkne země.|60|50/5|st|50 0 L-6,-12 R6,16
>Zatlač|Sedni si a tlač patou pravé dopředu a dolů.|50|45/5|lo|50 0 L-6,-14 R6,20
!Narovnání při brzdění; Rotace boků; Malé předsunutí
?Představ si, že si sedáš na nízkou židli a patou zašlapuješ dveře.
#inline-t|2|6|-|Brzda do T na inlinech|Ovládat rychlost tažením zadní nohy.|10× na každou nohu
>Skluz na levé|Celá váha na levé, koleno pokrčené.|100|50|pass|80 0 L0
>Přilož pravou|Pravou kolmo za levou, dotyk všech koleček.|85|50/50|st|70 0 L0 R0,-22:I ^R80
>Přitlač|Přidávej tlak, boky drž rovně.|75|50/50|lo|50 0 L0 R0,-22:I ^R80
!Velká váha na zadní noze; Tažení jen předního kolečka; Rotace do zatáčky
?Na inlinech se táhne po vnitřní straně koleček, na ledě po vnější hraně. Kolečka se obrušují, střídej nohy.
#inline-pluh|1|5|-|Pluh a zatáčka do kopce|Zpomalit bez brzdy.|8×
>Rozkroč|Široký postoj, kolena pokrčená.|50|48|lo|70 0 L-20:I R20:I
>Tlač paty|Špičky mírně dovnitř, kolečky tlač ven.|50|45|lo|60 0 L-26:I R26:I ^15
>Uzavři oblouk|Zatoč vlevo, dokud rychlost nezmizí.|45|48|st|90 -130 L-10 R10
!Křížení špiček; Úzký postoj; Použití v prudkém kopci
?Zatáčka do stoupání je brzda zdarma, hledej ji vždy předem.
#powerslide|3|8|-|Powerslide|Rychlé zastavení smykem.|10× na čistém hladkém povrchu
>Najeď|Střední rychlost, nízko.|50|50|lo|70 0 L-9 R9
>Otoč se|Půlobrat vlevo, váha na levé, která jede vzad.|90|58|lo|40 0 L-4 r0,-180
>Přilož smykovou|Pravou obloukem natáhni ve směru jízdy a polož ji kolmo na vnitřní stranu koleček.|80|58/50|lu|60 0 L-4 R14,-28:I b ^R-75
!Moc váhy na smykové noze; Prudký úhel koleček; Mokrý povrch
?Začni bez rychlosti: na místě hladkým tahem pravé nohy opiš půlkruh.
#inline-brzdna-zona|1|5|c|Brzdění do zóny|Zastavit patní brzdou na určeném místě.|10×
>Rozjezd|Střední rychlost, nohy na šířku boků.|50|50|st|70 0 L-7 R7
>Pravou vpřed|Předsuň pravou a zvedni její špičku.|60|50/8|st|40 0 L-6,-10 R6,14
>Zatlač|Sedni si a tlač patu do země.|50|46/5|lo|45 0 L-6,-12 R6,18
!Brzda až na čáře; Otočení boků; Tlak jen kotníkem
?Zónu dlouhou pět metrů zkracuj po půl metru.
#inline-spin-stop|2|5|-|Brzda otočkou|Zastavit v malém prostoru bez smyku.|8× na každou stranu
>Najeď|Pomalu, nohy na šířku ramen.|50|50|st|60 0 L-9 R9
>Předsuň levou|Levou veď vpředu, pravou vzadu a nakloň se vlevo.|55|48|lo|50 -90 L-7,10:O R7,-10:I
>Dotoč se|Oblouk se utahuje, až stojíš.|55|48|lo|34 -200 L-8,9:O R9,-9:I
!Vysoká rychlost; Vzpřímený trup; Nohy vedle sebe
?Funguje jen v malé rychlosti, jako záloha k patní brzdě.
#inline-t-leva|2|5|-|Brzda do T druhou nohou|Umět brzdit i slabší nohou.|10×
>Skluz na pravé|Jeď na pravé s pokrčeným kolenem.|0|50|pass|80 0 R0
>Přilož levou|Levou polož kolmo za patu pravé, táhni všechna kolečka.|15|50|st|50 0 L0,-20:O R0 ^L-80
>Přidej tlak|Zvyšuj tlak postupně, boky zůstávají vpředu.|35|50|st|35 0 L0,-20:O R0 ^L-85
!Brzdění jen předním kolečkem; Boky se otáčejí za nohou; Prudké dosednutí
?Kolečka se obrušují, proto nohy střídej.
= Technika jízdy
#inline-prekladani|2|7|c|Překládání na inlinech|Zatáčet se zrychlením.|4 kruhy na každou stranu
>Odraz pravou|Levá na vnější straně koleček, náklon dovnitř.|75|50|gl|60 -40 L-6>0:O R6>34:I
>Přelož|Stůj na levé. Pravou zvedni přes levou a polož ji všemi kolečky naráz.|100|50|pass|36 -24 L0>6:O
>Podtlač levou|Pravá nese, levou protlač pod tělem ven.|15|50|gl|48 -32 L6>33:O R-6>0:I
>Přitáhni levou|Jeď na pravé, levou vrať za její patou zpátky dovnitř kruhu.|0|50|pass|36 -24 R0>6:I
!Zakopnutí špičkou o patu; Vzpřímené tělo; Písek na povrchu
?Nejdřív na místě v trávě: krok přes, krok vedle.
#inline-a-zatacka|1|5|c|Zatáčka do A|První bezpečná změna směru.|8× na každou stranu
>Vpravo|Široké A, zatlač do levé nohy.|75|48|st|90 80 L-15:I R15
>Vlevo|Zatlač do pravé, tělo zůstane uprostřed.|25|48|st|90 -80 L-15 R15:I
!Rotace ramen; Propnutá kolena; Úzký postoj
?Tlačíš do levé, jedeš doprava.
#inline-paralelni|2|6|c|Paralelní oblouky z mírného kopce|Řídit rychlost tvarem oblouku.|6 sjezdů
>Oblouk vpravo|Pravou předsuň, kolečka rovnoběžně, náklon kolen.|60|50|lo|110 130 L-8,-7 R8,7
>Oblouk vlevo|Odlehči, vyměň přední nohu a překlop kolena.|40|50|lo|110 -130 L-8,7 R8,-7
!Oblouky se nedojíždějí; Obě nohy vedle sebe; Přehnaný náklon trupu
?Čím víc oblouk uzavřeš, tím pomaleji pojedeš.
#dvojity-odraz|3|7|c|Dvojitý odraz (double push)|Závodní technika s odrazem i při stahování.|5× 60 m
>Nášlap na vnější|Levou polož přes osu na vnější hranu.|100|50|gl|65 -22 L8>2:O
>Stáhni pod tělo|Tlač vnější hranou dovnitř pod těžiště.|100|50|lo1|50 22 L0:O
>Vnitřní odraz|Překlop na vnitřní a dokonči odraz do strany.|45|50|gl|65 22 L-32:I R-8>-2:O
>Pravá pod tělo|Stejné stažení vnější hranou na pravé.|0|50|lo1|50 -22 R0:O
!Stažení bez tlaku; Vysoký postoj; Spěch na překlopení
?Stopa jedné nohy připomíná protáhlé S.
#inline-vzad|2|6|c|Jízda vzad na inlinech|Couvat jistě a s přehledem.|4× 30 m
>C pravou|Pravou opiš oblouk ven a zpět.|65|58|lo|75 0 L-7 R7~32:I b
>C levou|Vyměň nohy a otoč hlavu přes rameno.|35|58|lo|75 0 R7 L-7~-32:I b
!Jízda bez ohlížení; Záklon; Tlak na přední kolečko
?Dívej se dozadu přes stejné rameno, dokud neskončíš úsek.
#inline-transition|2|6|-|Obrat vpřed a vzad na inlinech|Otočit se v jízdě bez zadrhnutí.|8× na každou stranu
>Nůžky|Levou vepředu, ramena předtoč vlevo.|50|50|st|70 0 L-7,8 R7,-8
>Obrat|Přední brusle na patu, zadní na špičku, otoč obě najednou.|50|25/75|up|35 0 L-7 R7 r0,-180
>Vzad|Pokrč kolena a srovnej nohy.|50|56|st|80 0 L-7 R7 b
!Obrat na všech kolečkách naplocho; Zastavení ramen; Rozkročení
?Pokud kolečka drhnou, ještě víc odlehči.
#inline-start|2|5|-|Start na inlinech|Zrychlit během prvních kroků.|8× 10 m
>Postav V|Paty k sobě, špičky ven, náklon dopředu.|50|68|lo|0 0 L-6:I R6:I ^-36
>První krok|Pravá tlačí, levé koleno jde vpřed.|0|70|hrn|32 0 R6>14,-12:I ^R34
>Druhý krok|Levá dopadla a hned tlačí.|100|70|hrn|40 0 L-6>-16,-12:I ^L-28
>Třetí krok|Prodluž odraz pravou.|0|62|hrn|52 0 R6>20,-10:I ^R20
>Skluz|Přejdi do nízkého posedu na levé.|100|52|gl|80 0 L-6>-3
!Skluz už v prvním kroku; Napřímení; Kroky do stran
?První tři kroky spíš běžíš, teprve pak kloužeš.
#inline-prekladani-vzad|3|7|c|Překládání vzad na inlinech|Zatáčet vzad se zrychlením.|3 kruhy na každou stranu
>Odraz levou|Jedeš vzad, pravá veze, levá tlačí od středu.|25|60|gl|60 -40 R6>0:O L-6>-32:I b
>Přelož levou|Stůj na pravé, levou přenes přes ni.|0|60|pass|36 -24 R0>-6:O b
>Podtlač pravou|Levá nese, pravá tlačí pod tělem.|85|60|gl|48 -32 R-6>-30:O L6>0:I b
>Vrať pravou|Pravou polož dovnitř kruhu.|100|60|pass|36 -24 L0>-6:I b
!Zakopnutí patou; Pohled dolů; Vzpřímený trup
?Dívej se přes rameno do středu kruhu.
#inline-hak|2|6|c|Jízda v háku|Ušetřit síly za druhým bruslařem.|4× 2 min, pak výměna
>Odraz pravou|Jeď půl metru až metr za vedoucím a odrážej se ve stejném rytmu.|100|48|hgx|95 -12 L0 R6>34:I
>Přines pravou|Ruka na zádech, pohled přes rameno vedoucího.|100|48|hgy|45 6 L0
>Odraz levou|Sleduj jeho boky, ne kolečka.|0|48|hgx|95 12 R0 L-6>-34:I
>Přines levou|Drž stálou vzdálenost.|0|48|hgy|45 -6 R0
!Prudké brzdění v háku; Pohled na nohy; Jiný rytmus než vedoucí
?Domluvte si povely pro zpomalení a překážku.
#inline-kopec|2|6|c|Výjezd do kopce|Udržet rychlost krátkými odrazy.|5× 50 m
>Odraz pravou|Kratší a rychlejší odraz, trup nakloň do svahu.|90|60|gl|44 -6 L-2 R6>24:I
>Přines pravou|Hned zpátky pod tělo.|100|60|pass|22 3 L-2
>Odraz levou|Stejně rychle druhá noha.|10|60|gl|44 6 R2 L-6>-24:I
>Přines levou|Skluz je krátký, nečekej.|0|60|pass|22 -3 R2
!Dlouhý skluz; Předklon v pase; Odraz špičkou
?Přidej práci paží dopředu a dozadu.
#inline-vnejsi|2|6|c|Vnější hrany na inlinech|Najít vnější stranu koleček pro silnější odraz.|4× 50 m
>Levá vnější|Levou polož blízko středu a nakloň ji na vnější stranu.|100|48|gu|95 -60 L-6
>Pravá vnější|Přešlápni a nakloň se na druhou stranu.|0|48|gu|95 60 R6
!Lámání v pase; Kolečka jen rovně; Krátká výdrž
?Na prázdném parkovišti si nakresli křídou vlnovku.
#inline-obrat-krokem|2|5|-|Obrat krokem na inlinech|Otočit se do jízdy vzad bez smyku.|8× na každou stranu
>Jeď na pravé|Levá volná u kotníku.|0|50|pass|60 0 R0
>Otevři boky|Pravá jede dál vpřed, boky otoč vlevo.|0|52|pass|42 0 t R0 ^R0 r0,-90
>Levou pozadu|Levou polož špičkou proti směru jízdy a přenes na ni váhu.|100|60|pass|45 0 t L-7,-10>0,0 ^L180 r-90,-180
>Jeď vzad|Pravou přines vedle a pokrč kolena.|50|60|st|80 0 L0>-8 R8 b
!Smyk koleček do strany; Obrat rameny; Pohled dolů
?Jdi do něj pomalu, kolečka se na rozdíl od nože nesmeknou.
= Slalom a hry
#ryba|1|6|c|Ryba (fish) kolem kuželů|První slalomový prvek, obě nohy v jedné vlně.|6× 10 kuželů
>Vpravo|Nohy za sebou, boky natáčej do oblouku.|50|50|st|62 80 L-4,10 R4,-10 k
>Vlevo|Ramena míří rovně, točí se jen boky.|50|50|st|62 -80 L-4,10 R4,-10 k
!Rotace celého těla; Dlouhá mezera mezi nohama; Tuhá kolena
?Kužely po 80 cm, začátečníci klidně po 120 cm.
#had|2|6|c|Had (snake)|Vlna s nohama za sebou v jedné stopě.|6× 10 kuželů
>Oblouk vpravo|Levá vede, pravá jede přesně za ní.|55|50|st|62 85 L0,16 R0,-16 k
>Oblouk vlevo|Kolena se překlápějí jedno po druhém.|55|50|st|62 -85 L0,16 R0,-16 k
!Zadní noha řeže oblouk; Pohled na kužel; Nohy vedle sebe
?Zadní noha řídí, přední ukazuje cestu.
#krizek|2|7|c|Křížený slalom (criss-cross)|Křížit nohy v plynulém rytmu.|6× 10 kuželů
>Otevři|Nohy od sebe, kužel projede mezi nimi.|50|48|st|50 0 L5>-15 R-5>15 kc
>Zkřiž|Stáhni nohy a pravou veď před levou.|50|50|st|50 0 L5,-9 R-5,9
!Křížení špičkami do sebe; Velký rozkrok; Zpomalování
?Nejdřív bez kuželů podle čáry na asfaltu.
#jedna-noha-slalom|3|8|c|Slalom na jedné noze|Hrany a síla kotníku.|5× na každou nohu
>Ven|Levá na vnější straně koleček.|100|50|lf|62 -80 L0 k
>Dovnitř|Překlop koleno, volná noha pomáhá švihem.|100|50|lf|62 80 L0 k
!Dopomoc druhou nohou; Příliš velké oblouky; Předklon
?Rychlost vytváří pohyb kyčle, najeď ale svižně.
#inline-skok|2|6|-|Skok přes čáru a malou překážku|Zvládnout obrubník.|3× 8
>Nájezd|Nohy mírně za sebou, podřep.|50|60|lo|70 0 L-8,4 R8,-4
>Odraz|Obě nohy najednou, kolena k hrudníku.|0|70|airk|60 0 air
>Dopad|Všechna kolečka, levá mírně vpředu, hned pokrč.|55|52|lo|80 0 L-8,8 R8,-8
!Dopad na paty; Nohy vedle sebe při dopadu; Pohled pod sebe
?Začni nakreslenou čárou, pak hůl nebo prkénko, obrubník až nakonec.
#sprint-inline|3|8|c|Intervaly na rovině|Kondice bruslaře v létě.|6× 1 min rychle, 2 min volně
>Odraz pravou|Nízký posed, ruka na zádech, dlouhý odraz.|100|48|hgx|95 -14 L0 R6>38:I
>Přines pravou|Vrať ji nízko nad zemí pod tělo, posed se nezvedá.|100|48|hgy|45 7 L0
>Odraz levou|Totéž na druhou stranu. Frekvenci drž stejnou celou minutu.|0|48|hgx|95 14 R0 L-6>-38:I
>Přines levou|Vrať ji pod tělo a navaž dalším odrazem.|0|48|hgy|45 -7 R0
!Přepálený začátek; Zvedání posedu; Trénink v provozu
?Pokud v posledním intervalu nedržíš posed, zkrať je na 40 s.
#inline-vzad-slalom|2|6|c|Slalom vzad mezi kužely|Číst dráhu přes rameno.|6× 8 kuželů
>Oblouk doprava|Boky vedou, pohled přes rameno.|45|58|st|62 80 L-8 R8 b k
>Oblouk doleva|Plynule překlop kolena.|55|58|st|62 -80 L-8 R8 b k
!Pohled na nejbližší kužel; Rovná kolena; Trhavé oblouky
?Začni s kužely tři metry od sebe a postupně je přibližuj.
#krizek-vzad|3|6|c|Křížený slalom vzad|Křížit nohy při jízdě vzad.|6× 8 kuželů
>Rozevři|Nohy jedou od sebe, kužel projede mezi nimi.|50|58|lo|42 0 L6>-20:I R-6>20:I b kc
>Zkřiž|Stáhni nohy k sobě a levou veď před pravou.|50|60|st|42 0 L-20>6 R20>-6 b
!Dotek koleček; Křížení na úrovni kotníků; Pohled dolů
?Nohy při křížení posuň předozadně, aby měla kolečka místo.
#inline-orel|3|6|-|Orel (heel to heel)|Otevřít kyčle a jet bokem.|6× na každou stranu
>Najeď na pravou|Mírný oblouk vlevo.|0|50|pass|55 -35 R0
>Otevři boky|Pravá jede dál, hrudník otoč do středu.|0|50|pass|45 -30 t R0>0,6:I ^R0 r0,-75
>Polož levou|Levou polož za pravou patou k patě.|50|48|lo|45 -32 t R0,6>0,17:I L0,-22>0,-17:I ^R0 ^L180 r-75,-90
>Jeď obloukem|Obě brusle na jednom kruhu, kolena pokrčená.|50|48|lo|120 -100 t R0,17:I L0,-17:I ^R0 ^L180 r-90,-90
!Zavřené kyčle; Předklon; Nohy na dvou různých stopách
?Čím pokrčenější kolena, tím snáz se kyčle otevřou.
#inline-180|3|6|-|Skok s půlobratem|Dopadnout do jízdy vzad.|8×
>Nájezd|Podřep, paže natoč proti rotaci.|50|56|lo|70 0 L-8 R8
>Odraz a obrat|Vyskoč a otoč hlavu, ramena i boky vlevo.|50|70|airk|50 0 air r0,-180
>Dopad vzad|Dopad na obě nohy, pokrč a jeď vzad.|50|60|lo|90 0 L-8 R8 b
!Rotace zahájená až ve vzduchu; Dopad na paty; Úzký postoj
?Nejdřív na trávě, pak na místě a teprve potom z jízdy.
#inline-schod|3|5|-|Seskok ze schodu|Bezpečně dopadnout z malé výšky.|6×
>Najeď|Kolmo ke hraně, nohy na šířku boků.|50|50|lo|65 0 L-8 R8
>Odlehči|Lehce přitáhni kolena, neodrážej se nahoru.|50|60|airk|45 0 air
>Dopad|Obě nohy naráz, levá mírně vpředu, hluboko pokrč.|55|52|dp|75 0 L-8,8 R8,-8
!Propnuté nohy; Záklon; Pohled na hranu
?Chrániče a helma jsou nutnost. Začni na patnácti centimetrech.
`;

SRC.sucho = String.raw`
= Rozcvička a pohyblivost
#kotniky|1|3|c|Koleno ke zdi|Ohyb kotníku pro hluboký postoj.|2× 12 na každou nohu
>Výchozí postoj|Levá stopa 8 až 10 cm od zdi, pata na zemi.|60|45|st|0 0 L-6,8 R6,-12
>Koleno vpřed|Tlač koleno ke zdi nad druhý prst, pata se nezvedá.|75|50|lo|0 0 L-6,8 R6,-12
!Pata se zvedá; Koleno padá dovnitř; Rychlé hmitání
?Dosáhneš na zeď? Posuň chodidlo o centimetr dál.
#kycle|1|4|c|Otevření kyčlí ve výpadu|Rozsah pro odraz do strany, mohawk i měsíc.|2× 8 na každou stranu
>Výpad|Levá vpředu, pravé koleno na zemi.|75|50|hk|0 0 L-6,26 zi_na_pravém_koleni
>Vytoč koleno|Levé koleno tlač ven a boky dolů.|75|50|hk|0 0 L-10,26 zi_na_pravém_koleni
!Prohnutá bedra; Zadržený dech; Bolest v koleni
?V krajní poloze dvakrát pomalu vydechni.
#dynamicka-rozcvicka|1|5|c|Švihy a kroužení|Zahřát se před vstupem na led.|2× 12 na každou nohu
>Švih vpřed|Stoj na levé, pravá švihá vpřed do výšky boků.|100|50|lf|0 0 L0
>Švih vzad|Trup zůstává vzpřímený, břicho zpevněné.|100|50|gu|0 0 L0
!Kývání trupem; Švih přes bolest; Vynechání druhé nohy
?Protahování s dlouhou výdrží nech až po tréninku.
#kocka|1|3|c|Kočičí hřbet|Rozhýbat páteř před tréninkem.|2× 10
>Vyhrb se|Na všech čtyřech vytáhni záda ke stropu a vydechni.|60|50|kn|0 0 zna_kolenou_a_rukou
>Povol|Nadechni se a nech břicho klesnout, hlava nahoru.|60|50|kn2|0 0 zna_kolenou_a_rukou
!Propnuté lokty; Pohyb jen v krku; Spěch
?Jeden pohyb trvá jeden celý nádech nebo výdech.
#predklon-v-sedu|1|4|c|Předklon v sedu|Protáhnout zadní stranu stehen.|3× 30 s
>Seď rovně|Nohy natažené, špičky k sobě, záda dlouhá.|60|50|se0|0 0 zna_hýždích_a_nohách
>Předkloň se|Ohni se v kyčlích a sáhni ke špičkám.|60|50|se|0 0 zna_hýždích_a_nohách
!Kulatá záda; Hmitání; Pokrčená kolena
?Protahuj až po tréninku, před ním dej přednost švihům.
#kotnik-kruhy|1|3|c|Kroužení kotníkem|Připravit kotníky na boty.|10 kruhů na každou stranu
>Zvedni pravou|Stůj na levé a špičkou pravé opisuj velké kruhy.|100|50|lf|0 0 L-6
>Vystřídej|Totéž levou, stojné koleno mírně pokrčené.|0|50|lf|0 0 R6
!Pohyb z kolene; Rychlé malé kroužky; Propnutá stojná noha
?Zvládneš to i při čištění zubů.
#hluboky-drep-drzeni|1|4|c|Výdrž v hlubokém dřepu|Uvolnit kyčle a kotníky.|3× 40 s
>Klesni|Chodidla celá na zemi, kolena nad špičkami.|50|46|dp|0 0 L-14 R14 ^-15
>Vydrž|Lokty tlač kolena od sebe, hrudník nahoru.|50|46|dp|0 0 L-15 R15 ^-18
!Paty ve vzduchu; Kolena dovnitř; Zakulacená bedra
?Pokud se paty zvedají, podlož je tenkou knihou.
= Rovnováha
#stoj-na-jedne|1|4|c|Stoj na jedné noze se zavřenýma očima|Rovnováha bez pomoci zraku.|4× 30 s na každou nohu
>Na levé|Koleno měkké, tlak ve třech bodech: palec, malík, pata.|100|50|lf|0 0 L0
>Zavři oči|Drobné pohyby kotníku jsou v pořádku, boky drž rovně.|100|50|lf|0 0 L0
!Propnuté koleno; Zadržený dech; Prsty zaťaté do země
?Příliš snadné? Stoupni si na složený ručník.
#hodiny|2|5|c|Hodiny|Kontrola kolena ve všech směrech.|3 kola na každou nohu
>Dvanáctka|Stoj na levé, pravou se dotkni co nejdál vpředu.|95|48|ba|0 0 L0 R4,34>4,34
>Trojka|Pravou se dotkni vpravo, koleno levé drž nad prsty.|95|50|lo1|0 0 L0 R34,0>34,0
>Šestka|Dotek vzadu, trup se mírně předkloní.|95|55|gl|0 0 L0 R4,-34>4,-34
!Přenesení váhy na dotýkající se nohu; Koleno dovnitř; Zvednutá pata
?Směr trojky nejvíc připomíná bruslařský odraz.
#vaha-na-suchu|2|4|-|Váha na suchu|Zadní řetězec a rovnováha pro figury.|3× 8 na každou nohu
>Stoj|Na levé, koleno mírně pokrčené.|100|50|up1|0 0 L0
>Předklon z kyčle|Trup a pravá noha tvoří jednu čáru.|100|52|sp|0 0 L0
>Návrat|Zatlač do paty a zpevni hýždě.|100|45|up1|0 0 L0
!Kulatá záda; Otevření boku; Pohyb jen z beder
?Polož si na záda tyč. Musí se dotýkat hlavy, hrudníku i kostrče.
#cap-na-suchu|1|3|c|Stoj na jedné s pohybem hlavy|Trénovat rovnováhu, když se dívá jinam.|3× 30 s na každou nohu
>Stoj na levé|Podřep jako na ledě, otáčej hlavu vlevo a vpravo.|100|50|pass|0 0 L-4
>Stoj na pravé|Vystřídej a zkus sledovat pohybující se ruku.|0|50|pass|0 0 R4
!Propnuté koleno; Zadržený dech; Chodidlo se kroutí
?Přidej házení míčku o zeď.
#mrtvy-tah-jedna|2|5|c|Mrtvý tah na jedné noze|Zadní strana stehen a stabilní kyčel.|3× 8 na každou nohu
>Stoj|Váha na levé, koleno mírně pokrčené.|100|50|pass|0 0 L0
>Předkloň se|Trup klesá, pravá noha jde dozadu, tělo tvoří přímku.|100|48|sp|0 0 L0
!Otočená kyčel; Kulatá záda; Spěch dolů
?Představ si, že patou zavíráš dveře za sebou.
#lyzar|2|4|c|Tichý doskok na jednu|Zpevnit koleno pro dopady.|3× 6 na každou nohu
>Podřep|Stůj na obou, paže vzadu.|50|56|lo|0 0 L-8 R8
>Výskok|Odraz z obou nohou nahoru.|50|70|air|0 0 air
>Doskoč na levou|Dopad na levou, koleno nad špičkou, vydrž dvě vteřiny.|100|56|lo1|0 0 L-4
!Koleno padá dovnitř; Hlasitý dopad; Okamžité přešlápnutí
?Pro druhou stranu zapni Zrcadlit.
= Síla
#drep|1|5|c|Dřep v bruslařském posedu|Výdrž ve stehnech.|4× 12, poslední opakování výdrž 15 s
>Stoj|Na šířku ramen, špičky mírně ven.|50|50|up|0 0 L-13 R13
>Dřep|Boky dozadu a dolů, stehna vodorovně.|50|48|dp|0 0 L-13 R13
!Zvedání pat; Kolena dovnitř; Kulatá bedra
?Dolů na tři doby, nahoru na jednu.
#bulharsky-drep|2|6|c|Bulharský dřep|Síla jedné nohy jako při odrazu.|3× 10 na každou nohu
>Nahoře|Pravý nárt opři za sebou o lavičku, levá vpředu.|85|50|pass|0 0 L0,14
>Dole|Klesni svisle, koleno míří nad prsty.|85|48|lu|0 0 L0,14
!Příliš krátká vzdálenost; Odraz ze zadní nohy; Koleno dovnitř
?Mírný předklon víc zapojí hýždě.
#pistole|3|6|c|Dřep na jedné noze|Příprava na kačenku a piruetu v sedě.|3× 5 na každou nohu
>Stoj|Na levé, pravá před tělem.|100|50|ba|0 0 L0
>Dolů|Pomalu klesej k lavičce, později až dolů.|100|45|sd|0 0 L0
!Pád do dřepu; Zvednutá pata; Vtočené koleno
?Začni sedáním na židli a postupně ji snižuj.
#kopenhagen|3|4|c|Boční vzpor na třísla|Prevence nejčastějšího hokejového zranění.|3× 20 s na každou stranu
>Nastav|Lehni si na pravý bok, opři se o předloktí a vrchní levou polož na lavičku.|60|50|kp0|0 0 zna_předloktí_a_boku
>Zvedni boky|Tlač levou do lavičky a zvedni boky, tělo je v jedné přímce.|60|50|kp|0 0 zna_předloktí_a_levé_noze
!Propadlé boky; Rotace trupu; Příliš dlouhá páka hned na začátku
?Lehčí varianta: na lavičce je koleno, ne kotník. Nákres ukazuje jen zatíženou nohu.
#stolicka|1|3|c|Sed u zdi|Vytrvalost stehen v nízkém posedu.|4× 40 s
>Sedni si|Záda u zdi, stehna vodorovně, chodidla pod koleny.|50|50|ws|0 0 L-10 R10
>Vydrž|Dýchej klidně a tlač celými chodidly.|50|50|ws|0 0 L-10 R10
!Ruce opřené o stehna; Kolena dovnitř; Příliš vysoký sed
?Zkus střídavě nadzvedávat paty.
#most|1|4|c|Most|Zapojit hýždě, motor každého odrazu.|3× 12
>Lehni si|Leh na zádech, kolena pokrčená, chodidla na zemi.|60|45|br0|0 0 zna_zádech_a_chodidlech
>Zvedni boky|Zatlač patami, až tělo tvoří přímku od ramen ke kolenům.|60|45|br|0 0 zna_ramenou_a_chodidlech
!Prohnutá bedra; Tlak na špičkách; Rychlé padání dolů
?Nahoře vydrž dvě vteřiny a stáhni hýždě.
#most-jedna|2|4|c|Most na jedné noze|Vyrovnat sílu obou stran.|3× 8 na každou nohu
>Nastav|Boky nahoře na obou nohách.|60|45|br|0 0 zna_ramenou_a_chodidlech
>Natáhni pravou|Pravou natáhni vpřed, boky zůstanou ve stejné výšce.|100|45|brj|0 0 zna_ramenou_a_levé_noze
!Pokles boku; Otočení pánve; Tlak do krku
?Polož si na boky lahev, nesmí se skutálet.
#prkno|1|3|c|Prkno|Pevný střed těla.|3× 30 až 45 s
>Zaujmi polohu|Dlaně pod rameny, tělo v přímce, břicho zpevněné.|60|50|pl|0 0 zna_dlaních_a_špičkách
>Drž|Tlač patami dozadu a dýchej.|60|50|pl|0 0 zna_dlaních_a_špičkách
!Prohnutá bedra; Zvednuté boky; Zadržený dech
?Raději tři čisté krátké výdrže než jedna dlouhá a prohnutá.
#horolezec|2|4|c|Horolezec|Střed těla a rychlé střídání nohou.|4× 30 s
>Pravé koleno|Z prkna přitáhni pravé koleno k hrudníku.|100|50|mc|0 0 zna_dlaních_a_levé_noze
>Levé koleno|Vyměň nohy, boky zůstanou nízko.|0|50|mc|0 0 zna_dlaních_a_pravé_noze
!Boky nahoře; Ramena za dlaněmi; Dupání
?Začni pomalu, tempo zvyšuj, jen dokud se trup nehýbe.
#mrtvy-brouk|1|4|c|Mrtvý brouk|Oddělit práci nohou od trupu.|3× 8 na každou stranu
>Výchozí poloha|Leh na zádech, kolena nad boky, ruce ke stropu.|60|50|db0|0 0 zna_zádech
>Natáhni pravou|Pravou nohu a opačnou ruku natáhni těsně nad zem.|100|50|db|0 0 zna_zádech
>Zpět|Vrať se do výchozí polohy.|60|50|db0|0 0 zna_zádech
>Natáhni levou|Totéž na druhou stranu.|0|50|db|0 0 zna_zádech
!Bedra se zvedají od země; Zadržený dech; Rychlost
?Bedra tlač do podložky celou dobu.
#vypony|1|3|c|Výpony na špičky|Kotníky a lýtka pro odraz.|3× 15
>Stoj|Nohy na šířku boků.|50|50|up|0 0 L-8 R8
>Výpon|Vytlač se vysoko na bříška chodidel a chvíli vydrž.|50|92|vy|0 0 L-8 R8
!Kotníky padají ven; Pád zpátky na paty; Houpání
?Později to zkus na jedné noze a z okraje schodu.
#bocni-vypad|1|4|c|Boční výpady|Síla a rozsah pro odraz do strany.|3× 8 na každou stranu
>Výpad vlevo|Levé koleno pokrč nad špičku, pravou nech nataženou.|85|50|lo|0 0 L-22 R22
>Střed|Odtlač se a vrať váhu na střed.|50|50|st|0 0 L-22 R22
>Výpad vpravo|Totéž na druhou stranu.|15|50|lo|0 0 L-22 R22
>Střed|Zpět na střed.|50|50|st|0 0 L-22 R22
!Zvednutá pata; Koleno dovnitř; Předklon
?Špičky míří obě dopředu, boky jdou dozadu jako na židli.
#vystup-na-bednu|1|4|c|Výstup na bednu|Síla jedné nohy při narovnání.|3× 10 na každou nohu
>Levou nahoru|Stůj na pravé a celou levou polož na bednu.|0|50|tk|0 0 R0
>Vystup|Přenes váhu na levou patu, narovnej nohu a pravé koleno vytáhni nahoru.|100|46|tk|0 0 L0
!Odraz ze spodní nohy; Koleno dovnitř; Pád dolů
?Sestupuj tři vteřiny, tam se síla buduje nejvíc.
= Odraz a rotace
#bruslarske-skoky|2|5|c|Bruslařské skoky do stran|Výbušný odraz do strany a stabilní dopad.|4× 10
>Dopad na levou|Měkce, koleno nad prsty, pravá za tělem.|100|55|gl|0 0 L-26
>Přelet|Odraz vnitřní stranou chodidla do dálky.|0|70|air|0 0 air
>Dopad na pravou|Ztlum a vydrž sekundu, pak zpět.|0|55|gl|0 0 R26
!Dopad na propnutou nohu; Koleno dovnitř; Spěch bez výdrže
?Nejdřív stabilita, pak vzdálenost, nakonec rychlost.
#rotacni-vyskok|2|5|-|Výskok s celou otáčkou|Osa a paže pro skoky na ledě.|3× 6
>Podřep|Nohy na šířku boků, paže vpravo.|50|55|lo|0 0 L-8 R8
>Výskok|Nejdřív nahoru, potom paže na hrudník a rotace vlevo.|0|70|airx|0 0 air r0,-360
>Dopad|Přes špičky na pravou, levá vzad, paže do stran.|0|60|ld|0 0 R4
!Rotace z podlahy; Hlava dolů; Dopad na propnutou nohu
?Dopad drž dvě sekundy. Kdo se nezastaví, ještě netočí v ose.
#svihadlo|1|4|c|Švihadlo|Pružnost kotníků a rytmus.|5× 45 s, pauza 30 s
>Odraz|Nízko přes bříška chodidel, kolena měkká.|50|72|up|0 0 L-5 R5
>Let|Jen pár centimetrů, lokty u těla.|0|70|air|0 0 air
!Dopad na paty; Vysoké skoky; Točení celými pažemi
?Střídej: 10× snožmo, 10× levá, 10× pravá.
#reakcni-start|2|5|-|Reakční start|První tři kroky z různých poloh.|8× 5 m, pauza 40 s
>Postoj|Nízko, váha na bříškách.|50|70|lo|0 0 L-13 R13
>První krok|Na signál levé koleno vpřed, pravá do natažení.|30|80|tk|30 0 R4
>Sprint|Krátké kroky, trup v náklonu.|100|75|gl|60 0 L-4>-4
!Krok vzad před startem; Narovnání; Dlouhý první krok
?Měň signál: tlesknutí, míček, barva.
#slide-krok|1|5|c|Bruslařský krok na suchu|Nacvičit celý odraz bez ledu.|3× 45 s
>Nízko na levé|Hluboký posed na levé, pravá natažená stranou.|100|48|gl|0 0 L-3 R3>34
>Přines pravou|Pravou přitáhni pod tělo.|100|48|lo1|0 0 L-3
>Nízko na pravé|Přenes váhu a natáhni stranou levou.|0|48|gl|0 0 R3 L-3>-34
>Přines levou|Levou přitáhni pod tělo.|0|48|lo1|0 0 R3
!Zvedání trupu mezi kroky; Koleno dovnitř; Krátké natažení
?Před zrcadlem hlídej, že hlava zůstává ve stejné výšce.
#prekladani-na-suchu|2|5|c|Překládání na suchu|Zapamatovat si pořadí nohou.|3× 10 na každou stranu
>Pravou přes levou|Stůj nízko na levé, pravou přenes přes ni.|100|50|lo1|14 0 L-7>7 r90,90
>Levou zpod pravé|Váha na pravé, levou protáhni zadem do strany.|0|50|lo1|14 0 R-7>7 r90,90
!Narovnání při kroku; Špičky do strany; Skákání
?Uvaž si kolem pasu gumu a jdi proti jejímu tahu.
#vyskok-na-bednu|2|5|c|Výskok na bednu|Výbušná síla s měkkým dopadem.|4× 5
>Připrav se|Rychlý podřep, paže dozadu.|50|56|lo|0 0 L-9 R9
>Vyskoč|Paže nahoru, kolena přitáhni.|50|70|airk|30 0 air
>Dopadni|Celá chodidla na bednu, stejný podřep jako při odrazu.|50|50|lo|14 0 L-9 R9
!Příliš vysoká bedna; Dopad na okraj; Seskok zpátky dolů
?Dolů vždy sestup, neseskakuj.
#rotace-dopad|2|5|c|Skok se čtvrtobratem|Naučit se řídit rotaci a zastavit ji.|3× 8
>Podřep|Paže natoč proti rotaci.|50|56|lo|0 0 L-8 R8
>Čtvrtobrat|Vyskoč a otoč se vlevo o čtvrt kruhu.|50|70|air|0 0 air r0,-90
>Dopadni|Měkce na obě a okamžitě stůj.|50|56|lo|0 0 L-8 R8 r-90,-90
>Zpět|Vyskoč a otoč se zpátky.|50|70|air|0 0 air r-90,0
!Dotáčení po dopadu; Předklon; Pohled na zem
?Až dopad ustojíš, přidej půlobrat.
#zebrik|1|5|c|Frekvenční žebřík|Rychlé nohy a koordinace.|6× 10 m
>Levá dovnitř|Rychlý došlap na bříško levé.|100|75|tk|18 0 L-4
>Pravá dovnitř|Hned pravá vedle ní.|0|75|tk|18 0 R4
!Koukání na nohy; Dupání na paty; Strnulé paže
?Čáry si nakresli křídou, žebřík není potřeba.
`;
if (typeof module !== 'undefined') module.exports = SRC;
