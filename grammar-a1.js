/* A1 grammar classes (the rest of the A1 inventory; see grammar-classes.js for the format). n = position in the level's curriculum. */
const GRAMMAR_A1 = [
{
  id:"g-a1-praesens",
  n:1,
  level:"A1",
  kind:"grammar",
  title:"Ich bin, du bist: das Präsens",
  en:"The present tense, sein and haben",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo und herzlich willkommen! Ich bin Frau Weber. Heute lernen wir das Präsens. Das Präsens ist die Gegenwart: Was passiert jetzt? Was mache ich jeden Tag?",
    "Zuerst erkläre ich Ihnen die Regel. Dann hören Sie ein Gespräch und die wichtigen Wörter. Sie müssen nichts sagen. Hören Sie einfach zu."
  ],
  vocab:[
    ["ich, du, er, sie, es","Das sind die Personen im Singular, also eine Person.","Ich bin Anna. Du bist Tom."],
    ["wir, ihr, sie, Sie","Das sind die Personen im Plural, also mehrere Personen. Und Sie mit großem S ist höflich.","Wir wohnen in Köln."],
    ["wohnen","Wo ist mein Zuhause?","Ich wohne in Berlin."],
    ["arbeiten","Was ist mein Job?","Er arbeitet bei Siemens."],
    ["sein","Ein sehr wichtiges Verb. Es ist unregelmäßig.","Wir sind Freunde."],
    ["haben","Auch ein sehr wichtiges Verb. Es ist auch unregelmäßig.","Sie hat zwei Kinder."]
  ],
  scene:"Jetzt hören Sie ein Gespräch auf einem Nachbarschaftsfest. Petra trifft ihre neuen Nachbarn, Karl und Lisa. Achten Sie auf die Endungen der Verben.",
  speakers:{"A":"Petra","B":"Karl","C":"Lisa"},
  dialogue:[
    ["A","Hallo! Ich bin Petra. Ich wohne im ersten Stock.","Hi! I'm Petra. I live on the first floor."],
    ["B","Hallo Petra! Wir sind Karl und Lisa. Wir wohnen im dritten Stock.","Hi Petra! We're Karl and Lisa. We live on the third floor."],
    ["A","Ah, ihr seid neu hier! Woher kommt ihr?","Ah, you're new here! Where are you from?"],
    ["C","Wir kommen aus Österreich, aus Graz. Und du?","We're from Austria, from Graz. And you?"],
    ["A","Ich komme aus Hamburg. Was macht ihr beruflich?","I'm from Hamburg. What do you do?"],
    ["B","Ich bin Lehrer. Ich arbeite an einer Schule hier in der Nähe.","I'm a teacher. I work at a school near here."],
    ["C","Und ich bin Ärztin. Ich arbeite im Krankenhaus.","And I'm a doctor. I work at the hospital."],
    ["A","Toll! Habt ihr Kinder?","Great! Do you have children?"],
    ["C","Ja, wir haben eine Tochter. Sie heißt Mia und ist sechs.","Yes, we have a daughter. Her name is Mia and she's six."],
    ["A","Ich habe einen Sohn. Er ist auch sechs! Er spielt gern Fußball.","I have a son. He's six too! He likes playing football."],
    ["B","Super, dann spielen die Kinder bestimmt bald zusammen.","Great, then the kids will surely play together soon."]
  ],
  points:[
    {"title":"Wofür brauchen wir das Präsens?","say":["Das Präsens ist die wichtigste Zeitform im Deutschen. Wir benutzen es für drei Dinge.","Erstens für Dinge, die jetzt passieren. Ich trinke gerade einen Kaffee.","Zweitens für Dinge, die man oft oder immer macht. Ich arbeite jeden Tag. Ich wohne in Berlin.","Und drittens auch für die Zukunft, wenn ein Zeitwort dabei ist, zum Beispiel morgen. Morgen fahre ich nach Hamburg. Das Deutsche braucht dafür kein extra Futur.","Darum können Sie mit dem Präsens schon fast alles sagen."],"ex":[["Ich trinke gerade einen Kaffee.","I'm drinking a coffee right now."],["Ich arbeite jeden Tag.","I work every day."],["Morgen fahre ich nach Hamburg.","Tomorrow I'm going to Hamburg."]]},
    {"title":"Stamm und Endung","say":["Jedes Verb hat im Wörterbuch eine Grundform. Man sagt dazu Infinitiv. Fast alle Infinitive enden auf e n: wohnen, kommen, spielen, arbeiten.","Nehmen Sie die Endung e n weg. Was bleibt, ist der Stamm. Wohnen, Stamm wohn. Kommen, Stamm komm. Spielen, Stamm spiel.","An den Stamm hängen wir eine neue Endung. Diese Endung zeigt, wer etwas macht. Das ist das Geheimnis des Präsens: Stamm plus Endung."],"ex":[["wohnen: wohn plus en","to live: stem plus ending"],["kommen: komm plus en","to come: stem plus ending"],["spielen: spiel plus en","to play: stem plus ending"]]},
    {"title":"Die Endungen","say":["Jetzt die Endungen. Hören Sie sie ein paar Mal. Ich: e. Du: s t. Er, sie, es: t. Wir: e n. Ihr: t. Sie und sie: e n.","Mit dem Verb kommen klingt das so: ich komme, du kommst, er kommt, wir kommen, ihr kommt, sie kommen.","Sehen Sie etwas Interessantes? Wir und sie haben die gleiche Form: wir kommen, sie kommen. Das ist auch die Form des Infinitivs. Und er und ihr haben auch die gleiche Endung, t: er kommt, ihr kommt.","Die Endung ist sehr wichtig. Sie sagt uns die Person. Darum hören Sie im Gespräch immer genau auf das Ende des Verbs."],"ex":[["ich komme, du kommst, er kommt","I come, you come, he comes"],["wir spielen, ihr spielt, sie spielen","we play, you play, they play"],["ich wohne, du wohnst, sie wohnt","I live, you live, she lives"]]},
    {"title":"Ein kleines e für die Aussprache","say":["Manchmal endet der Stamm auf t oder d. Zum Beispiel arbeiten, Stamm arbeit. Oder finden, Stamm find.","Versuchen Sie einmal, arbeit und s t zusammen zu sagen. Das ist sehr schwer. Darum sagen wir ein kleines e dazwischen: du arbeitest, er arbeitet, ihr arbeitet.","Das e hat keine Bedeutung. Es hilft nur beim Sprechen. Das Gleiche passiert bei Stämmen wie rechn oder öffn: du rechnest, sie öffnet."],"ex":[["du arbeitest, sie arbeitet","you work, she works"],["du findest, er findet","you find, he finds"],["Ihr arbeitet viel.","You work a lot."]]},
    {"title":"Sein und haben","say":["Zwei Verben sind ganz besonders: sein und haben. Wir brauchen sie jeden Tag, darum haben sie ihre eigenen Formen. Sie sind unregelmäßig. Man muss sie einfach auswendig lernen.","Sein: ich bin, du bist, er ist, wir sind, ihr seid, sie sind.","Haben: ich habe, du hast, er hat, wir haben, ihr habt, sie haben.","Mit sein sagen wir, wer oder wie jemand ist: Ich bin Lehrer. Ich bin müde. Mit haben sagen wir, was jemand hat: Ich habe einen Sohn. Ich habe Zeit.","Später brauchen Sie sein und haben auch für die Vergangenheit. Darum sind sie so wichtig."],"ex":[["Ich bin Lehrer. Du bist Ärztin.","I'm a teacher. You're a doctor."],["Ihr seid neu hier.","You're new here."],["Er hat einen Sohn. Hast du Kinder?","He has a son. Do you have children?"]]},
    {"title":"Du, ihr oder Sie?","say":["Viele Sprachen haben nur ein Wort für die Person, mit der man spricht. Im Deutschen gibt es drei.","Du sagt man zu einer Person, die man gut kennt: zu Freunden, zur Familie, zu Kindern. Auch junge Leute sagen oft du zueinander.","Ihr ist der Plural von du. Man spricht mit zwei oder mehr Personen, die man duzt.","Sie mit großem S ist die höfliche Form. Man sagt es zu Erwachsenen, die man nicht gut kennt: im Geschäft, beim Arzt, bei der Arbeit. Sie ist für eine Person und auch für mehrere Personen gleich.","Ein wichtiger Punkt: Sie hat immer die Endung e n, genau wie wir. Hören Sie den Unterschied."],"ex":[["Woher kommst du?","Where are you from? (one friend)"],["Woher kommt ihr?","Where are you from? (friends)"],["Woher kommen Sie?","Where are you from? (polite)"]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler ist: ich kommen oder du komme. Das Verb passt dann nicht zur Person. Denken Sie immer zuerst: Wer macht es? Dann wählen Sie die Endung.","Ein zweiter Fehler: Viele Lernende sagen du zu einer fremden Person, zum Beispiel im Geschäft. Das ist nicht schlimm, aber es klingt unhöflich. Wenn Sie nicht sicher sind, sagen Sie Sie.","Und ein dritter Fehler: ich bin gehe. In manchen Sprachen hat die Gegenwart zwei Verben. Im Deutschen nicht. Man sagt nur: ich gehe."],"ex":[["Ich gehe nach Hause.","I'm going home."],["Wohnen Sie hier?","Do you live here? (polite)"]]}
  ],
  outro:[
    "Sehr gut! Heute haben Sie das Präsens gelernt. Das Verb hat einen Stamm und eine Endung. Die Endung zeigt die Person: e, s t, t, e n, t, e n. Sein und haben sind unregelmäßig. Und: du für Freunde, ihr für mehrere Freunde, Sie für höfliche Situationen.",
    "Jetzt kommt das Quiz. Viel Spaß!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Du ___ in Berlin. (wohnen)","o":["wohne","wohnst","wohnt"],"a":1,"why":"Mit du ist die Endung -st: du wohnst.","en":{"q":"Complete: Du ___ in Berlin. (wohnen)","why":"du → -st."}},
    {"q":"Ergänzen Sie: Wir ___ Freunde. (sein)","o":["sind","seid","sein"],"a":0,"why":"Sein ist unregelmäßig: wir sind.","en":{"q":"Complete: Wir ___ Freunde. (sein)","why":"wir sind."}},
    {"q":"Ergänzen Sie: Er ___ zwei Kinder. (haben)","o":["habt","hat","haben"],"a":1,"why":"Haben ist unregelmäßig: er hat.","en":{"q":"Complete: Er ___ zwei Kinder. (haben)","why":"er hat."}},
    {"q":"Woher kommen Karl und Lisa?","o":["Aus Hamburg","Aus Graz in Österreich","Aus Berlin"],"a":1,"why":"Wir kommen aus Österreich, aus Graz.","en":{"q":"Where are Karl and Lisa from?","o":["Hamburg","Graz in Austria","Berlin"]}},
    {"q":"Sie fragen zwei Freunde nach ihrem Land. Was sagen Sie?","o":["Woher kommst du?","Woher kommt ihr?","Woher kommen Sie?"],"a":1,"why":"Zwei Freunde: ihr. Also: Woher kommt ihr?","en":{"q":"You ask two friends where they're from:","why":"Several friends: ihr kommt."}},
    {"say":"Bilden Sie einen Satz: wir / wohnen / in Köln","de":"Wir wohnen in Köln.","en":{"q":"Say in German: We live in Cologne."}}
  ],
  notes:[
    ["Ich wohne im ersten Stock.","Ich wohne: Die Person ist ich, also hat das Verb die Endung e."],
    ["Wir sind Karl und Lisa.","Wir sind: Das ist das Verb sein. Es ist unregelmäßig."],
    ["Ah, ihr seid neu hier! Woher kommt ihr?","Petra spricht mit zwei Personen. Sie sind Freunde, also sagt sie ihr. Ihr seid, ihr kommt: Die Endung bei ihr ist t."],
    ["Ich arbeite an einer Schule hier in der Nähe.","Ich arbeite: Der Stamm ist arbeit. Er endet auf t. Bei ich ist das kein Problem, die Endung ist einfach e."],
    ["Habt ihr Kinder?","Das ist das Verb haben mit ihr. Ihr habt."],
    ["Er spielt gern Fußball.","Er spielt: Bei er, sie und es ist die Endung immer t."]
  ]
},
{
  id:"g-a1-vokalwechsel",
  n:2,
  level:"A1",
  kind:"grammar",
  title:"Du sprichst, er fährt: Verben mit Vokalwechsel",
  en:"Verbs with a vowel change",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir eine wichtige Besonderheit im Präsens: Verben mit Vokalwechsel. Das heißt, der Vokal im Verb ändert sich.",
    "Zum Beispiel: ich spreche, aber du sprichst. Ich fahre, aber du fährst. Hören Sie einfach zu. Am Ende gibt es ein kleines Quiz."
  ],
  vocab:[
    ["sprechen: du sprichst, er spricht","Ein Verb mit e und i. Man redet.","Sprichst du Deutsch?"],
    ["essen: du isst, er isst","Man isst Essen, zum Beispiel Brot. Aus e wird i.","Er isst kein Fleisch."],
    ["nehmen: du nimmst, er nimmt","Man nimmt etwas in die Hand, oder man bestellt etwas. Aus e wird i.","Was nimmst du?"],
    ["lesen: du liest, sie liest","Man liest ein Buch oder eine Zeitung. Aus e wird i e.","Sie liest jeden Abend."],
    ["sehen: du siehst, er sieht","Man sieht mit den Augen. Aus e wird i e.","Siehst du den Bus?"],
    ["fahren: du fährst, er fährt","Man fährt mit dem Auto, mit dem Bus oder mit dem Fahrrad. Aus a wird ä.","Er fährt mit dem Rad."],
    ["schlafen: du schläfst, sie schläft","Man schläft im Bett, in der Nacht. Aus a wird ä.","Das Baby schläft."],
    ["laufen: du läufst, er läuft","Man läuft, das heißt, man geht zu Fuß oder schnell. Aus au wird äu.","Sie läuft jeden Morgen."]
  ],
  scene:"Jetzt hören Sie ein Gespräch am Morgen in einer Wohngemeinschaft. Julia und Can frühstücken in der Küche. Achten Sie auf die Verben mit du und er.",
  speakers:{"A":"Julia","B":"Can"},
  dialogue:[
    ["A","Morgen, Can! Was isst du da?","Morning, Can! What are you eating there?"],
    ["B","Müsli. Ich esse jeden Morgen Müsli. Und du? Isst du nichts?","Muesli. I eat muesli every morning. And you? Aren't you eating anything?"],
    ["A","Nein, ich nehme nur einen Kaffee. Ich fahre gleich zur Uni.","No, I'll just have a coffee. I'm going to uni in a minute."],
    ["B","Fährst du mit dem Bus?","Are you taking the bus?"],
    ["A","Nein, ich laufe. Es ist nicht weit. Und du? Was machst du heute?","No, I'm walking. It's not far. And you? What are you doing today?"],
    ["B","Ich lese ein Buch für meinen Kurs, und am Abend sehe ich einen Film.","I'm reading a book for my course, and in the evening I'm watching a film."],
    ["A","Liest du auf Deutsch?","Are you reading in German?"],
    ["B","Ja! Mein Lehrer spricht nur Deutsch im Kurs. Und er spricht sehr schnell.","Yes! My teacher only speaks German in class. And he speaks very fast."],
    ["A","Und wo ist Max? Schläft er noch?","And where's Max? Is he still sleeping?"],
    ["B","Ja, Max schläft immer bis zehn. Er sieht nie den Morgen!","Yes, Max always sleeps till ten. He never sees the morning!"]
  ],
  points:[
    {"title":"Worum geht es?","say":["Im letzten Kurs haben Sie gelernt: Verb gleich Stamm plus Endung. Das stimmt für die meisten Verben.","Aber bei einigen wichtigen Verben ändert sich im Präsens auch der Vokal im Stamm. Ein Vokal ist a, e, i, o oder u. Man sagt dazu Vokalwechsel.","Diese Verben sind sehr häufig: essen, sprechen, lesen, sehen, fahren, schlafen. Sie hören sie jeden Tag. Darum lohnt es sich, die Regel gut zu verstehen."],"ex":[["ich spreche, du sprichst","I speak, you speak"],["ich fahre, du fährst","I drive, you drive"]]},
    {"title":"Nur bei du und er, sie, es","say":["Die gute Nachricht: Der Vokal ändert sich nur bei zwei Personen. Bei du und bei er, sie, es.","Bei ich, wir, ihr und sie bleibt alles normal. Hören Sie: ich spreche, du sprichst, er spricht. Und dann wieder normal: wir sprechen, ihr sprecht, sie sprechen.","Die Endungen bleiben übrigens gleich: e, s t, t, e n, t, e n. Nur der Vokal ist anders.","Warum gibt es das? Das ist eine sehr alte Regel der deutschen Sprache, viele hundert Jahre alt. Auch im Englischen gibt es ähnliche alte Formen."],"ex":[["ich spreche, du sprichst, er spricht, wir sprechen","I speak, you speak, he speaks, we speak"],["ich fahre, du fährst, sie fährt, ihr fahrt","I drive, you drive, she drives, you drive"]]},
    {"title":"Muster eins: aus e wird i","say":["Das erste Muster: Ein kurzes e wird zu einem kurzen i.","Sprechen: du sprichst, er spricht. Helfen: du hilfst, er hilft. Geben: du gibst, er gibt. Nehmen: du nimmst, er nimmt. Essen: du isst, er isst.","Bei nehmen ändert sich noch mehr: Aus h wird m m. Du nimmst. Das müssen Sie einfach lernen."],"ex":[["Er hilft mir.","He helps me."],["Was nimmst du?","What are you having?"],["Sie isst gern Obst.","She likes eating fruit."]]},
    {"title":"Muster zwei: aus e wird ie","say":["Das zweite Muster: Ein langes e wird zu einem langen i. Man schreibt i e.","Lesen: du liest, er liest. Sehen: du siehst, er sieht. Auch fernsehen: Sie sieht fern."],"ex":[["Liest du gern?","Do you like reading?"],["Sie sieht fern.","She's watching TV."],["Er sieht den Bus nicht.","He doesn't see the bus."]]},
    {"title":"Muster drei: aus a wird ä","say":["Das dritte Muster: Aus a wird ä, und aus a u wird ä u.","Fahren: du fährst, er fährt. Schlafen: du schläfst, er schläft. Tragen: du trägst, sie trägt. Laufen: du läufst, er läuft.","Hören Sie genau hin. Der Unterschied zwischen a und ä ist klein, aber wichtig. Er fahrt ist falsch. Richtig ist: Er fährt."],"ex":[["Du trägst eine schöne Jacke.","You're wearing a nice jacket."],["Er schläft noch.","He's still asleep."],["Fährst du mit dem Bus?","Are you going by bus?"]]},
    {"title":"Wie erkenne ich diese Verben?","say":["Sie können es leider nicht am Infinitiv sehen. Sprechen hat einen Vokalwechsel, aber gehen nicht. Fahren hat einen, aber machen nicht.","Ein guter Tipp: In vielen Wörterbüchern steht die er-Form dabei: sprechen, er spricht. Lernen Sie diese Verben immer mit der er-Form zusammen.","Noch ein Tipp: Die Form mit du und die Form mit er haben immer den gleichen Vokal. Wenn Sie er spricht kennen, kennen Sie auch du sprichst."],"ex":[["sprechen, er spricht","speak, he speaks"],["schlafen, er schläft","sleep, he sleeps"]]},
    {"title":"Zwei Spezialfälle: wissen und werden","say":["Zwei Verben sind noch spezieller. Wissen: ich weiß, du weißt, er weiß, wir wissen, ihr wisst, sie wissen. Bei ich und er gibt es keine Endung, wie bei den Modalverben.","Werden: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden. Werden bedeutet: Etwas ändert sich. Es wird kalt. Er wird Arzt.","Beide Verben sind sehr häufig. Hören Sie sie noch einmal."],"ex":[["Weißt du das?","Do you know that?"],["Ich weiß es nicht.","I don't know."],["Es wird kalt.","It's getting cold."]]}
  ],
  outro:[
    "Prima! Viele Verben ändern den Vokal, aber nur bei du und bei er, sie, es. Aus e wird i, aus e wird i e, aus a wird ä. Und wissen und werden sind besonders.",
    "Jetzt testen Sie Ihr Wissen im Quiz."
  ],
  quiz:[
    {"q":"Ergänzen Sie: Du ___ Deutsch. (sprechen)","o":["sprechst","sprichst","sprecht"],"a":1,"why":"Aus e wird i: du sprichst.","en":{"q":"Complete: Du ___ Deutsch. (sprechen)","why":"e → i: du sprichst."}},
    {"q":"Ergänzen Sie: Er ___ nach Hause. (fahren)","o":["fahrt","fährt","fähre"],"a":1,"why":"Aus a wird ä: er fährt.","en":{"q":"Complete: Er ___ nach Hause. (fahren)","why":"a → ä: er fährt."}},
    {"q":"Ergänzen Sie: Wir ___ ein Buch. (lesen)","o":["liest","lesen","liesen"],"a":1,"why":"Mit wir ändert sich der Vokal nicht: wir lesen.","en":{"q":"Complete: Wir ___ ein Buch. (lesen)","why":"No change with wir: wir lesen."}},
    {"q":"Wie kommt Julia zur Uni?","o":["Mit dem Bus","Zu Fuß","Mit dem Fahrrad"],"a":1,"why":"Julia sagt: Ich laufe. Es ist nicht weit.","en":{"q":"How does Julia get to uni?","o":["By bus","She walks","By bike"],"why":"Ich laufe. Es ist nicht weit."}},
    {"q":"Wer schläft noch?","o":["Can","Julia","Max"],"a":2,"why":"Max schläft immer bis zehn.","en":{"q":"Who is still sleeping?"}},
    {"say":"Fragen Sie mit du: sprechen / Deutsch","de":"Sprichst du Deutsch?","en":{"q":"Say in German: Do you speak German? (du)"}}
  ],
  notes:[
    ["Was isst du da?","Essen mit du: du isst. Aus e wird i."],
    ["Ich esse jeden Morgen Müsli.","Mit ich gibt es keinen Wechsel: ich esse."],
    ["Fährst du mit dem Bus?","Fahren mit du: du fährst. Aus a wird ä."],
    ["Liest du auf Deutsch?","Lesen mit du: du liest. Aus e wird i e."],
    ["Mein Lehrer spricht nur Deutsch im Kurs.","Sprechen mit er: er spricht. Aus e wird i."],
    ["Schläft er noch?","Schlafen mit er: er schläft. Aus a wird ä."]
  ]
},
{
  id:"g-a1-satzbau",
  n:3,
  level:"A1",
  kind:"grammar",
  title:"Wer? Wo? Kommst du? Satzbau und Fragen",
  en:"Word order and questions",
  topic:"Grammar · Sentence structure",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute geht es um den Satzbau. Wo steht das Verb im deutschen Satz? Und wie macht man Fragen?",
    "Das ist eine der wichtigsten Regeln im Deutschen. Hören Sie gut zu."
  ],
  vocab:[
    ["wer?","Fragewort für Personen.","Wer ist das?"],
    ["was?","Fragewort für Dinge.","Was machst du?"],
    ["wo? woher? wohin?","Fragewörter für Orte: Wo bin ich? Woher komme ich? Wohin gehe ich?","Wohin fährst du?"],
    ["wann?","Fragewort für die Zeit.","Wann kommt der Zug?"],
    ["wie?","Fragewort für die Art und Weise.","Wie geht es dir?"],
    ["warum?","Fragewort für den Grund.","Warum lernst du Deutsch?"],
    ["ja, nein, doch","Antworten. Doch ist die positive Antwort auf eine negative Frage.","Kommst du nicht? Doch!"]
  ],
  scene:"Jetzt hören Sie ein Gespräch am Bahnhof. Sara und Oliver treffen sich zufällig. Achten Sie auf die Position des Verbs und auf die Fragen.",
  speakers:{"A":"Oliver","B":"Sara"},
  dialogue:[
    ["A","Sara? Bist du das?","Sara? Is that you?"],
    ["B","Oliver! Was machst du denn hier?","Oliver! What are you doing here?"],
    ["A","Ich fahre nach Leipzig. Und du? Wohin fährst du?","I'm going to Leipzig. And you? Where are you going?"],
    ["B","Ich fahre auch nach Leipzig! Wann fährt dein Zug?","I'm going to Leipzig too! When does your train leave?"],
    ["A","Um zehn Uhr. Heute fahre ich zu meiner Schwester.","At ten. Today I'm going to my sister's."],
    ["B","Wohnt deine Schwester in Leipzig?","Does your sister live in Leipzig?"],
    ["A","Ja, seit zwei Jahren. Kennst du Leipzig nicht?","Yes, for two years. Don't you know Leipzig?"],
    ["B","Doch, ich kenne Leipzig gut! Ich arbeite dort.","Yes I do, I know Leipzig well! I work there."],
    ["A","Wirklich? Warum wohnst du nicht dort?","Really? Why don't you live there?"],
    ["B","Meine Familie wohnt hier. Dann fahren wir zusammen?","My family lives here. So shall we travel together?"],
    ["A","Ja, gern!","Yes, gladly!"]
  ],
  points:[
    {"title":"Warum ist die Wortstellung so wichtig?","say":["Im Deutschen ist die Position des Verbs sehr wichtig. Sie ist sogar wichtiger als im Englischen.","Es gibt drei Grundmuster: den normalen Satz, die W-Frage und die Ja-Nein-Frage. In jedem Muster hat das Verb eine feste Position.","Wenn Sie diese drei Muster kennen, verstehen Sie viel besser, was Sie hören. Und Ihre Sätze klingen sofort deutscher."],"ex":[["Ich wohne in Berlin.","I live in Berlin."],["Wo wohnst du?","Where do you live?"],["Wohnst du in Berlin?","Do you live in Berlin?"]]},
    {"title":"Der normale Satz: das Verb auf Position zwei","say":["In einem normalen Satz steht das Verb immer auf Position zwei. Position heißt nicht Wort Nummer zwei, sondern Satzteil Nummer zwei.","Ich fahre heute nach Leipzig. Ich ist Position eins, fahre ist Position zwei.","Ein Satzteil kann auch mehrere Wörter haben. Meine Schwester wohnt in Leipzig. Meine Schwester ist ein Satzteil, Position eins. Das Verb wohnt ist Position zwei."],"ex":[["Ich fahre heute nach Leipzig.","I'm going to Leipzig today."],["Meine Schwester wohnt in Leipzig.","My sister lives in Leipzig."]]},
    {"title":"Was steht auf Position eins?","say":["Auf Position eins steht oft das Subjekt, also die Person. Aber nicht immer. Man kann auch mit einer Zeit oder einem Ort beginnen.","Heute fahre ich nach Leipzig. Um zehn Uhr fährt der Zug. In Leipzig wohnt meine Schwester.","Was passiert dann? Das Verb bleibt auf Position zwei. Das Subjekt geht nach hinten, direkt hinter das Verb.","Warum macht man das? Man beginnt mit der Information, die man betonen möchte, oder mit der Information, die schon bekannt ist. Das Verb ist wie ein fester Punkt in der Mitte. Alles andere kann sich bewegen."],"ex":[["Heute fahre ich nach Leipzig.","Today I'm going to Leipzig."],["Um zehn Uhr fährt der Zug.","The train leaves at ten."],["Am Wochenende arbeite ich nicht.","I don't work at the weekend."]]},
    {"title":"Die W-Frage","say":["Die W-Frage beginnt mit einem Fragewort. Fast alle Fragewörter beginnen mit w: wer, was, wo, woher, wohin, wann, wie, warum. Darum heißen sie W-Fragen.","Nach dem Fragewort kommt sofort das Verb. Das Fragewort ist Position eins, das Verb ist Position zwei, genau wie im normalen Satz.","Wo wohnst du? Wann fährt der Zug? Warum lernst du Deutsch?","Bei einer W-Frage geht die Stimme am Ende normalerweise nach unten."],"ex":[["Wo wohnst du?","Where do you live?"],["Wann fährt der Zug?","When does the train leave?"],["Warum lernst du Deutsch?","Why are you learning German?"]]},
    {"title":"Die Ja-Nein-Frage","say":["Die zweite Frage hat kein Fragewort. Die Antwort ist ja oder nein. Darum heißt sie Ja-Nein-Frage.","Hier steht das Verb ganz am Anfang, auf Position eins. Dann kommt das Subjekt. Wohnst du in Leipzig? Kommst du mit? Hast du Zeit?","Bei dieser Frage geht die Stimme am Ende nach oben. In manchen Sprachen braucht man für eine Frage ein extra Hilfswort. Im Deutschen nicht. Man stellt einfach das Verb nach vorne."],"ex":[["Wohnst du in Leipzig?","Do you live in Leipzig?"],["Kommst du mit?","Are you coming along?"],["Hast du Zeit?","Do you have time?"]]},
    {"title":"Ja, nein und doch","say":["Auf eine Ja-Nein-Frage antwortet man mit ja oder mit nein. Aber das Deutsche hat noch ein drittes Wort: doch.","Doch benutzt man nur nach einer negativen Frage, also einer Frage mit nicht oder kein. Und nur, wenn die Antwort positiv ist.","Kommst du nicht mit? Doch, ich komme mit! Hast du keine Zeit? Doch, ich habe Zeit.","Ja passt hier nicht. Ja würde die negative Frage bestätigen, und das ist verwirrend. Doch ist klar: Das Gegenteil ist richtig."],"ex":[["Kommst du nicht mit? Doch, ich komme mit.","Aren't you coming? Yes, I am."],["Hast du keine Zeit? Doch, ich habe Zeit.","Don't you have time? Yes, I do."],["Kommst du mit? Ja!","Are you coming? Yes!"]]},
    {"title":"Typische Fehler","say":["Der häufigste Fehler ist: Heute ich fahre nach Leipzig. So sagt man es im Englischen. Im Deutschen muss das Verb direkt nach heute kommen: Heute fahre ich nach Leipzig.","Ein zweiter Fehler: Wo du wohnst? Auch hier muss das Verb direkt nach dem Fragewort kommen: Wo wohnst du?","Denken Sie immer daran: Das Verb ist der Chef im Satz. Es hat seinen festen Platz."],"ex":[["Heute fahre ich nach Leipzig.","Today I'm going to Leipzig."],["Wo wohnst du?","Where do you live?"]]}
  ],
  outro:[
    "Sehr gut! Das Verb steht im Satz auf Position zwei. In W-Fragen kommt zuerst das Fragewort, dann das Verb. In Ja-Nein-Fragen steht das Verb am Anfang. Und doch ist die positive Antwort auf eine negative Frage.",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Welcher Satz ist richtig?","o":["Heute ich fahre nach Berlin.","Heute fahre ich nach Berlin.","Heute fahre nach Berlin ich."],"a":1,"why":"Das Verb steht auf Position zwei. Danach kommt das Subjekt.","en":{"q":"Which word order is correct?","why":"Verb in position two, then the subject."}},
    {"q":"Welche Frage beantwortet man mit Ja oder Nein?","o":["Wo wohnst du?","Wohnst du hier?","Du wohnst hier."],"a":1,"why":"Bei einer Ja-Nein-Frage steht das Verb am Anfang.","en":{"q":"Which is a yes/no question?","why":"Verb first."}},
    {"q":"„Hast du keine Zeit?“ Sie haben Zeit. Was antworten Sie?","o":["Ja.","Nein.","Doch."],"a":2,"why":"Die Frage ist negativ, die Antwort ist positiv. Dann sagt man doch.","en":{"q":"'Hast du keine Zeit?' You do have time. You answer:","why":"Doch = yes to a negative question."}},
    {"q":"Wo arbeitet Sara?","o":["In Berlin","In Leipzig","Am Bahnhof"],"a":1,"why":"Ich kenne Leipzig gut! Ich arbeite dort.","en":{"q":"Where does Sara work?","o":["In Berlin","In Leipzig","At the station"]}},
    {"q":"Ergänzen Sie: ___ fährt der Zug? Um zehn Uhr.","o":["Wo","Wann","Wer"],"a":1,"why":"Man fragt nach der Zeit: wann?","en":{"q":"Complete: ___ fährt der Zug? — Um zehn Uhr.","why":"Time: wann."}},
    {"say":"Fragen Sie mit du: wohin / fahren","de":"Wohin fährst du?","en":{"q":"Say in German: Where are you going? (du)"}}
  ],
  notes:[
    ["Wohin fährst du?","Eine W-Frage: zuerst das Fragewort wohin, dann das Verb fährst auf Position zwei."],
    ["Heute fahre ich zu meiner Schwester.","Der Satz beginnt mit heute. Das Verb fahre bleibt auf Position zwei, und ich kommt danach."],
    ["Wohnt deine Schwester in Leipzig?","Eine Ja-Nein-Frage. Das Verb wohnt steht ganz am Anfang."],
    ["Kennst du Leipzig nicht?","Eine negative Frage mit nicht."],
    ["Doch, ich kenne Leipzig gut!","Die Antwort ist positiv. Deshalb sagt Sara doch, nicht ja."]
  ]
},
{
  id:"g-a1-plural",
  n:5,
  level:"A1",
  kind:"grammar",
  title:"Ein Apfel, zwei Äpfel: der Plural",
  en:"Plural nouns",
  topic:"Grammar · Nouns",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir den Plural. Ein Apfel, zwei Äpfel. Ein Kind, drei Kinder.",
    "Der deutsche Plural hat verschiedene Formen. Ich zeige Ihnen die Muster und wie man sie leicht hört."
  ],
  vocab:[
    ["der Apfel, die Äpfel","Ein Obst. Im Plural mit Umlaut und ohne Endung.","Ich kaufe drei Äpfel."],
    ["die Tomate, die Tomaten","Ein rotes Gemüse. Im Plural mit n.","Die Tomaten sind rot."],
    ["das Ei, die Eier","Hühner legen Eier. Im Plural mit e r.","Wir brauchen sechs Eier."],
    ["der Tisch, die Tische","Ein Möbelstück. Im Plural mit e.","Die Tische sind neu."],
    ["das Auto, die Autos","Man fährt damit. Im Plural mit s.","Hier stehen viele Autos."],
    ["der Lehrer, die Lehrer","Eine Person, die unterrichtet. Im Plural ohne Endung.","Die Lehrer sind nett."],
    ["die Frau, die Frauen","Eine erwachsene Person. Im Plural mit e n.","Zwei Frauen warten."]
  ],
  scene:"Jetzt hören Sie ein Gespräch im Supermarkt. Ein Vater und sein Sohn Max kaufen ein. Sie haben eine Einkaufsliste. Achten Sie auf die Pluralformen.",
  speakers:{"A":"Papa","B":"Max"},
  dialogue:[
    ["A","So, Max. Was steht auf der Liste?","So, Max. What's on the list?"],
    ["B","Sechs Eier, ein Kilo Tomaten, vier Äpfel und zwei Brote.","Six eggs, a kilo of tomatoes, four apples and two loaves of bread."],
    ["A","Gut. Hier sind die Äpfel. Nimm bitte vier.","Good. Here are the apples. Please take four."],
    ["B","Papa, die Äpfel hier sind klein. Die dort sind schöner.","Dad, these apples are small. Those over there are nicer."],
    ["A","Okay. Und die Tomaten?","Okay. And the tomatoes?"],
    ["B","Die Tomaten sind beim Gemüse, neben den Kartoffeln.","The tomatoes are with the vegetables, next to the potatoes."],
    ["A","Brauchen wir auch Kartoffeln?","Do we need potatoes too?"],
    ["B","Nein, wir haben noch Kartoffeln zu Hause. Aber Mama möchte Blumen!","No, we still have potatoes at home. But Mum wants flowers!"],
    ["A","Blumen? Die stehen nicht auf der Liste.","Flowers? They're not on the list."],
    ["B","Doch, hier unten: drei Rosen und zwei Sonnenblumen.","Yes they are, down here: three roses and two sunflowers."],
    ["A","Na gut. Und für dich zwei Bananen?","All right. And two bananas for you?"],
    ["B","Lieber zwei Brezeln!","I'd rather have two pretzels!"]
  ],
  points:[
    {"title":"Wofür braucht man den Plural?","say":["Der Plural zeigt: Es gibt mehr als eins. Ein Apfel, zwei Äpfel. Ein Kind, drei Kinder.","In manchen Sprachen ist der Plural ganz einfach, zum Beispiel immer mit s am Ende. Im Deutschen gibt es mehrere Formen. Das klingt zuerst schwer. Aber es gibt klare Muster, und es gibt Signale, die Ihnen beim Hören helfen."],"ex":[["ein Apfel, zwei Äpfel","one apple, two apples"],["ein Kind, drei Kinder","one child, three children"]]},
    {"title":"Der Artikel: immer die","say":["Die erste und wichtigste Regel: Im Plural ist der bestimmte Artikel immer die. Der Tisch, die Tische. Das Kind, die Kinder. Die Banane, die Bananen.","Und mit ein? Ein hat keinen Plural. Man sagt einfach das Nomen: eine Banane, Bananen. Ein Apfel, Äpfel. Das Negativ ist keine: keine Äpfel."],"ex":[["der Tisch, die Tische","the table, the tables"],["das Kind, die Kinder","the child, the children"],["eine Banane, Bananen","a banana, bananas"]]},
    {"title":"Muster für feminine Nomen: n oder en","say":["Die meisten femininen Nomen bekommen im Plural n oder e n. Die Blume, die Blumen. Die Tomate, die Tomaten. Die Frau, die Frauen. Die Wohnung, die Wohnungen.","Das ist eine sehr zuverlässige Regel. Wenn Sie ein feminines Nomen hören, ist der Plural fast immer mit n."],"ex":[["die Blume, die Blumen","the flower, the flowers"],["die Frau, die Frauen","the woman, the women"],["die Zeitung, die Zeitungen","the newspaper, the newspapers"]]},
    {"title":"Muster für maskuline und neutrale Nomen","say":["Maskuline Nomen bekommen oft ein e, manchmal mit Umlaut. Der Tisch, die Tische. Der Stuhl, die Stühle. Der Zug, die Züge.","Kurze neutrale Nomen bekommen oft e r, oft mit Umlaut. Das Kind, die Kinder. Das Haus, die Häuser. Das Buch, die Bücher.","Nomen auf e r, e l und e n bekommen meistens keine Endung. Manchmal kommt ein Umlaut. Der Lehrer, die Lehrer. Der Apfel, die Äpfel. Der Garten, die Gärten.","Hier hören Sie den Plural nur am Artikel oder am Umlaut."],"ex":[["der Stuhl, die Stühle","the chair, the chairs"],["das Haus, die Häuser","the house, the houses"],["der Lehrer, die Lehrer","the teacher, the teachers"]]},
    {"title":"Das Muster mit s","say":["Das fünfte Muster ist s. Es kommt bei Wörtern aus anderen Sprachen und bei Wörtern, die auf a, i, o oder u enden.","Das Auto, die Autos. Das Foto, die Fotos. Das Handy, die Handys. Das Kino, die Kinos.","Warum gibt es so viele Muster? Die deutschen Wörter kommen aus verschiedenen Zeiten und Sprachen. Die alten Wörter haben alte Muster, und neue Wörter haben oft s."],"ex":[["das Auto, die Autos","the car, the cars"],["das Foto, die Fotos","the photo, the photos"]]},
    {"title":"Wie hört man den Plural?","say":["Beim Hören helfen Ihnen drei Signale. Erstens der Artikel die. Zweitens die Endung oder der Umlaut. Und drittens das Verb.","Hören Sie: Der Apfel ist rot. Die Äpfel sind rot. Ist wird zu sind. Das Kind spielt. Die Kinder spielen. Spielt wird zu spielen.","Auch wenn ein Nomen keine Endung hat, wie der Lehrer und die Lehrer, zeigt das Verb sofort: Das ist Plural. Der Lehrer kommt. Die Lehrer kommen."],"ex":[["Der Apfel ist rot. Die Äpfel sind rot.","The apple is red. The apples are red."],["Das Kind spielt. Die Kinder spielen.","The child plays. The children play."]]},
    {"title":"Typische Fehler und ein Lerntipp","say":["Viele Lernende hängen einfach ein s an: die Tischs. Das ist falsch. Das s ist nur für bestimmte Wörter.","Der beste Weg: Lernen Sie jedes Nomen mit drei Informationen. Artikel, Singular und Plural. Der Tisch, die Tische. Das Kind, die Kinder. So haben Sie alles zusammen."],"ex":[["der Tisch, die Tische","the table, the tables"]]}
  ],
  outro:[
    "Super! Im Plural ist der Artikel immer die. Es gibt fünf Muster: e n, e, e r, keine Endung und s. Lernen Sie den Plural immer mit dem Wort. Und hören Sie auf das Verb: ist oder sind.",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Wie heißt der Artikel im Plural?","o":["der","die","das"],"a":1,"why":"Im Plural ist der Artikel immer die.","en":{"q":"What is the plural article?","why":"Always die."}},
    {"q":"Wie heißt der Plural von „das Kind“?","o":["die Kinds","die Kinder","die Kinde"],"a":1,"why":"Kurze neutrale Nomen haben oft die Endung -er: die Kinder.","en":{"q":"Plural of 'das Kind'?","why":"Short neuter nouns often take -er."}},
    {"q":"Wie heißt der Plural von „die Blume“?","o":["die Blumen","die Blümer","die Blumes"],"a":0,"why":"Feminine Nomen auf -e bekommen ein -n: die Blumen.","en":{"q":"Plural of 'die Blume'?","why":"Feminine nouns ending in -e add -n."}},
    {"q":"Was möchte die Mutter von Max?","o":["Bananen","Blumen","Kartoffeln"],"a":1,"why":"Mama möchte Blumen!","en":{"q":"What does Max's mum want?","o":["Bananas","Flowers","Potatoes"]}},
    {"q":"„Die Lehrer sind nett.“ Wie viele Lehrer sind das?","o":["Ein Lehrer","Mehrere Lehrer"],"a":1,"why":"Die und sind zeigen den Plural.","en":{"q":"'Die Lehrer sind nett.' How many teachers?","o":["One","More than one"],"why":"die + sind = plural."}},
    {"say":"Sagen Sie die Wörter im Plural: sechs / Ei / und / vier / Apfel","de":"Sechs Eier und vier Äpfel.","en":{"q":"Say in German: Six eggs and four apples."}}
  ],
  notes:[
    ["Sechs Eier, ein Kilo Tomaten, vier Äpfel und zwei Brote.","Vier Pluralformen in einem Satz: Eier mit e r, Tomaten mit n, Äpfel mit Umlaut, und Brote mit e."],
    ["Die Äpfel hier sind klein.","Die Äpfel sind: Artikel die, Verb sind. Das zeigt den Plural."],
    ["Die Tomaten sind beim Gemüse, neben den Kartoffeln.","Tomaten und Kartoffeln: beide mit e n oder n."],
    ["Drei Rosen und zwei Sonnenblumen.","Die Rose, die Rosen. Die Sonnenblume, die Sonnenblumen. Feminine Nomen haben oft n im Plural."]
  ]
},
{
  id:"g-a1-possessiv",
  n:7,
  level:"A1",
  kind:"grammar",
  title:"Mein, dein, sein, ihr: Possessivartikel",
  en:"Possessive articles",
  topic:"Grammar · Articles",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir die Possessivartikel: mein, dein, sein, ihr, unser, euer und Ihr.",
    "Damit sagen wir, wem etwas gehört. Mein Bruder, deine Mutter, unser Haus. Hören Sie gut zu."
  ],
  vocab:[
    ["mein, dein","Mein gehört zu ich, dein gehört zu du.","Das ist mein Bruder. Ist das dein Hund?"],
    ["sein","Sein gehört zu er und es.","Sein Name ist Paul."],
    ["ihr","Ihr gehört zu sie, eine Frau, und zu sie im Plural.","Ihr Mann ist Koch."],
    ["unser, euer","Unser gehört zu wir, euer gehört zu ihr.","Unser Haus ist alt."],
    ["Ihr","Mit großem I: höflich, für Sie.","Wie ist Ihr Name?"],
    ["meine Schwester","Schwester ist feminin, deshalb meine.","Meine Schwester wohnt in Wien."],
    ["meinen Vater","Im Akkusativ: meinen, weil Vater maskulin ist.","Ich besuche meinen Vater."]
  ],
  scene:"Jetzt hören Sie ein Gespräch über Familienfotos. Elif zeigt ihrem Kollegen Jan Fotos von einer Hochzeit. Achten Sie auf mein, sein, ihr und unser.",
  speakers:{"A":"Jan","B":"Elif"},
  dialogue:[
    ["A","Schöne Fotos! Wer ist das?","Nice photos! Who's that?"],
    ["B","Das ist meine Schwester Derya. Es war ihre Hochzeit.","That's my sister Derya. It was her wedding."],
    ["A","Und der Mann neben ihr? Ist das ihr Mann?","And the man next to her? Is that her husband?"],
    ["B","Ja, das ist ihr Mann Thomas. Seine Familie kommt aus Bayern.","Yes, that's her husband Thomas. His family is from Bavaria."],
    ["A","Und wer sind die zwei Kinder?","And who are the two children?"],
    ["B","Das sind unsere Neffen, die Söhne von meinem Bruder. Ihre Namen sind Emre und Can.","Those are our nephews, my brother's sons. Their names are Emre and Can."],
    ["A","Ist dein Bruder auch auf dem Foto?","Is your brother in the photo too?"],
    ["B","Ja, hier, mit seiner Frau. Und das sind meine Eltern.","Yes, here, with his wife. And those are my parents."],
    ["A","Deine Mutter sieht dir sehr ähnlich!","Your mother looks a lot like you!"],
    ["B","Das sagen alle! Und deine Familie? Wo wohnt deine Familie?","Everyone says that! And your family? Where does your family live?"],
    ["A","Meine Eltern wohnen in Kiel. Ich besuche meinen Vater und meine Mutter jeden Sommer.","My parents live in Kiel. I visit my father and my mother every summer."]
  ],
  points:[
    {"title":"Wofür braucht man Possessivartikel?","say":["Possessivartikel zeigen, wem etwas gehört, oder zu wem jemand gehört. Mein Bruder, dein Auto, unser Haus.","Sie stehen vor dem Nomen, genau wie ein Artikel. Darum heißen sie Possessivartikel. Sie ersetzen den Artikel. Man sagt nicht der mein Bruder, sondern nur: mein Bruder."],"ex":[["Das ist mein Bruder.","That's my brother."],["Ist das dein Auto?","Is that your car?"]]},
    {"title":"Für jede Person ein Wort","say":["Jede Person hat ihren Possessivartikel. Ich, mein. Du, dein. Er, sein. Sie, ihr. Es, sein. Wir, unser. Ihr, euer. Sie im Plural, ihr. Und höflich Sie, Ihr mit großem I.","Lernen Sie die Paare zusammen: ich, mein. Du, dein. Wir, unser.","Das höfliche Ihr mit großem I benutzt man mit fremden Personen: Ist das Ihr Koffer? Wie ist Ihr Name?"],"ex":[["ich: mein, du: dein","I: my, you: your"],["wir: unser, ihr: euer","we: our, you: your"],["Ist das Ihr Koffer?","Is that your suitcase? (polite)"]]},
    {"title":"Sein oder ihr?","say":["Bei der dritten Person müssen Sie gut aufpassen. Der Possessivartikel zeigt den Besitzer. Ist der Besitzer ein Mann, sagt man sein. Ist der Besitzer eine Frau, sagt man ihr.","Das Auto von Thomas: sein Auto. Das Auto von Anna: ihr Auto. Das Wort Auto ändert sich nicht. Nur der Besitzer entscheidet.","Und ihr gilt auch für mehrere Besitzer: Die Kinder spielen mit ihrem Hund. Das ist der Hund von den Kindern."],"ex":[["Das ist sein Auto.","That's his car."],["Das ist ihr Auto.","That's her car."],["Das ist ihr Haus.","That's their house."]]},
    {"title":"Die Endung kommt vom Nomen","say":["Jetzt der zweite Teil: die Endung. Die Endung kommt nicht vom Besitzer, sondern vom Nomen, das folgt. Der Possessivartikel hat die gleichen Endungen wie ein und kein.","Mein Bruder, wie ein Bruder. Meine Schwester, wie eine Schwester. Mein Kind, wie ein Kind. Im Plural: meine Eltern, wie keine Eltern.","Ein Beispiel mit zwei Informationen: seine Schwester. Sein zeigt: Der Besitzer ist ein Mann. Die Endung e zeigt: Schwester ist feminin. Ein Wort, zwei Informationen. Sehr effizient!"],"ex":[["mein Bruder, meine Schwester, mein Kind, meine Eltern","my brother, my sister, my child, my parents"],["seine Schwester","his sister"],["ihr Bruder","her brother"]]},
    {"title":"Im Akkusativ","say":["Wie bei ein ändert sich im Akkusativ nur das Maskulinum. Mein wird zu meinen, dein zu deinen, unser zu unseren.","Ich besuche meinen Bruder. Kennst du unseren Lehrer? Aber: Ich besuche meine Schwester. Ich besuche meine Eltern."],"ex":[["Ich besuche meinen Bruder.","I'm visiting my brother."],["Kennst du unseren Lehrer?","Do you know our teacher?"]]},
    {"title":"Euer und typische Fehler","say":["Ein kleines Detail: Euer verliert ein e, wenn eine Endung kommt. Man sagt nicht euere, sondern eure. Ist das euer Hund? Aber: Wo ist eure Wohnung?","Ein häufiger Fehler: Lernende sagen seine Frau, wenn eine Frau über ihre Mutter spricht. Richtig ist: Anna besucht ihre Mutter. Fragen Sie immer zuerst: Wer ist der Besitzer?"],"ex":[["Ist das euer Hund?","Is that your dog?"],["Wo ist eure Wohnung?","Where's your flat?"],["Anna besucht ihre Mutter.","Anna is visiting her mother."]]}
  ],
  outro:[
    "Prima! Der Possessivartikel zeigt den Besitzer: mein, dein, sein, ihr, unser, euer, Ihr. Die Endung kommt vom Nomen danach, wie bei ein und eine. Und im Akkusativ: meinen.",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Sie sprechen über Ihre Familie. Ergänzen Sie: Das ist ___ Schwester. (ich)","o":["mein","meine","meinen"],"a":1,"why":"Schwester ist feminin: meine Schwester.","en":{"q":"Complete: Das ist ___ Schwester. (my)","why":"Schwester is feminine: meine."}},
    {"q":"Ergänzen Sie: Ich besuche ___ Bruder. (ich)","o":["mein","meine","meinen"],"a":2,"why":"Bruder ist maskulin und hier im Akkusativ: meinen Bruder.","en":{"q":"Complete: Ich besuche ___ Bruder. (my)","why":"Accusative masculine: meinen."}},
    {"q":"Ergänzen Sie: Anna und ___ Mann. (Es ist Annas Mann.)","o":["sein","ihr","dein"],"a":1,"why":"Anna ist eine Frau. Man sagt: ihr Mann.","en":{"q":"'Anna und ___ Mann' (her)","why":"Her: ihr."}},
    {"q":"Wer ist Thomas?","o":["Der Bruder von Elif","Der Mann von Derya","Der Vater von Jan"],"a":1,"why":"Das ist ihr Mann Thomas.","en":{"q":"Who is Thomas?","o":["Elif's brother","Derya's husband","Jan's father"]}},
    {"q":"Wo wohnen die Eltern von Jan?","o":["In Bayern","In Kiel","In Wien"],"a":1,"why":"Meine Eltern wohnen in Kiel.","en":{"q":"Where do Jan's parents live?","o":["Bavaria","Kiel","Vienna"]}},
    {"say":"Bilden Sie einen Satz mit mein: ich / besuchen / Vater","de":"Ich besuche meinen Vater.","en":{"q":"Say in German: I'm visiting my father."}}
  ],
  notes:[
    ["Das ist meine Schwester Derya. Es war ihre Hochzeit.","Meine Schwester: Die Schwester gehört zu mir. Ihre Hochzeit: Die Hochzeit gehört zu Derya, einer Frau, also ihr."],
    ["Ist das ihr Mann?","Der Mann von Derya: ihr Mann."],
    ["Seine Familie kommt aus Bayern.","Die Familie von Thomas, einem Mann: seine. Familie ist feminin, deshalb die Endung e."],
    ["Das sind unsere Neffen.","Unsere: von wir, mit der Endung e für den Plural."],
    ["Ich besuche meinen Vater und meine Mutter jeden Sommer.","Akkusativ: meinen Vater, maskulin. Meine Mutter bleibt gleich."]
  ]
},
{
  id:"g-a1-gern",
  n:8,
  level:"A1",
  kind:"grammar",
  title:"Gern, lieber, am liebsten: mögen und möchten",
  en:"Likes and wishes: gern, mögen, möchten",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute sprechen wir über Vorlieben: was wir gern machen, was wir mögen und was wir möchten.",
    "Dafür gibt es im Deutschen drei Möglichkeiten: gern, mögen und möchten. Ich erkläre Ihnen den Unterschied."
  ],
  vocab:[
    ["gern","Es macht mir Spaß.","Ich koche gern."],
    ["nicht gern","Es macht mir keinen Spaß.","Ich putze nicht gern."],
    ["lieber","Ich finde etwas besser als etwas anderes.","Ich trinke lieber Tee."],
    ["am liebsten","Das ist die Nummer eins für mich.","Am liebsten esse ich Pizza."],
    ["mögen: ich mag, du magst","Mögen ist ein Verb für Dinge und Personen, die man gut findet.","Ich mag Katzen."],
    ["möchten: ich möchte","Möchten ist ein höflicher Wunsch, jetzt.","Ich möchte ein Wasser."]
  ],
  scene:"Jetzt hören Sie ein Gespräch in einem Café. Zwei neue Kollegen, Lena und Ahmed, essen zusammen zu Mittag und sprechen über Essen und Freizeit. Achten Sie auf gern, mögen und möchten.",
  speakers:{"A":"Lena","B":"Ahmed"},
  dialogue:[
    ["A","Was möchtest du essen, Ahmed?","What would you like to eat, Ahmed?"],
    ["B","Ich möchte die Suppe. Ich esse gern Suppe. Und du?","I'd like the soup. I like eating soup. And you?"],
    ["A","Ich mag Suppe nicht so. Ich esse lieber Salat.","I don't like soup much. I prefer salad."],
    ["B","Was machst du gern in deiner Freizeit?","What do you like doing in your free time?"],
    ["A","Ich lese gern und ich schwimme gern. Aber am liebsten reise ich.","I like reading and swimming. But most of all I like travelling."],
    ["B","Ich auch! Magst du Italien?","Me too! Do you like Italy?"],
    ["A","Ja, ich mag Italien sehr. Aber am liebsten mag ich Portugal.","Yes, I really like Italy. But I like Portugal best."],
    ["B","Ich koche gern italienisch. Ich mag Pasta!","I like cooking Italian. I like pasta!"],
    ["A","Und was machst du nicht gern?","And what don't you like doing?"],
    ["B","Ich putze nicht gern. Und ich stehe nicht gern früh auf!","I don't like cleaning. And I don't like getting up early!"],
    ["A","Möchtest du noch einen Kaffee?","Would you like another coffee?"],
    ["B","Nein danke, ich trinke lieber einen Tee.","No thanks, I'd rather have a tea."]
  ],
  points:[
    {"title":"Drei Wege für Vorlieben","say":["Wenn wir sagen, was wir gut finden, haben wir im Deutschen drei Möglichkeiten: gern, mögen und möchten. Sie sehen ähnlich aus, aber sie funktionieren ganz unterschiedlich.","Gern ist ein Adverb. Mögen und möchten sind Verben. Heute lernen Sie, wann man was benutzt."],"ex":[["Ich schwimme gern.","I like swimming."],["Ich mag Pasta.","I like pasta."],["Ich möchte einen Tee.","I'd like a tea."]]},
    {"title":"Gern mit einem Verb","say":["Gern ist kein Verb. Es ist ein kleines Wort, das man nach dem Verb sagt. Es bedeutet: Das macht mir Spaß.","Ich schwimme gern. Ich koche gern. Ich lese gern Krimis.","Das Negativ ist nicht gern. Ich putze nicht gern. Ich stehe nicht gern früh auf.","Merken Sie sich: Gern beschreibt eine Aktivität. Darum steht immer ein Verb dabei. Schwimmen ist das Verb, und gern kommt einfach dazu."],"ex":[["Ich koche gern.","I like cooking."],["Ich putze nicht gern.","I don't like cleaning."],["Liest du gern?","Do you like reading?"]]},
    {"title":"Gern, lieber, am liebsten","say":["Gern hat auch eine Steigerung, wie gut, besser, am besten. Gern, lieber, am liebsten.","Lieber benutzt man für einen Vergleich: Ich trinke gern Kaffee, aber ich trinke lieber Tee. Tee ist besser für mich.","Am liebsten ist die Nummer eins: Am liebsten trinke ich Wasser.","Oft steht am liebsten am Satzanfang. Dann kommt direkt das Verb, auf Position zwei: Am liebsten reise ich."],"ex":[["Ich trinke lieber Tee.","I prefer tea."],["Am liebsten esse ich Pizza.","I like pizza best."]]},
    {"title":"Mögen mit einem Nomen","say":["Mögen ist ein Verb. Man benutzt es vor allem mit einem Nomen: mit Essen, Musik, Orten oder Personen. Ich mag Pasta. Magst du Jazz? Sie mag ihren Chef nicht.","Die Formen sind unregelmäßig: ich mag, du magst, er mag, wir mögen, ihr mögt, sie mögen. Ich und er sind gleich, ohne Endung.","Kurz gesagt: Aktivität, gern. Ding oder Person, mögen."],"ex":[["Ich mag Pasta.","I like pasta."],["Magst du Jazz?","Do you like jazz?"],["Sie mag ihren Chef nicht.","She doesn't like her boss."]]},
    {"title":"Möchten: ein Wunsch jetzt","say":["Möchten drückt einen Wunsch aus, für jetzt oder für die Zukunft. Es ist höflich, und Sie hören es überall: im Café, im Restaurant, im Geschäft.","Ich möchte die Suppe. Was möchtest du essen? Wir möchten nach Portugal fahren.","Die Formen: ich möchte, du möchtest, er möchte, wir möchten, ihr möchtet, sie möchten.","Möchten funktioniert wie ein Modalverb. Wenn ein zweites Verb kommt, steht es am Ende: Wir möchten nach Portugal fahren."],"ex":[["Ich möchte die Suppe.","I'd like the soup."],["Was möchtest du essen?","What would you like to eat?"],["Wir möchten nach Portugal fahren.","We'd like to go to Portugal."]]},
    {"title":"Mögen oder möchten? Ein wichtiger Unterschied","say":["Mögen ist allgemein. Es ist immer so. Ich mag Kaffee heißt: Ich finde Kaffee generell gut.","Möchten ist konkret. Es ist ein Wunsch jetzt. Ich möchte einen Kaffee heißt: Bitte geben Sie mir jetzt einen Kaffee.","Im Café sagt man also nie: Ich mag einen Kaffee. Das klingt sehr seltsam. Man sagt: Ich möchte einen Kaffee, bitte."],"ex":[["Ich mag Kaffee.","I like coffee (in general)."],["Ich möchte einen Kaffee, bitte.","I'd like a coffee, please."]]}
  ],
  outro:[
    "Sehr gut! Gern, lieber und am liebsten gehen mit einem Verb. Mögen geht mit Dingen und Personen. Und möchten ist ein höflicher Wunsch, jetzt.",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Lesen macht Ihnen Spaß. Was sagen Sie?","o":["Ich mag lesen gern.","Ich lese gern.","Ich möchte lesen."],"a":1,"why":"Man benutzt das Verb und gern: Ich lese gern.","en":{"q":"'I like reading' is…","why":"Verb + gern."}},
    {"q":"Ergänzen Sie: ___ du Katzen? (mögen)","o":["Magst","Möchtest","Mögst"],"a":0,"why":"Mit du sagt man: du magst.","en":{"q":"Complete: ___ du Katzen? (mögen)","why":"du magst."}},
    {"q":"Was macht Lena am liebsten?","o":["Schwimmen","Reisen","Kochen"],"a":1,"why":"Am liebsten reise ich.","en":{"q":"What does Lena like most of all?","o":["Swimming","Travelling","Cooking"]}},
    {"q":"Was macht Ahmed nicht gern?","o":["Kochen","Putzen und früh aufstehen","Lesen"],"a":1,"why":"Ich putze nicht gern. Und ich stehe nicht gern früh auf!","en":{"q":"What doesn't Ahmed like doing?","o":["Cooking","Cleaning and getting up early","Reading"]}},
    {"q":"Sie sind in einem Café. Was sagen Sie?","o":["Ich mag einen Kaffee.","Ich möchte einen Kaffee.","Ich trinke gern einen Kaffee."],"a":1,"why":"Sie haben jetzt einen Wunsch. Dann sagt man: Ich möchte.","en":{"q":"You're in a café. You say:","why":"A wish now: möchte."}},
    {"say":"Kaffee ist gut, aber Tee ist besser. Bilden Sie einen Satz mit lieber: ich / trinken / Tee","de":"Ich trinke lieber Tee.","en":{"q":"Say in German: I prefer tea."}}
  ],
  notes:[
    ["Ich möchte die Suppe.","Ein Wunsch, jetzt, im Café. Deshalb möchte."],
    ["Ich mag Suppe nicht so. Ich esse lieber Salat.","Mag mit einem Nomen: Suppe. Und lieber mit dem Verb essen."],
    ["Aber am liebsten reise ich.","Am liebsten: die Nummer eins. Reisen ist die Lieblingsaktivität."],
    ["Ich putze nicht gern.","Nicht gern: Putzen macht keinen Spaß."],
    ["Möchtest du noch einen Kaffee?","Eine höfliche Frage nach einem Wunsch, jetzt."]
  ]
},
{
  id:"g-a1-trennbar",
  n:10,
  level:"A1",
  kind:"grammar",
  title:"Ich stehe um sieben auf: trennbare Verben",
  en:"Separable verbs",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir die trennbaren Verben. Das sind Verben wie aufstehen, einkaufen und anrufen.",
    "Im Satz teilen sie sich in zwei Teile. Das klingt kompliziert, aber es ist sehr logisch. Hören Sie zu."
  ],
  vocab:[
    ["aufstehen","Am Morgen aus dem Bett kommen.","Ich stehe um sieben Uhr auf."],
    ["einkaufen","Im Supermarkt Essen und andere Dinge kaufen.","Wir kaufen am Samstag ein."],
    ["anrufen","Mit dem Telefon mit einer Person sprechen.","Ich rufe dich morgen an."],
    ["fernsehen","Den Fernseher anmachen und Filme oder Nachrichten sehen.","Am Abend sehe ich fern."],
    ["anfangen","Beginnen, starten.","Der Kurs fängt um neun an."],
    ["mitkommen","Zusammen mit einer anderen Person gehen.","Kommst du mit?"],
    ["aufräumen","Ordnung machen.","Ich räume mein Zimmer auf."],
    ["einschlafen","Im Bett beginnen zu schlafen.","Ich schlafe schnell ein."]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen Nina und Paul. Nina erzählt von ihrem Montag. Achten Sie auf das Präfix am Ende des Satzes.",
  speakers:{"A":"Paul","B":"Nina"},
  dialogue:[
    ["A","Nina, wie sieht dein Montag aus?","Nina, what does your Monday look like?"],
    ["B","Oh, Montag ist stressig. Ich stehe um sechs Uhr auf.","Oh, Monday is stressful. I get up at six."],
    ["A","Um sechs? Warum so früh?","At six? Why so early?"],
    ["B","Mein Kurs fängt um acht an. Vorher kaufe ich noch beim Bäcker ein.","My course starts at eight. Before that I do some shopping at the bakery."],
    ["A","Und nach dem Kurs?","And after the course?"],
    ["B","Am Nachmittag rufe ich meine Mutter an. Dann räume ich die Wohnung auf.","In the afternoon I call my mother. Then I tidy the flat."],
    ["A","Und am Abend? Siehst du fern?","And in the evening? Do you watch TV?"],
    ["B","Nein, ich sehe nicht fern. Ich lese. Und ich schlafe meistens schnell ein!","No, I don't watch TV. I read. And I usually fall asleep quickly!"],
    ["A","Am Montag gehe ich ins Kino. Kommst du mit?","On Monday I'm going to the cinema. Are you coming along?"],
    ["B","Am Montag? Nein, sorry. Aber am Freitag komme ich gern mit!","On Monday? No, sorry. But on Friday I'd love to come along!"]
  ],
  points:[
    {"title":"Was sind trennbare Verben?","say":["Trennbare Verben sind Verben mit zwei Teilen: einem Präfix vorne und einem normalen Verb. Auf und stehen, aufstehen. Ein und kaufen, einkaufen. An und rufen, anrufen.","Das Präfix verändert die Bedeutung. Stehen bedeutet: nicht sitzen. Aufstehen bedeutet: am Morgen aus dem Bett kommen. Kaufen bedeutet: etwas bezahlen und bekommen. Einkaufen bedeutet: in die Geschäfte gehen und Essen und andere Dinge kaufen.","Im Deutschen gibt es sehr viele trennbare Verben. Sie sind typisch für die Alltagssprache. Darum ist diese Regel so wichtig."],"ex":[["stehen, aufstehen","stand, get up"],["kaufen, einkaufen","buy, go shopping"],["rufen, anrufen","call out, phone"]]},
    {"title":"Das Präfix geht ans Ende","say":["Im Präsens trennt sich das Verb. Das Verb steht wie immer auf Position zwei. Das Präfix geht ganz ans Ende des Satzes.","Ich stehe um sechs Uhr auf. Der Kurs fängt um acht an. Ich rufe meine Mutter an.","Das ist wieder eine Satzklammer, wie bei den Modalverben. Und auch hier gilt: Das Wichtigste kommt am Ende. Ich rufe meine Mutter jeden Sonntag an. Erst am Ende hören Sie an und wissen: Es ist anrufen, nicht rufen."],"ex":[["Ich stehe um sechs Uhr auf.","I get up at six."],["Der Kurs fängt um acht an.","The course starts at eight."],["Ich rufe meine Mutter jeden Sonntag an.","I phone my mother every Sunday."]]},
    {"title":"Auch in Fragen und im Imperativ","say":["In Fragen ist es genauso. Das Verb steht vorne oder auf Position zwei, das Präfix am Ende. Kommst du mit? Wann stehst du auf?","Auch im Imperativ trennt sich das Verb: Ruf mich an! Räum dein Zimmer auf!"],"ex":[["Kommst du mit?","Are you coming along?"],["Wann stehst du auf?","When do you get up?"],["Ruf mich an!","Call me!"]]},
    {"title":"Wie erkenne ich ein trennbares Verb?","say":["Hören Sie auf die Betonung. Bei trennbaren Verben ist das Präfix betont: aufstehen, einkaufen, anrufen, mitkommen. Man betont immer den ersten Teil.","Typische trennbare Präfixe sind: an, auf, aus, ein, mit, vor, zu, weg, zurück und fern.","Es gibt auch Präfixe, die nie trennbar sind: be, ver, er, ent, ge, emp und zer. Sie sind nie betont. Bezahlen, verstehen, erklären. Ich bezahle. Ich verstehe das nicht. Hier bleibt das Verb immer zusammen."],"ex":[["Ich kaufe ein.","I'm going shopping."],["Ich bezahle.","I'm paying."],["Ich verstehe das nicht.","I don't understand that."]]},
    {"title":"Mit Modalverben bleibt alles zusammen","say":["Mit einem Modalverb ist es anders. Dann steht das trennbare Verb als Infinitiv am Ende, und im Infinitiv ist es ein Wort.","Ich muss um sechs aufstehen. Kannst du mich morgen anrufen? Ich möchte mitkommen.","Logisch, oder? Das Modalverb ist auf Position zwei. Darum kann das trennbare Verb nicht dort stehen. Es bleibt zusammen am Ende."],"ex":[["Ich muss um sechs aufstehen.","I have to get up at six."],["Kannst du mich morgen anrufen?","Can you call me tomorrow?"],["Ich möchte mitkommen.","I'd like to come along."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Ich aufstehe um sechs. Richtig ist: Ich stehe um sechs auf.","Ein zweiter Fehler: Das Präfix wird vergessen. Ich stehe um sechs. Das bedeutet etwas ganz anderes, nämlich: Ich stehe, nicht ich sitze. Das Präfix ist also sehr wichtig für die Bedeutung."],"ex":[["Ich stehe um sechs auf.","I get up at six."]]}
  ],
  outro:[
    "Super! Trennbare Verben haben ein betontes Präfix. Im Satz steht das Verb auf Position zwei und das Präfix am Ende. Mit einem Modalverb bleibt alles zusammen am Ende: Ich muss aufstehen.",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Welcher Satz ist richtig?","o":["Ich aufstehe um sieben.","Ich stehe um sieben auf.","Ich stehe auf um sieben."],"a":1,"why":"Das Präfix auf steht am Ende.","en":{"q":"Which is correct?","why":"The prefix goes to the end."}},
    {"q":"Welcher Satz ist richtig?","o":["Ich muss früh aufstehen.","Ich muss früh stehen auf.","Ich muss aufstehen früh."],"a":0,"why":"Mit einem Modalverb bleibt das Verb zusammen. Es steht am Ende.","en":{"q":"Which is correct?","why":"With a modal, the verb stays together at the end."}},
    {"q":"Wann steht Nina am Montag auf?","o":["Um sechs","Um sieben","Um acht"],"a":0,"why":"Ich stehe um sechs Uhr auf.","en":{"q":"When does Nina get up on Mondays?","o":["At six","At seven","At eight"]}},
    {"q":"Was macht Nina am Abend?","o":["Sie sieht fern.","Sie liest.","Sie kauft ein."],"a":1,"why":"Ich sehe nicht fern. Ich lese.","en":{"q":"What does Nina do in the evening?","o":["She watches TV","She reads","She goes shopping"]}},
    {"q":"Welches Verb ist nicht trennbar?","o":["anrufen","bezahlen","einkaufen"],"a":1,"why":"Das Präfix be- trennt man nie: ich bezahle.","en":{"q":"Which verb is NOT separable?","why":"be- never separates."}},
    {"say":"Bilden Sie einen Satz: ich / anrufen / dich / morgen","de":"Ich rufe dich morgen an.","en":{"q":"Say in German: I'll call you tomorrow."}}
  ],
  notes:[
    ["Ich stehe um sechs Uhr auf.","Aufstehen: stehe auf Position zwei, auf ganz am Ende."],
    ["Mein Kurs fängt um acht an.","Anfangen: fängt, und an am Ende. Fangen hat auch einen Vokalwechsel: fängt."],
    ["Vorher kaufe ich noch beim Bäcker ein.","Einkaufen: Der Satz beginnt mit vorher, das Verb bleibt auf Position zwei, und ein steht am Ende."],
    ["Am Nachmittag rufe ich meine Mutter an.","Anrufen: rufe und an, mit meine Mutter in der Mitte."],
    ["Kommst du mit?","Eine Frage: kommst am Anfang, mit am Ende."]
  ]
},
{
  id:"g-a1-imperativ",
  n:11,
  level:"A1",
  kind:"grammar",
  title:"Komm! Kommt! Kommen Sie! Der Imperativ",
  en:"The imperative",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir den Imperativ. Mit dem Imperativ sagen wir anderen Personen, was sie machen sollen.",
    "Komm! Hör zu! Nehmen Sie bitte Platz! Man hört den Imperativ in der Küche, im Kurs, im Sport und auf der Straße."
  ],
  vocab:[
    ["Komm!","Imperativ für du.","Komm bitte her!"],
    ["Kommt!","Imperativ für ihr.","Kommt, wir gehen!"],
    ["Kommen Sie!","Imperativ für Sie. Sie bleibt im Satz.","Kommen Sie bitte herein!"],
    ["Hör zu!","Zuhören, trennbar: Hör zu!","Hör mal zu!"],
    ["Sei leise!","Sein ist besonders: Sei!","Sei bitte leise!"],
    ["Nimm! oder Nehmen Sie!","Nehmen mit du und mit Sie.","Nehmen Sie Platz!"],
    ["bitte, mal","Kleine Wörter für einen höflichen und freundlichen Ton.","Mach mal bitte das Fenster zu."]
  ],
  scene:"Jetzt hören Sie einen Kochkurs. Der Koch, Herr Roth, gibt den Teilnehmern Anweisungen. Tim ist sein Assistent. Achten Sie auf die Formen für du und für Sie.",
  speakers:{"A":"Herr Roth","B":"Tim"},
  dialogue:[
    ["A","Guten Abend! Kommen Sie bitte herein und nehmen Sie eine Schürze.","Good evening! Please come in and take an apron."],
    ["A","Tim, gib bitte allen ein Messer.","Tim, please give everyone a knife."],
    ["B","Mache ich, Chef!","Will do, boss!"],
    ["A","So, waschen Sie zuerst die Tomaten. Dann schneiden Sie die Zwiebeln.","So, first wash the tomatoes. Then cut the onions."],
    ["A","Tim, mach bitte den Ofen an. Zweihundert Grad.","Tim, please turn on the oven. Two hundred degrees."],
    ["B","Ist an!","It's on!"],
    ["A","Seien Sie vorsichtig mit den Messern! Die sind sehr scharf.","Be careful with the knives! They're very sharp."],
    ["A","Tim, hör mal zu: Vergiss das Brot nicht!","Tim, listen: don't forget the bread!"],
    ["B","Oh, stimmt. Danke!","Oh, right. Thanks!"],
    ["A","Und jetzt alle: Probieren Sie die Soße! Und sagen Sie mir: Fehlt Salz?","And now everyone: taste the sauce! And tell me: does it need salt?"]
  ],
  points:[
    {"title":"Wofür braucht man den Imperativ?","say":["Mit dem Imperativ sagen wir einer anderen Person, was sie tun soll. Das kann eine Bitte sein, eine Anweisung, ein Rat oder eine Einladung.","Komm herein! Nimm noch ein Stück Kuchen! Fahr vorsichtig! Hören Sie bitte zu!","Im Deutschen gibt es drei Formen, weil es drei Formen der Anrede gibt: du, ihr und Sie."],"ex":[["Komm herein!","Come in!"],["Nimm noch ein Stück Kuchen!","Have another piece of cake!"],["Hören Sie bitte zu!","Please listen!"]]},
    {"title":"Der Imperativ mit du","say":["Für du nimmt man die du-Form im Präsens und streicht du und die Endung s t. Du kommst, komm! Du gehst, geh! Du machst, mach!","Bei Verben mit Vokalwechsel von e zu i oder i e bleibt das i: Du gibst, gib! Du nimmst, nimm! Du hilfst, hilf! Du liest, lies!","Aber der Wechsel von a zu ä kommt nicht in den Imperativ: Du fährst, aber: Fahr! Du schläfst, aber: Schlaf gut!","Wenn der Stamm auf t oder d endet, hängt man oft ein e an: Arbeite! Warte!"],"ex":[["Komm her!","Come here!"],["Gib mir bitte das Messer!","Please give me the knife!"],["Fahr langsam!","Drive slowly!"]]},
    {"title":"Der Imperativ mit ihr","say":["Für ihr ist es ganz einfach. Man nimmt die ihr-Form und streicht nur das Wort ihr. Ihr kommt, kommt! Ihr esst, esst! Ihr seid leise, seid leise!","Man spricht damit mit mehreren Freunden, mit Kindern oder mit der Familie."],"ex":[["Kommt, wir gehen!","Come on, let's go!"],["Esst langsam!","Eat slowly!"]]},
    {"title":"Der Imperativ mit Sie","say":["Für Sie nimmt man die Sie-Form und stellt das Verb an den Anfang. Das Wort Sie bleibt im Satz, direkt nach dem Verb.","Sie kommen herein. Kommen Sie herein! Sie waschen die Tomaten. Waschen Sie die Tomaten!","Die Sie-Form klingt fast wie eine Frage. Der Unterschied liegt in der Melodie: Bei der Frage geht die Stimme nach oben, beim Imperativ nach unten."],"ex":[["Waschen Sie die Tomaten!","Wash the tomatoes!"],["Probieren Sie die Soße!","Taste the sauce!"],["Nehmen Sie bitte Platz!","Please take a seat!"]]},
    {"title":"Trennbare Verben und das Verb sein","say":["Trennbare Verben trennt man auch im Imperativ. Das Präfix geht ans Ende: Mach den Ofen an! Hör zu! Ruf mich morgen an!","Sein hat besondere Formen: Sei leise! Seid leise! Seien Sie leise!"],"ex":[["Mach den Ofen an!","Turn the oven on!"],["Sei bitte pünktlich!","Please be on time!"],["Seien Sie vorsichtig!","Be careful!"]]},
    {"title":"Höflich oder direkt?","say":["Ein Imperativ allein kann sehr direkt klingen, besonders für Menschen aus anderen Kulturen. Darum benutzen die Deutschen kleine Wörter, die den Ton freundlicher machen.","Bitte macht den Imperativ höflich: Gib mir bitte das Salz! Mal macht ihn locker und freundlich: Komm mal her! Hilf mir mal!","Auch doch hört man oft. Es macht eine Einladung freundlich: Komm doch mit!","Ganz wichtig ist auch der Ton der Stimme. Mit einem freundlichen Ton ist der Imperativ im Deutschen ganz normal und nicht unhöflich."],"ex":[["Hilf mir mal bitte!","Give me a hand, please!"],["Komm doch mit!","Why don't you come along!"]]}
  ],
  outro:[
    "Prima! Imperativ mit du: der Stamm, ohne du. Mit ihr: die ihr-Form ohne ihr. Mit Sie: das Verb zuerst, dann Sie. Sein ist besonders. Und mit bitte und mal klingt es freundlich.",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Wie heißt der Imperativ von „du nimmst“?","o":["Nimmst!","Nimm!","Nehm!"],"a":1,"why":"Ohne du und ohne -st: Nimm!","en":{"q":"Imperative of 'du nimmst'?","why":"Drop -st and du: Nimm!"}},
    {"q":"Ein Gast steht vor der Tür. Sie sind höflich und sagen Sie. Was ist richtig?","o":["Komm herein!","Kommen Sie herein!","Kommt herein!"],"a":1,"why":"Zuerst kommt das Verb, dann Sie: Kommen Sie herein!","en":{"q":"Polite form of 'come in'?","why":"Sie: verb first + Sie."}},
    {"q":"Wie heißt der Imperativ von „du fährst“?","o":["Fähr!","Fahr!","Fahrst!"],"a":1,"why":"Im Imperativ gibt es hier kein ä: Fahr!","en":{"q":"Imperative of 'du fährst'?","why":"a/ä verbs lose the umlaut: Fahr!"}},
    {"q":"Was soll Tim nicht vergessen?","o":["Die Messer","Das Brot","Das Salz"],"a":1,"why":"Vergiss das Brot nicht!","en":{"q":"What should Tim not forget?","o":["The knives","The bread","The salt"]}},
    {"q":"Sie sprechen mit mehreren Freunden. Wie heißt der Imperativ von sein?","o":["Seid!","Sei!","Sind!"],"a":0,"why":"Ihr seid. Im Imperativ sagt man: Seid!","en":{"q":"Imperative of sein for several friends:","why":"ihr seid → Seid!"}},
    {"say":"Seien Sie höflich und sagen Sie es mit Sie: Komm bitte herein!","de":"Kommen Sie bitte herein!","en":{"q":"Say politely: Please come in! (Sie)"}}
  ],
  notes:[
    ["Kommen Sie bitte herein und nehmen Sie eine Schürze.","Die Teilnehmer sind fremde Erwachsene, also Sie: kommen Sie, nehmen Sie."],
    ["Tim, gib bitte allen ein Messer.","Tim ist der Assistent, Herr Roth sagt du: Gib! Aus geben wird gib."],
    ["Tim, mach bitte den Ofen an.","Anmachen ist trennbar: Mach, und an am Ende."],
    ["Seien Sie vorsichtig mit den Messern!","Sein mit Sie: Seien Sie!"],
    ["Tim, hör mal zu: Vergiss das Brot nicht!","Hör zu und vergiss. Aus vergessen wird vergiss, wie bei geben."]
  ]
},
{
  id:"g-a1-zeit",
  n:12,
  level:"A1",
  kind:"grammar",
  title:"Am Montag um acht: Zeitangaben",
  en:"Time prepositions: am, um, im, von … bis",
  topic:"Grammar · Prepositions",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir, wie man über die Zeit spricht: um acht Uhr, am Montag, im Mai.",
    "Diese drei kleinen Wörter, um, am und im, sind sehr wichtig für Termine. Hören Sie zu."
  ],
  vocab:[
    ["um acht Uhr","Eine Uhrzeit.","Der Film beginnt um acht Uhr."],
    ["am Montag","Ein Tag.","Am Montag habe ich Zeit."],
    ["am Wochenende","Samstag und Sonntag.","Am Wochenende schlafe ich lange."],
    ["am Abend","Eine Tageszeit, nach dem Nachmittag.","Am Abend lese ich."],
    ["im Mai","Ein Monat.","Im Mai fahre ich nach Spanien."],
    ["im Sommer","Eine Jahreszeit.","Im Sommer ist es warm."],
    ["von neun bis fünf","Ein Zeitraum, mit Anfang und Ende.","Ich arbeite von neun bis fünf."],
    ["halb drei","Zwei Uhr dreißig.","Wir treffen uns um halb drei."]
  ],
  scene:"Jetzt hören Sie ein Telefongespräch mit einem Friseursalon. Sophie möchte einen Termin. Achten Sie auf um, am, im und von bis.",
  speakers:{"A":"Friseur","B":"Sophie"},
  dialogue:[
    ["A","Salon Schneider, guten Tag!","Salon Schneider, hello!"],
    ["B","Guten Tag, ich möchte einen Termin machen. Haben Sie am Dienstag Zeit?","Hello, I'd like to make an appointment. Do you have time on Tuesday?"],
    ["A","Am Dienstag … ja, um halb elf.","On Tuesday … yes, at half past ten."],
    ["B","Am Vormittag arbeite ich leider. Geht es am Nachmittag?","Unfortunately I work in the morning. Is the afternoon possible?"],
    ["A","Am Nachmittag ist alles voll. Aber am Mittwoch um vier Uhr ist noch frei.","The afternoon is full. But Wednesday at four is still free."],
    ["B","Um vier? Ich arbeite von acht bis halb fünf. Haben Sie auch etwas am Abend?","At four? I work from eight to half past four. Do you have anything in the evening?"],
    ["A","Am Donnerstag haben wir bis acht Uhr geöffnet. Um sechs Uhr?","On Thursday we're open until eight. At six?"],
    ["B","Perfekt, am Donnerstag um sechs.","Perfect, Thursday at six."],
    ["A","Gut. Und im August haben wir Urlaub, vom ersten bis zum fünfzehnten.","Good. And in August we're on holiday, from the first to the fifteenth."],
    ["B","Danke für die Info. Bis Donnerstag!","Thanks for the info. See you Thursday!"]
  ],
  points:[
    {"title":"Zeitangaben im Deutschen","say":["Für Termine und Pläne brauchen wir Zeitangaben: um acht Uhr, am Montag, im Mai. Diese kleinen Präpositionen, um, am und im, sind im Alltag sehr wichtig.","Die Regel ist eigentlich einfach. Es kommt darauf an, wie lang die Zeit ist: eine Uhrzeit, ein Tag, oder ein Monat."],"ex":[["um acht Uhr","at eight o'clock"],["am Montag","on Monday"],["im Mai","in May"]]},
    {"title":"Um für die Uhrzeit","say":["Für eine Uhrzeit benutzt man um. Um sieben Uhr. Um Viertel nach acht. Um halb sechs.","Die Frage ist: Wann? oder: Um wie viel Uhr? Der Kurs beginnt um neun. Um wie viel Uhr kommst du?"],"ex":[["um sieben Uhr","at seven o'clock"],["um Viertel nach acht","at quarter past eight"],["Um wie viel Uhr kommst du?","What time are you coming?"]]},
    {"title":"Die Uhrzeit sagen","say":["Im Alltag sagen die Deutschen die Uhrzeit oft so: Viertel nach acht, also acht Uhr fünfzehn. Viertel vor neun, also acht Uhr fünfundvierzig.","Und dann gibt es halb. Achtung, das ist anders als in vielen anderen Sprachen! Halb sechs bedeutet fünf Uhr dreißig, also die Hälfte auf dem Weg zu sechs Uhr. Die Deutschen denken an die nächste volle Stunde.","Offiziell, zum Beispiel am Bahnhof, sagt man die Zeit mit vierundzwanzig Stunden: siebzehn Uhr dreißig."],"ex":[["Viertel vor neun","quarter to nine"],["halb sechs","half past five"],["siebzehn Uhr dreißig","five thirty p.m."]]},
    {"title":"Am für Tage und Tageszeiten","say":["Für Wochentage und Tageszeiten benutzt man am. Am ist eine kurze Form von an dem. Am Montag, am Freitag, am Wochenende, am Morgen, am Abend.","Warum an dem? Die Wochentage und die Tageszeiten sind maskulin: der Montag, der Abend. Darum dem.","Es gibt eine Ausnahme: in der Nacht. Die Nacht ist feminin, und man sagt in."],"ex":[["am Freitag","on Friday"],["am Abend","in the evening"],["in der Nacht","at night"]]},
    {"title":"Im für Monate und Jahreszeiten","say":["Für Monate und Jahreszeiten benutzt man im. Im ist eine kurze Form von in dem. Im Juli, im Dezember, im Sommer, im Herbst.","Für Jahre sagt man meistens nur die Zahl, ohne Präposition: Ich bin zweitausend geboren. Oder: im Jahr zweitausend."],"ex":[["im Juli","in July"],["im Herbst","in autumn"]]},
    {"title":"Von bis und ab","say":["Für einen Zeitraum mit Anfang und Ende sagt man von und bis. Ich arbeite von acht bis vier. Wir haben vom ersten bis zum fünfzehnten August Urlaub.","Ab bedeutet: Es beginnt jetzt oder an einem Punkt und geht weiter. Ab Montag habe ich Urlaub. Ab neun Uhr ist das Geschäft offen."],"ex":[["Ich arbeite von acht bis vier.","I work from eight to four."],["Ab Montag habe ich Urlaub.","From Monday I'm on holiday."]]},
    {"title":"Eine Merkhilfe","say":["Denken Sie an die Länge der Zeit. Ganz kurz, ein Punkt auf der Uhr: um. Mittel, ein Tag oder ein Teil vom Tag: am. Lang, ein Monat oder eine Jahreszeit: im.","Oft kombiniert man alles: Am Donnerstag um sechs Uhr. Im August am Wochenende. Die Reihenfolge ist meistens: zuerst der Tag, dann die Uhrzeit."],"ex":[["am Donnerstag um sechs Uhr","on Thursday at six o'clock"]]}
  ],
  outro:[
    "Sehr gut! Um für die Uhrzeit, am für Tage und Tageszeiten, im für Monate und Jahreszeiten, und von bis für einen Zeitraum. Und halb sechs ist fünf Uhr dreißig!",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Ergänzen Sie: ___ Montag habe ich frei.","o":["Um","Am","Im"],"a":1,"why":"Vor Tagen steht am: am Montag.","en":{"q":"Complete: ___ Montag habe ich frei.","why":"Days: am."}},
    {"q":"Ergänzen Sie: Der Zug kommt ___ zehn Uhr.","o":["um","am","im"],"a":0,"why":"Vor der Uhrzeit steht um: um zehn Uhr.","en":{"q":"Complete: Der Zug kommt ___ zehn Uhr.","why":"Clock time: um."}},
    {"q":"Wie spät ist es um „halb vier“?","o":["3:30 Uhr","4:30 Uhr","3:15 Uhr"],"a":0,"why":"Halb vier heißt: eine halbe Stunde vor vier.","en":{"q":"'halb vier' means…","o":["3:30","4:30","3:15"],"why":"Half on the way to four: 3:30."}},
    {"q":"Wann ist der Termin von Sophie?","o":["Am Dienstag um 10:30 Uhr","Am Mittwoch um 4 Uhr","Am Donnerstag um 6 Uhr"],"a":2,"why":"Am Donnerstag um sechs.","en":{"q":"When is Sophie's appointment?","o":["Tuesday at 10:30","Wednesday at 4","Thursday at 6"]}},
    {"q":"Ergänzen Sie: ___ Sommer fahren wir ans Meer.","o":["Am","Im","Um"],"a":1,"why":"Vor Jahreszeiten steht im: im Sommer.","en":{"q":"Complete: ___ Sommer fahren wir ans Meer.","why":"Seasons: im."}},
    {"say":"Ihre Arbeit beginnt um neun und endet um fünf. Bilden Sie einen Satz mit von und bis: ich / arbeiten","de":"Ich arbeite von neun bis fünf.","en":{"q":"Say in German: I work from nine to five."}}
  ],
  notes:[
    ["Haben Sie am Dienstag Zeit?","Ein Tag: am Dienstag."],
    ["Am Dienstag, ja, um halb elf.","Halb elf: zehn Uhr dreißig. Und um für die Uhrzeit."],
    ["Ich arbeite von acht bis halb fünf.","Ein Zeitraum: von acht bis halb fünf. Halb fünf ist vier Uhr dreißig."],
    ["Perfekt, am Donnerstag um sechs.","Zuerst der Tag mit am, dann die Uhrzeit mit um."],
    ["Und im August haben wir Urlaub.","Ein Monat: im August."]
  ]
},
{
  id:"g-a1-lokal",
  n:13,
  level:"A1",
  kind:"grammar",
  title:"Woher, wo, wohin: aus, in, nach, zu",
  en:"Place prepositions for origin, location and direction",
  topic:"Grammar · Prepositions",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir: woher, wo und wohin. Und die passenden Präpositionen: aus, in, nach, zu und bei.",
    "Damit können Sie sagen, woher Sie kommen, wo Sie wohnen und wohin Sie fahren."
  ],
  vocab:[
    ["aus","Woher? Der Start: aus.","Ich komme aus Spanien."],
    ["in","Wo? Der Ort: in.","Ich wohne in Madrid."],
    ["nach","Wohin? Das Ziel bei Städten und Ländern: nach.","Ich fahre nach Berlin."],
    ["zu","Wohin? Das Ziel bei Personen und Orten: zu.","Ich gehe zu Anna. Ich gehe zum Arzt."],
    ["nach Hause","Wohin? Zu meiner Wohnung.","Ich gehe jetzt nach Hause."],
    ["zu Hause","Wo? In meiner Wohnung.","Ich bin zu Hause."],
    ["bei","Wo? Bei einer Person.","Ich bin bei Anna."]
  ],
  scene:"Jetzt hören Sie ein Gespräch im Zug. Zwei Reisende, Rosa und Finn, sitzen zusammen. Achten Sie auf aus, in, nach, zu und bei.",
  speakers:{"A":"Rosa","B":"Finn"},
  dialogue:[
    ["A","Entschuldigung, ist hier noch frei?","Excuse me, is this seat free?"],
    ["B","Ja, bitte. Fahren Sie auch nach München?","Yes, please. Are you going to Munich too?"],
    ["A","Ja, ich fahre nach München und dann weiter nach Salzburg. Ich komme aus Chile.","Yes, I'm going to Munich and then on to Salzburg. I'm from Chile."],
    ["B","Aus Chile? Wow! Wohnen Sie in Santiago?","From Chile? Wow! Do you live in Santiago?"],
    ["A","Nein, jetzt wohne ich in Hamburg. Ich studiere dort. Und Sie? Woher kommen Sie?","No, now I live in Hamburg. I study there. And you? Where are you from?"],
    ["B","Ich komme aus Hamburg! Aber ich wohne in München.","I'm from Hamburg! But I live in Munich."],
    ["A","Und jetzt fahren Sie nach Hause?","And now you're going home?"],
    ["B","Ja. Heute Abend bin ich zu Hause. Und morgen gehe ich zu meiner Schwester.","Yes. Tonight I'll be at home. And tomorrow I'm going to my sister's."],
    ["A","Ich bleibe zwei Tage bei Freunden in München. Dann fahre ich zum Bahnhof und weiter nach Salzburg.","I'm staying with friends in Munich for two days. Then I go to the station and on to Salzburg."]
  ],
  points:[
    {"title":"Drei Fragen zum Ort","say":["Wenn wir über Orte sprechen, gibt es drei Fragen. Woher? Das ist der Start. Wo? Das ist der Ort, an dem man ist. Wohin? Das ist das Ziel.","Für jede Frage gibt es eigene Präpositionen. Heute lernen Sie die wichtigsten: aus, in, bei, nach und zu.","Wichtig ist immer die Frage: Gibt es eine Bewegung, oder nicht?"],"ex":[["Woher kommst du?","Where are you from?"],["Wo wohnst du?","Where do you live?"],["Wohin fährst du?","Where are you going?"]]},
    {"title":"Woher? Aus und von","say":["Für die Herkunft, also das Land oder die Stadt, aus der man kommt, sagt man aus. Ich komme aus Italien. Sie kommt aus Wien.","Manche Länder haben einen Artikel, zum Beispiel die Türkei, die Schweiz, die USA. Dann sagt man: aus der Türkei, aus der Schweiz, aus den USA.","Wenn man von einer Person oder von einem Termin kommt, sagt man von: Ich komme vom Arzt. Ich komme von meiner Freundin."],"ex":[["Ich komme aus Italien.","I'm from Italy."],["Sie kommt aus der Türkei.","She's from Turkey."],["Ich komme vom Arzt.","I'm coming from the doctor's."]]},
    {"title":"Wo? In, bei und zu Hause","say":["Für einen Ort ohne Bewegung sagt man oft in: Ich wohne in Hamburg. Ich bin in der Schule. Ich arbeite in einem Büro.","Bei Personen sagt man bei: Ich bin bei Freunden. Ich wohne bei meinen Eltern. Auch bei Firmen: Ich arbeite bei Siemens.","Und eine feste Form, die Sie auswendig lernen sollten: Ich bin zu Hause. Das bedeutet: Ich bin in meiner Wohnung."],"ex":[["Ich wohne in Hamburg.","I live in Hamburg."],["Ich bin bei Freunden.","I'm at my friends' place."],["Ich bin zu Hause.","I'm at home."]]},
    {"title":"Wohin? Nach und zu","say":["Für ein Ziel gibt es eine Bewegung. Für Städte und die meisten Länder sagt man nach: Ich fahre nach Wien. Wir fliegen nach Spanien.","Für Personen, Gebäude und Orte wie Arzt, Bahnhof oder Arbeit sagt man zu: Ich gehe zum Arzt. Ich fahre zur Arbeit. Ich gehe zu meiner Schwester.","Zu dem wird zum, und zu der wird zur. Das hören Sie sehr oft."],"ex":[["Ich fahre nach Wien.","I'm going to Vienna."],["Ich gehe zum Arzt.","I'm going to the doctor's."],["Ich fahre zur Arbeit.","I'm going to work."]]},
    {"title":"Die Falle: zu Hause oder nach Hause?","say":["Jetzt eine typische Falle. Zu Hause und nach Hause klingen ähnlich, aber sie sind verschieden.","Zu Hause beantwortet die Frage wo: Ich bin zu Hause. Ich bleibe heute zu Hause. Keine Bewegung.","Nach Hause beantwortet die Frage wohin: Ich gehe nach Hause. Ich fahre jetzt nach Hause. Es gibt eine Bewegung.","Fragen Sie sich also immer: Bin ich schon dort, oder bin ich auf dem Weg?"],"ex":[["Ich bin zu Hause.","I'm at home."],["Ich gehe nach Hause.","I'm going home."]]},
    {"title":"Länder mit Artikel","say":["Die meisten Länder haben keinen Artikel: Deutschland, Spanien, Japan. Bei diesen Ländern sagt man nach.","Aber einige Länder haben einen Artikel: die Schweiz, die Türkei, die USA. Dann sagt man für das Ziel nicht nach, sondern in: Ich fahre in die Schweiz. Wir fliegen in die USA.","Das ist eine Ausnahme. Merken Sie sich einfach: Land mit Artikel, dann in."],"ex":[["Ich fahre in die Schweiz.","I'm going to Switzerland."],["Wir fliegen nach Spanien.","We're flying to Spain."]]}
  ],
  outro:[
    "Sehr gut! Woher: aus. Wo: in, bei und zu Hause. Wohin: nach für Städte und Länder, zu für Personen und Orte, und nach Hause.",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Ergänzen Sie: Ich fahre ___ Berlin.","o":["zu","nach","in"],"a":1,"why":"Vor Städten steht nach: nach Berlin.","en":{"q":"Complete: Ich fahre ___ Berlin.","why":"Cities: nach."}},
    {"q":"Ergänzen Sie: Ich gehe ___ Arzt.","o":["nach","zum","beim"],"a":1,"why":"Vor Personen steht zu. Zu dem Arzt wird zu: zum Arzt.","en":{"q":"Complete: Ich gehe ___ Arzt.","why":"Places/people: zu → zum."}},
    {"q":"Sie sind in Ihrer Wohnung. Was ist richtig?","o":["Ich bin nach Hause.","Ich bin zu Hause.","Ich bin bei Hause."],"a":1,"why":"Wo sind Sie? Zu Hause. Wohin gehen Sie? Nach Hause.","en":{"q":"'I'm at home' is…","why":"Location: zu Hause."}},
    {"q":"Wo wohnt Rosa jetzt?","o":["In Santiago","In Hamburg","In München"],"a":1,"why":"Jetzt wohne ich in Hamburg.","en":{"q":"Where does Rosa live now?","o":["In Santiago","In Hamburg","In Munich"]}},
    {"q":"Ergänzen Sie: Sie kommt ___ der Schweiz.","o":["aus","von","in"],"a":0,"why":"Woher? Man sagt aus: aus der Schweiz.","en":{"q":"Complete: Sie kommt ___ der Schweiz.","why":"Origin: aus der Schweiz."}},
    {"say":"Die Arbeit ist fertig. Bilden Sie einen Satz: ich / gehen / Hause","de":"Ich gehe nach Hause.","accept":["Ich fahre nach Hause."],"en":{"q":"Say in German: I'm going home."}}
  ],
  notes:[
    ["Ich fahre nach München und dann weiter nach Salzburg.","Wohin? Zwei Städte als Ziel, deshalb nach."],
    ["Ich komme aus Chile.","Woher? Die Herkunft: aus."],
    ["Nein, jetzt wohne ich in Hamburg.","Wo? Kein Ziel, nur ein Ort: in."],
    ["Heute Abend bin ich zu Hause. Und morgen gehe ich zu meiner Schwester.","Zu Hause: wo. Zu meiner Schwester: wohin, zu einer Person."],
    ["Ich bleibe zwei Tage bei Freunden in München.","Bei Freunden: Wo? Bei Personen."]
  ]
},
{
  id:"g-a1-war-hatte",
  n:14,
  level:"A1",
  kind:"grammar",
  title:"Ich war, ich hatte: Präteritum von sein und haben",
  en:"Past of sein and haben",
  topic:"Grammar · Past tense",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute sprechen wir zum ersten Mal über die Vergangenheit. Wir lernen zwei sehr wichtige Formen: ich war und ich hatte.",
    "Damit können Sie schon viel über gestern, über das Wochenende oder über den Urlaub erzählen."
  ],
  vocab:[
    ["ich war, du warst, er war","Die Vergangenheit von sein, im Singular.","Ich war gestern im Kino."],
    ["wir waren, ihr wart, sie waren","Die Vergangenheit von sein, im Plural.","Wir waren in Rom."],
    ["ich hatte, du hattest, sie hatte","Die Vergangenheit von haben, im Singular.","Ich hatte keine Zeit."],
    ["wir hatten, ihr hattet, sie hatten","Die Vergangenheit von haben, im Plural.","Wir hatten Glück."],
    ["gestern","Der Tag vor heute.","Gestern war ich müde."],
    ["letzte Woche","Die Woche vor dieser Woche.","Letzte Woche hatte ich Urlaub."]
  ],
  scene:"Jetzt hören Sie ein Gespräch im Büro. Mara war im Urlaub, und ihr Kollege Ben fragt, wie es war. Achten Sie auf war und hatte.",
  speakers:{"A":"Ben","B":"Mara"},
  dialogue:[
    ["A","Hallo Mara! Wo warst du letzte Woche?","Hi Mara! Where were you last week?"],
    ["B","Ich war im Urlaub. Ich war in Portugal, in Lissabon.","I was on holiday. I was in Portugal, in Lisbon."],
    ["A","Toll! Wie war das Wetter?","Great! How was the weather?"],
    ["B","Das Wetter war super. Es war jeden Tag warm und sonnig.","The weather was great. It was warm and sunny every day."],
    ["A","Warst du allein?","Were you alone?"],
    ["B","Nein, ich war mit meiner Freundin da. Wir hatten ein kleines Hotel in der Altstadt.","No, I was there with my girlfriend. We had a small hotel in the old town."],
    ["A","Und wie war das Essen?","And how was the food?"],
    ["B","Fantastisch! Aber am letzten Tag hatte ich Bauchschmerzen. Das war nicht so schön.","Fantastic! But on the last day I had a stomach ache. That wasn't so nice."],
    ["A","Oh nein! Wir hatten hier im Büro auch eine stressige Woche. Der Chef war krank.","Oh no! We had a stressful week here in the office too. The boss was ill."],
    ["B","Dann hattet ihr ja viel Arbeit!","Then you had a lot of work!"]
  ],
  points:[
    {"title":"Über die Vergangenheit sprechen","say":["Bis jetzt haben wir über heute gesprochen. Heute lernen Sie die ersten Formen für die Vergangenheit: ich war und ich hatte.","Mit diesen zwei Formen können Sie schon sehr viel erzählen: wo Sie waren, wie es war, und was Sie hatten. Zum Beispiel über das Wochenende, den Urlaub oder gestern."],"ex":[["Gestern war ich müde.","Yesterday I was tired."],["Ich hatte keine Zeit.","I didn't have time."]]},
    {"title":"War: die Vergangenheit von sein","say":["War ist die Vergangenheit von sein. Heute bin ich zu Hause. Gestern war ich im Büro.","Die Formen: ich war, du warst, er, sie, es war, wir waren, ihr wart, sie waren, Sie waren.","Hören Sie: Ich und er haben die gleiche Form, ohne Endung. Ich war, er war. Das ist typisch für die Vergangenheit.","Mit war sagen wir, wo jemand war, und wie etwas war. Wo warst du? Wie war das Wetter? Es war super."],"ex":[["Ich war in Portugal.","I was in Portugal."],["Wie war das Wetter?","How was the weather?"],["Wo warst du?","Where were you?"]]},
    {"title":"Hatte: die Vergangenheit von haben","say":["Hatte ist die Vergangenheit von haben. Heute habe ich Zeit. Gestern hatte ich keine Zeit.","Die Formen: ich hatte, du hattest, er, sie, es hatte, wir hatten, ihr hattet, sie hatten.","Auch hier sind ich und er gleich: ich hatte, er hatte.","Mit hatte sagen wir, was jemand hatte: Zeit, Glück, Probleme, Schmerzen, Urlaub."],"ex":[["Ich hatte keine Zeit.","I didn't have time."],["Wir hatten ein kleines Hotel.","We had a small hotel."],["Hattest du Spaß?","Did you have fun?"]]},
    {"title":"Warum gerade diese zwei Formen?","say":["Für die meisten Verben benutzen die Deutschen beim Sprechen das Perfekt: Ich habe gegessen. Ich bin gefahren. Das lernen Sie im nächsten Niveau.","Aber für sein und haben ist es anders. Hier benutzt man auch beim Sprechen fast immer die kurze Form: ich war, ich hatte. Ich bin gewesen ist zwar richtig, aber viel seltener.","Der Grund: Die kurze Form ist einfacher und klingt natürlicher. Darum lernen Sie sie schon jetzt."],"ex":[["Ich war krank.","I was ill."],["Ich hatte Urlaub.","I was on holiday."]]},
    {"title":"Zeitwörter für die Vergangenheit","say":["Oft steht ein Zeitwort im Satz, das die Vergangenheit zeigt: gestern, vorgestern, letzte Woche, letztes Jahr, am Wochenende, im Sommer.","Oft steht das Zeitwort am Anfang. Dann kommt direkt das Verb, auf Position zwei: Gestern war ich müde. Letzte Woche hatte ich Urlaub."],"ex":[["Gestern war ich müde.","Yesterday I was tired."],["Letzte Woche hatte ich Urlaub.","Last week I was on holiday."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: ich warte statt ich war. Warten ist ein ganz anderes Verb. Man wartet zum Beispiel auf den Bus. Die Vergangenheit von sein ist kurz: war.","Ein zweiter Fehler: ich hattest. Denken Sie daran: Bei ich gibt es keine Endung. Ich hatte, du hattest."],"ex":[["Ich war im Urlaub.","I was on holiday."],["Du hattest Glück.","You were lucky."]]}
  ],
  outro:[
    "Super! War ist die Vergangenheit von sein, hatte ist die Vergangenheit von haben. Ich und er sind gleich. Beim Sprechen benutzt man für sein und haben fast immer diese kurze Form.",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Ergänzen Sie: Gestern ___ ich im Kino.","o":["war","hatte","bin"],"a":0,"why":"Das Verb ist sein. Gestern: ich war.","en":{"q":"Complete: Gestern ___ ich im Kino.","why":"sein → war."}},
    {"q":"Ergänzen Sie: Wir ___ keine Zeit.","o":["waren","hatten","hattet"],"a":1,"why":"Das Verb ist haben: wir hatten.","en":{"q":"Complete: Wir ___ keine Zeit.","why":"haben → wir hatten."}},
    {"q":"Ergänzen Sie: ___ du krank?","o":["Warst","War","Wart"],"a":0,"why":"Mit du sagt man: du warst.","en":{"q":"Complete: ___ du krank?","why":"du warst."}},
    {"q":"Wo war Mara im Urlaub?","o":["In Lissabon","In Rom","In Madrid"],"a":0,"why":"Ich war in Portugal, in Lissabon.","en":{"q":"Where was Mara on holiday?","o":["Lisbon","Rome","Madrid"]}},
    {"q":"Was war das Problem im Büro?","o":["Der Computer war kaputt.","Der Chef war krank.","Es gab keinen Kaffee."],"a":1,"why":"Der Chef war krank.","en":{"q":"What was the problem in the office?","o":["The computer was broken","The boss was ill","There was no coffee"]}},
    {"say":"Sagen Sie es für gestern: Ich habe keine Zeit.","de":"Ich hatte keine Zeit.","en":{"q":"Say in German: I had no time."}}
  ],
  notes:[
    ["Wo warst du letzte Woche?","War mit du: warst. Und letzte Woche zeigt die Vergangenheit."],
    ["Das Wetter war super.","War mit es, also mit dem Wetter: war, ohne Endung."],
    ["Wir hatten ein kleines Hotel in der Altstadt.","Hatte mit wir: hatten."],
    ["Am letzten Tag hatte ich Bauchschmerzen.","Hatte mit ich: hatte, ohne Endung. Das Verb steht auf Position zwei."],
    ["Dann hattet ihr ja viel Arbeit!","Hatte mit ihr: hattet."]
  ]
},
{
  id:"g-a1-und-aber",
  n:15,
  level:"A1",
  kind:"grammar",
  title:"Und, aber, oder, denn: Sätze verbinden",
  en:"Joining sentences: und, aber, oder, denn",
  topic:"Grammar · Connectors",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir, wie man zwei Sätze verbindet: mit und, aber, oder, denn und sondern.",
    "Das ist leicht, denn diese Wörter ändern die Wortstellung nicht. Hören Sie zu."
  ],
  vocab:[
    ["und","Verbindet zwei Dinge.","Ich koche und du spülst."],
    ["aber","Zeigt einen Gegensatz.","Das Hotel ist schön, aber teuer."],
    ["oder","Zeigt eine Wahl.","Möchtest du Tee oder Kaffee?"],
    ["denn","Gibt einen Grund.","Ich bleibe zu Hause, denn ich bin krank."],
    ["sondern","Korrigiert nach einem Negativ.","Ich komme nicht heute, sondern morgen."]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen Kim und Lukas. Sie planen einen Wochenendausflug. Achten Sie auf und, aber, oder, denn und sondern.",
  speakers:{"A":"Kim","B":"Lukas"},
  dialogue:[
    ["A","Fahren wir am Wochenende ans Meer oder in die Berge?","Shall we go to the sea or the mountains at the weekend?"],
    ["B","Ich möchte in die Berge, denn ich wandere gern.","I'd like to go to the mountains, because I like hiking."],
    ["A","Ich wandere auch gern, aber im Moment ist es sehr kalt in den Bergen.","I like hiking too, but at the moment it's very cold in the mountains."],
    ["B","Okay, dann fahren wir ans Meer. Nehmen wir den Zug oder das Auto?","Okay, then we'll go to the sea. Shall we take the train or the car?"],
    ["A","Nicht das Auto, sondern den Zug. Der Zug ist billiger und schneller.","Not the car, but the train. The train is cheaper and faster."],
    ["B","Gute Idee. Ich kaufe die Tickets und du suchst ein Hotel.","Good idea. I'll buy the tickets and you look for a hotel."],
    ["A","Ein Hotel oder eine Ferienwohnung?","A hotel or a holiday flat?"],
    ["B","Eine Ferienwohnung, denn dann können wir selbst kochen.","A holiday flat, because then we can cook ourselves."],
    ["A","Perfekt. Aber ich koche nicht, sondern du!","Perfect. But I'm not cooking, you are!"],
    ["B","Na gut. Ich koche und du spülst.","All right. I'll cook and you'll wash up."]
  ],
  points:[
    {"title":"Warum Sätze verbinden?","say":["Kurze Sätze sind gut für den Anfang. Aber mit Verbindungswörtern klingt Ihr Deutsch viel natürlicher. Ich koche. Du spülst. Oder besser: Ich koche, und du spülst.","Heute lernen Sie fünf Verbindungswörter: und, aber, oder, denn und sondern. Man nennt sie Konjunktionen. Diese fünf sind besonders einfach, und ich erkläre Ihnen warum."],"ex":[["Ich koche, und du spülst.","I cook and you wash up."]]},
    {"title":"Position null","say":["Diese fünf Konjunktionen stehen zwischen zwei Hauptsätzen. Sie stehen auf Position null. Das heißt: Sie zählen nicht für die Wortstellung.","Nach der Konjunktion beginnt ein ganz normaler Satz. Das Subjekt steht auf Position eins, das Verb auf Position zwei. Das Hotel ist schön, aber es ist teuer.","Auch wenn der zweite Satz mit etwas anderem beginnt, bleibt das Verb auf Position zwei: Ich möchte ans Meer, aber im Moment ist es zu kalt.","Das ist der große Vorteil: Sie müssen nichts Neues lernen. Später lernen Sie Konjunktionen wie weil und dass. Bei denen geht das Verb ans Ende. Aber das ist ein anderes Thema."],"ex":[["Das Hotel ist schön, aber es ist teuer.","The hotel is nice, but it's expensive."],["Ich möchte ans Meer, aber im Moment ist es zu kalt.","I'd like to go to the sea, but at the moment it's too cold."]]},
    {"title":"Und, oder, aber","say":["Und verbindet zwei Dinge, die zusammen passen. Ich kaufe die Tickets, und du suchst ein Hotel.","Oder zeigt eine Wahl. Nehmen wir den Zug oder das Auto?","Aber zeigt einen Gegensatz, etwas Unerwartetes. Ich wandere gern, aber heute bin ich müde.","Bei und und oder lässt man oft gleiche Teile weg: Ich koche und spüle. Das bedeutet: Ich koche, und ich spüle."],"ex":[["Nehmen wir den Zug oder das Auto?","Shall we take the train or the car?"],["Ich wandere gern, aber heute bin ich müde.","I like hiking, but today I'm tired."]]},
    {"title":"Denn: der Grund","say":["Denn gibt einen Grund. Es beantwortet die Frage warum. Ich bleibe zu Hause, denn ich bin müde. Wir nehmen den Zug, denn er ist schneller.","Denn steht immer zwischen den Sätzen, nie am Anfang einer Antwort. Auf die Frage warum antwortet man nicht mit denn, sondern später mit weil."],"ex":[["Ich lerne Deutsch, denn ich wohne in Berlin.","I'm learning German because I live in Berlin."],["Wir nehmen den Zug, denn er ist schneller.","We're taking the train because it's faster."]]},
    {"title":"Aber oder sondern?","say":["Aber und sondern zeigen beide einen Gegensatz. Aber sie sind nicht gleich.","Sondern benutzt man nur nach einem Negativ, also nach nicht oder kein. Und sondern korrigiert: Die erste Information ist falsch, die zweite ist richtig. Er ist nicht dumm, sondern faul. Ich trinke keinen Kaffee, sondern Tee.","Aber benutzt man, wenn beide Informationen richtig sind. Er ist klug, aber faul. Er ist klug, und er ist auch faul.","Eine Hilfe: Wenn Sie sagen können, nicht das, sondern das, dann korrigieren Sie etwas. Dann ist es sondern."],"ex":[["Er ist nicht dumm, sondern faul.","He's not stupid, but lazy."],["Er ist klug, aber faul.","He's clever but lazy."],["Ich trinke keinen Kaffee, sondern Tee.","I don't drink coffee, but tea."]]}
  ],
  outro:[
    "Sehr gut! Und, aber, oder, denn und sondern stehen auf Position null. Danach kommt ein normaler Satz. Sondern korrigiert nach einem Negativ. Und denn gibt einen Grund.",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Welcher Satz ist richtig?","o":["Ich bleibe hier, denn ich bin müde.","Ich bleibe hier, denn bin ich müde.","Ich bleibe hier, denn ich müde bin."],"a":0,"why":"Nach denn ist die Wortstellung normal: zuerst das Subjekt, dann das Verb.","en":{"q":"Which is correct?","why":"After denn: normal order."}},
    {"q":"Ergänzen Sie: Er ist nicht alt, ___ jung.","o":["aber","sondern","oder"],"a":1,"why":"Nach nicht kommt eine Korrektur. Dann sagt man sondern.","en":{"q":"Complete: Er ist nicht alt, ___ jung.","why":"Correction after nicht: sondern."}},
    {"q":"Warum nehmen sie den Zug?","o":["Er ist billiger und schneller.","Sie haben kein Auto.","Kim fährt nicht gern Auto."],"a":0,"why":"Der Zug ist billiger und schneller.","en":{"q":"Why do they take the train?","o":["It's cheaper and faster","They have no car","Kim doesn't like driving"]}},
    {"q":"Warum möchten sie eine Ferienwohnung?","o":["Sie ist billiger.","Sie können dort selbst kochen.","Sie ist am Meer."],"a":1,"why":"Denn dann können wir selbst kochen.","en":{"q":"Why do they want a holiday flat?","o":["It's cheaper","They can cook themselves","It's near the sea"]}},
    {"q":"Ergänzen Sie: Das Essen ist gut, ___ teuer.","o":["aber","sondern","denn"],"a":0,"why":"Gut und teuer: Das ist ein Kontrast. Man sagt aber.","en":{"q":"Complete: Das Essen ist gut, ___ teuer.","why":"Contrast: aber."}},
    {"say":"Verbinden Sie die Sätze mit denn: Ich bleibe zu Hause. Ich bin krank.","de":"Ich bleibe zu Hause, denn ich bin krank.","en":{"q":"Say in German: I'm staying at home because I'm ill. Use denn."}}
  ],
  notes:[
    ["Fahren wir am Wochenende ans Meer oder in die Berge?","Oder: eine Wahl zwischen zwei Zielen."],
    ["Ich möchte in die Berge, denn ich wandere gern.","Denn gibt den Grund. Danach kommt ein normaler Satz: ich wandere gern."],
    ["Ich wandere auch gern, aber im Moment ist es sehr kalt in den Bergen.","Aber: Beides ist richtig. Er wandert gern, und es ist kalt."],
    ["Nicht das Auto, sondern den Zug.","Sondern nach nicht: Es korrigiert. Das Auto ist falsch, der Zug ist richtig."],
    ["Ich koche und du spülst.","Und verbindet zwei Sätze. Die Wortstellung bleibt normal."]
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_A1);
if (typeof module !== "undefined") module.exports = GRAMMAR_A1;
