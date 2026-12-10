/* B2 grammar classes (the rest of the B2 inventory; German narrator; see grammar-classes.js for the format). */
const GRAMMAR_B2 = [
{
  id:"g-b2-passiversatz", n:2, level:"B2", kind:"grammar", title:"Das lässt sich lösen: Alternativen zum Passiv", en:"Alternatives to the passive: sich lassen, -bar, sein + zu", topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Hier ist Frau Weber. Sie kennen das Passiv mit werden. Heute lernen Sie die Formen, mit denen Muttersprachler das Passiv oft ersetzen, weil sie kürzer oder eleganter sind.",
    "Das Problem lässt sich lösen. Das Problem ist lösbar. Das Problem ist zu lösen. Alle drei Sätze bedeuten: Das Problem kann gelöst werden. Hören Sie zu."
  ],
  vocab:[
    ["sich lassen + Infinitiv","kann … werden","Das Fenster lässt sich nicht öffnen."],
    ["-bar","kann … werden","Das Wasser ist trinkbar."],
    ["sein + zu + Infinitiv","kann oder muss … werden","Der Antrag ist bis Freitag abzugeben."],
    ["-lich","kann … werden","Das ist kaum verständlich."],
    ["man","allgemeines Subjekt","Hier spricht man Deutsch."],
    ["die Mängelliste","Liste von Problemen","Die Mängelliste ist lang."],
    ["die Hausverwaltung","Firma, die ein Haus verwaltet","Ich rufe die Hausverwaltung an."]
  ],
  scene:"Hören Sie ein Gespräch zwischen einer Mieterin, Frau Arslan, und dem Hausmeister, Herrn Brandt, bei der Wohnungsübergabe. Achten Sie auf lässt sich, -bar und ist zu.",
  speakers:{A:"Frau Arslan",B:"Herr Brandt"},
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
    {title:"sich lassen + Infinitiv",
     say:["Etwas lässt sich machen bedeutet: Es kann gemacht werden. Das Fenster lässt sich nicht schließen. Das Fenster kann nicht geschlossen werden. Diese Form ist im Alltag sehr häufig, vor allem mit nicht, leicht, schwer oder gut."],
     ex:[["Das lässt sich ändern.","That can be changed."],["Die Tür lässt sich nicht öffnen.","The door won't open."],["Das lässt sich schwer sagen.","That's hard to say."]]},
    {title:"Adjektive auf -bar und -lich",
     say:["Verbstamm plus bar bedeutet: kann gemacht werden. Reparierbar, trinkbar, machbar, austauschbar. Unbezahlbar heißt: kann nicht bezahlt werden. Ähnlich, aber seltener: verständlich, erhältlich, unvermeidlich."],
     ex:[["Das Wasser ist nicht trinkbar.","The water isn't drinkable."],["Das Ventil ist austauschbar.","The valve can be replaced."],["Das Buch ist überall erhältlich.","The book is available everywhere."]]},
    {title:"sein + zu + Infinitiv",
     say:["Sein plus zu plus Infinitiv bedeutet entweder kann oder muss gemacht werden. Der Kontext entscheidet. Der Fleck ist nicht zu übersehen: Man kann ihn nicht übersehen. Der Antrag ist bis Freitag abzugeben: Er muss abgegeben werden.",
          "Diese Form klingt amtlich und ist typisch für Regeln, Formulare und Anweisungen."],
     ex:[["Die Mängel sind schriftlich festzuhalten.","The defects must be recorded in writing."],["Das ist nicht zu glauben.","That's unbelievable."],["Der Ausweis ist immer mitzuführen.","ID must be carried at all times."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Bedeutet der Satz kann oder muss? Entscheiden Sie in der Pause.",
  decide:[
    ["Das Formular ist bis Montag auszufüllen.","Muss: eine Anweisung."],
    ["Das Problem lässt sich leicht lösen.","Kann."],
    ["Der Lärm ist kaum zu ertragen.","Kann: man kann ihn kaum ertragen."],
    ["Die Gebühr ist vorab zu bezahlen.","Muss."],
    ["Die Wohnung ist nicht bewohnbar.","Kann: man kann dort nicht wohnen."]
  ],
  produceIntro:"Jetzt Sie. Formulieren Sie den Satz mit der Form, die ich nenne.",
  produce:[
    ["Sich lassen: Das Fenster kann nicht geöffnet werden.","Das Fenster lässt sich nicht öffnen."],
    ["Bar: Das Wasser kann getrunken werden.","Das Wasser ist trinkbar."],
    ["Sein zu: Der Antrag muss bis Freitag abgegeben werden.","Der Antrag ist bis Freitag abzugeben."],
    ["Sich lassen: Das kann schwer gesagt werden.","Das lässt sich schwer sagen."],
    ["Sein zu: Man kann den Fleck nicht übersehen.","Der Fleck ist nicht zu übersehen."]
  ],
  repeat:[
    ["Das Fenster lässt sich nicht schließen.","The window won't close."],
    ["Das ist leicht reparierbar.","That's easy to repair."],
    ["Das ist leider nicht auszuschließen.","Unfortunately that can't be ruled out."],
    ["Die Mängel sind schriftlich festzuhalten.","The defects must be recorded in writing."],
    ["Wann ist mit den Reparaturen zu rechnen?","When can the repairs be expected?"]
  ],
  outro:[
    "Sehr gut. Drei Alternativen zum Passiv: sich lassen plus Infinitiv, Adjektive auf bar, und sein plus zu plus Infinitiv, für kann oder muss.",
    "Beschreiben Sie laut die Probleme in einer Wohnung, die Sie kennen, mit allen drei Formen. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"'Das lässt sich ändern' bedeutet…",o:["Das muss geändert werden.","Das kann geändert werden.","Das wurde geändert."],a:1,why:"sich lassen = kann … werden."},
    {q:"'Der Antrag ist bis Freitag abzugeben' bedeutet…",o:["Er kann abgegeben werden.","Er muss abgegeben werden.","Er wurde abgegeben."],a:1,why:"Anweisung: muss."},
    {q:"Was ist das Problem im Bad?",o:["Ein Fleck an der Decke, vielleicht Schimmel","Ein kaputtes Fenster","Die Heizung"],a:0,why:"Der Fleck an der Decke … Ist das Schimmel?"},
    {q:"Wann sollen die Reparaturen erledigt sein?",o:["Morgen","Innerhalb von zwei Wochen","In zwei Monaten"],a:1,why:"Innerhalb von zwei Wochen ist alles erledigt."},
    {q:"Was bedeutet 'unbezahlbar'?",o:["kostenlos","kann nicht bezahlt werden","schon bezahlt"],a:1,why:"un + bezahl + bar."},
    {say:"Sagen Sie mit sich lassen: Das Fenster kann nicht geöffnet werden.",de:"Das Fenster lässt sich nicht öffnen."}
  ]
},
{
  id:"g-b2-indem", n:4, level:"B2", kind:"grammar", title:"Indem, dadurch dass, ohne dass, statt dass", en:"Means and manner: indem, dadurch dass, ohne dass, (an)statt dass", topic:"Grammar · Connectors",
  intro:[
    "Willkommen! Heute geht es um die Frage: Wie? Auf welche Weise? Wie kann man Energie sparen? Indem man die Heizung herunterdreht.",
    "Sie lernen indem und dadurch dass für das Mittel, und ohne dass und statt dass, die großen Geschwister von ohne zu und statt zu."
  ],
  vocab:[
    ["indem","Mittel, Methode: wie?","Man spart Energie, indem man weniger heizt."],
    ["dadurch, dass","Mittel, mit Betonung","Dadurch, dass er viel übt, wird er besser."],
    ["ohne dass","etwas passiert nicht (verschiedene Subjekte)","Er ging, ohne dass jemand es merkte."],
    ["(an)statt dass","Alternative (verschiedene Subjekte)","Statt dass er hilft, schaut er fern."],
    ["der Verbrauch","wie viel man benutzt","Der Verbrauch ist gesunken."],
    ["reduzieren","verringern","Wir wollen die Kosten reduzieren."]
  ],
  scene:"Hören Sie ein Radiointerview mit der Energieberaterin Dr. Stein. Achten Sie auf indem, dadurch dass, ohne dass und statt dass.",
  speakers:{A:"Moderator",B:"Dr. Stein"},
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
    {title:"indem: das Mittel",
     say:["Indem beantwortet die Frage wie oder wodurch. Das Verb steht am Ende. Man spart Energie, indem man weniger heizt. Das Subjekt ist meistens in beiden Sätzen gleich."],
     ex:[["Man lernt eine Sprache, indem man sie spricht.","You learn a language by speaking it."],["Er hat abgenommen, indem er mehr läuft.","He lost weight by running more."]]},
    {title:"dadurch, dass: mit Betonung",
     say:["Dadurch, dass bedeutet fast dasselbe, betont aber das Mittel oder die Ursache stärker. Dadurch steht oft im Hauptsatz und dass leitet den Nebensatz ein: Der Verbrauch sinkt dadurch, dass das Haus gedämmt ist. Wenn die Subjekte verschieden sind, ist dadurch, dass oft besser als indem."],
     ex:[["Dadurch, dass er viel übt, wird er besser.","Because he practises a lot, he's getting better."],["Der Verbrauch sinkt dadurch, dass das Haus gedämmt ist.","Consumption falls because the house is insulated."]]},
    {title:"ohne dass und statt dass",
     say:["Ohne zu und statt zu kennen Sie schon, bei gleichem Subjekt. Bei verschiedenen Subjekten braucht man ohne dass und statt dass, mit Verb am Ende.",
          "Er ging, ohne Tschüss zu sagen: Er sagte nicht Tschüss. Er ging, ohne dass jemand es merkte: Niemand merkte es."],
     ex:[["Die Preise stiegen, ohne dass wir etwas tun konnten.","Prices rose without us being able to do anything."],["Statt dass er hilft, schaut er fern.","Instead of helping, he watches TV."],["Sie hat es gemacht, ohne zu fragen.","She did it without asking."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: ohne zu oder ohne dass? Achten Sie darauf, ob das Subjekt gleich bleibt. Entscheiden Sie in der Pause.",
  decide:[
    ["Er ging weg, … sich zu verabschieden.","Gleiches Subjekt: ohne zu."],
    ["Er ging weg, … wir es bemerkten.","Verschiedene Subjekte: ohne dass."],
    ["Sie hat gekündigt, … ihr Chef davon wusste.","Verschiedene Subjekte: ohne dass."],
    ["Sie hat gekündigt, … mit jemandem zu sprechen.","Gleiches Subjekt: ohne zu."],
    ["Die Kosten stiegen, … die Mieter etwas tun konnten.","Verschiedene Subjekte: ohne dass."]
  ],
  produceIntro:"Jetzt Sie. Verbinden Sie die Sätze mit dem Konnektor, den ich nenne.",
  produce:[
    ["Indem: Man spart Energie. Man heizt weniger.","Man spart Energie, indem man weniger heizt."],
    ["Indem: Man lernt eine Sprache. Man spricht sie.","Man lernt eine Sprache, indem man sie spricht."],
    ["Ohne dass: Er ging. Niemand merkte es.","Er ging, ohne dass jemand es merkte."],
    ["Statt dass: Er hilft nicht. Er schaut fern. Beginnen Sie mit statt dass.","Statt dass er hilft, schaut er fern."],
    ["Dadurch, dass: Der Verbrauch sinkt. Das Haus ist gedämmt.","Der Verbrauch sinkt dadurch, dass das Haus gedämmt ist."]
  ],
  repeat:[
    ["Man spart Energie, indem man die Temperatur senkt.","You save energy by lowering the temperature."],
    ["Lieber kurz lüften, statt das Fenster zu kippen.","Better to air briefly than to leave the window tilted."],
    ["Die Preise sind gestiegen, ohne dass wir etwas tun konnten.","Prices rose without us being able to do anything."],
    ["Dadurch, dass das Haus gedämmt ist, sinkt der Verbrauch.","Because the house is insulated, consumption falls."],
    ["Indem man den Zähler abliest, merkt man, was wirkt.","By reading the meter, you notice what works."]
  ],
  outro:[
    "Ausgezeichnet. Indem und dadurch, dass für das Mittel. Ohne dass und statt dass bei verschiedenen Subjekten, ohne zu und statt zu bei gleichem Subjekt.",
    "Erklären Sie laut, wie man Energie oder Geld sparen kann, mit mindestens vier Sätzen mit indem. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Ergänzen Sie: Man lernt Deutsch, ___ man viel spricht.",o:["indem","ohne dass","damit"],a:0,why:"Mittel: indem."},
    {q:"Ergänzen Sie: Er ging, ___ jemand es merkte.",o:["ohne zu","ohne dass","indem"],a:1,why:"Verschiedene Subjekte: ohne dass."},
    {q:"Wie viel spart man, wenn man die Temperatur um ein Grad senkt?",o:["Etwa sechs Prozent","Ein Drittel","Zehn Prozent"],a:0,why:"Das spart etwa sechs Prozent Heizkosten."},
    {q:"Was sollten Vermieter laut Dr. Stein tun?",o:["Die Miete senken","In Dämmung investieren","Neue Fenster verbieten"],a:1,why:"Vermieter sollten in Dämmung investieren."},
    {q:"Welcher Satz ist richtig?",o:["Sie ging, ohne dass zu fragen.","Sie ging, ohne zu fragen.","Sie ging, ohne fragen."],a:1,why:"Gleiches Subjekt: ohne zu."},
    {say:"Verbinden Sie mit indem: Man spart Energie. Man heizt weniger.",de:"Man spart Energie, indem man weniger heizt."}
  ]
},
{
  id:"g-b2-konditional", n:5, level:"B2", kind:"grammar", title:"Falls, sofern, es sei denn: Bedingungen", en:"Conditions: falls, sofern, vorausgesetzt, es sei denn, and conditions without wenn", topic:"Grammar · Connectors",
  intro:[
    "Willkommen! Bedingungen kennen Sie mit wenn. Heute lernen Sie die Alternativen, die Ihre Sprache präziser machen: falls, sofern, vorausgesetzt, dass, und es sei denn.",
    "Außerdem hören Sie eine Konstruktion, die in Verträgen, Anleitungen und auch in Gesprächen vorkommt: die Bedingung ohne wenn, mit dem Verb am Anfang. Sollten Sie Fragen haben, melden Sie sich."
  ],
  vocab:[
    ["falls","für den Fall, dass","Falls es regnet, bleiben wir drin."],
    ["sofern","unter der Bedingung, dass","Sofern Sie einverstanden sind, beginnen wir."],
    ["vorausgesetzt, dass","nur unter der Bedingung","Ich komme mit, vorausgesetzt, dass du fährst."],
    ["es sei denn","außer wenn","Wir gehen spazieren, es sei denn, es regnet."],
    ["im Falle + Genitiv","bei","Im Falle eines Brandes nicht den Aufzug benutzen."],
    ["Sollten Sie …","Falls Sie …","Sollten Sie Fragen haben, rufen Sie an."]
  ],
  scene:"Hören Sie ein Telefonat zwischen einem Kunden, Herrn Weiß, und einer Mitarbeiterin einer Autovermietung, Frau Kühn. Achten Sie auf die Bedingungen.",
  speakers:{A:"Herr Weiß",B:"Frau Kühn"},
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
    {title:"falls, sofern, vorausgesetzt dass",
     say:["Falls betont, dass etwas vielleicht passiert, aber nicht sicher ist: Falls es regnet, nehmen wir den Bus. Sofern ist formeller und bedeutet: nur unter dieser Bedingung. Vorausgesetzt, dass macht die Bedingung noch strenger. Alle drei schicken das Verb ans Ende."],
     ex:[["Falls du Zeit hast, ruf mich an.","In case you have time, call me."],["Sofern es eine Filiale gibt, ist das möglich.","Provided there's a branch, that's possible."],["Ich komme, vorausgesetzt, dass du fährst.","I'll come, provided that you drive."]]},
    {title:"es sei denn: außer wenn",
     say:["Es sei denn führt eine Ausnahme ein und bedeutet: außer wenn. Danach folgt ein Hauptsatz mit normaler Wortstellung, oder ein Nebensatz mit dass.",
          "Wir gehen spazieren, es sei denn, es regnet. Wir gehen nur dann nicht, wenn es regnet."],
     ex:[["Ich komme, es sei denn, ich muss arbeiten.","I'll come, unless I have to work."],["Wir berechnen einen Tag, es sei denn, Sie melden sich.","We'll charge a day, unless you get in touch."]]},
    {title:"Bedingung ohne wenn",
     say:["Man kann wenn weglassen. Dann steht das Verb auf Position eins: Hast du Zeit, komm vorbei. Besonders häufig in formellen Texten mit sollte: Sollten Sie Fragen haben, rufen Sie uns an. Das klingt höflich und professionell.",
          "Im Falle plus Genitiv ist die nominale Variante: Im Falle eines Unfalls, also wenn es einen Unfall gibt."],
     ex:[["Sollten Sie Fragen haben, melden Sie sich.","Should you have any questions, get in touch."],["Regnet es morgen, bleiben wir zu Hause.","If it rains tomorrow, we'll stay home."],["Im Falle eines Brandes Ruhe bewahren.","In case of fire, stay calm."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist es eine Bedingung, oder eine Ausnahme? Entscheiden Sie in der Pause.",
  decide:[
    ["Wir fahren morgen, es sei denn, es schneit.","Eine Ausnahme: außer wenn es schneit."],
    ["Falls es schneit, fahren wir nicht.","Eine Bedingung."],
    ["Ich helfe dir, sofern ich Zeit habe.","Eine Bedingung."],
    ["Er kommt immer pünktlich, es sei denn, der Zug hat Verspätung.","Eine Ausnahme."],
    ["Sollte es Probleme geben, rufen Sie an.","Eine Bedingung, ohne wenn."]
  ],
  produceIntro:"Jetzt Sie. Formulieren Sie den Satz mit dem Wort, das ich nenne.",
  produce:[
    ["Falls: Es regnet. Wir bleiben drin.","Falls es regnet, bleiben wir drin."],
    ["Es sei denn: Ich komme. Außer wenn ich arbeiten muss.","Ich komme, es sei denn, ich muss arbeiten."],
    ["Sollten: Wenn Sie Fragen haben, rufen Sie an.","Sollten Sie Fragen haben, rufen Sie an."],
    ["Sofern: Wir beginnen, wenn Sie einverstanden sind.","Sofern Sie einverstanden sind, beginnen wir."],
    ["Vorausgesetzt, dass: Ich komme mit, wenn du fährst.","Ich komme mit, vorausgesetzt, dass du fährst."]
  ],
  repeat:[
    ["Ja, sofern es dort eine Filiale gibt.","Yes, provided there's a branch there."],
    ["Es sei denn, Sie melden sich vorher.","Unless you get in touch beforehand."],
    ["Im Falle eines Unfalls zahlen Sie maximal fünfhundert Euro.","In case of an accident you pay a maximum of five hundred euros."],
    ["Vorausgesetzt, dass sie den Führerschein seit einem Jahr hat.","Provided that she's had her licence for a year."],
    ["Sollten Sie verhindert sein, können Sie kostenlos stornieren.","Should you be unable to come, you can cancel free of charge."]
  ],
  outro:[
    "Sehr gut. Falls, sofern und vorausgesetzt, dass für Bedingungen. Es sei denn für Ausnahmen. Und die elegante Bedingung ohne wenn: Sollten Sie Fragen haben …",
    "Formulieren Sie laut die Regeln für Ihre Wohnung oder Ihr Büro, mit allen vier Formen. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"'es sei denn' bedeutet…",o:["weil","außer wenn","obwohl"],a:1,why:"es sei denn = außer wenn."},
    {q:"Welche Form ist richtig?",o:["Sollten Sie Fragen haben, rufen Sie an.","Sollten Sie Fragen, haben Sie an.","Wenn sollten Sie Fragen haben, rufen Sie an."],a:0,why:"Bedingung ohne wenn: Verb auf Position 1."},
    {q:"Was kostet die Rückgabe in einer anderen Stadt?",o:["Nichts","Fünfzig Euro","Fünfhundert Euro"],a:1,why:"Eine Gebühr von fünfzig Euro."},
    {q:"Unter welcher Bedingung darf die Frau fahren?",o:["Sie muss über 25 sein","Sie muss den Führerschein seit einem Jahr haben","Sie muss extra zahlen"],a:1,why:"Vorausgesetzt, dass sie ihren Führerschein seit mindestens einem Jahr hat."},
    {q:"Bis wann kann man kostenlos stornieren?",o:["Bis 24 Stunden vorher","Bis eine Woche vorher","Gar nicht"],a:0,why:"Bis vierundzwanzig Stunden vorher kostenlos stornieren."},
    {say:"Sagen Sie ohne wenn: Wenn Sie Fragen haben, rufen Sie an. Beginnen Sie mit sollten.",de:"Sollten Sie Fragen haben, rufen Sie an."}
  ]
},
{
  id:"g-b2-futur2", n:7, level:"B2", kind:"grammar", title:"Er wird es vergessen haben: Futur II und Vermutungen", en:"Futur II: completed future and guesses about the past", topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Heute geht es um das Futur zwei: werden, Partizip zwei und haben oder sein. Bis Freitag werde ich den Bericht geschrieben haben.",
    "Ehrlich gesagt benutzen Muttersprachler es selten für die Zukunft. Viel häufiger dient es als Vermutung über die Vergangenheit: Er wird den Termin vergessen haben. Er hat den Termin wahrscheinlich vergessen."
  ],
  vocab:[
    ["werden … gemacht haben","Futur II mit haben","Bis morgen werde ich es geschafft haben."],
    ["werden … gegangen sein","Futur II mit sein","Sie wird schon nach Hause gegangen sein."],
    ["wohl, wahrscheinlich, sicher","Signalwörter für Vermutungen","Er wird wohl verschlafen haben."],
    ["bis dahin","bis zu diesem Zeitpunkt","Bis dahin werden wir umgezogen sein."],
    ["die Vermutung","Annahme, nicht sicher","Das ist nur eine Vermutung."]
  ],
  scene:"Hören Sie ein Gespräch in einem Büro. Die Kollegen Herr Roth und Frau Lindner warten auf einen Kollegen, der nicht kommt. Achten Sie auf werden plus Partizip plus haben oder sein.",
  speakers:{A:"Frau Lindner",B:"Herr Roth"},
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
    {title:"Bildung",
     say:["Futur zwei besteht aus werden, dem Partizip zwei und dem Infinitiv von haben oder sein. Werden steht auf Position zwei, Partizip und haben oder sein am Ende: Ich werde den Bericht geschrieben haben. Sie wird nach Hause gegangen sein."],
     ex:[["Ich werde es geschafft haben.","I will have managed it."],["Er wird angekommen sein.","He will have arrived."]]},
    {title:"Abgeschlossene Zukunft",
     say:["Für einen Zeitpunkt in der Zukunft, an dem etwas schon fertig ist: Bis Freitag werde ich die Präsentation fertig gemacht haben. Im Alltag sagt man oft einfach: Bis Freitag habe ich die Präsentation fertig gemacht. Das Perfekt mit Zeitangabe genügt."],
     ex:[["Bis Freitag werde ich alles erledigt haben.","By Friday I will have done everything."],["Bis Freitag habe ich alles erledigt.","By Friday I'll have done everything. (everyday)"]]},
    {title:"Vermutung über die Vergangenheit",
     say:["Die häufigste Funktion: eine Vermutung über etwas, das schon passiert ist. Er wird den Termin vergessen haben bedeutet: Ich vermute, er hat ihn vergessen. Oft mit wohl oder wahrscheinlich.",
          "Vergleichen Sie mit Futur eins: Er wird im Stau stehen, eine Vermutung über jetzt. Er wird im Stau gestanden haben, eine Vermutung über vorhin."],
     ex:[["Er wird wohl verschlafen haben.","He probably overslept."],["Sie wird schon gegangen sein.","She's probably already left."],["Er wird im Stau stehen.","He's probably stuck in traffic (now)."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist es eine Vermutung über jetzt, über die Vergangenheit, oder eine Aussage über die Zukunft? Entscheiden Sie in der Pause.",
  decide:[
    ["Er wird wohl krank sein.","Vermutung über jetzt."],
    ["Er wird wohl krank gewesen sein.","Vermutung über die Vergangenheit."],
    ["Bis Juni werden wir umgezogen sein.","Zukunft: dann ist es fertig."],
    ["Sie wird den Zug verpasst haben.","Vermutung über die Vergangenheit."],
    ["Er wird gerade im Meeting sitzen.","Vermutung über jetzt."]
  ],
  produceIntro:"Jetzt Sie. Formulieren Sie die Vermutung mit Futur zwei.",
  produce:[
    ["Er hat den Termin wahrscheinlich vergessen.","Er wird den Termin vergessen haben."],
    ["Sie ist wahrscheinlich schon nach Hause gegangen.","Sie wird schon nach Hause gegangen sein."],
    ["Er hat wahrscheinlich verschlafen.","Er wird verschlafen haben."],
    ["Mit schreiben: Bis Freitag ist der Bericht fertig.","Bis Freitag werde ich den Bericht geschrieben haben."]
  ],
  repeat:[
    ["Er wird den Termin vergessen haben.","He'll have forgotten the appointment."],
    ["Er wird im Stau gestanden haben.","He'll have been stuck in traffic."],
    ["Er wird die Nachricht noch nicht gelesen haben.","He probably hasn't read the message yet."],
    ["Bis Freitag werde ich die Präsentation fertig gemacht haben.","By Friday I'll have finished the presentation."],
    ["Das wird er sein.","That'll be him."]
  ],
  outro:[
    "Sehr gut. Futur zwei: werden plus Partizip plus haben oder sein. Selten für die Zukunft, oft für Vermutungen über die Vergangenheit.",
    "Ein Freund ist nicht zu Ihrer Party gekommen. Formulieren Sie laut fünf Vermutungen mit Futur zwei. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"'Er wird verschlafen haben' bedeutet…",o:["Er wird morgen verschlafen.","Er hat wahrscheinlich verschlafen.","Er schläft jetzt."],a:1,why:"Futur II = Vermutung über die Vergangenheit."},
    {q:"Ergänzen Sie: Sie wird schon nach Hause gegangen ___.",o:["haben","sein","werden"],a:1,why:"gehen → sein."},
    {q:"Warum kam Herr Graf wirklich zu spät?",o:["Er hat verschlafen","Er stand im Stau","Sein Zug ist ausgefallen"],a:2,why:"Sein Zug ist ausgefallen."},
    {q:"Was wird Frau Lindner bis Freitag gemacht haben?",o:["Die Zahlen geprüft","Die Präsentation fertig gemacht","Das Projekt abgeschlossen"],a:1,why:"Bis Freitag werde ich die Präsentation fertig gemacht haben."},
    {q:"Vermutung über JETZT:",o:["Er wird krank sein.","Er wird krank gewesen sein."],a:0,why:"Futur I = Vermutung über jetzt."},
    {say:"Formulieren Sie mit Futur II: Er hat den Termin wahrscheinlich vergessen.",de:"Er wird den Termin vergessen haben.",accept:["Er wird den Termin wohl vergessen haben."]}
  ]
},
{
  id:"g-b2-infinitiv-perfekt", n:8, level:"B2", kind:"grammar", title:"Froh, es geschafft zu haben: Infinitiv Perfekt und Passiv", en:"Perfect and passive infinitives", topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Heute geht es um besondere Infinitive. Sie kennen den normalen Infinitiv: machen. Es gibt aber auch den Infinitiv Perfekt: gemacht haben, gegangen sein. Und den Infinitiv Passiv: gemacht werden.",
    "Man braucht sie nach Modalverben und in Infinitivsätzen mit zu: Ich bin froh, die Prüfung bestanden zu haben. Das Projekt muss bis Montag abgeschlossen werden."
  ],
  vocab:[
    ["gemacht haben, gegangen sein","Infinitiv Perfekt","Ich freue mich, dich kennengelernt zu haben."],
    ["gemacht werden","Infinitiv Passiv","Das muss sofort erledigt werden."],
    ["froh sein","glücklich, erleichtert","Ich bin froh, das geschafft zu haben."],
    ["bedauern","etwas schade finden","Er bedauert, nicht gekommen zu sein."],
    ["behaupten","sagen, dass etwas so ist","Sie behauptet, ihn nie gesehen zu haben."],
    ["sich erinnern","im Gedächtnis haben","Ich erinnere mich, das gelesen zu haben."]
  ],
  scene:"Hören Sie ein Gespräch nach einer Prüfung. Zwei Studierende, Hannah und Yusuf, unterhalten sich. Achten Sie auf zu haben, zu sein und werden.",
  speakers:{A:"Hannah",B:"Yusuf"},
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
    {title:"Infinitiv Perfekt mit zu",
     say:["Wenn die Handlung im Infinitivsatz vor der Handlung im Hauptsatz liegt, braucht man den Infinitiv Perfekt: Partizip zwei plus zu haben oder zu sein.",
          "Ich bin froh, die Prüfung bestanden zu haben. Zuerst bestanden, jetzt froh. Er bedauert, nicht gekommen zu sein."],
     ex:[["Ich bin froh, dich getroffen zu haben.","I'm glad to have met you."],["Er bedauert, nicht gekommen zu sein.","He regrets not having come."],["Sie behauptet, ihn nie gesehen zu haben.","She claims never to have seen him."]]},
    {title:"Infinitiv Passiv nach Modalverben",
     say:["Nach Modalverben steht der Infinitiv Passiv, also Partizip zwei plus werden, am Ende: Die Hausarbeit muss geschrieben werden. Die Fragen dürfen nicht veröffentlicht werden."],
     ex:[["Das muss sofort erledigt werden.","That must be done immediately."],["Die Arbeit kann online abgegeben werden.","The paper can be submitted online."],["Hier darf nicht geraucht werden.","Smoking is not allowed here."]]},
    {title:"Infinitiv Passiv mit zu",
     say:["Auch mit zu gibt es das Passiv: Ich hoffe, eingeladen zu werden. Er hasst es, kritisiert zu werden. Und sogar die Kombination: Er ist froh, eingeladen worden zu sein. Diese Form ist selten, aber in Texten möglich."],
     ex:[["Ich hoffe, eingeladen zu werden.","I hope to be invited."],["Niemand mag es, unterbrochen zu werden.","Nobody likes being interrupted."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Passiert die Handlung im Infinitiv vorher, oder gleichzeitig beziehungsweise danach? Entscheiden Sie in der Pause.",
  decide:[
    ["Ich bin froh, die Prüfung bestanden zu haben.","Vorher: zu haben."],
    ["Ich hoffe, die Prüfung zu bestehen.","Danach: normaler Infinitiv."],
    ["Er bedauert, so spät gekommen zu sein.","Vorher: zu sein."],
    ["Sie behauptet, die Fragen gesehen zu haben.","Vorher."],
    ["Ich versuche, pünktlich zu sein.","Gleichzeitig oder danach."]
  ],
  produceIntro:"Jetzt Sie. Formulieren Sie den Satz um.",
  produce:[
    ["Ich bin froh, dass ich die Prüfung bestanden habe. Mit zu.","Ich bin froh, die Prüfung bestanden zu haben."],
    ["Er bedauert, dass er nicht gekommen ist. Mit zu.","Er bedauert, nicht gekommen zu sein."],
    ["Man muss die Arbeit bis März abgeben. Im Passiv.","Die Arbeit muss bis März abgegeben werden."],
    ["Man darf hier nicht rauchen. Im Passiv.","Hier darf nicht geraucht werden."],
    ["Ich hoffe, dass man mich einlädt. Mit zu.","Ich hoffe, eingeladen zu werden."]
  ],
  repeat:[
    ["Ich bin froh, die Prüfung hinter mir zu haben.","I'm glad to have the exam behind me."],
    ["Ich bedaure, nicht früher angefangen zu haben.","I regret not having started earlier."],
    ["Die Hausarbeit muss noch geschrieben werden.","The term paper still has to be written."],
    ["Sie behauptet, die Fragen gesehen zu haben.","She claims to have seen the questions."],
    ["Lass uns feiern, die Prüfung überlebt zu haben!","Let's celebrate surviving the exam!"]
  ],
  outro:[
    "Ausgezeichnet. Infinitiv Perfekt: Partizip plus zu haben oder zu sein, für Handlungen vorher. Infinitiv Passiv: Partizip plus werden, nach Modalverben oder mit zu.",
    "Erzählen Sie laut von einer Prüfung oder einem Projekt: worüber Sie froh sind, was Sie bedauern und was noch gemacht werden muss. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Ergänzen Sie: Ich bin froh, die Prüfung bestanden ___.",o:["zu haben","zu sein","haben"],a:0,why:"Vorher: Infinitiv Perfekt."},
    {q:"Ergänzen Sie: Er bedauert, nicht gekommen ___.",o:["zu haben","zu sein","zu werden"],a:1,why:"kommen → sein."},
    {q:"Ergänzen Sie: Die Arbeit muss bis März abgegeben ___.",o:["sein","werden","haben"],a:1,why:"Modalverb + Infinitiv Passiv."},
    {q:"Was behauptet Lena?",o:["Die Fragen vorher gesehen zu haben","Die Prüfung nicht bestanden zu haben","Die ganze Nacht gelernt zu haben"],a:0,why:"Lena behauptet, die Prüfungsfragen vorher gesehen zu haben."},
    {q:"Was bedauert Hannah?",o:["Nicht früher angefangen zu haben","Zu viel geschlafen zu haben","Nicht zur Party gegangen zu sein"],a:0,why:"Ich bedaure, nicht früher angefangen zu haben."},
    {say:"Sagen Sie mit zu: Ich bin froh, dass ich die Prüfung bestanden habe.",de:"Ich bin froh, die Prüfung bestanden zu haben."}
  ]
},
{
  id:"g-b2-relativ-wer-was", n:9, level:"B2", kind:"grammar", title:"Wer rastet, der rostet: Relativsätze mit wer, was und wo", en:"Relative clauses with wer, was, wo and wo(r)-", topic:"Grammar · Sentence structure",
  intro:[
    "Willkommen! Relativsätze mit der, die, das kennen Sie. Heute lernen Sie die Relativsätze mit wer, was, wo und wo plus Präposition, also worüber, womit, woran.",
    "Diese Formen braucht man, wenn es kein konkretes Nomen gibt, auf das man sich beziehen kann: Wer rastet, der rostet. Alles, was du sagst. Das Beste, was mir passiert ist."
  ],
  vocab:[
    ["Wer …, (der) …","jede Person, die","Wer mitmachen will, muss sich anmelden."],
    ["alles, was","alle Dinge, die","Alles, was er sagt, stimmt."],
    ["das Beste, was","Superlativ + was","Das ist das Beste, was ich je gegessen habe."],
    ["…, was …","bezieht sich auf den ganzen Satz","Er kam pünktlich, was mich überraschte."],
    ["wo, wohin, woher","Relativsatz für Orte","Die Stadt, wo ich geboren bin."],
    ["worüber, woran, womit","was + Präposition","Das ist etwas, worüber ich mich freue."]
  ],
  scene:"Hören Sie eine Rede auf einer Abschiedsfeier. Die Kollegin Frau Petersen geht in Rente, ihr Chef Herr Albers hält eine kurze Rede. Achten Sie auf wer, was und wo.",
  speakers:{A:"Herr Albers",B:"Frau Petersen"},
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
    {title:"wer und was ohne Bezugswort",
     say:["Wer bedeutet: jede Person, die. Der Hauptsatz beginnt oft mit der, wenn man es betonen will: Wer mit Ihnen gearbeitet hat, der wird Sie vermissen. Was bedeutet: jede Sache, die."],
     ex:[["Wer zu spät kommt, muss draußen warten.","Whoever comes late has to wait outside."],["Was du heute kannst besorgen, das verschiebe nicht auf morgen.","Don't put off till tomorrow what you can do today."]]},
    {title:"was nach alles, nichts, etwas, das Beste",
     say:["Nach alles, nichts, etwas, vieles, manches und nach Superlativen wie das Beste, das Schönste steht was, nicht das: Alles, was ich weiß. Das Schönste, was Sie uns hinterlassen.",
          "Was kann sich auch auf einen ganzen Satz beziehen: Er kam pünktlich, was mich überraschte."],
     ex:[["Alles, was ich weiß, habe ich von ihr.","Everything I know I learned from her."],["Es gibt nichts, was sie nicht kann.","There's nothing she can't do."],["Er hat sich entschuldigt, was ich gut fand.","He apologised, which I liked."]]},
    {title:"wo und wo plus Präposition",
     say:["Für Orte kann man wo, wohin und woher benutzen: die Abteilung, wo …; Portugal, wohin ich wollte.",
          "Wenn das Verb eine Präposition braucht und sich auf was, etwas oder einen ganzen Satz bezieht, nimmt man wo plus Präposition: etwas, womit ich nicht gerechnet habe; vieles, woran ich mich erinnere."],
     ex:[["die Stadt, wo ich wohne","the city where I live"],["Das ist etwas, worüber ich mich freue.","That's something I'm happy about."],["Es gibt vieles, woran ich mich erinnere.","There's a lot I remember."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: das, oder was? Entscheiden Sie in der Pause.",
  decide:[
    ["Das ist das Buch, … ich gelesen habe.","Konkretes Nomen: das."],
    ["Das ist alles, … ich weiß.","Nach alles: was."],
    ["Das ist das Beste, … mir passiert ist.","Nach Superlativ: was."],
    ["Er kam pünktlich, … mich überraschte.","Bezieht sich auf den ganzen Satz: was."],
    ["Das Haus, … dort steht, ist alt.","Konkretes Nomen: das."]
  ],
  produceIntro:"Jetzt Sie. Sagen Sie es auf Deutsch.",
  produce:[
    ["Everything he says is true.","Alles, was er sagt, stimmt."],
    ["That's the best thing I've ever eaten.","Das ist das Beste, was ich je gegessen habe."],
    ["Whoever wants to join must register.","Wer mitmachen will, muss sich anmelden."],
    ["That's something I'm happy about.","Das ist etwas, worüber ich mich freue."],
    ["He came on time, which surprised me.","Er kam pünktlich, was mich überraschte."]
  ],
  repeat:[
    ["Wer Frau Petersen kennt, weiß das.","Whoever knows Ms Petersen knows that."],
    ["Alles, was ich weiß, habe ich von ihr gelernt.","Everything I know I learned from her."],
    ["Das Schönste, was Sie hinterlassen, ist Ihr Humor.","The nicest thing you leave behind is your humour."],
    ["Das ist etwas, womit ich nicht gerechnet habe.","That's something I didn't expect."],
    ["Portugal, wohin ich schon immer wollte.","Portugal, where I always wanted to go."]
  ],
  outro:[
    "Sehr gut. Wer und was ohne Bezugswort; was nach alles, nichts, etwas und Superlativen; was für ganze Sätze; wo für Orte; und wo plus Präposition.",
    "Halten Sie laut eine kurze Rede für eine Person, die Sie schätzen, mit wer, alles was und das Beste, was. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Ergänzen Sie: Das ist alles, ___ ich weiß.",o:["das","was","wer"],a:1,why:"Nach alles: was."},
    {q:"Ergänzen Sie: ___ zu spät kommt, muss warten.",o:["Der","Wer","Was"],a:1,why:"Jede Person, die: wer."},
    {q:"Wohin fährt Frau Petersen?",o:["Nach Spanien","Nach Portugal","Nach Italien"],a:1,why:"Ich fahre nämlich nach Portugal."},
    {q:"Wo sind laut Frau Petersen die besten Ideen entstanden?",o:["In Meetings","In den Kaffeepausen","Zu Hause"],a:1,why:"Die Kaffeepausen, wo die besten Ideen entstanden sind."},
    {q:"Ergänzen Sie: Das ist etwas, ___ ich mich freue.",o:["über das","worüber","was"],a:1,why:"etwas + Präposition: wo(r) + Präposition."},
    {say:"Sagen Sie auf Deutsch: Everything he says is true.",de:"Alles, was er sagt, stimmt.",accept:["Alles, was er sagt, ist wahr."]}
  ]
},
{
  id:"g-b2-praep-genitiv", n:10, level:"B2", kind:"grammar", title:"Aufgrund, innerhalb, laut: Präpositionen mit Genitiv", en:"Prepositions with the genitive", topic:"Grammar · Prepositions",
  intro:[
    "Willkommen! Wegen, trotz und während kennen Sie. Auf B2-Niveau kommen viele weitere Präpositionen mit Genitiv dazu. Sie hören sie ständig in Nachrichten, Briefen und Ansagen.",
    "Aufgrund, infolge, innerhalb, außerhalb, oberhalb, unterhalb, statt, anstelle, laut, mithilfe und bezüglich. Hören Sie die Nachrichten."
  ],
  vocab:[
    ["aufgrund, infolge","wegen, als Folge von","Aufgrund des Sturms fallen Züge aus."],
    ["innerhalb, außerhalb","zeitlich oder räumlich drinnen oder draußen","Innerhalb einer Woche."],
    ["oberhalb, unterhalb","über, unter","Oberhalb des Dorfes liegt eine Burg."],
    ["statt, anstelle","als Ersatz für","Statt eines Briefes schrieb er eine Mail."],
    ["laut","nach Angaben von","Laut Polizei gab es keine Verletzten."],
    ["mithilfe","mit der Hilfe von","Mithilfe einer App fand er den Weg."],
    ["bezüglich","was … betrifft","Bezüglich Ihrer Anfrage …"]
  ],
  scene:"Hören Sie eine Nachrichtensendung im Radio. Achten Sie auf die Präpositionen mit Genitiv.",
  speakers:{A:"Sprecherin",B:"Reporter"},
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
    {title:"Grund und Folge",
     say:["Aufgrund und infolge sind formeller als wegen. Aufgrund nennt den Grund, infolge betont die Folge eines Ereignisses. Laut bedeutet: nach Angaben von, und steht oft ohne Artikel: laut Polizei, laut Deutscher Bahn."],
     ex:[["Aufgrund des Sturms fallen Züge aus.","Due to the storm, trains are cancelled."],["Infolge des Unwetters stürzten Bäume um.","As a result of the storm, trees fell."],["Laut Polizei gab es keine Verletzten.","According to the police, there were no injuries."]]},
    {title:"Ort und Zeit",
     say:["Innerhalb und außerhalb funktionieren räumlich und zeitlich: innerhalb der Stadt, innerhalb einer Woche. Oberhalb und unterhalb sind räumlich: oberhalb des Dorfes.",
          "Wenn kein Artikel da ist, benutzt man oft von: innerhalb von zwei Wochen."],
     ex:[["Innerhalb einer Woche erhalten Sie eine Antwort.","You'll receive an answer within a week."],["Außerhalb der Öffnungszeiten ist geschlossen.","Closed outside opening hours."],["innerhalb von zwei Tagen","within two days"]]},
    {title:"Ersatz, Mittel, Thema",
     say:["Statt und anstelle: als Ersatz. Mithilfe: mit der Hilfe von. Bezüglich: was … betrifft, sehr typisch für formelle Briefe: Bezüglich Ihrer Anfrage vom fünften März …"],
     ex:[["Statt eines Autos kaufte er ein Lastenrad.","Instead of a car, he bought a cargo bike."],["Mithilfe einer App fand er den Weg.","With the help of an app, he found the way."],["Bezüglich Ihrer Anfrage teilen wir mit …","Regarding your enquiry, we inform you …"]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Nennt die Präposition einen Grund, einen Ort oder eine Zeit, oder eine Quelle? Entscheiden Sie in der Pause.",
  decide:[
    ["Aufgrund des Streiks fällt der Unterricht aus.","Ein Grund."],
    ["Laut Wetterbericht wird es morgen sonnig.","Eine Quelle."],
    ["Innerhalb einer Stunde war alles vorbei.","Eine Zeit."],
    ["Außerhalb der Stadt ist es ruhiger.","Ein Ort."],
    ["Infolge der Krise stiegen die Preise.","Ein Grund oder eine Folge."]
  ],
  produceIntro:"Jetzt Sie. Formulieren Sie den Satz mit der Präposition, die ich nenne.",
  produce:[
    ["Aufgrund: Wegen des Sturms fallen Züge aus.","Aufgrund des Sturms fallen Züge aus."],
    ["Laut: Die Polizei sagt, es gab keine Verletzten.","Laut Polizei gab es keine Verletzten."],
    ["Innerhalb: in einer Woche, eine Antwort erhalten.","Innerhalb einer Woche erhalten Sie eine Antwort."],
    ["Statt: Er kaufte kein Auto, sondern ein Fahrrad.","Statt eines Autos kaufte er ein Fahrrad."],
    ["Mithilfe: Er fand den Weg mit einer App.","Mithilfe einer App fand er den Weg."]
  ],
  repeat:[
    ["Aufgrund des Sturms fallen zahlreiche Züge aus.","Due to the storm, many trains are cancelled."],
    ["Laut Deutscher Bahn ist der Verkehr eingestellt.","According to Deutsche Bahn, services are suspended."],
    ["Infolge des Unwetters stürzten Bäume auf die Gleise.","As a result of the storm, trees fell on the tracks."],
    ["Außerhalb des Zentrums ist der Verkehr zusammengebrochen.","Outside the centre, traffic has collapsed."],
    ["Innerhalb der nächsten Stunden soll der Sturm nachlassen.","Within the next few hours the storm should ease."]
  ],
  outro:[
    "Sehr gut. Aufgrund und infolge für Gründe, innerhalb und außerhalb für Ort und Zeit, statt und anstelle für Ersatz, laut für Quellen, mithilfe und bezüglich.",
    "Sprechen Sie laut eine kurze Nachrichtenmeldung über ein Ereignis in Ihrer Stadt, mit mindestens fünf dieser Präpositionen. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Ergänzen Sie: ___ des Sturms fallen Züge aus.",o:["Aufgrund","Laut","Innerhalb"],a:0,why:"Grund: aufgrund."},
    {q:"Ergänzen Sie: Sie erhalten ___ einer Woche eine Antwort.",o:["außerhalb","innerhalb","oberhalb"],a:1,why:"Zeit: innerhalb."},
    {q:"Zwischen welchen Städten ist der Fernverkehr eingestellt?",o:["Hamburg und Berlin","München und Berlin","Hamburg und Bremen"],a:0,why:"Zwischen Hamburg und Berlin."},
    {q:"Wie wurden die Wanderer gerettet?",o:["Mit einem Boot","Mithilfe eines Hubschraubers","Mit einem Bus"],a:1,why:"Mithilfe eines Hubschraubers."},
    {q:"'laut Polizei' bedeutet…",o:["die Polizei ist laut","nach Angaben der Polizei","wegen der Polizei"],a:1,why:"laut = nach Angaben von."},
    {say:"Sagen Sie mit aufgrund: Wegen des Sturms fallen Züge aus.",de:"Aufgrund des Sturms fallen Züge aus."}
  ]
},
{
  id:"g-b2-nvv", n:11, level:"B2", kind:"grammar", title:"Eine Entscheidung treffen: Nomen-Verb-Verbindungen", en:"Noun-verb collocations", topic:"Grammar · Vocabulary",
  intro:[
    "Willkommen! Im Deutschen sagt man nicht eine Entscheidung machen, sondern eine Entscheidung treffen. Nicht eine Frage fragen, sondern eine Frage stellen.",
    "Solche festen Verbindungen aus Nomen und Verb nennt man Nomen-Verb-Verbindungen. Auf B2-Niveau sollten Sie die wichtigsten sicher beherrschen. Lernen Sie sie immer als Paar."
  ],
  vocab:[
    ["eine Entscheidung treffen","entscheiden","Wir müssen bald eine Entscheidung treffen."],
    ["eine Frage stellen","fragen","Darf ich Ihnen eine Frage stellen?"],
    ["Rücksicht nehmen auf","rücksichtsvoll sein","Bitte nehmen Sie Rücksicht auf die Nachbarn."],
    ["in Anspruch nehmen","nutzen","Ich möchte die Beratung in Anspruch nehmen."],
    ["zur Verfügung stehen","verfügbar sein","Ich stehe Ihnen gern zur Verfügung."],
    ["Kritik üben an","kritisieren","Sie übte Kritik an dem Plan."],
    ["einen Vorschlag machen","vorschlagen","Darf ich einen Vorschlag machen?"],
    ["in Frage kommen","möglich sein","Das kommt nicht in Frage!"]
  ],
  scene:"Hören Sie eine Teambesprechung. Die Teamleiterin Frau Yıldız und ihre Kollegen Max und Sandra diskutieren über einen Umzug des Büros. Achten Sie auf die Nomen-Verb-Verbindungen.",
  speakers:{A:"Frau Yıldız",B:"Max",C:"Sandra"},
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
    {title:"Was sind Nomen-Verb-Verbindungen?",
     say:["Ein Nomen trägt die Bedeutung, das Verb ist fast leer: eine Entscheidung treffen bedeutet einfach entscheiden. Oft gibt es ein einfaches Verb mit derselben Bedeutung, aber die Verbindung klingt formeller und ist in Beruf und Medien sehr häufig."],
     ex:[["eine Entscheidung treffen = entscheiden","to make a decision"],["eine Frage stellen = fragen","to ask a question"],["einen Vorschlag machen = vorschlagen","to make a suggestion"]]},
    {title:"Die häufigsten Verben",
     say:["Die typischen Verben sind treffen, stellen, nehmen, machen, üben, stehen, kommen, bringen und geben. Achten Sie auf die Präposition: Rücksicht nehmen auf, Kritik üben an, Kontakt aufnehmen mit."],
     ex:[["Rücksicht nehmen auf","to show consideration for"],["Kontakt aufnehmen mit","to get in touch with"],["Bescheid geben","to let someone know"]]},
    {title:"Feste Ausdrücke mit Präposition",
     say:["Manche Verbindungen enthalten eine Präposition und haben eine eigene Bedeutung: zur Verfügung stehen, verfügbar sein; in Frage kommen, möglich sein; in Anspruch nehmen, nutzen. Das kommt nicht in Frage ist ein sehr starkes Nein."],
     ex:[["Ich stehe Ihnen zur Verfügung.","I'm at your disposal."],["Das kommt nicht in Frage!","That's out of the question!"],["Sie können die Beratung in Anspruch nehmen.","You can make use of the advice service."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist die Verbindung richtig oder falsch? Entscheiden Sie in der Pause.",
  decide:[
    ["eine Entscheidung machen","Falsch: eine Entscheidung treffen."],
    ["eine Frage stellen","Richtig."],
    ["Rücksicht geben auf","Falsch: Rücksicht nehmen auf."],
    ["einen Vorschlag machen","Richtig."],
    ["Kritik üben an","Richtig."],
    ["eine Frage fragen","Falsch: eine Frage stellen."]
  ],
  produceIntro:"Jetzt Sie. Ersetzen Sie das Verb durch eine Nomen-Verb-Verbindung.",
  produce:[
    ["Wir müssen bald entscheiden.","Wir müssen bald eine Entscheidung treffen."],
    ["Darf ich Sie etwas fragen?","Darf ich Ihnen eine Frage stellen?"],
    ["Sie kritisierte den Plan.","Sie übte Kritik an dem Plan."],
    ["Darf ich etwas vorschlagen?","Darf ich einen Vorschlag machen?"],
    ["Ich bin für Fragen verfügbar.","Ich stehe für Fragen zur Verfügung."]
  ],
  repeat:[
    ["Wir müssen heute eine Entscheidung treffen.","We have to make a decision today."],
    ["Darf ich eine Frage stellen?","May I ask a question?"],
    ["Wir sollten Rücksicht auf die Kollegen nehmen.","We should show consideration for our colleagues."],
    ["Das kommt für mich nicht in Frage.","That's out of the question for me."],
    ["Ich stehe gern zur Verfügung.","I'm happy to help."]
  ],
  outro:[
    "Ausgezeichnet. Nomen-Verb-Verbindungen immer als Paar lernen: eine Entscheidung treffen, eine Frage stellen, Rücksicht nehmen auf, zur Verfügung stehen, in Frage kommen.",
    "Sie sind in einer Besprechung: Machen Sie laut einen Vorschlag, üben Sie Kritik und treffen Sie eine Entscheidung. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Ergänzen Sie: eine Entscheidung ___",o:["machen","treffen","geben"],a:1,why:"eine Entscheidung treffen."},
    {q:"Ergänzen Sie: eine Frage ___",o:["fragen","stellen","machen"],a:1,why:"eine Frage stellen."},
    {q:"Was kritisiert Sandra?",o:["Das Budget","Den Standort des neuen Büros","Die Teamleiterin"],a:1,why:"Ich möchte Kritik am Standort üben."},
    {q:"Welchen Vorschlag macht Frau Yıldız?",o:["Mehr Homeoffice-Tage","Ein größeres Büro","Einen späteren Umzug"],a:0,why:"Wir könnten mehr Homeoffice-Tage anbieten."},
    {q:"'Das kommt nicht in Frage' bedeutet…",o:["Das ist eine gute Frage.","Das ist absolut unmöglich.","Das ist unklar."],a:1,why:"in Frage kommen = möglich sein; nicht = auf keinen Fall."},
    {say:"Sagen Sie mit Nomen-Verb-Verbindung: Wir müssen bald entscheiden.",de:"Wir müssen bald eine Entscheidung treffen."}
  ]
},
{
  id:"g-b2-es", n:12, level:"B2", kind:"grammar", title:"Es regnet, es gibt, es lohnt sich: die Funktionen von es", en:"The many functions of es", topic:"Grammar · Pronouns",
  intro:[
    "Willkommen! Heute geht es um ein kleines, aber sehr vielseitiges Wort: es. Es ist nicht nur ein Pronomen für das Kind oder das Buch.",
    "Es steht als festes Subjekt bei Wetter und Zeit, in festen Ausdrücken wie es gibt, als Platzhalter am Satzanfang, und als Verweis auf einen Nebensatz. Hören Sie, wie oft es in einem ganz normalen Gespräch vorkommt."
  ],
  vocab:[
    ["es regnet, es ist kalt","Wetter","Es regnet seit Stunden."],
    ["es gibt + Akkusativ","existiert","Es gibt hier ein gutes Café."],
    ["es geht um","das Thema ist","Worum geht es?"],
    ["es lohnt sich","es ist sinnvoll","Es lohnt sich, früh zu buchen."],
    ["es kommt darauf an","es hängt davon ab","Es kommt darauf an, wie viel Zeit wir haben."],
    ["Es + Verb + Subjekt","Platzhalter am Satzanfang","Es kamen viele Gäste."],
    ["Ich finde es gut, dass …","Verweis auf einen Nebensatz","Ich finde es gut, dass du kommst."]
  ],
  scene:"Hören Sie ein Gespräch zwischen zwei Freunden, Felix und Carla, die einen Ausflug planen. Achten Sie auf jedes es.",
  speakers:{A:"Carla",B:"Felix"},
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
    {title:"Es als festes Subjekt",
     say:["Bei Wetter, Zeit und vielen festen Ausdrücken ist es ein Subjekt ohne eigene Bedeutung: es regnet, es ist spät, es gibt, es geht um, es geht mir gut, es kommt darauf an, es lohnt sich, es fällt mir schwer. Dieses es kann nie wegfallen."],
     ex:[["Es gibt hier ein gutes Café.","There's a good café here."],["Worum geht es?","What's it about?"],["Es fällt mir schwer.","I find it difficult."]]},
    {title:"Es als Platzhalter",
     say:["Am Satzanfang kann es die Position eins füllen, damit das eigentliche Subjekt nach hinten kommt. Das klingt erzählend oder betont Neues: Es kamen viele Gäste. Das Verb richtet sich nach dem echten Subjekt: Es haben zwei Kollegen gefragt.",
          "Sobald etwas anderes auf Position eins steht, verschwindet dieses es: Gestern kamen viele Gäste."],
     ex:[["Es kamen viele Gäste.","Many guests came."],["Gestern kamen viele Gäste.","Many guests came yesterday."],["Es haben zwei Kollegen gefragt.","Two colleagues have asked."]]},
    {title:"Es als Verweis auf einen Nebensatz",
     say:["Es kann auf einen dass-Satz oder einen Infinitivsatz vorausweisen: Ich finde es schön, dass wir etwas zusammen machen. Es ist wichtig, pünktlich zu sein. Wenn der Nebensatz am Anfang steht, fällt es weg: Dass du kommst, finde ich schön."],
     ex:[["Ich finde es gut, dass du kommst.","I think it's good that you're coming."],["Es ist wichtig, genug zu schlafen.","It's important to sleep enough."],["Dass du kommst, finde ich gut.","That you're coming, I think is good."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist dieses es ein Pronomen für ein konkretes Ding, oder ein grammatisches es ohne eigene Bedeutung? Entscheiden Sie in der Pause.",
  decide:[
    ["Wo ist das Buch? Es liegt auf dem Tisch.","Pronomen für das Buch."],
    ["Es regnet.","Grammatisches es."],
    ["Es gibt keine Milch mehr.","Grammatisches es."],
    ["Das Kind schläft. Es ist müde.","Pronomen für das Kind."],
    ["Es lohnt sich nicht.","Grammatisches es."]
  ],
  produceIntro:"Jetzt Sie. Sagen Sie es auf Deutsch.",
  produce:[
    ["There's a good café here.","Es gibt hier ein gutes Café."],
    ["It depends on the weather.","Es kommt auf das Wetter an."],
    ["It's worth booking early.","Es lohnt sich, früh zu buchen."],
    ["What's it about?","Worum geht es?"],
    ["I think it's good that you're coming. (du)","Ich finde es gut, dass du kommst."]
  ],
  repeat:[
    ["Es kommt darauf an, wie das Wetter wird.","It depends on what the weather is like."],
    ["Es gibt dort eine tolle Hütte.","There's a great hut there."],
    ["Lohnt es sich, so weit zu fahren?","Is it worth travelling so far?"],
    ["Es fällt ihr schwer, freizunehmen.","She finds it hard to take time off."],
    ["Es haben noch zwei Kollegen gefragt.","Two more colleagues have asked."]
  ],
  outro:[
    "Sehr gut. Es als festes Subjekt, als Platzhalter am Satzanfang und als Verweis auf einen Nebensatz. Und: es gibt, es geht um, es kommt darauf an, es lohnt sich.",
    "Planen Sie laut einen Ausflug und benutzen Sie mindestens sechs Ausdrücke mit es. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Ergänzen Sie: ___ gibt hier ein gutes Café.",o:["Das","Es","Er"],a:1,why:"es gibt."},
    {q:"Welcher Satz ist richtig?",o:["Gestern es kamen viele Gäste.","Es kamen gestern viele Gäste.","Es kam gestern viele Gäste."],a:1,why:"Platzhalter-es; Verb nach dem echten Subjekt (Plural)."},
    {q:"Wie lange dauert die Zugfahrt in die Berge?",o:["Eine Stunde","Fast drei Stunden","Fünf Stunden"],a:1,why:"Es sind fast drei Stunden mit dem Zug."},
    {q:"Warum kommt Carlas Schwester nicht mit?",o:["Sie ist krank","Sie muss arbeiten","Sie mag die Berge nicht"],a:1,why:"Sie muss arbeiten."},
    {q:"'Es kommt darauf an' bedeutet…",o:["Es kommt an.","Es hängt davon ab.","Es ist angekommen."],a:1,why:"es kommt darauf an = it depends."},
    {say:"Sagen Sie auf Deutsch: It's worth booking early.",de:"Es lohnt sich, früh zu buchen."}
  ]
},
{
  id:"g-b2-modalpartikeln", n:13, level:"B2", kind:"grammar", title:"Ja, doch, mal, eben: Modalpartikeln", en:"Modal particles in spoken German", topic:"Grammar · Spoken German",
  intro:[
    "Willkommen! Heute geht es um die kleinen Wörter, die gesprochenes Deutsch lebendig machen: ja, doch, mal, denn, eben, halt, eigentlich, wohl, schon.",
    "Sie verändern nicht den Inhalt, sondern die Stimmung eines Satzes. Komm mal her klingt freundlicher als komm her. Das ist doch klar klingt ungeduldiger als das ist klar. Wer sie richtig benutzt, klingt sofort natürlicher."
  ],
  vocab:[
    ["mal","macht Bitten freundlicher","Kannst du mal kurz helfen?"],
    ["denn","macht Fragen interessiert oder freundlich","Was machst du denn hier?"],
    ["ja","bekannte Information, oder Überraschung","Das weißt du ja. Das ist ja toll!"],
    ["doch","Widerspruch, Erinnerung, Ungeduld","Das habe ich dir doch gesagt!"],
    ["eben, halt","so ist es, man kann nichts ändern","Das ist halt so."],
    ["eigentlich","übrigens, im Grunde","Wie heißt du eigentlich?"],
    ["schon","Beruhigung, Einschränkung","Das wird schon klappen."]
  ],
  scene:"Hören Sie ein Gespräch zwischen zwei Mitbewohnern, Tim und Jule, am Morgen. Achten Sie auf die Modalpartikeln.",
  speakers:{A:"Jule",B:"Tim"},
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
    {title:"mal und denn: freundlicher",
     say:["Mal macht Aufforderungen und Bitten weicher und freundlicher: Kannst du mal helfen? Zeig mal. Denn in Fragen zeigt Interesse oder Überraschung: Was machst du denn hier? Wie geht es dir denn?",
          "Ohne diese Partikeln klingen solche Sätze im Gespräch oft zu direkt."],
     ex:[["Kannst du mal kurz kommen?","Could you come here for a sec?"],["Was ist denn los?","What's the matter?"],["Wo warst du denn?","Where were you, then?"]]},
    {title:"ja und doch: geteiltes Wissen",
     say:["Ja zeigt, dass beide die Information schon kennen: Das hast du ja erzählt. Betont drückt ja Überraschung aus: Das ist ja toll!",
          "Doch erinnert an etwas, das der andere wissen sollte, oft mit leichtem Vorwurf: Heute ist doch mein Gespräch! In Aufforderungen macht doch ungeduldig oder ermutigend: Komm doch mit!"],
     ex:[["Das weißt du ja.","You know that, of course."],["Das ist ja unglaublich!","That's unbelievable!"],["Ich habe es dir doch gesagt!","I told you!"],["Komm doch mit!","Why don't you come along!"]]},
    {title:"eben, halt, schon, eigentlich",
     say:["Eben und halt bedeuten: So ist es, man kann nichts ändern. Halt ist eher süddeutsch und umgangssprachlich. Schon beruhigt: Das wird schon klappen. Eigentlich in Fragen bedeutet übrigens: Wie heißt du eigentlich?"],
     ex:[["Das ist halt so.","That's just the way it is."],["Dann rufst du eben an.","Then just call."],["Das wird schon gut gehen.","It'll be fine."],["Wann musst du eigentlich los?","When do you actually have to leave?"]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Klingt der Satz freundlich, beruhigend oder ungeduldig? Entscheiden Sie in der Pause.",
  decide:[
    ["Kannst du mal helfen?","Freundlich: mal."],
    ["Das habe ich dir doch schon dreimal gesagt!","Ungeduldig: doch."],
    ["Keine Sorge, das wird schon.","Beruhigend: schon."],
    ["Was machst du denn hier?","Freundlich interessiert, oder überrascht: denn."],
    ["Mach doch endlich die Tür zu!","Ungeduldig: doch endlich."]
  ],
  produceIntro:"Jetzt Sie. Machen Sie den Satz natürlicher mit der Partikel, die ich nenne.",
  produce:[
    ["Mal: Kannst du mir helfen?","Kannst du mir mal helfen?"],
    ["Denn: Was ist los?","Was ist denn los?"],
    ["Doch: Komm mit!","Komm doch mit!"],
    ["Schon: Das wird klappen.","Das wird schon klappen."],
    ["Halt: Das ist so.","Das ist halt so."]
  ],
  repeat:[
    ["Was machst du denn so früh hier?","What are you doing here so early?"],
    ["Heute ist doch mein Vorstellungsgespräch!","Today's my interview, remember!"],
    ["Kannst du mal schauen?","Could you have a look?"],
    ["Dann ist das halt so.","Then that's just how it is."],
    ["Das wird schon klappen.","It'll work out."]
  ],
  outro:[
    "Sehr gut. Mal und denn machen freundlicher, ja und doch beziehen sich auf geteiltes Wissen, eben und halt akzeptieren, schon beruhigt, und eigentlich bedeutet übrigens.",
    "Hören Sie bei Ihrem nächsten deutschen Podcast genau auf diese Wörter. Und jetzt: Bitten Sie laut drei Personen um Hilfe, mit mal, doch und denn. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Freundlichere Bitte:",o:["Hilf mir!","Kannst du mir mal helfen?","Du hilfst mir."],a:1,why:"mal macht die Bitte weicher."},
    {q:"'Das ist halt so' bedeutet…",o:["Das ist sehr wichtig.","Daran kann man nichts ändern.","Das stimmt nicht."],a:1,why:"halt = so ist es eben."},
    {q:"Was hat Tim heute?",o:["Eine Prüfung","Ein Vorstellungsgespräch","Einen Arzttermin"],a:1,why:"Heute ist doch mein Vorstellungsgespräch!"},
    {q:"Welche Bahn soll Tim nehmen?",o:["Um neun","Um zehn","Um halb zehn"],a:0,why:"Nimm lieber die Bahn um neun."},
    {q:"'Heute ist doch mein Gespräch!' — doch zeigt hier…",o:["eine Frage","eine Erinnerung an Bekanntes","eine Verneinung"],a:1,why:"doch erinnert an etwas, das man wissen sollte."},
    {say:"Machen Sie den Satz natürlicher mit denn: Was ist los?",de:"Was ist denn los?"}
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_B2);
if (typeof module !== "undefined") module.exports = GRAMMAR_B2;
