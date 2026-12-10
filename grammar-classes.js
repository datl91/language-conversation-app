/* Grammar classes: one grammar point per class, A1 to C2.
   Topics follow the grammar progression the CEFR-based curricula agree on (Goethe/Profile deutsch inventories,
   university language-centre syllabi). The format follows research on teaching grammar through input:
   hear the form many times in a scene (input flood) → a short explicit rule with contrast pairs →
   "listen and decide" items where the meaning depends on the form (processing instruction) →
   "your turn" items where you produce the form from a cue (retrieval practice) → repeat → the scene again → quiz.

   Extra fields compared with the theme classes (see audio-classes.js):
   - kind: "grammar"
   - decideIntro: narrator line that says what to listen for; decide: [German sentence, answer the narrator gives after the pause]
   - produceIntro: narrator line; produce: [cue, German answer]
*/
const GRAMMAR_CLASSES = [

/* =============================== A1 =============================== */
{
  id:"g-a1-artikel", n:4, level:"A1", kind:"grammar", title:"Der, die, das – ein, eine, kein", en:"Articles and kein", topic:"Grammar · Articles",
  intro:[
    "Hello, I'm Frau Weber, and this is your first grammar class. Today: articles. In English you have one word, the. German has three: der, die and das.",
    "You'll learn how to hear and use der, die, das, the words ein and eine for a, and kein, which means no or not a. Learn every noun together with its article. That's the single most useful habit in German."
  ],
  vocab:[
    ["der Tisch","the table (masculine)","Der Tisch ist groß."],
    ["die Lampe","the lamp (feminine)","Die Lampe ist neu."],
    ["das Sofa","the sofa (neuter)","Das Sofa ist bequem."],
    ["die Stühle","the chairs (plural: always die)","Die Stühle sind alt."],
    ["ein Tisch","a table","Das ist ein Tisch."],
    ["eine Lampe","a lamp","Das ist eine Lampe."],
    ["kein Sofa","no sofa, not a sofa","Wir haben kein Sofa."],
    ["keine Stühle","no chairs","Wir haben keine Stühle."]
  ],
  scene:"Listen. Mia shows her new flat to her friend Ben. Listen for der, die, das, ein, eine and kein.",
  speakers:{A:"Mia",B:"Ben"},
  dialogue:[
    ["A","Komm rein! Das ist meine neue Wohnung.","Come in! This is my new flat."],
    ["B","Schön! Ist das die Küche?","Nice! Is that the kitchen?"],
    ["A","Ja, das ist die Küche. Der Kühlschrank ist neu.","Yes, that's the kitchen. The fridge is new."],
    ["B","Und wo ist der Tisch?","And where is the table?"],
    ["A","Ich habe keinen Tisch. Noch nicht!","I don't have a table. Not yet!"],
    ["B","Kein Tisch? Und das hier, ist das ein Sofa?","No table? And this here, is that a sofa?"],
    ["A","Nein, das ist kein Sofa. Das ist ein Bett.","No, that's not a sofa. That's a bed."],
    ["B","Ein Bett im Wohnzimmer?","A bed in the living room?"],
    ["A","Ja, die Wohnung ist klein. Das Schlafzimmer ist auch das Wohnzimmer.","Yes, the flat is small. The bedroom is also the living room."],
    ["B","Und die Lampe? Die Lampe ist toll!","And the lamp? The lamp is great!"],
    ["A","Danke! Die Lampe ist von meiner Oma.","Thanks! The lamp is from my grandma."],
    ["B","Gibt es auch Stühle?","Are there chairs too?"],
    ["A","Nein, ich habe keine Stühle. Aber ich habe eine Idee: Wir gehen zusammen einkaufen!","No, I don't have any chairs. But I have an idea: we'll go shopping together!"]
  ],
  points:[
    {title:"Three genders",
     say:["Every German noun has a gender: masculine with der, feminine with die, neuter with das. In the plural, it's always die.",
          "The gender is often not logical: das Mädchen, the girl, is neuter. So always learn the article with the noun. A few helpful patterns: words ending in u n g, h e i t and k e i t are feminine: die Wohnung. Words ending in c h e n are neuter: das Mädchen."],
     ex:[["der Kühlschrank","the fridge"],["die Wohnung","the flat"],["das Bett","the bed"],["die Betten","the beds"]]},
    {title:"Ein and eine",
     say:["For a or an, use ein with der words and das words, and eine with die words. There is no plural form: Stühle, chairs, simply has no article."],
     ex:[["der Tisch: ein Tisch","a table"],["die Lampe: eine Lampe","a lamp"],["das Sofa: ein Sofa","a sofa"]]},
    {title:"Kein: the negative article",
     say:["To say no or not a with a noun, Germans use kein, not nicht. Kein works exactly like ein: kein Tisch, keine Lampe, kein Sofa. And in the plural: keine Stühle.",
          "Use nicht for everything else, for example with adjectives: Die Wohnung ist nicht groß."],
     ex:[["Das ist kein Sofa.","That's not a sofa."],["Ich habe keine Zeit.","I have no time."],["Die Küche ist nicht groß.","The kitchen isn't big."]]}
  ],
  decideIntro:"Now listen and decide. You'll hear a sentence. Is it positive, or is it negative with kein or nicht? Decide in the pause, then I'll tell you.",
  decide:[
    ["Wir haben ein Auto.","Positive: ein Auto, a car."],
    ["Wir haben kein Auto.","Negative: kein Auto, no car."],
    ["Das ist keine Katze.","Negative: keine Katze, not a cat."],
    ["Ich habe eine Frage.","Positive: eine Frage, a question."],
    ["Die Küche ist nicht groß.","Negative: nicht groß, not big."],
    ["Hier gibt es keine Stühle.","Negative: keine Stühle, no chairs."],
    ["Das ist ein Bett.","Positive: ein Bett, a bed."],
    ["Er hat keinen Bruder.","Negative: keinen Bruder, no brother."]
  ],
  produceIntro:"Your turn to speak. I'll say a sentence in English. Say it in German in the pause, then listen to the answer.",
  produce:[
    ["This is a table.","Das ist ein Tisch."],
    ["That's not a lamp.","Das ist keine Lampe."],
    ["The flat is small.","Die Wohnung ist klein."],
    ["I don't have a sofa.","Ich habe kein Sofa."],
    ["The bed is new.","Das Bett ist neu."],
    ["We have no chairs.","Wir haben keine Stühle."]
  ],
  repeat:[
    ["der Tisch, die Lampe, das Sofa","the table, the lamp, the sofa"],
    ["Das ist ein Tisch.","That's a table."],
    ["Das ist eine Lampe.","That's a lamp."],
    ["Das ist kein Sofa.","That's not a sofa."],
    ["Ich habe keine Zeit.","I have no time."],
    ["Die Wohnung ist nicht groß.","The flat isn't big."]
  ],
  outro:[
    "Very good! Remember: der, die, das; ein for der and das words, eine for die words; and kein, keine for no. Learn every new noun with its article.",
    "Try it now: look around you and name five things with der, die or das. Then take the quiz."
  ],
  quiz:[
    {q:"Which article is always used in the plural?",o:["der","die","das"],a:1,why:"Plural nouns always take die."},
    {q:"Complete: Das ist ___ Lampe. (die Lampe)",o:["ein","eine","einen"],a:1,why:"Lampe is feminine, so eine."},
    {q:"How do you say: I have no time?",o:["Ich habe nicht Zeit.","Ich habe keine Zeit.","Ich habe kein Zeit."],a:1,why:"With a noun, use kein. Zeit is feminine: keine Zeit."},
    {q:"Mia doesn't have a table. What does she say?",o:["Ich habe keinen Tisch.","Ich habe nicht Tisch.","Ich habe ein Tisch."],a:0,why:"Ich habe keinen Tisch. After haben, der words take keinen."},
    {q:"Which ending makes a noun feminine?",o:["-chen","-ung","-er"],a:1,why:"Nouns ending in -ung are feminine: die Wohnung."},
    {say:"Say in German: That's not a sofa.",de:"Das ist kein Sofa."}
  ]
},

{
  id:"g-a1-akkusativ", n:6, level:"A1", kind:"grammar", title:"Ich brauche einen Tisch: der Akkusativ", en:"The accusative case", topic:"Grammar · Cases",
  intro:[
    "Hello again! Today's grammar is the accusative, the case for the object of a sentence: the thing you have, need, buy or see.",
    "The good news: only der words change. Der becomes den, ein becomes einen, kein becomes keinen. Die and das stay the same. Listen for that n."
  ],
  vocab:[
    ["Ich habe …","I have …","Ich habe einen Hund."],
    ["Ich brauche …","I need …","Ich brauche einen Stift."],
    ["Ich kaufe …","I buy …","Ich kaufe den Mantel."],
    ["Ich sehe …","I see …","Ich sehe den Bus."],
    ["Es gibt …","There is, there are …","Es gibt einen Park."],
    ["der Mantel → den Mantel","the coat","Ich nehme den Mantel."],
    ["ein Hut → einen Hut","a hat","Ich suche einen Hut."],
    ["kein Schirm → keinen Schirm","no umbrella","Ich habe keinen Schirm."]
  ],
  scene:"Listen. Paul is shopping for clothes. The shop assistant helps him. Listen for den, einen and keinen.",
  speakers:{A:"Verkäuferin",B:"Paul"},
  dialogue:[
    ["A","Guten Tag! Kann ich Ihnen helfen?","Hello! Can I help you?"],
    ["B","Ja, bitte. Ich brauche einen Mantel. Es ist so kalt!","Yes, please. I need a coat. It's so cold!"],
    ["A","Wir haben einen Mantel in Blau und einen in Schwarz.","We have a coat in blue and one in black."],
    ["B","Ich nehme den Mantel in Blau.","I'll take the coat in blue."],
    ["A","Brauchen Sie auch einen Schal?","Do you need a scarf too?"],
    ["B","Nein, ich habe einen Schal. Aber ich habe keinen Hut.","No, I have a scarf. But I don't have a hat."],
    ["A","Hier, wie finden Sie den Hut?","Here, how do you like the hat?"],
    ["B","Den Hut finde ich super! Und die Mütze? Was kostet die Mütze?","I think the hat is great! And the cap? How much is the cap?"],
    ["A","Die Mütze kostet zwölf Euro.","The cap costs twelve euros."],
    ["B","Dann nehme ich den Hut und die Mütze. Und ich brauche einen Schirm.","Then I'll take the hat and the cap. And I need an umbrella."],
    ["A","Tut mir leid, wir haben keinen Schirm.","Sorry, we don't have an umbrella."],
    ["B","Kein Problem. Ich kaufe den Schirm im Supermarkt.","No problem. I'll buy the umbrella at the supermarket."]
  ],
  points:[
    {title:"Subject and object",
     say:["The subject does the action: Ich. The object receives it: einen Mantel. After verbs like haben, brauchen, kaufen, nehmen, sehen, suchen and es gibt, the object is in the accusative.",
          "In the accusative, only masculine words change: der becomes den, ein becomes einen, kein becomes keinen. Feminine, neuter and plural don't change."],
     ex:[["Der Mantel ist blau. Ich nehme den Mantel.","The coat is blue. I'll take the coat."],["Ein Hund ist hier. Ich habe einen Hund.","A dog is here. I have a dog."],["Die Mütze ist rot. Ich nehme die Mütze.","The cap is red. I'll take the cap."]]},
    {title:"Word order is flexible",
     say:["Because den shows the object, German can put the object first: Den Hut finde ich super. It still means: I think the hat is great. The ending tells you who does what, not the position.",
          "That's why it's important to hear the n: den Hund, einen Hund, keinen Hund."],
     ex:[["Den Hut finde ich super.","I think the hat is great."],["Einen Schal habe ich schon.","I already have a scarf."]]},
    {title:"Pronouns: ihn, sie, es",
     say:["When you replace the object with a pronoun: der Mantel becomes ihn, die Mütze becomes sie, das Hemd becomes es. Ich nehme ihn. I'll take it."],
     ex:[["Wie finden Sie den Mantel? Ich finde ihn schön.","How do you like the coat? I think it's nice."],["Und die Mütze? Ich nehme sie.","And the cap? I'll take it."]]}
  ],
  decideIntro:"Now listen carefully. Who is doing the action: the man, or the dog? Listen for der and den. Decide in the pause.",
  decide:[
    ["Der Mann sieht den Hund.","The man sees the dog. Der Mann is the subject."],
    ["Den Mann sieht der Hund.","The dog sees the man. Den Mann is the object, even at the start."],
    ["Der Hund sucht den Mann.","The dog is looking for the man."],
    ["Den Hund sucht der Mann.","The man is looking for the dog."],
    ["Den Ball hat der Hund.","The dog has the ball."],
    ["Der Mann kauft einen Ball.","The man buys a ball."]
  ],
  produceIntro:"Your turn. Say the sentence in German in the pause. Watch the masculine words!",
  produce:[
    ["I need a coat.","Ich brauche einen Mantel."],
    ["I'll take the hat.","Ich nehme den Hut."],
    ["I don't have an umbrella.","Ich habe keinen Schirm."],
    ["I'll take the cap.","Ich nehme die Mütze."],
    ["There's a park here.","Hier gibt es einen Park."],
    ["How do you like the coat? I think it's nice.","Wie findest du den Mantel? Ich finde ihn schön."]
  ],
  repeat:[
    ["Ich brauche einen Mantel.","I need a coat."],
    ["Ich nehme den Hut.","I'll take the hat."],
    ["Ich habe keinen Schirm.","I don't have an umbrella."],
    ["Es gibt einen Supermarkt.","There's a supermarket."],
    ["Ich finde ihn super.","I think it's great."],
    ["Den Mantel nehme ich.","The coat, I'll take."]
  ],
  outro:[
    "Super! The accusative in one sentence: only der words change, to den, einen, keinen and ihn.",
    "Say out loud what you need this week: Ich brauche einen …, eine …, ein … Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Ich brauche ___ Stift. (der Stift)",o:["ein","einen","eine"],a:1,why:"Masculine object: einen."},
    {q:"'Den Mann sieht der Hund.' Who sees whom?",o:["The man sees the dog","The dog sees the man"],a:1,why:"Den Mann is the object; der Hund is the subject."},
    {q:"Complete: Ich nehme ___ Mütze. (die Mütze)",o:["den","die","der"],a:1,why:"Feminine words don't change in the accusative."},
    {q:"What did Paul NOT buy in the shop?",o:["A hat","An umbrella","A coat"],a:1,why:"Wir haben keinen Schirm. He'll buy it at the supermarket."},
    {q:"Replace the object: Ich finde den Mantel schön → Ich finde ___ schön.",o:["er","ihn","es"],a:1,why:"Masculine accusative pronoun: ihn."},
    {say:"Say in German: I don't have an umbrella.",de:"Ich habe keinen Schirm."}
  ]
},

{
  id:"g-a1-modalverben", n:9, level:"A1", kind:"grammar", title:"Ich kann, ich muss, ich will: Modalverben", en:"Modal verbs and the sentence bracket", topic:"Grammar · Verbs",
  intro:[
    "Hello! Today's grammar makes you sound much more fluent straight away: modal verbs. Können, can. Müssen, must or have to. Wollen, want. Dürfen, may. And möchten, would like.",
    "There's one big rule: the modal verb is in position two, and the main verb goes to the very end, in the infinitive. Germans call this the Satzklammer, the sentence bracket."
  ],
  vocab:[
    ["können","can, to be able to","Ich kann gut schwimmen."],
    ["müssen","must, to have to","Ich muss heute arbeiten."],
    ["wollen","to want to","Wir wollen ins Kino gehen."],
    ["dürfen","may, to be allowed to","Hier darf man nicht rauchen."],
    ["möchten","would like to","Ich möchte einen Kaffee trinken."],
    ["sollen","should, to be supposed to","Du sollst mehr Wasser trinken."]
  ],
  scene:"Listen. Two friends, Lukas and Emma, try to plan their Saturday. Listen for the modal verbs and the verbs at the end.",
  speakers:{A:"Lukas",B:"Emma"},
  dialogue:[
    ["A","Emma, was willst du am Samstag machen?","Emma, what do you want to do on Saturday?"],
    ["B","Ich möchte schwimmen gehen. Kannst du mitkommen?","I'd like to go swimming. Can you come along?"],
    ["A","Am Vormittag kann ich nicht. Ich muss arbeiten.","In the morning I can't. I have to work."],
    ["B","Schade. Und am Nachmittag?","Pity. And in the afternoon?"],
    ["A","Am Nachmittag muss ich meine Mutter besuchen. Aber am Abend kann ich!","In the afternoon I have to visit my mother. But in the evening I can!"],
    ["B","Am Abend darf man nicht mehr schwimmen. Das Schwimmbad schließt um sechs.","In the evening you're not allowed to swim anymore. The pool closes at six."],
    ["A","Dann wollen wir ins Kino gehen?","Then shall we go to the cinema?"],
    ["B","Ja, gute Idee! Welchen Film willst du sehen?","Yes, good idea! Which film do you want to see?"],
    ["A","Ich möchte die neue Komödie sehen.","I'd like to see the new comedy."],
    ["B","Okay. Ich muss nur bis acht Uhr zu Hause sein. Mein Hund darf nicht so lange allein bleiben.","Okay. I just have to be home by eight. My dog isn't allowed to stay alone that long."],
    ["A","Kein Problem. Der Film beginnt um sechs. Wir können um fünf Uhr Pizza essen.","No problem. The film starts at six. We can eat pizza at five."],
    ["B","Perfekt! Dann sehen wir uns am Samstag.","Perfect! Then see you on Saturday."]
  ],
  points:[
    {title:"The sentence bracket",
     say:["In a sentence with a modal verb, the modal verb is conjugated and stands in position two. The main verb goes to the end, unchanged.",
          "Ich muss arbeiten. Ich muss am Samstag arbeiten. Ich muss am Samstag bis drei Uhr arbeiten. However long the sentence is, arbeiten waits at the end."],
     ex:[["Ich kann schwimmen.","I can swim."],["Ich kann am Samstag nicht schwimmen.","I can't swim on Saturday."],["Wir wollen heute Abend ins Kino gehen.","We want to go to the cinema tonight."]]},
    {title:"Irregular forms with ich, du, er",
     say:["Modal verbs are irregular in the singular. With ich and er, there's no ending: ich kann, er kann. Ich muss, sie muss. Ich will, er will. Ich darf, sie darf.",
          "With du, add s t: du kannst, du musst, du willst, du darfst. Möchten is regular: ich möchte, du möchtest, er möchte."],
     ex:[["ich kann, du kannst, er kann","I can, you can, he can"],["ich muss, du musst, sie muss","I must, you must, she must"],["ich will, du willst, er will","I want, you want, he wants"]]},
    {title:"Questions",
     say:["In a yes or no question, the modal verb comes first, and the main verb is still at the end. Kannst du mitkommen? Darf ich hier parken?"],
     ex:[["Kannst du mitkommen?","Can you come along?"],["Darf ich hier parken?","May I park here?"],["Was willst du machen?","What do you want to do?"]]}
  ],
  decideIntro:"Now listen and decide: is it something the person CAN do, MUST do, or WANTS to do? Decide in the pause.",
  decide:[
    ["Ich muss heute arbeiten.","Must: ich muss."],
    ["Sie kann sehr gut kochen.","Can: sie kann."],
    ["Wir wollen nach Berlin fahren.","Want: wir wollen."],
    ["Du musst mehr schlafen.","Must: du musst."],
    ["Er will ein neues Handy kaufen.","Want: er will."],
    ["Kannst du mir helfen?","Can: kannst du."],
    ["Hier darf man nicht parken.","Not allowed: darf nicht."]
  ],
  produceIntro:"Your turn. Say it in German. Remember: the second verb goes to the end.",
  produce:[
    ["I have to work today.","Ich muss heute arbeiten."],
    ["Can you help me?","Kannst du mir helfen?"],
    ["I'd like to drink a coffee.","Ich möchte einen Kaffee trinken."],
    ["We want to go to the cinema.","Wir wollen ins Kino gehen."],
    ["You're not allowed to smoke here.","Hier darf man nicht rauchen."],
    ["She can swim very well.","Sie kann sehr gut schwimmen."]
  ],
  repeat:[
    ["Ich kann heute nicht.","I can't today."],
    ["Ich muss arbeiten.","I have to work."],
    ["Was willst du machen?","What do you want to do?"],
    ["Kannst du mitkommen?","Can you come along?"],
    ["Darf ich hier parken?","May I park here?"],
    ["Ich möchte schwimmen gehen.","I'd like to go swimming."]
  ],
  outro:[
    "Great work! Modal verb in position two, main verb at the end. Ich muss heute arbeiten.",
    "Tell me about your week out loud: one thing you must do, one thing you can do and one thing you want to do. Then try the quiz."
  ],
  quiz:[
    {q:"Which word order is correct?",o:["Ich muss arbeiten heute.","Ich muss heute arbeiten.","Ich heute muss arbeiten."],a:1,why:"Modal verb in position two, infinitive at the end."},
    {q:"Complete: ___ du mitkommen?",o:["Kann","Kannst","Können"],a:1,why:"du kannst."},
    {q:"Why can't they go swimming in the evening?",o:["Emma has to work","The pool closes at six","Lukas can't swim"],a:1,why:"Das Schwimmbad schließt um sechs."},
    {q:"'Hier darf man nicht rauchen' means…",o:["You must smoke here","You're not allowed to smoke here","You want to smoke here"],a:1,why:"dürfen nicht = not allowed."},
    {q:"Complete: Er ___ ein neues Auto kaufen. (wollen)",o:["will","wollt","willt"],a:0,why:"er will, without an ending."},
    {say:"Say in German: I have to work on Saturday.",de:"Ich muss am Samstag arbeiten."}
  ]
},

