// Hotové plány: lekce na sebe navazují. u = podle čeho poznáš, že můžeš na další lekci.
const PLANS = [
  { id: 'zacatek', sec: 'zaklady', n: 'Prvních 5 lekcí na ledě', d: 'Od prvního postavení až po první jízdu vzad.', pro: 'Pro úplné začátečníky. Nic předem umět nemusíš.', l: [
    { n: 'Postav se a rozjeď se', x: ['zakladni-postoj', 'pad-a-vstavani', 'slapani-na-miste', 'chuze-na-ledu', 'skluz-na-dvou', 'pluh'], u: 'Vstaneš bez pomoci a dojedeš na dvou nohách aspoň pět metrů.' },
    { n: 'Klouzej a zastav', x: ['pruzeni', 'skluz-na-dvou', 'dotyk-ledu', 'citrony', 'seskrabavani', 'pluh'], u: 'Zastavíš pluhem z pomalé jízdy, bez chytání mantinelu.' },
    { n: 'Na jedné noze', x: ['kolobezka', 'skluz-na-jedne', 'cap', 'pulpluh', 'odrazy-vpred'], u: 'Na každé noze vydržíš ve skluzu tři vteřiny.' },
    { n: 'Zatáčej', x: ['naklony-hran', 'zataceni-na-dvou', 'kruh-na-dvou', 'preslap-kruh', 'stop-hra'], u: 'Objedeš kruh na obě strany a nespadneš z něj ven.' },
    { n: 'První jízda vzad', x: ['vzad-chuze', 'odtlaceni-vzad', 'citrony-vzad', 'brzda-vzad', 'odrazy-vpred'], u: 'Ujedeš vzad deset metrů a zastavíš bez otočení.' }] },
  { id: 'obratnost', sec: 'hokej', n: '30 minut hokejové obratnosti', d: 'Tři jednotky: hrany a brzda, zatáčky, rychlost.', pro: 'Zvládáš odrazy vpřed a zastavíš pluhem.', l: [
    { n: 'Hrany a brzda', x: ['hokejovy-postoj', 'prenos-vahy-bok', 'carving-c', 'hokejova-brzda', 'start-stop'], u: 'Zabrzdíš na obě strany a zůstaneš stát v nízkém postoji.' },
    { n: 'Zatáčky', x: ['prenos-vahy-bok', 'kruh-odrazy', 'prekladani-vpred', 'tesne-zatacky', 'osma-tesna'], u: 'Projedeš slalom bez škrábání ledu.' },
    { n: 'Rychlost', x: ['dlouhy-krok', 'frekvence', 'start-v', 'prekladani-zrychleni', 'sprint-brzda'], u: 'Na kruhu zrychluješ a nejen dojíždíš.' }] },
  { id: 'puk', sec: 'hokej', n: 'Puk na holi', d: 'Od vedení puku ve skluzu po samostatný nájezd.', pro: 'Jezdíš jistě na jedné noze a umíš hokejovou brzdu.', l: [
    { n: 'Vedení puku', x: ['siroke-vedeni', 'vedeni-puku', 'puk-do-brusli', 'slalom-s-pukem'], u: 'Projedeš slalom a většinu času se díváš před sebe.' },
    { n: 'Krytí a přihrávky', x: ['kryti-puku', 'osma-s-pukem', 'prihravka-pohyb', 'bekhend'], u: 'Přihraješ v oblouku a nezpomalíš.' },
    { n: 'Střela a nájezd', x: ['strela-z-jizdy', 'kliceni-tempo', 'priklep', 'najezd'], u: 'Vystřelíš z jízdy bez zastavení nohou.' }] },
  { id: 'obrance', sec: 'hokej', n: 'Jízda vzad pro obránce', d: 'Couvání, obraty a hra jeden na jednoho.', pro: 'Umíš citrony vzad a hokejovou brzdu.', l: [
    { n: 'Couvání', x: ['citrony-vzad', 'c-vzad-jedna', 'hokej-vzad-c', 'brzda-vzad'], u: 'Couváš rovně a díváš se před sebe, ne na led.' },
    { n: 'Obraty', x: ['bokem-obrance', 'start-vzad', 'obrat-na-dvou', 'pivot-vpred-vzad', 'pivot-vzad-vpred'], u: 'Otočíš se na obě strany a neztratíš rychlost.' },
    { n: 'Jeden na jednoho', x: ['hokej-vzad-c', 'prekladani-vzad', 'mezera', 'couvej-vyraz'], u: 'Udržíš si od útočníka stejnou vzdálenost přes celé pásmo.' }] },
  { id: 'prvni-skok', sec: 'kraso', n: 'Příprava na první skok', d: 'Od doskoku na suchu ke kadetskému skoku.', pro: 'Jezdíš vzad a vydržíš na jedné noze. Poslední lekci zkoušej s trenérem.', l: [
    { n: 'Doskok na suchu', x: ['kotniky', 'drep', 'lyzar', 'vaha-na-suchu', 'rotace-dopad'], u: 'Po čtvrtobratu dopadneš tiše a stojíš.' },
    { n: 'Dopadová poloha', x: ['drzeni-tela', 'pruzeni', 'poskoky', 'skluz-vzad-jedna', 'dopad-nacvik'], u: 'Vydržíš v dopadové poloze tři vteřiny.' },
    { n: 'První odrazy', x: ['kroky-na-zoubcich', 'zajicek', 'poskoky-vzad', 'vnejsi-vpred-osa', 'dopad-nacvik'], u: 'Zaječí skok uděláš pětkrát po sobě ve stejném rytmu.' },
    { n: 'Kadetský skok', x: ['vnejsi-vpred-osa', 'trojka-vpred-ven', 'zajicek', 'dopad-nacvik', 'kadetsky'], u: 'Dopadneš na jednu nohu a vyjedeš vzad.' }] },
  { id: 'pirueta', sec: 'kraso', n: 'První pirueta', d: 'Od otočky na místě k piruetě na jedné noze.', pro: 'Umíš skluz na jedné noze a oblouky po hranách.', l: [
    { n: 'Na dvou nohách', x: ['drzeni-tela', 'otocka-na-miste', 'pivot', 'pirueta-dve'], u: 'Uděláš tři otáčky na jednom místě.' },
    { n: 'Ze dvou na jednu', x: ['pivot', 'vnitrni-vpred-osa', 'pirueta-dve', 'pirueta-prechod'], u: 'Volnou nohu zvedneš a pirueta neodjede.' },
    { n: 'Na jedné noze', x: ['vnejsi-vpred-osa', 'trojka-vpred-ven', 'pirueta-prechod', 'pirueta-jedna'], u: 'Tři otáčky na jedné noze a výjezd vzad.' }] },
  { id: 'inline-od-nuly', sec: 'inline', n: 'Inline od nuly', d: 'Pád, brzda, zatáčky a teprve potom rychlost.', pro: 'Nic předem umět nemusíš. Chrániče a helma jsou nutné.', l: [
    { n: 'Bezpečí', x: ['inline-trava', 'inline-postoj', 'inline-pad', 'patni-brzda'], u: 'Spadneš na chrániče a vstaneš bez pomoci.' },
    { n: 'Jeď a zastav', x: ['inline-podrep', 'inline-krok', 'inline-citrony', 'patni-brzda'], u: 'Z klidné jízdy zastavíš do tří metrů.' },
    { n: 'Zatáčky', x: ['inline-a-zatacka', 'inline-pluh', 'inline-jedna-noha', 'inline-brzdna-zona'], u: 'Zatočíš na obě strany a zastavíš v označené zóně.' },
    { n: 'Venku mezi lidmi', x: ['inline-nerovnosti', 'inline-t', 'inline-prekladani', 'ryba'], u: 'Přejedeš spáru i obrubník bez leknutí.' }] },
  { id: 'doma', sec: 'sucho', n: 'Doma před sezonou', d: 'Tři krátké jednotky bez bruslí, ideálně třikrát týdně.', pro: 'Stačí podložka a kousek místa.', l: [
    { n: 'Nohy', x: ['dynamicka-rozcvicka', 'drep', 'bocni-vypad', 'most', 'stoj-na-jedne', 'vypony'], u: 'V bruslařském posedu vydržíš půl minuty.' },
    { n: 'Střed těla a rovnováha', x: ['kocka', 'kycle', 'prkno', 'mrtvy-brouk', 'horolezec', 'hodiny'], u: 'Prkno držíš 30 vteřin a neprohýbáš se.' },
    { n: 'Odraz', x: ['dynamicka-rozcvicka', 'svihadlo', 'slide-krok', 'prekladani-na-suchu', 'bruslarske-skoky', 'hluboky-drep-drzeni'], u: 'Doskoky do stran ustojíš na jedné noze.' }] }
];
if (typeof module !== 'undefined') module.exports = PLANS;
