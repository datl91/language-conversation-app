/* B1 grammar classes (the rest of the B1 inventory; see grammar-classes.js for the format). */
const GRAMMAR_B1 = [
{
  id:"g-b1-futur",
  n:2,
  level:"B1",
  kind:"grammar",
  title:"Ich werde …: Zukunft und Vermutung mit Futur I",
  en:"Talking about the future: Futur I and the present",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute geht es um die Zukunft. Wie spricht man auf Deutsch über Pläne, Versprechen und Vorhersagen?",
    "Sie lernen, wann man einfach das Präsens benutzt, wann man werden braucht, und wie man mit werden eine Vermutung ausdrückt. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["Ich werde … machen","Das Futur eins: werden plus Infinitiv.","Ich werde dich anrufen."],
    ["Morgen fahre ich …","Präsens mit einer Zeitangabe. So spricht man am häufigsten über Pläne.","Morgen fahre ich nach Hamburg."],
    ["versprechen","Sagen, dass man etwas sicher macht.","Ich verspreche dir, ich werde pünktlich sein."],
    ["die Vorhersage","Was das Wetter morgen wird.","Laut Vorhersage wird es regnen."],
    ["wohl, wahrscheinlich","Ein Wort für eine Vermutung.","Er wird wohl im Stau stehen."],
    ["vorhaben","Etwas planen, etwas machen wollen.","Was hast du nächstes Jahr vor?"],
    ["der Vorsatz","Ein Plan für das neue Jahr.","Mein Vorsatz: Ich werde mehr Sport machen."]
  ],
  scene:"Jetzt hören Sie Lukas und Elif auf einer Silvesterparty. Sie sprechen über ihre Pläne für das neue Jahr. Achten Sie auf werden, auf das Präsens mit Zeitangabe und auf Vermutungen.",
  speakers:{"A":"Lukas","B":"Elif"},
  dialogue:[
    ["A","Und, Elif, hast du gute Vorsätze für das neue Jahr?","So, Elif, do you have any good resolutions for the new year?"],
    ["B","Ja, ich werde endlich mit dem Rauchen aufhören. Diesmal wirklich!","Yes, I'm finally going to stop smoking. Really, this time!"],
    ["A","Das hast du letztes Jahr auch gesagt.","You said that last year too."],
    ["B","Ich weiß. Aber diesmal habe ich einen Plan. Im Januar mache ich einen Kurs.","I know. But this time I have a plan. In January I'm doing a course."],
    ["A","Gut. Ich werde mehr Sport machen. Und im Sommer ziehe ich nach Leipzig.","Good. I'm going to do more sport. And in summer I'm moving to Leipzig."],
    ["B","Was? Davon wusste ich ja gar nichts! Was wirst du dort machen?","What? I didn't know anything about that! What will you do there?"],
    ["A","Ich fange einen neuen Job an. Ich werde in einem Start-up arbeiten.","I'm starting a new job. I'll be working at a start-up."],
    ["B","Toll! Aber ich werde dich vermissen.","Great! But I'll miss you."],
    ["A","Ich verspreche dir, ich werde dich oft besuchen. Mit dem Zug sind es nur drei Stunden.","I promise you, I'll visit you often. By train it's only three hours."],
    ["B","Wo ist eigentlich Jonas? Er wollte doch um elf kommen.","Where is Jonas, by the way? He wanted to come at eleven."],
    ["A","Er wird wohl noch im Stau stehen. Oder er wird den Zug verpasst haben, wie immer.","He'll probably still be stuck in traffic. Or he'll have missed the train, as usual."],
    ["B","Na ja, er wird schon kommen. Prost auf das neue Jahr!","Oh well, he'll come. Cheers to the new year!"]
  ],
  points:[
    {"title":"Die Zukunft mit dem Präsens","say":["Eine wichtige Nachricht zuerst: Im Deutschen braucht man für die Zukunft oft gar keine besondere Form. Man nimmt einfach das Präsens und ein Zeitwort: morgen, nächste Woche, im Sommer.","Morgen fahre ich nach Berlin. Nächste Woche habe ich Urlaub. Im Januar mache ich einen Kurs.","Das ist die normale, häufigste Art, über Pläne zu sprechen. Die Zeitangabe zeigt schon, dass es Zukunft ist."],"ex":[["Nächste Woche habe ich Urlaub.","I'm on holiday next week."],["Im Januar mache ich einen Kurs.","In January I'm doing a course."]]},
    {"title":"Das Futur eins: werden plus Infinitiv","say":["Es gibt auch eine eigene Zukunftsform: das Futur eins. Man bildet es mit werden auf Position zwei und dem Infinitiv am Ende.","Ich werde dich anrufen. Du wirst es sehen. Er wird kommen. Wir werden arbeiten. Ihr werdet lachen. Sie werden gewinnen.","Achtung bei der Form: du wirst und er wird, mit i."],"ex":[["Ich werde dich anrufen, versprochen.","I'll call you, I promise."],["Was wirst du dort machen?","What will you do there?"],["Es wird morgen regnen.","It will rain tomorrow."]]},
    {"title":"Wann benutzt man das Futur?","say":["Wenn das Präsens reicht, warum gibt es dann das Futur? Es hat besondere Aufgaben.","Erstens: Versprechen und feste Absichten. Ich werde mit dem Rauchen aufhören! Das klingt stärker und ernster als: Ich höre mit dem Rauchen auf.","Zweitens: Vorhersagen, besonders beim Wetter und bei Prognosen. Es wird morgen schneien. Die Preise werden steigen.","Drittens: Wenn keine Zeitangabe im Satz ist, macht das Futur klar, dass es um die Zukunft geht."],"ex":[["Ich werde endlich mit dem Rauchen aufhören.","I will finally stop smoking."],["Die Preise werden steigen.","Prices will go up."]]},
    {"title":"Vermutungen über jetzt","say":["Werden hat noch eine überraschende Bedeutung. Mit Wörtern wie wohl, schon oder wahrscheinlich drückt das Futur eine Vermutung über die Gegenwart aus.","Wo ist Jonas? Er wird wohl im Stau stehen. Das bedeutet: Ich weiß es nicht genau, aber ich vermute, dass er jetzt im Stau steht.","Sie wird krank sein. Das wird schon stimmen. Er wird schon kommen, das heißt: Keine Sorge, ich bin ziemlich sicher.","Hier geht es also gar nicht um die Zukunft, sondern um eine Vermutung."],"ex":[["Sie wird wohl krank sein.","She's probably ill."],["Das wird schon stimmen.","That'll be right."],["Er wird schon kommen.","He'll come, don't worry."]]},
    {"title":"Vermutungen über die Vergangenheit: Futur zwei","say":["Für eine Vermutung über die Vergangenheit gibt es das Futur zwei. Man nimmt werden, das Partizip, und haben oder sein am Ende.","Er wird den Zug verpasst haben. Das bedeutet: Ich vermute, er hat den Zug verpasst. Sie wird schon nach Hause gegangen sein.","Diese Form ist selten und ein bisschen lang. Aber Sie sollten sie erkennen, wenn Sie sie hören."],"ex":[["Er wird den Zug verpasst haben.","He'll have missed the train."],["Sie wird schon gegangen sein.","She'll have left already."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Ich werde nach Berlin morgen. Werden braucht ein Verb am Ende: Ich werde morgen nach Berlin fahren. Oder einfach: Morgen fahre ich nach Berlin.","Und verwechseln Sie nicht ich werde und ich will. Ich will bedeutet: Ich habe den Wunsch. Ich werde bedeutet: Es passiert in der Zukunft."],"ex":[["Ich werde morgen nach Berlin fahren.","I'll go to Berlin tomorrow."]]}
  ],
  outro:[
    "Sehr gut! Für Pläne reicht oft das Präsens mit einer Zeitangabe. Das Futur, werden plus Infinitiv, benutzt man für Versprechen und Vorhersagen. Und mit wohl oder schon drückt werden eine Vermutung aus.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Morgen, Hamburg: Welcher Satz ist richtig und ganz normal?","o":["Morgen werde ich nach Hamburg fahren werden.","Morgen fahre ich nach Hamburg.","Morgen ich fahre nach Hamburg."],"a":1,"why":"Morgen zeigt schon die Zukunft. Dann reicht das Präsens.","en":{"q":"The most natural: 'Tomorrow I'm going to Hamburg'","why":"With a time word, the present is normal."}},
    {"q":"„Er wird wohl krank sein“ bedeutet:","o":["Er wird nächste Woche krank.","Er ist wahrscheinlich krank.","Er war krank."],"a":1,"why":"Werden mit wohl ist eine Vermutung über jetzt.","en":{"q":"'Er wird wohl krank sein' means…","o":["He will be ill.","He's probably ill.","He was ill."],"why":"werden + wohl = a guess about now."}},
    {"q":"Wohin zieht Lukas?","o":["Nach Hamburg","Nach Leipzig","Nach Berlin"],"a":1,"why":"Im Sommer ziehe ich nach Leipzig.","en":{"q":"Where is Lukas moving?","o":["Hamburg","Leipzig","Berlin"]}},
    {"q":"Was hat Elif sich vorgenommen?","o":["Mehr Sport machen","Mit dem Rauchen aufhören","In eine andere Stadt ziehen"],"a":1,"why":"Ich werde mit dem Rauchen aufhören.","en":{"q":"What is Elif's resolution?","o":["More sport","Stop smoking","Move cities"]}},
    {"q":"Ergänzen Sie: Ich ___ dich anrufen.","o":["wird","werde","würde"],"a":1,"why":"Mit ich sagt man: ich werde.","en":{"q":"Complete: Ich ___ dich anrufen.","why":"ich werde."}},
    {"say":"Bilden Sie einen Satz im Futur: ich / dich / vermissen","de":"Ich werde dich vermissen.","en":{"q":"Say in German: I'll miss you. (dich)"}}
  ],
  notes:[
    ["ich werde endlich mit dem Rauchen aufhören. Diesmal wirklich!","Ein festes Versprechen, darum das Futur."],
    ["Im Januar mache ich einen Kurs.","Ein Plan: Präsens mit Zeitangabe."],
    ["Was wirst du dort machen?","Futur in einer Frage: wirst auf Position zwei, machen am Ende."],
    ["Er wird wohl noch im Stau stehen.","Eine Vermutung über jetzt, mit wohl."],
    ["er wird den Zug verpasst haben, wie immer.","Futur zwei: eine Vermutung über die Vergangenheit."]
  ]
},
{
  id:"g-b1-zu-infinitiv",
  n:3,
  level:"B1",
  kind:"grammar",
  title:"Ich habe vergessen, dich anzurufen: zu + Infinitiv",
  en:"Infinitive clauses with zu",
  topic:"Grammar · Sentence structure",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute lernen wir den Infinitiv mit zu. Zum Beispiel: Ich habe vergessen, dich anzurufen.",
    "Sie lernen, nach welchen Verben und Ausdrücken zu kommt, wo zu bei trennbaren Verben steht, und wann man kein zu braucht. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["vergessen, … zu …","Ein Verb, nach dem zu kommt.","Ich habe vergessen, den Müll rauszubringen."],
    ["versuchen","Probieren, ob etwas klappt. Danach kommt zu.","Ich versuche, weniger Zucker zu essen."],
    ["Lust haben","Etwas gern machen wollen. Danach kommt zu.","Hast du Lust, ins Kino zu gehen?"],
    ["Zeit haben","Freie Zeit für etwas haben. Danach kommt zu.","Ich habe keine Zeit, das zu lesen."],
    ["Es ist wichtig oder schwer oder leicht","Eine Bewertung mit es ist. Danach kommt zu.","Es ist wichtig, genug zu schlafen."],
    ["anfangen, aufhören","Der Anfang und das Ende einer Handlung. Danach kommt zu.","Es hat angefangen zu regnen."],
    ["vorhaben","Einen Plan haben. Danach kommt zu.","Ich habe vor, im Mai zu heiraten."]
  ],
  scene:"Jetzt hören Sie Kemal und Nina. Sie wohnen zusammen in einer Wohngemeinschaft, und Nina ist ein bisschen sauer. Achten Sie auf zu und den Infinitiv am Ende.",
  speakers:{"A":"Nina","B":"Kemal"},
  dialogue:[
    ["A","Kemal, du hast schon wieder vergessen, den Müll rauszubringen.","Kemal, you've forgotten to take the rubbish out again."],
    ["B","Entschuldigung! Ich hatte heute keine Zeit, an so was zu denken.","Sorry! I didn't have time to think about stuff like that today."],
    ["A","Es ist nicht so schwer, zwei Minuten Zeit zu finden.","It's not that hard to find two minutes."],
    ["B","Du hast recht. Ich versuche, mehr daran zu denken. Ich verspreche es.","You're right. I'll try to think about it more. I promise."],
    ["A","Und es wäre nett, ab und zu auch mal zu putzen.","And it would be nice to clean now and then too."],
    ["B","Okay, okay. Hast du Lust, am Samstag zusammen aufzuräumen? Dann können wir danach essen gehen.","Okay, okay. Do you fancy tidying up together on Saturday? Then we can go out to eat afterwards."],
    ["A","Gute Idee. Ich habe sowieso vor, die Küche neu zu organisieren.","Good idea. I'm planning to reorganise the kitchen anyway."],
    ["B","Siehst du? Es macht Spaß, mit mir zu wohnen!","See? It's fun living with me!"],
    ["A","Na ja. Fang einfach an, den Müll runterzubringen.","Well. Just start by taking the rubbish down."],
    ["B","Schon gut. Oh, es fängt an zu regnen. Kann ich das morgen machen?","All right. Oh, it's starting to rain. Can I do it tomorrow?"]
  ],
  points:[
    {"title":"Was ist eine Infinitivgruppe?","say":["Manchmal hat ein Satz zwei Verben, und das zweite Verb ist eine Ergänzung zum ersten. Ich versuche … Was versuche ich? Mehr Wasser zu trinken.","Das zweite Verb steht dann im Infinitiv mit zu, ganz am Ende: Ich versuche, mehr Wasser zu trinken.","Das ist eine sehr elegante Struktur. Man braucht kein zweites Subjekt, denn das Subjekt ist das gleiche: Ich versuche, und ich trinke."],"ex":[["Ich versuche, mehr Wasser zu trinken.","I'm trying to drink more water."],["Ich habe keine Zeit, das zu lesen.","I don't have time to read that."]]},
    {"title":"Nach welchen Verben?","say":["Viele Verben brauchen eine Ergänzung mit zu. Die wichtigsten: versuchen, vergessen, anfangen, aufhören, vorhaben, beginnen, hoffen, versprechen, bitten, erlauben.","Ich habe vergessen, die Tür abzuschließen. Er hat aufgehört zu rauchen. Ich hoffe, dich bald zu sehen.","Diese Verben beschreiben oft einen Plan, einen Versuch, einen Anfang oder ein Ende."],"ex":[["Er hat aufgehört zu rauchen.","He has stopped smoking."],["Ich hoffe, dich bald zu sehen.","I hope to see you soon."],["Es fängt an zu regnen.","It's starting to rain."]]},
    {"title":"Nach Nomen und Adjektiven","say":["Auch nach bestimmten Ausdrücken mit Nomen kommt zu: Lust haben, Zeit haben, Angst haben, die Möglichkeit haben. Hast du Lust, ins Kino zu gehen? Ich habe Angst, zu spät zu kommen.","Und nach es ist plus Adjektiv: Es ist wichtig, genug zu schlafen. Es ist schwer, eine Wohnung zu finden. Es ist schön, dich zu sehen.","Das ist eine sehr häufige Struktur, um eine Meinung oder eine Bewertung zu sagen."],"ex":[["Es ist wichtig, genug zu schlafen.","It's important to get enough sleep."],["Hast du Lust, ins Kino zu gehen?","Do you fancy going to the cinema?"],["Es macht Spaß, mit dir zu reden.","It's fun talking to you."]]},
    {"title":"Trennbare Verben: zu in der Mitte","say":["Bei trennbaren Verben steht zu zwischen dem Präfix und dem Verb, und alles ist ein Wort. Anrufen: anzurufen. Aufräumen: aufzuräumen. Ausmachen: auszumachen.","Das kennen Sie schon vom Partizip: angerufen, mit g e in der Mitte. Hier ist es genauso, nur mit zu.","Bei untrennbaren Verben steht zu davor, als eigenes Wort: zu verstehen, zu besuchen, zu erklären."],"ex":[["Ich habe vergessen, dich anzurufen.","I forgot to call you."],["Vergiss nicht, das Licht auszumachen.","Don't forget to turn off the light."],["Es ist schwer, das zu verstehen.","It's hard to understand that."]]},
    {"title":"Kein zu: Modalverben und andere","say":["Nach Modalverben steht nie zu: Ich muss putzen. Ich kann schwimmen. Das haben Sie schon gelernt.","Auch nach werden, lassen und den Verben der Bewegung wie gehen und fahren steht kein zu: Ich werde kommen. Ich lasse das Auto reparieren. Wir gehen schwimmen.","Und nach hören und sehen: Ich höre ihn singen. Ich sehe sie kommen.","Ein Vergleich: Ich muss putzen, ohne zu. Ich versuche zu putzen, mit zu."],"ex":[["Ich muss putzen.","I have to clean."],["Ich versuche zu putzen.","I'm trying to clean."],["Wir gehen schwimmen.","We're going swimming."]]},
    {"title":"Das Komma","say":["Vor einer Infinitivgruppe steht oft ein Komma: Ich versuche, mehr zu schlafen. Beim Hören merken Sie das als kleine Pause.","Wenn die Gruppe nur aus zu und dem Verb besteht, kann man das Komma weglassen: Er hat aufgehört zu rauchen."],"ex":[["Ich versuche, mehr zu schlafen.","I'm trying to sleep more."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Ich muss zu arbeiten. Nach Modalverben kommt kein zu: Ich muss arbeiten.","Ein zweiter Fehler: zu anrufen. Bei trennbaren Verben steht zu in der Mitte: anzurufen."],"ex":[["Ich muss arbeiten.","I have to work."],["Ich habe vergessen, dich anzurufen.","I forgot to call you."]]}
  ],
  outro:[
    "Sehr gut! Nach vielen Verben, nach Lust haben oder Zeit haben und nach es ist plus Adjektiv kommt zu plus Infinitiv am Ende. Bei trennbaren Verben steht zu in der Mitte. Und nach Modalverben steht nie zu.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Ich habe vergessen, dich ___.","o":["zu anrufen","anzurufen","anrufen"],"a":1,"why":"Anrufen ist trennbar. Zu steht in der Mitte: anzurufen.","en":{"q":"Complete: Ich habe vergessen, dich ___.","why":"Separable verb: an-zu-rufen."}},
    {"q":"Welcher Satz ist richtig?","o":["Ich muss zu arbeiten.","Ich muss arbeiten.","Ich muss arbeiten zu."],"a":1,"why":"Nach Modalverben steht kein zu.","en":{"q":"Which is correct?","why":"No zu after modal verbs."}},
    {"q":"Was hat Kemal vergessen?","o":["Die Küche zu putzen","Den Müll rauszubringen","Nina anzurufen"],"a":1,"why":"Du hast vergessen, den Müll rauszubringen.","en":{"q":"What did Kemal forget?","o":["To clean the kitchen","To take out the rubbish","To call Nina"]}},
    {"q":"Was machen sie am Samstag?","o":["Sie räumen zusammen auf und gehen essen.","Sie ziehen aus.","Sie kochen zu Hause."],"a":1,"why":"Zusammen aufräumen … danach essen gehen.","en":{"q":"What will they do on Saturday?","o":["Tidy up together and eat out","Move out","Cook at home"]}},
    {"q":"Ergänzen Sie: Es ist wichtig, genug ___.","o":["schlafen","zu schlafen","zum schlafen"],"a":1,"why":"Nach es ist wichtig steht zu und der Infinitiv.","en":{"q":"Complete: Es ist wichtig, genug ___.","why":"es ist wichtig + zu."}},
    {"say":"Bilden Sie einen Satz: ich / haben / vergessen / dich / anrufen","de":"Ich habe vergessen, dich anzurufen.","en":{"q":"Say in German: I forgot to call you. (dich)"}}
  ],
  notes:[
    ["du hast schon wieder vergessen, den Müll rauszubringen.","Vergessen mit zu. Rausbringen ist trennbar, also rauszubringen."],
    ["Es ist nicht so schwer, zwei Minuten Zeit zu finden.","Es ist plus Adjektiv, dann zu finden."],
    ["Hast du Lust, am Samstag zusammen aufzuräumen?","Lust haben mit zu. Aufräumen ist trennbar: aufzuräumen."],
    ["Ich habe sowieso vor, die Küche neu zu organisieren.","Vorhaben mit zu."],
    ["Dann können wir danach essen gehen.","Können und gehen: kein zu."]
  ]
},
{
  id:"g-b1-um-zu-damit",
  n:4,
  level:"B1",
  kind:"grammar",
  title:"Um zu, damit, ohne zu, statt zu",
  en:"Purpose and alternatives: um zu, damit, ohne zu, statt zu",
  topic:"Grammar · Connectors",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute geht es um Ziele und Zwecke. Wie sagt man, warum man etwas macht, mit welchem Ziel?",
    "Sie lernen um zu und damit, und dazu ohne zu und statt zu. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["um … zu","Ein Ziel, wenn es die gleiche Person ist.","Ich lerne Deutsch, um in Wien zu arbeiten."],
    ["damit","Ein Ziel, wenn es verschiedene Personen sind. Das Verb steht am Ende.","Ich spreche langsam, damit du mich verstehst."],
    ["ohne … zu","Eine erwartete Handlung passiert nicht.","Er ging, ohne Tschüss zu sagen."],
    ["statt … zu","Man macht etwas anderes als erwartet.","Statt zu lernen, hat sie geschlafen."],
    ["sparen","Geld nicht ausgeben, sondern behalten.","Ich spare, um ein Auto zu kaufen."],
    ["der Zweck","Das Ziel einer Handlung.","Wozu brauchst du das?"],
    ["wozu?","Die Frage nach dem Zweck.","Wozu lernst du Deutsch?"]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen Adrian und seiner Kollegin Maja. Adrian macht einen Abendkurs und erzählt von einem Meeting. Achten Sie auf um zu, damit, ohne zu und statt zu.",
  speakers:{"A":"Maja","B":"Adrian"},
  dialogue:[
    ["A","Adrian, wozu machst du eigentlich den Abendkurs?","Adrian, what are you actually doing the evening course for?"],
    ["B","Ich mache ihn, um bessere Chancen im Job zu haben. Und damit meine Kinder nicht über mein Deutsch lachen.","I'm doing it to have better chances at work. And so that my kids don't laugh at my German."],
    ["A","Ha! Lachen sie denn?","Ha! Do they laugh?"],
    ["B","Manchmal. Gestern habe ich im Meeting zehn Minuten gesprochen, ohne ein einziges Mal Luft zu holen.","Sometimes. Yesterday in the meeting I spoke for ten minutes without taking a single breath."],
    ["A","Und? Haben die anderen etwas verstanden?","And? Did the others understand anything?"],
    ["B","Nicht viel. Der Chef hat mich gebeten, langsamer zu sprechen, damit alle mitschreiben können.","Not much. The boss asked me to speak more slowly so that everyone could take notes."],
    ["A","Statt so schnell zu sprechen, solltest du lieber Pausen machen.","Instead of speaking so fast, you should make pauses."],
    ["B","Ich weiß. Ich übe jetzt jeden Abend mit Podcasts, um ruhiger zu sprechen.","I know. I practise every evening with podcasts now, to speak more calmly."],
    ["A","Gute Idee. Ich schicke dir ein paar Links, damit du mehr Material hast.","Good idea. I'll send you a few links so that you have more material."],
    ["B","Danke! Und das nächste Mal gehe ich nicht ins Meeting, ohne mich vorzubereiten.","Thanks! And next time I won't go into a meeting without preparing."]
  ],
  points:[
    {"title":"Der Zweck: wozu?","say":["Wenn man nach einem Grund fragt, sagt man warum. Wenn man nach einem Ziel oder Zweck fragt, sagt man wozu. Wozu machst du den Kurs? Um bessere Chancen zu haben.","Weil erklärt einen Grund, der schon da ist: Ich lerne Deutsch, weil ich in Berlin wohne. Um zu und damit erklären ein Ziel in der Zukunft: Ich lerne Deutsch, um in Berlin zu arbeiten."],"ex":[["Wozu machst du den Kurs?","What are you doing the course for?"],["Ich lerne Deutsch, weil ich in Berlin wohne.","I'm learning German because I live in Berlin."]]},
    {"title":"Um zu: die gleiche Person","say":["Um zu benutzt man, wenn die Person im Hauptsatz und im Ziel die gleiche ist. Ich spare, um ein Auto zu kaufen. Wer spart? Ich. Wer kauft? Auch ich.","Die Form: um am Anfang, zu plus Infinitiv ganz am Ende. Es gibt kein Subjekt im um zu Teil.","Bei trennbaren Verben steht zu wieder in der Mitte: um früh aufzustehen."],"ex":[["Ich spare, um ein Auto zu kaufen.","I'm saving to buy a car."],["Sie lernt Deutsch, um in Wien zu arbeiten.","She's learning German to work in Vienna."],["Ich gehe früh ins Bett, um früh aufzustehen.","I go to bed early to get up early."]]},
    {"title":"Damit: verschiedene Personen","say":["Wenn die Personen verschieden sind, braucht man damit. Ich schicke dir Links, damit du mehr Material hast. Wer schickt? Ich. Wer hat das Material? Du. Zwei verschiedene Personen, also damit.","Damit leitet einen Nebensatz ein. Es hat ein eigenes Subjekt, und das Verb steht am Ende.","Sprich lauter, damit alle dich hören. Ich erkläre es noch einmal, damit ihr es versteht."],"ex":[["Ich schicke dir Links, damit du mehr Material hast.","I'll send you links so that you have more material."],["Sprich lauter, damit alle dich hören.","Speak louder so that everyone can hear you."]]},
    {"title":"Um zu oder damit? Der Test","say":["Hier ist ein einfacher Test. Fragen Sie: Wer macht die erste Handlung, und wer erreicht das Ziel? Gleiche Person: um zu. Verschiedene Personen: damit.","Bei gleicher Person kann man übrigens auch damit sagen: Ich lerne viel, damit ich die Prüfung bestehe. Das ist richtig. Aber um zu klingt kürzer und eleganter.","Bei verschiedenen Personen ist um zu aber falsch. Man muss damit sagen."],"ex":[["Ich lerne viel, um die Prüfung zu bestehen.","I study a lot to pass the exam."],["Ich helfe dir, damit du die Prüfung bestehst.","I'm helping you so that you pass the exam."]]},
    {"title":"Ohne zu: etwas fehlt","say":["Ohne zu sagt, dass eine erwartete Handlung nicht passiert. Er ging, ohne Tschüss zu sagen. Normalerweise sagt man Tschüss, aber er hat es nicht gemacht.","Die Form ist wie bei um zu: ohne am Anfang, zu plus Infinitiv am Ende."],"ex":[["Er ging, ohne Tschüss zu sagen.","He left without saying goodbye."],["Geh nicht, ohne dich vorzubereiten.","Don't go without preparing."]]},
    {"title":"Statt zu: eine Alternative","say":["Statt zu, oder anstatt zu, sagt: Man macht nicht das Erwartete, sondern etwas anderes. Statt zu arbeiten, surft er im Internet. Er sollte arbeiten, aber er surft.","Man kann statt zu auch für einen Rat benutzen: Statt so schnell zu sprechen, solltest du Pausen machen."],"ex":[["Statt zu arbeiten, surft er im Internet.","Instead of working, he surfs the internet."],["Statt zu jammern, mach einfach weiter.","Instead of complaining, just carry on."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Ich lerne, für in Wien zu arbeiten. Im Deutschen heißt es: um in Wien zu arbeiten.","Ein zweiter Fehler: Ich spreche langsam, um du mich verstehst. Verschiedene Personen, also damit: damit du mich verstehst."],"ex":[["Ich spreche langsam, damit du mich verstehst.","I speak slowly so that you understand me."]]}
  ],
  outro:[
    "Sehr gut! Um zu für ein Ziel mit der gleichen Person. Damit für ein Ziel mit verschiedenen Personen, mit dem Verb am Ende. Ohne zu, wenn etwas Erwartetes fehlt. Und statt zu für eine Alternative.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Eine Person, ein Ziel: Ich spare, ___ ein Auto ___ kaufen.","o":["damit … zu","um … zu","ohne … zu"],"a":1,"why":"Es ist die gleiche Person. Dann benutzt man um und zu.","en":{"q":"Same subject: Ich spare, ___ ein Auto ___ kaufen.","why":"Same person: um zu."}},
    {"q":"Zwei Personen: Ich erkläre es, ___ du es verstehst.","o":["um","damit","statt"],"a":1,"why":"Es sind zwei Personen: ich und du. Dann benutzt man damit.","en":{"q":"Different subjects: Ich erkläre es, ___ du es verstehst.","why":"Different people: damit."}},
    {"q":"Warum macht Adrian den Kurs? Nennen Sie einen Grund.","o":["Er möchte bessere Chancen im Job.","Er möchte ins Ausland ziehen.","Er möchte den Führerschein machen."],"a":0,"why":"Um bessere Chancen im Job zu haben.","en":{"q":"Why does Adrian take the course? (one reason)","o":["Better chances at work","To move abroad","To pass his driving test"]}},
    {"q":"Worum hat der Chef Adrian gebeten?","o":["Lauter zu sprechen","Langsamer zu sprechen","Einen Bericht zu schreiben"],"a":1,"why":"Langsamer zu sprechen, damit alle mitschreiben können.","en":{"q":"What did the boss ask Adrian to do?","o":["Speak louder","Speak more slowly","Write a report"]}},
    {"q":"„Er ging, ohne Tschüss zu sagen“ bedeutet:","o":["Er ging und sagte Tschüss.","Er ging und sagte nicht Tschüss.","Er sagte Tschüss, aber er ging nicht."],"a":1,"why":"Ohne zu heißt: Er hat es nicht gemacht.","en":{"q":"'Er ging, ohne Tschüss zu sagen' means…","o":["He left in order to say bye.","He left without saying bye.","He said bye instead of leaving."],"why":"ohne zu = without."}},
    {"say":"Verbinden Sie die Sätze mit um und zu: Ich lerne Deutsch. Ich möchte in Deutschland arbeiten.","de":"Ich lerne Deutsch, um in Deutschland zu arbeiten.","en":{"q":"Say in German: I'm learning German to work in Germany."}}
  ],
  notes:[
    ["wozu machst du eigentlich den Abendkurs?","Wozu fragt nach dem Zweck."],
    ["Ich mache ihn, um bessere Chancen im Job zu haben.","Um zu: Adrian macht den Kurs, Adrian hat die Chancen."],
    ["Und damit meine Kinder nicht über mein Deutsch lachen.","Damit: Adrian lernt, aber die Kinder lachen. Verschiedene Personen."],
    ["ohne ein einziges Mal Luft zu holen.","Ohne zu: Normalerweise holt man Luft."],
    ["Statt so schnell zu sprechen, solltest du lieber Pausen machen.","Statt zu, hier als Rat."]
  ]
},
{
  id:"g-b1-konj2-irreal",
  n:5,
  level:"B1",
  kind:"grammar",
  title:"Wenn ich mehr Zeit hätte …: Träume und Ratschläge",
  en:"Unreal conditions and advice with Konjunktiv II",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute lernen wir den Konjunktiv zwei für Träume, Wünsche und Ratschläge. Zum Beispiel: Wenn ich mehr Zeit hätte, würde ich reisen.",
    "Sie kennen schon die höfliche Form: Ich hätte gern. Heute geht es um Situationen, die nicht real sind. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["Wenn ich … hätte","Eine irreale Bedingung mit haben.","Wenn ich Geld hätte, würde ich ein Haus kaufen."],
    ["Wenn ich … wäre","Eine irreale Bedingung mit sein.","Wenn ich du wäre, würde ich das nicht machen."],
    ["würde plus Infinitiv","Die Konjunktivform für die meisten Verben.","Ich würde gern in Spanien leben."],
    ["An deiner Stelle …","Ein Ratschlag: Wenn ich du wäre.","An deiner Stelle würde ich zum Arzt gehen."],
    ["Ich wünschte, …","Ein irrealer Wunsch.","Ich wünschte, ich könnte fliegen."],
    ["könnte, müsste, dürfte","Modalverben im Konjunktiv, mit Umlaut.","Ich müsste mehr lernen."],
    ["der Lottogewinn","Viel Geld im Spiel gewinnen.","Was würdest du mit einem Lottogewinn machen?"]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen zwei Kollegen, Tarek und Anja, in der Mittagspause. Sie stellen sich vor, sie hätten im Lotto gewonnen. Achten Sie auf hätte, wäre, würde und könnte.",
  speakers:{"A":"Anja","B":"Tarek"},
  dialogue:[
    ["A","Stell dir vor, du würdest im Lotto gewinnen. Was würdest du machen?","Imagine you won the lottery. What would you do?"],
    ["B","Wenn ich eine Million hätte, würde ich sofort kündigen.","If I had a million, I'd quit immediately."],
    ["A","Und dann?","And then?"],
    ["B","Dann würde ich ein Jahr lang reisen. Am liebsten nach Südamerika. Und du?","Then I'd travel for a year. Ideally to South America. And you?"],
    ["A","Ich würde nicht kündigen. Ich mag meine Arbeit. Aber ich würde nur noch vier Tage pro Woche arbeiten.","I wouldn't quit. I like my job. But I'd only work four days a week."],
    ["B","Ich wünschte, ich hätte so einen tollen Job wie du.","I wish I had a great job like you."],
    ["A","Du bist doch so unzufrieden. An deiner Stelle würde ich mich einfach woanders bewerben.","You're so unhappy. In your place I'd simply apply somewhere else."],
    ["B","Das wäre gut, aber ich hätte keine Zeit für Bewerbungen. Ich arbeite ja fünfzig Stunden pro Woche.","That would be good, but I wouldn't have time for applications. I work fifty hours a week."],
    ["A","Du könntest am Wochenende ein bisschen suchen. Und du solltest mit deinem Chef sprechen.","You could look a bit at the weekend. And you should talk to your boss."],
    ["B","Du hast recht. Wenn ich mutiger wäre, hätte ich das schon längst gemacht.","You're right. If I were braver, I'd have done it long ago."]
  ],
  points:[
    {"title":"Real und irreal","say":["Mit dem Indikativ, der normalen Form, sprechen wir über die Realität: Ich habe keine Zeit.","Mit dem Konjunktiv zwei sprechen wir über eine andere, gedachte Welt. Wie wäre es, wenn alles anders wäre? Wenn ich Zeit hätte. Wenn ich reich wäre.","Das ist eine Fantasie, ein Traum, eine Hypothese. Darum nennt man es auch irreal."],"ex":[["Ich habe keine Zeit.","I don't have time."],["Wenn ich Zeit hätte …","If I had time …"]]},
    {"title":"Die Formen","say":["Die wichtigsten Formen kennen Sie schon. Hätte von haben. Wäre von sein. Und würde plus Infinitiv für fast alle anderen Verben.","Ich würde reisen. Du würdest kündigen. Wir würden ein Haus kaufen. Würde steht auf Position zwei, der Infinitiv am Ende.","Die Modalverben haben eigene Formen mit Umlaut: könnte, müsste, dürfte. Nur sollte und wollte haben keinen Umlaut.","Einige häufige Verben haben auch eine eigene Form: ginge, käme, wüsste. Im Gespräch sagt man aber meistens würde gehen, würde kommen. Nur wüsste hört man oft: Wenn ich das wüsste!"],"ex":[["Ich hätte gern mehr Zeit.","I'd like more time."],["Das wäre schön.","That would be nice."],["Ich würde nach Südamerika reisen.","I would travel to South America."]]},
    {"title":"Irreale Bedingungen mit wenn","say":["Mit wenn und dem Konjunktiv beschreibt man eine irreale Bedingung und ihre Folge. Beide Teile stehen im Konjunktiv.","Wenn ich reich wäre, würde ich reisen. Ich bin nicht reich, also reise ich nicht. Aber in der Fantasie schon.","Vergleichen Sie mit einer realen Bedingung: Wenn ich Zeit habe, komme ich. Das ist möglich und realistisch. Wenn ich Zeit hätte, würde ich kommen. Das bedeutet: Ich habe leider keine Zeit.","Man kann wenn auch weglassen. Dann steht das Verb am Anfang: Hätte ich Zeit, würde ich kommen."],"ex":[["Wenn ich reich wäre, würde ich reisen.","If I were rich, I would travel."],["Wenn ich Zeit habe, komme ich.","If I have time, I'll come."],["Wenn es nicht regnen würde, könnten wir grillen.","If it weren't raining, we could have a barbecue."]]},
    {"title":"Wünsche","say":["Für irreale Wünsche gibt es zwei Strukturen. Ich wünschte, plus ein Satz im Konjunktiv: Ich wünschte, ich könnte fliegen. Ich wünschte, ich hätte mehr Zeit.","Oder mit wenn und nur oder doch: Wenn ich nur mehr Zeit hätte! Wenn er doch endlich anrufen würde!","In beiden Fällen sagt man: Die Realität ist anders, und das ist schade."],"ex":[["Ich wünschte, ich könnte fliegen.","I wish I could fly."],["Wenn ich nur mehr Zeit hätte!","If only I had more time!"]]},
    {"title":"Ratschläge","say":["Mit dem Konjunktiv kann man auch freundliche Ratschläge geben. Es gibt drei typische Formen.","An deiner Stelle würde ich … An deiner Stelle würde ich mit dem Chef sprechen. Man stellt sich vor, man ist die andere Person.","Du solltest … Du solltest dich woanders bewerben. Und Du könntest … Du könntest am Wochenende suchen. Das klingt wie ein Vorschlag, sehr freundlich."],"ex":[["An deiner Stelle würde ich mit dem Chef sprechen.","If I were you, I'd talk to the boss."],["Du solltest dich woanders bewerben.","You should apply elsewhere."],["Du könntest am Wochenende suchen.","You could look at the weekend."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: würde in beiden Teilen mit haben oder sein. Wenn ich reich sein würde. Das ist nicht falsch, aber man sagt viel besser: Wenn ich reich wäre.","Ein zweiter Fehler: Wenn ich Zeit habe, würde ich kommen. Beide Teile müssen im Konjunktiv stehen: Wenn ich Zeit hätte, würde ich kommen."],"ex":[["Wenn ich Zeit hätte, würde ich kommen.","If I had time, I would come."]]}
  ],
  outro:[
    "Sehr gut! Der Konjunktiv zwei beschreibt eine gedachte Welt. Formen: hätte, wäre, würde plus Infinitiv, und könnte, müsste, sollte. Irreale Bedingungen: Wenn ich Zeit hätte, würde ich kommen. Wünsche: Ich wünschte. Und Ratschläge: An deiner Stelle würde ich.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Das ist nur ein Traum: Wenn ich reich ___, würde ich reisen.","o":["bin","wäre","war"],"a":1,"why":"Es ist jetzt nicht real. Darum: wäre.","en":{"q":"Unreal: Wenn ich reich ___, würde ich reisen.","why":"Unreal present: wäre."}},
    {"q":"Das ist wirklich möglich: Wenn ich Zeit ___, komme ich.","o":["habe","hätte","würde"],"a":0,"why":"Es ist wirklich möglich. Darum steht das Präsens.","en":{"q":"Real: Wenn ich Zeit ___, komme ich.","why":"A real possibility: present tense."}},
    {"q":"Was würde Tarek mit einer Million machen?","o":["Ein Haus kaufen","Kündigen und ein Jahr lang reisen","Vier Tage pro Woche arbeiten"],"a":1,"why":"Kündigen … ein Jahr lang reisen.","en":{"q":"What would Tarek do with a million?","o":["Buy a house","Quit and travel for a year","Work four days a week"]}},
    {"q":"Was rät Anja?","o":["Im Lotto zu gewinnen","Sich woanders zu bewerben und mit dem Chef zu sprechen","Mehr zu arbeiten"],"a":1,"why":"An deiner Stelle würde ich mich woanders bewerben … mit deinem Chef sprechen.","en":{"q":"What does Anja advise?","o":["Win the lottery","Apply elsewhere and talk to the boss","Work more"]}},
    {"q":"„An deiner Stelle“ bedeutet:","o":["Wenn ich du wäre","Bei dir zu Hause","Mit dir zusammen"],"a":0,"why":"Man gibt einen Rat und denkt: Was würde ich in deiner Situation tun?","en":{"q":"'An deiner Stelle' means…","o":["In your place","At your house","On your behalf"],"why":"An deiner Stelle = in your place."}},
    {"say":"Das ist nur ein Traum. Bilden Sie einen Satz mit Wenn: ich / mehr Zeit haben / ich / reisen","de":"Wenn ich mehr Zeit hätte, würde ich reisen.","accept":["Wenn ich mehr Zeit hätte, würde ich verreisen."],"en":{"q":"Say in German: If I had more time, I'd travel."}}
  ],
  notes:[
    ["Stell dir vor, du würdest im Lotto gewinnen.","Eine Fantasie, darum würde."],
    ["Wenn ich eine Million hätte, würde ich sofort kündigen.","Eine irreale Bedingung: hätte im wenn-Teil, würde in der Folge."],
    ["Ich wünschte, ich hätte so einen tollen Job wie du.","Ein irrealer Wunsch mit ich wünschte."],
    ["An deiner Stelle würde ich mich einfach woanders bewerben.","Ein Ratschlag mit an deiner Stelle."],
    ["Wenn ich mutiger wäre, hätte ich das schon längst gemacht.","Wäre für jetzt, und hätte gemacht für die Vergangenheit. Das lernen Sie später genauer."]
  ]
},
{
  id:"g-b1-temporal",
  n:7,
  level:"B1",
  kind:"grammar",
  title:"Bevor, während, seitdem, bis, sobald",
  en:"Time clauses: before, while, since, until, as soon as",
  topic:"Grammar · Connectors",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute lernen wir Konjunktionen für die Zeit: bevor, während, seitdem, bis und sobald.",
    "Mit diesen Wörtern können Sie genau sagen, wann etwas passiert, im Vergleich zu etwas anderem. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["bevor","Die Handlung im Hauptsatz kommt früher.","Bevor ich ins Bett gehe, lese ich."],
    ["während","Zur gleichen Zeit.","Während ich koche, höre ich Musik."],
    ["seitdem, seit","Von einem Moment in der Vergangenheit bis heute.","Seitdem ich Sport mache, schlafe ich besser."],
    ["bis","Das Ende eines Zeitraums.","Warte, bis ich zurück bin."],
    ["sobald","Direkt nach diesem Moment.","Sobald ich ankomme, rufe ich an."],
    ["solange","Die ganze Zeit, in der etwas so ist.","Solange es regnet, bleiben wir drin."],
    ["die Gewohnheit","Etwas, das man regelmäßig macht.","Das ist eine gute Gewohnheit."]
  ],
  scene:"Jetzt hören Sie ein Radiointerview mit Katrin Bauer, einer Marathonläuferin. Sie erzählt von ihrem Alltag. Achten Sie auf bevor, während, seitdem, bis, solange und sobald.",
  speakers:{"A":"Moderator","B":"Katrin Bauer"},
  dialogue:[
    ["A","Frau Bauer, wie sieht Ihr Morgen aus?","Ms Bauer, what does your morning look like?"],
    ["B","Bevor ich frühstücke, laufe ich zehn Kilometer. Das mache ich jeden Tag, seitdem ich sechzehn bin.","Before I have breakfast, I run ten kilometres. I've done that every day since I was sixteen."],
    ["A","Jeden Tag? Auch im Winter?","Every day? In winter too?"],
    ["B","Ja. Solange es kein Glatteis gibt, laufe ich draußen. Sonst laufe ich auf dem Laufband.","Yes. As long as there's no black ice, I run outside. Otherwise I run on the treadmill."],
    ["A","Und woran denken Sie, während Sie laufen?","And what do you think about while you run?"],
    ["B","Meistens an gar nichts. Während ich laufe, höre ich manchmal Hörbücher.","Mostly nothing at all. While I run, I sometimes listen to audiobooks."],
    ["A","Seitdem Sie Profi sind, hat sich sicher viel verändert.","Since you've been a professional, a lot has surely changed."],
    ["B","Ja. Ich schlafe mehr. Und ich esse nichts mehr, bis ich mit dem Training fertig bin.","Yes. I sleep more. And I don't eat anything until I've finished training."],
    ["A","Und was machen Sie nach dem Marathon im April?","And what will you do after the marathon in April?"],
    ["B","Sobald ich im Ziel bin, esse ich ein riesiges Stück Schokoladenkuchen!","As soon as I cross the finish line, I'll eat a huge piece of chocolate cake!"]
  ],
  points:[
    {"title":"Zeitsätze sind Nebensätze","say":["Alle Wörter von heute leiten einen Nebensatz ein. Das bedeutet: Das Verb steht am Ende.","Und wenn der Nebensatz am Anfang steht, kommt danach direkt das Verb des Hauptsatzes: Bevor ich frühstücke, laufe ich zehn Kilometer.","Sie kennen schon als, wenn und nachdem. Heute kommen fünf neue dazu."],"ex":[["Bevor ich frühstücke, laufe ich.","Before I have breakfast, I run."]]},
    {"title":"Vorher und nachher: bevor und nachdem","say":["Bevor bedeutet: Die Handlung im Hauptsatz passiert früher. Bevor ich ins Bett gehe, lese ich. Zuerst lese ich, dann gehe ich ins Bett.","Nachdem ist das Gegenteil: Die Handlung im Nebensatz passiert früher. Nachdem ich gegessen habe, gehe ich spazieren.","Erinnern Sie sich: Nach nachdem steht eine Zeitstufe früher. Bei bevor gibt es diese Regel nicht. Beide Teile haben die gleiche Zeit."],"ex":[["Bevor ich ins Bett gehe, lese ich.","Before I go to bed, I read."],["Nachdem ich gegessen habe, gehe ich spazieren.","After I've eaten, I go for a walk."]]},
    {"title":"Gleichzeitig: während und solange","say":["Während bedeutet: zur gleichen Zeit. Während ich koche, höre ich Musik. Beide Handlungen passieren gleichzeitig.","Solange bedeutet auch gleichzeitig, aber mit einer Bedingung für die ganze Dauer: Solange du Fieber hast, bleibst du im Bett. Das heißt: Die ganze Zeit, in der du Fieber hast.","Übrigens: Während kann auch einen Gegensatz zeigen: Er arbeitet viel, während sie lieber reist. Das lernen Sie später genauer."],"ex":[["Während ich koche, höre ich Musik.","While I cook, I listen to music."],["Solange du Fieber hast, bleibst du im Bett.","As long as you have a fever, you stay in bed."]]},
    {"title":"Seit wann? seitdem","say":["Seitdem, oder kurz seit, beschreibt einen Zeitraum, der in der Vergangenheit begonnen hat und heute noch dauert.","Seitdem ich hier wohne, fahre ich Rad. Ich wohne immer noch hier, und ich fahre immer noch Rad.","Wie bei der Präposition seit steht der Satz meistens im Präsens, weil es heute noch so ist."],"ex":[["Seitdem ich hier wohne, fahre ich Rad.","Since I've lived here, I've cycled."],["Seit sie Kinder hat, schläft sie wenig.","Since she's had children, she sleeps little."]]},
    {"title":"Bis wann? bis","say":["Bis zeigt das Ende eines Zeitraums. Warte, bis ich zurück bin. Du wartest, und das Warten endet, wenn ich zurückkomme.","Ich esse nichts, bis ich mit dem Training fertig bin.","Bis kennen Sie schon als Präposition: bis Montag. Als Konjunktion steht danach ein ganzer Satz mit dem Verb am Ende."],"ex":[["Warte, bis ich zurück bin.","Wait until I'm back."],["Ich esse nichts, bis ich fertig bin.","I won't eat anything until I'm finished."]]},
    {"title":"Sofort danach: sobald","say":["Sobald bedeutet: direkt nach dem Moment, ohne Pause. Sobald ich ankomme, rufe ich dich an. Ich komme an, und im gleichen Moment rufe ich an.","Sobald ist also wie nachdem, aber schneller und ungeduldiger. Es klingt oft wie ein Versprechen."],"ex":[["Sobald ich ankomme, rufe ich dich an.","As soon as I arrive, I'll call you."],["Sobald ich im Ziel bin, esse ich Kuchen.","As soon as I'm at the finish, I'll eat cake."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Bevor ich frühstücke, ich laufe. Nach dem Nebensatz kommt direkt das Verb: Bevor ich frühstücke, laufe ich.","Ein zweiter Fehler: Während dem Essen. Das ist die Präposition während, mit Genitiv: während des Essens. Die Konjunktion braucht einen ganzen Satz: während wir essen."],"ex":[["während wir essen","while we eat"],["während des Essens","during the meal"]]}
  ],
  outro:[
    "Sehr gut! Bevor: Der Hauptsatz kommt zuerst. Nachdem: Der Nebensatz kommt zuerst. Während und solange: gleichzeitig. Seitdem: von damals bis heute. Bis: das Ende. Sobald: direkt danach. Und in allen Zeitsätzen steht das Verb am Ende.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Sie kommen an und rufen sofort an. Welcher Satz passt?","o":["Bevor ich ankomme, rufe ich an.","Sobald ich ankomme, rufe ich an.","Während ich ankomme, rufe ich an."],"a":1,"why":"Sofort danach: sobald.","en":{"q":"'As soon as I arrive, I'll call':","why":"as soon as = sobald."}},
    {"q":"Beides passiert zur gleichen Zeit: ___ ich koche, höre ich Musik.","o":["Bevor","Während","Bis"],"a":1,"why":"Zur gleichen Zeit: während.","en":{"q":"Complete: ___ ich koche, höre ich Musik. (same time)","why":"Same time: während."}},
    {"q":"Was macht Katrin vor dem Frühstück?","o":["Sie liest.","Sie läuft zehn Kilometer.","Sie schwimmt."],"a":1,"why":"Bevor ich frühstücke, laufe ich zehn Kilometer.","en":{"q":"What does Katrin do before breakfast?","o":["Read","Run ten kilometres","Swim"]}},
    {"q":"Was macht sie nach dem Marathon?","o":["Sie schläft.","Sie isst Schokoladenkuchen.","Sie läuft noch einmal."],"a":1,"why":"Sobald ich im Ziel bin, esse ich … Schokoladenkuchen!","en":{"q":"What will she do after the marathon?","o":["Sleep","Eat chocolate cake","Run again"]}},
    {"q":"„Bevor ich gehe, esse ich.“ Was passiert zuerst?","o":["Das Gehen","Das Essen"],"a":1,"why":"Der Satz mit bevor passiert als Zweites.","en":{"q":"Which happens first? 'Bevor ich gehe, esse ich.'","o":["Going","Eating"],"why":"The bevor clause happens second."}},
    {"say":"Zuerst lese ich, dann gehe ich ins Bett. Bilden Sie einen Satz und beginnen Sie mit Bevor.","de":"Bevor ich ins Bett gehe, lese ich.","en":{"q":"Say in German: Before I go to bed, I read."}}
  ],
  notes:[
    ["Bevor ich frühstücke, laufe ich zehn Kilometer.","Zuerst laufen, dann frühstücken."],
    ["seitdem ich sechzehn bin.","Seit sie sechzehn ist, bis heute."],
    ["Solange es kein Glatteis gibt, laufe ich draußen.","Die ganze Zeit, in der es kein Glatteis gibt."],
    ["Während ich laufe, höre ich manchmal Hörbücher.","Laufen und hören gleichzeitig."],
    ["Sobald ich im Ziel bin, esse ich ein riesiges Stück Schokoladenkuchen!","Direkt nach dem Ziel, ohne Pause."]
  ]
},
{
  id:"g-b1-genitiv",
  n:9,
  level:"B1",
  kind:"grammar",
  title:"Wegen des Wetters: Genitiv, wegen, trotz, während",
  en:"The genitive and wegen, trotz, während",
  topic:"Grammar · Cases",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute lernen wir den Genitiv, den vierten Fall im Deutschen. Und die Präpositionen wegen, trotz und während.",
    "Den Genitiv hören Sie besonders in Durchsagen, Nachrichten und in der Schriftsprache. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["des Mannes, der Frau","Genitiv: des und s am Nomen, oder der bei feminin.","Das ist das Auto des Mannes."],
    ["meines Vaters","Genitiv mit Possessivartikel.","Das Haus meines Vaters ist alt."],
    ["wegen","Präposition mit Genitiv: der Grund.","Wegen des Wetters fällt das Spiel aus."],
    ["trotz","Präposition mit Genitiv: ein unerwarteter Gegensatz.","Trotz des Regens gehen wir spazieren."],
    ["während","Präposition mit Genitiv: in der Zeit von.","Während der Fahrt ist Rauchen verboten."],
    ["die Verspätung","Wenn ein Zug später kommt.","Wir bitten um Entschuldigung für die Verspätung."],
    ["die Durchsage","Eine Ansage am Bahnhof.","Die Durchsage war schwer zu verstehen."]
  ],
  scene:"Jetzt hören Sie Durchsagen am Bahnhof und ein Gespräch zwischen zwei Reisenden, Ben und Frau Schulz. Ihr Zug hat Verspätung. Achten Sie auf den Genitiv und auf wegen, trotz und während.",
  speakers:{"A":"Durchsage","B":"Ben","C":"Frau Schulz"},
  dialogue:[
    ["A","Information zu ICE 578 nach Hamburg: Wegen eines Defekts am Zug verzögert sich die Abfahrt um circa dreißig Minuten.","Information on ICE 578 to Hamburg: Due to a fault on the train, departure is delayed by approximately thirty minutes."],
    ["B","Schon wieder! Wegen des Streiks letzte Woche war ich schon zwei Stunden zu spät.","Again! Because of last week's strike I was already two hours late."],
    ["C","Ja, ärgerlich. Ich fahre zur Hochzeit meiner Nichte. Trotz der Verspätung schaffe ich es hoffentlich noch.","Yes, annoying. I'm going to my niece's wedding. Despite the delay, I'll hopefully still make it."],
    ["B","Wann fängt die Hochzeit an?","When does the wedding start?"],
    ["C","Um vier. Die Feier findet im Garten des Hotels statt. Trotz des Wetters!","At four. The party is in the hotel garden. Despite the weather!"],
    ["B","Na ja, laut Wetterbericht soll es während des Nachmittags trocken bleiben.","Well, according to the weather report it should stay dry during the afternoon."],
    ["A","Achtung, eine weitere Information: Während der Bauarbeiten hält der Zug nicht in Hannover.","Attention, further information: During the construction work the train will not stop in Hanover."],
    ["B","Oh nein. Ich muss in Hannover aussteigen! Das ist die Stadt meiner Eltern.","Oh no. I have to get off in Hanover! That's my parents' city."],
    ["C","Dann müssen Sie wohl einen Regionalzug nehmen. Wegen der Baustelle fahren die bestimmt.","Then you'll have to take a regional train. Because of the construction they'll surely be running."]
  ],
  points:[
    {"title":"Wofür braucht man den Genitiv?","say":["Der Genitiv zeigt vor allem, wem etwas gehört, oder zu wem etwas gehört. Die Frage ist: Wessen? Wessen Haus ist das? Das ist das Haus meines Vaters.","Der Genitiv steht normalerweise nach dem Nomen, zu dem er gehört: die Hochzeit meiner Nichte, der Garten des Hotels."],"ex":[["das Haus meines Vaters","my father's house"],["die Hochzeit meiner Nichte","my niece's wedding"]]},
    {"title":"Die Formen","say":["Maskulin und neutral: des, eines, meines, und das Nomen bekommt ein s am Ende. Des Mannes. Des Hotels. Meines Vaters. Bei kurzen Wörtern oft e s: des Mannes, des Tages.","Feminin: der, einer, meiner. Das Nomen bleibt gleich. Der Frau. Meiner Nichte.","Plural: der. Der Kinder. Der Eltern.","Achtung: Feminin und Plural haben im Genitiv den Artikel der, wie der Nominativ maskulin. Das Signal ist hier also nicht eindeutig. Achten Sie auf das Nomen."],"ex":[["der Garten des Hotels","the hotel's garden"],["das Auto meines Vaters","my father's car"],["die Stadt meiner Eltern","my parents' town"]]},
    {"title":"Namen: Annas Fahrrad","say":["Bei Namen ist der Genitiv ganz einfach. Man hängt ein s an den Namen und stellt ihn vor das Nomen, ohne Apostroph. Annas Fahrrad. Peters Wohnung. Deutschlands Hauptstadt.","Das ist auch in der gesprochenen Sprache sehr normal."],"ex":[["Annas Fahrrad","Anna's bike"],["Peters Wohnung","Peter's flat"]]},
    {"title":"Wegen: der Grund","say":["Wegen plus Genitiv nennt einen Grund, wie weil, aber mit einem Nomen statt einem Satz.","Wegen des Streiks war ich zu spät. Das bedeutet: Weil gestreikt wurde, war ich zu spät. Wegen eines Defekts verzögert sich die Abfahrt.","In der gesprochenen Sprache hört man oft wegen plus Dativ: wegen dem Streik. Das ist im Alltag akzeptiert, aber in der Prüfung und beim Schreiben nimmt man den Genitiv."],"ex":[["Wegen des Streiks war ich zu spät.","Because of the strike I was late."],["Wegen eines Defekts verzögert sich die Abfahrt.","Due to a fault, departure is delayed."]]},
    {"title":"Trotz und während","say":["Trotz plus Genitiv ist wie obwohl, ein unerwarteter Gegensatz: Trotz der Verspätung schaffe ich es. Trotz des Wetters feiern wir draußen.","Während plus Genitiv bedeutet: in der Zeit von. Während des Films darf man nicht sprechen. Während der Bauarbeiten hält der Zug nicht.","Weitere Präpositionen mit Genitiv, vor allem in der Schriftsprache: innerhalb, außerhalb, statt, laut."],"ex":[["Trotz der Verspätung schaffe ich es.","Despite the delay I'll make it."],["Während des Films darf man nicht sprechen.","You mustn't talk during the film."]]},
    {"title":"Genitiv oder von?","say":["Im Gespräch benutzt man statt des Genitivs oft von plus Dativ. Das Auto von meinem Vater. Das bedeutet genau das Gleiche wie: das Auto meines Vaters.","Der Genitiv klingt formeller und schriftlicher. Von klingt alltäglicher. Beides ist richtig.","Sie müssen den Genitiv also vor allem verstehen, wenn Sie Nachrichten, Durchsagen und Texte hören."],"ex":[["das Auto von meinem Vater","my father's car (spoken)"],["das Auto meines Vaters","my father's car (written)"]]}
  ],
  outro:[
    "Sehr gut! Der Genitiv zeigt, wem etwas gehört. Maskulin und neutral: des und s am Nomen. Feminin und Plural: der. Bei Namen einfach s: Annas. Wegen, trotz und während haben den Genitiv. Und im Gespräch sagt man oft von plus Dativ.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Das ist das Auto ___ Vaters.","o":["meinem","meines","meiner"],"a":1,"why":"Vater ist maskulin. Im Genitiv: meines Vaters.","en":{"q":"Complete: Das ist das Auto ___ Vaters.","why":"Masculine genitive: meines Vaters."}},
    {"q":"Es regnet, aber wir gehen raus. Ergänzen Sie: ___ des Regens gehen wir raus.","o":["Wegen","Trotz","Während"],"a":1,"why":"Das ist ein Kontrast. Darum: trotz.","en":{"q":"Complete: ___ des Regens gehen wir raus. (contrast)","why":"Contrast: trotz."}},
    {"q":"Warum hat der ICE Verspätung?","o":["Es gibt einen Streik.","Der Zug hat einen Defekt.","Das Wetter ist schlecht."],"a":1,"why":"Wegen eines Defekts am Zug.","en":{"q":"Why is the ICE delayed?","o":["A strike","A fault on the train","Bad weather"]}},
    {"q":"Warum macht Ben sich Sorgen?","o":["Der Zug hält nicht in Hannover.","Er verpasst die Hochzeit.","Er hat sein Ticket verloren."],"a":0,"why":"Während der Bauarbeiten hält der Zug nicht in Hannover.","en":{"q":"Why is Ben worried?","o":["The train won't stop in Hanover","He'll miss the wedding","He lost his ticket"]}},
    {"q":"Wie heißt der Genitiv von „die Frau“?","o":["der Frau","des Frau","die Frauen"],"a":0,"why":"Feminin im Genitiv: der Frau. Das Nomen hat keine Endung.","en":{"q":"Genitive of 'die Frau':","why":"Feminine genitive: der, with no ending."}},
    {"say":"Das Spiel fällt aus. Der Grund ist das Wetter. Bilden Sie einen Satz und beginnen Sie mit Wegen.","de":"Wegen des Wetters fällt das Spiel aus.","en":{"q":"Say in German: Because of the weather, the game is cancelled."}}
  ],
  notes:[
    ["Wegen eines Defekts am Zug verzögert sich die Abfahrt","Typisch für Durchsagen: wegen plus Genitiv."],
    ["Ich fahre zur Hochzeit meiner Nichte.","Genitiv feminin: meiner Nichte."],
    ["Trotz der Verspätung schaffe ich es hoffentlich noch.","Trotz plus Genitiv, feminin: der Verspätung."],
    ["Die Feier findet im Garten des Hotels statt.","Genitiv neutral: des Hotels, mit s."],
    ["Während der Bauarbeiten hält der Zug nicht in Hannover.","Während plus Genitiv Plural: der Bauarbeiten."]
  ]
},
{
  id:"g-b1-zweiteilig",
  n:10,
  level:"B1",
  kind:"grammar",
  title:"Entweder … oder, sowohl … als auch",
  en:"Two-part connectors",
  topic:"Grammar · Connectors",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute lernen wir zweiteilige Konnektoren: entweder oder, weder noch, sowohl als auch, nicht nur sondern auch, zwar aber, und je desto.",
    "Mit diesen Paaren klingt Ihr Deutsch viel eleganter und klarer. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["entweder … oder","Eine von zwei Möglichkeiten.","Entweder wir fahren ans Meer oder in die Berge."],
    ["weder … noch","Keine von zwei Möglichkeiten.","Ich habe weder Zeit noch Geld."],
    ["sowohl … als auch","Beides.","Sie spricht sowohl Deutsch als auch Spanisch."],
    ["nicht nur … sondern auch","Beides, und der zweite Teil ist besonders wichtig.","Er ist nicht nur nett, sondern auch witzig."],
    ["zwar … aber","Zuerst ein Zugeständnis, dann ein Gegenargument.","Das Hotel ist zwar teuer, aber sehr schön."],
    ["je … desto","Zwei Dinge verändern sich zusammen.","Je mehr ich übe, desto besser spreche ich."]
  ],
  scene:"Jetzt hören Sie Sophie und Mehmet. Das Paar plant den Sommerurlaub. Achten Sie auf die zweiteiligen Konnektoren.",
  speakers:{"A":"Sophie","B":"Mehmet"},
  dialogue:[
    ["A","Also, wohin fahren wir im Sommer? Entweder wir fahren ans Meer oder in die Berge.","So, where are we going in summer? Either we go to the sea or to the mountains."],
    ["B","Warum nicht beides? An der Adria gibt es sowohl Strände als auch Berge.","Why not both? On the Adriatic there are both beaches and mountains."],
    ["A","Stimmt. Kroatien ist zwar nicht mehr so billig, aber es ist wunderschön.","True. Croatia isn't that cheap any more, but it's beautiful."],
    ["B","Ich möchte dieses Mal weder fliegen noch zwölf Stunden Auto fahren.","This time I want neither to fly nor to drive for twelve hours."],
    ["A","Dann nehmen wir den Nachtzug. Der ist nicht nur bequem, sondern auch gut für die Umwelt.","Then let's take the night train. It's not only comfortable but also good for the environment."],
    ["B","Gute Idee. Und je früher wir buchen, desto billiger ist es.","Good idea. And the earlier we book, the cheaper it is."],
    ["A","Dann buchen wir heute Abend. Hotel oder Ferienwohnung?","Then let's book tonight. Hotel or holiday flat?"],
    ["B","Eine Ferienwohnung hat zwar keinen Service, aber wir können selbst kochen.","A holiday flat doesn't have any service, admittedly, but we can cook for ourselves."],
    ["A","Und je länger wir bleiben, desto entspannter werden wir!","And the longer we stay, the more relaxed we'll be!"]
  ],
  points:[
    {"title":"Was sind zweiteilige Konnektoren?","say":["Diese Konnektoren haben zwei Teile. Der erste Teil kündigt an, was kommt. Der zweite Teil bringt die Ergänzung.","Wenn Sie den ersten Teil hören, wissen Sie schon, welche Art von Information folgt: eine Alternative, eine Liste, ein Gegensatz.","Das hilft beim Hören sehr. Sie können den zweiten Teil schon erwarten."],"ex":[["Entweder du kommst mit, oder du bleibst hier.","Either you come along, or you stay here."]]},
    {"title":"Entweder oder, weder noch","say":["Entweder oder bietet zwei Möglichkeiten, aber nur eine ist möglich. Entweder wir fahren ans Meer oder in die Berge.","Weder noch ist das Negativ: keine der beiden Möglichkeiten. Ich trinke weder Kaffee noch Tee. Das heißt: keinen Kaffee und keinen Tee.","Achtung: Weder noch ist schon negativ. Man braucht kein nicht dazu."],"ex":[["Entweder wir fahren ans Meer oder in die Berge.","Either we go to the sea or to the mountains."],["Ich trinke weder Kaffee noch Tee.","I drink neither coffee nor tea."]]},
    {"title":"Sowohl als auch, nicht nur sondern auch","say":["Sowohl als auch bedeutet: beides. Sie spielt sowohl Klavier als auch Gitarre. Das ist wie und, aber stärker und eleganter.","Nicht nur sondern auch bedeutet auch beides, aber der zweite Teil ist eine Überraschung oder noch wichtiger. Der Zug ist nicht nur bequem, sondern auch gut für die Umwelt."],"ex":[["Sie spielt sowohl Klavier als auch Gitarre.","She plays both piano and guitar."],["Der Zug ist nicht nur bequem, sondern auch umweltfreundlich.","The train is not only comfortable but also eco-friendly."]]},
    {"title":"Zwar aber: ein Gegensatz","say":["Mit zwar aber gibt man zuerst etwas zu, und dann kommt ein Gegenargument. Die Wohnung ist zwar klein, aber gemütlich.","Das bedeutet: Ja, das Erste stimmt. Aber das Zweite ist wichtiger. Der zweite Teil ist meistens die eigentliche Meinung.","Zwar steht im Satz nach dem Verb, wie ein Adverb. Aber steht am Anfang des zweiten Teils."],"ex":[["Die Wohnung ist zwar klein, aber gemütlich.","The flat may be small, but it's cosy."],["Ich habe zwar wenig Zeit, aber ich helfe dir.","I don't have much time, but I'll help you."]]},
    {"title":"Je desto: zwei Dinge wachsen zusammen","say":["Je desto verbindet zwei Komparative. Wenn das Eine mehr wird, wird auch das Andere mehr oder weniger. Je früher wir buchen, desto billiger ist es.","Die Wortstellung ist besonders. Je plus Komparativ leitet einen Nebensatz ein, das Verb steht am Ende: Je früher wir buchen. Desto plus Komparativ ist der Hauptsatz, und das Verb kommt direkt danach: desto billiger ist es.","Statt desto hört man auch umso: Je mehr ich lerne, umso besser verstehe ich."],"ex":[["Je früher wir buchen, desto billiger ist es.","The earlier we book, the cheaper it is."],["Je älter er wird, desto ruhiger wird er.","The older he gets, the calmer he gets."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Ich trinke weder Kaffee noch nicht Tee. Weder noch ist schon negativ.","Ein zweiter Fehler bei je desto: Je mehr ich lerne, desto ich verstehe besser. Nach desto plus Komparativ kommt direkt das Verb: desto besser verstehe ich."],"ex":[["Je mehr ich lerne, desto besser verstehe ich.","The more I learn, the better I understand."]]}
  ],
  outro:[
    "Sehr gut! Entweder oder: eine von zwei. Weder noch: keine. Sowohl als auch und nicht nur sondern auch: beides. Zwar aber: ein Zugeständnis und ein Gegenargument. Und je desto: zwei Dinge verändern sich zusammen.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Nicht A und auch nicht B. Was passt?","o":["entweder … oder","weder … noch","sowohl … als auch"],"a":1,"why":"Weder und noch heißt: Beides nicht.","en":{"q":"'neither … nor':","why":"weder … noch."}},
    {"q":"Ergänzen Sie: Je mehr ich übe, ___ besser spreche ich.","o":["als","desto","so"],"a":1,"why":"Je und desto gehören zusammen.","en":{"q":"Complete: Je mehr ich übe, ___ besser spreche ich.","why":"je … desto."}},
    {"q":"Wie reisen Sophie und Mehmet?","o":["Mit dem Flugzeug","Mit dem Auto","Mit dem Nachtzug"],"a":2,"why":"Dann nehmen wir den Nachtzug.","en":{"q":"How will Sophie and Mehmet travel?","o":["By plane","By car","By night train"]}},
    {"q":"Warum möchte Mehmet lieber eine Ferienwohnung?","o":["Es gibt dort Service.","Sie können selbst kochen.","Sie liegt am Strand."],"a":1,"why":"Aber wir können selbst kochen.","en":{"q":"Why does Mehmet prefer a holiday flat?","o":["It has service","They can cook themselves","It's by the beach"]}},
    {"q":"„Ich trinke weder Kaffee noch Tee“ bedeutet:","o":["Ich trinke Kaffee und Tee.","Ich trinke keinen Kaffee und keinen Tee.","Ich trinke Kaffee oder Tee."],"a":1,"why":"Weder und noch heißt: Beides nicht.","en":{"q":"'Ich trinke weder Kaffee noch Tee' means…","o":["I drink coffee and tea.","I drink neither coffee nor tea.","I drink coffee or tea."],"why":"weder … noch = neither … nor."}},
    {"say":"Ich übe viel. Ich spreche besser. Bilden Sie einen Satz mit je mehr und desto besser.","de":"Je mehr ich übe, desto besser spreche ich.","en":{"q":"Say in German: The more I practise, the better I speak."}}
  ],
  notes:[
    ["Entweder wir fahren ans Meer oder in die Berge.","Zwei Möglichkeiten, nur eine geht."],
    ["An der Adria gibt es sowohl Strände als auch Berge.","Beides gibt es."],
    ["Kroatien ist zwar nicht mehr so billig, aber es ist wunderschön.","Zuerst ein Zugeständnis, dann das wichtigere Argument."],
    ["Ich möchte dieses Mal weder fliegen noch zwölf Stunden Auto fahren.","Keine der beiden Möglichkeiten."],
    ["Und je früher wir buchen, desto billiger ist es.","Je mit dem Verb am Ende, desto mit dem Verb direkt danach."]
  ]
},
{
  id:"g-b1-partizip-adj",
  n:11,
  level:"B1",
  kind:"grammar",
  title:"Das kochende Wasser, der gekochte Reis: Partizipien als Adjektive",
  en:"Participles as adjectives",
  topic:"Grammar · Adjectives",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute lernen wir Partizipien als Adjektive. Zum Beispiel: das kochende Wasser, der gekochte Reis.",
    "Diese Formen hört man oft in Rezepten, Anleitungen, Nachrichten und Beschreibungen. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["kochend","Partizip eins: gerade jetzt, aktiv.","das kochende Wasser"],
    ["gekocht","Partizip zwei: fertig, passiv.","der gekochte Reis"],
    ["schlafend","Partizip eins: Das Kind schläft gerade.","das schlafende Baby"],
    ["geschnitten","Partizip zwei: Jemand hat es geschnitten.","die geschnittenen Zwiebeln"],
    ["frisch gepresst","Partizip zwei mit einem Adverb davor.","frisch gepresster Orangensaft"],
    ["passend","Ein Partizip eins, das ein normales Adjektiv geworden ist: richtig für die Situation.","die passende Antwort"],
    ["verboten","Ein Partizip zwei: nicht erlaubt.","Das ist verboten."]
  ],
  scene:"Jetzt hören Sie eine Kochsendung. Der Koch Marco erklärt, wie man ein Risotto macht. Achten Sie auf die Partizipien vor den Nomen.",
  speakers:{"A":"Marco","B":"Assistentin"},
  dialogue:[
    ["A","Herzlich willkommen! Heute kochen wir ein schnelles Risotto. Wir brauchen gehackte Zwiebeln, geriebenen Parmesan und eine heiße Gemüsebrühe.","Welcome! Today we're cooking a quick risotto. We need chopped onions, grated Parmesan and hot vegetable stock."],
    ["B","Die Zwiebeln sind schon geschnitten.","The onions are already cut."],
    ["A","Perfekt. Wir geben die geschnittenen Zwiebeln in das heiße Öl. Hören Sie das zischende Geräusch? Genau so soll es sein.","Perfect. We put the cut onions into the hot oil. Can you hear the sizzling sound? That's exactly how it should be."],
    ["A","Jetzt kommt der Reis dazu. Dann gießen wir nach und nach die kochende Brühe dazu.","Now the rice goes in. Then we gradually pour in the boiling stock."],
    ["B","Wie lange muss man rühren?","How long do you have to stir?"],
    ["A","Ungefähr zwanzig Minuten. Der ständig gerührte Reis wird schön cremig.","About twenty minutes. Constantly stirred rice gets nice and creamy."],
    ["A","Zum Schluss: geriebener Parmesan und ein Stück Butter. Und dazu ein gut gekühlter Weißwein!","Finally: grated Parmesan and a knob of butter. And with it a well-chilled white wine!"],
    ["B","Und was machen wir mit dem übrig gebliebenen Risotto?","And what do we do with the leftover risotto?"],
    ["A","Am nächsten Tag kann man daraus frittierte Reisbällchen machen. Die schmecken der ganzen Familie!","The next day you can make fried rice balls out of it. The whole family will love them!"]
  ],
  points:[
    {"title":"Verben als Adjektive","say":["Im Deutschen kann man aus einem Verb ein Adjektiv machen. Dafür gibt es zwei Partizipien: das Partizip eins und das Partizip zwei.","Sie stehen vor dem Nomen und bekommen die normalen Adjektivendungen: das kochende Wasser, der gekochte Reis.","So kann man viel Information in wenige Wörter packen. Statt: das Wasser, das gerade kocht. Sagt man: das kochende Wasser."],"ex":[["das Wasser, das kocht","the water that is boiling"],["das kochende Wasser","the boiling water"]]},
    {"title":"Das Partizip eins: Infinitiv plus d","say":["Das Partizip eins bildet man ganz einfach: Infinitiv plus d. Kochen, kochend. Schlafen, schlafend. Lachen, lachend.","Es beschreibt eine Handlung, die gerade jetzt passiert, aktiv und gleichzeitig. Ein schlafendes Kind: Das Kind schläft gerade. Das zischende Geräusch: Etwas zischt gerade.","Vor einem Nomen bekommt es eine Endung: das kochende Wasser, ein schlafendes Kind, mit kochender Brühe."],"ex":[["das kochende Wasser","the boiling water"],["ein schlafendes Kind","a sleeping child"],["das zischende Geräusch","the sizzling sound"]]},
    {"title":"Das Partizip zwei: fertig oder passiv","say":["Das Partizip zwei kennen Sie aus dem Perfekt: gekocht, geschnitten, gekühlt.","Als Adjektiv beschreibt es etwas, das schon passiert ist, oft mit einer passiven Bedeutung. Der gekochte Reis: Der Reis wurde gekocht, die Handlung ist fertig. Die geschnittenen Zwiebeln: Jemand hat die Zwiebeln geschnitten.","Auch hier gibt es die normalen Endungen: der gekochte Reis, ein gut gekühlter Wein, mit geriebenem Käse."],"ex":[["der gekochte Reis","the cooked rice"],["die geschnittenen Zwiebeln","the chopped onions"],["ein gut gekühlter Wein","a well-chilled wine"]]},
    {"title":"Aktiv jetzt oder fertig vorher?","say":["Der Unterschied ist sehr wichtig. Die kochende Brühe: Sie kocht gerade, sie ist heiß und blubbert. Die gekochte Brühe: Sie wurde gekocht, vielleicht ist sie jetzt schon kalt.","Ein liebender Vater: Er liebt, er ist aktiv. Ein geliebter Vater: Er wird geliebt, die Kinder lieben ihn.","Fragen Sie sich also: Macht das Nomen die Handlung selbst, jetzt? Dann Partizip eins. Wurde mit dem Nomen etwas gemacht? Dann Partizip zwei."],"ex":[["die kochende Brühe, die gekochte Brühe","the boiling broth, the cooked broth"],["ein liebender Vater, ein geliebter Vater","a loving father, a beloved father"]]},
    {"title":"Mit Erweiterungen","say":["Partizipien können vor sich noch mehr Information haben. Der ständig gerührte Reis. Ein frisch gepresster Saft. Der übrig gebliebene Risotto.","In Zeitungen werden diese Gruppen manchmal sehr lang: der seit Jahren in Berlin lebende Künstler. Das lernen Sie später genauer. Heute reicht es, die einfachen Formen zu erkennen."],"ex":[["ein frisch gepresster Saft","a freshly squeezed juice"],["der übrig gebliebene Risotto","the leftover risotto"]]},
    {"title":"Feste Ausdrücke","say":["Viele Partizipien sind schon normale Adjektive geworden. Sie hören sie jeden Tag: passend, spannend, dringend, verboten, geschlossen, verheiratet.","Das ist eine passende Antwort. Der Film war spannend. Rauchen verboten."],"ex":[["Der Film war spannend.","The film was exciting."],["Rauchen verboten.","No smoking."]]}
  ],
  outro:[
    "Sehr gut! Partizip eins, Infinitiv plus d: aktiv und gerade jetzt, das kochende Wasser. Partizip zwei: fertig oder passiv, der gekochte Reis. Beide bekommen normale Adjektivendungen.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Das Wasser kocht gerade. Was ist richtig?","o":["das gekochte Wasser","das kochende Wasser","das kochen Wasser"],"a":1,"why":"Es passiert gerade. Darum: Partizip eins.","en":{"q":"'the boiling water':","why":"Happening now: Partizip I."}},
    {"q":"Der Reis ist fertig. Was ist richtig?","o":["der kochende Reis","der gekochte Reis","der gekocht Reis"],"a":1,"why":"Es ist schon fertig. Darum: Partizip zwei mit Endung.","en":{"q":"'the cooked rice':","why":"Already done: Partizip II + ending."}},
    {"q":"Was kocht Marco?","o":["Nudeln","Risotto","Suppe"],"a":1,"why":"Heute kochen wir ein schnelles Risotto.","en":{"q":"What dish is Marco cooking?","o":["Pasta","Risotto","Soup"]}},
    {"q":"Was kann man aus dem Rest Risotto machen?","o":["Suppe","Frittierte Reisbällchen","Salat"],"a":1,"why":"Frittierte Reisbällchen.","en":{"q":"What can you make with leftover risotto?","o":["Soup","Fried rice balls","Salad"]}},
    {"q":"„Ein geliebter Vater“ bedeutet:","o":["Der Vater liebt andere.","Andere lieben den Vater."],"a":1,"why":"Partizip zwei ist hier passiv: Der Vater wird geliebt.","en":{"q":"'ein geliebter Vater' means…","o":["a loving father","a beloved father"],"why":"Partizip II: loved by others."}},
    {"say":"Das Kind schläft gerade. Sagen Sie es kürzer, mit Partizip eins: das … Kind","de":"das schlafende Kind","accept":["ein schlafendes Kind"],"en":{"q":"Say in German: the sleeping child"}}
  ],
  notes:[
    ["Wir brauchen gehackte Zwiebeln, geriebenen Parmesan und eine heiße Gemüsebrühe.","Partizip zwei: Jemand hat die Zwiebeln gehackt und den Käse gerieben."],
    ["Hören Sie das zischende Geräusch?","Partizip eins: Es zischt gerade jetzt."],
    ["Dann gießen wir nach und nach die kochende Brühe dazu.","Partizip eins: Die Brühe kocht gerade."],
    ["Der ständig gerührte Reis wird schön cremig.","Partizip zwei mit Erweiterung: Der Reis wird ständig gerührt."],
    ["Und was machen wir mit dem übrig gebliebenen Risotto?","Partizip zwei mit Dativ-Endung."]
  ]
},
{
  id:"g-b1-lassen",
  n:12,
  level:"B1",
  kind:"grammar",
  title:"Ich lasse mein Auto reparieren: das Verb lassen",
  en:"The verb lassen",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute lernen wir das Verb lassen. Es ist ein kleines Wort mit vielen Bedeutungen.",
    "Sie lernen: etwas machen lassen, jemanden etwas machen lassen, etwas liegen lassen, und lass uns. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["etwas machen lassen","Eine andere Person macht es für mich.","Ich lasse mir die Haare schneiden."],
    ["jemanden etwas machen lassen","Erlauben, dass eine Person etwas macht.","Meine Eltern lassen mich nicht ausgehen."],
    ["etwas liegen lassen","Etwas vergessen, an einem Ort lassen.","Ich habe meinen Schirm im Bus liegen lassen."],
    ["Lass das!","Hör auf damit!","Lass das, bitte!"],
    ["Lass uns …","Ein Vorschlag: Wir machen das zusammen.","Lass uns ins Kino gehen!"],
    ["Das lässt sich machen.","Das ist möglich.","Kein Problem, das lässt sich machen."]
  ],
  scene:"Jetzt hören Sie Jakob und seine Freundin Lina. Sie treffen sich in der Stadt. Achten Sie auf die verschiedenen Bedeutungen von lassen.",
  speakers:{"A":"Lina","B":"Jakob"},
  dialogue:[
    ["A","Jakob! Du siehst anders aus. Hast du dir die Haare schneiden lassen?","Jakob! You look different. Did you get your hair cut?"],
    ["B","Ja, gestern. Und heute lasse ich mein Fahrrad reparieren. Der Reifen ist kaputt.","Yes, yesterday. And today I'm having my bike repaired. The tyre is broken."],
    ["A","Warum reparierst du es nicht selbst?","Why don't you repair it yourself?"],
    ["B","Ich habe keine Ahnung von Fahrrädern. Ich lasse das lieber einen Profi machen.","I have no idea about bikes. I'd rather let a professional do it."],
    ["A","Verstehe. Oh nein, mein Handy! Ich glaube, ich habe es im Café liegen lassen.","I see. Oh no, my phone! I think I left it in the café."],
    ["B","Ruhig! Lass uns zurückgehen. Das Café ist gleich um die Ecke.","Calm down! Let's go back. The café is just around the corner."],
    ["A","Gute Idee. Weißt du, meine Mutter lässt mich nie in Ruhe, wenn ich nicht ans Telefon gehe.","Good idea. You know, my mother never leaves me alone if I don't answer the phone."],
    ["B","Meine Eltern lassen mich wenigstens in Ruhe. Aber meine kleine Schwester lässt mich nie schlafen!","My parents at least leave me alone. But my little sister never lets me sleep!"],
    ["A","Da ist es! Die Kellnerin hat es aufgehoben.","There it is! The waitress kept it."],
    ["B","Siehst du. Und jetzt lass uns einen Kaffee trinken.","See? And now let's have a coffee."]
  ],
  points:[
    {"title":"Lassen: die Formen","say":["Lassen ist ein unregelmäßiges Verb. Ich lasse, du lässt, er lässt, wir lassen. Bei du und er gibt es einen Umlaut: lässt.","Das Präteritum ist ließ, das Partizip gelassen.","Lassen funktioniert oft wie ein Modalverb: Es steht auf Position zwei, und ein Infinitiv steht ohne zu am Ende."],"ex":[["ich lasse, du lässt, er lässt","I let, you let, he lets"]]},
    {"title":"Etwas machen lassen","say":["Die wichtigste Bedeutung: Man macht etwas nicht selbst, sondern eine andere Person, oft ein Profi, macht es für einen.","Ich lasse mein Auto reparieren. Ich repariere es nicht selbst. Eine Werkstatt repariert es.","Sie lässt sich die Haare schneiden. Wir lassen die Pizza liefern.","Mit sich, im Dativ, wenn es um den eigenen Körper geht: Ich lasse mir die Haare schneiden."],"ex":[["Ich lasse mein Auto reparieren.","I'm having my car repaired."],["Sie lässt sich die Haare schneiden.","She's having her hair cut."],["Wir lassen die Pizza liefern.","We're having the pizza delivered."]]},
    {"title":"Jemanden etwas machen lassen: erlauben","say":["Lassen kann auch bedeuten: erlauben, nicht verbieten. Lass mich bitte schlafen! Das bedeutet: Erlaube mir zu schlafen, störe mich nicht.","Meine Eltern lassen mich allein reisen. Sie erlauben es mir.","Und lass mich in Ruhe bedeutet: Stör mich nicht."],"ex":[["Lass mich bitte schlafen!","Let me sleep, please!"],["Meine Eltern lassen mich allein reisen.","My parents let me travel alone."],["Lass mich in Ruhe!","Leave me alone!"]]},
    {"title":"Etwas irgendwo lassen","say":["Ohne zweites Verb bedeutet lassen: etwas nicht mitnehmen, an einem Ort lassen. Ich lasse den Hund im Garten. Lass die Tasche hier.","Mit liegen, stehen oder hängen: Ich habe mein Handy im Café liegen lassen. Das bedeutet: Ich habe es vergessen."],"ex":[["Ich lasse den Hund im Garten.","I'm leaving the dog in the garden."],["Ich habe mein Handy im Café liegen lassen.","I left my phone in the café."]]},
    {"title":"Lass uns: ein Vorschlag","say":["Lass uns, oder lasst uns, ist ein freundlicher Vorschlag für eine gemeinsame Handlung. Lass uns einen Kaffee trinken! Das ist wie: Komm, wir trinken einen Kaffee.","Im Gespräch hört man das sehr oft. Lass uns gehen. Lass uns morgen telefonieren."],"ex":[["Lass uns einen Kaffee trinken!","Let's have a coffee!"],["Lass uns gehen.","Let's go."]]},
    {"title":"Das Perfekt mit lassen","say":["Im Perfekt mit einem zweiten Verb benutzt man nicht gelassen, sondern den Infinitiv lassen. Wie bei den Modalverben. Ich habe mir die Haare schneiden lassen. Ich habe das Handy liegen lassen.","Ohne zweites Verb nimmt man gelassen: Ich habe den Schlüssel zu Hause gelassen."],"ex":[["Ich habe mir die Haare schneiden lassen.","I've had my hair cut."],["Ich habe den Schlüssel zu Hause gelassen.","I left the key at home."]]}
  ],
  outro:[
    "Sehr gut! Lassen hat viele Bedeutungen. Etwas machen lassen: Eine andere Person macht es. Jemanden etwas machen lassen: erlauben. Etwas liegen lassen: vergessen. Und lass uns: ein Vorschlag. Im Perfekt mit zweitem Verb: lassen statt gelassen.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ihr Auto ist in der Werkstatt. Was sagen Sie?","o":["Ich repariere mein Auto.","Ich lasse mein Auto reparieren.","Ich lasse mein Auto zu reparieren."],"a":1,"why":"Nach lassen steht der Infinitiv ohne zu.","en":{"q":"'I'm having my car repaired':","why":"lassen + infinitive, no zu."}},
    {"q":"Ergänzen Sie im Perfekt: Ich habe mir die Haare schneiden ___.","o":["gelassen","lassen","lässt"],"a":1,"why":"Es gibt schon ein anderes Verb: schneiden. Darum steht der Infinitiv lassen.","en":{"q":"Perfekt: Ich habe mir die Haare schneiden ___.","why":"With another verb: infinitive lassen."}},
    {"q":"Was lässt Jakob reparieren?","o":["Sein Auto","Sein Fahrrad","Sein Handy"],"a":1,"why":"Heute lasse ich mein Fahrrad reparieren.","en":{"q":"What is Jakob having repaired?","o":["His car","His bike","His phone"]}},
    {"q":"Wo hat Lina ihr Handy liegen lassen?","o":["Im Bus","Im Café","Zu Hause"],"a":1,"why":"Ich habe es im Café liegen lassen.","en":{"q":"Where did Lina leave her phone?","o":["On the bus","In the café","At home"]}},
    {"q":"„Lass uns gehen!“ bedeutet:","o":["Wir gehen jetzt zusammen!","Geh weg!","Die anderen sollen gehen!"],"a":0,"why":"Mit lass uns macht man einen Vorschlag für beide.","en":{"q":"'Lass uns gehen!' means…","o":["Let us go! (Let's go!)","Leave us!","Let them go!"],"why":"lass uns = let's."}},
    {"say":"Das Auto ist in der Werkstatt. Bilden Sie einen Satz mit lassen: ich / mein Auto / reparieren","de":"Ich lasse mein Auto reparieren.","en":{"q":"Say in German: I'm having my car repaired."}}
  ],
  notes:[
    ["Hast du dir die Haare schneiden lassen?","Ein Friseur hat es gemacht. Perfekt mit lassen am Ende."],
    ["Ich lasse das lieber einen Profi machen.","Eine andere Person macht es: ein Profi."],
    ["ich habe es im Café liegen lassen.","Liegen lassen: vergessen."],
    ["Lass uns zurückgehen.","Ein Vorschlag."],
    ["meine Mutter lässt mich nie in Ruhe","In Ruhe lassen: nicht stören."]
  ]
},
{
  id:"g-b1-n-deklination",
  n:13,
  level:"B1",
  kind:"grammar",
  title:"Den Kollegen, dem Studenten: die n-Deklination",
  en:"Weak masculine nouns (n-declension)",
  topic:"Grammar · Nouns",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute lernen wir die n-Deklination. Den Kollegen, dem Studenten, Herrn Schmidt.",
    "Das ist eine kleine Gruppe von maskulinen Nomen, die eine besondere Endung haben. Wenn Sie sie kennen, klingt Ihr Deutsch viel korrekter. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["der Kollege, den Kollegen","Nomen auf e: n im Akkusativ.","Ich frage meinen Kollegen."],
    ["der Student, dem Studenten","Fremdwort auf ent: e n im Dativ.","Der Professor hilft dem Studenten."],
    ["der Kunde, den Kunden","Nomen auf e: n im Akkusativ.","Wir rufen den Kunden an."],
    ["der Nachbar, den Nachbarn","Einzelnes Wort: n im Akkusativ.","Kennst du unseren Nachbarn?"],
    ["der Mensch, den Menschen","Einzelnes Wort: e n im Akkusativ.","Ich mag diesen Menschen."],
    ["der Herr, Herrn","Immer Herrn, außer im Nominativ.","Ich spreche mit Herrn Müller."],
    ["der Junge, der Name","Junge: n-Deklination. Name: n-Deklination plus s im Genitiv.","Wie war noch mal der Name des Jungen?"]
  ],
  scene:"Jetzt hören Sie ein Gespräch im Büro. Die Chefin, Frau Klein, gibt ihrem neuen Assistenten Paul Aufgaben für den Tag. Achten Sie auf die Nomen mit n am Ende.",
  speakers:{"A":"Frau Klein","B":"Paul"},
  dialogue:[
    ["A","Paul, können Sie bitte Herrn Schmidt anrufen? Er ist ein wichtiger Kunde.","Paul, can you please call Mr Schmidt? He's an important customer."],
    ["B","Natürlich. Was soll ich dem Kunden sagen?","Of course. What should I tell the customer?"],
    ["A","Dass das Paket morgen kommt. Und fragen Sie bitte auch den Kollegen aus der IT, ob der Drucker wieder funktioniert.","That the parcel is arriving tomorrow. And please also ask the colleague from IT whether the printer is working again."],
    ["B","Meinen Sie Herrn Becker?","Do you mean Mr Becker?"],
    ["A","Genau. Und dann gibt es noch den neuen Praktikanten. Können Sie dem Praktikanten das Büro zeigen?","Exactly. And then there's the new intern. Could you show the intern the office?"],
    ["B","Gern. Wie ist der Name des Praktikanten?","Gladly. What is the intern's name?"],
    ["A","Lukas. Er ist ein Student aus Köln. Er kennt hier noch keinen Menschen.","Lukas. He's a student from Cologne. He doesn't know anyone here yet."],
    ["B","Kein Problem, ich stelle ihn den anderen vor. Ach, und ich soll Ihnen Grüße von unserem Nachbarn ausrichten.","No problem, I'll introduce him to the others. Oh, and I'm supposed to pass on greetings from our neighbour."],
    ["A","Von Herrn Yilmaz? Wie nett! Grüßen Sie den Nachbarn zurück.","From Mr Yilmaz? How nice! Send the neighbour my greetings back."]
  ],
  points:[
    {"title":"Was ist die n-Deklination?","say":["Die meisten Nomen ändern sich im Singular fast nicht. Der Mann, den Mann, dem Mann.","Aber es gibt eine Gruppe maskuliner Nomen, die in allen Fällen außer dem Nominativ ein n oder e n bekommen. Der Kollege, den Kollegen, dem Kollegen, des Kollegen.","Das nennt man die n-Deklination. Man hört sie besonders oft bei Personen, also im Büro, im Alltag, bei Kunden und Kollegen."],"ex":[["der Kollege, den Kollegen, dem Kollegen","the colleague"]]},
    {"title":"Welche Nomen? Erste Gruppe: auf e","say":["Zur ersten Gruppe gehören maskuline Nomen auf e, die meistens Personen oder Tiere sind. Der Kollege, der Kunde, der Junge, der Neffe, der Löwe, der Affe.","Auch Nationalitäten: der Franzose, der Türke, der Russe.","Das ist die größte Gruppe. Wenn Sie ein maskulines Wort auf e für eine Person hören, ist es fast immer n-Deklination."],"ex":[["der Kollege, der Kunde, der Junge","colleague, customer, boy"],["der Franzose, der Türke","Frenchman, Turk"]]},
    {"title":"Zweite Gruppe: Fremdwörter","say":["Zur zweiten Gruppe gehören maskuline Fremdwörter mit bestimmten Endungen, meistens Berufe und Personen. Auf ent: der Student, der Präsident. Auf ant: der Praktikant, der Elefant. Auf ist: der Polizist, der Journalist. Auf at: der Soldat, der Kandidat. Auf graf: der Fotograf.","Ich helfe dem Studenten. Ich frage den Polizisten."],"ex":[["der Student, der Praktikant, der Polizist","student, intern, police officer"],["Ich helfe dem Studenten.","I'm helping the student."]]},
    {"title":"Dritte Gruppe: einige einzelne Wörter","say":["Und es gibt einige einzelne Wörter, die man einfach lernen muss: der Mensch, der Herr, der Nachbar, der Bauer, der Held.","Besonders wichtig ist Herr. Im Brief und am Telefon sagt man immer: Ich rufe Herrn Schmidt an. Sehr geehrter Herr Schmidt, aber: an Herrn Schmidt.","Und Mensch: Er kennt keinen Menschen."],"ex":[["Ich rufe Herrn Schmidt an.","I'm calling Mr Schmidt."],["Er kennt hier keinen Menschen.","He doesn't know anyone here."],["Grüßen Sie den Nachbarn.","Say hello to the neighbour."]]},
    {"title":"Die Endungen in allen Fällen","say":["Die Regel ist einfach: Nominativ ohne n, alle anderen Fälle mit n, im Singular und im Plural.","Nominativ: der Student. Akkusativ: den Studenten. Dativ: dem Studenten. Genitiv: des Studenten. Plural: die Studenten.","Achtung: Im Genitiv gibt es kein extra s. Des Kollegen, nicht des Kollegens."],"ex":[["Wie ist der Name des Praktikanten?","What's the intern's name?"],["Ich frage den Kollegen.","I'll ask the colleague."]]},
    {"title":"Ausnahmen: Name und Herz","say":["Einige Wörter wie der Name, der Gedanke und der Glaube haben im Genitiv zusätzlich ein s: des Namens, des Gedankens.","Und das Herz ist neutral, aber auch besonders: dem Herzen, des Herzens. Das hört man vor allem in Liedern und Gedichten."],"ex":[["trotz des Namens","despite the name"],["von ganzem Herzen","with all my heart"]]}
  ],
  outro:[
    "Sehr gut! Die n-Deklination betrifft maskuline Nomen für Personen und Tiere: auf e wie Kollege, Fremdwörter wie Student und Polizist, und einzelne Wörter wie Mensch, Herr und Nachbar. Sie bekommen n in allen Fällen außer dem Nominativ.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Ich helfe dem ___.","o":["Student","Studenten","Studentes"],"a":1,"why":"Student hat die n-Deklination: dem Studenten.","en":{"q":"Complete: Ich helfe dem ___.","why":"n-declension: dem Studenten."}},
    {"q":"Ergänzen Sie: Ich rufe ___ Müller an.","o":["Herr","Herrn","Herren"],"a":1,"why":"Im Akkusativ wird Herr zu Herrn.","en":{"q":"Complete: Ich rufe ___ Müller an.","why":"Herr → Herrn."}},
    {"q":"Wer ist Herr Schmidt?","o":["Ein Kollege","Ein wichtiger Kunde","Der Nachbar"],"a":1,"why":"Er ist ein wichtiger Kunde.","en":{"q":"Who is Herr Schmidt?","o":["A colleague","An important customer","The neighbour"]}},
    {"q":"Woher kommt der Praktikant?","o":["Aus Köln","Aus München","Aus Berlin"],"a":0,"why":"Ein Student aus Köln.","en":{"q":"Where is the intern from?","o":["Cologne","Munich","Berlin"]}},
    {"q":"Welches Nomen hat keine n-Deklination?","o":["der Kollege","der Lehrer","der Polizist"],"a":1,"why":"Der Lehrer ist normal: der Lehrer, den Lehrer.","en":{"q":"Which noun is NOT in the n-declension?","why":"der Lehrer, den Lehrer: normal."}},
    {"say":"Bilden Sie einen Satz: ich / fragen / mein Kollege","de":"Ich frage meinen Kollegen.","en":{"q":"Say in German: I'm asking my colleague."}}
  ],
  notes:[
    ["können Sie bitte Herrn Schmidt anrufen?","Akkusativ: Herrn."],
    ["Was soll ich dem Kunden sagen?","Dativ: dem Kunden."],
    ["Können Sie dem Praktikanten das Büro zeigen?","Fremdwort auf ant, Dativ: dem Praktikanten."],
    ["Wie ist der Name des Praktikanten?","Genitiv: des Praktikanten, ohne s."],
    ["Er kennt hier noch keinen Menschen.","Akkusativ: keinen Menschen."],
    ["Grüßen Sie den Nachbarn zurück.","Akkusativ: den Nachbarn."]
  ]
},
{
  id:"g-b1-wortbildung",
  n:14,
  level:"B1",
  kind:"grammar",
  title:"Freiheit, Zeitung, unmöglich: Wörter bilden",
  en:"Word formation: -ung, -heit, -keit, un-, -los, -bar",
  topic:"Grammar · Vocabulary",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute lernen wir, wie man im Deutschen Wörter bildet. Freiheit, Zeitung, unmöglich, kostenlos.",
    "Wenn Sie die wichtigsten Endungen und Vorsilben kennen, verstehen Sie viele neue Wörter sofort. Und Sie wissen oft auch den Artikel. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["-ung (die)","Macht aus einem Verb ein Nomen. Immer feminin.","wohnen, die Wohnung"],
    ["-heit, -keit (die)","Machen aus einem Adjektiv ein Nomen. Immer feminin.","frei, die Freiheit; möglich, die Möglichkeit"],
    ["un-","Macht ein Adjektiv negativ.","freundlich, unfreundlich"],
    ["-los","Bedeutet ohne.","arbeitslos, kostenlos"],
    ["-bar","Bedeutet: man kann es.","essbar, machbar"],
    ["-lich, -ig","Machen aus einem Nomen ein Adjektiv.","der Freund, freundlich; die Lust, lustig"],
    ["-er (der)","Für eine Person, die etwas macht. Maskulin.","lesen, der Leser"]
  ],
  scene:"Jetzt hören Sie einen Podcast mit Mia und Jonas über das Thema Glück. Achten Sie auf die Wörter mit Vorsilben und Nachsilben.",
  speakers:{"A":"Mia","B":"Jonas"},
  dialogue:[
    ["A","Willkommen zu unserer Sendung! Heute geht es um Glück. Jonas, was bedeutet Glück für dich?","Welcome to our show! Today we're talking about happiness. Jonas, what does happiness mean to you?"],
    ["B","Für mich ist Freiheit das Wichtigste. Und Gesundheit natürlich.","For me freedom is the most important thing. And health, of course."],
    ["A","Eine aktuelle Umfrage zeigt: Viele Menschen sind unzufrieden mit ihrer Arbeit. Aber Arbeitslosigkeit macht noch unglücklicher.","A recent survey shows: Many people are unhappy with their work. But unemployment makes people even unhappier."],
    ["B","Das ist verständlich. Eine sinnvolle Tätigkeit ist wichtig für das Selbstbewusstsein.","That's understandable. A meaningful activity is important for self-confidence."],
    ["A","Und was sagen die Forscher über Geld?","And what do the researchers say about money?"],
    ["B","Geld macht nur bis zu einer bestimmten Grenze glücklich. Danach sind Freundschaft und Dankbarkeit wichtiger.","Money only makes you happy up to a certain limit. After that, friendship and gratitude are more important."],
    ["A","Also: Glück ist kostenlos?","So: happiness is free?"],
    ["B","Ein bisschen. Kleine Freundlichkeiten zum Beispiel. Das ist für jeden machbar.","A little. Small kindnesses, for example. That's doable for everyone."],
    ["A","Eine schöne Erkenntnis. Vielen Dank an unsere Hörerinnen und Hörer!","A nice insight. Many thanks to our listeners!"]
  ],
  points:[
    {"title":"Das Prinzip","say":["Im Deutschen baut man viele Wörter aus kleineren Teilen. Ein Stamm, und davor oder danach eine Vorsilbe oder eine Nachsilbe.","Frei: die Freiheit. Wohnen: die Wohnung. Möglich: unmöglich. Die Kosten: kostenlos.","Wenn Sie die Teile kennen, ist das wie ein Baukasten. Sie hören ein neues Wort und verstehen es trotzdem."],"ex":[["frei, die Freiheit","free, freedom"],["möglich, unmöglich","possible, impossible"]]},
    {"title":"Nomen mit ung","say":["Aus vielen Verben macht man mit u n g ein Nomen. Wohnen, die Wohnung. Erfahren, die Erfahrung. Zeichnen, die Zeichnung. Meinen, die Meinung.","Diese Nomen bezeichnen oft die Handlung oder ihr Ergebnis.","Und das Beste: Alle Nomen auf u n g sind feminin. Immer die."],"ex":[["wohnen, die Wohnung","live, flat"],["erfahren, die Erfahrung","experience"],["meinen, die Meinung","think, opinion"]]},
    {"title":"Nomen mit heit und keit","say":["Aus Adjektiven macht man mit heit oder keit ein Nomen. Frei, die Freiheit. Gesund, die Gesundheit. Möglich, die Möglichkeit. Freundlich, die Freundlichkeit.","Keit benutzt man vor allem nach Adjektiven auf lich, ig und bar: die Möglichkeit, die Einsamkeit, die Dankbarkeit.","Auch diese Nomen sind immer feminin."],"ex":[["gesund, die Gesundheit","healthy, health"],["möglich, die Möglichkeit","possible, possibility"],["dankbar, die Dankbarkeit","grateful, gratitude"]]},
    {"title":"Weitere Endungen und der Artikel","say":["Noch mehr Endungen, die das Genus zeigen. Feminin: schaft, ion, tät. Die Freundschaft, die Nation, die Qualität.","Neutral: chen und lein, die Verkleinerungen. Das Mädchen, das Brötchen, das Fräulein. Auch das Ge plus Nomen: das Gebirge, das Gemüse.","Maskulin: er für Personen, die etwas machen. Lehren, der Lehrer. Fahren, der Fahrer. Für Frauen: in. Die Lehrerin.","So bekommen Sie den Artikel geschenkt."],"ex":[["die Freundschaft, die Nation, die Qualität","friendship, nation, quality"],["das Mädchen, das Brötchen","girl, bread roll"],["der Lehrer, die Lehrerin","teacher"]]},
    {"title":"Adjektive mit un, los, bar","say":["Un am Anfang macht ein Adjektiv negativ: zufrieden, unzufrieden. Glücklich, unglücklich. Möglich, unmöglich.","Los am Ende bedeutet: ohne. Arbeitslos: ohne Arbeit. Kostenlos: ohne Kosten. Hoffnungslos: ohne Hoffnung.","Bar am Ende bedeutet: man kann es. Machbar: man kann es machen. Essbar: man kann es essen. Trinkbar."],"ex":[["unzufrieden, unglücklich","dissatisfied, unhappy"],["arbeitslos, kostenlos","unemployed, free of charge"],["machbar, essbar","doable, edible"]]},
    {"title":"Adjektive mit lich und ig","say":["Lich und ig machen aus Nomen Adjektive. Der Freund, freundlich. Der Tag, täglich. Die Sonne, sonnig. Die Lust, lustig.","Oft bekommt der Vokal dabei einen Umlaut: Tag, täglich. Jahr, jährlich.","Wenn Sie diese Endungen hören, wissen Sie: Das ist ein Adjektiv."],"ex":[["der Freund, freundlich","friend, friendly"],["die Sonne, sonnig","sun, sunny"],["der Tag, täglich","day, daily"]]}
  ],
  outro:[
    "Sehr gut! Nomen auf ung, heit, keit, schaft, ion und tät sind feminin. Chen und lein sind neutral. Er für Personen ist maskulin. Un macht negativ, los bedeutet ohne, bar bedeutet: man kann es. Und lich und ig machen Adjektive.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Wie heißt das Nomen zu „gesund“?","o":["die Gesundung","die Gesundheit","die Gesundkeit"],"a":1,"why":"Gesund und -heit: die Gesundheit.","en":{"q":"Noun of 'gesund':","why":"gesund + heit."}},
    {"q":"Wie heißt das Nomen zu „möglich“?","o":["die Möglichheit","die Möglichkeit","die Möglichung"],"a":1,"why":"Nach -lich steht -keit: die Möglichkeit.","en":{"q":"Noun of 'möglich':","why":"-lich + keit."}},
    {"q":"Welchen Artikel haben alle Nomen auf -ung?","o":["der","die","das"],"a":1,"why":"Nomen auf -ung sind immer feminin.","en":{"q":"What gender are all nouns ending in -ung?","why":"-ung is always feminine."}},
    {"q":"Man hat genug Geld. Was ist dann wichtiger, sagt der Podcast?","o":["Arbeit","Freundschaft und Dankbarkeit","Freiheit"],"a":1,"why":"Danach sind Freundschaft und Dankbarkeit wichtiger.","en":{"q":"According to the podcast, what is more important than money above a certain limit?","o":["Work","Friendship and gratitude","Freedom"]}},
    {"q":"„Kostenlos“ bedeutet:","o":["Es ist teuer.","Man bezahlt nichts.","Es ist sehr wertvoll."],"a":1,"why":"Kosten und -los: ohne Kosten.","en":{"q":"'kostenlos' means…","o":["expensive","free of charge","priceless"],"why":"Kosten + los = without cost."}},
    {"say":"Sagen Sie das Nomen zu „frei“ mit Artikel.","de":"die Freiheit","en":{"q":"Say the noun of 'frei', with its article."}}
  ],
  notes:[
    ["Für mich ist Freiheit das Wichtigste. Und Gesundheit natürlich.","Frei plus heit, gesund plus heit. Beide feminin."],
    ["Viele Menschen sind unzufrieden mit ihrer Arbeit.","Un macht das Adjektiv negativ."],
    ["Aber Arbeitslosigkeit macht noch unglücklicher.","Arbeit plus los plus ig plus keit. Ein Wort aus vier Teilen!"],
    ["Danach sind Freundschaft und Dankbarkeit wichtiger.","Schaft und keit: beide feminin."],
    ["Das ist für jeden machbar.","Machen plus bar: Man kann es machen."]
  ]
},
{
  id:"g-b1-brauchen",
  n:15,
  level:"B1",
  kind:"grammar",
  title:"Du brauchst nicht zu kommen: brauchen, müssen und dürfen",
  en:"Don't have to vs mustn't: nicht brauchen zu",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute geht es um Pflicht, Verbot und keine Pflicht. Müssen, nicht müssen, nicht dürfen und nicht brauchen zu.",
    "Hier gibt es eine wichtige Falle, besonders für Menschen, die Englisch sprechen. Hören Sie gut zu. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["müssen","Eine Pflicht.","Ich muss morgen arbeiten."],
    ["nicht müssen","Keine Pflicht, es ist nicht nötig.","Du musst nicht kommen."],
    ["nicht brauchen zu","Auch keine Pflicht. Mit zu und dem Infinitiv am Ende.","Du brauchst nicht zu kommen."],
    ["nicht dürfen","Ein Verbot.","Hier darf man nicht parken."],
    ["nur brauchen zu","Nur das ist nötig, sonst nichts.","Du brauchst nur anzurufen."],
    ["kein … brauchen","Keine Pflicht, mit kein.","Du brauchst keine Angst zu haben."]
  ],
  scene:"Jetzt hören Sie ein Gespräch an einem ersten Arbeitstag. Lars fragt seine neue Teamleiterin, Frau Hoffmann, nach den Regeln im Büro. Achten Sie auf müssen, dürfen und brauchen.",
  speakers:{"A":"Lars","B":"Frau Hoffmann"},
  dialogue:[
    ["A","Frau Hoffmann, muss ich jeden Tag um acht im Büro sein?","Ms Hoffmann, do I have to be in the office at eight every day?"],
    ["B","Nein, das müssen Sie nicht. Wir haben Gleitzeit. Sie brauchen erst um zehn da zu sein.","No, you don't have to. We have flexitime. You don't need to be here until ten."],
    ["A","Super. Und muss ich einen Anzug tragen?","Great. And do I have to wear a suit?"],
    ["B","Nein, Sie brauchen keinen Anzug zu tragen. Nur bei Kundenterminen.","No, you don't need to wear a suit. Only for client meetings."],
    ["A","Darf ich im Büro essen?","Am I allowed to eat in the office?"],
    ["B","Am Schreibtisch ja, aber im Serverraum dürfen Sie auf keinen Fall essen oder trinken.","At your desk, yes, but in the server room you must not eat or drink under any circumstances."],
    ["A","Verstanden. Und wenn ich krank bin?","Understood. And if I'm ill?"],
    ["B","Dann brauchen Sie nur kurz anzurufen. Ab dem dritten Tag müssen Sie eine Krankmeldung schicken.","Then you only need to call briefly. From the third day you have to send a sick note."],
    ["A","Ich bin ein bisschen nervös.","I'm a bit nervous."],
    ["B","Sie brauchen keine Angst zu haben. Das Team ist sehr nett.","You don't need to be afraid. The team is very nice."]
  ],
  points:[
    {"title":"Müssen: eine Pflicht","say":["Müssen bedeutet: Es ist nötig, es ist eine Pflicht. Ich muss um acht im Büro sein. Du musst eine Krankmeldung schicken.","Das ist einfach. Aber was passiert, wenn man nicht dazu sagt?"],"ex":[["Ich muss um acht im Büro sein.","I have to be at the office at eight."]]},
    {"title":"Nicht müssen: keine Pflicht","say":["Nicht müssen bedeutet: Es ist nicht nötig. Man kann es machen, aber man muss nicht. Sie müssen nicht um acht da sein. Das heißt: Sie können später kommen, wenn Sie wollen.","Du musst nicht kommen. Das heißt: Du kannst kommen, aber es ist nicht nötig.","Achtung: Im Englischen klingt must not wie ein Verbot. Im Deutschen ist nicht müssen kein Verbot, sondern eine Freiheit."],"ex":[["Du musst nicht kommen.","You don't have to come."],["Sie müssen nicht um acht da sein.","You don't have to be there at eight."]]},
    {"title":"Nicht dürfen: ein Verbot","say":["Für ein Verbot sagt man nicht dürfen. Hier darf man nicht rauchen. Das ist verboten.","Du darfst das niemandem sagen. Das heißt: Es ist ein Geheimnis, sag es keinem Menschen.","Vergleichen Sie also: Du musst nicht gehen. Du kannst bleiben, wenn du willst. Du darfst nicht gehen. Du musst bleiben, es ist verboten zu gehen."],"ex":[["Hier darf man nicht rauchen.","You mustn't smoke here."],["Du darfst das niemandem sagen.","You mustn't tell anyone."],["Du musst nicht gehen. Du darfst nicht gehen.","You don't have to go. You mustn't go."]]},
    {"title":"Nicht brauchen zu: wie nicht müssen","say":["Statt nicht müssen kann man auch nicht brauchen zu sagen. Die Bedeutung ist gleich: Es ist nicht nötig.","Du brauchst nicht zu warten. Sie brauchen keinen Anzug zu tragen.","Achtung: Brauchen braucht hier zu, und der Infinitiv steht am Ende. Im Gespräch lassen viele Leute das zu weg: Du brauchst nicht warten. Das hört man oft, aber die korrekte Form ist mit zu.","Statt nicht kann man auch kein sagen: Sie brauchen keine Angst zu haben."],"ex":[["Du brauchst nicht zu warten.","You don't need to wait."],["Sie brauchen keinen Anzug zu tragen.","You don't need to wear a suit."],["Du brauchst keine Angst zu haben.","You needn't be afraid."]]},
    {"title":"Nur brauchen zu: das ist alles","say":["Brauchen zu benutzt man auch mit nur. Dann bedeutet es: Mehr ist nicht nötig, nur das.","Sie brauchen nur anzurufen. Das heißt: Sie müssen nur anrufen, sonst nichts.","Das ist sehr freundlich und beruhigend. Man sagt: Keine Sorge, es ist einfach."],"ex":[["Sie brauchen nur anzurufen.","You only need to call."],["Du brauchst nur Ja zu sagen.","You only need to say yes."]]},
    {"title":"Typische Fehler","say":["Der häufigste Fehler: Sie müssen nicht rauchen, wenn man ein Verbot meint. Das bedeutet nur: Es ist nicht nötig. Für ein Verbot: Sie dürfen nicht rauchen.","Ein zweiter Fehler: Du brauchst kommen, ohne nicht oder nur. Brauchen mit zu benutzt man fast nur mit nicht, kein oder nur. Für eine Pflicht sagt man müssen."],"ex":[["Sie dürfen hier nicht rauchen.","You mustn't smoke here."],["Du musst kommen.","You have to come."]]}
  ],
  outro:[
    "Sehr gut! Müssen: eine Pflicht. Nicht müssen und nicht brauchen zu: keine Pflicht, es ist nicht nötig. Nicht dürfen: ein Verbot. Und nur brauchen zu: Das ist alles, was nötig ist.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"„Du musst nicht kommen“ bedeutet:","o":["Kommen ist verboten.","Es ist nicht nötig.","Du sollst unbedingt kommen."],"a":1,"why":"Nicht müssen heißt: Es ist nicht nötig.","en":{"q":"'Du musst nicht kommen' means…","o":["You mustn't come.","You don't have to come.","You must come."],"why":"nicht müssen = not necessary."}},
    {"q":"Rauchen ist hier verboten. Was sagen Sie?","o":["Hier musst du nicht rauchen.","Hier darfst du nicht rauchen.","Hier brauchst du nicht zu rauchen."],"a":1,"why":"Etwas ist verboten: nicht dürfen.","en":{"q":"'You mustn't smoke here':","why":"Forbidden: nicht dürfen."}},
    {"q":"Wann muss Lars im Büro sein?","o":["Um acht","Bis zehn","Um neun"],"a":1,"why":"Sie brauchen erst um zehn da zu sein.","en":{"q":"When does Lars need to be in the office?","o":["At eight","By ten","At nine"]}},
    {"q":"Wo ist Essen verboten?","o":["Am Schreibtisch","Im Serverraum","In der Küche"],"a":1,"why":"Im Serverraum dürfen Sie nicht essen.","en":{"q":"Where is eating forbidden?","o":["At the desk","In the server room","In the kitchen"]}},
    {"q":"Ergänzen Sie: Sie brauchen nur ___.","o":["anrufen","anzurufen","zu anrufen"],"a":1,"why":"Brauchen steht mit zu. Anrufen ist trennbar: anzurufen.","en":{"q":"Complete: Sie brauchen nur ___.","why":"brauchen + zu; separable: anzurufen."}},
    {"say":"Beruhigen Sie einen Freund. Bilden Sie einen Satz mit brauchen: du / keine Angst / haben","de":"Du brauchst keine Angst zu haben.","en":{"q":"Say in German: You don't need to be afraid. (du)"}}
  ],
  notes:[
    ["Nein, das müssen Sie nicht. Wir haben Gleitzeit.","Nicht müssen: Es ist nicht nötig."],
    ["Sie brauchen erst um zehn da zu sein.","Brauchen mit erst: früher ist nicht nötig. Mit zu."],
    ["Nein, Sie brauchen keinen Anzug zu tragen.","Keine Pflicht, mit kein und zu."],
    ["im Serverraum dürfen Sie auf keinen Fall essen oder trinken.","Ein klares Verbot: nicht dürfen."],
    ["Dann brauchen Sie nur kurz anzurufen.","Nur brauchen zu: Das ist alles. Anzurufen mit zu in der Mitte."]
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_B1);
if (typeof module !== "undefined") module.exports = GRAMMAR_B1;