/* =============================== A2 =============================== */
{
  id:"g-a2-perfekt", n:1, level:"A2", kind:"grammar", title:"Das Perfekt: über Vergangenes sprechen", en:"The spoken past tense (Perfekt)", topic:"Grammar · Past tense",
  intro:[
    "Hello, this is Frau Weber. Today's class is about the most important past tense in spoken German: the Perfekt.",
    "When Germans tell you what they did yesterday, they almost always use it. It has two parts: haben or sein in position two, and a past participle at the end. We'll learn how to build the participle and when to use sein."
  ],
  vocab:[
    ["machen → gemacht","to do, did","Was hast du gemacht?"],
    ["arbeiten → gearbeitet","to work, worked","Ich habe lange gearbeitet."],
    ["essen → gegessen","to eat, ate","Wir haben Pizza gegessen."],
    ["trinken → getrunken","to drink, drank","Er hat Tee getrunken."],
    ["sehen → gesehen","to see, saw","Ich habe einen Film gesehen."],
    ["gehen → gegangen","to go, went","Sie ist nach Hause gegangen."],
    ["fahren → gefahren","to drive, went by vehicle","Wir sind nach Hamburg gefahren."],
    ["einkaufen → eingekauft","to shop, shopped","Ich habe eingekauft."],
    ["telefonieren → telefoniert","to phone, phoned","Ich habe mit Mama telefoniert."]
  ],
  scene:"Listen. Nora calls her brother Felix on Sunday evening. Listen for habe, bin and the participles at the end.",
  speakers:{A:"Nora",B:"Felix"},
  dialogue:[
    ["A","Hallo Felix! Was hast du heute gemacht?","Hi Felix! What did you do today?"],
    ["B","Ich habe lange geschlafen. Dann habe ich gefrühstückt und die Zeitung gelesen.","I slept late. Then I had breakfast and read the newspaper."],
    ["A","Klingt entspannt. Bist du nicht joggen gegangen?","Sounds relaxed. Didn't you go jogging?"],
    ["B","Doch, am Mittag bin ich eine Stunde im Park gelaufen.","Yes, at noon I ran in the park for an hour."],
    ["A","Respekt! Ich bin heute nur in die Stadt gefahren.","Respect! I only went into town today."],
    ["B","Und was hast du da gemacht?","And what did you do there?"],
    ["A","Ich habe Lisa getroffen. Wir haben Kaffee getrunken und Kuchen gegessen.","I met Lisa. We drank coffee and ate cake."],
    ["B","Habt ihr auch eingekauft?","Did you also go shopping?"],
    ["A","Am Sonntag? Nein, die Geschäfte sind zu! Aber wir haben einen Film gesehen.","On a Sunday? No, the shops are closed! But we saw a film."],
    ["B","Welchen Film habt ihr gesehen?","Which film did you see?"],
    ["A","Einen Krimi. Er hat mir gut gefallen. Und dann bin ich nach Hause gekommen und habe Mama angerufen.","A crime film. I liked it. And then I came home and called Mum."],
    ["B","Oh, ich habe sie heute noch nicht angerufen! Das mache ich jetzt.","Oh, I haven't called her yet today! I'll do that now."]
  ],
  points:[
    {title:"Building the participle",
     say:["Regular verbs: g e plus the stem plus t. Machen becomes gemacht, arbeiten becomes gearbeitet, kaufen becomes gekauft.",
          "Irregular verbs: g e plus the stem plus e n, often with a vowel change. Sehen becomes gesehen, trinken becomes getrunken, gehen becomes gegangen. Learn these by listening and repeating.",
          "Separable verbs put the g e in the middle: einkaufen becomes eingekauft, anrufen becomes angerufen. Verbs ending in i e r e n have no g e: telefoniert, studiert."],
     ex:[["kaufen → gekauft","bought"],["schreiben → geschrieben","written"],["aufstehen → aufgestanden","got up"],["studieren → studiert","studied"]]},
    {title:"Haben or sein?",
     say:["Most verbs use haben. Use sein with verbs of movement from A to B, like gehen, fahren, fliegen, laufen and kommen, and with changes of state, like aufstehen, einschlafen and werden. Also: sein and bleiben use sein: Ich bin zu Hause geblieben."],
     ex:[["Ich habe Kaffee getrunken.","I drank coffee."],["Ich bin in die Stadt gefahren.","I went into town."],["Er ist um sieben aufgestanden.","He got up at seven."],["Wir sind zu Hause geblieben.","We stayed at home."]]},
    {title:"The past participle goes last",
     say:["Like the modal verbs, the Perfekt makes a bracket: haben or sein in position two, the participle at the end. Ich habe gestern mit meiner Schwester in der Stadt Kaffee getrunken."],
     ex:[["Wir haben gestern einen Film gesehen.","We saw a film yesterday."],["Hast du schon gegessen?","Have you eaten yet?"]]}
  ],
  decideIntro:"Now listen and decide: is the sentence about now, or about the past? Listen for the auxiliary and the participle. Decide in the pause.",
  decide:[
    ["Ich habe Kaffee getrunken.","Past: habe getrunken."],
    ["Ich trinke Kaffee.","Now: trinke."],
    ["Wir sind nach Berlin gefahren.","Past: sind gefahren."],
    ["Wir fahren nach Berlin.","Now, or the near future: fahren."],
    ["Er ist zu Hause.","Now: ist, with no participle."],
    ["Er ist nach Hause gegangen.","Past: ist gegangen."],
    ["Sie hat viel gearbeitet.","Past: hat gearbeitet."],
    ["Hast du Hunger?","Now: hast, with no participle."]
  ],
  produceIntro:"Your turn. Say the sentence in the Perfekt. Think: haben or sein?",
  produce:[
    ["I slept late.","Ich habe lange geschlafen."],
    ["We went to the cinema.","Wir sind ins Kino gegangen."],
    ["What did you do? (du)","Was hast du gemacht?"],
    ["She called her mother.","Sie hat ihre Mutter angerufen."],
    ["I stayed at home.","Ich bin zu Hause geblieben."],
    ["We ate pizza and drank wine.","Wir haben Pizza gegessen und Wein getrunken."]
  ],
  repeat:[
    ["Was hast du gemacht?","What did you do?"],
    ["Ich habe lange geschlafen.","I slept late."],
    ["Ich bin in die Stadt gefahren.","I went into town."],
    ["Wir haben einen Film gesehen.","We saw a film."],
    ["Er ist um sieben aufgestanden.","He got up at seven."],
    ["Ich habe Mama angerufen.","I called Mum."]
  ],
  outro:[
    "Wunderbar! The Perfekt: haben or sein in position two, participle at the end. Sein for movement and change.",
    "Tell me about yesterday, out loud, in five sentences. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Ich ___ nach Hause gegangen.",o:["habe","bin"],a:1,why:"Movement from A to B: sein."},
    {q:"What is the participle of einkaufen?",o:["geeinkauft","eingekauft","einkauft"],a:1,why:"Separable verbs: ge goes in the middle."},
    {q:"What is the participle of telefonieren?",o:["getelefoniert","telefoniert","telefonierte"],a:1,why:"Verbs in -ieren have no ge-."},
    {q:"What did Nora do with Lisa?",o:["They went shopping","They drank coffee, ate cake and saw a film","They went jogging"],a:1,why:"Wir haben Kaffee getrunken und Kuchen gegessen … wir haben einen Film gesehen."},
    {q:"Which sentence is about now?",o:["Er ist nach Hause gegangen.","Er ist zu Hause.","Er hat zu Hause gegessen."],a:1,why:"No participle: present tense."},
    {say:"Say in German: We went to the cinema.",de:"Wir sind ins Kino gegangen."}
  ]
},

{
  id:"g-a2-dativ", n:5, level:"A2", kind:"grammar", title:"Wo oder wohin? Dativ und Wechselpräpositionen", en:"The dative and two-way prepositions", topic:"Grammar · Cases",
  intro:[
    "Hello! Today we tackle the dative case, through the prepositions that use it every day: in, auf, an, neben, unter, über, vor, hinter and zwischen.",
    "These are called two-way prepositions. Ask: wo, where is something? Then use the dative. Wohin, where is it going? Then use the accusative. The articles change, and that's what we'll train our ears for."
  ],
  vocab:[
    ["wo?","where? (location)","Wo ist das Buch?"],
    ["wohin?","where to? (direction)","Wohin legst du das Buch?"],
    ["auf dem Tisch","on the table (dative)","Das Buch liegt auf dem Tisch."],
    ["auf den Tisch","onto the table (accusative)","Ich lege das Buch auf den Tisch."],
    ["in der Küche","in the kitchen","Mama ist in der Küche."],
    ["in die Küche","into the kitchen","Ich gehe in die Küche."],
    ["liegen / legen","to lie / to lay, put down","Das Handy liegt auf dem Sofa. Ich lege es auf das Sofa."],
    ["stehen / stellen","to stand / to put upright","Die Flasche steht im Kühlschrank. Ich stelle sie in den Kühlschrank."],
    ["hängen","to hang","Das Bild hängt an der Wand."]
  ],
  scene:"Listen. Tim and his flatmate Sophie are tidying up before a party. Listen: is something somewhere, or going somewhere?",
  speakers:{A:"Sophie",B:"Tim"},
  dialogue:[
    ["A","Tim, wo ist der Staubsauger?","Tim, where's the vacuum cleaner?"],
    ["B","Im Schrank, im Flur. Neben dem Regal.","In the cupboard, in the hall. Next to the shelf."],
    ["A","Danke. Und die Gläser? Stell sie bitte auf den Tisch.","Thanks. And the glasses? Please put them on the table."],
    ["B","Die Gläser stehen schon auf dem Tisch!","The glasses are already on the table!"],
    ["A","Super. Das Bier muss noch in den Kühlschrank.","Great. The beer still has to go in the fridge."],
    ["B","Ist schon im Kühlschrank. Aber wohin soll ich die Jacken legen?","It's already in the fridge. But where should I put the jackets?"],
    ["A","Leg sie auf das Bett im Schlafzimmer.","Put them on the bed in the bedroom."],
    ["B","Okay. Und das Bild? Hängen wir es an die Wand?","Okay. And the picture? Shall we hang it on the wall?"],
    ["A","Ja, häng es über das Sofa.","Yes, hang it above the sofa."],
    ["B","So. Jetzt hängt das Bild über dem Sofa. Sieht gut aus!","There. Now the picture hangs above the sofa. Looks good!"],
    ["A","Oh nein, wo ist mein Handy?","Oh no, where's my phone?"],
    ["B","Es liegt unter dem Kissen, auf dem Sofa.","It's under the cushion, on the sofa."]
  ],
  points:[
    {title:"Wo: the dative",
     say:["For location, wo, use the dative. The articles become: der and das become dem, die becomes der, and in the plural den, with an extra n on the noun.",
          "Auf dem Tisch, on the table. In der Küche, in the kitchen. Neben dem Bett, next to the bed. Common short forms: in dem becomes im, an dem becomes am."],
     ex:[["Das Handy liegt auf dem Sofa.","The phone is on the sofa."],["Mama ist in der Küche.","Mum is in the kitchen."],["Das Bier ist im Kühlschrank.","The beer is in the fridge."]]},
    {title:"Wohin: the accusative",
     say:["For direction, wohin, use the accusative: der becomes den, die and das stay. Auf den Tisch, onto the table. In die Küche, into the kitchen. In das becomes ins: ins Bett, ins Kino."],
     ex:[["Ich stelle die Gläser auf den Tisch.","I put the glasses on the table."],["Ich gehe in die Küche.","I go into the kitchen."],["Wir gehen ins Kino.","We're going to the cinema."]]},
    {title:"Verb pairs help you",
     say:["German has verb pairs that tell you which case to use. Liegen, stehen, hängen describe where something is: dative. Legen, stellen, hängen with a direction describe putting it somewhere: accusative."],
     ex:[["Das Buch liegt auf dem Tisch.","The book lies on the table."],["Ich lege das Buch auf den Tisch.","I put the book on the table."],["Das Bild hängt an der Wand. Ich hänge es an die Wand.","The picture hangs on the wall. I hang it on the wall."]]}
  ],
  decideIntro:"Listen and decide: wo or wohin? Is the thing already there, or is it going there? The article tells you. Decide in the pause.",
  decide:[
    ["Ich lege das Handy auf den Tisch.","Wohin: auf den Tisch, accusative."],
    ["Das Handy liegt auf dem Tisch.","Wo: auf dem Tisch, dative."],
    ["Sie geht in die Küche.","Wohin: in die Küche."],
    ["Sie ist in der Küche.","Wo: in der Küche."],
    ["Wir fahren in die Stadt.","Wohin: in die Stadt."],
    ["Die Katze schläft unter dem Bett.","Wo: unter dem Bett."],
    ["Die Katze läuft unter das Bett.","Wohin: unter das Bett."],
    ["Das Auto steht vor dem Haus.","Wo: vor dem Haus."]
  ],
  produceIntro:"Your turn. Say it in German. First ask yourself: wo or wohin?",
  produce:[
    ["The book is on the table.","Das Buch liegt auf dem Tisch."],
    ["I put the book on the table.","Ich lege das Buch auf den Tisch."],
    ["I'm going into the kitchen.","Ich gehe in die Küche."],
    ["Mum is in the kitchen.","Mama ist in der Küche."],
    ["The picture hangs above the sofa.","Das Bild hängt über dem Sofa."],
    ["We're going to the cinema.","Wir gehen ins Kino."]
  ],
  repeat:[
    ["Wo ist mein Handy?","Where's my phone?"],
    ["Es liegt auf dem Tisch.","It's on the table."],
    ["Stell die Gläser auf den Tisch.","Put the glasses on the table."],
    ["Ich gehe in die Küche.","I'm going into the kitchen."],
    ["Das Bier ist im Kühlschrank.","The beer is in the fridge."],
    ["Das Bild hängt an der Wand.","The picture hangs on the wall."]
  ],
  outro:[
    "Sehr gut! Wo means dative: dem, der, dem. Wohin means accusative: den, die, das. And the verb pairs liegen and legen, stehen and stellen help you decide.",
    "Look around your room and say where five things are: Das Handy liegt auf dem … Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Das Buch liegt auf ___ Tisch.",o:["den","dem","der"],a:1,why:"Wo? Location → dative: dem Tisch."},
    {q:"Complete: Ich lege das Buch auf ___ Tisch.",o:["den","dem","der"],a:0,why:"Wohin? Direction → accusative: den Tisch."},
    {q:"Where is Sophie's phone?",o:["In the fridge","Under the cushion on the sofa","On the bed"],a:1,why:"Es liegt unter dem Kissen, auf dem Sofa."},
    {q:"Which sentence describes a direction?",o:["Sie ist in der Küche.","Sie geht in die Küche.","Sie kocht in der Küche."],a:1,why:"in die Küche: accusative, direction."},
    {q:"'in dem' is usually shortened to…",o:["ins","im","am"],a:1,why:"in dem → im. in das → ins."},
    {say:"Say in German: I put the glasses on the table.",de:"Ich stelle die Gläser auf den Tisch."}
  ]
},

