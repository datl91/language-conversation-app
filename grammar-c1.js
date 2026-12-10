/* C1 grammar classes (the rest of the C1 inventory; German narrator; see grammar-classes.js for the format). */
const GRAMMAR_C1 = [
{
  id:"g-c1-korrelate",
  n:2,
  level:"C1",
  kind:"grammar",
  title:"Ich bestehe darauf, dass …: Korrelate und Satzgefüge",
  en:"Correlates: darauf, dass … and subject and object clauses",
  topic:"Grammar · Sentence structure",
  intro:[
    "Willkommen! Hier ist Frau Weber. Auf C1-Niveau verbinden Sie Verben mit Präposition nicht nur mit Nomen, sondern mit ganzen Sätzen. Ich bestehe auf einer Antwort, aber auch: Ich bestehe darauf, dass Sie antworten.",
    "Das kleine Wort darauf, daran, damit nennt man Korrelat. Es kündigt den Nebensatz an. Heute lernen Sie, wann es Pflicht ist, wann es optional ist, und wie Subjekt- und Objektsätze funktionieren.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie die wichtigen Wörter und ein Gespräch. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["bestehen auf, darauf, dass","Etwas fest verlangen. Das Korrelat ist darauf.","Ich bestehe darauf, dass wir pünktlich beginnen."],
    ["sich verlassen auf, darauf, dass","Jemandem fest vertrauen. Das Korrelat ist darauf.","Sie können sich darauf verlassen, dass ich komme."],
    ["abhängen von, davon, ob","Bedingt sein durch etwas. Das Korrelat ist davon.","Es hängt davon ab, ob wir das Budget bekommen."],
    ["sich gewöhnen an, daran, zu","Etwas normal finden. Das Korrelat ist daran.","Ich habe mich daran gewöhnt, früh aufzustehen."],
    ["rechnen mit, damit, dass","Etwas erwarten. Das Korrelat ist damit.","Niemand hat damit gerechnet, dass er kündigt."],
    ["Es ärgert mich, dass …","Ein Subjektsatz mit es als Korrelat.","Es ärgert mich, dass niemand anruft."],
    ["Was mich stört, ist …","Ein Subjektsatz mit was am Anfang.","Was mich stört, ist der Lärm."]
  ],
  scene:"Jetzt hören Sie eine Verhandlung zwischen einer Betriebsrätin, Frau Kowalski, und dem Personalchef, Herrn Dr. Lenz. Achten Sie auf darauf, davon, damit und daran vor dass, ob und zu.",
  speakers:{"A":"Frau Kowalski","B":"Dr. Lenz"},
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
    {"title":"Was ist ein Korrelat?","say":["Viele Verben haben eine feste Präposition: bestehen auf, sich verlassen auf, abhängen von. Wenn das Objekt ein Nomen ist, ist alles einfach: Ich bestehe auf einer Lösung.","Aber was passiert, wenn das Objekt ein ganzer Satz ist? Dann braucht man ein kleines Wort, das auf den Satz verweist: Ich bestehe darauf, dass wir eine Lösung finden.","Dieses darauf nennt man ein Korrelat. Es besteht aus da plus Präposition und steht im Hauptsatz. Danach folgt der Nebensatz mit dass, ob, einem Fragewort, oder ein Infinitiv mit zu."],"ex":[["Ich bestehe auf einer Lösung.","I insist on a solution."],["Ich bestehe darauf, dass wir eine Lösung finden.","I insist that we find a solution."]]},
    {"title":"Drei Arten von Nebensätzen","say":["Nach dem Korrelat kann ein dass-Satz stehen: Ich bestehe darauf, dass wir anfangen.","Ein ob-Satz oder ein Satz mit Fragewort, wenn die Information offen ist: Es hängt davon ab, ob er kommt. Es hängt davon ab, wie Sie Überstunden ausgleichen.","Oder ein Infinitiv mit zu, wenn das Subjekt gleich ist: Ich habe mich daran gewöhnt, früh aufzustehen."],"ex":[["Ich bestehe darauf, dass wir anfangen.","I insist that we start."],["Es hängt davon ab, ob er kommt.","It depends on whether he comes."],["Ich habe mich daran gewöhnt, früh aufzustehen.","I've got used to getting up early."]]},
    {"title":"Pflicht oder optional?","say":["Bei manchen Verben ist das Korrelat Pflicht. Ohne darauf geht es nicht: Ich bestehe darauf, dass. Ich verlasse mich darauf, dass. Es hängt davon ab, ob.","Bei anderen ist es optional: Ich freue mich, dass du kommst. Oder: Ich freue mich darüber, dass du kommst. Mit dem Korrelat wird der Inhalt etwas stärker betont.","Eine feste Regel gibt es nicht. Ein Tipp: Je enger Verb und Präposition zusammengehören, desto eher ist das Korrelat Pflicht."],"ex":[["Ich freue mich, dass du kommst.","I'm glad you're coming."],["Ich freue mich darüber, dass du kommst.","I'm glad that you're coming."]]},
    {"title":"Wenn der Nebensatz vorne steht","say":["Der Nebensatz kann auch am Anfang stehen. Dann steht das Korrelat oft am Anfang des Hauptsatzes und greift den Inhalt noch einmal auf: Dass er kündigt, damit hat niemand gerechnet.","Das ist sehr typisch für das gesprochene Deutsch und für Betonung. Man nennt zuerst das Thema, dann den Kommentar."],"ex":[["Dass er kündigt, damit hat niemand gerechnet.","That he'd quit, nobody expected."]]},
    {"title":"Subjektsätze und Objektsätze mit es","say":["Ein Nebensatz kann auch das Subjekt eines Satzes sein. Dann steht oft es als Korrelat: Es ärgert mich, dass niemand anruft. Was ärgert mich? Dass niemand anruft.","Steht der Nebensatz vorne, fällt es weg: Dass niemand anruft, ärgert mich.","Auch mit was und wer: Was mich stört, ist der Lärm. Wer unterschreibt, trägt Verantwortung. Hier ist der ganze Nebensatz das Subjekt."],"ex":[["Es ärgert mich, dass niemand anruft.","It annoys me that nobody calls."],["Was mich stört, ist der Lärm.","What bothers me is the noise."],["Wer unterschreibt, trägt Verantwortung.","Whoever signs bears responsibility."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Ich bestehe, dass wir anfangen. Das Korrelat fehlt. Richtig: Ich bestehe darauf, dass wir anfangen.","Ein zweiter Fehler: die falsche Präposition im Korrelat. Sie kommt immer vom Verb: sich gewöhnen an, also daran. Rechnen mit, also damit."],"ex":[["Ich habe nicht damit gerechnet, dass er kommt.","I didn't expect him to come."]]}
  ],
  outro:[
    "Sehr gut! Ein Korrelat ist da plus Präposition: darauf, davon, damit. Es verweist auf einen Nebensatz mit dass, ob oder zu. Bei manchen Verben ist es Pflicht, bei anderen optional. Und es verweist auf Subjektsätze: Es ärgert mich, dass.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Es hängt ___ ab, ob wir Zeit haben.","o":["darauf","davon","damit"],"a":1,"why":"abhängen von → davon."},
    {"q":"Ergänzen Sie: Niemand hat ___ gerechnet, dass er kündigt.","o":["damit","darauf","daran"],"a":0,"why":"rechnen mit → damit."},
    {"q":"Was fordert Frau Kowalski?","o":["Mehr Lohn","Schichtänderungen mindestens zwei Wochen im Voraus","Weniger Arbeitstage"],"a":1,"why":"Mindestens zwei Wochen im Voraus."},
    {"q":"Was schlägt Dr. Lenz am Ende vor?","o":["Eine Betriebsvereinbarung","Eine Gehaltserhöhung","Neue Mitarbeiter"],"a":0,"why":"In einer Betriebsvereinbarung festhalten."},
    {"q":"Welcher Satz ist ein Subjektsatz?","o":["Was mich stört, ist der Lärm.","Ich weiß, dass er kommt.","Ich warte darauf, dass er kommt."],"a":0,"why":"Der was-Satz ist das Subjekt."},
    {"say":"Formulieren Sie mit Korrelat: Ich bestehe auf einer Antwort. Mit: dass Sie antworten.","de":"Ich bestehe darauf, dass Sie antworten."}
  ],
  notes:[
    ["ich bestehe darauf, dass wir heute eine verbindliche Lösung für die Schichtpläne finden.","Darauf ist Pflicht bei bestehen auf."],
    ["Allerdings hängt vieles davon ab, ob die Auftragslage im Frühjahr stabil bleibt.","Davon plus ob, denn die Antwort ist offen."],
    ["Was die Leute vor allem stört, ist die fehlende Planbarkeit.","Ein Subjektsatz mit was."],
    ["Niemand hat damit gerechnet, dass die Nachfrage so stark schwankt.","Rechnen mit: damit."],
    ["Wir legen Wert darauf, dass Schichtänderungen mindestens zwei Wochen im Voraus bekannt gegeben werden.","Wert legen auf: eine Nomen-Verb-Verbindung mit Korrelat."],
    ["Wer unterschreibt, trägt dann allerdings auch die Verantwortung dafür, dass sie eingehalten wird.","Ein Subjektsatz mit wer, und dafür als Korrelat."]
  ]
},
{
  id:"g-c1-konnektoren",
  n:3,
  level:"C1",
  kind:"grammar",
  title:"Zumal, wohingegen, es sei denn: Konnektoren auf C1",
  en:"Advanced connectors: zumal, wohingegen, insofern, geschweige denn",
  topic:"Grammar · Connectors",
  intro:[
    "Willkommen! Auf C1-Niveau geht es nicht mehr nur um weil und obwohl. Sie brauchen Konnektoren, die feine logische Beziehungen ausdrücken.",
    "Heute: zumal, ein zusätzlicher Grund; wohingegen, ein Gegensatz; insofern, als, eine Einschränkung; soweit, ein Umfang; und geschweige denn, eine Steigerung im Negativen. Hören Sie eine Debatte.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie die wichtigen Wörter und ein Gespräch. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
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
  scene:"Jetzt hören Sie eine Podiumsdiskussion über ein Tempolimit auf deutschen Autobahnen. Es diskutieren die Verkehrsexpertin Frau Dr. Hahn und der Vertreter eines Automobilclubs, Herr Wenzel.",
  speakers:{"A":"Moderatorin","B":"Dr. Hahn","C":"Herr Wenzel"},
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
    {"title":"Präzise argumentieren","say":["Auf C1-Niveau will man nicht nur sagen: weil, aber, obwohl. Man will genau zeigen, wie zwei Gedanken zusammenhängen. Ist es ein zusätzlicher Grund? Eine Einschränkung? Ein Gegensatz?","Dafür gibt es Konnektoren, die sehr präzise sind: zumal, insofern als, wohingegen, soweit, geschweige denn, ungeachtet dessen, andernfalls.","Sie hören diese Wörter in Diskussionen, Kommentaren und wissenschaftlichen Texten. Wer sie benutzt, klingt differenziert."],"ex":[["Ich sage ab, zumal ich ohnehin krank bin.","I'm cancelling, especially since I'm ill anyway."]]},
    {"title":"Zumal: ein zusätzlicher Grund","say":["Zumal bedeutet: besonders weil. Es nennt einen zusätzlichen, oft entscheidenden Grund. Ich sage ab, zumal ich ohnehin krank bin. Es gibt schon Gründe abzusagen, und die Krankheit kommt noch dazu.","Zumal leitet einen Nebensatz ein, das Verb steht am Ende. Und zumal steht fast immer nach dem Hauptsatz, nicht am Anfang."],"ex":[["Ich sage ab, zumal ich ohnehin krank bin.","I'm cancelling, especially as I'm ill anyway."],["Es würde CO2 sparen, zumal es fast nichts kostet.","It would save CO2, particularly as it costs almost nothing."]]},
    {"title":"Insofern, als und soweit: Einschränkungen","say":["Insofern, als schränkt eine Aussage ein: Sie gilt nur in einem bestimmten Punkt. Er hat recht, insofern, als die Kosten steigen. Das heißt: In diesem einen Punkt hat er recht, aber nicht in allem.","Soweit und soviel bedeuten: nach dem, was. Soweit ich weiß, ist das Büro geschlossen. Soviel ich gehört habe, kommt er nicht. Man zeigt damit vorsichtig, dass das eigene Wissen begrenzt ist."],"ex":[["Er hat recht, insofern, als die Kosten steigen.","He's right insofar as costs are rising."],["Soweit ich weiß, ist das Büro geschlossen.","As far as I know, the office is closed."]]},
    {"title":"Wohingegen: ein Gegensatz","say":["Wohingegen zeigt einen Gegensatz zwischen zwei Dingen oder Personen. Sie liebt Städte, wohingegen er das Land vorzieht.","Die Bedeutung ist wie während im Sinne eines Gegensatzes, aber wohingegen ist eindeutig. Es kann nie eine Zeit bedeuten.","Auch wohingegen leitet einen Nebensatz ein, das Verb steht am Ende."],"ex":[["Sie liebt Städte, wohingegen er das Land vorzieht.","She loves cities, whereas he prefers the countryside."]]},
    {"title":"Geschweige denn, ungeachtet dessen, andernfalls","say":["Geschweige denn bedeutet: und noch viel weniger. Es kommt nach einem negativen Satz. Ich habe keine Zeit zu lesen, geschweige denn zu schreiben. Wenn schon das Lesen nicht geht, dann das Schreiben erst recht nicht.","Ungeachtet dessen bedeutet: trotzdem, aber formeller. Es steht auf Position eins, danach kommt das Verb.","Andernfalls bedeutet: wenn nicht. Bitte zahlen Sie bis Freitag, andernfalls entstehen Gebühren. Auch andernfalls ist ein Adverb, das Verb kommt direkt danach. Im Alltag sagt man meist sonst."],"ex":[["Ich habe keine Zeit zu lesen, geschweige denn zu schreiben.","I have no time to read, let alone write."],["Bitte zahlen Sie bis Freitag, andernfalls entstehen Gebühren.","Please pay by Friday, otherwise fees will apply."]]},
    {"title":"Die Wortstellung im Überblick","say":["Zumal, insofern als, wohingegen und soweit leiten Nebensätze ein: Verb am Ende.","Ungeachtet dessen und andernfalls sind Adverbien: Verb direkt danach.","Und geschweige denn verbindet oft nur Satzteile, ohne eigenes Verb: Er spricht kaum Englisch, geschweige denn Chinesisch."],"ex":[["Ungeachtet dessen sind wir offen für Limits.","Nonetheless we're open to limits."]]}
  ],
  outro:[
    "Sehr gut! Zumal: ein zusätzlicher Grund. Insofern, als: eine Einschränkung. Soweit: nach meinem Wissen. Wohingegen: ein Gegensatz. Geschweige denn: und noch viel weniger. Ungeachtet dessen: trotzdem. Andernfalls: wenn nicht.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"'zumal' bedeutet…","o":["obwohl","besonders weil","sobald"],"a":1,"why":"zumal = zusätzlicher Grund."},
    {"q":"Ergänzen Sie: Er kann kaum Deutsch, ___ Japanisch.","o":["zumal","geschweige denn","wohingegen"],"a":1,"why":"Negative Steigerung: geschweige denn."},
    {"q":"Wie hoch ist laut Herrn Wenzel die Einsparung?","o":["Unter einem Prozent der Verkehrsemissionen","Zehn Prozent","Ein Drittel"],"a":0,"why":"Unter einem Prozent."},
    {"q":"Womit ist der Automobilclub einverstanden?","o":["Mit einem generellen Limit","Mit Limits auf gefährlichen Strecken","Mit gar keinem Limit"],"a":1,"why":"Offen für Limits auf gefährlichen Strecken."},
    {"q":"Ergänzen Sie: Sie liebt Städte, ___ er das Land vorzieht.","o":["wohingegen","zumal","andernfalls"],"a":0,"why":"Gegensatz: wohingegen."},
    {"say":"Verbinden Sie mit zumal: Ich bleibe zu Hause. Es regnet.","de":"Ich bleibe zu Hause, zumal es regnet."}
  ],
  notes:[
    ["Es würde sofort CO2 einsparen, zumal es praktisch nichts kostet.","Zumal: ein zusätzlicher Grund."],
    ["Soweit ich die Studien kenne, liegt die Einsparung bei unter einem Prozent","Soweit: vorsichtig, nach meinem Wissen."],
    ["Das ist richtig, insofern, als man nur die Autobahnen betrachtet.","Insofern, als: nur in diesem Punkt richtig."],
    ["Andere Länder haben ein Limit, wohingegen Deutschland eine Ausnahme in Europa ist.","Wohingegen: ein Gegensatz."],
    ["Ungeachtet dessen sind wir offen für Limits auf gefährlichen Strecken.","Ungeachtet dessen: trotzdem, mit Verb direkt danach."],
    ["geschweige denn zu überholen.","Geschweige denn: und noch viel weniger."]
  ]
},
{
  id:"g-c1-gerundivum",
  n:5,
  level:"C1",
  kind:"grammar",
  title:"Die zu lösenden Aufgaben: das Gerundivum",
  en:"The gerundive: zu + Partizip I as an adjective",
  topic:"Grammar · Style",
  intro:[
    "Willkommen! Heute lernen Sie eine Struktur, die typisch für Fachtexte, Verwaltung und Nachrichten ist: das Gerundivum. Die zu lösenden Aufgaben. Die noch zu klärenden Fragen. Ein nicht zu unterschätzendes Risiko.",
    "Es ist die Adjektivform von sein plus zu plus Infinitiv: Die Aufgaben sind zu lösen. Daraus wird: die zu lösenden Aufgaben.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie die wichtigen Wörter und ein Gespräch. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["die zu lösende Aufgabe","Eine Aufgabe, die gelöst werden muss.","Das ist die zu lösende Aufgabe."],
    ["die noch zu klärenden Fragen","Fragen, die noch geklärt werden müssen.","Es gibt noch zu klärende Fragen."],
    ["ein nicht zu unterschätzendes Risiko","Ein Risiko, das man nicht unterschätzen darf.","Das ist ein nicht zu unterschätzendes Risiko."],
    ["die zu erwartenden Kosten","Kosten, die man erwarten kann.","Die zu erwartenden Kosten sind hoch."],
    ["der einzureichende Antrag","Ein Antrag, der eingereicht werden muss.","Der einzureichende Antrag liegt bei."],
    ["die Machbarkeitsstudie","Eine Untersuchung, ob etwas möglich ist.","Die Machbarkeitsstudie ist fertig."]
  ],
  scene:"Jetzt hören Sie die Eröffnung einer Projektsitzung. Der Projektleiter Herr Dr. Seidel spricht über den Bau einer neuen Straßenbahnlinie. Achten Sie auf zu plus Partizip vor dem Nomen.",
  speakers:{"A":"Dr. Seidel","B":"Frau Okonkwo"},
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
    {"title":"Was ist das Gerundivum?","say":["Das Gerundivum ist eine kompakte Form aus dem Nominalstil: zu plus Partizip eins, vor einem Nomen. Die zu lösende Aufgabe. Die noch zu klärenden Fragen.","Es klingt kompliziert, aber es ist nur eine Kurzform von etwas, das Sie schon kennen: sein plus zu plus Infinitiv. Die Aufgabe ist zu lösen. Daraus wird: die zu lösende Aufgabe."],"ex":[["Die Aufgabe ist zu lösen.","The task has to be solved."],["die zu lösende Aufgabe","the task to be solved"]]},
    {"title":"Die Bildung Schritt für Schritt","say":["Erstens: Beginnen Sie mit sein plus zu: Die Fragen sind noch zu klären.","Zweitens: Machen Sie aus dem Infinitiv ein Partizip eins, mit d: klären, klärend.","Drittens: Stellen Sie zu davor und das Ganze vor das Nomen, mit Adjektivendung: die noch zu klärenden Fragen.","Alle anderen Wörter, wie noch, stehen vor dem zu. Das Nomen kommt ganz am Ende."],"ex":[["Die Fragen sind noch zu klären.","The questions still need to be clarified."],["die noch zu klärenden Fragen","the questions still to be clarified"]]},
    {"title":"Die Bedeutung: muss oder kann, passiv","say":["Das Gerundivum hat immer eine passive Bedeutung. Und dazu meistens müssen, manchmal können.","Die einzuhaltende Frist: die Frist, die eingehalten werden muss. Die zu erwartenden Kosten: die Kosten, die man erwarten kann. Ein nicht zu unterschätzendes Risiko: ein Risiko, das man nicht unterschätzen darf.","Der Kontext zeigt, ob es muss oder kann bedeutet."],"ex":[["die zu erwartenden Kosten","the expected costs"],["ein nicht zu unterschätzendes Risiko","a risk not to be underestimated"],["die einzuhaltende Frist","the deadline to be met"]]},
    {"title":"Trennbare Verben","say":["Bei trennbaren Verben steht zu in der Mitte, wie beim Infinitiv mit zu: einreichen, einzureichen, der einzureichende Antrag. Einhalten, die einzuhaltende Frist.","Das ergibt ein langes Wort, aber das Prinzip ist gleich."],"ex":[["der einzureichende Antrag","the application to be submitted"],["die einzuhaltende Frist","the deadline to be met"]]},
    {"title":"Erweiterungen und Hörstrategie","say":["Wie beim Partizipialattribut kann das Gerundivum lange Erweiterungen haben: die bis Jahresende zu erledigenden Aufgaben. Die vorrangig zu bearbeitende Aufgabe.","Beim Hören gilt die gleiche Strategie: Wenn nach dem Artikel ein zu kommt, wissen Sie, ein Gerundivum folgt. Warten Sie auf das Nomen, und übersetzen Sie im Kopf: die Aufgaben, die bis Jahresende erledigt werden müssen."],"ex":[["die bis Jahresende zu erledigenden Aufgaben","the tasks to be completed by the end of the year"]]},
    {"title":"Wo hört man das Gerundivum?","say":["Das Gerundivum ist typisch für Verwaltung, Recht, Projektmanagement und Wissenschaft. In einer Besprechung über ein Bauprojekt hören Sie es ständig.","Im Alltag benutzt man es kaum. Dort sagt man lieber: die Fragen, die wir noch klären müssen."],"ex":[["die Fragen, die wir noch klären müssen","the questions we still have to clarify"]]}
  ],
  outro:[
    "Sehr gut! Das Gerundivum ist zu plus Partizip eins vor einem Nomen: die zu lösende Aufgabe. Es kommt von sein plus zu, und es bedeutet passiv plus muss oder kann. Bei trennbaren Verben steht zu in der Mitte.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"'die zu lösenden Aufgaben' bedeutet…","o":["die gelösten Aufgaben","die Aufgaben, die gelöst werden müssen","die lösenden Aufgaben"],"a":1,"why":"Gerundivum = passiv, muss."},
    {"q":"Gerundivum von 'einreichen':","o":["der zu einreichende Antrag","der einzureichende Antrag","der eingereichte Antrag"],"a":1,"why":"Trennbar: ein-zu-reichende."},
    {"q":"Wie hoch sind die zu erwartenden Kosten?","o":["Acht Millionen","Achtzig Millionen","Achthundert Millionen"],"a":1,"why":"Etwa achtzig Millionen Euro."},
    {"q":"Bis wann muss der Förderantrag eingehen?","o":["Bis Jahresende","Bis zum 30. Juni","In einem halben Jahr"],"a":1,"why":"Bis zum dreißigsten Juni."},
    {"q":"'ein nicht zu unterschätzendes Risiko' bedeutet…","o":["ein kleines Risiko","ein Risiko, das man ernst nehmen muss","ein unbekanntes Risiko"],"a":1,"why":"Darf nicht unterschätzt werden."},
    {"say":"Machen Sie ein Gerundivum: die Fragen, die noch geklärt werden müssen.","de":"die noch zu klärenden Fragen"}
  ],
  notes:[
    ["die bis Jahresende zu erledigenden Aufgaben","Die Aufgaben, die bis Jahresende erledigt werden müssen."],
    ["Die zu erwartenden Kosten liegen bei etwa achtzig Millionen Euro.","Die Kosten, die man erwarten kann."],
    ["Das ist ein nicht zu unterschätzendes Risiko.","Ein Risiko, das man nicht unterschätzen darf."],
    ["Die einzureichenden Unterlagen sind sehr umfangreich.","Trennbares Verb: einzureichen, mit zu in der Mitte."],
    ["Gibt es eine einzuhaltende Frist?","Eine Frist, die eingehalten werden muss."],
    ["Dann ist das die vorrangig zu bearbeitende Aufgabe.","Mit Erweiterung: vorrangig."]
  ]
},
{
  id:"g-c1-passiv-erweitert",
  n:6,
  level:"C1",
  kind:"grammar",
  title:"Das hätte verhindert werden können: Passiv mit Modalverben",
  en:"Passive with modal verbs in the past and Konjunktiv",
  topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Das Passiv im Präsens und Präteritum beherrschen Sie. Auf C1-Niveau kommen die komplexen Formen dazu: Passiv mit Modalverben in der Vergangenheit und im Konjunktiv.",
    "Das musste gemacht werden. Das hat gemacht werden müssen. Und vor allem: Das hätte verhindert werden können. Diese Sätze hört man in jeder Diskussion über Fehler und Verantwortung.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie die wichtigen Wörter und ein Gespräch. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["musste gemacht werden","Präteritum Passiv mit Modalverb.","Die Brücke musste gesperrt werden."],
    ["hätte gemacht werden müssen","Konjunktiv zwei der Vergangenheit, im Passiv, mit müssen.","Das hätte früher erkannt werden müssen."],
    ["hätte verhindert werden können","Das war vermeidbar.","Der Unfall hätte verhindert werden können."],
    ["dass … werden musste","Passiv mit Modalverb im Nebensatz.","Es ist klar, dass gehandelt werden musste."],
    ["die Sanierung","Die Renovierung oder Reparatur.","Die Sanierung wurde verschoben."],
    ["die Wartung","Die regelmäßige Kontrolle.","Die Wartung wurde vernachlässigt."]
  ],
  scene:"Jetzt hören Sie einen Ausschnitt aus einem Untersuchungsausschuss. Es geht um die Sperrung einer maroden Autobahnbrücke. Achten Sie auf werden am Satzende mit Modalverben.",
  speakers:{"A":"Abgeordnete","B":"Gutachter"},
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
    {"title":"Passiv mit Modalverben in allen Zeiten","say":["Im Präsens kennen Sie das schon: Die Brücke muss gesperrt werden. Heute lernen Sie die komplexeren Formen: in der Vergangenheit, im Konjunktiv und im Nebensatz.","Diese Formen hören Sie besonders in Untersuchungen, Gerichtsverfahren, Berichten und Diskussionen über Fehler. Wer hätte was tun müssen? Was hätte verhindert werden können?"],"ex":[["Die Brücke muss gesperrt werden.","The bridge must be closed."]]},
    {"title":"Präteritum und Perfekt","say":["Im Präteritum ändert sich nur das Modalverb: Die Brücke musste gesperrt werden. Die Mittel konnten nicht freigegeben werden.","Im Perfekt gibt es eine besondere Form: hat plus drei Infinitive, oder genauer: Partizip, werden und das Modalverb im Infinitiv. Die Brücke hat gesperrt werden müssen.","Diese Perfektform klingt schwer. Darum benutzt man im Gespräch und in Texten fast immer das Präteritum: musste gesperrt werden."],"ex":[["Die Brücke musste gesperrt werden.","The bridge had to be closed."],["Die Mittel konnten nicht freigegeben werden.","The funds couldn't be released."],["Die Brücke hat gesperrt werden müssen.","The bridge has had to be closed."]]},
    {"title":"Konjunktiv zwei der Vergangenheit","say":["Die wichtigste Form heute: hätte plus Partizip plus werden plus Modalverb. Das hätte früher erkannt werden müssen. Der Unfall hätte verhindert werden können.","Die Bedeutung: Etwas war nötig oder möglich, aber es ist nicht passiert. Das ist die typische Form für Kritik und Bedauern.","Das hätte nicht passieren dürfen. Hier ist es kein Passiv, aber das gleiche Muster: hätte plus zwei Infinitive."],"ex":[["Das hätte früher erkannt werden müssen.","That should have been recognised earlier."],["Der Unfall hätte verhindert werden können.","The accident could have been prevented."],["Das hätte nicht passieren dürfen.","That shouldn't have happened."]]},
    {"title":"Im Nebensatz","say":["Im Nebensatz geht das konjugierte Verb normalerweise ans Ende. Im Präteritum ist das einfach: Es ist klar, dass gehandelt werden musste.","Aber bei hätte mit mehreren Infinitiven gibt es eine Ausnahme: Das konjugierte Verb hätte steht nicht am Ende, sondern vor den Infinitiven. Ich glaube, dass es hätte verhindert werden können.","Das klingt ungewohnt, ist aber die korrekte Form. Man hört sie in sehr formeller Sprache."],"ex":[["Es ist klar, dass gehandelt werden musste.","It's clear that action had to be taken."],["Ich glaube, dass es hätte verhindert werden können.","I believe it could have been prevented."]]},
    {"title":"Der Aufbau am Satzende","say":["Am Satzende kann eine lange Kette von Verben stehen. Lesen Sie sie von hinten nach vorne. Hätte verhindert werden können: können, das Modalverb. Werden, das Passiv. Verhindert, die Handlung. Hätte, der Konjunktiv der Vergangenheit.","So entschlüsseln Sie auch sehr lange Formen."],"ex":[["Mit einer rechtzeitigen Sanierung hätte sie verkürzt werden können.","With timely renovation it could have been shortened."]]},
    {"title":"Ausweichformen","say":["Weil diese Formen schwer sind, wählen viele Sprecher einfachere Varianten. Mit man: Man hätte das früher erkennen müssen. Oder mit sollen im Präteritum: Die Sanierung sollte bereits 2019 beginnen.","Beides ist richtig und klingt etwas weniger formell."],"ex":[["Man hätte das früher erkennen müssen.","One should have recognised that earlier."]]}
  ],
  outro:[
    "Sehr gut! Passiv mit Modalverben: im Präteritum musste gemacht werden, im Konjunktiv der Vergangenheit hätte gemacht werden müssen, für Kritik und Bedauern. Im Nebensatz steht hätte vor den Infinitiven. Und lesen Sie lange Verbketten von hinten.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"'Das hätte verhindert werden können' bedeutet…","o":["Es wurde verhindert.","Es wurde nicht verhindert, aber es war möglich.","Es muss verhindert werden."],"a":1,"why":"Konjunktiv II Vergangenheit = nicht passiert."},
    {"q":"Ergänzen Sie: Die Brücke ___ gesperrt werden.","o":["musste","müsste","hat"],"a":0,"why":"Präteritum Passiv mit Modalverb."},
    {"q":"Wann hätten die Risse spätestens entdeckt werden müssen?","o":["Im März","Bei der Prüfung vor fünf Jahren","2019"],"a":1,"why":"Bei der Prüfung vor fünf Jahren."},
    {"q":"Warum wurde die Sanierung verschoben?","o":["Die Mittel wurden nicht freigegeben","Es gab keine Firma","Die Anwohner protestierten"],"a":0,"why":"Weil die Mittel nicht freigegeben werden konnten."},
    {"q":"Welcher Nebensatz ist richtig?","o":["…, dass es hätte verhindert werden können.","…, dass es verhindert werden können hätte.","…, dass es hätte können verhindert werden."],"a":0,"why":"hätte vor der Verbgruppe."},
    {"say":"Formulieren Sie die Kritik: Man hat den Unfall nicht verhindert, das war möglich.","de":"Der Unfall hätte verhindert werden können."}
  ],
  notes:[
    ["musste die Brücke wirklich von einem Tag auf den anderen gesperrt werden?","Präteritum Passiv mit müssen."],
    ["Hätten die Schäden nicht früher erkannt werden müssen?","Konjunktiv zwei der Vergangenheit: eine kritische Frage."],
    ["Die Risse hätten spätestens bei der Prüfung vor fünf Jahren entdeckt werden müssen.","Es war nötig, aber es ist nicht passiert."],
    ["weil die Mittel nicht freigegeben werden konnten.","Im Nebensatz steht konnten am Ende."],
    ["Also hätte die Sperrung verhindert werden können?","Lesen Sie von hinten: können, werden, verhindert, hätte."],
    ["Das muss von Ihnen beurteilt werden, nicht von mir.","Präsens Passiv mit von plus Dativ."]
  ]
},
{
  id:"g-c1-scheinen-pflegen",
  n:8,
  level:"C1",
  kind:"grammar",
  title:"Er scheint krank zu sein: scheinen, pflegen, haben zu, sein zu",
  en:"Modal-like verbs: scheinen, pflegen, haben zu, sein zu",
  topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Heute geht es um Verben, die wie Modalverben funktionieren, aber zu brauchen: scheinen zu, pflegen zu, haben zu und sein zu.",
    "Er scheint krank zu sein: Es sieht so aus. Sie pflegt, früh aufzustehen: Das ist ihre Gewohnheit. Sie haben zu gehorchen: Sie müssen. Und das ist nicht zu ändern: Das kann man nicht ändern.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie die wichtigen Wörter und ein Gespräch. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["scheinen zu","Es sieht so aus, als ob.","Er scheint müde zu sein."],
    ["pflegen zu","Etwas gewöhnlich tun. Gehoben.","Mein Großvater pflegte zu sagen: …"],
    ["haben zu","Müssen, oft streng.","Sie haben sich an die Regeln zu halten."],
    ["sein zu","Kann oder muss gemacht werden.","Das ist nicht zu ändern."],
    ["drohen zu","Es besteht die Gefahr.","Das Projekt droht zu scheitern."],
    ["versprechen zu","Man erwartet, dass.","Der Abend verspricht, spannend zu werden."],
    ["vermögen zu","Können. Sehr gehoben.","Niemand vermag zu sagen, was passiert."]
  ],
  scene:"Jetzt hören Sie zwei Kollegen in einem Verlag, Frau Brenner und Herrn Adler, die über ihren neuen Chef sprechen. Achten Sie auf scheinen, pflegen, haben und sein mit zu.",
  speakers:{"A":"Frau Brenner","B":"Herr Adler"},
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
    {"title":"Verben mit zu wie Modalverben","say":["Einige Verben funktionieren ähnlich wie Modalverben. Sie verändern die Bedeutung eines anderen Verbs. Aber im Gegensatz zu Modalverben brauchen sie zu.","Scheinen, pflegen, drohen, versprechen, vermögen. Und haben und sein mit zu.","Diese Verben machen Ihre Sprache präziser und eleganter. Man hört sie oft in Berichten, Literatur und gehobener Sprache."],"ex":[["Er scheint krank zu sein.","He seems to be ill."]]},
    {"title":"Scheinen zu: eine Vermutung","say":["Scheinen zu bedeutet: Es sieht so aus, als ob. Er scheint krank zu sein. Ich sehe Zeichen dafür, aber ich bin nicht sicher.","Für die Vergangenheit nimmt man den Infinitiv Perfekt: Sie scheint den Termin vergessen zu haben.","Ohne zu und mit Dativ gibt es auch: Es scheint mir, dass. Mir scheint, er ist unzufrieden."],"ex":[["Er scheint sehr ehrgeizig zu sein.","He seems to be very ambitious."],["Sie scheint den Termin vergessen zu haben.","She seems to have forgotten the appointment."]]},
    {"title":"Haben zu und sein zu: Notwendigkeit","say":["Haben zu bedeutet: müssen. Es klingt oft streng und autoritär. Sie haben pünktlich zu erscheinen. Wir hätten uns an seine Vorgaben zu halten. Das Subjekt ist die Person, die etwas tun muss.","Sein zu kennen Sie schon: Es hat eine passive Bedeutung, mit kann oder muss. Das Formular ist vollständig auszufüllen. Das ist nicht zu ändern.","Der Unterschied: Bei haben zu ist das Subjekt aktiv. Bei sein zu ist das Subjekt die Sache, mit der etwas gemacht wird."],"ex":[["Sie haben pünktlich zu erscheinen.","You are to appear on time."],["Das Formular ist vollständig auszufüllen.","The form must be filled in completely."],["Das ist nicht zu ändern.","That can't be changed."]]},
    {"title":"Pflegen zu: eine Gewohnheit","say":["Pflegen zu bedeutet: etwas gewöhnlich, regelmäßig tun. Es klingt gehoben und etwas altmodisch. Er pflegte morgens spazieren zu gehen.","Man hört es vor allem im Präteritum, wenn man über die Gewohnheiten einer Person in der Vergangenheit spricht. Und in der Wendung: wie man zu sagen pflegt."],"ex":[["Er pflegte morgens spazieren zu gehen.","He used to go for a walk in the mornings."],["Wie meine Mutter zu sagen pflegte …","As my mother used to say …"]]},
    {"title":"Drohen, versprechen, vermögen","say":["Drohen zu bedeutet: Es besteht die Gefahr. Das Projekt droht zu scheitern. Hier droht nicht eine Person, sondern die Situation.","Versprechen zu bedeutet: Man erwartet etwas Positives. Der Abend verspricht, spannend zu werden.","Vermögen zu bedeutet: können, sehr gehoben. Niemand vermochte ihn zu trösten. Das hört man fast nur in Literatur."],"ex":[["Das Projekt droht zu scheitern.","The project is in danger of failing."],["Der Abend verspricht, spannend zu werden.","The evening promises to be exciting."],["Niemand vermochte ihn zu trösten.","No one was able to comfort him."]]},
    {"title":"Zwei Bedeutungen bei drohen und versprechen","say":["Drohen und versprechen haben auch ihre normale Bedeutung, mit einer Person als Subjekt. Er droht, die Polizei zu rufen. Er verspricht, pünktlich zu sein.","In der modalen Bedeutung ist das Subjekt oft eine Sache, und es gibt kein Komma: Die Stimmung droht zu kippen. Das ist keine echte Drohung, sondern eine Gefahr."],"ex":[["Er droht, die Polizei zu rufen.","He threatens to call the police."],["Die Stimmung droht zu kippen.","The mood is in danger of turning."]]}
  ],
  outro:[
    "Sehr gut! Scheinen zu: eine Vermutung. Haben zu: müssen, oft streng. Sein zu: passiv mit kann oder muss. Pflegen zu: eine Gewohnheit. Drohen zu: eine Gefahr. Versprechen zu: eine positive Erwartung. Vermögen zu: können, sehr gehoben.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"'Er scheint krank zu sein' bedeutet…","o":["Er ist sicher krank.","Es sieht so aus, als sei er krank.","Er wird krank."],"a":1,"why":"scheinen zu = Eindruck."},
    {"q":"'Sie haben pünktlich zu erscheinen' bedeutet…","o":["Sie können pünktlich kommen.","Sie müssen pünktlich kommen.","Sie sind pünktlich gekommen."],"a":1,"why":"haben zu = müssen."},
    {"q":"Was pflegte der Vorgänger zu tun?","o":["Allein zu entscheiden","Jeden Vorschlag ausführlich zu besprechen","Früh nach Hause zu gehen"],"a":1,"why":"Er pflegte jeden Vorschlag ausführlich zu besprechen."},
    {"q":"Was schlägt Herr Adler vor?","o":["Zu kündigen","Vorher unter vier Augen mit dem Chef zu sprechen","Sich zu beschweren"],"a":1,"why":"Unter vier Augen sprechen."},
    {"q":"'Das Projekt droht zu scheitern' bedeutet…","o":["Jemand droht dem Projekt.","Es besteht die Gefahr, dass es scheitert.","Das Projekt ist gescheitert."],"a":1,"why":"drohen zu = Gefahr."},
    {"say":"Formulieren Sie mit scheinen: Es sieht so aus, als ob er müde ist.","de":"Er scheint müde zu sein."}
  ],
  notes:[
    ["Er scheint sehr ehrgeizig zu sein.","Scheinen zu: Es sieht so aus."],
    ["wir hätten uns an seine Vorgaben zu halten.","Haben zu: müssen, streng. Hier im Konjunktiv, weil es indirekte Rede ist."],
    ["Sein Vorgänger pflegte jeden Vorschlag ausführlich zu besprechen.","Pflegen zu: eine Gewohnheit."],
    ["und jetzt droht die Stimmung zu kippen.","Drohen zu: Es besteht die Gefahr."],
    ["Das verspricht, interessant zu werden.","Versprechen zu: Man erwartet etwas."],
    ["Am Freitag ist das Herbstprogramm vorzustellen.","Sein zu: Es muss vorgestellt werden."]
  ]
},
{
  id:"g-c1-rektion",
  n:9,
  level:"C1",
  kind:"grammar",
  title:"Abhängig von, stolz auf, die Kritik an: Rektion",
  en:"Fixed prepositions with nouns, adjectives and verbs",
  topic:"Grammar · Vocabulary",
  intro:[
    "Willkommen! Auf C1-Niveau werden Fehler bei Präpositionen besonders auffällig. Man sagt Interesse an, nicht Interesse für. Stolz auf, abhängig von, die Kritik an, der Einfluss auf.",
    "Nicht nur Verben, auch Nomen und Adjektive haben feste Präpositionen. Diese Verbindung nennt man Rektion. Heute lernen Sie die wichtigsten Muster, damit Sie präzise argumentieren.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie die wichtigen Wörter und ein Gespräch. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["das Interesse an plus Dativ","Das Interesse an, mit Dativ.","Er zeigt großes Interesse an Politik."],
    ["die Kritik an plus Dativ","Die Kritik an, mit Dativ.","Die Kritik an der Reform wächst."],
    ["der Einfluss auf plus Akkusativ","Der Einfluss auf, mit Akkusativ.","Das hat Einfluss auf die Preise."],
    ["abhängig von","Abhängig von, mit Dativ.","Das ist abhängig vom Wetter."],
    ["stolz auf plus Akkusativ","Stolz auf, mit Akkusativ.","Wir sind stolz auf das Ergebnis."],
    ["zuständig für","Verantwortlich für eine Aufgabe.","Wer ist dafür zuständig?"],
    ["verantwortlich für","Zuständig für eine Aufgabe.","Sie ist verantwortlich für das Budget."],
    ["die Voraussetzung für","Die Bedingung für etwas.","Deutsch ist Voraussetzung für die Stelle."]
  ],
  scene:"Jetzt hören Sie einen Ausschnitt aus einer Wirtschaftssendung. Die Moderatorin interviewt die Gründerin eines Start-ups, Frau Nguyen. Achten Sie auf Nomen und Adjektive mit Präpositionen.",
  speakers:{"A":"Moderatorin","B":"Frau Nguyen"},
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
    {"title":"Was ist Rektion?","say":["Rektion bedeutet: Ein Wort bestimmt, welche Präposition und welcher Fall danach kommt. Bei Verben kennen Sie das: warten auf, denken an.","Auf C1-Niveau ist es wichtig zu wissen: Auch Nomen und Adjektive haben feste Präpositionen. Das Interesse an. Stolz auf. Abhängig von.","Diese Verbindungen machen Ihre Sprache präzise. Und sie sind eine häufige Fehlerquelle, weil sie in jeder Sprache anders sind."],"ex":[["das Interesse an Politik","the interest in politics"],["stolz auf das Ergebnis","proud of the result"]]},
    {"title":"Nomen mit Präposition","say":["Viele Nomen haben die gleiche Präposition wie ihr Verb. Sich interessieren für, aber das Interesse an. Achtung, das ist eine Ausnahme! Kritisieren, die Kritik an. Fragen nach, die Nachfrage nach. Sich ärgern über, der Ärger über.","Weitere wichtige Nomen: der Einfluss auf, die Wut über, die Voraussetzung für, die Bereitschaft zu, die Angst vor.","Der Fall nach der Präposition ist wie immer: an kann Dativ oder Akkusativ haben. Das Interesse an Politik, die Kritik an dem Produkt: Dativ. Der Einfluss auf die Entscheidung: Akkusativ."],"ex":[["die Nachfrage nach Wohnungen","the demand for flats"],["die Kritik an dem Produkt","the criticism of the product"],["der Einfluss auf die Entscheidung","the influence on the decision"]]},
    {"title":"Adjektive mit Präposition","say":["Auch viele Adjektive haben eine feste Präposition. Stolz auf, gespannt auf, neugierig auf. Abhängig von, überzeugt von. Zuständig für, verantwortlich für. Zufrieden mit, einverstanden mit.","Wir sind stolz auf das Ergebnis. Ich bin gespannt auf die Antwort. Sie ist überzeugt von der Idee.","Lernen Sie diese Adjektive immer zusammen mit der Präposition, wie ein Paar."],"ex":[["Wir sind stolz auf das Ergebnis.","We're proud of the result."],["Ich bin gespannt auf die Antwort.","I'm curious about the answer."],["Er ist zuständig für die Forschung.","He's responsible for research."]]},
    {"title":"Mit Nebensatz: das Korrelat","say":["Wenn nach dem Nomen oder Adjektiv ein ganzer Satz folgt, braucht man wieder ein Korrelat: da plus Präposition. Wir sind stolz darauf, dass es geklappt hat.","Bei Nomen: Die Voraussetzung dafür ist, dass wir wachsen. Es gibt Kritik daran, dass das Produkt so teuer ist.","Das funktioniert genau wie bei den Verben mit Präposition."],"ex":[["Wir sind stolz darauf, dass es geklappt hat.","We're proud that it worked out."],["Die Voraussetzung dafür ist, dass wir wachsen.","The prerequisite is that we grow."]]},
    {"title":"Wie lernt man das?","say":["Es gibt einige Muster, die helfen. Gefühle über etwas, das passiert ist, haben oft über: Wut über, Freude über, Ärger über. Erwartungen für die Zukunft haben oft auf: gespannt auf, neugierig auf, Hoffnung auf.","Aber am Ende muss man viele Verbindungen einzeln lernen. Am besten mit einem Beispielsatz, den man laut hört, damit das Ohr die Verbindung kennt."],"ex":[["die Freude über das Geschenk","the joy about the present"],["die Hoffnung auf Frieden","the hope for peace"]]}
  ],
  outro:[
    "Sehr gut! Nicht nur Verben, auch Nomen und Adjektive haben feste Präpositionen: das Interesse an, die Kritik an, der Einfluss auf, stolz auf, abhängig von, zuständig für. Mit einem Nebensatz braucht man ein Korrelat: stolz darauf, dass.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: das Interesse ___ Kunst","o":["für","an","auf"],"a":1,"why":"Interesse an + Dativ."},
    {"q":"Ergänzen Sie: abhängig ___ Investoren","o":["von","an","auf"],"a":0,"why":"abhängig von."},
    {"q":"Woraus stellt das Start-up Verpackungen her?","o":["Aus Holz","Aus Algen","Aus Papier"],"a":1,"why":"Verpackungen aus Algen."},
    {"q":"Was ist laut Frau Nguyen die Voraussetzung für niedrigere Preise?","o":["Mehr Investoren","Eine größere Produktion","Neue Patente"],"a":1,"why":"Eine größere Produktion."},
    {"q":"Ergänzen Sie: der Einfluss ___ die Preise","o":["auf","über","an"],"a":0,"why":"Einfluss auf + Akkusativ."},
    {"say":"Sagen Sie auf Deutsch: We're proud of the result.","de":"Wir sind stolz auf das Ergebnis."}
  ],
  notes:[
    ["Woher kommt Ihr Interesse an diesem Thema?","Interesse an, mit Dativ."],
    ["Aus meiner Wut über den Plastikmüll","Wut über, ein Gefühl über etwas, das passiert ist."],
    ["Ich war schon immer neugierig auf neue Materialien.","Neugierig auf: eine Erwartung."],
    ["Aber wir sind noch stark abhängig von Investoren.","Abhängig von, mit Dativ."],
    ["Der Preis hat großen Einfluss auf die Entscheidung der Kunden.","Einfluss auf, mit Akkusativ."],
    ["Er ist verantwortlich für alle Patente.","Verantwortlich für."]
  ]
},
{
  id:"g-c1-praefixverben",
  n:10,
  level:"C1",
  kind:"grammar",
  title:"Übersetzen oder übersetzen? Verben mit über-, unter-, um-, durch-",
  en:"Separable vs inseparable prefixes: über-, unter-, um-, durch-, wieder-",
  topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Einige Präfixe können trennbar oder untrennbar sein, und das ändert die Bedeutung. Der Fährmann setzt uns über: trennbar, betont auf über, wörtlich. Ich übersetze den Text: untrennbar, betont auf setzen, übertragen.",
    "Die wichtigsten sind über, unter, um, durch und wieder. Hören Sie genau auf die Betonung.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie die wichtigen Wörter und ein Gespräch. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["übersetzen, trennbar und untrennbar","in eine andere Sprache oder ans andere Ufer bringen","Ich übersetze den Brief. Die Fähre setzt uns über."],
    ["umfahren, trennbar und untrennbar","um etwas herumfahren oder umstoßen","Wir umfahren den Stau. Er hat das Schild umgefahren."],
    ["unterhalten, trennbar und untrennbar","sprechen, amüsieren oder darunter halten","Wir unterhalten uns. Halt den Eimer unter!"],
    ["durchschauen, trennbar und untrennbar","erkennen, was jemand plant oder hindurchsehen","Ich habe ihn durchschaut."],
    ["wiederholen, trennbar und untrennbar","noch einmal sagen oder zurückholen","Können Sie das wiederholen?"],
    ["umgehen, trennbar und untrennbar","vermeiden oder behandeln","Er umgeht das Problem. Er geht gut mit Kritik um."]
  ],
  scene:"Jetzt hören Sie zwei Freunde, Ole und Sina, auf einer Autofahrt an die Ostsee. Achten Sie darauf, ob das Präfix betont und abgetrennt wird.",
  speakers:{"A":"Sina","B":"Ole"},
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
    {"title":"Ein Verb, zwei Bedeutungen","say":["Einige Präfixe können trennbar oder untrennbar sein: über, unter, um, durch, wieder. Und mit dem gleichen Präfix kann ein Verb zwei verschiedene Bedeutungen haben.","Übersetzen. Ich setze mit der Fähre über, ans andere Ufer. Oder: Ich übersetze einen Text, in eine andere Sprache.","Wie hört man den Unterschied? An der Betonung, und an der Form."],"ex":[["Die Fähre setzt uns über.","The ferry takes us across."],["Ich übersetze den Text.","I'm translating the text."]]},
    {"title":"Trennbar: wörtlich und betont","say":["Wenn das Präfix trennbar ist, wird es betont, und die Bedeutung ist meistens wörtlich und konkret, oft räumlich.","Umfahren, betont auf um: Er hat das Schild umgefahren. Er ist dagegen gefahren, und das Schild ist umgefallen. Untergehen: Die Sonne geht unter.","Die Formen sind wie bei allen trennbaren Verben: Er fährt das Schild um. Umgefahren, mit g e in der Mitte. Umzufahren."],"ex":[["Er hat das Schild umgefahren.","He knocked the sign over."],["Die Fähre setzt uns über.","The ferry takes us across."],["Halt den Eimer unter!","Hold the bucket underneath!"]]},
    {"title":"Untrennbar: übertragen und unbetont","say":["Wenn das Präfix untrennbar ist, wird das Verb betont, nicht das Präfix. Und die Bedeutung ist oft übertragen oder abstrakt.","Umfahren, betont auf fahren: Wir haben den Stau umfahren. Wir sind um den Stau herumgefahren. Durchschauen: Ich habe ihn durchschaut. Ich habe erkannt, was er plant.","Die Formen sind wie bei be oder ver: Wir umfahren den Stau. Umfahren, ohne g e. Zu umfahren."],"ex":[["Wir haben den Stau umfahren.","We drove around the traffic jam."],["Ich habe ihn durchschaut.","I saw through him."],["Ich habe den Vertrag übersetzt.","I translated the contract."]]},
    {"title":"Häufige Paare","say":["Umgehen: Er umgeht die Regeln, untrennbar, er vermeidet sie. Er geht gut mit Kritik um, trennbar, er behandelt sie gut.","Unterhalten: Wir unterhalten uns, untrennbar, wir sprechen. Halt den Eimer unter, trennbar, darunter.","Wiederholen: Können Sie das wiederholen? Untrennbar, noch einmal sagen. Ich hole das Buch wieder, trennbar, ich hole es zurück.","Die untrennbaren Bedeutungen sind im Alltag oft häufiger."],"ex":[["Er umgeht die Regeln.","He circumvents the rules."],["Er geht gut mit Kritik um.","He handles criticism well."],["Können Sie das bitte wiederholen?","Could you repeat that, please?"]]},
    {"title":"Beim Hören erkennen","say":["Beim Hören gibt es drei Signale. Erstens die Betonung. Zweitens das Partizip: mit g e in der Mitte ist trennbar, ohne g e ist untrennbar. Drittens die Position: Steht das Präfix allein am Satzende, ist es trennbar.","Ich habe den Text übersetzt, ohne g e: untrennbar, also eine andere Sprache. Wir haben übergesetzt, mit g e: trennbar, also mit dem Boot."],"ex":[["Wir haben mit der Fähre übergesetzt.","We crossed over with the ferry."],["Ich habe den Text übersetzt.","I translated the text."]]}
  ],
  outro:[
    "Sehr gut! Bei über, unter, um, durch und wieder gibt es trennbare und untrennbare Verben. Trennbar: Präfix betont, Bedeutung wörtlich, Partizip mit g e in der Mitte. Untrennbar: Verb betont, Bedeutung übertragen, Partizip ohne g e.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Perfekt von übersetzen (in eine andere Sprache):","o":["übergesetzt","übersetzt","geübersetzt"],"a":1,"why":"Untrennbar: kein ge."},
    {"q":"'Er hat das Schild umgefahren' bedeutet…","o":["Er ist um das Schild herumgefahren.","Er hat das Schild umgestoßen."],"a":1,"why":"Trennbar, wörtlich: umstoßen."},
    {"q":"Wie kommen Ole und Sina nach Fehmarn?","o":["Mit dem Zug","Mit der Fähre","Über eine Brücke"],"a":1,"why":"Mit der Fähre übersetzen."},
    {"q":"Was wollte der Vermieter?","o":["Bar bezahlt werden und die Kaution umgehen","Mehr Geld","Den Vertrag ändern"],"a":0,"why":"Er wollte die Kaution umgehen und bar bezahlt werden."},
    {"q":"'mit Kritik umgehen' bedeutet…","o":["Kritik vermeiden","Kritik behandeln, mit ihr zurechtkommen"],"a":1,"why":"Trennbar: umgehen mit = behandeln."},
    {"say":"Sagen Sie auf Deutsch: I saw through him.","de":"Ich habe ihn durchschaut."}
  ],
  notes:[
    ["Sollen wir ihn umfahren?","Untrennbar: um den Stau herumfahren."],
    ["Aber pass auf, dass du kein Reh umfährst!","Trennbar: dagegen fahren, so dass es umfällt."],
    ["Ich habe ihn selbst übersetzt, mit einer App.","Untrennbar, ohne g e: in eine andere Sprache."],
    ["Wir müssen am Ende mit der Fähre übersetzen","Trennbar: ans andere Ufer fahren."],
    ["Das habe ich sofort durchschaut.","Untrennbar: erkannt, was er plant."],
    ["Mit solchen Leuten muss man vorsichtig umgehen.","Trennbar: Leute behandeln."]
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_C1);
if (typeof module !== "undefined") module.exports = GRAMMAR_C1;
