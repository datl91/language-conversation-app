/* Audio classes: listen-along lessons, A1 to C2.
   Each class is compact data; the app turns it into a 10–20 minute spoken lesson (see acBuild below):
   Topic classes: intro → the grammar with examples of use → the scene → the scene again → key words → summary → optional quiz.
   Grammar classes (kind:"grammar", see grammar-classes.js) are fully passive and all in German:
   intro → the rule as a lesson in parts → the scene → "Im Gespräch" notes → key words → summary → quiz.

   The learner only listens; the quiz at the end is the only active part. There are no pauses to repeat after the voice.

   Everything a learner hears or reads is in simple German, at every level: short sentences and common words.
   Only the scene itself is at the level of the class. English is never spoken; it is kept next to the German
   and shown only when the learner asks for it.

   Fields
   - level, title (German), en (English title), topic
   - intro, scene, outro, points.say: narrator lines, each a German string or [German, English]
   - vocab: [German word or phrase, simple German explanation, German example sentence, English meaning (optional)]
   - speakers: {A:"Name", B:"Name", C:"Name"}
   - dialogue: [speaker key, German line, English translation (optional from B2)]
   - points: [{title, say:[narrator lines], ex:[[German, English], ...], use:[[a situation and what to say in it, English], ...]}]
   - quiz: {q, o:[options], a:index of the right option, why} or a spoken item {say:"prompt", de:"model answer", accept:[more answers]};
     en:{q, o, why} holds the English for "Explain in English" (o and why only where they differ from the German)
*/
const AUDIO_CLASSES = [

/* =============================== A1 =============================== */
{
  id:"a1-vorstellen", level:"A1", title:"Hallo, ich bin …", en:"Introducing yourself", topic:"People",
  intro:[
    ["Hallo und willkommen! Ich bin Frau Weber. Heute lernen Sie: Wie stelle ich mich vor?","Hello and welcome to your German audio class. I'm Frau Weber, and today we learn how to introduce yourself in German."],
    ["Sie sagen Ihren Namen, Ihr Land, Ihre Stadt und Ihren Beruf. Und Sie fragen andere Personen.","By the end of this class you can say your name, where you come from, where you live and what you do, and you can ask other people the same questions."],
    ["Hören Sie zu. Sie müssen noch nichts sagen. Los geht's!","Just listen. You don't have to say anything yet. Let's begin."]
  ],
  vocab:[
    ["Hallo","Das sagt man am Anfang. Es ist freundlich und informell.","Hallo, ich bin Lena.","Hello"],
    ["Guten Tag","Das sagt man am Tag. Es ist höflich.","Guten Tag, Frau Müller.","Good day, a polite hello"],
    ["Wie heißt du?","Sie fragen nach dem Namen. Sie sagen du.","Hallo, wie heißt du?","What's your name? (informal)"],
    ["Ich heiße …","So sagen Sie Ihren Namen.","Ich heiße Tom.","My name is …"],
    ["Woher kommst du?","Sie fragen nach dem Land oder nach der Stadt.","Woher kommst du, Tom?","Where are you from?"],
    ["Ich komme aus …","So sagen Sie Ihr Land.","Ich komme aus Irland.","I come from …"],
    ["Wo wohnst du?","Sie fragen: In welcher Stadt ist deine Wohnung?","Und wo wohnst du jetzt?","Where do you live?"],
    ["Ich wohne in …","So sagen Sie Ihre Stadt.","Ich wohne in Berlin.","I live in …"],
    ["Was machst du?","Sie fragen nach der Arbeit.","Was machst du beruflich?","What do you do?"],
    ["Ich bin Lehrerin","Mein Beruf: Ich arbeite in einer Schule. Ich bin eine Frau.","Ich bin Lehrerin von Beruf.","I am a teacher (a woman)"],
    ["Ich arbeite als …","So sagen Sie Ihren Beruf.","Ich arbeite als Koch.","I work as …"],
    ["Ich spreche …","So sagen Sie Ihre Sprachen.","Ich spreche Englisch und ein bisschen Deutsch.","I speak …"],
    ["Freut mich!","Sie treffen eine neue Person. Sie sind froh.","Freut mich, Tom!","Nice to meet you!"],
    ["Tschüss!","Das sagt man am Ende. Es ist informell.","Tschüss, bis morgen!","Bye!"]
  ],
  scene:["Jetzt hören Sie ein Gespräch. Heute ist der erste Tag im Deutschkurs in Berlin. Lena und Tom sitzen zusammen.","Now listen to a short conversation. It's the first day of a German course in Berlin. Lena and Tom sit next to each other."],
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
    {title:"Das Verb auf Position zwei",
     say:[["Wie baut man einen Satz? Das ist einfach. Das Verb steht immer auf Position zwei.","Let's look at how these sentences are built. In a German statement, the verb is always the second element."],
          ["Ich heiße Tom. Ich ist Position eins, heiße ist Position zwei. Bei der Frage ist es auch so: Wie heißt du? Wie ist Position eins, heißt ist Position zwei.","Ich heiße Tom. Ich comes first, heiße comes second. In a question with a question word, the question word comes first and the verb is again second: Wie heißt du?"]],
     ex:[["Ich komme aus Irland.","I come from Ireland."],["Woher kommst du?","Where do you come from?"],["Ich wohne in Berlin.","I live in Berlin."],["Wo wohnst du?","Where do you live?"]],
     use:[["Sie sind neu im Deutschkurs. Sie sagen: Ich heiße Anna. Ich komme aus Polen.","You are new in the German course. You say: My name is Anna. I come from Poland."],
          ["Sie möchten die Stadt wissen. Sie fragen: Wo wohnst du?","You want to know the city. You ask: Where do you live?"],
          ["Beginnt der Satz mit jetzt, kommt danach auch das Verb: Jetzt wohne ich in Berlin.","If the sentence starts with now, the verb still comes next: Now I live in Berlin."]]},
    {title:"Verben mit ich und du",
     say:[["Hören Sie jetzt das Ende von den Verben. Mit ich ist das Ende ein e. Mit du ist das Ende s t.","Now listen to the endings of the verbs. With ich, the verb ends in e. With du, the verb ends in s t."],
          ["Ich komme, du kommst. Ich wohne, du wohnst. Ich heiße, du heißt. Achtung, sein ist anders: ich bin, du bist.","Ich komme, du kommst. Ich wohne, du wohnst. Ich heiße, du heißt. Be careful, sein is irregular: ich bin, du bist."]],
     ex:[["ich komme, du kommst","I come, you come"],["ich wohne, du wohnst","I live, you live"],["ich spreche, du sprichst","I speak, you speak"],["ich bin, du bist","I am, you are"]],
     use:[["Sie sprechen über sich. Sie sagen: Ich wohne in Köln.","You talk about yourself. You say: I live in Cologne."],
          ["Sie fragen einen Freund: Wohnst du auch in Köln?","You ask a friend: Do you live in Cologne too?"],
          ["Auf einer Party fragen Sie: Was machst du? Die Antwort ist: Ich arbeite als Koch.","At a party you ask: What do you do? The answer is: I work as a cook."]]},
    {title:"Berufe ohne Artikel",
     say:[["Noch ein Tipp: Vor dem Beruf steht kein ein und kein eine. Man sagt: Ich bin Koch. Ich bin Lehrerin.","One more thing. When you say your job, you don't use a word like a or an. You simply say: Ich bin Koch. Ich bin Lehrerin."],
          ["Für Frauen hat der Beruf oft ein i n am Ende. Der Mann ist Lehrer. Die Frau ist Lehrerin.","Many jobs have a female form ending in i n. Lehrer is a male teacher, Lehrerin is a female teacher."]],
     ex:[["Ich bin Lehrer.","I'm a teacher (male)."],["Ich bin Lehrerin.","I'm a teacher (female)."],["Ich bin Ärztin.","I'm a doctor (female)."]],
     use:[["Jemand fragt: Was machst du beruflich? Ein Mann sagt: Ich bin Arzt. Eine Frau sagt: Ich bin Ärztin.","Someone asks: What do you do for a living? A man says: I'm a doctor. A woman says: I'm a doctor."],
          ["Sie sprechen über eine Freundin. Sie sagen: Sie ist Köchin.","You talk about a friend. You say: She is a cook."]]}
  ],
  outro:[
    ["Sehr gut! Sie können jetzt Ihren Namen, Ihr Land, Ihre Stadt und Ihren Beruf sagen. Und Sie können fragen: Wie heißt du? Woher kommst du? Wo wohnst du?","Wonderful. Today you learned how to say your name, where you come from, where you live and what you do, and how to ask: Wie heißt du? Woher kommst du? Wo wohnst du?"],
    ["Jetzt sind Sie dran: Sagen Sie laut vier Sätze über sich. Dann kommt das Quiz. Tschüss!","Try it now: introduce yourself out loud in four sentences. Then take the short quiz to check what you remember. Tschüss!"]
  ],
  quiz:[
    {"q":"Sie fragen nach dem Land. Was sagen Sie?","o":["Wo wohnst du?","Woher kommst du?","Wie heißt du?"],"a":1,"why":"Woher fragt nach dem Land. Wo wohnst du fragt nach der Wohnung.","en":{"q":"How do you ask someone where they come from?","why":"Woher means from where. Wo wohnst du asks where someone lives."}},
    {"q":"Wo wohnt Tom?","o":["In Kreuzberg","In Dublin","In Pankow"],"a":2,"why":"Tom sagt: Ich wohne auch in Berlin, aber in Pankow.","en":{"q":"Where does Tom live?","o":["In Kreuzberg","In Dublin","In Pankow"],"why":"Tom says: Ich wohne auch in Berlin, aber in Pankow."}},
    {"q":"Ergänzen Sie: Du ___ aus Spanien.","o":["komme","kommst","kommt"],"a":1,"why":"Mit du ist die Endung -st: du kommst.","en":{"q":"Complete: Du ___ aus Spanien.","why":"With du the verb ends in -st: du kommst."}},
    {"q":"Was ist Tom von Beruf?","o":["Lehrer","Koch","Arzt"],"a":1,"why":"Ich bin Koch. Ich arbeite in einem Restaurant.","en":{"q":"What is Tom's job?","o":["He's a teacher","He's a cook","He's a doctor"]}},
    {"q":"Welcher Satz ist richtig?","o":["Ich bin ein Lehrer.","Ich bin Lehrer.","Ich Lehrer bin."],"a":1,"why":"Vor Berufen steht kein Artikel: Ich bin Lehrer.","en":{"q":"Which sentence is correct?","why":"Jobs go without an article: Ich bin Lehrer."}},
    {"say":"Bilden Sie einen Satz: ich / wohnen / in Berlin","de":"Ich wohne in Berlin.","en":{"q":"Say in German: I live in Berlin."}}
  ]
},

