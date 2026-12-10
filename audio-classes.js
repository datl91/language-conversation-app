/* Audio classes: listen-along lessons, A1 to C2.
   Each class is compact data; the app turns it into a 10–15 minute spoken lesson (see acBuild in index.html):
   intro → key words (with a pause to repeat) → listen to the scene → line by line (A1–B1) → spotlight
   → listen & repeat → the scene again → summary → optional quiz.

   Fields
   - level, title (German), en (English title), topic
   - intro, outro: narrator lines. Narrator speaks English for A1–B1 and German from B2.
   - vocab: [German word or phrase, meaning (English up to B1, German from B2), German example sentence]
   - scene: narrator line that sets up the listening text; speakers: {A:"Name", B:"Name", C:"Name"}
   - dialogue: [speaker key, German line, English translation (optional from B2)]
   - points: [{title, say:[narrator lines], ex:[[German, English], ...]}]
   - repeat: [[German phrase, English], ...] for listen & repeat
   - quiz: {q, o:[options], a:index of the right option, why} or a spoken item {say:"prompt", de:"model answer", accept:[more answers]}
*/
const AUDIO_CLASSES = [

/* =============================== A1 =============================== */
{
  id:"a1-vorstellen", level:"A1", title:"Hallo, ich bin …", en:"Introducing yourself", topic:"People",
  intro:[
    "Hello and welcome to your German audio class. I'm Frau Weber, and today we learn how to introduce yourself in German.",
    "By the end of this class you can say your name, where you come from, where you live and what you do, and you can ask other people the same questions.",
    "Just listen and repeat out loud whenever there is a pause. Don't worry about mistakes. Let's begin."
  ],
  vocab:[
    ["Hallo","Hello","Hallo, ich bin Lena."],
    ["Guten Tag","Good day, a polite hello","Guten Tag, Frau Müller."],
    ["Wie heißt du?","What's your name? (informal)","Hallo, wie heißt du?"],
    ["Ich heiße …","My name is …","Ich heiße Tom."],
    ["Woher kommst du?","Where are you from?","Woher kommst du, Tom?"],
    ["Ich komme aus …","I come from …","Ich komme aus Irland."],
    ["Wo wohnst du?","Where do you live?","Und wo wohnst du jetzt?"],
    ["Ich wohne in …","I live in …","Ich wohne in Berlin."],
    ["Was machst du?","What do you do?","Was machst du beruflich?"],
    ["Ich bin Lehrerin","I am a teacher (a woman)","Ich bin Lehrerin von Beruf."],
    ["Ich arbeite als …","I work as …","Ich arbeite als Koch."],
    ["Ich spreche …","I speak …","Ich spreche Englisch und ein bisschen Deutsch."],
    ["Freut mich!","Nice to meet you!","Freut mich, Tom!"],
    ["Tschüss!","Bye!","Tschüss, bis morgen!"]
  ],
  scene:"Now listen to a short conversation. It's the first day of a German course in Berlin. Lena and Tom sit next to each other.",
  speakers:{A:"Lena",B:"Tom"},
  dialogue:[
    ["A","Hallo! Ich bin Lena. Wie heißt du?","Hi! I'm Lena. What's your name?"],
    ["B","Hallo, Lena. Ich heiße Tom.","Hi, Lena. My name is Tom."],
    ["A","Freut mich, Tom! Woher kommst du?","Nice to meet you, Tom! Where are you from?"],
    ["B","Ich komme aus Irland, aus Dublin. Und du?","I come from Ireland, from Dublin. And you?"],
    ["A","Ich komme aus Spanien, aus Madrid.","I come from Spain, from Madrid."],
    ["B","Oh, toll! Wo wohnst du jetzt?","Oh, great! Where do you live now?"],
    ["A","Ich wohne in Berlin, in Kreuzberg. Und du?","I live in Berlin, in Kreuzberg. And you?"],
    ["B","Ich wohne auch in Berlin, aber in Pankow.","I also live in Berlin, but in Pankow."],
    ["A","Was machst du beruflich?","What do you do for a living?"],
    ["B","Ich bin Koch. Ich arbeite in einem Restaurant.","I'm a cook. I work in a restaurant."],
    ["A","Super! Ich bin Lehrerin. Ich unterrichte Englisch.","Super! I'm a teacher. I teach English."],
    ["B","Sprichst du gut Deutsch?","Do you speak German well?"],
    ["A","Nein, nur ein bisschen. Deshalb bin ich hier!","No, only a little. That's why I'm here!"],
    ["B","Ich auch! Ich spreche Englisch und ein bisschen Deutsch.","Me too! I speak English and a little German."],
    ["A","Wie alt bist du, Tom?","How old are you, Tom?"],
    ["B","Ich bin achtundzwanzig. Und du?","I'm twenty-eight. And you?"],
    ["A","Ich bin einunddreißig.","I'm thirty-one."],
    ["B","Ah, der Kurs beginnt. Bis später, Lena!","Ah, the course is starting. See you later, Lena!"],
    ["A","Bis später, Tom!","See you later, Tom!"]
  ],
  points:[
    {title:"The verb at position two",
     say:["Let's look at how these sentences are built. In a German statement, the verb is always the second element.",
          "Ich heiße Tom. Ich comes first, heiße comes second. In a question with a question word, the question word comes first and the verb is again second: Wie heißt du?"],
     ex:[["Ich komme aus Irland.","I come from Ireland."],["Woher kommst du?","Where do you come from?"],["Ich wohne in Berlin.","I live in Berlin."],["Wo wohnst du?","Where do you live?"]]},
    {title:"Verb endings: ich and du",
     say:["Now listen to the endings of the verbs. With ich, the verb ends in e. With du, the verb ends in s t.",
          "Ich komme, du kommst. Ich wohne, du wohnst. Ich heiße, du heißt. Be careful, sein is irregular: ich bin, du bist."],
     ex:[["ich komme, du kommst","I come, you come"],["ich wohne, du wohnst","I live, you live"],["ich spreche, du sprichst","I speak, you speak"],["ich bin, du bist","I am, you are"]]},
    {title:"Jobs without an article",
     say:["One more thing. When you say your job, you don't use a word like a or an. You simply say: Ich bin Koch. Ich bin Lehrerin.",
          "Many jobs have a female form ending in i n. Lehrer is a male teacher, Lehrerin is a female teacher."],
     ex:[["Ich bin Lehrer.","I'm a teacher (male)."],["Ich bin Lehrerin.","I'm a teacher (female)."],["Ich bin Ärztin.","I'm a doctor (female)."]]}
  ],
  repeat:[
    ["Hallo, ich heiße Anna.","Hello, my name is Anna."],
    ["Wie heißt du?","What's your name?"],
    ["Ich komme aus England.","I come from England."],
    ["Woher kommst du?","Where are you from?"],
    ["Ich wohne in München.","I live in Munich."],
    ["Wo wohnst du?","Where do you live?"],
    ["Ich bin Ingenieur.","I'm an engineer."],
    ["Ich spreche ein bisschen Deutsch.","I speak a little German."],
    ["Freut mich!","Nice to meet you!"],
    ["Bis später!","See you later!"]
  ],
  outro:[
    "Wonderful. Today you learned how to say your name, where you come from, where you live and what you do, and how to ask: Wie heißt du? Woher kommst du? Wo wohnst du?",
    "Try it now: introduce yourself out loud in four sentences. Then take the short quiz to check what you remember. Tschüss!"
  ],
  quiz:[
    {q:"How do you ask someone where they come from?",o:["Wo wohnst du?","Woher kommst du?","Wie heißt du?"],a:1,why:"Woher means from where. Wo wohnst du asks where someone lives."},
    {q:"Where does Tom live?",o:["In Kreuzberg","In Dublin","In Pankow"],a:2,why:"Tom says: Ich wohne auch in Berlin, aber in Pankow."},
    {q:"Complete: Du ___ aus Spanien.",o:["komme","kommst","kommt"],a:1,why:"With du the verb ends in -st: du kommst."},
    {q:"What is Tom's job?",o:["He's a teacher","He's a cook","He's a doctor"],a:1,why:"Ich bin Koch. Ich arbeite in einem Restaurant."},
    {q:"Which sentence is correct?",o:["Ich bin ein Lehrer.","Ich bin Lehrer.","Ich Lehrer bin."],a:1,why:"Jobs go without an article: Ich bin Lehrer."},
    {say:"Say in German: I live in Berlin.",de:"Ich wohne in Berlin."}
  ]
},

{
  id:"a1-cafe", level:"A1", title:"Im Café", en:"Ordering in a café", topic:"Food & drink",
  intro:[
    "Hello and welcome back. I'm Frau Weber. Today we go to a café together.",
    "You'll learn how to order something to drink and to eat, how to ask what something costs, and how to pay.",
    "Remember: when you hear a pause, say the words out loud. Speaking is the fastest way to learn. Los geht's, let's go!"
  ],
  vocab:[
    ["der Kaffee","coffee","Ein Kaffee, bitte."],
    ["der Tee","tea","Ich trinke gern Tee."],
    ["das Wasser","water","Ein Wasser ohne Kohlensäure, bitte."],
    ["der Kuchen","cake","Der Kuchen ist sehr lecker."],
    ["das Brötchen","bread roll","Ich nehme ein Brötchen mit Käse."],
    ["Ich möchte …","I would like …","Ich möchte einen Tee, bitte."],
    ["Ich nehme …","I'll have …","Ich nehme den Apfelkuchen."],
    ["mit Milch","with milk","Einen Kaffee mit Milch, bitte."],
    ["ohne Zucker","without sugar","Den Tee bitte ohne Zucker."],
    ["Was kostet das?","How much is that?","Entschuldigung, was kostet das?"],
    ["Das macht … Euro","That comes to … euros","Das macht sieben Euro zwanzig."],
    ["Zahlen, bitte!","The bill, please!","Entschuldigung, zahlen, bitte!"],
    ["Stimmt so","Keep the change","Acht Euro. Stimmt so."],
    ["lecker","tasty, delicious","Der Kaffee ist lecker."]
  ],
  scene:"Now listen. Jonas is in a small café in Hamburg. The waitress comes to his table.",
  speakers:{A:"Kellnerin",B:"Jonas"},
  dialogue:[
    ["A","Guten Tag! Was möchten Sie trinken?","Hello! What would you like to drink?"],
    ["B","Guten Tag. Ich möchte einen Kaffee, bitte.","Hello. I'd like a coffee, please."],
    ["A","Mit Milch und Zucker?","With milk and sugar?"],
    ["B","Mit Milch, aber ohne Zucker, bitte.","With milk, but without sugar, please."],
    ["A","Gern. Möchten Sie auch etwas essen?","Sure. Would you also like something to eat?"],
    ["B","Ja. Was für Kuchen haben Sie?","Yes. What kind of cake do you have?"],
    ["A","Wir haben Apfelkuchen, Käsekuchen und Schokoladenkuchen.","We have apple cake, cheesecake and chocolate cake."],
    ["B","Hm. Was kostet der Apfelkuchen?","Hm. How much is the apple cake?"],
    ["A","Ein Stück kostet drei Euro fünfzig.","One piece costs three euros fifty."],
    ["B","Gut, dann nehme ich ein Stück Apfelkuchen.","Good, then I'll have a piece of apple cake."],
    ["A","Mit Sahne?","With cream?"],
    ["B","Ja, gern!","Yes, please!"],
    ["A","Und noch ein Wasser?","And a water as well?"],
    ["B","Nein, danke. Das ist alles.","No, thanks. That's all."],
    ["A","So, bitte schön. Ein Kaffee mit Milch und ein Apfelkuchen mit Sahne.","Here you are. A coffee with milk and an apple cake with cream."],
    ["B","Danke schön. Mmh, der Kuchen ist sehr lecker!","Thank you. Mmh, the cake is very tasty!"],
    ["B","Entschuldigung, zahlen, bitte!","Excuse me, the bill, please!"],
    ["A","Zusammen macht das sieben Euro zwanzig.","Together that's seven euros twenty."],
    ["B","Acht Euro. Stimmt so.","Eight euros. Keep the change."],
    ["A","Vielen Dank! Einen schönen Tag noch!","Thank you very much! Have a nice day!"]
  ],
  points:[
    {title:"Ich möchte and ich nehme",
     say:["Two very useful phrases for ordering: Ich möchte, I would like, and ich nehme, I'll take. Both are polite and natural in a café.",
          "Just add what you want after them. Ich möchte einen Tee. Ich nehme ein Brötchen."],
     ex:[["Ich möchte einen Kaffee.","I'd like a coffee."],["Ich nehme ein Wasser.","I'll have a water."],["Ich möchte zahlen.","I'd like to pay."]]},
    {title:"Ein, eine, einen",
     say:["Did you notice? He says ein Kaffee on the menu, but Ich möchte einen Kaffee. That's because Kaffee is masculine: der Kaffee.",
          "After möchte and nehme, a masculine word changes ein to einen. Feminine and neuter words don't change: eine Cola, ein Wasser."],
     ex:[["der Tee: Ich möchte einen Tee.","I'd like a tea."],["die Cola: Ich möchte eine Cola.","I'd like a cola."],["das Wasser: Ich möchte ein Wasser.","I'd like a water."]]},
    {title:"Prices",
     say:["Prices are easy: say the euros, then Euro, then the cents. Drei Euro fünfzig is three fifty. Sieben Euro zwanzig is seven twenty.",
          "And when you pay a little more and say Stimmt so, the waiter keeps the rest as a tip."],
     ex:[["zwei Euro achtzig","two euros eighty"],["vier Euro fünfzig","four euros fifty"],["zehn Euro","ten euros"]]}
  ],
  repeat:[
    ["Ich möchte einen Kaffee, bitte.","I'd like a coffee, please."],
    ["Mit Milch, ohne Zucker.","With milk, without sugar."],
    ["Was kostet der Kuchen?","How much is the cake?"],
    ["Ich nehme ein Stück Käsekuchen.","I'll have a piece of cheesecake."],
    ["Das ist alles, danke.","That's all, thanks."],
    ["Zahlen, bitte!","The bill, please!"],
    ["Zusammen, bitte.","Together, please."],
    ["Stimmt so.","Keep the change."],
    ["Der Kuchen ist lecker!","The cake is tasty!"]
  ],
  outro:[
    "Sehr gut! Now you can order in a German café: Ich möchte einen Kaffee, ich nehme ein Stück Kuchen, was kostet das, and zahlen, bitte.",
    "Next time you're in a café, try it in German. Now, if you like, take the quiz. Bis bald!"
  ],
  quiz:[
    {q:"How does Jonas take his coffee?",o:["With milk and sugar","With milk, without sugar","Black"],a:1,why:"Mit Milch, aber ohne Zucker, bitte."},
    {q:"Complete: Ich möchte ___ Tee. (der Tee)",o:["ein","eine","einen"],a:2,why:"Tee is masculine, so after möchte it's einen."},
    {q:"How much does the apple cake cost?",o:["€3.50","€7.20","€8.00"],a:0,why:"Ein Stück kostet drei Euro fünfzig."},
    {q:"What do you say to ask for the bill?",o:["Stimmt so!","Zahlen, bitte!","Bitte schön!"],a:1,why:"Zahlen, bitte! means the bill, please."},
    {q:"What does 'Stimmt so' mean?",o:["That's wrong","Keep the change","That's all"],a:1,why:"You say it when you pay and the rest is a tip."},
    {say:"Say in German: I'd like a water, please.",de:"Ich möchte ein Wasser, bitte.",accept:["Ein Wasser, bitte.","Ich nehme ein Wasser, bitte."]}
  ]
},

/* =============================== A2 =============================== */
{
  id:"a2-wochenende", level:"A2", title:"Mein Wochenende", en:"Talking about your weekend (the Perfekt)", topic:"Free time",
  intro:[
    "Hallo! Welcome to your A2 audio class. I'm Frau Weber.",
    "On Monday morning, Germans love to ask: Wie war dein Wochenende? How was your weekend? Today you'll learn to answer that question, using the past tense people actually speak: the Perfekt.",
    "Listen, repeat in the pauses, and by the end you'll be able to tell a short story about your weekend."
  ],
  vocab:[
    ["das Wochenende","the weekend","Wie war dein Wochenende?"],
    ["am Samstag","on Saturday","Am Samstag habe ich lange geschlafen."],
    ["am Sonntag","on Sunday","Am Sonntag bin ich gewandert."],
    ["ausschlafen","to sleep in","Ich habe endlich ausgeschlafen."],
    ["Freunde treffen","to meet friends","Ich habe Freunde getroffen."],
    ["kochen","to cook","Wir haben zusammen gekocht."],
    ["wandern","to hike","Wir sind in den Bergen gewandert."],
    ["ins Kino gehen","to go to the cinema","Am Abend bin ich ins Kino gegangen."],
    ["fahren","to drive, to ride, to go by vehicle","Wir sind mit dem Fahrrad zum See gefahren."],
    ["entspannt","relaxed","Das Wochenende war sehr entspannt."],
    ["anstrengend","exhausting","Die Wanderung war anstrengend."],
    ["leider","unfortunately","Leider hat es geregnet."],
    ["danach","after that","Danach haben wir Pizza gegessen."],
    ["Und du?","And you?","Ich war zu Hause. Und du?"]
  ],
  scene:"Listen to two colleagues, Sara and Mehmet, in the office kitchen on Monday morning.",
  speakers:{A:"Sara",B:"Mehmet"},
  dialogue:[
    ["A","Guten Morgen, Mehmet! Wie war dein Wochenende?","Good morning, Mehmet! How was your weekend?"],
    ["B","Morgen, Sara! Sehr schön, aber anstrengend.","Morning, Sara! Very nice, but exhausting."],
    ["A","Anstrengend? Was hast du denn gemacht?","Exhausting? What did you do?"],
    ["B","Am Samstag bin ich mit meinem Bruder in die Berge gefahren.","On Saturday I went to the mountains with my brother."],
    ["B","Wir sind fünf Stunden gewandert!","We hiked for five hours!"],
    ["A","Fünf Stunden? Wow! Wie war das Wetter?","Five hours? Wow! How was the weather?"],
    ["B","Am Morgen hat die Sonne geschienen, aber am Nachmittag hat es leider geregnet.","In the morning the sun was shining, but in the afternoon it unfortunately rained."],
    ["A","Oh nein! Und am Sonntag?","Oh no! And on Sunday?"],
    ["B","Am Sonntag habe ich nur ausgeschlafen und gelesen. Und du? Was hast du gemacht?","On Sunday I just slept in and read. And you? What did you do?"],
    ["A","Ich habe am Samstag Freunde getroffen. Wir haben zusammen gekocht.","On Saturday I met friends. We cooked together."],
    ["B","Lecker! Was habt ihr gekocht?","Yum! What did you cook?"],
    ["A","Lasagne. Danach haben wir Spiele gespielt und viel gelacht.","Lasagne. After that we played games and laughed a lot."],
    ["B","Das klingt toll. Und am Sonntag?","That sounds great. And on Sunday?"],
    ["A","Am Sonntag bin ich ins Kino gegangen. Der Film war super.","On Sunday I went to the cinema. The film was great."],
    ["B","Welchen Film hast du gesehen?","Which film did you see?"],
    ["A","Eine Komödie aus Frankreich. Ich habe sehr viel gelacht.","A comedy from France. I laughed a lot."],
    ["B","Dann war dein Wochenende entspannter als meins!","Then your weekend was more relaxed than mine!"],
    ["A","Ja, das stimmt! Aber jetzt beginnt die Arbeit. Kaffee?","Yes, that's true! But now work begins. Coffee?"],
    ["B","Ja, bitte! Einen großen!","Yes, please! A big one!"]
  ],
  points:[
    {title:"The Perfekt: haben plus past participle",
     say:["When Germans talk about the past, they mostly use the Perfekt. It has two parts: a form of haben, or sein, in position two, and a past participle at the very end of the sentence.",
          "Ich habe Freunde getroffen. Habe is in position two, getroffen is at the end. Many participles start with g e and end with t: machen becomes gemacht, kochen becomes gekocht, spielen becomes gespielt."],
     ex:[["Ich habe gekocht.","I cooked."],["Wir haben Spiele gespielt.","We played games."],["Was hast du gemacht?","What did you do?"],["Ich habe ein Buch gelesen.","I read a book."]]},
    {title:"Sein for movement",
     say:["Some verbs use sein instead of haben. These are mostly verbs of movement from one place to another: gehen, fahren, wandern, fliegen, kommen.",
          "Ich bin ins Kino gegangen. Wir sind gewandert. Er ist in die Berge gefahren."],
     ex:[["Ich bin ins Kino gegangen.","I went to the cinema."],["Wir sind gewandert.","We hiked."],["Sie ist nach Berlin gefahren.","She went to Berlin."]]},
    {title:"Time first, then the verb",
     say:["Listen again to this sentence: Am Samstag bin ich in die Berge gefahren. The time comes first, so the verb comes second and ich comes after the verb.",
          "This is the verb-second rule again. Starting with a time expression sounds very natural when you tell a story."],
     ex:[["Am Sonntag habe ich ausgeschlafen.","On Sunday I slept in."],["Danach haben wir Pizza gegessen.","After that we ate pizza."],["Am Abend bin ich ins Kino gegangen.","In the evening I went to the cinema."]]}
  ],
  repeat:[
    ["Wie war dein Wochenende?","How was your weekend?"],
    ["Was hast du gemacht?","What did you do?"],
    ["Am Samstag habe ich Freunde getroffen.","On Saturday I met friends."],
    ["Wir haben zusammen gekocht.","We cooked together."],
    ["Am Sonntag bin ich gewandert.","On Sunday I went hiking."],
    ["Leider hat es geregnet.","Unfortunately it rained."],
    ["Danach bin ich ins Kino gegangen.","After that I went to the cinema."],
    ["Ich habe lange ausgeschlafen.","I slept in for a long time."],
    ["Das Wochenende war sehr entspannt.","The weekend was very relaxed."],
    ["Das klingt toll!","That sounds great!"]
  ],
  outro:[
    "Super gemacht! You now know the Perfekt: haben or sein in position two, and the participle at the end. With movement, like gehen or fahren, use sein.",
    "Your task: say three sentences about your last weekend, out loud. Am Samstag habe ich … Am Sonntag bin ich … Then take the quiz. Bis zum nächsten Mal!"
  ],
  quiz:[
    {q:"What did Mehmet do on Saturday?",o:["He went to the cinema","He went hiking in the mountains","He cooked with friends"],a:1,why:"Am Samstag bin ich mit meinem Bruder in die Berge gefahren. Wir sind fünf Stunden gewandert."},
    {q:"Complete: Ich ___ ins Kino gegangen.",o:["habe","bin","war"],a:1,why:"Gehen is movement, so it takes sein: ich bin gegangen."},
    {q:"Complete: Wir haben Lasagne ___.",o:["gekocht","kochen","gekochen"],a:0,why:"Kochen → gekocht."},
    {q:"What did Sara see at the cinema?",o:["A French comedy","An American thriller","A German drama"],a:0,why:"Eine Komödie aus Frankreich."},
    {q:"Which word order is correct?",o:["Am Sonntag ich habe gelesen.","Am Sonntag habe ich gelesen.","Am Sonntag habe gelesen ich."],a:1,why:"The verb is in position two, then the subject: Am Sonntag habe ich gelesen."},
    {say:"Say in German: What did you do?",de:"Was hast du gemacht?"}
  ]
},

{
  id:"a2-arzt", level:"A2", title:"Beim Arzt", en:"At the doctor's", topic:"Health",
  intro:[
    "Hello, I'm Frau Weber, and welcome to today's class. Today's topic is something nobody likes, but everybody needs: going to the doctor.",
    "You'll learn how to make an appointment, how to say what hurts, how to understand the doctor's questions, and some important words for the pharmacy.",
    "Get comfortable, listen, and repeat in the pauses."
  ],
  vocab:[
    ["der Termin","appointment","Ich möchte einen Termin machen."],
    ["die Praxis","the doctor's office","Die Praxis öffnet um acht Uhr."],
    ["krank","ill, sick","Ich bin seit gestern krank."],
    ["Mir tut … weh","My … hurts","Mir tut der Kopf weh."],
    ["die Kopfschmerzen","headache","Ich habe starke Kopfschmerzen."],
    ["der Hals","throat, neck","Mein Hals tut weh."],
    ["das Fieber","fever","Ich habe Fieber, achtunddreißig Grad."],
    ["husten","to cough","Ich huste die ganze Nacht."],
    ["seit","since, for","Seit drei Tagen habe ich Husten."],
    ["die Versichertenkarte","health insurance card","Haben Sie Ihre Versichertenkarte dabei?"],
    ["das Rezept","prescription","Ich gebe Ihnen ein Rezept."],
    ["die Apotheke","pharmacy","Die Apotheke ist gleich um die Ecke."],
    ["die Tablette","pill, tablet","Nehmen Sie dreimal täglich eine Tablette."],
    ["Gute Besserung!","Get well soon!","Gute Besserung und schönes Wochenende!"]
  ],
  scene:"First, Julia calls the doctor's office. Then we hear her conversation with the doctor, Doktor Braun.",
  speakers:{A:"Praxis",B:"Julia",C:"Dr. Braun"},
  dialogue:[
    ["A","Praxis Doktor Braun, guten Morgen.","Doctor Braun's office, good morning."],
    ["B","Guten Morgen, hier ist Julia Schmidt. Ich bin krank und brauche einen Termin.","Good morning, this is Julia Schmidt. I'm ill and need an appointment."],
    ["A","Was haben Sie denn?","What's wrong?"],
    ["B","Ich habe Fieber und mein Hals tut sehr weh.","I have a fever and my throat really hurts."],
    ["A","Können Sie heute um zehn Uhr kommen?","Can you come today at ten?"],
    ["B","Ja, das passt. Vielen Dank!","Yes, that works. Thank you very much!"],
    ["A","Bitte bringen Sie Ihre Versichertenkarte mit.","Please bring your health insurance card."],
    ["C","Guten Tag, Frau Schmidt. Was fehlt Ihnen?","Hello, Ms Schmidt. What's the matter?"],
    ["B","Mir tut der Hals weh, und ich habe Kopfschmerzen.","My throat hurts, and I have a headache."],
    ["C","Seit wann haben Sie die Schmerzen?","Since when have you had the pain?"],
    ["B","Seit drei Tagen. Und seit gestern habe ich auch Fieber.","For three days. And since yesterday I also have a fever."],
    ["C","Husten Sie auch?","Are you coughing too?"],
    ["B","Ja, ein bisschen, vor allem in der Nacht.","Yes, a little, especially at night."],
    ["C","Machen Sie bitte den Mund auf und sagen Sie: Aaah.","Please open your mouth and say: Aaah."],
    ["C","Ihr Hals ist sehr rot. Das ist eine Erkältung, aber nichts Schlimmes.","Your throat is very red. It's a cold, but nothing serious."],
    ["C","Ich gebe Ihnen ein Rezept für Tabletten. Nehmen Sie dreimal täglich eine Tablette.","I'll give you a prescription for tablets. Take one tablet three times a day."],
    ["B","Muss ich zu Hause bleiben?","Do I have to stay at home?"],
    ["C","Ja, bleiben Sie drei Tage im Bett und trinken Sie viel Tee.","Yes, stay in bed for three days and drink lots of tea."],
    ["B","Brauche ich eine Krankmeldung für die Arbeit?","Do I need a sick note for work?"],
    ["C","Ja, die bekommen Sie vorne an der Anmeldung. Gute Besserung!","Yes, you'll get it at the front desk. Get well soon!"]
  ],
  points:[
    {title:"Saying what hurts",
     say:["There are two easy ways to say what hurts. First: Mir tut … weh. Mir tut der Kopf weh, my head hurts. If more than one thing hurts, say tun: Mir tun die Füße weh.",
          "Second: use a word with Schmerzen, pains. Kopfschmerzen, headache. Bauchschmerzen, stomach ache. Halsschmerzen, sore throat. Ich habe Kopfschmerzen."],
     ex:[["Mir tut der Rücken weh.","My back hurts."],["Mir tun die Augen weh.","My eyes hurt."],["Ich habe Bauchschmerzen.","I have a stomach ache."],["Ich habe Halsschmerzen.","I have a sore throat."]]},
    {title:"Seit: since and for",
     say:["Seit means both since and for. And notice: German uses the present tense with seit, not the past.",
          "Seit drei Tagen habe ich Husten means I have had a cough for three days. Literally: since three days I have a cough."],
     ex:[["Seit gestern habe ich Fieber.","I've had a fever since yesterday."],["Ich bin seit Montag krank.","I've been ill since Monday."],["Seit einer Woche huste ich.","I've been coughing for a week."]]},
    {title:"The doctor's instructions",
     say:["The doctor gives instructions with the polite imperative: the verb first, then Sie. Nehmen Sie eine Tablette. Bleiben Sie im Bett. Trinken Sie viel Tee.",
          "When you hear a verb at the start followed by Sie, it's usually an instruction."],
     ex:[["Nehmen Sie dreimal täglich eine Tablette.","Take one tablet three times a day."],["Bleiben Sie zu Hause.","Stay at home."],["Kommen Sie nächste Woche wieder.","Come back next week."]]}
  ],
  repeat:[
    ["Ich brauche einen Termin.","I need an appointment."],
    ["Ich bin krank.","I'm ill."],
    ["Mir tut der Kopf weh.","My head hurts."],
    ["Ich habe Fieber.","I have a fever."],
    ["Seit drei Tagen habe ich Husten.","I've had a cough for three days."],
    ["Muss ich zu Hause bleiben?","Do I have to stay at home?"],
    ["Brauche ich eine Krankmeldung?","Do I need a sick note?"],
    ["Wo ist die nächste Apotheke?","Where is the nearest pharmacy?"],
    ["Gute Besserung!","Get well soon!"]
  ],
  outro:[
    "Very good! Now you can call the Praxis, ask for a Termin, say Mir tut der Hals weh or Ich habe Fieber, and understand instructions like Nehmen Sie eine Tablette.",
    "I hope you won't need it soon! Take the quiz now if you like. Gute Besserung, and see you next time!"
  ],
  quiz:[
    {q:"What are Julia's symptoms?",o:["Stomach ache and fever","Sore throat, headache and fever","Back pain"],a:1,why:"Mir tut der Hals weh, und ich habe Kopfschmerzen … seit gestern habe ich auch Fieber."},
    {q:"How often should she take the tablets?",o:["Once a day","Twice a day","Three times a day"],a:2,why:"Nehmen Sie dreimal täglich eine Tablette."},
    {q:"Complete: Mir ___ die Füße weh.",o:["tut","tun","habe"],a:1,why:"Füße is plural, so tun."},
    {q:"'Seit drei Tagen habe ich Husten' means…",o:["I had a cough three days ago","I've had a cough for three days","I'll have a cough in three days"],a:1,why:"Seit + present tense = something that started in the past and is still true."},
    {q:"Where does Julia get her sick note?",o:["At the pharmacy","At the front desk","From her boss"],a:1,why:"Die bekommen Sie vorne an der Anmeldung."},
    {say:"Say in German: My head hurts.",de:"Mir tut der Kopf weh.",accept:["Ich habe Kopfschmerzen."]}
  ]
},

/* =============================== B1 =============================== */
{
  id:"b1-wohnung", level:"B1", title:"Wohnungssuche in der Stadt", en:"Finding a flat", topic:"Housing",
  intro:[
    "Hello and welcome to your B1 class. I'm Frau Weber.",
    "Finding a flat in a German city is famously hard, and the vocabulary is very specific: Kaltmiete, Nebenkosten, Kaution. Today we go to a flat viewing, a Wohnungsbesichtigung, together.",
    "We'll also practise subordinate clauses with weil, dass and ob, which you need to give reasons and ask polite questions. Let's start."
  ],
  vocab:[
    ["die Wohnungsbesichtigung","flat viewing","Die Wohnungsbesichtigung ist am Dienstag um achtzehn Uhr."],
    ["der Vermieter","landlord","Der Vermieter wohnt im selben Haus."],
    ["die Kaltmiete","rent without heating and utilities","Die Kaltmiete beträgt achthundert Euro."],
    ["die Nebenkosten","utilities, service charges","Die Nebenkosten sind ziemlich hoch."],
    ["die Warmmiete","total rent including heating and utilities","Die Warmmiete liegt bei neunhundertfünfzig Euro."],
    ["die Kaution","deposit","Die Kaution beträgt drei Monatsmieten."],
    ["möbliert","furnished","Die Wohnung ist teilweise möbliert."],
    ["die Einbauküche","fitted kitchen","Gibt es eine Einbauküche?"],
    ["der Altbau","old building, typically before 1945","Ich liebe die hohen Decken im Altbau."],
    ["hell","bright, light","Das Wohnzimmer ist sehr hell."],
    ["ruhig","quiet","Das Schlafzimmer liegt ruhig zum Hof."],
    ["einziehen","to move in","Wann kann ich einziehen?"],
    ["die Unterlagen","documents","Bitte schicken Sie mir Ihre Unterlagen per E-Mail."],
    ["der Mietvertrag","rental contract, lease","Wir unterschreiben den Mietvertrag nächste Woche."]
  ],
  scene:"Listen. Clara is viewing a two-room flat in Leipzig. The landlord, Herr Wagner, shows her around.",
  speakers:{A:"Herr Wagner",B:"Clara"},
  dialogue:[
    ["A","Guten Abend, Sie sind sicher Frau Hoffmann. Kommen Sie herein!","Good evening, you must be Ms Hoffmann. Come in!"],
    ["B","Guten Abend. Danke, dass ich die Wohnung heute schon sehen kann.","Good evening. Thank you for letting me see the flat already today."],
    ["A","Gern. Also, hier ist der Flur, links ist das Bad und geradeaus das Wohnzimmer.","Sure. So, here's the hallway, the bathroom on the left and the living room straight ahead."],
    ["B","Oh, das Wohnzimmer ist aber hell! Und die Decken sind so hoch.","Oh, the living room is really bright! And the ceilings are so high."],
    ["A","Ja, das ist ein Altbau von neunzehnhundertzehn. Die Fenster sind aber neu.","Yes, it's an old building from 1910. But the windows are new."],
    ["B","Und das Schlafzimmer? Ist es ruhig?","And the bedroom? Is it quiet?"],
    ["A","Sehr ruhig, weil es zum Hof liegt. Von der Straße hört man nichts.","Very quiet, because it faces the courtyard. You can't hear anything from the street."],
    ["B","Gibt es eine Einbauküche?","Is there a fitted kitchen?"],
    ["A","Ja, die Küche ist komplett, mit Spülmaschine. Die bleibt in der Wohnung.","Yes, the kitchen is complete, with a dishwasher. It stays in the flat."],
    ["B","Super. Darf ich fragen, wie hoch die Nebenkosten sind?","Great. May I ask how high the utilities are?"],
    ["A","Die Kaltmiete ist siebenhundertvierzig Euro, und die Nebenkosten sind ungefähr hundertsechzig Euro.","The basic rent is 740 euros, and the utilities are about 160 euros."],
    ["B","Also ungefähr neunhundert warm. Und wie hoch ist die Kaution?","So about nine hundred including everything. And how high is the deposit?"],
    ["A","Drei Kaltmieten, wie üblich.","Three months' basic rent, as usual."],
    ["B","Ich wollte noch fragen, ob Haustiere erlaubt sind. Ich habe eine Katze.","I also wanted to ask whether pets are allowed. I have a cat."],
    ["A","Eine Katze ist kein Problem. Hunde wären schwieriger.","A cat is no problem. Dogs would be more difficult."],
    ["B","Wunderbar. Ab wann ist die Wohnung frei?","Wonderful. From when is the flat available?"],
    ["A","Ab dem ersten März. Es gibt allerdings noch zwölf andere Interessenten.","From the first of March. There are twelve other interested people, though."],
    ["B","Ich hoffe, dass ich trotzdem eine Chance habe. Ich arbeite fest als Grafikerin und rauche nicht.","I hope I still have a chance. I have a permanent job as a graphic designer and I don't smoke."],
    ["A","Das klingt gut. Schicken Sie mir bitte Ihre Unterlagen: Gehaltsnachweise und eine Schufa-Auskunft.","That sounds good. Please send me your documents: payslips and a credit report."],
    ["B","Mache ich, noch heute Abend. Vielen Dank, Herr Wagner!","I'll do that, this evening. Thank you very much, Mr Wagner!"]
  ],
  points:[
    {title:"Weil and dass: verb to the end",
     say:["Weil means because, dass means that. Both start a subordinate clause, and in a subordinate clause the conjugated verb goes to the very end.",
          "Das Schlafzimmer ist ruhig, weil es zum Hof liegt. Liegt is at the end. Ich hoffe, dass ich eine Chance habe. Habe is at the end."],
     ex:[["Ich suche eine neue Wohnung, weil meine Wohnung zu klein ist.","I'm looking for a new flat because mine is too small."],["Ich glaube, dass die Miete zu hoch ist.","I think that the rent is too high."],["Er sagt, dass die Küche bleibt.","He says that the kitchen stays."]]},
    {title:"Polite indirect questions with ob and question words",
     say:["Direct questions can sound blunt. Germans often make them softer with an indirect question: Darf ich fragen, … or Können Sie mir sagen, …",
          "For a yes or no question, use ob, meaning whether. For other questions, use the question word. And again, the verb goes to the end. Sind Haustiere erlaubt? becomes: Ich wollte fragen, ob Haustiere erlaubt sind."],
     ex:[["Darf ich fragen, wie hoch die Nebenkosten sind?","May I ask how high the utilities are?"],["Können Sie mir sagen, ob die Wohnung möbliert ist?","Can you tell me whether the flat is furnished?"],["Wissen Sie, wann ich einziehen kann?","Do you know when I can move in?"]]},
    {title:"Kalt and warm rent",
     say:["One cultural point. In Germany, rent is often given as Kaltmiete, cold rent: just the flat. Then come the Nebenkosten for water, heating, rubbish and so on. Together that's the Warmmiete.",
          "Always ask for the Warmmiete, because that's what you really pay every month."],
     ex:[["Wie hoch ist die Warmmiete?","How high is the total rent?"],["Sind die Nebenkosten in der Miete enthalten?","Are the utilities included in the rent?"]]}
  ],
  repeat:[
    ["Ich interessiere mich für die Wohnung.","I'm interested in the flat."],
    ["Wann kann ich die Wohnung besichtigen?","When can I view the flat?"],
    ["Wie hoch sind die Nebenkosten?","How high are the utilities?"],
    ["Darf ich fragen, wie hoch die Kaution ist?","May I ask how high the deposit is?"],
    ["Ich wollte fragen, ob Haustiere erlaubt sind.","I wanted to ask whether pets are allowed."],
    ["Ab wann ist die Wohnung frei?","From when is the flat available?"],
    ["Ich hoffe, dass ich eine Chance habe.","I hope that I have a chance."],
    ["Ich schicke Ihnen meine Unterlagen.","I'll send you my documents."],
    ["Die Wohnung gefällt mir sehr gut.","I like the flat very much."]
  ],
  outro:[
    "Toll! You now know the key words for renting a flat, and you can give reasons with weil, state opinions with dass and ask polite questions with ob. Remember: in all of them, the verb goes to the end.",
    "Imagine you're at a viewing: ask three polite questions out loud. Then try the quiz. Viel Glück bei der Wohnungssuche!"
  ],
  quiz:[
    {q:"What is the Kaltmiete for this flat?",o:["€740","€900","€160"],a:0,why:"Die Kaltmiete ist siebenhundertvierzig Euro."},
    {q:"Why is the bedroom quiet?",o:["It has new windows","It faces the courtyard","It's on the top floor"],a:1,why:"Weil es zum Hof liegt."},
    {q:"Which sentence is correct?",o:["Ich frage, ob ist die Wohnung frei.","Ich frage, ob die Wohnung frei ist.","Ich frage, die Wohnung ob frei ist."],a:1,why:"Ob starts a subordinate clause: the verb ist goes to the end."},
    {q:"Is Clara's cat allowed?",o:["Yes","No","Only if she pays more"],a:0,why:"Eine Katze ist kein Problem."},
    {q:"What does 'die Kaution' mean?",o:["The deposit","The rental contract","The utilities"],a:0,why:"Die Kaution is the deposit, here three months' basic rent."},
    {say:"Say in German: May I ask how high the utilities are?",de:"Darf ich fragen, wie hoch die Nebenkosten sind?"}
  ]
},

{
  id:"b1-bewerbung", level:"B1", title:"Das Vorstellungsgespräch", en:"The job interview", topic:"Work",
  intro:[
    "Welcome back! I'm Frau Weber. Today we prepare for a big moment: a job interview in German, ein Vorstellungsgespräch.",
    "You'll hear a real-sounding interview for a job at a travel company, learn the typical questions, and practise talking about your experience and strengths.",
    "We'll also look at two very useful structures: talking about the past with the Präteritum of modal verbs, and the polite Konjunktiv two: ich würde, ich könnte, ich hätte."
  ],
  vocab:[
    ["das Vorstellungsgespräch","job interview","Morgen habe ich ein Vorstellungsgespräch."],
    ["die Stelle","position, job","Ich habe mich auf die Stelle als Projektleiterin beworben."],
    ["sich bewerben um","to apply for","Er bewirbt sich um eine Stelle in München."],
    ["die Erfahrung","experience","Ich habe fünf Jahre Erfahrung im Vertrieb."],
    ["die Stärke","strength","Meine größte Stärke ist meine Geduld."],
    ["die Schwäche","weakness","Eine Schwäche von mir ist, dass ich zu perfektionistisch bin."],
    ["zuständig für","responsible for","Ich war für zwölf Kunden zuständig."],
    ["im Team arbeiten","to work in a team","Ich arbeite gern im Team."],
    ["selbstständig","independently","In meinem letzten Job habe ich sehr selbstständig gearbeitet."],
    ["das Gehalt","salary","Welche Gehaltsvorstellung haben Sie?"],
    ["die Weiterbildung","further training","Die Firma bietet viele Weiterbildungen an."],
    ["sich weiterentwickeln","to develop oneself further","Ich möchte mich beruflich weiterentwickeln."],
    ["die Kündigungsfrist","notice period","Meine Kündigungsfrist beträgt drei Monate."],
    ["sich melden","to get in touch","Wir melden uns bis Ende der Woche bei Ihnen."]
  ],
  scene:"Listen. Daniela Costa has an interview at Sonnenreisen, a travel company in Cologne. Herr Krüger from the HR department welcomes her.",
  speakers:{A:"Herr Krüger",B:"Daniela"},
  dialogue:[
    ["A","Guten Tag, Frau Costa. Schön, dass Sie da sind. Haben Sie gut zu uns gefunden?","Hello, Ms Costa. Nice that you're here. Did you find us easily?"],
    ["B","Ja, danke, ohne Probleme. Ich bin mit der Straßenbahn gekommen.","Yes, thanks, no problem. I came by tram."],
    ["A","Sehr gut. Erzählen Sie doch zuerst ein bisschen über sich.","Very good. First, tell us a little about yourself."],
    ["B","Gern. Ich komme aus Portugal und lebe seit vier Jahren in Deutschland. Ich habe Tourismus studiert.","Sure. I'm from Portugal and have lived in Germany for four years. I studied tourism."],
    ["B","Zurzeit arbeite ich in einem Hotel in Bonn. Dort bin ich für die Gruppenreisen zuständig.","At the moment I work in a hotel in Bonn. There I'm responsible for group travel."],
    ["A","Warum möchten Sie die Stelle wechseln?","Why do you want to change jobs?"],
    ["B","Ich arbeite gern im Hotel, aber ich möchte mich weiterentwickeln. Ich würde gern selbst Reisen planen.","I like working at the hotel, but I want to develop further. I'd like to plan trips myself."],
    ["A","Was sind Ihre Stärken?","What are your strengths?"],
    ["B","Ich bin sehr organisiert und bleibe auch in stressigen Situationen ruhig. Außerdem spreche ich vier Sprachen.","I'm very organised and stay calm in stressful situations. I also speak four languages."],
    ["A","Und Ihre Schwächen?","And your weaknesses?"],
    ["B","Manchmal will ich zu viel allein machen. Inzwischen frage ich aber früher im Team nach Hilfe.","Sometimes I want to do too much alone. But now I ask the team for help earlier."],
    ["A","Können Sie ein Beispiel für eine schwierige Situation nennen?","Can you give an example of a difficult situation?"],
    ["B","Letzten Sommer musste eine Gruppe von vierzig Personen plötzlich das Hotel wechseln, weil es einen Wasserschaden gab.","Last summer a group of forty people suddenly had to change hotels because there was water damage."],
    ["B","Ich konnte innerhalb von drei Stunden neue Zimmer finden. Die Gäste waren am Ende sehr zufrieden.","I managed to find new rooms within three hours. In the end the guests were very satisfied."],
    ["A","Beeindruckend. Welche Gehaltsvorstellung haben Sie?","Impressive. What are your salary expectations?"],
    ["B","Ich hätte gern ein Jahresgehalt von etwa zweiundvierzigtausend Euro.","I'd like an annual salary of about 42,000 euros."],
    ["A","Gut. Und wann könnten Sie bei uns anfangen?","Good. And when could you start with us?"],
    ["B","Meine Kündigungsfrist beträgt zwei Monate, also könnte ich am ersten Juni anfangen.","My notice period is two months, so I could start on the first of June."],
    ["A","Haben Sie noch Fragen an uns?","Do you have any questions for us?"],
    ["B","Ja. Ich würde gern wissen, ob es Möglichkeiten zur Weiterbildung gibt.","Yes. I'd like to know if there are opportunities for further training."],
    ["A","Auf jeden Fall. Wir melden uns bis Freitag bei Ihnen. Vielen Dank für das Gespräch!","Definitely. We'll get back to you by Friday. Thank you for the conversation!"]
  ],
  points:[
    {title:"Modal verbs in the past: musste, konnte, wollte",
     say:["When Germans speak about the past, they use the Perfekt for most verbs. But for modal verbs and for sein and haben, they usually use the simple past, the Präteritum.",
          "Ich musste, I had to. Ich konnte, I could, I managed to. Ich wollte, I wanted to. Notice: no umlaut in the past. Können becomes konnte, müssen becomes musste."],
     ex:[["Die Gruppe musste das Hotel wechseln.","The group had to change hotels."],["Ich konnte schnell neue Zimmer finden.","I managed to find new rooms quickly."],["Ich wollte schon immer im Tourismus arbeiten.","I always wanted to work in tourism."]]},
    {title:"Polite wishes: würde, hätte, könnte",
     say:["In an interview you want to sound polite but confident. The Konjunktiv two helps. Ich würde gern plus infinitive means I would like to.",
          "Ich hätte gern means I would like to have. And könnten Sie or ich könnte means could. Compare: Ich will mehr Geld. That sounds rude. Ich hätte gern ein Gehalt von … sounds professional."],
     ex:[["Ich würde gern mehr Verantwortung übernehmen.","I'd like to take on more responsibility."],["Ich hätte gern mehr Informationen über das Team.","I'd like more information about the team."],["Ich könnte im Juni anfangen.","I could start in June."]]},
    {title:"Talking about responsibilities",
     say:["To describe your job, use zuständig für, responsible for, or verantwortlich für. Ich bin für die Gruppenreisen zuständig.",
          "Also useful: Zu meinen Aufgaben gehört … Among my tasks is … And: Ich habe Erfahrung mit, I have experience with."],
     ex:[["Ich bin für zwölf Kunden zuständig.","I'm responsible for twelve clients."],["Zu meinen Aufgaben gehört die Planung von Events.","My tasks include planning events."],["Ich habe viel Erfahrung mit Kundenberatung.","I have a lot of experience with customer advice."]]}
  ],
  repeat:[
    ["Ich habe mich auf die Stelle beworben.","I applied for the position."],
    ["Zurzeit bin ich für den Vertrieb zuständig.","At the moment I'm responsible for sales."],
    ["Meine größte Stärke ist meine Organisation.","My greatest strength is my organisation."],
    ["Ich arbeite gern im Team.","I like working in a team."],
    ["Ich möchte mich beruflich weiterentwickeln.","I want to develop professionally."],
    ["Ich würde gern mehr Verantwortung übernehmen.","I'd like to take on more responsibility."],
    ["Ich könnte am ersten Juni anfangen.","I could start on the first of June."],
    ["Ich hätte gern ein Gehalt von fünfzigtausend Euro.","I'd like a salary of fifty thousand euros."],
    ["Gibt es Möglichkeiten zur Weiterbildung?","Are there opportunities for further training?"]
  ],
  outro:[
    "Ausgezeichnet! You've heard a full job interview and practised the key phrases: zuständig für, meine Stärke ist, ich würde gern, ich könnte, and the past forms musste, konnte and wollte.",
    "Now answer the classic question out loud: Erzählen Sie ein bisschen über sich. Speak for one minute. Then take the quiz. Viel Erfolg!"
  ],
  quiz:[
    {q:"What is Daniela responsible for at her current job?",o:["Group travel","The hotel restaurant","Marketing"],a:0,why:"Dort bin ich für die Gruppenreisen zuständig."},
    {q:"What happened last summer?",o:["She lost a group of tourists","A group had to change hotels because of water damage","The hotel closed"],a:1,why:"Eine Gruppe musste das Hotel wechseln, weil es einen Wasserschaden gab."},
    {q:"Complete: Gestern ___ ich lange arbeiten. (müssen)",o:["müsste","musste","muss"],a:1,why:"Past of müssen: musste, without umlaut. Müsste is Konjunktiv II."},
    {q:"Which sentence is the most polite?",o:["Ich will mehr Geld.","Ich hätte gern ein höheres Gehalt.","Geben Sie mir mehr Geld."],a:1,why:"Ich hätte gern is the polite Konjunktiv II."},
    {q:"When could Daniela start?",o:["Immediately","On the first of June","In two years"],a:1,why:"Meine Kündigungsfrist beträgt zwei Monate, also könnte ich am ersten Juni anfangen."},
    {say:"Say in German: I would like to develop professionally.",de:"Ich möchte mich beruflich weiterentwickeln.",accept:["Ich würde mich gern beruflich weiterentwickeln."]}
  ]
},

/* =============================== B2 =============================== */
{
  id:"b2-nachhaltig", level:"B2", title:"Nachhaltig leben – aber wie?", en:"Living sustainably", topic:"Society",
  intro:[
    "Herzlich willkommen zu Ihrer B2-Stunde. Ich bin Frau Weber, und ab heute spreche ich in unseren Stunden hauptsächlich Deutsch. Keine Sorge: Ich spreche deutlich, und Sie können die Geschwindigkeit jederzeit anpassen.",
    "Unser Thema heute ist Nachhaltigkeit im Alltag. Sie hören eine Radiosendung, in der eine Hörerin und ein Experte über Plastik, Ernährung und Mobilität diskutieren.",
    "Dabei üben wir das Passiv, das in Nachrichten und Diskussionen ständig vorkommt, und Ausdrücke, mit denen man Meinungen abwägt."
  ],
  vocab:[
    ["die Nachhaltigkeit","wenn man so lebt, dass die Umwelt auch für zukünftige Generationen geschützt wird","Nachhaltigkeit ist für viele junge Menschen ein wichtiges Thema."],
    ["der Verpackungsmüll","Abfall aus Verpackungen, zum Beispiel Plastikfolien und Kartons","In Deutschland entsteht sehr viel Verpackungsmüll."],
    ["der Unverpackt-Laden","ein Geschäft, in dem man Lebensmittel ohne Verpackung kauft","Im Unverpackt-Laden bringe ich meine eigenen Gläser mit."],
    ["regional und saisonal","aus der Nähe und passend zur Jahreszeit","Ich kaufe möglichst regional und saisonal ein."],
    ["der CO₂-Fußabdruck","wie viel Treibhausgas eine Person oder ein Produkt verursacht","Mit dem Fahrrad verkleinert man seinen CO₂-Fußabdruck."],
    ["verzichten auf","etwas freiwillig nicht nutzen oder nicht haben","Ich verzichte seit einem Jahr auf Flüge."],
    ["die Mehrwegflasche","eine Flasche, die man zurückgibt und die wieder benutzt wird","Mehrwegflaschen werden bis zu fünfzigmal neu befüllt."],
    ["der Pfand","Geld, das man zurückbekommt, wenn man die Flasche zurückbringt","Auf diese Flasche gibt es fünfundzwanzig Cent Pfand."],
    ["umsteigen auf","von einer Sache zu einer anderen wechseln","Viele Pendler sind auf das Deutschlandticket umgestiegen."],
    ["der Verbraucher","eine Person, die Produkte kauft und benutzt","Die Verbraucher wollen mehr Transparenz."],
    ["einerseits … andererseits","man zeigt zwei Seiten eines Themas","Einerseits ist Bio teurer, andererseits ist es gesünder."],
    ["sich lohnen","einen Vorteil bringen, die Mühe wert sein","Ein Lastenrad lohnt sich vor allem in der Stadt."],
    ["auf Dauer","langfristig","Auf Dauer spart man mit Reparieren viel Geld."],
    ["der Tropfen auf den heißen Stein","eine Maßnahme, die viel zu klein ist, um etwas zu ändern","Eine Papiertüte ist nur ein Tropfen auf den heißen Stein."]
  ],
  scene:"Hören Sie jetzt einen Ausschnitt aus der Radiosendung „Alltag im Wandel“. Die Moderatorin spricht mit der Hörerin Petra Lange und mit dem Umweltforscher Dr. Yusuf Demir.",
  speakers:{A:"Moderatorin",B:"Petra Lange",C:"Dr. Demir"},
  dialogue:[
    ["A","Herzlich willkommen zu „Alltag im Wandel“. Heute geht es um die Frage: Wie nachhaltig kann man im Alltag eigentlich leben? Frau Lange, Sie versuchen seit zwei Jahren, plastikfrei zu leben. Wie klappt das?"],
    ["B","Ehrlich gesagt besser, als ich gedacht hatte. Am Anfang war es mühsam, weil ich alle Gewohnheiten ändern musste. Inzwischen kaufe ich fast alles im Unverpackt-Laden oder auf dem Wochenmarkt."],
    ["A","Und was sagt Ihre Familie dazu?"],
    ["B","Meine Kinder fanden es zuerst seltsam. Aber jetzt erklären sie mir, welche Verpackungen recycelt werden können und welche nicht. Das ist schon lustig."],
    ["A","Dr. Demir, bringt so ein Engagement wirklich etwas, oder ist das nur ein Tropfen auf den heißen Stein?"],
    ["C","Beides stimmt ein bisschen. Einerseits wird in Deutschland pro Kopf mehr als zweihundert Kilo Verpackungsmüll im Jahr produziert. Jede Person, die darauf verzichtet, macht also einen messbaren Unterschied."],
    ["C","Andererseits muss man ehrlich sagen: Der größte Teil unseres CO₂-Fußabdrucks entsteht nicht durch Verpackungen, sondern durch Heizen, Mobilität und Ernährung."],
    ["A","Das heißt, man sollte eher beim Auto anfangen als bei der Plastiktüte?"],
    ["C","Wenn man die größte Wirkung erzielen will, ja. Wer zum Beispiel aufs Fahrrad oder auf Bus und Bahn umsteigt, spart viel mehr CO₂ ein. Seit das Deutschlandticket eingeführt wurde, haben das Millionen Menschen ausprobiert."],
    ["B","Aber auf dem Land ist das nicht so einfach! Bei uns fährt der Bus nur alle zwei Stunden."],
    ["C","Da haben Sie völlig recht. Deshalb muss die Infrastruktur auf dem Land dringend ausgebaut werden. Das kann nicht allein von den Verbrauchern gelöst werden."],
    ["A","Und beim Essen? Muss man jetzt Vegetarier werden?"],
    ["C","Niemand muss. Aber es lohnt sich, weniger Fleisch zu essen und regional und saisonal einzukaufen. Erdbeeren im Dezember werden oft eingeflogen, das ist besonders klimaschädlich."],
    ["B","Das mache ich inzwischen auch. Und ehrlich gesagt spare ich dadurch auf Dauer sogar Geld."],
    ["A","Zum Schluss: Was wäre Ihr wichtigster Tipp für unsere Hörerinnen und Hörer?"],
    ["B","Nicht alles auf einmal ändern. Fangen Sie mit einer Sache an, zum Beispiel mit Mehrwegflaschen, und machen Sie dann weiter."],
    ["C","Und nicht nur privat handeln, sondern auch politisch: Fragen Sie nach, wählen Sie, engagieren Sie sich in Ihrer Gemeinde. Strukturen verändern mehr als einzelne Einkäufe."],
    ["A","Vielen Dank Ihnen beiden für das spannende Gespräch!"]
  ],
  points:[
    {title:"Das Passiv: Was gemacht wird",
     say:["Schauen wir uns zuerst das Passiv an. Im Passiv ist nicht wichtig, wer etwas tut, sondern was passiert. Man bildet es mit werden und dem Partizip zwei.",
          "Im Text haben Sie gehört: Mehr als zweihundert Kilo Verpackungsmüll wird pro Kopf produziert. Erdbeeren werden eingeflogen. Und in der Vergangenheit: Das Deutschlandticket wurde eingeführt.",
          "Mit einem Modalverb steht werden am Ende, im Infinitiv: Die Infrastruktur muss ausgebaut werden."],
     ex:[["Mehrwegflaschen werden bis zu fünfzigmal neu befüllt.","Reusable bottles are refilled up to fifty times."],["Das Deutschlandticket wurde im Jahr 2023 eingeführt.","The Deutschlandticket was introduced in 2023."],["Das Problem kann nicht allein von den Verbrauchern gelöst werden.","The problem can't be solved by consumers alone."],["Plastik sollte vermieden werden.","Plastic should be avoided."]]},
    {title:"Meinungen abwägen",
     say:["In einer Diskussion auf B2-Niveau sagt man nicht nur, was man denkt, sondern wägt ab. Dr. Demir benutzt die klassische Struktur: einerseits, andererseits.",
          "Achten Sie darauf: Nach einerseits und andererseits folgt direkt das Verb, weil diese Wörter auf Position eins stehen. Einerseits wird viel Müll produziert. Andererseits muss man ehrlich sagen …",
          "Weitere nützliche Ausdrücke sind: Da haben Sie völlig recht. Das stimmt zwar, aber … Und: Ehrlich gesagt …"],
     ex:[["Einerseits ist Bio teurer, andererseits ist es besser für die Umwelt.","On the one hand organic is more expensive, on the other it's better for the environment."],["Das stimmt zwar, aber auf dem Land ist es schwieriger.","That's true, but in the countryside it's harder."],["Ehrlich gesagt hätte ich das nicht gedacht.","Honestly, I wouldn't have thought that."]]},
    {title:"Wer …, der … und Verben mit Präposition",
     say:["Ein typischer Satz aus dem Gespräch war: Wer aufs Fahrrad umsteigt, spart viel CO₂ ein. Wer bedeutet hier: jede Person, die. Das klingt sehr natürlich und ein bisschen allgemein, wie eine Regel.",
          "Außerdem gab es wichtige Verben mit fester Präposition: verzichten auf, umsteigen auf, sich engagieren in. Lernen Sie diese Verben immer zusammen mit ihrer Präposition."],
     ex:[["Wer regional einkauft, unterstützt die Landwirtschaft vor Ort.","Whoever buys locally supports local farming."],["Ich verzichte auf Plastiktüten.","I do without plastic bags."],["Sie ist auf das Fahrrad umgestiegen.","She switched to the bike."]]}
  ],
  repeat:[
    ["Am Anfang war es mühsam.","At the start it was hard work."],
    ["Einerseits ist das teurer, andererseits ist es nachhaltiger.","On the one hand it's more expensive, on the other more sustainable."],
    ["Das ist nur ein Tropfen auf den heißen Stein.","That's just a drop in the ocean."],
    ["Ich verzichte seit einem Jahr auf Flüge.","I haven't flown for a year."],
    ["Die Infrastruktur muss ausgebaut werden.","The infrastructure has to be expanded."],
    ["Da haben Sie völlig recht.","You're completely right about that."],
    ["Es lohnt sich, weniger Fleisch zu essen.","It's worth eating less meat."],
    ["Wer aufs Fahrrad umsteigt, spart viel CO₂ ein.","Whoever switches to the bike saves a lot of CO2."],
    ["Fangen Sie mit einer Sache an.","Start with one thing."]
  ],
  outro:[
    "Sehr gut gemacht! Sie haben heute über Nachhaltigkeit gehört und das Passiv geübt: wird produziert, wurde eingeführt, muss ausgebaut werden. Dazu Ausdrücke wie einerseits, andererseits und der Tropfen auf den heißen Stein.",
    "Eine kleine Aufgabe: Sagen Sie laut, was Sie selbst für die Umwelt tun und was Sie schwierig finden. Benutzen Sie einerseits und andererseits. Danach können Sie das Quiz machen. Bis zum nächsten Mal!"
  ],
  quiz:[
    {q:"Wo kauft Frau Lange heute fast alles ein?",o:["Im Supermarkt","Im Unverpackt-Laden und auf dem Wochenmarkt","Online"],a:1,why:"Inzwischen kaufe ich fast alles im Unverpackt-Laden oder auf dem Wochenmarkt."},
    {q:"Wodurch entsteht laut Dr. Demir der größte Teil unseres CO₂-Fußabdrucks?",o:["Durch Verpackungen","Durch Heizen, Mobilität und Ernährung","Durch Kleidung"],a:1,why:"Der größte Teil … entsteht nicht durch Verpackungen, sondern durch Heizen, Mobilität und Ernährung."},
    {q:"Welcher Satz steht im Passiv?",o:["Die Firma produziert Flaschen.","Flaschen werden produziert.","Die Flaschen sind schön."],a:1,why:"werden + Partizip II = Passiv."},
    {q:"Ergänzen Sie: Die Infrastruktur muss ausgebaut ___.",o:["werden","wird","worden"],a:0,why:"Passiv mit Modalverb: Partizip II + werden im Infinitiv am Ende."},
    {q:"Was bedeutet „ein Tropfen auf den heißen Stein“?",o:["Eine sehr wirksame Lösung","Eine viel zu kleine Maßnahme","Ein Problem mit dem Wetter"],a:1,why:"Eine Maßnahme, die viel zu klein ist, um etwas zu ändern."},
    {say:"Sagen Sie auf Deutsch: On the one hand it's more expensive, on the other hand it's more sustainable.",de:"Einerseits ist es teurer, andererseits ist es nachhaltiger.",accept:["Einerseits ist das teurer, andererseits ist das nachhaltiger.","Einerseits ist es teurer, andererseits nachhaltiger."]}
  ]
},

{
  id:"b2-homeoffice", level:"B2", title:"Homeoffice: Fluch oder Segen?", en:"Remote work: blessing or curse?", topic:"Work",
  intro:[
    "Willkommen zurück! Hier ist wieder Frau Weber. Heute sprechen wir über ein Thema, das seit einigen Jahren viele Menschen beschäftigt: das Homeoffice.",
    "Sie hören ein Gespräch zwischen zwei Kolleginnen und ihrem Teamleiter, die über neue Regeln für die Arbeit von zu Hause diskutieren.",
    "Grammatisch konzentrieren wir uns auf Konnektoren wie obwohl, trotzdem und während, und auf den Konjunktiv zwei in der Vergangenheit: Das hätte ich nicht gedacht."
  ],
  vocab:[
    ["das Homeoffice","die Arbeit von zu Hause aus","Ich bin zwei Tage pro Woche im Homeoffice."],
    ["die Präsenzpflicht","die Regel, dass man an bestimmten Tagen im Büro sein muss","Ab Januar gibt es eine Präsenzpflicht am Dienstag."],
    ["pendeln","regelmäßig zwischen Wohnort und Arbeitsort hin- und herfahren","Sie pendelt jeden Tag eine Stunde nach Frankfurt."],
    ["die Vereinbarkeit von Familie und Beruf","wenn man Familie und Arbeit gut zusammen organisieren kann","Homeoffice verbessert die Vereinbarkeit von Familie und Beruf."],
    ["sich ablenken lassen","sich nicht konzentrieren, weil etwas anderes die Aufmerksamkeit bekommt","Zu Hause lasse ich mich leicht ablenken."],
    ["der Austausch","das Gespräch und die Kommunikation zwischen Menschen","Der spontane Austausch in der Kaffeeküche fehlt mir."],
    ["erreichbar sein","man kann jemanden kontaktieren","Ich bin bis siebzehn Uhr erreichbar."],
    ["abschalten","nach der Arbeit nicht mehr an die Arbeit denken","Wenn Büro und Wohnung gleich sind, kann man schwer abschalten."],
    ["die Flexibilität","die Möglichkeit, Dinge an die Situation anzupassen","Die Flexibilität ist für mich der größte Vorteil."],
    ["der Kompromiss","eine Lösung, bei der beide Seiten etwas nachgeben","Am Ende haben wir einen guten Kompromiss gefunden."],
    ["die Produktivität","wie viel man in einer bestimmten Zeit schafft","Studien zeigen, dass die Produktivität im Homeoffice nicht sinkt."],
    ["vereinsamen","immer einsamer werden, weil man wenig Kontakt hat","Manche Kollegen vereinsamen im Homeoffice."],
    ["unter einen Hut bringen","verschiedene Dinge miteinander vereinbaren","Wie bringst du Kinder und Job unter einen Hut?"],
    ["auf Augenhöhe","gleichberechtigt, mit Respekt","Wir wollen die Regeln auf Augenhöhe besprechen."]
  ],
  scene:"Hören Sie jetzt eine Teambesprechung in einer Softwarefirma in Stuttgart. Teamleiter Markus Brandt bespricht mit Aylin und Ines die neuen Homeoffice-Regeln.",
  speakers:{A:"Markus",B:"Aylin",C:"Ines"},
  dialogue:[
    ["A","So, danke, dass ihr alle da seid. Wie ihr wisst, möchte die Geschäftsführung ab Januar eine neue Regel: drei Tage im Büro, zwei Tage Homeoffice. Ich wollte vorher eure Meinung hören."],
    ["B","Ehrlich gesagt finde ich das schwierig. Ich pendle jeden Tag über eine Stunde, und im Homeoffice spare ich diese Zeit. Obwohl ich zu Hause arbeite, bin ich viel produktiver."],
    ["C","Bei mir ist es fast umgekehrt. Ich wohne allein, und nach zwei Jahren fast nur im Homeoffice habe ich gemerkt, dass ich ein bisschen vereinsame. Mir fehlt der Austausch."],
    ["A","Das kann ich gut verstehen. Was fehlt dir denn genau, Ines?"],
    ["C","Vor allem die spontanen Gespräche. Früher habe ich in der Kaffeeküche oft in fünf Minuten ein Problem gelöst, für das man jetzt ein Meeting braucht."],
    ["B","Das stimmt zwar, aber dafür kann ich zu Hause konzentriert arbeiten. Im Großraumbüro lasse ich mich ständig ablenken."],
    ["A","Aylin, du hast ja auch zwei Kinder. Wie bringst du das alles unter einen Hut?"],
    ["B","Mit Homeoffice viel besser. Während die Kinder in der Schule sind, arbeite ich ohne Pause. Hätte ich diese Flexibilität nicht gehabt, hätte ich letztes Jahr wahrscheinlich gekündigt."],
    ["A","Oh, das hätte ich nicht gedacht. Gut, dass du das sagst."],
    ["C","Ich will Aylin auch gar nicht widersprechen. Aber ein Problem sehe ich schon: Wenn jeder an anderen Tagen im Büro ist, sitze ich trotzdem allein da."],
    ["A","Was wäre denn ein fairer Kompromiss?"],
    ["C","Vielleicht feste Teamtage? Zum Beispiel sind wir alle am Dienstag und Donnerstag im Büro, und den Rest der Woche kann jeder selbst entscheiden."],
    ["B","Damit könnte ich leben, solange die Teamtage nicht genau die Tage sind, an denen ich die Kinder abholen muss."],
    ["A","Und was ist mit der Erreichbarkeit? Manche Kollegen beantworten abends um zehn noch E-Mails."],
    ["C","Das ist genau das Problem: Zu Hause kann man schlecht abschalten. Wir bräuchten klare Zeiten, in denen niemand erreichbar sein muss."],
    ["A","Gut. Ich fasse zusammen: zwei feste Teamtage, sonst flexible Wahl, und klare Regeln zur Erreichbarkeit. Ich schlage das der Geschäftsführung vor."],
    ["B","Klingt gut. Und danke, dass wir das auf Augenhöhe besprechen konnten."]
  ],
  points:[
    {title:"Obwohl und trotzdem",
     say:["Zwei Wörter, die man oft verwechselt: obwohl und trotzdem. Beide zeigen einen Gegensatz: etwas passiert, obwohl man etwas anderes erwarten würde.",
          "Obwohl leitet einen Nebensatz ein. Das Verb steht am Ende. Obwohl ich zu Hause arbeite, bin ich produktiver.",
          "Trotzdem ist ein Adverb im Hauptsatz. Danach kommt sofort das Verb. Jeder ist an anderen Tagen im Büro, trotzdem sitze ich allein da. Oder: Ich sitze trotzdem allein da."],
     ex:[["Obwohl Homeoffice praktisch ist, fehlt mir der Kontakt.","Although working from home is practical, I miss the contact."],["Homeoffice ist praktisch. Trotzdem fehlt mir der Kontakt.","Working from home is practical. Nevertheless I miss the contact."],["Obwohl sie lange pendelt, kommt sie nie zu spät.","Although she has a long commute, she's never late."]]},
    {title:"Während: zeitlich und als Gegensatz",
     say:["Während hat zwei Bedeutungen. Zeitlich heißt es: zur gleichen Zeit. Während die Kinder in der Schule sind, arbeite ich.",
          "Es kann aber auch einen Kontrast zeigen, wie whereas im Englischen: Während Aylin gern zu Hause arbeitet, möchte Ines lieber ins Büro."],
     ex:[["Während ich koche, höre ich Podcasts.","While I cook, I listen to podcasts."],["Während Aylin das Homeoffice liebt, fühlt sich Ines einsam.","Whereas Aylin loves working from home, Ines feels lonely."]]},
    {title:"Konjunktiv zwei der Vergangenheit",
     say:["Aylin sagt einen wichtigen Satz: Hätte ich diese Flexibilität nicht gehabt, hätte ich wahrscheinlich gekündigt. Das ist eine irreale Bedingung in der Vergangenheit: Es ist nicht passiert.",
          "Man bildet sie mit hätte oder wäre und dem Partizip zwei. Das hätte ich nicht gedacht. Ich wäre früher gekommen. Ohne wenn steht das Verb am Anfang: Hätte ich das gewusst, …"],
     ex:[["Das hätte ich nicht gedacht.","I wouldn't have thought that."],["Wenn ich das gewusst hätte, wäre ich früher gekommen.","If I'd known that, I would have come earlier."],["Hätten wir mehr Zeit gehabt, hätten wir mehr besprochen.","If we'd had more time, we'd have discussed more."]]}
  ],
  repeat:[
    ["Ich pendle jeden Tag über eine Stunde.","I commute over an hour every day."],
    ["Obwohl ich zu Hause arbeite, bin ich produktiver.","Although I work from home, I'm more productive."],
    ["Mir fehlt der Austausch mit den Kollegen.","I miss the exchange with colleagues."],
    ["Im Großraumbüro lasse ich mich leicht ablenken.","In an open-plan office I get distracted easily."],
    ["Wie bringst du das alles unter einen Hut?","How do you juggle it all?"],
    ["Das hätte ich nicht gedacht.","I wouldn't have thought that."],
    ["Was wäre denn ein fairer Kompromiss?","What would be a fair compromise?"],
    ["Damit könnte ich leben.","I could live with that."],
    ["Zu Hause kann man schlecht abschalten.","At home it's hard to switch off."]
  ],
  outro:[
    "Prima! Sie kennen jetzt viele Ausdrücke rund ums Homeoffice und haben obwohl, trotzdem und während geübt, außerdem den Konjunktiv zwei der Vergangenheit: Das hätte ich nicht gedacht.",
    "Ihre Aufgabe: Was ist Ihre Meinung? Sagen Sie laut einen Satz mit obwohl und einen mit trotzdem. Dann geht es zum Quiz. Bis bald!"
  ],
  quiz:[
    {q:"Warum möchte Aylin lieber im Homeoffice arbeiten?",o:["Sie mag ihre Kollegen nicht","Sie spart Pendelzeit und kann Familie und Arbeit besser verbinden","Ihr Büro ist zu klein"],a:1,why:"Sie pendelt über eine Stunde und bringt mit Homeoffice Kinder und Job besser unter einen Hut."},
    {q:"Was fehlt Ines im Homeoffice?",o:["Der Austausch und spontane Gespräche","Ein guter Computer","Ruhe"],a:0,why:"Mir fehlt der Austausch … vor allem die spontanen Gespräche."},
    {q:"Welcher Satz ist richtig?",o:["Obwohl es regnet, ich gehe spazieren.","Obwohl es regnet, gehe ich spazieren.","Trotzdem es regnet, gehe ich spazieren."],a:1,why:"Obwohl-Satz mit Verb am Ende, dann Hauptsatz mit Verb zuerst: gehe ich."},
    {q:"Welchen Kompromiss schlägt Markus vor?",o:["Fünf Tage Büro","Zwei feste Teamtage, sonst flexible Wahl","Nur Homeoffice"],a:1,why:"Zwei feste Teamtage, sonst flexible Wahl, und klare Regeln zur Erreichbarkeit."},
    {q:"Was bedeutet „Hätte ich das gewusst, wäre ich gekommen“?",o:["Ich wusste es und bin gekommen","Ich wusste es nicht und bin nicht gekommen","Ich werde kommen"],a:1,why:"Konjunktiv II der Vergangenheit: eine irreale Bedingung, die nicht passiert ist."},
    {say:"Sagen Sie auf Deutsch: I wouldn't have thought that.",de:"Das hätte ich nicht gedacht."}
  ]
},

/* =============================== C1 =============================== */
{
  id:"c1-viertagewoche", level:"C1", title:"Die Vier-Tage-Woche", en:"The four-day week debate", topic:"Economy",
  intro:[
    "Herzlich willkommen zu Ihrer C1-Stunde. Hier ist Frau Weber. Auf diesem Niveau geht es darum, komplexe Argumentationen zu verstehen und selbst differenziert zu formulieren.",
    "Unser Thema ist die Vier-Tage-Woche, über die in Deutschland seit einigen Jahren intensiv diskutiert wird. Sie hören einen Ausschnitt aus einer Podiumsdiskussion mit einer Gewerkschafterin und einem Unternehmer.",
    "Sprachlich achten wir auf den Nominalstil, der für formelle und schriftnahe Sprache typisch ist, auf erweiterte Partizipialattribute und auf Redemittel, mit denen man Einwände geschickt einleitet."
  ],
  vocab:[
    ["die Arbeitszeitverkürzung","die Reduzierung der wöchentlichen Arbeitszeit","Die Gewerkschaft fordert eine Arbeitszeitverkürzung bei vollem Lohnausgleich."],
    ["der volle Lohnausgleich","man arbeitet weniger, bekommt aber dasselbe Gehalt","Ohne vollen Lohnausgleich wäre das Modell für viele unattraktiv."],
    ["der Fachkräftemangel","es gibt zu wenige qualifizierte Arbeitskräfte","Der Fachkräftemangel betrifft besonders die Pflege und das Handwerk."],
    ["das Pilotprojekt","ein erster Test eines neuen Modells über eine begrenzte Zeit","An dem Pilotprojekt nahmen rund fünfzig Unternehmen teil."],
    ["die Wettbewerbsfähigkeit","die Fähigkeit, sich gegen Konkurrenz am Markt zu behaupten","Kritiker fürchten um die Wettbewerbsfähigkeit des Standorts."],
    ["die Arbeitsverdichtung","in weniger Zeit muss dieselbe Arbeit erledigt werden","Eine Gefahr ist die Arbeitsverdichtung, also mehr Stress pro Stunde."],
    ["der Krankenstand","der Anteil der Beschäftigten, die krank gemeldet sind","Der Krankenstand ist in den Testbetrieben gesunken."],
    ["etwas in Frage stellen","an etwas zweifeln, es kritisch prüfen","Ich möchte diese Zahlen nicht grundsätzlich in Frage stellen."],
    ["pauschal","ohne Unterschiede zu machen, für alle gleich","Eine pauschale Lösung für alle Branchen gibt es nicht."],
    ["sich auf etwas berufen","etwas als Begründung oder Quelle nennen","Die Befürworter berufen sich auf Studien aus Großbritannien."],
    ["zu kurz greifen","nicht weit genug gedacht sein, das Problem nicht ganz erfassen","Dieses Argument greift meiner Meinung nach zu kurz."],
    ["die Kehrseite der Medaille","der Nachteil einer an sich positiven Sache","Die Kehrseite der Medaille ist der höhere Planungsaufwand."],
    ["unterm Strich","am Ende, wenn man alles zusammenrechnet","Unterm Strich hat sich das Modell für uns gelohnt."],
    ["einräumen","zugeben, dass der andere in einem Punkt recht hat","Ich muss einräumen, dass die Ergebnisse beeindruckend sind."]
  ],
  scene:"Hören Sie nun einen Ausschnitt aus einer Podiumsdiskussion. Es sprechen der Moderator, die Gewerkschafterin Sabine Roth und der Unternehmer Thomas Lehmann, der einen mittelständischen Maschinenbaubetrieb leitet.",
  speakers:{A:"Moderator",B:"Sabine Roth",C:"Thomas Lehmann"},
  dialogue:[
    ["A","Frau Roth, Ihre Gewerkschaft fordert die Vier-Tage-Woche bei vollem Lohnausgleich. Warum gerade jetzt?"],
    ["B","Weil die Belastung in vielen Branchen enorm gestiegen ist. Die Beschäftigten sind erschöpft, der Krankenstand ist hoch, und junge Leute entscheiden sich zunehmend gegen Berufe mit langen Arbeitszeiten. Eine Arbeitszeitverkürzung ist für uns keine Utopie, sondern eine Antwort auf den Fachkräftemangel."],
    ["A","Herr Lehmann, als Unternehmer dürften Sie das anders sehen."],
    ["C","Nicht grundsätzlich. Ich halte die Debatte für wichtig. Aber ich muss die Frage stellen: Wer soll die Arbeit erledigen, wenn uns schon heute Fachkräfte fehlen? Weniger Arbeitszeit bei gleichem Lohn bedeutet für einen Betrieb wie meinen eine Kostensteigerung von zwanzig Prozent."],
    ["B","Das greift zu kurz. Die Ergebnisse der bisherigen Pilotprojekte zeigen, dass die Produktivität in vielen Betrieben gleich geblieben oder sogar gestiegen ist. Ausgeruhte Menschen arbeiten konzentrierter."],
    ["C","Ich möchte diese Zahlen gar nicht pauschal in Frage stellen. Allerdings haben an den Projekten überwiegend Bürobetriebe teilgenommen. In der Produktion läuft eine Maschine nicht schneller, nur weil der Mensch davor ausgeruht ist."],
    ["A","Ein berechtigter Einwand, Frau Roth?"],
    ["B","Teilweise ja, das räume ich ein. Deshalb fordern wir auch keine pauschale Lösung, sondern branchenspezifische Modelle. In der Produktion kann das zum Beispiel ein Schichtsystem mit längeren, aber weniger Arbeitstagen bedeuten."],
    ["C","Darüber kann man reden. Die Kehrseite der Medaille ist allerdings die Arbeitsverdichtung. Wenn dieselbe Arbeit in vier Tagen erledigt werden muss, steigt der Druck. Gerade die von Ihnen beschriebene Erschöpfung könnte dadurch noch zunehmen."],
    ["B","Genau deshalb muss eine Verkürzung mit einer Reorganisation der Arbeit einhergehen: weniger unnötige Meetings, bessere Digitalisierung, klarere Prozesse. Es geht nicht darum, einfach schneller zu arbeiten."],
    ["A","Herr Lehmann, Sie haben in Ihrem eigenen Betrieb ein Modell getestet, wie ich gehört habe."],
    ["C","Das stimmt, und zwar in der Verwaltung. Ich gebe zu, dass ich skeptisch war. Unterm Strich hat es sich aber gelohnt: Die Zahl der Bewerbungen hat sich verdoppelt, und niemand aus dem Team hat gekündigt."],
    ["B","Das zeigt doch, dass die Vier-Tage-Woche ein Wettbewerbsvorteil sein kann, gerade für den Mittelstand."],
    ["C","Für bestimmte Bereiche, ja. Für die gesamte Wirtschaft verbindlich vorschreiben würde ich sie trotzdem nicht. Die Lösung muss von den Betrieben und Beschäftigten gemeinsam entwickelt werden."],
    ["A","Da scheinen Sie sich ja näher zu sein, als man anfangs vermuten konnte. Vielen Dank Ihnen beiden."]
  ],
  points:[
    {title:"Nominalstil",
     say:["In der formellen Sprache, in Diskussionen, Nachrichten und Fachtexten, werden Handlungen oft als Nomen ausgedrückt. Das nennt man Nominalstil.",
          "Statt zu sagen: Man verkürzt die Arbeitszeit, sagt man: die Verkürzung der Arbeitszeit. Statt: Die Arbeit wird verdichtet, sagt man: die Arbeitsverdichtung. Statt: weil die Kosten steigen, sagt man: wegen der Kostensteigerung.",
          "Für ein C1-Niveau ist wichtig, dass Sie zwischen beiden Stilen wechseln können: verbal im Gespräch, nominal in formellen Situationen."],
     ex:[["Weil die Kosten steigen … → Wegen der Kostensteigerung …","Because costs rise … → Due to the cost increase …"],["Nachdem das Projekt beendet war … → Nach Beendigung des Projekts …","After the project ended … → After the end of the project …"],["Um die Mitarbeiter zu entlasten … → Zur Entlastung der Mitarbeiter …","To relieve the staff … → For the relief of the staff …"]]},
    {title:"Erweiterte Partizipialattribute",
     say:["Herr Lehmann sagt: Gerade die von Ihnen beschriebene Erschöpfung. Das ist ein erweitertes Partizipialattribut: ein ganzer Relativsatz wird vor das Nomen gestellt.",
          "Die Erschöpfung, die von Ihnen beschrieben wurde, wird zu: die von Ihnen beschriebene Erschöpfung. Typisch für Zeitungen und Reden. Beim Hören hilft es, auf den Artikel zu achten und dann das Nomen am Ende zu erwarten."],
     ex:[["die in Großbritannien durchgeführte Studie","the study carried out in Great Britain"],["die seit Jahren steigende Belastung","the workload that has been rising for years"],["das von der Gewerkschaft geforderte Modell","the model demanded by the union"]]},
    {title:"Einwände und Zugeständnisse formulieren",
     say:["In einer guten Diskussion widerspricht man selten direkt. Hören Sie, wie die beiden das machen: Das greift zu kurz. Ich möchte diese Zahlen gar nicht pauschal in Frage stellen. Allerdings …",
          "Und das Zugeständnis: Teilweise ja, das räume ich ein. Ich gebe zu, dass ich skeptisch war. Diese Ausdrücke machen Sie in Diskussionen sofort überzeugender, weil Sie fair wirken."],
     ex:[["Das mag zwar stimmen, allerdings sollte man bedenken, dass …","That may be true, but one should consider that …"],["Ich räume ein, dass die Ergebnisse beeindruckend sind.","I admit that the results are impressive."],["Dieses Argument greift meiner Ansicht nach zu kurz.","In my view this argument falls short."]]}
  ],
  repeat:[
    ["Das greift meiner Meinung nach zu kurz.","In my opinion that falls short."],
    ["Ich möchte das nicht pauschal in Frage stellen.","I don't want to question that across the board."],
    ["Teilweise ja, das räume ich ein.","Partly yes, I concede that."],
    ["Die Kehrseite der Medaille ist die Arbeitsverdichtung.","The flip side is the intensification of work."],
    ["Unterm Strich hat es sich gelohnt.","All things considered, it was worth it."],
    ["Es gibt keine pauschale Lösung für alle Branchen.","There's no one-size-fits-all solution for every sector."],
    ["Die Befürworter berufen sich auf mehrere Studien.","The supporters cite several studies."],
    ["Darüber kann man reden.","We can talk about that."],
    ["Die Lösung muss gemeinsam entwickelt werden.","The solution has to be developed together."]
  ],
  outro:[
    "Ausgezeichnet. Sie haben heute eine anspruchsvolle Diskussion verfolgt und den Nominalstil, erweiterte Partizipialattribute und diplomatische Redemittel geübt.",
    "Zur Übung: Fassen Sie die Positionen von Frau Roth und Herrn Lehmann in drei Sätzen laut zusammen und sagen Sie, wem Sie eher zustimmen. Danach können Sie Ihr Verständnis im Quiz überprüfen."
  ],
  quiz:[
    {q:"Womit begründet Frau Roth die Forderung vor allem?",o:["Mit höheren Gewinnen der Unternehmen","Mit hoher Belastung, hohem Krankenstand und dem Fachkräftemangel","Mit der Digitalisierung"],a:1,why:"Die Belastung ist gestiegen, der Krankenstand ist hoch … eine Antwort auf den Fachkräftemangel."},
    {q:"Was kritisiert Herr Lehmann an den Pilotprojekten?",o:["Sie waren zu kurz","Es nahmen vor allem Bürobetriebe teil","Die Zahlen sind gefälscht"],a:1,why:"An den Projekten haben überwiegend Bürobetriebe teilgenommen."},
    {q:"Was war das Ergebnis des Tests in Lehmanns Verwaltung?",o:["Mehr Krankmeldungen","Doppelt so viele Bewerbungen und keine Kündigungen","Höhere Kosten ohne Nutzen"],a:1,why:"Die Zahl der Bewerbungen hat sich verdoppelt, und niemand hat gekündigt."},
    {q:"Welche Form ist Nominalstil für „weil die Kosten steigen“?",o:["wegen der Kostensteigerung","weil steigende Kosten","die Kosten steigend"],a:0,why:"Das Verb steigen wird zum Nomen Steigerung: wegen der Kostensteigerung."},
    {q:"„die von Ihnen beschriebene Erschöpfung“ bedeutet:",o:["die Erschöpfung, die Sie beschrieben haben","die Erschöpfung, die Sie beschreiben werden","Sie sind erschöpft"],a:0,why:"Erweitertes Partizipialattribut = Relativsatz vor dem Nomen."},
    {say:"Sagen Sie auf Deutsch: I admit that the results are impressive.",de:"Ich räume ein, dass die Ergebnisse beeindruckend sind.",accept:["Ich gebe zu, dass die Ergebnisse beeindruckend sind."]}
  ]
},

{
  id:"c1-dialekte", level:"C1", title:"Dialekte und Hochdeutsch", en:"Dialects and standard German", topic:"Culture",
  intro:[
    "Willkommen zu einer neuen C1-Stunde. Ich bin Frau Weber. Heute geht es um etwas, das viele Deutschlernende überrascht, sobald sie im Land sind: Dialekte.",
    "Sie hören ein Interview mit einer Sprachwissenschaftlerin, die erklärt, wie es um die Dialekte im deutschsprachigen Raum steht, warum die Schweiz eine Ausnahme ist und was das für Lernende bedeutet.",
    "Sprachlich üben wir die indirekte Rede mit dem Konjunktiv eins, der in Berichten und Interviews ständig vorkommt, und Ausdrücke zur Einschätzung von Wahrscheinlichkeit."
  ],
  vocab:[
    ["die Mundart","ein anderes Wort für Dialekt","In vielen Dörfern wird noch Mundart gesprochen."],
    ["das Hochdeutsch","die Standardsprache, die in Schulen und Medien benutzt wird","In der Schule lernen alle Kinder Hochdeutsch."],
    ["die Umgangssprache","die alltägliche, informelle Sprache","In der Umgangssprache sagt man oft „nee“ statt „nein“."],
    ["der Regiolekt","eine regionale Färbung der Standardsprache, zwischen Dialekt und Hochdeutsch","Viele Menschen sprechen heute eher einen Regiolekt als einen echten Dialekt."],
    ["die Färbung","ein leichter Akzent oder eine Prägung","Man hört eine leichte süddeutsche Färbung."],
    ["verdrängen","etwas von seinem Platz wegschieben und ersetzen","Das Hochdeutsche hat viele Dialekte verdrängt."],
    ["das Ansehen","der Ruf, das Prestige","Dialekte hatten lange ein geringes Ansehen."],
    ["die Zweisprachigkeit","man benutzt zwei Sprachen oder Sprachformen","In der Schweiz spricht man von einer Art Zweisprachigkeit."],
    ["die Diglossie","zwei Sprachformen haben in einer Gesellschaft klar getrennte Funktionen","Die Deutschschweiz ist ein klassisches Beispiel für Diglossie."],
    ["identitätsstiftend","etwas, das ein Gefühl von Zugehörigkeit erzeugt","Der Dialekt ist für viele identitätsstiftend."],
    ["aussterben","verschwinden, weil es niemand mehr gibt oder benutzt","Manche Dialekte drohen auszusterben."],
    ["eine Renaissance erleben","wieder populär werden","Dialekte erleben in der Popmusik gerade eine Renaissance."],
    ["sich etwas aneignen","etwas lernen und übernehmen","Man kann sich einen Dialekt auch als Erwachsener aneignen."],
    ["mit großer Wahrscheinlichkeit","sehr wahrscheinlich","Mit großer Wahrscheinlichkeit werden Sie in Bayern Dialekt hören."]
  ],
  scene:"Hören Sie nun ein Interview aus einem Kulturmagazin im Radio. Der Journalist spricht mit der Sprachwissenschaftlerin Professorin Katharina Albers.",
  speakers:{A:"Journalist",B:"Prof. Albers"},
  dialogue:[
    ["A","Frau Professorin Albers, viele Menschen behaupten, die Dialekte in Deutschland würden aussterben. Stimmt das?"],
    ["B","Jein. Die klassischen, sehr ausgeprägten Mundarten werden tatsächlich immer seltener gesprochen, vor allem in Norddeutschland. Plattdeutsch etwa hört man im Alltag kaum noch. Aber das heißt nicht, dass alle gleich sprechen."],
    ["A","Sondern?"],
    ["B","Es haben sich sogenannte Regiolekte entwickelt. Die Menschen sprechen Hochdeutsch, aber mit einer deutlichen regionalen Färbung, mit typischen Wörtern und einer eigenen Sprachmelodie. Ein Kölner und eine Münchnerin sprechen beide Standarddeutsch, und trotzdem erkennt man sofort, woher sie kommen."],
    ["A","Woran liegt es, dass die Dialekte zurückgegangen sind?"],
    ["B","An mehreren Faktoren. Nach dem Zweiten Weltkrieg kamen Millionen Vertriebene in neue Regionen, später kamen Radio und Fernsehen dazu, die fast ausschließlich Hochdeutsch sendeten. Außerdem hatten Dialekte lange ein geringes Ansehen. Viele Eltern glaubten, ihre Kinder hätten in der Schule Nachteile, wenn sie Dialekt sprächen."],
    ["A","Ganz anders ist die Situation in der Schweiz."],
    ["B","Genau. In der Deutschschweiz spricht man im Alltag fast ausschließlich Dialekt, und zwar in allen sozialen Schichten, vom Bauern bis zum Bankdirektor. Hochdeutsch wird vor allem geschrieben und in formellen Situationen benutzt. In der Forschung nennen wir das Diglossie."],
    ["A","Und in Österreich?"],
    ["B","Dort liegt man irgendwo dazwischen. Viele Österreicherinnen und Österreicher wechseln je nach Situation zwischen Dialekt, Umgangssprache und Standard, oft mitten im Gespräch."],
    ["A","Gibt es auch eine Gegenbewegung?"],
    ["B","Durchaus. In den letzten Jahren erleben Dialekte eine kleine Renaissance, vor allem in der Popmusik und in sozialen Medien. Für viele junge Menschen ist der Dialekt identitätsstiftend, gerade in einer globalisierten Welt."],
    ["A","Zum Schluss: Was raten Sie Menschen, die Deutsch lernen?"],
    ["B","Zuerst ein solides Hochdeutsch, denn das versteht jeder. Wer aber in einer bestimmten Region lebt, sollte sich nicht scheuen, einige typische Ausdrücke zu lernen. Wer in Wien „Servus“ sagt oder in Hamburg „Moin“, dem öffnen sich viele Türen. Und keine Sorge: Selbst Deutsche verstehen nicht jeden Dialekt."],
    ["A","Das ist tröstlich. Vielen Dank für das Gespräch!"]
  ],
  points:[
    {title:"Indirekte Rede mit Konjunktiv eins",
     say:["Wenn man in Berichten wiedergibt, was jemand gesagt hat, benutzt man im formellen Deutsch den Konjunktiv eins. Damit zeigt man: Das ist nicht meine Aussage, sondern die eines anderen.",
          "Der Konjunktiv eins wird aus dem Infinitiv gebildet: sie sagt, der Dialekt sei identitätsstiftend. Er habe, sie komme, es gebe.",
          "Wenn der Konjunktiv eins genauso aussieht wie der Indikativ, nimmt man den Konjunktiv zwei. Wie im Interview: Viele Eltern glaubten, ihre Kinder hätten Nachteile."],
     ex:[["Albers sagt, Plattdeutsch höre man kaum noch.","Albers says you hardly hear Low German anymore."],["Sie erklärt, es gebe eine Gegenbewegung.","She explains there is a countermovement."],["Viele behaupten, die Dialekte würden aussterben.","Many claim that dialects are dying out."],["Sie meint, Lernende sollten zuerst Hochdeutsch lernen.","She thinks learners should first learn standard German."]]},
    {title:"Ausweichende und präzisierende Antworten",
     say:["Hören Sie, wie die Professorin antwortet: Jein. Das ist eine Mischung aus ja und nein, sehr umgangssprachlich, aber auch bei Experten beliebt.",
          "Weitere Ausdrücke, mit denen man differenziert antwortet: Das kann man so pauschal nicht sagen. Das hängt davon ab. Durchaus, im Sinne von ja, auf jeden Fall. Und: An mehreren Faktoren, um Gründe einzuleiten."],
     ex:[["Jein, das kommt darauf an.","Yes and no, it depends."],["Das kann man so pauschal nicht sagen.","You can't say that across the board."],["Gibt es Ausnahmen? Durchaus.","Are there exceptions? Certainly."]]},
    {title:"Wahrscheinlichkeit einschätzen",
     say:["Auf C1-Niveau sollten Sie ausdrücken können, wie sicher Sie sich sind. Vom Sichersten zum Unsichersten: Mit Sicherheit. Mit großer Wahrscheinlichkeit. Vermutlich. Es ist denkbar, dass. Es ist kaum anzunehmen, dass.",
          "Auch das Modalverb dürfen im Konjunktiv drückt eine Vermutung aus: Das dürfte schwierig sein, das ist wahrscheinlich schwierig."],
     ex:[["Mit großer Wahrscheinlichkeit hören Sie in Bayern Dialekt.","You will very probably hear dialect in Bavaria."],["Das dürfte für Lernende schwierig sein.","That's probably difficult for learners."],["Es ist kaum anzunehmen, dass alle Dialekte verschwinden.","It's hardly likely that all dialects will disappear."]]}
  ],
  repeat:[
    ["Das kann man so pauschal nicht sagen.","You can't say that across the board."],
    ["Viele Dialekte werden immer seltener gesprochen.","Many dialects are spoken less and less."],
    ["Man erkennt sofort, woher sie kommt.","You immediately recognise where she's from."],
    ["Dialekte erleben gerade eine Renaissance.","Dialects are currently experiencing a revival."],
    ["Sie sagt, der Dialekt sei identitätsstiftend.","She says the dialect creates identity."],
    ["Das dürfte für viele schwierig sein.","That's probably hard for many."],
    ["Selbst Deutsche verstehen nicht jeden Dialekt.","Even Germans don't understand every dialect."],
    ["Moin! Servus! Grüezi!","Hello in Hamburg, Vienna and Zurich."]
  ],
  outro:[
    "Sehr schön. Sie wissen jetzt, was Regiolekte und Diglossie sind, warum die Schweiz eine Sonderrolle hat, und Sie haben die indirekte Rede mit dem Konjunktiv eins geübt.",
    "Zur Übung: Geben Sie drei Aussagen von Professorin Albers in indirekter Rede wieder, zum Beispiel: Sie sagt, Plattdeutsch höre man kaum noch. Dann geht es zum Quiz. Servus und bis bald!"
  ],
  quiz:[
    {q:"Was ist ein Regiolekt?",o:["Ein sehr alter Dialekt","Hochdeutsch mit regionaler Färbung","Eine Fremdsprache"],a:1,why:"Die Menschen sprechen Hochdeutsch, aber mit einer deutlichen regionalen Färbung."},
    {q:"Welche Gründe für den Rückgang der Dialekte werden genannt?",o:["Vertriebene nach dem Krieg, Radio und Fernsehen, geringes Ansehen","Nur das Internet","Ein Gesetz gegen Dialekte"],a:0,why:"Mehrere Faktoren: Vertriebene, Rundfunk auf Hochdeutsch und das geringe Ansehen der Dialekte."},
    {q:"Wie ist die Situation in der Deutschschweiz?",o:["Man spricht kaum noch Dialekt","Im Alltag spricht man fast nur Dialekt, Hochdeutsch vor allem schriftlich","Alle sprechen Hochdeutsch"],a:1,why:"Diglossie: Dialekt im Alltag, Hochdeutsch vor allem geschrieben und formell."},
    {q:"Welche Form ist Konjunktiv eins?",o:["Sie sagt, es gibt eine Gegenbewegung.","Sie sagt, es gebe eine Gegenbewegung.","Sie sagt, es gab eine Gegenbewegung."],a:1,why:"geben → es gebe (Konjunktiv I)."},
    {q:"Was rät die Professorin Lernenden?",o:["Sofort einen Dialekt lernen","Zuerst solides Hochdeutsch, dann regionale Ausdrücke","Dialekte ignorieren"],a:1,why:"Zuerst ein solides Hochdeutsch … dann einige typische Ausdrücke der Region."},
    {say:"Geben Sie in indirekter Rede wieder: „Der Dialekt ist identitätsstiftend.“ Beginnen Sie mit: Sie sagt, …",de:"Sie sagt, der Dialekt sei identitätsstiftend.",accept:["Sie sagt, dass der Dialekt identitätsstiftend sei."]}
  ]
},

/* =============================== C2 =============================== */
{
  id:"c2-modalpartikeln", level:"C2", title:"Doch, halt, eben, ja: Die kleinen Wörter", en:"Modal particles: the small words that carry tone", topic:"Language",
  intro:[
    "Herzlich willkommen zu Ihrer C2-Stunde. Hier ist Frau Weber. Auf diesem Niveau geht es nicht mehr darum, ob ein Satz grammatisch richtig ist, sondern darum, wie er klingt.",
    "Unser Thema sind die Modalpartikeln: doch, ja, halt, eben, mal, wohl, schon, eigentlich. Diese kleinen Wörter haben oft keine direkte Übersetzung, aber sie entscheiden darüber, ob ein Satz freundlich, genervt, überrascht oder resigniert klingt.",
    "Sie hören ein Gespräch zwischen einem Paar, das einen Umzug plant. Achten Sie dabei weniger auf den Inhalt als auf den Ton."
  ],
  vocab:[
    ["die Modalpartikel","ein kleines, unbetontes Wort, das die Haltung des Sprechers ausdrückt","Ohne Modalpartikeln klingt Deutsch oft hart und mechanisch."],
    ["doch","widerspricht einer Erwartung oder erinnert an Bekanntes, oft mit leichtem Vorwurf","Das habe ich dir doch gestern gesagt!"],
    ["ja","markiert etwas als bekannt oder bestätigt Überraschung","Du bist ja ganz nass!"],
    ["halt","drückt Resignation aus: es ist nun mal so, typisch süddeutsch","Das ist halt so."],
    ["eben","wie halt, aber norddeutscher; oder: genau das wollte ich sagen","Dann müssen wir eben früher aufstehen."],
    ["mal","macht Aufforderungen weicher und beiläufiger","Kannst du mal kurz herkommen?"],
    ["wohl","drückt eine Vermutung aus","Er hat den Zug wohl verpasst."],
    ["schon","beruhigt oder schränkt ein: im Grunde ja, aber …","Das wird schon klappen."],
    ["eigentlich","lenkt das Gespräch beiläufig auf ein neues Thema, oder: im Grunde","Was machst du eigentlich am Wochenende?"],
    ["ruhig","erlaubt etwas ausdrücklich: du kannst das ohne Sorge tun","Nimm dir ruhig noch ein Stück Kuchen."],
    ["denn","macht Fragen interessierter und freundlicher","Wie geht's dir denn?"],
    ["bloß","verstärkt Warnungen oder drückt Ratlosigkeit aus","Wo habe ich bloß meinen Schlüssel hingelegt?"],
    ["der Unterton","eine Haltung, die man indirekt mithört","In ihrer Antwort lag ein ironischer Unterton."],
    ["den Ton treffen","so sprechen, wie es zur Situation passt","Mit den richtigen Partikeln trifft man im Deutschen den Ton."]
  ],
  scene:"Hören Sie nun Jana und Felix in ihrer Küche in Leipzig. Felix hat eine Stelle in München angeboten bekommen, und die beiden überlegen, ob sie umziehen.",
  speakers:{A:"Jana",B:"Felix"},
  dialogue:[
    ["B","Jana, hast du mal kurz Zeit? Ich muss dir was erzählen."],
    ["A","Klar. Was ist denn los? Du siehst ja ganz aufgeregt aus."],
    ["B","Die Firma in München hat sich gemeldet. Sie wollen mich wirklich haben."],
    ["A","Ach, das ist doch toll! Ich hab dir doch gesagt, dass die dich nehmen."],
    ["B","Ja, schon. Aber jetzt müssen wir halt entscheiden, ob wir wirklich nach München ziehen."],
    ["A","Na ja, das war eigentlich klar, oder? Wir haben doch schon so oft darüber geredet."],
    ["B","Schon, aber jetzt wird es ernst. Die Mieten in München sind eben nicht mit Leipzig zu vergleichen."],
    ["A","Das stimmt wohl. Für unsere Wohnung hier würden wir in München wahrscheinlich das Doppelte zahlen."],
    ["B","Mindestens. Und du müsstest dir ja auch eine neue Stelle suchen."],
    ["A","Ach, das wird schon klappen. Als Ärztin finde ich eigentlich überall was."],
    ["B","Du sagst das so leicht. Was ist denn mit deinen Freunden hier, mit deiner Familie?"],
    ["A","Die sind ja nicht aus der Welt. Mit dem Zug sind es ja nur vier Stunden."],
    ["B","Und ich dachte, ich müsste dich überreden!"],
    ["A","Na ja, ganz ohne Bedenken bin ich auch nicht. Ich frage mich bloß, ob wir uns da wohlfühlen würden."],
    ["B","Lass uns doch einfach mal ein Wochenende hinfahren und uns ein paar Viertel anschauen."],
    ["A","Gute Idee. Und wenn es uns nicht gefällt, dann bleiben wir eben hier."],
    ["B","Und du wärst nicht enttäuscht?"],
    ["A","Ach was. Es ist ja nur ein Job. Nimm dir ruhig Zeit für die Entscheidung."],
    ["B","Weißt du was? Du bist echt die Beste."],
    ["A","Ich weiß. Das sag ich dir ja schon seit Jahren."]
  ],
  points:[
    {title:"Doch und ja: geteiltes Wissen",
     say:["Doch und ja haben etwas gemeinsam: Beide zeigen, dass etwas eigentlich bekannt ist. Der Unterschied liegt im Ton.",
          "Ja klingt neutral oder überrascht: Du siehst ja ganz aufgeregt aus. Die sind ja nicht aus der Welt. Der Sprecher sagt: Das sehen wir beide, das wissen wir beide.",
          "Doch hat oft einen leichten Vorwurf oder Widerspruch: Ich hab dir doch gesagt, dass die dich nehmen. Das heißt: Warum hast du mir nicht geglaubt? In Aufforderungen macht doch dagegen einen Vorschlag freundlich und drängend zugleich: Lass uns doch einfach hinfahren."],
     ex:[["Das weißt du doch!","You know that! (Why are you asking?)"],["Das weißt du ja.","As you know."],["Komm doch mit!","Come along! (Why not?)"],["Es regnet ja!","Oh, it's raining!"]]},
    {title:"Halt und eben: so ist es nun mal",
     say:["Halt und eben drücken aus, dass man eine Situation akzeptiert, weil man sie nicht ändern kann. Halt ist eher süddeutsch und umgangssprachlich, eben eher norddeutsch und neutraler.",
          "Jetzt müssen wir halt entscheiden. Die Mieten sind eben nicht mit Leipzig zu vergleichen. Dann bleiben wir eben hier.",
          "Achtung: Eben kann als Antwort allein auch bedeuten: genau, das meine ich. Die Mieten sind teuer. Eben!"],
     ex:[["Das ist halt so.","That's just how it is."],["Dann nehmen wir eben den späteren Zug.","Then we'll just take the later train."],["Er ist eben kein Morgenmensch.","He's just not a morning person."]]},
    {title:"Mal, ruhig, schon, wohl: Weichmacher und Vermutungen",
     say:["Mal macht Bitten beiläufiger: Hast du mal kurz Zeit? Ohne mal klingt die Frage fast dringend.",
          "Ruhig gibt ausdrücklich Erlaubnis: Nimm dir ruhig Zeit. Schon beruhigt: Das wird schon klappen. Und wohl drückt eine Vermutung aus: Das stimmt wohl.",
          "Ein Tipp für die Aussprache: Modalpartikeln sind fast immer unbetont. Wenn man sie betont, ändert sich oft die Bedeutung. Das wird SCHON klappen klingt eher wie ein Trotz, das wird schon KLAPPEN beruhigt."],
     ex:[["Schau mal!","Have a look!"],["Setz dich ruhig!","Go ahead and sit down!"],["Das wird schon gutgehen.","It'll be fine."],["Sie ist wohl krank.","She's probably ill."]]}
  ],
  repeat:[
    ["Hast du mal kurz Zeit?","Have you got a moment?"],
    ["Was ist denn los?","What's up?"],
    ["Das hab ich dir doch gesagt!","I told you so!"],
    ["Das ist halt so.","That's just how it is."],
    ["Dann bleiben wir eben hier.","Then we'll just stay here."],
    ["Das wird schon klappen.","It'll work out."],
    ["Das stimmt wohl.","That's probably true."],
    ["Lass uns doch einfach mal hinfahren.","Why don't we just go there."],
    ["Nimm dir ruhig Zeit.","Take all the time you need."],
    ["Wo habe ich bloß meinen Schlüssel?","Where on earth is my key?"]
  ],
  outro:[
    "Wunderbar. Sie haben heute die wichtigsten Modalpartikeln im Einsatz gehört. Sie sind der Unterschied zwischen korrektem und wirklich natürlichem Deutsch.",
    "Zur Übung: Hören Sie das Gespräch ruhig noch einmal und achten Sie nur auf die Partikeln. Sprechen Sie dann einige Sätze laut nach, einmal mit und einmal ohne Partikel, und spüren Sie den Unterschied. Danach wartet das Quiz auf Sie."
  ],
  quiz:[
    {q:"Warum muss Jana nicht überredet werden?",o:["Sie will unbedingt nach München","Sie sieht es gelassen und würde notfalls auch in Leipzig bleiben","Sie hat schon eine Stelle in München"],a:1,why:"Das wird schon klappen … und wenn es uns nicht gefällt, dann bleiben wir eben hier."},
    {q:"Welche Haltung drückt „Ich hab dir doch gesagt, dass die dich nehmen“ aus?",o:["Neutrale Information","Leichter Vorwurf: Du hättest mir glauben sollen","Unsicherheit"],a:1,why:"Doch erinnert an Bekanntes, oft mit leichtem Vorwurf."},
    {q:"Welche Partikel macht eine Erlaubnis ausdrücklich?",o:["ruhig","wohl","halt"],a:0,why:"Nimm dir ruhig Zeit: Du darfst das ohne Sorge tun."},
    {q:"„Er hat den Zug wohl verpasst.“ bedeutet:",o:["Er hat den Zug sicher verpasst","Er hat den Zug vermutlich verpasst","Er hat den Zug gut erwischt"],a:1,why:"Wohl drückt eine Vermutung aus."},
    {q:"Welcher Satz klingt resigniert-akzeptierend?",o:["Das ist ja so!","Das ist halt so.","Ist das denn so?"],a:1,why:"Halt und eben: Es ist nun mal so, man kann es nicht ändern."},
    {say:"Machen Sie diese Bitte weicher und sagen Sie sie laut: „Hast du kurz Zeit?“",de:"Hast du mal kurz Zeit?",accept:["Hast du denn mal kurz Zeit?"]}
  ]
},

{
  id:"c2-mauer", level:"C2", title:"Die Mauer im Kopf", en:"Memory of the Berlin Wall and German reunification", topic:"History",
  intro:[
    "Willkommen zu einer weiteren C2-Stunde. Ich bin Frau Weber. Heute verbinden wir Sprache mit Geschichte.",
    "Sie hören einen Essay im Stil eines Radiofeuilletons über die Berliner Mauer und die Frage, ob es mehr als drei Jahrzehnte nach der Wiedervereinigung noch eine Mauer in den Köpfen gibt.",
    "Der Text ist dicht, literarisch und voller Anspielungen. Wir besprechen danach Wendungen des gehobenen Stils, Metaphern und historische Schlüsselbegriffe, die man kennen muss, um deutsche Debatten wirklich zu verstehen."
  ],
  vocab:[
    ["die Wende","der politische Umbruch in der DDR 1989 und 1990","Nach der Wende hat sich ihr Leben völlig verändert."],
    ["die Wiedervereinigung","die Vereinigung von BRD und DDR am 3. Oktober 1990","Der Tag der Deutschen Einheit erinnert an die Wiedervereinigung."],
    ["der Mauerfall","die Öffnung der Berliner Mauer am 9. November 1989","Den Abend des Mauerfalls wird sie nie vergessen."],
    ["Ossi und Wessi","umgangssprachlich, oft ironisch: Menschen aus Ost- und Westdeutschland","Die Begriffe Ossi und Wessi hört man heute seltener."],
    ["die Mauer im Kopf","die mentale Trennung zwischen Ost und West, die geblieben ist","Manche sagen, die Mauer im Kopf stehe noch immer."],
    ["die Ostalgie","nostalgische Erinnerung an bestimmte Seiten des Lebens in der DDR","Ostalgie ist mehr als die Sehnsucht nach alten Produkten."],
    ["die Treuhand","die Behörde, die nach 1990 die DDR-Betriebe privatisierte","Die Arbeit der Treuhand ist bis heute umstritten."],
    ["der Umbruch","eine grundlegende, oft plötzliche Veränderung","Die neunziger Jahre waren eine Zeit des Umbruchs."],
    ["die Biografie mit Bruch","ein Lebenslauf, der durch ein Ereignis plötzlich die Richtung ändert","Viele Ostdeutsche haben eine Biografie mit Bruch."],
    ["sich etwas zu eigen machen","etwas als das Eigene übernehmen","Sie hat sich die neue Freiheit schnell zu eigen gemacht."],
    ["im Nachhinein","später, rückblickend","Im Nachhinein sieht vieles anders aus."],
    ["zwiespältig","mit widersprüchlichen Gefühlen","Ihr Verhältnis zur Vergangenheit ist zwiespältig."],
    ["Spuren hinterlassen","eine bleibende Wirkung haben","Die Teilung hat tiefe Spuren hinterlassen."],
    ["über etwas Gras wachsen lassen","warten, bis etwas vergessen ist","Über manches ist längst Gras gewachsen, über anderes nicht."]
  ],
  scene:"Hören Sie nun den Essay „Die Mauer im Kopf“. Er wird von zwei Stimmen gelesen: einer Erzählerin und einem Zeitzeugen, der seine Erinnerungen schildert.",
  speakers:{A:"Erzählerin",B:"Zeitzeuge"},
  dialogue:[
    ["A","Wer heute an der Bernauer Straße in Berlin steht, sieht nicht viel. Ein paar rostige Stahlstangen markieren den Verlauf, wo einst die Mauer stand. Touristen fotografieren, Schulklassen hören zu, Radfahrer fahren vorbei, ohne den Blick zu heben."],
    ["A","Achtundzwanzig Jahre lang teilte dieses Bauwerk eine Stadt, ein Land, unzählige Familien. Inzwischen ist es länger verschwunden, als es gestanden hat. Und doch fragen sich viele, ob es wirklich verschwunden ist."],
    ["B","Am Abend des neunten November war ich zweiundzwanzig. Ich war mit Freunden in einer Kneipe in Prenzlauer Berg, als jemand reinkam und rief: Die Grenze ist offen! Wir haben gelacht. Wir dachten, er sei betrunken."],
    ["B","Eine Stunde später stand ich an der Bornholmer Straße, in einer Menge, die einfach weiterschob. Irgendwann war ich drüben. Ich erinnere mich an einen fremden Mann, der mir eine Flasche Sekt in die Hand drückte und weinte."],
    ["A","Was folgte, war ein Umbruch, der in seiner Geschwindigkeit kaum zu fassen war. Binnen eines Jahres verschwand ein Staat. Mit ihm verschwanden Betriebe, Berufe, Gewissheiten."],
    ["B","Meine Mutter hat dreißig Jahre im selben Werk gearbeitet. Neunzehnhunderteinundneunzig wurde es von der Treuhand abgewickelt. Sie war zweiundfünfzig, und niemand wollte sie mehr. Im Nachhinein glaube ich, dass sie das nie verwunden hat."],
    ["A","Solche Biografien mit Bruch gibt es zu Millionen. Sie erklären, warum das Verhältnis vieler Ostdeutscher zur Einheit zwiespältig ist: dankbar für die Freiheit, aber gekränkt darüber, dass die eigene Lebensleistung plötzlich nichts mehr zu zählen schien."],
    ["A","Was man im Westen oft als Ostalgie belächelte, war selten Sehnsucht nach der Diktatur. Es war vielmehr der Wunsch, dass das eigene Leben nicht nachträglich für wertlos erklärt wird."],
    ["B","Ich habe mir die neue Freiheit schnell zu eigen gemacht. Ich bin gereist, habe studiert, lebe heute in Köln. Aber wenn Kollegen über den Osten reden wie über ein fremdes Land, merke ich, dass da noch etwas ist. Eine unsichtbare Linie."],
    ["A","Statistiken geben ihm recht. Noch immer liegen die Löhne im Osten unter denen im Westen, noch immer sind Ostdeutsche in Führungspositionen deutlich unterrepräsentiert. Über manches ist Gras gewachsen, über anderes nicht."],
    ["A","Und doch: Für die Generation, die nach dem Mauerfall geboren wurde, spielt die Herkunft oft kaum noch eine Rolle. Sie kennen die Teilung aus Geschichtsbüchern und aus den Erzählungen ihrer Eltern."],
    ["B","Meine Tochter fragt mich manchmal, wie das war. Ich erzähle ihr dann von jenem Abend an der Bornholmer Straße. Und sie hört zu wie bei einem Märchen, das zufällig wahr ist."],
    ["A","Vielleicht ist das die eigentliche Pointe der Geschichte: dass die Mauer im Kopf nicht mit einem Datum fällt, sondern mit Generationen. Langsam, leise, und ohne dass jemand eine Flasche Sekt öffnet."]
  ],
  points:[
    {title:"Gehobener Stil: Wortstellung und Wortwahl",
     say:["Dieser Essay ist in einem gehobenen, literarischen Stil geschrieben. Achten Sie auf Wörter wie einst, binnen, jener, unzählige. Im Alltag sagt man früher, innerhalb, dieser, sehr viele.",
          "Typisch ist auch die Voranstellung für Wirkung: Was folgte, war ein Umbruch. Statt: Danach kam ein Umbruch. Oder der Satzanfang mit Und doch, der einen Gedanken dramatisch wendet."],
     ex:[["wo einst die Mauer stand","where the Wall once stood"],["Binnen eines Jahres verschwand ein Staat.","Within a year a state disappeared."],["Was folgte, war ein Umbruch.","What followed was an upheaval."],["Und doch fragen sich viele …","And yet many ask themselves …"]]},
    {title:"Metaphern und feste Bilder",
     say:["Der Text arbeitet mit Bildern. Die Mauer im Kopf ist die zentrale Metapher: Die physische Grenze ist weg, die mentale nicht.",
          "Über etwas wächst Gras heißt: Es wird vergessen. Etwas nicht verwinden heißt: über einen Verlust nie hinwegkommen. Und die Pointe ist das Bild am Schluss: Die Mauer fällt nicht mit einem Datum, sondern mit Generationen.",
          "Gerade auf C2-Niveau lohnt es sich, solche Bilder aktiv zu verwenden, denn sie lassen Ihr Deutsch idiomatisch und präzise klingen."],
     ex:[["Über die Sache ist längst Gras gewachsen.","That matter has long been forgotten."],["Sie hat den Verlust nie verwunden.","She never got over the loss."],["Die Teilung hat tiefe Spuren hinterlassen.","The division left deep marks."]]},
    {title:"Nuancen der Haltung: belächeln, kränken, zwiespältig",
     say:["Achten Sie auf Wörter, die Gefühle sehr genau beschreiben. Belächeln heißt: über etwas leicht herablassend lächeln, es nicht ernst nehmen. Gekränkt sein heißt: emotional verletzt sein, oft durch mangelnde Anerkennung.",
          "Und zwiespältig beschreibt widersprüchliche Gefühle zugleich: dankbar und gekränkt. Diese Präzision unterscheidet ein sehr gutes von einem herausragenden Deutsch."],
     ex:[["Seine Sorgen wurden belächelt.","His worries were smiled at condescendingly."],["Sie war gekränkt, weil niemand ihre Arbeit würdigte.","She was hurt because no one appreciated her work."],["Ich habe ein zwiespältiges Verhältnis zu dieser Stadt.","I have mixed feelings about this city."]]}
  ],
  repeat:[
    ["Wo einst die Mauer stand, stehen heute Stahlstangen.","Where the Wall once stood, there are now steel rods."],
    ["Was folgte, war ein Umbruch.","What followed was an upheaval."],
    ["Im Nachhinein sieht vieles anders aus.","In hindsight, much looks different."],
    ["Sie hat das nie verwunden.","She never got over it."],
    ["Ihr Verhältnis zur Einheit ist zwiespältig.","Her relationship to unity is ambivalent."],
    ["Über manches ist Gras gewachsen, über anderes nicht.","Some things have been forgotten, others not."],
    ["Die Teilung hat tiefe Spuren hinterlassen.","The division has left deep marks."],
    ["Und doch stellt sich die Frage, ob sie wirklich verschwunden ist.","And yet the question is whether it has really disappeared."]
  ],
  outro:[
    "Ich danke Ihnen für Ihre Aufmerksamkeit. Sie haben heute einen anspruchsvollen literarischen Text gehört und Elemente des gehobenen Stils, zentrale Metaphern und präzise Gefühlswörter kennengelernt.",
    "Zur Übung: Beschreiben Sie in fünf Sätzen laut ein Ereignis, das Ihr Land oder Ihre Familie geprägt hat. Verwenden Sie mindestens ein Bild aus dieser Stunde. Danach können Sie im Quiz Ihr Verständnis überprüfen."
  ],
  quiz:[
    {q:"Wie reagierten der Zeitzeuge und seine Freunde zuerst auf die Nachricht von der offenen Grenze?",o:["Sie liefen sofort los","Sie lachten und hielten den Boten für betrunken","Sie riefen ihre Familien an"],a:1,why:"Wir haben gelacht. Wir dachten, er sei betrunken."},
    {q:"Was geschah mit dem Werk der Mutter?",o:["Es wurde modernisiert","Es wurde von der Treuhand abgewickelt","Es zog nach Westdeutschland"],a:1,why:"Neunzehnhunderteinundneunzig wurde es von der Treuhand abgewickelt."},
    {q:"Was war „Ostalgie“ laut Essay meist?",o:["Sehnsucht nach der Diktatur","Der Wunsch, dass das eigene Leben nicht für wertlos erklärt wird","Interesse an alten Autos"],a:1,why:"Es war vielmehr der Wunsch, dass das eigene Leben nicht nachträglich für wertlos erklärt wird."},
    {q:"Was bedeutet „Über die Sache ist Gras gewachsen“?",o:["Die Sache ist vergessen","Die Sache wächst weiter","Die Sache ist gelöst worden"],a:0,why:"Über etwas wächst Gras: Es wird vergessen."},
    {q:"Was ist die Pointe am Ende des Essays?",o:["Die Mauer wird wieder aufgebaut","Die Mauer im Kopf fällt nicht mit einem Datum, sondern mit Generationen","Es gibt keine Unterschiede mehr"],a:1,why:"Dass die Mauer im Kopf nicht mit einem Datum fällt, sondern mit Generationen."},
    {say:"Sagen Sie im gehobenen Stil: „Danach kam eine Zeit großer Veränderungen.“ Beginnen Sie mit: Was folgte, …",de:"Was folgte, war eine Zeit großer Veränderungen.",accept:["Was folgte, war ein Umbruch.","Was folgte, war eine Zeit des Umbruchs."]}
  ]
}

];

