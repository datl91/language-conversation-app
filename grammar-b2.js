/* B2 grammar classes (the rest of the B2 inventory; German narrator; see grammar-classes.js for the format). */
const GRAMMAR_B2 = [
{
  id:"g-b2-passiversatz",
  n:2,
  level:"B2",
  kind:"grammar",
  title:"Das lässt sich lösen: Alternativen zum Passiv",
  en:"Alternatives to the passive: sich lassen, -bar, sein + zu",
  topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Hier ist Frau Weber. Sie kennen das Passiv mit werden. Heute lernen Sie die Formen, mit denen Muttersprachler das Passiv oft ersetzen, weil sie kürzer oder eleganter sind.",
    "Das Problem lässt sich lösen. Das Problem ist lösbar. Das Problem ist zu lösen. Alle drei Sätze bedeuten: Das Problem kann gelöst werden. Hören Sie zu.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["sich lassen plus Infinitiv","Sich lassen plus Infinitiv bedeutet: kann gemacht werden.","Das Fenster lässt sich nicht öffnen."],
    ["-bar","Bar am Ende bedeutet: kann gemacht werden.","Das Wasser ist trinkbar."],
    ["sein plus zu plus Infinitiv","Sein plus zu bedeutet: kann oder muss gemacht werden.","Der Antrag ist bis Freitag abzugeben."],
    ["-lich","Einige Adjektive auf lich bedeuten auch: kann gemacht werden.","Das ist kaum verständlich."],
    ["man","Eine allgemeine Person. Die einfachste Alternative zum Passiv.","Hier spricht man Deutsch."],
    ["die Mängelliste","Eine Liste mit Problemen in einer Wohnung.","Die Mängelliste ist lang."],
    ["die Hausverwaltung","Die Firma, die ein Haus verwaltet.","Ich rufe die Hausverwaltung an."]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen einer Mieterin, Frau Arslan, und dem Hausmeister, Herrn Brandt, bei der Wohnungsübergabe. Achten Sie auf lässt sich, -bar und ist zu.",
  speakers:{"A":"Frau Arslan","B":"Herr Brandt"},
  dialogue:[
    ["A","Herr Brandt, schauen Sie mal: Das Fenster im Schlafzimmer lässt sich nicht richtig schließen."],
    ["B","Hm, ja. Das ist aber leicht reparierbar. Das lässt sich in zehn Minuten machen."],
    ["A","Und hier im Bad: Der Fleck an der Decke ist nicht zu übersehen. Ist das Schimmel?"],
    ["B","Das ist leider nicht auszuschließen. Das muss sich ein Fachmann ansehen."],
    ["A","Ist die Wohnung denn überhaupt bewohnbar?"],
    ["B","Ja, natürlich. Aber die Mängel sind schriftlich festzuhalten. Die Liste ist dann an die Hausverwaltung zu schicken."],
    ["A","Und die Heizung? Die lässt sich gar nicht regulieren."],
    ["B","Das Ventil ist austauschbar. Das ist kein großes Problem."],
    ["A","Gut. Wann ist mit den Reparaturen zu rechnen?"],
    ["B","Das lässt sich schwer sagen. Aber ich denke, innerhalb von zwei Wochen ist alles erledigt."]
  ],
  points:[
    {"title":"Warum Ersatzformen?","say":["Das Passiv mit werden ist oft lang. Das Problem kann gelöst werden. Drei Wörter für eine einfache Idee.","Darum benutzt man oft kürzere Formen mit der gleichen Bedeutung. Das Problem lässt sich lösen. Das Problem ist lösbar. Das Problem ist zu lösen.","Alle drei Sätze haben eine passive Bedeutung und meistens eine modale Bedeutung: kann oder muss. Diese Formen klingen natürlicher und eleganter."],"ex":[["Das Problem kann gelöst werden.","The problem can be solved."],["Das Problem lässt sich lösen.","The problem can be solved."],["Das Problem ist lösbar.","The problem is solvable."]]},
    {"title":"Sich lassen plus Infinitiv","say":["Die Form sich lassen plus Infinitiv bedeutet: kann gemacht werden. Das Fenster lässt sich nicht schließen. Das heißt: Es kann nicht geschlossen werden.","Das lässt sich ändern. Das lässt sich schwer sagen. Die Heizung lässt sich nicht regulieren.","Das Subjekt ist die Sache, und das Reflexivpronomen sich gehört immer dazu."],"ex":[["Das lässt sich ändern.","That can be changed."],["Die Tür lässt sich nicht öffnen.","The door won't open."],["Das lässt sich schwer sagen.","That's hard to say."]]},
    {"title":"Adjektive auf bar","say":["Viele Verben bekommen die Endung bar. Das bedeutet wieder: kann gemacht werden. Trinkbar: kann getrunken werden. Reparierbar: kann repariert werden. Austauschbar, machbar, lesbar.","Mit un wird es negativ: unlesbar, unbezahlbar, unvorstellbar.","Das ist eine sehr produktive Endung. Man kann sie an viele Verben hängen, und jeder versteht sofort die Bedeutung."],"ex":[["Das Wasser ist nicht trinkbar.","The water is not drinkable."],["Das Ventil ist austauschbar.","The valve can be replaced."],["Die Mieten sind unbezahlbar.","The rents are unaffordable."]]},
    {"title":"Adjektive auf lich","say":["Auch einige Adjektive auf lich haben diese Bedeutung, aber weniger als bar. Erhältlich: kann man bekommen. Verständlich: kann man verstehen. Unvermeidlich: kann man nicht vermeiden.","Diese Adjektive muss man einzeln lernen, denn nicht jedes lich hat eine passive Bedeutung. Freundlich zum Beispiel nicht."],"ex":[["Das Buch ist überall erhältlich.","The book is available everywhere."],["Das ist verständlich.","That's understandable."]]},
    {"title":"Sein plus zu plus Infinitiv","say":["Die dritte Form: sein plus zu plus Infinitiv. Sie kann zwei Bedeutungen haben: kann oder muss. Der Kontext zeigt, welche.","Kann: Das ist nicht zu glauben. Das kann man nicht glauben. Der Fleck ist nicht zu übersehen.","Muss: Der Ausweis ist immer mitzuführen. Er muss mitgeführt werden. Die Mängel sind schriftlich festzuhalten.","Die Bedeutung muss hört man besonders in Regeln, Formularen und offiziellen Texten."],"ex":[["Das ist nicht zu glauben.","That's unbelievable."],["Der Ausweis ist immer mitzuführen.","ID must be carried at all times."],["Die Mängel sind schriftlich festzuhalten.","The defects must be recorded in writing."]]},
    {"title":"Man als einfache Alternative","say":["Die einfachste Alternative zum Passiv ist man. Man repariert das Fenster. Man muss die Liste schicken.","Man klingt neutral und alltäglich. Die Formen mit lassen, bar und zu klingen kürzer, eleganter und etwas formeller."],"ex":[["Man muss die Liste an die Hausverwaltung schicken.","The list must be sent to the management."]]}
  ],
  outro:[
    "Sehr gut! Drei Ersatzformen für das Passiv: sich lassen plus Infinitiv für kann, Adjektive auf bar für kann, und sein plus zu für kann oder muss. Dazu die einfache Form mit man.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"'Das lässt sich ändern' bedeutet…","o":["Das muss geändert werden.","Das kann geändert werden.","Das wurde geändert."],"a":1,"why":"sich lassen = kann … werden."},
    {"q":"'Der Antrag ist bis Freitag abzugeben' bedeutet…","o":["Er kann abgegeben werden.","Er muss abgegeben werden.","Er wurde abgegeben."],"a":1,"why":"Anweisung: muss."},
    {"q":"Was ist das Problem im Bad?","o":["Ein Fleck an der Decke, vielleicht Schimmel","Ein kaputtes Fenster","Die Heizung"],"a":0,"why":"Der Fleck an der Decke … Ist das Schimmel?"},
    {"q":"Wann sollen die Reparaturen erledigt sein?","o":["Morgen","Innerhalb von zwei Wochen","In zwei Monaten"],"a":1,"why":"Innerhalb von zwei Wochen ist alles erledigt."},
    {"q":"Was bedeutet 'unbezahlbar'?","o":["kostenlos","kann nicht bezahlt werden","schon bezahlt"],"a":1,"why":"un + bezahl + bar."},
    {"say":"Sagen Sie mit sich lassen: Das Fenster kann nicht geöffnet werden.","de":"Das Fenster lässt sich nicht öffnen."}
  ],
  notes:[
    ["Das Fenster im Schlafzimmer lässt sich nicht richtig schließen.","Es kann nicht richtig geschlossen werden."],
    ["Das ist aber leicht reparierbar.","Reparierbar: Es kann repariert werden."],
    ["Der Fleck an der Decke ist nicht zu übersehen.","Sein plus zu, mit der Bedeutung kann: Man kann ihn nicht übersehen."],
    ["Aber die Mängel sind schriftlich festzuhalten.","Sein plus zu, mit der Bedeutung muss."],
    ["Wann ist mit den Reparaturen zu rechnen?","Wann kann man mit den Reparaturen rechnen?"]
  ]
},
{
  id:"g-b2-indem",
  n:4,
  level:"B2",
  kind:"grammar",
  title:"Indem, dadurch dass, ohne dass, statt dass",
  en:"Means and manner: indem, dadurch dass, ohne dass, (an)statt dass",
  topic:"Grammar · Connectors",
  intro:[
    "Willkommen! Heute geht es um die Frage: Wie? Auf welche Weise? Wie kann man Energie sparen? Indem man die Heizung herunterdreht.",
    "Sie lernen indem und dadurch dass für das Mittel, und ohne dass und statt dass, die großen Geschwister von ohne zu und statt zu.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["indem","Das Mittel oder die Methode. Die Frage dazu ist: wie?","Man spart Energie, indem man weniger heizt."],
    ["dadurch, dass","Auch das Mittel, aber mit stärkerer Betonung.","Dadurch, dass er viel übt, wird er besser."],
    ["ohne dass","Etwas passiert nicht, bei verschiedenen Personen.","Er ging, ohne dass jemand es merkte."],
    ["(an)statt dass","Eine Alternative, bei verschiedenen Personen.","Statt dass er hilft, schaut er fern."],
    ["der Verbrauch","Wie viel man von etwas benutzt.","Der Verbrauch ist gesunken."],
    ["reduzieren","Weniger machen, verringern.","Wir wollen die Kosten reduzieren."]
  ],
  scene:"Jetzt hören Sie ein Radiointerview mit der Energieberaterin Dr. Stein. Achten Sie auf indem, dadurch dass, ohne dass und statt dass.",
  speakers:{"A":"Moderator","B":"Dr. Stein"},
  dialogue:[
    ["A","Frau Dr. Stein, wie können Haushalte im Winter Energie sparen?"],
    ["B","Am einfachsten, indem man die Raumtemperatur um ein Grad senkt. Das spart etwa sechs Prozent Heizkosten."],
    ["A","Das klingt nach wenig."],
    ["B","Aber es summiert sich. Und man kann viel erreichen, indem man richtig lüftet: lieber fünf Minuten weit öffnen, statt das Fenster stundenlang zu kippen."],
    ["A","Viele Mieter sagen: Wir sparen, aber die Rechnung wird trotzdem höher."],
    ["B","Das liegt oft daran, dass die Preise gestiegen sind, ohne dass die Mieter etwas dagegen tun können. Dadurch, dass die Preise so stark schwanken, sehen viele ihre Erfolge gar nicht."],
    ["A","Was ist mit den Vermietern?"],
    ["B","Statt dass die Mieter allein sparen müssen, sollten Vermieter in Dämmung investieren. Dadurch, dass ein Haus gut gedämmt ist, sinkt der Verbrauch oft um ein Drittel."],
    ["A","Und Ihr wichtigster Tipp?"],
    ["B","Den eigenen Verbrauch kennen. Indem man regelmäßig den Zähler abliest, merkt man schnell, was wirkt."]
  ],
  points:[
    {"title":"Die Frage nach dem Mittel","say":["Wie kann man Energie sparen? Auf welche Weise? Mit welchem Mittel? Auf diese Fragen antwortet man mit indem: Indem man die Heizung herunterdreht.","Indem beschreibt also die Methode oder das Mittel, mit dem man ein Ziel erreicht.","Das ist anders als um zu oder damit. Um zu beschreibt das Ziel. Indem beschreibt den Weg zum Ziel."],"ex":[["Wie spart man Energie? Indem man weniger heizt.","How do you save energy? By heating less."]]},
    {"title":"Indem: die Form","say":["Indem leitet einen Nebensatz ein. Das Verb steht am Ende. Man lernt eine Sprache, indem man sie spricht.","Das Subjekt im indem-Satz ist meistens das gleiche wie im Hauptsatz. Er hat abgenommen, indem er mehr läuft: Er nimmt ab, er läuft.","Der indem-Satz kann auch am Anfang stehen: Indem man regelmäßig den Zähler abliest, merkt man schnell, was wirkt."],"ex":[["Man lernt eine Sprache, indem man sie spricht.","You learn a language by speaking it."],["Er hat abgenommen, indem er mehr läuft.","He lost weight by running more."]]},
    {"title":"Dadurch, dass: mit Betonung","say":["Dadurch, dass bedeutet fast das Gleiche wie indem. Aber es betont das Mittel oder den Grund stärker.","Dadurch steht im Hauptsatz, dass leitet den Nebensatz ein. Der Verbrauch sinkt dadurch, dass das Haus gedämmt ist. Oder am Anfang: Dadurch, dass er viel übt, wird er besser.","Dadurch, dass kann auch einen Grund nennen, nicht nur ein Mittel. Dann ist es fast wie weil, aber genauer: Dadurch, dass die Preise schwanken, sieht man die Erfolge nicht."],"ex":[["Dadurch, dass er viel übt, wird er besser.","Because he practises a lot, he's getting better."],["Der Verbrauch sinkt dadurch, dass das Haus gedämmt ist.","Consumption drops because the house is insulated."]]},
    {"title":"Ohne dass: bei verschiedenen Personen","say":["Sie kennen ohne zu: Sie hat es gemacht, ohne zu fragen. Das funktioniert nur, wenn das Subjekt gleich ist.","Wenn die Subjekte verschieden sind, braucht man ohne dass, mit eigenem Subjekt und dem Verb am Ende. Die Preise stiegen, ohne dass wir etwas tun konnten. Die Preise stiegen, aber wir konnten nichts tun.","Ohne dass kann man auch bei gleichem Subjekt benutzen, aber ohne zu ist dann kürzer."],"ex":[["Die Preise stiegen, ohne dass wir etwas tun konnten.","Prices rose without us being able to do anything."],["Sie hat es gemacht, ohne zu fragen.","She did it without asking."]]},
    {"title":"Statt dass: bei verschiedenen Personen","say":["Genauso funktioniert statt dass, oder anstatt dass. Statt zu bei gleichem Subjekt: Statt zu arbeiten, schläft er. Statt dass bei verschiedenen Subjekten: Statt dass er hilft, schaut sie fern.","Statt dass die Mieter allein sparen, sollten die Vermieter investieren. Zwei verschiedene Gruppen, also statt dass."],"ex":[["Statt dass er hilft, schaut er fern.","Instead of helping, he watches TV."],["Statt dass die Mieter sparen, sollten die Vermieter investieren.","Instead of tenants saving, landlords should invest."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Man spart Energie, durch man weniger heizt. Durch ist eine Präposition, kein Satzanfang. Richtig: indem man weniger heizt. Oder: durch weniger Heizen.","Und verwechseln Sie nicht indem und in dem. In dem, getrennt, ist eine Präposition mit Artikel: in dem Haus. Indem, zusammen, ist die Konjunktion."],"ex":[["Man spart Energie, indem man weniger heizt.","You save energy by heating less."]]}
  ],
  outro:[
    "Sehr gut! Indem und dadurch, dass beschreiben das Mittel: wie erreicht man etwas? Ohne dass und statt dass benutzt man bei verschiedenen Subjekten, ohne zu und statt zu bei gleichem Subjekt.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Man lernt Deutsch, ___ man viel spricht.","o":["indem","ohne dass","damit"],"a":0,"why":"Mittel: indem."},
    {"q":"Ergänzen Sie: Er ging, ___ jemand es merkte.","o":["ohne zu","ohne dass","indem"],"a":1,"why":"Verschiedene Subjekte: ohne dass."},
    {"q":"Wie viel spart man, wenn man die Temperatur um ein Grad senkt?","o":["Etwa sechs Prozent","Ein Drittel","Zehn Prozent"],"a":0,"why":"Das spart etwa sechs Prozent Heizkosten."},
    {"q":"Was sollten Vermieter laut Dr. Stein tun?","o":["Die Miete senken","In Dämmung investieren","Neue Fenster verbieten"],"a":1,"why":"Vermieter sollten in Dämmung investieren."},
    {"q":"Welcher Satz ist richtig?","o":["Sie ging, ohne dass zu fragen.","Sie ging, ohne zu fragen.","Sie ging, ohne fragen."],"a":1,"why":"Gleiches Subjekt: ohne zu."},
    {"say":"Verbinden Sie mit indem: Man spart Energie. Man heizt weniger.","de":"Man spart Energie, indem man weniger heizt."}
  ],
  notes:[
    ["Am einfachsten, indem man die Raumtemperatur um ein Grad senkt.","Indem: das Mittel. Wie spart man? So."],
    ["statt das Fenster stundenlang zu kippen.","Statt zu bei gleichem Subjekt."],
    ["ohne dass die Mieter etwas dagegen tun können.","Ohne dass: Die Preise steigen, die Mieter können nichts tun. Verschiedene Subjekte."],
    ["Dadurch, dass die Preise so stark schwanken, sehen viele ihre Erfolge gar nicht.","Dadurch, dass: hier ein Grund, mit Betonung."],
    ["Statt dass die Mieter allein sparen müssen, sollten Vermieter in Dämmung investieren.","Statt dass bei verschiedenen Subjekten."]
  ]
},
{
  id:"g-b2-konditional",
  n:5,
  level:"B2",
  kind:"grammar",
  title:"Falls, sofern, es sei denn: Bedingungen",
  en:"Conditions: falls, sofern, vorausgesetzt, es sei denn, and conditions without wenn",
  topic:"Grammar · Connectors",
  intro:[
    "Willkommen! Bedingungen kennen Sie mit wenn. Heute lernen Sie die Alternativen, die Ihre Sprache präziser machen: falls, sofern, vorausgesetzt, dass, und es sei denn.",
    "Außerdem hören Sie eine Konstruktion, die in Verträgen, Anleitungen und auch in Gesprächen vorkommt: die Bedingung ohne wenn, mit dem Verb am Anfang. Sollten Sie Fragen haben, melden Sie sich.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["falls","Für den Fall, dass. Vielleicht passiert es.","Falls es regnet, bleiben wir drin."],
    ["sofern","Unter der Bedingung, dass.","Sofern Sie einverstanden sind, beginnen wir."],
    ["vorausgesetzt, dass","Nur unter dieser Bedingung.","Ich komme mit, vorausgesetzt, dass du fährst."],
    ["es sei denn","Außer wenn. Danach kommt ein normaler Hauptsatz.","Wir gehen spazieren, es sei denn, es regnet."],
    ["im Falle plus Genitiv","Eine Präposition mit Genitiv: für den Fall von.","Im Falle eines Brandes nicht den Aufzug benutzen."],
    ["Sollten Sie …","Eine höfliche Bedingung ohne wenn: falls Sie.","Sollten Sie Fragen haben, rufen Sie an."]
  ],
  scene:"Jetzt hören Sie ein Telefonat zwischen einem Kunden, Herrn Weiß, und einer Mitarbeiterin einer Autovermietung, Frau Kühn. Achten Sie auf die Bedingungen.",
  speakers:{"A":"Herr Weiß","B":"Frau Kühn"},
  dialogue:[
    ["A","Guten Tag, ich möchte für nächste Woche ein Auto mieten. Kann ich es auch in einer anderen Stadt zurückgeben?"],
    ["B","Ja, sofern es dort eine Filiale von uns gibt. Dafür fällt allerdings eine Gebühr von fünfzig Euro an."],
    ["A","Und falls ich das Auto einen Tag später zurückgebe?"],
    ["B","Dann berechnen wir einen zusätzlichen Tag, es sei denn, Sie melden sich vorher bei uns. Dann finden wir eine Lösung."],
    ["A","Ist eine Versicherung inklusive?"],
    ["B","Ja, eine Vollkaskoversicherung mit fünfhundert Euro Selbstbeteiligung. Im Falle eines Unfalls zahlen Sie also maximal fünfhundert Euro."],
    ["A","Kann meine Frau auch fahren?"],
    ["B","Natürlich, vorausgesetzt, dass sie ihren Führerschein seit mindestens einem Jahr hat."],
    ["A","Gut. Und wenn ich doch nicht fahren kann?"],
    ["B","Sollten Sie verhindert sein, können Sie bis vierundzwanzig Stunden vorher kostenlos stornieren. Hätten Sie sonst noch Fragen?"]
  ],
  points:[
    {"title":"Mehr als wenn","say":["Die normale Bedingung kennen Sie mit wenn: Wenn du Zeit hast, ruf mich an.","Auf B2-Niveau gibt es genauere Alternativen. Falls betont, dass etwas vielleicht passiert. Sofern und vorausgesetzt, dass nennen eine Bedingung, die erfüllt sein muss. Und es sei denn nennt eine Ausnahme.","Diese Wörter hören Sie besonders oft in Verträgen, Regeln, im Kundenservice und in Diskussionen."],"ex":[["Wenn du Zeit hast, ruf mich an.","If you have time, call me."]]},
    {"title":"Falls: vielleicht passiert es","say":["Falls bedeutet: für den Fall, dass. Es betont, dass etwas nicht sicher ist. Falls du Zeit hast, ruf mich an. Vielleicht hast du Zeit, vielleicht nicht.","Falls leitet einen Nebensatz ein, das Verb steht am Ende.","Falls kann man oft statt wenn benutzen, aber nicht für Zeit. Wenn ich nach Hause komme, koche ich. Hier geht falls nicht, denn ich komme sicher nach Hause."],"ex":[["Falls du Zeit hast, ruf mich an.","In case you have time, call me."],["Und falls ich das Auto einen Tag später zurückgebe?","And if I return the car a day later?"]]},
    {"title":"Sofern und vorausgesetzt, dass","say":["Sofern bedeutet: unter der Bedingung, dass. Es ist etwas formeller. Sofern es eine Filiale gibt, ist das möglich.","Vorausgesetzt, dass ist noch stärker: nur unter dieser Bedingung. Ich komme, vorausgesetzt, dass du fährst. Wenn du nicht fährst, komme ich nicht.","Beide leiten einen Nebensatz mit dem Verb am Ende ein."],"ex":[["Sofern es eine Filiale gibt, ist das möglich.","Provided there's a branch, that's possible."],["Ich komme, vorausgesetzt, dass du fährst.","I'll come, provided that you drive."]]},
    {"title":"Es sei denn: die Ausnahme","say":["Es sei denn bedeutet: außer wenn. Es nennt eine Ausnahme von einer Regel. Ich komme, es sei denn, ich muss arbeiten. Das heißt: Ich komme. Nur wenn ich arbeiten muss, komme ich nicht.","Achtung bei der Wortstellung: Nach es sei denn folgt ein normaler Hauptsatz, mit dem Verb auf Position zwei. Es sei denn, ich muss arbeiten. Nicht: es sei denn, ich arbeiten muss.","Es sei denn steht immer nach dem Hauptsatz, nie am Anfang."],"ex":[["Ich komme, es sei denn, ich muss arbeiten.","I'll come, unless I have to work."],["Wir berechnen einen Tag, es sei denn, Sie melden sich.","We'll charge a day, unless you get in touch."]]},
    {"title":"Bedingung ohne wenn","say":["Man kann eine Bedingung auch ganz ohne Konjunktion ausdrücken. Dann steht das Verb am Anfang, wie bei einer Ja-Nein-Frage. Regnet es morgen, bleiben wir zu Hause. Das bedeutet: Wenn es morgen regnet.","Besonders häufig ist diese Form mit sollte, in Briefen und im Service: Sollten Sie Fragen haben, melden Sie sich. Das bedeutet: Falls Sie Fragen haben. Das klingt sehr höflich und professionell."],"ex":[["Sollten Sie Fragen haben, melden Sie sich.","Should you have any questions, get in touch."],["Regnet es morgen, bleiben wir zu Hause.","If it rains tomorrow, we'll stay at home."]]},
    {"title":"Im Falle und bei","say":["Mit Nomen statt Sätzen gibt es Präpositionen. Im Falle plus Genitiv: Im Falle eines Unfalls zahlen Sie maximal fünfhundert Euro. Im Falle eines Brandes Ruhe bewahren.","Und kürzer, mit bei plus Dativ: Bei Regen fällt das Fest aus. Bei Fragen rufen Sie an.","Diese Formen sind typisch für Schilder, Anleitungen und Verträge."],"ex":[["Im Falle eines Unfalls zahlen Sie maximal fünfhundert Euro.","In the event of an accident, you pay at most five hundred euros."],["Bei Regen fällt das Fest aus.","If it rains, the party is cancelled."]]}
  ],
  outro:[
    "Sehr gut! Falls, sofern und vorausgesetzt, dass für Bedingungen, mit dem Verb am Ende. Es sei denn für Ausnahmen, mit normaler Wortstellung. Die Bedingung ohne wenn: Sollten Sie Fragen haben. Und mit Nomen: im Falle oder bei.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"'es sei denn' bedeutet…","o":["weil","außer wenn","obwohl"],"a":1,"why":"es sei denn = außer wenn."},
    {"q":"Welche Form ist richtig?","o":["Sollten Sie Fragen haben, rufen Sie an.","Sollten Sie Fragen, haben Sie an.","Wenn sollten Sie Fragen haben, rufen Sie an."],"a":0,"why":"Bedingung ohne wenn: Verb auf Position 1."},
    {"q":"Was kostet die Rückgabe in einer anderen Stadt?","o":["Nichts","Fünfzig Euro","Fünfhundert Euro"],"a":1,"why":"Eine Gebühr von fünfzig Euro."},
    {"q":"Unter welcher Bedingung darf die Frau fahren?","o":["Sie muss über 25 sein","Sie muss den Führerschein seit einem Jahr haben","Sie muss extra zahlen"],"a":1,"why":"Vorausgesetzt, dass sie ihren Führerschein seit mindestens einem Jahr hat."},
    {"q":"Bis wann kann man kostenlos stornieren?","o":["Bis 24 Stunden vorher","Bis eine Woche vorher","Gar nicht"],"a":0,"why":"Bis vierundzwanzig Stunden vorher kostenlos stornieren."},
    {"say":"Sagen Sie ohne wenn: Wenn Sie Fragen haben, rufen Sie an. Beginnen Sie mit sollten.","de":"Sollten Sie Fragen haben, rufen Sie an."}
  ],
  notes:[
    ["Ja, sofern es dort eine Filiale von uns gibt.","Sofern: Das ist die Bedingung."],
    ["Und falls ich das Auto einen Tag später zurückgebe?","Falls: Vielleicht passiert es."],
    ["es sei denn, Sie melden sich vorher bei uns.","Es sei denn: die Ausnahme. Danach normale Wortstellung."],
    ["Im Falle eines Unfalls zahlen Sie also maximal fünfhundert Euro.","Im Falle plus Genitiv."],
    ["vorausgesetzt, dass sie ihren Führerschein seit mindestens einem Jahr hat.","Nur unter dieser Bedingung."],
    ["Sollten Sie verhindert sein, können Sie bis vierundzwanzig Stunden vorher kostenlos stornieren.","Eine Bedingung ohne wenn, mit sollten am Anfang."]
  ]
},
{
  id:"g-b2-futur2",
  n:7,
  level:"B2",
  kind:"grammar",
  title:"Er wird es vergessen haben: Futur II und Vermutungen",
  en:"Futur II: completed future and guesses about the past",
  topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Heute geht es um das Futur zwei: werden, Partizip zwei und haben oder sein. Bis Freitag werde ich den Bericht geschrieben haben.",
    "Ehrlich gesagt benutzen Muttersprachler es selten für die Zukunft. Viel häufiger dient es als Vermutung über die Vergangenheit: Er wird den Termin vergessen haben. Er hat den Termin wahrscheinlich vergessen.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["werden … gemacht haben","Futur zwei mit haben.","Bis morgen werde ich es geschafft haben."],
    ["werden … gegangen sein","Futur zwei mit sein.","Sie wird schon nach Hause gegangen sein."],
    ["wohl, wahrscheinlich, sicher","Wörter, die eine Vermutung zeigen.","Er wird wohl verschlafen haben."],
    ["bis dahin","Bis zu diesem Zeitpunkt.","Bis dahin werden wir umgezogen sein."],
    ["die Vermutung","Eine Annahme. Man ist nicht ganz sicher.","Das ist nur eine Vermutung."]
  ],
  scene:"Jetzt hören Sie ein Gespräch in einem Büro. Die Kollegen Herr Roth und Frau Lindner warten auf einen Kollegen, der nicht kommt. Achten Sie auf werden plus Partizip plus haben oder sein.",
  speakers:{"A":"Frau Lindner","B":"Herr Roth"},
  dialogue:[
    ["A","Wo bleibt denn Herr Graf? Das Meeting hat vor zwanzig Minuten angefangen."],
    ["B","Er wird den Termin vergessen haben. Das passiert ihm öfter."],
    ["A","Oder er wird im Stau gestanden haben. Auf der A3 war heute Morgen ein Unfall."],
    ["B","Möglich. Oder er wird verschlafen haben. Gestern war ja die Weihnachtsfeier."],
    ["A","Stimmt. Ich habe ihm vorhin eine Nachricht geschickt. Er wird sie aber noch nicht gelesen haben."],
    ["B","Na ja. Wir müssen trotzdem weitermachen. Bis Ende des Monats werden wir das Projekt abgeschlossen haben müssen."],
    ["A","Ich bin optimistisch. Bis Freitag werde ich die Präsentation fertig gemacht haben."],
    ["B","Und ich werde bis dahin die Zahlen geprüft haben. Ah, mein Handy. Das wird er sein."],
    ["A","Und? Was sagt er?"],
    ["B","Sein Zug ist ausgefallen. Wir lagen also alle falsch!"]
  ],
  points:[
    {"title":"Was ist das Futur zwei?","say":["Das Futur zwei besteht aus drei Teilen: werden, dem Partizip zwei und haben oder sein. Ich werde es geschafft haben. Er wird angekommen sein.","Werden steht auf Position zwei. Am Ende stehen das Partizip und haben oder sein.","Die Wahl zwischen haben und sein ist wie im Perfekt: Bewegung und Veränderung mit sein, alles andere mit haben."],"ex":[["Ich werde es geschafft haben.","I will have managed it."],["Er wird angekommen sein.","He will have arrived."]]},
    {"title":"Erste Bedeutung: abgeschlossene Zukunft","say":["Das Futur zwei kann sagen, dass etwas zu einem Zeitpunkt in der Zukunft schon fertig ist. Bis Freitag werde ich alles erledigt haben. Am Freitag ist die Arbeit fertig.","Ehrlich gesagt benutzen Muttersprachler diese Bedeutung selten. Viel häufiger sagt man einfach: Bis Freitag habe ich alles erledigt. Das Perfekt mit einer Zeitangabe reicht.","Sie hören das Futur zwei für die Zukunft vor allem in formellen Texten oder wenn man es sehr betonen will."],"ex":[["Bis Freitag werde ich alles erledigt haben.","By Friday I will have done everything."],["Bis Freitag habe ich alles erledigt.","By Friday I'll have done everything."]]},
    {"title":"Zweite Bedeutung: Vermutung über die Vergangenheit","say":["Viel häufiger ist die zweite Bedeutung: eine Vermutung über etwas, das schon passiert ist.","Wo ist Herr Graf? Er wird den Termin vergessen haben. Das bedeutet: Ich vermute, dass er den Termin vergessen hat. Sicher bin ich nicht.","Oft stehen Wörter wie wohl, wahrscheinlich, sicher oder schon dabei: Er wird wohl verschlafen haben. Sie wird schon gegangen sein."],"ex":[["Er wird wohl verschlafen haben.","He'll probably have overslept."],["Sie wird schon gegangen sein.","She'll have left already."]]},
    {"title":"Vergleich: Futur eins für jetzt","say":["Zur Erinnerung: Das Futur eins, werden plus Infinitiv, drückt eine Vermutung über die Gegenwart aus. Er wird im Stau stehen. Jetzt, in diesem Moment.","Das Futur zwei drückt eine Vermutung über die Vergangenheit aus. Er wird im Stau gestanden haben. Vorhin, und deshalb ist er jetzt nicht hier.","Hören Sie auf das Ende: Infinitiv bedeutet jetzt, Partizip plus haben oder sein bedeutet vorher."],"ex":[["Er wird im Stau stehen.","He'll be stuck in traffic."],["Er wird im Stau gestanden haben.","He'll have been stuck in traffic."]]},
    {"title":"Andere Wege, eine Vermutung auszudrücken","say":["Das Futur zwei ist nur eine Möglichkeit. Ganz normal sind auch Adverbien mit dem Perfekt: Er hat den Termin wahrscheinlich vergessen. Vielleicht hat er verschlafen.","Oder Modalverben, die Sie später genauer lernen: Er muss den Termin vergessen haben. Er könnte verschlafen haben.","Das Futur zwei klingt dabei ruhig und ziemlich sicher."],"ex":[["Er hat den Termin wahrscheinlich vergessen.","He probably forgot the appointment."],["Er muss den Termin vergessen haben.","He must have forgotten the appointment."]]}
  ],
  outro:[
    "Sehr gut! Futur zwei: werden plus Partizip plus haben oder sein. Selten für eine abgeschlossene Zukunft, häufig für Vermutungen über die Vergangenheit. Und das Futur eins für Vermutungen über jetzt.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"'Er wird verschlafen haben' bedeutet…","o":["Er wird morgen verschlafen.","Er hat wahrscheinlich verschlafen.","Er schläft jetzt."],"a":1,"why":"Futur II = Vermutung über die Vergangenheit."},
    {"q":"Ergänzen Sie: Sie wird schon nach Hause gegangen ___.","o":["haben","sein","werden"],"a":1,"why":"gehen → sein."},
    {"q":"Warum kam Herr Graf wirklich zu spät?","o":["Er hat verschlafen","Er stand im Stau","Sein Zug ist ausgefallen"],"a":2,"why":"Sein Zug ist ausgefallen."},
    {"q":"Was wird Frau Lindner bis Freitag gemacht haben?","o":["Die Zahlen geprüft","Die Präsentation fertig gemacht","Das Projekt abgeschlossen"],"a":1,"why":"Bis Freitag werde ich die Präsentation fertig gemacht haben."},
    {"q":"Vermutung über JETZT:","o":["Er wird krank sein.","Er wird krank gewesen sein."],"a":0,"why":"Futur I = Vermutung über jetzt."},
    {"say":"Formulieren Sie mit Futur II: Er hat den Termin wahrscheinlich vergessen.","de":"Er wird den Termin vergessen haben.","accept":["Er wird den Termin wohl vergessen haben."]}
  ],
  notes:[
    ["Er wird den Termin vergessen haben.","Eine Vermutung über die Vergangenheit."],
    ["Oder er wird im Stau gestanden haben.","Futur zwei: vorher, darum ist er jetzt nicht hier."],
    ["Er wird sie aber noch nicht gelesen haben.","Eine Vermutung: Wahrscheinlich hat er die Nachricht noch nicht gelesen."],
    ["Bis Freitag werde ich die Präsentation fertig gemacht haben.","Abgeschlossene Zukunft: Am Freitag ist es fertig."],
    ["Das wird er sein.","Futur eins: eine Vermutung über jetzt."]
  ]
},
{
  id:"g-b2-infinitiv-perfekt",
  n:8,
  level:"B2",
  kind:"grammar",
  title:"Froh, es geschafft zu haben: Infinitiv Perfekt und Passiv",
  en:"Perfect and passive infinitives",
  topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Heute geht es um besondere Infinitive. Sie kennen den normalen Infinitiv: machen. Es gibt aber auch den Infinitiv Perfekt: gemacht haben, gegangen sein. Und den Infinitiv Passiv: gemacht werden.",
    "Man braucht sie nach Modalverben und in Infinitivsätzen mit zu: Ich bin froh, die Prüfung bestanden zu haben. Das Projekt muss bis Montag abgeschlossen werden.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["gemacht haben, gegangen sein","Der Infinitiv Perfekt: eine Handlung vorher.","Ich freue mich, dich kennengelernt zu haben."],
    ["gemacht werden","Der Infinitiv Passiv.","Das muss sofort erledigt werden."],
    ["froh sein","Glücklich und erleichtert.","Ich bin froh, das geschafft zu haben."],
    ["bedauern","Etwas schade finden.","Er bedauert, nicht gekommen zu sein."],
    ["behaupten","Sagen, dass etwas so ist, ohne Beweis.","Sie behauptet, ihn nie gesehen zu haben."],
    ["sich erinnern","Etwas im Gedächtnis haben.","Ich erinnere mich, das gelesen zu haben."]
  ],
  scene:"Jetzt hören Sie ein Gespräch nach einer Prüfung. Zwei Studierende, Hannah und Yusuf, unterhalten sich. Achten Sie auf zu haben, zu sein und werden.",
  speakers:{"A":"Hannah","B":"Yusuf"},
  dialogue:[
    ["A","Yusuf! Und, wie lief es?"],
    ["B","Ich bin einfach froh, die Prüfung hinter mir zu haben. Ich glaube, ich habe bestanden."],
    ["A","Ich bin mir nicht sicher. Ich bedaure, nicht früher angefangen zu haben."],
    ["B","Ach, du hast doch die ganze Nacht gelernt."],
    ["A","Eben. Ich erinnere mich nicht, so wenig geschlafen zu haben. Aber jetzt muss die Hausarbeit noch geschrieben werden."],
    ["B","Bis wann muss die abgegeben werden?"],
    ["A","Bis Ende März. Und sie muss von zwei Professoren bewertet werden."],
    ["B","Übrigens, Lena behauptet, die Prüfungsfragen vorher gesehen zu haben."],
    ["A","Was? Das kann nicht stimmen. Die Fragen dürfen nicht vorher veröffentlicht werden."],
    ["B","Sie wird nur angeben wollen. Komm, lass uns feiern, die Prüfung überlebt zu haben!"]
  ],
  points:[
    {"title":"Vier Infinitive","say":["Sie kennen den normalen Infinitiv: machen. Es gibt aber noch drei andere Formen.","Den Infinitiv Perfekt: gemacht haben, gegangen sein. Den Infinitiv Passiv: gemacht werden. Und, selten, den Infinitiv Perfekt Passiv: gemacht worden sein.","Diese Formen braucht man nach Modalverben und in Infinitivsätzen mit zu."],"ex":[["machen, gemacht haben, gemacht werden","do, have done, be done"]]},
    {"title":"Infinitiv Perfekt mit zu","say":["Den Infinitiv Perfekt benutzt man, wenn die Handlung im Infinitivsatz vorher passiert ist.","Ich bin froh, die Prüfung bestanden zu haben. Zuerst habe ich bestanden, jetzt bin ich froh. Er bedauert, nicht gekommen zu sein. Zuerst ist er nicht gekommen, jetzt bedauert er es.","Die Form: Partizip zwei plus zu haben oder zu sein, ganz am Ende."],"ex":[["Ich bin froh, dich getroffen zu haben.","I'm glad to have met you."],["Er bedauert, nicht gekommen zu sein.","He regrets not having come."]]},
    {"title":"Typische Verben und Ausdrücke","say":["Der Infinitiv Perfekt kommt oft nach Verben des Fühlens und Sagens: froh sein, stolz sein, bedauern, sich erinnern, behaupten, zugeben.","Ich erinnere mich nicht, so wenig geschlafen zu haben. Sie behauptet, ihn nie gesehen zu haben. Er gibt zu, einen Fehler gemacht zu haben.","Behaupten mit Infinitiv Perfekt hört man oft in Nachrichten: Der Mann behauptet, nichts gewusst zu haben."],"ex":[["Sie behauptet, ihn nie gesehen zu haben.","She claims never to have seen him."],["Er gibt zu, einen Fehler gemacht zu haben.","He admits to having made a mistake."]]},
    {"title":"Infinitiv Passiv nach Modalverben","say":["Nach Modalverben steht der Infinitiv Passiv: Partizip zwei plus werden. Das muss sofort erledigt werden. Die Arbeit kann online abgegeben werden. Hier darf nicht geraucht werden.","Das haben Sie schon beim Passiv mit Modalverben gelernt. Hier sehen Sie: Partizip plus werden ist einfach ein besonderer Infinitiv."],"ex":[["Das muss sofort erledigt werden.","That has to be done immediately."],["Hier darf nicht geraucht werden.","Smoking is not allowed here."]]},
    {"title":"Infinitiv Passiv mit zu","say":["Auch mit zu gibt es den Infinitiv Passiv: Partizip plus zu werden. Ich hoffe, eingeladen zu werden. Das heißt: Ich hoffe, dass mich jemand einlädt.","Niemand mag es, unterbrochen zu werden. Er hat Angst, entlassen zu werden.","Diese Form ist sehr praktisch, weil man keinen dass-Satz mit man braucht."],"ex":[["Ich hoffe, eingeladen zu werden.","I hope to be invited."],["Niemand mag es, unterbrochen zu werden.","Nobody likes being interrupted."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Ich bin froh, die Prüfung zu bestehen, wenn man die Vergangenheit meint. Für eine abgeschlossene Handlung braucht man: bestanden zu haben.","Ein zweiter Fehler: zu haben oder zu sein verwechseln. Wie im Perfekt: gekommen zu sein, aber gemacht zu haben."],"ex":[["Ich bin froh, die Prüfung bestanden zu haben.","I'm glad to have passed the exam."]]}
  ],
  outro:[
    "Sehr gut! Infinitiv Perfekt: Partizip plus zu haben oder zu sein, für eine Handlung vorher. Infinitiv Passiv: Partizip plus werden, nach Modalverben, oder plus zu werden in Infinitivsätzen.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Ich bin froh, die Prüfung bestanden ___.","o":["zu haben","zu sein","haben"],"a":0,"why":"Vorher: Infinitiv Perfekt."},
    {"q":"Ergänzen Sie: Er bedauert, nicht gekommen ___.","o":["zu haben","zu sein","zu werden"],"a":1,"why":"kommen → sein."},
    {"q":"Ergänzen Sie: Die Arbeit muss bis März abgegeben ___.","o":["sein","werden","haben"],"a":1,"why":"Modalverb + Infinitiv Passiv."},
    {"q":"Was behauptet Lena?","o":["Die Fragen vorher gesehen zu haben","Die Prüfung nicht bestanden zu haben","Die ganze Nacht gelernt zu haben"],"a":0,"why":"Lena behauptet, die Prüfungsfragen vorher gesehen zu haben."},
    {"q":"Was bedauert Hannah?","o":["Nicht früher angefangen zu haben","Zu viel geschlafen zu haben","Nicht zur Party gegangen zu sein"],"a":0,"why":"Ich bedaure, nicht früher angefangen zu haben."},
    {"say":"Sagen Sie mit zu: Ich bin froh, dass ich die Prüfung bestanden habe.","de":"Ich bin froh, die Prüfung bestanden zu haben."}
  ],
  notes:[
    ["Ich bin einfach froh, die Prüfung hinter mir zu haben.","Froh sein mit Infinitiv."],
    ["Ich bedaure, nicht früher angefangen zu haben.","Infinitiv Perfekt: Zuerst nicht angefangen, jetzt bedauert sie es."],
    ["Aber jetzt muss die Hausarbeit noch geschrieben werden.","Infinitiv Passiv nach müssen."],
    ["Lena behauptet, die Prüfungsfragen vorher gesehen zu haben.","Behaupten mit Infinitiv Perfekt."],
    ["lass uns feiern, die Prüfung überlebt zu haben!","Infinitiv Perfekt: Die Prüfung ist vorbei."]
  ]
},
{
  id:"g-b2-relativ-wer-was",
  n:9,
  level:"B2",
  kind:"grammar",
  title:"Wer rastet, der rostet: Relativsätze mit wer, was und wo",
  en:"Relative clauses with wer, was, wo and wo(r)-",
  topic:"Grammar · Sentence structure",
  intro:[
    "Willkommen! Relativsätze mit der, die, das kennen Sie. Heute lernen Sie die Relativsätze mit wer, was, wo und wo plus Präposition, also worüber, womit, woran.",
    "Diese Formen braucht man, wenn es kein konkretes Nomen gibt, auf das man sich beziehen kann: Wer rastet, der rostet. Alles, was du sagst. Das Beste, was mir passiert ist.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["Wer …, (der) …","Wer bedeutet: jede Person, die.","Wer mitmachen will, muss sich anmelden."],
    ["alles, was","Alle Dinge, die.","Alles, was er sagt, stimmt."],
    ["das Beste, was","Nach einem Superlativ benutzt man was.","Das ist das Beste, was ich je gegessen habe."],
    ["…, was …","Was kann sich auf einen ganzen Satz beziehen.","Er kam pünktlich, was mich überraschte."],
    ["wo, wohin, woher","Relativwörter für Orte.","Die Stadt, wo ich geboren bin."],
    ["worüber, woran, womit","Wo plus Präposition, nach was oder einem Satz.","Das ist etwas, worüber ich mich freue."]
  ],
  scene:"Jetzt hören Sie eine Rede auf einer Abschiedsfeier. Die Kollegin Frau Petersen geht in Rente, ihr Chef Herr Albers hält eine kurze Rede. Achten Sie auf wer, was und wo.",
  speakers:{"A":"Herr Albers","B":"Frau Petersen"},
  dialogue:[
    ["A","Liebe Kolleginnen und Kollegen, wer Frau Petersen kennt, weiß: Ohne sie läuft hier nichts."],
    ["A","Sie hat vor dreißig Jahren in einer Abteilung angefangen, wo damals noch mit Schreibmaschinen gearbeitet wurde."],
    ["A","Alles, was ich über diese Firma weiß, habe ich von ihr gelernt. Und es gibt nichts, was sie nicht reparieren kann, vom Drucker bis zur schlechten Laune."],
    ["A","Sie hat nie Urlaub genommen, ohne vorher alles zu organisieren, was uns manchmal fast ein bisschen peinlich war."],
    ["A","Liebe Frau Petersen, das Schönste, was Sie uns hinterlassen, ist Ihr Humor. Wer mit Ihnen gearbeitet hat, wird Sie vermissen."],
    ["B","Vielen Dank. Ich bin gerührt. Das ist etwas, womit ich nicht gerechnet habe."],
    ["B","Es gibt vieles, woran ich mich gern erinnere. Vor allem an die Kaffeepausen, wo die besten Ideen entstanden sind."],
    ["B","Und wer jetzt glaubt, dass ich mich langweilen werde, der irrt sich. Ich fahre nämlich nach Portugal, wohin ich schon immer wollte."],
    ["A","Darauf trinken wir! Auf Frau Petersen!"]
  ],
  points:[
    {"title":"Relativsätze ohne Nomen","say":["Normale Relativsätze beziehen sich auf ein Nomen: der Mann, der dort steht. Aber manchmal gibt es kein konkretes Nomen. Dann braucht man wer oder was.","Wer bedeutet: jede Person, die. Was bedeutet: die Sache, die. Diese Relativsätze sind sehr typisch für Sprichwörter, Regeln und allgemeine Aussagen."],"ex":[["Wer rastet, der rostet.","Use it or lose it."]]},
    {"title":"Wer: jede Person, die","say":["Wer zu spät kommt, muss draußen warten. Das bedeutet: Jede Person, die zu spät kommt, muss warten.","Der Hauptsatz kann mit einem der beginnen, das ist aber oft nicht nötig. Wer mit Ihnen gearbeitet hat, der wird Sie vermissen. Oder kürzer: Wer mit Ihnen gearbeitet hat, wird Sie vermissen.","Wenn der Fall im Hauptsatz anders ist, braucht man das Pronomen: Wer Hilfe braucht, dem helfen wir. Dem im Dativ, weil helfen den Dativ braucht."],"ex":[["Wer zu spät kommt, muss draußen warten.","Whoever comes late has to wait outside."],["Wer Hilfe braucht, dem helfen wir.","We help whoever needs help."]]},
    {"title":"Was nach alles, nichts, etwas und Superlativen","say":["Nach unbestimmten Wörtern wie alles, nichts, etwas, vieles, manches benutzt man was, nicht das. Alles, was ich weiß, habe ich von ihr. Es gibt nichts, was sie nicht kann.","Auch nach einem Superlativ als Nomen: Das Schönste, was Sie uns hinterlassen, ist Ihr Humor. Das Beste, was mir passiert ist.","Achtung: Nach einem konkreten Nomen bleibt das: Das Buch, das ich lese. Aber: Das Beste, was ich gelesen habe."],"ex":[["Alles, was ich weiß, habe ich von ihr.","Everything I know I learned from her."],["Das Beste, was mir passiert ist.","The best thing that happened to me."]]},
    {"title":"Was für einen ganzen Satz","say":["Was kann sich auch auf einen ganzen Satz beziehen, nicht nur auf ein Wort. Er hat sich entschuldigt, was ich gut fand. Was bezieht sich auf: dass er sich entschuldigt hat.","Sie hat nie Urlaub genommen, ohne alles zu organisieren, was uns fast peinlich war.","So kann man elegant einen Kommentar zu einer ganzen Situation geben."],"ex":[["Er hat sich entschuldigt, was ich gut fand.","He apologised, which I appreciated."]]},
    {"title":"Wo und wo plus Präposition","say":["Für Orte kann man wo, wohin und woher benutzen: die Stadt, wo ich wohne. Nach Portugal, wohin ich schon immer wollte.","Wenn das Verb eine Präposition hat und der Bezug was ist, bildet man wo plus Präposition: Das ist etwas, worüber ich mich freue. Es gibt vieles, woran ich mich erinnere. Das ist etwas, womit ich nicht gerechnet habe.","Vor einem Vokal steht wieder ein r: worüber, woran. Vor einem Konsonanten nicht: womit, wovon."],"ex":[["die Stadt, wo ich wohne","the city where I live"],["Das ist etwas, worüber ich mich freue.","That's something I'm happy about."],["Es gibt vieles, woran ich mich erinnere.","There's a lot I remember."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Alles, das ich weiß. Nach alles kommt was.","Ein zweiter Fehler: Das ist etwas, über was ich mich freue. Das hört man im Gespräch, aber korrekt ist: worüber."],"ex":[["Das ist alles, was ich weiß.","That's all I know."]]}
  ],
  outro:[
    "Sehr gut! Wer bedeutet jede Person, die. Was steht nach alles, nichts, etwas und Superlativen, und für ganze Sätze. Wo steht für Orte. Und wo plus Präposition: worüber, woran, womit.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Das ist alles, ___ ich weiß.","o":["das","was","wer"],"a":1,"why":"Nach alles: was."},
    {"q":"Ergänzen Sie: ___ zu spät kommt, muss warten.","o":["Der","Wer","Was"],"a":1,"why":"Jede Person, die: wer."},
    {"q":"Wohin fährt Frau Petersen?","o":["Nach Spanien","Nach Portugal","Nach Italien"],"a":1,"why":"Ich fahre nämlich nach Portugal."},
    {"q":"Wo sind laut Frau Petersen die besten Ideen entstanden?","o":["In Meetings","In den Kaffeepausen","Zu Hause"],"a":1,"why":"Die Kaffeepausen, wo die besten Ideen entstanden sind."},
    {"q":"Ergänzen Sie: Das ist etwas, ___ ich mich freue.","o":["über das","worüber","was"],"a":1,"why":"etwas + Präposition: wo(r) + Präposition."},
    {"say":"Verbinden Sie die Sätze mit was und beginnen Sie mit Alles: Er sagt etwas. Alles stimmt.","de":"Alles, was er sagt, stimmt.","accept":["Alles, was er sagt, ist wahr."]}
  ],
  notes:[
    ["wer Frau Petersen kennt, weiß: Ohne sie läuft hier nichts.","Wer: jede Person, die sie kennt."],
    ["in einer Abteilung angefangen, wo damals noch mit Schreibmaschinen gearbeitet wurde.","Wo für einen Ort."],
    ["Alles, was ich über diese Firma weiß, habe ich von ihr gelernt.","Nach alles: was."],
    ["das Schönste, was Sie uns hinterlassen, ist Ihr Humor.","Nach einem Superlativ: was."],
    ["Das ist etwas, womit ich nicht gerechnet habe.","Rechnen mit: womit."],
    ["Ich fahre nämlich nach Portugal, wohin ich schon immer wollte.","Wohin: die Richtung."]
  ]
},
{
  id:"g-b2-praep-genitiv",
  n:10,
  level:"B2",
  kind:"grammar",
  title:"Aufgrund, innerhalb, laut: Präpositionen mit Genitiv",
  en:"Prepositions with the genitive",
  topic:"Grammar · Prepositions",
  intro:[
    "Willkommen! Wegen, trotz und während kennen Sie. Auf B2-Niveau kommen viele weitere Präpositionen mit Genitiv dazu. Sie hören sie ständig in Nachrichten, Briefen und Ansagen.",
    "Aufgrund, infolge, innerhalb, außerhalb, oberhalb, unterhalb, statt, anstelle, laut, mithilfe und bezüglich. Hören Sie die Nachrichten.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["aufgrund, infolge","Grund und Folge, mit Genitiv.","Aufgrund des Sturms fallen Züge aus."],
    ["innerhalb, außerhalb","Räumlich oder zeitlich: drinnen oder draußen.","Innerhalb einer Woche."],
    ["oberhalb, unterhalb","Räumlich: über oder unter.","Oberhalb des Dorfes liegt eine Burg."],
    ["statt, anstelle","Als Ersatz für.","Statt eines Briefes schrieb er eine Mail."],
    ["laut","Nach Angaben von. Nennt die Quelle.","Laut Polizei gab es keine Verletzten."],
    ["mithilfe","Mit der Hilfe von.","Mithilfe einer App fand er den Weg."],
    ["bezüglich","Was dieses Thema betrifft.","Bezüglich Ihrer Anfrage …"]
  ],
  scene:"Jetzt hören Sie eine Nachrichtensendung im Radio. Achten Sie auf die Präpositionen mit Genitiv.",
  speakers:{"A":"Sprecherin","B":"Reporter"},
  dialogue:[
    ["A","Guten Abend. Aufgrund des schweren Sturms über Norddeutschland fallen heute zahlreiche Züge aus."],
    ["A","Laut Deutscher Bahn ist der Fernverkehr zwischen Hamburg und Berlin bis morgen früh eingestellt. Wir schalten zu unserem Reporter."],
    ["B","Ja, hier in Hamburg ist die Lage angespannt. Infolge des Unwetters sind mehrere Bäume auf die Gleise gestürzt."],
    ["B","Innerhalb der Stadt fahren Busse und Bahnen eingeschränkt. Außerhalb des Zentrums ist der Verkehr fast komplett zusammengebrochen."],
    ["A","Gibt es Verletzte?"],
    ["B","Laut Feuerwehr wurden zwei Menschen leicht verletzt. Die Rettungskräfte konnten mithilfe eines Hubschraubers mehrere Wanderer unterhalb des Deiches in Sicherheit bringen."],
    ["A","Was empfehlen die Behörden?"],
    ["B","Anstelle des Autos sollen die Menschen möglichst zu Hause bleiben. Bezüglich der Schulen entscheidet die Stadt morgen früh."],
    ["A","Danke. Und nun zum Wetter: Innerhalb der nächsten Stunden soll der Sturm nachlassen."]
  ],
  points:[
    {"title":"Die Sprache der Nachrichten","say":["Wegen, trotz und während kennen Sie. Auf B2-Niveau kommen viele weitere Präpositionen mit Genitiv dazu.","Sie gehören vor allem zur geschriebenen und offiziellen Sprache: Nachrichten, Briefe, Ansagen, Berichte. Im Gespräch hört man sie seltener, aber man muss sie verstehen.","Mit diesen Präpositionen kann man viel Information in kurze Sätze packen. Statt: weil ein schwerer Sturm war. Sagt man: aufgrund des schweren Sturms."],"ex":[["aufgrund des schweren Sturms","due to the heavy storm"]]},
    {"title":"Grund und Folge: aufgrund, infolge","say":["Aufgrund bedeutet wegen. Aufgrund des Sturms fallen Züge aus. Es klingt formeller als wegen.","Infolge bedeutet: als Folge von. Infolge des Unwetters stürzten Bäume um. Der Sturm kam zuerst, die umgestürzten Bäume sind die Folge."],"ex":[["Aufgrund des Sturms fallen Züge aus.","Due to the storm, trains are cancelled."],["Infolge des Unwetters stürzten Bäume um.","As a result of the storm, trees fell."]]},
    {"title":"Ort und Zeit: innerhalb, außerhalb, oberhalb, unterhalb","say":["Innerhalb und außerhalb können räumlich oder zeitlich sein. Innerhalb der Stadt. Außerhalb des Zentrums. Innerhalb einer Woche erhalten Sie eine Antwort. Außerhalb der Öffnungszeiten.","Oberhalb und unterhalb sind nur räumlich: über und unter, aber etwas genauer. Unterhalb des Deiches.","Ohne Artikel sagt man oft von: innerhalb von zwei Tagen."],"ex":[["Innerhalb einer Woche erhalten Sie eine Antwort.","You'll receive an answer within a week."],["Außerhalb der Öffnungszeiten ist geschlossen.","It's closed outside opening hours."],["innerhalb von zwei Tagen","within two days"]]},
    {"title":"Die Quelle: laut","say":["Laut bedeutet: nach Angaben von. Es zeigt, woher eine Information kommt. Laut Polizei gab es keine Verletzten. Laut Wetterbericht wird es morgen sonnig.","Laut steht oft ohne Artikel, und dann sieht man den Fall nicht. Mit Artikel kann laut Genitiv oder Dativ haben: laut des Berichts, oder laut dem Bericht. Beides hört man."],"ex":[["Laut Polizei gab es keine Verletzten.","According to the police there were no injuries."],["Laut Deutscher Bahn ist der Verkehr eingestellt.","According to Deutsche Bahn, service is suspended."]]},
    {"title":"Ersatz, Mittel und Thema","say":["Statt und anstelle: als Ersatz für. Statt eines Autos kaufte er ein Lastenrad.","Mithilfe: mit der Hilfe von. Mithilfe einer App fand er den Weg. Mithilfe eines Hubschraubers.","Bezüglich: was dieses Thema betrifft. Bezüglich Ihrer Anfrage teilen wir Ihnen mit. Das hört man sehr oft in Geschäftsbriefen und E-Mails."],"ex":[["Statt eines Autos kaufte er ein Lastenrad.","Instead of a car he bought a cargo bike."],["Mithilfe einer App fand er den Weg.","With the help of an app he found the way."],["Bezüglich Ihrer Anfrage …","Regarding your enquiry …"]]},
    {"title":"Genitiv oder Dativ im Alltag?","say":["Im Alltag hört man bei einigen Präpositionen auch den Dativ: wegen dem Wetter, statt dem Auto. Das ist umgangssprachlich und in der Prüfung nicht korrekt.","In Nachrichten und offiziellen Texten hören Sie immer den Genitiv. Und wenn Sie formell sprechen oder schreiben, sollten Sie ihn auch benutzen."],"ex":[["wegen des Wetters","because of the weather"]]}
  ],
  outro:[
    "Sehr gut! Aufgrund und infolge für Grund und Folge. Innerhalb und außerhalb für Ort und Zeit. Statt und anstelle für einen Ersatz. Laut für die Quelle. Mithilfe für das Mittel. Und bezüglich für das Thema. Alle mit Genitiv.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: ___ des Sturms fallen Züge aus.","o":["Aufgrund","Laut","Innerhalb"],"a":0,"why":"Grund: aufgrund."},
    {"q":"Ergänzen Sie: Sie erhalten ___ einer Woche eine Antwort.","o":["außerhalb","innerhalb","oberhalb"],"a":1,"why":"Zeit: innerhalb."},
    {"q":"Zwischen welchen Städten ist der Fernverkehr eingestellt?","o":["Hamburg und Berlin","München und Berlin","Hamburg und Bremen"],"a":0,"why":"Zwischen Hamburg und Berlin."},
    {"q":"Wie wurden die Wanderer gerettet?","o":["Mit einem Boot","Mithilfe eines Hubschraubers","Mit einem Bus"],"a":1,"why":"Mithilfe eines Hubschraubers."},
    {"q":"'laut Polizei' bedeutet…","o":["die Polizei ist laut","nach Angaben der Polizei","wegen der Polizei"],"a":1,"why":"laut = nach Angaben von."},
    {"say":"Sagen Sie mit aufgrund: Wegen des Sturms fallen Züge aus.","de":"Aufgrund des Sturms fallen Züge aus."}
  ],
  notes:[
    ["Aufgrund des schweren Sturms über Norddeutschland fallen heute zahlreiche Züge aus.","Aufgrund: der Grund, mit Genitiv."],
    ["Laut Deutscher Bahn ist der Fernverkehr zwischen Hamburg und Berlin bis morgen früh eingestellt.","Laut: die Quelle der Information."],
    ["Infolge des Unwetters sind mehrere Bäume auf die Gleise gestürzt.","Infolge: die Folge des Unwetters."],
    ["Außerhalb des Zentrums ist der Verkehr fast komplett zusammengebrochen.","Außerhalb: räumlich."],
    ["mithilfe eines Hubschraubers","Mithilfe: das Mittel."],
    ["Bezüglich der Schulen entscheidet die Stadt morgen früh.","Bezüglich: das Thema."]
  ]
},
{
  id:"g-b2-nvv",
  n:11,
  level:"B2",
  kind:"grammar",
  title:"Eine Entscheidung treffen: Nomen-Verb-Verbindungen",
  en:"Noun-verb collocations",
  topic:"Grammar · Vocabulary",
  intro:[
    "Willkommen! Im Deutschen sagt man nicht eine Entscheidung machen, sondern eine Entscheidung treffen. Nicht eine Frage fragen, sondern eine Frage stellen.",
    "Solche festen Verbindungen aus Nomen und Verb nennt man Nomen-Verb-Verbindungen. Auf B2-Niveau sollten Sie die wichtigsten sicher beherrschen. Lernen Sie sie immer als Paar.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["eine Entscheidung treffen","Entscheiden.","Wir müssen bald eine Entscheidung treffen."],
    ["eine Frage stellen","Fragen.","Darf ich Ihnen eine Frage stellen?"],
    ["Rücksicht nehmen auf","Rücksichtsvoll sein gegenüber anderen.","Bitte nehmen Sie Rücksicht auf die Nachbarn."],
    ["in Anspruch nehmen","Nutzen, benutzen.","Ich möchte die Beratung in Anspruch nehmen."],
    ["zur Verfügung stehen","Verfügbar sein.","Ich stehe Ihnen gern zur Verfügung."],
    ["Kritik üben an","Kritisieren.","Sie übte Kritik an dem Plan."],
    ["einen Vorschlag machen","Vorschlagen.","Darf ich einen Vorschlag machen?"],
    ["in Frage kommen","Möglich sein.","Das kommt nicht in Frage!"]
  ],
  scene:"Jetzt hören Sie eine Teambesprechung. Die Teamleiterin Frau Yıldız und ihre Kollegen Max und Sandra diskutieren über einen Umzug des Büros. Achten Sie auf die Nomen-Verb-Verbindungen.",
  speakers:{"A":"Frau Yıldız","B":"Max","C":"Sandra"},
  dialogue:[
    ["A","Wir müssen heute eine Entscheidung treffen: Ziehen wir im Sommer um oder nicht?"],
    ["B","Darf ich zuerst eine Frage stellen? Wer trägt die Verantwortung für die Planung?"],
    ["A","Das übernehme ich. Die Geschäftsführung hat mir das Budget zur Verfügung gestellt."],
    ["C","Ich möchte Kritik am Standort üben. Das neue Büro liegt weit außerhalb. Viele Kollegen sind auf öffentliche Verkehrsmittel angewiesen."],
    ["B","Da muss ich Sandra recht geben. Wir sollten Rücksicht auf die Kollegen mit Kindern nehmen."],
    ["A","Das ist ein wichtiger Punkt. Darf ich einen Vorschlag machen? Wir könnten mehr Homeoffice-Tage anbieten."],
    ["C","Das wäre eine Lösung. Ein Umzug ohne Homeoffice kommt für mich nicht in Frage."],
    ["A","Gut. Dann nehme ich Kontakt mit der Personalabteilung auf und kläre das."],
    ["B","Und bis wann müssen wir Bescheid geben?"],
    ["A","Bis Ende des Monats. Danach stehe ich für Fragen gern zur Verfügung."]
  ],
  points:[
    {"title":"Was sind Nomen-Verb-Verbindungen?","say":["Im Deutschen sagt man nicht eine Entscheidung machen, sondern eine Entscheidung treffen. Nicht eine Frage fragen, sondern eine Frage stellen.","Solche festen Verbindungen aus einem Nomen und einem Verb nennt man Nomen-Verb-Verbindungen. Das Nomen trägt die Bedeutung. Das Verb hat nur eine grammatische Funktion, es ist fast leer.","Oft gibt es ein einfaches Verb mit der gleichen Bedeutung: eine Entscheidung treffen bedeutet entscheiden. Eine Frage stellen bedeutet fragen."],"ex":[["eine Entscheidung treffen, entscheiden","make a decision, decide"],["eine Frage stellen, fragen","ask a question, ask"],["einen Vorschlag machen, vorschlagen","make a suggestion, suggest"]]},
    {"title":"Warum benutzt man sie?","say":["Wenn es ein einfaches Verb gibt, warum dann die lange Form? Es gibt drei Gründe.","Erstens klingen sie formeller und sachlicher. Darum hört man sie oft im Beruf, in Besprechungen, in Briefen und in den Medien.","Zweitens kann das Nomen ein Adjektiv bekommen: eine schwierige Entscheidung treffen. Das geht mit dem Verb nicht so leicht.","Drittens gibt es manchmal gar kein einfaches Verb mit genau der gleichen Bedeutung, zum Beispiel bei zur Verfügung stehen."],"ex":[["eine schwierige Entscheidung treffen","make a difficult decision"]]},
    {"title":"Die häufigsten Verben","say":["Bestimmte Verben kommen immer wieder vor. Nehmen: Rücksicht nehmen, Kontakt aufnehmen, in Anspruch nehmen, Stellung nehmen. Stellen: eine Frage stellen, zur Verfügung stellen, in Frage stellen.","Treffen: eine Entscheidung treffen, eine Vereinbarung treffen. Geben: Bescheid geben, eine Antwort geben. Üben: Kritik üben.","Lernen Sie die Verbindungen immer als Ganzes, wie ein Wort."],"ex":[["Rücksicht nehmen auf","show consideration for"],["Kontakt aufnehmen mit","get in touch with"],["Bescheid geben","let someone know"]]},
    {"title":"Feste Ausdrücke mit Präposition","say":["Viele Nomen-Verb-Verbindungen haben eine Präposition. Zur Verfügung stehen: verfügbar sein. Ich stehe Ihnen gern zur Verfügung.","In Frage kommen: möglich sein. Das kommt nicht in Frage! bedeutet: Das ist absolut unmöglich.","In Anspruch nehmen: nutzen. Sie können die Beratung in Anspruch nehmen. Und zur Sprache bringen: ein Thema ansprechen."],"ex":[["Ich stehe Ihnen zur Verfügung.","I'm at your disposal."],["Das kommt nicht in Frage!","That's out of the question!"],["Sie können die Beratung in Anspruch nehmen.","You can make use of the advice service."]]},
    {"title":"Die Präposition des Nomens","say":["Manche Nomen haben eine eigene Präposition für ihr Objekt. Rücksicht nehmen auf die Kollegen. Kritik üben an dem Standort. Kontakt aufnehmen mit der Personalabteilung.","Diese Präposition muss man mitlernen. Sie ist oft die gleiche wie beim verwandten Verb oder Adjektiv: Kritik an, kritisieren. Rücksicht auf, rücksichtsvoll gegenüber."],"ex":[["Kritik üben an","criticise"],["Wir sollten Rücksicht auf die Kollegen nehmen.","We should take the colleagues into account."]]},
    {"title":"Typische Fehler","say":["Der häufigste Fehler ist das falsche Verb, oft aus einer anderen Sprache: eine Entscheidung machen, eine Frage machen, Kritik machen. Richtig: treffen, stellen, üben.","Ein Tipp: Wenn Sie unsicher sind, benutzen Sie das einfache Verb. Entscheiden, fragen, kritisieren. Das ist immer richtig."],"ex":[["eine Entscheidung treffen","make a decision"]]}
  ],
  outro:[
    "Sehr gut! Nomen-Verb-Verbindungen sind feste Paare. Das Nomen trägt die Bedeutung, das Verb ist fast leer. Sie klingen formell und sachlich. Lernen Sie sie immer als Ganzes: eine Entscheidung treffen, eine Frage stellen, Rücksicht nehmen auf, zur Verfügung stehen.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: eine Entscheidung ___","o":["machen","treffen","geben"],"a":1,"why":"eine Entscheidung treffen."},
    {"q":"Ergänzen Sie: eine Frage ___","o":["fragen","stellen","machen"],"a":1,"why":"eine Frage stellen."},
    {"q":"Was kritisiert Sandra?","o":["Das Budget","Den Standort des neuen Büros","Die Teamleiterin"],"a":1,"why":"Ich möchte Kritik am Standort üben."},
    {"q":"Welchen Vorschlag macht Frau Yıldız?","o":["Mehr Homeoffice-Tage","Ein größeres Büro","Einen späteren Umzug"],"a":0,"why":"Wir könnten mehr Homeoffice-Tage anbieten."},
    {"q":"'Das kommt nicht in Frage' bedeutet…","o":["Das ist eine gute Frage.","Das ist absolut unmöglich.","Das ist unklar."],"a":1,"why":"in Frage kommen = möglich sein; nicht = auf keinen Fall."},
    {"say":"Sagen Sie mit Nomen-Verb-Verbindung: Wir müssen bald entscheiden.","de":"Wir müssen bald eine Entscheidung treffen."}
  ],
  notes:[
    ["Wir müssen heute eine Entscheidung treffen","Treffen, nicht machen."],
    ["Darf ich zuerst eine Frage stellen?","Stellen, nicht fragen."],
    ["Die Geschäftsführung hat mir das Budget zur Verfügung gestellt.","Zur Verfügung stellen: geben, damit man es benutzen kann."],
    ["Ich möchte Kritik am Standort üben.","Kritik üben an: kritisieren."],
    ["Ein Umzug ohne Homeoffice kommt für mich nicht in Frage.","Kommt nicht in Frage: ist völlig unmöglich."],
    ["Dann nehme ich Kontakt mit der Personalabteilung auf","Kontakt aufnehmen mit."]
  ]
},
{
  id:"g-b2-es",
  n:12,
  level:"B2",
  kind:"grammar",
  title:"Es regnet, es gibt, es lohnt sich: die Funktionen von es",
  en:"The many functions of es",
  topic:"Grammar · Pronouns",
  intro:[
    "Willkommen! Heute geht es um ein kleines, aber sehr vielseitiges Wort: es. Es ist nicht nur ein Pronomen für das Kind oder das Buch.",
    "Es steht als festes Subjekt bei Wetter und Zeit, in festen Ausdrücken wie es gibt, als Platzhalter am Satzanfang, und als Verweis auf einen Nebensatz. Hören Sie, wie oft es in einem ganz normalen Gespräch vorkommt.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["es regnet, es ist kalt","Es als festes Subjekt beim Wetter.","Es regnet seit Stunden."],
    ["es gibt plus Akkusativ","Es gibt plus Akkusativ: etwas existiert.","Es gibt hier ein gutes Café."],
    ["es geht um","Das Thema ist.","Worum geht es?"],
    ["es lohnt sich","Es ist sinnvoll, der Aufwand ist gut.","Es lohnt sich, früh zu buchen."],
    ["es kommt darauf an","Es hängt davon ab.","Es kommt darauf an, wie viel Zeit wir haben."],
    ["Es plus Verb plus Subjekt","Es als Platzhalter am Satzanfang.","Es kamen viele Gäste."],
    ["Ich finde es gut, dass …","Es als Verweis auf einen Nebensatz.","Ich finde es gut, dass du kommst."]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen zwei Freunden, Felix und Carla, die einen Ausflug planen. Achten Sie auf jedes es.",
  speakers:{"A":"Carla","B":"Felix"},
  dialogue:[
    ["A","Felix, es geht um Samstag. Wollen wir noch in die Berge fahren?"],
    ["B","Es kommt darauf an, wie das Wetter wird. Laut App soll es regnen."],
    ["A","Ach, es regnet doch erst am Nachmittag. Und es gibt dort eine tolle Hütte, wo wir uns unterstellen können."],
    ["B","Lohnt es sich denn überhaupt, so weit zu fahren? Es sind fast drei Stunden mit dem Zug."],
    ["A","Ja, es lohnt sich auf jeden Fall! Es war letztes Jahr wunderschön dort."],
    ["B","Na gut. Wie geht es eigentlich deiner Schwester? Kommt sie mit?"],
    ["A","Es geht ihr besser, danke. Aber sie muss arbeiten. Es fällt ihr schwer, am Wochenende freizunehmen."],
    ["B","Schade. Ich finde es schön, dass wir mal wieder etwas zusammen machen."],
    ["A","Ich auch. Es haben übrigens noch zwei Kollegen gefragt, ob sie mitkommen dürfen."],
    ["B","Klar. Je mehr, desto lustiger. Es wird bestimmt ein toller Tag."]
  ],
  points:[
    {"title":"Ein kleines Wort mit vielen Aufgaben","say":["Das Wort es ist nicht nur ein Pronomen für das Kind oder das Buch. Es hat im Deutschen mehrere grammatische Aufgaben, und oft bedeutet es gar nichts Konkretes.","Wir unterscheiden drei Funktionen: es als festes Subjekt, es als Platzhalter am Satzanfang, und es als Verweis auf einen Nebensatz.","Wenn Sie diese drei Funktionen kennen, verstehen Sie, wann es wegfallen kann und wann nicht."],"ex":[["Wo ist das Buch? Es liegt auf dem Tisch.","Where's the book? It's on the table."]]},
    {"title":"Es als festes Subjekt","say":["Ein deutscher Satz braucht ein Subjekt. Bei manchen Verben gibt es aber keine handelnde Person. Dann steht es als festes Subjekt.","Beim Wetter: Es regnet. Es schneit. Es ist kalt. Bei Zeitangaben: Es ist acht Uhr. Es ist spät.","Und in vielen festen Ausdrücken: Es gibt, plus Akkusativ: Es gibt hier ein gutes Café. Es geht um: Worum geht es? Es geht mir gut. Es kommt darauf an. Es lohnt sich. Es fällt mir schwer.","Dieses es kann nie wegfallen, auch nicht in der Mitte des Satzes: Heute regnet es."],"ex":[["Es gibt hier ein gutes Café.","There's a good café here."],["Worum geht es?","What's it about?"],["Es fällt mir schwer.","I find it hard."]]},
    {"title":"Es als Platzhalter","say":["Manchmal will man das echte Subjekt nicht am Anfang haben, weil es neue Information ist. Dann setzt man es auf Position eins, als Platzhalter.","Es kamen viele Gäste. Das echte Subjekt ist viele Gäste. Darum steht das Verb im Plural: kamen. Es haben zwei Kollegen gefragt.","Dieses es fällt weg, sobald ein anderes Wort auf Position eins steht: Gestern kamen viele Gäste. Ohne es.","Diesen Stil hört man oft in Märchen, in Nachrichten und bei Ankündigungen: Es war einmal ein König."],"ex":[["Es kamen viele Gäste.","Many guests came."],["Gestern kamen viele Gäste.","Many guests came yesterday."],["Es haben zwei Kollegen gefragt.","Two colleagues have asked."]]},
    {"title":"Es als Verweis auf einen Nebensatz","say":["Es kann auch auf einen Nebensatz oder Infinitivsatz verweisen, der später kommt. Ich finde es gut, dass du kommst. Was finde ich gut? Dass du kommst.","Es ist wichtig, genug zu schlafen. Was ist wichtig? Genug zu schlafen.","Wenn der Nebensatz am Anfang steht, fällt es oft weg: Dass du kommst, finde ich gut. Genug zu schlafen ist wichtig."],"ex":[["Ich finde es gut, dass du kommst.","I think it's good that you're coming."],["Es ist wichtig, genug zu schlafen.","It's important to get enough sleep."],["Dass du kommst, finde ich gut.","That you're coming, I think is good."]]},
    {"title":"Unpersönliche Ausdrücke mit Dativ","say":["Besonders häufig sind Ausdrücke mit es und einer Person im Dativ. Es geht mir gut. Es tut mir leid. Es fällt mir schwer. Es gefällt mir hier.","In diesen Ausdrücken ist die Person nicht das Subjekt, sondern steht im Dativ. Wie geht es deiner Schwester? Es geht ihr besser.","Bei manchen Ausdrücken kann es wegfallen, wenn die Person vorne steht: Mir ist kalt. Mir ist schlecht. Aber: Es ist mir kalt klingt ungewöhnlich."],"ex":[["Es geht ihr besser.","She's better."],["Mir ist kalt.","I'm cold."],["Es tut mir leid.","I'm sorry."]]}
  ],
  outro:[
    "Sehr gut! Es als festes Subjekt: es regnet, es gibt, es geht um, es lohnt sich. Es als Platzhalter am Satzanfang, das wegfällt, wenn etwas anderes vorne steht. Und es als Verweis auf einen Nebensatz: Ich finde es gut, dass du kommst.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: ___ gibt hier ein gutes Café.","o":["Das","Es","Er"],"a":1,"why":"es gibt."},
    {"q":"Welcher Satz ist richtig?","o":["Gestern es kamen viele Gäste.","Es kamen gestern viele Gäste.","Es kam gestern viele Gäste."],"a":1,"why":"Platzhalter-es; Verb nach dem echten Subjekt (Plural)."},
    {"q":"Wie lange dauert die Zugfahrt in die Berge?","o":["Eine Stunde","Fast drei Stunden","Fünf Stunden"],"a":1,"why":"Es sind fast drei Stunden mit dem Zug."},
    {"q":"Warum kommt Carlas Schwester nicht mit?","o":["Sie ist krank","Sie muss arbeiten","Sie mag die Berge nicht"],"a":1,"why":"Sie muss arbeiten."},
    {"q":"'Es kommt darauf an' bedeutet…","o":["Es kommt an.","Es hängt davon ab.","Es ist angekommen."],"a":1,"why":"es kommt darauf an = it depends."},
    {"say":"Sagen Sie auf Deutsch: It's worth booking early.","de":"Es lohnt sich, früh zu buchen."}
  ],
  notes:[
    ["es geht um Samstag.","Es geht um: Das Thema ist."],
    ["Es kommt darauf an, wie das Wetter wird.","Ein fester Ausdruck mit es."],
    ["Und es gibt dort eine tolle Hütte","Es gibt plus Akkusativ."],
    ["Lohnt es sich denn überhaupt, so weit zu fahren?","Es lohnt sich, und es verweist auf den Infinitivsatz."],
    ["Es fällt ihr schwer, am Wochenende freizunehmen.","Ein Ausdruck mit Dativ: ihr."],
    ["Es haben übrigens noch zwei Kollegen gefragt","Es als Platzhalter. Das Verb steht im Plural: haben."]
  ]
},
{
  id:"g-b2-modalpartikeln",
  n:13,
  level:"B2",
  kind:"grammar",
  title:"Ja, doch, mal, eben: Modalpartikeln",
  en:"Modal particles in spoken German",
  topic:"Grammar · Spoken German",
  intro:[
    "Willkommen! Heute geht es um die kleinen Wörter, die gesprochenes Deutsch lebendig machen: ja, doch, mal, denn, eben, halt, eigentlich, wohl, schon.",
    "Sie verändern nicht den Inhalt, sondern die Stimmung eines Satzes. Komm mal her klingt freundlicher als komm her. Das ist doch klar klingt ungeduldiger als das ist klar. Wer sie richtig benutzt, klingt sofort natürlicher.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["mal","Macht Bitten freundlicher.","Kannst du mal kurz helfen?"],
    ["denn","Macht Fragen interessiert und freundlich.","Was machst du denn hier?"],
    ["ja","Bekannte Information, oder Überraschung.","Das weißt du ja. Das ist ja toll!"],
    ["doch","Widerspruch, Erinnerung oder ein freundlicher Vorschlag.","Das habe ich dir doch gesagt!"],
    ["eben, halt","So ist es, man kann nichts ändern.","Das ist halt so."],
    ["eigentlich","In einer Frage: übrigens.","Wie heißt du eigentlich?"],
    ["schon","Beruhigt: Keine Sorge.","Das wird schon klappen."]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen zwei Mitbewohnern, Tim und Jule, am Morgen. Achten Sie auf die Modalpartikeln.",
  speakers:{"A":"Jule","B":"Tim"},
  dialogue:[
    ["A","Tim, was machst du denn so früh in der Küche?"],
    ["B","Ich koche Kaffee. Heute ist doch mein Vorstellungsgespräch!"],
    ["A","Ach ja, stimmt! Das hast du ja erzählt. Bist du nervös?"],
    ["B","Ein bisschen. Kannst du mal schauen, ob meine Krawatte richtig sitzt?"],
    ["A","Zeig mal. Hm, die ist ein bisschen schief. So, jetzt. Du siehst ja richtig professionell aus!"],
    ["B","Danke. Wann muss ich eigentlich los? Das Gespräch ist um zehn."],
    ["A","Na, du musst doch noch umsteigen. Nimm lieber die Bahn um neun."],
    ["B","Und wenn ich zu spät komme?"],
    ["A","Du kommst schon nicht zu spät. Und wenn doch, dann ist das halt so. Dann rufst du eben kurz an."],
    ["B","Du hast ja recht. Wünsch mir mal Glück!"],
    ["A","Viel Glück! Das wird schon klappen."]
  ],
  points:[
    {"title":"Was sind Modalpartikeln?","say":["Modalpartikeln sind kleine Wörter wie ja, doch, mal, denn, eben, halt, eigentlich und schon. Sie verändern nicht den Inhalt eines Satzes, sondern seine Stimmung.","Komm her! klingt wie ein Befehl. Komm mal her! klingt freundlich. Das ist klar. Das ist doch klar! klingt ungeduldig.","Im gesprochenen Deutsch sind sie überall. Ohne sie klingt man oft hart oder wie ein Buch. Mit ihnen klingt man natürlich und freundlich."],"ex":[["Komm her!","Come here!"],["Komm mal her!","Come here a sec!"]]},
    {"title":"Mal und denn: freundlicher","say":["Mal macht eine Bitte oder einen Imperativ weicher und freundlicher. Kannst du mal kurz kommen? Zeig mal! Wünsch mir mal Glück!","Denn macht eine Frage interessierter und freundlicher. Was ist denn los? Wo warst du denn? Ohne denn klingt die Frage direkter, fast wie ein Verhör.","Achtung: Denn als Modalpartikel gibt es nur in Fragen. Im Aussagesatz ist denn die Konjunktion für einen Grund."],"ex":[["Kannst du mal kurz kommen?","Could you come here a moment?"],["Was ist denn los?","What's the matter?"],["Wo warst du denn?","Where were you, then?"]]},
    {"title":"Ja: geteiltes Wissen und Überraschung","say":["Ja zeigt, dass beide die Information schon kennen. Das weißt du ja. Das heißt: Das ist bekannt, ich erinnere dich nur daran.","In einem Ausruf zeigt ja Überraschung: Das ist ja unglaublich! Du siehst ja richtig professionell aus!","Das ja ist unbetont. Es ist nicht das Ja als Antwort."],"ex":[["Das weißt du ja.","You know that, of course."],["Das ist ja unglaublich!","That's really incredible!"]]},
    {"title":"Doch: Widerspruch und Erinnerung","say":["Doch zeigt einen leichten Widerspruch oder eine Erinnerung: Das weißt du doch! Das bedeutet: Du solltest es wissen. Ich habe es dir doch gesagt! Da klingt etwas Ungeduld.","Im Imperativ macht doch einen Vorschlag freundlich und motivierend: Komm doch mit! Setz dich doch!","Doch als Antwort auf eine negative Frage kennen Sie: Kommst du nicht? Doch! Das ist etwas anderes."],"ex":[["Ich habe es dir doch gesagt!","I told you!"],["Komm doch mit!","Why don't you come along!"],["Heute ist doch mein Vorstellungsgespräch!","My interview is today, remember!"]]},
    {"title":"Eben, halt, schon, eigentlich","say":["Eben und halt bedeuten: So ist es, man kann nichts ändern. Das ist halt so. Dann rufst du eben an. Halt ist typisch für Süddeutschland, eben für Norddeutschland.","Schon beruhigt: Das wird schon gut gehen. Du kommst schon nicht zu spät. Es bedeutet: Keine Sorge.","Eigentlich in einer Frage bedeutet: übrigens, ich wollte noch fragen. Wann musst du eigentlich los? Es wechselt ein bisschen das Thema."],"ex":[["Das ist halt so.","That's just the way it is."],["Das wird schon gut gehen.","It'll be fine."],["Wann musst du eigentlich los?","When do you have to leave, actually?"]]},
    {"title":"Wie lernt man Modalpartikeln?","say":["Modalpartikeln kann man schwer übersetzen. Darum lernt man sie am besten durch Zuhören. Achten Sie in Gesprächen, Filmen und Podcasts darauf, in welcher Situation Muttersprachler sie benutzen.","Beginnen Sie mit mal in Bitten und denn in Fragen. Diese zwei sind einfach und machen Ihr Deutsch sofort freundlicher."],"ex":[["Kannst du mir mal helfen?","Could you give me a hand?"]]}
  ],
  outro:[
    "Sehr gut! Modalpartikeln verändern die Stimmung. Mal und denn machen freundlicher. Ja zeigt geteiltes Wissen, doch Widerspruch oder Erinnerung. Eben und halt akzeptieren. Schon beruhigt. Und eigentlich bedeutet übrigens.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Freundlichere Bitte:","o":["Hilf mir!","Kannst du mir mal helfen?","Du hilfst mir."],"a":1,"why":"mal macht die Bitte weicher."},
    {"q":"'Das ist halt so' bedeutet…","o":["Das ist sehr wichtig.","Daran kann man nichts ändern.","Das stimmt nicht."],"a":1,"why":"halt = so ist es eben."},
    {"q":"Was hat Tim heute?","o":["Eine Prüfung","Ein Vorstellungsgespräch","Einen Arzttermin"],"a":1,"why":"Heute ist doch mein Vorstellungsgespräch!"},
    {"q":"Welche Bahn soll Tim nehmen?","o":["Um neun","Um zehn","Um halb zehn"],"a":0,"why":"Nimm lieber die Bahn um neun."},
    {"q":"'Heute ist doch mein Gespräch!' — doch zeigt hier…","o":["eine Frage","eine Erinnerung an Bekanntes","eine Verneinung"],"a":1,"why":"doch erinnert an etwas, das man wissen sollte."},
    {"say":"Machen Sie den Satz natürlicher mit denn: Was ist los?","de":"Was ist denn los?"}
  ],
  notes:[
    ["was machst du denn so früh in der Küche?","Denn macht die Frage interessiert."],
    ["Heute ist doch mein Vorstellungsgespräch!","Doch: eine Erinnerung. Das solltest du wissen."],
    ["Kannst du mal schauen, ob meine Krawatte richtig sitzt?","Mal macht die Bitte freundlich."],
    ["Wann muss ich eigentlich los?","Eigentlich: übrigens, ich wollte noch fragen."],
    ["Und wenn doch, dann ist das halt so. Dann rufst du eben kurz an.","Halt und eben: So ist es, kein Problem."],
    ["Das wird schon klappen.","Schon beruhigt."]
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_B2);
if (typeof module !== "undefined") module.exports = GRAMMAR_B2;