{
  id:"a1-cafe", level:"A1", title:"Im Café", en:"Ordering in a café", topic:"Food & drink",
  intro:[
    ["Hallo! Schön, dass Sie wieder da sind. Ich bin Frau Weber. Heute gehen wir zusammen ins Café.","Hello and welcome back. I'm Frau Weber. Today we go to a café together."],
    ["Sie lernen: Wie bestelle ich Essen und Trinken? Was kostet das? Und wie bezahle ich?","You'll learn how to order something to drink and to eat, how to ask what something costs, and how to pay."],
    ["Hören Sie einfach in Ruhe zu. Los geht's!","Just listen and relax. Let's go!"]
  ],
  vocab:[
    ["der Kaffee","Ein Getränk. Es ist heiß und schwarz. Viele Leute trinken es am Morgen.","Ein Kaffee, bitte.","coffee"],
    ["der Tee","Ein heißes Getränk. Es gibt ihn grün oder schwarz.","Ich trinke gern Tee.","tea"],
    ["das Wasser","Ein Getränk ohne Farbe. Es ist gut, wenn man Durst hat.","Ein Wasser ohne Kohlensäure, bitte.","water"],
    ["der Kuchen","Er ist süß. Man isst ihn am Nachmittag oder am Geburtstag.","Der Kuchen ist sehr lecker.","cake"],
    ["das Brötchen","Ein kleines Brot. Viele Deutsche essen es am Morgen.","Ich nehme ein Brötchen mit Käse.","bread roll"],
    ["Ich möchte …","So sagt man höflich einen Wunsch.","Ich möchte einen Tee, bitte.","I would like …"],
    ["Ich nehme …","So bestellt man auch. Es ist kurz und normal.","Ich nehme den Apfelkuchen.","I'll have …"],
    ["mit Milch","Milch ist im Kaffee.","Einen Kaffee mit Milch, bitte.","with milk"],
    ["ohne Zucker","Im Kaffee oder im Tee ist kein Zucker.","Den Tee bitte ohne Zucker.","without sugar"],
    ["Was kostet das?","So fragt man nach dem Preis.","Entschuldigung, was kostet das?","How much is that?"],
    ["Das macht … Euro","So sagt die Kellnerin den Preis.","Das macht sieben Euro zwanzig.","That comes to … euros"],
    ["Zahlen, bitte!","Das sagt man am Ende. Man möchte bezahlen.","Entschuldigung, zahlen, bitte!","The bill, please!"],
    ["Stimmt so","Die Kellnerin bekommt etwas mehr Geld. Sie gibt nichts zurück.","Acht Euro. Stimmt so.","Keep the change"],
    ["lecker","Das Essen schmeckt sehr gut.","Der Kaffee ist lecker.","tasty, delicious"]
  ],
  scene:["Jetzt hören Sie ein Gespräch. Jonas ist in einem kleinen Café in Hamburg. Die Kellnerin kommt zu seinem Tisch.","Now listen. Jonas is in a small café in Hamburg. The waitress comes to his table."],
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
    {title:"Ich möchte und ich nehme",
     say:[["Zwei Sätze sind im Café sehr wichtig: Ich möchte und ich nehme. Beide sind freundlich und normal.","Two very useful phrases for ordering: Ich möchte, I would like, and ich nehme, I'll take. Both are polite and natural in a café."],
          ["Danach sagen Sie einfach das Essen oder das Getränk. Ich möchte einen Tee. Ich nehme ein Brötchen.","Just add what you want after them. Ich möchte einen Tee. Ich nehme ein Brötchen."]],
     ex:[["Ich möchte einen Kaffee.","I'd like a coffee."],["Ich nehme ein Wasser.","I'll have a water."],["Ich möchte zahlen.","I'd like to pay."]],
     use:[["Die Kellnerin fragt: Was möchten Sie trinken? Sie sagen: Ich möchte einen Tee, bitte.","The waitress asks: What would you like to drink? You say: I'd like a tea, please."],
          ["Sie lesen die Karte. Sie haben gewählt und sagen: Ich nehme den Apfelkuchen.","You read the menu. You have chosen and say: I'll have the apple cake."],
          ["Sie sind fertig und möchten bezahlen. Sie sagen: Ich möchte bitte zahlen.","You are finished and want to pay. You say: I'd like to pay, please."]]},
    {title:"Ein, eine, einen",
     say:[["Es heißt der Kaffee. Das Wort ist maskulin. Man sagt: Das ist ein Kaffee. Aber: Ich möchte einen Kaffee.","Did you notice? He says ein Kaffee on the menu, but Ich möchte einen Kaffee. That's because Kaffee is masculine: der Kaffee."],
          ["Nach möchte und nehme sagt man bei der-Wörtern einen. Bei die und das ändert sich nichts: eine Cola, ein Wasser.","After möchte and nehme, a masculine word changes ein to einen. Feminine and neuter words don't change: eine Cola, ein Wasser."]],
     ex:[["der Tee: Ich möchte einen Tee.","I'd like a tea."],["die Cola: Ich möchte eine Cola.","I'd like a cola."],["das Wasser: Ich möchte ein Wasser.","I'd like a water."]],
     use:[["Sie haben Hunger auf Kuchen. Es heißt der Kuchen. Sie sagen: Ich nehme einen Kuchen.","You feel like cake. It is der Kuchen. You say: I'll have a cake."],
          ["Sie haben Durst. Es heißt das Wasser. Sie sagen: Ich möchte ein Wasser.","You are thirsty. It is das Wasser. You say: I'd like a water."],
          ["Sie bestellen zwei Dinge: Ich möchte einen Kaffee und eine Suppe, bitte.","You order two things: I'd like a coffee and a soup, please."]]},
    {title:"Preise",
     say:[["Preise sind einfach. Zuerst sagt man die Euros, dann das Wort Euro, dann die Cents: drei Euro fünfzig, sieben Euro zwanzig.","Prices are easy: say the euros, then Euro, then the cents. Drei Euro fünfzig is three fifty. Sieben Euro zwanzig is seven twenty."],
          ["Sie geben etwas mehr Geld und sagen: Stimmt so. Dann ist der Rest für die Kellnerin. Das heißt Trinkgeld.","And when you pay a little more and say Stimmt so, the waiter keeps the rest as a tip."]],
     ex:[["zwei Euro achtzig","two euros eighty"],["vier Euro fünfzig","four euros fifty"],["zehn Euro","ten euros"]],
     use:[["Sie fragen: Was kostet der Tee? Die Kellnerin sagt: Der Tee kostet drei Euro fünfzig.","You ask: How much is the tea? The waitress says: The tea costs three euros fifty."],
          ["Die Kellnerin sagt: Das macht neun Euro. Sie geben zehn Euro und sagen: Stimmt so.","The waitress says: That's nine euros. You give ten euros and say: Keep the change."]]}
  ],
  outro:[
    ["Sehr gut! Jetzt können Sie im Café bestellen: Ich möchte einen Kaffee. Ich nehme ein Stück Kuchen. Was kostet das? Zahlen, bitte!","Sehr gut! Now you can order in a German café: Ich möchte einen Kaffee, ich nehme ein Stück Kuchen, was kostet das, and zahlen, bitte."],
    ["Gehen Sie bald in ein Café? Dann sprechen Sie Deutsch! Jetzt kommt das Quiz. Bis bald!","Next time you're in a café, try it in German. Now, if you like, take the quiz. Bis bald!"]
  ],
  quiz:[
    {"q":"Wie trinkt Jonas seinen Kaffee?","o":["Mit Milch und Zucker","Mit Milch, ohne Zucker","Ohne Milch und ohne Zucker"],"a":1,"why":"Mit Milch, aber ohne Zucker, bitte.","en":{"q":"How does Jonas take his coffee?","o":["With milk and sugar","With milk, without sugar","Black"]}},
    {"q":"Ergänzen Sie: Ich möchte ___ Tee. (der Tee)","o":["ein","eine","einen"],"a":2,"why":"Der Tee ist maskulin. Nach möchte sagt man einen Tee.","en":{"q":"Complete: Ich möchte ___ Tee. (der Tee)","why":"Tee is masculine, so after möchte it's einen."}},
    {"q":"Was kostet der Apfelkuchen?","o":["3,50 €","7,20 €","8,00 €"],"a":0,"why":"Ein Stück kostet drei Euro fünfzig.","en":{"q":"How much does the apple cake cost?","o":["€3.50","€7.20","€8.00"]}},
    {"q":"Sie möchten bezahlen. Was sagen Sie?","o":["Stimmt so!","Zahlen, bitte!","Bitte schön!"],"a":1,"why":"Zahlen, bitte! Dann kommt die Kellnerin mit der Rechnung.","en":{"q":"What do you say to ask for the bill?","why":"Zahlen, bitte! means the bill, please."}},
    {"q":"„Stimmt so“ bedeutet:","o":["Das ist falsch.","Der Rest ist Trinkgeld für Sie.","Ich möchte nichts mehr."],"a":1,"why":"Das sagt man beim Bezahlen. Sie bekommen kein Geld zurück.","en":{"q":"What does 'Stimmt so' mean?","o":["That's wrong","Keep the change","That's all"],"why":"You say it when you pay and the rest is a tip."}},
    {"say":"Bestellen Sie höflich mit Ich möchte und bitte: Wasser","de":"Ich möchte ein Wasser, bitte.","accept":["Ein Wasser, bitte.","Ich nehme ein Wasser, bitte."],"en":{"q":"Say in German: I'd like a water, please."}}
  ]
},

/* =============================== A2 =============================== */
{
  id:"a2-wochenende", level:"A2", title:"Mein Wochenende", en:"Talking about your weekend (the Perfekt)", topic:"Free time",
  intro:[
    ["Hallo und willkommen! Ich bin Frau Weber.","Hallo! Welcome to your A2 audio class. I'm Frau Weber."],
    ["Am Montag fragen viele Leute: Wie war dein Wochenende? Heute lernen Sie die Antwort. Dafür brauchen Sie das Perfekt. So sprechen wir über die Vergangenheit.","On Monday morning, Germans love to ask: Wie war dein Wochenende? How was your weekend? Today you'll learn to answer that question, using the past tense people actually speak: the Perfekt."],
    ["Hören Sie einfach zu. Am Ende können Sie von Ihrem Wochenende erzählen.","Just listen, and by the end you'll be able to tell a short story about your weekend."]
  ],
  vocab:[
    ["das Wochenende","Samstag und Sonntag. Viele Leute arbeiten dann nicht.","Wie war dein Wochenende?","the weekend"],
    ["am Samstag","Der Tag nach Freitag.","Am Samstag habe ich lange geschlafen.","on Saturday"],
    ["am Sonntag","Der Tag nach Samstag.","Am Sonntag bin ich gewandert.","on Sunday"],
    ["ausschlafen","Lange schlafen, bis man nicht mehr müde ist.","Ich habe endlich ausgeschlafen.","to sleep in"],
    ["Freunde treffen","Mit Freunden zusammen sein.","Ich habe Freunde getroffen.","to meet friends"],
    ["kochen","Essen warm machen, zum Beispiel eine Suppe.","Wir haben zusammen gekocht.","to cook"],
    ["wandern","Lange zu Fuß gehen, zum Beispiel in den Bergen.","Wir sind in den Bergen gewandert.","to hike"],
    ["ins Kino gehen","Einen Film sehen, aber nicht zu Hause.","Am Abend bin ich ins Kino gegangen.","to go to the cinema"],
    ["fahren","Mit dem Auto, dem Zug oder dem Fahrrad reisen.","Wir sind mit dem Fahrrad zum See gefahren.","to drive, to ride, to go by vehicle"],
    ["entspannt","Ruhig, ohne Stress.","Das Wochenende war sehr entspannt.","relaxed"],
    ["anstrengend","Es macht müde und kostet viel Kraft.","Die Wanderung war anstrengend.","exhausting"],
    ["leider","Das sagt man, wenn etwas nicht schön ist.","Leider hat es geregnet.","unfortunately"],
    ["danach","Später, nach dieser Sache.","Danach haben wir Pizza gegessen.","after that"],
    ["Und du?","So fragt man zurück.","Ich war zu Hause. Und du?","And you?"]
  ],
  scene:["Jetzt hören Sie Sara und Mehmet. Sie arbeiten zusammen. Es ist Montagmorgen und sie sind in der Küche im Büro.","Listen to two colleagues, Sara and Mehmet, in the office kitchen on Monday morning."],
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
    {title:"Das Perfekt mit haben",
     say:[["Beim Sprechen über die Vergangenheit benutzt man meistens das Perfekt. Es hat zwei Teile. Haben oder sein steht auf Position zwei. Das Partizip steht am Ende.","When Germans talk about the past, they mostly use the Perfekt. It has two parts: a form of haben, or sein, in position two, and a past participle at the very end of the sentence."],
          ["Ich habe Freunde getroffen. Habe steht auf Position zwei, getroffen steht am Ende. Viele Partizipien beginnen mit g e und enden mit t: machen, gemacht. Kochen, gekocht. Spielen, gespielt.","Ich habe Freunde getroffen. Habe is in position two, getroffen is at the end. Many participles start with g e and end with t: machen becomes gemacht, kochen becomes gekocht, spielen becomes gespielt."]],
     ex:[["Ich habe gekocht.","I cooked."],["Wir haben Spiele gespielt.","We played games."],["Was hast du gemacht?","What did you do?"],["Ich habe ein Buch gelesen.","I read a book."]],
     use:[["Es ist Montag. Eine Kollegin fragt: Was hast du am Wochenende gemacht? Sie sagen: Ich habe Freunde getroffen.","It's Monday. A colleague asks: What did you do at the weekend? You say: I met friends."],
          ["Sie erzählen vom Abend: Wir haben zusammen gekocht und einen Film gesehen.","You talk about the evening: We cooked together and watched a film."],
          ["Sie haben etwas nicht gemacht. Sie sagen: Ich habe nicht gearbeitet.","You did not do something. You say: I didn't work."]]},
    {title:"Das Perfekt mit sein",
     say:[["Manche Verben brauchen sein. Das sind oft Verben mit Bewegung: Man geht von einem Ort zu einem anderen Ort. Zum Beispiel gehen, fahren, wandern, fliegen und kommen.","Some verbs use sein instead of haben. These are mostly verbs of movement from one place to another: gehen, fahren, wandern, fliegen, kommen."],
          ["Ich bin ins Kino gegangen. Wir sind gewandert. Er ist in die Berge gefahren.","Ich bin ins Kino gegangen. Wir sind gewandert. Er ist in die Berge gefahren."]],
     ex:[["Ich bin ins Kino gegangen.","I went to the cinema."],["Wir sind gewandert.","We hiked."],["Sie ist nach Berlin gefahren.","She went to Berlin."]],
     use:[["Sie erzählen von einer Reise: Wir sind nach Italien gefahren.","You talk about a trip: We went to Italy."],
          ["Jemand fragt: Wann bist du nach Hause gekommen? Sie sagen: Ich bin um elf Uhr gekommen.","Someone asks: When did you come home? You say: I came at eleven."],
          ["Auch bleiben braucht sein, aber hier gibt es keine Bewegung: Am Sonntag bin ich zu Hause geblieben.","Bleiben also takes sein, although there is no movement: On Sunday I stayed at home."]]},
    {title:"Zuerst die Zeit, dann das Verb",
     say:[["Hören Sie diesen Satz: Am Samstag bin ich in die Berge gefahren. Zuerst kommt die Zeit. Dann kommt das Verb. Danach kommt ich.","Listen to this sentence: Am Samstag bin ich in die Berge gefahren. The time comes first, so the verb comes second and ich comes after the verb."],
          ["Das Verb bleibt also auf Position zwei. So klingt eine Geschichte ganz natürlich.","This is the verb-second rule again. Starting with a time expression sounds very natural when you tell a story."]],
     ex:[["Am Sonntag habe ich ausgeschlafen.","On Sunday I slept in."],["Danach haben wir Pizza gegessen.","After that we ate pizza."],["Am Abend bin ich ins Kino gegangen.","In the evening I went to the cinema."]],
     use:[["Sie erzählen von Ihrem Samstag: Am Morgen habe ich eingekauft. Danach bin ich nach Hause gegangen.","You talk about your Saturday: In the morning I went shopping. After that I went home."],
          ["Vergleichen Sie: Ich habe am Sonntag gelesen. Am Sonntag habe ich gelesen. Beide Sätze sind richtig.","Compare: I read on Sunday. On Sunday I read. Both sentences are correct."]]}
  ],
  outro:[
    ["Super gemacht! Sie kennen jetzt das Perfekt. Haben oder sein steht auf Position zwei, das Partizip steht am Ende. Bei Bewegung, zum Beispiel bei gehen und fahren, benutzt man sein.","Super gemacht! You now know the Perfekt: haben or sein in position two, and the participle at the end. With movement, like gehen or fahren, use sein."],
    ["Ihre Aufgabe: Sagen Sie laut drei Sätze über Ihr Wochenende. Am Samstag habe ich … Am Sonntag bin ich … Dann kommt das Quiz. Bis zum nächsten Mal!","Your task: say three sentences about your last weekend, out loud. Am Samstag habe ich … Am Sonntag bin ich … Then take the quiz. Bis zum nächsten Mal!"]
  ],
  quiz:[
    {"q":"Was hat Mehmet am Samstag gemacht?","o":["Er ist ins Kino gegangen.","Er ist in den Bergen gewandert.","Er hat mit Freunden gekocht."],"a":1,"why":"Am Samstag bin ich mit meinem Bruder in die Berge gefahren. Wir sind fünf Stunden gewandert.","en":{"q":"What did Mehmet do on Saturday?","o":["He went to the cinema","He went hiking in the mountains","He cooked with friends"]}},
    {"q":"Ergänzen Sie: Ich ___ ins Kino gegangen.","o":["habe","bin","war"],"a":1,"why":"Gehen ist eine Bewegung. Darum sagt man: ich bin gegangen.","en":{"q":"Complete: Ich ___ ins Kino gegangen.","why":"Gehen is movement, so it takes sein: ich bin gegangen."}},
    {"q":"Ergänzen Sie: Wir haben Lasagne ___.","o":["gekocht","kochen","gekochen"],"a":0,"why":"Das Partizip von kochen ist gekocht.","en":{"q":"Complete: Wir haben Lasagne ___.","why":"Kochen → gekocht."}},
    {"q":"Welchen Film hat Sara gesehen?","o":["Eine Komödie aus Frankreich","Einen Krimi aus Amerika","Ein Drama aus Deutschland"],"a":0,"why":"Eine Komödie aus Frankreich.","en":{"q":"What did Sara see at the cinema?","o":["A French comedy","An American thriller","A German drama"]}},
    {"q":"Welcher Satz ist richtig?","o":["Am Sonntag ich habe gelesen.","Am Sonntag habe ich gelesen.","Am Sonntag habe gelesen ich."],"a":1,"why":"Das Verb steht auf Position zwei, dann kommt das Subjekt.","en":{"q":"Which word order is correct?","why":"The verb is in position two, then the subject: Am Sonntag habe ich gelesen."}},
    {"say":"Fragen Sie im Perfekt: was / du / machen","de":"Was hast du gemacht?","en":{"q":"Say in German: What did you do?"}}
  ]
},

