/* Pictures for the grammar explanations in the classes. They are shown next to the part of the rule they belong to;
   the audio does not change. Everything in them is simple German, like the rest of a class.

   CLASS_VISUALS[class id][number of the part, from 0] = one picture. Kinds of picture (one picture can join two):
   - satz:   ["Position 1|Position 2|Ende", "Ich|*kann*|*schwimmen*", …]  a sentence in blocks; the first row names the places.
             Two marked blocks in a row are joined by a bracket (die Satzklammer); offen:true leaves it out.
   - tab:    ["|m:der|f:die", "Akkusativ|*den*|die", …]  a table; m: f: n: p: before a heading gives it the colour of the gender.
   - bau:    ["ge + mach + *t* → gemacht", …]  how a word or form is built.
   - zeit:   ["seit|10-50|Ich wohne seit 2016 hier.", …]  a time line from 0 (past) over 50 (now) to 100 (future):
             "30" is a point, "10-50" a stretch, "50>" goes on, "<50" comes from before. achse: three labels, or two without a "now".
   - skala:  ["Das *muss* stimmen.|95|fast sicher", …]  how strong or how sure, in percent.
   - karten: ["icon|title|text|example", …]  choices side by side, under an optional question (frage). For the icons see VIS_ICONS below;
             "uhr 5:30" draws a clock, "m", "f", "n", "p" colour the card like the gender, "ja" and "nein" mean right and wrong.
   *…* marks the form the rule is about. zu: one line under the picture that says what to look at. */
