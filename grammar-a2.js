/* A2 grammar classes (the rest of the A2 inventory; see grammar-classes.js for the format). */
const GRAMMAR_A2 = [
{
  id:"g-a2-modal-praet", n:2, level:"A2", kind:"grammar", title:"Ich musste, ich konnte: Modalverben im Präteritum", en:"Modal verbs in the past", topic:"Grammar · Past tense",
  intro:[
    "Hello, I'm Frau Weber. Today: modal verbs in the past. I had to, I could, I wanted to.",
    "Like war and hatte, modal verbs use a short past form, even in conversation: ich musste, ich konnte, ich wollte, ich durfte, ich sollte. And the good news: they lose their umlaut."
  ],
  vocab:[
    ["müssen, ich musste","had to","Ich musste lange arbeiten."],
    ["können, ich konnte","could, was able to","Ich konnte nicht schlafen."],
    ["wollen, ich wollte","wanted to","Wir wollten ins Kino gehen."],
    ["dürfen, ich durfte","was allowed to","Als Kind durfte ich nicht fernsehen."],
    ["sollen, ich sollte","was supposed to","Ich sollte um acht da sein."],
    ["mögen, ich mochte","liked","Ich mochte die Schule nicht."]
  ],
  scene:"Listen. Two friends, Hanna and Daniel, talk about their childhood. Listen for musste, konnte, durfte and wollte.",
  speakers:{A:"Hanna",B:"Daniel"},
  dialogue:[
    ["A","Was durftest du als Kind nicht machen?","What weren't you allowed to do as a child?"],
    ["B","Ich durfte nie lange fernsehen. Höchstens eine Stunde am Tag.","I was never allowed to watch TV for long. One hour a day at most."],
    ["A","Bei uns war das genauso. Und ich musste jeden Samstag mein Zimmer aufräumen.","It was the same at our place. And I had to tidy my room every Saturday."],
    ["B","Ich musste immer meiner Mutter im Garten helfen. Das mochte ich gar nicht.","I always had to help my mother in the garden. I didn't like that at all."],
    ["A","Was wolltest du als Kind werden?","What did you want to be as a child?"],
    ["B","Ich wollte Pilot werden. Aber ich konnte nicht gut sehen, ich brauchte eine Brille.","I wanted to be a pilot. But I couldn't see well, I needed glasses."],
    ["A","Ich wollte Tierärztin werden. Ich konnte aber kein Blut sehen!","I wanted to be a vet. But I couldn't stand the sight of blood!"],
    ["B","Und dann? Was hast du studiert?","And then? What did you study?"],
    ["A","Meine Eltern sagten, ich sollte etwas Praktisches studieren. Also habe ich Informatik gemacht.","My parents said I should study something practical. So I did computer science."],
    ["B","Und heute? Bist du zufrieden?","And today? Are you happy?"],
    ["A","Ja, sehr. Aber manchmal denke ich: Ich wollte doch eigentlich mit Tieren arbeiten!","Yes, very. But sometimes I think: I actually wanted to work with animals!"]
  ],
  points:[
    {title:"Forms: stem plus -te, no umlaut",
     say:["The past of modal verbs is the stem without umlaut plus t e: müssen, ich musste; können, ich konnte; dürfen, ich durfte; wollen, ich wollte; sollen, ich sollte. Mögen becomes ich mochte.",
          "The endings: ich musste, du musstest, er musste, wir mussten, ihr musstet, sie mussten. Ich and er are the same."],
     ex:[["ich konnte, du konntest, sie konnte","I could, you could, she could"],["wir mussten, ihr musstet, sie mussten","we had to, you had to, they had to"]]},
    {title:"Why not the Perfekt?",
     say:["For most verbs, you use the Perfekt when you talk. But modal verbs, like sein and haben, prefer the short past form. Ich musste arbeiten sounds natural. Ich habe arbeiten müssen is correct, but heavy."],
     ex:[["Ich musste gestern lange arbeiten.","I had to work late yesterday."],["Wir konnten nicht kommen.","We couldn't come."],["Er wollte nicht mitkommen.","He didn't want to come along."]]},
    {title:"Careful: konnte and könnte",
     say:["Listen closely: konnte without umlaut is the past, I could. Könnte with umlaut means I could, maybe, now: a polite or hypothetical form. Ich konnte nicht schlafen: I couldn't sleep last night. Ich könnte morgen kommen: I could come tomorrow."],
     ex:[["Ich konnte nicht kommen.","I couldn't come. (past)"],["Ich könnte morgen kommen.","I could come tomorrow."],["Ich musste gehen. Ich müsste gehen.","I had to go. I ought to go."]]}
  ],
  decideIntro:"Listen and decide: is it about now, or about the past? Listen for the vowel. Decide in the pause.",
  decide:[
    ["Ich muss arbeiten.","Now: muss."],
    ["Ich musste arbeiten.","Past: musste."],
    ["Wir konnten nicht schlafen.","Past: konnten."],
    ["Wir können nicht schlafen.","Now: können."],
    ["Sie wollte Ärztin werden.","Past: wollte."],
    ["Er darf nicht mitkommen.","Now: darf."]
  ],
  produceIntro:"Your turn. Say it in German, in the past.",
  produce:[
    ["I had to work yesterday.","Ich musste gestern arbeiten."],
    ["I couldn't sleep.","Ich konnte nicht schlafen."],
    ["As a child I wanted to be a pilot.","Als Kind wollte ich Pilot werden."],
    ["We weren't allowed to watch TV.","Wir durften nicht fernsehen."],
    ["What did you want to be? (du)","Was wolltest du werden?"]
  ],
  repeat:[
    ["Ich durfte nie lange fernsehen.","I was never allowed to watch TV for long."],
    ["Ich musste mein Zimmer aufräumen.","I had to tidy my room."],
    ["Was wolltest du als Kind werden?","What did you want to be as a child?"],
    ["Ich konnte nicht gut sehen.","I couldn't see well."],
    ["Das mochte ich gar nicht.","I didn't like that at all."]
  ],
  outro:[
    "Very good! Modal verbs in the past: stem without umlaut plus t e. Musste, konnte, durfte, wollte, sollte, mochte.",
    "Tell me about your childhood out loud: what you had to do, what you weren't allowed to do, and what you wanted to be. Then take the quiz."
  ],
  quiz:[
    {q:"Past of 'ich kann':",o:["ich könnte","ich konnte","ich kannte"],a:1,why:"können → konnte, without umlaut."},
    {q:"Complete: Gestern ___ ich lange arbeiten.",o:["muss","musste","müsste"],a:1,why:"Past: musste."},
    {q:"What did Daniel want to be?",o:["A vet","A pilot","A doctor"],a:1,why:"Ich wollte Pilot werden."},
    {q:"Why didn't Hanna become a vet?",o:["She couldn't stand the sight of blood","Her parents said no","She didn't like animals"],a:0,why:"Ich konnte aber kein Blut sehen!"},
    {q:"'Ich könnte morgen kommen' is about…",o:["the past","a possibility now or later"],a:1,why:"könnte with umlaut = Konjunktiv II, a possibility."},
    {say:"Say in German: I couldn't sleep.",de:"Ich konnte nicht schlafen."}
  ]
},
{
  id:"g-a2-dativ-verben", n:3, level:"A2", kind:"grammar", title:"Wem? Dativ, Dativpronomen und Verben mit Dativ", en:"The dative: articles, pronouns and dative verbs", topic:"Grammar · Cases",
  intro:[
    "Hello! Today we look at the dative case more closely. It answers the question wem, to whom or for whom.",
    "You'll learn the dative articles, the pronouns mir, dir, ihm, ihr, and some very common verbs that always need the dative: helfen, gefallen, gehören, danken, schmecken and passen."
  ],
  vocab:[
    ["mir, dir","to me, to you","Kannst du mir helfen?"],
    ["ihm, ihr","to him, to her","Ich gebe ihm das Buch."],
    ["uns, euch, ihnen, Ihnen","to us, to you, to them, to you (polite)","Das gehört uns."],
    ["helfen","to help (dative)","Ich helfe meinem Bruder."],
    ["gefallen","to please, to like","Die Jacke gefällt mir."],
    ["gehören","to belong to","Das Auto gehört meiner Mutter."],
    ["schmecken","to taste (good)","Schmeckt es dir?"],
    ["geben, schenken","to give (someone: dative, something: accusative)","Ich schenke meiner Freundin Blumen."]
  ],
  scene:"Listen. Moritz is shopping for a birthday present with his sister Lea. Listen for mir, dir, ihm, ihr and the dative articles.",
  speakers:{A:"Moritz",B:"Lea"},
  dialogue:[
    ["A","Lea, kannst du mir helfen? Ich brauche ein Geschenk für Papa.","Lea, can you help me? I need a present for Dad."],
    ["B","Klar. Was schenkst du ihm denn?","Sure. What are you giving him?"],
    ["A","Keine Ahnung. Was gefällt ihm?","No idea. What does he like?"],
    ["B","Ihm gefallen Bücher über Geschichte. Und er kocht gern.","He likes history books. And he likes cooking."],
    ["A","Gute Idee! Dann schenke ich ihm ein Kochbuch. Und was schenkst du Mama zum Geburtstag?","Good idea! Then I'll give him a cookbook. And what are you giving Mum for her birthday?"],
    ["B","Ich schenke ihr einen Schal. Schau mal, gefällt dir der blaue?","I'm giving her a scarf. Look, do you like the blue one?"],
    ["A","Der gefällt mir sehr gut. Aber ist er nicht zu teuer?","I like it very much. But isn't it too expensive?"],
    ["B","Nein, er ist im Angebot. Wem gehört eigentlich die Tasche da? Ist das deine?","No, it's on sale. Who does that bag belong to, by the way? Is it yours?"],
    ["A","Nein, die gehört der Frau dort. Entschuldigung, gehört Ihnen die Tasche?","No, it belongs to the woman over there. Excuse me, does this bag belong to you?"],
    ["B","Und jetzt gehen wir Kuchen essen. Ich lade dich ein!","And now let's go and eat some cake. My treat!"],
    ["A","Danke, das ist nett von dir!","Thanks, that's nice of you!"]
  ],
  points:[
    {title:"Dative articles",
     say:["In the dative, der becomes dem, die becomes der, das becomes dem, and the plural becomes den, with an extra n on the noun. With ein and possessives: einem, einer, einem; meinem, meiner, meinen.",
          "Ich helfe dem Mann, der Frau, dem Kind, den Kindern."],
     ex:[["Ich helfe meinem Bruder.","I help my brother."],["Das gehört der Frau dort.","That belongs to the woman over there."],["Er gibt den Kindern Schokolade.","He gives the children chocolate."]]},
    {title:"Dative pronouns",
     say:["Mir, dir, ihm, ihr, ihm, uns, euch, ihnen, and polite Ihnen. You'll hear them constantly: Wie geht es dir? Es geht mir gut. Kannst du mir helfen?"],
     ex:[["Wie geht es Ihnen?","How are you? (polite)"],["Das schmeckt mir.","I like the taste."],["Ich gebe es ihm.","I'll give it to him."]]},
    {title:"Dative verbs and gefallen",
     say:["Some verbs always take the dative: helfen, danken, gehören, gefallen, schmecken, passen, gratulieren. And verbs of giving have two objects: the person in the dative, the thing in the accusative. Ich schenke meiner Mutter einen Schal.",
          "Gefallen works backwards compared with English: Die Jacke gefällt mir. Literally: the jacket pleases me. So the thing is the subject, and the person is in the dative."],
     ex:[["Die Jacke gefällt mir.","I like the jacket."],["Die Schuhe gefallen mir.","I like the shoes."],["Ich danke dir!","Thank you!"]]}
  ],
  decideIntro:"Listen and decide: who receives something, or who is helped? Decide in the pause.",
  decide:[
    ["Ich gebe dem Lehrer das Buch.","The teacher receives the book: dem Lehrer."],
    ["Sie hilft ihrer Mutter.","Her mother is helped: ihrer Mutter."],
    ["Das Kleid gefällt ihr.","She likes the dress: ihr."],
    ["Er schenkt seiner Frau Blumen.","His wife receives flowers."],
    ["Das Auto gehört meinem Vater.","My father owns the car."],
    ["Schmeckt dir die Suppe?","You: do you like the soup?"]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["Can you help me? (du)","Kannst du mir helfen?"],
    ["I like the jacket.","Die Jacke gefällt mir."],
    ["The car belongs to my mother.","Das Auto gehört meiner Mutter."],
    ["I'm giving him a book.","Ich schenke ihm ein Buch."],
    ["How are you? (polite)","Wie geht es Ihnen?"]
  ],
  repeat:[
    ["Kannst du mir helfen?","Can you help me?"],
    ["Was schenkst du ihm?","What are you giving him?"],
    ["Der Schal gefällt mir sehr gut.","I like the scarf very much."],
    ["Gehört Ihnen die Tasche?","Does this bag belong to you?"],
    ["Das ist nett von dir!","That's nice of you!"]
  ],
  outro:[
    "Wonderful! Dative: dem, der, dem, den. Pronouns: mir, dir, ihm, ihr, uns, euch, ihnen. And dative verbs like helfen, gefallen and gehören.",
    "Say out loud what you'll give three people for their birthday, and why. Ich schenke meiner … Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Ich helfe ___ Bruder.",o:["mein","meinen","meinem"],a:2,why:"helfen + dative: meinem."},
    {q:"'I like the shoes' is…",o:["Ich gefalle die Schuhe.","Die Schuhe gefallen mir.","Mir gefällt die Schuhe."],a:1,why:"The thing is the subject: die Schuhe gefallen mir."},
    {q:"What does Moritz give his dad?",o:["A scarf","A cookbook","A history book"],a:1,why:"Dann schenke ich ihm ein Kochbuch."},
    {q:"Complete: Wie geht es ___? (polite)",o:["Sie","Ihnen","Ihr"],a:1,why:"Dative polite: Ihnen."},
    {q:"Complete: Das Auto gehört ___ Frau.",o:["die","der","den"],a:1,why:"Dative feminine: der."},
    {say:"Say in German: Can you help me? (du)",de:"Kannst du mir helfen?"}
  ]
},
{
  id:"g-a2-praep-dat-akk", n:4, level:"A2", kind:"grammar", title:"Mit dem Bus, für dich: Präpositionen mit Dativ und Akkusativ", en:"Prepositions with the dative and the accusative", topic:"Grammar · Prepositions",
  intro:[
    "Hello! Many German prepositions always take the same case. Today you'll learn the two groups by heart, through sound.",
    "Dative: aus, bei, mit, nach, seit, von, zu. Accusative: durch, für, gegen, ohne, um. Many Germans learned these as little songs at school. Listen and repeat them a few times."
  ],
  vocab:[
    ["mit dem Bus","by bus, with","Ich fahre mit dem Bus."],
    ["von meiner Mutter","from my mother","Das Geschenk ist von meiner Mutter."],
    ["zum Arzt, zur Arbeit","to the doctor, to work","Ich gehe zur Arbeit."],
    ["bei der Arbeit","at work","Ich bin bei der Arbeit."],
    ["für dich","for you","Das ist für dich."],
    ["ohne Zucker","without sugar","Kaffee ohne Zucker, bitte."],
    ["durch den Park","through the park","Wir gehen durch den Park."],
    ["um die Ecke","around the corner","Der Bäcker ist um die Ecke."]
  ],
  scene:"Listen. Felix describes his way to work to a new colleague, Aylin. Listen to the prepositions and the articles after them.",
  speakers:{A:"Aylin",B:"Felix"},
  dialogue:[
    ["A","Wie kommst du eigentlich zur Arbeit?","How do you actually get to work?"],
    ["B","Meistens mit dem Fahrrad. Ich fahre durch den Park und dann am Fluss entlang.","Mostly by bike. I ride through the park and then along the river."],
    ["A","Auch im Winter?","In winter too?"],
    ["B","Nein, im Winter fahre ich mit der U-Bahn. Ohne Handschuhe ist es zu kalt!","No, in winter I take the underground. Without gloves it's too cold!"],
    ["A","Ich komme mit dem Auto. Aber ich stehe jeden Morgen im Stau, seit einem Monat.","I come by car. But I've been stuck in traffic every morning for a month."],
    ["B","Warum fährst du nicht mit dem Zug?","Why don't you go by train?"],
    ["A","Vom Bahnhof zum Büro ist es zu weit.","From the station to the office it's too far."],
    ["B","Nimm doch ein Fahrrad mit! Ich habe ein altes Fahrrad für dich. Es ist von meinem Bruder.","Take a bike with you! I have an old bike for you. It's from my brother."],
    ["A","Wirklich? Für mich? Danke! Ich habe nichts gegen Radfahren.","Really? For me? Thanks! I've got nothing against cycling."],
    ["B","Super. Ich bringe es morgen nach der Arbeit zu dir.","Great. I'll bring it to your place tomorrow after work."]
  ],
  points:[
    {title:"Always dative",
     say:["Aus, bei, mit, nach, seit, von, zu. These always take the dative. Mit dem Bus, mit der U-Bahn, seit einem Monat, nach der Arbeit, von meinem Bruder.",
          "Short forms you'll hear all the time: zu dem becomes zum, zu der becomes zur, von dem becomes vom, bei dem becomes beim."],
     ex:[["mit dem Fahrrad","by bike"],["seit einer Woche","for a week"],["vom Bahnhof zum Büro","from the station to the office"],["beim Arzt","at the doctor's"]]},
    {title:"Always accusative",
     say:["Durch, für, gegen, ohne, um. These always take the accusative. Durch den Park, für dich, ohne Handschuhe, gegen den Wind, um die Ecke."],
     ex:[["Das ist für meinen Vater.","That's for my father."],["Ich trinke Kaffee ohne Milch.","I drink coffee without milk."],["Wir laufen durch den Wald.","We walk through the forest."]]},
    {title:"Pronouns after prepositions",
     say:["The pronouns follow the same rule: mit mir, bei dir, von ihm, zu ihr, but für mich, ohne dich, gegen ihn."],
     ex:[["Kommst du mit mir?","Are you coming with me?"],["Das ist für dich.","That's for you."],["Ohne ihn gehe ich nicht.","I'm not going without him."]]}
  ],
  decideIntro:"Listen and decide: is the preposition followed by the dative, or by the accusative? Decide in the pause.",
  decide:[
    ["mit dem Zug","Dative: mit dem."],
    ["für den Zug","Accusative: für den."],
    ["ohne meinen Bruder","Accusative: ohne meinen."],
    ["mit meinem Bruder","Dative: mit meinem."],
    ["durch die Stadt","Accusative: durch die."],
    ["seit einem Jahr","Dative: seit einem."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["I go to work by bus.","Ich fahre mit dem Bus zur Arbeit."],
    ["That's for you. (du)","Das ist für dich."],
    ["Coffee without sugar, please.","Kaffee ohne Zucker, bitte."],
    ["I've been living here for a year.","Ich wohne seit einem Jahr hier."],
    ["The present is from my mother.","Das Geschenk ist von meiner Mutter."]
  ],
  repeat:[
    ["aus, bei, mit, nach, seit, von, zu","dative prepositions"],
    ["durch, für, gegen, ohne, um","accusative prepositions"],
    ["Ich fahre durch den Park.","I ride through the park."],
    ["Im Winter fahre ich mit der U-Bahn.","In winter I take the underground."],
    ["Ich habe ein Fahrrad für dich.","I have a bike for you."]
  ],
  outro:[
    "Very good! Dative: aus, bei, mit, nach, seit, von, zu. Accusative: durch, für, gegen, ohne, um. Say the two lists a few more times today.",
    "Describe your way to work or school out loud, with at least five prepositions. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Ich fahre mit ___ Bus.",o:["den","dem","der"],a:1,why:"mit + dative: dem Bus."},
    {q:"Complete: Das Geschenk ist für ___ Vater.",o:["meinem","meinen","mein"],a:1,why:"für + accusative: meinen."},
    {q:"How does Felix get to work in winter?",o:["By bike","By underground","By car"],a:1,why:"Im Winter fahre ich mit der U-Bahn."},
    {q:"Which preposition takes the accusative?",o:["mit","ohne","seit"],a:1,why:"ohne = accusative."},
    {q:"'zu der Arbeit' is shortened to…",o:["zum Arbeit","zur Arbeit","zu Arbeit"],a:1,why:"zu der → zur."},
    {say:"Say in German: I go to work by bus.",de:"Ich fahre mit dem Bus zur Arbeit."}
  ]
},
{
  id:"g-a2-reflexiv", n:6, level:"A2", kind:"grammar", title:"Ich freue mich: reflexive Verben", en:"Reflexive verbs", topic:"Grammar · Verbs",
  intro:[
    "Hello! Today: reflexive verbs. In German, many everyday verbs come with sich: sich freuen, to be happy; sich waschen, to wash; sich treffen, to meet.",
    "The reflexive pronoun changes with the person: ich freue mich, du freust dich, er freut sich. Let's hear them in action."
  ],
  vocab:[
    ["sich freuen (auf / über)","to look forward to / be happy about","Ich freue mich auf den Urlaub."],
    ["sich treffen","to meet","Wir treffen uns um acht."],
    ["sich anziehen","to get dressed","Ich ziehe mich schnell an."],
    ["sich beeilen","to hurry","Beeil dich!"],
    ["sich interessieren für","to be interested in","Interessierst du dich für Kunst?"],
    ["sich ärgern über","to be annoyed about","Er ärgert sich über den Stau."],
    ["sich fühlen","to feel","Ich fühle mich nicht gut."],
    ["sich die Hände waschen","to wash your hands","Ich wasche mir die Hände."]
  ],
  scene:"Listen. Two friends, Tom and Sarah, get ready to go out. Listen for mich, dich, sich and uns.",
  speakers:{A:"Sarah",B:"Tom"},
  dialogue:[
    ["A","Tom, beeil dich! Wir treffen uns um acht mit den anderen.","Tom, hurry up! We're meeting the others at eight."],
    ["B","Ja, ja. Ich ziehe mich gerade an.","Yes, yes. I'm just getting dressed."],
    ["A","Du ziehst dich seit zwanzig Minuten an!","You've been getting dressed for twenty minutes!"],
    ["B","Ich kann mich nicht entscheiden. Das blaue Hemd oder das weiße?","I can't decide. The blue shirt or the white one?"],
    ["A","Das blaue. Und jetzt komm! Ich freue mich so auf das Konzert.","The blue one. And now come on! I'm so looking forward to the concert."],
    ["B","Ich mich auch. Interessiert sich eigentlich Jonas für Jazz?","Me too. Is Jonas actually interested in jazz?"],
    ["A","Nicht wirklich. Aber er freut sich, dass wir uns alle mal wieder sehen.","Not really. But he's happy that we're all seeing each other again."],
    ["B","Wie fühlst du dich? Du warst doch gestern krank.","How are you feeling? You were ill yesterday."],
    ["A","Ich fühle mich schon viel besser, danke.","I feel much better already, thanks."],
    ["B","So, fertig! Ich muss mir nur noch die Zähne putzen.","There, ready! I just have to brush my teeth."],
    ["A","Tom! Ich ärgere mich gleich!","Tom! I'm about to get annoyed!"]
  ],
  points:[
    {title:"The reflexive pronouns",
     say:["Ich … mich, du … dich, er, sie, es … sich, wir … uns, ihr … euch, sie and Sie … sich. Only er, sie, es and sie plural use sich; the others look like normal accusative pronouns.",
          "The pronoun comes right after the verb, or right after the subject if the subject comes after the verb: Heute freue ich mich."],
     ex:[["Ich freue mich.","I'm happy."],["Freust du dich?","Are you happy?"],["Wir treffen uns um acht.","We're meeting at eight."]]},
    {title:"With prepositions",
     say:["Many reflexive verbs come with a fixed preposition. Learn them together: sich freuen auf, to look forward to something in the future; sich freuen über, to be happy about something now; sich interessieren für; sich ärgern über."],
     ex:[["Ich freue mich auf das Wochenende.","I'm looking forward to the weekend."],["Ich freue mich über das Geschenk.","I'm happy about the present."],["Sie interessiert sich für Musik.","She's interested in music."]]},
    {title:"Mir or mich?",
     say:["When there's another object, like die Hände or die Zähne, the reflexive pronoun is in the dative: Ich wasche mir die Hände. Ich putze mir die Zähne. Compare: Ich wasche mich. I wash myself."],
     ex:[["Ich wasche mich.","I wash myself."],["Ich wasche mir die Hände.","I wash my hands."],["Zieh dir eine Jacke an!","Put on a jacket!"]]}
  ],
  decideIntro:"Listen and decide: is the person looking forward to something in the future, or happy about something now? Decide in the pause.",
  decide:[
    ["Ich freue mich auf den Sommer.","Future: freuen auf."],
    ["Ich freue mich über die Blumen.","Now: freuen über."],
    ["Sie freut sich auf ihren Geburtstag.","Future."],
    ["Er freut sich über das gute Wetter.","Now."],
    ["Wir freuen uns auf euren Besuch.","Future."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["I'm looking forward to the holiday.","Ich freue mich auf den Urlaub."],
    ["Hurry up! (du)","Beeil dich!"],
    ["We're meeting at eight.","Wir treffen uns um acht."],
    ["Are you interested in art? (du)","Interessierst du dich für Kunst?"],
    ["I'm washing my hands.","Ich wasche mir die Hände."]
  ],
  repeat:[
    ["Beeil dich!","Hurry up!"],
    ["Ich ziehe mich gerade an.","I'm just getting dressed."],
    ["Ich freue mich so auf das Konzert.","I'm so looking forward to the concert."],
    ["Wie fühlst du dich?","How are you feeling?"],
    ["Ich muss mir die Zähne putzen.","I have to brush my teeth."]
  ],
  outro:[
    "Super! Reflexive verbs: mich, dich, sich, uns, euch, sich. Mir and dir when there's another object. And learn the prepositions: freuen auf, freuen über, interessieren für.",
    "Describe your morning routine out loud with reflexive verbs. And say what you're looking forward to. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Wir treffen ___ um acht.",o:["sich","uns","euch"],a:1,why:"wir → uns."},
    {q:"'I'm looking forward to the weekend':",o:["Ich freue mich über das Wochenende.","Ich freue mich auf das Wochenende.","Ich freue mich für das Wochenende."],a:1,why:"Future: sich freuen auf."},
    {q:"Complete: Ich putze ___ die Zähne.",o:["mich","mir","sich"],a:1,why:"Another object (die Zähne) → dative: mir."},
    {q:"Why is Sarah getting impatient?",o:["Tom takes too long to get ready","Tom is ill","The concert is cancelled"],a:0,why:"Du ziehst dich seit zwanzig Minuten an!"},
    {q:"How does Sarah feel today?",o:["Still ill","Much better","Tired"],a:1,why:"Ich fühle mich schon viel besser."},
    {say:"Say in German: I'm looking forward to the holiday.",de:"Ich freue mich auf den Urlaub."}
  ]
},
{
  id:"g-a2-verb-praep", n:7, level:"A2", kind:"grammar", title:"Worauf wartest du? Verben mit Präposition", en:"Verbs with prepositions, wo- and da-", topic:"Grammar · Verbs",
  intro:[
    "Hello! Many German verbs come with a fixed preposition: warten auf, to wait for; denken an, to think of; sprechen über, to talk about.",
    "Today you'll learn some of the most useful ones, and the clever little words that go with them: worauf? what for? and darauf, for it."
  ],
  vocab:[
    ["warten auf + Akk.","to wait for","Ich warte auf den Bus."],
    ["denken an + Akk.","to think of","Ich denke oft an dich."],
    ["sprechen über + Akk.","to talk about","Wir sprechen über den Film."],
    ["Angst haben vor + Dat.","to be afraid of","Ich habe Angst vor Hunden."],
    ["sich kümmern um","to take care of","Wer kümmert sich um die Katze?"],
    ["träumen von","to dream of","Ich träume von einem Haus am Meer."],
    ["worauf? darauf","what for? for it","Worauf wartest du? Ich warte darauf."],
    ["auf wen?","for whom?","Auf wen wartest du?"]
  ],
  scene:"Listen. Two friends, Ida and Malte, sit in a café. Listen for the verbs with prepositions, and the words worauf, darauf, woran and daran.",
  speakers:{A:"Ida",B:"Malte"},
  dialogue:[
    ["A","Malte, du schaust immer aufs Handy. Worauf wartest du?","Malte, you keep looking at your phone. What are you waiting for?"],
    ["B","Ich warte auf eine Antwort von der Firma. Ich hatte letzte Woche ein Vorstellungsgespräch.","I'm waiting for an answer from the company. I had an interview last week."],
    ["A","Ah, und du denkst die ganze Zeit daran.","Ah, and you're thinking about it all the time."],
    ["B","Ja, ich kann an nichts anderes denken. Ich träume schon lange von dieser Stelle.","Yes, I can't think of anything else. I've been dreaming of this job for a long time."],
    ["A","Worüber habt ihr im Gespräch gesprochen?","What did you talk about in the interview?"],
    ["B","Über meine Erfahrung und über das Gehalt. Davor hatte ich ein bisschen Angst.","About my experience and about the salary. I was a bit afraid of that."],
    ["A","Und wer kümmert sich um deinen Hund, wenn du den Job bekommst? Du musst doch nach Hamburg pendeln.","And who'll take care of your dog if you get the job? You'll have to commute to Hamburg."],
    ["B","Darum kümmert sich mein Nachbar. Er freut sich schon darauf.","My neighbour will take care of that. He's already looking forward to it."],
    ["A","Oh, dein Handy! Ist das die Firma?","Oh, your phone! Is that the company?"],
    ["B","Ja! Sie sagen … ich habe die Stelle!","Yes! They say … I got the job!"]
  ],
  points:[
    {title:"Learn verb and preposition together",
     say:["The preposition is part of the verb, and it decides the case. Warten auf takes the accusative: Ich warte auf den Bus. Angst haben vor takes the dative: Ich habe Angst vor dem Hund.",
          "There's no rule to guess them, so learn them as a block, like a single word: warten auf, denken an, sprechen über, sich freuen auf, sich kümmern um, träumen von."],
     ex:[["Ich warte auf meine Freundin.","I'm waiting for my girlfriend."],["Sie denkt an ihre Familie.","She's thinking of her family."],["Wir sprechen über das Wetter.","We're talking about the weather."]]},
    {title:"Questions: wo(r)- or preposition plus wen",
     say:["For things, the question word is wo plus the preposition: worauf, woran, worüber, wovon, worum. An r is added before a vowel: wo-r-auf.",
          "For people, use the preposition plus wen or wem: Auf wen wartest du? Von wem träumst du?"],
     ex:[["Worauf wartest du? Auf den Bus.","What are you waiting for? The bus."],["Auf wen wartest du? Auf Anna.","Who are you waiting for? Anna."],["Worüber sprecht ihr?","What are you talking about?"]]},
    {title:"Answers: da(r)-",
     say:["To refer back to a thing, use da plus the preposition: darauf, daran, darüber, davon, darum. Ich denke daran: I'm thinking about it. For people, use the preposition plus a pronoun: Ich denke an sie."],
     ex:[["Ich freue mich darauf.","I'm looking forward to it."],["Darum kümmere ich mich.","I'll take care of that."],["Ich denke an ihn.","I'm thinking of him."]]}
  ],
  decideIntro:"Listen and decide: is the question about a thing, or about a person? Decide in the pause.",
  decide:[
    ["Worauf wartest du?","A thing: worauf."],
    ["Auf wen wartest du?","A person: auf wen."],
    ["Woran denkst du?","A thing: woran."],
    ["An wen denkst du?","A person: an wen."],
    ["Wovon träumst du?","A thing: wovon."],
    ["Über wen sprecht ihr?","A person: über wen."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["I'm waiting for the bus.","Ich warte auf den Bus."],
    ["What are you waiting for? (du)","Worauf wartest du?"],
    ["I often think of you. (du)","Ich denke oft an dich."],
    ["I'm afraid of dogs.","Ich habe Angst vor Hunden."],
    ["I'm looking forward to it.","Ich freue mich darauf."]
  ],
  repeat:[
    ["Worauf wartest du?","What are you waiting for?"],
    ["Ich warte auf eine Antwort.","I'm waiting for an answer."],
    ["Ich träume von dieser Stelle.","I dream of this job."],
    ["Worüber habt ihr gesprochen?","What did you talk about?"],
    ["Darum kümmert sich mein Nachbar.","My neighbour will take care of that."]
  ],
  outro:[
    "Ausgezeichnet! Verbs with prepositions: learn them as one block. Questions: worauf, woran for things; auf wen, an wen for people. Answers: darauf, daran.",
    "Tell me out loud what you're waiting for, what you dream of and what you're afraid of. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Ich warte ___ den Bus.",o:["für","auf","an"],a:1,why:"warten auf."},
    {q:"Question about a thing: ___ denkst du?",o:["An wen","Woran","Wo"],a:1,why:"Things: wo(r) + preposition."},
    {q:"What is Malte waiting for?",o:["A bus","An answer from a company","His neighbour"],a:1,why:"Ich warte auf eine Antwort von der Firma."},
    {q:"Who will take care of the dog?",o:["Ida","His neighbour","His mother"],a:1,why:"Darum kümmert sich mein Nachbar."},
    {q:"'I'm looking forward to it' is…",o:["Ich freue mich auf es.","Ich freue mich darauf.","Ich freue mich worauf."],a:1,why:"Things: da(r) + preposition."},
    {say:"Say in German: What are you waiting for? (du)",de:"Worauf wartest du?"}
  ]
},
{
  id:"g-a2-komparativ", n:8, level:"A2", kind:"grammar", title:"Größer, schneller, am besten: Komparativ und Superlativ", en:"Comparative and superlative", topic:"Grammar · Adjectives",
  intro:[
    "Hello! Today we compare things. Bigger, faster, the best. In German: größer, schneller, am besten.",
    "You'll learn how to form them, the important irregular ones, and how to say as … as and than: so groß wie, größer als."
  ],
  vocab:[
    ["schnell, schneller, am schnellsten","fast, faster, fastest","Der Zug ist schneller als das Auto."],
    ["groß, größer, am größten","big (with umlaut)","Berlin ist größer als München."],
    ["gut, besser, am besten","good, better, best","Ihr Deutsch ist besser als meins."],
    ["viel, mehr, am meisten","much, more, most","Ich arbeite mehr als du."],
    ["gern, lieber, am liebsten","like, prefer, like most","Ich trinke lieber Tee."],
    ["so … wie","as … as","Er ist so alt wie ich."],
    ["… als","… than","Sie ist älter als ich."]
  ],
  scene:"Listen. A couple, Jan and Miriam, are deciding between two flats. Listen to the comparisons.",
  speakers:{A:"Jan",B:"Miriam"},
  dialogue:[
    ["A","Also, welche Wohnung findest du besser?","So, which flat do you think is better?"],
    ["B","Die Wohnung in der Lindenstraße ist größer. Sie hat drei Zimmer.","The flat on Lindenstraße is bigger. It has three rooms."],
    ["A","Ja, aber sie ist auch viel teurer als die Wohnung am Park.","Yes, but it's also much more expensive than the flat by the park."],
    ["B","Stimmt. Die Wohnung am Park ist billiger, aber genauso hell wie die andere.","True. The flat by the park is cheaper, but just as bright as the other one."],
    ["A","Und sie ist näher an deiner Arbeit. Mit dem Rad bist du in zehn Minuten da.","And it's closer to your work. By bike you'd be there in ten minutes."],
    ["B","Das ist ein Argument. Aber die Küche in der Lindenstraße ist am schönsten.","That's an argument. But the kitchen on Lindenstraße is the nicest."],
    ["A","Du kochst ja auch am meisten von uns.","Well, you're the one who cooks the most."],
    ["B","Und der Park ist so ruhig. Am liebsten hätte ich die Küche aus der Lindenstraße in der Wohnung am Park!","And the park is so quiet. Most of all I'd like the Lindenstraße kitchen in the flat by the park!"],
    ["A","Das ist leider nicht möglich. Ich glaube, die Wohnung am Park ist die beste Wahl.","Unfortunately that's not possible. I think the flat by the park is the best choice."],
    ["B","Okay. Sie ist kleiner, aber wir sind glücklicher, wenn wir mehr Geld für Urlaub haben.","Okay. It's smaller, but we'll be happier if we have more money for holidays."]
  ],
  points:[
    {title:"The comparative: -er",
     say:["Add e r to the adjective: schnell, schneller; billig, billiger; klein, kleiner. Many short adjectives with a, o or u add an umlaut: groß, größer; alt, älter; jung, jünger; warm, wärmer.",
          "Than is als: Der Zug ist schneller als das Auto. As … as is so … wie: Er ist so groß wie ich."],
     ex:[["Sie ist älter als ich.","She's older than me."],["Hamburg ist größer als Bremen.","Hamburg is bigger than Bremen."],["Die Wohnung ist so hell wie die andere.","The flat is as bright as the other one."]]},
    {title:"The superlative: am -sten",
     say:["After a verb, use am plus the adjective plus s t e n: am schnellsten, am kleinsten, am größten. Before a noun, use the article and an ending: der schnellste Zug, die beste Wahl."],
     ex:[["Der ICE ist am schnellsten.","The ICE is the fastest."],["Das ist die beste Idee.","That's the best idea."],["Wer kocht am meisten?","Who cooks the most?"]]},
    {title:"Irregular forms",
     say:["Learn these four: gut, besser, am besten. Viel, mehr, am meisten. Gern, lieber, am liebsten. Hoch, höher, am höchsten. And nah, näher, am nächsten."],
     ex:[["Mein Deutsch wird besser.","My German is getting better."],["Ich möchte mehr Zeit.","I'd like more time."],["Am liebsten esse ich Pasta.","I like pasta best."]]}
  ],
  decideIntro:"Listen and decide: are the two things equal, or different? Decide in the pause.",
  decide:[
    ["Anna ist so alt wie Max.","Equal: so … wie."],
    ["Anna ist älter als Max.","Different: Anna is older."],
    ["Der Tee ist so heiß wie der Kaffee.","Equal."],
    ["Mein Auto ist nicht so schnell wie deins.","Different: mine is slower."],
    ["Die Wohnung ist kleiner als die andere.","Different: this one is smaller."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["The train is faster than the car.","Der Zug ist schneller als das Auto."],
    ["She's older than me.","Sie ist älter als ich."],
    ["He's as tall as me.","Er ist so groß wie ich."],
    ["That's the best idea.","Das ist die beste Idee."],
    ["I like pasta best.","Am liebsten esse ich Pasta."]
  ],
  repeat:[
    ["Welche Wohnung findest du besser?","Which flat do you think is better?"],
    ["Sie ist viel teurer als die andere.","It's much more expensive than the other one."],
    ["Sie ist genauso hell wie die andere.","It's just as bright as the other one."],
    ["Die Küche ist am schönsten.","The kitchen is the nicest."],
    ["Das ist die beste Wahl.","That's the best choice."]
  ],
  outro:[
    "Great! Comparative: e r, often with umlaut, and als. Superlative: am s t e n, or der, die, das plus s t e. And the irregulars: besser, mehr, lieber, höher.",
    "Compare two cities you know, out loud, with at least five comparisons. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Der Zug ist schneller ___ das Auto.",o:["wie","als","so"],a:1,why:"Comparative + als."},
    {q:"Comparative of 'gut':",o:["guter","besser","güter"],a:1,why:"gut, besser, am besten."},
    {q:"Comparative of 'alt':",o:["alter","älter","mehr alt"],a:1,why:"Short adjective with umlaut: älter."},
    {q:"Which flat do they choose?",o:["Lindenstraße","The flat by the park"],a:1,why:"Die Wohnung am Park ist die beste Wahl."},
    {q:"Why is the park flat practical for Miriam?",o:["It's closer to her work","It has the best kitchen","It's bigger"],a:0,why:"Sie ist näher an deiner Arbeit."},
    {say:"Say in German: She's older than me.",de:"Sie ist älter als ich."}
  ]
},
{
  id:"g-a2-konj2-hoeflich", n:9, level:"A2", kind:"grammar", title:"Ich hätte gern, könnten Sie …: höflich bitten", en:"Polite requests and wishes with Konjunktiv II", topic:"Grammar · Verbs",
  intro:[
    "Hello! Today you'll learn the forms that make your German sound polite and friendly: ich hätte gern, ich würde gern, könnten Sie, würden Sie.",
    "This is the Konjunktiv two. At A2, we use it for requests, wishes and suggestions. You'll hear it in every shop, restaurant and office."
  ],
  vocab:[
    ["Ich hätte gern …","I'd like to have …","Ich hätte gern ein Kilo Äpfel."],
    ["Ich würde gern …","I'd like to …","Ich würde gern bezahlen."],
    ["Könnten Sie …?","Could you …?","Könnten Sie mir helfen?"],
    ["Würden Sie …?","Would you …?","Würden Sie bitte das Fenster schließen?"],
    ["Ich wäre gern …","I'd like to be …","Ich wäre gern am Meer."],
    ["Du solltest …","You should …","Du solltest mehr schlafen."],
    ["Wir könnten …","We could …","Wir könnten ins Kino gehen."]
  ],
  scene:"Listen. Laura is at a hotel reception in Vienna. Then she calls a friend. Listen for hätte, würde, könnte and wäre.",
  speakers:{A:"Rezeption",B:"Laura",C:"Jonas"},
  dialogue:[
    ["A","Guten Abend, was kann ich für Sie tun?","Good evening, what can I do for you?"],
    ["B","Guten Abend. Ich hätte gern ein Zimmer für zwei Nächte.","Good evening. I'd like a room for two nights."],
    ["A","Gern. Möchten Sie ein Zimmer mit Frühstück?","Of course. Would you like a room with breakfast?"],
    ["B","Ja, bitte. Und könnten Sie mir vielleicht ein ruhiges Zimmer geben?","Yes, please. And could you perhaps give me a quiet room?"],
    ["A","Natürlich. Würden Sie bitte dieses Formular ausfüllen?","Of course. Would you please fill in this form?"],
    ["B","Klar. Ich würde auch gern morgen eine Stadtführung machen. Könnten Sie mir eine empfehlen?","Sure. I'd also like to do a city tour tomorrow. Could you recommend one?"],
    ["A","Sie könnten die Tour um zehn Uhr am Stephansdom machen. Die ist sehr gut.","You could do the tour at ten at St Stephen's Cathedral. It's very good."],
    ["C","Hallo Laura! Wie ist Wien?","Hi Laura! How's Vienna?"],
    ["B","Toll! Aber ich wäre gern länger hier. Zwei Tage sind zu kurz.","Great! But I'd like to be here longer. Two days are too short."],
    ["C","Du solltest unbedingt ins Kaffeehaus gehen. Und du könntest Sachertorte probieren!","You should definitely go to a coffee house. And you could try Sachertorte!"],
    ["B","Das mache ich. Ich hätte jetzt auch gern ein Stück!","I will. I'd like a piece right now too!"]
  ],
  points:[
    {title:"Requests: könnten, würden",
     say:["Könnten Sie or würden Sie, plus the infinitive at the end, make a request polite: Könnten Sie mir helfen? Würden Sie bitte das Fenster schließen? With friends: Könntest du, würdest du."],
     ex:[["Könnten Sie das bitte wiederholen?","Could you repeat that, please?"],["Würdest du mir das Salz geben?","Would you pass me the salt?"],["Könnten Sie langsamer sprechen?","Could you speak more slowly?"]]},
    {title:"Wishes: hätte gern, würde gern, wäre gern",
     say:["Ich hätte gern plus a noun: a polite way to order or ask for something. Ich würde gern plus a verb: something you'd like to do. Ich wäre gern: where or what you'd like to be."],
     ex:[["Ich hätte gern einen Kaffee.","I'd like a coffee."],["Ich würde gern eine Tour machen.","I'd like to do a tour."],["Ich wäre gern jetzt am Strand.","I'd like to be at the beach now."]]},
    {title:"Advice and suggestions: solltest, könnten",
     say:["For advice: du solltest, Sie sollten. For suggestions: wir könnten, du könntest."],
     ex:[["Du solltest zum Arzt gehen.","You should go to the doctor."],["Wir könnten morgen schwimmen gehen.","We could go swimming tomorrow."],["Sie sollten das Museum besuchen.","You should visit the museum."]]}
  ],
  decideIntro:"Listen and decide: is it a request, a wish, or advice? Decide in the pause.",
  decide:[
    ["Könnten Sie mir helfen?","A request."],
    ["Ich wäre gern am Meer.","A wish."],
    ["Du solltest weniger arbeiten.","Advice."],
    ["Würden Sie bitte die Tür schließen?","A request."],
    ["Ich würde gern Japanisch lernen.","A wish."],
    ["Sie sollten früher losfahren.","Advice."]
  ],
  produceIntro:"Your turn. Make it polite.",
  produce:[
    ["I'd like a room for two nights.","Ich hätte gern ein Zimmer für zwei Nächte."],
    ["Could you help me? (Sie)","Könnten Sie mir helfen?"],
    ["I'd like to pay.","Ich würde gern bezahlen."],
    ["You should sleep more. (du)","Du solltest mehr schlafen."],
    ["We could go to the cinema.","Wir könnten ins Kino gehen."]
  ],
  repeat:[
    ["Ich hätte gern ein Zimmer.","I'd like a room."],
    ["Könnten Sie mir ein ruhiges Zimmer geben?","Could you give me a quiet room?"],
    ["Würden Sie bitte das Formular ausfüllen?","Would you please fill in the form?"],
    ["Ich wäre gern länger hier.","I'd like to be here longer."],
    ["Du solltest unbedingt ins Kaffeehaus gehen.","You should definitely go to a coffee house."]
  ],
  outro:[
    "Wonderful! Hätte gern, würde gern, wäre gern for wishes; könnten Sie, würden Sie for requests; solltest for advice.",
    "Imagine you're at a hotel: make three polite requests and say two wishes, out loud. Then take the quiz."
  ],
  quiz:[
    {q:"The most polite way to order:",o:["Ich will einen Kaffee.","Ich hätte gern einen Kaffee.","Gib mir einen Kaffee."],a:1,why:"ich hätte gern = polite."},
    {q:"Complete: ___ Sie mir helfen?",o:["Könnten","Konnten","Können du"],a:0,why:"Polite request: Könnten Sie."},
    {q:"Advice: Du ___ zum Arzt gehen.",o:["solltest","würdest","hättest"],a:0,why:"Advice: solltest."},
    {q:"What does Laura's friend recommend?",o:["A museum","A coffee house and Sachertorte","A boat trip"],a:1,why:"Du solltest ins Kaffeehaus gehen … Sachertorte probieren."},
    {q:"How long is Laura staying?",o:["One night","Two nights","A week"],a:1,why:"Ein Zimmer für zwei Nächte."},
    {say:"Say politely: Could you help me? (Sie)",de:"Könnten Sie mir helfen?",accept:["Könnten Sie mir bitte helfen?"]}
  ]
},
{
  id:"g-a2-indirekte-fragen", n:11, level:"A2", kind:"grammar", title:"Wissen Sie, wo …? Indirekte Fragen", en:"Indirect questions", topic:"Grammar · Sentence structure",
  intro:[
    "Hello! Today: indirect questions. Instead of asking Wo ist der Bahnhof?, you can say: Wissen Sie, wo der Bahnhof ist? It's more polite, and very common.",
    "The rule: the question word or ob starts the clause, and the verb goes to the end."
  ],
  vocab:[
    ["Wissen Sie, wo …?","Do you know where …?","Wissen Sie, wo der Bahnhof ist?"],
    ["Können Sie mir sagen, wann …?","Can you tell me when …?","Können Sie mir sagen, wann der Zug fährt?"],
    ["Ich weiß nicht, ob …","I don't know whether …","Ich weiß nicht, ob er kommt."],
    ["Ich frage mich, warum …","I wonder why …","Ich frage mich, warum sie nicht anruft."],
    ["ob","whether, if","Weißt du, ob das Museum heute offen ist?"]
  ],
  scene:"Listen. A tourist, Mr Okafor, asks people in Munich for help. Listen to the indirect questions.",
  speakers:{A:"Herr Okafor",B:"Passantin",C:"Verkäufer"},
  dialogue:[
    ["A","Entschuldigung, wissen Sie, wo das Deutsche Museum ist?","Excuse me, do you know where the Deutsches Museum is?"],
    ["B","Ja, das ist nicht weit. Gehen Sie hier geradeaus und dann links über die Brücke.","Yes, it's not far. Go straight on here and then left over the bridge."],
    ["A","Danke! Können Sie mir auch sagen, wie lange das zu Fuß dauert?","Thanks! Can you also tell me how long it takes on foot?"],
    ["B","Ungefähr fünfzehn Minuten. Ich weiß aber nicht, ob das Museum heute geöffnet ist. Es ist ja Montag.","About fifteen minutes. But I don't know whether the museum is open today. It's Monday, after all."],
    ["A","Oh! Wissen Sie, wo ich das herausfinden kann?","Oh! Do you know where I can find that out?"],
    ["B","Fragen Sie am besten im Kiosk dort.","Best ask at the kiosk over there."],
    ["A","Guten Tag! Können Sie mir sagen, ob das Deutsche Museum heute offen hat?","Hello! Can you tell me whether the Deutsches Museum is open today?"],
    ["C","Ja, das ist jeden Tag offen, von neun bis siebzehn Uhr.","Yes, it's open every day, from nine to five."],
    ["A","Super. Und wissen Sie zufällig, was der Eintritt kostet?","Great. And do you happen to know what the entrance fee is?"],
    ["C","Ich glaube, fünfzehn Euro. Aber ich weiß nicht genau, ob es Rabatt für Studenten gibt.","I think fifteen euros. But I don't know exactly whether there's a discount for students."]
  ],
  points:[
    {title:"With a question word",
     say:["A direct question: Wo ist der Bahnhof? An indirect question: Wissen Sie, wo der Bahnhof ist? The question word stays, and the verb moves to the end.",
          "Typical starters: Wissen Sie, … Können Sie mir sagen, … Ich weiß nicht, … Ich frage mich, …"],
     ex:[["Wann fährt der Zug? Wissen Sie, wann der Zug fährt?","When does the train leave? Do you know when the train leaves?"],["Was kostet das? Können Sie mir sagen, was das kostet?","What does that cost? Can you tell me what that costs?"]]},
    {title:"Yes/no questions: ob",
     say:["If the direct question has no question word, use ob, whether: Ist das Museum offen? becomes: Wissen Sie, ob das Museum offen ist?",
          "Don't confuse ob with wenn. Ob means whether. Wenn means if or when, for conditions."],
     ex:[["Kommt er? Ich weiß nicht, ob er kommt.","Is he coming? I don't know whether he's coming."],["Gibt es Rabatt? Wissen Sie, ob es Rabatt gibt?","Is there a discount? Do you know if there's a discount?"]]},
    {title:"Separable and modal verbs",
     say:["With separable verbs, the verb joins its prefix at the end: Wann kommt der Bus an? Wissen Sie, wann der Bus ankommt? With modal verbs, the modal is last: Wo kann ich parken? Wissen Sie, wo ich parken kann?"],
     ex:[["Wissen Sie, wann der Bus ankommt?","Do you know when the bus arrives?"],["Wissen Sie, wo ich parken kann?","Do you know where I can park?"]]}
  ],
  decideIntro:"Listen and decide: is the sentence correct, or is the verb in the wrong place? Decide in the pause.",
  decide:[
    ["Wissen Sie, wo der Bahnhof ist?","Correct."],
    ["Wissen Sie, wo ist der Bahnhof?","Wrong: wo der Bahnhof ist."],
    ["Ich weiß nicht, ob er kommt.","Correct."],
    ["Können Sie mir sagen, wann fährt der Zug?","Wrong: wann der Zug fährt."],
    ["Ich frage mich, warum sie nicht anruft.","Correct."]
  ],
  produceIntro:"Your turn. Make the question indirect. Start with: Wissen Sie, …",
  produce:[
    ["Wo ist die Post?","Wissen Sie, wo die Post ist?"],
    ["Wann fährt der Bus?","Wissen Sie, wann der Bus fährt?"],
    ["Ist das Museum heute offen?","Wissen Sie, ob das Museum heute offen ist?"],
    ["Was kostet das Ticket?","Wissen Sie, was das Ticket kostet?"],
    ["Wo kann ich parken?","Wissen Sie, wo ich parken kann?"]
  ],
  repeat:[
    ["Wissen Sie, wo das Museum ist?","Do you know where the museum is?"],
    ["Können Sie mir sagen, wie lange das dauert?","Can you tell me how long it takes?"],
    ["Ich weiß nicht, ob es heute geöffnet ist.","I don't know whether it's open today."],
    ["Wissen Sie zufällig, was der Eintritt kostet?","Do you happen to know what the entrance fee is?"],
    ["Ich frage mich, warum er nicht anruft.","I wonder why he doesn't call."]
  ],
  outro:[
    "Very good! Indirect questions: question word or ob, and the verb at the end. Wissen Sie, wo der Bahnhof ist?",
    "Ask five polite indirect questions out loud, as if you were a tourist in a new city. Then take the quiz."
  ],
  quiz:[
    {q:"Which is correct?",o:["Wissen Sie, wo ist die Post?","Wissen Sie, wo die Post ist?","Wissen Sie, die Post wo ist?"],a:1,why:"Verb to the end."},
    {q:"Indirect form of 'Kommt er heute?':",o:["Weißt du, wenn er heute kommt?","Weißt du, ob er heute kommt?","Weißt du, kommt er heute?"],a:1,why:"Yes/no question → ob."},
    {q:"When is the museum open?",o:["Only on weekends","Every day, nine to five","Not on Mondays"],a:1,why:"Jeden Tag, von neun bis siebzehn Uhr."},
    {q:"How much is the entrance fee?",o:["About ten euros","About fifteen euros","It's free"],a:1,why:"Ich glaube, fünfzehn Euro."},
    {q:"Complete: Wissen Sie, wann der Bus ___?",o:["ankommt","kommt an","an kommt"],a:0,why:"Separable verb joins at the end: ankommt."},
    {say:"Make it indirect: Wo ist der Bahnhof? Start with 'Wissen Sie'.",de:"Wissen Sie, wo der Bahnhof ist?"}
  ]
},
{
  id:"g-a2-deshalb", n:12, level:"A2", kind:"grammar", title:"Deshalb und trotzdem", en:"Consequence and contrast: deshalb, trotzdem", topic:"Grammar · Connectors",
  intro:[
    "Hello! Today: two very useful connectors. Deshalb, that's why, and trotzdem, nevertheless or anyway.",
    "Both are adverbs. When they start the second sentence, the verb comes straight after them. Es regnet. Deshalb bleibe ich zu Hause. Es regnet. Trotzdem gehe ich spazieren."
  ],
  vocab:[
    ["deshalb, deswegen","that's why, therefore","Ich war krank. Deshalb war ich nicht da."],
    ["darum","that's why (spoken)","Ich habe keine Zeit, darum komme ich nicht."],
    ["trotzdem","nevertheless, anyway","Es war kalt. Trotzdem sind wir geschwommen."],
    ["also","so (consequence)","Ich bin müde, also gehe ich ins Bett."],
    ["dann","then","Zuerst esse ich, dann lerne ich."]
  ],
  scene:"Listen. Sven tells his friend Clara about a difficult week. Listen for deshalb and trotzdem.",
  speakers:{A:"Clara",B:"Sven"},
  dialogue:[
    ["A","Sven, du siehst müde aus. Was ist los?","Sven, you look tired. What's up?"],
    ["B","Diese Woche war chaotisch. Am Montag war mein Auto kaputt, deshalb musste ich mit dem Bus fahren.","This week was chaotic. On Monday my car broke down, so I had to take the bus."],
    ["A","Und der Bus war bestimmt zu spät.","And the bus was late, I bet."],
    ["B","Genau. Deswegen war ich zu spät im Büro. Und mein Chef war schlechter Laune.","Exactly. That's why I was late to the office. And my boss was in a bad mood."],
    ["A","Oh je. Und trotzdem hast du am Mittwoch noch Fußball gespielt, oder?","Oh dear. And still you played football on Wednesday, didn't you?"],
    ["B","Ja, es hat geregnet. Trotzdem haben wir gespielt. Und wir haben sogar gewonnen!","Yes, it was raining. We played anyway. And we even won!"],
    ["A","Super! Und am Wochenende?","Great! And at the weekend?"],
    ["B","Am Samstag hat meine Schwester Geburtstag. Deshalb fahre ich nach Köln.","On Saturday it's my sister's birthday. That's why I'm going to Cologne."],
    ["A","Mit dem kaputten Auto?","With the broken car?"],
    ["B","Nein, die Werkstatt hat es schon repariert. Trotzdem nehme ich lieber den Zug!","No, the garage has already fixed it. Still, I'd rather take the train!"]
  ],
  points:[
    {title:"Deshalb: the consequence",
     say:["Deshalb, deswegen and darum all mean: that's why. The first sentence gives the reason, the second the result. After deshalb, the verb comes immediately: Deshalb musste ich mit dem Bus fahren.",
          "Compare with weil: Ich fahre mit dem Bus, weil mein Auto kaputt ist. Mein Auto ist kaputt, deshalb fahre ich mit dem Bus. Same meaning, opposite order."],
     ex:[["Ich bin krank. Deshalb bleibe ich zu Hause.","I'm ill. That's why I'm staying at home."],["Es ist spät, darum gehe ich jetzt.","It's late, so I'm going now."]]},
    {title:"Trotzdem: the surprise",
     say:["Trotzdem shows that something happens although you'd expect the opposite. Es hat geregnet. Trotzdem haben wir gespielt. Again, the verb comes right after it.",
          "Trotzdem can also stand after the verb: Wir haben trotzdem gespielt."],
     ex:[["Ich war müde. Trotzdem habe ich gelernt.","I was tired. I studied anyway."],["Das Essen war teuer. Wir sind trotzdem gegangen.","The food was expensive. We went anyway."]]},
    {title:"Word order: verb straight after",
     say:["Deshalb and trotzdem count as position one. So the verb is in position two, and the subject comes after the verb: Deshalb fahre ich. Trotzdem gehe ich."],
     ex:[["Deshalb fahre ich nach Köln.","That's why I'm going to Cologne."],["Trotzdem nehme ich den Zug.","I'll take the train anyway."]]}
  ],
  decideIntro:"Listen and decide: is the second part an expected result, or a surprise? Decide in the pause.",
  decide:[
    ["Es regnet. Deshalb nehme ich einen Schirm.","Expected result: deshalb."],
    ["Es regnet. Trotzdem gehe ich ohne Schirm.","A surprise: trotzdem."],
    ["Ich habe Hunger. Deshalb esse ich etwas.","Expected result."],
    ["Ich habe keinen Hunger. Trotzdem esse ich Kuchen.","A surprise."],
    ["Der Film war langweilig. Trotzdem haben wir ihn zu Ende gesehen.","A surprise."]
  ],
  produceIntro:"Your turn. Join the sentences with deshalb or trotzdem.",
  produce:[
    ["Deshalb: I'm ill. I'm staying at home.","Ich bin krank. Deshalb bleibe ich zu Hause."],
    ["Trotzdem: It's raining. We're playing football.","Es regnet. Trotzdem spielen wir Fußball."],
    ["Deshalb: My car is broken. I'm taking the bus.","Mein Auto ist kaputt. Deshalb fahre ich mit dem Bus."],
    ["Trotzdem: I was tired. I studied.","Ich war müde. Trotzdem habe ich gelernt."]
  ],
  repeat:[
    ["Deshalb musste ich mit dem Bus fahren.","That's why I had to take the bus."],
    ["Deswegen war ich zu spät.","That's why I was late."],
    ["Trotzdem haben wir gespielt.","We played anyway."],
    ["Deshalb fahre ich nach Köln.","That's why I'm going to Cologne."],
    ["Trotzdem nehme ich lieber den Zug.","Still, I'd rather take the train."]
  ],
  outro:[
    "Super! Deshalb for the expected result, trotzdem for the surprise, and the verb straight after both.",
    "Tell me about your week out loud with two deshalb sentences and two trotzdem sentences. Then take the quiz."
  ],
  quiz:[
    {q:"Which is correct?",o:["Deshalb ich bleibe zu Hause.","Deshalb bleibe ich zu Hause.","Deshalb bleibe zu Hause ich."],a:1,why:"Verb right after deshalb."},
    {q:"'Es war kalt. ___ sind wir geschwommen.'",o:["Deshalb","Trotzdem","Weil"],a:1,why:"Unexpected: trotzdem."},
    {q:"Why was Sven late to the office?",o:["He overslept","His car was broken and the bus was late","He was ill"],a:1,why:"Mein Auto war kaputt … der Bus … deswegen war ich zu spät."},
    {q:"Why is Sven going to Cologne?",o:["For work","For his sister's birthday","For football"],a:1,why:"Meine Schwester hat Geburtstag. Deshalb fahre ich nach Köln."},
    {q:"Deshalb means…",o:["although","that's why","because"],a:1,why:"Consequence: that's why."},
    {say:"Say in German: It's raining. We're playing football anyway. Use trotzdem.",de:"Es regnet. Trotzdem spielen wir Fußball."}
  ]
},
{
  id:"g-a2-passiv-praesens", n:13, level:"A2", kind:"grammar", title:"Hier wird gebaut: das Passiv im Präsens", en:"The present passive", topic:"Grammar · Verbs",
  intro:[
    "Hello! Today: your first passive. The passive is used when the action is more important than the person doing it: Das Brot wird gebacken. The bread is baked.",
    "At A2 we use the present passive: werden plus the past participle. You'll hear it in descriptions of processes, recipes, rules and signs."
  ],
  vocab:[
    ["wird gemacht","is (being) made","Die Pizza wird frisch gemacht."],
    ["werden gebacken","are baked","Die Brötchen werden um vier Uhr gebacken."],
    ["wird verkauft","is sold","Das Brot wird im Laden verkauft."],
    ["wird gesprochen","is spoken","Hier wird Deutsch gesprochen."],
    ["von","by (the person)","Der Kuchen wird von meiner Oma gebacken."]
  ],
  scene:"Listen. A baker, Frau Huber, shows a school class around her bakery. Listen for wird and werden with the participles.",
  speakers:{A:"Frau Huber",B:"Schüler"},
  dialogue:[
    ["A","Willkommen in unserer Bäckerei! Hier wird jeden Tag frisches Brot gebacken.","Welcome to our bakery! Fresh bread is baked here every day."],
    ["B","Wann fangen Sie an?","When do you start?"],
    ["A","Sehr früh. Um drei Uhr wird der Teig gemacht. Zuerst werden Mehl, Wasser, Salz und Hefe gemischt.","Very early. At three the dough is made. First flour, water, salt and yeast are mixed."],
    ["B","Und dann?","And then?"],
    ["A","Dann muss der Teig ruhen. Danach werden die Brötchen geformt und um fünf Uhr gebacken.","Then the dough has to rest. After that the rolls are shaped and baked at five."],
    ["B","Werden die Brötchen von Hand geformt?","Are the rolls shaped by hand?"],
    ["A","Die meisten werden von einer Maschine geformt, aber die Brezeln werden von meinem Mann gemacht. Er ist der Brezel-Meister!","Most are shaped by a machine, but the pretzels are made by my husband. He's the pretzel master!"],
    ["B","Und wo wird das Brot verkauft?","And where is the bread sold?"],
    ["A","Vorne im Laden. Und einige Brote werden an Restaurants geliefert.","At the front in the shop. And some loaves are delivered to restaurants."],
    ["B","Was passiert mit dem Brot vom Vortag?","What happens to the bread from the day before?"],
    ["A","Das wird am nächsten Tag billiger verkauft oder an die Tafel gespendet.","It's sold cheaper the next day or donated to the food bank."]
  ],
  points:[
    {title:"Werden plus participle",
     say:["The present passive is werden plus the past participle at the end: Das Brot wird gebacken. Die Brötchen werden gebacken. Wird for one thing, werden for several."],
     ex:[["Der Teig wird gemacht.","The dough is made."],["Die Brötchen werden gebacken.","The rolls are baked."],["Hier wird Deutsch gesprochen.","German is spoken here."]]},
    {title:"Active or passive?",
     say:["Active: Der Bäcker backt das Brot. The baker is important. Passive: Das Brot wird gebacken. The bread and the process are important. You don't need to say who does it.",
          "If you want to say who, use von plus dative: Das Brot wird vom Bäcker gebacken."],
     ex:[["Der Bäcker backt das Brot.","The baker bakes the bread."],["Das Brot wird gebacken.","The bread is baked."],["Die Brezeln werden von meinem Mann gemacht.","The pretzels are made by my husband."]]},
    {title:"Werden has three jobs",
     say:["Careful: werden alone means to become: Er wird Arzt. With an infinitive, it's the future: Ich werde kommen. With a participle, it's the passive: Das Brot wird gebacken. Listen to the last word."],
     ex:[["Er wird Bäcker.","He's becoming a baker."],["Ich werde Brot backen.","I will bake bread."],["Das Brot wird gebacken.","The bread is being baked."]]}
  ],
  decideIntro:"Listen and decide: does the subject do the action, or is something done to it? Decide in the pause.",
  decide:[
    ["Der Bäcker backt Brot.","The subject does it: active."],
    ["Das Brot wird gebacken.","Something is done to it: passive."],
    ["Die Kinder essen Kuchen.","Active."],
    ["Der Kuchen wird gegessen.","Passive."],
    ["Die Fenster werden geputzt.","Passive."],
    ["Er wird Lehrer.","Neither: he becomes a teacher."]
  ],
  produceIntro:"Your turn. Make the sentence passive. Leave out man.",
  produce:[
    ["Man backt das Brot um fünf.","Das Brot wird um fünf gebacken."],
    ["Man spricht hier Deutsch.","Hier wird Deutsch gesprochen."],
    ["Man verkauft das Brot im Laden.","Das Brot wird im Laden verkauft."],
    ["Man mischt Mehl und Wasser.","Mehl und Wasser werden gemischt."]
  ],
  repeat:[
    ["Hier wird jeden Tag Brot gebacken.","Bread is baked here every day."],
    ["Um drei Uhr wird der Teig gemacht.","At three the dough is made."],
    ["Die Brötchen werden um fünf gebacken.","The rolls are baked at five."],
    ["Wo wird das Brot verkauft?","Where is the bread sold?"],
    ["Hier wird Deutsch gesprochen.","German is spoken here."]
  ],
  outro:[
    "Very good! Present passive: wird or werden, plus the participle at the end. Von plus dative for the person.",
    "Describe how your favourite dish is made, out loud, in the passive. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Das Brot ___ gebacken.",o:["wird","werden","ist"],a:0,why:"One thing: wird."},
    {q:"Complete: Die Brötchen ___ um fünf gebacken.",o:["wird","werden","sind"],a:1,why:"Several: werden."},
    {q:"Who makes the pretzels?",o:["A machine","Frau Huber's husband","Frau Huber"],a:1,why:"Die Brezeln werden von meinem Mann gemacht."},
    {q:"What happens to yesterday's bread?",o:["It's thrown away","It's sold cheaper or donated","It's eaten by the bakers"],a:1,why:"Billiger verkauft oder an die Tafel gespendet."},
    {q:"'Er wird Bäcker' means…",o:["He's being baked","He's becoming a baker","He will bake"],a:1,why:"werden alone = to become."},
    {say:"Make it passive: Man spricht hier Deutsch.",de:"Hier wird Deutsch gesprochen."}
  ]
},
{
  id:"g-a2-indefinit", n:14, level:"A2", kind:"grammar", title:"Man, jemand, niemand, etwas, nichts", en:"Indefinite pronouns", topic:"Grammar · Pronouns",
  intro:[
    "Hello! Today: little words for unknown or general people and things. Man, one or you in general. Jemand, someone. Niemand, no one. Etwas, something. Nichts, nothing. Alle, everyone.",
    "And the handy pair: einer and keiner, one and none."
  ],
  vocab:[
    ["man","one, you, people in general","In Deutschland trinkt man viel Kaffee."],
    ["jemand","someone","Hat jemand meinen Schlüssel gesehen?"],
    ["niemand","no one","Niemand war zu Hause."],
    ["etwas","something","Möchtest du etwas trinken?"],
    ["nichts","nothing","Ich habe nichts gehört."],
    ["alle, alles","everyone, everything","Alle sind da. Alles ist gut."],
    ["einer, keiner","one (of them), none","Hast du einen Stift? Ja, ich habe einen."]
  ],
  scene:"Listen. In a shared office, Paula has lost her keys. Listen for jemand, niemand, etwas, nichts and man.",
  speakers:{A:"Paula",B:"Ole"},
  dialogue:[
    ["A","Hat jemand meinen Schlüssel gesehen?","Has anyone seen my key?"],
    ["B","Nein, ich habe nichts gesehen. Hast du schon alle gefragt?","No, I haven't seen anything. Have you asked everyone yet?"],
    ["A","Ja, aber niemand weiß etwas. Das ist ein Problem, denn ohne Schlüssel kann man das Büro nicht abschließen.","Yes, but nobody knows anything. That's a problem, because without a key you can't lock the office."],
    ["B","Hast du einen Ersatzschlüssel?","Do you have a spare key?"],
    ["A","Nein, ich habe keinen. Aber der Hausmeister hat bestimmt einen.","No, I don't have one. But the caretaker surely has one."],
    ["B","Warte, da liegt etwas unter dem Drucker. Ist das deiner?","Wait, there's something under the printer. Is that yours?"],
    ["A","Ja! Das ist er! Wie kommt er denn dahin?","Yes! That's it! How did it get there?"],
    ["B","Keine Ahnung. Hier verschwindet immer alles. Man findet nie etwas.","No idea. Everything always disappears here. You never find anything."],
    ["A","Danke! Kann ich dir etwas mitbringen? Ich gehe gleich zum Bäcker.","Thanks! Can I bring you something? I'm going to the bakery in a minute."],
    ["B","Nein danke, ich brauche nichts. Doch, vielleicht eine Brezel!","No thanks, I don't need anything. Actually, maybe a pretzel!"]
  ],
  points:[
    {title:"Man: people in general",
     say:["Man means people in general, like you or one in English. It always takes the er, sie, es verb form: Man kann, man muss, man trinkt. You'll hear it in rules and general statements."],
     ex:[["Hier darf man nicht rauchen.","You can't smoke here."],["Wie sagt man das auf Deutsch?","How do you say that in German?"],["In Bayern isst man viel Brezeln.","In Bavaria people eat a lot of pretzels."]]},
    {title:"Jemand, niemand, etwas, nichts, alle, alles",
     say:["Jemand, someone, and niemand, no one, are for people. Etwas, something, and nichts, nothing, are for things. Alle means everyone, and alles means everything.",
          "Careful: in German, only one negative is used. Ich habe nichts gesehen, not: ich habe nicht nichts gesehen."],
     ex:[["Ist jemand da?","Is anyone there?"],["Niemand ist da.","No one is there."],["Ich habe etwas gefunden.","I found something."],["Alles ist gut.","Everything is fine."]]},
    {title:"Einer, keiner, meiner",
     say:["To replace a noun, use einer or keiner with the gender ending. Hast du einen Stift? Ja, ich habe einen. Nein, ich habe keinen. Ist das dein Schlüssel? Ja, das ist meiner."],
     ex:[["Brauchst du eine Tasche? Ich habe eine.","Do you need a bag? I have one."],["Hast du ein Auto? Nein, ich habe keins.","Do you have a car? No, I don't have one."],["Ist das deiner? Ja, das ist meiner.","Is that yours? Yes, it's mine."]]}
  ],
  decideIntro:"Listen and decide: is the answer yes, or no? Decide in the pause.",
  decide:[
    ["Ist jemand zu Hause? Niemand.","No: niemand."],
    ["Hast du etwas gehört? Ja, etwas Komisches.","Yes: etwas."],
    ["Hast du einen Stift? Ich habe keinen.","No: keinen."],
    ["Hast du einen Stift? Ich habe einen.","Yes: einen."],
    ["Hast du alles? Nein, mir fehlt etwas.","No: something's missing."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["Has anyone seen my key?","Hat jemand meinen Schlüssel gesehen?"],
    ["Nobody knows anything.","Niemand weiß etwas."],
    ["How do you say that in German?","Wie sagt man das auf Deutsch?"],
    ["I don't need anything.","Ich brauche nichts."],
    ["Do you have a pen? Yes, I have one.","Hast du einen Stift? Ja, ich habe einen."]
  ],
  repeat:[
    ["Hat jemand meinen Schlüssel gesehen?","Has anyone seen my key?"],
    ["Niemand weiß etwas.","Nobody knows anything."],
    ["Ich habe keinen.","I don't have one."],
    ["Man findet nie etwas.","You never find anything."],
    ["Ich brauche nichts.","I don't need anything."]
  ],
  outro:[
    "Great! Man for people in general, jemand and niemand for people, etwas and nichts for things, alle and alles, and einer, keiner, meiner to replace a noun.",
    "Describe a lost-and-found situation out loud using jemand, niemand, etwas and nichts. Then take the quiz."
  ],
  quiz:[
    {q:"'No one is there':",o:["Jemand ist nicht da.","Niemand ist da.","Nichts ist da."],a:1,why:"No one = niemand."},
    {q:"'I didn't hear anything':",o:["Ich habe nichts gehört.","Ich habe nicht nichts gehört.","Ich habe etwas nicht gehört."],a:0,why:"Only one negative: nichts."},
    {q:"Where was Paula's key?",o:["In her bag","Under the printer","With the caretaker"],a:1,why:"Da liegt etwas unter dem Drucker."},
    {q:"Hast du einen Schirm? — Nein, ich habe ___.",o:["keine","keinen","nichts"],a:1,why:"Schirm is masculine: keinen."},
    {q:"'Wie sagt man das?' means…",o:["How does the man say it?","How do you say that?","What does he say?"],a:1,why:"man = people in general."},
    {say:"Say in German: Has anyone seen my key?",de:"Hat jemand meinen Schlüssel gesehen?"}
  ]
},
{
  id:"g-a2-zeitpraep", n:15, level:"A2", kind:"grammar", title:"Vor, seit, ab, nach, bis: Zeitpräpositionen", en:"Time prepositions: vor, seit, ab, nach, bis", topic:"Grammar · Prepositions",
  intro:[
    "Hello! Today: more time expressions. How do you say two years ago, for three months, from Monday, after the film, until Friday?",
    "German uses vor, seit, ab, nach and bis. Most of them take the dative. Let's listen."
  ],
  vocab:[
    ["vor + Dativ","ago, before","Vor zwei Jahren bin ich nach Berlin gezogen."],
    ["seit + Dativ","since, for (still true)","Ich wohne seit drei Jahren hier."],
    ["ab","from (a point onward)","Ab Montag habe ich Urlaub."],
    ["nach + Dativ","after","Nach dem Essen gehen wir spazieren."],
    ["bis","until, by","Ich arbeite bis Freitag."],
    ["in + Dativ","in (future)","In einer Woche bin ich in Rom."],
    ["während + Genitiv","during","Während des Films schlief er ein."]
  ],
  scene:"Listen. At a job centre, Herr Novak tells the advisor about his life in Germany. Listen for vor, seit, ab, nach and bis.",
  speakers:{A:"Beraterin",B:"Herr Novak"},
  dialogue:[
    ["A","Herr Novak, seit wann leben Sie in Deutschland?","Mr Novak, how long have you been living in Germany?"],
    ["B","Seit vier Jahren. Ich bin vor vier Jahren aus Tschechien gekommen.","For four years. I came from the Czech Republic four years ago."],
    ["A","Und seit wann sprechen Sie Deutsch?","And how long have you been speaking German?"],
    ["B","Ich lerne seit zwei Jahren Deutsch. Nach dem ersten Kurs habe ich sofort eine Stelle gefunden.","I've been learning German for two years. After the first course I found a job straight away."],
    ["A","Und jetzt suchen Sie eine neue Stelle?","And now you're looking for a new job?"],
    ["B","Ja, mein Vertrag läuft nur bis Ende März. Ab April bin ich arbeitslos.","Yes, my contract only runs until the end of March. From April I'll be unemployed."],
    ["A","Gut, dann haben wir noch Zeit. In zwei Wochen gibt es eine Jobmesse.","Good, then we still have time. In two weeks there's a job fair."],
    ["B","Super. Bis wann muss ich mich anmelden?","Great. By when do I have to register?"],
    ["A","Bis nächsten Freitag. Und bringen Sie bitte nach der Messe Ihre Unterlagen mit.","By next Friday. And please bring your documents after the fair."]
  ],
  points:[
    {title:"Vor and in",
     say:["Vor plus dative means ago: vor zwei Jahren, vor einer Woche. Notice the word order: vor comes before the time, unlike English ago.",
          "In plus dative points to the future: in zwei Wochen, in einer Stunde."],
     ex:[["Vor einem Jahr war ich in Japan.","A year ago I was in Japan."],["In einer Stunde bin ich da.","I'll be there in an hour."]]},
    {title:"Seit: still true",
     say:["Seit plus dative is for something that started in the past and is still true, and German uses the present tense: Ich wohne seit vier Jahren hier. I have been living here for four years.",
          "Seit wann? means since when, or for how long."],
     ex:[["Ich lerne seit zwei Jahren Deutsch.","I've been learning German for two years."],["Seit Montag bin ich krank.","I've been ill since Monday."],["Seit wann wohnst du hier?","How long have you lived here?"]]},
    {title:"Ab, bis, nach",
     say:["Ab means from a point onward: ab Montag, ab April. Bis means until or by: bis Freitag, bis morgen. And nach plus dative means after: nach dem Essen, nach der Arbeit."],
     ex:[["Ab morgen mache ich Sport.","From tomorrow I'll do sport."],["Bis morgen!","See you tomorrow!"],["Nach der Arbeit gehe ich einkaufen.","After work I go shopping."]]}
  ],
  decideIntro:"Listen and decide: did it happen in the past and is finished, is it still true now, or is it in the future? Decide in the pause.",
  decide:[
    ["Vor zwei Jahren war ich in Wien.","Past and finished: vor."],
    ["Ich wohne seit zwei Jahren in Wien.","Still true: seit."],
    ["In zwei Jahren ziehe ich nach Wien.","Future: in."],
    ["Ab Montag arbeite ich in Wien.","Future, from Monday: ab."],
    ["Seit Montag arbeite ich in Wien.","Still true, since Monday: seit."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["Two years ago I came to Germany.","Vor zwei Jahren bin ich nach Deutschland gekommen."],
    ["I've been living here for four years.","Ich wohne seit vier Jahren hier."],
    ["From Monday I'm on holiday.","Ab Montag habe ich Urlaub."],
    ["After work I go shopping.","Nach der Arbeit gehe ich einkaufen."],
    ["I'll be there in an hour.","In einer Stunde bin ich da."]
  ],
  repeat:[
    ["Seit wann leben Sie in Deutschland?","How long have you lived in Germany?"],
    ["Ich bin vor vier Jahren gekommen.","I came four years ago."],
    ["Ab April bin ich arbeitslos.","From April I'll be unemployed."],
    ["In zwei Wochen gibt es eine Messe.","There's a fair in two weeks."],
    ["Bis nächsten Freitag.","By next Friday."]
  ],
  outro:[
    "Very good! Vor for ago, seit with the present tense for things still true, in for the future, ab from a point, bis until, nach after.",
    "Tell me your life story out loud using vor, seit, ab and in. Then take the quiz."
  ],
  quiz:[
    {q:"'I've been living here for three years':",o:["Ich wohne seit drei Jahren hier.","Ich wohne vor drei Jahren hier.","Ich habe drei Jahre hier gewohnt."],a:0,why:"Still true: seit + present."},
    {q:"'Two years ago':",o:["seit zwei Jahren","vor zwei Jahren","in zwei Jahren"],a:1,why:"ago = vor."},
    {q:"How long has Mr Novak been learning German?",o:["Four years","Two years","Since April"],a:1,why:"Ich lerne seit zwei Jahren Deutsch."},
    {q:"When does his contract end?",o:["End of March","In April","Next Friday"],a:0,why:"Mein Vertrag läuft nur bis Ende März."},
    {q:"Complete: ___ dem Essen gehen wir spazieren.",o:["Nach","Seit","Ab"],a:0,why:"after = nach."},
    {say:"Say in German: I've been learning German for two years.",de:"Ich lerne seit zwei Jahren Deutsch."}
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_A2);
if (typeof module !== "undefined") module.exports = GRAMMAR_A2;