{
  id:"a2-arzt", level:"A2", title:"Beim Arzt", en:"At the doctor's", topic:"Health",
  intro:[
    ["Hallo, ich bin Frau Weber. Herzlich willkommen! Heute gehen wir zum Arzt. Das macht keinen Spaß, aber es ist manchmal wichtig.","Hello, I'm Frau Weber, and welcome to today's class. Today's topic is something nobody likes, but everybody needs: going to the doctor."],
    ["Sie lernen: Wie mache ich einen Termin? Wie sage ich, was wehtut? Was fragt der Arzt? Und Sie lernen Wörter für die Apotheke.","You'll learn how to make an appointment, how to say what hurts, how to understand the doctor's questions, and some important words for the pharmacy."],
    ["Machen Sie es sich bequem und hören Sie in Ruhe zu.","Get comfortable and just listen."]
  ],
  vocab:[
    ["der Termin","Ein fester Tag und eine feste Uhrzeit für ein Treffen.","Ich möchte einen Termin machen.","appointment"],
    ["die Praxis","Hier arbeitet der Arzt.","Die Praxis öffnet um acht Uhr.","the doctor's office"],
    ["krank","Nicht gesund.","Ich bin seit gestern krank.","ill, sick"],
    ["Mir tut … weh","So sagt man, wo man Schmerzen hat.","Mir tut der Kopf weh.","My … hurts"],
    ["die Kopfschmerzen","Der Kopf tut weh.","Ich habe starke Kopfschmerzen.","headache"],
    ["der Hals","Der Teil vom Körper zwischen Kopf und Schultern.","Mein Hals tut weh.","throat, neck"],
    ["das Fieber","Der Körper ist zu heiß, zum Beispiel neununddreißig Grad.","Ich habe Fieber, achtunddreißig Grad.","fever"],
    ["husten","Luft kommt laut aus dem Mund, zum Beispiel wenn man krank ist.","Ich huste die ganze Nacht.","to cough"],
    ["seit","Es hat früher begonnen und ist jetzt noch so.","Seit drei Tagen habe ich Husten.","since, for"],
    ["die Versichertenkarte","Eine Karte von der Krankenkasse. Man zeigt sie beim Arzt.","Haben Sie Ihre Versichertenkarte dabei?","health insurance card"],
    ["das Rezept","Ein Papier vom Arzt. Damit bekommt man Medikamente.","Ich gebe Ihnen ein Rezept.","prescription"],
    ["die Apotheke","Ein Geschäft für Medikamente.","Die Apotheke ist gleich um die Ecke.","pharmacy"],
    ["die Tablette","Ein kleines Medikament. Man nimmt es mit Wasser.","Nehmen Sie dreimal täglich eine Tablette.","pill, tablet"],
    ["Gute Besserung!","Das wünscht man einer kranken Person.","Gute Besserung und schönes Wochenende!","Get well soon!"]
  ],
  scene:["Zuerst ruft Julia in der Praxis an. Danach spricht sie mit dem Arzt. Er heißt Doktor Braun.","First, Julia calls the doctor's office. Then we hear her conversation with the doctor, Doktor Braun."],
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
    {title:"Was tut weh?",
     say:[["Es gibt zwei einfache Wege. Der erste Weg: Mir tut der Kopf weh. Tun mehrere Dinge weh? Dann sagt man: Mir tun die Füße weh.","There are two easy ways to say what hurts. First: Mir tut … weh. Mir tut der Kopf weh, my head hurts. If more than one thing hurts, say tun: Mir tun die Füße weh."],
          ["Der zweite Weg ist ein Wort mit Schmerzen: Kopfschmerzen, Bauchschmerzen, Halsschmerzen. Man sagt: Ich habe Kopfschmerzen.","Second: use a word with Schmerzen, pains. Kopfschmerzen, headache. Bauchschmerzen, stomach ache. Halsschmerzen, sore throat. Ich habe Kopfschmerzen."]],
     ex:[["Mir tut der Rücken weh.","My back hurts."],["Mir tun die Augen weh.","My eyes hurt."],["Ich habe Bauchschmerzen.","I have a stomach ache."],["Ich habe Halsschmerzen.","I have a sore throat."]],
     use:[["Der Arzt fragt: Was fehlt Ihnen? Sie sagen: Mir tut der Bauch weh.","The doctor asks: What's wrong? You say: My stomach hurts."],
          ["Sie sind lange gelaufen. Sie sagen: Mir tun die Füße weh.","You have walked a long way. You say: My feet hurt."],
          ["In der Apotheke sagen Sie: Ich habe Kopfschmerzen. Haben Sie Tabletten?","At the pharmacy you say: I have a headache. Do you have any tablets?"]]},
    {title:"Seit",
     say:[["Etwas hat früher begonnen und ist jetzt noch so. Dann benutzt man seit. Das Verb steht im Präsens.","Seit means both since and for. And notice: German uses the present tense with seit, not the past."],
          ["Seit drei Tagen habe ich Husten. Das heißt: Der Husten hat vor drei Tagen begonnen. Ich habe ihn heute immer noch.","Seit drei Tagen habe ich Husten means I have had a cough for three days. Literally: since three days I have a cough."]],
     ex:[["Seit gestern habe ich Fieber.","I've had a fever since yesterday."],["Ich bin seit Montag krank.","I've been ill since Monday."],["Seit einer Woche huste ich.","I've been coughing for a week."]],
     use:[["Der Arzt fragt: Seit wann haben Sie Fieber? Sie sagen: Seit gestern Abend.","The doctor asks: How long have you had a fever? You say: Since yesterday evening."],
          ["Auch im Alltag hört man seit: Ich lerne seit einem Jahr Deutsch.","You also hear seit in everyday life: I've been learning German for a year."]]},
    {title:"Was sagt der Arzt?",
     say:[["Der Arzt sagt höflich, was Sie machen sollen. Zuerst kommt das Verb, dann Sie: Nehmen Sie eine Tablette. Bleiben Sie im Bett. Trinken Sie viel Tee.","The doctor gives instructions with the polite imperative: the verb first, then Sie. Nehmen Sie eine Tablette. Bleiben Sie im Bett. Trinken Sie viel Tee."],
          ["Das Verb steht am Anfang und danach kommt Sie? Dann sollen Sie meistens etwas machen.","When you hear a verb at the start followed by Sie, it's usually an instruction."]],
     ex:[["Nehmen Sie dreimal täglich eine Tablette.","Take one tablet three times a day."],["Bleiben Sie zu Hause.","Stay at home."],["Kommen Sie nächste Woche wieder.","Come back next week."]],
     use:[["Sie haben Husten. Der Arzt sagt: Trinken Sie viel Wasser.","You have a cough. The doctor says: Drink a lot of water."],
          ["Sie sind sehr müde. Der Arzt sagt: Schlafen Sie viel und arbeiten Sie nicht.","You are very tired. The doctor says: Sleep a lot and don't work."],
          ["Auch auf der Straße hört man diese Form: Gehen Sie hier links.","You also hear this form in the street: Turn left here."]]}
  ],
  outro:[
    ["Sehr gut! Sie können jetzt in der Praxis anrufen und einen Termin machen. Sie können sagen: Mir tut der Hals weh. Oder: Ich habe Fieber. Und Sie verstehen: Nehmen Sie eine Tablette.","Very good! Now you can call the Praxis, ask for a Termin, say Mir tut der Hals weh or Ich habe Fieber, and understand instructions like Nehmen Sie eine Tablette."],
    ["Hoffentlich bleiben Sie gesund! Jetzt kommt das Quiz. Bis zum nächsten Mal!","I hope you won't need it soon! Take the quiz now if you like. Gute Besserung, and see you next time!"]
  ],
  quiz:[
    {"q":"Was hat Julia?","o":["Bauchschmerzen und Fieber","Halsschmerzen, Kopfschmerzen und Fieber","Rückenschmerzen"],"a":1,"why":"Mir tut der Hals weh, und ich habe Kopfschmerzen … seit gestern habe ich auch Fieber.","en":{"q":"What are Julia's symptoms?","o":["Stomach ache and fever","Sore throat, headache and fever","Back pain"]}},
    {"q":"Wie oft soll sie die Tabletten nehmen?","o":["Einmal am Tag","Zweimal am Tag","Dreimal am Tag"],"a":2,"why":"Nehmen Sie dreimal täglich eine Tablette.","en":{"q":"How often should she take the tablets?","o":["Once a day","Twice a day","Three times a day"]}},
    {"q":"Ergänzen Sie: Mir ___ die Füße weh.","o":["tut","tun","habe"],"a":1,"why":"Die Füße sind Plural. Darum sagt man tun.","en":{"q":"Complete: Mir ___ die Füße weh.","why":"Füße is plural, so tun."}},
    {"q":"„Seit drei Tagen habe ich Husten“ bedeutet:","o":["Der Husten war vor drei Tagen, jetzt ist er weg.","Der Husten hat vor drei Tagen begonnen und ist noch da.","Der Husten kommt in drei Tagen."],"a":1,"why":"Seit und Präsens: Es hat früher begonnen und ist jetzt noch so.","en":{"q":"'Seit drei Tagen habe ich Husten' means…","o":["I had a cough three days ago","I've had a cough for three days","I'll have a cough in three days"],"why":"Seit + present tense = something that started in the past and is still true."}},
    {"q":"Wo bekommt Julia ihre Krankmeldung?","o":["In der Apotheke","Vorne an der Anmeldung","Von ihrem Chef"],"a":1,"why":"Die bekommen Sie vorne an der Anmeldung.","en":{"q":"Where does Julia get her sick note?","o":["At the pharmacy","At the front desk","From her boss"]}},
    {"say":"Was tut weh? Bilden Sie einen Satz: mir / wehtun / der Kopf","de":"Mir tut der Kopf weh.","accept":["Ich habe Kopfschmerzen."],"en":{"q":"Say in German: My head hurts."}}
  ]
},

