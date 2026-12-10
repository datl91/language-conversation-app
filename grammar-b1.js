/* B1 grammar classes (the rest of the B1 inventory; see grammar-classes.js for the format). */
const GRAMMAR_B1 = [
{
  id:"g-b1-futur", n:2, level:"B1", kind:"grammar", title:"Ich werde …: Zukunft und Vermutung mit Futur I", en:"Talking about the future: Futur I and the present", topic:"Grammar · Verbs",
  intro:[
    "Hello, I'm Frau Weber. Today: the future. In English you say I will or I'm going to. German has the Futur one, werden plus the infinitive, but Germans often just use the present tense with a time word.",
    "So when do you need werden? For promises, plans that sound firm, predictions and guesses. Let's listen."
  ],
  vocab:[
    ["Ich werde … machen","I will do …","Ich werde dich anrufen."],
    ["Morgen fahre ich …","Tomorrow I'm going …","Morgen fahre ich nach Hamburg."],
    ["versprechen","to promise","Ich verspreche dir, ich werde pünktlich sein."],
    ["die Vorhersage","the forecast","Laut Vorhersage wird es regnen."],
    ["wohl, wahrscheinlich","probably","Er wird wohl im Stau stehen."],
    ["vorhaben","to plan, intend","Was hast du nächstes Jahr vor?"],
    ["der Vorsatz","the resolution","Mein Vorsatz: Ich werde mehr Sport machen."]
  ],
  scene:"Listen. On New Year's Eve, two friends, Lukas and Elif, talk about their plans for next year. Listen for werde, wird and the present tense with time words.",
  speakers:{A:"Lukas",B:"Elif"},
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
    {title:"Present tense for the future",
     say:["When the time is clear from a word like morgen, nächste Woche or im Sommer, Germans normally use the present tense: Im Sommer ziehe ich nach Leipzig. Morgen fahre ich nach Hamburg. This is the most common way to talk about the future."],
     ex:[["Nächste Woche habe ich Urlaub.","Next week I'm on holiday."],["Im Januar mache ich einen Kurs.","In January I'm doing a course."]]},
    {title:"Werden plus infinitive",
     say:["The Futur one is werden plus the infinitive at the end: Ich werde mehr Sport machen. Use it for promises, resolutions and firm plans, especially when there's no time word, and for predictions: Es wird morgen regnen."],
     ex:[["Ich werde dich anrufen, versprochen.","I'll call you, I promise."],["Es wird morgen regnen.","It will rain tomorrow."],["Was wirst du dort machen?","What will you do there?"]]},
    {title:"Guesses about now",
     say:["With wohl, wahrscheinlich or schon, werden often expresses a guess about the present: Er wird wohl im Stau stehen. He's probably stuck in traffic. It's not about the future at all."],
     ex:[["Sie wird wohl krank sein.","She's probably ill."],["Das wird schon stimmen.","That's probably right."],["Er wird schon kommen.","He'll come, don't worry."]]}
  ],
  decideIntro:"Listen and decide: is it a plan or promise for the future, or a guess about right now? Decide in the pause.",
  decide:[
    ["Ich werde nächstes Jahr mehr lernen.","A plan for the future."],
    ["Er wird wohl noch schlafen.","A guess about now."],
    ["Wir werden euch im Sommer besuchen.","A plan for the future."],
    ["Das wird wohl der Postbote sein.","A guess about now: that's probably the postman."],
    ["Ich werde dich nie vergessen.","A promise for the future."]
  ],
  produceIntro:"Your turn. Say it in German with werden.",
  produce:[
    ["I'll call you. (du)","Ich werde dich anrufen."],
    ["I'm going to do more sport.","Ich werde mehr Sport machen."],
    ["It will rain tomorrow.","Morgen wird es regnen."],
    ["He's probably stuck in traffic.","Er wird wohl im Stau stehen."],
    ["What will you do there? (du)","Was wirst du dort machen?"]
  ],
  repeat:[
    ["Ich werde mit dem Rauchen aufhören.","I'm going to stop smoking."],
    ["Im Sommer ziehe ich nach Leipzig.","In summer I'm moving to Leipzig."],
    ["Ich werde dich vermissen.","I'll miss you."],
    ["Ich verspreche dir, ich werde dich oft besuchen.","I promise I'll visit you often."],
    ["Er wird wohl im Stau stehen.","He's probably stuck in traffic."]
  ],
  outro:[
    "Well done! Present tense plus a time word for most plans. Werden plus infinitive for promises, resolutions and predictions. And werden plus wohl for guesses about now.",
    "Say your three resolutions for next year out loud with werden. Then take the quiz."
  ],
  quiz:[
    {q:"The most natural: 'Tomorrow I'm going to Hamburg'",o:["Morgen werde ich nach Hamburg fahren werden.","Morgen fahre ich nach Hamburg.","Morgen ich fahre nach Hamburg."],a:1,why:"With a time word, the present is normal."},
    {q:"'Er wird wohl krank sein' means…",o:["He will be ill.","He's probably ill.","He was ill."],a:1,why:"werden + wohl = a guess about now."},
    {q:"Where is Lukas moving?",o:["Hamburg","Leipzig","Berlin"],a:1,why:"Im Sommer ziehe ich nach Leipzig."},
    {q:"What is Elif's resolution?",o:["More sport","Stop smoking","Move cities"],a:1,why:"Ich werde mit dem Rauchen aufhören."},
    {q:"Complete: Ich ___ dich anrufen.",o:["wird","werde","würde"],a:1,why:"ich werde."},
    {say:"Say in German: I'll miss you. (dich)",de:"Ich werde dich vermissen."}
  ]
},
{
  id:"g-b1-zu-infinitiv", n:3, level:"B1", kind:"grammar", title:"Ich habe vergessen, dich anzurufen: zu + Infinitiv", en:"Infinitive clauses with zu", topic:"Grammar · Sentence structure",
  intro:[
    "Hello! Today: infinitive clauses with zu. Ich habe vergessen, dich anzurufen. I forgot to call you. Es ist schwer, Deutsch zu lernen.",
    "You'll learn which verbs and phrases trigger zu, where zu goes in separable verbs, and when you don't need zu at all."
  ],
  vocab:[
    ["vergessen, … zu …","to forget to","Ich habe vergessen, den Müll rauszubringen."],
    ["versuchen","to try","Ich versuche, weniger Zucker zu essen."],
    ["Lust haben","to feel like","Hast du Lust, ins Kino zu gehen?"],
    ["Zeit haben","to have time","Ich habe keine Zeit, das zu lesen."],
    ["Es ist wichtig / schwer / leicht","It's important / hard / easy","Es ist wichtig, genug zu schlafen."],
    ["anfangen, aufhören","to start, to stop","Es hat angefangen zu regnen."],
    ["vorhaben","to plan to","Ich habe vor, im Mai zu heiraten."]
  ],
  scene:"Listen. Two flatmates, Nina and Kemal, have a small argument. Listen for zu before the infinitive at the end.",
  speakers:{A:"Nina",B:"Kemal"},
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
    {title:"Zu plus infinitive at the end",
     say:["Many verbs and expressions are followed by a clause with zu plus the infinitive at the very end: Ich habe vergessen, den Müll rauszubringen. Es ist schwer, Deutsch zu lernen. Hast du Lust, ins Kino zu gehen?",
          "The infinitive clause has no subject of its own: the person is the same as in the main clause."],
     ex:[["Ich versuche, mehr Wasser zu trinken.","I try to drink more water."],["Es ist wichtig, genug zu schlafen.","It's important to get enough sleep."],["Ich habe keine Zeit, das zu lesen.","I don't have time to read that."]]},
    {title:"Separable verbs: zu goes in the middle",
     say:["With separable verbs, zu goes between the prefix and the verb, written as one word: anrufen, anzurufen. aufräumen, aufzuräumen. rausbringen, rauszubringen."],
     ex:[["Ich habe vergessen, dich anzurufen.","I forgot to call you."],["Hast du Lust, aufzuräumen?","Do you feel like tidying up?"],["Vergiss nicht, das Licht auszumachen.","Don't forget to turn off the light."]]},
    {title:"No zu after modal verbs",
     say:["Careful: modal verbs never take zu. Ich muss putzen, not ich muss zu putzen. The same goes for lassen, gehen, bleiben, hören and sehen: Ich gehe schwimmen.",
          "But brauchen in the negative does take zu: Du brauchst nicht zu kommen. More on that later."],
     ex:[["Ich muss putzen.","I have to clean."],["Ich versuche zu putzen.","I try to clean."],["Wir gehen schwimmen.","We're going swimming."]]}
  ],
  decideIntro:"Listen and decide: does the sentence need zu, or not? Decide in the pause.",
  decide:[
    ["Ich habe vergessen, … anrufen.","With zu: anzurufen."],
    ["Ich muss … anrufen.","Without zu: modal verb."],
    ["Es ist schwer, früh … aufstehen.","With zu: aufzustehen."],
    ["Ich kann nicht … schwimmen.","Without zu: modal verb."],
    ["Hast du Lust, … tanzen?","With zu: zu tanzen."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["I forgot to call you. (dich)","Ich habe vergessen, dich anzurufen."],
    ["It's important to sleep enough.","Es ist wichtig, genug zu schlafen."],
    ["Do you feel like going to the cinema? (du)","Hast du Lust, ins Kino zu gehen?"],
    ["I'm trying to learn German.","Ich versuche, Deutsch zu lernen."],
    ["It's starting to rain.","Es fängt an zu regnen."]
  ],
  repeat:[
    ["Du hast vergessen, den Müll rauszubringen.","You forgot to take the rubbish out."],
    ["Ich hatte keine Zeit, daran zu denken.","I didn't have time to think about it."],
    ["Hast du Lust, zusammen aufzuräumen?","Do you feel like tidying up together?"],
    ["Ich habe vor, die Küche neu zu organisieren.","I plan to reorganise the kitchen."],
    ["Es macht Spaß, mit dir zu wohnen.","It's fun living with you."]
  ],
  outro:[
    "Excellent! Zu plus infinitive at the end, after verbs like vergessen, versuchen, vorhaben and phrases like Lust haben or es ist wichtig. Zu goes inside separable verbs. And no zu after modal verbs.",
    "Say three things you've forgotten to do recently, and three things it's important to do every day. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Ich habe vergessen, dich ___.",o:["zu anrufen","anzurufen","anrufen"],a:1,why:"Separable verb: an-zu-rufen."},
    {q:"Which is correct?",o:["Ich muss zu arbeiten.","Ich muss arbeiten.","Ich muss arbeiten zu."],a:1,why:"No zu after modal verbs."},
    {q:"What did Kemal forget?",o:["To clean the kitchen","To take out the rubbish","To call Nina"],a:1,why:"Du hast vergessen, den Müll rauszubringen."},
    {q:"What will they do on Saturday?",o:["Tidy up together and eat out","Move out","Cook at home"],a:1,why:"Zusammen aufräumen … danach essen gehen."},
    {q:"Complete: Es ist wichtig, genug ___.",o:["schlafen","zu schlafen","zum schlafen"],a:1,why:"es ist wichtig + zu."},
    {say:"Say in German: I forgot to call you. (dich)",de:"Ich habe vergessen, dich anzurufen."}
  ]
},
{
  id:"g-b1-um-zu-damit", n:4, level:"B1", kind:"grammar", title:"Um zu, damit, ohne zu, statt zu", en:"Purpose and alternatives: um zu, damit, ohne zu, statt zu", topic:"Grammar · Connectors",
  intro:[
    "Hello! Today: how to say why you do something. In order to: um zu, or damit. And two useful relatives: ohne zu, without doing something, and statt zu, instead of doing something.",
    "The big question is when to use um zu and when to use damit. Listen to the story first."
  ],
  vocab:[
    ["um … zu","in order to","Ich lerne Deutsch, um in Wien zu arbeiten."],
    ["damit","so that","Ich spreche langsam, damit du mich verstehst."],
    ["ohne … zu","without (doing)","Er ging, ohne Tschüss zu sagen."],
    ["statt … zu","instead of (doing)","Statt zu lernen, hat sie geschlafen."],
    ["sparen","to save (money)","Ich spare, um ein Auto zu kaufen."],
    ["der Zweck","the purpose","Wozu brauchst du das?"],
    ["wozu?","what for?","Wozu lernst du Deutsch?"]
  ],
  scene:"Listen. Adrian tells his colleague Maja why he's learning German and what went wrong at a meeting. Listen for um zu, damit, ohne zu and statt zu.",
  speakers:{A:"Maja",B:"Adrian"},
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
    {title:"Um zu: same person",
     say:["Use um zu when the person in both parts is the same. Ich mache den Kurs, um bessere Chancen zu haben. I do the course, and I want better chances. Um opens the clause, zu plus infinitive closes it."],
     ex:[["Ich spare, um ein Auto zu kaufen.","I'm saving to buy a car."],["Sie lernt Deutsch, um in Wien zu arbeiten.","She's learning German to work in Vienna."]]},
    {title:"Damit: different people",
     say:["Use damit when the subjects are different. Ich spreche langsam, damit du mich verstehst. I speak, you understand. Damit is a normal subordinating conjunction, so the verb goes to the end.",
          "You may also use damit with the same subject, but um zu is more natural then."],
     ex:[["Ich schicke dir Links, damit du mehr Material hast.","I'll send you links so that you have more material."],["Sprich lauter, damit alle dich hören.","Speak louder so that everyone hears you."]]},
    {title:"Ohne zu and statt zu",
     say:["Ohne zu means without doing something: Er ging, ohne Tschüss zu sagen. Statt zu, or anstatt zu, means instead of doing something: Statt zu lernen, hat sie geschlafen. Both work like um zu: zu plus infinitive at the end."],
     ex:[["Er ging, ohne Tschüss zu sagen.","He left without saying goodbye."],["Statt zu arbeiten, surft er im Internet.","Instead of working, he surfs the internet."],["Geh nicht, ohne dich vorzubereiten.","Don't go without preparing."]]}
  ],
  decideIntro:"Listen and decide: is it the same person in both parts, or different people? That tells you: um zu, or damit. Decide in the pause.",
  decide:[
    ["Ich lerne viel, … die Prüfung zu bestehen.","Same person: um zu."],
    ["Ich erkläre es dir, … du es verstehst.","Different people: damit."],
    ["Er fährt nach Berlin, … seine Oma zu besuchen.","Same person: um zu."],
    ["Die Eltern arbeiten viel, … die Kinder studieren können.","Different people: damit."],
    ["Wir stehen früh auf, … den Zug zu erreichen.","Same person: um zu."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["I'm learning German to work in Germany.","Ich lerne Deutsch, um in Deutschland zu arbeiten."],
    ["I speak slowly so that you understand me.","Ich spreche langsam, damit du mich verstehst."],
    ["He left without saying goodbye.","Er ging, ohne Tschüss zu sagen."],
    ["Instead of studying, she slept.","Statt zu lernen, hat sie geschlafen."],
    ["I'm saving to buy a car.","Ich spare, um ein Auto zu kaufen."]
  ],
  repeat:[
    ["Ich mache den Kurs, um bessere Chancen zu haben.","I'm doing the course to have better chances."],
    ["Sprich langsamer, damit alle mitschreiben können.","Speak more slowly so everyone can take notes."],
    ["Statt so schnell zu sprechen, mach lieber Pausen.","Instead of speaking so fast, make pauses."],
    ["Ich gehe nicht, ohne mich vorzubereiten.","I won't go without preparing."],
    ["Wozu lernst du Deutsch?","What are you learning German for?"]
  ],
  outro:[
    "Great! Um zu for the same person, damit for different people, ohne zu for without, statt zu for instead of.",
    "Answer the question 'Wozu lernst du Deutsch?' out loud with three reasons, using um zu and damit. Then take the quiz."
  ],
  quiz:[
    {q:"Same subject: Ich spare, ___ ein Auto ___ kaufen.",o:["damit … zu","um … zu","ohne … zu"],a:1,why:"Same person: um zu."},
    {q:"Different subjects: Ich erkläre es, ___ du es verstehst.",o:["um","damit","statt"],a:1,why:"Different people: damit."},
    {q:"Why does Adrian take the course? (one reason)",o:["Better chances at work","To move abroad","To pass his driving test"],a:0,why:"Um bessere Chancen im Job zu haben."},
    {q:"What did the boss ask Adrian to do?",o:["Speak louder","Speak more slowly","Write a report"],a:1,why:"Langsamer zu sprechen, damit alle mitschreiben können."},
    {q:"'Er ging, ohne Tschüss zu sagen' means…",o:["He left in order to say bye.","He left without saying bye.","He said bye instead of leaving."],a:1,why:"ohne zu = without."},
    {say:"Say in German: I'm learning German to work in Germany.",de:"Ich lerne Deutsch, um in Deutschland zu arbeiten."}
  ]
},
{
  id:"g-b1-konj2-irreal", n:5, level:"B1", kind:"grammar", title:"Wenn ich mehr Zeit hätte …: Träume und Ratschläge", en:"Unreal conditions and advice with Konjunktiv II", topic:"Grammar · Verbs",
  intro:[
    "Hello! At A2 you learned polite forms like ich hätte gern. Today we use the Konjunktiv two for dreams and unreal situations: Wenn ich mehr Zeit hätte, würde ich reisen. If I had more time, I'd travel.",
    "And for advice: An deiner Stelle würde ich … In your place, I would …"
  ],
  vocab:[
    ["Wenn ich … hätte","If I had …","Wenn ich Geld hätte, würde ich ein Haus kaufen."],
    ["Wenn ich … wäre","If I were …","Wenn ich du wäre, würde ich das nicht machen."],
    ["würde + Infinitiv","would + verb","Ich würde gern in Spanien leben."],
    ["An deiner Stelle …","In your place …","An deiner Stelle würde ich zum Arzt gehen."],
    ["Ich wünschte, …","I wish …","Ich wünschte, ich könnte fliegen."],
    ["könnte, müsste, dürfte","could, would have to, would be allowed","Ich müsste mehr lernen."],
    ["der Lottogewinn","the lottery win","Was würdest du mit einem Lottogewinn machen?"]
  ],
  scene:"Listen. Two colleagues, Tarek and Anja, talk during a lunch break. Listen for hätte, wäre, würde and könnte.",
  speakers:{A:"Anja",B:"Tarek"},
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
    {title:"Forms: hätte, wäre, würde plus infinitive",
     say:["The most important forms: haben becomes hätte, sein becomes wäre. Modal verbs: könnte, müsste, dürfte, sollte, wollte. For almost all other verbs, use würde plus the infinitive: ich würde reisen, ich würde kündigen."],
     ex:[["Ich hätte gern mehr Zeit.","I'd like more time."],["Das wäre schön.","That would be nice."],["Ich würde nach Südamerika reisen.","I'd travel to South America."]]},
    {title:"Unreal conditions: wenn plus Konjunktiv",
     say:["Wenn ich eine Million hätte, würde ich kündigen. Both parts are in the Konjunktiv two, because the situation is not real. Compare with a real condition: Wenn ich Zeit habe, komme ich. If I have time, I'll come: that might really happen."],
     ex:[["Wenn ich reich wäre, würde ich reisen.","If I were rich, I'd travel."],["Wenn ich Zeit habe, komme ich.","If I have time, I'll come."],["Wenn es nicht regnen würde, könnten wir grillen.","If it weren't raining, we could have a barbecue."]]},
    {title:"Wishes and advice",
     say:["Wishes: Ich wünschte, ich hätte mehr Zeit. Or shorter: Wenn ich nur mehr Zeit hätte! Advice: An deiner Stelle würde ich … Du solltest … Du könntest …"],
     ex:[["Ich wünschte, ich könnte fliegen.","I wish I could fly."],["An deiner Stelle würde ich mit dem Chef sprechen.","In your place I'd talk to the boss."],["Du solltest dich woanders bewerben.","You should apply somewhere else."]]}
  ],
  decideIntro:"Listen and decide: is the situation real and possible, or imagined and unreal? Decide in the pause.",
  decide:[
    ["Wenn ich Zeit habe, rufe ich dich an.","Real: habe."],
    ["Wenn ich Zeit hätte, würde ich dich anrufen.","Unreal: hätte."],
    ["Wenn es morgen schön ist, gehen wir schwimmen.","Real: ist."],
    ["Wenn ich ein Vogel wäre, würde ich fliegen.","Unreal: wäre."],
    ["Wenn du willst, helfe ich dir.","Real: willst."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["If I had more time, I'd travel.","Wenn ich mehr Zeit hätte, würde ich reisen."],
    ["If I were you, I wouldn't do that.","Wenn ich du wäre, würde ich das nicht machen."],
    ["In your place I'd go to the doctor. (deiner)","An deiner Stelle würde ich zum Arzt gehen."],
    ["I wish I could fly.","Ich wünschte, ich könnte fliegen."],
    ["That would be nice.","Das wäre schön."]
  ],
  repeat:[
    ["Was würdest du machen?","What would you do?"],
    ["Wenn ich eine Million hätte, würde ich kündigen.","If I had a million, I'd quit."],
    ["Ich wünschte, ich hätte so einen Job.","I wish I had a job like that."],
    ["An deiner Stelle würde ich mich bewerben.","In your place, I'd apply."],
    ["Du könntest am Wochenende suchen.","You could look at the weekend."]
  ],
  outro:[
    "Very good! Hätte, wäre, könnte, and würde plus infinitive for everything else. Use them for unreal conditions, wishes and advice.",
    "Answer out loud: Was würdest du mit einer Million machen? Give at least four sentences. Then take the quiz."
  ],
  quiz:[
    {q:"Unreal: Wenn ich reich ___, würde ich reisen.",o:["bin","wäre","war"],a:1,why:"Unreal present: wäre."},
    {q:"Real: Wenn ich Zeit ___, komme ich.",o:["habe","hätte","würde"],a:0,why:"A real possibility: present tense."},
    {q:"What would Tarek do with a million?",o:["Buy a house","Quit and travel for a year","Work four days a week"],a:1,why:"Kündigen … ein Jahr lang reisen."},
    {q:"What does Anja advise?",o:["Win the lottery","Apply elsewhere and talk to the boss","Work more"],a:1,why:"An deiner Stelle würde ich mich woanders bewerben … mit deinem Chef sprechen."},
    {q:"'An deiner Stelle' means…",o:["In your place","At your house","On your behalf"],a:0,why:"An deiner Stelle = in your place."},
    {say:"Say in German: If I had more time, I'd travel.",de:"Wenn ich mehr Zeit hätte, würde ich reisen.",accept:["Wenn ich mehr Zeit hätte, würde ich verreisen."]}
  ]
},
{
  id:"g-b1-temporal", n:7, level:"B1", kind:"grammar", title:"Bevor, während, seitdem, bis, sobald", en:"Time clauses: before, while, since, until, as soon as", topic:"Grammar · Connectors",
  intro:[
    "Hello! Today you learn to put events in order with time clauses. Bevor, before. Während, while. Seitdem, since. Bis, until. Sobald, as soon as.",
    "They all send the verb to the end. You already know als, wenn and nachdem from the storytelling class, so today completes the set."
  ],
  vocab:[
    ["bevor","before","Bevor ich ins Bett gehe, lese ich."],
    ["während","while","Während ich koche, höre ich Musik."],
    ["seitdem, seit","since","Seitdem ich Sport mache, schlafe ich besser."],
    ["bis","until","Warte, bis ich zurück bin."],
    ["sobald","as soon as","Sobald ich ankomme, rufe ich an."],
    ["solange","as long as","Solange es regnet, bleiben wir drin."],
    ["die Gewohnheit","the habit","Das ist eine gute Gewohnheit."]
  ],
  scene:"Listen. In a radio interview, the long-distance runner Katrin Bauer talks about her daily routine. Listen for the time connectors.",
  speakers:{A:"Moderator",B:"Katrin Bauer"},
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
    {title:"Before and after: bevor, nachdem",
     say:["Bevor ich frühstücke, laufe ich. The bevor clause happens second. Compare: Nachdem ich gelaufen bin, frühstücke ich. The nachdem clause happens first, and usually uses the Perfekt or Plusquamperfekt."],
     ex:[["Bevor ich ins Bett gehe, lese ich.","Before I go to bed, I read."],["Nachdem ich gegessen habe, gehe ich spazieren.","After I've eaten, I go for a walk."]]},
    {title:"At the same time: während, solange",
     say:["Während ich laufe, höre ich Hörbücher: two things at the same time. Solange es kein Glatteis gibt: for the whole time that something is true."],
     ex:[["Während ich koche, höre ich Musik.","While I cook, I listen to music."],["Solange du Fieber hast, bleibst du im Bett.","As long as you have a fever, you stay in bed."]]},
    {title:"Start and end points: seitdem, bis, sobald",
     say:["Seitdem or seit: since a point in the past, and still true, so often the present tense: Seitdem ich Sport mache, schlafe ich besser. Bis: until. Sobald: as soon as, the moment one thing happens, the next starts."],
     ex:[["Seitdem ich hier wohne, fahre ich Rad.","Since I've lived here, I cycle."],["Warte, bis ich zurück bin.","Wait until I'm back."],["Sobald ich ankomme, rufe ich dich an.","As soon as I arrive, I'll call you."]]}
  ],
  decideIntro:"Listen and decide: which action happens first? Decide in the pause.",
  decide:[
    ["Bevor ich frühstücke, laufe ich.","First running, then breakfast."],
    ["Nachdem ich gefrühstückt habe, laufe ich.","First breakfast, then running."],
    ["Sobald der Film zu Ende ist, gehen wir.","First the film ends, then we go."],
    ["Bevor du gehst, mach bitte das Licht aus.","First turn off the light, then go."],
    ["Ich warte, bis du fertig bist.","First you finish, and I wait until then."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["Before I go to bed, I read.","Bevor ich ins Bett gehe, lese ich."],
    ["While I cook, I listen to music.","Während ich koche, höre ich Musik."],
    ["As soon as I arrive, I'll call you. (dich)","Sobald ich ankomme, rufe ich dich an."],
    ["Wait until I'm back. (du)","Warte, bis ich zurück bin."],
    ["Since I've been doing sport, I sleep better.","Seitdem ich Sport mache, schlafe ich besser."]
  ],
  repeat:[
    ["Bevor ich frühstücke, laufe ich zehn Kilometer.","Before breakfast I run ten kilometres."],
    ["Solange es kein Glatteis gibt, laufe ich draußen.","As long as there's no black ice, I run outside."],
    ["Während ich laufe, höre ich Hörbücher.","While I run, I listen to audiobooks."],
    ["Ich esse nichts, bis ich fertig bin.","I don't eat anything until I've finished."],
    ["Sobald ich im Ziel bin, esse ich Kuchen.","As soon as I cross the finish line, I eat cake."]
  ],
  outro:[
    "Excellent! Bevor and nachdem for order, während and solange for the same time, seitdem, bis and sobald for start and end points. And always: the verb goes to the end.",
    "Describe your own morning routine out loud using at least four of today's connectors. Then take the quiz."
  ],
  quiz:[
    {q:"'As soon as I arrive, I'll call':",o:["Bevor ich ankomme, rufe ich an.","Sobald ich ankomme, rufe ich an.","Während ich ankomme, rufe ich an."],a:1,why:"as soon as = sobald."},
    {q:"Complete: ___ ich koche, höre ich Musik. (same time)",o:["Bevor","Während","Bis"],a:1,why:"Same time: während."},
    {q:"What does Katrin do before breakfast?",o:["Read","Run ten kilometres","Swim"],a:1,why:"Bevor ich frühstücke, laufe ich zehn Kilometer."},
    {q:"What will she do after the marathon?",o:["Sleep","Eat chocolate cake","Run again"],a:1,why:"Sobald ich im Ziel bin, esse ich … Schokoladenkuchen!"},
    {q:"Which happens first? 'Bevor ich gehe, esse ich.'",o:["Going","Eating"],a:1,why:"The bevor clause happens second."},
    {say:"Say in German: Before I go to bed, I read.",de:"Bevor ich ins Bett gehe, lese ich."}
  ]
},
{
  id:"g-b1-genitiv", n:9, level:"B1", kind:"grammar", title:"Wegen des Wetters: Genitiv, wegen, trotz, während", en:"The genitive and wegen, trotz, während", topic:"Grammar · Cases",
  intro:[
    "Hello! Today: the genitive, the fourth German case. It shows belonging: das Auto meines Vaters, my father's car. And it follows a few important prepositions: wegen, because of; trotz, despite; während, during.",
    "In speech, Germans often avoid the genitive and use von plus dative instead. But in announcements, the news and writing, you'll hear it all the time."
  ],
  vocab:[
    ["des Mannes, der Frau","of the man, of the woman","Das ist das Auto des Mannes."],
    ["meines Vaters","of my father","Das Haus meines Vaters ist alt."],
    ["wegen","because of","Wegen des Wetters fällt das Spiel aus."],
    ["trotz","despite","Trotz des Regens gehen wir spazieren."],
    ["während","during","Während der Fahrt ist Rauchen verboten."],
    ["die Verspätung","the delay","Wir bitten um Entschuldigung für die Verspätung."],
    ["die Durchsage","the announcement","Die Durchsage war schwer zu verstehen."]
  ],
  scene:"Listen. At a German train station: an announcement, then two passengers, Ben and Frau Schulz, talk on the platform. Listen for wegen, trotz, während and the genitive endings.",
  speakers:{A:"Durchsage",B:"Ben",C:"Frau Schulz"},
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
    {title:"Genitive forms",
     say:["Masculine and neuter: des, eines, meines, and the noun adds s or es: des Mannes, des Kindes, meines Vaters. Feminine and plural: der, einer, meiner, with no change to the noun: der Frau, meiner Eltern.",
          "The genitive noun usually comes after the noun it belongs to: das Auto meines Vaters. With names, add s in front: Annas Auto."],
     ex:[["das Haus meines Vaters","my father's house"],["die Hochzeit meiner Nichte","my niece's wedding"],["der Garten des Hotels","the hotel garden"],["Annas Fahrrad","Anna's bike"]]},
    {title:"Wegen, trotz, während",
     say:["Wegen gives a reason: Wegen des Wetters. Trotz gives a contrast: Trotz des Regens. Während gives a time: Während der Fahrt.",
          "In everyday speech, many people say wegen dem Wetter with the dative. You'll hear both, but the genitive is the standard."],
     ex:[["Wegen des Streiks war ich zu spät.","Because of the strike I was late."],["Trotz der Verspätung schaffe ich es.","Despite the delay I'll make it."],["Während des Films darf man nicht sprechen.","During the film you may not talk."]]},
    {title:"Genitive or von?",
     say:["In conversation, von plus dative is very common: das Auto von meinem Vater. It's not wrong. But in formal speech and writing, the genitive is preferred: das Auto meines Vaters."],
     ex:[["das Auto von meinem Vater","my father's car (spoken)"],["das Auto meines Vaters","my father's car (standard)"]]}
  ],
  decideIntro:"Listen and decide: does the phrase give a reason, a contrast, or a time? Decide in the pause.",
  decide:[
    ["Wegen des Regens bleiben wir zu Hause.","A reason: wegen."],
    ["Trotz des Regens gehen wir raus.","A contrast: trotz."],
    ["Während des Essens klingelte das Telefon.","A time: während."],
    ["Trotz seiner Erkältung ging er zur Arbeit.","A contrast."],
    ["Wegen der Kälte trage ich zwei Pullover.","A reason."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["Because of the weather (des Wetters), the game is cancelled.","Wegen des Wetters fällt das Spiel aus."],
    ["Despite the rain (des Regens), we're going for a walk.","Trotz des Regens gehen wir spazieren."],
    ["During the journey (der Fahrt), smoking is forbidden.","Während der Fahrt ist Rauchen verboten."],
    ["That's my father's house.","Das ist das Haus meines Vaters."],
    ["my niece's wedding","die Hochzeit meiner Nichte"]
  ],
  repeat:[
    ["Wegen eines Defekts verzögert sich die Abfahrt.","Due to a fault the departure is delayed."],
    ["Trotz der Verspätung schaffe ich es hoffentlich.","Despite the delay I'll hopefully make it."],
    ["Die Feier findet im Garten des Hotels statt.","The party takes place in the hotel garden."],
    ["Während der Bauarbeiten hält der Zug nicht.","During construction the train doesn't stop."],
    ["Das ist die Stadt meiner Eltern.","That's my parents' city."]
  ],
  outro:[
    "Very good! Genitive: des plus s for masculine and neuter, der for feminine and plural. Wegen for reasons, trotz for contrast, während for time.",
    "Imagine a train delay and make three announcements out loud with wegen, trotz and während. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Das ist das Auto ___ Vaters.",o:["meinem","meines","meiner"],a:1,why:"Masculine genitive: meines Vaters."},
    {q:"Complete: ___ des Regens gehen wir raus. (contrast)",o:["Wegen","Trotz","Während"],a:1,why:"Contrast: trotz."},
    {q:"Why is the ICE delayed?",o:["A strike","A fault on the train","Bad weather"],a:1,why:"Wegen eines Defekts am Zug."},
    {q:"Why is Ben worried?",o:["The train won't stop in Hanover","He'll miss the wedding","He lost his ticket"],a:0,why:"Während der Bauarbeiten hält der Zug nicht in Hannover."},
    {q:"Genitive of 'die Frau':",o:["der Frau","des Frau","die Frauen"],a:0,why:"Feminine genitive: der, with no ending."},
    {say:"Say in German: Because of the weather, the game is cancelled.",de:"Wegen des Wetters fällt das Spiel aus."}
  ]
},
{
  id:"g-b1-zweiteilig", n:10, level:"B1", kind:"grammar", title:"Entweder … oder, sowohl … als auch", en:"Two-part connectors", topic:"Grammar · Connectors",
  intro:[
    "Hello! Today: two-part connectors. They help you sound organised when you compare or list things.",
    "Entweder … oder, either … or. Weder … noch, neither … nor. Sowohl … als auch, both … and. Nicht nur … sondern auch, not only … but also. Zwar … aber, it's true that … but. And je … desto, the more … the more."
  ],
  vocab:[
    ["entweder … oder","either … or","Entweder wir fahren ans Meer oder in die Berge."],
    ["weder … noch","neither … nor","Ich habe weder Zeit noch Geld."],
    ["sowohl … als auch","both … and","Sie spricht sowohl Deutsch als auch Spanisch."],
    ["nicht nur … sondern auch","not only … but also","Er ist nicht nur nett, sondern auch witzig."],
    ["zwar … aber","admittedly … but","Das Hotel ist zwar teuer, aber sehr schön."],
    ["je … desto","the … the","Je mehr ich übe, desto besser spreche ich."]
  ],
  scene:"Listen. A couple, Sophie and Mehmet, plan their summer holiday. Listen for the two-part connectors.",
  speakers:{A:"Sophie",B:"Mehmet"},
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
    {title:"Choices and lists",
     say:["Entweder … oder: one of two options. Weder … noch: neither of them, it's a negation, so no nicht or kein. Sowohl … als auch: both. Nicht nur … sondern auch: not only, but also, often to add something surprising or important."],
     ex:[["Entweder du kommst mit, oder du bleibst hier.","Either you come along or you stay here."],["Ich trinke weder Kaffee noch Tee.","I drink neither coffee nor tea."],["Sie spielt sowohl Klavier als auch Gitarre.","She plays both piano and guitar."]]},
    {title:"Contrast: zwar … aber",
     say:["Zwar … aber admits one point, then gives a stronger counterpoint. Zwar comes in the first clause, usually after the verb, and aber starts the second: Das Hotel ist zwar teuer, aber sehr schön."],
     ex:[["Die Wohnung ist zwar klein, aber gemütlich.","The flat is small, it's true, but cosy."],["Ich habe zwar wenig Zeit, aber ich helfe dir.","I don't have much time, but I'll help you."]]},
    {title:"Je … desto",
     say:["Je plus comparative, with the verb at the end; then desto plus comparative, with the verb straight after: Je mehr ich übe, desto besser spreche ich. The more I practise, the better I speak."],
     ex:[["Je früher wir buchen, desto billiger ist es.","The earlier we book, the cheaper it is."],["Je älter er wird, desto ruhiger wird er.","The older he gets, the calmer he gets."]]}
  ],
  decideIntro:"Listen and decide: does the sentence mean both, one of the two, or none? Decide in the pause.",
  decide:[
    ["Ich spreche sowohl Englisch als auch Französisch.","Both."],
    ["Ich spreche weder Englisch noch Französisch.","None."],
    ["Wir fahren entweder nach Rom oder nach Paris.","One of the two."],
    ["Er ist nicht nur Arzt, sondern auch Musiker.","Both."],
    ["Sie hat weder Hunger noch Durst.","None."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["I have neither time nor money.","Ich habe weder Zeit noch Geld."],
    ["She speaks both German and Spanish.","Sie spricht sowohl Deutsch als auch Spanisch."],
    ["Either we go to the sea or to the mountains.","Entweder wir fahren ans Meer oder in die Berge."],
    ["The more I practise, the better I speak.","Je mehr ich übe, desto besser spreche ich."],
    ["The hotel is expensive, but very nice. (zwar)","Das Hotel ist zwar teuer, aber sehr schön."]
  ],
  repeat:[
    ["Entweder ans Meer oder in die Berge.","Either to the sea or to the mountains."],
    ["Es gibt sowohl Strände als auch Berge.","There are both beaches and mountains."],
    ["Ich möchte weder fliegen noch Auto fahren.","I want neither to fly nor to drive."],
    ["Der Zug ist nicht nur bequem, sondern auch gut für die Umwelt.","The train is not only comfortable but also good for the environment."],
    ["Je früher wir buchen, desto billiger ist es.","The earlier we book, the cheaper it is."]
  ],
  outro:[
    "Super! Entweder oder, weder noch, sowohl als auch, nicht nur sondern auch, zwar aber, and je desto.",
    "Compare two holiday destinations out loud with at least four of these connectors. Then take the quiz."
  ],
  quiz:[
    {q:"'neither … nor':",o:["entweder … oder","weder … noch","sowohl … als auch"],a:1,why:"weder … noch."},
    {q:"Complete: Je mehr ich übe, ___ besser spreche ich.",o:["als","desto","so"],a:1,why:"je … desto."},
    {q:"How will Sophie and Mehmet travel?",o:["By plane","By car","By night train"],a:2,why:"Dann nehmen wir den Nachtzug."},
    {q:"Why does Mehmet prefer a holiday flat?",o:["It has service","They can cook themselves","It's by the beach"],a:1,why:"Aber wir können selbst kochen."},
    {q:"'Ich trinke weder Kaffee noch Tee' means…",o:["I drink coffee and tea.","I drink neither coffee nor tea.","I drink coffee or tea."],a:1,why:"weder … noch = neither … nor."},
    {say:"Say in German: The more I practise, the better I speak.",de:"Je mehr ich übe, desto besser spreche ich."}
  ]
},
{
  id:"g-b1-partizip-adj", n:11, level:"B1", kind:"grammar", title:"Das kochende Wasser, der gekochte Reis: Partizipien als Adjektive", en:"Participles as adjectives", topic:"Grammar · Adjectives",
  intro:[
    "Hello! Today you'll learn a trick that makes your German more compact: using participles as adjectives.",
    "Das kochende Wasser, the boiling water. Der gekochte Reis, the cooked rice. Partizip one for something happening now, Partizip two for something finished or done to something. You'll hear these a lot in recipes, instructions and the news."
  ],
  vocab:[
    ["kochend","boiling","das kochende Wasser"],
    ["gekocht","cooked","der gekochte Reis"],
    ["schlafend","sleeping","das schlafende Baby"],
    ["geschnitten","cut, sliced","die geschnittenen Zwiebeln"],
    ["frisch gepresst","freshly squeezed","frisch gepresster Orangensaft"],
    ["passend","suitable, matching","die passende Antwort"],
    ["verboten","forbidden","Das ist verboten."]
  ],
  scene:"Listen. Chef Marco presents a cooking video. Listen for the participles in front of the nouns.",
  speakers:{A:"Marco",B:"Assistentin"},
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
    {title:"Partizip one: infinitive plus d",
     say:["Partizip one is the infinitive plus d: kochen, kochend; schlafen, schlafend; zischen, zischend. It describes something happening at the same time, actively: das kochende Wasser is water that is boiling right now.",
          "Before a noun, it takes normal adjective endings: das kochende Wasser, ein schlafendes Baby, mit kochender Brühe."],
     ex:[["das kochende Wasser","the boiling water"],["ein schlafendes Kind","a sleeping child"],["das zischende Geräusch","the sizzling sound"]]},
    {title:"Partizip two: finished or passive",
     say:["Partizip two, the form you know from the Perfekt, describes something finished or done to the noun: der gekochte Reis is rice that has been cooked. Again, adjective endings: die geschnittenen Zwiebeln, geriebener Parmesan."],
     ex:[["der gekochte Reis","the cooked rice"],["die geschnittenen Zwiebeln","the cut onions"],["ein gut gekühlter Wein","a well-chilled wine"]]},
    {title:"Active now or done before?",
     say:["Compare: die kochende Brühe, the stock is boiling now. Die gekochte Brühe, the stock has been boiled. Ein liebender Vater, a loving father. Ein geliebter Vater, a beloved father."],
     ex:[["die kochende Brühe / die gekochte Brühe","the boiling stock / the boiled stock"],["ein liebender Vater / ein geliebter Vater","a loving father / a beloved father"]]}
  ],
  decideIntro:"Listen and decide: is it happening right now, or has it already been done? Decide in the pause.",
  decide:[
    ["das kochende Wasser","Happening now: Partizip one."],
    ["das gekochte Ei","Already done: Partizip two."],
    ["die lachenden Kinder","Happening now."],
    ["das geschlossene Fenster","Already done: it has been closed."],
    ["der fahrende Zug","Happening now: the moving train."],
    ["die gewaschene Wäsche","Already done: the washed laundry."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["the boiling water","das kochende Wasser"],
    ["the cooked rice","der gekochte Reis"],
    ["a sleeping child","ein schlafendes Kind"],
    ["the cut onions","die geschnittenen Zwiebeln"],
    ["freshly squeezed orange juice","frisch gepresster Orangensaft"]
  ],
  repeat:[
    ["Wir brauchen gehackte Zwiebeln.","We need chopped onions."],
    ["Hören Sie das zischende Geräusch?","Can you hear the sizzling sound?"],
    ["Wir gießen die kochende Brühe dazu.","We pour in the boiling stock."],
    ["Der gerührte Reis wird cremig.","The stirred rice gets creamy."],
    ["Was machen wir mit dem übrig gebliebenen Risotto?","What do we do with the leftover risotto?"]
  ],
  outro:[
    "Very good! Partizip one, infinitive plus d, for what's happening now: das kochende Wasser. Partizip two for what's done: der gekochte Reis. Both take adjective endings.",
    "Describe your favourite recipe out loud with at least four participles. Then take the quiz."
  ],
  quiz:[
    {q:"'the boiling water':",o:["das gekochte Wasser","das kochende Wasser","das kochen Wasser"],a:1,why:"Happening now: Partizip I."},
    {q:"'the cooked rice':",o:["der kochende Reis","der gekochte Reis","der gekocht Reis"],a:1,why:"Already done: Partizip II + ending."},
    {q:"What dish is Marco cooking?",o:["Pasta","Risotto","Soup"],a:1,why:"Heute kochen wir ein schnelles Risotto."},
    {q:"What can you make with leftover risotto?",o:["Soup","Fried rice balls","Salad"],a:1,why:"Frittierte Reisbällchen."},
    {q:"'ein geliebter Vater' means…",o:["a loving father","a beloved father"],a:1,why:"Partizip II: loved by others."},
    {say:"Say in German: the sleeping child",de:"das schlafende Kind",accept:["ein schlafendes Kind"]}
  ]
},
{
  id:"g-b1-lassen", n:12, level:"B1", kind:"grammar", title:"Ich lasse mein Auto reparieren: das Verb lassen", en:"The verb lassen", topic:"Grammar · Verbs",
  intro:[
    "Hello! Today: one small verb with many uses: lassen.",
    "Ich lasse mein Auto reparieren: I'm having my car repaired. Lass mich schlafen: let me sleep. Ich lasse mein Handy zu Hause: I leave my phone at home. Lassen works like a modal verb: the second verb goes to the end, without zu."
  ],
  vocab:[
    ["etwas machen lassen","to have something done","Ich lasse mir die Haare schneiden."],
    ["jemanden etwas machen lassen","to let someone do something","Meine Eltern lassen mich nicht ausgehen."],
    ["etwas liegen lassen","to leave something behind","Ich habe meinen Schirm im Bus liegen lassen."],
    ["Lass das!","Stop that!","Lass das, bitte!"],
    ["Lass uns …","Let's …","Lass uns ins Kino gehen!"],
    ["Das lässt sich machen.","That can be done.","Kein Problem, das lässt sich machen."]
  ],
  scene:"Listen. Two friends, Jakob and Lina, meet in town. Listen for all the forms of lassen.",
  speakers:{A:"Lina",B:"Jakob"},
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
    {title:"Have something done",
     say:["Lassen plus infinitive: someone else does it for you. Ich lasse mein Fahrrad reparieren: I'm having my bike repaired. With your own body, add mir: Ich lasse mir die Haare schneiden."],
     ex:[["Ich lasse mein Auto reparieren.","I'm having my car repaired."],["Sie lässt sich die Haare schneiden.","She's getting her hair cut."],["Wir lassen die Pizza liefern.","We're having the pizza delivered."]]},
    {title:"Let, allow and leave",
     say:["Lassen also means to let or allow: Meine Eltern lassen mich nicht ausgehen. Lass mich schlafen! And to leave something somewhere: Ich lasse mein Handy zu Hause. Ich habe den Schirm im Bus liegen lassen."],
     ex:[["Lass mich bitte schlafen!","Please let me sleep!"],["Ich lasse den Hund im Garten.","I leave the dog in the garden."],["Lass mich in Ruhe!","Leave me alone!"]]},
    {title:"Lass uns, and the Perfekt",
     say:["Lass uns plus infinitive is a friendly suggestion: Lass uns gehen! Let's go!",
          "In the Perfekt, lassen with another verb uses the infinitive, not gelassen: Ich habe mein Auto reparieren lassen. Ich habe das Handy liegen lassen."],
     ex:[["Lass uns einen Kaffee trinken!","Let's have a coffee!"],["Ich habe mir die Haare schneiden lassen.","I got my hair cut."]]}
  ],
  decideIntro:"Listen and decide: does the person do it themselves, or does someone else do it? Decide in the pause.",
  decide:[
    ["Ich repariere mein Auto.","Themselves."],
    ["Ich lasse mein Auto reparieren.","Someone else."],
    ["Er schneidet sich die Haare.","Himself."],
    ["Er lässt sich die Haare schneiden.","Someone else: the hairdresser."],
    ["Wir lassen das Haus putzen.","Someone else."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["I'm having my car repaired.","Ich lasse mein Auto reparieren."],
    ["I got my hair cut.","Ich habe mir die Haare schneiden lassen."],
    ["Let's go to the cinema! (du)","Lass uns ins Kino gehen!"],
    ["Leave me alone! (du)","Lass mich in Ruhe!"],
    ["I left my umbrella on the bus.","Ich habe meinen Schirm im Bus liegen lassen."]
  ],
  repeat:[
    ["Hast du dir die Haare schneiden lassen?","Did you get your hair cut?"],
    ["Ich lasse mein Fahrrad reparieren.","I'm having my bike repaired."],
    ["Ich habe mein Handy im Café liegen lassen.","I left my phone in the café."],
    ["Meine Schwester lässt mich nie schlafen.","My sister never lets me sleep."],
    ["Lass uns einen Kaffee trinken.","Let's have a coffee."]
  ],
  outro:[
    "Great! Lassen: have something done, let someone do something, leave something somewhere, and lass uns for suggestions. In the Perfekt: habe … machen lassen.",
    "Say out loud three things you have done by others, and three things your family or friends let you do or don't let you do. Then take the quiz."
  ],
  quiz:[
    {q:"'I'm having my car repaired':",o:["Ich repariere mein Auto.","Ich lasse mein Auto reparieren.","Ich lasse mein Auto zu reparieren."],a:1,why:"lassen + infinitive, no zu."},
    {q:"Perfekt: Ich habe mir die Haare schneiden ___.",o:["gelassen","lassen","lässt"],a:1,why:"With another verb: infinitive lassen."},
    {q:"What is Jakob having repaired?",o:["His car","His bike","His phone"],a:1,why:"Heute lasse ich mein Fahrrad reparieren."},
    {q:"Where did Lina leave her phone?",o:["On the bus","In the café","At home"],a:1,why:"Ich habe es im Café liegen lassen."},
    {q:"'Lass uns gehen!' means…",o:["Let us go! (Let's go!)","Leave us!","Let them go!"],a:0,why:"lass uns = let's."},
    {say:"Say in German: I'm having my car repaired.",de:"Ich lasse mein Auto reparieren."}
  ]
},
{
  id:"g-b1-n-deklination", n:13, level:"B1", kind:"grammar", title:"Den Kollegen, dem Studenten: die n-Deklination", en:"Weak masculine nouns (n-declension)", topic:"Grammar · Nouns",
  intro:[
    "Hello! Today: a small group of masculine nouns that add n or en in every case except the nominative. Der Kollege, but ich frage den Kollegen. Der Student, but ich helfe dem Studenten.",
    "It's a detail, but it's on every B1 grammar list, and getting it right makes you sound much more precise."
  ],
  vocab:[
    ["der Kollege, den Kollegen","the colleague","Ich frage meinen Kollegen."],
    ["der Student, dem Studenten","the student","Der Professor hilft dem Studenten."],
    ["der Kunde, den Kunden","the customer","Wir rufen den Kunden an."],
    ["der Nachbar, den Nachbarn","the neighbour","Kennst du unseren Nachbarn?"],
    ["der Mensch, den Menschen","the person, human","Ich mag diesen Menschen."],
    ["der Herr, Herrn","the gentleman, Mr","Ich spreche mit Herrn Müller."],
    ["der Junge, der Name","the boy, the name","Wie war noch mal der Name des Jungen?"]
  ],
  scene:"Listen. At a company, Frau Klein gives instructions to her new assistant, Paul. Listen for the extra n on the nouns.",
  speakers:{A:"Frau Klein",B:"Paul"},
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
    {title:"Which nouns?",
     say:["Mostly masculine nouns for people and animals that end in e: der Kollege, der Kunde, der Junge, der Löwe. Nouns from Latin or Greek ending in ent, ant, ist, at, oge: der Student, der Praktikant, der Polizist, der Soldat, der Biologe.",
          "And a few others: der Mensch, der Herr, der Nachbar, der Bauer."],
     ex:[["der Kollege, der Kunde, der Junge","colleague, customer, boy"],["der Student, der Praktikant, der Polizist","student, intern, police officer"],["der Mensch, der Herr, der Nachbar","person, gentleman, neighbour"]]},
    {title:"N in every case but the nominative",
     say:["Nominative: der Kollege. Accusative: den Kollegen. Dative: dem Kollegen. Genitive: des Kollegen. Plural: die Kollegen. Only the nominative singular has no n.",
          "Herr becomes Herrn: Ich spreche mit Herrn Müller. Das ist der Brief für Herrn Schmidt."],
     ex:[["Ich frage den Kollegen.","I ask the colleague."],["Ich helfe dem Studenten.","I help the student."],["Ich rufe Herrn Schmidt an.","I'm calling Mr Schmidt."]]},
    {title:"A few special ones",
     say:["Some nouns add an s in the genitive too: der Name, des Namens. Der Gedanke, des Gedankens. Das Herz is neuter but also special: das Herz, dem Herzen, des Herzens."],
     ex:[["Wie ist der Name des Jungen?","What's the boy's name?"],["trotz des Namens","despite the name"]]}
  ],
  decideIntro:"Listen and decide: is the sentence correct, or is an n missing? Decide in the pause.",
  decide:[
    ["Ich frage den Kollegen.","Correct."],
    ["Ich helfe dem Student.","Missing n: dem Studenten."],
    ["Der Kunde ist zufrieden.","Correct: nominative, no n."],
    ["Ich rufe Herr Schmidt an.","Missing n: Herrn Schmidt."],
    ["Kennst du den Nachbarn?","Correct."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["I'm asking my colleague.","Ich frage meinen Kollegen."],
    ["The professor helps the student.","Der Professor hilft dem Studenten."],
    ["I'm calling Mr Schmidt.","Ich rufe Herrn Schmidt an."],
    ["Do you know our neighbour? (du)","Kennst du unseren Nachbarn?"],
    ["What's the boy's name?","Wie ist der Name des Jungen?"]
  ],
  repeat:[
    ["Können Sie bitte Herrn Schmidt anrufen?","Can you please call Mr Schmidt?"],
    ["Was soll ich dem Kunden sagen?","What should I tell the customer?"],
    ["Fragen Sie bitte den Kollegen aus der IT.","Please ask the colleague from IT."],
    ["Wie ist der Name des Praktikanten?","What is the intern's name?"],
    ["Er kennt hier noch keinen Menschen.","He doesn't know anyone here yet."]
  ],
  outro:[
    "Very good! The n-declension: masculine people in e, words in ent, ant, ist, plus Mensch, Herr and Nachbar. N everywhere except the nominative singular.",
    "Describe your colleagues or classmates out loud: who you help, who you ask, who you call. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Ich helfe dem ___.",o:["Student","Studenten","Studentes"],a:1,why:"n-declension: dem Studenten."},
    {q:"Complete: Ich rufe ___ Müller an.",o:["Herr","Herrn","Herren"],a:1,why:"Herr → Herrn."},
    {q:"Who is Herr Schmidt?",o:["A colleague","An important customer","The neighbour"],a:1,why:"Er ist ein wichtiger Kunde."},
    {q:"Where is the intern from?",o:["Cologne","Munich","Berlin"],a:0,why:"Ein Student aus Köln."},
    {q:"Which noun is NOT in the n-declension?",o:["der Kollege","der Lehrer","der Polizist"],a:1,why:"der Lehrer, den Lehrer: normal."},
    {say:"Say in German: I'm asking my colleague.",de:"Ich frage meinen Kollegen."}
  ]
},
{
  id:"g-b1-wortbildung", n:14, level:"B1", kind:"grammar", title:"Freiheit, Zeitung, unmöglich: Wörter bilden", en:"Word formation: -ung, -heit, -keit, un-, -los, -bar", topic:"Grammar · Vocabulary",
  intro:[
    "Hello! Today a class that multiplies your vocabulary: word formation. If you know frei, you know die Freiheit. If you know möglich, you know unmöglich. If you know lesen, you know lesbar.",
    "We'll learn the most important endings and prefixes, and a bonus: the gender of the new noun is often clear from the ending."
  ],
  vocab:[
    ["-ung (die)","verb to noun","wohnen, die Wohnung"],
    ["-heit, -keit (die)","adjective to noun","frei, die Freiheit; möglich, die Möglichkeit"],
    ["un-","not","freundlich, unfreundlich"],
    ["-los","without","arbeitslos, kostenlos"],
    ["-bar","can be done","essbar, machbar"],
    ["-lich, -ig","noun to adjective","der Freund, freundlich; die Lust, lustig"],
    ["-er (der)","the person who does it","lesen, der Leser"]
  ],
  scene:"Listen. In a podcast, two hosts, Mia and Jonas, talk about what makes people happy. Listen for words made with -ung, -heit, -keit, un-, -los and -bar.",
  speakers:{A:"Mia",B:"Jonas"},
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
    {title:"Nouns: -ung, -heit, -keit, -er",
     say:["From verbs, with ung: wohnen, die Wohnung; erfahren, die Erfahrung; zeichnen, die Zeichnung. All ung nouns are feminine.",
          "From adjectives, with heit or keit: frei, die Freiheit; gesund, die Gesundheit; möglich, die Möglichkeit; dankbar, die Dankbarkeit. Keit usually follows lich, ig and bar. All are feminine.",
          "The person who does something: er. Lesen, der Leser; hören, der Hörer. For a woman: die Leserin."],
     ex:[["die Wohnung, die Erfahrung, die Zeichnung","flat, experience, drawing"],["die Freiheit, die Gesundheit","freedom, health"],["die Möglichkeit, die Freundlichkeit","possibility, kindness"]]},
    {title:"Adjectives: un-, -los, -bar, -lich, -ig",
     say:["Un makes the opposite: zufrieden, unzufrieden; möglich, unmöglich. Los means without: arbeitslos, kostenlos, sinnlos. Bar means it can be done: essbar, machbar, lesbar.",
          "Lich and ig turn nouns into adjectives: der Freund, freundlich; die Lust, lustig; der Sinn, sinnvoll is another one, with voll, full of."],
     ex:[["unzufrieden, unglücklich","unhappy"],["arbeitslos, kostenlos","unemployed, free of charge"],["machbar, essbar","doable, edible"]]},
    {title:"Gender for free",
     say:["Endings tell you the gender: ung, heit, keit, schaft, ion and tät are always feminine. Die Zeitung, die Freundschaft, die Information, die Universität. Er for people is masculine, chen and lein are neuter."],
     ex:[["die Freundschaft, die Nation, die Qualität","friendship, nation, quality"],["das Mädchen, das Brötchen","girl, bread roll"]]}
  ],
  decideIntro:"Listen and decide: is the word a noun, or an adjective? Decide in the pause.",
  decide:[
    ["Freiheit","A noun: die Freiheit."],
    ["kostenlos","An adjective."],
    ["Erfahrung","A noun: die Erfahrung."],
    ["machbar","An adjective."],
    ["Möglichkeit","A noun: die Möglichkeit."],
    ["unfreundlich","An adjective."]
  ],
  produceIntro:"Your turn. Make the new word.",
  produce:[
    ["frei, the noun","die Freiheit"],
    ["möglich, the noun","die Möglichkeit"],
    ["wohnen, the noun","die Wohnung"],
    ["zufrieden, the opposite","unzufrieden"],
    ["Arbeit, without it","arbeitslos"]
  ],
  repeat:[
    ["Freiheit ist das Wichtigste.","Freedom is the most important thing."],
    ["Viele Menschen sind unzufrieden.","Many people are dissatisfied."],
    ["Arbeitslosigkeit macht unglücklich.","Unemployment makes people unhappy."],
    ["Freundschaft und Dankbarkeit sind wichtiger.","Friendship and gratitude are more important."],
    ["Das ist für jeden machbar.","That's doable for everyone."]
  ],
  outro:[
    "Excellent! Ung, heit, keit for feminine nouns; er for people; un for the opposite; los for without; bar for can be done.",
    "Next time you learn a new adjective, try to build its noun too. Now say out loud what happiness means to you, with five words from today. Then take the quiz."
  ],
  quiz:[
    {q:"Noun of 'gesund':",o:["die Gesundung","die Gesundheit","die Gesundkeit"],a:1,why:"gesund + heit."},
    {q:"Noun of 'möglich':",o:["die Möglichheit","die Möglichkeit","die Möglichung"],a:1,why:"-lich + keit."},
    {q:"What gender are all nouns ending in -ung?",o:["der","die","das"],a:1,why:"-ung is always feminine."},
    {q:"According to the podcast, what is more important than money above a certain limit?",o:["Work","Friendship and gratitude","Freedom"],a:1,why:"Danach sind Freundschaft und Dankbarkeit wichtiger."},
    {q:"'kostenlos' means…",o:["expensive","free of charge","priceless"],a:1,why:"Kosten + los = without cost."},
    {say:"Say the noun of 'frei', with its article.",de:"die Freiheit"}
  ]
},
{
  id:"g-b1-brauchen", n:15, level:"B1", kind:"grammar", title:"Du brauchst nicht zu kommen: brauchen, müssen und dürfen", en:"Don't have to vs mustn't: nicht brauchen zu", topic:"Grammar · Verbs",
  intro:[
    "Hello! Today a classic trap. In English, you mustn't means it's forbidden. But du musst nicht in German means you don't have to.",
    "We'll sort out müssen, nicht müssen, nicht dürfen and the very common alternative nicht brauchen zu, plus nur brauchen zu, you only need to."
  ],
  vocab:[
    ["müssen","must, have to","Ich muss morgen arbeiten."],
    ["nicht müssen","not have to","Du musst nicht kommen."],
    ["nicht brauchen zu","not need to","Du brauchst nicht zu kommen."],
    ["nicht dürfen","must not, not be allowed","Hier darf man nicht parken."],
    ["nur brauchen zu","only need to","Du brauchst nur anzurufen."],
    ["kein … brauchen","not need any","Du brauchst keine Angst zu haben."]
  ],
  scene:"Listen. A new employee, Lars, asks his team leader, Frau Hoffmann, about the rules on his first day. Listen for müssen, dürfen and brauchen.",
  speakers:{A:"Lars",B:"Frau Hoffmann"},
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
    {title:"Müssen nicht: no obligation",
     say:["Du musst nicht kommen means you don't have to come, it's not necessary. It does not mean it's forbidden. This is the opposite of English mustn't, so be careful."],
     ex:[["Du musst nicht kommen.","You don't have to come."],["Sie müssen nicht um acht da sein.","You don't have to be here at eight."]]},
    {title:"Nicht dürfen: forbidden",
     say:["To say something is forbidden, use nicht dürfen: Hier darf man nicht parken. You mustn't park here. Im Serverraum dürfen Sie nicht essen."],
     ex:[["Hier darf man nicht rauchen.","You mustn't smoke here."],["Du darfst das niemandem sagen.","You mustn't tell anyone."]]},
    {title:"Nicht brauchen zu and nur brauchen zu",
     say:["Nicht brauchen plus zu plus infinitive is a very common alternative to nicht müssen: Du brauchst nicht zu kommen. With a noun: Sie brauchen keinen Anzug zu tragen.",
          "Nur brauchen zu means you only need to: Sie brauchen nur anzurufen. In everyday speech, many Germans drop the zu: Du brauchst nicht kommen. You'll hear it, but the standard form has zu."],
     ex:[["Du brauchst nicht zu warten.","You don't need to wait."],["Sie brauchen nur anzurufen.","You only need to call."],["Du brauchst keine Angst zu haben.","You don't need to be afraid."]]}
  ],
  decideIntro:"Listen and decide: is it forbidden, or just not necessary? Decide in the pause.",
  decide:[
    ["Du musst nicht kommen.","Not necessary."],
    ["Du darfst nicht kommen.","Forbidden."],
    ["Sie brauchen keinen Anzug zu tragen.","Not necessary."],
    ["Hier darf man nicht fotografieren.","Forbidden."],
    ["Ihr braucht nicht zu warten.","Not necessary."],
    ["Man darf hier nicht schwimmen.","Forbidden."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["You don't need to come. (du, brauchen)","Du brauchst nicht zu kommen."],
    ["You mustn't park here. (man)","Hier darf man nicht parken."],
    ["You only need to call. (Sie)","Sie brauchen nur anzurufen."],
    ["You don't need to be afraid. (du)","Du brauchst keine Angst zu haben."],
    ["I don't have to work tomorrow.","Ich muss morgen nicht arbeiten."]
  ],
  repeat:[
    ["Das müssen Sie nicht.","You don't have to."],
    ["Sie brauchen keinen Anzug zu tragen.","You don't need to wear a suit."],
    ["Im Serverraum dürfen Sie nicht essen.","You mustn't eat in the server room."],
    ["Sie brauchen nur kurz anzurufen.","You only need to call briefly."],
    ["Sie brauchen keine Angst zu haben.","You don't need to be afraid."]
  ],
  outro:[
    "Well done! Nicht müssen and nicht brauchen zu: not necessary. Nicht dürfen: forbidden. Nur brauchen zu: you only need to.",
    "Explain the rules at your workplace or school out loud: three things you don't have to do, and three things you mustn't do. Then take the quiz."
  ],
  quiz:[
    {q:"'Du musst nicht kommen' means…",o:["You mustn't come.","You don't have to come.","You must come."],a:1,why:"nicht müssen = not necessary."},
    {q:"'You mustn't smoke here':",o:["Hier musst du nicht rauchen.","Hier darfst du nicht rauchen.","Hier brauchst du nicht zu rauchen."],a:1,why:"Forbidden: nicht dürfen."},
    {q:"When does Lars need to be in the office?",o:["At eight","By ten","At nine"],a:1,why:"Sie brauchen erst um zehn da zu sein."},
    {q:"Where is eating forbidden?",o:["At the desk","In the server room","In the kitchen"],a:1,why:"Im Serverraum dürfen Sie nicht essen."},
    {q:"Complete: Sie brauchen nur ___.",o:["anrufen","anzurufen","zu anrufen"],a:1,why:"brauchen + zu; separable: anzurufen."},
    {say:"Say in German: You don't need to be afraid. (du)",de:"Du brauchst keine Angst zu haben."}
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_B1);
if (typeof module !== "undefined") module.exports = GRAMMAR_B1;