{
  id:"g-a2-nebensatz", n:10, level:"A2", kind:"grammar", title:"Weil, dass, wenn: Sätze verbinden", en:"Connecting sentences with weil, dass and wenn", topic:"Grammar · Connectors",
  intro:[
    "Hello! Today we learn our first connectors, the words that join ideas: weil, because; dass, that; and wenn, if or when. And we'll compare them with denn and und, which work differently.",
    "The key rule: after weil, dass and wenn, the conjugated verb jumps to the end of the clause. Once your ear expects that, longer German sentences become much easier to follow."
  ],
  vocab:[
    ["weil","because (verb to the end)","Ich bleibe zu Hause, weil ich krank bin."],
    ["denn","because (normal word order)","Ich bleibe zu Hause, denn ich bin krank."],
    ["dass","that","Ich glaube, dass er recht hat."],
    ["wenn","if, when, whenever","Wenn es regnet, nehme ich den Bus."],
    ["und, aber, oder","and, but, or (normal word order)","Ich bin müde, aber ich gehe noch einkaufen."],
    ["Ich finde, dass …","I think that …","Ich finde, dass Berlin toll ist."]
  ],
  scene:"Listen. Two colleagues, Anna and Jonas, talk about how they get to work. Listen for weil, dass and wenn and where the verb goes.",
  speakers:{A:"Anna",B:"Jonas"},
  dialogue:[
    ["A","Jonas, du kommst jeden Tag mit dem Fahrrad, oder?","Jonas, you come by bike every day, right?"],
    ["B","Ja, weil es schneller ist. Mit dem Auto stehe ich immer im Stau.","Yes, because it's faster. By car I'm always in traffic."],
    ["A","Und wenn es regnet?","And when it rains?"],
    ["B","Wenn es regnet, nehme ich die U-Bahn. Aber ich finde, dass Regen nicht so schlimm ist.","When it rains, I take the underground. But I think that rain isn't so bad."],
    ["A","Ich fahre lieber mit dem Bus, weil ich im Bus lesen kann.","I prefer to go by bus because I can read on the bus."],
    ["B","Das verstehe ich. Ich lese abends, wenn ich zu Hause bin.","I understand that. I read in the evening when I'm at home."],
    ["A","Weißt du, dass die Firma ab Mai ein Jobticket bezahlt?","Do you know that the company is paying for a job ticket from May?"],
    ["B","Wirklich? Das ist super, denn dann kann ich im Winter die U-Bahn nehmen.","Really? That's great, because then I can take the underground in winter."],
    ["A","Ich hoffe, dass viele Kollegen das Ticket nehmen.","I hope that a lot of colleagues take the ticket."],
    ["B","Ich auch. Wenn weniger Leute mit dem Auto kommen, haben wir mehr Parkplätze für Fahrräder!","Me too. If fewer people come by car, we'll have more parking spaces for bikes!"]
  ],
  points:[
    {title:"Verb to the end",
     say:["Weil, dass and wenn start a subordinate clause. In that clause, the conjugated verb goes to the end. Es ist schneller becomes: weil es schneller ist.",
          "With a modal verb, the modal goes to the very end: weil ich im Bus lesen kann."],
     ex:[["Ich fahre Rad, weil es schneller ist.","I cycle because it's faster."],["Ich hoffe, dass du kommst.","I hope that you're coming."],["Ich fahre Bus, weil ich dort lesen kann.","I take the bus because I can read there."]]},
    {title:"Weil or denn",
     say:["Weil and denn both mean because. But after denn, the word order stays normal: denn ich bin krank. After weil, the verb moves: weil ich krank bin.",
          "In everyday speech, you'll even hear weil with normal word order, but in clear German, put the verb at the end."],
     ex:[["Ich komme nicht, weil ich krank bin.","I'm not coming because I'm ill."],["Ich komme nicht, denn ich bin krank.","I'm not coming, because I'm ill."]]},
    {title:"Starting with the subordinate clause",
     say:["If the sentence starts with the wenn clause, the main clause starts with the verb. Wenn es regnet, nehme ich die U-Bahn. Verb, comma, verb: you can hear the two verbs meet in the middle."],
     ex:[["Wenn es regnet, nehme ich den Bus.","When it rains, I take the bus."],["Wenn ich Zeit habe, lese ich.","When I have time, I read."],["Weil es kalt ist, bleibe ich zu Hause.","Because it's cold, I'm staying at home."]]}
  ],
  decideIntro:"Listen and decide: is the sentence correct, or is the verb in the wrong place? Decide in the pause.",
  decide:[
    ["Ich bleibe zu Hause, weil ich krank bin.","Correct: weil … bin."],
    ["Ich bleibe zu Hause, weil ich bin krank.","Not standard: after weil, the verb goes to the end: weil ich krank bin."],
    ["Ich glaube, dass er heute kommt.","Correct: dass … kommt."],
    ["Wenn es regnet, ich nehme den Bus.","Wrong: after the wenn clause, the verb comes next: Wenn es regnet, nehme ich den Bus."],
    ["Ich gehe früh ins Bett, denn ich bin müde.","Correct: after denn, normal word order."],
    ["Ich hoffe, dass du kannst kommen.","Wrong: dass du kommen kannst."]
  ],
  produceIntro:"Your turn. Join the two ideas with the word I give you.",
  produce:[
    ["Weil: I'm staying at home. I'm ill.","Ich bleibe zu Hause, weil ich krank bin."],
    ["Dass: I think. Berlin is great.","Ich finde, dass Berlin toll ist."],
    ["Wenn: It rains. I take the bus. Start with wenn.","Wenn es regnet, nehme ich den Bus."],
    ["Denn: I'm going to bed. I'm tired.","Ich gehe ins Bett, denn ich bin müde."],
    ["Weil: I take the bus. I can read there.","Ich fahre Bus, weil ich dort lesen kann."]
  ],
  repeat:[
    ["Ich fahre Rad, weil es schneller ist.","I cycle because it's faster."],
    ["Wenn es regnet, nehme ich die U-Bahn.","When it rains, I take the underground."],
    ["Ich finde, dass das eine gute Idee ist.","I think that's a good idea."],
    ["Ich hoffe, dass du kommen kannst.","I hope that you can come."],
    ["Ich komme nicht, denn ich bin krank.","I'm not coming, because I'm ill."]
  ],
  outro:[
    "Prima! After weil, dass and wenn, the verb goes to the end. After denn, und, aber and oder, the order stays normal.",
    "Say three sentences about your day with weil, dass and wenn. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Ich lerne Deutsch, weil ich in Berlin ___.",o:["wohne","wohnen","wohnt"],a:0,why:"ich wohne, at the end of the weil clause."},
    {q:"Which is correct?",o:["Wenn ich Zeit habe, ich lese.","Wenn ich Zeit habe, lese ich.","Wenn habe ich Zeit, lese ich."],a:1,why:"After the wenn clause, the verb comes first: lese ich."},
    {q:"Why does Jonas cycle to work?",o:["It's cheaper","It's faster","He likes the rain"],a:1,why:"Weil es schneller ist."},
    {q:"Which connector keeps normal word order?",o:["weil","denn","dass"],a:1,why:"denn: denn ich bin krank."},
    {q:"What's new from May?",o:["The company pays for a job ticket","More car parking","A new bus line"],a:0,why:"Die Firma bezahlt ab Mai ein Jobticket."},
    {say:"Say in German: When it rains, I take the bus.",de:"Wenn es regnet, nehme ich den Bus."}
  ]
},

/* =============================== B1 =============================== */
{
  id:"g-b1-erzaehlen", n:1, level:"B1", kind:"grammar", title:"Erzählen: Präteritum, Plusquamperfekt, als und nachdem", en:"Telling a story in the past", topic:"Grammar · Past tense",
  intro:[
    "Hello, this is Frau Weber. At B1 you want to tell real stories. For that you need three things beyond the Perfekt: the Präteritum, the written past used in stories and with common verbs; the Plusquamperfekt, for what happened even earlier; and the connectors als and nachdem.",
    "Listen to a short story first. Then we'll look at how the tenses work together."
  ],
  vocab:[
    ["war, hatte","was, had (Präteritum of sein, haben)","Es war kalt, und ich hatte keine Jacke."],
    ["ging, kam, sah","went, came, saw","Ich ging nach Hause und sah das Licht."],
    ["sagte, fragte, wartete","said, asked, waited","Sie fragte mich, und ich wartete."],
    ["hatte vergessen","had forgotten (Plusquamperfekt)","Ich hatte den Schlüssel vergessen."],
    ["war gegangen","had gone","Er war schon nach Hause gegangen."],
    ["als","when (one event in the past)","Als ich ankam, regnete es."],
    ["nachdem","after (verb to the end)","Nachdem ich gegessen hatte, ging ich spazieren."],
    ["plötzlich","suddenly","Plötzlich klingelte das Telefon."]
  ],
  scene:"Listen. Leonie tells a friend about a strange evening last winter. Listen for the past tenses.",
  speakers:{A:"Leonie",B:"Marco"},
  dialogue:[
    ["A","Ich muss dir was erzählen. Letzten Winter ist mir was total Verrücktes passiert.","I have to tell you something. Last winter something totally crazy happened to me."],
    ["B","Erzähl!","Tell me!"],
    ["A","Es war Freitagabend, und ich kam spät von der Arbeit. Als ich vor der Haustür stand, merkte ich: Mein Schlüssel war weg.","It was Friday evening and I came home late from work. When I was standing at the front door, I noticed: my key was gone."],
    ["B","Oh nein. Wo war er?","Oh no. Where was it?"],
    ["A","Ich hatte ihn im Büro vergessen. Und das Büro war schon zu, weil alle Kollegen nach Hause gegangen waren.","I had left it at the office. And the office was already closed, because all my colleagues had gone home."],
    ["B","Was hast du dann gemacht?","What did you do then?"],
    ["A","Ich rief meine Nachbarin an, denn sie hatte einen Ersatzschlüssel. Aber sie ging nicht ans Telefon.","I called my neighbour, because she had a spare key. But she didn't answer the phone."],
    ["A","Es war kalt, es schneite, und ich hatte keine Mütze dabei. Ich setzte mich ins Café gegenüber und wartete.","It was cold, it was snowing, and I didn't have a hat with me. I sat down in the café opposite and waited."],
    ["B","Und dann?","And then?"],
    ["A","Nachdem ich zwei Tees getrunken hatte, kam ein Mann ins Café. Er sah mich an und sagte: Sie wohnen doch in Nummer zwölf, oder?","After I'd drunk two teas, a man came into the café. He looked at me and said: You live at number twelve, don't you?"],
    ["A","Es war der Mann meiner Nachbarin! Sie war für das Wochenende weggefahren, aber er hatte den Schlüssel.","It was my neighbour's husband! She had gone away for the weekend, but he had the key."],
    ["B","Was für ein Glück! Und den Schlüssel hast du nie wieder vergessen, oder?","What luck! And you never forgot your key again, right?"],
    ["A","Na ja … fast nie.","Well … almost never."]
  ],
  points:[
    {title:"Präteritum or Perfekt?",
     say:["In conversation, Germans use the Perfekt for most verbs. But for sein, haben and the modal verbs, the Präteritum is normal even in speech: war, hatte, konnte, musste.",
          "In stories, written texts and news, the Präteritum is used for all verbs. Regular verbs add t e: sagte, fragte, wartete. Irregular verbs change their vowel: ging, kam, sah, rief, saß."],
     ex:[["Es war kalt, und ich hatte keine Mütze.","It was cold and I had no hat."],["Ich rief meine Nachbarin an.","I called my neighbour."],["Ein Mann kam ins Café und sah mich an.","A man came into the café and looked at me."]]},
    {title:"Plusquamperfekt: one step further back",
     say:["The Plusquamperfekt describes something that happened before another past event. It's built like the Perfekt, but with hatte or war: Ich hatte den Schlüssel vergessen. Die Kollegen waren nach Hause gegangen.",
          "In the story: she stood at the door, that's the past. She had forgotten the key earlier, that's the Plusquamperfekt."],
     ex:[["Ich hatte den Schlüssel im Büro vergessen.","I had left the key at the office."],["Alle waren schon nach Hause gegangen.","Everyone had already gone home."],["Sie war für das Wochenende weggefahren.","She had gone away for the weekend."]]},
    {title:"Als, wenn and nachdem",
     say:["Als means when for a single event in the past: Als ich vor der Tür stand. Wenn means when for repeated events or the present: Immer wenn ich spät komme.",
          "Nachdem means after. It usually takes the Plusquamperfekt, because that action came first: Nachdem ich zwei Tees getrunken hatte, kam ein Mann. All three send the verb to the end."],
     ex:[["Als ich ankam, schneite es.","When I arrived, it was snowing."],["Immer wenn ich müde war, trank ich Kaffee.","Whenever I was tired, I drank coffee."],["Nachdem sie gegessen hatte, ging sie nach Hause.","After she had eaten, she went home."]]}
  ],
  decideIntro:"Listen and decide: which happened first? I'll say a sentence with two actions. Decide in the pause.",
  decide:[
    ["Nachdem ich gefrühstückt hatte, ging ich zur Arbeit.","First breakfast, then work. Gefrühstückt hatte is the Plusquamperfekt."],
    ["Als ich ankam, war der Zug schon abgefahren.","First the train left, then I arrived."],
    ["Ich rief sie an, nachdem ich die Nachricht gelesen hatte.","First I read the message, then I called."],
    ["Er hatte schon gegessen, als seine Frau nach Hause kam.","First he ate, then his wife came home."],
    ["Als das Telefon klingelte, schlief ich.","I was sleeping, then the phone rang."],
    ["Sie war schon gegangen, als ich ins Büro kam.","First she left, then I came into the office."]
  ],
  produceIntro:"Your turn. Join the two sentences with the word I give you. Watch the tenses.",
  produce:[
    ["Als: I arrived. It was raining.","Als ich ankam, regnete es."],
    ["Nachdem: I had eaten. I went for a walk.","Nachdem ich gegessen hatte, ging ich spazieren."],
    ["I had forgotten my key.","Ich hatte meinen Schlüssel vergessen."],
    ["The colleagues had already gone home.","Die Kollegen waren schon nach Hause gegangen."],
    ["Als: I was a child. I lived in Hamburg.","Als ich ein Kind war, wohnte ich in Hamburg."]
  ],
  repeat:[
    ["Es war Freitagabend.","It was Friday evening."],
    ["Als ich vor der Tür stand, merkte ich es.","When I was standing at the door, I noticed it."],
    ["Ich hatte den Schlüssel vergessen.","I had forgotten the key."],
    ["Nachdem ich gegessen hatte, ging ich los.","After I'd eaten, I set off."],
    ["Plötzlich kam ein Mann herein.","Suddenly a man came in."]
  ],
  outro:[
    "Ausgezeichnet! Präteritum for stories and for sein, haben and modals; Plusquamperfekt for what happened before; als for one moment in the past; nachdem with the Plusquamperfekt.",
    "Now tell a short story out loud: something that went wrong once. Use als, nachdem and at least one hatte or war plus participle. Then take the quiz."
  ],
  quiz:[
    {q:"Why couldn't Leonie get her key from the office?",o:["The office was closed because everyone had gone home","She lost her bag","Her neighbour had it"],a:0,why:"Das Büro war schon zu, weil alle Kollegen nach Hause gegangen waren."},
    {q:"Complete: Nachdem er ___, ging er schlafen.",o:["gegessen hat","gegessen hatte","isst"],a:1,why:"nachdem + Plusquamperfekt for the earlier action."},
    {q:"One event in the past: ___ ich in Berlin ankam, schien die Sonne.",o:["Wenn","Als","Wann"],a:1,why:"als = one single event in the past."},
    {q:"What is the Präteritum of 'gehen'?",o:["gehte","ging","gegangen"],a:1,why:"Irregular: ging."},
    {q:"Who helped Leonie in the end?",o:["Her colleague","Her neighbour's husband","A police officer"],a:1,why:"Es war der Mann meiner Nachbarin."},
    {say:"Say in German: When I arrived, it was raining.",de:"Als ich ankam, regnete es.",accept:["Als ich angekommen bin, hat es geregnet."]}
  ]
},

{
  id:"g-b1-relativsatz", n:6, level:"B1", kind:"grammar", title:"Der Mann, der …: Relativsätze", en:"Relative clauses", topic:"Grammar · Sentence structure",
  intro:[
    "Hello! Today's grammar lets you describe people and things precisely: relative clauses. In English: the woman who lives next door, the book that I'm reading.",
    "In German the relative pronoun looks like the article, der, die, das, and its case depends on its role in the relative clause. And of course, the verb goes to the end."
  ],
  vocab:[
    ["der Mann, der …","the man who … (subject)","Der Mann, der dort steht, ist mein Chef."],
    ["die Frau, die …","the woman who …","Die Frau, die neben mir wohnt, ist Ärztin."],
    ["das Buch, das …","the book that …","Das Buch, das ich lese, ist spannend."],
    ["der Film, den …","the film that … (object)","Der Film, den wir gesehen haben, war toll."],
    ["der Kollege, dem …","the colleague to whom …","Der Kollege, dem ich helfe, ist neu."],
    ["die Leute, mit denen …","the people with whom …","Die Leute, mit denen ich arbeite, sind nett."],
    ["die Stadt, in der …","the city in which …","Die Stadt, in der ich wohne, ist klein."],
    ["alles, was …","everything that …","Das ist alles, was ich weiß."]
  ],
  scene:"Listen. At a party, Kerstin points out guests to her partner Ali, who doesn't know anybody. Listen for der, die, das, den and dem in the middle of sentences.",
  speakers:{A:"Kerstin",B:"Ali"},
  dialogue:[
    ["B","Ich kenne hier niemanden. Wer ist der Mann, der am Fenster steht?","I don't know anyone here. Who's the man standing by the window?"],
    ["A","Das ist Robert, der Kollege, mit dem ich das Projekt in Wien gemacht habe.","That's Robert, the colleague I did the project in Vienna with."],
    ["B","Ah, der Robert, von dem du so viel erzählst! Und die Frau, die mit ihm spricht?","Ah, the Robert you talk about so much! And the woman who's talking to him?"],
    ["A","Das ist seine Frau Ines. Sie hat das Restaurant, in dem wir letzte Woche gegessen haben.","That's his wife Ines. She owns the restaurant we ate in last week."],
    ["B","Das Restaurant, das so gute Pasta hat? Super, mit ihr muss ich reden.","The restaurant that has such good pasta? Great, I have to talk to her."],
    ["A","Und siehst du den jungen Mann, den alle anschauen?","And do you see the young man everyone is looking at?"],
    ["B","Den mit der Gitarre?","The one with the guitar?"],
    ["A","Genau. Das ist der Sohn von meiner Chefin. Er ist Musiker in einer Band, die gerade sehr bekannt wird.","Exactly. That's my boss's son. He's a musician in a band that's getting very well known right now."],
    ["B","Und die Chefin selbst?","And the boss herself?"],
    ["A","Sie ist die Frau, der ich gerade das Glas Wein gegeben habe.","She's the woman I just gave the glass of wine to."],
    ["B","Gut. Das ist alles, was ich wissen muss. Ich bleibe in der Nähe der Pasta-Expertin.","Good. That's all I need to know. I'll stay close to the pasta expert."]
  ],
  points:[
    {title:"Gender from the noun, case from the clause",
     say:["The relative pronoun takes its gender and number from the noun it refers to: der Mann, der; die Frau, die; das Restaurant, das.",
          "But its case comes from its job in the relative clause. Der Mann, der dort steht: he stands, subject, nominative. Der Mann, den alle anschauen: everyone looks at him, object, accusative: den. Die Frau, der ich das Glas gegeben habe: I gave it to her, dative: der."],
     ex:[["Der Film, der heute läuft, ist neu.","The film that's on today is new."],["Der Film, den ich sehe, ist neu.","The film that I'm watching is new."],["Der Freund, dem ich helfe, zieht um.","The friend I'm helping is moving."]]},
    {title:"With prepositions",
     say:["If the verb needs a preposition, the preposition comes first: mit dem ich arbeite, in dem wir gegessen haben, von dem du erzählst. Unlike English, you can never put the preposition at the end."],
     ex:[["die Stadt, in der ich wohne","the city I live in"],["der Kollege, mit dem ich arbeite","the colleague I work with"],["die Leute, mit denen ich spreche","the people I talk to"]]},
    {title:"Plural and the dative denen; was and wo",
     say:["In the plural, the relative pronoun is die, but in the dative it's denen: die Leute, mit denen ich arbeite.",
          "After alles, nichts, etwas and das, use was: alles, was ich weiß. And for places, you can use wo: die Stadt, wo ich wohne."],
     ex:[["Das ist alles, was ich weiß.","That's all I know."],["Es gibt nichts, was er nicht kann.","There's nothing he can't do."],["die Stadt, wo ich geboren bin","the town where I was born"]]}
  ],
  decideIntro:"Listen and decide who does what. In each sentence, who is doing the action in the relative clause? Decide in the pause.",
  decide:[
    ["Das ist der Mann, der meinen Bruder kennt.","The man knows my brother. Der: the man is the subject."],
    ["Das ist der Mann, den mein Bruder kennt.","My brother knows the man. Den: the man is the object."],
    ["Die Frau, der ich geholfen habe, ist Lehrerin.","I helped the woman. Der is dative here."],
    ["Der Hund, den das Kind füttert, ist klein.","The child feeds the dog."],
    ["Der Hund, der das Kind sieht, bellt.","The dog sees the child."],
    ["Das sind die Kollegen, denen ich eine Mail geschrieben habe.","I wrote an email to the colleagues."]
  ],
  produceIntro:"Your turn. Make one sentence with a relative clause.",
  produce:[
    ["The man who lives next door is a doctor.","Der Mann, der nebenan wohnt, ist Arzt."],
    ["The book I'm reading is exciting.","Das Buch, das ich lese, ist spannend."],
    ["The film we saw was great.","Der Film, den wir gesehen haben, war toll."],
    ["The city I live in is small.","Die Stadt, in der ich wohne, ist klein."],
    ["The people I work with are nice.","Die Leute, mit denen ich arbeite, sind nett."],
    ["That's all I know.","Das ist alles, was ich weiß."]
  ],
  repeat:[
    ["Wer ist der Mann, der am Fenster steht?","Who is the man standing by the window?"],
    ["Das ist der Kollege, mit dem ich arbeite.","That's the colleague I work with."],
    ["Das Restaurant, in dem wir gegessen haben, war toll.","The restaurant we ate in was great."],
    ["Siehst du den Mann, den alle anschauen?","Do you see the man everyone is looking at?"],
    ["Das ist alles, was ich wissen muss.","That's all I need to know."]
  ],
  outro:[
    "Super! Gender from the noun, case from the job in the clause, preposition at the front, verb at the end. And denen in the dative plural, was after alles and nichts.",
    "Describe three people you know with a relative clause: Meine Schwester ist eine Frau, die … Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Der Film, ___ ich gestern gesehen habe, war gut.",o:["der","den","dem"],a:1,why:"I saw the film: object, accusative masculine: den."},
    {q:"Complete: Die Kollegen, mit ___ ich arbeite, sind nett.",o:["die","denen","den"],a:1,why:"mit + dative plural: denen."},
    {q:"Who is Robert?",o:["Kerstin's boss","The colleague she did a project with in Vienna","A musician"],a:1,why:"Der Kollege, mit dem ich das Projekt in Wien gemacht habe."},
    {q:"'Das ist der Mann, den mein Bruder kennt.' Who knows whom?",o:["The man knows my brother","My brother knows the man"],a:1,why:"den = object; my brother is the subject."},
    {q:"Complete: Das ist alles, ___ ich weiß.",o:["das","was","den"],a:1,why:"After alles: was."},
    {say:"Say in German: The city I live in is small.",de:"Die Stadt, in der ich wohne, ist klein.",accept:["Die Stadt, wo ich wohne, ist klein."]}
  ]
},