/* =============================== B1 =============================== */
{
  id:"b1-wohnung", level:"B1", title:"Wohnungssuche in der Stadt", en:"Finding a flat", topic:"Housing",
  intro:[
    ["Hallo und herzlich willkommen! Ich bin Frau Weber.","Hello and welcome to your B1 class. I'm Frau Weber."],
    ["In deutschen Städten ist es schwer, eine Wohnung zu finden. Dafür braucht man besondere Wörter: Kaltmiete, Nebenkosten, Kaution. Heute sehen wir uns zusammen eine Wohnung an. Das nennt man Wohnungsbesichtigung.","Finding a flat in a German city is famously hard, and the vocabulary is very specific: Kaltmiete, Nebenkosten, Kaution. Today we go to a flat viewing, a Wohnungsbesichtigung, together."],
    ["Wir üben auch Sätze mit weil, dass und ob. Damit können Sie Gründe nennen und höflich fragen. Fangen wir an!","We'll also practise subordinate clauses with weil, dass and ob, which you need to give reasons and ask polite questions. Let's start."]
  ],
  vocab:[
    ["die Wohnungsbesichtigung","Man trifft den Vermieter und sieht sich eine Wohnung an.","Die Wohnungsbesichtigung ist am Dienstag um achtzehn Uhr.","flat viewing"],
    ["der Vermieter","Ihm gehört die Wohnung. Man bezahlt ihm die Miete.","Der Vermieter wohnt im selben Haus.","landlord"],
    ["die Kaltmiete","Die Miete nur für die Wohnung, ohne Heizung und Wasser.","Die Kaltmiete beträgt achthundert Euro.","rent without heating and utilities"],
    ["die Nebenkosten","Das Geld für Heizung, Wasser und Müll.","Die Nebenkosten sind ziemlich hoch.","utilities, service charges"],
    ["die Warmmiete","Die ganze Miete: Kaltmiete und Nebenkosten zusammen.","Die Warmmiete liegt bei neunhundertfünfzig Euro.","total rent including heating and utilities"],
    ["die Kaution","Geld für den Vermieter als Sicherheit. Beim Auszug bekommt man es meistens zurück.","Die Kaution beträgt drei Monatsmieten.","deposit"],
    ["möbliert","In der Wohnung stehen schon Möbel.","Die Wohnung ist teilweise möbliert.","furnished"],
    ["die Einbauküche","Eine Küche, die fest in der Wohnung ist, mit Schränken und Herd.","Gibt es eine Einbauküche?","fitted kitchen"],
    ["der Altbau","Ein altes Haus, meistens von vor neunzehnhundertfünfundvierzig.","Ich liebe die hohen Decken im Altbau.","old building, typically before 1945"],
    ["hell","Es gibt viel Licht.","Das Wohnzimmer ist sehr hell.","bright, light"],
    ["ruhig","Man hört keinen Lärm.","Das Schlafzimmer liegt ruhig zum Hof.","quiet"],
    ["einziehen","In eine neue Wohnung ziehen.","Wann kann ich einziehen?","to move in"],
    ["die Unterlagen","Wichtige Papiere, zum Beispiel vom Arbeitgeber.","Bitte schicken Sie mir Ihre Unterlagen per E-Mail.","documents"],
    ["der Mietvertrag","Das Papier, das Mieter und Vermieter unterschreiben.","Wir unterschreiben den Mietvertrag nächste Woche.","rental contract, lease"]
  ],
  scene:["Jetzt hören Sie ein Gespräch. Clara sieht sich eine Wohnung mit zwei Zimmern in Leipzig an. Der Vermieter, Herr Wagner, zeigt ihr alles.","Listen. Clara is viewing a two-room flat in Leipzig. The landlord, Herr Wagner, shows her around."],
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
    {title:"Weil und dass: das Verb am Ende",
     say:[["Mit weil nennt man einen Grund. Mit dass sagt man, was man denkt, hofft oder weiß. Beide Wörter beginnen einen Nebensatz. Dort steht das Verb ganz am Ende.","Weil means because, dass means that. Both start a subordinate clause, and in a subordinate clause the conjugated verb goes to the very end."],
          ["Das Schlafzimmer ist ruhig, weil es zum Hof liegt. Liegt steht am Ende. Ich hoffe, dass ich eine Chance habe. Habe steht am Ende.","Das Schlafzimmer ist ruhig, weil es zum Hof liegt. Liegt is at the end. Ich hoffe, dass ich eine Chance habe. Habe is at the end."]],
     ex:[["Ich suche eine neue Wohnung, weil meine Wohnung zu klein ist.","I'm looking for a new flat because mine is too small."],["Ich glaube, dass die Miete zu hoch ist.","I think that the rent is too high."],["Er sagt, dass die Küche bleibt.","He says that the kitchen stays."]],
     use:[["Der Vermieter fragt: Warum möchten Sie umziehen? Sie sagen: Weil ich in Leipzig arbeite.","The landlord asks: Why do you want to move? You say: Because I work in Leipzig."],
          ["Sie sagen Ihre Meinung über die Wohnung: Ich finde, dass das Bad sehr klein ist.","You give your opinion of the flat: I think the bathroom is very small."],
          ["Sie haben Hoffnung und sagen: Ich hoffe, dass ich die Wohnung bekomme.","You are hopeful and say: I hope I get the flat."]]},
    {title:"Höflich fragen mit ob",
     say:[["Direkte Fragen klingen manchmal unhöflich. Darum beginnt man oft so: Darf ich fragen? Oder: Können Sie mir sagen?","Direct questions can sound blunt. Germans often make them softer with an indirect question: Darf ich fragen, … or Können Sie mir sagen, …"],
          ["Bei einer Ja-Nein-Frage benutzt man ob. Bei anderen Fragen bleibt das Fragewort, zum Beispiel wie oder wann. Das Verb steht wieder am Ende. Sind Haustiere erlaubt? Höflicher ist: Ich wollte fragen, ob Haustiere erlaubt sind.","For a yes or no question, use ob, meaning whether. For other questions, use the question word. And again, the verb goes to the end. Sind Haustiere erlaubt? becomes: Ich wollte fragen, ob Haustiere erlaubt sind."]],
     ex:[["Darf ich fragen, wie hoch die Nebenkosten sind?","May I ask how high the utilities are?"],["Können Sie mir sagen, ob die Wohnung möbliert ist?","Can you tell me whether the flat is furnished?"],["Wissen Sie, wann ich einziehen kann?","Do you know when I can move in?"]],
     use:[["Sie möchten wissen: Gibt es einen Keller? Höflich fragen Sie: Können Sie mir sagen, ob es einen Keller gibt?","You want to know: Is there a cellar? Politely you ask: Can you tell me whether there is a cellar?"],
          ["Am Bahnhof fragen Sie: Wissen Sie, wann der nächste Zug fährt?","At the station you ask: Do you know when the next train leaves?"]]},
    {title:"Kaltmiete und Warmmiete",
     say:[["Noch ein Tipp zum Leben in Deutschland: In Anzeigen steht oft nur die Kaltmiete. Das ist der Preis für die Wohnung. Dazu kommen die Nebenkosten für Wasser, Heizung und Müll. Zusammen ist das die Warmmiete.","One cultural point. In Germany, rent is often given as Kaltmiete, cold rent: just the flat. Then come the Nebenkosten for water, heating, rubbish and so on. Together that's the Warmmiete."],
          ["Fragen Sie immer nach der Warmmiete. So viel bezahlen Sie wirklich jeden Monat.","Always ask for the Warmmiete, because that's what you really pay every month."]],
     ex:[["Wie hoch ist die Warmmiete?","How high is the total rent?"],["Sind die Nebenkosten in der Miete enthalten?","Are the utilities included in the rent?"]],
     use:[["In der Anzeige steht: sechshundert Euro kalt. Sie fragen: Wie hoch sind die Nebenkosten?","The advert says: six hundred euros without extras. You ask: How much are the extra costs?"],
          ["Sie rechnen: Die Kaltmiete ist sechshundert Euro. Die Nebenkosten sind zweihundert Euro. Die Warmmiete ist also achthundert Euro.","You do the sums: The basic rent is six hundred euros. The extras are two hundred euros. So the full rent is eight hundred euros."]]}
  ],
  outro:[
    ["Toll! Sie kennen jetzt die wichtigsten Wörter für die Wohnungssuche. Sie können Gründe mit weil nennen, Ihre Meinung mit dass sagen und höflich mit ob fragen. Denken Sie daran: Das Verb steht am Ende.","Toll! You now know the key words for renting a flat, and you can give reasons with weil, state opinions with dass and ask polite questions with ob. Remember: in all of them, the verb goes to the end."],
    ["Ihre Aufgabe: Sie sehen sich eine Wohnung an. Stellen Sie laut drei höfliche Fragen. Dann kommt das Quiz. Viel Glück bei der Wohnungssuche!","Imagine you're at a viewing: ask three polite questions out loud. Then try the quiz. Viel Glück bei der Wohnungssuche!"]
  ],
  quiz:[
    {"q":"Wie hoch ist die Kaltmiete?","o":["740 €","900 €","160 €"],"a":0,"why":"Die Kaltmiete ist siebenhundertvierzig Euro.","en":{"q":"What is the Kaltmiete for this flat?","o":["€740","€900","€160"]}},
    {"q":"Warum ist das Schlafzimmer ruhig?","o":["Es hat neue Fenster.","Es liegt zum Hof.","Es ist ganz oben im Haus."],"a":1,"why":"Weil es zum Hof liegt.","en":{"q":"Why is the bedroom quiet?","o":["It has new windows","It faces the courtyard","It's on the top floor"]}},
    {"q":"Welcher Satz ist richtig?","o":["Ich frage, ob ist die Wohnung frei.","Ich frage, ob die Wohnung frei ist.","Ich frage, die Wohnung ob frei ist."],"a":1,"why":"Nach ob kommt ein Nebensatz. Das Verb steht am Ende.","en":{"q":"Which sentence is correct?","why":"Ob starts a subordinate clause: the verb ist goes to the end."}},
    {"q":"Darf Clara ihre Katze mitbringen?","o":["Ja","Nein","Nur, wenn sie mehr bezahlt"],"a":0,"why":"Eine Katze ist kein Problem.","en":{"q":"Is Clara's cat allowed?","o":["Yes","No","Only if she pays more"]}},
    {"q":"Was ist die Kaution?","o":["Geld, das der Vermieter am Anfang als Sicherheit bekommt","Der Vertrag für die Wohnung","Geld für Wasser und Heizung"],"a":0,"why":"Die Kaution bekommt man beim Auszug meistens zurück.","en":{"q":"What does 'die Kaution' mean?","o":["The deposit","The rental contract","The utilities"],"why":"Die Kaution is the deposit, here three months' basic rent."}},
    {"say":"Fragen Sie höflich mit Darf ich fragen: Wie hoch sind die Nebenkosten?","de":"Darf ich fragen, wie hoch die Nebenkosten sind?","en":{"q":"Say in German: May I ask how high the utilities are?"}}
  ]
},

{
  id:"b1-bewerbung", level:"B1", title:"Das Vorstellungsgespräch", en:"The job interview", topic:"Work",
  intro:[
    ["Schön, dass Sie wieder da sind! Ich bin Frau Weber. Heute üben wir für einen wichtigen Moment: das Vorstellungsgespräch.","Welcome back! I'm Frau Weber. Today we prepare for a big moment: a job interview in German, ein Vorstellungsgespräch."],
    ["Sie hören ein Gespräch bei einer Reisefirma. Sie lernen typische Fragen. Und Sie üben, über Ihre Erfahrung und Ihre Stärken zu sprechen.","You'll hear a real-sounding interview for a job at a travel company, learn the typical questions, and practise talking about your experience and strengths."],
    ["Dazu kommen zwei nützliche Themen aus der Grammatik. Erstens: musste, konnte und wollte. Zweitens: höfliche Sätze mit ich würde, ich könnte und ich hätte.","We'll also look at two very useful structures: talking about the past with the Präteritum of modal verbs, and the polite Konjunktiv two: ich würde, ich könnte, ich hätte."]
  ],
  vocab:[
    ["das Vorstellungsgespräch","Ein Gespräch mit einer Firma. Man möchte dort arbeiten.","Morgen habe ich ein Vorstellungsgespräch.","job interview"],
    ["die Stelle","Ein Platz in einer Firma, ein Job.","Ich habe mich auf die Stelle als Projektleiterin beworben.","position, job"],
    ["sich bewerben um","Einer Firma schreiben, weil man dort arbeiten möchte.","Er bewirbt sich um eine Stelle in München.","to apply for"],
    ["die Erfahrung","Man hat etwas schon oft gemacht und kennt es gut.","Ich habe fünf Jahre Erfahrung im Vertrieb.","experience"],
    ["die Stärke","Etwas, das man gut kann.","Meine größte Stärke ist meine Geduld.","strength"],
    ["die Schwäche","Etwas, das man nicht so gut kann.","Eine Schwäche von mir ist, dass ich zu perfektionistisch bin.","weakness"],
    ["zuständig für","Es ist meine Aufgabe. Ich muss mich darum kümmern.","Ich war für zwölf Kunden zuständig.","responsible for"],
    ["im Team arbeiten","Zusammen mit Kollegen arbeiten.","Ich arbeite gern im Team.","to work in a team"],
    ["selbstständig","Allein, ohne Hilfe.","In meinem letzten Job habe ich sehr selbstständig gearbeitet.","independently"],
    ["das Gehalt","Das Geld, das man für seine Arbeit bekommt.","Welche Gehaltsvorstellung haben Sie?","salary"],
    ["die Weiterbildung","Ein Kurs für den Beruf. Man lernt etwas Neues.","Die Firma bietet viele Weiterbildungen an.","further training"],
    ["sich weiterentwickeln","Neues lernen und besser werden.","Ich möchte mich beruflich weiterentwickeln.","to develop oneself further"],
    ["die Kündigungsfrist","Man kündigt. So lange muss man danach noch arbeiten.","Meine Kündigungsfrist beträgt drei Monate.","notice period"],
    ["sich melden","Anrufen oder schreiben.","Wir melden uns bis Ende der Woche bei Ihnen.","to get in touch"]
  ],
  scene:["Jetzt hören Sie ein Vorstellungsgespräch. Daniela Costa ist bei der Reisefirma Sonnenreisen in Köln. Herr Krüger arbeitet in der Personalabteilung. Er begrüßt sie.","Listen. Daniela Costa has an interview at Sonnenreisen, a travel company in Cologne. Herr Krüger from the HR department welcomes her."],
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
    {title:"Musste, konnte, wollte",
     say:[["Über die Vergangenheit spricht man meistens im Perfekt. Aber bei Modalverben und bei sein und haben benutzt man lieber das Präteritum. Es ist kürzer.","When Germans speak about the past, they use the Perfekt for most verbs. But for modal verbs and for sein and haben, they usually use the simple past, the Präteritum."],
          ["Ich muss, ich musste. Ich kann, ich konnte. Ich will, ich wollte. Achtung: In der Vergangenheit gibt es keinen Umlaut. Aus können wird konnte, aus müssen wird musste.","Ich musste, I had to. Ich konnte, I could, I managed to. Ich wollte, I wanted to. Notice: no umlaut in the past. Können becomes konnte, müssen becomes musste."]],
     ex:[["Die Gruppe musste das Hotel wechseln.","The group had to change hotels."],["Ich konnte schnell neue Zimmer finden.","I managed to find new rooms quickly."],["Ich wollte schon immer im Tourismus arbeiten.","I always wanted to work in tourism."]],
     use:[["Sie kommen zu spät. Sie erklären: Ich musste lange auf den Bus warten.","You arrive late. You explain: I had to wait a long time for the bus."],
          ["Sie waren nicht auf der Party. Sie sagen: Ich konnte leider nicht kommen. Ich war krank.","You weren't at the party. You say: Unfortunately I couldn't come. I was ill."],
          ["Sie sprechen über früher: Als Kind wollte ich Pilot werden.","You talk about the past: As a child I wanted to become a pilot."]]},
    {title:"Höflich mit würde, hätte und könnte",
     say:[["Im Gespräch möchten Sie höflich und sicher klingen. Dabei hilft der Konjunktiv zwei. Ich würde gern sagt man vor einem Wunsch mit Verb: Ich würde gern Reisen planen.","In an interview you want to sound polite but confident. The Konjunktiv two helps. Ich würde gern plus infinitive means I would like to."],
          ["Ich hätte gern sagt man, wenn man etwas bekommen möchte. Ich könnte zeigt eine Möglichkeit. Vergleichen Sie: Ich will mehr Geld. Das ist unhöflich. Ich hätte gern ein höheres Gehalt. Das klingt professionell.","Ich hätte gern means I would like to have. And könnten Sie or ich könnte means could. Compare: Ich will mehr Geld. That sounds rude. Ich hätte gern ein Gehalt von … sounds professional."]],
     ex:[["Ich würde gern mehr Verantwortung übernehmen.","I'd like to take on more responsibility."],["Ich hätte gern mehr Informationen über das Team.","I'd like more information about the team."],["Ich könnte im Juni anfangen.","I could start in June."]],
     use:[["Sie sprechen über das Gehalt. Sie sagen: Ich hätte gern dreitausend Euro im Monat.","You talk about salary. You say: I'd like three thousand euros a month."],
          ["Sie brauchen Hilfe im Büro. Sie fragen: Könnten Sie mir bitte helfen?","You need help in the office. You ask: Could you help me, please?"],
          ["Man fragt nach Ihren Plänen. Sie sagen: Ich würde gern im Team arbeiten.","You are asked about your plans. You say: I'd like to work in a team."]]},
    {title:"Über Aufgaben sprechen",
     say:[["Was machen Sie in Ihrem Job? Sagen Sie: Ich bin zuständig für. Oder: Ich bin verantwortlich für. Zum Beispiel: Ich bin für die Gruppenreisen zuständig.","To describe your job, use zuständig für, responsible for, or verantwortlich für. Ich bin für die Gruppenreisen zuständig."],
          ["Nützlich ist auch: Zu meinen Aufgaben gehört die Planung. Und: Ich habe Erfahrung mit Kunden.","Also useful: Zu meinen Aufgaben gehört … Among my tasks is … And: Ich habe Erfahrung mit, I have experience with."]],
     ex:[["Ich bin für zwölf Kunden zuständig.","I'm responsible for twelve clients."],["Zu meinen Aufgaben gehört die Planung von Events.","My tasks include planning events."],["Ich habe viel Erfahrung mit Kundenberatung.","I have a lot of experience with customer advice."]],
     use:[["Man fragt: Was machen Sie in Ihrem Job? Sie sagen: Ich bin für die Rechnungen zuständig.","You are asked: What do you do in your job? You say: I'm responsible for the invoices."],
          ["Sie sprechen über Ihren letzten Job: Zu meinen Aufgaben gehörte der Kontakt mit Kunden.","You talk about your last job: My tasks included contact with customers."]]}
  ],
  outro:[
    ["Ausgezeichnet! Sie haben ein ganzes Vorstellungsgespräch gehört. Sie kennen jetzt wichtige Sätze: Ich bin zuständig für. Meine Stärke ist. Ich würde gern. Ich könnte. Und Sie kennen musste, konnte und wollte.","Ausgezeichnet! You've heard a full job interview and practised the key phrases: zuständig für, meine Stärke ist, ich würde gern, ich könnte, and the past forms musste, konnte and wollte."],
    ["Jetzt kommt die typische Frage: Erzählen Sie ein bisschen über sich. Sprechen Sie eine Minute laut. Dann kommt das Quiz. Viel Erfolg!","Now answer the classic question out loud: Erzählen Sie ein bisschen über sich. Speak for one minute. Then take the quiz. Viel Erfolg!"]
  ],
  quiz:[
    {"q":"Wofür ist Daniela in ihrem Job zuständig?","o":["Für die Gruppenreisen","Für das Restaurant im Hotel","Für das Marketing"],"a":0,"why":"Dort bin ich für die Gruppenreisen zuständig.","en":{"q":"What is Daniela responsible for at her current job?","o":["Group travel","The hotel restaurant","Marketing"]}},
    {"q":"Was ist letzten Sommer passiert?","o":["Sie hat eine Gruppe verloren.","Eine Gruppe musste wegen eines Wasserschadens das Hotel wechseln.","Das Hotel hat geschlossen."],"a":1,"why":"Eine Gruppe musste das Hotel wechseln, weil es einen Wasserschaden gab.","en":{"q":"What happened last summer?","o":["She lost a group of tourists","A group had to change hotels because of water damage","The hotel closed"]}},
    {"q":"Ergänzen Sie: Gestern ___ ich lange arbeiten. (müssen)","o":["müsste","musste","muss"],"a":1,"why":"In der Vergangenheit sagt man musste, ohne ü. Müsste ist der Konjunktiv zwei.","en":{"q":"Complete: Gestern ___ ich lange arbeiten. (müssen)","why":"Past of müssen: musste, without umlaut. Müsste is Konjunktiv II."}},
    {"q":"Welcher Satz ist am höflichsten?","o":["Ich will mehr Geld.","Ich hätte gern ein höheres Gehalt.","Geben Sie mir mehr Geld."],"a":1,"why":"Ich hätte gern ist höflich. Das ist der Konjunktiv zwei.","en":{"q":"Which sentence is the most polite?","why":"Ich hätte gern is the polite Konjunktiv II."}},
    {"q":"Wann könnte Daniela anfangen?","o":["Sofort","Am ersten Juni","In zwei Jahren"],"a":1,"why":"Meine Kündigungsfrist beträgt zwei Monate, also könnte ich am ersten Juni anfangen.","en":{"q":"When could Daniela start?","o":["Immediately","On the first of June","In two years"]}},
    {"say":"Sprechen Sie über Ihre Zukunft: ich / möchte / sich beruflich weiterentwickeln","de":"Ich möchte mich beruflich weiterentwickeln.","accept":["Ich würde mich gern beruflich weiterentwickeln."],"en":{"q":"Say in German: I would like to develop professionally."}}
  ]
},

