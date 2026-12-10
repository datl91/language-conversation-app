/* C1 grammar classes (the rest of the C1 inventory; German narrator; see grammar-classes.js for the format). */
const GRAMMAR_C1 = [
{
  id:"g-c1-korrelate", n:2, level:"C1", kind:"grammar", title:"Ich bestehe darauf, dass …: Korrelate und Satzgefüge", en:"Correlates: darauf, dass … and subject and object clauses", topic:"Grammar · Sentence structure",
  intro:[
    "Willkommen! Hier ist Frau Weber. Auf C1-Niveau verbinden Sie Verben mit Präposition nicht nur mit Nomen, sondern mit ganzen Sätzen. Ich bestehe auf einer Antwort, aber auch: Ich bestehe darauf, dass Sie antworten.",
    "Das kleine Wort darauf, daran, damit nennt man Korrelat. Es kündigt den Nebensatz an. Heute lernen Sie, wann es Pflicht ist, wann es optional ist, und wie Subjekt- und Objektsätze funktionieren."
  ],
  vocab:[
    ["bestehen auf, darauf, dass","verlangen, fordern","Ich bestehe darauf, dass wir pünktlich beginnen."],
    ["sich verlassen auf, darauf, dass","vertrauen","Sie können sich darauf verlassen, dass ich komme."],
    ["abhängen von, davon, ob","bedingt sein durch","Es hängt davon ab, ob wir das Budget bekommen."],
    ["sich gewöhnen an, daran, zu","normal finden","Ich habe mich daran gewöhnt, früh aufzustehen."],
    ["rechnen mit, damit, dass","erwarten","Niemand hat damit gerechnet, dass er kündigt."],
    ["Es ärgert mich, dass …","Subjektsatz mit es","Es ärgert mich, dass niemand anruft."],
    ["Was mich stört, ist …","Subjektsatz am Anfang","Was mich stört, ist der Lärm."]
  ],
  scene:"Hören Sie eine Verhandlung zwischen einer Betriebsrätin, Frau Kowalski, und dem Personalchef, Herrn Dr. Lenz. Achten Sie auf darauf, davon, damit und daran vor dass, ob und zu.",
  speakers:{A:"Frau Kowalski",B:"Dr. Lenz"},
  dialogue:[
    ["A","Herr Dr. Lenz, ich bestehe darauf, dass wir heute eine verbindliche Lösung für die Schichtpläne finden."],
    ["B","Das verstehe ich. Allerdings hängt vieles davon ab, ob die Auftragslage im Frühjahr stabil bleibt."],
    ["A","Die Belegschaft hat sich lange genug daran gewöhnt, kurzfristig einzuspringen. Was die Leute vor allem stört, ist die fehlende Planbarkeit."],
    ["B","Niemand hat damit gerechnet, dass die Nachfrage so stark schwankt. Dass die Kolleginnen und Kollegen flexibel waren, rechnen wir ihnen hoch an."],
    ["A","Dann sollte sich das auch zeigen. Wir legen Wert darauf, dass Schichtänderungen mindestens zwei Wochen im Voraus bekannt gegeben werden."],
    ["B","Darüber lässt sich reden. Im Gegenzug müssen wir uns darauf verlassen können, dass in Spitzenzeiten genug Personal da ist."],
    ["A","Das hängt wiederum davon ab, wie Sie Überstunden ausgleichen. Es ist uns wichtig, dass sie zeitnah abgebaut werden können."],
    ["B","Gut. Ich schlage vor, dass wir beides in einer Betriebsvereinbarung festhalten."],
    ["A","Einverstanden. Wer unterschreibt, trägt dann allerdings auch die Verantwortung dafür, dass sie eingehalten wird."]
  ],
  points:[
    {title:"Präpositionalverb plus Nebensatz",
     say:["Wenn ein Verb mit Präposition einen Nebensatz statt eines Nomens bekommt, steht im Hauptsatz das Korrelat: da oder dar plus Präposition. Ich bestehe auf einer Lösung. Ich bestehe darauf, dass wir eine Lösung finden.",
          "Danach folgt ein dass-Satz, ein ob- oder W-Satz, oder ein Infinitiv mit zu: Es hängt davon ab, ob … Ich habe mich daran gewöhnt, früh aufzustehen."],
     ex:[["Ich bestehe darauf, dass wir anfangen.","I insist that we start."],["Es hängt davon ab, ob er kommt.","It depends on whether he comes."],["Ich habe mich daran gewöhnt, früh aufzustehen.","I've got used to getting up early."]]},
    {title:"Pflicht oder optional?",
     say:["Bei vielen Verben ist das Korrelat obligatorisch: sich verlassen auf, bestehen auf, abhängen von. Bei anderen ist es optional, vor allem bei Gefühlsverben: Ich freue mich, dass du kommst, oder: Ich freue mich darüber, dass du kommst. Mit Korrelat klingt es etwas betonter.",
          "Steht der Nebensatz vorn, fällt das Korrelat meist weg oder wird zu da: Dass er kündigt, damit hat niemand gerechnet."],
     ex:[["Ich freue mich, dass du kommst.","I'm glad you're coming."],["Ich freue mich darüber, dass du kommst.","I'm glad about the fact that you're coming."],["Dass er kündigt, damit hat niemand gerechnet.","That he'd resign, nobody expected."]]},
    {title:"Subjektsätze und Objektsätze",
     say:["Ein Nebensatz kann selbst Subjekt sein: Dass die Kollegen flexibel waren, rechnen wir ihnen hoch an. Oder mit es als Platzhalter: Es ist uns wichtig, dass Überstunden abgebaut werden.",
          "Mit was entstehen sehr typische Sätze für Diskussionen: Was mich stört, ist die fehlende Planbarkeit. Was wir brauchen, ist eine klare Regel."],
     ex:[["Es ärgert mich, dass niemand anruft.","It annoys me that nobody calls."],["Was mich stört, ist der Lärm.","What bothers me is the noise."],["Wer unterschreibt, trägt Verantwortung.","Whoever signs bears responsibility."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist das Korrelat richtig gewählt? Entscheiden Sie in der Pause.",
  decide:[
    ["Ich bestehe darauf, dass Sie antworten.","Richtig: bestehen auf, darauf."],
    ["Es hängt darauf ab, ob wir Zeit haben.","Falsch: abhängen von, also davon."],
    ["Ich habe mich daran gewöhnt, allein zu wohnen.","Richtig: sich gewöhnen an, daran."],
    ["Niemand hat darauf gerechnet, dass er kommt.","Falsch: rechnen mit, also damit."],
    ["Sie können sich darauf verlassen, dass ich helfe.","Richtig."]
  ],
  produceIntro:"Jetzt Sie. Formulieren Sie mit Korrelat und Nebensatz.",
  produce:[
    ["Ich bestehe auf einer Antwort. Mit: dass Sie antworten.","Ich bestehe darauf, dass Sie antworten."],
    ["Es hängt vom Wetter ab. Mit: ob es regnet.","Es hängt davon ab, ob es regnet."],
    ["Ich habe mich an das frühe Aufstehen gewöhnt. Mit zu.","Ich habe mich daran gewöhnt, früh aufzustehen."],
    ["Niemand hat mit seiner Kündigung gerechnet. Mit: dass er kündigt.","Niemand hat damit gerechnet, dass er kündigt."],
    ["Der Lärm stört mich. Beginnen Sie mit: Was mich stört …","Was mich stört, ist der Lärm."]
  ],
  repeat:[
    ["Ich bestehe darauf, dass wir heute eine Lösung finden.","I insist we find a solution today."],
    ["Vieles hängt davon ab, ob die Auftragslage stabil bleibt.","Much depends on whether orders remain stable."],
    ["Was die Leute stört, ist die fehlende Planbarkeit.","What bothers people is the lack of predictability."],
    ["Niemand hat damit gerechnet, dass die Nachfrage so schwankt.","Nobody expected demand to fluctuate so much."],
    ["Wir legen Wert darauf, dass Änderungen früh bekannt gegeben werden.","We attach importance to changes being announced early."]
  ],
  outro:[
    "Ausgezeichnet. Präpositionalverb plus Nebensatz braucht ein Korrelat: darauf, davon, damit, daran. Bei Gefühlsverben ist es oft optional. Und Subjektsätze mit dass, es oder was machen Ihre Argumentation flüssiger.",
    "Formulieren Sie laut drei Forderungen für Ihren Arbeitsplatz: Ich bestehe darauf, dass … Wir legen Wert darauf, dass … Was mich stört, ist … Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Ergänzen Sie: Es hängt ___ ab, ob wir Zeit haben.",o:["darauf","davon","damit"],a:1,why:"abhängen von → davon."},
    {q:"Ergänzen Sie: Niemand hat ___ gerechnet, dass er kündigt.",o:["damit","darauf","daran"],a:0,why:"rechnen mit → damit."},
    {q:"Was fordert Frau Kowalski?",o:["Mehr Lohn","Schichtänderungen mindestens zwei Wochen im Voraus","Weniger Arbeitstage"],a:1,why:"Mindestens zwei Wochen im Voraus."},
    {q:"Was schlägt Dr. Lenz am Ende vor?",o:["Eine Betriebsvereinbarung","Eine Gehaltserhöhung","Neue Mitarbeiter"],a:0,why:"In einer Betriebsvereinbarung festhalten."},
    {q:"Welcher Satz ist ein Subjektsatz?",o:["Was mich stört, ist der Lärm.","Ich weiß, dass er kommt.","Ich warte darauf, dass er kommt."],a:0,why:"Der was-Satz ist das Subjekt."},
    {say:"Formulieren Sie mit Korrelat: Ich bestehe auf einer Antwort. Mit: dass Sie antworten.",de:"Ich bestehe darauf, dass Sie antworten."}
  ]
},
{
  id:"g-c1-konnektoren", n:3, level:"C1", kind:"grammar", title:"Zumal, wohingegen, es sei denn: Konnektoren auf C1", en:"Advanced connectors: zumal, wohingegen, insofern, geschweige denn", topic:"Grammar · Connectors",
  intro:[
    "Willkommen! Auf C1-Niveau geht es nicht mehr nur um weil und obwohl. Sie brauchen Konnektoren, die feine logische Beziehungen ausdrücken.",
    "Heute: zumal, ein zusätzlicher Grund; wohingegen, ein Gegensatz; insofern, als, eine Einschränkung; soweit, ein Umfang; und geschweige denn, eine Steigerung im Negativen. Hören Sie eine Debatte."
  ],
  vocab:[
    ["zumal","besonders weil, zusätzlicher Grund","Ich bleibe zu Hause, zumal es regnet."],
    ["wohingegen","während, dagegen","Er ist ruhig, wohingegen sie sehr lebhaft ist."],
    ["insofern, als","in dem Maße, wie; insoweit","Der Plan ist gut, insofern, als er Kosten spart."],
    ["soweit, soviel","nach dem, was","Soweit ich weiß, ist er im Urlaub."],
    ["geschweige denn","und noch viel weniger","Er kann kaum laufen, geschweige denn rennen."],
    ["ungeachtet dessen","trotzdem, formell","Ungeachtet dessen halten wir am Plan fest."],
    ["andernfalls, sonst","wenn nicht","Wir müssen handeln, andernfalls verlieren wir Kunden."]
  ],
  scene:"Hören Sie eine Podiumsdiskussion über ein Tempolimit auf deutschen Autobahnen. Es diskutieren die Verkehrsexpertin Frau Dr. Hahn und der Vertreter eines Automobilclubs, Herr Wenzel.",
  speakers:{A:"Moderatorin",B:"Dr. Hahn",C:"Herr Wenzel"},
  dialogue:[
    ["A","Frau Dr. Hahn, warum befürworten Sie ein Tempolimit?"],
    ["B","Es würde sofort CO2 einsparen, zumal es praktisch nichts kostet. Schilder aufzustellen ist billiger als jede andere Klimamaßnahme."],
    ["A","Herr Wenzel, Sie sehen das anders."],
    ["C","Der Effekt ist geringer, als behauptet wird. Soweit ich die Studien kenne, liegt die Einsparung bei unter einem Prozent der Verkehrsemissionen."],
    ["B","Das ist richtig, insofern, als man nur die Autobahnen betrachtet. Aber es geht auch um Sicherheit. Andere Länder haben ein Limit, wohingegen Deutschland eine Ausnahme in Europa ist."],
    ["C","Unsere Autobahnen gehören trotzdem zu den sichersten der Welt. Ungeachtet dessen sind wir offen für Limits auf gefährlichen Strecken."],
    ["B","Viele Menschen trauen sich heute kaum, auf der linken Spur zu fahren, geschweige denn zu überholen. Das ist kein entspanntes Fahren."],
    ["C","Wir müssen die Freiheit der Bürger respektieren, andernfalls verlieren solche Maßnahmen jede Akzeptanz."],
    ["A","Vielen Dank. Wie so oft liegt die Wahrheit wohl irgendwo in der Mitte."]
  ],
  points:[
    {title:"zumal und insofern, als",
     say:["Zumal fügt einen zusätzlichen, oft entscheidenden Grund hinzu, mit Verb am Ende: Ich bleibe zu Hause, zumal es regnet. Das heißt: Ich bleibe sowieso, und besonders, weil es regnet.",
          "Insofern, als schränkt eine Aussage ein: Das stimmt, insofern, als man nur die Autobahnen betrachtet. Das stimmt nur in diesem Rahmen."],
     ex:[["Ich sage ab, zumal ich ohnehin krank bin.","I'll cancel, especially as I'm ill anyway."],["Er hat recht, insofern, als die Kosten steigen.","He's right insofar as costs are rising."]]},
    {title:"wohingegen und soweit",
     say:["Wohingegen stellt zwei Dinge gegenüber, ähnlich wie während, aber eindeutiger: Andere Länder haben ein Limit, wohingegen Deutschland keins hat.",
          "Soweit oder soviel leitet eine Einschränkung des Wissens ein: Soweit ich weiß, soviel ich gehört habe."],
     ex:[["Sie liebt Städte, wohingegen er das Land vorzieht.","She loves cities, whereas he prefers the countryside."],["Soweit ich weiß, ist das Büro geschlossen.","As far as I know, the office is closed."]]},
    {title:"geschweige denn, andernfalls, ungeachtet dessen",
     say:["Geschweige denn steht nach einem negativen Satz und bedeutet: und noch viel weniger. Er kann kaum laufen, geschweige denn rennen.",
          "Andernfalls bedeutet sonst und ist ein Adverb, also Verb direkt danach. Ungeachtet dessen bedeutet formell trotzdem."],
     ex:[["Ich habe keine Zeit zu lesen, geschweige denn zu schreiben.","I have no time to read, let alone write."],["Bitte zahlen Sie bis Freitag, andernfalls entstehen Gebühren.","Please pay by Friday, otherwise fees will apply."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Drückt der Konnektor einen zusätzlichen Grund, einen Gegensatz oder eine Einschränkung aus? Entscheiden Sie in der Pause.",
  decide:[
    ["Ich nehme das Angebot an, zumal das Gehalt gut ist.","Zusätzlicher Grund."],
    ["Er spart, wohingegen sie alles ausgibt.","Gegensatz."],
    ["Soweit ich weiß, hat er recht.","Einschränkung."],
    ["Das Konzept überzeugt, insofern, als es günstig ist.","Einschränkung."],
    ["Sie ist Frühaufsteherin, wohingegen ihr Mann lange schläft.","Gegensatz."]
  ],
  produceIntro:"Jetzt Sie. Verbinden Sie die Sätze mit dem Konnektor, den ich nenne.",
  produce:[
    ["Zumal: Ich bleibe zu Hause. Es regnet.","Ich bleibe zu Hause, zumal es regnet."],
    ["Wohingegen: Er ist ruhig. Sie ist lebhaft.","Er ist ruhig, wohingegen sie lebhaft ist."],
    ["Soweit: Ich weiß das. Er ist im Urlaub.","Soweit ich weiß, ist er im Urlaub."],
    ["Geschweige denn: Er kann kaum laufen. Rennen kann er nicht.","Er kann kaum laufen, geschweige denn rennen."],
    ["Andernfalls: Zahlen Sie bis Freitag. Sonst gibt es Gebühren.","Zahlen Sie bis Freitag, andernfalls entstehen Gebühren."]
  ],
  repeat:[
    ["Es würde CO2 sparen, zumal es fast nichts kostet.","It would save CO2, especially as it costs almost nothing."],
    ["Soweit ich die Studien kenne, ist der Effekt gering.","As far as I know the studies, the effect is small."],
    ["Andere Länder haben ein Limit, wohingegen Deutschland keins hat.","Other countries have a limit, whereas Germany has none."],
    ["Ungeachtet dessen sind wir offen für Kompromisse.","Nevertheless we're open to compromise."],
    ["Viele trauen sich kaum, links zu fahren, geschweige denn zu überholen.","Many hardly dare drive in the left lane, let alone overtake."]
  ],
  outro:[
    "Sehr gut. Zumal für den zusätzlichen Grund, wohingegen für den Gegensatz, insofern als und soweit für Einschränkungen, geschweige denn nach Negation, andernfalls für sonst.",
    "Nehmen Sie laut Stellung zum Tempolimit und benutzen Sie mindestens vier dieser Konnektoren. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"'zumal' bedeutet…",o:["obwohl","besonders weil","sobald"],a:1,why:"zumal = zusätzlicher Grund."},
    {q:"Ergänzen Sie: Er kann kaum Deutsch, ___ Japanisch.",o:["zumal","geschweige denn","wohingegen"],a:1,why:"Negative Steigerung: geschweige denn."},
    {q:"Wie hoch ist laut Herrn Wenzel die Einsparung?",o:["Unter einem Prozent der Verkehrsemissionen","Zehn Prozent","Ein Drittel"],a:0,why:"Unter einem Prozent."},
    {q:"Womit ist der Automobilclub einverstanden?",o:["Mit einem generellen Limit","Mit Limits auf gefährlichen Strecken","Mit gar keinem Limit"],a:1,why:"Offen für Limits auf gefährlichen Strecken."},
    {q:"Ergänzen Sie: Sie liebt Städte, ___ er das Land vorzieht.",o:["wohingegen","zumal","andernfalls"],a:0,why:"Gegensatz: wohingegen."},
    {say:"Verbinden Sie mit zumal: Ich bleibe zu Hause. Es regnet.",de:"Ich bleibe zu Hause, zumal es regnet."}
  ]
},
{
  id:"g-c1-gerundivum", n:5, level:"C1", kind:"grammar", title:"Die zu lösenden Aufgaben: das Gerundivum", en:"The gerundive: zu + Partizip I as an adjective", topic:"Grammar · Style",
  intro:[
    "Willkommen! Heute lernen Sie eine Struktur, die typisch für Fachtexte, Verwaltung und Nachrichten ist: das Gerundivum. Die zu lösenden Aufgaben. Die noch zu klärenden Fragen. Ein nicht zu unterschätzendes Risiko.",
    "Es ist die Adjektivform von sein plus zu plus Infinitiv: Die Aufgaben sind zu lösen. Daraus wird: die zu lösenden Aufgaben."
  ],
  vocab:[
    ["die zu lösende Aufgabe","die Aufgabe, die gelöst werden muss","Das ist die zu lösende Aufgabe."],
    ["die noch zu klärenden Fragen","Fragen, die noch geklärt werden müssen","Es gibt noch zu klärende Fragen."],
    ["ein nicht zu unterschätzendes Risiko","ein Risiko, das man nicht unterschätzen darf","Das ist ein nicht zu unterschätzendes Risiko."],
    ["die zu erwartenden Kosten","Kosten, die man erwarten kann","Die zu erwartenden Kosten sind hoch."],
    ["der einzureichende Antrag","Antrag, der eingereicht werden muss","Der einzureichende Antrag liegt bei."],
    ["die Machbarkeitsstudie","Untersuchung, ob etwas möglich ist","Die Machbarkeitsstudie ist fertig."]
  ],
  scene:"Hören Sie die Eröffnung einer Projektsitzung. Der Projektleiter Herr Dr. Seidel spricht über den Bau einer neuen Straßenbahnlinie. Achten Sie auf zu plus Partizip vor dem Nomen.",
  speakers:{A:"Dr. Seidel",B:"Frau Okonkwo"},
  dialogue:[
    ["A","Guten Morgen. Ich möchte zuerst die bis Jahresende zu erledigenden Aufgaben vorstellen."],
    ["A","Erstens: Die Machbarkeitsstudie liegt vor. Die zu erwartenden Kosten liegen bei etwa achtzig Millionen Euro."],
    ["A","Zweitens: Es gibt noch einige zu klärende Fragen zum Lärmschutz. Die Anwohner haben bereits Einwände angekündigt."],
    ["B","Das ist ein nicht zu unterschätzendes Risiko. Wie viel Zeit planen Sie für das Beteiligungsverfahren ein?"],
    ["A","Mindestens ein halbes Jahr. Die einzureichenden Unterlagen sind sehr umfangreich."],
    ["B","Und die Fördermittel? Gibt es eine einzuhaltende Frist?"],
    ["A","Ja, der zu stellende Antrag muss bis zum dreißigsten Juni beim Land eingegangen sein."],
    ["B","Dann ist das die vorrangig zu bearbeitende Aufgabe."],
    ["A","Genau. Ich schlage vor, dass wir heute die zu vergebenden Zuständigkeiten festlegen."]
  ],
  points:[
    {title:"Von sein zu zu zum Gerundivum",
     say:["Sie kennen: Die Aufgabe ist zu lösen. Das bedeutet: Die Aufgabe muss oder kann gelöst werden. Macht man daraus ein Attribut vor dem Nomen, nimmt man zu plus Partizip eins mit Adjektivendung: die zu lösende Aufgabe."],
     ex:[["Die Fragen sind noch zu klären.","The questions still have to be clarified."],["die noch zu klärenden Fragen","the questions still to be clarified"]]},
    {title:"Bedeutung: muss oder kann, passiv",
     say:["Das Gerundivum ist immer passiv und bedeutet meistens müssen, manchmal können. Die zu erwartenden Kosten: Kosten, die man erwarten kann. Ein nicht zu unterschätzendes Risiko: ein Risiko, das man nicht unterschätzen darf."],
     ex:[["die zu erwartenden Kosten","the costs to be expected"],["ein nicht zu unterschätzendes Risiko","a risk not to be underestimated"],["die einzuhaltende Frist","the deadline to be met"]]},
    {title:"Trennbare Verben und Erweiterungen",
     say:["Bei trennbaren Verben steht zu in der Mitte: einreichen, der einzureichende Antrag; einhalten, die einzuhaltende Frist.",
          "Das Gerundivum kann erweitert werden, wie jedes Partizipialattribut: die bis Jahresende zu erledigenden Aufgaben. Im Gespräch löst man es oft in einen Relativsatz auf: die Aufgaben, die bis Jahresende erledigt werden müssen."],
     ex:[["der einzureichende Antrag","the application to be submitted"],["die bis Jahresende zu erledigenden Aufgaben","the tasks to be done by the end of the year"]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Bedeutet das Gerundivum eher muss, oder eher kann? Entscheiden Sie in der Pause.",
  decide:[
    ["die einzuhaltende Frist","Muss: die Frist muss eingehalten werden."],
    ["die zu erwartenden Probleme","Kann: Probleme, die man erwarten kann."],
    ["der zu stellende Antrag","Muss."],
    ["ein kaum zu lösendes Problem","Kann: ein Problem, das man kaum lösen kann."],
    ["die zu bezahlende Rechnung","Muss."]
  ],
  produceIntro:"Jetzt Sie. Machen Sie aus dem Relativsatz ein Gerundivum.",
  produce:[
    ["die Aufgaben, die gelöst werden müssen","die zu lösenden Aufgaben"],
    ["die Fragen, die noch geklärt werden müssen","die noch zu klärenden Fragen"],
    ["die Kosten, die man erwarten kann","die zu erwartenden Kosten"],
    ["der Antrag, der eingereicht werden muss","der einzureichende Antrag"],
    ["ein Risiko, das man nicht unterschätzen darf","ein nicht zu unterschätzendes Risiko"]
  ],
  repeat:[
    ["die bis Jahresende zu erledigenden Aufgaben","the tasks to be done by year end"],
    ["Die zu erwartenden Kosten liegen bei achtzig Millionen.","The expected costs are about eighty million."],
    ["Es gibt noch einige zu klärende Fragen.","There are still some questions to be clarified."],
    ["Das ist ein nicht zu unterschätzendes Risiko.","That is a risk not to be underestimated."],
    ["Der zu stellende Antrag muss bis Juni eingehen.","The application must arrive by June."]
  ],
  outro:[
    "Ausgezeichnet. Das Gerundivum: zu plus Partizip eins mit Adjektivendung, passiv, meistens mit der Bedeutung muss. Zu steht in trennbaren Verben in der Mitte.",
    "Fassen Sie laut die offenen Aufgaben eines Projekts zusammen, mit mindestens vier Gerundiven. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"'die zu lösenden Aufgaben' bedeutet…",o:["die gelösten Aufgaben","die Aufgaben, die gelöst werden müssen","die lösenden Aufgaben"],a:1,why:"Gerundivum = passiv, muss."},
    {q:"Gerundivum von 'einreichen':",o:["der zu einreichende Antrag","der einzureichende Antrag","der eingereichte Antrag"],a:1,why:"Trennbar: ein-zu-reichende."},
    {q:"Wie hoch sind die zu erwartenden Kosten?",o:["Acht Millionen","Achtzig Millionen","Achthundert Millionen"],a:1,why:"Etwa achtzig Millionen Euro."},
    {q:"Bis wann muss der Förderantrag eingehen?",o:["Bis Jahresende","Bis zum 30. Juni","In einem halben Jahr"],a:1,why:"Bis zum dreißigsten Juni."},
    {q:"'ein nicht zu unterschätzendes Risiko' bedeutet…",o:["ein kleines Risiko","ein Risiko, das man ernst nehmen muss","ein unbekanntes Risiko"],a:1,why:"Darf nicht unterschätzt werden."},
    {say:"Machen Sie ein Gerundivum: die Fragen, die noch geklärt werden müssen.",de:"die noch zu klärenden Fragen"}
  ]
},
{
  id:"g-c1-passiv-erweitert", n:6, level:"C1", kind:"grammar", title:"Das hätte verhindert werden können: Passiv mit Modalverben", en:"Passive with modal verbs in the past and Konjunktiv", topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Das Passiv im Präsens und Präteritum beherrschen Sie. Auf C1-Niveau kommen die komplexen Formen dazu: Passiv mit Modalverben in der Vergangenheit und im Konjunktiv.",
    "Das musste gemacht werden. Das hat gemacht werden müssen. Und vor allem: Das hätte verhindert werden können. Diese Sätze hört man in jeder Diskussion über Fehler und Verantwortung."
  ],
  vocab:[
    ["musste gemacht werden","Präteritum Passiv mit Modalverb","Die Brücke musste gesperrt werden."],
    ["hätte gemacht werden müssen","Konjunktiv II Vergangenheit Passiv","Das hätte früher erkannt werden müssen."],
    ["hätte verhindert werden können","war vermeidbar","Der Unfall hätte verhindert werden können."],
    ["dass … werden musste","Nebensatz","Es ist klar, dass gehandelt werden musste."],
    ["die Sanierung","Renovierung, Reparatur","Die Sanierung wurde verschoben."],
    ["die Wartung","regelmäßige Kontrolle","Die Wartung wurde vernachlässigt."]
  ],
  scene:"Hören Sie einen Ausschnitt aus einem Untersuchungsausschuss. Es geht um die Sperrung einer maroden Autobahnbrücke. Achten Sie auf werden am Satzende mit Modalverben.",
  speakers:{A:"Abgeordnete",B:"Gutachter"},
  dialogue:[
    ["A","Herr Professor, musste die Brücke wirklich von einem Tag auf den anderen gesperrt werden?"],
    ["B","Ja. Nach den Messungen im März konnte die Sicherheit nicht mehr garantiert werden."],
    ["A","Hätten die Schäden nicht früher erkannt werden müssen?"],
    ["B","Eindeutig ja. Die Risse hätten spätestens bei der Prüfung vor fünf Jahren entdeckt werden müssen."],
    ["A","Warum wurde dann nichts unternommen?"],
    ["B","Die Sanierung sollte bereits 2019 begonnen werden. Sie ist aber mehrfach verschoben worden, weil die Mittel nicht freigegeben werden konnten."],
    ["A","Also hätte die Sperrung verhindert werden können?"],
    ["B","Mit einer rechtzeitigen Sanierung hätte sie zumindest verkürzt werden können. Dass jetzt ein Neubau geplant werden muss, ist die Folge jahrelanger Versäumnisse."],
    ["A","Und wer trägt dafür die Verantwortung?"],
    ["B","Das muss von Ihnen beurteilt werden, nicht von mir."]
  ],
  points:[
    {title:"Präteritum und Perfekt",
     say:["Präteritum: Modalverb im Präteritum plus Partizip plus werden: Die Brücke musste gesperrt werden. Die Sicherheit konnte nicht garantiert werden. Das ist die häufigste Form.",
          "Das Perfekt ist möglich, aber schwerfällig: Die Brücke hat gesperrt werden müssen. Im Perfekt steht der Infinitiv des Modalverbs am Ende: Ersatzinfinitiv."],
     ex:[["Die Brücke musste gesperrt werden.","The bridge had to be closed."],["Die Mittel konnten nicht freigegeben werden.","The funds couldn't be released."],["Die Brücke hat gesperrt werden müssen.","The bridge has had to be closed."]]},
    {title:"Konjunktiv II der Vergangenheit",
     say:["Für Kritik, Vorwürfe und verpasste Chancen: hätte plus Partizip plus werden plus Modalverb im Infinitiv. Das hätte früher erkannt werden müssen: Es wurde nicht erkannt, aber es war nötig. Das hätte verhindert werden können: Es wurde nicht verhindert, aber es war möglich."],
     ex:[["Das hätte früher erkannt werden müssen.","That should have been recognised earlier."],["Der Unfall hätte verhindert werden können.","The accident could have been prevented."],["Das hätte nicht passieren dürfen.","That should not have happened."]]},
    {title:"Im Nebensatz",
     say:["Im Nebensatz steht das konjugierte Verb ganz am Ende: dass ein Neubau geplant werden muss. Beim Ersatzinfinitiv steht hätte aber vor der Verbgruppe: obwohl es hätte verhindert werden können."],
     ex:[["Es ist klar, dass gehandelt werden musste.","It's clear that action had to be taken."],["Ich glaube, dass es hätte verhindert werden können.","I believe it could have been prevented."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist es passiert, oder ist es nicht passiert, aber es wäre nötig oder möglich gewesen? Entscheiden Sie in der Pause.",
  decide:[
    ["Die Brücke musste gesperrt werden.","Es ist passiert."],
    ["Die Brücke hätte früher saniert werden müssen.","Nicht passiert, aber nötig."],
    ["Der Schaden konnte schnell behoben werden.","Es ist passiert."],
    ["Der Schaden hätte verhindert werden können.","Nicht passiert, aber möglich."],
    ["Die Kosten hätten genauer berechnet werden müssen.","Nicht passiert, aber nötig."]
  ],
  produceIntro:"Jetzt Sie. Formulieren Sie die Kritik mit hätte … werden müssen oder können.",
  produce:[
    ["Man hat die Schäden nicht früh erkannt. Das war nötig.","Die Schäden hätten früher erkannt werden müssen."],
    ["Man hat den Unfall nicht verhindert. Das war möglich.","Der Unfall hätte verhindert werden können."],
    ["Man musste die Brücke sperren. Im Passiv Präteritum.","Die Brücke musste gesperrt werden."],
    ["Man hat die Kunden nicht informiert. Das war nötig.","Die Kunden hätten informiert werden müssen."]
  ],
  repeat:[
    ["Musste die Brücke wirklich gesperrt werden?","Did the bridge really have to be closed?"],
    ["Die Sicherheit konnte nicht mehr garantiert werden.","Safety could no longer be guaranteed."],
    ["Die Risse hätten früher entdeckt werden müssen.","The cracks should have been discovered earlier."],
    ["Die Sperrung hätte verhindert werden können.","The closure could have been prevented."],
    ["Das muss von Ihnen beurteilt werden.","That has to be judged by you."]
  ],
  outro:[
    "Sehr gut. Präteritum: musste gemacht werden. Konjunktiv der Vergangenheit: hätte gemacht werden müssen oder können, für Kritik und verpasste Chancen.",
    "Denken Sie an ein Projekt, das schiefgegangen ist. Formulieren Sie laut fünf Sätze: Was hätte gemacht werden müssen? Was hätte verhindert werden können? Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"'Das hätte verhindert werden können' bedeutet…",o:["Es wurde verhindert.","Es wurde nicht verhindert, aber es war möglich.","Es muss verhindert werden."],a:1,why:"Konjunktiv II Vergangenheit = nicht passiert."},
    {q:"Ergänzen Sie: Die Brücke ___ gesperrt werden.",o:["musste","müsste","hat"],a:0,why:"Präteritum Passiv mit Modalverb."},
    {q:"Wann hätten die Risse spätestens entdeckt werden müssen?",o:["Im März","Bei der Prüfung vor fünf Jahren","2019"],a:1,why:"Bei der Prüfung vor fünf Jahren."},
    {q:"Warum wurde die Sanierung verschoben?",o:["Die Mittel wurden nicht freigegeben","Es gab keine Firma","Die Anwohner protestierten"],a:0,why:"Weil die Mittel nicht freigegeben werden konnten."},
    {q:"Welcher Nebensatz ist richtig?",o:["…, dass es hätte verhindert werden können.","…, dass es verhindert werden können hätte.","…, dass es hätte können verhindert werden."],a:0,why:"hätte vor der Verbgruppe."},
    {say:"Formulieren Sie die Kritik: Man hat den Unfall nicht verhindert, das war möglich.",de:"Der Unfall hätte verhindert werden können."}
  ]
},
{
  id:"g-c1-scheinen-pflegen", n:8, level:"C1", kind:"grammar", title:"Er scheint krank zu sein: scheinen, pflegen, haben zu, sein zu", en:"Modal-like verbs: scheinen, pflegen, haben zu, sein zu", topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Heute geht es um Verben, die wie Modalverben funktionieren, aber zu brauchen: scheinen zu, pflegen zu, haben zu und sein zu.",
    "Er scheint krank zu sein: Es sieht so aus. Sie pflegt, früh aufzustehen: Das ist ihre Gewohnheit. Sie haben zu gehorchen: Sie müssen. Und das ist nicht zu ändern: Das kann man nicht ändern."
  ],
  vocab:[
    ["scheinen zu","es sieht so aus, als ob","Er scheint müde zu sein."],
    ["pflegen zu","gewöhnlich tun, gehoben","Mein Großvater pflegte zu sagen: …"],
    ["haben zu","müssen, oft streng","Sie haben sich an die Regeln zu halten."],
    ["sein zu","kann oder muss gemacht werden","Das ist nicht zu ändern."],
    ["drohen zu","es besteht die Gefahr","Das Projekt droht zu scheitern."],
    ["versprechen zu","man erwartet, dass","Der Abend verspricht, spannend zu werden."],
    ["vermögen zu","können, gehoben","Niemand vermag zu sagen, was passiert."]
  ],
  scene:"Hören Sie zwei Kollegen in einem Verlag, Frau Brenner und Herrn Adler, die über ihren neuen Chef sprechen. Achten Sie auf scheinen, pflegen, haben und sein mit zu.",
  speakers:{A:"Frau Brenner",B:"Herr Adler"},
  dialogue:[
    ["A","Wie finden Sie den neuen Verlagsleiter?"],
    ["B","Schwer zu sagen. Er scheint sehr ehrgeizig zu sein. Und er scheint nicht viel von unserem bisherigen Programm zu halten."],
    ["A","Gestern hat er in der Konferenz gesagt, wir hätten uns an seine Vorgaben zu halten. Ohne Diskussion."],
    ["B","Sein Vorgänger pflegte jeden Vorschlag ausführlich zu besprechen. Das war manchmal anstrengend, aber fair."],
    ["A","Ja, und jetzt droht die Stimmung zu kippen. Zwei Lektorinnen scheinen schon nach neuen Stellen zu suchen."],
    ["B","Das ist nicht zu unterschätzen. Aber vielleicht ist das nur seine Art, sich Respekt zu verschaffen."],
    ["A","Mag sein. Am Freitag ist das Herbstprogramm vorzustellen. Das verspricht, interessant zu werden."],
    ["B","Wir haben uns jedenfalls gut vorzubereiten. Ich schlage vor, wir sprechen vorher mit ihm unter vier Augen."],
    ["A","Gute Idee. Wie meine Mutter zu sagen pflegte: Mit Menschen reden hilft meistens mehr als über sie reden."]
  ],
  points:[
    {title:"scheinen zu: Vermutung",
     say:["Scheinen plus zu plus Infinitiv drückt einen Eindruck aus: Er scheint ehrgeizig zu sein. Das bedeutet: Es sieht so aus, ich bin nicht sicher. Für die Vergangenheit nimmt man den Infinitiv Perfekt: Sie scheinen schon gesucht zu haben."],
     ex:[["Er scheint krank zu sein.","He seems to be ill."],["Sie scheint den Termin vergessen zu haben.","She seems to have forgotten the appointment."]]},
    {title:"haben zu und sein zu: Notwendigkeit",
     say:["Haben zu ist aktiv und bedeutet müssen, oft streng oder autoritär: Sie haben sich an die Regeln zu halten. Sein zu ist passiv und bedeutet kann oder muss: Das Programm ist am Freitag vorzustellen. Das ist nicht zu ändern."],
     ex:[["Sie haben pünktlich zu erscheinen.","You are to appear on time."],["Das Formular ist vollständig auszufüllen.","The form is to be filled in completely."],["Das ist nicht zu ändern.","That can't be changed."]]},
    {title:"pflegen, drohen, versprechen, vermögen",
     say:["Pflegen zu ist gehoben und beschreibt eine Gewohnheit: Wie meine Mutter zu sagen pflegte. Drohen zu: Es besteht die Gefahr. Versprechen zu: Man kann erwarten. Vermögen zu: können, sehr gehoben.",
          "Achtung: drohen und versprechen haben hier keine Person als Subjekt. Das Projekt droht zu scheitern."],
     ex:[["Er pflegte morgens spazieren zu gehen.","He used to go for a walk in the mornings."],["Das Projekt droht zu scheitern.","The project is in danger of failing."],["Der Abend verspricht, spannend zu werden.","The evening promises to be exciting."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist es ein Eindruck, eine Pflicht oder eine Gewohnheit? Entscheiden Sie in der Pause.",
  decide:[
    ["Er scheint zufrieden zu sein.","Ein Eindruck."],
    ["Sie haben das Formular bis Montag abzugeben.","Eine Pflicht."],
    ["Mein Vater pflegte sonntags zu angeln.","Eine Gewohnheit."],
    ["Das Gebäude ist sofort zu räumen.","Eine Pflicht."],
    ["Sie scheint die Nachricht nicht bekommen zu haben.","Ein Eindruck über die Vergangenheit."]
  ],
  produceIntro:"Jetzt Sie. Formulieren Sie den Satz mit dem Verb, das ich nenne.",
  produce:[
    ["Scheinen: Es sieht so aus, als ob er müde ist.","Er scheint müde zu sein."],
    ["Haben zu: Sie müssen sich an die Regeln halten.","Sie haben sich an die Regeln zu halten."],
    ["Sein zu: Man kann das nicht ändern.","Das ist nicht zu ändern."],
    ["Drohen: Es besteht die Gefahr, dass das Projekt scheitert.","Das Projekt droht zu scheitern."],
    ["Scheinen: Es sieht so aus, als ob sie den Termin vergessen hat.","Sie scheint den Termin vergessen zu haben."]
  ],
  repeat:[
    ["Er scheint sehr ehrgeizig zu sein.","He seems very ambitious."],
    ["Wir hätten uns an seine Vorgaben zu halten.","We are to follow his guidelines."],
    ["Sein Vorgänger pflegte alles ausführlich zu besprechen.","His predecessor used to discuss everything at length."],
    ["Die Stimmung droht zu kippen.","The mood threatens to turn."],
    ["Das verspricht, interessant zu werden.","That promises to be interesting."]
  ],
  outro:[
    "Ausgezeichnet. Scheinen zu für Eindrücke, haben zu für Pflichten, sein zu für kann oder muss im Passiv, pflegen zu für Gewohnheiten, und drohen und versprechen für Erwartungen.",
    "Beschreiben Sie laut einen Kollegen oder Nachbarn mit scheinen zu und pflegen zu, und formulieren Sie drei Hausregeln mit haben zu. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"'Er scheint krank zu sein' bedeutet…",o:["Er ist sicher krank.","Es sieht so aus, als sei er krank.","Er wird krank."],a:1,why:"scheinen zu = Eindruck."},
    {q:"'Sie haben pünktlich zu erscheinen' bedeutet…",o:["Sie können pünktlich kommen.","Sie müssen pünktlich kommen.","Sie sind pünktlich gekommen."],a:1,why:"haben zu = müssen."},
    {q:"Was pflegte der Vorgänger zu tun?",o:["Allein zu entscheiden","Jeden Vorschlag ausführlich zu besprechen","Früh nach Hause zu gehen"],a:1,why:"Er pflegte jeden Vorschlag ausführlich zu besprechen."},
    {q:"Was schlägt Herr Adler vor?",o:["Zu kündigen","Vorher unter vier Augen mit dem Chef zu sprechen","Sich zu beschweren"],a:1,why:"Unter vier Augen sprechen."},
    {q:"'Das Projekt droht zu scheitern' bedeutet…",o:["Jemand droht dem Projekt.","Es besteht die Gefahr, dass es scheitert.","Das Projekt ist gescheitert."],a:1,why:"drohen zu = Gefahr."},
    {say:"Formulieren Sie mit scheinen: Es sieht so aus, als ob er müde ist.",de:"Er scheint müde zu sein."}
  ]
},
{
  id:"g-c1-rektion", n:9, level:"C1", kind:"grammar", title:"Abhängig von, stolz auf, die Kritik an: Rektion", en:"Fixed prepositions with nouns, adjectives and verbs", topic:"Grammar · Vocabulary",
  intro:[
    "Willkommen! Auf C1-Niveau werden Fehler bei Präpositionen besonders auffällig. Man sagt Interesse an, nicht Interesse für. Stolz auf, abhängig von, die Kritik an, der Einfluss auf.",
    "Nicht nur Verben, auch Nomen und Adjektive haben feste Präpositionen. Diese Verbindung nennt man Rektion. Heute lernen Sie die wichtigsten Muster, damit Sie präzise argumentieren."
  ],
  vocab:[
    ["das Interesse an + Dat.","Nomen mit Präposition","Er zeigt großes Interesse an Politik."],
    ["die Kritik an + Dat.","Nomen mit Präposition","Die Kritik an der Reform wächst."],
    ["der Einfluss auf + Akk.","Nomen mit Präposition","Das hat Einfluss auf die Preise."],
    ["abhängig von","Adjektiv mit Präposition","Das ist abhängig vom Wetter."],
    ["stolz auf + Akk.","Adjektiv mit Präposition","Wir sind stolz auf das Ergebnis."],
    ["zuständig für","verantwortlich für","Wer ist dafür zuständig?"],
    ["verantwortlich für","Adjektiv mit Präposition","Sie ist verantwortlich für das Budget."],
    ["die Voraussetzung für","Bedingung","Deutsch ist Voraussetzung für die Stelle."]
  ],
  scene:"Hören Sie einen Ausschnitt aus einer Wirtschaftssendung. Die Moderatorin interviewt die Gründerin eines Start-ups, Frau Nguyen. Achten Sie auf Nomen und Adjektive mit Präpositionen.",
  speakers:{A:"Moderatorin",B:"Frau Nguyen"},
  dialogue:[
    ["A","Frau Nguyen, Ihr Start-up stellt Verpackungen aus Algen her. Woher kommt Ihr Interesse an diesem Thema?"],
    ["B","Aus meiner Wut über den Plastikmüll an den Stränden meiner Heimat Vietnam. Ich war schon immer neugierig auf neue Materialien."],
    ["A","Wie ist die Nachfrage nach Ihren Produkten?"],
    ["B","Sehr hoch. Die Bereitschaft zu nachhaltigen Lösungen ist bei Unternehmen gewachsen. Aber wir sind noch stark abhängig von Investoren."],
    ["A","Es gibt auch Kritik an Ihrem Produkt. Es soll teurer sein als Plastik."],
    ["B","Das stimmt. Der Preis hat großen Einfluss auf die Entscheidung der Kunden. Die Voraussetzung für niedrigere Preise ist eine größere Produktion."],
    ["A","Wer ist in Ihrem Team für die Forschung zuständig?"],
    ["B","Mein Mitgründer. Er ist verantwortlich für alle Patente. Ich kümmere mich um den Vertrieb."],
    ["A","Worauf sind Sie besonders stolz?"],
    ["B","Auf unser Team. Und auf die Tatsache, dass eine große Supermarktkette sich für eine Zusammenarbeit mit uns entschieden hat."]
  ],
  points:[
    {title:"Nomen mit Präposition",
     say:["Viele Nomen übernehmen die Präposition ihres Verbs: sich interessieren für, aber das Interesse an. Kritisieren, aber die Kritik an. Beeinflussen, aber der Einfluss auf. Fragen nach, die Nachfrage nach. Lernen Sie das Nomen immer mit Präposition und Kasus."],
     ex:[["das Interesse an Politik","interest in politics"],["die Nachfrage nach Wohnungen","demand for flats"],["die Wut über den Müll","anger about the rubbish"]]},
    {title:"Adjektive mit Präposition",
     say:["Wichtige Adjektive: abhängig von, stolz auf, neugierig auf, zuständig für, verantwortlich für, bereit zu, interessiert an, begeistert von, überzeugt von, gespannt auf."],
     ex:[["Wir sind stolz auf das Ergebnis.","We're proud of the result."],["Ich bin gespannt auf die Antwort.","I'm curious about the answer."],["Sie ist überzeugt von der Idee.","She's convinced of the idea."]]},
    {title:"Mit Nebensatz",
     say:["Auch bei Nomen und Adjektiven brauchen Sie bei einem Nebensatz das Korrelat: Ich bin stolz darauf, dass wir es geschafft haben. Die Voraussetzung dafür ist, dass die Produktion wächst."],
     ex:[["Wir sind stolz darauf, dass es geklappt hat.","We're proud that it worked."],["Die Voraussetzung dafür ist, dass wir wachsen.","The precondition is that we grow."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist die Präposition richtig oder falsch? Entscheiden Sie in der Pause.",
  decide:[
    ["das Interesse für Politik","Falsch: das Interesse an Politik."],
    ["stolz auf das Ergebnis","Richtig."],
    ["abhängig an den Investoren","Falsch: abhängig von den Investoren."],
    ["die Kritik an der Reform","Richtig."],
    ["der Einfluss über die Preise","Falsch: der Einfluss auf die Preise."]
  ],
  produceIntro:"Jetzt Sie. Sagen Sie es auf Deutsch.",
  produce:[
    ["He shows great interest in politics.","Er zeigt großes Interesse an Politik."],
    ["We're proud of the result.","Wir sind stolz auf das Ergebnis."],
    ["That depends on the weather. (abhängig)","Das ist abhängig vom Wetter."],
    ["Who is responsible for that? (zuständig)","Wer ist dafür zuständig?"],
    ["Criticism of the reform is growing.","Die Kritik an der Reform wächst."]
  ],
  repeat:[
    ["Woher kommt Ihr Interesse an diesem Thema?","Where does your interest in this topic come from?"],
    ["Wir sind noch stark abhängig von Investoren.","We're still very dependent on investors."],
    ["Der Preis hat großen Einfluss auf die Entscheidung.","Price has a big influence on the decision."],
    ["Er ist verantwortlich für alle Patente.","He's responsible for all the patents."],
    ["Worauf sind Sie besonders stolz?","What are you particularly proud of?"]
  ],
  outro:[
    "Sehr gut. Rektion gilt für Verben, Nomen und Adjektive: Interesse an, Kritik an, Einfluss auf, Nachfrage nach, abhängig von, stolz auf, zuständig für. Und vor Nebensätzen: das Korrelat.",
    "Stellen Sie laut ein Projekt vor, auf das Sie stolz sind, mit mindestens sechs Nomen oder Adjektiven mit Präposition. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Ergänzen Sie: das Interesse ___ Kunst",o:["für","an","auf"],a:1,why:"Interesse an + Dativ."},
    {q:"Ergänzen Sie: abhängig ___ Investoren",o:["von","an","auf"],a:0,why:"abhängig von."},
    {q:"Woraus stellt das Start-up Verpackungen her?",o:["Aus Holz","Aus Algen","Aus Papier"],a:1,why:"Verpackungen aus Algen."},
    {q:"Was ist laut Frau Nguyen die Voraussetzung für niedrigere Preise?",o:["Mehr Investoren","Eine größere Produktion","Neue Patente"],a:1,why:"Eine größere Produktion."},
    {q:"Ergänzen Sie: der Einfluss ___ die Preise",o:["auf","über","an"],a:0,why:"Einfluss auf + Akkusativ."},
    {say:"Sagen Sie auf Deutsch: We're proud of the result.",de:"Wir sind stolz auf das Ergebnis."}
  ]
},
{
  id:"g-c1-praefixverben", n:10, level:"C1", kind:"grammar", title:"Übersetzen oder übersetzen? Verben mit über-, unter-, um-, durch-", en:"Separable vs inseparable prefixes: über-, unter-, um-, durch-, wieder-", topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Einige Präfixe können trennbar oder untrennbar sein, und das ändert die Bedeutung. Der Fährmann setzt uns über: trennbar, betont auf über, wörtlich. Ich übersetze den Text: untrennbar, betont auf setzen, übertragen.",
    "Die wichtigsten sind über, unter, um, durch und wieder. Hören Sie genau auf die Betonung."
  ],
  vocab:[
    ["übersetzen, trennbar und untrennbar","in eine andere Sprache / ans andere Ufer bringen","Ich übersetze den Brief. Die Fähre setzt uns über."],
    ["umfahren, trennbar und untrennbar","um etwas herumfahren / umstoßen","Wir umfahren den Stau. Er hat das Schild umgefahren."],
    ["unterhalten, trennbar und untrennbar","sprechen, amüsieren / darunter halten","Wir unterhalten uns. Halt den Eimer unter!"],
    ["durchschauen, trennbar und untrennbar","erkennen, was jemand plant / hindurchsehen","Ich habe ihn durchschaut."],
    ["wiederholen, trennbar und untrennbar","noch einmal sagen / zurückholen","Können Sie das wiederholen?"],
    ["umgehen, trennbar und untrennbar","vermeiden / behandeln","Er umgeht das Problem. Er geht gut mit Kritik um."]
  ],
  scene:"Hören Sie zwei Freunde, Ole und Sina, auf einer Autofahrt an die Ostsee. Achten Sie darauf, ob das Präfix betont und abgetrennt wird.",
  speakers:{A:"Sina",B:"Ole"},
  dialogue:[
    ["A","Laut Navi ist vor Lübeck ein Stau. Sollen wir ihn umfahren?"],
    ["B","Ja, wir fahren über die Landstraße. Aber pass auf, dass du kein Reh umfährst!"],
    ["A","Sehr witzig. Übrigens: Hast du den Vertrag für die Ferienwohnung übersetzen lassen? Der war doch auf Dänisch."],
    ["B","Ich habe ihn selbst übersetzt, mit einer App. Wir müssen am Ende mit der Fähre übersetzen, nach Fehmarn."],
    ["A","Und der Vermieter? Hast du dich mit ihm unterhalten?"],
    ["B","Kurz. Er wollte die Kaution umgehen und bar bezahlt werden. Das habe ich sofort durchschaut."],
    ["A","Gut gemacht. Mit solchen Leuten muss man vorsichtig umgehen."],
    ["B","Er hat dann eingelenkt. Ich musste aber dreimal wiederholen, dass wir nur per Überweisung zahlen."],
    ["A","Na also. Schau mal, da vorne ist schon das Meer!"]
  ],
  points:[
    {title:"Trennbar: wörtlich und betont",
     say:["Wenn das Präfix betont ist, ist das Verb trennbar, und die Bedeutung ist meist wörtlich, räumlich: übersetzen, ans andere Ufer. Die Fähre setzt uns über. Er hat das Schild umgefahren: Es lag danach auf dem Boden.",
          "Im Perfekt: über-ge-setzt, um-ge-fahren. Mit zu: überzusetzen."],
     ex:[["Die Fähre setzt uns über.","The ferry takes us across."],["Er hat das Schild umgefahren.","He knocked the sign over."],["Halt den Eimer unter!","Hold the bucket underneath!"]]},
    {title:"Untrennbar: übertragen und unbetont",
     say:["Wenn der Verbstamm betont ist, ist das Verb untrennbar, und die Bedeutung ist meist abstrakt: übersetzen, in eine andere Sprache. Ich übersetze den Text. Wir umfahren den Stau.",
          "Im Perfekt ohne ge: übersetzt, umfahren, durchschaut. Mit zu: zu übersetzen."],
     ex:[["Ich habe den Vertrag übersetzt.","I translated the contract."],["Wir haben den Stau umfahren.","We drove around the traffic jam."],["Ich habe ihn durchschaut.","I saw through him."]]},
    {title:"Häufige Paare",
     say:["Unterhalten, sich unterhalten: sprechen, untrennbar. Wiederholen: noch einmal sagen, untrennbar; wiederholen, zurückholen, trennbar. Umgehen: etwas vermeiden, untrennbar; mit etwas umgehen, es behandeln, trennbar."],
     ex:[["Er umgeht die Regeln.","He circumvents the rules."],["Er geht gut mit Kritik um.","He handles criticism well."],["Können Sie das bitte wiederholen?","Could you repeat that, please?"]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist das Verb trennbar oder untrennbar? Achten Sie auf die Betonung und das ge. Entscheiden Sie in der Pause.",
  decide:[
    ["Ich habe den Text übersetzt.","Untrennbar: übersetzt, ohne ge."],
    ["Wir sind mit der Fähre übergesetzt.","Trennbar: über-ge-setzt."],
    ["Er hat den Pfosten umgefahren.","Trennbar: umgestoßen."],
    ["Sie geht souverän mit Stress um.","Trennbar: umgehen mit."],
    ["Sie hat das Problem elegant umgangen.","Untrennbar: vermieden."]
  ],
  produceIntro:"Jetzt Sie. Sagen Sie es auf Deutsch.",
  produce:[
    ["I translated the letter.","Ich habe den Brief übersetzt."],
    ["We drove around the traffic jam.","Wir haben den Stau umfahren."],
    ["He knocked the sign over. (umfahren)","Er hat das Schild umgefahren."],
    ["I saw through him.","Ich habe ihn durchschaut."],
    ["She handles criticism well.","Sie geht gut mit Kritik um."]
  ],
  repeat:[
    ["Sollen wir den Stau umfahren?","Shall we drive around the jam?"],
    ["Pass auf, dass du kein Reh umfährst!","Watch out you don't run over a deer!"],
    ["Ich habe den Vertrag selbst übersetzt.","I translated the contract myself."],
    ["Wir müssen mit der Fähre übersetzen.","We have to cross by ferry."],
    ["Das habe ich sofort durchschaut.","I saw through that immediately."]
  ],
  outro:[
    "Ausgezeichnet. Betontes Präfix: trennbar, meist wörtlich, Partizip mit ge. Betonter Stamm: untrennbar, meist übertragen, Partizip ohne ge.",
    "Sagen Sie laut je einen Satz mit übersetzen und übersetzen, umfahren und umfahren, umgehen und umgehen. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Perfekt von übersetzen (in eine andere Sprache):",o:["übergesetzt","übersetzt","geübersetzt"],a:1,why:"Untrennbar: kein ge."},
    {q:"'Er hat das Schild umgefahren' bedeutet…",o:["Er ist um das Schild herumgefahren.","Er hat das Schild umgestoßen."],a:1,why:"Trennbar, wörtlich: umstoßen."},
    {q:"Wie kommen Ole und Sina nach Fehmarn?",o:["Mit dem Zug","Mit der Fähre","Über eine Brücke"],a:1,why:"Mit der Fähre übersetzen."},
    {q:"Was wollte der Vermieter?",o:["Bar bezahlt werden und die Kaution umgehen","Mehr Geld","Den Vertrag ändern"],a:0,why:"Er wollte die Kaution umgehen und bar bezahlt werden."},
    {q:"'mit Kritik umgehen' bedeutet…",o:["Kritik vermeiden","Kritik behandeln, mit ihr zurechtkommen"],a:1,why:"Trennbar: umgehen mit = behandeln."},
    {say:"Sagen Sie auf Deutsch: I saw through him.",de:"Ich habe ihn durchschaut."}
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_C1);
if (typeof module !== "undefined") module.exports = GRAMMAR_C1;