{
  id:"g-b1-adjektive", n:8, level:"B1", kind:"grammar", title:"Ein netter Mann, die nette Frau: Adjektivendungen", en:"Adjective endings", topic:"Grammar · Adjectives",
  intro:[
    "Hello, Frau Weber here. Today we take on something many learners fear: adjective endings. Ein netter Mann, die nette Frau, mit dem netten Kollegen.",
    "Don't panic. There's a simple logic: the information about gender and case must appear once, either on the article or on the adjective. If the article shows it, the adjective just adds e or e n. If the article doesn't show it, the adjective has to."
  ],
  vocab:[
    ["der neue Kollege","the new colleague","Der neue Kollege heißt Max."],
    ["ein neuer Kollege","a new colleague","Wir haben einen neuen Kollegen."],
    ["die kleine Wohnung","the small flat","Die kleine Wohnung ist teuer."],
    ["das alte Auto","the old car","Das alte Auto fährt noch gut."],
    ["ein altes Auto","an old car","Er hat ein altes Auto."],
    ["mit dem neuen Chef","with the new boss","Ich spreche mit dem neuen Chef."],
    ["frisches Brot","fresh bread (no article)","Ich kaufe frisches Brot."],
    ["mit kaltem Wasser","with cold water","Wasch das mit kaltem Wasser."]
  ],
  scene:"Listen. Two friends, Jana and Tobias, walk through a flea market. Listen to the endings on the adjectives.",
  speakers:{A:"Jana",B:"Tobias"},
  dialogue:[
    ["A","Schau mal, der blaue Sessel da! Der passt perfekt in mein neues Wohnzimmer.","Look, that blue armchair! It would fit perfectly in my new living room."],
    ["B","Ein blauer Sessel? Dein Sofa ist doch grün.","A blue armchair? Your sofa is green."],
    ["A","Ja, aber ich mag bunte Zimmer. Und hier, eine alte Lampe aus den Siebzigern!","Yes, but I like colourful rooms. And here, an old lamp from the seventies!"],
    ["B","Die alte Lampe ist wirklich schön. Und der Preis ist auch gut.","The old lamp is really pretty. And the price is good too."],
    ["A","Was suchst du eigentlich?","What are you actually looking for?"],
    ["B","Ich suche einen kleinen Tisch für meinen schmalen Balkon.","I'm looking for a small table for my narrow balcony."],
    ["A","Wie wäre es mit dem runden Tisch dort, neben dem großen Spiegel?","How about the round table there, next to the big mirror?"],
    ["B","Oh, ein runder Tisch aus Holz! Perfekt.","Oh, a round wooden table! Perfect."],
    ["A","Und danach trinken wir frischen Kaffee und essen ein Stück warmen Apfelkuchen?","And afterwards we'll have fresh coffee and a piece of warm apple cake?"],
    ["B","Mit dir, meiner besten Freundin? Immer gern!","With you, my best friend? Always!"]
  ],
  points:[
    {title:"After der, die, das: e or en",
     say:["After the definite article, the article already shows gender and case. So the adjective only adds e or e n.",
          "It's e in the nominative singular: der blaue Sessel, die alte Lampe, das neue Auto, and also die alte Lampe and das neue Auto in the accusative. Everywhere else it's e n: den blauen Sessel, dem runden Tisch, die alten Lampen."],
     ex:[["Der blaue Sessel ist schön.","The blue armchair is nice."],["Ich nehme den blauen Sessel.","I'll take the blue armchair."],["neben dem großen Spiegel","next to the big mirror"]]},
    {title:"After ein: the adjective shows what ein can't",
     say:["Ein is the same for der words and das words, so in the nominative the adjective has to show the gender: ein blauer Sessel, with e r for der; ein altes Auto, with e s for das. Eine alte Lampe gets e.",
          "In the accusative masculine: einen blauen Sessel. In the dative, always e n: mit einem alten Auto, mit einer alten Lampe."],
     ex:[["ein runder Tisch","a round table"],["ein neues Wohnzimmer","a new living room"],["Ich suche einen kleinen Tisch.","I'm looking for a small table."]]},
    {title:"No article: the adjective does all the work",
     say:["With no article at all, the adjective takes the ending of the missing article: frischer Kaffee, like der; frische Milch, like die; frisches Brot, like das. Mit kaltem Wasser, like dem.",
          "One small exception: in the genitive masculine and neuter it's e n, but you'll rarely need that."],
     ex:[["Ich trinke frischen Kaffee.","I drink fresh coffee."],["Ich mag bunte Zimmer.","I like colourful rooms."],["Wasch es mit kaltem Wasser.","Wash it with cold water."]]}
  ],
  decideIntro:"Listen and decide: is the noun masculine, feminine or neuter? The adjective ending after ein tells you. Decide in the pause.",
  decide:[
    ["Das ist ein schöner Garten.","Masculine: ein schöner, with e r. Der Garten."],
    ["Das ist ein schönes Haus.","Neuter: ein schönes, with e s. Das Haus."],
    ["Das ist eine schöne Stadt.","Feminine: eine schöne. Die Stadt."],
    ["Er hat ein neues Fahrrad.","Neuter: neues. Das Fahrrad."],
    ["Das ist ein guter Plan.","Masculine: guter. Der Plan."],
    ["Ich trinke kalte Milch.","Feminine: kalte Milch. Die Milch."]
  ],
  produceIntro:"Your turn. Say it in German with the right ending.",
  produce:[
    ["I'm looking for a small table.","Ich suche einen kleinen Tisch."],
    ["The old lamp is pretty.","Die alte Lampe ist schön."],
    ["He has an old car.","Er hat ein altes Auto."],
    ["I'm talking to the new boss.","Ich spreche mit dem neuen Chef."],
    ["I buy fresh bread.","Ich kaufe frisches Brot."],
    ["That's a good idea.","Das ist eine gute Idee."]
  ],
  repeat:[
    ["der blaue Sessel","the blue armchair"],
    ["ein blauer Sessel","a blue armchair"],
    ["eine alte Lampe","an old lamp"],
    ["ein altes Auto","an old car"],
    ["mit dem runden Tisch","with the round table"],
    ["frischer Kaffee und warmer Kuchen","fresh coffee and warm cake"]
  ],
  outro:[
    "Wonderful! The one rule to remember: the gender and case signal appears once. If the article shows it, the adjective gets e or e n. If not, the adjective shows it: e r, e s, e m.",
    "Describe three things in your room with adjectives. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Das ist ein ___ Tisch. (rund)",o:["runde","runder","runden"],a:1,why:"ein + masculine nominative: the adjective shows der → -er."},
    {q:"Complete: Ich nehme den ___ Sessel. (blau)",o:["blaue","blauen","blauer"],a:1,why:"Accusative masculine: -en."},
    {q:"Complete: Er hat ein ___ Auto. (alt)",o:["alte","alter","altes"],a:2,why:"ein + neuter: -es."},
    {q:"What is Tobias looking for?",o:["A blue armchair","A small table for his balcony","An old lamp"],a:1,why:"Ich suche einen kleinen Tisch für meinen schmalen Balkon."},
    {q:"Complete: Ich trinke ___ Kaffee. (frisch, no article)",o:["frische","frischen","frisches"],a:1,why:"No article, accusative masculine: frischen (like den)."},
    {say:"Say in German: I'm looking for a small table.",de:"Ich suche einen kleinen Tisch."}
  ]
},