/* =============================== B2 =============================== */
{
  id:"b2-nachhaltig", level:"B2", title:"Nachhaltig leben – aber wie?", en:"Living sustainably", topic:"Society",
  intro:[
    "Herzlich willkommen! Ich bin Frau Weber. Sie können die Geschwindigkeit jederzeit ändern.",
    "Unser Thema heute: Wie können wir im Alltag die Umwelt schützen? Sie hören eine Radiosendung. Eine Hörerin und ein Experte sprechen über Plastik, Essen und Verkehr.",
    "Wir üben dabei das Passiv. Und Sie lernen, wie man zwei Seiten von einem Thema zeigt."
  ],
  vocab:[
    ["die Nachhaltigkeit","So leben, dass die Umwelt auch für unsere Kinder gesund bleibt.","Nachhaltigkeit ist für viele junge Menschen ein wichtiges Thema."],
    ["der Verpackungsmüll","Müll von Verpackungen, zum Beispiel aus Plastik oder Karton.","In Deutschland entsteht sehr viel Verpackungsmüll."],
    ["der Unverpackt-Laden","Ein Geschäft für Lebensmittel ohne Verpackung. Man bringt eigene Dosen mit.","Im Unverpackt-Laden bringe ich meine eigenen Gläser mit."],
    ["regional und saisonal","Aus der Nähe und passend zur Jahreszeit.","Ich kaufe möglichst regional und saisonal ein."],
    ["der CO₂-Fußabdruck","So viel CO₂ produziert eine Person oder ein Produkt.","Mit dem Fahrrad verkleinert man seinen CO₂-Fußabdruck."],
    ["verzichten auf","Etwas nicht nutzen oder nicht kaufen, obwohl man könnte.","Ich verzichte seit einem Jahr auf Flüge."],
    ["die Mehrwegflasche","Eine Flasche, die man zurückgibt. Sie wird wieder benutzt.","Mehrwegflaschen werden bis zu fünfzigmal neu befüllt."],
    ["der Pfand","Geld für eine Flasche. Man bekommt es zurück, wenn man die Flasche zurückbringt.","Auf diese Flasche gibt es fünfundzwanzig Cent Pfand."],
    ["umsteigen auf","Von einer Sache zu einer anderen wechseln.","Viele Pendler sind auf das Deutschlandticket umgestiegen."],
    ["der Verbraucher","Eine Person, die Produkte kauft und benutzt.","Die Verbraucher wollen mehr Transparenz."],
    ["einerseits … andererseits","So zeigt man zwei Seiten von einem Thema.","Einerseits ist Bio teurer, andererseits ist es gesünder."],
    ["sich lohnen","Es bringt einen Vorteil. Die Mühe ist nicht umsonst.","Ein Lastenrad lohnt sich vor allem in der Stadt."],
    ["auf Dauer","Für eine lange Zeit.","Auf Dauer spart man mit Reparieren viel Geld."],
    ["der Tropfen auf den heißen Stein","Eine Hilfe, die viel zu klein ist.","Eine Papiertüte ist nur ein Tropfen auf den heißen Stein."]
  ],
  scene:"Jetzt hören Sie einen Teil aus der Radiosendung „Alltag im Wandel“. Die Moderatorin spricht mit der Hörerin Petra Lange und mit Doktor Yusuf Demir. Er forscht über die Umwelt.",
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
    {title:"Das Passiv: Was wird gemacht?",
     say:["Schauen wir uns zuerst das Passiv an. Hier ist nicht wichtig, wer etwas macht. Wichtig ist, was passiert. Man braucht werden und das Partizip zwei.",
          "Zum Beispiel: Viel Müll wird produziert. Erdbeeren werden eingeflogen. Für die Vergangenheit nimmt man wurde: Das Deutschlandticket wurde eingeführt.",
          "Mit einem Modalverb steht werden am Ende: Die Infrastruktur muss ausgebaut werden."],
     ex:[["Mehrwegflaschen werden bis zu fünfzigmal neu befüllt.","Reusable bottles are refilled up to fifty times."],["Das Deutschlandticket wurde im Jahr 2023 eingeführt.","The Deutschlandticket was introduced in 2023."],["Das Problem kann nicht allein von den Verbrauchern gelöst werden.","The problem can't be solved by consumers alone."],["Plastik sollte vermieden werden.","Plastic should be avoided."]],
     use:[["Sie erklären, wie etwas funktioniert: Zuerst werden die Flaschen gewaschen. Dann werden sie neu gefüllt.","You explain how something works: First the bottles are washed. Then they are refilled."],
          ["Sie erzählen eine Nachricht: Gestern wurde eine neue Radstraße eröffnet.","You tell a piece of news: Yesterday a new cycle street was opened."],
          ["Sie sagen, was nötig ist: Der Müll muss getrennt werden.","You say what is necessary: The rubbish has to be separated."]]},
    {title:"Zwei Seiten zeigen",
     say:["In einer Diskussion ist oft nicht alles nur gut oder nur schlecht. Man zeigt beide Seiten. Dafür sagt man: einerseits, andererseits.",
          "Diese Wörter stehen oft auf Position eins. Direkt danach kommt das Verb: Einerseits wird viel Müll produziert. Andererseits muss man ehrlich sein.",
          "Auch diese Sätze helfen: Da haben Sie völlig recht. Das stimmt zwar, aber … Ehrlich gesagt …"],
     ex:[["Einerseits ist Bio teurer, andererseits ist es besser für die Umwelt.","On the one hand organic is more expensive, on the other it's better for the environment."],["Das stimmt zwar, aber auf dem Land ist es schwieriger.","That's true, but in the countryside it's harder."],["Ehrlich gesagt hätte ich das nicht gedacht.","Honestly, I wouldn't have thought that."]],
     use:[["Jemand fragt: Sollen wir das Auto verkaufen? Sie sagen: Einerseits sparen wir Geld. Andererseits brauchen wir es für den Einkauf.","Someone asks: Should we sell the car? You say: On the one hand we save money. On the other hand we need it for shopping."],
          ["Sie sind nur zum Teil einverstanden: Das stimmt zwar, aber es ist zu teuer.","You only partly agree: That's true, but it's too expensive."]]},
    {title:"Sätze mit wer und Verben mit Präposition",
     say:["Hören Sie diesen Satz: Wer aufs Fahrrad umsteigt, spart viel CO₂ ein. Wer heißt hier: jede Person, die das macht. Der Satz klingt wie eine Regel.",
          "Manche Verben haben eine feste Präposition: verzichten auf, umsteigen auf, sich engagieren in. Lernen Sie das Verb immer zusammen mit der Präposition."],
     ex:[["Wer regional einkauft, unterstützt die Landwirtschaft vor Ort.","Whoever buys locally supports local farming."],["Ich verzichte auf Plastiktüten.","I do without plastic bags."],["Sie ist auf das Fahrrad umgestiegen.","She switched to the bike."]],
     use:[["Sie geben einen Rat: Wer Geld sparen möchte, sollte selbst kochen.","You give advice: Anyone who wants to save money should cook for themselves."],
          ["Sie sprechen über Ihr Essen: Ich verzichte seit einem Jahr auf Fleisch.","You talk about your food: I've gone without meat for a year."],
          ["Sie sprechen über Ihre Freizeit: Ich engagiere mich in einem Verein.","You talk about your free time: I'm active in a club."]]}
  ],
  outro:[
    "Sehr gut! Sie haben heute das Passiv geübt: wird produziert, wurde eingeführt, muss ausgebaut werden. Und Sie können mit einerseits und andererseits zwei Seiten zeigen.",
    "Ihre Aufgabe: Was machen Sie für die Umwelt? Was finden Sie schwierig? Sprechen Sie laut mit einerseits und andererseits. Dann kommt das Quiz. Bis zum nächsten Mal!"
  ],
  quiz:[
    {"q":"Wo kauft Frau Lange heute fast alles ein?","o":["Im Supermarkt","Im Unverpackt-Laden und auf dem Wochenmarkt","Online"],"a":1,"why":"Inzwischen kaufe ich fast alles im Unverpackt-Laden oder auf dem Wochenmarkt."},
    {"q":"Wodurch entsteht laut Dr. Demir der größte Teil unseres CO₂-Fußabdrucks?","o":["Durch Verpackungen","Durch Heizen, Mobilität und Ernährung","Durch Kleidung"],"a":1,"why":"Der größte Teil … entsteht nicht durch Verpackungen, sondern durch Heizen, Mobilität und Ernährung."},
    {"q":"Welcher Satz steht im Passiv?","o":["Die Firma produziert Flaschen.","Flaschen werden produziert.","Die Flaschen sind schön."],"a":1,"why":"werden + Partizip II = Passiv."},
    {"q":"Ergänzen Sie: Die Infrastruktur muss ausgebaut ___.","o":["werden","wird","worden"],"a":0,"why":"Passiv mit Modalverb: Partizip II + werden im Infinitiv am Ende."},
    {"q":"Was bedeutet „ein Tropfen auf den heißen Stein“?","o":["Eine sehr wirksame Lösung","Eine viel zu kleine Maßnahme","Ein Problem mit dem Wetter"],"a":1,"why":"Eine Maßnahme, die viel zu klein ist, um etwas zu ändern."},
    {"say":"Bilden Sie einen Satz mit einerseits und andererseits: es / sein / teurer / es / sein / nachhaltiger","de":"Einerseits ist es teurer, andererseits ist es nachhaltiger.","accept":["Einerseits ist das teurer, andererseits ist das nachhaltiger.","Einerseits ist es teurer, andererseits nachhaltiger."]}
  ]
},