const CLASS_VISUALS = {

/* =============================== A1 =============================== */
"a1-vorstellen":{
  0:{satz:["Position 1|Position 2|Rest","Ich|*heiße*|Tom.","Ich|*komme*|aus Irland.","Woher|*kommst*|du?","Wo|*wohnst*|du?"],zu:"Das Verb steht immer auf Position zwei."},
  1:{tab:["|ich|du","kommen|komm*e*|komm*st*","wohnen|wohn*e*|wohn*st*","sein|*bin*|*bist*"],zu:"Ich: e. Du: st. Sein ist anders."},
  2:{karten:["ja|Ich bin Koch.|","nein|Ich bin ein Koch.|"],zu:"Vor dem Beruf steht kein ein und kein eine."}
},
"a1-cafe":{
  1:{tab:["|m:der|f:die|n:das","Das ist …|ein Kaffee|eine Cola|ein Wasser","Ich möchte …|*einen* Kaffee|eine Cola|ein Wasser"],zu:"Nur bei der-Wörtern ändert sich etwas."},
  2:{bau:["drei + *Euro* + fünfzig → 3,50 €","sieben + *Euro* + zwanzig → 7,20 €"]}
},
"g-a1-artikel":{
  1:{karten:["m|der|maskulin|der Tisch","f|die|feminin|die Lampe","n|das|neutral|das Sofa"],zu:"Blau, rot und grün: Farben helfen beim Lernen."},
  2:{karten:["m|der|Tage, Monate, Jahreszeiten|der Montag, der Mai","f|die|-ung, -heit, -keit, -schaft, oft -e|die Wohnung, die Lampe","n|das|-chen, -lein|das Mädchen, das Brötchen"]},
  3:{bau:["der Tisch → *die* Tische","die Lampe → *die* Lampen","das Bett → *die* Betten"]},
  4:{bau:["Da ist *ein* Tisch. → *Der* Tisch ist schön."],tab:["|m:der|f:die|n:das|p:Plural","bekannt|der Tisch|die Lampe|das Sofa|die Stühle","neu|*ein* Tisch|*eine* Lampe|*ein* Sofa|Stühle"],zu:"Zuerst ist der Tisch neu. Dann ist er bekannt."},
  5:{frage:"Kein oder nicht?",karten:["|kein|vor einem Nomen mit ein oder ohne Artikel|Ich habe *keine* Zeit.","|nicht|bei Verben, Adjektiven und der, die, das|Die Küche ist *nicht* groß."]}
},
"g-a1-akkusativ":{
  1:{satz:["Wer?|Verb|Wen oder was?","Ich|kaufe|*einen Mantel*.","Er|sieht|*den Bus*.","Nominativ||*Akkusativ*"],offen:true},
  2:{tab:["|m:der|f:die|n:das|p:Plural","Nominativ|der, ein|die, eine|das, ein|die","Akkusativ|*den*, *einen*|die, eine|das, ein|die"],zu:"Nur das Maskulinum ändert sich."},
  3:{satz:["Position 1|Position 2|Rest","Ich|finde|*den Hut* super.","*Den Hut*|finde|ich super."],offen:true,zu:"Den zeigt immer: Der Hut ist das Objekt."},
  4:{bau:["ich → *mich*","du → *dich*","er → *ihn*","wir → *uns*","ihr → *euch*"],zu:"Sie, sie und es bleiben gleich."},
  5:{karten:["ja|Ich habe *einen* Hund.|","nein|Ich habe ein Hund.|"]}
},
"g-a1-modalverben":{
  1:{karten:["|können|Fähigkeit oder Möglichkeit|Ich *kann* Gitarre spielen.","|müssen|Es ist nötig.|Ich *muss* arbeiten.","|dürfen|Es ist erlaubt.|Hier *darf* man parken.","|wollen|starker Wunsch, Plan|Ich *will* ins Kino gehen.","|möchten|höflicher Wunsch|Ich *möchte* einen Tee.","|sollen|Eine andere Person sagt es.|Ich *soll* mehr schlafen."]},
  2:{satz:["Position 1|Position 2|Mitte|Ende","Ich|*kann*|am Samstag nicht|*schwimmen*.","Wir|*wollen*|heute Abend ins Kino|*gehen*."],zu:"Zwei Hände halten den Satz: die Satzklammer."},
  3:{tab:["|können|müssen|dürfen|wollen","ich, er, sie|*kann*|*muss*|*darf*|*will*","du|kann*st*|muss*t*|darf*st*|will*st*","wir, sie|können|müssen|dürfen|wollen","ihr|könnt|müsst|dürft|wollt"],zu:"Ich und er haben keine Endung."},
  4:{satz:["|Verb|Mitte|Ende","|*Kannst*|du|*mitkommen*?","|*Darf*|ich hier|*parken*?","Was|*willst*|du|*machen*?"]},
  5:{karten:["ja|Ich kann am Samstag schwimmen *gehen*.|","nein|Ich kann schwimmen gehen am Samstag.|"]}
},
"g-a1-praesens":{
  0:{zeit:["jetzt|50|Ich trinke gerade einen Kaffee.","immer|0-100|Ich arbeite jeden Tag.","Zukunft|80|Morgen fahre ich nach Hamburg."],zu:"Eine Form für drei Zeiten."},
  1:{bau:["wohnen → wohn + *en*","kommen → komm + *en*","spielen → spiel + *en*"],zu:"Stamm und Endung."},
  2:{tab:["Person|Endung|kommen","ich|*e*|komm*e*","du|*st*|komm*st*","er, sie, es|*t*|komm*t*","wir|*en*|komm*en*","ihr|*t*|komm*t*","sie, Sie|*en*|komm*en*"]},
  3:{bau:["du + arbeit + *e* + st → du arbeitest","er + find + *e* + t → er findet"],zu:"Das kleine e hilft beim Sprechen."},
  4:{tab:["|sein|haben","ich|*bin*|*habe*","du|*bist*|*hast*","er, sie, es|*ist*|*hat*","wir|*sind*|*haben*","ihr|*seid*|*habt*","sie, Sie|*sind*|*haben*"]},
  5:{frage:"Mit wem sprechen Sie?",karten:["person|du|eine Person, die ich gut kenne|Woher komm*st* du?","personen|ihr|mehrere Personen, die ich gut kenne|Woher komm*t* ihr?","hoeflich|Sie|höflich, eine oder mehrere Personen|Woher komm*en* Sie?"]}
},
"g-a1-vokalwechsel":{
  1:{tab:["|sprechen|fahren","ich|spreche|fahre","du|spr*i*chst|f*ä*hrst","er, sie, es|spr*i*cht|f*ä*hrt","wir|sprechen|fahren","ihr|sprecht|fahrt","sie, Sie|sprechen|fahren"],zu:"Nur bei du und er, sie, es ist der Vokal anders."},
  2:{bau:["sprechen → er spr*i*cht","helfen → er h*i*lft","geben → er g*i*bt","essen → er *i*sst"],zu:"Aus e wird i."},
  3:{bau:["lesen → er l*ie*st","sehen → er s*ie*ht"],zu:"Aus e wird ie."},
  4:{bau:["fahren → er f*ä*hrt","schlafen → er schl*ä*ft","laufen → er l*äu*ft"],zu:"Aus a wird ä. Aus au wird äu."},
  6:{tab:["|wissen|werden","ich|*weiß*|werde","du|*weißt*|*wirst*","er, sie, es|*weiß*|*wird*","wir|wissen|werden","ihr|wisst|werdet","sie, Sie|wissen|werden"]}
},
"g-a1-satzbau":{
  0:{satz:["Position 1|Position 2|Rest","Ich|*wohne*|in Berlin.","Wo|*wohnst*|du?","*Wohnst*|du|in Berlin?"],offen:true,zu:"Drei Muster. Das Verb hat immer einen festen Platz."},
  2:{satz:["Position 1|Position 2|Subjekt|Rest","Ich|*fahre*||heute nach Leipzig.","Heute|*fahre*|ich|nach Leipzig.","Um zehn Uhr|*fährt*|der Zug.|"],zu:"Das Verb ist ein fester Punkt. Das Subjekt geht hinter das Verb."},
  3:{satz:["Fragewort|Verb|Rest","Wo|*wohnst*|du?","Wann|*fährt*|der Zug?","Warum|*lernst*|du Deutsch?"]},
  4:{satz:["Verb|Subjekt|Rest","*Wohnst*|du|in Leipzig?","*Kommst*|du|mit?","*Hast*|du|Zeit?"],zu:"Bei Ja oder Nein steht das Verb am Anfang."},
  5:{tab:["Frage|positiv|negativ","Kommst du mit?|*Ja*, ich komme mit.|Nein.","Kommst du *nicht* mit?|*Doch*, ich komme mit.|Nein."]},
  6:{karten:["ja|Heute *fahre* ich nach Leipzig.|","nein|Heute ich fahre nach Leipzig.|"]}
},
"g-a1-plural":{
  0:{karten:["eins|ein Apfel|Singular|","viele|zwei Äpfel|Plural|"]},
  1:{bau:["der Tisch → *die* Tische","das Kind → *die* Kinder","die Banane → *die* Bananen"]},
  2:{bau:["die Blume → die Blume*n*","die Frau → die Frau*en*","die Wohnung → die Wohnung*en*"]},
  3:{tab:["Muster|ein Beispiel|mit Umlaut","*-e*|der Tisch, die Tisch*e*|der Stuhl, die St*ü*hl*e*","*-er*|das Kind, die Kind*er*|das Haus, die H*äu*s*er*","keine Endung|der Lehrer, die Lehrer|der Apfel, die *Ä*pfel"]},
  5:{tab:["Signal|Singular|Plural","Artikel|der Apfel|*die* Äpfel","Umlaut, Endung|das Kind|die Kind*er*","Verb|Der Lehrer kommt.|Die Lehrer komm*en*."],zu:"Drei Signale helfen beim Hören."}
},
"g-a1-possessiv":{
  1:{bau:["ich → *mein*","du → *dein*","er, es → *sein*","sie → *ihr*","wir → *unser*","ihr → *euer*","Sie → *Ihr*"]},
  2:{frage:"Wer ist der Besitzer?",karten:["person|Thomas|ein Mann|*sein* Auto","person|Anna|eine Frau|*ihr* Auto","personen|die Kinder|mehrere Personen|*ihr* Hund"]},
  3:{bau:["*sein* + *e* + Schwester → seine Schwester"],tab:["|m:der|f:die|n:das|p:Plural","wie ein|mein Bruder|mein*e* Schwester|mein Kind|mein*e* Eltern"],zu:"Sein zeigt den Besitzer. Das e kommt vom Nomen."},
  4:{tab:["|m:der|f:die|p:Plural","Das ist / sind …|mein Bruder|meine Schwester|meine Eltern","Ich besuche …|mein*en* Bruder|meine Schwester|meine Eltern"]}
},
"g-a1-gern":{
  1:{satz:["Position 1|Verb|gern|Rest","Ich|schwimme|*gern*.|","Ich|lese|*gern*|Krimis.","Ich|putze|*nicht gern*.|"]},
  2:{skala:["Ich trinke *gern* Kaffee.|45|gern","Ich trinke *lieber* Tee.|70|lieber","*Am liebsten* trinke ich Wasser.|100|am liebsten"]},
  3:{frage:"Was mögen Sie?",karten:["|eine Aktivität|Verb + *gern*|Ich koche *gern*.","|ein Ding, eine Person|*mögen* + Nomen|Ich *mag* Pasta."]},
  5:{zeit:["mögen|0-100|Ich *mag* Kaffee. Das ist immer so.","möchten|50|Ich *möchte* einen Kaffee, bitte. Jetzt!"]}
},
"g-a1-trennbar":{
  0:{bau:["*auf* + stehen → aufstehen","*ein* + kaufen → einkaufen","*an* + rufen → anrufen"]},
  1:{satz:["Position 1|Position 2|Mitte|Ende","Ich|*stehe*|um sechs Uhr|*auf*.","Der Kurs|*fängt*|um acht|*an*.","Ich|*rufe*|meine Mutter|*an*."],zu:"Das Präfix geht ganz ans Ende."},
  2:{satz:["|Verb|Mitte|Ende","|*Kommst*|du|*mit*?","Wann|*stehst*|du|*auf*?","|*Ruf*|mich|*an*!"]},
  3:{karten:["|trennbar|an, auf, aus, ein, mit, vor, zu, weg, zurück|Ich kaufe *ein*.","|nie trennbar|be, ver, er, ent, ge, emp, zer|Ich *be*zahle."],zu:"Trennbare Präfixe sind betont."},
  4:{satz:["Position 1|Position 2|Mitte|Ende","Ich|*stehe*|um sechs|*auf*.","Ich|*muss*|um sechs|*aufstehen*."],zu:"Mit Modalverb bleibt das Verb zusammen."}
},
"g-a1-imperativ":{
  0:{frage:"Mit wem sprechen Sie?",karten:["person|du|eine Person|*Komm*!","personen|ihr|mehrere Personen|*Kommt*!","hoeflich|Sie|höflich|*Kommen Sie*!"]},
  1:{bau:["du kommst → *komm*!","du nimmst → *nimm*!","du liest → *lies*!","du fährst → *fahr*!"],zu:"Ohne du und ohne st. Das i bleibt, das ä nicht."},
  2:{bau:["ihr kommt → *kommt*!","ihr esst → *esst*!"]},
  3:{satz:["Verb|Sie|Rest","*Kommen*|Sie|herein!","*Waschen*|Sie|die Tomaten!"]},
  4:{satz:["Verb|Mitte|Ende","*Mach*|den Ofen|*an*!","*Ruf*|mich morgen|*an*!"]},
  5:{skala:["Hilf mir!|25|direkt","Hilf mir *mal*!|60|freundlich","Hilf mir *mal bitte*!|90|freundlich und höflich"]}
},
"g-a1-zeit":{
  2:{karten:["uhr 8:15|Viertel nach acht|8:15 Uhr|","uhr 8:45|Viertel vor neun|8:45 Uhr|","uhr 5:30|halb sechs|5:30 Uhr|"],zu:"Halb sechs: auf dem halben Weg zu sechs Uhr."},
  4:{karten:["|im|Monate|*im* Juli, *im* Dezember","|im|Jahreszeiten|*im* Sommer, *im* Herbst","|ohne Präposition|Jahre|Ich bin 2000 geboren."]},
  5:{zeit:["von … bis|25-75|Ich arbeite *von* acht *bis* vier.","ab|45>|*Ab* Montag habe ich Urlaub."],achse:["früher","später"]},
  6:{karten:["punkt|um|ein Punkt auf der Uhr|*um* sechs Uhr","strich|am|ein Tag oder ein Teil vom Tag|*am* Donnerstag","balken|im|ein Monat oder eine Jahreszeit|*im* August"],zu:"Kurz, mittel, lang."}
},
"g-a1-lokal":{
  0:{karten:["woher|Woher?|der Start|*aus* Italien","wo|Wo?|der Ort|*in* Hamburg","wohin|Wohin?|das Ziel|*nach* Wien"]},
  1:{karten:["woher|aus|Land oder Stadt|Ich komme *aus* Italien.","woher|von|Person oder Termin|Ich komme *vom* Arzt."]},
  2:{karten:["wo|in|ein Ort|Ich wohne *in* Hamburg.","wo|bei|Personen und Firmen|Ich bin *bei* Freunden."]},
  3:{karten:["wohin|nach|Städte und die meisten Länder|Ich fahre *nach* Wien.","wohin|zu|Personen, Gebäude, Arbeit|Ich gehe *zum* Arzt."]},
  4:{karten:["wo|zu Hause|Wo? Keine Bewegung.|Ich bin *zu Hause*.","wohin|nach Hause|Wohin? Eine Bewegung.|Ich gehe *nach Hause*."]},
  5:{frage:"Hat das Land einen Artikel?",karten:["|Nein|*nach*|Wir fliegen *nach* Spanien.","|Ja|*in*|Ich fahre *in die* Schweiz."]}
},
"g-a1-war-hatte":{
  1:{zeit:["gestern|20|Gestern *war* ich im Büro.","heute|50|Heute *bin* ich zu Hause."]},
  2:{tab:["|sein: war|haben: hatte","ich, er, sie, es|*war*|*hatte*","du|war*st*|hatte*st*","wir, sie, Sie|war*en*|hatte*n*","ihr|war*t*|hatte*t*"],zu:"Ich und er haben die gleiche Form."},
  4:{satz:["Position 1|Position 2|Rest","Gestern|*war*|ich müde.","Letzte Woche|*hatte*|ich Urlaub."]}
},
"g-a1-und-aber":{
  1:{satz:["Satz 1|Position 0|Position 1|Position 2|Rest","Das Hotel ist schön,|*aber*|es|ist|teuer.","Ich koche,|*und*|du|spülst.|"],offen:true,zu:"Position null zählt nicht. Danach kommt ein normaler Satz."},
  2:{karten:["|und|zwei Dinge passen zusammen|Ich koche *und* spüle.","|oder|eine Wahl|Den Zug *oder* das Auto?","|aber|ein Gegensatz|Ich wandere gern, *aber* heute bin ich müde."]},
  3:{bau:["Wir nehmen den Zug, + *denn* + er ist schneller."],zu:"Nach denn kommt der Grund."},
  4:{frage:"Sind beide Informationen richtig?",karten:["ja|Ja: aber|klug und auch faul|Er ist klug, *aber* faul.","nein|Nein: sondern|nicht dumm, richtig ist faul|Er ist nicht dumm, *sondern* faul."]}
},

/* =============================== A2 =============================== */
"a2-wochenende":{
  0:{satz:["Position 1|Position 2|Mitte|Ende","Ich|*habe*|Freunde|*getroffen*.","Wir|*haben*|Spiele|*gespielt*.","Was|*hast*|du|*gemacht*?"],bau:["*ge* + mach + *t* → gemacht","*ge* + koch + *t* → gekocht","*ge* + spiel + *t* → gespielt"],zu:"Haben steht auf Position zwei, das Partizip am Ende."},
  1:{karten:["wohin|sein|Bewegung: von einem Ort zu einem anderen Ort|Ich *bin* ins Kino *gegangen*.","wo|haben|die meisten anderen Verben|Ich *habe* ein Buch *gelesen*."]},
  2:{satz:["Position 1|Position 2|Mitte|Ende","Ich|*bin*|am Samstag in die Berge|*gefahren*.","Am Samstag|*bin*|ich in die Berge|*gefahren*."],zu:"Das Verb bleibt auf Position zwei."}
},
"a2-arzt":{
  0:{karten:["|Weg 1|Mir tut … weh. Mir tun … weh.|Mir *tut* der Rücken *weh*.","|Weg 2|Ich habe … schmerzen.|Ich habe Kopf*schmerzen*."]},
  1:{zeit:["seit|15-50|*Seit* drei Tagen habe ich Husten."],zu:"Es hat früher begonnen und ist jetzt noch so."},
  2:{satz:["Verb|Sie|Rest","*Nehmen*|Sie|eine Tablette.","*Bleiben*|Sie|im Bett."]}
},
"g-a2-perfekt":{
  0:{karten:["|Beim Sprechen|Perfekt|Ich *habe* lange *geschlafen*.","|sein, haben, Modalverben|Präteritum, auch beim Sprechen|ich *war*, ich *hatte*, ich *musste*"]},
  1:{bau:["ich *habe* + gearbeitet","du *hast* + gearbeitet","er *hat* + gearbeitet"],zu:"Das Hilfsverb ändert sich. Das Partizip bleibt gleich."},
  2:{bau:["*ge* + mach + *t* → gemacht","*ge* + kauf + *t* → gekauft","*ge* + arbeit + *et* → gearbeitet"]},
  3:{bau:["essen → *ge*gess*en*","trinken → *ge*tr*u*nk*en*","schreiben → *ge*schr*ie*b*en*"],zu:"Am Ende steht en. Oft ist auch der Vokal anders."},
  4:{karten:["|trennbar|ge in der Mitte|ein*ge*kauft, auf*ge*standen","|be-, ver-, er-|kein ge|bezahlt, verstanden","|-ieren|kein ge|studiert, telefoniert"]},
  5:{frage:"Was macht das Verb?",karten:["wohin|Bewegung von A nach B|*sein*|Ich *bin* in die Stadt gefahren.","|Veränderung|*sein*, auch sein und bleiben|Er *ist* um sieben aufgestanden.","wo|alles andere|*haben*|Ich *habe* Kaffee getrunken."]},
  6:{satz:["|Verb|Mitte|Ende","Wir|*haben*|gestern einen Film|*gesehen*.","Was|*hast*|du|*gemacht*?","|*Hast*|du schon|*gegessen*?"]},
  7:{karten:["ja|Ich *bin* gegangen.|","nein|Ich habe gegangen.|","ja|Ich habe *bezahlt*.|","nein|Ich habe gebezahlt.|"]}
},
"g-a2-dativ":{
  0:{karten:["in|in||","an|an||","auf|auf||","ueber|über||","unter|unter||","vor|vor||","hinter|hinter||","neben|neben||","zwischen|zwischen||"],eng:true,zu:"Diese neun Präpositionen können den Fall wechseln."},
  1:{karten:["wo|Wo? Dativ|Alles ist ruhig, wie auf einem Foto.|Mama ist *in der* Küche."]},
  2:{karten:["wo|Wo? Dativ|kein neues Ziel|*auf dem* Tisch","wohin|Wohin? Akkusativ|ein Pfeil zu einem Ziel|*auf den* Tisch"]},
  3:{tab:["Wo? Dativ|Wohin? Akkusativ","*liegen*: Das Buch liegt auf dem Tisch.|*legen*: Ich lege das Buch auf den Tisch.","*stehen*: Die Flasche steht im Kühlschrank.|*stellen*: Ich stelle die Flasche in den Kühlschrank.","*sitzen*: Ich sitze auf dem Stuhl.|*setzen*: Ich setze mich auf den Stuhl."]},
  4:{karten:["wo|Position|Dativ|Das Bild hängt *an der* Wand.","wohin|Handlung|Akkusativ|Ich hänge das Bild *an die* Wand."]},
  5:{karten:["wobewegt|im Park|Ich bin schon dort. Dativ.|Ich laufe *im* Park.","wohin|in den Park|Ich bin noch draußen. Akkusativ.|Ich laufe *in den* Park."]}
},
"g-a2-nebensatz":{
  1:{satz:["Konjunktion|Mitte|Ende","weil|es schneller|*ist*","weil|ich dort lesen|*kann*","wenn|ich dich|*anrufe*"],zu:"Im Nebensatz steht das Verb ganz am Ende."},
  2:{satz:["Hauptsatz|Wort|Mitte|Ende","Ich komme nicht,|weil|ich krank|*bin*.","Ich komme nicht,|denn|ich *bin*|krank."],offen:true},
  4:{satz:["Nebensatz: Position 1|Position 2|Rest","Wenn es *regnet*,|*nehme*|ich den Bus.","Weil es kalt *ist*,|*bleibe*|ich zu Hause."],offen:true,zu:"Verb, Komma, Verb."},
  5:{karten:["ja|weil ich krank *bin*|","nein|weil ich bin krank|"]}
},
"g-a2-modal-praet":{
  1:{bau:["müssen → muss + *te*","können → konn + *te*","dürfen → durf + *te*","wollen → woll + *te*"],zu:"Der Umlaut ist weg. Dann kommt te."},
  2:{tab:["Person|Endung|müssen","ich, er, sie|*te*|muss*te*","du|*test*|muss*test*","wir, sie, Sie|*ten*|muss*ten*","ihr|*tet*|muss*tet*"]},
  3:{karten:["|musste|Es war nötig.|","|konnte|Es war möglich.|","|durfte|Es war erlaubt.|","|wollte|Es war mein Wunsch.|","|sollte|Eine andere Person hat es gesagt.|"]},
  4:{zeit:["konnte|20|Ich k*o*nnte nicht schlafen.","könnte|80|Ich k*ö*nnte morgen kommen."],zu:"Ohne Umlaut: Vergangenheit. Mit Umlaut: eine Möglichkeit."}
},
"g-a2-dativ-verben":{
  0:{satz:["Wer?|Verb|Wem?|Was?","Ich|gebe|*meinem Bruder*|ein Buch.","Nominativ||*Dativ*|Akkusativ"],offen:true},
  1:{tab:["|m:der|f:die|n:das|p:Plural","Nominativ|der|die|das|die","Dativ|*dem*|*der*|*dem*|*den* … n","mit ein|ein*em*|ein*er*|ein*em*|mein*en*"],zu:"Hören Sie auf m, r, m und n."},
  2:{bau:["ich → *mir*","du → *dir*","er, es → *ihm*","sie (Frau) → *ihr*","wir → *uns*","ihr → *euch*","sie → *ihnen*","Sie → *Ihnen*"]},
  3:{satz:["Subjekt|Verb|1. Stelle|2. Stelle","Ich|schenke|*meiner Mutter*|einen Schal.","Ich|schenke|ihn|*meiner Mutter*."],offen:true,zu:"Zuerst die Person. Aber ein kleines Pronomen wie ihn kommt vor die Person."},
  5:{tab:["|Subjekt|Verb|andere Person oder Sache","mögen|Ich|mag|die Jacke.","gefallen|Die Jacke|gefällt|*mir*."],zu:"Bei gefallen ist die Sache das Subjekt."}
},
"g-a2-praep-dat-akk":{
  0:{karten:["|immer Dativ|aus, bei, mit, nach, seit, von, zu|mit *dem* Bus","|immer Akkusativ|durch, für, gegen, ohne, um|für mein*en* Vater"]},
  2:{bau:["zu + dem → *zum*","zu + der → *zur*","von + dem → *vom*","bei + dem → *beim*"]},
  4:{tab:["Dativ|Akkusativ","mit *mir*|für *mich*","bei *dir*|ohne *dich*","von *ihm*|gegen *ihn*"]}
},
"g-a2-reflexiv":{
  0:{karten:["wohin|Ich wasche das Auto.|Die Aktion geht zu einer Sache.|","zurueck|Ich wasche *mich*.|Die Aktion geht zurück zu mir.|"]},
  1:{bau:["ich → *mich*","du → *dich*","er, sie, es → *sich*","wir → *uns*","ihr → *euch*","sie, Sie → *sich*"]},
  2:{satz:["|Verb|Subjekt|Pronomen","Ich|freue||*mich*.","Heute|treffen|wir|*uns*.","|Freust|du|*dich*?"]},
  3:{zeit:["auf|80|Ich freue mich *auf* das Wochenende.","über|45|Ich freue mich *über* das Geschenk."],zu:"Auf: Es kommt noch. Über: Es ist schon da."},
  4:{frage:"Gibt es noch ein Objekt?",karten:["|Nein|*mich*, *dich*|Ich wasche *mich*.","|Ja|*mir*, *dir*|Ich wasche *mir* die Hände."]}
},
"g-a2-verb-praep":{
  0:{bau:["warten + *auf*","denken + *an*","sprechen + *über*","träumen + *von*","sich kümmern + *um*"],zu:"Lernen Sie immer das Paar."},
  2:{bau:["wo + *r* + auf → worauf","wo + *r* + an → woran","wo + von → wovon","wo + mit → womit"],zu:"Vor einem Vokal kommt ein r dazu."},
  3:{frage:"Fragen Sie nach einer Sache oder nach einer Person?",karten:["|Sache|wo + Präposition|*Worauf* wartest du? Auf den Bus.","person|Person|Präposition + wen oder wem|*Auf wen* wartest du? Auf Anna."]},
  4:{frage:"Denkst du an …?",karten:["|den Termin|da + Präposition|Ja, ich denke *daran*.","person|deinen Bruder|Präposition + Pronomen|Ja, ich denke *an ihn*."]}
},
"g-a2-komparativ":{
  0:{skala:["Das Auto ist *schnell*.|40|Grundform","Der Zug ist *schneller*.|65|Komparativ","Das Flugzeug ist *am schnellsten*.|100|Superlativ"]},
  1:{bau:["billig + *er* → billiger","interessant + *er* → interessanter","*a*lt → *ä*lt + *er*","gr*o*ß → gr*ö*ß + *er*"]},
  2:{karten:["ungleich|verschieden|Komparativ + *als*|Der Zug ist schneller *als* das Auto.","gleich|gleich|*so* + Grundform + *wie*|Er ist *so* groß *wie* ich."]},
  3:{karten:["|nach einem Verb|am … sten|Der ICE ist *am* schnell*sten*.","|vor einem Nomen|der, die, das … ste|der schnell*ste* Zug"]},
  4:{tab:["1|2|3","gut|*besser*|am *besten*","viel|*mehr*|am *meisten*","gern|*lieber*|am *liebsten*","hoch|*höher*|am *höchsten*","nah|*näher*|am *nächsten*"]}
},
"g-a2-konj2-hoeflich":{
  0:{skala:["Ich *will* einen Kaffee.|20|sehr direkt","Ich *möchte* einen Kaffee.|75|höflich","Ich *hätte gern* einen Kaffee.|95|sehr höflich"]},
  1:{tab:["|Vergangenheit|Konjunktiv","haben|ich h*a*tte|ich h*ä*tte","sein|ich w*a*r|ich w*ä*re","können|ich k*o*nnte|ich k*ö*nnte"],zu:"Der Umlaut macht den Unterschied."},
  2:{satz:["Verb|Mitte|Ende","*Könnten*|Sie mir|*helfen*?","*Würden*|Sie bitte das Fenster|*schließen*?"]},
  3:{karten:["|hätte gern|+ Nomen|Ich *hätte gern* einen Kaffee.","|würde gern|+ Verb am Ende|Ich *würde gern* bezahlen.","|wäre gern|+ Ort oder Zustand|Ich *wäre gern* am Meer."]}
},
"g-a2-indirekte-fragen":{
  0:{satz:["|||Ende","|Wo|*ist*|der Bahnhof?","Wissen Sie,|wo|der Bahnhof|*ist*?"],zu:"In der indirekten Frage steht das Verb am Ende."},
  2:{frage:"Gibt es ein Fragewort?",karten:["|Ja|wo, wann, was …|Wissen Sie, *wann* der Zug fährt?","|Nein|ob|Ich weiß nicht, *ob* er kommt."]},
  3:{bau:["Wann *kommt* der Bus *an*? → …, wann der Bus *ankommt*?","Wo *kann* ich parken? → …, wo ich parken *kann*?"]}
},
"g-a2-deshalb":{
  1:{bau:["Ich bin krank. → *Deshalb* bleibe ich zu Hause."],zu:"Zuerst der Grund, dann die Folge."},
  2:{frage:"Ich war müde. Und dann?",karten:["|Das ist logisch.|deshalb|*Deshalb* bin ich ins Bett gegangen.","|Das ist eine Überraschung.|trotzdem|*Trotzdem* habe ich gelernt."]},
  3:{satz:["Position 1|Position 2|Subjekt|Rest","Deshalb|*fahre*|ich|nach Köln.","Trotzdem|*nehme*|ich|den Zug."],zu:"Direkt nach deshalb kommt das Verb."},
  5:{karten:["ja|Deshalb *bleibe* ich zu Hause.|","nein|Deshalb ich bleibe zu Hause.|"]}
},
"g-a2-passiv-praesens":{
  1:{satz:["Position 1|Position 2|Ende","Das Brot|*wird*|*gebacken*.","Die Brötchen|*werden*|*gebacken*.","Hier|*wird*|*gebaut*."]},
  2:{tab:["|Subjekt|Verb|Objekt","Aktiv|Der Bäcker|backt|*das Brot*.","Passiv|*Das Brot*|wird gebacken.|"],zu:"Das Objekt wird das Subjekt. Der Bäcker fällt weg."},
  4:{frage:"Was steht am Ende?",karten:["|Nomen oder Adjektiv|Etwas ändert sich.|Es wird *kalt*.","|Infinitiv|Zukunft|Ich werde Brot *backen*.","|Partizip|Passiv|Das Brot wird *gebacken*."]}
},
"g-a2-indefinit":{
  0:{tab:["|ja|nein","Personen|*jemand*|*niemand*","Dinge|*etwas*|*nichts*"]},
  1:{karten:["person|der Mann|eine Person, mit Artikel|*Der Mann* trinkt Kaffee.","personen|man|alle Menschen, ohne Artikel|Hier darf *man* nicht rauchen."]},
  4:{tab:["|m:der|f:die|n:das","Das ist …|ein*er*|ein*e*|ein*s*","Ich habe …|ein*en*|ein*e*|ein*s*"],zu:"Die Endung ist wie bei der, die, das."}
},
"g-a2-zeitpraep":{
  0:{zeit:["vor|20|*vor* zwei Jahren","seit|15-50|*seit* vier Jahren","in|80|*in* zwei Wochen","ab|65>|*ab* Montag","bis|50-80|*bis* Freitag"]},
  3:{zeit:["vor|20|*Vor* vier Jahren bin ich nach Berlin gezogen.","seit|20-50|Ich wohne *seit* vier Jahren hier."],zu:"Seit: Es ist noch so. Darum steht das Verb im Präsens."},
  4:{zeit:["ab|60>|*Ab* Montag habe ich Urlaub.","bis|50-80|Ich arbeite *bis* Freitag."]},
  5:{zeit:["vor|15-35|*Vor* dem Essen wasche ich mir die Hände.","das Essen|40-60|","nach|65-85|*Nach* dem Essen gehe ich spazieren."],achse:["früher","später"]}
},

/* =============================== B1 =============================== */
"b1-wohnung":{
  0:{satz:["Hauptsatz|Wort|Mitte|Ende","Das Schlafzimmer ist ruhig,|weil|es zum Hof|*liegt*.","Ich hoffe,|dass|ich eine Chance|*habe*."],zu:"Nach weil und dass steht das Verb ganz am Ende."},
  1:{frage:"Gibt es ein Fragewort?",karten:["|Ja|wie, wann, wo …|Wissen Sie, *wann* ich einziehen kann?","|Nein|ob|Ich wollte fragen, *ob* Haustiere erlaubt sind."]},
  2:{bau:["Kaltmiete + Nebenkosten → *Warmmiete*"],zu:"Nebenkosten: Wasser, Heizung und Müll. Die Warmmiete bezahlen Sie wirklich."}
},
"b1-bewerbung":{
  0:{tab:["|heute|früher","müssen|ich muss|ich m*u*ss*te*","können|ich kann|ich k*o*nn*te*","wollen|ich will|ich woll*te*"],zu:"In der Vergangenheit gibt es keinen Umlaut."},
  1:{karten:["|ich würde gern|ein Wunsch mit Verb|Ich *würde gern* Reisen planen.","|ich hätte gern|Sie möchten etwas bekommen.|Ich *hätte gern* ein höheres Gehalt.","|ich könnte|eine Möglichkeit|Ich *könnte* im Juni anfangen."]}
},
"g-b1-erzaehlen":{
  0:{karten:["|Perfekt|im Gespräch|Ich *habe* gestern einen Film *gesehen*.","|Präteritum|Geschichten, Romane, Zeitungen|Es *war* einmal ein König."],zu:"Sein, haben und Modalverben stehen fast immer im Präteritum."},
  1:{karten:["|regelmäßig|+ te|sagen, sag*te*","|unregelmäßig|anderer Vokal, keine Endung bei ich und er|gehen, g*i*ng"]},
  2:{zeit:["Plusquamperfekt|15|Ich *hatte* den Schlüssel im Büro *vergessen*.","Präteritum|35|Ich *stand* vor der Tür."],zu:"Das Plusquamperfekt geht einen Schritt weiter zurück."},
  4:{frage:"Wie oft war das?",karten:["punkt|ein Mal in der Vergangenheit|als|*Als* ich Kind war, wohnten wir in Hamburg.","punkte|immer wieder|wenn|Immer *wenn* ich müde war, trank ich Kaffee."]},
  5:{zeit:["zuerst|15-40|Nachdem sie *gegessen hatte*,","dann|45-75|*ging* sie nach Hause."],achse:["früher","später"]}
},
"g-b1-relativsatz":{
  0:{satz:["Nomen|Pronomen|Mitte|Ende|Rest","Der Mann,|der|am Fenster|*steht*,|ist Robert."],zu:"Der Relativsatz steht direkt nach dem Nomen. Sein Verb steht am Ende."},
  1:{karten:["m|der Mann,|*der* …|","f|die Frau,|*die* …|","n|das Buch,|*das* …|","p|die Leute,|*die* …|"]},
  2:{tab:["Normaler Satz|Fall|Relativsatz","*Der Film* läuft.|Nominativ|der Film, *der* heute läuft","Ich sehe *den Film*.|Akkusativ|der Film, *den* ich sehe","Ich helfe *dem Freund*.|Dativ|der Freund, *dem* ich helfe"],zu:"Machen Sie im Kopf einen normalen Satz. Dann wissen Sie den Fall."},
  3:{tab:["|m:der|f:die|n:das|p:Plural","Nominativ|der|die|das|die","Akkusativ|den|die|das|die","Dativ|dem|der|dem|*denen*","Genitiv|*dessen*|*deren*|*dessen*|*deren*"],zu:"Nur die markierten Formen sind anders als der Artikel."},
  4:{bau:["Ich arbeite *mit dem* Kollegen. → der Kollege, *mit dem* ich arbeite","Ich wohne *in der* Stadt. → die Stadt, *in der* ich wohne"],zu:"Die Präposition steht vor dem Pronomen."}
},
"g-b1-adjektive":{
  0:{karten:["|nach sein|keine Endung|Der Tisch ist *rund*.","|vor dem Nomen|immer eine Endung|der rund*e* Tisch"]},
  1:{tab:["|Signal|Adjektiv","de*r* blaue Sessel|im Artikel|schwach: blau*e*","ein blaue*r* Sessel|im Adjektiv|stark: blau*er*"],zu:"Ein Wort muss das Signal zeigen."},
  2:{tab:["|m:der|f:die|n:das|p:Plural","Nominativ|*e*|*e*|*e*|en","Akkusativ|en|*e*|*e*|en","Dativ|en|en|en|en"],zu:"Nach der, die, das: fünfmal e, sonst immer en."},
  3:{tab:["|m:der|f:die|n:das","Nominativ|ein rund*er* Tisch|eine alte Lampe|ein neu*es* Auto","Akkusativ|einen runden Tisch|eine alte Lampe|ein neu*es* Auto","Dativ|einem runden Tisch|einer alten Lampe|einem neuen Auto"],zu:"An drei Stellen zeigt das Adjektiv das Signal."},
  4:{bau:["de*r* → frisch*er* Kaffee","di*e* → frisch*e* Milch","da*s* → frisch*es* Brot","de*m* → mit kalt*em* Wasser"],zu:"Ohne Artikel hat das Adjektiv die Endung vom Artikel."}
},
"g-b1-futur":{
  0:{satz:["Zeit|Präsens|Rest","Morgen|*fahre*|ich nach Berlin.","Im Januar|*mache*|ich einen Kurs."],zu:"Das Zeitwort zeigt die Zukunft."},
  1:{satz:["Position 1|Position 2|Mitte|Ende","Ich|*werde*|dich|*anrufen*.","Es|*wird*|morgen|*regnen*."]},
  2:{karten:["|Versprechen, feste Absicht|Futur|Ich *werde* mit dem Rauchen *aufhören*!","|Vorhersage|Futur|Es *wird* morgen *schneien*."]},
  4:{zeit:["vorher|25|Er *wird* den Zug *verpasst haben*.","jetzt|50|Er *wird* wohl im Stau *stehen*."],zu:"Beide Sätze sind Vermutungen. Das Ende zeigt die Zeit."}
},
"g-b1-zu-infinitiv":{
  0:{satz:["Hauptsatz|Mitte|zu|Ende","Ich versuche,|mehr Wasser|*zu*|*trinken*.","Ich habe keine Zeit,|das|*zu*|*lesen*."],offen:true},
  2:{karten:["|Nomen|Lust, Zeit, Angst haben|Hast du *Lust*, ins Kino *zu gehen*?","|Adjektiv|Es ist …|Es ist *wichtig*, genug *zu schlafen*."]},
  3:{bau:["an + *zu* + rufen → anzurufen","auf + *zu* + räumen → aufzuräumen","aus + *zu* + machen → auszumachen"],zu:"Bei trennbaren Verben steht zu in der Mitte."},
  4:{karten:["|mit zu|versuchen, vergessen, aufhören, hoffen …|Ich versuche *zu* putzen.","|ohne zu|Modalverben, werden, lassen, gehen, hören, sehen|Ich muss putzen."]}
},
"g-b1-um-zu-damit":{
  0:{karten:["woher|Warum? weil|Der Grund ist schon da.|Ich lerne Deutsch, *weil* ich in Berlin wohne.","wohin|Wozu? um zu, damit|Das Ziel kommt noch.|Ich lerne Deutsch, *um* in Berlin *zu* arbeiten."]},
  1:{satz:["Hauptsatz|um|Mitte|zu + Verb","Ich spare,|*um*|ein Auto|*zu kaufen*.","Ich gehe früh ins Bett,|*um*|früh|*aufzustehen*."]},
  3:{frage:"Ist es die gleiche Person?",karten:["person|Ja|um … zu|Ich lerne viel, *um* die Prüfung *zu* bestehen.","personen|Nein|damit|Ich helfe dir, *damit* du die Prüfung bestehst."]},
  5:{karten:["|ohne zu|Etwas fehlt.|Er ging, *ohne* Tschüss *zu* sagen.","|statt zu|Man macht etwas anderes.|*Statt zu* arbeiten, surft er im Internet."]}
},
"g-b1-konj2-irreal":{
  0:{karten:["|real|So ist es.|Ich *habe* keine Zeit.","wolke|irreal|So ist es nur im Kopf.|Wenn ich Zeit *hätte* …"]},
  1:{bau:["haben → ich *hätte*","sein → ich *wäre*","reisen → ich *würde* reisen","können → ich *könnte*"]},
  2:{karten:["|real: Es ist möglich.|Präsens + Präsens|Wenn ich Zeit *habe*, *komme* ich.","wolke|irreal: Ich habe keine Zeit.|Konjunktiv + Konjunktiv|Wenn ich Zeit *hätte*, *würde* ich kommen."]},
  5:{karten:["ja|Wenn ich Zeit *hätte*, *würde* ich kommen.|","nein|Wenn ich Zeit habe, würde ich kommen.|"]}
},
"g-b1-temporal":{
  0:{satz:["Nebensatz: Position 1|Position 2|Rest","Bevor ich *frühstücke*,|*laufe*|ich zehn Kilometer."],offen:true},
  1:{zeit:["zuerst|10-45|Ich lese.","dann|50-90|Ich gehe ins Bett."],achse:["früher","später"],zu:"Bevor ich ins Bett gehe, lese ich. Nachdem ich gelesen habe, gehe ich ins Bett."},
  2:{zeit:["während|20-80|*Während* ich koche,","höre|20-80|höre ich Musik."],achse:["früher","später"],zu:"Beides passiert zur gleichen Zeit."},
  3:{zeit:["seitdem|15-50|*Seitdem* ich hier wohne, fahre ich Rad."],zu:"Es hat früher begonnen und ist heute noch so."},
  4:{zeit:["warten|15-70|Warte, *bis* ich zurück bin.","zurück|70|Ich bin zurück."],achse:["früher","später"]},
  5:{zeit:["sobald|45|*Sobald* ich ankomme,","rufe|49-62|rufe ich dich an."],achse:["früher","später"],zu:"Ohne Pause: sofort danach."}
},
"g-b1-genitiv":{
  0:{bau:["Wessen Haus? → das Haus *meines Vaters*","Wessen Garten? → der Garten *des Hotels*"]},
  1:{tab:["|m:der|f:die|n:das|p:Plural","Nominativ|der Mann|die Frau|das Hotel|die Kinder","Genitiv|*des* Mann*es*|*der* Frau|*des* Hotel*s*|*der* Kinder"]},
  2:{bau:["Anna + *s* + Fahrrad → Annas Fahrrad"],zu:"Ohne Apostroph."},
  4:{tab:["Mit Nomen|Mit Satz","*wegen* des Wetters|weil das Wetter schlecht ist","*trotz* des Wetters|obwohl das Wetter schlecht ist","*während* des Films|während der Film läuft"]},
  5:{karten:["|von + Dativ|im Gespräch|das Auto *von meinem* Vater","|Genitiv|formell, beim Schreiben|das Auto *meines Vaters*"]}
},
"g-b1-zweiteilig":{
  2:{tab:["|Kaffee|Tee","entweder … oder|*ja* / nein|nein / *ja*","weder … noch|*nein*|*nein*","sowohl … als auch|*ja*|*ja*","nicht nur …, sondern auch|*ja*|*ja*, und das ist wichtiger"]},
  3:{bau:["*zwar* klein + *aber* gemütlich → Gemütlich ist wichtiger."],zu:"Die eigentliche Meinung kommt nach aber."},
  4:{satz:["je + Nebensatz|desto + Komparativ|Verb|Rest","*Je* früher wir buchen,|*desto* billiger|*ist*|es."],offen:true,skala:["früh buchen|35|billig","früher buchen|65|billiger","sehr früh buchen|95|am billigsten"]}
},
"g-b1-partizip-adj":{
  1:{bau:["kochen + *d* → kochend","schlafen + *d* → schlafend","kochend + *e* → das kochende Wasser"]},
  3:{zeit:["fertig|20|die *gekochte* Brühe: Sie wurde gekocht.","jetzt|50|die *kochende* Brühe: Sie kocht gerade."],zu:"Partizip eins: jetzt und aktiv. Partizip zwei: schon fertig."}
},
"g-b1-lassen":{
  1:{karten:["person|Ich repariere mein Auto.|Ich mache es selbst.|","personen|Ich *lasse* mein Auto *reparieren*.|Eine Werkstatt macht es.|"]},
  2:{frage:"Was bedeutet lassen?",karten:["|nicht selbst machen|lassen + Verb|Wir *lassen* die Pizza *liefern*.","|erlauben|jemanden lassen + Verb|*Lass* mich bitte *schlafen*!","|nicht mitnehmen|lassen + Ort|Ich *lasse* den Hund im Garten."]},
  5:{satz:["Position 1|Position 2|Mitte|Ende","Ich|*habe*|mir die Haare|*schneiden lassen*.","Ich|*habe*|den Schlüssel zu Hause|*gelassen*."]}
},
"g-b1-n-deklination":{
  1:{karten:["|auf -e|Personen und Tiere|der Kollege, der Löwe","|-ent, -ant, -ist, -at, -graf|Fremdwörter|der Student, der Polizist","|einzelne Wörter|zum Lernen|der Mensch, der Herr, der Nachbar"]},
  4:{tab:["|Singular|Plural","Nominativ|der Student|die Student*en*","Akkusativ|den Student*en*|die Student*en*","Dativ|dem Student*en*|den Student*en*","Genitiv|des Student*en*|der Student*en*"],zu:"Nur im Nominativ Singular steht kein en."}
},
"g-b1-wortbildung":{
  0:{bau:["frei + *heit* → die Freiheit","*un* + möglich → unmöglich","Kosten + *los* → kostenlos"],zu:"Wörter bauen wie mit einem Baukasten."},
  3:{karten:["f|die|-ung, -heit, -keit, -schaft, -ion, -tät|die Freundschaft","n|das|-chen, -lein|das Mädchen","m|der|-er für Personen|der Lehrer"]},
  4:{tab:["Teil|Bedeutung|Beispiel","*un*-|nicht|unglücklich","-*los*|ohne|arbeitslos","-*bar*|man kann es|essbar"]},
  5:{bau:["Freund + *lich* → freundlich","Sonne + *ig* → sonnig","Tag + *lich* → t*ä*glich"]}
},
"g-b1-brauchen":{
  2:{karten:["|Pflicht|Es ist nötig.|Du *musst* gehen.","|keine Pflicht|Du kannst gehen oder bleiben.|Du *musst nicht* gehen.","verbot|Verbot|Es ist nicht erlaubt.|Du *darfst nicht* gehen."],zu:"Nicht müssen ist kein Verbot."},
  3:{bau:["Du *musst nicht* warten. → Du *brauchst nicht zu* warten."],zu:"Beide Sätze bedeuten das Gleiche."},
  4:{bau:["Sie brauchen + *nur* + an*zu*rufen. → Mehr ist nicht nötig."]}
},

/* =============================== B2 =============================== */
"b2-nachhaltig":{
  0:{satz:["Position 1|Position 2|Mitte|Ende","Viel Müll|*wird*||*produziert*.","Das Ticket|*wurde*|2023|*eingeführt*.","Die Infrastruktur|*muss*||*ausgebaut werden*."]},
  1:{karten:["|einerseits|die eine Seite|*Einerseits* ist Bio teurer,","|andererseits|die andere Seite|*andererseits* ist es besser für die Umwelt."]},
  2:{bau:["*Wer* regional einkauft, → *Jede Person, die* regional einkauft,"]}
},
"b2-homeoffice":{
  0:{satz:["Position 1|Position 2|Rest","Obwohl Homeoffice praktisch *ist*,|*fehlt*|mir der Kontakt.","Trotzdem|*fehlt*|mir der Kontakt."],offen:true},
  1:{karten:["|zur gleichen Zeit|Zeit|*Während* ich koche, höre ich Podcasts.","ungleich|ein Unterschied|Kontrast|*Während* Aylin das Homeoffice liebt, fühlt sich Ines einsam."]},
  2:{karten:["|Was ist passiert?|real|Ich *habe* es nicht *gewusst*.","wolke|Was wäre gewesen?|irreal|Wenn ich das *gewusst hätte* …"]}
},
"g-b2-passiv":{
  0:{tab:["|Position 1|Mittelpunkt","Aktiv|*Die Stadt* sperrt die Brücke.|die Person","Passiv|*Die Brücke* wird gesperrt.|der Vorgang"]},
  1:{tab:["Zeit|Die Brücke …","Präsens|*wird* gesperrt","Präteritum|*wurde* gesperrt","Perfekt|*ist* gesperrt *worden*","Plusquamperfekt|*war* gesperrt *worden*"],zu:"Nur werden zeigt die Zeit. Gesperrt bleibt gleich."},
  2:{karten:["person|von + Dativ|eine Person oder Institution|Die Kosten werden *vom Land* übernommen.","|durch + Akkusativ|ein Mittel oder eine Ursache|Das Haus wurde *durch ein Feuer* zerstört."]},
  3:{satz:["Position 1|Position 2|Ende","Die Brücke|*muss*|*saniert werden*.","Die Brücke|*musste*|*geschlossen werden*."]},
  4:{karten:["tuergeht|Vorgang: werden|Jemand macht es gerade.|Die Tür *wird* geschlossen.","tuerzu|Zustand: sein|Es ist schon fertig.|Die Tür *ist* geschlossen."]}
},
"g-b2-konnektoren":{
  0:{satz:["Wort|Subjekt|Verb|Mitte|Ende","aber|ich|*blieb*||","trotzdem||*blieb*|ich|","obwohl|||ich Heimweh|*hatte*"],offen:true,zu:"Drei Gruppen. Das Verb steht an drei verschiedenen Stellen."},
  1:{tab:["Wort|danach kommt|Beispiel","*obwohl*|Nebensatz|Obwohl es regnet, gehen wir spazieren.","*trotzdem*|Verb|Es regnet, trotzdem gehen wir spazieren.","*trotz*|Nomen im Genitiv|Trotz des Regens gehen wir spazieren."]},
  2:{bau:["Er hat verschlafen, → *sodass* er den Zug verpasst hat.","Er hat verschlafen. → *Folglich* hat er den Zug verpasst."]},
  3:{frage:"Ist es die gleiche Person?",karten:["person|Ja|um … zu|Ich habe gearbeitet, *um* die Reise *zu* finanzieren.","personen|Nein|damit|Ich spreche langsam, *damit* alle mich verstehen."]}
},
"g-b2-konjunktiv2":{
  0:{zeit:["Gegenwart|50|Wenn ich Zeit *hätte*, *würde* ich kommen.","Vergangenheit|20|Wenn ich Zeit *gehabt hätte*, *wäre* ich *gekommen*."]},
  2:{bau:["ich *habe* genommen → ich *hätte* genommen","wir *sind* angekommen → wir *wären* angekommen"],zu:"Haben oder sein? Das ist wie im Perfekt."},
  3:{satz:["|Verb|Mitte|Ende","Ich|*hätte*|eine Versicherung|*abschließen sollen*.","Du|*hättest*||*anrufen können*."],zu:"Am Ende stehen zwei Infinitive."},
  5:{satz:["|als|Mitte|Ende","Er tut so,|als ob|er alles|*wüsste*.","Er tut so,|als|*wüsste*|er alles."],offen:true}
},
"g-b2-passiversatz":{
  0:{bau:["Das Problem *kann gelöst werden*. → Das Problem *lässt sich lösen*.","Das Problem *kann gelöst werden*. → Das Problem *ist lösbar*.","Das Problem *kann gelöst werden*. → Das Problem *ist zu lösen*."],zu:"Die kurzen Formen bedeuten hier das Gleiche."},
  2:{bau:["trinken + *bar* → trinkbar","reparieren + *bar* → reparierbar","*un* + lesen + *bar* → unlesbar"]},
  4:{frage:"Was bedeutet sein + zu?",karten:["|kann|oft mit nicht|Das *ist* nicht *zu glauben*.","|muss|Regeln und Formulare|Der Ausweis *ist* immer *mitzuführen*."]}
},
"g-b2-indem":{
  0:{karten:["wohin|um zu|das Ziel|*um* Energie *zu* sparen","weg|indem|der Weg zum Ziel|*indem* man weniger heizt"]},
  1:{satz:["Hauptsatz|indem|Mitte|Ende","Man lernt eine Sprache,|indem|man sie|*spricht*."]},
  4:{tab:["|gleiche Person|verschiedene Personen","ohne|*ohne zu* fragen|*ohne dass* wir etwas tun konnten","statt|*statt zu* arbeiten|*statt dass* er hilft"]},
  5:{karten:["|indem|ein Wort: das Mittel|*indem* man weniger heizt","wo|in dem|zwei Wörter: der Ort|*in dem* Haus"]}
},
"g-b2-konditional":{
  2:{skala:["*falls* du Zeit hast|35|vielleicht passiert es","*sofern* es eine Filiale gibt|70|unter dieser Bedingung","*vorausgesetzt, dass* du fährst|100|nur unter dieser Bedingung"],zu:"Die Bedingung wird immer stärker."},
  3:{satz:["Regel|Ausnahme|Position 1|Position 2|Rest","Ich komme,|es sei denn,|ich|*muss*|arbeiten."],offen:true,zu:"Nach es sei denn kommt ein normaler Hauptsatz."},
  4:{bau:["*Wenn* es morgen regnet, → *Regnet* es morgen,","*Falls* Sie Fragen haben, → *Sollten* Sie Fragen haben,"],zu:"Ohne wenn steht das Verb am Anfang."},
  5:{tab:["Mit Satz|Mit Nomen","Wenn ein Unfall passiert, …|*Im Falle eines* Unfalls …","Wenn es regnet, …|*Bei* Regen …"]}
},
"g-b2-futur2":{
  0:{satz:["Position 1|Position 2|Mitte|Ende","Ich|*werde*|es|*geschafft haben*.","Er|*wird*||*angekommen sein*."]},
  1:{zeit:["jetzt|50-78|Ich arbeite.","Freitag|80|Bis Freitag *werde* ich alles *erledigt haben*."]},
  3:{zeit:["Futur zwei|20|Er wird im Stau *gestanden haben*.","Futur eins|50|Er wird im Stau *stehen*."],zu:"Hören Sie auf das Ende: Es zeigt vorher oder jetzt."}
},
"g-b2-infinitiv-perfekt":{
  0:{tab:["|jetzt|vorher","Aktiv|machen|*gemacht haben*","Passiv|*gemacht werden*|*gemacht worden sein*"]},
  1:{zeit:["zuerst|20|die Prüfung *bestanden zu haben*","jetzt|50|Ich bin froh."],zu:"Ich bin froh, die Prüfung bestanden zu haben."},
  3:{satz:["Position 1|Position 2|Mitte|Ende","Das|*muss*|sofort|*erledigt werden*.","Hier|*darf*|nicht|*geraucht werden*."]},
  4:{bau:["Ich hoffe, dass man mich einlädt. → Ich hoffe, *eingeladen zu werden*."]}
},
"g-b2-relativ-wer-was":{
  1:{bau:["*Jede Person, die* zu spät kommt, → *Wer* zu spät kommt,"],satz:["Relativsatz|Pronomen|Hauptsatz","Wer Hilfe braucht,|*dem*|helfen wir."],zu:"Dem steht im Dativ, weil helfen den Dativ braucht."},
  2:{frage:"Was steht davor?",karten:["|alles, nichts, etwas, das Beste|*was*|Alles, *was* ich weiß","|ein konkretes Nomen|der, die, *das*|Das Buch, *das* ich lese"]},
  3:{bau:["Er hat sich entschuldigt, + *was* ich gut fand."],zu:"Was meint hier den ganzen Satz davor."},
  4:{bau:["sich freuen über → etwas, *worüber* ich mich freue","sich erinnern an → vieles, *woran* ich mich erinnere","rechnen mit → etwas, *womit* ich nicht gerechnet habe"]}
},
"g-b2-praep-genitiv":{
  1:{bau:["der Sturm → *Aufgrund des* Sturms fallen Züge aus.","das Unwetter → *Infolge des* Unwetters stürzten Bäume um."],zu:"Zuerst der Grund, dann die Folge."},
  2:{karten:["in|innerhalb|in der Grenze|*innerhalb* der Stadt","neben|außerhalb|nicht in der Grenze|*außerhalb* des Zentrums","ueber|oberhalb|über etwas|*oberhalb* des Deiches","unter|unterhalb|unter etwas|*unterhalb* des Deiches"]},
  4:{tab:["Präposition|Bedeutung","*laut*|Das ist die Quelle.","*statt*, *anstelle*|als Ersatz für","*mithilfe*|mit der Hilfe von","*bezüglich*|zu diesem Thema"]}
},
"g-b2-nvv":{
  0:{bau:["eine Entscheidung *treffen* → entscheiden","eine Frage *stellen* → fragen","einen Vorschlag *machen* → vorschlagen"],zu:"Das Nomen trägt die Bedeutung."},
  2:{tab:["Verb|dazu passen","*nehmen*|Rücksicht, Stellung, in Anspruch","*stellen*|eine Frage, zur Verfügung, in Frage","*treffen*|eine Entscheidung, eine Vereinbarung","*geben*|Bescheid, eine Antwort","*üben*|Kritik"]},
  4:{bau:["Rücksicht nehmen + *auf*","Kritik üben + *an*","Kontakt aufnehmen + *mit*"]}
},
"g-b2-es":{
  0:{frage:"Welche Aufgabe hat es?",karten:["|festes Subjekt|Es bleibt immer.|Heute regnet *es*.","|Platzhalter|Es fällt oft weg.|*Es* kamen viele Gäste.","|Verweis|Es zeigt auf einen Nebensatz.|Ich finde *es* gut, dass du kommst."]},
  2:{satz:["Position 1|Position 2|Rest","*Es*|kamen|viele Gäste.","Gestern|kamen|viele Gäste."],offen:true,zu:"Steht etwas anderes auf Position eins, fällt es weg."},
  3:{bau:["Ich finde *es* gut, → *dass du kommst*.","*Es* ist wichtig, → *genug zu schlafen*."]}
},
"g-b2-modalpartikeln":{
  1:{skala:["Komm her!|20|wie ein Befehl","Komm *mal* her!|85|freundlich","Was ist los?|35|direkt","Was ist *denn* los?|85|freundlich"]},
  4:{tab:["Wort|Das sagt es","*mal*|Die Bitte ist freundlich.","*denn*|Ich frage mit Interesse.","*ja*|Das wissen wir beide. Oder: Überraschung!","*doch*|Ich erinnere dich. Oder: Ich sehe es anders.","*eben*, *halt*|Man kann nichts ändern.","*schon*|Keine Sorge.","*eigentlich*|Ein neues Thema."]}
},

/* =============================== C1 =============================== */
"c1-viertagewoche":{
  0:{bau:["*Weil* die Kosten steigen → *Wegen der* Kostensteigerung","*Nachdem* das Projekt beendet war → *Nach* Beendigung des Projekts","*Um* die Mitarbeiter *zu* entlasten → *Zur* Entlastung der Mitarbeiter"],zu:"Vor dem Pfeil: im Gespräch. Danach: in offiziellen Texten."},
  1:{satz:["Artikel|warten …|Nomen","*die*|von Ihnen beschriebene|*Erschöpfung*","*die*|seit Jahren steigende|*Belastung*"],zu:"Hören Sie den Artikel. Warten Sie dann auf das Nomen."}
},
"c1-dialekte":{
  0:{bau:["Der Dialekt *ist* wichtig. → Sie sagt, der Dialekt *sei* wichtig."],zu:"Sei zeigt: Eine andere Person hat es gesagt."},
  2:{skala:["*mit Sicherheit*|100|ganz sicher","*mit großer Wahrscheinlichkeit*|85|","*vermutlich*, *dürfte*|65|wahrscheinlich","*es ist denkbar*|40|möglich","*es ist kaum anzunehmen*|10|sehr unsicher"]}
},
"g-c1-konjunktiv1":{
  1:{tab:["|normal|Konjunktiv eins","sein|er ist|er *sei*","haben|er hat|er *habe*","können|er kann|er *könne*","geben|es gibt|es *gebe*"]},
  2:{frage:"Ist der Konjunktiv eins klar?",karten:["|Ja|Konjunktiv eins|Er sagte, er *habe* keine Zeit.","|Nein|Konjunktiv zwei|Sie sagten, sie *hätten* keine Zeit.","|Auch nicht klar|würde + Infinitiv|Die Experten meinen, die Zahlen *würden* steigen."]},
  3:{zeit:["Vergangenheit|20|Er *habe* nichts *gewusst*.","Gegenwart|50|Er *sei* zufrieden.","Zukunft|80|Er *werde* das *prüfen*."],zu:"Es gibt nur drei Zeiten."},
  4:{bau:["Sind die Daten sicher? → Sie fragte, *ob* die Daten sicher *seien*.","Bieten Sie Beratung an! → Die Kasse *solle* Beratung anbieten."]}
},
"g-c1-nominalstil":{
  1:{bau:["Das Gesetz wird *eingeführt*. → *die Einführung* des Gesetzes","Die Preise *steigen stark*. → der *starke Anstieg* der Preise"]},
  2:{tab:["Nebensatz|Präposition","weil|*aufgrund*, *wegen*","obwohl|*trotz*","wenn|*bei*","nachdem|*nach*","um zu, damit|*zur*, *zum*"]},
  3:{bau:["die Mieten, die seit Jahren steigen → die *seit Jahren steigenden* Mieten","die Studie, die durchgeführt wurde → die *durchgeführte* Studie"]},
  4:{satz:["Artikel|langes Attribut|Nomen","*die*|in zwölf Kommunen durchgeführte|*Studie*"],zu:"Halten Sie den Artikel im Kopf fest. Das Nomen kommt am Ende."}
},
"g-c1-modalverben-subjektiv":{
  0:{karten:["|objektiv|eine Pflicht|Ich *muss* arbeiten.","|subjektiv|eine Vermutung|Er *muss* krank sein."]},
  1:{skala:["Das *muss* ein Missverständnis sein.|95|fast sicher","Das *dürfte* teuer werden.|75|wahrscheinlich","Sie *könnte* schon zu Hause sein.|45|möglich","Das *kann nicht* stimmen.|3|ausgeschlossen"],zu:"Wie sicher ist der Sprecher?"},
  3:{frage:"Wer sagt das?",karten:["personen|soll|andere Leute|Der neue Chef *soll* sehr streng sein.","person|will|die Person selbst|Sie *will* perfekt Chinesisch sprechen."]},
  4:{satz:["Position 1|Position 2|Mitte|Ende","Sie|*muss*|den Zug|*verpasst haben*.","Er|*kann*|das nicht|*gewusst haben*."],zu:"Die Vermutung ist jetzt. Die Handlung war vorher."}
},
"g-c1-korrelate":{
  0:{satz:["Hauptsatz|Korrelat|Nebensatz","Ich bestehe|*darauf*,|dass wir eine Lösung finden."],bau:["da + *r* + auf → darauf"],zu:"Darauf zeigt auf den ganzen Nebensatz."},
  1:{karten:["|dass|ein ganzer Satz|Ich bestehe *darauf*, *dass* wir anfangen.","|ob, wie, wann …|Die Information ist offen.|Es hängt *davon* ab, *ob* er kommt.","|zu + Infinitiv|gleiches Subjekt|Ich habe mich *daran* gewöhnt, früh *aufzustehen*."]},
  4:{bau:["*Es* ärgert mich, dass niemand anruft. → Dass niemand anruft, ärgert mich."],zu:"Steht der Nebensatz vorne, fällt es weg."}
},
"g-c1-konnektoren":{
  0:{tab:["Wort|Das zeigt es","*zumal*|ein zusätzlicher Grund","*insofern, als*|Es gilt nur in einem Punkt.","*wohingegen*|ein Gegensatz","*geschweige denn*|noch viel weniger","*ungeachtet dessen*|trotzdem, aber formeller","*andernfalls*|wenn nicht"]},
  5:{satz:["Wort|Verb|Mitte|Ende","zumal||ich ohnehin krank|*bin*","andernfalls|*entstehen*|Gebühren|"],offen:true,zu:"Nach zumal steht das Verb am Ende. Nach andernfalls steht es direkt danach."}
},
"g-c1-gerundivum":{
  1:{bau:["klären + *d* → klärend","*zu* + klärend + *en* → die noch zu klärenden Fragen"],zu:"Vorher heißt es: Die Fragen sind noch zu klären."},
  2:{karten:["|muss|meistens|die *einzuhaltende* Frist: Man muss sie einhalten.","|kann|manchmal|die *zu erwartenden* Kosten: Man kann sie erwarten."]},
  3:{bau:["ein + *zu* + reichend → der einzureichende Antrag","ein + *zu* + haltend → die einzuhaltende Frist"]}
},
"g-c1-passiv-erweitert":{
  2:{satz:["Position 1|Position 2|Mitte|Ende","Das|*hätte*|früher|*erkannt werden müssen*.","Der Unfall|*hätte*||*verhindert werden können*."],zu:"Es war nötig oder möglich, aber es ist nicht passiert."},
  3:{satz:["dass|Mitte|Ende","dass|gehandelt|werden *musste*","dass|es *hätte*|verhindert werden können"],offen:true,zu:"Ausnahme: Hätte steht vor den Infinitiven."},
  4:{tab:["Von hinten lesen|Das zeigt es","*können*|Modalverb","*werden*|Passiv","*verhindert*|die Handlung","*hätte*|Konjunktiv der Vergangenheit"]}
},
"g-c1-scheinen-pflegen":{
  0:{tab:["Verb + zu|Bedeutung","*scheinen*|Es sieht so aus.","*haben*, *sein*|Es ist nötig.","*pflegen*|eine Gewohnheit","*drohen*|Es gibt eine Gefahr.","*versprechen*|Man erwartet etwas Gutes.","*vermögen*|können"]},
  2:{karten:["person|haben + zu|Das Subjekt macht etwas.|Sie *haben* pünktlich *zu erscheinen*.","|sein + zu|Mit dem Subjekt wird etwas gemacht.|Das Formular *ist* vollständig *auszufüllen*."]},
  5:{karten:["person|normale Bedeutung|Eine Person droht.|Er *droht*, die Polizei zu rufen.","|modale Bedeutung|Es gibt eine Gefahr.|Die Stimmung *droht* zu kippen."]}
},
"g-c1-rektion":{
  1:{bau:["das Interesse + *an*","die Nachfrage + *nach*","der Einfluss + *auf*","die Voraussetzung + *für*","die Angst + *vor*"]},
  2:{tab:["Präposition|Adjektive","*auf*|stolz, gespannt, neugierig","*von*|abhängig, überzeugt","*für*|zuständig, verantwortlich","*mit*|zufrieden, einverstanden"]},
  4:{zeit:["über|25|Freude *über* das Geschenk","auf|80|Hoffnung *auf* Frieden"],zu:"Über: Es ist schon passiert. Auf: Es kommt noch."}
},
"g-c1-praefixverben":{
  0:{karten:["wohin|*über*setzen|trennbar: ans andere Ufer|Die Fähre *setzt* uns *über*.","|über*setzen*|untrennbar: in eine andere Sprache|Ich *übersetze* den Text."],zu:"Der markierte Teil im Verb ist betont."},
  2:{karten:["wohin|*um*fahren|Das Schild ist umgefallen.|Er hat das Schild um*ge*fahren.","bogen|um*fahren*|Wir sind außen herum gefahren.|Wir haben den Stau *umfahren*."]},
  4:{tab:["Signal|trennbar|untrennbar","Betonung|auf dem Präfix|auf dem Verb","Partizip|mit ge: über*ge*setzt|ohne ge: übersetzt","Präfix|allein am Ende|immer am Verb"]}
},

/* =============================== C2 =============================== */
"c2-modalpartikeln":{
  0:{karten:["|ja|Der Ton ist neutral oder überrascht.|Das weißt du *ja*.","|doch|Der Ton ist oft ein bisschen böse.|Das weißt du *doch*!"],zu:"Beide zeigen: Das ist schon bekannt."},
  2:{tab:["Wort|Das macht es|Beispiel","*mal*|Eine Bitte klingt locker.|Schau mal!","*ruhig*|Es gibt eine Erlaubnis.|Setz dich ruhig!","*schon*|Es beruhigt.|Das wird schon klappen.","*wohl*|Es zeigt eine Vermutung.|Sie ist wohl krank."]}
},
"c2-mauer":{
  0:{bau:["*einst* → früher","*binnen* → innerhalb von","*jener* → dieser","*unzählige* → sehr viele"]}
},
"g-c2-wortstellung":{
  0:{satz:["Vorfeld|Verb|Mittelfeld|Verb","Gestern|*habe*|ich meiner Schwester ein Buch|*geschenkt*."],zu:"Die zwei Verbteile bilden eine Klammer. Dahinter ist noch Platz: das Nachfeld."},
  1:{bau:["Meine *Großmutter*, ja. → *Ihr* verdanke ich alles."],zu:"Das Vorfeld verbindet den Satz mit dem Satz davor."},
  2:{satz:["Vorfeld|Verb|Rest","*Erfunden*|habe|ich es nicht.","*Karg*|finde|ich ihn nicht.","*Genau*|ist|er."],offen:true,zu:"Was vorne steht, ist betont."},
  3:{satz:["|Verb|bekannt|neu|Ende","Ich|habe|ihr|*ein Buch*|gegeben.","Ich|habe|das Buch|*meiner Schwester*|gegeben."],offen:true,zu:"Das Neue steht weit hinten."},
  4:{satz:["Vorfeld|Verb|Mittelfeld|Verb|Nachfeld","Ich|*habe*|mehr|*gelernt*|als in drei Jahren Schule."]},
  5:{satz:["Vorfeld|Verb|Rest","*Es*|meldeten|sich über hundert Bewerber.","Gestern|meldeten|sich über hundert Bewerber."],offen:true,zu:"Es verschwindet, wenn etwas anderes im Vorfeld steht."}
},
"g-c2-funktionsverbgefuege":{
  1:{tab:["|Verb|Beispiel","Zustand|*stehen*, *sein*|Die Regierung *steht* unter Druck.","Beginn|*kommen*, *geraten*|Die Regierung *gerät* unter Druck.","Ursache|*setzen*, *bringen*|Die Opposition *setzt* die Regierung unter Druck."]},
  2:{bau:["Das Thema *kam zur Sprache*. → Es wurde angesprochen.","Der Vorschlag *findet Zustimmung*. → Er wird akzeptiert."]},
  4:{bau:["Kritik *üben* an → kritisieren","Rücksicht *nehmen* auf → berücksichtigen","zum Abschluss *bringen* → beenden"]}
},
"g-c2-konnektoren":{
  1:{karten:["|zwar … aber|zuerst zustimmen, dann widersprechen|Es ist *zwar* günstig, *aber* die Qualität ist schlecht.","|allerdings|einschränken|Der Plan ist gut. *Allerdings* ist er teuer.","|vielmehr|korrigieren|Das ist kein Rückschritt, *vielmehr* eine Chance."]},
  2:{bau:["*so* gravierend, *dass* man ihn *nicht* ignorieren kann → *zu* gravierend, *als dass* man ihn ignorieren könnte"]},
  3:{bau:["trotzdem → *gleichwohl*","jedoch → *indes*","folglich → *mithin*"],zu:"Vor dem Pfeil: normal. Danach: gehoben."},
  4:{bau:["These → *zwar* → *aber*, *allerdings* → *vielmehr* → *mithin*"],zu:"Behauptung, Zugeständnis, Gegenargument, eigene Position, Schluss."}
},
"g-c2-konj1-wendungen":{
  0:{karten:["|Anweisung|in alten Rezepten|Man *nehme* zwei Eier.","|Annahme|in der Mathematik|Gegeben *sei* ein Kreis.","|Wunsch|feierlich|Es *lebe* das Brautpaar!","|egal was, egal wie|feste Wendungen|*komme*, was wolle"]},
  4:{bau:["*koste es, was es wolle* → um jeden Preis","*komme, was wolle* → egal was passiert","*wie dem auch sei* → egal, jedenfalls"]}
},
"g-c2-partizipialsaetze":{
  0:{bau:["Nachdem sie in Berlin *angekommen war*, → In Berlin *angekommen*,"],zu:"Kein Subjekt und kein konjugiertes Verb. Danach geht es weiter: rief sie ihn an."},
  2:{zeit:["Partizip zwei|10-35|In Lissabon *angekommen*,","Hauptsatz|45-65|stellte Lena fest: Der Koffer ist weg.","Partizip eins|45-65|Vor Wut *zitternd*,","Hauptsatz|45-65|verließ er den Raum."],achse:["früher","später"],zu:"Partizip zwei: vorher. Partizip eins: gleichzeitig."}
},
"g-c2-gesprochene-syntax":{
  1:{satz:["Wort|Position 1|Position 2|Mitte|Ende","weil|ich||total müde|*bin*","weil,|ich|*bin*|total müde|"],offen:true,zu:"Oben: geschrieben. Unten: gesprochen, mit einer kleinen Pause."},
  2:{satz:["Thema|Pronomen|Rest","*Der Chef*,|*der*|ist heute schlecht gelaunt."]},
  3:{satz:["Pronomen|Mitte|Nachtrag","*Die*|ist echt gut,|*die Pizza hier*."]},
  4:{bau:["Ich habe ihn *gestern im Supermarkt* getroffen. → Hab ihn getroffen *gestern, im Supermarkt*."],zu:"Vor dem Pfeil: geschrieben. Danach: im Gespräch."}
},
"g-c2-modalwoerter":{
  1:{skala:["Das ist *zweifellos* ein Erfolg.|100|sehr sicher","Er kommt *vermutlich* später.|70|ziemlich sicher","*Möglicherweise* irre ich mich.|35|unsicher"]},
  3:{karten:["|offenbar|Man sieht es deutlich.|*Offenbar* ist der Zug weg.","|anscheinend|Es ist wahrscheinlich so.|*Anscheinend* ist der Zug weg.","wolke|scheinbar|Es sieht nur so aus.|Er ist nur *scheinbar* ruhig."]}
},
"g-c2-gehobene-praep":{
  1:{tab:["Präposition|Bedeutung","*angesichts*|wenn man die Situation betrachtet","*ungeachtet*|trotz","*kraft*|mit der Autorität von"]},
  3:{satz:["davor|Nomen|danach","|dem Bericht|*zufolge*","*gemäß*|unserem Grundgesetz|","*seitens*|der Politik|"],offen:true,zu:"Zufolge steht nach dem Nomen."},
  4:{karten:["|neutral|im Gespräch|*Wegen* des Wetters fällt das Spiel aus.","|gehoben|offizielle Mitteilung|*Angesichts* der Witterung wird die Veranstaltung abgesagt."]}
},

};
/* ---- Drawing. All text goes in as text, never as HTML, because classes can also be written by Claude. ---- */
// Small pictures, 48 by 40. .o = the thing in question (filled), the rest is outline.
const VIS_BOX='<rect x="14" y="16" width="20" height="18" rx="2"/>', VIS_ARR=(x1,y1,x2,y2)=>{ const a=Math.atan2(y2-y1,x2-x1), p=d=>`${(x2-7*Math.cos(a+d)).toFixed(1)} ${(y2-7*Math.sin(a+d)).toFixed(1)}`; return `<path class="a" d="M${x1} ${y1}L${x2} ${y2}M${p(.6)}L${x2} ${y2}L${p(-.6)}"/>`; };
const VIS_MAN=(x,y=0)=>`<circle cx="${x}" cy="${12+y}" r="5"/><path d="M${x-8} ${34+y}v-4a8 8 0 0 1 16 0v4"/>`, VIS_DOT=(x,y,r=5)=>`<circle class="o" cx="${x}" cy="${y}" r="${r}"/>`;
const VIS_ICONS={
  in:VIS_BOX+VIS_DOT(24,25), an:'<path d="M34 4v32"/>'+VIS_DOT(28.5,20), auf:VIS_BOX+VIS_DOT(24,10.5), ueber:'<rect x="14" y="22" width="20" height="14" rx="2"/>'+VIS_DOT(24,8), unter:'<path d="M10 12h28M14 12v24M34 12v24"/>'+VIS_DOT(24,28),
  vor:'<rect x="18" y="6" width="22" height="22" rx="2"/>'+VIS_DOT(19,28,7), hinter:VIS_DOT(33,13,7)+'<rect class="bg" x="10" y="12" width="22" height="22" rx="2"/>', neben:'<rect x="8" y="16" width="18" height="18" rx="2"/>'+VIS_DOT(35,28.5), zwischen:'<rect x="3" y="18" width="13" height="16" rx="2"/><rect x="32" y="18" width="13" height="16" rx="2"/>'+VIS_DOT(24,28),
  wo:VIS_BOX+VIS_DOT(24,25), wohin:'<rect x="26" y="10" width="19" height="20" rx="2"/>'+VIS_DOT(6,20)+VIS_ARR(14,20,34,20), woher:'<rect x="3" y="10" width="19" height="20" rx="2"/>'+VIS_DOT(12,20)+VIS_ARR(19,20,43,20),
  wobewegt:'<rect x="5" y="6" width="38" height="28" rx="3"/>'+VIS_DOT(13,20,4)+VIS_ARR(20,20,36,20), zurueck:VIS_MAN(17)+'<path class="a" d="M28 14h6a7 7 0 0 1 0 14h-5M34 23l-6 5 6 5"/>',
  weg:VIS_DOT(6,32,4)+'<path class="a" d="M12 32c14 0 4-20 20-20" stroke-dasharray="3 4"/><path d="M36 20V5l8 4-8 4"/>', bogen:'<rect x="18" y="20" width="12" height="12" rx="2"/><path class="a" d="M5 30C8 4 40 4 43 30M37 25l6 5 3-7"/>',
  person:VIS_MAN(24), personen:VIS_MAN(15)+VIS_MAN(34), hoeflich:VIS_MAN(24,3)+'<path d="M16 10h16M19 10V3h10v7"/>',
  eins:VIS_DOT(24,20,7), viele:VIS_DOT(14,20,7)+VIS_DOT(33,20,7), punkt:'<path d="M3 20h42"/>'+VIS_DOT(24,20), punkte:'<path d="M3 20h42"/>'+VIS_DOT(10,20)+VIS_DOT(24,20)+VIS_DOT(38,20),
  strich:'<path d="M3 20h42"/><rect class="o" x="16" y="15" width="16" height="10" rx="5"/>', balken:'<path d="M3 20h42"/><rect class="o" x="6" y="15" width="36" height="10" rx="5"/>',
  gleich:'<rect class="o" x="12" y="10" width="9" height="24" rx="2"/><rect class="o" x="27" y="10" width="9" height="24" rx="2"/>', ungleich:'<rect class="o" x="12" y="6" width="9" height="28" rx="2"/><rect class="o" x="27" y="18" width="9" height="16" rx="2"/>',
  wolke:'<path d="M15 26a7 7 0 0 1 1-14 9 9 0 0 1 17-1 7.5 7.5 0 0 1 1 15z"/><circle cx="14" cy="32" r="2"/><circle cx="8" cy="36" r="1.5"/>',
  verbot:'<g class="no"><circle cx="24" cy="20" r="14"/><path d="M14 30L34 10"/></g>', ja:'<path class="yes" d="M12 21l8 8 16-18"/>', nein:'<path class="no" d="M14 10l20 20M34 10L14 30"/>',
  tuerzu:'<rect x="14" y="4" width="20" height="32" rx="1"/>'+VIS_DOT(29,21,2), tuergeht:'<path d="M14 36V4h20v32"/><path class="bg" d="M14 4l12 5v27l-12 0z"/>'+VIS_DOT(22,22,2)+VIS_ARR(44,20,31,20),
};
function visClock(t){
  const [h,m]=t.split(":").map(Number), hand=(turn,l,c)=>`<path class="${c}" d="M24 20L${(24+l*Math.sin(turn*2*Math.PI)).toFixed(1)} ${(20-l*Math.cos(turn*2*Math.PI)).toFixed(1)}"/>`;
  return '<circle cx="24" cy="20" r="17"/>'+[0,1,2,3].map(k=>`<path d="M24 5v3" transform="rotate(${k*90} 24 20)"/>`).join("")+hand((h%12+m/60)/12,8,"h")+hand(m/60,13,"a");
}
// Text with *marked* parts.
function visText(e,t){ String(t).split(/\*([^*]+)\*/).forEach((x,i)=>{ if(x) e.append(i%2?el("mark","",x):x); }); return e; }
// A block; it is filled when all of its text is marked.
function visBlock(t){ t=t.trim(); const all=/^\*[^*]+\*[.,!?…]*$/.test(t); return visText(el("span","vb"+(all?" hl":t?"":" none")),all?t.replace(/\*/g,""):t); }
const visCells=r=>String(r).split("|").map(x=>x.trim());
const VIS_KINDS={
  satz(rows,v){
    const n=visCells(rows[0]).length, g=el("div","v-satz"); g.style.gridTemplateColumns=`repeat(${n},auto)`;
    visCells(rows[0]).forEach(h=>g.append(el("span","vh",h)));
    rows.slice(1).forEach((r,k)=>{
      const c=visCells(r).slice(0,n); while(c.length<n) c.push("");
      c.forEach((t,i)=>{ const b=visBlock(t); b.style.gridArea=`${2*k+2}/${i+1}`; g.append(b); });
      const hl=c.map((t,i)=>t.includes("*")?i:-1).filter(i=>i>=0), join=!v.offen&&hl.length>1, b=el("i",join?"vk":"vk no");
      b.style.gridArea=`${2*k+3}/${join?hl[0]+1:1}/auto/${join?hl[hl.length-1]+2:-1}`; g.append(b);
    });
    return g;
  },
  tab(rows){
    const t=el("table","v-tab"), head=visCells(rows[0]), tr=el("tr");
    head.forEach(h=>{ const g=/^([mfnp]):/.exec(h); const th=el("th",g?"g-"+g[1]:"",g?h.slice(2):h); th.scope="col"; tr.append(th); }); t.append(tr);
    rows.slice(1).forEach(r=>{ const row=el("tr"); visCells(r).slice(0,head.length).forEach((x,i)=>row.append(visText(el(i||head[0]?"td":"th"),x))); t.append(row); });
    return t;
  },
  bau(rows){
    const g=el("div","v-bau"+(rows.length>3&&rows.every(r=>r.replace(/\*/g,"").length<20)?" two":""));
    rows.forEach(r=>{ const d=el("div","vr"); String(r).split(/ (\+|→) /).forEach((x,i)=>d.append(i%2?el("span","op",x):visBlock(x))); g.append(d); });
    return g;
  },
  zeit(rows,v){
    const g=el("div","v-zeit"), ax=v.achse||["früher","jetzt","später"], now=ax.length>2, h=el("div","vax");
    ax.forEach(x=>h.append(el("span","",x))); g.append(h);
    rows.forEach(r=>{
      const [name,at,ex]=visCells(r), m=/^(<?)(\d+)(?:-(\d+))?(>?)$/.exec(at||"")||[0,"",50], t=el("div","vt"+(now?" now":"")), p=el("i",m[3]||m[1]||m[4]?"bar"+(m[4]?" on":""):"dot");
      const a=m[1]?0:+m[2], b=m[4]?100:m[1]?+m[2]:+(m[3]||m[2]); p.style.left=a+"%"; if(b>a) p.style.width=b-a+"%"; t.append(p);
      const d=el("div","vr"), x=el("p"); const said=ex&&name.toLowerCase().split(" … ").every(w=>ex.toLowerCase().replace(/\*/g,"").includes(w));
      if(!said) x.append(el("b","",name+(ex?": ":""))); if(ex) visText(x,ex); d.append(x,t); g.append(d);
    });
    return g;
  },
  skala(rows){
    const g=el("div","v-skala");
    rows.forEach(r=>{ const [t,p,l]=visCells(r), d=el("div","vr"), b=el("div","vt"), i=el("i"); i.style.width=Math.max(2,Math.min(100,+p||0))+"%"; b.append(i); d.append(visText(el("p"),t),el("small","",l||""),b); g.append(d); });
    return g;
  },
  karten(rows,v){
    const g=el("div","v-karten"+(v.eng?" eng":""));
    rows.forEach(r=>{
      const [ic,title,text,ex]=visCells(r), sex=/^[mfnp]$/.test(ic), d=el("div","vc"+(sex?" g-"+ic:"")), svg=ic.startsWith("uhr ")?visClock(ic.slice(4)):VIS_ICONS[ic];
      if(svg) d.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 48 40" aria-hidden="true">${svg}</svg>`);
      if(!text&&(ic==="ja"||ic==="nein")) d.append(el("small",ic,ic==="ja"?"richtig":"falsch"));
      if(title) d.append(visText(el("b"),title)); if(text) d.append(visText(el("small"),text)); if(ex) d.append(visText(el("p"),ex));
      g.append(d);
    });
    return g;
  },
};
// The picture v as an element, or null when there is nothing to draw.
function visEl(v){
  const f=el("figure","vis",null,"de"), kinds=v?Object.keys(v).filter(k=>VIS_KINDS[k]&&Array.isArray(v[k])&&v[k].length):[]; if(!kinds.length) return null;
  if(v.frage) f.append(el("div","vq",v.frage));
  kinds.forEach(k=>{ const w=el("div","vw"); w.append(VIS_KINDS[k](v[k],v)); f.append(w); });
  const c=el("figcaption"), b=el("button","quiet","EN?","en"); b.dataset.acVisEn=""; b.setAttribute("aria-label","Explain this picture in English");
  c.append(el("span","",v.zu||""),b); f.append(c);
  return f;
}
// The picture as plain lines, for "Explain in English".
function visPlain(v){ return [v.frage,...Object.keys(v).filter(k=>VIS_KINDS[k]).flatMap(k=>v[k]),v.zu].filter(Boolean).join("\n").replace(/\*/g,""); }
// A picture from a class that Claude wrote: only the simple kinds, only strings, at most 8 rows.
function visClean(v){
  if(!v||typeof v!=="object") return null; const o={};
  ["satz","tab","bau","karten"].forEach(k=>{ if(Array.isArray(v[k])){ const r=v[k].filter(x=>typeof x==="string"&&x.trim()).slice(0,8); if(r.length>(k==="satz"||k==="tab"?1:0)) o[k]=r; } });
  if(!Object.keys(o).length) return null;
  ["frage","zu"].forEach(k=>{ if(typeof v[k]==="string") o[k]=v[k].trim(); }); return o;
}
if (typeof module !== "undefined") module.exports = {CLASS_VISUALS};
