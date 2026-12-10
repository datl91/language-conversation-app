/* A1 grammar classes (the rest of the A1 inventory; see grammar-classes.js for the format). n = position in the level's curriculum. */
const GRAMMAR_A1 = [
{
  id:"g-a1-praesens", n:1, level:"A1", kind:"grammar", title:"Ich bin, du bist: das Präsens", en:"The present tense, sein and haben", topic:"Grammar · Verbs",
  intro:[
    "Hello, I'm Frau Weber. This is your very first German grammar class: the present tense.",
    "German verbs change their ending for each person: ich wohne, du wohnst, er wohnt. Today you'll learn the endings, the personal pronouns, and the two most important verbs, sein and haben."
  ],
  vocab:[
    ["ich, du, er, sie, es","I, you, he, she, it","Ich bin Anna. Du bist Tom."],
    ["wir, ihr, sie, Sie","we, you all, they, you (polite)","Wir wohnen in Köln."],
    ["wohnen","to live","Ich wohne in Berlin."],
    ["arbeiten","to work","Er arbeitet bei Siemens."],
    ["sein","to be","Wir sind Freunde."],
    ["haben","to have","Sie hat zwei Kinder."]
  ],
  scene:"Listen. At a neighbourhood party, Petra meets her new neighbours, Karl and Lisa. Listen to the verb endings.",
  speakers:{A:"Petra",B:"Karl",C:"Lisa"},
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
    {title:"Regular endings",
     say:["Take the stem of the verb, for example wohn from wohnen, and add the ending. Ich wohne, du wohnst, er, sie, es wohnt. Wir wohnen, ihr wohnt, sie wohnen. And the polite Sie: Sie wohnen.",
          "If the stem ends in t or d, add an e to make it easier to say: du arbeitest, er arbeitet."],
     ex:[["ich komme, du kommst, er kommt","I come, you come, he comes"],["wir spielen, ihr spielt, sie spielen","we play, you play, they play"],["du arbeitest, sie arbeitet","you work, she works"]]},
    {title:"Sein and haben",
     say:["Sein, to be, is irregular: ich bin, du bist, er ist, wir sind, ihr seid, sie sind.",
          "Haben, to have, is almost regular: ich habe, du hast, er hat, wir haben, ihr habt, sie haben. Listen: du hast and er hat lose the b."],
     ex:[["Ich bin Lehrer. Du bist Ärztin.","I'm a teacher. You're a doctor."],["Ihr seid neu hier.","You're new here."],["Er hat einen Sohn. Hast du Kinder?","He has a son. Do you have children?"]]},
    {title:"Du, ihr or Sie?",
     say:["Du is for one friend, family member or child. Ihr is for several of them. Sie with a capital S is polite, for one or more adults you don't know well. It uses the same verb form as sie, they: Sie wohnen, Sie sind."],
     ex:[["Woher kommst du?","Where are you from? (one friend)"],["Woher kommt ihr?","Where are you from? (several friends)"],["Woher kommen Sie?","Where are you from? (polite)"]]}
  ],
  decideIntro:"Listen and decide: who is the sentence about? I, you, he or she, we, or you all? The verb ending tells you. Decide in the pause.",
  decide:[
    ["Wohnst in Berlin?","Du: wohnst. In real German you'd say: Wohnst du in Berlin?"],
    ["Wir sind müde.","We: wir sind."],
    ["Ihr seid spät!","You all: ihr seid."],
    ["Sie hat eine Katze.","She: hat."],
    ["Bist du Studentin?","You, one person: bist du."],
    ["Ich habe Zeit.","I: ich habe."]
  ],
  produceIntro:"Your turn. Say it in German in the pause.",
  produce:[
    ["I live in Hamburg.","Ich wohne in Hamburg."],
    ["Where do you live? (du)","Wo wohnst du?"],
    ["We are teachers.","Wir sind Lehrer."],
    ["She has a daughter.","Sie hat eine Tochter."],
    ["Are you new here? (ihr)","Seid ihr neu hier?"]
  ],
  repeat:[
    ["Ich bin Petra.","I'm Petra."],
    ["Wir wohnen im dritten Stock.","We live on the third floor."],
    ["Woher kommt ihr?","Where are you from?"],
    ["Er arbeitet im Krankenhaus.","He works at the hospital."],
    ["Habt ihr Kinder?","Do you have children?"]
  ],
  outro:[
    "Great start! Ich -e, du -st, er -t, wir -en, ihr -t, sie -en. And sein and haben: ich bin, ich habe.",
    "Introduce yourself out loud: your name, where you live, what you do, and what you have. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Du ___ in Berlin. (wohnen)",o:["wohne","wohnst","wohnt"],a:1,why:"du → -st."},
    {q:"Complete: Wir ___ Freunde. (sein)",o:["sind","seid","sein"],a:0,why:"wir sind."},
    {q:"Complete: Er ___ zwei Kinder. (haben)",o:["habt","hat","haben"],a:1,why:"er hat."},
    {q:"Where are Karl and Lisa from?",o:["Hamburg","Graz in Austria","Berlin"],a:1,why:"Wir kommen aus Österreich, aus Graz."},
    {q:"You ask two friends where they're from:",o:["Woher kommst du?","Woher kommt ihr?","Woher kommen Sie?"],a:1,why:"Several friends: ihr kommt."},
    {say:"Say in German: We live in Cologne.",de:"Wir wohnen in Köln."}
  ]
},
{
  id:"g-a1-vokalwechsel", n:2, level:"A1", kind:"grammar", title:"Du sprichst, er fährt: Verben mit Vokalwechsel", en:"Verbs with a vowel change", topic:"Grammar · Verbs",
  intro:[
    "Hello again! Some very common German verbs change their vowel with du and er, sie, es. Ich spreche, but du sprichst. Ich fahre, but du fährst.",
    "Today you'll train your ear for these changes. There are three main patterns: e to i, e to ie, and a to ä."
  ],
  vocab:[
    ["sprechen: du sprichst, er spricht","to speak","Sprichst du Deutsch?"],
    ["essen: du isst, er isst","to eat","Er isst kein Fleisch."],
    ["nehmen: du nimmst, er nimmt","to take","Was nimmst du?"],
    ["lesen: du liest, sie liest","to read","Sie liest jeden Abend."],
    ["sehen: du siehst, er sieht","to see","Siehst du den Bus?"],
    ["fahren: du fährst, er fährt","to drive, to go by vehicle","Er fährt mit dem Rad."],
    ["schlafen: du schläfst, sie schläft","to sleep","Das Baby schläft."],
    ["laufen: du läufst, er läuft","to run, to walk","Sie läuft jeden Morgen."]
  ],
  scene:"Listen. Two flatmates, Julia and Can, talk at breakfast about their day. Listen to the vowels in the verbs.",
  speakers:{A:"Julia",B:"Can"},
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
    {title:"Only du and er, sie, es",
     say:["The vowel change only happens with du and with er, sie, es. With ich, wir, ihr and sie plural, the verb is regular: ich spreche, wir sprechen, ihr sprecht.",
          "So listen especially when someone talks to you, or about one person."],
     ex:[["ich spreche, du sprichst, er spricht, wir sprechen","I speak, you speak, he speaks, we speak"],["ich fahre, du fährst, sie fährt, ihr fahrt","I go, you go, she goes, you all go"]]},
    {title:"Three patterns",
     say:["E becomes i: sprechen, du sprichst; essen, du isst; nehmen, du nimmst; helfen, du hilfst; geben, du gibst.",
          "E becomes i e: lesen, du liest; sehen, du siehst.",
          "A becomes ä: fahren, du fährst; schlafen, du schläfst; tragen, du trägst. And au becomes äu: laufen, du läufst."],
     ex:[["Er hilft mir.","He helps me."],["Sie sieht fern.","She's watching TV."],["Du trägst eine schöne Jacke.","You're wearing a nice jacket."]]},
    {title:"Wissen and werden",
     say:["Two more irregular verbs you'll hear a lot: wissen, to know: ich weiß, du weißt, er weiß. And werden, to become: du wirst, er wird."],
     ex:[["Weißt du das?","Do you know that?"],["Ich weiß es nicht.","I don't know."],["Es wird kalt.","It's getting cold."]]}
  ],
  decideIntro:"Listen and decide: who is it about: I, or he or she? The vowel tells you. Decide in the pause.",
  decide:[
    ["Fahre nach Berlin.","I: fahre, with a. Ich fahre nach Berlin."],
    ["Fährt nach Berlin.","He or she: fährt, with ä."],
    ["Spricht gut Englisch.","He or she: spricht."],
    ["Spreche gut Englisch.","I: spreche."],
    ["Liest viel.","He or she: liest."],
    ["Nimmt den Bus.","He or she: nimmt."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["Do you speak German? (du)","Sprichst du Deutsch?"],
    ["He's eating an apple.","Er isst einen Apfel."],
    ["She's driving to Munich.","Sie fährt nach München."],
    ["What are you having? (du)","Was nimmst du?"],
    ["The baby is sleeping.","Das Baby schläft."]
  ],
  repeat:[
    ["Was isst du?","What are you eating?"],
    ["Fährst du mit dem Bus?","Are you taking the bus?"],
    ["Er spricht sehr schnell.","He speaks very fast."],
    ["Liest du auf Deutsch?","Are you reading in German?"],
    ["Max schläft noch.","Max is still sleeping."]
  ],
  outro:[
    "Very good! Vowel changes happen only with du and er, sie, es: e to i, e to ie, a to ä.",
    "Say out loud what your friend or partner does every day: Er fährt, sie liest, er isst … Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Du ___ Deutsch. (sprechen)",o:["sprechst","sprichst","sprecht"],a:1,why:"e → i: du sprichst."},
    {q:"Complete: Er ___ nach Hause. (fahren)",o:["fahrt","fährt","fähre"],a:1,why:"a → ä: er fährt."},
    {q:"Complete: Wir ___ ein Buch. (lesen)",o:["liest","lesen","liesen"],a:1,why:"No change with wir: wir lesen."},
    {q:"How does Julia get to uni?",o:["By bus","She walks","By bike"],a:1,why:"Ich laufe. Es ist nicht weit."},
    {q:"Who is still sleeping?",o:["Can","Julia","Max"],a:2,why:"Max schläft immer bis zehn."},
    {say:"Say in German: Do you speak German? (du)",de:"Sprichst du Deutsch?"}
  ]
},
{
  id:"g-a1-satzbau", n:3, level:"A1", kind:"grammar", title:"Wer? Wo? Kommst du? Satzbau und Fragen", en:"Word order and questions", topic:"Grammar · Sentence structure",
  intro:[
    "Hello! Today we learn how German sentences are built, and how to ask questions. Two rules cover most of it.",
    "In a statement, the verb is always in position two. In a yes or no question, the verb comes first. And we'll learn the useful little word doch."
  ],
  vocab:[
    ["wer?","who?","Wer ist das?"],
    ["was?","what?","Was machst du?"],
    ["wo? woher? wohin?","where? where from? where to?","Wohin fährst du?"],
    ["wann?","when?","Wann kommt der Zug?"],
    ["wie?","how?","Wie geht es dir?"],
    ["warum?","why?","Warum lernst du Deutsch?"],
    ["ja, nein, doch","yes, no, yes (to a negative question)","Kommst du nicht? Doch!"]
  ],
  scene:"Listen. Oliver meets his old school friend Sara at a train station. Listen to the questions and where the verb is.",
  speakers:{A:"Oliver",B:"Sara"},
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
    {title:"The verb in position two",
     say:["In a statement, the conjugated verb is always the second element. It doesn't matter what comes first. Ich fahre heute nach Leipzig. Heute fahre ich nach Leipzig. Nach Leipzig fahre ich heute.",
          "When something other than the subject comes first, the subject moves behind the verb: Heute fahre ich."],
     ex:[["Ich fahre heute nach Leipzig.","I'm going to Leipzig today."],["Heute fahre ich nach Leipzig.","Today I'm going to Leipzig."],["Um zehn Uhr fährt der Zug.","The train leaves at ten."]]},
    {title:"W-questions and yes/no questions",
     say:["A question with a question word: the W-word first, then the verb. Wohin fährst du? Wann kommt der Zug?",
          "A yes or no question: the verb comes first. Fährst du nach Leipzig? Wohnt deine Schwester dort? Your voice goes up at the end."],
     ex:[["Wo wohnst du?","Where do you live?"],["Wohnst du in Leipzig?","Do you live in Leipzig?"],["Warum lernst du Deutsch?","Why are you learning German?"]]},
    {title:"Ja, nein and doch",
     say:["To answer yes to a negative question, Germans say doch, not ja. Kennst du Leipzig nicht? Doch! means: yes, I do know it. Answering ja here would sound confusing."],
     ex:[["Kommst du nicht mit? Doch, ich komme mit.","Aren't you coming? Yes, I am."],["Hast du keine Zeit? Doch, ich habe Zeit.","Don't you have time? Yes, I do."],["Kommst du mit? Ja!","Are you coming? Yes!"]]}
  ],
  decideIntro:"Listen and decide: is it a statement, a W-question, or a yes or no question? Decide in the pause.",
  decide:[
    ["Fährst du heute nach Berlin?","Yes or no question: the verb is first."],
    ["Heute fährst du nach Berlin.","Statement: the verb is second."],
    ["Wann fährst du nach Berlin?","W-question: wann."],
    ["Wohnt sie in Leipzig?","Yes or no question."],
    ["In Leipzig wohnt sie.","Statement."],
    ["Wer wohnt in Leipzig?","W-question: wer."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["Where are you going? (du)","Wohin fährst du?"],
    ["Does your sister live in Leipzig?","Wohnt deine Schwester in Leipzig?"],
    ["Today I'm going to Leipzig. Start with heute.","Heute fahre ich nach Leipzig."],
    ["Don't you know Leipzig? — Yes, I do!","Kennst du Leipzig nicht? Doch!"],
    ["Why are you learning German? (du)","Warum lernst du Deutsch?"]
  ],
  repeat:[
    ["Was machst du denn hier?","What are you doing here?"],
    ["Wohin fährst du?","Where are you going?"],
    ["Wann fährt dein Zug?","When does your train leave?"],
    ["Heute fahre ich zu meiner Schwester.","Today I'm going to my sister's."],
    ["Doch, ich kenne Leipzig gut!","Yes I do, I know Leipzig well!"]
  ],
  outro:[
    "Super! Statement: verb second. W-question: W-word, then verb. Yes or no question: verb first. And doch to say yes to a negative question.",
    "Ask me five questions out loud, with wer, was, wo, wann and warum. Then take the quiz."
  ],
  quiz:[
    {q:"Which word order is correct?",o:["Heute ich fahre nach Berlin.","Heute fahre ich nach Berlin.","Heute fahre nach Berlin ich."],a:1,why:"Verb in position two, then the subject."},
    {q:"Which is a yes/no question?",o:["Wo wohnst du?","Wohnst du hier?","Du wohnst hier."],a:1,why:"Verb first."},
    {q:"'Hast du keine Zeit?' You do have time. You answer:",o:["Ja.","Nein.","Doch."],a:2,why:"Doch = yes to a negative question."},
    {q:"Where does Sara work?",o:["In Berlin","In Leipzig","At the station"],a:1,why:"Ich kenne Leipzig gut! Ich arbeite dort."},
    {q:"Complete: ___ fährt der Zug? — Um zehn Uhr.",o:["Wo","Wann","Wer"],a:1,why:"Time: wann."},
    {say:"Say in German: Where are you going? (du)",de:"Wohin fährst du?"}
  ]
},
{
  id:"g-a1-plural", n:5, level:"A1", kind:"grammar", title:"Ein Apfel, zwei Äpfel: der Plural", en:"Plural nouns", topic:"Grammar · Nouns",
  intro:[
    "Hello! Today: plurals. In English you mostly add s. German has several plural endings, and the article in the plural is always die.",
    "There are patterns that help you guess, and we'll practise them by listening. As always: learn each new noun with its article and its plural."
  ],
  vocab:[
    ["der Apfel, die Äpfel","apple, apples (umlaut)","Ich kaufe drei Äpfel."],
    ["die Tomate, die Tomaten","tomato, tomatoes (-n)","Die Tomaten sind rot."],
    ["das Ei, die Eier","egg, eggs (-er)","Wir brauchen sechs Eier."],
    ["der Tisch, die Tische","table, tables (-e)","Die Tische sind neu."],
    ["das Auto, die Autos","car, cars (-s)","Hier stehen viele Autos."],
    ["der Lehrer, die Lehrer","teacher, teachers (no ending)","Die Lehrer sind nett."],
    ["die Frau, die Frauen","woman, women (-en)","Zwei Frauen warten."]
  ],
  scene:"Listen. Max and his dad are at the market with a shopping list. Listen for the plural forms.",
  speakers:{A:"Papa",B:"Max"},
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
    {title:"The plural article is always die",
     say:["Whatever the gender in the singular, in the plural the article is die: der Apfel, die Äpfel. das Ei, die Eier. die Frau, die Frauen. And there's no plural of ein: Ich kaufe Äpfel."],
     ex:[["der Tisch, die Tische","the table, the tables"],["das Kind, die Kinder","the child, the children"],["eine Banane, Bananen","a banana, bananas"]]},
    {title:"Five patterns",
     say:["Most feminine nouns add n or e n: die Tomate, die Tomaten; die Frau, die Frauen. Many masculine nouns add e, often with an umlaut: der Tisch, die Tische; der Stuhl, die Stühle.",
          "Many short neuter nouns add e r, with an umlaut if possible: das Kind, die Kinder; das Haus, die Häuser. Nouns ending in e r, e l or e n often add nothing: der Lehrer, die Lehrer; der Apfel, die Äpfel, only an umlaut. And foreign words add s: das Auto, die Autos; das Handy, die Handys."],
     ex:[["die Blume, die Blumen","flower, flowers"],["der Stuhl, die Stühle","chair, chairs"],["das Haus, die Häuser","house, houses"],["das Foto, die Fotos","photo, photos"]]},
    {title:"Hearing the plural",
     say:["When you listen, three things tell you it's a plural: the article die with a noun you know is masculine or neuter, a plural verb like sind instead of ist, and the ending or umlaut. Der Apfel ist klein. Die Äpfel sind klein."],
     ex:[["Der Apfel ist rot. Die Äpfel sind rot.","The apple is red. The apples are red."],["Das Kind spielt. Die Kinder spielen.","The child plays. The children play."]]}
  ],
  decideIntro:"Listen and decide: one thing, or more than one? Decide in the pause.",
  decide:[
    ["Die Äpfel sind grün.","More than one: Äpfel, sind."],
    ["Der Apfel ist grün.","One: der Apfel, ist."],
    ["Die Kinder spielen im Garten.","More than one: Kinder."],
    ["Das Kind spielt im Garten.","One: das Kind."],
    ["Der Lehrer ist nett.","One: der Lehrer, ist."],
    ["Die Lehrer sind nett.","More than one: the noun is the same, but die and sind tell you."]
  ],
  produceIntro:"Your turn. Say the plural.",
  produce:[
    ["One apple. Four … ","Vier Äpfel."],
    ["One egg. Six …","Sechs Eier."],
    ["One tomato. Three …","Drei Tomaten."],
    ["One child. Two …","Zwei Kinder."],
    ["One car. Many …","Viele Autos."]
  ],
  repeat:[
    ["Sechs Eier und vier Äpfel.","Six eggs and four apples."],
    ["Die Tomaten sind neben den Kartoffeln.","The tomatoes are next to the potatoes."],
    ["Mama möchte Blumen.","Mum wants flowers."],
    ["Die Kinder spielen.","The children are playing."],
    ["Zwei Brezeln, bitte!","Two pretzels, please!"]
  ],
  outro:[
    "Well done! The plural article is always die, and the most common endings are e, e n, e r, s or nothing, often with an umlaut.",
    "Make a shopping list out loud with at least six plural words. Then take the quiz."
  ],
  quiz:[
    {q:"What is the plural article?",o:["der","die","das"],a:1,why:"Always die."},
    {q:"Plural of 'das Kind'?",o:["die Kinds","die Kinder","die Kinde"],a:1,why:"Short neuter nouns often take -er."},
    {q:"Plural of 'die Blume'?",o:["die Blumen","die Blümer","die Blumes"],a:0,why:"Feminine nouns ending in -e add -n."},
    {q:"What does Max's mum want?",o:["Bananas","Flowers","Potatoes"],a:1,why:"Mama möchte Blumen!"},
    {q:"'Die Lehrer sind nett.' How many teachers?",o:["One","More than one"],a:1,why:"die + sind = plural."},
    {say:"Say in German: Six eggs and four apples.",de:"Sechs Eier und vier Äpfel."}
  ]
},
{
  id:"g-a1-possessiv", n:7, level:"A1", kind:"grammar", title:"Mein, dein, sein, ihr: Possessivartikel", en:"Possessive articles", topic:"Grammar · Articles",
  intro:[
    "Hello! Today: possessive articles, the words for my, your, his, her, our and their.",
    "They work just like ein and kein: mein Bruder, meine Schwester, mein Kind, and in the accusative meinen Bruder. Let's talk about family."
  ],
  vocab:[
    ["mein, dein","my, your","Das ist mein Bruder. Ist das dein Hund?"],
    ["sein","his, its","Sein Name ist Paul."],
    ["ihr","her, their","Ihr Mann ist Koch."],
    ["unser, euer","our, your (plural)","Unser Haus ist alt."],
    ["Ihr","your (polite)","Wie ist Ihr Name?"],
    ["meine Schwester","my sister (feminine: -e)","Meine Schwester wohnt in Wien."],
    ["meinen Vater","my father (accusative)","Ich besuche meinen Vater."]
  ],
  scene:"Listen. Elif shows her colleague Jan photos from a family wedding. Listen for mein, dein, sein and ihr.",
  speakers:{A:"Jan",B:"Elif"},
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
    {title:"Who owns it?",
     say:["Mein, my; dein, your; sein, his; ihr, her; unser, our; euer, your for several people; ihr, their; and polite Ihr with a capital I.",
          "Careful with ihr: it can mean her or their. The context tells you. Ihre Hochzeit, her wedding. Ihre Namen, their names."],
     ex:[["Das ist sein Auto.","That's his car."],["Das ist ihr Auto.","That's her car, or their car."],["Ist das Ihr Koffer?","Is that your suitcase? (polite)"]]},
    {title:"The ending depends on the noun",
     say:["The ending works like ein: der and das words have no ending: mein Bruder, mein Kind. Die words and plurals add e: meine Schwester, meine Eltern.",
          "In the accusative, der words add e n: Ich besuche meinen Vater. Ich liebe meinen Hund."],
     ex:[["mein Bruder, meine Schwester, mein Kind, meine Eltern","my brother, sister, child, parents"],["Ich besuche meinen Bruder.","I visit my brother."],["Kennst du unseren Lehrer?","Do you know our teacher?"]]},
    {title:"Euer loses an e",
     say:["One small detail: euer becomes eure with an ending. Euer Haus, but eure Wohnung, euren Garten."],
     ex:[["Wo ist eure Wohnung?","Where's your flat? (you all)"],["Ist das euer Hund?","Is that your dog? (you all)"]]}
  ],
  decideIntro:"Listen and decide: does it belong to a man or to a woman? Decide in the pause.",
  decide:[
    ["Sie liebt ihren Hund.","A woman: ihr, her dog."],
    ["Er liebt seinen Hund.","A man: sein, his dog."],
    ["Paul und seine Frau kommen.","A man: Paul and his wife."],
    ["Anna und ihr Mann kommen.","A woman: Anna and her husband."],
    ["Er besucht seine Mutter.","A man: his mother."],
    ["Sie ruft ihren Bruder an.","A woman: her brother."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["This is my sister.","Das ist meine Schwester."],
    ["Is that your dog? (du)","Ist das dein Hund?"],
    ["His family is from Bavaria.","Seine Familie kommt aus Bayern."],
    ["I'm visiting my father.","Ich besuche meinen Vater."],
    ["What's your name? (polite)","Wie ist Ihr Name?"]
  ],
  repeat:[
    ["Das ist meine Schwester.","This is my sister."],
    ["Das ist ihr Mann.","That's her husband."],
    ["Seine Familie kommt aus Bayern.","His family is from Bavaria."],
    ["Wo wohnt deine Familie?","Where does your family live?"],
    ["Ich besuche meinen Vater.","I visit my father."]
  ],
  outro:[
    "Wonderful! Possessive articles work like ein: mein Bruder, meine Schwester, meinen Bruder. Sein for his, ihr for her and their.",
    "Describe your family out loud: Mein Vater heißt … Meine Mutter … Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Das ist ___ Schwester. (my)",o:["mein","meine","meinen"],a:1,why:"Schwester is feminine: meine."},
    {q:"Complete: Ich besuche ___ Bruder. (my)",o:["mein","meine","meinen"],a:2,why:"Accusative masculine: meinen."},
    {q:"'Anna und ___ Mann' (her)",o:["sein","ihr","dein"],a:1,why:"Her: ihr."},
    {q:"Who is Thomas?",o:["Elif's brother","Derya's husband","Jan's father"],a:1,why:"Das ist ihr Mann Thomas."},
    {q:"Where do Jan's parents live?",o:["Bavaria","Kiel","Vienna"],a:1,why:"Meine Eltern wohnen in Kiel."},
    {say:"Say in German: I'm visiting my father.",de:"Ich besuche meinen Vater."}
  ]
},
{
  id:"g-a1-gern", n:8, level:"A1", kind:"grammar", title:"Gern, lieber, am liebsten: mögen und möchten", en:"Likes and wishes: gern, mögen, möchten", topic:"Grammar · Verbs",
  intro:[
    "Hello! Today you'll learn to say what you like and what you want. Three tools: gern after a verb, the verb mögen, and möchten, would like.",
    "Listen to the difference: Ich trinke gern Kaffee means I like drinking coffee. Ich möchte einen Kaffee means I'd like a coffee now."
  ],
  vocab:[
    ["gern","with pleasure: I like doing it","Ich koche gern."],
    ["nicht gern","I don't like doing it","Ich putze nicht gern."],
    ["lieber","rather, prefer","Ich trinke lieber Tee."],
    ["am liebsten","most of all","Am liebsten esse ich Pizza."],
    ["mögen: ich mag, du magst","to like (a thing or person)","Ich mag Katzen."],
    ["möchten: ich möchte","would like (now)","Ich möchte ein Wasser."]
  ],
  scene:"Listen. Two new colleagues, Lena and Ahmed, have lunch together and get to know each other.",
  speakers:{A:"Lena",B:"Ahmed"},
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
    {title:"Gern with a verb",
     say:["To say you like doing something, use the verb plus gern: Ich lese gern. Ich koche gern. To say you don't like it: nicht gern. To compare: lieber, rather. The best: am liebsten.",
          "Am liebsten usually starts the sentence, so the verb follows: Am liebsten reise ich."],
     ex:[["Ich schwimme gern.","I like swimming."],["Ich trinke lieber Tee.","I prefer tea."],["Am liebsten esse ich Pizza.","Most of all I like eating pizza."]]},
    {title:"Mögen with a noun",
     say:["Mögen is for liking things, food or people: Ich mag Katzen. Magst du Italien? It's irregular: ich mag, du magst, er mag, wir mögen."],
     ex:[["Ich mag Pasta.","I like pasta."],["Magst du Jazz?","Do you like jazz?"],["Sie mag ihren Chef nicht.","She doesn't like her boss."]]},
    {title:"Möchten: a wish now",
     say:["Möchten is a polite wish, for now or soon: Ich möchte einen Kaffee. Möchtest du noch einen Kaffee? With another verb, that verb goes to the end: Ich möchte nach Portugal reisen."],
     ex:[["Ich möchte die Suppe.","I'd like the soup."],["Was möchtest du essen?","What would you like to eat?"],["Wir möchten nach Portugal fahren.","We'd like to go to Portugal."]]}
  ],
  decideIntro:"Listen and decide: is it something the person generally likes, or something they want right now? Decide in the pause.",
  decide:[
    ["Ich trinke gern Kaffee.","Generally likes: gern."],
    ["Ich möchte einen Kaffee.","Wants now: möchte."],
    ["Sie mag Hunde.","Generally likes: mag."],
    ["Möchtest du ein Wasser?","A wish now: möchtest."],
    ["Er schwimmt gern.","Generally likes."],
    ["Wir möchten bezahlen.","Wants now."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["I like cooking.","Ich koche gern."],
    ["I prefer tea.","Ich trinke lieber Tee."],
    ["Do you like cats? (du)","Magst du Katzen?"],
    ["I'd like a water, please.","Ich möchte ein Wasser, bitte."],
    ["Most of all I like travelling.","Am liebsten reise ich."]
  ],
  repeat:[
    ["Ich lese gern.","I like reading."],
    ["Ich esse lieber Salat.","I prefer salad."],
    ["Am liebsten reise ich.","Most of all I like travelling."],
    ["Magst du Italien?","Do you like Italy?"],
    ["Möchtest du noch einen Kaffee?","Would you like another coffee?"]
  ],
  outro:[
    "Toll! Gern, lieber, am liebsten with a verb; mögen with a noun; möchten for a wish now.",
    "Tell me out loud three things you like doing, one you don't like doing, and what you'd like to eat right now. Then take the quiz."
  ],
  quiz:[
    {q:"'I like reading' is…",o:["Ich mag lesen gern.","Ich lese gern.","Ich möchte lesen."],a:1,why:"Verb + gern."},
    {q:"Complete: ___ du Katzen? (mögen)",o:["Magst","Möchtest","Mögst"],a:0,why:"du magst."},
    {q:"What does Lena like most of all?",o:["Swimming","Travelling","Cooking"],a:1,why:"Am liebsten reise ich."},
    {q:"What doesn't Ahmed like doing?",o:["Cooking","Cleaning and getting up early","Reading"],a:1,why:"Ich putze nicht gern. Und ich stehe nicht gern früh auf!"},
    {q:"You're in a café. You say:",o:["Ich mag einen Kaffee.","Ich möchte einen Kaffee.","Ich trinke gern einen Kaffee."],a:1,why:"A wish now: möchte."},
    {say:"Say in German: I prefer tea.",de:"Ich trinke lieber Tee."}
  ]
},
{
  id:"g-a1-trennbar", n:10, level:"A1", kind:"grammar", title:"Ich stehe um sieben auf: trennbare Verben", en:"Separable verbs", topic:"Grammar · Verbs",
  intro:[
    "Hello! Today we meet a German speciality: separable verbs. Aufstehen, to get up. Einkaufen, to go shopping. Anrufen, to call.",
    "In a sentence, the prefix splits off and goes to the end: Ich stehe um sieben auf. You have to listen to the end of the sentence to understand the verb!"
  ],
  vocab:[
    ["aufstehen","to get up","Ich stehe um sieben Uhr auf."],
    ["einkaufen","to go shopping","Wir kaufen am Samstag ein."],
    ["anrufen","to call (on the phone)","Ich rufe dich morgen an."],
    ["fernsehen","to watch TV","Am Abend sehe ich fern."],
    ["anfangen","to begin","Der Kurs fängt um neun an."],
    ["mitkommen","to come along","Kommst du mit?"],
    ["aufräumen","to tidy up","Ich räume mein Zimmer auf."],
    ["einschlafen","to fall asleep","Ich schlafe schnell ein."]
  ],
  scene:"Listen. Nina describes her typical Monday to her friend Paul. Listen for the little words at the end of the sentences.",
  speakers:{A:"Paul",B:"Nina"},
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
    {title:"The prefix goes to the end",
     say:["Separable verbs have a stressed prefix like auf, ein, an, mit, fern, zu or aus. In a normal sentence, the verb part is in position two and the prefix goes to the very end.",
          "Aufstehen: Ich stehe auf. Ich stehe um sechs Uhr auf. Ich stehe jeden Montag um sechs Uhr auf."],
     ex:[["Der Kurs fängt um acht an.","The course starts at eight."],["Ich rufe meine Mutter an.","I call my mother."],["Kommst du mit?","Are you coming along?"]]},
    {title:"Listen for the stress",
     say:["The prefix carries the stress: AUFstehen, EINkaufen, ANrufen. That helps you hear it at the end of the sentence.",
          "Some prefixes never separate and are not stressed, like be, ver and er: bezahlen, verstehen. Ich bezahle. Ich verstehe."],
     ex:[["Ich kaufe ein.","I go shopping."],["Ich bezahle.","I pay."],["Ich verstehe das nicht.","I don't understand that."]]},
    {title:"With a modal verb, it stays together",
     say:["With a modal verb, the separable verb goes to the end as one word: Ich muss früh aufstehen. Kannst du mich anrufen?"],
     ex:[["Ich muss um sechs aufstehen.","I have to get up at six."],["Kannst du mich morgen anrufen?","Can you call me tomorrow?"],["Ich möchte mitkommen.","I'd like to come along."]]}
  ],
  decideIntro:"Listen to the end of each sentence and decide: what is the person doing? Decide in the pause.",
  decide:[
    ["Ich stehe um sieben auf.","Getting up: aufstehen."],
    ["Ich rufe dich an.","Calling you: anrufen."],
    ["Wir kaufen heute ein.","Going shopping: einkaufen."],
    ["Er sieht jeden Abend fern.","Watching TV: fernsehen."],
    ["Der Film fängt gleich an.","The film is starting: anfangen."],
    ["Sie räumt ihr Zimmer auf.","Tidying her room: aufräumen."]
  ],
  produceIntro:"Your turn. Say it in German. Put the prefix at the end!",
  produce:[
    ["I get up at seven.","Ich stehe um sieben auf."],
    ["I'll call you tomorrow.","Ich rufe dich morgen an."],
    ["Are you coming along? (du)","Kommst du mit?"],
    ["The course starts at nine.","Der Kurs fängt um neun an."],
    ["I have to get up early.","Ich muss früh aufstehen."]
  ],
  repeat:[
    ["Ich stehe um sechs Uhr auf.","I get up at six."],
    ["Mein Kurs fängt um acht an.","My course starts at eight."],
    ["Am Nachmittag rufe ich meine Mutter an.","In the afternoon I call my mother."],
    ["Siehst du fern?","Do you watch TV?"],
    ["Kommst du mit?","Are you coming along?"]
  ],
  outro:[
    "Super! Separable verbs: verb in position two, prefix at the end. With a modal verb, they stay together at the end.",
    "Describe your morning out loud with five separable verbs: Ich stehe … auf, ich … Then take the quiz."
  ],
  quiz:[
    {q:"Which is correct?",o:["Ich aufstehe um sieben.","Ich stehe um sieben auf.","Ich stehe auf um sieben."],a:1,why:"The prefix goes to the end."},
    {q:"Which is correct?",o:["Ich muss früh aufstehen.","Ich muss früh stehen auf.","Ich muss aufstehen früh."],a:0,why:"With a modal, the verb stays together at the end."},
    {q:"When does Nina get up on Mondays?",o:["At six","At seven","At eight"],a:0,why:"Ich stehe um sechs Uhr auf."},
    {q:"What does Nina do in the evening?",o:["She watches TV","She reads","She goes shopping"],a:1,why:"Ich sehe nicht fern. Ich lese."},
    {q:"Which verb is NOT separable?",o:["anrufen","bezahlen","einkaufen"],a:1,why:"be- never separates."},
    {say:"Say in German: I'll call you tomorrow.",de:"Ich rufe dich morgen an."}
  ]
},
{
  id:"g-a1-imperativ", n:11, level:"A1", kind:"grammar", title:"Komm! Kommt! Kommen Sie! Der Imperativ", en:"The imperative", topic:"Grammar · Verbs",
  intro:[
    "Hello! Today: the imperative, the form for instructions, requests and tips. Komm! Hör zu! Nehmen Sie Platz!",
    "German has three forms, for du, for ihr, and for Sie. And with bitte or mal, an instruction becomes a friendly request."
  ],
  vocab:[
    ["Komm!","Come! (du)","Komm bitte her!"],
    ["Kommt!","Come! (ihr)","Kommt, wir gehen!"],
    ["Kommen Sie!","Come! (Sie)","Kommen Sie bitte herein!"],
    ["Hör zu!","Listen! (du)","Hör mal zu!"],
    ["Sei leise!","Be quiet! (du)","Sei bitte leise!"],
    ["Nimm! / Nehmen Sie!","Take!","Nehmen Sie Platz!"],
    ["bitte, mal","please, just (softens)","Mach mal bitte das Fenster zu."]
  ],
  scene:"Listen. In a cooking class, the chef, Herr Roth, gives instructions to the participants, and to his young assistant Tim.",
  speakers:{A:"Herr Roth",B:"Tim"},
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
    {title:"Du: verb stem, no du",
     say:["For du, take the du form, remove s t and remove du: du kommst becomes Komm! Du machst becomes Mach! Du nimmst becomes Nimm! Du gibst becomes Gib!",
          "Verbs with a, like fahren, lose the umlaut: du fährst, but Fahr! And separable verbs send the prefix to the end: Mach den Ofen an! Hör zu!"],
     ex:[["Komm her!","Come here!"],["Gib mir bitte das Messer!","Please give me the knife!"],["Fahr langsam!","Drive slowly!"]]},
    {title:"Ihr and Sie",
     say:["For ihr, simply drop ihr: ihr kommt becomes Kommt! For Sie, the verb comes first and Sie stays: Kommen Sie! Nehmen Sie Platz!"],
     ex:[["Kommt, wir gehen!","Come on, let's go!"],["Waschen Sie die Tomaten!","Wash the tomatoes!"],["Probieren Sie die Soße!","Taste the sauce!"]]},
    {title:"Sein, and making it polite",
     say:["Sein is irregular: Sei leise! Seid leise! Seien Sie vorsichtig!",
          "Add bitte or mal to sound friendlier: Mach mal bitte das Fenster zu. Without them, an imperative can sound like an order."],
     ex:[["Sei bitte pünktlich!","Please be on time!"],["Seien Sie vorsichtig!","Be careful!"],["Hilf mir mal bitte!","Give me a hand, please!"]]}
  ],
  decideIntro:"Listen and decide: is the speaker talking to one friend, to several friends, or politely to someone? Decide in the pause.",
  decide:[
    ["Komm bitte!","One friend: komm."],
    ["Kommen Sie bitte!","Polite: kommen Sie."],
    ["Kommt bitte!","Several friends: kommt."],
    ["Nimm das Messer!","One friend: nimm."],
    ["Seid leise!","Several: seid."],
    ["Nehmen Sie Platz!","Polite: nehmen Sie."]
  ],
  produceIntro:"Your turn. Give the instruction in German.",
  produce:[
    ["Come here! (du)","Komm her!"],
    ["Please come in! (Sie)","Kommen Sie bitte herein!"],
    ["Listen! (du)","Hör zu!"],
    ["Be careful! (Sie)","Seien Sie vorsichtig!"],
    ["Turn on the oven, please! (du)","Mach bitte den Ofen an!"]
  ],
  repeat:[
    ["Kommen Sie bitte herein!","Please come in!"],
    ["Gib mir bitte das Messer!","Please give me the knife!"],
    ["Hör mal zu!","Listen!"],
    ["Seien Sie vorsichtig!","Be careful!"],
    ["Vergiss das Brot nicht!","Don't forget the bread!"]
  ],
  outro:[
    "Very good! Du: Komm! Ihr: Kommt! Sie: Kommen Sie! And bitte or mal to make it friendly.",
    "Give a friend instructions for your favourite recipe, out loud, with five imperatives. Then take the quiz."
  ],
  quiz:[
    {q:"Imperative of 'du nimmst'?",o:["Nimmst!","Nimm!","Nehm!"],a:1,why:"Drop -st and du: Nimm!"},
    {q:"Polite form of 'come in'?",o:["Komm herein!","Kommen Sie herein!","Kommt herein!"],a:1,why:"Sie: verb first + Sie."},
    {q:"Imperative of 'du fährst'?",o:["Fähr!","Fahr!","Fahrst!"],a:1,why:"a/ä verbs lose the umlaut: Fahr!"},
    {q:"What should Tim not forget?",o:["The knives","The bread","The salt"],a:1,why:"Vergiss das Brot nicht!"},
    {q:"Imperative of sein for several friends:",o:["Seid!","Sei!","Sind!"],a:0,why:"ihr seid → Seid!"},
    {say:"Say politely: Please come in! (Sie)",de:"Kommen Sie bitte herein!"}
  ]
},
{
  id:"g-a1-zeit", n:12, level:"A1", kind:"grammar", title:"Am Montag um acht: Zeitangaben", en:"Time prepositions: am, um, im, von … bis", topic:"Grammar · Prepositions",
  intro:[
    "Hello! Today: time. How do you say on Monday, at eight o'clock, in May, from nine to five?",
    "German uses am, um, im, and von bis. Once you hear the pattern, making appointments becomes easy."
  ],
  vocab:[
    ["um acht Uhr","at eight o'clock","Der Film beginnt um acht Uhr."],
    ["am Montag","on Monday","Am Montag habe ich Zeit."],
    ["am Wochenende","at the weekend","Am Wochenende schlafe ich lange."],
    ["am Abend","in the evening","Am Abend lese ich."],
    ["im Mai","in May","Im Mai fahre ich nach Spanien."],
    ["im Sommer","in summer","Im Sommer ist es warm."],
    ["von neun bis fünf","from nine to five","Ich arbeite von neun bis fünf."],
    ["halb drei","half past two","Wir treffen uns um halb drei."]
  ],
  scene:"Listen. Sophie calls the hairdresser's to make an appointment. Listen for am, um and im.",
  speakers:{A:"Friseur",B:"Sophie"},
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
    {title:"Um for clock times",
     say:["For clock times, use um: um acht Uhr, um halb drei. Careful: halb drei means half past two, because it's half on the way to three."],
     ex:[["um sieben Uhr","at seven o'clock"],["um Viertel nach acht","at quarter past eight"],["um halb sechs","at half past five"]]},
    {title:"Am for days and parts of the day",
     say:["For days, use am: am Montag, am Wochenende. Also for parts of the day: am Morgen, am Vormittag, am Nachmittag, am Abend. Exception: in der Nacht, at night."],
     ex:[["am Freitag","on Friday"],["am Abend","in the evening"],["in der Nacht","at night"]]},
    {title:"Im for months and seasons; von bis",
     say:["For months and seasons, use im: im Mai, im Winter. For a period: von neun bis fünf, from nine to five. And seit, for something that started in the past: seit Montag."],
     ex:[["im Juli","in July"],["im Herbst","in autumn"],["Ich arbeite von acht bis vier.","I work from eight to four."]]}
  ],
  decideIntro:"Listen and decide: is it a clock time, a day, or a month or season? Decide in the pause.",
  decide:[
    ["um halb neun","A clock time: half past eight."],
    ["am Samstag","A day: Saturday."],
    ["im Dezember","A month: December."],
    ["am Abend","A part of the day: the evening."],
    ["im Frühling","A season: spring."],
    ["um Viertel vor zwei","A clock time: quarter to two."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["on Monday","am Montag"],
    ["at eight o'clock","um acht Uhr"],
    ["in May","im Mai"],
    ["from nine to five","von neun bis fünf"],
    ["on Thursday at six","am Donnerstag um sechs"]
  ],
  repeat:[
    ["Haben Sie am Dienstag Zeit?","Do you have time on Tuesday?"],
    ["Ich arbeite von acht bis halb fünf.","I work from eight to half past four."],
    ["Am Donnerstag um sechs.","Thursday at six."],
    ["Im August haben wir Urlaub.","In August we're on holiday."],
    ["Am Abend habe ich Zeit.","I have time in the evening."]
  ],
  outro:[
    "Great! Um for clock times, am for days and parts of the day, im for months and seasons, von bis for a period.",
    "Describe your week out loud: Am Montag um … Then take the quiz."
  ],
  quiz:[
    {q:"Complete: ___ Montag habe ich frei.",o:["Um","Am","Im"],a:1,why:"Days: am."},
    {q:"Complete: Der Zug kommt ___ zehn Uhr.",o:["um","am","im"],a:0,why:"Clock time: um."},
    {q:"'halb vier' means…",o:["3:30","4:30","3:15"],a:0,why:"Half on the way to four: 3:30."},
    {q:"When is Sophie's appointment?",o:["Tuesday at 10:30","Wednesday at 4","Thursday at 6"],a:2,why:"Am Donnerstag um sechs."},
    {q:"Complete: ___ Sommer fahren wir ans Meer.",o:["Am","Im","Um"],a:1,why:"Seasons: im."},
    {say:"Say in German: I work from nine to five.",de:"Ich arbeite von neun bis fünf."}
  ]
},
{
  id:"g-a1-lokal", n:13, level:"A1", kind:"grammar", title:"Woher, wo, wohin: aus, in, nach, zu", en:"Place prepositions for origin, location and direction", topic:"Grammar · Prepositions",
  intro:[
    "Hello! Today: where from, where, and where to. Woher, wo, wohin. Each question has its typical prepositions.",
    "Aus for where you come from, in for where you are, and nach or zu for where you're going. Let's listen."
  ],
  vocab:[
    ["aus","from (origin)","Ich komme aus Spanien."],
    ["in","in (location)","Ich wohne in Madrid."],
    ["nach","to (cities and countries)","Ich fahre nach Berlin."],
    ["zu","to (people and places)","Ich gehe zu Anna. Ich gehe zum Arzt."],
    ["nach Hause","home (direction)","Ich gehe jetzt nach Hause."],
    ["zu Hause","at home (location)","Ich bin zu Hause."],
    ["bei","at someone's place","Ich bin bei Anna."]
  ],
  scene:"Listen. On a train, two travellers, Rosa and Finn, start chatting. Listen for aus, in, nach and zu.",
  speakers:{A:"Rosa",B:"Finn"},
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
    {title:"Woher? aus",
     say:["For origin, use aus: Ich komme aus Chile, aus Hamburg, aus der Schweiz. A few countries have an article: die Schweiz, die Türkei, die USA. Then it's aus der Schweiz, aus den USA."],
     ex:[["Ich komme aus Italien.","I'm from Italy."],["Sie kommt aus der Türkei.","She's from Turkey."],["Woher kommst du?","Where are you from?"]]},
    {title:"Wo? in and bei",
     say:["For location, use in: in Berlin, in Spanien, in der Schweiz. For someone's home or workplace, use bei: bei Anna, bei meiner Schwester, beim Arzt. And at home is zu Hause."],
     ex:[["Ich wohne in Hamburg.","I live in Hamburg."],["Ich bin bei Freunden.","I'm at friends'."],["Ich bin zu Hause.","I'm at home."]]},
    {title:"Wohin? nach and zu",
     say:["For direction to cities and most countries, use nach: nach München, nach Spanien. For countries with an article, in: in die Schweiz.",
          "For people and places in town, use zu: zu Anna, zum Bahnhof, zur Arbeit. And going home is nach Hause."],
     ex:[["Ich fahre nach Wien.","I'm going to Vienna."],["Ich gehe zum Arzt.","I'm going to the doctor."],["Ich gehe nach Hause.","I'm going home."]]}
  ],
  decideIntro:"Listen and decide: is it about where someone comes from, where they are, or where they're going? Decide in the pause.",
  decide:[
    ["Ich fahre nach Hause.","Where to: nach Hause."],
    ["Ich bin zu Hause.","Where: zu Hause."],
    ["Er kommt aus Polen.","Where from: aus."],
    ["Sie wohnt in Polen.","Where: in."],
    ["Wir gehen zu Oma.","Where to: zu."],
    ["Wir sind bei Oma.","Where: bei."]
  ],
  produceIntro:"Your turn. Say it in German.",
  produce:[
    ["I'm from Spain.","Ich komme aus Spanien."],
    ["I live in Berlin.","Ich wohne in Berlin."],
    ["I'm going to Vienna.","Ich fahre nach Wien."],
    ["I'm going home.","Ich gehe nach Hause."],
    ["I'm going to the doctor.","Ich gehe zum Arzt."]
  ],
  repeat:[
    ["Woher kommen Sie?","Where are you from?"],
    ["Ich komme aus Chile.","I'm from Chile."],
    ["Ich wohne in München.","I live in Munich."],
    ["Heute Abend bin ich zu Hause.","Tonight I'm at home."],
    ["Ich fahre zum Bahnhof.","I'm going to the station."]
  ],
  outro:[
    "Very good! Woher: aus. Wo: in, bei, zu Hause. Wohin: nach for cities and countries, zu for people and places, and nach Hause.",
    "Say out loud where you come from, where you live, and where you're going this week. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Ich fahre ___ Berlin.",o:["zu","nach","in"],a:1,why:"Cities: nach."},
    {q:"Complete: Ich gehe ___ Arzt.",o:["nach","zum","beim"],a:1,why:"Places/people: zu → zum."},
    {q:"'I'm at home' is…",o:["Ich bin nach Hause.","Ich bin zu Hause.","Ich bin bei Hause."],a:1,why:"Location: zu Hause."},
    {q:"Where does Rosa live now?",o:["In Santiago","In Hamburg","In Munich"],a:1,why:"Jetzt wohne ich in Hamburg."},
    {q:"Complete: Sie kommt ___ der Schweiz.",o:["aus","von","in"],a:0,why:"Origin: aus der Schweiz."},
    {say:"Say in German: I'm going home.",de:"Ich gehe nach Hause.",accept:["Ich fahre nach Hause."]}
  ]
},
{
  id:"g-a1-war-hatte", n:14, level:"A1", kind:"grammar", title:"Ich war, ich hatte: Präteritum von sein und haben", en:"Past of sein and haben", topic:"Grammar · Past tense",
  intro:[
    "Hello! Your first past tense! With sein and haben, Germans use a short past form: ich war, I was, and ich hatte, I had.",
    "You'll hear them in every conversation about yesterday, last weekend or your holiday."
  ],
  vocab:[
    ["ich war, du warst, er war","I was, you were, he was","Ich war gestern im Kino."],
    ["wir waren, ihr wart, sie waren","we were, you were, they were","Wir waren in Rom."],
    ["ich hatte, du hattest, sie hatte","I had, you had, she had","Ich hatte keine Zeit."],
    ["wir hatten, ihr hattet, sie hatten","we had, you had, they had","Wir hatten Glück."],
    ["gestern","yesterday","Gestern war ich müde."],
    ["letzte Woche","last week","Letzte Woche hatte ich Urlaub."]
  ],
  scene:"Listen. Monday morning in the office. Ben asks his colleague Mara about her holiday.",
  speakers:{A:"Ben",B:"Mara"},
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
    {title:"War",
     say:["Sein in the past: ich war, du warst, er, sie, es war, wir waren, ihr wart, sie waren. Notice: ich war and er war are the same."],
     ex:[["Ich war in Portugal.","I was in Portugal."],["Wie war das Wetter?","How was the weather?"],["Wo warst du?","Where were you?"]]},
    {title:"Hatte",
     say:["Haben in the past: ich hatte, du hattest, er, sie, es hatte, wir hatten, ihr hattet, sie hatten. Again ich and er are the same."],
     ex:[["Ich hatte keine Zeit.","I had no time."],["Wir hatten ein kleines Hotel.","We had a small hotel."],["Hattest du Spaß?","Did you have fun?"]]},
    {title:"Why the short form?",
     say:["For most verbs, spoken German uses the Perfekt, which you'll learn at A2. But for sein and haben, the short forms war and hatte are much more common, even in speech. Ich war gestern im Kino sounds completely natural."],
     ex:[["Gestern war ich müde.","Yesterday I was tired."],["Letzte Woche hatte ich Urlaub.","Last week I was on holiday."]]}
  ],
  decideIntro:"Listen and decide: now, or in the past? Decide in the pause.",
  decide:[
    ["Ich bin müde.","Now: bin."],
    ["Ich war müde.","Past: war."],
    ["Wir hatten Glück.","Past: hatten."],
    ["Wir haben Glück.","Now: haben."],
    ["Wo warst du?","Past: warst."],
    ["Hast du Zeit?","Now: hast."]
  ],
  produceIntro:"Your turn. Say it in the past.",
  produce:[
    ["I was in Lisbon.","Ich war in Lissabon."],
    ["The weather was great.","Das Wetter war super."],
    ["I had no time.","Ich hatte keine Zeit."],
    ["Where were you? (du)","Wo warst du?"],
    ["We had a small hotel.","Wir hatten ein kleines Hotel."]
  ],
  repeat:[
    ["Wo warst du letzte Woche?","Where were you last week?"],
    ["Ich war im Urlaub.","I was on holiday."],
    ["Wie war das Wetter?","How was the weather?"],
    ["Wir hatten ein kleines Hotel.","We had a small hotel."],
    ["Der Chef war krank.","The boss was ill."]
  ],
  outro:[
    "Well done! War and hatte: your first past forms. Ich war, du warst, wir waren. Ich hatte, du hattest, wir hatten.",
    "Talk about your last holiday out loud with war and hatte. Then take the quiz."
  ],
  quiz:[
    {q:"Complete: Gestern ___ ich im Kino.",o:["war","hatte","bin"],a:0,why:"sein → war."},
    {q:"Complete: Wir ___ keine Zeit.",o:["waren","hatten","hattet"],a:1,why:"haben → wir hatten."},
    {q:"Complete: ___ du krank?",o:["Warst","War","Wart"],a:0,why:"du warst."},
    {q:"Where was Mara on holiday?",o:["Lisbon","Rome","Madrid"],a:0,why:"Ich war in Portugal, in Lissabon."},
    {q:"What was the problem in the office?",o:["The computer was broken","The boss was ill","There was no coffee"],a:1,why:"Der Chef war krank."},
    {say:"Say in German: I had no time.",de:"Ich hatte keine Zeit."}
  ]
},
{
  id:"g-a1-und-aber", n:15, level:"A1", kind:"grammar", title:"Und, aber, oder, denn: Sätze verbinden", en:"Joining sentences: und, aber, oder, denn", topic:"Grammar · Connectors",
  intro:[
    "Hello! Today: your first connectors. Und, and. Aber, but. Oder, or. Denn, because. And sondern, but rather.",
    "Good news: after these words, the word order doesn't change. You just join two normal sentences."
  ],
  vocab:[
    ["und","and","Ich koche und du spülst."],
    ["aber","but","Das Hotel ist schön, aber teuer."],
    ["oder","or","Möchtest du Tee oder Kaffee?"],
    ["denn","because","Ich bleibe zu Hause, denn ich bin krank."],
    ["sondern","but rather (after a negative)","Ich komme nicht heute, sondern morgen."]
  ],
  scene:"Listen. Two friends, Kim and Lukas, plan a weekend trip. Listen for und, aber, oder and denn.",
  speakers:{A:"Kim",B:"Lukas"},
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
    {title:"Position zero",
     say:["Und, aber, oder, denn and sondern stand between two sentences, at position zero. They don't count. So the second sentence keeps its normal order: subject, verb.",
          "Ich wandere gern, aber es ist kalt. Ich bleibe zu Hause, denn ich bin krank."],
     ex:[["Ich koche und du spülst.","I cook and you wash up."],["Das Hotel ist schön, aber es ist teuer.","The hotel is nice, but it's expensive."],["Ich bleibe hier, denn ich bin müde.","I'm staying here, because I'm tired."]]},
    {title:"Aber or sondern?",
     say:["Both translate as but. Aber adds a contrast: Es ist schön, aber teuer. Sondern corrects a negative: Nicht das Auto, sondern den Zug. Use sondern after nicht or kein when you replace one thing with another."],
     ex:[["Er ist nicht dumm, sondern faul.","He isn't stupid, but lazy."],["Er ist klug, aber faul.","He's clever, but lazy."]]},
    {title:"Denn for reasons",
     say:["Denn gives a reason, like because, with normal word order. At A2 you'll learn weil, which means the same but sends the verb to the end. For now, denn is the easy way to say why."],
     ex:[["Ich lerne Deutsch, denn ich wohne in Berlin.","I'm learning German because I live in Berlin."],["Wir nehmen den Zug, denn er ist schneller.","We're taking the train because it's faster."]]}
  ],
  decideIntro:"Listen and decide: does the second part add something, give a contrast, give a choice, or give a reason? Decide in the pause.",
  decide:[
    ["Ich trinke Tee und esse Kuchen.","Adds something: und."],
    ["Das Zimmer ist klein, aber gemütlich.","A contrast: aber."],
    ["Kommst du heute oder morgen?","A choice: oder."],
    ["Ich gehe ins Bett, denn ich bin müde.","A reason: denn."],
    ["Nicht heute, sondern morgen.","A correction: sondern."]
  ],
  produceIntro:"Your turn. Join the two sentences with the word I give you.",
  produce:[
    ["Aber: The hotel is nice. It's expensive.","Das Hotel ist schön, aber es ist teuer."],
    ["Denn: I'm staying at home. I'm ill.","Ich bleibe zu Hause, denn ich bin krank."],
    ["Oder: Tea? Coffee?","Möchtest du Tee oder Kaffee?"],
    ["Sondern: Not the car. The train.","Nicht das Auto, sondern den Zug."],
    ["Und: I cook. You wash up.","Ich koche und du spülst."]
  ],
  repeat:[
    ["Ans Meer oder in die Berge?","To the sea or the mountains?"],
    ["Ich wandere gern, aber es ist kalt.","I like hiking, but it's cold."],
    ["Nicht das Auto, sondern den Zug.","Not the car, but the train."],
    ["Ich koche und du spülst.","I cook and you wash up."],
    ["Ich bleibe hier, denn ich bin müde.","I'm staying here because I'm tired."]
  ],
  outro:[
    "Super! Und, aber, oder, denn and sondern join two normal sentences. Sondern corrects a negative.",
    "Plan your weekend out loud using all five words. Then take the quiz."
  ],
  quiz:[
    {q:"Which is correct?",o:["Ich bleibe hier, denn ich bin müde.","Ich bleibe hier, denn bin ich müde.","Ich bleibe hier, denn ich müde bin."],a:0,why:"After denn: normal order."},
    {q:"Complete: Er ist nicht alt, ___ jung.",o:["aber","sondern","oder"],a:1,why:"Correction after nicht: sondern."},
    {q:"Why do they take the train?",o:["It's cheaper and faster","They have no car","Kim doesn't like driving"],a:0,why:"Der Zug ist billiger und schneller."},
    {q:"Why do they want a holiday flat?",o:["It's cheaper","They can cook themselves","It's near the sea"],a:1,why:"Denn dann können wir selbst kochen."},
    {q:"Complete: Das Essen ist gut, ___ teuer.",o:["aber","sondern","denn"],a:0,why:"Contrast: aber."},
    {say:"Say in German: I'm staying at home because I'm ill. Use denn.",de:"Ich bleibe zu Hause, denn ich bin krank."}
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_A1);
if (typeof module !== "undefined") module.exports = GRAMMAR_A1;