{
  id:"b2-homeoffice", level:"B2", title:"Homeoffice: Fluch oder Segen?", en:"Remote work: blessing or curse?", topic:"Work",
  intro:[
    "Willkommen zurück! Hier ist Frau Weber. Viele Menschen arbeiten heute zu Hause. Das nennt man Homeoffice. Darüber sprechen wir.",
    "Sie hören zwei Kolleginnen und ihren Teamleiter. Sie sprechen über neue Regeln für die Arbeit zu Hause.",
    "In der Grammatik üben wir obwohl, trotzdem und während. Und wir üben den Satz: Das hätte ich nicht gedacht."
  ],
  vocab:[
    ["das Homeoffice","Man arbeitet zu Hause und nicht im Büro.","Ich bin zwei Tage pro Woche im Homeoffice."],
    ["die Präsenzpflicht","Eine Regel: An bestimmten Tagen muss man im Büro sein.","Ab Januar gibt es eine Präsenzpflicht am Dienstag."],
    ["pendeln","Jeden Tag von zu Hause zur Arbeit und zurück fahren.","Sie pendelt jeden Tag eine Stunde nach Frankfurt."],
    ["die Vereinbarkeit von Familie und Beruf","Man kann sich gut um die Familie kümmern und auch arbeiten.","Homeoffice verbessert die Vereinbarkeit von Familie und Beruf."],
    ["sich ablenken lassen","Man kann sich nicht konzentrieren, weil etwas anderes stört.","Zu Hause lasse ich mich leicht ablenken."],
    ["der Austausch","Man spricht miteinander und teilt Ideen.","Der spontane Austausch in der Kaffeeküche fehlt mir."],
    ["erreichbar sein","Andere können mich anrufen oder mir schreiben.","Ich bin bis siebzehn Uhr erreichbar."],
    ["abschalten","Nach der Arbeit nicht mehr an die Arbeit denken.","Wenn Büro und Wohnung gleich sind, kann man schwer abschalten."],
    ["die Flexibilität","Man kann seine Pläne leicht ändern.","Die Flexibilität ist für mich der größte Vorteil."],
    ["der Kompromiss","Eine Lösung in der Mitte. Beide Seiten bekommen nicht alles.","Am Ende haben wir einen guten Kompromiss gefunden."],
    ["die Produktivität","So viel schafft man in einer bestimmten Zeit.","Studien zeigen, dass die Produktivität im Homeoffice nicht sinkt."],
    ["vereinsamen","Immer mehr allein sein, weil man wenige Menschen trifft.","Manche Kollegen vereinsamen im Homeoffice."],
    ["unter einen Hut bringen","Verschiedene Dinge gleichzeitig schaffen.","Wie bringst du Kinder und Job unter einen Hut?"],
    ["auf Augenhöhe","Mit Respekt. Keiner ist wichtiger als der andere.","Wir wollen die Regeln auf Augenhöhe besprechen."]
  ],
  scene:"Jetzt hören Sie ein Gespräch in einer Softwarefirma in Stuttgart. Der Teamleiter Markus Brandt spricht mit Aylin und Ines über die neuen Regeln für das Homeoffice.",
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
     say:["Diese zwei Wörter verwechselt man leicht: obwohl und trotzdem. Beide zeigen eine Überraschung. Man hat etwas anderes erwartet.",
          "Obwohl beginnt einen Nebensatz. Das Verb steht am Ende: Obwohl ich zu Hause arbeite, bin ich produktiver.",
          "Trotzdem steht im Hauptsatz. Auf Position eins kommt danach sofort das Verb: Ich bin im Büro. Trotzdem sitze ich allein da."],
     ex:[["Obwohl Homeoffice praktisch ist, fehlt mir der Kontakt.","Although working from home is practical, I miss the contact."],["Homeoffice ist praktisch. Trotzdem fehlt mir der Kontakt.","Working from home is practical. Nevertheless I miss the contact."],["Obwohl sie lange pendelt, kommt sie nie zu spät.","Although she has a long commute, she's never late."]],
     use:[["Sie sind krank, aber Sie arbeiten. Sie sagen: Obwohl ich krank bin, arbeite ich.","You are ill, but you are working. You say: Although I'm ill, I'm working."],
          ["Das Gleiche mit trotzdem: Ich bin krank. Trotzdem arbeite ich.","The same with trotzdem: I'm ill. I'm working anyway."],
          ["Sie sprechen über das Wetter: Es regnet. Trotzdem gehen wir spazieren.","You talk about the weather: It's raining. We're going for a walk anyway."]]},
    {title:"Während hat zwei Bedeutungen",
     say:["Die erste Bedeutung ist: zur gleichen Zeit. Während die Kinder in der Schule sind, arbeite ich.",
          "Die zweite Bedeutung ist ein Kontrast. Aylin arbeitet gern zu Hause, aber Ines nicht. Man sagt: Während Aylin gern zu Hause arbeitet, geht Ines lieber ins Büro."],
     ex:[["Während ich koche, höre ich Podcasts.","While I cook, I listen to podcasts."],["Während Aylin das Homeoffice liebt, fühlt sich Ines einsam.","Whereas Aylin loves working from home, Ines feels lonely."]],
     use:[["Zwei Dinge passieren zur gleichen Zeit: Während ich telefoniere, macht mein Kollege Kaffee.","Two things happen at the same time: While I'm on the phone, my colleague is making coffee."],
          ["Sie zeigen einen Unterschied: Während mein Bruder in der Stadt lebt, wohne ich auf dem Land.","You show a difference: Whereas my brother lives in the city, I live in the country."]]},
    {title:"Was wäre gewesen, wenn?",
     say:["Ein Beispiel: Aylin arbeitet zu Hause und ist zufrieden. Sie sagt: Hätte ich diese Flexibilität nicht gehabt, hätte ich wahrscheinlich gekündigt. Das ist nicht passiert. Sie hatte die Flexibilität, und sie hat nicht gekündigt.",
          "Für solche Sätze braucht man hätte oder wäre und das Partizip zwei: Das hätte ich nicht gedacht. Ich wäre früher gekommen.",
          "Mit wenn steht das Verb am Ende: Wenn ich das gewusst hätte. Ohne wenn steht es am Anfang: Hätte ich das gewusst."],
     ex:[["Das hätte ich nicht gedacht.","I wouldn't have thought that."],["Wenn ich das gewusst hätte, wäre ich früher gekommen.","If I'd known that, I would have come earlier."],["Hätten wir mehr Zeit gehabt, hätten wir mehr besprochen.","If we'd had more time, we'd have discussed more."]],
     use:[["Sie haben den Zug verpasst. Sie sagen: Wenn ich früher aufgestanden wäre, hätte ich den Zug bekommen.","You missed the train. You say: If I had got up earlier, I would have caught the train."],
          ["Eine Freundin war im Krankenhaus. Sie wussten es nicht. Sie sagen: Hätte ich das gewusst, hätte ich dich besucht.","A friend was in hospital. You didn't know. You say: Had I known, I would have visited you."]]}
  ],
  outro:[
    "Prima! Sie kennen jetzt viele Wörter zum Homeoffice. Sie haben obwohl, trotzdem und während geübt. Und Sie kennen den Satz: Das hätte ich nicht gedacht.",
    "Ihre Aufgabe: Was denken Sie über das Homeoffice? Sagen Sie laut einen Satz mit obwohl und einen Satz mit trotzdem. Dann kommt das Quiz. Bis bald!"
  ],
  quiz:[
    {"q":"Warum möchte Aylin lieber im Homeoffice arbeiten?","o":["Sie mag ihre Kollegen nicht","Sie spart Pendelzeit und kann Familie und Arbeit besser verbinden","Ihr Büro ist zu klein"],"a":1,"why":"Sie pendelt über eine Stunde und bringt mit Homeoffice Kinder und Job besser unter einen Hut."},
    {"q":"Was fehlt Ines im Homeoffice?","o":["Der Austausch und spontane Gespräche","Ein guter Computer","Ruhe"],"a":0,"why":"Mir fehlt der Austausch … vor allem die spontanen Gespräche."},
    {"q":"Welcher Satz ist richtig?","o":["Obwohl es regnet, ich gehe spazieren.","Obwohl es regnet, gehe ich spazieren.","Trotzdem es regnet, gehe ich spazieren."],"a":1,"why":"Obwohl-Satz mit Verb am Ende, dann Hauptsatz mit Verb zuerst: gehe ich."},
    {"q":"Welchen Kompromiss schlägt Markus vor?","o":["Fünf Tage Büro","Zwei feste Teamtage, sonst flexible Wahl","Nur Homeoffice"],"a":1,"why":"Zwei feste Teamtage, sonst flexible Wahl, und klare Regeln zur Erreichbarkeit."},
    {"q":"Was bedeutet „Hätte ich das gewusst, wäre ich gekommen“?","o":["Ich wusste es und bin gekommen","Ich wusste es nicht und bin nicht gekommen","Ich werde kommen"],"a":1,"why":"Konjunktiv II der Vergangenheit: eine irreale Bedingung, die nicht passiert ist."},
    {"say":"Etwas hat Sie überrascht. Bilden Sie einen Satz mit hätte und beginnen Sie mit Das: ich / nicht / denken","de":"Das hätte ich nicht gedacht."}
  ]
},

/* =============================== C1 =============================== */
{
  id:"c1-viertagewoche", level:"C1", title:"Die Vier-Tage-Woche", en:"The four-day week debate", topic:"Economy",
  intro:[
    "Herzlich willkommen! Hier ist Frau Weber. Heute hören Sie eine Diskussion mit guten Argumenten auf beiden Seiten.",
    "Unser Thema ist die Vier-Tage-Woche. Sollen wir nur noch vier Tage pro Woche arbeiten? Eine Frau von der Gewerkschaft und ein Unternehmer haben verschiedene Meinungen.",
    "Wir lernen drei Dinge: Wie macht man aus Verben Nomen? Wie versteht man lange Ausdrücke vor einem Nomen? Und wie sagt man höflich: Ich sehe das anders?"
  ],
  vocab:[
    ["die Arbeitszeitverkürzung","Man arbeitet weniger Stunden pro Woche.","Die Gewerkschaft fordert eine Arbeitszeitverkürzung bei vollem Lohnausgleich."],
    ["der volle Lohnausgleich","Man arbeitet weniger, bekommt aber genauso viel Geld.","Ohne vollen Lohnausgleich wäre das Modell für viele unattraktiv."],
    ["der Fachkräftemangel","Es gibt zu wenige Menschen mit der richtigen Ausbildung.","Der Fachkräftemangel betrifft besonders die Pflege und das Handwerk."],
    ["das Pilotprojekt","Ein Test. Man probiert etwas Neues für kurze Zeit aus.","An dem Pilotprojekt nahmen rund fünfzig Unternehmen teil."],
    ["die Wettbewerbsfähigkeit","Eine Firma ist gut genug, um gegen andere Firmen zu bestehen.","Kritiker fürchten um die Wettbewerbsfähigkeit des Standorts."],
    ["die Arbeitsverdichtung","Man muss in weniger Zeit genauso viel arbeiten.","Eine Gefahr ist die Arbeitsverdichtung, also mehr Stress pro Stunde."],
    ["der Krankenstand","So viele Mitarbeiter sind gerade krank.","Der Krankenstand ist in den Testbetrieben gesunken."],
    ["etwas in Frage stellen","Man ist nicht sicher, ob etwas stimmt oder gut ist.","Ich möchte diese Zahlen nicht grundsätzlich in Frage stellen."],
    ["pauschal","Für alle gleich, ohne auf Unterschiede zu achten.","Eine pauschale Lösung für alle Branchen gibt es nicht."],
    ["sich auf etwas berufen","Sagen, woher man eine Information oder ein Recht hat.","Die Befürworter berufen sich auf Studien aus Großbritannien."],
    ["zu kurz greifen","Die Idee ist zu einfach. Etwas Wichtiges fehlt.","Dieses Argument greift meiner Meinung nach zu kurz."],
    ["die Kehrseite der Medaille","Der Nachteil von einer guten Sache.","Die Kehrseite der Medaille ist der höhere Planungsaufwand."],
    ["unterm Strich","Am Ende, wenn man alles zusammen sieht.","Unterm Strich hat sich das Modell für uns gelohnt."],
    ["einräumen","Sagen, dass der andere in einem Punkt recht hat.","Ich muss einräumen, dass die Ergebnisse beeindruckend sind."]
  ],
  scene:"Jetzt hören Sie einen Teil aus der Diskussion. Es sprechen der Moderator, Sabine Roth von der Gewerkschaft und der Unternehmer Thomas Lehmann. Seine Firma baut Maschinen.",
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
    {title:"Nominalstil: aus Verben werden Nomen",
     say:["In Nachrichten und offiziellen Texten benutzt man gern Nomen statt Verben. Das nennt man Nominalstil.",
          "Ein Beispiel: Man verkürzt die Arbeitszeit. Im Nominalstil sagt man: die Verkürzung der Arbeitszeit. Noch ein Beispiel: weil die Kosten steigen. Im Nominalstil sagt man: wegen der Kostensteigerung.",
          "Im Gespräch klingen Verben natürlicher. In offiziellen Situationen passen Nomen gut. Üben Sie beides."],
     ex:[["Weil die Kosten steigen … → Wegen der Kostensteigerung …","Because costs rise … → Due to the cost increase …"],["Nachdem das Projekt beendet war … → Nach Beendigung des Projekts …","After the project ended … → After the end of the project …"],["Um die Mitarbeiter zu entlasten … → Zur Entlastung der Mitarbeiter …","To relieve the staff … → For the relief of the staff …"]],
     use:[["Sie erzählen einem Freund: Wir fangen später an, weil es regnet.","You tell a friend: We're starting later because it's raining."],
          ["In einer offiziellen Nachricht schreiben Sie: Wegen des Regens verschiebt sich der Beginn.","In an official message you write: Because of the rain, the start is postponed."],
          ["Auf einem Schild steht: Das Betreten der Baustelle ist verboten. Einfach heißt das: Man darf hier nicht hineingehen.","A sign says: Entering the construction site is prohibited. Put simply: You may not go in here."]]},
    {title:"Viele Wörter vor dem Nomen",
     say:["Ein Beispiel: die von Ihnen beschriebene Erschöpfung. Zwischen dem Artikel und dem Nomen stehen hier drei Wörter.",
          "Einfacher ist ein Relativsatz: die Erschöpfung, die Sie beschrieben haben. Beides bedeutet das Gleiche.",
          "Ein Tipp zum Hören: Achten Sie auf den Artikel. Warten Sie dann auf das Nomen. Es kommt am Ende."],
     ex:[["die in Großbritannien durchgeführte Studie","the study carried out in Great Britain"],["die seit Jahren steigende Belastung","the workload that has been rising for years"],["das von der Gewerkschaft geforderte Modell","the model demanded by the union"]],
     use:[["Sie lesen in der Zeitung: der gestern eröffnete Bahnhof. Das heißt: der Bahnhof, den man gestern eröffnet hat.","You read in the newspaper: the station opened yesterday. It means: the station that was opened yesterday."],
          ["Sie schreiben einen Bericht: Die im Mai begonnene Arbeit ist fertig.","You write a report: The work begun in May is finished."]]},
    {title:"Höflich widersprechen",
     say:["In einer guten Diskussion sagt man selten direkt: Das ist falsch. Man sagt zum Beispiel: Das greift zu kurz. Oder: Ich möchte das nicht pauschal in Frage stellen. Allerdings …",
          "Hat der andere in einem Punkt recht? Dann sagen Sie: Das räume ich ein. Oder: Ich gebe zu, dass ich skeptisch war. Das klingt fair. Darum hören die anderen besser zu."],
     ex:[["Das mag zwar stimmen, allerdings sollte man bedenken, dass …","That may be true, but one should consider that …"],["Ich räume ein, dass die Ergebnisse beeindruckend sind.","I admit that the results are impressive."],["Dieses Argument greift meiner Ansicht nach zu kurz.","In my view this argument falls short."]],
     use:[["Ein Kollege sagt: Das Projekt ist zu teuer. Sie sagen: Das sehe ich etwas anders. Es spart später viel Geld.","A colleague says: The project is too expensive. You say: I see that a little differently. It saves a lot of money later."],
          ["Der andere hat zum Teil recht. Sie sagen: Ich räume ein, dass es länger dauert. Allerdings ist das Ergebnis besser.","The other person is partly right. You say: I admit that it takes longer. However, the result is better."]]}
  ],
  outro:[
    "Ausgezeichnet! Das war eine schwierige Diskussion. Sie kennen jetzt den Nominalstil und lange Ausdrücke vor dem Nomen. Und Sie können höflich widersprechen.",
    "Ihre Aufgabe: Was denkt Frau Roth? Was denkt Herr Lehmann? Wer hat recht? Antworten Sie laut in drei Sätzen. Dann kommt das Quiz."
  ],
  quiz:[
    {"q":"Womit begründet Frau Roth die Forderung vor allem?","o":["Mit höheren Gewinnen der Unternehmen","Mit hoher Belastung, hohem Krankenstand und dem Fachkräftemangel","Mit der Digitalisierung"],"a":1,"why":"Die Belastung ist gestiegen, der Krankenstand ist hoch … eine Antwort auf den Fachkräftemangel."},
    {"q":"Was kritisiert Herr Lehmann an den Pilotprojekten?","o":["Sie waren zu kurz","Es nahmen vor allem Bürobetriebe teil","Die Zahlen sind gefälscht"],"a":1,"why":"An den Projekten haben überwiegend Bürobetriebe teilgenommen."},
    {"q":"Was war das Ergebnis des Tests in Lehmanns Verwaltung?","o":["Mehr Krankmeldungen","Doppelt so viele Bewerbungen und keine Kündigungen","Höhere Kosten ohne Nutzen"],"a":1,"why":"Die Zahl der Bewerbungen hat sich verdoppelt, und niemand hat gekündigt."},
    {"q":"Welche Form ist Nominalstil für „weil die Kosten steigen“?","o":["wegen der Kostensteigerung","weil steigende Kosten","die Kosten steigend"],"a":0,"why":"Das Verb steigen wird zum Nomen Steigerung: wegen der Kostensteigerung."},
    {"q":"„die von Ihnen beschriebene Erschöpfung“ bedeutet:","o":["die Erschöpfung, die Sie beschrieben haben","die Erschöpfung, die Sie beschreiben werden","Sie sind erschöpft"],"a":0,"why":"Erweitertes Partizipialattribut = Relativsatz vor dem Nomen."},
    {"say":"Bilden Sie einen Satz mit dass: ich / einräumen / die Ergebnisse / beeindruckend / sein","de":"Ich räume ein, dass die Ergebnisse beeindruckend sind.","accept":["Ich gebe zu, dass die Ergebnisse beeindruckend sind."]}
  ]
},