/* =============================== B2 =============================== */
{
  id:"g-b2-passiv", n:1, level:"B2", kind:"grammar", title:"Das Passiv: wird gemacht, wurde gebaut, ist geöffnet", en:"The passive voice", topic:"Grammar · Verbs",
  intro:[
    "Willkommen zur Grammatikstunde auf B2-Niveau. Ich bin Frau Weber. Heute geht es um das Passiv, das in Nachrichten, Anleitungen und Berichten überall vorkommt.",
    "Wir üben das Vorgangspassiv in allen wichtigen Zeiten, das Passiv mit Modalverben, das Zustandspassiv und typische Ersatzformen wie man, sich lassen und sein plus zu."
  ],
  vocab:[
    ["wird gebaut","Präsens Passiv: es geschieht gerade","Die Brücke wird gebaut."],
    ["wurde gebaut","Präteritum Passiv","Die Brücke wurde neunzehnhundertdreißig gebaut."],
    ["ist gebaut worden","Perfekt Passiv: Achtung, worden ohne ge","Die Brücke ist renoviert worden."],
    ["muss gebaut werden","Passiv mit Modalverb","Die Brücke muss saniert werden."],
    ["ist geschlossen","Zustandspassiv: das Ergebnis","Die Brücke ist seit Montag geschlossen."],
    ["von","nennt die handelnde Person","Die Brücke wurde von einer Firma aus Köln gebaut."],
    ["lässt sich reparieren","kann repariert werden","Der Schaden lässt sich leicht reparieren."],
    ["ist zu beachten","muss beachtet werden","Die Umleitung ist zu beachten."]
  ],
  scene:"Hören Sie eine Lokalnachricht aus dem Radio. Es geht um eine alte Brücke in einer Kleinstadt. Achten Sie auf werden, wurde und worden.",
  speakers:{A:"Sprecherin",B:"Bürgermeister"},
  dialogue:[
    ["A","Und nun zu den Lokalnachrichten. Die Lindenbrücke in Altstadt ist seit heute Morgen für den Verkehr gesperrt."],
    ["A","Bei einer Routinekontrolle wurden letzte Woche tiefe Risse im Beton entdeckt. Die Brücke wurde neunzehnhundertvierunddreißig gebaut und ist seitdem nie grundlegend saniert worden."],
    ["A","Wir haben mit Bürgermeister Klaus Becker gesprochen."],
    ["B","Die Sicherheit der Menschen hat oberste Priorität. Deshalb musste die Brücke sofort geschlossen werden. Der Verkehr wird über die Bundesstraße umgeleitet."],
    ["A","Wie lange wird die Sanierung dauern?"],
    ["B","Das kann im Moment noch nicht gesagt werden. Zuerst müssen weitere Gutachten erstellt werden. Wir hoffen aber, dass die Arbeiten im Frühjahr begonnen werden können."],
    ["A","Und die Kosten?"],
    ["B","Die Kosten werden auf etwa vier Millionen Euro geschätzt. Ein großer Teil wird vom Land übernommen."],
    ["A","Für Fußgänger und Radfahrer ist eine Fähre eingerichtet worden. Sie fährt ab morgen alle zwanzig Minuten. Die Fahrpläne sind auf der Website der Stadt zu finden."],
    ["A","Die Schule am Lindenplatz ist von der Sperrung besonders betroffen. Hier wird über einen zusätzlichen Schulbus nachgedacht."]
  ],
  points:[
    {title:"Vorgangspassiv in allen Zeiten",
     say:["Das Passiv bildet man mit werden und dem Partizip zwei. Präsens: Der Verkehr wird umgeleitet. Präteritum: Die Brücke wurde gebaut.",
          "Im Perfekt benutzt man sein und worden, ohne g e: Die Brücke ist nie saniert worden. Das ist eine typische Fehlerquelle. Worden ist nur im Passiv richtig, geworden bedeutet become.",
          "Wer etwas tut, nennt man mit von plus Dativ: Ein großer Teil wird vom Land übernommen. Oft lässt man es aber einfach weg, weil die Handlung wichtiger ist als die Person."],
     ex:[["Die Brücke wird gesperrt.","The bridge is being closed."],["Die Brücke wurde gesperrt.","The bridge was closed."],["Die Brücke ist gesperrt worden.","The bridge has been closed."],["Die Kosten werden vom Land übernommen.","The costs are covered by the state."]]},
    {title:"Passiv mit Modalverben",
     say:["Mit einem Modalverb steht am Ende das Partizip zwei und werden im Infinitiv: Die Brücke muss saniert werden. Das kann noch nicht gesagt werden.",
          "In der Vergangenheit steht das Modalverb im Präteritum: Die Brücke musste sofort geschlossen werden."],
     ex:[["Die Brücke muss saniert werden.","The bridge must be renovated."],["Das kann noch nicht gesagt werden.","That can't be said yet."],["Die Brücke musste geschlossen werden.","The bridge had to be closed."]]},
    {title:"Zustandspassiv und Ersatzformen",
     say:["Das Zustandspassiv mit sein beschreibt das Ergebnis: Die Brücke wird gesperrt, das ist der Vorgang. Die Brücke ist gesperrt, das ist der Zustand danach.",
          "Statt Passiv benutzt man oft Ersatzformen: man: Man sperrt die Brücke. Sich lassen für eine Möglichkeit: Das lässt sich reparieren. Und sein plus zu für eine Möglichkeit oder Notwendigkeit: Die Fahrpläne sind auf der Website zu finden."],
     ex:[["Die Tür wird geschlossen. Die Tür ist geschlossen.","The door is being closed. The door is closed."],["Das Problem lässt sich lösen.","The problem can be solved."],["Die Regeln sind zu beachten.","The rules must be followed."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Beschreibt der Satz einen Vorgang, also etwas, das passiert, oder einen Zustand, also ein Ergebnis? Entscheiden Sie in der Pause.",
  decide:[
    ["Das Fenster wird geöffnet.","Vorgang: wird geöffnet."],
    ["Das Fenster ist geöffnet.","Zustand: ist geöffnet."],
    ["Die Straße ist gesperrt worden.","Vorgang im Perfekt: ist gesperrt worden."],
    ["Die Straße ist seit Montag gesperrt.","Zustand: ist gesperrt."],
    ["Der Brief wurde gestern geschrieben.","Vorgang im Präteritum: wurde geschrieben."],
    ["Der Tisch ist schon gedeckt.","Zustand: ist gedeckt."]
  ],
  produceIntro:"Jetzt sind Sie dran. Formen Sie den Satz ins Passiv um. Lassen Sie man weg.",
  produce:[
    ["Man baut eine neue Schule.","Eine neue Schule wird gebaut."],
    ["Man baute die Brücke neunzehnhundertvierunddreißig.","Die Brücke wurde neunzehnhundertvierunddreißig gebaut."],
    ["Man hat den Fehler gefunden.","Der Fehler ist gefunden worden."],
    ["Man muss das Dach reparieren.","Das Dach muss repariert werden."],
    ["Man kann das Problem lösen. Mit sich lassen.","Das Problem lässt sich lösen."]
  ],
  repeat:[
    ["Die Brücke wird saniert.","The bridge is being renovated."],
    ["Die Brücke wurde neunzehnhundertvierunddreißig gebaut.","The bridge was built in 1934."],
    ["Sie ist nie saniert worden.","It has never been renovated."],
    ["Die Brücke muss sofort geschlossen werden.","The bridge must be closed immediately."],
    ["Das lässt sich leicht reparieren.","That can be repaired easily."],
    ["Die Fahrpläne sind online zu finden.","The timetables can be found online."]
  ],
  outro:[
    "Sehr gut. Passiv mit werden für den Vorgang, mit sein für den Zustand, worden im Perfekt, werden am Ende mit Modalverben, und die Ersatzformen man, sich lassen und sein plus zu.",
    "Beschreiben Sie laut, was in Ihrer Stadt gerade gebaut, renoviert oder geplant wird. Danach können Sie das Quiz machen."
  ],
  quiz:[
    {q:"Warum ist die Brücke gesperrt?",o:["Wegen eines Unfalls","Weil tiefe Risse im Beton entdeckt wurden","Wegen eines Festes"],a:1,why:"Bei einer Routinekontrolle wurden tiefe Risse entdeckt."},
    {q:"Ergänzen Sie: Die Brücke ist nie saniert ___.",o:["geworden","worden","werden"],a:1,why:"Perfekt Passiv: worden, ohne ge-."},
    {q:"Ergänzen Sie: Das Dach muss repariert ___.",o:["werden","worden","wird"],a:0,why:"Modalverb + Partizip II + werden."},
    {q:"Was bedeutet „Das lässt sich lösen“?",o:["Das muss gelöst werden","Das kann gelöst werden","Das wurde gelöst"],a:1,why:"sich lassen = Möglichkeit."},
    {q:"Wie kommen Fußgänger jetzt über den Fluss?",o:["Mit einer Fähre","Mit dem Schulbus","Über die Bundesstraße"],a:0,why:"Für Fußgänger und Radfahrer ist eine Fähre eingerichtet worden."},
    {say:"Formen Sie ins Passiv um: „Man muss die Brücke sanieren.“",de:"Die Brücke muss saniert werden."}
  ]
},

{
  id:"g-b2-konnektoren", n:3, level:"B2", kind:"grammar", title:"Konnektoren: Gegensatz, Folge, Zweck", en:"Connectors for contrast, consequence and purpose", topic:"Grammar · Connectors",
  intro:[
    "Willkommen! Hier ist Frau Weber. Heute geht es um Konnektoren, die Wörter, die Ihre Argumente verbinden. Auf B2-Niveau sollten Sie Gegensätze, Folgen und Ziele präzise ausdrücken können.",
    "Das Schwierige ist nicht die Bedeutung, sondern die Wortstellung. Es gibt drei Gruppen: Konjunktionen ohne Einfluss auf die Wortstellung, wie aber und denn; Subjunktionen mit Verb am Ende, wie obwohl, sodass und damit; und Adverbien mit Verb direkt danach, wie trotzdem, deshalb und folglich. Dazu kommen zweiteilige Konnektoren."
  ],
  vocab:[
    ["obwohl","Gegensatz, Verb am Ende","Obwohl es teuer ist, kaufe ich es."],
    ["trotzdem","Gegensatz, Verb direkt danach","Es ist teuer. Trotzdem kaufe ich es."],
    ["trotz","Gegensatz, Präposition mit Genitiv","Trotz des Preises kaufe ich es."],
    ["sodass","Folge, Verb am Ende","Es regnete stark, sodass das Spiel ausfiel."],
    ["deshalb, daher, folglich","Folge, Verb direkt danach","Es regnete. Deshalb fiel das Spiel aus."],
    ["damit / um … zu","Zweck","Ich spare, damit meine Kinder studieren können."],
    ["während","Gegensatz zwischen zwei Dingen","Während er gern reist, bleibt sie lieber zu Hause."],
    ["je … desto","Proportion","Je mehr ich übe, desto besser spreche ich."],
    ["nicht nur … sondern auch","Steigerung","Das ist nicht nur billig, sondern auch gut."],
    ["weder … noch","doppelte Verneinung","Ich habe weder Zeit noch Geld."]
  ],
  scene:"Hören Sie eine Diskussion in einem Podcast über das Thema: Sollte man ein Jahr im Ausland verbringen? Achten Sie auf die Konnektoren.",
  speakers:{A:"Moderator",B:"Lea",C:"Herr Vogt"},
  dialogue:[
    ["A","Lea, Sie haben nach dem Abitur ein Jahr in Neuseeland verbracht. Würden Sie das empfehlen?"],
    ["B","Auf jeden Fall. Obwohl ich am Anfang großes Heimweh hatte, war es das beste Jahr meines Lebens. Ich habe nicht nur Englisch gelernt, sondern auch viel über mich selbst."],
    ["A","Herr Vogt, Sie sind Berufsberater. Sehen Sie das auch so?"],
    ["C","Grundsätzlich ja. Je früher junge Menschen selbstständig werden, desto leichter fällt ihnen später der Berufseinstieg. Trotzdem rate ich, so ein Jahr gut zu planen."],
    ["A","Warum?"],
    ["C","Viele fahren los, ohne ein Ziel zu haben. Folglich kommen sie zurück und wissen genauso wenig wie vorher, was sie studieren wollen."],
    ["B","Das stimmt zwar, aber gerade die Zeit ohne Plan hat mir geholfen. Während meine Freunde sofort ins Studium gestartet sind, hatte ich Zeit nachzudenken."],
    ["C","Ein wichtiger Punkt sind auch die Kosten. Trotz vieler Stipendien können sich nicht alle Familien ein Auslandsjahr leisten."],
    ["B","Deshalb habe ich dort gearbeitet, damit ich meine Reise selbst finanzieren konnte. Ich habe auf Farmen geholfen, um Unterkunft und Essen zu bekommen."],
    ["A","Was ist Ihr Fazit, Herr Vogt?"],
    ["C","Ein Auslandsjahr ist weder Pflicht noch Zeitverschwendung. Wer es bewusst plant, profitiert enorm, sodass ich es grundsätzlich empfehlen würde."]
  ],
  points:[
    {title:"Drei Gruppen, drei Wortstellungen",
     say:["Erstens: aber, denn, und, oder, sondern. Sie stehen auf Position null, die Wortstellung bleibt normal: Ich hatte Heimweh, aber es war toll.",
          "Zweitens: obwohl, während, sodass, damit, weil. Sie leiten einen Nebensatz ein, das Verb steht am Ende: obwohl ich Heimweh hatte.",
          "Drittens: trotzdem, deshalb, folglich, daher. Sie sind Adverbien auf Position eins, also folgt direkt das Verb: Trotzdem rate ich … Folglich kommen sie zurück …"],
     ex:[["Ich hatte Heimweh, aber ich blieb.","I was homesick, but I stayed."],["Obwohl ich Heimweh hatte, blieb ich.","Although I was homesick, I stayed."],["Ich hatte Heimweh. Trotzdem blieb ich.","I was homesick. Nevertheless I stayed."]]},
    {title:"Folge und Zweck",
     say:["Sodass zeigt eine Folge, also ein Ergebnis: Es regnete, sodass das Spiel ausfiel. Damit und um zu zeigen einen Zweck, also eine Absicht.",
          "Um zu benutzt man, wenn das Subjekt in beiden Teilen gleich ist: Ich arbeite, um Geld zu verdienen. Wenn die Subjekte verschieden sind, braucht man damit: Ich arbeite, damit meine Kinder studieren können."],
     ex:[["Er hat verschlafen, sodass er den Zug verpasst hat.","He overslept, so he missed the train."],["Ich habe gearbeitet, um die Reise zu finanzieren.","I worked to finance the trip."],["Ich spreche langsam, damit alle mich verstehen.","I speak slowly so that everyone understands me."]]},
    {title:"Zweiteilige Konnektoren",
     say:["Je mehr, desto besser: Nach je steht das Verb am Ende, nach desto folgt direkt das Verb. Je früher man anfängt, desto leichter fällt es.",
          "Nicht nur, sondern auch verstärkt. Weder, noch verneint beide Teile. Sowohl, als auch bedeutet: beides. Entweder, oder: eins von beiden."],
     ex:[["Je mehr ich höre, desto mehr verstehe ich.","The more I listen, the more I understand."],["Er spricht nicht nur Deutsch, sondern auch Japanisch.","He speaks not only German but also Japanese."],["Ich habe weder Zeit noch Lust.","I have neither time nor inclination."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Drückt der Satz einen Gegensatz, eine Folge oder einen Zweck aus? Entscheiden Sie in der Pause.",
  decide:[
    ["Obwohl er müde war, arbeitete er weiter.","Gegensatz: obwohl."],
    ["Er war müde, deshalb ging er früh ins Bett.","Folge: deshalb."],
    ["Er trinkt Kaffee, um wach zu bleiben.","Zweck: um zu."],
    ["Es schneite stark, sodass die Schule geschlossen blieb.","Folge: sodass."],
    ["Er war krank. Trotzdem ging er zur Arbeit.","Gegensatz: trotzdem."],
    ["Ich erkläre es noch einmal, damit alle es verstehen.","Zweck: damit."]
  ],
  produceIntro:"Jetzt Sie. Verbinden Sie die beiden Sätze mit dem Konnektor, den ich nenne.",
  produce:[
    ["Trotzdem: Es regnet. Wir gehen spazieren.","Es regnet. Trotzdem gehen wir spazieren."],
    ["Obwohl: Es regnet. Wir gehen spazieren. Beginnen Sie mit obwohl.","Obwohl es regnet, gehen wir spazieren."],
    ["Um zu: Ich lerne Deutsch. Ich will in Wien arbeiten.","Ich lerne Deutsch, um in Wien zu arbeiten."],
    ["Damit: Ich spreche langsam. Alle verstehen mich.","Ich spreche langsam, damit alle mich verstehen."],
    ["Je, desto: Man übt mehr. Man spricht besser.","Je mehr man übt, desto besser spricht man."]
  ],
  repeat:[
    ["Obwohl ich Heimweh hatte, war es eine tolle Zeit.","Although I was homesick, it was a great time."],
    ["Trotzdem rate ich, alles gut zu planen.","Nevertheless I advise planning everything well."],
    ["Je früher, desto besser.","The sooner, the better."],
    ["Ich habe gearbeitet, um die Reise zu finanzieren.","I worked to finance the trip."],
    ["Das ist weder Pflicht noch Zeitverschwendung.","That's neither compulsory nor a waste of time."],
    ["Ich habe nicht nur Englisch gelernt, sondern auch viel über mich.","I learned not only English but also a lot about myself."]
  ],
  outro:[
    "Ausgezeichnet. Achten Sie immer auf die Gruppe: Konjunktion, Subjunktion mit Verb am Ende, oder Adverb mit Verb direkt danach. Und um zu nur bei gleichem Subjekt.",
    "Sagen Sie laut Ihre Meinung zu einem Auslandsjahr und benutzen Sie mindestens vier verschiedene Konnektoren. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Welcher Satz ist richtig?",o:["Trotzdem ich bleibe.","Trotzdem bleibe ich.","Trotzdem ich bleiben."],a:1,why:"trotzdem = Adverb auf Position 1, danach das Verb."},
    {q:"Ergänzen Sie: Ich arbeite, ___ meine Kinder studieren können.",o:["um","damit","sodass"],a:1,why:"Verschiedene Subjekte, Zweck: damit."},
    {q:"Warum hat Lea in Neuseeland gearbeitet?",o:["Um ihre Reise selbst zu finanzieren","Weil sie kein Englisch sprach","Um Lehrerin zu werden"],a:0,why:"Damit ich meine Reise selbst finanzieren konnte."},
    {q:"Was kritisiert Herr Vogt?",o:["Dass viele ohne Ziel losfahren","Dass Neuseeland zu weit ist","Dass Stipendien zu hoch sind"],a:0,why:"Viele fahren los, ohne ein Ziel zu haben."},
    {q:"Ergänzen Sie: Je mehr ich lese, ___ verstehe ich.",o:["desto mehr","so mehr","je mehr"],a:0,why:"je … desto."},
    {say:"Sagen Sie mit obwohl: „Es ist teuer. Ich kaufe es.“ Beginnen Sie mit obwohl.",de:"Obwohl es teuer ist, kaufe ich es."}
  ]
},

{
  id:"g-b2-konjunktiv2", n:6, level:"B2", kind:"grammar", title:"Wenn ich das gewusst hätte: Konjunktiv II", en:"The Konjunktiv II: unreal, wishes and politeness", topic:"Grammar · Verbs",
  intro:[
    "Hallo, hier ist Frau Weber. Heute geht es um den Konjunktiv zwei, die Form für alles, was nicht real ist: Wünsche, Träume, irreale Bedingungen, Ratschläge und höfliche Bitten.",
    "Wir üben die Gegenwart, also ich hätte, ich wäre, ich würde, und die Vergangenheit, also ich hätte gemacht, ich wäre gegangen. Und wir hören, wie man mit als ob einen falschen Eindruck beschreibt."
  ],
  vocab:[
    ["ich hätte","I would have (haben)","Wenn ich Zeit hätte, würde ich reisen."],
    ["ich wäre","I would be (sein)","Ich wäre gern am Meer."],
    ["ich würde + Infinitiv","I would + verb","Ich würde gern Spanisch lernen."],
    ["ich könnte, müsste, sollte","I could, would have to, should","Du solltest mehr schlafen."],
    ["ich käme, ginge, wüsste","I would come, go, know (old forms, still common with some verbs)","Wenn ich das wüsste!"],
    ["hätte gemacht","would have done (past)","Ich hätte das anders gemacht."],
    ["wäre gegangen","would have gone (past)","Wir wären fast nicht gekommen."],
    ["als ob","as if","Er tut so, als ob er alles wüsste."]
  ],
  scene:"Hören Sie: Zwei Geschwister, Ben und Clara, sitzen am Flughafen. Ihr Flug ist gestrichen worden. Achten Sie auf hätte, wäre und würde.",
  speakers:{A:"Clara",B:"Ben"},
  dialogue:[
    ["A","Ich fasse es nicht. Gestrichen! Wenn wir den früheren Flug genommen hätten, wären wir jetzt schon in Lissabon."],
    ["B","Ja, ja. Und wenn du nicht so lange gepackt hättest, hätten wir den früheren Flug auch bekommen."],
    ["A","Sehr witzig. Was machen wir jetzt? Ich wäre so gern heute Abend am Strand."],
    ["B","Ich würde vorschlagen, dass wir erst mal etwas essen. Mit leerem Magen kann ich nicht denken."],
    ["A","Du tust so, als ob das alles kein Problem wäre."],
    ["B","Es ist auch kein großes Problem. Wenn wir morgen früh fliegen, verlieren wir nur einen halben Tag."],
    ["A","Könntest du wenigstens mal bei der Airline anrufen? Vielleicht gibt es noch einen Platz in der Abendmaschine."],
    ["B","Würdest du so nett sein und mir die Buchungsnummer geben?"],
    ["A","Hier. Ach, hätte ich doch eine Reiseversicherung abgeschlossen!"],
    ["B","Weißt du was? An deiner Stelle würde ich mich jetzt entspannen. Wir sind zusammen, wir haben Urlaub. Es könnte schlimmer sein."],
    ["A","Du hast recht. Wenn ich nicht so müde wäre, würde ich jetzt sogar lachen."],
    ["B","Gute Nachrichten! Es gibt noch zwei Plätze heute Abend um neun."],
    ["A","Siehst du? Ich hätte gleich gesagt, du sollst anrufen!"]
  ],
  points:[
    {title:"Gegenwart: hätte, wäre, würde",
     say:["Für irreale Situationen in der Gegenwart benutzt man bei haben und sein hätte und wäre, bei den Modalverben könnte, müsste, sollte, dürfte, und bei fast allen anderen Verben würde plus Infinitiv.",
          "Wenn ich Zeit hätte, würde ich reisen. Das heißt: Ich habe keine Zeit, und ich reise nicht. Einige alte Formen sind im Alltag noch lebendig: ich wüsste, ich käme, es ginge, ich bräuchte."],
     ex:[["Wenn ich nicht so müde wäre, würde ich lachen.","If I weren't so tired, I'd laugh."],["Ich wäre gern am Strand.","I'd love to be on the beach."],["Wenn ich das wüsste!","If only I knew!"]]},
    {title:"Vergangenheit: hätte oder wäre plus Partizip",
     say:["Für irreale Situationen in der Vergangenheit: hätte oder wäre plus Partizip zwei. Die Wahl ist wie im Perfekt: Wir wären in Lissabon gewesen. Wir hätten den Flug genommen.",
          "Mit Modalverben entstehen zwei Infinitive am Ende: Wir hätten früher losfahren müssen. Und ohne wenn steht das Verb am Anfang: Hätte ich das gewusst, wäre ich gekommen."],
     ex:[["Wenn wir den Flug genommen hätten, wären wir schon da.","If we'd taken the flight, we'd already be there."],["Ich hätte eine Versicherung abschließen sollen.","I should have taken out insurance."],["Hätte ich das gewusst, wäre ich gekommen.","Had I known, I would have come."]]},
    {title:"Wünsche, Höflichkeit, Ratschläge, als ob",
     say:["Wünsche: Hätte ich doch eine Versicherung! Wenn ich nur mehr Zeit hätte!",
          "Höflichkeit: Könntest du mal anrufen? Würden Sie mir bitte helfen? Ratschläge: An deiner Stelle würde ich … Du solltest …",
          "Und als ob beschreibt einen Eindruck, der nicht stimmt: Du tust so, als ob das kein Problem wäre."],
     ex:[["Könnten Sie mir bitte helfen?","Could you please help me?"],["An deiner Stelle würde ich mich entspannen.","If I were you, I'd relax."],["Er tut so, als ob er alles wüsste.","He acts as if he knew everything."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist die Situation real, oder ist sie irreal, also nur gedacht? Entscheiden Sie in der Pause.",
  decide:[
    ["Wenn ich Zeit habe, komme ich.","Real: Es ist möglich, dass ich Zeit habe."],
    ["Wenn ich Zeit hätte, würde ich kommen.","Irreal: Ich habe keine Zeit."],
    ["Wenn er angerufen hätte, wäre ich gekommen.","Irreal in der Vergangenheit: Er hat nicht angerufen."],
    ["Als er anrief, kam ich sofort.","Real: Er hat angerufen, und ich bin gekommen."],
    ["Sie tut so, als ob sie krank wäre.","Irreal: Sie ist nicht wirklich krank."],
    ["Er hat das Spiel gewonnen.","Real: Indikativ."],
    ["Er hätte das Spiel fast gewonnen.","Irreal: Er hat nicht gewonnen."]
  ],
  produceIntro:"Jetzt Sie. Ich beschreibe die Realität. Sagen Sie den irrealen Satz mit wenn.",
  produce:[
    ["Ich habe keine Zeit. Ich reise nicht.","Wenn ich Zeit hätte, würde ich reisen."],
    ["Ich bin müde. Ich komme nicht mit.","Wenn ich nicht müde wäre, würde ich mitkommen."],
    ["Wir haben den Zug verpasst. Wir sind zu spät gekommen.","Wenn wir den Zug nicht verpasst hätten, wären wir nicht zu spät gekommen."],
    ["Machen Sie diese Bitte höflich: Rufen Sie mich an!","Könnten Sie mich bitte anrufen?"],
    ["Geben Sie einen Rat mit „an deiner Stelle“: mehr schlafen.","An deiner Stelle würde ich mehr schlafen."]
  ],
  repeat:[
    ["Wenn ich Zeit hätte, würde ich reisen.","If I had time, I'd travel."],
    ["Ich wäre jetzt so gern am Strand.","I'd so love to be on the beach now."],
    ["Hätte ich das nur gewusst!","If only I'd known!"],
    ["Wir hätten früher losfahren sollen.","We should have left earlier."],
    ["Könntest du mal bei der Airline anrufen?","Could you call the airline?"],
    ["Du tust so, als ob das kein Problem wäre.","You're acting as if that's no problem."]
  ],
  outro:[
    "Wunderbar. Konjunktiv zwei: hätte, wäre, würde für die Gegenwart; hätte oder wäre plus Partizip für die Vergangenheit; und dazu Wünsche, Höflichkeit, Ratschläge und als ob.",
    "Erzählen Sie laut: Was würden Sie tun, wenn Sie ein Jahr frei hätten? Und was hätten Sie in Ihrem Leben anders gemacht? Danach können Sie das Quiz machen."
  ],
  quiz:[
    {q:"„Wenn ich Zeit hätte, würde ich reisen.“ Was ist real?",o:["Ich habe Zeit und reise","Ich habe keine Zeit und reise nicht","Ich hatte Zeit"],a:1,why:"Konjunktiv II = irreal."},
    {q:"Ergänzen Sie: Wenn wir den Flug genommen ___, wären wir jetzt in Lissabon.",o:["haben","hätten","würden"],a:1,why:"Vergangenheit: hätten + Partizip."},
    {q:"Was schlägt Ben zuerst vor?",o:["Nach Hause zu fahren","Erst mal etwas zu essen","Eine Versicherung abzuschließen"],a:1,why:"Ich würde vorschlagen, dass wir erst mal etwas essen."},
    {q:"Welcher Satz ist am höflichsten?",o:["Ruf an!","Du rufst an.","Könntest du bitte anrufen?"],a:2,why:"Konjunktiv II macht Bitten höflich."},
    {q:"Ergänzen Sie: Wir hätten früher losfahren ___.",o:["gemusst","müssen","musste"],a:1,why:"Modalverb in der Vergangenheit: zwei Infinitive am Ende."},
    {say:"Sagen Sie: „If I had time, I would travel.“",de:"Wenn ich Zeit hätte, würde ich reisen."}
  ]
},

/* =============================== C1 =============================== */
{
  id:"g-c1-konjunktiv1", n:1, level:"C1", kind:"grammar", title:"Er sagte, er sei … – Indirekte Rede", en:"Reported speech with Konjunktiv I", topic:"Grammar · Verbs",
  intro:[
    "Willkommen zur C1-Grammatik. Ich bin Frau Weber. Heute geht es um die indirekte Rede, die in Nachrichten, Berichten, Protokollen und wissenschaftlichen Texten allgegenwärtig ist.",
    "Wir klären, wie der Konjunktiv eins gebildet wird, wann man auf den Konjunktiv zwei ausweicht, wie man Vergangenheit, Zukunft, Fragen und Aufforderungen wiedergibt, und welche Rolle die indirekte Rede für die journalistische Distanz spielt."
  ],
  vocab:[
    ["er sei","Konjunktiv I von sein","Der Minister sagte, die Lage sei ernst."],
    ["sie habe","Konjunktiv I von haben","Sie erklärte, sie habe keine Zeit."],
    ["es gebe","Konjunktiv I von geben","Es hieß, es gebe keine Alternative."],
    ["er habe gesagt / sei gegangen","Konjunktiv I der Vergangenheit","Er betonte, er habe nichts gewusst."],
    ["sie werde","Konjunktiv I der Zukunft","Sie kündigte an, sie werde zurücktreten."],
    ["ob / wann","indirekte Frage","Er fragte, ob die Daten sicher seien."],
    ["solle / möge","indirekte Aufforderung","Sie forderte, man solle sofort handeln."],
    ["laut / zufolge","Quellenangabe","Laut dem Bericht sei die Zahl gestiegen."]
  ],
  scene:"Hören Sie eine Nachrichtensendung. Die Sprecherin berichtet über eine Pressekonferenz zu einem Datenleck bei einer Krankenkasse. Danach spricht ein Korrespondent.",
  speakers:{A:"Sprecherin",B:"Korrespondent"},
  dialogue:[
    ["A","Nach dem Datenleck bei der Krankenkasse Nordwest hat sich heute der Vorstandsvorsitzende Michael Hartung geäußert."],
    ["A","Hartung sagte, die Kasse bedaure den Vorfall zutiefst. Man habe sofort reagiert und alle betroffenen Systeme abgeschaltet. Es gebe derzeit keine Hinweise darauf, dass Gesundheitsdaten veröffentlicht worden seien."],
    ["A","Auf die Frage, wie viele Versicherte betroffen seien, antwortete Hartung, das könne er noch nicht genau sagen. Man gehe aber von etwa zweihunderttausend Personen aus."],
    ["A","Verbraucherschützer werfen der Kasse vor, sie habe zu spät informiert. Laut einem Sprecher der Verbraucherzentrale hätten die Versicherten bereits vor zwei Wochen gewarnt werden müssen."],
    ["A","Wir schalten zu unserem Korrespondenten in Hamburg."],
    ["B","Die Stimmung auf der Pressekonferenz war angespannt. Mehrere Journalisten wollten wissen, warum die Öffentlichkeit erst jetzt informiert werde. Hartung erklärte, man habe zunächst das Ausmaß prüfen müssen, um keine Panik auszulösen."],
    ["B","Die Datenschutzbeauftragte des Landes forderte, die Kasse solle allen Betroffenen kostenlose Beratung anbieten. Hartung kündigte an, er werde das prüfen lassen."],
    ["B","Ob personelle Konsequenzen folgen werden, ließ er offen. Er betonte lediglich, er selbst habe von der Sicherheitslücke nichts gewusst."]
  ],
  points:[
    {title:"Bildung des Konjunktiv I",
     say:["Der Konjunktiv eins wird vom Infinitivstamm gebildet: er komme, sie habe, es gebe, man könne. Sein ist unregelmäßig: ich sei, er sei, sie seien.",
          "In der Praxis braucht man fast nur die dritte Person, denn in Berichten spricht man über andere. Er sagte, die Kasse bedaure den Vorfall."],
     ex:[["Hartung sagte, die Lage sei unter Kontrolle.","Hartung said the situation was under control."],["Sie erklärte, es gebe keine Alternative.","She explained there was no alternative."],["Er meinte, man könne das nicht ausschließen.","He said that couldn't be ruled out."]]},
    {title:"Ersatzform: Konjunktiv II",
     say:["Wenn der Konjunktiv eins genauso klingt wie der Indikativ, nimmt man den Konjunktiv zwei. Das passiert vor allem im Plural: sie haben ist gleich Indikativ, also: sie hätten. Laut Verbraucherzentrale hätten die Versicherten gewarnt werden müssen.",
          "Im Alltag benutzen viele Menschen überhaupt keinen Konjunktiv eins, sondern würde oder den Indikativ: Er hat gesagt, er kommt später. Im formellen Deutsch und in den Medien ist der Konjunktiv eins aber Standard."],
     ex:[["Sie sagten, sie hätten keine Zeit.","They said they had no time."],["Die Experten meinen, die Zahlen würden steigen.","The experts think the numbers will rise."],["Er hat gesagt, er kommt später.","He said he's coming later. (colloquial)"]]},
    {title:"Zeiten, Fragen, Aufforderungen",
     say:["Vergangenheit: habe oder sei plus Partizip: Er betonte, er habe nichts gewusst. Zukunft: werde plus Infinitiv: Er werde das prüfen lassen.",
          "Fragen gibt man mit ob oder dem Fragewort wieder: Sie wollten wissen, warum die Öffentlichkeit erst jetzt informiert werde. Aufforderungen mit sollen oder höflich mit mögen: Sie forderte, die Kasse solle Beratung anbieten."],
     ex:[["Er betonte, er habe nichts gewusst.","He stressed that he had known nothing."],["Sie fragte, ob die Daten sicher seien.","She asked whether the data was safe."],["Er bat, man möge ihn nicht stören.","He asked not to be disturbed."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Gibt der Sprecher eine eigene Aussage wieder, oder berichtet er, was jemand anderes gesagt hat? Entscheiden Sie in der Pause.",
  decide:[
    ["Die Lage ist unter Kontrolle.","Eigene Aussage: Indikativ."],
    ["Die Lage sei unter Kontrolle.","Wiedergabe: Konjunktiv I. Der Sprecher übernimmt keine Verantwortung für die Aussage."],
    ["Es gebe keine Hinweise auf einen Angriff.","Wiedergabe: gebe."],
    ["Es gibt keine Hinweise auf einen Angriff.","Eigene Aussage: gibt."],
    ["Die Betroffenen hätten zu spät davon erfahren.","Wiedergabe: Konjunktiv II als Ersatzform im Plural."],
    ["Er habe davon nichts gewusst.","Wiedergabe der Vergangenheit: habe gewusst."]
  ],
  produceIntro:"Jetzt Sie. Ich sage einen Satz in direkter Rede. Geben Sie ihn in indirekter Rede wieder.",
  produce:[
    ["Der Minister sagt: „Die Lage ist ernst.“","Der Minister sagt, die Lage sei ernst."],
    ["Sie erklärt: „Ich habe keine Zeit.“","Sie erklärt, sie habe keine Zeit."],
    ["Er betont: „Ich habe nichts gewusst.“","Er betont, er habe nichts gewusst."],
    ["Sie fragt: „Sind die Daten sicher?“","Sie fragt, ob die Daten sicher seien."],
    ["Die Ärzte sagen: „Wir haben zu wenig Personal.“","Die Ärzte sagen, sie hätten zu wenig Personal."]
  ],
  repeat:[
    ["Er sagte, die Kasse bedaure den Vorfall.","He said the insurer regretted the incident."],
    ["Es gebe derzeit keine Hinweise darauf.","There were currently no indications of that."],
    ["Man habe sofort reagiert.","They had reacted immediately."],
    ["Er werde das prüfen lassen.","He would have it looked into."],
    ["Sie forderte, die Kasse solle Beratung anbieten.","She demanded that the insurer offer advice."]
  ],
  outro:[
    "Sehr gut. Konjunktiv eins vom Infinitivstamm, Konjunktiv zwei als Ersatz, wenn die Form nicht eindeutig ist, und habe, sei oder werde für Vergangenheit und Zukunft.",
    "Hören Sie heute Abend die Nachrichten und achten Sie auf sei, habe und gebe. Geben Sie dann laut eine Meldung in indirekter Rede wieder. Jetzt geht es zum Quiz."
  ],
  quiz:[
    {q:"Wie viele Versicherte sind laut Hartung etwa betroffen?",o:["Zwanzigtausend","Zweihunderttausend","Zwei Millionen"],a:1,why:"Man gehe von etwa zweihunderttausend Personen aus."},
    {q:"Was werfen Verbraucherschützer der Kasse vor?",o:["Sie habe zu spät informiert","Sie habe Daten verkauft","Sie habe die Beiträge erhöht"],a:0,why:"Sie habe zu spät informiert."},
    {q:"Welche Form ist Konjunktiv I?",o:["er hat","er habe","er hätte"],a:1,why:"habe = Konjunktiv I."},
    {q:"Ergänzen Sie: Die Ärzte sagten, sie ___ zu wenig Zeit.",o:["haben","hätten","habe"],a:1,why:"„sie haben“ wäre gleich dem Indikativ → Konjunktiv II: hätten."},
    {q:"Wie gibt man „Sind die Daten sicher?“ wieder?",o:["Sie fragte, ob die Daten sicher seien.","Sie fragte, sind die Daten sicher.","Sie fragte, dass die Daten sicher seien."],a:0,why:"Ja/Nein-Frage → ob + Konjunktiv I."},
    {say:"Geben Sie wieder: Er sagt: „Ich habe nichts gewusst.“",de:"Er sagt, er habe nichts gewusst.",accept:["Er sagt, dass er nichts gewusst habe."]}
  ]
},

{
  id:"g-c1-nominalstil", n:4, level:"C1", kind:"grammar", title:"Nominalstil und Partizipialattribute", en:"Nominal style and extended participle phrases", topic:"Grammar · Style",
  intro:[
    "Willkommen. Hier ist Frau Weber. Auf C1-Niveau müssen Sie offizielle, wissenschaftliche und journalistische Sprache verstehen und selbst produzieren. Zwei Werkzeuge sind dafür zentral: der Nominalstil und das erweiterte Partizipialattribut.",
    "Wir üben heute in beide Richtungen: von verbal zu nominal, also vom Gesprochenen ins Formelle, und zurück, denn beim Hören hilft es enorm, einen komprimierten Satz im Kopf schnell aufzulösen."
  ],
  vocab:[
    ["die Einführung","nominal für: etwas wird eingeführt","Nach der Einführung des Systems sanken die Kosten."],
    ["die Durchführung","nominal für: etwas wird durchgeführt","Die Durchführung der Studie dauerte zwei Jahre."],
    ["aufgrund + Genitiv","nominal für: weil","Aufgrund des hohen Interesses gibt es einen Zusatztermin."],
    ["trotz + Genitiv","nominal für: obwohl","Trotz intensiver Bemühungen scheiterte das Projekt."],
    ["zur + Nomen","nominal für: um … zu","Zur Verbesserung der Qualität werden Tests durchgeführt."],
    ["bei + Nomen","nominal für: wenn","Bei Fragen wenden Sie sich an das Sekretariat."],
    ["die seit Jahren steigenden Preise","Partizip I: die Preise, die seit Jahren steigen","Die seit Jahren steigenden Preise belasten viele Familien."],
    ["das im Jahr 2020 eingeführte Gesetz","Partizip II: das Gesetz, das 2020 eingeführt wurde","Das im Jahr 2020 eingeführte Gesetz wird überprüft."]
  ],
  scene:"Hören Sie zuerst einen kurzen Bericht aus einem Fachmagazin, in typischem Nominalstil. Danach erklärt eine Kollegin denselben Inhalt in einfacher, verbaler Sprache.",
  speakers:{A:"Bericht",B:"Kollegin"},
  dialogue:[
    ["A","Nach Abschluss der zweijährigen Pilotphase liegen nun die Ergebnisse der in zwölf Kommunen durchgeführten Studie zur Wirkung autofreier Innenstädte vor."],
    ["A","Trotz anfänglicher Kritik seitens des Einzelhandels ist in den meisten untersuchten Städten ein Anstieg der Besucherzahlen festzustellen."],
    ["A","Aufgrund der deutlich verringerten Lärm- und Schadstoffbelastung wird zudem von einer Verbesserung der Lebensqualität der Anwohnerinnen und Anwohner berichtet."],
    ["A","Zur langfristigen Sicherung dieser Effekte empfehlen die Autoren den Ausbau des öffentlichen Nahverkehrs sowie die Schaffung zusätzlicher Fahrradstellplätze."],
    ["B","Also, ganz einfach gesagt: Man hat zwei Jahre lang in zwölf Städten getestet, was passiert, wenn man die Innenstadt autofrei macht. Jetzt ist der Test abgeschlossen, und die Ergebnisse sind da."],
    ["B","Am Anfang haben die Geschäfte kritisiert, dass dann weniger Kunden kommen. Aber in den meisten Städten sind sogar mehr Leute gekommen."],
    ["B","Weil es viel weniger Lärm und weniger Abgase gibt, sagen die Leute, die dort wohnen, dass sie besser leben."],
    ["B","Damit das so bleibt, sollte man Busse und Bahnen ausbauen und mehr Plätze für Fahrräder schaffen. Das ist die Empfehlung."]
  ],
  points:[
    {title:"Von verbal zu nominal",
     say:["Im Nominalstil wird das Verb zum Nomen, und die Subjunktion wird zur Präposition. Weil die Belastung verringert wurde, wird: aufgrund der verringerten Belastung. Obwohl man anfangs kritisierte, wird: trotz anfänglicher Kritik. Damit die Effekte gesichert werden, wird: zur Sicherung der Effekte.",
          "Das Subjekt oder Objekt des Verbs erscheint dann oft im Genitiv: Man führt das System ein, wird: die Einführung des Systems."],
     ex:[["Weil die Kosten stiegen … → Aufgrund der gestiegenen Kosten …","Because costs rose … → Due to the increased costs …"],["Wenn Sie Fragen haben … → Bei Fragen …","If you have questions … → For questions …"],["Nachdem die Studie abgeschlossen war … → Nach Abschluss der Studie …","After the study was completed … → After completion of the study …"]]},
    {title:"Erweiterte Partizipialattribute",
     say:["Ein Partizipialattribut ist ein Relativsatz, der vor das Nomen gezogen wurde. Die Studie, die in zwölf Kommunen durchgeführt wurde, wird: die in zwölf Kommunen durchgeführte Studie.",
          "Partizip eins drückt Gleichzeitigkeit und Aktiv aus: die steigenden Preise, also die Preise, die steigen. Partizip zwei drückt meist Passiv oder Abgeschlossenheit aus: das eingeführte Gesetz, also das Gesetz, das eingeführt wurde."],
     ex:[["die seit Jahren steigenden Mieten","the rents that have been rising for years"],["die in zwölf Kommunen durchgeführte Studie","the study carried out in twelve municipalities"],["der von allen gelobte Vorschlag","the proposal praised by everyone"]]},
    {title:"Hörstrategie",
     say:["Beim Hören eines Partizipialattributs gilt: Wenn nach einem Artikel nicht sofort das Nomen kommt, sondern eine Präposition oder ein Adverb, dann kommt ein langer Einschub. Merken Sie sich den Artikel und warten Sie auf das Partizip und das Nomen.",
          "Der Nominalstil ist präzise und kompakt, aber schwer zu hören. Im Gespräch klingt er steif. Ein C1-Sprecher wählt bewusst: verbal im Gespräch, nominal im formellen Bericht."],
     ex:[["die … Studie: die in zwölf Kommunen durchgeführte Studie","the … study"],["Aufgrund … der deutlich verringerten Belastung","Due to … the markedly reduced pollution"]]}
  ],
  decideIntro:"Hören Sie eine Nominalform und entscheiden Sie: Welcher Nebensatz steckt darin, ein Grund, ein Gegensatz, ein Zweck oder eine Bedingung? Entscheiden Sie in der Pause.",
  decide:[
    ["Aufgrund des starken Regens fiel das Konzert aus.","Grund: weil es stark regnete."],
    ["Trotz des starken Regens fand das Konzert statt.","Gegensatz: obwohl es stark regnete."],
    ["Zur Vermeidung von Staus wird die Straße nachts gesperrt.","Zweck: damit Staus vermieden werden."],
    ["Bei schlechtem Wetter fällt das Konzert aus.","Bedingung: wenn das Wetter schlecht ist."],
    ["Wegen der hohen Nachfrage gibt es einen Zusatztermin.","Grund: weil die Nachfrage hoch ist."],
    ["Nach Abschluss der Arbeiten wird die Straße wieder geöffnet.","Zeit: nachdem die Arbeiten abgeschlossen sind."]
  ],
  produceIntro:"Jetzt Sie. Formen Sie den Satz in den Nominalstil oder in ein Partizipialattribut um.",
  produce:[
    ["Weil die Kosten gestiegen sind, … Nominal mit aufgrund.","Aufgrund der gestiegenen Kosten …"],
    ["Obwohl man sich intensiv bemüht hat, … Nominal mit trotz.","Trotz intensiver Bemühungen …"],
    ["Um die Qualität zu verbessern, … Nominal mit zur.","Zur Verbesserung der Qualität …"],
    ["die Preise, die seit Jahren steigen. Als Partizipialattribut.","die seit Jahren steigenden Preise"],
    ["das Gesetz, das zwanzigzwanzig eingeführt wurde. Als Partizipialattribut.","das zwanzigzwanzig eingeführte Gesetz"]
  ],
  repeat:[
    ["Nach Abschluss der Pilotphase liegen die Ergebnisse vor.","After the pilot phase, the results are available."],
    ["Trotz anfänglicher Kritik stiegen die Besucherzahlen.","Despite initial criticism, visitor numbers rose."],
    ["Aufgrund der verringerten Belastung verbesserte sich die Lebensqualität.","Due to the reduced pollution, quality of life improved."],
    ["Zur Sicherung der Effekte wird der Nahverkehr ausgebaut.","To secure the effects, public transport is being expanded."],
    ["die in zwölf Städten durchgeführte Studie","the study carried out in twelve cities"]
  ],
  outro:[
    "Ausgezeichnet. Sie können jetzt zwischen verbalem und nominalem Stil wechseln und lange Partizipialattribute beim Hören auflösen.",
    "Nehmen Sie einen kurzen Zeitungsartikel und erklären Sie ihn laut in einfacher, verbaler Sprache, so wie die Kollegin im Beispiel. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Was ist das Ergebnis der Studie zu autofreien Innenstädten?",o:["Weniger Besucher","Mehr Besucher und bessere Lebensqualität","Keine Veränderung"],a:1,why:"Anstieg der Besucherzahlen … Verbesserung der Lebensqualität."},
    {q:"„Trotz anfänglicher Kritik“ entspricht…",o:["weil man anfangs kritisierte","obwohl man anfangs kritisierte","damit man kritisiert"],a:1,why:"trotz = Gegensatz = obwohl."},
    {q:"Nominal für „um die Qualität zu verbessern“:",o:["zur Verbesserung der Qualität","wegen der Qualität","bei Verbesserung"],a:0,why:"Zweck: zu + Nominalisierung."},
    {q:"„die seit Jahren steigenden Preise“ bedeutet:",o:["die Preise, die gestiegen waren","die Preise, die seit Jahren steigen","die Preise, die steigen werden"],a:1,why:"Partizip I = gleichzeitig, aktiv."},
    {q:"Was empfehlen die Autoren?",o:["Mehr Parkplätze für Autos","Ausbau des Nahverkehrs und mehr Fahrradstellplätze","Das Projekt zu beenden"],a:1,why:"Ausbau des öffentlichen Nahverkehrs sowie zusätzliche Fahrradstellplätze."},
    {say:"Formen Sie um: „die Studie, die in zwölf Städten durchgeführt wurde“",de:"die in zwölf Städten durchgeführte Studie"}
  ]
},

{
  id:"g-c1-modalverben-subjektiv", n:7, level:"C1", kind:"grammar", title:"Er soll reich sein: Modalverben der Vermutung", en:"Modal verbs for assumptions and claims", topic:"Grammar · Verbs",
  intro:[
    "Willkommen zur C1-Grammatik. Ich bin Frau Weber. Heute geht es um eine Verwendung der Modalverben, die viele Lernende überrascht: den subjektiven Gebrauch.",
    "Er soll reich sein bedeutet nicht: Er muss reich sein, sondern: Man sagt, er ist reich. Er will alles allein geschafft haben bedeutet: Er behauptet es, aber ich bin skeptisch. Mit diesen Formen drückt man aus, wie sicher man sich ist und woher eine Information kommt."
  ],
  vocab:[
    ["muss","fast sicher: Ich schließe es aus Fakten","Das muss ein Fehler sein."],
    ["dürfte","wahrscheinlich","Das dürfte etwa zwei Stunden dauern."],
    ["kann / könnte","möglich","Er könnte im Stau stehen."],
    ["kann nicht","ausgeschlossen","Das kann nicht stimmen."],
    ["soll","man sagt, es heißt","Das Restaurant soll sehr gut sein."],
    ["will","er oder sie behauptet es selbst","Er will nichts gesehen haben."],
    ["muss gewesen sein","Vermutung über die Vergangenheit","Sie muss den Zug verpasst haben."],
    ["wird wohl","Vermutung mit Futur","Er wird wohl krank sein."]
  ],
  scene:"Hören Sie: In einem Büro ist über Nacht ein wertvolles Gemälde verschwunden. Zwei Kolleginnen spekulieren, was passiert ist.",
  speakers:{A:"Frau Kühn",B:"Frau Aydin"},
  dialogue:[
    ["A","Haben Sie schon gehört? Das Bild im Konferenzraum ist weg. Es soll über fünfzigtausend Euro wert gewesen sein."],
    ["B","Fünfzigtausend? Das kann nicht sein. Das war doch nur eine Kopie."],
    ["A","Herr Brandt will das Original auf einer Auktion gekauft haben. Er hat es jedenfalls allen erzählt."],
    ["B","Na ja, Herr Brandt erzählt viel. Aber wie ist der Dieb überhaupt reingekommen? Das Gebäude wird nachts abgeschlossen."],
    ["A","Er muss einen Schlüssel gehabt haben. Die Tür ist ja nicht aufgebrochen worden."],
    ["B","Dann dürfte es jemand aus der Firma gewesen sein. Oder jemand vom Reinigungsdienst."],
    ["A","Der Hausmeister will gestern um zehn noch Licht im dritten Stock gesehen haben."],
    ["B","Im dritten Stock? Da sitzt doch die Buchhaltung. Die können um zehn Uhr abends nicht mehr da gewesen sein, die gehen immer pünktlich um fünf."],
    ["A","Es könnte natürlich auch sein, dass Herr Brandt das Bild selbst mitgenommen hat. Er soll ja bald in Rente gehen."],
    ["B","Sie meinen, er hat das Bild als Abschiedsgeschenk für sich selbst eingepackt? Das wird wohl die Polizei herausfinden müssen."],
    ["A","Ach, und da kommt er ja. Mit einem großen, flachen Paket unter dem Arm …"]
  ],
  points:[
    {title:"Die Skala der Sicherheit",
     say:["Mit Modalverben kann man genau abstufen, wie sicher man ist. Am sichersten: muss: Er muss einen Schlüssel gehabt haben. Das heißt: Es gibt keine andere logische Erklärung.",
          "Wahrscheinlich: dürfte, im Konjunktiv zwei: Es dürfte jemand aus der Firma gewesen sein. Möglich: kann oder könnte: Es könnte auch Herr Brandt gewesen sein. Ausgeschlossen: kann nicht: Das kann nicht sein."],
     ex:[["Das muss ein Missverständnis sein.","That must be a misunderstanding."],["Das dürfte teuer werden.","That's likely to get expensive."],["Sie könnte schon zu Hause sein.","She could already be at home."],["Das kann nicht stimmen.","That can't be true."]]},
    {title:"Soll und will: fremde Aussagen",
     say:["Sollen und wollen zeigen die Quelle einer Information. Soll bedeutet: Andere sagen es, ich habe es gehört. Das Bild soll fünfzigtausend Euro wert gewesen sein.",
          "Will bedeutet: Die Person behauptet es selbst, und oft schwingt Zweifel mit. Der Hausmeister will Licht gesehen haben. Das hört man oft in Polizeiberichten und Gerichtsreportagen."],
     ex:[["Der neue Chef soll sehr streng sein.","The new boss is said to be very strict."],["Er will den Unfall nicht gesehen haben.","He claims not to have seen the accident."],["Sie will perfekt Chinesisch sprechen.","She claims to speak perfect Chinese."]]},
    {title:"Bezug auf die Vergangenheit",
     say:["Für Vermutungen über die Vergangenheit steht das Modalverb in der Gegenwart, und am Ende steht ein Infinitiv Perfekt: Partizip zwei plus haben oder sein.",
          "Er muss einen Schlüssel gehabt haben. Sie können nicht mehr da gewesen sein. Achtung: Er musste einen Schlüssel haben, ohne Infinitiv Perfekt, wäre objektiv und bedeutet: Er war verpflichtet."],
     ex:[["Sie muss den Zug verpasst haben.","She must have missed the train."],["Er kann das nicht gewusst haben.","He can't have known that."],["Das Bild soll sehr wertvoll gewesen sein.","The painting is said to have been very valuable."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist der Sprecher sehr sicher, hält er es für wahrscheinlich, für möglich, oder gibt er nur wieder, was andere sagen? Entscheiden Sie in der Pause.",
  decide:[
    ["Er muss krank sein.","Sehr sicher: muss."],
    ["Er dürfte krank sein.","Wahrscheinlich: dürfte."],
    ["Er könnte krank sein.","Möglich: könnte."],
    ["Er soll krank sein.","Wiedergabe: Andere sagen es."],
    ["Er will krank gewesen sein.","Er behauptet es selbst, mit Zweifel."],
    ["Er kann nicht krank gewesen sein.","Ausgeschlossen: kann nicht."]
  ],
  produceIntro:"Jetzt Sie. Ich beschreibe eine Situation. Sagen Sie den Satz mit dem passenden Modalverb.",
  produce:[
    ["Man sagt, das Restaurant ist sehr gut. Mit sollen.","Das Restaurant soll sehr gut sein."],
    ["Er behauptet, er hat nichts gesehen. Mit wollen.","Er will nichts gesehen haben."],
    ["Ich bin fast sicher, sie hat den Zug verpasst. Mit müssen.","Sie muss den Zug verpasst haben."],
    ["Wahrscheinlich dauert das zwei Stunden. Mit dürfte.","Das dürfte zwei Stunden dauern."],
    ["Es ist ausgeschlossen, dass das stimmt. Mit können.","Das kann nicht stimmen."]
  ],
  repeat:[
    ["Das Bild soll sehr wertvoll gewesen sein.","The painting is said to have been very valuable."],
    ["Das kann nicht sein.","That can't be."],
    ["Er muss einen Schlüssel gehabt haben.","He must have had a key."],
    ["Es dürfte jemand aus der Firma gewesen sein.","It was probably someone from the company."],
    ["Der Hausmeister will Licht gesehen haben.","The caretaker claims to have seen a light."]
  ],
  outro:[
    "Sehr gut. Muss, dürfte, könnte und kann nicht für die Sicherheit; soll und will für die Quelle; und der Infinitiv Perfekt für die Vergangenheit.",
    "Spekulieren Sie laut: Wer hat Ihrer Meinung nach das Bild genommen? Benutzen Sie mindestens drei Modalverben der Vermutung. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"„Das Bild soll fünfzigtausend Euro wert sein.“ bedeutet:",o:["Es muss so viel kosten","Man sagt, es ist so viel wert","Ich bin sicher, es ist so viel wert"],a:1,why:"soll = Wiedergabe einer fremden Aussage."},
    {q:"Warum glaubt Frau Kühn, der Dieb hatte einen Schlüssel?",o:["Die Tür wurde nicht aufgebrochen","Der Hausmeister hat es gesehen","Herr Brandt hat es gesagt"],a:0,why:"Er muss einen Schlüssel gehabt haben. Die Tür ist ja nicht aufgebrochen worden."},
    {q:"Welcher Satz drückt die größte Sicherheit aus?",o:["Er könnte es gewesen sein.","Er dürfte es gewesen sein.","Er muss es gewesen sein."],a:2,why:"muss > dürfte > könnte."},
    {q:"„Er will nichts gehört haben.“ bedeutet:",o:["Er möchte nichts hören","Er behauptet, nichts gehört zu haben","Er hat sicher nichts gehört"],a:1,why:"will = eigene Behauptung, oft mit Zweifel."},
    {q:"Warum kann es die Buchhaltung nicht gewesen sein?",o:["Sie gehen immer um fünf","Sie haben keinen Schlüssel","Sie sitzen im Erdgeschoss"],a:0,why:"Die gehen immer pünktlich um fünf."},
    {say:"Sagen Sie mit müssen: „Ich bin fast sicher, sie hat den Zug verpasst.“",de:"Sie muss den Zug verpasst haben."}
  ]
},

/* =============================== C2 =============================== */
{
  id:"g-c2-wortstellung", n:3, level:"C2", kind:"grammar", title:"Was ins Vorfeld kommt: Wortstellung und Betonung", en:"Word order, emphasis and information flow", topic:"Grammar · Style",
  intro:[
    "Willkommen zur C2-Grammatik. Hier ist Frau Weber. Auf diesem Niveau ist Wortstellung keine Frage von richtig oder falsch mehr, sondern von Wirkung.",
    "Das Deutsche erlaubt viele Varianten desselben Satzes. Welche man wählt, hängt davon ab, was bekannt ist, was neu ist, was man betonen oder kontrastieren will. Wir sprechen heute über das Vorfeld, die Reihenfolge im Mittelfeld, die Ausklammerung ins Nachfeld und die Satzmelodie."
  ],
  vocab:[
    ["das Vorfeld","die Position vor dem konjugierten Verb","Im Vorfeld steht meist das Thema oder ein Kontrast."],
    ["das Mittelfeld","alles zwischen den beiden Verbteilen","Im Mittelfeld gilt meist: Bekanntes vor Neuem."],
    ["das Nachfeld","die Position nach dem letzten Verbteil","Lange Vergleiche stehen oft im Nachfeld."],
    ["die Ausklammerung","ein Satzteil wird hinter die Satzklammer gestellt","Ich habe mehr gelernt als in drei Jahren Schule."],
    ["der Kontrastakzent","die Betonung, die einen Gegensatz markiert","DEN Film habe ich gesehen, den anderen nicht."],
    ["das Thema und das Rhema","das Bekannte und das Neue in einem Satz","Das Rhema steht meist weiter hinten."],
    ["das Platzhalter-es","ein es, das nur das Vorfeld füllt","Es kamen viele Gäste."],
    ["die Spitzenstellung","ein Satzteil wird für den Effekt ganz nach vorn gestellt","Verstanden habe ich es trotzdem nicht."]
  ],
  scene:"Hören Sie einen Ausschnitt aus einem Interview mit einer Schriftstellerin, die über ihre Kindheit und ihr Schreiben spricht. Achten Sie darauf, was jeweils am Satzanfang steht.",
  speakers:{A:"Interviewer",B:"Autorin"},
  dialogue:[
    ["A","Ihr neuer Roman spielt in einem Dorf an der Ostsee. Ist das Ihr eigenes Dorf?"],
    ["B","Das Dorf gibt es so nicht. Erfunden habe ich es aber auch nicht ganz. Es ist eine Mischung aus drei Orten, in denen ich als Kind die Sommer verbracht habe."],
    ["A","Ihre Großmutter spielt eine wichtige Rolle."],
    ["B","Meine Großmutter, ja. Ihr verdanke ich eigentlich alles. Lesen hat sie mir beigebracht, lange bevor ich in die Schule kam."],
    ["A","Und das Schreiben?"],
    ["B","Das Schreiben kam später. Es kam, wenn ich ehrlich bin, aus Einsamkeit. In dem Internat, in das man mich mit zwölf geschickt hatte, gab es niemanden, mit dem ich reden konnte. Also schrieb ich."],
    ["A","War das eine schwere Zeit?"],
    ["B","Schwer war es schon. Gelernt habe ich in diesen Jahren aber mehr als in meinem ganzen Studium. Über Menschen vor allem."],
    ["A","Viele Kritiker nennen Ihren Stil karg."],
    ["B","Karg finde ich ihn nicht. Genau ist er, hoffe ich. Es gibt Sätze, die man dreimal umstellt, bis sie das sagen, was man meint, und nicht mehr."],
    ["A","Woran arbeiten Sie gerade?"],
    ["B","Darüber spreche ich nie. Verraten kann ich nur so viel: Es wird wieder Sommer sein im Buch. Und kälter."]
  ],
  points:[
    {title:"Das Vorfeld: Anschluss und Kontrast",
     say:["Ins Vorfeld kommt meistens das, woran man anknüpft: das Thema. Der Interviewer fragt nach der Großmutter, die Autorin beginnt: Meine Großmutter, ja. Ihr verdanke ich alles. So entsteht ein flüssiger Text.",
          "Das Vorfeld kann aber auch einen Kontrast markieren, dann trägt es einen starken Akzent: KARG finde ich ihn nicht. GENAU ist er. Besonders auffällig ist die Spitzenstellung des Partizips oder Infinitivs: Erfunden habe ich es aber auch nicht ganz. Gelernt habe ich mehr als im Studium."],
     ex:[["Ihr verdanke ich alles.","I owe her everything."],["Erfunden habe ich es nicht.","Invented it, I didn't."],["Karg finde ich ihn nicht. Genau ist er.","Sparse I don't find it. Precise it is."]]},
    {title:"Das Mittelfeld: Bekanntes vor Neuem",
     say:["Im Mittelfeld steht normalerweise das Bekannte vor dem Neuen, Pronomen vor Nomen, und das, was betont werden soll, möglichst weit hinten, direkt vor dem Verb.",
          "Ich habe ihr das Buch gegeben, das Buch ist hier neu. Ich habe das Buch meiner Schwester gegeben, hier ist die Schwester die neue Information. Beide Sätze sind korrekt, aber sie antworten auf verschiedene Fragen."],
     ex:[["Was hast du ihr gegeben? Ich habe ihr ein Buch gegeben.","What did you give her? I gave her a book."],["Wem hast du das Buch gegeben? Ich habe das Buch meiner Schwester gegeben.","Who did you give the book to? I gave the book to my sister."]]},
    {title:"Nachfeld und Platzhalter-es",
     say:["Lange oder nachgetragene Elemente werden oft ausgeklammert, also hinter das letzte Verb gestellt. Das entlastet das Mittelfeld: Gelernt habe ich in diesen Jahren mehr als in meinem ganzen Studium. Über Menschen vor allem.",
          "Und wenn man das Vorfeld nicht füllen will, weil alles neu ist, hilft das Platzhalter-es: Es gibt Sätze, die man dreimal umstellt. Es kamen viele Gäste."],
     ex:[["Ich habe mehr gelernt als in drei Jahren Schule.","I learned more than in three years of school."],["Es wird wieder Sommer sein im Buch.","It will be summer again in the book."],["Es meldeten sich über hundert Bewerber.","Over a hundred applicants came forward."]]}
  ],
  decideIntro:"Hören Sie zwei Versionen und entscheiden Sie: Welche Information wird betont oder kontrastiert? Entscheiden Sie in der Pause.",
  decide:[
    ["Den Roman habe ich gelesen, den Essay nicht.","Kontrast: den Roman, im Gegensatz zum Essay."],
    ["Gelesen habe ich den Roman, aber verstanden nicht.","Kontrast: gelesen im Gegensatz zu verstanden."],
    ["Meiner Schwester habe ich das Buch geschenkt, nicht meinem Bruder.","Kontrast: die Schwester, nicht der Bruder."],
    ["Gestern habe ich endlich den Roman gelesen.","Kein besonderer Kontrast: gestern ist nur der zeitliche Rahmen, neu ist den Roman."],
    ["Es kamen mehr Gäste als erwartet.","Platzhalter-es: alles im Satz ist neu."],
    ["Ihr verdanke ich alles.","Anschluss: ihr knüpft an die Großmutter im vorigen Satz an."]
  ],
  produceIntro:"Jetzt Sie. Stellen Sie den Satz so um, dass der genannte Teil betont im Vorfeld steht.",
  produce:[
    ["Ich habe den Roman nicht erfunden. Betonen Sie: erfunden.","Erfunden habe ich den Roman nicht."],
    ["Ich finde ihn nicht karg. Betonen Sie: karg.","Karg finde ich ihn nicht."],
    ["Ich verdanke meiner Großmutter alles. Anschluss: meiner Großmutter.","Meiner Großmutter verdanke ich alles."],
    ["Viele Gäste kamen. Mit Platzhalter-es.","Es kamen viele Gäste."],
    ["Ich habe in diesen Jahren mehr gelernt als im Studium. Betonen Sie: gelernt.","Gelernt habe ich in diesen Jahren mehr als im Studium."]
  ],
  repeat:[
    ["Erfunden habe ich es aber auch nicht ganz.","But I didn't entirely invent it either."],
    ["Ihr verdanke ich eigentlich alles.","I really owe her everything."],
    ["Schwer war es schon.","It certainly was hard."],
    ["Karg finde ich ihn nicht. Genau ist er.","Sparse I don't find it. Precise it is."],
    ["Darüber spreche ich nie.","I never talk about that."]
  ],
  outro:[
    "Wunderbar. Das Vorfeld für Anschluss oder Kontrast, Bekanntes vor Neuem im Mittelfeld, Ausklammerung ins Nachfeld und das Platzhalter-es, wenn alles neu ist. Wer das beherrscht, spricht nicht nur richtig, sondern gestaltet.",
    "Erzählen Sie laut von einem Menschen, dem Sie viel verdanken, und spielen Sie bewusst mit dem Vorfeld. Danach können Sie das Quiz machen."
  ],
  quiz:[
    {q:"Woher kommt laut der Autorin ihr Schreiben?",o:["Aus dem Studium","Aus Einsamkeit im Internat","Von ihrer Großmutter"],a:1,why:"Es kam, wenn ich ehrlich bin, aus Einsamkeit … im Internat."},
    {q:"„Gelesen habe ich das Buch, aber …“ – was folgt wahrscheinlich?",o:["… es war spannend.","… verstanden habe ich es nicht.","… gestern Abend."],a:1,why:"Das Partizip im Vorfeld kündigt einen Kontrast an."},
    {q:"Was gilt im Mittelfeld normalerweise?",o:["Neues vor Bekanntem","Bekanntes vor Neuem","Nomen vor Pronomen"],a:1,why:"Bekanntes und Pronomen zuerst, das Neue und Betonte weiter hinten."},
    {q:"Welche Funktion hat „es“ in „Es kamen viele Gäste“?",o:["Subjekt","Platzhalter im Vorfeld","Objekt"],a:1,why:"Das Subjekt ist „viele Gäste“; es füllt nur das Vorfeld."},
    {q:"Wie beschreibt die Autorin ihren eigenen Stil?",o:["Karg","Genau","Verspielt"],a:1,why:"Karg finde ich ihn nicht. Genau ist er, hoffe ich."},
    {say:"Stellen Sie um und betonen Sie „erfunden“: „Ich habe das Dorf nicht erfunden.“",de:"Erfunden habe ich das Dorf nicht."}
  ]
},

{
  id:"g-c2-funktionsverbgefuege", n:5, level:"C2", kind:"grammar", title:"Zur Sprache bringen: Funktionsverbgefüge", en:"Noun-verb collocations (Funktionsverbgefüge)", topic:"Grammar · Style",
  intro:[
    "Willkommen. Ich bin Frau Weber. Heute geht es um Funktionsverbgefüge: feste Verbindungen aus einem Nomen und einem Verb, das seine eigentliche Bedeutung weitgehend verloren hat. In Frage stellen, zur Verfügung stehen, Kritik üben, in Kraft treten.",
    "Sie prägen die Sprache von Politik, Verwaltung, Recht und Wissenschaft. Auf C2-Niveau sollten Sie sie nicht nur verstehen, sondern präzise verwenden, und wissen, wann sie mehr ausdrücken als das einfache Verb und wann sie nur aufblähen."
  ],
  vocab:[
    ["zur Sprache bringen","ein Thema ansprechen","Sie brachte das Problem in der Sitzung zur Sprache."],
    ["in Frage stellen","bezweifeln","Niemand stellt seine Kompetenz in Frage."],
    ["zur Verfügung stehen / stellen","verfügbar sein / machen","Für Rückfragen stehe ich gern zur Verfügung."],
    ["Kritik üben an","kritisieren","Die Opposition übte scharfe Kritik an dem Entwurf."],
    ["in Kraft treten","gültig werden","Das Gesetz tritt am ersten Januar in Kraft."],
    ["zur Entscheidung kommen / stehen","entschieden werden","Der Antrag steht morgen zur Entscheidung."],
    ["in Gang setzen / kommen","beginnen lassen / beginnen","Die Reform hat eine Debatte in Gang gesetzt."],
    ["Rücksicht nehmen auf","berücksichtigen","Wir müssen Rücksicht auf die Anwohner nehmen."],
    ["zum Abschluss bringen","beenden","Wir wollen das Projekt bis März zum Abschluss bringen."],
    ["unter Druck geraten / setzen","in eine schwierige Lage kommen / bringen","Die Regierung gerät zunehmend unter Druck."]
  ],
  scene:"Hören Sie einen Bericht aus dem Landtag über ein neues Gesetz zum Mieterschutz. Achten Sie auf die festen Verbindungen aus Nomen und Verb.",
  speakers:{A:"Berichterstatterin",B:"Ministerin",C:"Abgeordneter"},
  dialogue:[
    ["A","Im Landtag ist heute das neue Mieterschutzgesetz zur Abstimmung gekommen. Es soll im Juli in Kraft treten."],
    ["A","Die Ministerin für Bauen und Wohnen nahm vor der Abstimmung Stellung zu den Vorwürfen der Opposition."],
    ["B","Wir haben in den letzten Monaten alle Seiten zu Wort kommen lassen. Selbstverständlich haben wir auf die Interessen der Vermieter Rücksicht genommen. Aber wir mussten dem Anstieg der Mieten endlich Einhalt gebieten."],
    ["A","Die Opposition übte dennoch scharfe Kritik an dem Entwurf."],
    ["C","Niemand stellt in Frage, dass Wohnraum knapp ist. Aber dieses Gesetz setzt die Falschen unter Druck. Kleine private Vermieter geraten in Schwierigkeiten, während große Konzerne Mittel und Wege finden, die Regeln zu umgehen."],
    ["C","Wir hätten uns gewünscht, dass auch der Neubau stärker zur Sprache kommt. Hier ist die Landesregierung bisher jede Antwort schuldig geblieben."],
    ["B","Für den Neubau stellen wir im nächsten Haushalt zusätzlich dreihundert Millionen Euro zur Verfügung. Das Gesetz ist ein erster Schritt, nicht das Ende der Debatte."],
    ["A","Nach einer lebhaften Debatte wurde das Gesetz mit knapper Mehrheit angenommen. Ob es die Mietpreise tatsächlich unter Kontrolle bringt, wird sich erst in einigen Jahren zeigen."]
  ],
  points:[
    {title:"Was ein Funktionsverbgefüge ist",
     say:["In einem Funktionsverbgefüge trägt das Nomen die Bedeutung, das Verb liefert nur die grammatische Funktion. In Kraft treten heißt nicht wirklich treten, sondern: gültig werden. Stellung nehmen heißt: sich äußern.",
          "Typische Funktionsverben sind bringen, kommen, stellen, stehen, nehmen, setzen, geraten, finden und üben. Die Verbindungen sind fest: Man sagt Kritik üben, nicht Kritik machen; Rücksicht nehmen, nicht Rücksicht geben."],
     ex:[["Stellung nehmen zu","to comment on, take a position on"],["eine Entscheidung treffen","to make a decision"],["Kritik üben an","to criticise"],["in Kraft treten","to come into force"]]},
    {title:"Mehr als ein einfaches Verb: Aktionsart und Passiv",
     say:["Funktionsverbgefüge sind nicht nur Aufblähung. Sie können Bedeutungsnuancen ausdrücken, die das einfache Verb nicht hat.",
          "Beginn: in Gang kommen, in Bewegung geraten. Dauer: zur Verfügung stehen, unter Druck stehen. Bewirken: in Gang setzen, unter Druck setzen, zum Abschluss bringen. Und manche haben passivische Bedeutung: zur Abstimmung kommen heißt: abgestimmt werden. Zur Sprache kommen heißt: angesprochen werden."],
     ex:[["Die Debatte kommt in Gang. Die Reform setzt die Debatte in Gang.","The debate gets going. The reform starts the debate."],["Die Regierung steht unter Druck. Die Opposition setzt sie unter Druck.","The government is under pressure. The opposition puts it under pressure."],["Das Thema kam zur Sprache.","The subject was raised."]]},
    {title:"Stil: präzise oder aufgebläht?",
     say:["In formellen Texten wirken Funktionsverbgefüge sachlich und präzise, besonders dort, wo sie eine Nuance ausdrücken. Im Gespräch können sie steif und bürokratisch klingen: Ich bringe das zur Durchführung statt: Ich mache das.",
          "Ein sicheres Gespür auf C2-Niveau heißt: das Gefüge wählen, wenn es etwas leistet, und das einfache Verb, wenn es um Klarheit geht."],
     ex:[["Wir bringen den Antrag zur Abstimmung. → Wir stimmen über den Antrag ab.","We'll put the motion to a vote. → We'll vote on the motion."],["Ich stehe Ihnen für Fragen zur Verfügung.","I'm available for your questions."]]}
  ],
  decideIntro:"Hören Sie ein Funktionsverbgefüge und entscheiden Sie: Beschreibt es einen Beginn, einen Zustand, oder dass jemand etwas bewirkt? Entscheiden Sie in der Pause.",
  decide:[
    ["Die Verhandlungen kommen in Gang.","Beginn: in Gang kommen."],
    ["Der Minister setzt die Verhandlungen in Gang.","Bewirken: in Gang setzen."],
    ["Die Firma steht unter Druck.","Zustand: unter Druck stehen."],
    ["Die Firma gerät unter Druck.","Beginn: unter Druck geraten."],
    ["Die Konkurrenz setzt die Firma unter Druck.","Bewirken: unter Druck setzen."],
    ["Das Material steht allen zur Verfügung.","Zustand: zur Verfügung stehen."]
  ],
  produceIntro:"Jetzt Sie. Ersetzen Sie das einfache Verb durch das passende Funktionsverbgefüge.",
  produce:[
    ["Die Opposition kritisiert den Entwurf scharf.","Die Opposition übt scharfe Kritik an dem Entwurf."],
    ["Das Gesetz wird am ersten Juli gültig.","Das Gesetz tritt am ersten Juli in Kraft."],
    ["Niemand bezweifelt das.","Niemand stellt das in Frage."],
    ["Sie sprach das Problem in der Sitzung an.","Sie brachte das Problem in der Sitzung zur Sprache."],
    ["Wir berücksichtigen die Anwohner.","Wir nehmen Rücksicht auf die Anwohner."]
  ],
  repeat:[
    ["Das Gesetz soll im Juli in Kraft treten.","The law is to come into force in July."],
    ["Die Opposition übte scharfe Kritik.","The opposition sharply criticised it."],
    ["Niemand stellt in Frage, dass Wohnraum knapp ist.","No one disputes that housing is scarce."],
    ["Wir stellen zusätzliche Mittel zur Verfügung.","We're providing additional funds."],
    ["Die Regierung gerät zunehmend unter Druck.","The government is coming under increasing pressure."]
  ],
  outro:[
    "Ausgezeichnet. Funktionsverbgefüge: Das Nomen trägt die Bedeutung, das Verb zeigt Beginn, Dauer, Bewirken oder Passiv. Und guter Stil heißt, sie bewusst einzusetzen.",
    "Formulieren Sie laut einen kurzen offiziellen Kommentar zu einer Entscheidung in Ihrer Stadt oder Firma, mit mindestens vier Funktionsverbgefügen. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"Wann soll das Mieterschutzgesetz gelten?",o:["Ab Januar","Ab Juli","Sofort"],a:1,why:"Es soll im Juli in Kraft treten."},
    {q:"Was kritisiert der Abgeordnete?",o:["Das Gesetz belaste kleine Vermieter, nicht große Konzerne","Das Gesetz sei zu schwach","Es gebe zu viel Neubau"],a:0,why:"Kleine private Vermieter geraten in Schwierigkeiten, während große Konzerne die Regeln umgehen."},
    {q:"Welches Verb ist richtig? Kritik ___ an etwas",o:["machen","üben","geben"],a:1,why:"Feste Verbindung: Kritik üben an."},
    {q:"„Die Debatte kommt in Gang“ drückt aus:",o:["einen Beginn","einen Zustand","ein Bewirken"],a:0,why:"in Gang kommen = beginnen."},
    {q:"„Der Antrag kommt zur Abstimmung“ bedeutet:",o:["Jemand stimmt dem Antrag zu","Über den Antrag wird abgestimmt","Der Antrag wird abgelehnt"],a:1,why:"zur Abstimmung kommen hat passivische Bedeutung."},
    {say:"Sagen Sie mit einem Funktionsverbgefüge: „Das Gesetz wird am ersten Juli gültig.“",de:"Das Gesetz tritt am ersten Juli in Kraft."}
  ]
},

{
  id:"g-c2-konnektoren", n:7, level:"C2", kind:"grammar", title:"Zwar, allerdings, vielmehr: Konnektoren im gehobenen Stil", en:"Advanced connectors and argument structure", topic:"Grammar · Connectors",
  intro:[
    "Willkommen zur letzten Grammatikstunde dieser Reihe. Ich bin Frau Weber. Heute geht es um die Feinmechanik der Argumentation: Konnektoren und Partikeln, die im gehobenen Deutsch Nuancen tragen.",
    "Zwar, aber. Allerdings. Vielmehr. Insofern, als. Zu, als dass. Indes, gleichwohl, mithin. Viele dieser Wörter hört man im Alltag selten, aber in Leitartikeln, Reden und Essays ständig. Wer sie beherrscht, kann feine Unterschiede zwischen Einräumen, Einschränken, Korrigieren und Folgern ausdrücken."
  ],
  vocab:[
    ["zwar …, aber","einräumen und dann widersprechen","Die Idee ist zwar gut, aber kaum umsetzbar."],
    ["allerdings","einschränken: das gilt nur teilweise","Das Konzept überzeugt. Allerdings fehlt die Finanzierung."],
    ["vielmehr","korrigieren: nicht das, sondern das","Es geht nicht um Geld, vielmehr um Vertrauen."],
    ["insofern …, als","in dem Maße, wie","Das ist insofern problematisch, als niemand zuständig ist."],
    ["zu …, als dass","so sehr, dass etwas nicht möglich ist","Die Lage ist zu ernst, als dass man schweigen könnte."],
    ["gleichwohl","dennoch, trotzdem (gehoben)","Die Zahlen sind gut. Gleichwohl bleibt Skepsis."],
    ["indes","jedoch, währenddessen (gehoben)","Die Regierung schweigt indes."],
    ["mithin","folglich (gehoben)","Die Bedingung ist erfüllt, mithin ist der Vertrag gültig."],
    ["geschweige denn","noch viel weniger","Er kann kaum lesen, geschweige denn schreiben."],
    ["sofern","vorausgesetzt, dass","Sofern nichts dazwischenkommt, beginnen wir im Mai."]
  ],
  scene:"Hören Sie einen Ausschnitt aus einem Radioessay über die Frage, ob künstliche Intelligenz die Sprache der Menschen verändert. Achten Sie darauf, wie der Sprecher seine Argumente verknüpft.",
  speakers:{A:"Essayist"},
  dialogue:[
    ["A","Man hört derzeit oft, künstliche Intelligenz werde unsere Sprache verarmen lassen. Diese Sorge ist zwar verständlich, aber sie greift in einem entscheidenden Punkt zu kurz."],
    ["A","Sprache verändert sich, seit es sie gibt. Neu ist allerdings die Geschwindigkeit, mit der dies heute geschieht. Und neu ist, dass ein erheblicher Teil der Texte, die wir täglich lesen, nicht mehr von Menschen stammt."],
    ["A","Das ist insofern bemerkenswert, als wir Sprache bisher immer von anderen Menschen gelernt haben. Ein Kind, das heute aufwächst, lernt indes auch von Maschinen."],
    ["A","Es wäre gleichwohl falsch, daraus einen Niedergang abzuleiten. Es geht nicht darum, ob Maschinen schreiben, vielmehr darum, wie wir mit ihren Texten umgehen."],
    ["A","Sofern wir lernen, zwischen einem gedankenlosen und einem durchdachten Text zu unterscheiden, verlieren wir nichts. Wir gewinnen vielmehr einen schärferen Blick für das, was gutes Schreiben ausmacht."],
    ["A","Das Problem ist zu grundsätzlich, als dass man es Technikern allein überlassen könnte. Schulen, Verlage und jede einzelne Leserin sind gefragt."],
    ["A","Viele Menschen haben indes kaum Zeit, einen Leitartikel gründlich zu lesen, geschweige denn, seine Quelle zu prüfen. Mithin liegt die eigentliche Herausforderung nicht in der Technik, sondern in unserer Aufmerksamkeit."]
  ],
  points:[
    {title:"Einräumen, einschränken, korrigieren",
     say:["Drei Bewegungen sind in der Argumentation zentral. Einräumen und dann widersprechen: zwar, aber. Die Sorge ist zwar verständlich, aber sie greift zu kurz.",
          "Einschränken: allerdings. Es stimmt, gilt aber nur mit einer Einschränkung. Neu ist allerdings die Geschwindigkeit.",
          "Korrigieren: vielmehr. Nach einer Verneinung ersetzt man die falsche Annahme durch die richtige. Es geht nicht darum, ob Maschinen schreiben, vielmehr darum, wie wir damit umgehen."],
     ex:[["Das Angebot ist zwar günstig, aber die Qualität ist schlecht.","The offer is cheap, admittedly, but the quality is poor."],["Der Plan ist gut. Allerdings ist er teuer.","The plan is good. It is, however, expensive."],["Das ist kein Rückschritt, vielmehr eine Chance.","That's not a step back, rather an opportunity."]]},
    {title:"Insofern als und zu, als dass",
     say:["Insofern, als begründet und schränkt zugleich ein: Das ist insofern bemerkenswert, als wir Sprache bisher von Menschen gelernt haben. Es heißt: bemerkenswert, und zwar aus genau diesem Grund.",
          "Zu, als dass drückt aus, dass etwas zu sehr so ist, um eine Folge zuzulassen. Danach steht meistens der Konjunktiv zwei: Das Problem ist zu grundsätzlich, als dass man es Technikern überlassen könnte."],
     ex:[["Das ist insofern schwierig, als niemand zuständig ist.","That's difficult in that no one is responsible."],["Der Fehler ist zu gravierend, als dass man ihn ignorieren könnte.","The error is too serious to be ignored."],["Er war zu müde, als dass er noch hätte arbeiten können.","He was too tired to keep working."]]},
    {title:"Gehobene Varianten: gleichwohl, indes, mithin, geschweige denn",
     say:["Gleichwohl ist eine gehobene Form von trotzdem. Indes kann jedoch bedeuten oder währenddessen. Mithin ist ein gehobenes folglich, oft in juristischen und philosophischen Texten.",
          "Geschweige denn steht nach einer Verneinung oder Einschränkung und bedeutet: noch viel weniger. Sie haben kaum Zeit zu lesen, geschweige denn, die Quelle zu prüfen."],
     ex:[["Die Daten sind eindeutig. Gleichwohl bleiben Zweifel.","The data are clear. Nevertheless doubts remain."],["Er spricht kaum Englisch, geschweige denn Chinesisch.","He barely speaks English, let alone Chinese."],["Alle Bedingungen sind erfüllt, mithin ist der Antrag gültig.","All conditions are met; the application is therefore valid."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Räumt der Sprecher etwas ein, schränkt er ein, korrigiert er, oder zieht er eine Folgerung? Entscheiden Sie in der Pause.",
  decide:[
    ["Die Idee ist zwar originell, aber nicht praktikabel.","Einräumen und widersprechen: zwar, aber."],
    ["Das Konzept überzeugt. Allerdings fehlt die Finanzierung.","Einschränken: allerdings."],
    ["Es handelt sich nicht um einen Fehler, vielmehr um eine bewusste Entscheidung.","Korrigieren: vielmehr."],
    ["Alle Kriterien sind erfüllt, mithin wird der Antrag genehmigt.","Folgerung: mithin."],
    ["Die Zahlen sind gut. Gleichwohl bleibt der Vorstand vorsichtig.","Gegensatz, gehoben: gleichwohl."],
    ["Die Frage ist zu wichtig, als dass man sie vertagen dürfte.","Zu, als dass: Vertagen ist nicht möglich."]
  ],
  produceIntro:"Jetzt Sie. Verbinden Sie die Gedanken mit dem Konnektor, den ich nenne.",
  produce:[
    ["Zwar, aber: Die Idee ist gut. Sie ist kaum umsetzbar.","Die Idee ist zwar gut, aber kaum umsetzbar."],
    ["Vielmehr: Es geht nicht um Geld. Es geht um Vertrauen.","Es geht nicht um Geld, vielmehr um Vertrauen."],
    ["Zu, als dass: Die Lage ist sehr ernst. Man kann nicht schweigen.","Die Lage ist zu ernst, als dass man schweigen könnte."],
    ["Insofern, als: Das ist problematisch. Niemand ist zuständig.","Das ist insofern problematisch, als niemand zuständig ist."],
    ["Geschweige denn: Er kann kaum lesen. Er kann nicht schreiben.","Er kann kaum lesen, geschweige denn schreiben."]
  ],
  repeat:[
    ["Diese Sorge ist zwar verständlich, aber sie greift zu kurz.","This concern is understandable, but it falls short."],
    ["Neu ist allerdings die Geschwindigkeit.","What is new, however, is the speed."],
    ["Es geht vielmehr darum, wie wir damit umgehen.","It is rather about how we deal with it."],
    ["Das Problem ist zu grundsätzlich, als dass man es Technikern überlassen könnte.","The problem is too fundamental to leave to technicians."],
    ["Mithin liegt die Herausforderung in unserer Aufmerksamkeit.","Hence the challenge lies in our attention."]
  ],
  outro:[
    "Ich gratuliere Ihnen. Mit zwar, aber, allerdings, vielmehr, insofern als, zu als dass und den gehobenen Varianten gleichwohl, indes und mithin können Sie Argumente so präzise verknüpfen wie in einem guten Leitartikel.",
    "Halten Sie laut eine kurze Rede von einer Minute zu einer Streitfrage Ihrer Wahl. Verwenden Sie mindestens fünf dieser Konnektoren. Danach wartet das Quiz."
  ],
  quiz:[
    {q:"Worin sieht der Essayist die eigentliche Herausforderung?",o:["In der Technik","In unserer Aufmerksamkeit","In der Schule"],a:1,why:"Mithin liegt die eigentliche Herausforderung nicht in der Technik, sondern in unserer Aufmerksamkeit."},
    {q:"Welcher Konnektor korrigiert eine falsche Annahme?",o:["allerdings","vielmehr","zwar"],a:1,why:"nicht X, vielmehr Y."},
    {q:"Ergänzen Sie: Die Lage ist zu ernst, ___ man schweigen könnte.",o:["sodass","als dass","dass"],a:1,why:"zu …, als dass + Konjunktiv II."},
    {q:"„Er spricht kaum Englisch, geschweige denn Chinesisch.“ bedeutet:",o:["Er spricht besser Chinesisch","Chinesisch spricht er noch viel weniger","Er lernt Chinesisch"],a:1,why:"geschweige denn = noch viel weniger."},
    {q:"„Gleichwohl“ entspricht am ehesten…",o:["deshalb","trotzdem","außerdem"],a:1,why:"gleichwohl = gehobenes trotzdem."},
    {say:"Verbinden Sie mit „zwar, aber“: „Die Idee ist gut. Sie ist kaum umsetzbar.“",de:"Die Idee ist zwar gut, aber kaum umsetzbar.",accept:["Die Idee ist zwar gut, aber sie ist kaum umsetzbar."]}
  ]
}

];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_CLASSES);
if (typeof module !== "undefined") module.exports = GRAMMAR_CLASSES;