/* Turns a class into its spoken script: a list of lines grouped in sections.
   Line: {s: section index, who: "n" (narrator) | "t" (narrator speaking German) | "A" | "B" | "C" (speakers),
          text, lang: "en" | "de", en: translation shown in the transcript, gap: seconds to repeat after it, rate} */
const AC_LEVELS=["A1","A2","B1","B2","C1","C2"];
function acBuild(c){
  const L=AC_LEVELS.indexOf(c.level), en=L<=2, nl=en?"en":"de";
  const T=en?{intro:"Introduction",vocab:"Key words",listen:"Listen",line:"Line by line",spot:"Spotlight",rep:"Listen and repeat",again:"Listen again",end:"Summary"}
            :{intro:"Einführung",vocab:"Wortschatz",listen:"Hören",line:"Satz für Satz",spot:"Im Fokus",rep:"Nachsprechen",again:"Noch einmal hören",end:"Zusammenfassung"};
  const S=[], lines=[];
  const sec=t=>{ S.push(t); return S.length-1; };
  const add=(s,who,text,lang,o)=>lines.push(Object.assign({s,who,text,lang},o||{}));
  const gapFor=t=>Math.round((1.2+t.length/12)*10)/10; // time to say it back
  let s=sec(T.intro); c.intro.forEach(t=>add(s,"n",t,nl));
  s=sec(T.vocab);
  add(s,"n",en?"First, the key words. Repeat each word after me in the pause.":"Zuerst der Wortschatz. Sprechen Sie jedes Wort in der Pause nach.",nl);
  c.vocab.forEach(([de,mean,ex])=>{ add(s,"t",de,"de",{gap:gapFor(de)}); add(s,"n",mean,nl); add(s,"t",ex,"de",{gap:L<=1?gapFor(ex)*0.8:0}); });
  const slow=L<=1?0.85:L<=2?0.92:1;
  s=sec(T.listen); add(s,"n",c.scene,nl);
  if(L<=2) add(s,"n",en?"Don't worry if you don't understand everything the first time. Just listen.":"",nl);
  c.dialogue.forEach(([k,de,tr])=>add(s,k,de,"de",{en:tr||"",rate:slow}));
  if(L<=2){
    s=sec(T.line); add(s,"n","Now let's go through it line by line, with the English.","en");
    c.dialogue.forEach(([k,de,tr])=>{ add(s,k,de,"de",{rate:slow}); if(tr) add(s,"n",tr,"en"); });
  }
  if(c.kind==="grammar") return acBuildGrammar(c,L,en,nl,T,S,lines,sec,add,gapFor,slow);
  s=sec(T.spot);
  c.points.forEach(p=>{ p.say.forEach(t=>add(s,"n",t,nl)); p.ex.forEach(([de,tr])=>{ add(s,"t",de,"de",{en:tr,gap:L<=2?gapFor(de)*0.8:0}); if(L<=1) add(s,"n",tr,"en"); }); });
  s=sec(T.rep);
  add(s,"n",en?"Now it's your turn to speak. Listen, then say each sentence out loud in the pause. You'll hear it once more to check.":"Jetzt sind Sie dran. Hören Sie zu und sprechen Sie jeden Satz in der Pause laut nach. Danach hören Sie ihn noch einmal zur Kontrolle.",nl);
  c.repeat.forEach(([de,tr])=>{ add(s,"t",de,"de",{en:tr,gap:gapFor(de)}); add(s,"t",de,"de",{en:tr,gap:0.8}); });
  s=sec(T.again);
  add(s,"n",en?"Now listen to the conversation one more time, at normal speed. You'll understand much more now.":"Hören Sie den Text jetzt noch einmal. Sie werden jetzt viel mehr verstehen.",nl);
  c.dialogue.forEach(([k,de,tr])=>add(s,k,de,"de",{en:tr||""}));
  s=sec(T.end); c.outro.forEach(t=>add(s,"n",t,nl));
  return {sections:S, lines:lines.filter(l=>l.text)};
}
// Grammar classes: rule → listen and decide (meaning depends on the form) → say it yourself → repeat → scene again.
function acBuildGrammar(c,L,en,nl,T,S,lines,sec,add,gapFor,slow){
  const G=en?{rule:"The rule",decide:"Listen and decide",produce:"Your turn",review:"Review"}:{rule:"Die Regel",decide:"Hören und entscheiden",produce:"Selbst sprechen",review:"Wiederholung"};
  let s=sec(G.rule);
  c.points.forEach(p=>{ p.say.forEach(t=>add(s,"n",t,nl)); p.ex.forEach(([de,tr])=>{ add(s,"t",de,"de",{en:tr,gap:L<=2?gapFor(de)*0.8:0}); if(L<=1) add(s,"n",tr,"en"); }); });
  if(c.decide&&c.decide.length){
    s=sec(G.decide); add(s,"n",c.decideIntro||"",nl);
    c.decide.forEach(([de,ans])=>{ add(s,"t",de,"de",{gap:2.5,think:true}); add(s,"n",ans,nl); });
  }
  if(c.produce&&c.produce.length){
    s=sec(G.produce); add(s,"n",c.produceIntro||"",nl);
    c.produce.forEach(([cue,de])=>{ add(s,"n",cue,/[äöüß„]/.test(cue)||!en?"de":"en",{gap:Math.round((2+de.length/11)*10)/10}); add(s,"t",de,"de",{gap:gapFor(de)*0.7}); });
  }
  s=sec(T.rep);
  add(s,"n",en?"Now listen and repeat each sentence out loud in the pause.":"Hören Sie zu und sprechen Sie jeden Satz in der Pause laut nach.",nl);
  c.repeat.forEach(([de,tr])=>{ add(s,"t",de,"de",{en:tr,gap:gapFor(de)}); add(s,"t",de,"de",{en:tr,gap:0.8}); });
  s=sec(G.review);
  add(s,"n",en?"Let's review the rule. Say each example after me.":"Wiederholen wir die Regel. Sprechen Sie jedes Beispiel nach.",nl);
  c.points.forEach(p=>p.ex.forEach(([de,tr])=>add(s,"t",de,"de",{en:tr,gap:gapFor(de)})));
  s=sec(T.again);
  add(s,"n",en?"Now listen to the scene once more. Listen for the grammar we practised.":"Hören Sie den Text jetzt noch einmal und achten Sie auf die Grammatik, die wir geübt haben.",nl);
  c.dialogue.forEach(([k,de,tr])=>add(s,k,de,"de",{en:tr||""}));
  s=sec(T.end); c.outro.forEach(t=>add(s,"n",t,nl));
  return {sections:S, lines:lines.filter(l=>l.text)};
}
// Estimated seconds at 1x: speech ~13.5 characters/s in German, ~15 in English, plus a short breath per line and the gaps.
function acSeconds(script, from){
  let t=0; script.lines.slice(from||0).forEach(l=>{ t+=l.text.length/(l.lang==="de"?13.5:15)/(l.rate||1)+0.45+(l.gap||0); });
  return t;
}
if (typeof module !== "undefined") module.exports = {AUDIO_CLASSES, acBuild, acSeconds, AC_LEVELS};