{
  id:"c1-dialekte", level:"C1", title:"Dialekte und Hochdeutsch", en:"Dialects and standard German", topic:"Culture",
  intro:[
    "Willkommen! Ich bin Frau Weber. Viele Menschen lernen Deutsch und kommen dann nach Bayern oder in die Schweiz. Dort sind sie überrascht: Die Leute sprechen ganz anders! Heute geht es um Dialekte.",
    "Sie hören ein Interview mit einer Professorin. Sie erklärt: Wer spricht heute noch Dialekt? Warum ist die Schweiz anders? Und was bedeutet das für Sie?",
    "Wir üben, wie man wiedergibt, was eine andere Person gesagt hat. Und Sie lernen, wie man sagt, ob etwas sicher oder unsicher ist."
  ],
  vocab:[
    ["die Mundart","Ein anderes Wort für Dialekt.","In vielen Dörfern wird noch Mundart gesprochen."],
    ["das Hochdeutsch","Das Deutsch in der Schule und in den Nachrichten.","In der Schule lernen alle Kinder Hochdeutsch."],
    ["die Umgangssprache","So spricht man im Alltag mit Freunden und Familie.","In der Umgangssprache sagt man oft „nee“ statt „nein“."],
    ["der Regiolekt","Hochdeutsch, aber man hört, aus welcher Region jemand kommt.","Viele Menschen sprechen heute eher einen Regiolekt als einen echten Dialekt."],
    ["die Färbung","Ein kleiner Unterschied im Klang, zum Beispiel ein leichter Akzent.","Man hört eine leichte süddeutsche Färbung."],
    ["verdrängen","Etwas Neues kommt, und das Alte verschwindet langsam.","Das Hochdeutsche hat viele Dialekte verdrängt."],
    ["das Ansehen","So denken andere über eine Person oder eine Sache.","Dialekte hatten lange ein geringes Ansehen."],
    ["die Zweisprachigkeit","Man benutzt zwei Sprachen.","In der Schweiz spricht man von einer Art Zweisprachigkeit."],
    ["die Diglossie","In einem Land gibt es zwei Formen von einer Sprache. Eine benutzt man im Alltag, die andere zum Beispiel beim Schreiben.","Die Deutschschweiz ist ein klassisches Beispiel für Diglossie."],
    ["identitätsstiftend","Es gibt Menschen das Gefühl: Wir gehören zusammen.","Der Dialekt ist für viele identitätsstiftend."],
    ["aussterben","Ganz verschwinden, weil niemand es mehr benutzt.","Manche Dialekte drohen auszusterben."],
    ["eine Renaissance erleben","Etwas Altes wird wieder beliebt.","Dialekte erleben in der Popmusik gerade eine Renaissance."],
    ["sich etwas aneignen","Etwas lernen, bis man es gut kann.","Man kann sich einen Dialekt auch als Erwachsener aneignen."],
    ["mit großer Wahrscheinlichkeit","Es ist fast sicher.","Mit großer Wahrscheinlichkeit werden Sie in Bayern Dialekt hören."]
  ],
  scene:"Jetzt hören Sie ein Interview im Radio. Der Journalist spricht mit Professorin Katharina Albers. Sie forscht über Sprache.",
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
    {title:"Wiedergeben, was andere sagen",
     say:["In Nachrichten hört man oft: Sie sagt, der Dialekt sei wichtig. Hier steht sei und nicht ist. Das ist der Konjunktiv eins. Er zeigt: Das ist nicht meine Meinung. Eine andere Person hat es gesagt.",
          "Man bildet ihn aus dem Infinitiv: haben, er habe. Kommen, sie komme. Geben, es gebe. Nur sein ist anders: er sei.",
          "Manchmal sieht der Konjunktiv eins genauso aus wie das Präsens. Dann nimmt man den Konjunktiv zwei. Zum Beispiel: Viele Eltern glaubten, ihre Kinder hätten Nachteile."],
     ex:[["Albers sagt, Plattdeutsch höre man kaum noch.","Albers says you hardly hear Low German anymore."],["Sie erklärt, es gebe eine Gegenbewegung.","She explains there is a countermovement."],["Viele behaupten, die Dialekte würden aussterben.","Many claim that dialects are dying out."],["Sie meint, Lernende sollten zuerst Hochdeutsch lernen.","She thinks learners should first learn standard German."]],
     use:[["Ihr Chef sagt: Ich habe keine Zeit. Sie schreiben: Der Chef sagt, er habe keine Zeit.","Your boss says: I have no time. You write: The boss says he has no time."],
          ["Eine Politikerin sagt: Die Lage ist ernst. In der Zeitung steht: Die Politikerin erklärt, die Lage sei ernst.","A politician says: The situation is serious. The newspaper writes: The politician says the situation is serious."],
          ["Mit Freunden spricht man einfacher: Er hat gesagt, dass er keine Zeit hat.","With friends people speak more simply: He said that he has no time."]]},
    {title:"Nicht nur ja oder nein",
     say:["Manchmal antwortet man: Jein. Das ist ja und nein zusammen. Man sagt es gern im Gespräch.",
          "Andere gute Antworten sind: Das kann man so pauschal nicht sagen. Oder: Das hängt davon ab. Durchaus heißt: ja, das stimmt schon."],
     ex:[["Jein, das kommt darauf an.","Yes and no, it depends."],["Das kann man so pauschal nicht sagen.","You can't say that across the board."],["Gibt es Ausnahmen? Durchaus.","Are there exceptions? Certainly."]],
     use:[["Jemand fragt: Ist Deutsch schwer? Sie sagen: Jein. Die Grammatik ist schwer, aber viele Wörter sind leicht.","Someone asks: Is German hard? You say: Yes and no. The grammar is hard, but many words are easy."],
          ["Jemand fragt: Ist das Leben in der Stadt besser? Sie sagen: Das hängt davon ab, was man braucht.","Someone asks: Is life in the city better? You say: That depends on what you need."]]},
    {title:"Wie sicher ist das?",
     say:["Manchmal ist man ganz sicher, manchmal nicht. Hören Sie die Wörter von sehr sicher bis sehr unsicher: mit Sicherheit, mit großer Wahrscheinlichkeit, vermutlich, es ist denkbar, es ist kaum anzunehmen.",
          "Auch dürfte zeigt eine Vermutung. Das dürfte schwierig sein heißt: Das ist wahrscheinlich schwierig."],
     ex:[["Mit großer Wahrscheinlichkeit hören Sie in Bayern Dialekt.","You will very probably hear dialect in Bavaria."],["Das dürfte für Lernende schwierig sein.","That's probably difficult for learners."],["Es ist kaum anzunehmen, dass alle Dialekte verschwinden.","It's hardly likely that all dialects will disappear."]],
     use:[["Sie sehen dunkle Wolken. Sie sagen: Es wird mit großer Wahrscheinlichkeit regnen.","You see dark clouds. You say: It will very probably rain."],
          ["Ein Freund ist noch nicht da. Sie sagen: Er steht vermutlich im Stau.","A friend isn't here yet. You say: He is presumably stuck in traffic."],
          ["Das Licht ist an. Sie sagen: Sie dürfte zu Hause sein.","The light is on. You say: She is probably at home."]]}
  ],
  outro:[
    "Sehr schön! Sie wissen jetzt, was ein Regiolekt ist und warum die Schweiz anders ist. Und Sie können wiedergeben, was andere sagen.",
    "Ihre Aufgabe: Was sagt Professorin Albers? Sagen Sie laut drei Sätze, zum Beispiel: Sie sagt, Plattdeutsch höre man kaum noch. Dann kommt das Quiz. Servus und bis bald!"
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
    "Herzlich willkommen! Hier ist Frau Weber. Heute geht es nicht um richtig oder falsch. Es geht darum, wie ein Satz klingt.",
    "Unser Thema sind kleine Wörter: doch, ja, halt, eben, mal, wohl, schon und eigentlich. Man kann sie oft nicht direkt übersetzen. Aber sie zeigen ein Gefühl: freundlich, überrascht oder genervt.",
    "Sie hören ein Paar. Die beiden planen vielleicht einen Umzug. Achten Sie heute besonders auf den Ton."
  ],
  vocab:[
    ["die Modalpartikel","Ein kleines Wort. Es zeigt, was der Sprecher fühlt oder denkt.","Ohne Modalpartikeln klingt Deutsch oft hart und mechanisch."],
    ["doch","Man erinnert an etwas, das der andere schon weiß. Oft ist man ein bisschen böse.","Das habe ich dir doch gestern gesagt!"],
    ["ja","Beide wissen es schon. Oder: Man ist überrascht.","Du bist ja ganz nass!"],
    ["halt","Es ist so, und man kann es nicht ändern. Das hört man oft in Süddeutschland.","Das ist halt so."],
    ["eben","Es bedeutet das Gleiche wie halt. Das hört man öfter in Norddeutschland. Allein heißt eben: genau!","Dann müssen wir eben früher aufstehen."],
    ["mal","Eine Bitte klingt damit freundlicher und lockerer.","Kannst du mal kurz herkommen?"],
    ["wohl","Man glaubt es, aber man ist nicht ganz sicher.","Er hat den Zug wohl verpasst."],
    ["schon","Man beruhigt jemanden. Oder: im Prinzip ja, aber …","Das wird schon klappen."],
    ["eigentlich","Man beginnt ein neues Thema. Oder: im Prinzip.","Was machst du eigentlich am Wochenende?"],
    ["ruhig","Du darfst das. Es ist kein Problem.","Nimm dir ruhig noch ein Stück Kuchen."],
    ["denn","Eine Frage klingt damit freundlich und interessiert.","Wie geht's dir denn?"],
    ["bloß","Eine Warnung wird stärker. Oder: Man weiß nicht weiter.","Wo habe ich bloß meinen Schlüssel hingelegt?"],
    ["der Unterton","Ein Gefühl, das man hört, aber nicht direkt sagt.","In ihrer Antwort lag ein ironischer Unterton."],
    ["den Ton treffen","So sprechen, wie es zur Situation passt.","Mit den richtigen Partikeln trifft man im Deutschen den Ton."]
  ],
  scene:"Jetzt hören Sie Jana und Felix. Sie sind in ihrer Küche in Leipzig. Felix kann in München arbeiten. Sollen sie umziehen?",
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
    {title:"Doch und ja: Das wissen wir beide",
     say:["Doch und ja sind ähnlich. Beide zeigen: Das ist schon bekannt. Aber der Ton ist anders.",
          "Ja klingt neutral oder überrascht: Du siehst ja ganz aufgeregt aus. Das heißt: Ich sehe es, und du weißt es auch.",
          "Doch klingt oft ein bisschen böse: Ich hab dir doch gesagt, dass die dich nehmen. Das heißt: Warum hast du mir nicht geglaubt? Bei einem Vorschlag klingt doch aber freundlich: Lass uns doch einfach hinfahren."],
     ex:[["Das weißt du doch!","You know that! (Why are you asking?)"],["Das weißt du ja.","As you know."],["Komm doch mit!","Come along! (Why not?)"],["Es regnet ja!","Oh, it's raining!"]],
     use:[["Sie sehen Schnee und sind überrascht. Sie sagen: Es schneit ja!","You see snow and are surprised. You say: Oh, it's snowing!"],
          ["Ein Freund fragt zum dritten Mal nach der Uhrzeit. Sie sagen: Das habe ich dir doch schon gesagt!","A friend asks the time for the third time. You say: I've already told you that!"],
          ["Sie machen einen freundlichen Vorschlag: Bleib doch zum Essen!","You make a friendly suggestion: Why don't you stay for dinner!"]]},
    {title:"Halt und eben: So ist es",
     say:["Mit halt und eben sagt man: Die Situation ist so. Ich kann sie nicht ändern. Halt hört man mehr im Süden, eben mehr im Norden.",
          "Jetzt müssen wir halt entscheiden. Dann bleiben wir eben hier.",
          "Achtung: Eben kann auch allein stehen. Dann heißt es: genau! Die Mieten sind teuer. Eben!"],
     ex:[["Das ist halt so.","That's just how it is."],["Dann nehmen wir eben den späteren Zug.","Then we'll just take the later train."],["Er ist eben kein Morgenmensch.","He's just not a morning person."]],
     use:[["Der Bus ist weg. Sie sagen: Dann gehen wir halt zu Fuß.","The bus has gone. You say: Then we'll just walk."],
          ["Ein Kind fragt: Warum muss ich zur Schule? Der Vater sagt: Das ist eben so.","A child asks: Why do I have to go to school? The father says: That's just how it is."]]},
    {title:"Mal, ruhig, schon und wohl",
     say:["Mal macht eine Bitte locker: Hast du mal kurz Zeit? Ohne mal klingt die Frage ernster.",
          "Mit ruhig gibt man eine Erlaubnis: Nimm dir ruhig Zeit. Schon beruhigt: Das wird schon klappen. Wohl ist eine Vermutung: Das stimmt wohl.",
          "Ein Tipp zur Aussprache: Sprechen Sie diese kleinen Wörter leise und kurz. Betonen Sie das wichtige Wort danach: Das wird schon klappen."],
     ex:[["Schau mal!","Have a look!"],["Setz dich ruhig!","Go ahead and sit down!"],["Das wird schon gutgehen.","It'll be fine."],["Sie ist wohl krank.","She's probably ill."]],
     use:[["Sie brauchen Hilfe. Sie sagen: Kannst du mir mal helfen?","You need help. You say: Can you give me a hand?"],
          ["Ein Gast möchte noch Kuchen. Sie sagen: Nimm ruhig noch ein Stück.","A guest would like more cake. You say: Go ahead, have another piece."],
          ["Eine Freundin hat Angst vor der Prüfung. Sie sagen: Du schaffst das schon.","A friend is afraid of the exam. You say: You'll manage it."]]}
  ],
  outro:[
    "Wunderbar! Sie kennen jetzt die wichtigsten kleinen Wörter. Mit ihnen klingt Ihr Deutsch sehr natürlich.",
    "Ihre Aufgabe: Hören Sie das Gespräch noch einmal. Achten Sie nur auf die kleinen Wörter. Wie klingen sie? Dann kommt das Quiz."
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
    "Willkommen! Ich bin Frau Weber. Heute sprechen wir über Geschichte und über Sprache.",
    "Von neunzehnhunderteinundsechzig bis neunzehnhundertneunundachtzig stand in Berlin eine Mauer. Heute ist sie weg. Aber gibt es noch eine Mauer in den Köpfen? Darüber hören Sie einen Text aus dem Radio.",
    "Der Text ist nicht leicht. Er hat viele Bilder und besondere Wörter. Darum erkläre ich Ihnen zuerst die besonderen Wörter und Bilder."
  ],
  vocab:[
    ["die Wende","Die große politische Veränderung in der DDR in den Jahren 1989 und 1990.","Nach der Wende hat sich ihr Leben völlig verändert."],
    ["die Wiedervereinigung","Aus zwei deutschen Staaten wurde wieder ein Land. Das war am 3. Oktober 1990.","Der Tag der Deutschen Einheit erinnert an die Wiedervereinigung."],
    ["der Mauerfall","Der 9. November 1989. An diesem Tag ging die Berliner Mauer auf.","Den Abend des Mauerfalls wird sie nie vergessen."],
    ["Ossi und Wessi","Alltagswörter für Menschen aus Ostdeutschland und Westdeutschland. Manche finden sie lustig, manche nicht.","Die Begriffe Ossi und Wessi hört man heute seltener."],
    ["die Mauer im Kopf","Die Mauer ist weg, aber viele denken noch immer an Ost und West.","Manche sagen, die Mauer im Kopf stehe noch immer."],
    ["die Ostalgie","Man denkt gern an manche Dinge aus der DDR zurück.","Ostalgie ist mehr als die Sehnsucht nach alten Produkten."],
    ["die Treuhand","Ein Amt nach 1990. Es verkaufte oder schloss die Firmen der DDR.","Die Arbeit der Treuhand ist bis heute umstritten."],
    ["der Umbruch","Vieles ändert sich plötzlich und sehr stark.","Die neunziger Jahre waren eine Zeit des Umbruchs."],
    ["die Biografie mit Bruch","Ein Leben, das sich durch ein Ereignis plötzlich ganz ändert.","Viele Ostdeutsche haben eine Biografie mit Bruch."],
    ["sich etwas zu eigen machen","Etwas von anderen übernehmen, bis es zu einem gehört.","Sie hat sich die neue Freiheit schnell zu eigen gemacht."],
    ["im Nachhinein","Später, wenn man an etwas zurückdenkt.","Im Nachhinein sieht vieles anders aus."],
    ["zwiespältig","Man hat zwei Gefühle gleichzeitig, zum Beispiel Freude und Trauer.","Ihr Verhältnis zur Vergangenheit ist zwiespältig."],
    ["Spuren hinterlassen","Man merkt noch lange, dass etwas passiert ist.","Die Teilung hat tiefe Spuren hinterlassen."],
    ["über etwas Gras wachsen lassen","Warten, bis niemand mehr daran denkt.","Über manches ist längst Gras gewachsen, über anderes nicht."]
  ],
  scene:"Jetzt hören Sie den Text „Die Mauer im Kopf“. Zwei Personen lesen ihn: eine Erzählerin und ein Mann, der damals dabei war.",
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
    {title:"Besondere Wörter in schönen Texten",
     say:["Der Text von heute klingt wie Literatur. Darum gibt es dort Wörter, die man im Alltag selten sagt. Einst heißt früher. Binnen heißt innerhalb von. Jener heißt dieser. Unzählige heißt sehr viele.",
          "Auch der Satzbau ist besonders: Was folgte, war ein Umbruch. Einfach heißt das: Danach kam eine große Veränderung. So wartet man auf das wichtige Wort am Ende."],
     ex:[["wo einst die Mauer stand","where the Wall once stood"],["Binnen eines Jahres verschwand ein Staat.","Within a year a state disappeared."],["Was folgte, war ein Umbruch.","What followed was an upheaval."],["Und doch fragen sich viele …","And yet many ask themselves …"]],
     use:[["In einem alten Buch lesen Sie: Hier stand einst ein Schloss. Im Alltag sagt man: Hier stand früher ein Schloss.","In an old book you read: Here once stood a castle. In everyday life people say: There used to be a castle here."],
          ["In einem Brief vom Amt steht: Antworten Sie binnen zwei Wochen. Einfach heißt das: Sie haben zwei Wochen Zeit.","A letter from an office says: Reply within two weeks. Put simply: You have two weeks."]]},
    {title:"Bilder in der Sprache",
     say:["Der Text benutzt viele Bilder. Das wichtigste Bild ist die Mauer im Kopf. Die echte Mauer ist weg. Aber die Menschen denken noch in Ost und West.",
          "Über etwas wächst Gras. Das heißt: Man vergisst es langsam. Etwas nicht verwinden heißt: lange traurig über etwas sein.",
          "Am Ende hören Sie im Text: Die Mauer im Kopf fällt nicht mit einem Datum, sondern mit Generationen. Das heißt: Es dauert sehr lange. Vielleicht denken erst die Kinder und Enkel anders."],
     ex:[["Über die Sache ist längst Gras gewachsen.","That matter has long been forgotten."],["Sie hat den Verlust nie verwunden.","She never got over the loss."],["Die Teilung hat tiefe Spuren hinterlassen.","The division left deep marks."]],
     use:[["Zwei Freunde hatten vor Jahren einen Streit. Heute sagen sie: Darüber ist Gras gewachsen.","Two friends had an argument years ago. Today they say: That's water under the bridge."],
          ["Sie erzählen von einer schweren Zeit: Diese Jahre haben Spuren hinterlassen.","You talk about a hard time: Those years left their mark."]]},
    {title:"Wörter für Gefühle",
     say:["Einige Wörter zeigen Gefühle sehr genau. Jemanden belächeln heißt: über ihn lächeln und ihn nicht ernst nehmen. Gekränkt sein heißt: traurig und verletzt sein, weil jemand keinen Respekt gezeigt hat.",
          "Zwiespältig heißt: Man hat zwei Gefühle gleichzeitig. Man ist zum Beispiel dankbar und auch verletzt."],
     ex:[["Seine Sorgen wurden belächelt.","His worries were smiled at condescendingly."],["Sie war gekränkt, weil niemand ihre Arbeit würdigte.","She was hurt because no one appreciated her work."],["Ich habe ein zwiespältiges Verhältnis zu dieser Stadt.","I have mixed feelings about this city."]],
     use:[["Sie haben eine neue Idee, aber die Kollegen lächeln nur. Sie sagen: Meine Idee wurde belächelt.","You have a new idea, but your colleagues only smile. You say: My idea was not taken seriously."],
          ["Sie ziehen um. Sie freuen sich, aber Sie sind auch traurig. Sie sagen: Ich habe zwiespältige Gefühle.","You are moving. You are glad, but also sad. You say: I have mixed feelings."]]}
  ],
  outro:[
    "Vielen Dank fürs Zuhören! Das war ein schwieriger Text. Sie kennen jetzt besondere Wörter, starke Bilder und genaue Wörter für Gefühle.",
    "Ihre Aufgabe: Welches Ereignis war wichtig für Ihr Land oder Ihre Familie? Erzählen Sie laut in fünf Sätzen. Benutzen Sie ein Bild aus dieser Stunde. Dann kommt das Quiz."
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
          text, lang: "en" | "de", en: translation shown in the transcript, word: the part of text shown in bold,
          rest: silence before it in ms, where the usual one is too short,
          pic: a picture shown under the line (see visuals.js),
          v: what the line is, for the video (see acTag)}
   Every line has the same pace (the learner's setting): changing it from line to line breaks the rhythm. */
const AC_LEVELS=["A1","A2","B1","B2","C1","C2"];
// A word, its explanation and its example are one line, so the voice says them in one breath instead of three clipped pieces.
const acEnd=t=>/[.!?…:]$/.test(t)?t:t+".";
function acWord(add,s,word,mean,ex,en){
  return add(s,"t",[/[.!?…]$/.test(word)?word:word+":",acEnd(mean),ex].filter(Boolean).join(" "),"de",{word,en:en||"",rest:1100});
}
function acExamples(add,s,ex){
  if(ex.length) return add(s,"t",ex.map(([de])=>acEnd(de)).join(" "),"de",{en:ex.map(x=>x[1]).filter(Boolean).join(" / ")});
}
// What a line is, for the video (video.js): v.k = "head", "say", "ex", "use" (v.p: number of the part), "word" (v.v: the entry) or "note".
const acTag=(l,v)=>{ if(l) l.v=v; };
const AC_ORD=["Teil eins","Teil zwei","Teil drei","Teil vier","Teil fünf","Teil sechs","Teil sieben","Teil acht"];
// The rule in parts: title, explanation, examples, then everyday situations in which to use it.
// pics: the pictures of the class, by number of the part (see visuals.js). A picture belongs to the title line of its part.
const acPics=c=>(typeof CLASS_VISUALS!=="undefined"&&CLASS_VISUALS[c.id])||{};
function acPoints(add,s,points,say,pics){
  points.forEach((p,i)=>{
    if(points.length>1&&p.title&&AC_ORD[i]) add(s,"n",AC_ORD[i]+": "+p.title,"de",{head:true,rest:1000,pic:p.pic||pics[i],v:{k:"head",p:i}});
    p.say.forEach(x=>acTag(say(x),{k:"say",p:i})); acTag(acExamples(add,s,p.ex),{k:"ex",p:i});
    if(p.use&&p.use.length){ add(s,"n","Und so benutzen Sie das:","de",{en:"And this is how you use it:",v:{k:"use",p:i}}); p.use.forEach(([de,en])=>add(s,"t",de,"de",{en:en||"",v:{k:"use",p:i}})); }
  });
}
function acBuild(c){
  const L=AC_LEVELS.indexOf(c.level);
  // Classes Frau Weber wrote before lessons became all-German still have an English narrator up to B1.
  const nl=c.kind!=="grammar"&&/^ai-/.test(c.id)&&!c.german&&L<=2?"en":"de";
  const S=[], lines=[];
  const sec=t=>{ S.push(t); return S.length-1; };
  const add=(s,who,text,lang,o)=>{ const l=Object.assign({s,who,text,lang},o||{}); lines.push(l); return l; };
  if(c.kind==="grammar") return acBuildGrammar(c,L,S,lines,sec,add);
  // Narrator text is a German string, or [German, English]; the English is only shown when asked for.
  const nar=(s,x)=>{ const [t,en]=Array.isArray(x)?x:[x,""]; return add(s,"n",t,nl,{en:en||""}); };
  const own=(s,t,en)=>add(s,"n",t,"de",{en});
  let s=sec("Einführung"); c.intro.forEach(x=>nar(s,x));
  // The grammar comes first, with examples and situations in which to use it; the words come at the end, before the summary.
  s=sec("Grammatik"); acPoints(add,s,c.points,x=>nar(s,x),acPics(c));
  s=sec("Hören"); nar(s,c.scene);
  if(L<=2) own(s,"Sie verstehen nicht alles? Das ist kein Problem. Hören Sie einfach zu.","You don't understand everything? No problem. Just listen.");
  c.dialogue.forEach(([k,de,tr])=>add(s,k,de,"de",{en:tr||""}));
  s=sec("Noch einmal hören");
  own(s,"Hören Sie das jetzt noch einmal. Achten Sie dabei auf die Grammatik.","Now listen once more. This time, notice the grammar.");
  c.dialogue.forEach(([k,de,tr])=>add(s,k,de,"de",{en:tr||""}));
  s=sec("Wortschatz");
  own(s,"Jetzt kommen die wichtigen Wörter aus dieser Stunde.","Now the key words from this class.");
  if(nl==="de") c.vocab.forEach(v=>acTag(acWord(add,s,...v),{k:"word",v}));
  else c.vocab.forEach(([de,mean,ex])=>{ add(s,"t",de,"de",{rest:900}); nar(s,mean); add(s,"t",ex,"de"); });
  s=sec("Zusammenfassung"); c.outro.forEach(x=>nar(s,x));
  return {sections:S, lines:lines.filter(l=>l.text)};
}
// Grammar classes are passive and entirely in (simple) German:
// intro → the rule, explained → the scene → the grammar in the scene → key words → summary → quiz (in the app).
function acBuildGrammar(c,L,S,lines,sec,add){
  let s=sec("Einführung"); c.intro.forEach(t=>add(s,"n",t,"de"));
  s=sec("Die Regel");
  acPoints(add,s,c.points,t=>add(s,"n",t,"de"),acPics(c));
  s=sec("Hören"); add(s,"n",c.scene,"de");
  c.dialogue.forEach(([k,de,tr])=>add(s,k,de,"de",{en:tr||""}));
  if(c.notes&&c.notes.length){
    s=sec("Im Gespräch"); add(s,"n","Schauen wir uns jetzt ein paar Sätze aus dem Gespräch genauer an.","de");
    c.notes.forEach(([q,e])=>acTag(acWord(add,s,q,e),{k:"note",q}));
  }
  s=sec("Wortschatz"); add(s,"n","Jetzt hören Sie die wichtigsten Wörter für diese Stunde.","de");
  c.vocab.forEach(v=>acTag(acWord(add,s,...v),{k:"word",v}));
  s=sec("Zusammenfassung"); c.outro.forEach(t=>add(s,"n",t,"de"));
  return {sections:S, lines:lines.filter(l=>l.text)};
}
// Estimated seconds at the default pace (1x): about 10 characters/s in German, 11.3 in English, plus the silence between lines.
function acSeconds(script, from){
  let t=0; script.lines.slice(from||0).forEach(l=>{ t+=l.text.length/(l.lang==="de"?10:11.3)+0.7+0.4*((l.text.match(/[.!?] /g)||[]).length); });
  return t;
}
if (typeof module !== "undefined") module.exports = {AUDIO_CLASSES, acBuild, acSeconds, AC_LEVELS};
