/* Grammar classes: one grammar point per class, A1 to C2, entirely in simple German and fully passive.
   Topics cover the grammar inventory of the Goethe/telc exams (Profile deutsch), one class per point, in teaching order (n).
   A class plays as: intro → the rule, explained with how and why, with examples → a scene that uses
   the form many times → "Im Gespräch": sentences from the scene, explained → key words → summary. The only active part is the quiz.

   Fields (see audio-classes.js for the shared ones; for grammar classes every narrator text is German):
   - kind: "grammar", n: position in the level's curriculum
   - points: [{title, say:[narrator lines that explain the rule], ex:[[German example, English for the transcript]]}]
   - vocab: [German word, German explanation, German example]
   - notes: [[a sentence from the scene, what it shows]]
*/
const GRAMMAR_CLASSES = [
{
  id:"g-a1-artikel",
  n:4,
  level:"A1",
  kind:"grammar",
  title:"Der, die, das – ein, eine, kein",
  en:"Articles and kein",
  topic:"Grammar · Articles",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir die Artikel: der, die, das, ein, eine und kein.",
    "Im Deutschen hat jedes Nomen ein Genus. Das ist wichtig für fast alles in der Grammatik. Hören Sie gut zu."
  ],
  vocab:[
    ["der Tisch","Ein Möbelstück. Man isst und arbeitet am Tisch. Der Tisch ist maskulin.","Der Tisch ist groß."],
    ["die Lampe","Sie macht Licht. Die Lampe ist feminin.","Die Lampe ist neu."],
    ["das Sofa","Man sitzt bequem auf dem Sofa. Das Sofa ist neutral.","Das Sofa ist bequem."],
    ["die Stühle","Mehrere Stühle. Im Plural ist der Artikel immer die.","Die Stühle sind alt."],
    ["ein Tisch","Der unbestimmte Artikel für maskuline Nomen.","Das ist ein Tisch."],
    ["eine Lampe","Der unbestimmte Artikel für feminine Nomen.","Das ist eine Lampe."],
    ["kein Sofa","Das Negativ von ein Sofa.","Wir haben kein Sofa."],
    ["keine Stühle","Das Negativ im Plural.","Wir haben keine Stühle."]
  ],
  scene:"Jetzt hören Sie ein Gespräch in einer neuen Wohnung. Mia zeigt ihrem Freund Ben die Wohnung. Achten Sie auf der, die, das, ein und kein.",
  speakers:{"A":"Mia","B":"Ben"},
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
    {"title":"Was ist ein Artikel?","say":["Ein Artikel ist ein kleines Wort vor einem Nomen. Im Deutschen gibt es mehrere Formen: der, die, das, ein, eine und kein.","Der Artikel ist sehr wichtig. Er zeigt das Genus des Nomens, und später auch den Fall, also die Rolle im Satz. Darum ist er wie ein Schild vor dem Nomen."],"ex":[["der Tisch, ein Tisch","the table, a table"],["die Lampe, eine Lampe","the lamp, a lamp"]]},
    {"title":"Drei Genera: der, die, das","say":["Jedes deutsche Nomen hat ein Genus. Es gibt drei: maskulin mit der, feminin mit die, und neutral mit das. Der Tisch, die Lampe, das Sofa.","Das Genus hat oft nichts mit der Bedeutung zu tun. Ein Tisch ist nicht männlich, und das Mädchen ist ein Mädchen, aber neutral. Das Genus ist eine Regel der Sprache, keine Regel der Natur.","Bei Personen passt das Genus meistens: der Mann, die Frau, der Lehrer, die Lehrerin."],"ex":[["der Kühlschrank","the fridge"],["die Wohnung","the flat"],["das Bett","the bed"]]},
    {"title":"Wie lernt man das Genus?","say":["Der wichtigste Tipp: Lernen Sie jedes Nomen mit seinem Artikel, wie ein einziges Wort. Nicht Tisch, sondern der Tisch. Nicht Lampe, sondern die Lampe.","Es gibt auch ein paar Hilfen. Nomen auf u n g, h e i t, k e i t und s c h a f t sind immer feminin: die Wohnung, die Freiheit. Nomen auf c h e n und l e i n sind immer neutral: das Mädchen, das Brötchen.","Viele Nomen auf e sind feminin: die Lampe, die Tasche, die Küche. Und Wochentage, Monate und Jahreszeiten sind maskulin: der Montag, der Mai, der Sommer.","Ein letzter Tipp: Benutzen Sie Farben. Viele Lernende schreiben maskuline Wörter blau, feminine rot und neutrale grün."],"ex":[["die Wohnung, die Zeitung","the flat, the newspaper"],["das Mädchen, das Brötchen","the girl, the bread roll"],["der Montag, der Sommer","Monday, summer"]]},
    {"title":"Der Plural: immer die","say":["Im Plural ist es ganz einfach. Der Artikel ist immer die, egal ob das Nomen im Singular der, die oder das hat.","Der Tisch, die Tische. Die Lampe, die Lampen. Das Bett, die Betten.","Das Nomen bekommt im Plural oft eine Endung. Das lernen Sie im nächsten Kurs genauer."],"ex":[["die Tische, die Lampen, die Betten","the tables, the lamps, the beds"]]},
    {"title":"Bestimmt oder unbestimmt?","say":["Der, die und das sind bestimmte Artikel. Man benutzt sie für etwas Bekanntes oder Konkretes. Die Lampe hier. Der Tisch in meiner Küche. Beide Personen wissen, welche Lampe gemeint ist.","Ein und eine sind unbestimmte Artikel. Man benutzt sie für etwas Neues oder Unbekanntes. Ich habe eine Lampe gekauft. Welche Lampe? Das ist noch nicht klar.","Oft hört man beides nacheinander: Da ist ein Tisch. Der Tisch ist schön. Zuerst ist der Tisch neu, dann ist er bekannt.","Die Formen: Für der und das sagt man ein. Für die sagt man eine. Im Plural gibt es keinen unbestimmten Artikel. Man sagt einfach: Ich habe Stühle."],"ex":[["der Tisch: ein Tisch","the table: a table"],["die Lampe: eine Lampe","the lamp: a lamp"],["das Sofa: ein Sofa","the sofa: a sofa"]]},
    {"title":"Kein: das Negativ","say":["Wie sagt man nein zu einem Nomen? Mit kein. Kein ist das Negativ von ein.","Ein Sofa, kein Sofa. Eine Lampe, keine Lampe. Und im Plural: Stühle, keine Stühle. Kein hat die gleichen Endungen wie ein, aber es gibt auch eine Pluralform: keine.","Wann sagt man kein und wann nicht? Kein steht vor einem Nomen mit ein oder ohne Artikel. Nicht benutzt man für Verben, Adjektive und Nomen mit der, die, das.","Ich habe keine Küche. Aber: Die Küche ist nicht groß. Und: Ich koche nicht."],"ex":[["Das ist kein Sofa.","That's not a sofa."],["Ich habe keine Zeit.","I don't have time."],["Die Küche ist nicht groß.","The kitchen isn't big."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Lernende raten das Genus nach der Bedeutung. Aber das Mädchen ist neutral, und der Löffel ist maskulin. Vertrauen Sie nicht auf die Logik, sondern lernen Sie den Artikel mit.","Ein zweiter Fehler: Ich habe nicht Zeit. Richtig ist: Ich habe keine Zeit. Vor einem Nomen ohne Artikel steht kein.","Keine Sorge: Auch wenn Sie den falschen Artikel sagen, verstehen die Deutschen Sie fast immer."],"ex":[["Ich habe keine Zeit.","I don't have time."],["das Mädchen","the girl"]]}
  ],
  outro:[
    "Sehr gut! Jedes Nomen hat einen Artikel: der, die oder das. Lernen Sie ihn immer mit. Ein und eine sind für neue Dinge, der, die, das für bekannte Dinge. Und kein ist das Negativ.",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Welcher Artikel steht immer im Plural?","o":["der","die","das"],"a":1,"why":"Im Plural ist der Artikel immer die.","en":{"q":"Which article is always used in the plural?","why":"Plural nouns always take die."}},
    {"q":"Ergänzen Sie: Das ist ___ Lampe. (die Lampe)","o":["ein","eine","einen"],"a":1,"why":"Lampe ist feminin. Darum: eine Lampe.","en":{"q":"Complete: Das ist ___ Lampe. (die Lampe)","why":"Lampe is feminine, so eine."}},
    {"q":"Sie haben keine Zeit. Was sagen Sie?","o":["Ich habe nicht Zeit.","Ich habe keine Zeit.","Ich habe kein Zeit."],"a":1,"why":"Vor einem Nomen steht kein. Zeit ist feminin: keine Zeit.","en":{"q":"How do you say: I have no time?","why":"With a noun, use kein. Zeit is feminine: keine Zeit."}},
    {"q":"Mia hat keinen Tisch. Was sagt sie?","o":["Ich habe keinen Tisch.","Ich habe nicht Tisch.","Ich habe ein Tisch."],"a":0,"why":"Ich habe keinen Tisch. Nach haben wird kein bei der-Wörtern zu keinen.","en":{"q":"Mia doesn't have a table. What does she say?","why":"Ich habe keinen Tisch. After haben, der words take keinen."}},
    {"q":"Welche Endung ist immer feminin?","o":["-chen","-ung","-er"],"a":1,"why":"Nomen auf -ung sind feminin: die Wohnung.","en":{"q":"Which ending makes a noun feminine?","why":"Nouns ending in -ung are feminine: die Wohnung."}},
    {"say":"Bilden Sie einen Satz mit kein: das / sein / Sofa","de":"Das ist kein Sofa.","en":{"q":"Say in German: That's not a sofa."}}
  ],
  notes:[
    ["Ist das die Küche?","Die Küche: feminin. Gemeint ist die Küche in dieser Wohnung, also den bestimmten Artikel."],
    ["Der Kühlschrank ist neu.","Der Kühlschrank: maskulin."],
    ["Nein, das ist kein Sofa. Das ist ein Bett.","Kein Sofa ist das Negativ. Und ein Bett ist neu in der Situation, deshalb ein, nicht das."],
    ["Und die Lampe? Die Lampe ist toll!","Die Lampe: feminin, und man sieht sie, sie ist bekannt."],
    ["Nein, ich habe keine Stühle.","Stühle ist Plural. Das Negativ im Plural ist keine."]
  ]
},
{
  id:"g-a1-akkusativ",
  n:6,
  level:"A1",
  kind:"grammar",
  title:"Ich brauche einen Tisch: der Akkusativ",
  en:"The accusative case",
  topic:"Grammar · Cases",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir den Akkusativ. Das ist der zweite Fall im Deutschen.",
    "Sie brauchen ihn immer, wenn Sie sagen, was Sie haben, brauchen, kaufen oder sehen. Also sehr oft!"
  ],
  vocab:[
    ["Ich habe …","Besitz. Nach haben kommt der Akkusativ.","Ich habe einen Hund."],
    ["Ich brauche …","Das ist nötig für mich. Danach kommt der Akkusativ.","Ich brauche einen Stift."],
    ["Ich kaufe …","Man bezahlt im Geschäft. Danach kommt der Akkusativ.","Ich kaufe den Mantel."],
    ["Ich sehe …","Man sieht mit den Augen. Danach kommt der Akkusativ.","Ich sehe den Bus."],
    ["Es gibt …","Das existiert. Auch danach kommt der Akkusativ.","Es gibt einen Park."],
    ["der Mantel, den Mantel","Der bestimmte Artikel im Akkusativ: der wird zu den.","Ich nehme den Mantel."],
    ["ein Hut, einen Hut","Der unbestimmte Artikel im Akkusativ: ein wird zu einen.","Ich suche einen Hut."],
    ["kein Schirm, keinen Schirm","Das Negativ im Akkusativ: kein wird zu keinen.","Ich habe keinen Schirm."]
  ],
  scene:"Jetzt hören Sie ein Gespräch in einem Kleidungsgeschäft. Es ist kalt, und Paul braucht warme Sachen. Die Verkäuferin hilft ihm. Achten Sie auf den, einen und keinen.",
  speakers:{"A":"Verkäuferin","B":"Paul"},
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
    {"title":"Was ist ein Fall?","say":["Im Deutschen hat jedes Nomen im Satz eine Rolle. Diese Rolle nennt man Fall, oder Kasus. Es gibt vier Fälle: Nominativ, Akkusativ, Dativ und Genitiv.","Heute lernen wir die ersten zwei: den Nominativ und den Akkusativ. Den Fall sieht man meistens nicht am Nomen, sondern am Artikel. Darum sind die Artikel so wichtig."],"ex":[["Der Mantel ist blau.","The coat is blue."],["Ich kaufe den Mantel.","I'm buying the coat."]]},
    {"title":"Subjekt und Objekt","say":["Das Subjekt macht die Aktion. Man fragt: Wer? Ich kaufe einen Mantel. Wer kauft? Ich. Ich ist das Subjekt. Das Subjekt steht im Nominativ.","Das Objekt bekommt die Aktion. Man fragt: Wen oder was? Ich kaufe einen Mantel. Was kaufe ich? Einen Mantel. Der Mantel ist das Objekt. Dieses Objekt steht im Akkusativ.","Viele wichtige Verben haben ein Akkusativobjekt: haben, brauchen, kaufen, sehen, nehmen, finden, suchen, besuchen. Und auch der Ausdruck es gibt."],"ex":[["Ich brauche einen Schal.","I need a scarf."],["Er sieht den Bus.","He sees the bus."],["Es gibt einen Park hier.","There's a park here."]]},
    {"title":"Was ändert sich im Akkusativ?","say":["Jetzt die gute Nachricht: Im Akkusativ ändert sich nur das Maskulinum. Der wird zu den. Ein wird zu einen. Kein wird zu keinen. Und mein wird zu meinen.","Der Mantel ist blau. Ich nehme den Mantel. Ein Hund ist hier. Ich habe einen Hund.","Bei feminin, neutral und Plural ändert sich nichts. Die Mütze ist rot. Ich nehme die Mütze. Das Hemd ist schön. Ich nehme das Hemd.","Sie müssen also nur auf ein Genus aufpassen: das Maskulinum. Hören Sie auf das n am Ende: den, einen, keinen."],"ex":[["Der Mantel ist blau. Ich nehme den Mantel.","The coat is blue. I'll take the coat."],["Ein Hund ist hier. Ich habe einen Hund.","A dog is here. I have a dog."],["Die Mütze ist rot. Ich nehme die Mütze.","The hat is red. I'll take the hat."]]},
    {"title":"Warum braucht das Deutsche den Akkusativ?","say":["In vielen Sprachen zeigt nur die Wortstellung, wer das Subjekt ist. Das erste Nomen ist das Subjekt, das zweite ist das Objekt.","Im Deutschen ist die Wortstellung freier. Man kann den Satz auch mit dem Objekt beginnen, wenn man es betonen möchte. Den Hut finde ich super.","Hier zeigt das Wort den: Der Hut ist das Objekt, nicht das Subjekt. So verstehen alle den Satz, egal wo die Teile stehen. Der Fall macht die freie Wortstellung möglich."],"ex":[["Den Hut finde ich super.","I think the hat is great."],["Einen Schal habe ich schon.","I already have a scarf."]]},
    {"title":"Die Pronomen im Akkusativ","say":["Auch Pronomen haben einen Akkusativ. Für Personen: ich wird zu mich, du wird zu dich, er wird zu ihn, wir wird zu uns, ihr wird zu euch. Sie, sie und es bleiben gleich.","Für Dinge benutzt man das Pronomen nach dem Genus: den Mantel, ihn. Die Mütze, sie. Das Hemd, es.","Wie finden Sie den Mantel? Ich finde ihn schön. Und die Mütze? Ich nehme sie."],"ex":[["Wie finden Sie den Mantel? Ich finde ihn schön.","How do you like the coat? I like it."],["Und die Mütze? Ich nehme sie.","And the hat? I'll take it."],["Ich liebe dich.","I love you."]]},
    {"title":"Typische Fehler","say":["Der häufigste Fehler: Ich habe ein Hund. Richtig ist: Ich habe einen Hund. Denken Sie bei maskulinen Nomen nach haben, brauchen und kaufen immer an das n.","Ein zweiter Fehler: Lernende ändern auch feminine Nomen: Ich nehme dien Mütze. Nein, feminin bleibt gleich: die Mütze.","Und ein Hinweis: Nach sein gibt es keinen Akkusativ. Das ist ein Mantel. Er ist ein guter Lehrer. Sein verbindet nur zwei Dinge im Nominativ."],"ex":[["Ich habe einen Hund.","I have a dog."],["Das ist ein Mantel.","That's a coat."]]}
  ],
  outro:[
    "Sehr gut! Der Akkusativ ist das Objekt. Nur das Maskulinum ändert sich: den, einen, keinen, und ihn. Viele Verben brauchen den Akkusativ: haben, brauchen, kaufen, sehen, und es gibt.",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Ergänzen Sie: Ich brauche ___ Stift. (der Stift)","o":["ein","einen","eine"],"a":1,"why":"Der Stift ist maskulin und hier das Objekt: einen Stift.","en":{"q":"Complete: Ich brauche ___ Stift. (der Stift)","why":"Masculine object: einen."}},
    {"q":"„Den Mann sieht der Hund.“ Wer sieht wen?","o":["Der Mann sieht den Hund.","Der Hund sieht den Mann."],"a":1,"why":"Den Mann ist das Objekt. Der Hund ist das Subjekt.","en":{"q":"'Den Mann sieht der Hund.' Who sees whom?","o":["The man sees the dog","The dog sees the man"],"why":"Den Mann is the object; der Hund is the subject."}},
    {"q":"Ergänzen Sie: Ich nehme ___ Mütze. (die Mütze)","o":["den","die","der"],"a":1,"why":"Feminine Wörter ändern sich im Akkusativ nicht: die Mütze.","en":{"q":"Complete: Ich nehme ___ Mütze. (die Mütze)","why":"Feminine words don't change in the accusative."}},
    {"q":"Was kauft Paul in diesem Geschäft nicht?","o":["Eine Mütze","Einen Regenschirm","Einen Mantel"],"a":1,"why":"Im Geschäft hört er: Wir haben keinen Schirm. Er kauft ihn im Supermarkt.","en":{"q":"What did Paul NOT buy in the shop?","o":["A hat","An umbrella","A coat"],"why":"Wir haben keinen Schirm. He'll buy it at the supermarket."}},
    {"q":"Ich finde den Mantel schön. Kürzer: Ich finde ___ schön.","o":["er","ihn","es"],"a":1,"why":"Der Mantel ist maskulin. Im Akkusativ sagt man ihn.","en":{"q":"Replace the object: Ich finde den Mantel schön → Ich finde ___ schön.","why":"Masculine accusative pronoun: ihn."}},
    {"say":"Bilden Sie einen Satz mit kein: ich / haben / Schirm","de":"Ich habe keinen Schirm.","en":{"q":"Say in German: I don't have an umbrella."}}
  ],
  notes:[
    ["Ich brauche einen Mantel.","Brauchen hat ein Objekt. Der Mantel ist maskulin, deshalb einen Mantel."],
    ["Ich nehme den Mantel in Blau.","Der bestimmte Artikel im Akkusativ: den."],
    ["Aber ich habe keinen Hut.","Das Negativ im Akkusativ: keinen."],
    ["Den Hut finde ich super!","Das Objekt steht am Anfang. Wegen den wissen wir trotzdem: Der Hut ist das Objekt."],
    ["Was kostet die Mütze?","Hier ist die Mütze das Subjekt. Die Mütze kostet zwölf Euro."],
    ["Dann nehme ich den Hut und die Mütze.","Den Hut, maskulin, ändert sich. Die Mütze, feminin, bleibt gleich."]
  ]
},
{
  id:"g-a1-modalverben",
  n:9,
  level:"A1",
  kind:"grammar",
  title:"Ich kann, ich muss, ich will: Modalverben",
  en:"Modal verbs and the sentence bracket",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir die Modalverben: können, müssen, wollen, dürfen, sollen und möchten.",
    "Mit Modalverben sagen wir, ob wir etwas können, müssen oder wollen. Und wir lernen die Satzklammer, eine sehr wichtige Regel im Deutschen."
  ],
  vocab:[
    ["können","Ich habe die Fähigkeit oder die Möglichkeit.","Ich kann gut schwimmen."],
    ["müssen","Es ist nötig, es gibt keine andere Möglichkeit.","Ich muss heute arbeiten."],
    ["wollen","Ich habe einen starken Wunsch.","Wir wollen ins Kino gehen."],
    ["dürfen","Es ist erlaubt.","Hier darf man nicht rauchen."],
    ["möchten","Ein höflicher Wunsch.","Ich möchte einen Kaffee trinken."],
    ["sollen","Eine andere Person sagt: Du sollst das machen.","Du sollst mehr Wasser trinken."]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen zwei Freunden, Lukas und Emma. Sie planen den Samstag. Achten Sie auf die Modalverben und das Verb am Ende.",
  speakers:{"A":"Lukas","B":"Emma"},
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
    {"title":"Was sind Modalverben?","say":["Modalverben sind Verben, die ein anderes Verb verändern. Sie sagen, wie wir zu einer Aktion stehen: Können wir es? Müssen wir es? Wollen wir es?","Ich schwimme ist eine Tatsache. Ich kann schwimmen ist eine Fähigkeit. Ich muss schwimmen ist eine Pflicht. Ich will schwimmen ist ein Wunsch.","Es gibt sechs wichtige Modalverben: können, müssen, wollen, dürfen, sollen und möchten."],"ex":[["Ich kann schwimmen.","I can swim."],["Ich muss arbeiten.","I have to work."],["Ich will ins Kino gehen.","I want to go to the cinema."]]},
    {"title":"Die Bedeutungen","say":["Können bedeutet: Ich habe die Fähigkeit, oder es ist möglich. Ich kann Gitarre spielen. Am Montag kann ich kommen.","Müssen bedeutet: Es ist nötig. Ich muss arbeiten. Dürfen bedeutet: Es ist erlaubt. Hier darf man parken. Nicht dürfen bedeutet: Es ist verboten.","Wollen ist ein starker Wunsch oder ein Plan. Möchten ist ein höflicher Wunsch. Und sollen bedeutet: Eine andere Person sagt, ich soll das machen. Der Arzt sagt, ich soll mehr schlafen."],"ex":[["Hier darf man parken.","You may park here."],["Ich soll mehr schlafen.","I'm supposed to sleep more."],["Am Montag kann ich kommen.","I can come on Monday."]]},
    {"title":"Die Satzklammer","say":["Jetzt die wichtigste Regel. Ein Modalverb kommt fast immer mit einem zweiten Verb. Dieses zweite Verb steht im Infinitiv und ganz am Ende des Satzes.","Das Modalverb steht auf Position zwei. Der Infinitiv steht am Ende. Alles andere steht dazwischen. Ich kann am Samstag leider nicht schwimmen.","Das nennt man die Satzklammer. Das Modalverb und der Infinitiv sind wie zwei Hände, die den Satz halten.","Warum ist das wichtig für das Hören? Die eigentliche Aktion kommt erst am Ende. Wir wollen heute Abend mit Freunden ins Kino gehen. Erst bei gehen wissen Sie genau, was passiert. Hören Sie deshalb immer bis zum Ende!"],"ex":[["Ich kann am Samstag nicht schwimmen.","I can't swim on Saturday."],["Wir wollen heute Abend ins Kino gehen.","We want to go to the cinema tonight."]]},
    {"title":"Die Formen","say":["Modalverben sind unregelmäßig. Aber es gibt ein klares Muster.","Erstens: Bei ich und er gibt es keine Endung. Ich kann, er kann. Ich muss, sie muss. Ich will, er will.","Zweitens: Bei ich, du und er ändert sich oft der Vokal. Können: ich kann. Müssen: ich muss. Dürfen: ich darf. Wollen: ich will. Bei wir, ihr und sie ist alles wieder normal: wir können, ihr könnt, sie können.","Drittens: Bei du hören Sie wie immer s t. Du kannst, du musst, du darfst, du willst."],"ex":[["ich kann, du kannst, er kann","I can, you can, he can"],["ich muss, du musst, sie muss","I must, you must, she must"],["ich darf, du darfst, wir dürfen","I may, you may, we may"]]},
    {"title":"Fragen mit Modalverben","say":["In einer Ja-Nein-Frage steht das Modalverb am Anfang. Der Infinitiv bleibt am Ende. Kannst du mitkommen? Darf ich hier parken?","In einer W-Frage kommt zuerst das Fragewort, dann das Modalverb, und der Infinitiv am Ende. Was willst du machen? Wann musst du gehen?","Die Klammer bleibt also immer gleich: Das Modalverb vorne, der Infinitiv am Ende."],"ex":[["Kannst du mitkommen?","Can you come along?"],["Darf ich hier parken?","May I park here?"],["Was willst du machen?","What do you want to do?"]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Ich kann schwimmen gehen am Samstag. Im Deutschen muss gehen ans Ende: Ich kann am Samstag schwimmen gehen.","Ein zweiter Fehler: Ich kann zu schwimmen. Nach Modalverben steht nie zu. Nur der reine Infinitiv.","Und noch einer: ich kannst oder er musst. Denken Sie daran: ich und er haben keine Endung."],"ex":[["Ich kann am Samstag schwimmen gehen.","I can go swimming on Saturday."]]}
  ],
  outro:[
    "Sehr gut! Das Modalverb steht auf Position zwei, das zweite Verb am Ende. Das ist die Satzklammer. Können, müssen, wollen, dürfen, sollen und möchten sind unregelmäßig. Bei ich und er gibt es keine Endung.",
    "Jetzt kommt das Quiz."
  ],
  quiz:[
    {"q":"Welcher Satz ist richtig?","o":["Ich muss arbeiten heute.","Ich muss heute arbeiten.","Ich heute muss arbeiten."],"a":1,"why":"Das Modalverb steht auf Position zwei. Der Infinitiv steht am Ende.","en":{"q":"Which word order is correct?","why":"Modal verb in position two, infinitive at the end."}},
    {"q":"Ergänzen Sie: ___ du mitkommen?","o":["Kann","Kannst","Können"],"a":1,"why":"Mit du sagt man: du kannst.","en":{"q":"Complete: ___ du mitkommen?","why":"du kannst."}},
    {"q":"Warum können sie am Abend nicht schwimmen gehen?","o":["Emma muss arbeiten.","Das Schwimmbad schließt um sechs.","Lukas kann nicht schwimmen."],"a":1,"why":"Das Schwimmbad schließt um sechs.","en":{"q":"Why can't they go swimming in the evening?","o":["Emma has to work","The pool closes at six","Lukas can't swim"]}},
    {"q":"„Hier darf man nicht rauchen“ bedeutet:","o":["Sie müssen hier rauchen.","Rauchen ist hier verboten.","Sie möchten hier rauchen."],"a":1,"why":"Nicht dürfen heißt: Es ist verboten.","en":{"q":"'Hier darf man nicht rauchen' means…","o":["You must smoke here","You're not allowed to smoke here","You want to smoke here"],"why":"dürfen nicht = not allowed."}},
    {"q":"Ergänzen Sie: Er ___ ein neues Auto kaufen. (wollen)","o":["will","wollt","willt"],"a":0,"why":"Er will. Das Verb hat hier keine Endung.","en":{"q":"Complete: Er ___ ein neues Auto kaufen. (wollen)","why":"er will, without an ending."}},
    {"say":"Bilden Sie einen Satz: ich / müssen / am Samstag / arbeiten","de":"Ich muss am Samstag arbeiten.","en":{"q":"Say in German: I have to work on Saturday."}}
  ],
  notes:[
    ["Kannst du mitkommen?","Eine Frage: das Modalverb kannst am Anfang, mitkommen am Ende."],
    ["Am Vormittag kann ich nicht. Ich muss arbeiten.","Kann und muss: Es gibt keine Möglichkeit, denn die Arbeit ist nötig."],
    ["Am Abend darf man nicht mehr schwimmen.","Dürfen: Es ist nicht erlaubt. Das Schwimmbad schließt."],
    ["Welchen Film willst du sehen?","Ein Fragewort, dann das Modalverb willst, und sehen am Ende."],
    ["Mein Hund darf nicht so lange allein bleiben.","Eine lange Satzklammer: darf auf Position zwei, bleiben am Ende, und alles andere in der Mitte."]
  ]
},
{
  id:"g-a2-perfekt",
  n:1,
  level:"A2",
  kind:"grammar",
  title:"Das Perfekt: über Vergangenes sprechen",
  en:"The spoken past tense (Perfekt)",
  topic:"Grammar · Past tense",
  intro:[
    "Hallo und willkommen! Ich bin Frau Weber. Heute lernen wir das Perfekt. Das Perfekt ist die wichtigste Zeitform, wenn man im Gespräch über die Vergangenheit spricht.",
    "Zuerst erkläre ich Ihnen die ganze Regel, Schritt für Schritt. Danach hören Sie ein Gespräch und die wichtigen Wörter. Sie müssen nichts sagen, hören Sie einfach zu."
  ],
  vocab:[
    ["machen, gemacht","Regelmäßig: ge plus Stamm plus t.","Was hast du gemacht?"],
    ["arbeiten, gearbeitet","Der Stamm endet auf t, darum ein extra e.","Ich habe lange gearbeitet."],
    ["essen, gegessen","Unregelmäßig, mit e n am Ende.","Wir haben Pizza gegessen."],
    ["trinken, getrunken","Unregelmäßig: Der Vokal ändert sich.","Er hat Tee getrunken."],
    ["sehen, gesehen","Unregelmäßig, mit e n am Ende.","Ich habe einen Film gesehen."],
    ["gehen, gegangen","Bewegung, darum mit sein: ich bin gegangen.","Sie ist nach Hause gegangen."],
    ["fahren, gefahren","Bewegung, darum mit sein: ich bin gefahren.","Wir sind nach Hamburg gefahren."],
    ["einkaufen, eingekauft","Trennbar: g e steht in der Mitte.","Ich habe eingekauft."],
    ["telefonieren, telefoniert","Auf i e r e n: ohne g e.","Ich habe mit Mama telefoniert."]
  ],
  scene:"Jetzt hören Sie ein Telefongespräch am Sonntagabend. Nora ruft ihren Bruder Felix an, und sie erzählen, was sie heute gemacht haben. Achten Sie auf haben, sein und das Partizip am Ende.",
  speakers:{"A":"Nora","B":"Felix"},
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
    {"title":"Wofür braucht man das Perfekt?","say":["Wenn Deutsche über gestern, das Wochenende oder den Urlaub erzählen, benutzen sie fast immer das Perfekt. Was hast du gestern gemacht? Ich habe lange geschlafen.","Es gibt auch eine andere Vergangenheitsform, das Präteritum. Aber das Präteritum hört man vor allem in Büchern, in Zeitungen und in den Nachrichten. Beim Sprechen ist das Perfekt normal.","Nur bei sein, haben und den Modalverben benutzt man auch beim Sprechen das Präteritum: ich war, ich hatte, ich musste. Für alle anderen Verben gilt: Im Gespräch nehmen Sie das Perfekt."],"ex":[["Was hast du gestern gemacht?","What did you do yesterday?"],["Ich habe lange geschlafen.","I slept in."]]},
    {"title":"Zwei Teile: Hilfsverb und Partizip","say":["Das Perfekt hat immer zwei Teile. Erstens ein Hilfsverb: haben oder sein, im Präsens. Zweitens das Partizip zwei, eine besondere Form des Verbs.","Ich habe gearbeitet. Habe ist das Hilfsverb, gearbeitet ist das Partizip. Ich bin gefahren. Bin ist das Hilfsverb, gefahren ist das Partizip.","Das Hilfsverb ändert sich mit der Person: ich habe, du hast, er hat. Das Partizip ändert sich nie."],"ex":[["Ich habe gearbeitet.","I worked."],["Du hast gearbeitet. Er hat gearbeitet.","You worked. He worked."],["Ich bin gefahren.","I went (by car)."]]},
    {"title":"Das Partizip bei regelmäßigen Verben","say":["Die meisten Verben sind regelmäßig. Für sie gibt es eine einfache Formel: g e, plus Stamm, plus t.","Machen: ge, mach, t. Gemacht. Kaufen: gekauft. Spielen: gespielt. Wohnen: gewohnt.","Endet der Stamm auf t oder d, kommt wieder ein kleines e dazu: arbeiten, gearbeitet. Reden, geredet."],"ex":[["machen, gemacht","make, made"],["kaufen, gekauft","buy, bought"],["arbeiten, gearbeitet","work, worked"]]},
    {"title":"Das Partizip bei unregelmäßigen Verben","say":["Viele sehr häufige Verben sind unregelmäßig. Ihr Partizip endet auf e n, und oft ändert sich auch der Vokal.","Essen, gegessen. Sehen, gesehen. Schreiben, geschrieben. Trinken, getrunken. Gehen, gegangen.","Diese Formen muss man lernen. Ein Tipp: Lernen Sie immer drei Formen zusammen: trinken, er trinkt, hat getrunken. Die gute Nachricht: Die wichtigsten unregelmäßigen Verben sind nicht so viele, vielleicht fünfzig. Und Sie hören sie jeden Tag."],"ex":[["essen, gegessen","eat, eaten"],["trinken, getrunken","drink, drunk"],["schreiben, geschrieben","write, written"]]},
    {"title":"Besondere Verben: trennbar, be- und ver-, -ieren","say":["Bei trennbaren Verben steht das g e in der Mitte, zwischen Präfix und Verb: einkaufen, eingekauft. Aufstehen, aufgestanden. Anrufen, angerufen.","Bei Verben mit untrennbaren Präfixen wie be, ver und er gibt es kein g e: bezahlen, bezahlt. Verstehen, verstanden. Erzählen, erzählt.","Und Verben auf i e r e n haben auch kein g e: studieren, studiert. Telefonieren, telefoniert. Das sind oft Wörter aus anderen Sprachen."],"ex":[["einkaufen, eingekauft","shop, shopped"],["aufstehen, aufgestanden","get up, got up"],["bezahlen, bezahlt","pay, paid"],["studieren, studiert","study, studied"]]},
    {"title":"Haben oder sein?","say":["Die meisten Verben bilden das Perfekt mit haben. Ich habe gegessen. Wir haben gearbeitet.","Mit sein bilden das Perfekt vor allem Verben der Bewegung von A nach B: gehen, fahren, fliegen, kommen, laufen. Ich bin in die Stadt gefahren. Er ist nach Hause gekommen.","Und Verben, die eine Veränderung beschreiben: aufstehen, einschlafen, aufwachen, werden. Er ist um sieben aufgestanden.","Dazu kommen zwei wichtige Ausnahmen: sein und bleiben. Ich bin in Rom gewesen. Wir sind zu Hause geblieben.","Warum sein? Man kann es so verstehen: Nach der Bewegung ist man an einem neuen Ort, oder in einem neuen Zustand."],"ex":[["Ich habe Kaffee getrunken.","I drank coffee."],["Ich bin in die Stadt gefahren.","I went into town."],["Er ist um sieben aufgestanden.","He got up at seven."],["Wir sind zu Hause geblieben.","We stayed at home."]]},
    {"title":"Die Satzklammer im Perfekt","say":["Wie bei den Modalverben gibt es im Perfekt eine Satzklammer. Das Hilfsverb steht auf Position zwei. Das Partizip steht ganz am Ende.","Wir haben gestern Abend mit Freunden einen Film gesehen. Erst am Ende hören Sie gesehen und wissen, was passiert ist.","In Fragen steht das Hilfsverb vorne: Hast du schon gegessen? Und mit Fragewort: Was hast du gemacht?"],"ex":[["Wir haben gestern einen Film gesehen.","We watched a film yesterday."],["Hast du schon gegessen?","Have you eaten yet?"],["Was hast du gemacht?","What did you do?"]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Ich habe gegangen. Gehen ist eine Bewegung, also: Ich bin gegangen.","Ein zweiter Fehler: Ich habe gestern gesehen einen Film. Das Partizip muss ans Ende: Ich habe gestern einen Film gesehen.","Und ein dritter: gestudiert oder gebezahlt. Denken Sie daran: Bei i e r e n und bei be, ver, er gibt es kein g e."],"ex":[["Ich bin gegangen.","I went."],["Ich habe bezahlt.","I paid."]]}
  ],
  outro:[
    "Sehr gut! Das Perfekt hat zwei Teile: haben oder sein, und das Partizip am Ende. Regelmäßig: g e, Stamm, t. Unregelmäßig: oft e n und ein neuer Vokal. Bewegung und Veränderung mit sein. Und bei trennbaren Verben steht g e in der Mitte.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Ich ___ nach Hause gegangen.","o":["habe","bin"],"a":1,"why":"Gehen ist eine Bewegung von A nach B. Darum steht das Perfekt mit sein.","en":{"q":"Complete: Ich ___ nach Hause gegangen.","why":"Movement from A to B: sein."}},
    {"q":"Wie heißt das Partizip von einkaufen?","o":["geeinkauft","eingekauft","einkauft"],"a":1,"why":"Das Verb ist trennbar. Ge steht in der Mitte: eingekauft.","en":{"q":"What is the participle of einkaufen?","why":"Separable verbs: ge goes in the middle."}},
    {"q":"Wie heißt das Partizip von telefonieren?","o":["getelefoniert","telefoniert","telefonierte"],"a":1,"why":"Verben auf -ieren haben kein ge-: telefoniert.","en":{"q":"What is the participle of telefonieren?","why":"Verbs in -ieren have no ge-."}},
    {"q":"Was hat Nora mit Lisa gemacht?","o":["Sie sind einkaufen gegangen.","Sie haben Kaffee getrunken, Kuchen gegessen und einen Film gesehen.","Sie sind joggen gegangen."],"a":1,"why":"Wir haben Kaffee getrunken und Kuchen gegessen … wir haben einen Film gesehen.","en":{"q":"What did Nora do with Lisa?","o":["They went shopping","They drank coffee, ate cake and saw a film","They went jogging"]}},
    {"q":"Welcher Satz spricht über jetzt?","o":["Er ist nach Hause gegangen.","Er ist zu Hause.","Er hat zu Hause gegessen."],"a":1,"why":"Hier gibt es kein Partizip. Das ist das Präsens.","en":{"q":"Which sentence is about now?","why":"No participle: present tense."}},
    {"say":"Sagen Sie es im Perfekt: Wir gehen ins Kino.","de":"Wir sind ins Kino gegangen.","en":{"q":"Say in German: We went to the cinema."}}
  ],
  notes:[
    ["Was hast du heute gemacht?","Eine Frage im Perfekt: hast auf Position zwei, gemacht am Ende."],
    ["Ich habe lange geschlafen. Dann habe ich gefrühstückt und die Zeitung gelesen.","Drei Partizipien: geschlafen und gelesen sind unregelmäßig, gefrühstückt ist regelmäßig."],
    ["am Mittag bin ich eine Stunde im Park gelaufen.","Laufen ist eine Bewegung, darum bin ich gelaufen."],
    ["Wir haben Kaffee getrunken und Kuchen gegessen.","Trinken und essen: mit haben. Und beide sind unregelmäßig: getrunken, gegessen."],
    ["Habt ihr auch eingekauft?","Ein trennbares Verb: einkaufen, eingekauft, mit g e in der Mitte."],
    ["Und dann bin ich nach Hause gekommen und habe Mama angerufen.","Gekommen mit sein, wegen der Bewegung. Angerufen mit haben, und g e in der Mitte."]
  ]
},
{
  id:"g-a2-dativ",
  n:5,
  level:"A2",
  kind:"grammar",
  title:"Wo oder wohin? Dativ und Wechselpräpositionen",
  en:"The dative and two-way prepositions",
  topic:"Grammar · Cases",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir die Wechselpräpositionen. Das sind Präpositionen wie in, auf und an. Manchmal haben sie den Dativ, manchmal den Akkusativ.",
    "Die Frage ist immer: wo oder wohin? Wenn Sie diese Frage stellen, wissen Sie sofort den richtigen Fall."
  ],
  vocab:[
    ["wo?","Die Frage nach dem Ort. Danach kommt der Dativ.","Wo ist das Buch?"],
    ["wohin?","Die Frage nach dem Ziel. Danach kommt der Akkusativ.","Wohin legst du das Buch?"],
    ["auf dem Tisch","Wo? Dativ: dem.","Das Buch liegt auf dem Tisch."],
    ["auf den Tisch","Wohin? Akkusativ: den.","Ich lege das Buch auf den Tisch."],
    ["in der Küche","Wo? Dativ: der.","Mama ist in der Küche."],
    ["in die Küche","Wohin? Akkusativ: die.","Ich gehe in die Küche."],
    ["liegen oder legen","Liegen ist die Position, legen ist die Handlung.","Das Handy liegt auf dem Sofa. Ich lege es auf das Sofa."],
    ["stehen oder stellen","Stehen ist die Position, stellen ist die Handlung.","Die Flasche steht im Kühlschrank. Ich stelle sie in den Kühlschrank."],
    ["hängen","Hängen kann Position oder Handlung sein.","Das Bild hängt an der Wand."]
  ],
  scene:"Jetzt hören Sie ein Gespräch vor einer Party. Tim und seine Mitbewohnerin Sophie räumen die Wohnung auf. Achten Sie auf wo und wohin, und auf den Dativ und den Akkusativ.",
  speakers:{"A":"Sophie","B":"Tim"},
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
    {"title":"Was sind Wechselpräpositionen?","say":["Es gibt neun Präpositionen, die den Fall wechseln können. In, an, auf, über, unter, vor, hinter, neben und zwischen. Alle beschreiben einen Ort.","Hören Sie die Liste noch einmal: in, an, auf, über, unter, vor, hinter, neben, zwischen.","Warum wechseln sie den Fall? Weil man mit ihnen zwei verschiedene Dinge sagen kann: wo etwas ist, oder wohin etwas geht."],"ex":[["in der Küche, in die Küche","in the kitchen, into the kitchen"],["auf dem Tisch, auf den Tisch","on the table, onto the table"]]},
    {"title":"Wo? Der Dativ","say":["Die Frage wo fragt nach einem Ort. Es gibt keine Richtung, keine Bewegung zu einem Ziel. Dann steht der Dativ.","Das Handy liegt auf dem Sofa. Mama ist in der Küche. Das Bier ist im Kühlschrank.","Im ist die Kurzform von in dem. Am ist die Kurzform von an dem."],"ex":[["Das Handy liegt auf dem Sofa.","The phone is on the sofa."],["Mama ist in der Küche.","Mum is in the kitchen."],["Das Bier ist im Kühlschrank.","The beer is in the fridge."]]},
    {"title":"Wohin? Der Akkusativ","say":["Die Frage wohin fragt nach einem Ziel. Etwas oder jemand bewegt sich zu einem neuen Ort. Dann steht der Akkusativ.","Ich stelle die Gläser auf den Tisch. Ich gehe in die Küche. Wir gehen ins Kino.","Ins ist die Kurzform von in das. Ans ist an das.","Ein Bild hilft: Beim Dativ ist alles ruhig, wie auf einem Foto. Beim Akkusativ gibt es einen Pfeil zu einem Ziel."],"ex":[["Ich stelle die Gläser auf den Tisch.","I put the glasses on the table."],["Ich gehe in die Küche.","I go into the kitchen."],["Wir gehen ins Kino.","We're going to the cinema."]]},
    {"title":"Verbpaare: liegen und legen","say":["Es gibt Verbpaare, die Ihnen sehr helfen. Ein Verb beschreibt die Position, das andere die Handlung.","Liegen: Das Buch liegt auf dem Tisch. Das ist eine Position, also wo, also Dativ. Legen: Ich lege das Buch auf den Tisch. Das ist eine Handlung mit Ziel, also wohin, also Akkusativ.","Genauso: stehen und stellen. Die Flasche steht im Kühlschrank. Ich stelle die Flasche in den Kühlschrank. Und sitzen und setzen: Ich sitze auf dem Stuhl. Ich setze mich auf den Stuhl.","Die Verben der Position sind unregelmäßig: liegen, lag, gelegen. Die Verben der Handlung sind regelmäßig: legen, legte, gelegt."],"ex":[["Das Buch liegt auf dem Tisch.","The book is lying on the table."],["Ich lege das Buch auf den Tisch.","I put the book on the table."],["Die Flasche steht im Kühlschrank.","The bottle is in the fridge."]]},
    {"title":"Hängen: beides","say":["Das Verb hängen ist besonders. Es gibt es zweimal, mit dem gleichen Infinitiv.","Das Bild hängt an der Wand. Das ist eine Position, Dativ. Ich hänge das Bild an die Wand. Das ist eine Handlung, Akkusativ.","Hier hilft nur die Frage: wo oder wohin?"],"ex":[["Das Bild hängt an der Wand.","The picture is hanging on the wall."],["Ich hänge es an die Wand.","I hang it on the wall."]]},
    {"title":"Bewegung ist nicht immer wohin","say":["Eine wichtige Feinheit: Nicht jede Bewegung bedeutet wohin. Wenn man sich an einem Ort bewegt, ohne ihn zu verlassen, ist es trotzdem wo.","Ich laufe im Park. Ich bin im Park und laufe dort, Dativ. Ich laufe in den Park. Ich bin draußen und gehe hinein, Akkusativ.","Fragen Sie also immer: Gibt es ein neues Ziel? Dann Akkusativ. Bleibt man am gleichen Ort? Dann Dativ."],"ex":[["Ich laufe im Park.","I'm running in the park."],["Ich laufe in den Park.","I'm running into the park."]]}
  ],
  outro:[
    "Sehr gut! Wechselpräpositionen: in, an, auf, über, unter, vor, hinter, neben, zwischen. Wo, ein Ort: Dativ. Wohin, ein Ziel: Akkusativ. Und die Verbpaare helfen: liegen und legen, stehen und stellen, sitzen und setzen.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Das Buch liegt auf ___ Tisch.","o":["den","dem","der"],"a":1,"why":"Wo? Das ist ein Ort. Man benutzt den Dativ: dem Tisch.","en":{"q":"Complete: Das Buch liegt auf ___ Tisch.","why":"Wo? Location → dative: dem Tisch."}},
    {"q":"Ergänzen Sie: Ich lege das Buch auf ___ Tisch.","o":["den","dem","der"],"a":0,"why":"Wohin? Das ist eine Richtung. Man benutzt den Akkusativ: den Tisch.","en":{"q":"Complete: Ich lege das Buch auf ___ Tisch.","why":"Wohin? Direction → accusative: den Tisch."}},
    {"q":"Wo ist das Handy von Sophie?","o":["Im Kühlschrank","Unter dem Kissen auf dem Sofa","Auf dem Bett"],"a":1,"why":"Es liegt unter dem Kissen, auf dem Sofa.","en":{"q":"Where is Sophie's phone?","o":["In the fridge","Under the cushion on the sofa","On the bed"]}},
    {"q":"Welcher Satz zeigt eine Richtung?","o":["Sie ist in der Küche.","Sie geht in die Küche.","Sie kocht in der Küche."],"a":1,"why":"Wohin? In die Küche. Das ist der Akkusativ.","en":{"q":"Which sentence describes a direction?","why":"in die Küche: accusative, direction."}},
    {"q":"Wie sagt man „in dem“ kürzer?","o":["ins","im","am"],"a":1,"why":"In dem wird zu im. In das wird zu ins.","en":{"q":"'in dem' is usually shortened to…","why":"in dem → im. in das → ins."}},
    {"say":"Bilden Sie einen Satz: ich / stellen / die Gläser / auf / der Tisch","de":"Ich stelle die Gläser auf den Tisch.","en":{"q":"Say in German: I put the glasses on the table."}}
  ],
  notes:[
    ["Im Schrank, im Flur. Neben dem Regal.","Wo ist der Staubsauger? Ein Ort, also Dativ: im, neben dem."],
    ["Stell sie bitte auf den Tisch.","Stellen ist eine Handlung mit Ziel. Wohin? Auf den Tisch, Akkusativ."],
    ["Die Gläser stehen schon auf dem Tisch!","Stehen ist eine Position. Wo? Auf dem Tisch, Dativ."],
    ["Leg sie auf das Bett im Schlafzimmer.","Legen, wohin: auf das Bett. Und im Schlafzimmer ist wo, Dativ."],
    ["Jetzt hängt das Bild über dem Sofa.","Vorher: Häng es über das Sofa, Akkusativ. Jetzt ist es dort: über dem Sofa, Dativ."]
  ]
},
{
  id:"g-a2-nebensatz",
  n:10,
  level:"A2",
  kind:"grammar",
  title:"Weil, dass, wenn: Sätze verbinden",
  en:"Connecting sentences with weil, dass and wenn",
  topic:"Grammar · Connectors",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir Nebensätze mit weil, dass und wenn.",
    "Damit können Sie Gründe nennen, Ihre Meinung sagen und Bedingungen beschreiben. Und Sie lernen eine wichtige Regel: Im Nebensatz steht das Verb am Ende."
  ],
  vocab:[
    ["weil","Ein Grund. Das Verb steht am Ende.","Ich bleibe zu Hause, weil ich krank bin."],
    ["denn","Auch ein Grund, aber mit normaler Wortstellung.","Ich bleibe zu Hause, denn ich bin krank."],
    ["dass","Ein Inhalt, eine Meinung. Das Verb steht am Ende.","Ich glaube, dass er recht hat."],
    ["wenn","Eine Bedingung oder eine Zeit. Das Verb steht am Ende.","Wenn es regnet, nehme ich den Bus."],
    ["und, aber, oder","Verbinden Hauptsätze. Die Wortstellung bleibt normal.","Ich bin müde, aber ich gehe noch einkaufen."],
    ["Ich finde, dass …","So sagt man seine Meinung.","Ich finde, dass Berlin toll ist."]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen zwei Kollegen, Anna und Jonas. Sie sprechen über den Weg zur Arbeit. Achten Sie auf weil, dass und wenn, und auf das Verb am Ende.",
  speakers:{"A":"Anna","B":"Jonas"},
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
    {"title":"Hauptsatz und Nebensatz","say":["Ein Hauptsatz kann allein stehen: Ich fahre Rad. Ein Nebensatz kann nicht allein stehen. Er braucht einen Hauptsatz: Ich fahre Rad, weil es schneller ist.","Weil es schneller ist ist ein Nebensatz. Er beginnt mit einer Konjunktion, hier weil. Zwischen Hauptsatz und Nebensatz steht im Deutschen immer ein Komma."],"ex":[["Ich fahre Rad, weil es schneller ist.","I cycle because it's quicker."]]},
    {"title":"Das Verb am Ende","say":["Jetzt die wichtigste Regel: Im Nebensatz steht das konjugierte Verb ganz am Ende.","Es ist schneller. Aber: weil es schneller ist. Ich kann dort lesen. Aber: weil ich dort lesen kann. Das Modalverb kann steht ganz am Ende, sogar nach dem Infinitiv.","Bei trennbaren Verben kommt das Präfix wieder an das Verb: Ich rufe dich an. Aber: wenn ich dich anrufe."],"ex":[["Ich fahre Bus, weil ich dort lesen kann.","I take the bus because I can read there."],["Ich hoffe, dass du kommst.","I hope you're coming."],["wenn ich dich anrufe","when I call you"]]},
    {"title":"Weil: der Grund","say":["Weil gibt einen Grund und beantwortet die Frage warum. Warum fährst du Rad? Weil es schneller ist.","Sie kennen schon denn. Denn bedeutet das Gleiche. Aber nach denn steht ein normaler Hauptsatz: Ich komme nicht, denn ich bin krank. Nach weil steht das Verb am Ende: Ich komme nicht, weil ich krank bin.","Im Gespräch hört man weil viel öfter als denn. Und auf eine Frage antwortet man nur mit weil."],"ex":[["Ich komme nicht, weil ich krank bin.","I'm not coming because I'm ill."],["Ich komme nicht, denn ich bin krank.","I'm not coming, because I'm ill."]]},
    {"title":"Dass: Meinung und Information","say":["Dass leitet einen Inhalt ein: eine Meinung, ein Wissen, eine Hoffnung. Oft nach Verben wie finden, glauben, denken, wissen, hoffen, sagen.","Ich finde, dass Regen nicht so schlimm ist. Ich hoffe, dass du kommst. Weißt du, dass die Firma ein Jobticket bezahlt?","Achtung: dass mit doppel s ist die Konjunktion. Das mit einem s ist ein Artikel oder Pronomen. Beim Hören klingen sie gleich."],"ex":[["Ich finde, dass Regen nicht schlimm ist.","I think rain isn't so bad."],["Ich glaube, dass er recht hat.","I think he's right."]]},
    {"title":"Wenn: Bedingung und Zeit","say":["Wenn beschreibt eine Bedingung: Wenn es regnet, nehme ich die U-Bahn. Oder eine Situation, die sich wiederholt: Wenn ich zu Hause bin, lese ich.","Der Nebensatz kann auch am Anfang stehen. Dann ist der ganze Nebensatz die Position eins. Danach kommt sofort das Verb des Hauptsatzes: Wenn es regnet, nehme ich den Bus.","Hören Sie: Verb, Komma, Verb. Regnet, nehme. Das ist ein typischer Rhythmus im Deutschen."],"ex":[["Wenn es regnet, nehme ich den Bus.","If it rains, I take the bus."],["Wenn ich Zeit habe, lese ich.","When I have time, I read."],["Weil es kalt ist, bleibe ich zu Hause.","Because it's cold, I'm staying home."]]},
    {"title":"Typische Fehler","say":["Der häufigste Fehler: weil ich bin krank. Im geschriebenen Deutsch muss das Verb ans Ende: weil ich krank bin.","Sie hören vielleicht manchmal Muttersprachler sagen: weil, ich bin krank, mit einer Pause. Das ist gesprochene Sprache. Aber lernen Sie zuerst die Standardform.","Ein zweiter Fehler: Wenn es regnet, ich nehme den Bus. Nach dem Nebensatz muss das Verb kommen: Wenn es regnet, nehme ich den Bus."],"ex":[["weil ich krank bin","because I'm ill"],["Wenn es regnet, nehme ich den Bus.","If it rains, I take the bus."]]}
  ],
  outro:[
    "Sehr gut! Im Nebensatz steht das Verb am Ende. Weil für Gründe, dass für Meinungen und Informationen, wenn für Bedingungen. Und wenn der Nebensatz zuerst kommt, folgt direkt das Verb des Hauptsatzes.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Ich lerne Deutsch, weil ich in Berlin ___.","o":["wohne","wohnen","wohnt"],"a":0,"why":"Nach weil steht das Verb am Ende: weil ich in Berlin wohne.","en":{"q":"Complete: Ich lerne Deutsch, weil ich in Berlin ___.","why":"ich wohne, at the end of the weil clause."}},
    {"q":"Welcher Satz ist richtig?","o":["Wenn ich Zeit habe, ich lese.","Wenn ich Zeit habe, lese ich.","Wenn habe ich Zeit, lese ich."],"a":1,"why":"Zuerst kommt der wenn-Satz. Danach kommt sofort das Verb: lese ich.","en":{"q":"Which is correct?","why":"After the wenn clause, the verb comes first: lese ich."}},
    {"q":"Warum fährt Jonas mit dem Fahrrad zur Arbeit?","o":["Es ist billiger.","Es ist schneller.","Er mag den Regen."],"a":1,"why":"Weil es schneller ist.","en":{"q":"Why does Jonas cycle to work?","o":["It's cheaper","It's faster","He likes the rain"]}},
    {"q":"Nach welchem Wort ist die Wortstellung normal?","o":["weil","denn","dass"],"a":1,"why":"Nach denn steht das Verb auf Position zwei: denn ich bin krank.","en":{"q":"Which connector keeps normal word order?","why":"denn: denn ich bin krank."}},
    {"q":"Was ist ab Mai neu?","o":["Die Firma bezahlt ein Jobticket.","Es gibt mehr Parkplätze.","Es gibt eine neue Buslinie."],"a":0,"why":"Die Firma bezahlt ab Mai ein Jobticket.","en":{"q":"What's new from May?","o":["The company pays for a job ticket","More car parking","A new bus line"]}},
    {"say":"Verbinden Sie die Sätze und beginnen Sie mit Wenn: Es regnet. Ich nehme den Bus.","de":"Wenn es regnet, nehme ich den Bus.","en":{"q":"Say in German: When it rains, I take the bus."}}
  ],
  notes:[
    ["Ja, weil es schneller ist.","Weil gibt den Grund. Das Verb ist steht am Ende."],
    ["Wenn es regnet, nehme ich die U-Bahn.","Der Nebensatz steht am Anfang. Dann folgt direkt das Verb: nehme."],
    ["ich finde, dass Regen nicht so schlimm ist.","Eine Meinung mit dass. Das Verb ist am Ende."],
    ["weil ich im Bus lesen kann.","Mit Modalverb: kann steht ganz am Ende."],
    ["Das ist super, denn dann kann ich im Winter die U-Bahn nehmen.","Mit denn bleibt die Wortstellung normal: kann auf Position zwei."]
  ]
},
{
  id:"g-b1-erzaehlen",
  n:1,
  level:"B1",
  kind:"grammar",
  title:"Erzählen: Präteritum, Plusquamperfekt, als und nachdem",
  en:"Telling a story in the past",
  topic:"Grammar · Past tense",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute geht es um das Erzählen. Wie erzählt man eine Geschichte auf Deutsch, so dass sie lebendig und klar klingt?",
    "Sie lernen das Präteritum für Geschichten, das Plusquamperfekt für die Zeit davor, und die Konjunktionen als, wenn und nachdem. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["war, hatte","Präteritum von sein und haben. Auch im Gespräch sehr häufig.","Es war kalt, und ich hatte keine Jacke."],
    ["ging, kam, sah","Präteritum von gehen, kommen und sehen. Unregelmäßig.","Ich ging nach Hause und sah das Licht."],
    ["sagte, fragte, wartete","Präteritum von regelmäßigen Verben: t e.","Sie fragte mich, und ich wartete."],
    ["hatte vergessen","Plusquamperfekt mit haben.","Ich hatte den Schlüssel vergessen."],
    ["war gegangen","Plusquamperfekt mit sein.","Er war schon nach Hause gegangen."],
    ["als","Für ein Mal in der Vergangenheit.","Als ich ankam, regnete es."],
    ["nachdem","Zuerst das eine, dann das andere.","Nachdem ich gegessen hatte, ging ich spazieren."],
    ["plötzlich","Auf einmal, ohne Warnung. Typisch für Geschichten.","Plötzlich klingelte das Telefon."]
  ],
  scene:"Jetzt hören Sie, wie Leonie einer Freundin eine Geschichte vom letzten Winter erzählt. Achten Sie auf das Präteritum, das Plusquamperfekt und auf als und nachdem.",
  speakers:{"A":"Leonie","B":"Marco"},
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
    {"title":"Perfekt oder Präteritum?","say":["Sie kennen das Perfekt. Es ist die normale Vergangenheit im Gespräch: Ich habe gestern einen Film gesehen.","Das Präteritum ist die Vergangenheit für Geschichten, Romane, Märchen und Zeitungen. Es war einmal ein König. Wenn jemand eine längere Geschichte erzählt, auch mündlich, wechselt er oft ins Präteritum. Das klingt flüssiger und spannender.","Im Norden Deutschlands hört man das Präteritum auch im Gespräch öfter als im Süden. Und sein, haben und die Modalverben stehen fast immer im Präteritum: war, hatte, musste."],"ex":[["Es war kalt, und ich hatte keine Mütze.","It was cold and I had no hat."],["Ich rief meine Nachbarin an.","I called my neighbour."],["Ein Mann kam ins Café und sah mich an.","A man came into the café and looked at me."]]},
    {"title":"Die Formen des Präteritums","say":["Regelmäßige Verben bekommen t e: sagen, sagte. Fragen, fragte. Warten, wartete, mit einem extra e.","Unregelmäßige Verben ändern den Vokal und haben keine Endung bei ich und er: gehen, ging. Kommen, kam. Sehen, sah. Rufen, rief. Sitzen, saß.","Die Endungen sind: ich ging, du gingst, er ging, wir gingen, ihr gingt, sie gingen. Wie bei war: Ich und er haben die gleiche Form.","Viele unregelmäßige Formen kennen Sie schon aus dem Perfekt. Oft ist der Vokal ähnlich: gesprochen, sprach. Geschrieben, schrieb."],"ex":[["sagen, sagte","say, said"],["gehen, ging","go, went"],["kommen, kam","come, came"],["schreiben, schrieb","write, wrote"]]},
    {"title":"Das Plusquamperfekt: einen Schritt weiter zurück","say":["Manchmal erzählt man eine Geschichte in der Vergangenheit, und dann springt man noch weiter zurück. Ich stand vor der Tür. Mein Schlüssel war weg. Warum? Ich hatte ihn im Büro vergessen. Das Vergessen passierte vor dem Stehen vor der Tür.","Für diese Vorvergangenheit benutzt man das Plusquamperfekt. Es ist wie das Perfekt, aber mit hatte oder war statt habe oder bin.","Ich habe vergessen wird zu: Ich hatte vergessen. Sie ist gegangen wird zu: Sie war gegangen. Die Regeln für haben und sein bleiben gleich."],"ex":[["Ich hatte den Schlüssel im Büro vergessen.","I had forgotten the key at the office."],["Alle waren schon nach Hause gegangen.","Everyone had already gone home."],["Sie war für das Wochenende weggefahren.","She had gone away for the weekend."]]},
    {"title":"Als: ein Mal in der Vergangenheit","say":["Für Zeitsätze in der Vergangenheit gibt es zwei Wörter, und viele Lernende verwechseln sie: als und wenn.","Als benutzt man für ein einziges Ereignis oder eine einzige Zeit in der Vergangenheit. Als ich vor der Tür stand, merkte ich es. Als ich Kind war, wohnten wir in Hamburg. Die Kindheit gibt es nur ein Mal.","Als ist eine Konjunktion für Nebensätze, also steht das Verb am Ende."],"ex":[["Als ich ankam, schneite es.","When I arrived, it was snowing."],["Als ich Kind war, wohnten wir in Hamburg.","When I was a child, we lived in Hamburg."]]},
    {"title":"Wenn: immer wieder","say":["Wenn benutzt man in der Vergangenheit, wenn etwas immer wieder passierte. Oft steht dann immer davor: Immer wenn ich müde war, trank ich Kaffee. Jedes Mal, wenn er kam, brachte er Blumen mit.","Und wenn benutzt man für die Gegenwart und die Zukunft, wie Sie wissen: Wenn ich Zeit habe, komme ich.","Die Regel ist also: Ein Mal in der Vergangenheit, als. Mehrmals, oder Gegenwart und Zukunft, wenn."],"ex":[["Immer wenn ich müde war, trank ich Kaffee.","Whenever I was tired, I drank coffee."],["Jedes Mal, wenn er kam, brachte er Blumen.","Every time he came, he brought flowers."]]},
    {"title":"Nachdem: zuerst das eine, dann das andere","say":["Nachdem verbindet zwei Handlungen nacheinander. Zuerst ist die eine fertig, dann beginnt die andere.","Hier gibt es eine wichtige Zeitregel: Die frühere Handlung im nachdem-Satz steht eine Zeitstufe früher. Erzählt man im Präteritum, steht der nachdem-Satz im Plusquamperfekt. Nachdem sie gegessen hatte, ging sie nach Hause.","Im Präsens steht der nachdem-Satz im Perfekt: Nachdem ich gegessen habe, gehe ich spazieren."],"ex":[["Nachdem sie gegessen hatte, ging sie nach Hause.","After she had eaten, she went home."],["Nachdem ich zwei Tees getrunken hatte, kam ein Mann.","After I had drunk two teas, a man came."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Wenn ich gestern nach Hause kam. Gestern ist ein Mal, also: Als ich gestern nach Hause kam.","Ein zweiter Fehler: Nachdem ich esse, gehe ich. Die Handlung im nachdem-Satz muss abgeschlossen sein: Nachdem ich gegessen habe, gehe ich."],"ex":[["Als ich gestern nach Hause kam, war niemand da.","When I came home yesterday, nobody was there."]]}
  ],
  outro:[
    "Sehr gut! Für Geschichten nimmt man oft das Präteritum. Für die Zeit davor das Plusquamperfekt: hatte oder war plus Partizip. Als für ein Mal in der Vergangenheit, wenn für immer wieder. Und nach nachdem steht eine Zeitstufe früher.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Warum konnte Leonie ihren Schlüssel nicht aus dem Büro holen?","o":["Das Büro war zu, weil alle nach Hause gegangen waren.","Sie hatte ihre Tasche verloren.","Ihre Nachbarin hatte ihn."],"a":0,"why":"Das Büro war schon zu, weil alle Kollegen nach Hause gegangen waren.","en":{"q":"Why couldn't Leonie get her key from the office?","o":["The office was closed because everyone had gone home","She lost her bag","Her neighbour had it"]}},
    {"q":"Ergänzen Sie: Nachdem er ___, ging er schlafen.","o":["gegessen hat","gegessen hatte","isst"],"a":1,"why":"Das Essen war zuerst. Nach nachdem steht dann das Plusquamperfekt: gegessen hatte.","en":{"q":"Complete: Nachdem er ___, ging er schlafen.","why":"nachdem + Plusquamperfekt for the earlier action."}},
    {"q":"Es ist einmal passiert. Ergänzen Sie: ___ ich in Berlin ankam, schien die Sonne.","o":["Wenn","Als","Wann"],"a":1,"why":"Als benutzt man für einen einzelnen Moment in der Vergangenheit.","en":{"q":"One event in the past: ___ ich in Berlin ankam, schien die Sonne.","why":"als = one single event in the past."}},
    {"q":"Wie heißt das Präteritum von „gehen“?","o":["gehte","ging","gegangen"],"a":1,"why":"Gehen ist unregelmäßig: ich ging.","en":{"q":"What is the Präteritum of 'gehen'?","why":"Irregular: ging."}},
    {"q":"Wer hat Leonie am Ende geholfen?","o":["Ihr Kollege","Der Mann ihrer Nachbarin","Ein Polizist"],"a":1,"why":"Es war der Mann meiner Nachbarin.","en":{"q":"Who helped Leonie in the end?","o":["Her colleague","Her neighbour's husband","A police officer"]}},
    {"say":"Verbinden Sie die Sätze und beginnen Sie mit Als: Ich kam an. Es regnete.","de":"Als ich ankam, regnete es.","accept":["Als ich angekommen bin, hat es geregnet."],"en":{"q":"Say in German: When I arrived, it was raining."}}
  ],
  notes:[
    ["Als ich vor der Haustür stand, merkte ich: Mein Schlüssel war weg.","Als für ein Mal in der Vergangenheit. Stand, merkte und war im Präteritum."],
    ["Ich hatte ihn im Büro vergessen.","Plusquamperfekt: Das Vergessen war noch früher."],
    ["weil alle Kollegen nach Hause gegangen waren.","Plusquamperfekt mit sein, wegen der Bewegung."],
    ["Ich setzte mich ins Café gegenüber und wartete.","Präteritum, regelmäßig: setzte, wartete."],
    ["Nachdem ich zwei Tees getrunken hatte, kam ein Mann ins Café.","Nachdem mit Plusquamperfekt, danach Präteritum."]
  ]
},
{
  id:"g-b1-relativsatz",
  n:6,
  level:"B1",
  kind:"grammar",
  title:"Der Mann, der …: Relativsätze",
  en:"Relative clauses",
  topic:"Grammar · Sentence structure",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute lernen wir Relativsätze. Zum Beispiel: Der Mann, der am Fenster steht, ist mein Kollege.",
    "Mit Relativsätzen können Sie Personen und Dinge genauer beschreiben, ohne viele kurze Sätze. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["der Mann, der …","Relativpronomen im Nominativ, maskulin.","Der Mann, der dort steht, ist mein Chef."],
    ["die Frau, die …","Relativpronomen, feminin.","Die Frau, die neben mir wohnt, ist Ärztin."],
    ["das Buch, das …","Relativpronomen, neutral.","Das Buch, das ich lese, ist spannend."],
    ["der Film, den …","Akkusativ, maskulin.","Der Film, den wir gesehen haben, war toll."],
    ["der Kollege, dem …","Dativ, maskulin.","Der Kollege, dem ich helfe, ist neu."],
    ["die Leute, mit denen …","Dativ Plural: denen.","Die Leute, mit denen ich arbeite, sind nett."],
    ["die Stadt, in der …","Mit Präposition, für einen Ort.","Die Stadt, in der ich wohne, ist klein."],
    ["alles, was …","Nach alles, nichts und etwas sagt man was.","Das ist alles, was ich weiß."]
  ],
  scene:"Jetzt hören Sie Ali und Kerstin auf einer Party. Ali kennt niemanden, und Kerstin erklärt ihm, wer wer ist. Achten Sie auf die Relativsätze.",
  speakers:{"A":"Kerstin","B":"Ali"},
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
    {"title":"Was ist ein Relativsatz?","say":["Ein Relativsatz gibt mehr Information über ein Nomen. Statt zwei Sätzen: Das ist Robert. Ich habe mit ihm das Projekt gemacht. Sagt man einen Satz: Das ist Robert, mit dem ich das Projekt gemacht habe.","Der Relativsatz steht direkt nach dem Nomen. Er beginnt mit einem Relativpronomen, meistens der, die oder das, und das Verb steht am Ende. Davor und danach steht ein Komma."],"ex":[["Der Mann, der am Fenster steht, ist Robert.","The man standing at the window is Robert."]]},
    {"title":"Das Genus kommt vom Nomen","say":["Das Relativpronomen hat zwei Informationen. Die erste ist das Genus. Das kommt vom Nomen davor.","Der Mann, der … Die Frau, die … Das Buch, das … Und im Plural: die Leute, die …","Wenn das Nomen maskulin ist, ist auch das Pronomen maskulin. Ganz logisch."],"ex":[["der Mann, der …","the man who …"],["die Frau, die …","the woman who …"],["das Buch, das …","the book that …"]]},
    {"title":"Der Fall kommt vom Relativsatz","say":["Die zweite Information ist der Fall. Und der Fall kommt nicht vom Hauptsatz, sondern vom Relativsatz selbst. Welche Rolle spielt die Person im Relativsatz?","Der Film, der heute läuft. Der Film läuft, er ist das Subjekt: Nominativ, der. Der Film, den ich sehe. Ich sehe den Film, er ist das Objekt: Akkusativ, den. Der Freund, dem ich helfe. Ich helfe dem Freund: Dativ, dem.","Ein Tipp: Machen Sie im Kopf aus dem Relativsatz einen normalen Satz. Ich helfe … dem Freund. Dann wissen Sie den Fall."],"ex":[["Der Film, der heute läuft, ist neu.","The film that's on today is new."],["Der Film, den ich sehe, ist neu.","The film I'm watching is new."],["Der Freund, dem ich helfe, zieht um.","The friend I'm helping is moving."]]},
    {"title":"Die Formen: fast wie der Artikel","say":["Die Relativpronomen sehen fast aus wie die bestimmten Artikel: der, die, das, den, dem.","Es gibt nur wenige Unterschiede. Der wichtigste: Im Dativ Plural heißt es denen, nicht den. Die Leute, denen ich helfe. Die Leute, mit denen ich spreche.","Im Genitiv heißt es dessen und deren: der Mann, dessen Auto rot ist. Die Frau, deren Sohn Musiker ist. Das ist seltener."],"ex":[["die Leute, mit denen ich spreche","the people I talk to"],["die Frau, deren Sohn Musiker ist","the woman whose son is a musician"]]},
    {"title":"Mit Präpositionen","say":["Wenn das Verb eine Präposition hat, steht die Präposition am Anfang des Relativsatzes, vor dem Pronomen. Ich arbeite mit dem Kollegen. Wird zu: der Kollege, mit dem ich arbeite.","Die Stadt, in der ich wohne. Das Thema, über das wir sprechen. Die Präposition bestimmt den Fall.","Im Deutschen darf die Präposition nie ans Ende. Man sagt immer: der Kollege, mit dem ich arbeite."],"ex":[["die Stadt, in der ich wohne","the city I live in"],["der Kollege, mit dem ich arbeite","the colleague I work with"],["das Thema, über das wir sprechen","the topic we're talking about"]]},
    {"title":"Was und wo","say":["Nach Wörtern wie alles, nichts, etwas und das benutzt man was. Das ist alles, was ich weiß. Es gibt nichts, was er nicht kann.","Auch nach einem ganzen Satz: Er hat angerufen, was mich sehr gefreut hat.","Für Orte kann man statt in der auch wo sagen: die Stadt, wo ich geboren bin. Das ist im Gespräch sehr häufig."],"ex":[["Das ist alles, was ich weiß.","That's all I know."],["Es gibt nichts, was er nicht kann.","There's nothing he can't do."],["die Stadt, wo ich geboren bin","the city where I was born"]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Der Mann, den am Fenster steht. Der Mann steht, er ist das Subjekt im Relativsatz, also der.","Ein zweiter Fehler: das Verb nicht am Ende. Die Frau, die spricht mit ihm. Richtig: die Frau, die mit ihm spricht."],"ex":[["die Frau, die mit ihm spricht","the woman who is talking to him"]]}
  ],
  outro:[
    "Sehr gut! Ein Relativsatz beschreibt ein Nomen genauer. Das Genus kommt vom Nomen, der Fall vom Relativsatz. Die Pronomen sind wie der Artikel, aber im Dativ Plural denen. Präpositionen stehen vorne. Und nach alles und nichts sagt man was.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Der Film, ___ ich gestern gesehen habe, war gut.","o":["der","den","dem"],"a":1,"why":"Ich habe den Film gesehen. Der Film ist das Objekt: den.","en":{"q":"Complete: Der Film, ___ ich gestern gesehen habe, war gut.","why":"I saw the film: object, accusative masculine: den."}},
    {"q":"Ergänzen Sie: Die Kollegen, mit ___ ich arbeite, sind nett.","o":["die","denen","den"],"a":1,"why":"Nach mit steht der Dativ. Im Plural heißt er: denen.","en":{"q":"Complete: Die Kollegen, mit ___ ich arbeite, sind nett.","why":"mit + dative plural: denen."}},
    {"q":"Wer ist Robert?","o":["Der Chef von Kerstin","Der Kollege vom Projekt in Wien","Ein Musiker"],"a":1,"why":"Der Kollege, mit dem ich das Projekt in Wien gemacht habe.","en":{"q":"Who is Robert?","o":["Kerstin's boss","The colleague she did a project with in Vienna","A musician"]}},
    {"q":"„Das ist der Mann, den mein Bruder kennt.“ Wer kennt wen?","o":["Der Mann kennt meinen Bruder.","Mein Bruder kennt den Mann."],"a":1,"why":"Den ist das Objekt. Mein Bruder ist das Subjekt.","en":{"q":"'Das ist der Mann, den mein Bruder kennt.' Who knows whom?","o":["The man knows my brother","My brother knows the man"],"why":"den = object; my brother is the subject."}},
    {"q":"Ergänzen Sie: Das ist alles, ___ ich weiß.","o":["das","was","den"],"a":1,"why":"Nach alles steht was.","en":{"q":"Complete: Das ist alles, ___ ich weiß.","why":"After alles: was."}},
    {"say":"Verbinden Sie die Sätze mit in der: Die Stadt ist klein. Ich wohne in der Stadt.","de":"Die Stadt, in der ich wohne, ist klein.","accept":["Die Stadt, wo ich wohne, ist klein."],"en":{"q":"Say in German: The city I live in is small."}}
  ],
  notes:[
    ["Wer ist der Mann, der am Fenster steht?","Der Mann steht: Nominativ, der."],
    ["der Kollege, mit dem ich das Projekt in Wien gemacht habe.","Mit plus Dativ: mit dem."],
    ["Sie hat das Restaurant, in dem wir letzte Woche gegessen haben.","In plus Dativ, für einen Ort: in dem."],
    ["siehst du den jungen Mann, den alle anschauen?","Alle schauen ihn an: Akkusativ, den."],
    ["Sie ist die Frau, der ich gerade das Glas Wein gegeben habe.","Ich gebe der Frau ein Glas: Dativ, feminin, der."],
    ["Das ist alles, was ich wissen muss.","Nach alles: was."]
  ]
},
{
  id:"g-b1-adjektive",
  n:8,
  level:"B1",
  kind:"grammar",
  title:"Ein netter Mann, die nette Frau: Adjektivendungen",
  en:"Adjective endings",
  topic:"Grammar · Adjectives",
  intro:[
    "Hallo und willkommen zu einer neuen Grammatikstunde! Heute lernen wir die Adjektivendungen. Ein netter Mann, die nette Frau, mit kaltem Wasser.",
    "Viele Lernende haben Angst vor diesem Thema. Aber es gibt ein klares System, und heute verstehen Sie es. Zuerst erkläre ich die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu."
  ],
  vocab:[
    ["der neue Kollege","Nach der: e.","Der neue Kollege heißt Max."],
    ["ein neuer Kollege","Nach ein, maskulin: Das Adjektiv zeigt r.","Wir haben einen neuen Kollegen."],
    ["die kleine Wohnung","Nach die: e.","Die kleine Wohnung ist teuer."],
    ["das alte Auto","Nach das: e.","Das alte Auto fährt noch gut."],
    ["ein altes Auto","Nach ein, neutral: Das Adjektiv zeigt s.","Er hat ein altes Auto."],
    ["mit dem neuen Chef","Im Dativ nach dem: en.","Ich spreche mit dem neuen Chef."],
    ["frisches Brot","Ohne Artikel, neutral: s wie das.","Ich kaufe frisches Brot."],
    ["mit kaltem Wasser","Ohne Artikel, im Dativ: m wie dem.","Wasch das mit kaltem Wasser."]
  ],
  scene:"Jetzt hören Sie Jana und Tobias auf einem Flohmarkt. Jana sucht Möbel für ihre neue Wohnung. Achten Sie auf die Adjektivendungen.",
  speakers:{"A":"Jana","B":"Tobias"},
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
    {"title":"Wann hat ein Adjektiv eine Endung?","say":["Ein Adjektiv nach dem Verb sein hat keine Endung: Der Tisch ist rund. Die Lampe ist alt.","Aber ein Adjektiv direkt vor einem Nomen hat immer eine Endung: der runde Tisch, die alte Lampe.","Die Endung hängt von drei Dingen ab: vom Genus, vom Fall, und vom Wort davor, also vom Artikel."],"ex":[["Der Tisch ist rund.","The table is round."],["der runde Tisch","the round table"]]},
    {"title":"Die Grundidee: Ein Wort zeigt das Signal","say":["Im Deutschen muss vor dem Nomen ein Wort klar zeigen, welches Genus und welchen Fall das Nomen hat. Dieses Signal ist zum Beispiel das r in der, das s in das, das n in den, das m in dem.","Wenn der Artikel das Signal schon zeigt, muss das Adjektiv nicht mehr viel machen. Es bekommt nur eine schwache Endung: e oder en.","Wenn kein Artikel da ist, oder der Artikel kein Signal zeigt, muss das Adjektiv das Signal selbst zeigen. Dann bekommt es eine starke Endung.","Das ist das ganze Geheimnis. Jetzt sehen wir die drei Situationen."],"ex":[["der blaue Sessel","the blue armchair"],["ein blauer Sessel","a blue armchair"]]},
    {"title":"Nach der, die, das: e oder en","say":["Nach dem bestimmten Artikel zeigt der Artikel immer das Signal. Darum hat das Adjektiv nur e oder en.","Im Nominativ Singular, und bei die und das im Akkusativ: e. Der blaue Sessel. Die alte Lampe. Das neue Auto. Ich nehme die alte Lampe.","Überall sonst: en. Im Akkusativ maskulin: Ich nehme den blauen Sessel. Im Dativ: neben dem großen Spiegel, mit der alten Lampe. Und im Plural: die blauen Sessel.","Die gleiche Regel gilt nach dieser, jeder und welcher."],"ex":[["Der blaue Sessel ist schön.","The blue armchair is nice."],["Ich nehme den blauen Sessel.","I'll take the blue armchair."],["neben dem großen Spiegel","next to the big mirror"]]},
    {"title":"Nach ein: das Adjektiv hilft","say":["Bei ein, kein und mein gibt es drei Stellen, wo der Artikel kein Signal zeigt: ein im Nominativ maskulin, und ein im Nominativ und Akkusativ neutral. Ein Tisch, ist das maskulin oder neutral? Man weiß es nicht.","An diesen drei Stellen zeigt das Adjektiv das Signal. Maskulin: ein runder Tisch, mit r wie der. Neutral: ein neues Wohnzimmer, mit s wie das.","An allen anderen Stellen ist es wie nach der: Ich suche einen kleinen Tisch. Mit einem alten Auto."],"ex":[["ein runder Tisch","a round table"],["ein neues Wohnzimmer","a new living room"],["Ich suche einen kleinen Tisch.","I'm looking for a small table."]]},
    {"title":"Ohne Artikel: das Adjektiv macht alles","say":["Wenn es gar keinen Artikel gibt, zum Beispiel bei Essen, Getränken, Materialien oder im Plural, dann zeigt das Adjektiv selbst das Signal, wie ein Artikel.","Frischer Kaffee, mit r wie der. Frische Milch, mit e wie die. Frisches Brot, mit s wie das. Mit kaltem Wasser, mit m wie dem.","Ich trinke frischen Kaffee, mit n wie den. Ich mag bunte Zimmer, mit e wie die im Plural.","Es gibt nur eine kleine Ausnahme: im Genitiv maskulin und neutral, aber das ist selten."],"ex":[["Ich trinke frischen Kaffee.","I drink fresh coffee."],["Ich mag bunte Zimmer.","I like colourful rooms."],["Wasch es mit kaltem Wasser.","Wash it with cold water."]]},
    {"title":"Wie lernt man das am besten?","say":["Die Theorie ist wichtig, aber beim Sprechen hat man keine Zeit zum Nachdenken. Darum ein praktischer Tipp: Lernen Sie viele feste Ausdrücke als Ganzes. Mit freundlichen Grüßen. Guten Tag. Herzlichen Glückwunsch. Schönes Wochenende.","Und hören Sie viel Deutsch. Mit der Zeit bekommen Sie ein Gefühl dafür, was richtig klingt. Ein blauer Sessel klingt richtig, ein blaue Sessel klingt komisch."],"ex":[["Mit freundlichen Grüßen","Kind regards"],["Schönes Wochenende!","Have a nice weekend!"],["Herzlichen Glückwunsch!","Congratulations!"]]}
  ],
  outro:[
    "Sehr gut! Ein Wort vor dem Nomen muss das Signal zeigen. Nach der, die, das zeigt es der Artikel, und das Adjektiv hat e oder en. Nach ein hilft das Adjektiv an drei Stellen: ein runder Tisch, ein neues Auto. Und ohne Artikel macht das Adjektiv alles: frischer Kaffee, frisches Brot.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Das ist ein ___ Tisch. (rund)","o":["runde","runder","runden"],"a":1,"why":"Ein zeigt das Genus nicht. Darum zeigt es das Adjektiv: der Tisch, ein runder Tisch.","en":{"q":"Complete: Das ist ein ___ Tisch. (rund)","why":"ein + masculine nominative: the adjective shows der → -er."}},
    {"q":"Ergänzen Sie: Ich nehme den ___ Sessel. (blau)","o":["blaue","blauen","blauer"],"a":1,"why":"Maskulin im Akkusativ: Die Endung ist -en.","en":{"q":"Complete: Ich nehme den ___ Sessel. (blau)","why":"Accusative masculine: -en."}},
    {"q":"Ergänzen Sie: Er hat ein ___ Auto. (alt)","o":["alte","alter","altes"],"a":2,"why":"Das Auto ist neutral. Nach ein ist die Endung -es.","en":{"q":"Complete: Er hat ein ___ Auto. (alt)","why":"ein + neuter: -es."}},
    {"q":"Was sucht Tobias?","o":["Einen blauen Sessel","Einen kleinen Tisch für seinen Balkon","Eine alte Lampe"],"a":1,"why":"Ich suche einen kleinen Tisch für meinen schmalen Balkon.","en":{"q":"What is Tobias looking for?","o":["A blue armchair","A small table for his balcony","An old lamp"]}},
    {"q":"Ergänzen Sie ohne Artikel: Ich trinke ___ Kaffee. (frisch)","o":["frische","frischen","frisches"],"a":1,"why":"Es gibt keinen Artikel. Das Adjektiv bekommt die Endung von den: frischen.","en":{"q":"Complete: Ich trinke ___ Kaffee. (frisch, no article)","why":"No article, accusative masculine: frischen (like den)."}},
    {"say":"Bilden Sie einen Satz: ich / suchen / ein / klein / Tisch","de":"Ich suche einen kleinen Tisch.","en":{"q":"Say in German: I'm looking for a small table."}}
  ],
  notes:[
    ["Schau mal, der blaue Sessel da!","Nach der, Nominativ: e."],
    ["Ein blauer Sessel?","Nach ein, maskulin: Das Adjektiv zeigt r."],
    ["Ich suche einen kleinen Tisch für meinen schmalen Balkon.","Akkusativ maskulin: en, nach einen und nach meinen."],
    ["Wie wäre es mit dem runden Tisch dort, neben dem großen Spiegel?","Dativ: immer en."],
    ["Und danach trinken wir frischen Kaffee","Ohne Artikel, Akkusativ maskulin: n wie den."]
  ]
},
{
  id:"g-b2-passiv",
  n:1,
  level:"B2",
  kind:"grammar",
  title:"Das Passiv: wird gemacht, wurde gebaut, ist geöffnet",
  en:"The passive voice",
  topic:"Grammar · Verbs",
  intro:[
    "Willkommen zur Grammatikstunde auf B2-Niveau. Ich bin Frau Weber. Heute geht es um das Passiv, das in Nachrichten, Anleitungen und Berichten überall vorkommt.",
    "Wir lernen das Vorgangspassiv in allen wichtigen Zeiten, das Passiv mit Modalverben, das Zustandspassiv und typische Ersatzformen wie man, sich lassen und sein plus zu.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["wird gebaut","Präsens Passiv: Der Vorgang passiert gerade.","Die Brücke wird gebaut."],
    ["wurde gebaut","Präteritum Passiv. Typisch für Nachrichten.","Die Brücke wurde neunzehnhundertdreißig gebaut."],
    ["ist gebaut worden","Perfekt Passiv. Achtung: worden, ohne g e.","Die Brücke ist renoviert worden."],
    ["muss gebaut werden","Passiv mit Modalverb: werden steht am Ende.","Die Brücke muss saniert werden."],
    ["ist geschlossen","Zustandspassiv: das Ergebnis.","Die Brücke ist seit Montag geschlossen."],
    ["von","Damit nennt man die handelnde Person.","Die Brücke wurde von einer Firma aus Köln gebaut."],
    ["lässt sich reparieren","Ersatzform: Es kann repariert werden.","Der Schaden lässt sich leicht reparieren."],
    ["ist zu beachten","Ersatzform: Es muss beachtet werden.","Die Umleitung ist zu beachten."]
  ],
  scene:"Jetzt hören Sie eine Lokalnachricht aus dem Radio. Es geht um eine alte Brücke in einer Kleinstadt. Achten Sie auf werden, wurde und worden.",
  speakers:{"A":"Sprecherin","B":"Bürgermeister"},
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
    {"title":"Warum Passiv?","say":["Im Aktiv steht die handelnde Person im Mittelpunkt: Die Stadt sperrt die Brücke. Im Passiv steht der Vorgang im Mittelpunkt: Die Brücke wird gesperrt.","Man benutzt das Passiv, wenn die handelnde Person unbekannt, unwichtig oder selbstverständlich ist. Wer sperrt eine Brücke? Natürlich die Stadt. Das muss man nicht sagen.","Darum ist das Passiv typisch für Nachrichten, Berichte, Anleitungen und offizielle Texte. Dort geht es um Ereignisse und Prozesse, nicht um Personen."],"ex":[["Die Stadt sperrt die Brücke.","The city closes the bridge."],["Die Brücke wird gesperrt.","The bridge is being closed."]]},
    {"title":"Das Vorgangspassiv in allen Zeiten","say":["Das Vorgangspassiv bildet man mit werden und dem Partizip zwei. Die Zeit zeigt man nur mit werden.","Präsens: Die Brücke wird gesperrt. Präteritum: Die Brücke wurde gesperrt. Perfekt: Die Brücke ist gesperrt worden. Plusquamperfekt: Die Brücke war gesperrt worden.","Achtung im Perfekt: Das Hilfsverb ist sein, und das Partizip von werden heißt hier worden, ohne g e. Geworden benutzt man nur, wenn werden ein Vollverb ist: Er ist Arzt geworden.","In Nachrichten hören Sie besonders oft das Präteritum: wurde, wurden."],"ex":[["Die Brücke wird gesperrt.","The bridge is being closed."],["Die Brücke wurde gesperrt.","The bridge was closed."],["Die Brücke ist gesperrt worden.","The bridge has been closed."]]},
    {"title":"Die handelnde Person: von, durch","say":["Wenn man die handelnde Person doch nennen will, benutzt man von plus Dativ: Die Kosten werden vom Land übernommen.","Bei einem Mittel oder einer Ursache, die nicht aktiv handelt, hört man oft durch plus Akkusativ: Die Stadt wurde durch ein Erdbeben zerstört.","Aber in den meisten Passivsätzen fehlt diese Angabe ganz. Das ist gerade der Sinn des Passivs."],"ex":[["Die Kosten werden vom Land übernommen.","The costs are covered by the state."],["Das Haus wurde durch ein Feuer zerstört.","The house was destroyed by a fire."]]},
    {"title":"Passiv mit Modalverben","say":["Mit Modalverben steht das Modalverb auf Position zwei. Am Ende steht das Partizip zwei und werden, im Infinitiv. Die Brücke muss saniert werden.","Im Präteritum ändert sich nur das Modalverb: Die Brücke musste geschlossen werden.","Im Nebensatz steht das Modalverb ganz am Ende: Wir hoffen, dass die Arbeiten im Frühjahr begonnen werden können."],"ex":[["Die Brücke muss saniert werden.","The bridge must be renovated."],["Das kann noch nicht gesagt werden.","That can't be said yet."],["Die Brücke musste geschlossen werden.","The bridge had to be closed."]]},
    {"title":"Das Zustandspassiv mit sein","say":["Es gibt ein zweites Passiv, mit sein statt werden. Es beschreibt nicht den Vorgang, sondern das Ergebnis, den Zustand danach.","Die Tür wird geschlossen. Jemand schließt sie gerade, das ist ein Vorgang. Die Tür ist geschlossen. Sie ist zu, das ist ein Zustand.","Darum hört man das Zustandspassiv oft auf Schildern: Geöffnet. Geschlossen. Die Brücke ist gesperrt."],"ex":[["Die Tür wird geschlossen.","The door is being closed."],["Die Tür ist geschlossen.","The door is closed."]]},
    {"title":"Das unpersönliche Passiv","say":["Auch Verben ohne Akkusativobjekt können ein Passiv bilden. Dann gibt es kein Subjekt. Hier wird über einen Schulbus nachgedacht. Am Wochenende wird gefeiert.","Wenn nichts anderes auf Position eins steht, setzt man es als Platzhalter ein: Es wird viel gelacht. Aber: Heute wird viel gelacht, ohne es.","Diese Form beschreibt eine Aktivität ganz allgemein, ohne Personen."],"ex":[["Hier wird über einen Schulbus nachgedacht.","A school bus is being considered."],["Es wird viel gelacht.","There's a lot of laughing."]]},
    {"title":"Ersatzformen im Überblick","say":["Statt des Passivs gibt es kürzere Alternativen. Man: Man sperrt die Brücke. Sich lassen: Das Problem lässt sich lösen, das heißt, es kann gelöst werden. Und sein plus zu: Die Regeln sind zu beachten, das heißt, sie müssen beachtet werden.","Diese Formen lernen Sie in der nächsten Stunde genauer."],"ex":[["Das Problem lässt sich lösen.","The problem can be solved."],["Die Regeln sind zu beachten.","The rules must be observed."]]}
  ],
  outro:[
    "Sehr gut! Das Vorgangspassiv: werden plus Partizip, im Perfekt mit worden. Mit Modalverben steht werden am Ende. Das Zustandspassiv mit sein beschreibt das Ergebnis. Und es gibt Ersatzformen: man, sich lassen, und sein plus zu.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Warum ist die Brücke gesperrt?","o":["Wegen eines Unfalls","Weil tiefe Risse im Beton entdeckt wurden","Wegen eines Festes"],"a":1,"why":"Bei einer Routinekontrolle wurden tiefe Risse entdeckt."},
    {"q":"Ergänzen Sie: Die Brücke ist nie saniert ___.","o":["geworden","worden","werden"],"a":1,"why":"Perfekt Passiv: worden, ohne ge-."},
    {"q":"Ergänzen Sie: Das Dach muss repariert ___.","o":["werden","worden","wird"],"a":0,"why":"Modalverb + Partizip II + werden."},
    {"q":"Was bedeutet „Das lässt sich lösen“?","o":["Das muss gelöst werden","Das kann gelöst werden","Das wurde gelöst"],"a":1,"why":"sich lassen = Möglichkeit."},
    {"q":"Wie kommen Fußgänger jetzt über den Fluss?","o":["Mit einer Fähre","Mit dem Schulbus","Über die Bundesstraße"],"a":0,"why":"Für Fußgänger und Radfahrer ist eine Fähre eingerichtet worden."},
    {"say":"Formen Sie ins Passiv um: „Man muss die Brücke sanieren.“","de":"Die Brücke muss saniert werden."}
  ],
  notes:[
    ["Bei einer Routinekontrolle wurden letzte Woche tiefe Risse im Beton entdeckt.","Präteritum Passiv. Wer hat sie entdeckt? Das ist nicht wichtig."],
    ["ist seitdem nie grundlegend saniert worden.","Perfekt Passiv mit worden."],
    ["Deshalb musste die Brücke sofort geschlossen werden.","Modalverb im Präteritum, am Ende Partizip und werden."],
    ["Ein großer Teil wird vom Land übernommen.","Von plus Dativ nennt, wer zahlt."],
    ["Die Fahrpläne sind auf der Website der Stadt zu finden.","Sein plus zu: Sie können gefunden werden."],
    ["Hier wird über einen zusätzlichen Schulbus nachgedacht.","Unpersönliches Passiv, ohne Subjekt."]
  ]
},
{
  id:"g-b2-konnektoren",
  n:3,
  level:"B2",
  kind:"grammar",
  title:"Konnektoren: Gegensatz, Folge, Zweck",
  en:"Connectors for contrast, consequence and purpose",
  topic:"Grammar · Connectors",
  intro:[
    "Willkommen! Hier ist Frau Weber. Heute geht es um Konnektoren, die Wörter, die Ihre Argumente verbinden. Auf B2-Niveau sollten Sie Gegensätze, Folgen und Ziele präzise ausdrücken können.",
    "Das Schwierige ist nicht die Bedeutung, sondern die Wortstellung. Es gibt drei Gruppen: Konjunktionen ohne Einfluss auf die Wortstellung, wie aber und denn; Subjunktionen mit Verb am Ende, wie obwohl, sodass und damit; und Adverbien mit Verb direkt danach, wie trotzdem, deshalb und folglich. Dazu kommen zweiteilige Konnektoren.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["obwohl","Ein Gegensatz. Das Verb steht am Ende.","Obwohl es teuer ist, kaufe ich es."],
    ["trotzdem","Ein Gegensatz. Das Verb kommt direkt danach.","Es ist teuer. Trotzdem kaufe ich es."],
    ["trotz","Ein Gegensatz. Eine Präposition mit Genitiv.","Trotz des Preises kaufe ich es."],
    ["sodass","Eine Folge. Das Verb steht am Ende.","Es regnete stark, sodass das Spiel ausfiel."],
    ["deshalb, daher, folglich","Eine Folge. Das Verb kommt direkt danach.","Es regnete. Deshalb fiel das Spiel aus."],
    ["damit oder um … zu","Ein Zweck: damit bei verschiedenen Personen, um zu bei der gleichen Person.","Ich spare, damit meine Kinder studieren können."],
    ["während","Ein Gegensatz zwischen zwei Personen oder Dingen.","Während er gern reist, bleibt sie lieber zu Hause."],
    ["je … desto","Zwei Dinge verändern sich zusammen.","Je mehr ich übe, desto besser spreche ich."],
    ["nicht nur … sondern auch","Eine Steigerung: das Zweite ist noch wichtiger.","Das ist nicht nur billig, sondern auch gut."],
    ["weder … noch","Eine doppelte Verneinung: keins von beiden.","Ich habe weder Zeit noch Geld."]
  ],
  scene:"Jetzt hören Sie eine Diskussion in einem Podcast über das Thema: Sollte man ein Jahr im Ausland verbringen? Achten Sie auf die Konnektoren.",
  speakers:{"A":"Moderator","B":"Lea","C":"Herr Vogt"},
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
    {"title":"Drei Gruppen, drei Wortstellungen","say":["Konnektoren verbinden Sätze und Gedanken. Auf B2-Niveau ist die Bedeutung meistens nicht das Problem. Das Problem ist die Wortstellung.","Es gibt drei Gruppen. Erstens Konjunktionen wie und, aber, oder, denn, sondern. Sie stehen auf Position null. Die Wortstellung danach ist normal: Ich hatte Heimweh, aber ich blieb.","Zweitens Subjunktionen wie weil, obwohl, sodass, damit. Sie leiten einen Nebensatz ein, und das Verb steht am Ende: Obwohl ich Heimweh hatte, blieb ich.","Drittens Adverbien wie trotzdem, deshalb, folglich. Sie stehen auf Position eins, und das Verb kommt direkt danach: Ich hatte Heimweh. Trotzdem blieb ich."],"ex":[["Ich hatte Heimweh, aber ich blieb.","I was homesick, but I stayed."],["Obwohl ich Heimweh hatte, blieb ich.","Although I was homesick, I stayed."],["Ich hatte Heimweh. Trotzdem blieb ich.","I was homesick. I stayed anyway."]]},
    {"title":"Gegensatz: obwohl, trotzdem, trotz","say":["Für einen Gegensatz gibt es drei Möglichkeiten, eine aus jeder Gruppe. Obwohl, eine Subjunktion. Trotzdem, ein Adverb. Und trotz, eine Präposition mit Genitiv.","Obwohl es regnet, gehen wir spazieren. Es regnet, trotzdem gehen wir spazieren. Trotz des Regens gehen wir spazieren.","Die Bedeutung ist gleich. Mit trotz wird der Satz kürzer und klingt schriftlicher."],"ex":[["Obwohl es regnet, gehen wir spazieren.","Although it's raining, we're going for a walk."],["Trotz des Regens gehen wir spazieren.","Despite the rain, we're going for a walk."]]},
    {"title":"Folge: sodass, deshalb, folglich","say":["Für eine Folge gibt es sodass, eine Subjunktion: Er hat verschlafen, sodass er den Zug verpasst hat.","Und Adverbien: deshalb, daher, deswegen, folglich, also. Er hat verschlafen. Folglich hat er den Zug verpasst.","Folglich und daher klingen etwas formeller und logischer, sie passen gut in Argumentationen."],"ex":[["Er hat verschlafen, sodass er den Zug verpasst hat.","He overslept, so he missed the train."],["Folglich kommen sie zurück und wissen nichts.","Consequently they come back knowing nothing."]]},
    {"title":"Zweck: um zu und damit","say":["Für einen Zweck: um zu bei gleichem Subjekt, damit bei verschiedenem Subjekt. Ich habe gearbeitet, um die Reise zu finanzieren. Ich spreche langsam, damit alle mich verstehen.","Das kennen Sie schon, aber es bleibt eine häufige Fehlerquelle. Fragen Sie sich immer: Ist es die gleiche Person?"],"ex":[["Ich habe gearbeitet, um die Reise zu finanzieren.","I worked to finance the trip."],["Ich spreche langsam, damit alle mich verstehen.","I speak slowly so that everyone understands me."]]},
    {"title":"Während als Gegensatz","say":["Während kennen Sie als Zeitwort: gleichzeitig. Aber während kann auch einen Gegensatz zwischen zwei Personen oder Dingen zeigen.","Während meine Freunde sofort studiert haben, hatte ich Zeit nachzudenken. Das bedeutet: Meine Freunde haben das eine gemacht, ich das andere.","Der Kontext zeigt, ob es um Zeit oder um einen Gegensatz geht."],"ex":[["Während er gern reist, bleibt sie lieber zu Hause.","Whereas he likes travelling, she prefers staying at home."]]},
    {"title":"Zweiteilige Konnektoren","say":["Zweiteilige Konnektoren strukturieren Argumente besonders klar. Nicht nur sondern auch: eine Steigerung. Weder noch: doppelte Verneinung. Je desto: Proportion. Zwar aber: Zugeständnis und Gegenargument.","Je mehr ich höre, desto mehr verstehe ich. Er spricht nicht nur Deutsch, sondern auch Japanisch. Ich habe weder Zeit noch Lust."],"ex":[["Je mehr ich höre, desto mehr verstehe ich.","The more I listen, the more I understand."],["Ich habe weder Zeit noch Lust.","I have neither time nor desire."]]},
    {"title":"Typische Fehler","say":["Der häufigste Fehler ist die Wortstellung nach Adverbien: Trotzdem ich blieb. Richtig: Trotzdem blieb ich.","Und nach Subjunktionen: obwohl ich hatte Heimweh. Richtig: obwohl ich Heimweh hatte."],"ex":[["Trotzdem blieb ich.","I stayed anyway."]]}
  ],
  outro:[
    "Sehr gut! Achten Sie immer auf die Gruppe. Konjunktionen wie aber: normale Wortstellung. Subjunktionen wie obwohl und sodass: Verb am Ende. Adverbien wie trotzdem und folglich: Verb direkt danach. Und um zu nur bei gleichem Subjekt.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Welcher Satz ist richtig?","o":["Trotzdem ich bleibe.","Trotzdem bleibe ich.","Trotzdem ich bleiben."],"a":1,"why":"trotzdem = Adverb auf Position 1, danach das Verb."},
    {"q":"Ergänzen Sie: Ich arbeite, ___ meine Kinder studieren können.","o":["um","damit","sodass"],"a":1,"why":"Verschiedene Subjekte, Zweck: damit."},
    {"q":"Warum hat Lea in Neuseeland gearbeitet?","o":["Um ihre Reise selbst zu finanzieren","Weil sie kein Englisch sprach","Um Lehrerin zu werden"],"a":0,"why":"Damit ich meine Reise selbst finanzieren konnte."},
    {"q":"Was kritisiert Herr Vogt?","o":["Dass viele ohne Ziel losfahren","Dass Neuseeland zu weit ist","Dass Stipendien zu hoch sind"],"a":0,"why":"Viele fahren los, ohne ein Ziel zu haben."},
    {"q":"Ergänzen Sie: Je mehr ich lese, ___ verstehe ich.","o":["desto mehr","so mehr","je mehr"],"a":0,"why":"je … desto."},
    {"say":"Sagen Sie mit obwohl: „Es ist teuer. Ich kaufe es.“ Beginnen Sie mit obwohl.","de":"Obwohl es teuer ist, kaufe ich es."}
  ],
  notes:[
    ["Obwohl ich am Anfang großes Heimweh hatte, war es das beste Jahr meines Lebens.","Obwohl: Verb am Ende. Danach direkt das Verb war."],
    ["Trotzdem rate ich, so ein Jahr gut zu planen.","Adverb auf Position eins, dann direkt das Verb."],
    ["Folglich kommen sie zurück und wissen genauso wenig wie vorher","Folglich: eine Folge, mit Verb direkt danach."],
    ["Während meine Freunde sofort ins Studium gestartet sind, hatte ich Zeit nachzudenken.","Während als Gegensatz."],
    ["Trotz vieler Stipendien können sich nicht alle Familien ein Auslandsjahr leisten.","Trotz plus Genitiv."],
    ["sodass ich es grundsätzlich empfehlen würde.","Sodass: eine Folge mit Verb am Ende."]
  ]
},
{
  id:"g-b2-konjunktiv2",
  n:6,
  level:"B2",
  kind:"grammar",
  title:"Wenn ich das gewusst hätte: Konjunktiv II",
  en:"The Konjunktiv II: unreal, wishes and politeness",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo, hier ist Frau Weber. Heute geht es um den Konjunktiv zwei, die Form für alles, was nicht real ist: Wünsche, Träume, irreale Bedingungen, Ratschläge und höfliche Bitten.",
    "Wir lernen die Gegenwart, also ich hätte, ich wäre, ich würde, und die Vergangenheit, also ich hätte gemacht, ich wäre gegangen. Und wir hören, wie man mit als ob einen falschen Eindruck beschreibt.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["ich hätte","Konjunktiv zwei von haben.","Wenn ich Zeit hätte, würde ich reisen."],
    ["ich wäre","Konjunktiv zwei von sein.","Ich wäre gern am Meer."],
    ["ich würde plus Infinitiv","Würde plus Infinitiv, für die meisten Verben.","Ich würde gern Spanisch lernen."],
    ["ich könnte, müsste, sollte","Modalverben im Konjunktiv zwei.","Du solltest mehr schlafen."],
    ["ich käme, ginge, wüsste","Alte Formen von kommen, gehen und wissen. Wüsste hört man oft.","Wenn ich das wüsste!"],
    ["hätte gemacht","Vergangenheit mit haben.","Ich hätte das anders gemacht."],
    ["wäre gegangen","Vergangenheit mit sein.","Wir wären fast nicht gekommen."],
    ["als ob","Ein falscher Eindruck.","Er tut so, als ob er alles wüsste."]
  ],
  scene:"Jetzt hören Sie: Zwei Geschwister, Ben und Clara, sitzen am Flughafen. Ihr Flug ist gestrichen worden. Achten Sie auf hätte, wäre und würde.",
  speakers:{"A":"Clara","B":"Ben"},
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
    {"title":"Die Welt der Möglichkeiten","say":["Der Konjunktiv zwei ist die Form für alles, was nicht real ist. Wünsche, Träume, irreale Bedingungen, höfliche Bitten und Ratschläge.","Auf B1-Niveau haben Sie die Gegenwart gelernt. Heute kommt die Vergangenheit dazu: Was wäre passiert, wenn alles anders gewesen wäre?","Diese Form braucht man, um über verpasste Chancen, Bedauern und Kritik zu sprechen."],"ex":[["Wenn ich Zeit hätte, würde ich kommen.","If I had time, I would come."],["Wenn ich Zeit gehabt hätte, wäre ich gekommen.","If I had had time, I would have come."]]},
    {"title":"Die Gegenwart: hätte, wäre, würde","say":["Zur Wiederholung: Hätte und wäre für haben und sein. Die Modalverben: könnte, müsste, dürfte, sollte, wollte. Und würde plus Infinitiv für die meisten anderen Verben.","Einige starke Verben haben noch eigene Formen: käme, ginge, wüsste, bliebe, fände. Wüsste ist sehr häufig: Wenn ich das wüsste! Die anderen klingen eher schriftlich, im Gespräch sagt man lieber würde kommen.","Wenn ich nicht so müde wäre, würde ich lachen."],"ex":[["Wenn ich nicht so müde wäre, würde ich lachen.","If I weren't so tired, I'd laugh."],["Ich wäre gern am Strand.","I'd love to be at the beach."],["Wenn ich das wüsste!","If only I knew!"]]},
    {"title":"Die Vergangenheit: hätte oder wäre plus Partizip","say":["Für die Vergangenheit nimmt man hätte oder wäre und das Partizip zwei. Die Wahl zwischen haben und sein ist wie im Perfekt.","Ich habe den Flug genommen. Wird zu: Ich hätte den Flug genommen. Wir sind angekommen. Wird zu: Wir wären angekommen.","Wenn wir den früheren Flug genommen hätten, wären wir jetzt schon in Lissabon. Das ist eine Mischung: Die Bedingung ist Vergangenheit, die Folge ist jetzt.","Ohne wenn steht das Verb vorne: Hätte ich das gewusst, wäre ich gekommen."],"ex":[["Wenn wir den Flug genommen hätten, wären wir schon da.","If we had taken the flight, we'd be there already."],["Hätte ich das gewusst, wäre ich gekommen.","Had I known that, I would have come."]]},
    {"title":"Modalverben in der Vergangenheit","say":["Mit Modalverben in der Vergangenheit gibt es eine besondere Form: hätte plus zwei Infinitive. Ich hätte eine Versicherung abschließen sollen. Du hättest anrufen können.","Das bedeutet: Es wäre richtig oder möglich gewesen, aber es ist nicht passiert. Diese Form drückt oft Bedauern oder Kritik aus.","Das Modalverb steht ganz am Ende, im Infinitiv: sollen, können, müssen."],"ex":[["Ich hätte eine Versicherung abschließen sollen.","I should have taken out insurance."],["Du hättest anrufen können.","You could have called."]]},
    {"title":"Wünsche und Bedauern","say":["Irreale Wünsche in der Gegenwart: Wenn ich doch mehr Zeit hätte! Ich wünschte, ich könnte fliegen.","In der Vergangenheit drücken sie Bedauern aus: Hätte ich doch eine Reiseversicherung abgeschlossen! Das bedeutet: Ich habe es nicht gemacht, und das ist schade.","Die Wörter doch und nur verstärken den Wunsch."],"ex":[["Hätte ich doch eine Reiseversicherung abgeschlossen!","If only I had taken out travel insurance!"],["Ich wünschte, ich hätte mehr gelernt.","I wish I had studied more."]]},
    {"title":"Höflichkeit, Ratschläge und als ob","say":["Höfliche Bitten: Könnten Sie mir helfen? Würden Sie so nett sein? Ratschläge: An deiner Stelle würde ich mich entspannen. Vorsichtige Aussagen: Es könnte schlimmer sein.","Und als ob: Damit beschreibt man einen Eindruck, der nicht stimmt. Er tut so, als ob er alles wüsste. Er weiß es aber nicht.","Nach als ob steht das Verb am Ende. Man kann auch als allein sagen, dann kommt das Verb direkt danach: Er tut so, als wüsste er alles."],"ex":[["Könnten Sie mir bitte helfen?","Could you help me, please?"],["Er tut so, als ob er alles wüsste.","He acts as if he knew everything."],["Es könnte schlimmer sein.","It could be worse."]]}
  ],
  outro:[
    "Sehr gut! Gegenwart: hätte, wäre, würde plus Infinitiv. Vergangenheit: hätte oder wäre plus Partizip. Mit Modalverben: hätte plus zwei Infinitive, ich hätte anrufen sollen. Dazu Wünsche, höfliche Bitten, Ratschläge und als ob.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"„Wenn ich Zeit hätte, würde ich reisen.“ Was ist real?","o":["Ich habe Zeit und reise","Ich habe keine Zeit und reise nicht","Ich hatte Zeit"],"a":1,"why":"Konjunktiv II = irreal."},
    {"q":"Ergänzen Sie: Wenn wir den Flug genommen ___, wären wir jetzt in Lissabon.","o":["haben","hätten","würden"],"a":1,"why":"Vergangenheit: hätten + Partizip."},
    {"q":"Was schlägt Ben zuerst vor?","o":["Nach Hause zu fahren","Erst mal etwas zu essen","Eine Versicherung abzuschließen"],"a":1,"why":"Ich würde vorschlagen, dass wir erst mal etwas essen."},
    {"q":"Welcher Satz ist am höflichsten?","o":["Ruf an!","Du rufst an.","Könntest du bitte anrufen?"],"a":2,"why":"Konjunktiv II macht Bitten höflich."},
    {"q":"Ergänzen Sie: Wir hätten früher losfahren ___.","o":["gemusst","müssen","musste"],"a":1,"why":"Modalverb in der Vergangenheit: zwei Infinitive am Ende."},
    {"say":"Das ist nur ein Traum. Bilden Sie einen Satz mit Wenn: ich / Zeit haben / ich / reisen","de":"Wenn ich Zeit hätte, würde ich reisen."}
  ],
  notes:[
    ["Wenn wir den früheren Flug genommen hätten, wären wir jetzt schon in Lissabon.","Die Bedingung in der Vergangenheit, die Folge jetzt."],
    ["Und wenn du nicht so lange gepackt hättest","Vergangenheit mit hätte plus Partizip."],
    ["Du tust so, als ob das alles kein Problem wäre.","Als ob: ein falscher Eindruck."],
    ["Würdest du so nett sein und mir die Buchungsnummer geben?","Eine sehr höfliche Bitte."],
    ["Ach, hätte ich doch eine Reiseversicherung abgeschlossen!","Bedauern über die Vergangenheit."],
    ["An deiner Stelle würde ich mich jetzt entspannen.","Ein Ratschlag."]
  ]
},
{
  id:"g-c1-konjunktiv1",
  n:1,
  level:"C1",
  kind:"grammar",
  title:"Er sagte, er sei … – Indirekte Rede",
  en:"Reported speech with Konjunktiv I",
  topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Ich bin Frau Weber. Heute lernen Sie: Wie gibt man wieder, was andere gesagt haben? Das nennt man indirekte Rede. Man hört sie oft in Nachrichten.",
    "Wir lernen, wie man den Konjunktiv eins bildet und wann man den Konjunktiv zwei nimmt. Wir üben auch Vergangenheit, Zukunft, Fragen und Bitten.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["er sei","Konjunktiv I von sein","Der Minister sagte, die Lage sei ernst."],
    ["sie habe","Konjunktiv I von haben","Sie erklärte, sie habe keine Zeit."],
    ["es gebe","Konjunktiv I von geben","Es hieß, es gebe keine Alternative."],
    ["er habe gesagt oder sei gegangen","Konjunktiv I der Vergangenheit","Er betonte, er habe nichts gewusst."],
    ["sie werde","Konjunktiv I der Zukunft","Sie kündigte an, sie werde zurücktreten."],
    ["ob oder wann","indirekte Frage","Er fragte, ob die Daten sicher seien."],
    ["solle oder möge","indirekte Aufforderung","Sie forderte, man solle sofort handeln."],
    ["laut oder zufolge","Quellenangabe","Laut dem Bericht sei die Zahl gestiegen."]
  ],
  scene:"Jetzt hören Sie Nachrichten. Bei einer Krankenkasse gab es ein Problem mit Daten. Zuerst spricht die Sprecherin, dann ein Reporter.",
  speakers:{"A":"Sprecherin","B":"Korrespondent"},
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
    {"title":"Wozu indirekte Rede?","say":["Wenn Journalisten berichten, was eine Person gesagt hat, wollen sie neutral bleiben. Sie sagen nicht: Das ist wahr. Sie sagen: Diese Person hat das behauptet.","Dafür gibt es im Deutschen eine eigene Verbform: den Konjunktiv eins. Hartung sagte, die Kasse bedaure den Vorfall. Das bedeutet: Das ist seine Aussage. Ob es stimmt, sagt der Journalist nicht.","Den Konjunktiv eins hören Sie vor allem in Nachrichten, Zeitungen und offiziellen Berichten. Im Alltag sagt man meistens einfach: Er hat gesagt, er kommt später."],"ex":[["Er sagte, die Lage sei unter Kontrolle.","He said the situation was under control."],["Er hat gesagt, er kommt später.","He said he's coming later."]]},
    {"title":"Die Bildung","say":["Der Konjunktiv eins wird vom Infinitivstamm gebildet, mit einem e in der Endung. Er komme, er habe, er könne, er gehe, er werde.","Die wichtigste Form ist die dritte Person Singular, denn in Berichten spricht man meistens über eine Person: er, sie, man. Dort ist der Konjunktiv eins klar zu erkennen: Er hat wird zu er habe. Er kann wird zu er könne. Es gibt wird zu es gebe.","Sein ist unregelmäßig und sehr häufig: ich sei, du seist, er sei, wir seien, sie seien."],"ex":[["Hartung sagte, die Lage sei unter Kontrolle.","Hartung said the situation was under control."],["Sie erklärte, es gebe keine Alternative.","She explained there was no alternative."],["Er meinte, man könne das nicht ausschließen.","He said one couldn't rule it out."]]},
    {"title":"Die Ersatzform: Konjunktiv zwei","say":["Ein Problem: In vielen Personen sieht der Konjunktiv eins genauso aus wie der Indikativ. Sie sagten, sie haben keine Zeit. Ist das Indikativ oder Konjunktiv? Man kann es nicht erkennen.","In diesem Fall nimmt man den Konjunktiv zwei: Sie sagten, sie hätten keine Zeit. Jetzt ist klar: Das ist indirekte Rede.","Wenn auch der Konjunktiv zwei nicht eindeutig ist, nimmt man würde plus Infinitiv: Die Experten meinen, die Zahlen würden steigen.","Die Regel ist also: Konjunktiv eins, wenn er eindeutig ist. Sonst Konjunktiv zwei. Sonst würde."],"ex":[["Sie sagten, sie hätten keine Zeit.","They said they had no time."],["Die Experten meinen, die Zahlen würden steigen.","The experts think the numbers will rise."]]},
    {"title":"Die Zeiten in der indirekten Rede","say":["Die indirekte Rede kennt nur drei Zeitstufen. Gegenwart: er sei, er habe. Vergangenheit: er habe gemacht, er sei gegangen. Zukunft: er werde machen.","Für die Vergangenheit gibt es nur eine Form, egal ob der Sprecher Präteritum, Perfekt oder Plusquamperfekt benutzt hat. Ich wusste nichts. Ich habe nichts gewusst. Beides wird zu: Er habe nichts gewusst.","Die Zeit hängt nicht davon ab, wann der Bericht ist, sondern von der Zeit in der ursprünglichen Aussage."],"ex":[["Er betonte, er habe nichts gewusst.","He stressed that he hadn't known anything."],["Man habe sofort reagiert.","They had reacted immediately."],["Er kündigte an, er werde das prüfen.","He announced he would look into it."]]},
    {"title":"Fragen und Aufforderungen","say":["Indirekte Fragen bildet man mit ob oder einem Fragewort, und dem Konjunktiv: Sie fragte, ob die Daten sicher seien. Die Journalisten wollten wissen, warum man erst jetzt informiere.","Aufforderungen gibt man mit sollen wieder, oder höflicher und formeller mit mögen: Die Beauftragte forderte, die Kasse solle Beratung anbieten. Er bat, man möge ihn nicht stören.","So kann man einen ganzen Dialog berichten, ohne einmal direkt zu zitieren."],"ex":[["Sie fragte, ob die Daten sicher seien.","She asked whether the data was safe."],["Er bat, man möge ihn nicht stören.","He asked not to be disturbed."]]},
    {"title":"Quellen nennen","say":["Neben dem Konjunktiv gibt es noch andere Mittel, um Distanz zu zeigen. Laut einem Sprecher. Einem Bericht zufolge. Nach Angaben der Polizei.","Und Verben, die eine Aussage einleiten, zeigen oft schon die Haltung: behaupten, betonen, einräumen, vorwerfen, ankündigen. Wer behauptet, ist nicht unbedingt glaubwürdig. Wer einräumt, gibt einen Fehler zu."],"ex":[["Laut einem Sprecher sei niemand verletzt worden.","According to a spokesperson, nobody was injured."],["Verbraucherschützer werfen der Kasse vor, sie habe zu spät informiert.","Consumer advocates accuse the insurer of informing too late."]]}
  ],
  outro:[
    "Sehr gut! Der Konjunktiv eins zeigt neutral, was jemand gesagt hat: er sei, er habe, es gebe. Wenn er nicht eindeutig ist, nimmt man den Konjunktiv zwei. Es gibt drei Zeitstufen: er sei, er sei gewesen, er werde sein. Fragen mit ob, Aufforderungen mit solle oder möge.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Wie viele Versicherte sind laut Hartung etwa betroffen?","o":["Zwanzigtausend","Zweihunderttausend","Zwei Millionen"],"a":1,"why":"Man gehe von etwa zweihunderttausend Personen aus."},
    {"q":"Was werfen Verbraucherschützer der Kasse vor?","o":["Sie habe zu spät informiert","Sie habe Daten verkauft","Sie habe die Beiträge erhöht"],"a":0,"why":"Sie habe zu spät informiert."},
    {"q":"Welche Form ist Konjunktiv I?","o":["er hat","er habe","er hätte"],"a":1,"why":"habe = Konjunktiv I."},
    {"q":"Ergänzen Sie: Die Ärzte sagten, sie ___ zu wenig Zeit.","o":["haben","hätten","habe"],"a":1,"why":"„sie haben“ wäre gleich dem Indikativ → Konjunktiv II: hätten."},
    {"q":"Wie gibt man „Sind die Daten sicher?“ wieder?","o":["Sie fragte, ob die Daten sicher seien.","Sie fragte, sind die Daten sicher.","Sie fragte, dass die Daten sicher seien."],"a":0,"why":"Ja/Nein-Frage → ob + Konjunktiv I."},
    {"say":"Geben Sie wieder: Er sagt: „Ich habe nichts gewusst.“","de":"Er sagt, er habe nichts gewusst.","accept":["Er sagt, dass er nichts gewusst habe."]}
  ],
  notes:[
    ["Hartung sagte, die Kasse bedaure den Vorfall zutiefst.","Konjunktiv eins von bedauern: Das ist seine Aussage."],
    ["Man habe sofort reagiert und alle betroffenen Systeme abgeschaltet.","Vergangenheit in der indirekten Rede: habe plus Partizip."],
    ["Es gebe derzeit keine Hinweise darauf","Es gebe: Konjunktiv eins von es gibt."],
    ["Laut einem Sprecher der Verbraucherzentrale hätten die Versicherten bereits vor zwei Wochen gewarnt werden müssen.","Hätten: die Ersatzform, weil haben im Plural nicht eindeutig ist."],
    ["die Kasse solle allen Betroffenen kostenlose Beratung anbieten.","Eine Aufforderung mit solle."],
    ["er selbst habe von der Sicherheitslücke nichts gewusst.","Vergangenheit: habe gewusst."]
  ]
},
{
  id:"g-c1-nominalstil",
  n:4,
  level:"C1",
  kind:"grammar",
  title:"Nominalstil und Partizipialattribute",
  en:"Nominal style and extended participle phrases",
  topic:"Grammar · Style",
  intro:[
    "Willkommen! Hier ist Frau Weber. Offizielle Texte benutzen oft viele Nomen und wenige Verben. Das nennt man Nominalstil. Er ist am Anfang schwer zu verstehen.",
    "Heute lernen Sie zwei Dinge: Wie macht man aus einem Verb ein Nomen? Und wie macht man einen langen, schweren Satz wieder einfach?",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["die Einführung","nominal für: etwas wird eingeführt","Nach der Einführung des Systems sanken die Kosten."],
    ["die Durchführung","nominal für: etwas wird durchgeführt","Die Durchführung der Studie dauerte zwei Jahre."],
    ["aufgrund plus Genitiv","nominal für: weil","Aufgrund des hohen Interesses gibt es einen Zusatztermin."],
    ["trotz plus Genitiv","nominal für: obwohl","Trotz intensiver Bemühungen scheiterte das Projekt."],
    ["zur plus Nomen","nominal für: um … zu","Zur Verbesserung der Qualität werden Tests durchgeführt."],
    ["bei plus Nomen","nominal für: wenn","Bei Fragen wenden Sie sich an das Sekretariat."],
    ["die seit Jahren steigenden Preise","Partizip I: die Preise, die seit Jahren steigen","Die seit Jahren steigenden Preise belasten viele Familien."],
    ["das im Jahr 2020 eingeführte Gesetz","Partizip II: das Gesetz, das 2020 eingeführt wurde","Das im Jahr 2020 eingeführte Gesetz wird überprüft."]
  ],
  scene:"Jetzt hören Sie zuerst einen kurzen Bericht mit vielen Nomen. Danach erklärt eine Kollegin das Gleiche in einfacher Sprache.",
  speakers:{"A":"Bericht","B":"Kollegin"},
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
    {"title":"Zwei Stile im Deutschen","say":["Im Deutschen gibt es zwei sehr verschiedene Arten, dasselbe zu sagen. Im Gespräch benutzt man viele Verben und Nebensätze: Weil die Kosten gestiegen sind, wird das Projekt verschoben.","In offiziellen Texten, in der Wissenschaft und in der Verwaltung benutzt man viele Nomen: Aufgrund der gestiegenen Kosten wird das Projekt verschoben. Das nennt man Nominalstil.","Der Nominalstil ist kürzer, kompakter und sachlicher. Aber er ist auch schwerer zu verstehen, besonders beim Hören. Darum lernen Sie heute beides: wie man ihn bildet, und wie man ihn beim Hören schnell auflöst."],"ex":[["Weil die Kosten gestiegen sind …","Because costs have risen …"],["Aufgrund der gestiegenen Kosten …","Due to the increased costs …"]]},
    {"title":"Vom Verb zum Nomen","say":["Aus dem Verb wird ein Nomen, meistens mit ung, oder der Infinitiv als Nomen. Einführen wird zur Einführung. Durchführen zur Durchführung. Abschließen zum Abschluss.","Das Subjekt oder Objekt des Verbs wird zum Genitiv: Die Stadt führt das Gesetz ein. Die Einführung des Gesetzes durch die Stadt.","Adverbien werden zu Adjektiven: Die Preise steigen stark. Der starke Anstieg der Preise."],"ex":[["Das Gesetz wird eingeführt.","The law is introduced."],["die Einführung des Gesetzes","the introduction of the law"],["der starke Anstieg der Preise","the sharp rise in prices"]]},
    {"title":"Vom Nebensatz zur Präposition","say":["Jede Konjunktion hat eine Präposition als Partner. Weil wird zu aufgrund oder wegen. Obwohl wird zu trotz. Wenn wird zu bei. Nachdem wird zu nach. Um zu und damit werden zu zur oder zum.","Weil die Kosten stiegen, wird zu: Aufgrund der gestiegenen Kosten. Wenn Sie Fragen haben, wird zu: Bei Fragen. Nachdem die Studie abgeschlossen war, wird zu: Nach Abschluss der Studie. Um die Effekte zu sichern, wird zu: Zur Sicherung der Effekte."],"ex":[["Wenn Sie Fragen haben … Bei Fragen …","If you have questions … With questions …"],["Nachdem die Studie abgeschlossen war … Nach Abschluss der Studie …","After the study was completed … After completion of the study …"]]},
    {"title":"Erweiterte Partizipialattribute","say":["Ein besonders typisches Element des Nominalstils sind lange Attribute vor dem Nomen. Statt eines Relativsatzes steht ein Partizip mit Erweiterungen zwischen Artikel und Nomen.","Die Mieten, die seit Jahren steigen, wird zu: die seit Jahren steigenden Mieten. Die Studie, die in zwölf Kommunen durchgeführt wurde, wird zu: die in zwölf Kommunen durchgeführte Studie.","Partizip eins für aktive, gleichzeitige Handlungen: steigend. Partizip zwei für passive oder abgeschlossene: durchgeführt, gelobt."],"ex":[["die seit Jahren steigenden Mieten","the rents that have been rising for years"],["die in zwölf Kommunen durchgeführte Studie","the study carried out in twelve municipalities"],["der von allen gelobte Vorschlag","the proposal praised by everyone"]]},
    {"title":"Eine Hörstrategie","say":["Beim Hören sind lange Attribute schwierig, weil das Nomen erst ganz am Ende kommt. Hier ist eine Strategie.","Wenn Sie einen Artikel hören, und danach kein Nomen, sondern eine Präposition oder ein Adverb, dann wissen Sie: Jetzt kommt ein langes Attribut. Halten Sie den Artikel im Kopf fest und warten Sie auf das Nomen.","Die in zwölf Kommunen durchgeführte … Studie. Dann machen Sie im Kopf daraus einen Relativsatz: die Studie, die in zwölf Kommunen durchgeführt wurde."],"ex":[["die … Studie: die in zwölf Kommunen durchgeführte Studie","the … study: the study carried out in twelve municipalities"]]},
    {"title":"Wann welcher Stil?","say":["Im Gespräch klingt Nominalstil steif und bürokratisch. Niemand sagt beim Abendessen: Nach Beendigung des Essens erfolgt das Abräumen des Tisches.","Aber in Berichten, Bewerbungen, wissenschaftlichen Arbeiten und offiziellen E-Mails wird er erwartet. Ein guter Sprecher auf C1-Niveau kann zwischen beiden Stilen wechseln."],"ex":[["Nach Abschluss der Arbeiten …","Upon completion of the work …"]]}
  ],
  outro:[
    "Sehr gut! Nominalstil: Verben werden zu Nomen, Nebensätze werden zu Präpositionen: aufgrund, trotz, bei, nach, zur. Lange Partizipialattribute ersetzen Relativsätze. Beim Hören: Artikel festhalten und auf das Nomen warten.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Was ist das Ergebnis der Studie zu autofreien Innenstädten?","o":["Weniger Besucher","Mehr Besucher und bessere Lebensqualität","Keine Veränderung"],"a":1,"why":"Anstieg der Besucherzahlen … Verbesserung der Lebensqualität."},
    {"q":"„Trotz anfänglicher Kritik“ entspricht…","o":["weil man anfangs kritisierte","obwohl man anfangs kritisierte","damit man kritisiert"],"a":1,"why":"trotz = Gegensatz = obwohl."},
    {"q":"Nominal für „um die Qualität zu verbessern“:","o":["zur Verbesserung der Qualität","wegen der Qualität","bei Verbesserung"],"a":0,"why":"Zweck: zu + Nominalisierung."},
    {"q":"„die seit Jahren steigenden Preise“ bedeutet:","o":["die Preise, die gestiegen waren","die Preise, die seit Jahren steigen","die Preise, die steigen werden"],"a":1,"why":"Partizip I = gleichzeitig, aktiv."},
    {"q":"Was empfehlen die Autoren?","o":["Mehr Parkplätze für Autos","Ausbau des Nahverkehrs und mehr Fahrradstellplätze","Das Projekt zu beenden"],"a":1,"why":"Ausbau des öffentlichen Nahverkehrs sowie zusätzliche Fahrradstellplätze."},
    {"say":"Formen Sie um: „die Studie, die in zwölf Städten durchgeführt wurde“","de":"die in zwölf Städten durchgeführte Studie"}
  ],
  notes:[
    ["Nach Abschluss der zweijährigen Pilotphase","Nominal für: Nachdem die Pilotphase abgeschlossen war."],
    ["der in zwölf Kommunen durchgeführten Studie","Ein erweitertes Partizipialattribut: die Studie, die in zwölf Kommunen durchgeführt wurde."],
    ["Trotz anfänglicher Kritik seitens des Einzelhandels","Nominal für: Obwohl der Einzelhandel am Anfang kritisiert hat."],
    ["Aufgrund der deutlich verringerten Lärm- und Schadstoffbelastung","Nominal für: Weil es deutlich weniger Lärm und Schadstoffe gibt."],
    ["Zur langfristigen Sicherung dieser Effekte","Nominal für: Um diese Effekte langfristig zu sichern."],
    ["Weil es viel weniger Lärm und weniger Abgase gibt","Die Kollegin übersetzt in den verbalen Stil zurück."]
  ]
},
{
  id:"g-c1-modalverben-subjektiv",
  n:7,
  level:"C1",
  kind:"grammar",
  title:"Er soll reich sein: Modalverben der Vermutung",
  en:"Modal verbs for assumptions and claims",
  topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Ich bin Frau Weber. Sie kennen die Modalverben schon. Heute lernen Sie eine zweite Bedeutung. Sie überrascht viele Lernende.",
    "Er soll reich sein. Das heißt hier: Die Leute sagen, er ist reich. Er will alles allein geschafft haben. Das heißt: Er sagt es, aber ich glaube es nicht ganz. So zeigt man, wie sicher eine Information ist.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["muss","fast sicher: Ich schließe es aus Fakten","Das muss ein Fehler sein."],
    ["dürfte","wahrscheinlich","Das dürfte etwa zwei Stunden dauern."],
    ["kann oder könnte","möglich","Er könnte im Stau stehen."],
    ["kann nicht","ausgeschlossen","Das kann nicht stimmen."],
    ["soll","man sagt, es heißt","Das Restaurant soll sehr gut sein."],
    ["will","er oder sie behauptet es selbst","Er will nichts gesehen haben."],
    ["muss gewesen sein","Vermutung über die Vergangenheit","Sie muss den Zug verpasst haben."],
    ["wird wohl","Vermutung mit Futur","Er wird wohl krank sein."]
  ],
  scene:"Jetzt hören Sie zwei Kolleginnen. In ihrem Büro ist in der Nacht ein teures Bild verschwunden. Was ist passiert?",
  speakers:{"A":"Frau Kühn","B":"Frau Aydin"},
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
    {"title":"Zwei Arten von Modalverben","say":["Modalverben haben zwei Arten von Bedeutung. Die objektive Bedeutung kennen Sie: Ich muss arbeiten. Das ist eine Pflicht.","Die subjektive Bedeutung ist neu: Er muss krank sein. Das ist keine Pflicht, sondern eine Vermutung. Der Sprecher sagt, wie sicher er sich ist.","Diese subjektive Bedeutung hören Sie oft, wenn Menschen spekulieren, diskutieren oder Gerüchte weitergeben."],"ex":[["Ich muss arbeiten.","I have to work."],["Er muss krank sein.","He must be ill."]]},
    {"title":"Die Skala der Sicherheit","say":["Die Modalverben bilden eine Skala, von sehr sicher bis unsicher.","Muss: fast sicher, man schließt es aus Fakten. Das muss ein Missverständnis sein. Dürfte, im Konjunktiv: wahrscheinlich. Das dürfte teuer werden. Kann oder könnte: möglich. Sie könnte schon zu Hause sein.","Und kann nicht: ausgeschlossen. Das kann nicht stimmen.","Achtung: Dürfte hat hier nichts mit Erlaubnis zu tun. Es bedeutet einfach: wahrscheinlich."],"ex":[["Das muss ein Missverständnis sein.","That must be a misunderstanding."],["Das dürfte teuer werden.","That's likely to be expensive."],["Sie könnte schon zu Hause sein.","She might be home already."],["Das kann nicht stimmen.","That can't be right."]]},
    {"title":"Soll: was andere sagen","say":["Soll in subjektiver Bedeutung gibt ein Gerücht oder eine fremde Information weiter. Der neue Chef soll sehr streng sein. Das heißt: Man sagt, er ist streng. Ich weiß es nicht selbst.","Das ist ähnlich wie angeblich oder wie der Konjunktiv eins. Man hört es oft in Nachrichten: Der Täter soll geflohen sein."],"ex":[["Der neue Chef soll sehr streng sein.","The new boss is said to be very strict."],["Das Bild soll sehr wertvoll gewesen sein.","The painting is said to have been very valuable."]]},
    {"title":"Will: was jemand über sich selbst behauptet","say":["Will in subjektiver Bedeutung bedeutet: Die Person behauptet es selbst, aber der Sprecher zweifelt. Er will den Unfall nicht gesehen haben. Das heißt: Er sagt, er hat ihn nicht gesehen. Aber ich glaube ihm nicht ganz.","Sie will perfekt Chinesisch sprechen. Sie sagt das über sich, aber ich bin skeptisch.","Der Unterschied: soll gibt weiter, was andere sagen. Will gibt weiter, was die Person selbst sagt."],"ex":[["Er will den Unfall nicht gesehen haben.","He claims not to have seen the accident."],["Sie will perfekt Chinesisch sprechen.","She claims to speak perfect Chinese."]]},
    {"title":"Vermutungen über die Vergangenheit","say":["Für Vermutungen über die Vergangenheit nimmt man das Modalverb im Präsens und den Infinitiv Perfekt: Partizip plus haben oder sein.","Sie muss den Zug verpasst haben. Er kann das nicht gewusst haben. Das Bild soll sehr wertvoll gewesen sein. Er muss einen Schlüssel gehabt haben.","Wichtig: Das Modalverb bleibt im Präsens, denn die Vermutung ist jetzt. Nur die Handlung ist in der Vergangenheit."],"ex":[["Sie muss den Zug verpasst haben.","She must have missed the train."],["Er kann das nicht gewusst haben.","He can't have known that."]]},
    {"title":"Werden und wohl","say":["Auch werden mit wohl drückt eine Vermutung aus, wie Sie schon wissen. Das wird wohl die Polizei herausfinden müssen.","Auf der Skala steht werden wohl ungefähr bei dürfte: ziemlich wahrscheinlich."],"ex":[["Er wird wohl krank sein.","He's probably ill."]]}
  ],
  outro:[
    "Sehr gut! Subjektive Modalverben drücken eine Vermutung aus. Muss: fast sicher. Dürfte: wahrscheinlich. Kann oder könnte: möglich. Kann nicht: ausgeschlossen. Soll: man sagt. Will: die Person behauptet es selbst. Für die Vergangenheit: Modalverb plus Infinitiv Perfekt.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"„Das Bild soll fünfzigtausend Euro wert sein.“ bedeutet:","o":["Es muss so viel kosten","Man sagt, es ist so viel wert","Ich bin sicher, es ist so viel wert"],"a":1,"why":"soll = Wiedergabe einer fremden Aussage."},
    {"q":"Warum glaubt Frau Kühn, der Dieb hatte einen Schlüssel?","o":["Die Tür wurde nicht aufgebrochen","Der Hausmeister hat es gesehen","Herr Brandt hat es gesagt"],"a":0,"why":"Er muss einen Schlüssel gehabt haben. Die Tür ist ja nicht aufgebrochen worden."},
    {"q":"Welcher Satz drückt die größte Sicherheit aus?","o":["Er könnte es gewesen sein.","Er dürfte es gewesen sein.","Er muss es gewesen sein."],"a":2,"why":"muss > dürfte > könnte."},
    {"q":"„Er will nichts gehört haben.“ bedeutet:","o":["Er möchte nichts hören","Er behauptet, nichts gehört zu haben","Er hat sicher nichts gehört"],"a":1,"why":"will = eigene Behauptung, oft mit Zweifel."},
    {"q":"Warum kann es die Buchhaltung nicht gewesen sein?","o":["Sie gehen immer um fünf","Sie haben keinen Schlüssel","Sie sitzen im Erdgeschoss"],"a":0,"why":"Die gehen immer pünktlich um fünf."},
    {"say":"Sagen Sie mit müssen: „Ich bin fast sicher, sie hat den Zug verpasst.“","de":"Sie muss den Zug verpasst haben."}
  ],
  notes:[
    ["Es soll über fünfzigtausend Euro wert gewesen sein.","Soll: ein Gerücht. Mit Infinitiv Perfekt für die Vergangenheit."],
    ["Das kann nicht sein.","Kann nicht: ausgeschlossen."],
    ["Herr Brandt will das Original auf einer Auktion gekauft haben.","Will: Er behauptet es selbst, sie zweifelt."],
    ["Er muss einen Schlüssel gehabt haben.","Muss: fast sicher, aus einem Fakt geschlossen. Die Tür ist nicht aufgebrochen."],
    ["Dann dürfte es jemand aus der Firma gewesen sein.","Dürfte: wahrscheinlich."],
    ["Die können um zehn Uhr abends nicht mehr da gewesen sein","Kann nicht: ausgeschlossen, in der Vergangenheit."]
  ]
},
{
  id:"g-c2-wortstellung",
  n:3,
  level:"C2",
  kind:"grammar",
  title:"Was ins Vorfeld kommt: Wortstellung und Betonung",
  en:"Word order, emphasis and information flow",
  topic:"Grammar · Style",
  intro:[
    "Willkommen! Hier ist Frau Weber. Heute geht es um die Reihenfolge der Wörter. Oft sind mehrere Sätze richtig. Aber sie klingen verschieden.",
    "Was ist schon bekannt? Was ist neu? Was möchte man betonen? Danach wählt man die Reihenfolge. Wir schauen uns den Anfang, die Mitte und das Ende vom Satz an.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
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
  scene:"Jetzt hören Sie ein Interview. Eine Schriftstellerin erzählt von ihrer Kindheit und vom Schreiben. Achten Sie darauf, was am Anfang der Sätze steht.",
  speakers:{"A":"Interviewer","B":"Autorin"},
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
    {"title":"Das Feldermodell","say":["Der deutsche Satz hat eine feste Struktur, die man das Feldermodell nennt. Das konjugierte Verb auf Position zwei und die anderen Verbteile am Ende bilden eine Klammer.","Vor dem konjugierten Verb liegt das Vorfeld. Zwischen den beiden Verbteilen liegt das Mittelfeld. Und nach dem letzten Verbteil liegt das Nachfeld.","Gestern | habe | ich meiner Schwester ein Buch | geschenkt. Gestern ist das Vorfeld. Ich meiner Schwester ein Buch ist das Mittelfeld.","Auf C2-Niveau geht es nicht mehr darum, ob ein Satz grammatisch richtig ist. Es geht darum, warum man ein Wort an eine bestimmte Stelle setzt, und welche Wirkung das hat."],"ex":[["Gestern habe ich meiner Schwester ein Buch geschenkt.","Yesterday I gave my sister a book."]]},
    {"title":"Das Vorfeld: Anschluss","say":["Ins Vorfeld kann fast jedes Satzglied. Das Subjekt steht dort nur in etwa der Hälfte der Sätze. Die Frage ist also: Was stellt man nach vorne?","Die erste Funktion ist der Anschluss. Man stellt das ins Vorfeld, was an den vorherigen Satz anknüpft. Ihre Großmutter spielt eine wichtige Rolle. Meine Großmutter, ja. Ihr verdanke ich alles.","Ihr steht vorne, weil die Großmutter das Thema ist. So entsteht ein flüssiger Text, in dem jeder Satz an den vorherigen anschließt."],"ex":[["Ihr verdanke ich alles.","To her I owe everything."],["Das Schreiben kam später.","Writing came later."]]},
    {"title":"Das Vorfeld: Kontrast und Betonung","say":["Die zweite Funktion ist der Kontrast. Man stellt ein Wort nach vorne, um es zu betonen oder einem anderen Wort gegenüberzustellen. Oft wird es dann auch stark betont.","Karg finde ich ihn nicht. Genau ist er. Hier stehen karg und genau im Kontrast. Beide im Vorfeld, beide betont.","Sogar ein Partizip oder ein Infinitiv kann ins Vorfeld: Erfunden habe ich es nicht. Gelernt habe ich in diesen Jahren mehr als im Studium. Das ist sehr ausdrucksstark und typisch für gutes gesprochenes und literarisches Deutsch."],"ex":[["Erfunden habe ich es nicht.","Invented it, I haven't."],["Karg finde ich ihn nicht. Genau ist er.","Spare, I don't find it. Precise, it is."]]},
    {"title":"Das Mittelfeld: Bekanntes vor Neuem","say":["Im Mittelfeld gibt es eine Grundregel: Bekannte Information steht vor neuer Information. Das Neue, das Wichtigste, steht möglichst weit hinten, kurz vor dem Ende der Klammer.","Was hast du ihr gegeben? Ich habe ihr ein Buch gegeben. Ein Buch ist neu, also hinten. Wem hast du das Buch gegeben? Ich habe das Buch meiner Schwester gegeben. Jetzt ist meine Schwester neu, also hinten.","Darum ändert sich die Reihenfolge von Dativ und Akkusativ je nach Kontext. Die Grammatik erlaubt beides, die Information entscheidet. Man nennt das Bekannte das Thema und das Neue das Rhema."],"ex":[["Was hast du ihr gegeben? Ich habe ihr ein Buch gegeben.","What did you give her? I gave her a book."],["Wem hast du das Buch gegeben? Ich habe das Buch meiner Schwester gegeben.","Who did you give the book to? I gave the book to my sister."]]},
    {"title":"Das Nachfeld: Ausklammerung","say":["Normalerweise ist das Nachfeld leer. Aber man kann Satzteile aus der Klammer herausnehmen und hinten anhängen. Das nennt man Ausklammerung.","Vergleiche mit als und wie stehen sehr oft im Nachfeld: Ich habe mehr gelernt als in drei Jahren Schule. Im Gespräch auch Nachträge: Es wird wieder Sommer sein im Buch.","Die Ausklammerung macht lange Sätze leichter verständlich, weil die Klammer nicht zu lang wird. Und ein Wort im Nachfeld bekommt besonderes Gewicht, wie ein Nachgedanke."],"ex":[["Ich habe mehr gelernt als in drei Jahren Schule.","I learned more than in three years of school."],["Es wird wieder Sommer sein im Buch.","It will be summer again in the book."]]},
    {"title":"Das Platzhalter-es","say":["Wenn man das Subjekt als neue Information ganz nach hinten stellen will, das Vorfeld aber nicht leer sein darf, setzt man es ein. Es meldeten sich über hundert Bewerber.","Das es ist kein Subjekt, das Verb richtet sich nach den Bewerbern. Und es verschwindet, sobald etwas anderes im Vorfeld steht: Gestern meldeten sich über hundert Bewerber.","Diese Konstruktion wirkt einleitend und spannungsvoll. Man hört sie oft am Anfang von Geschichten und Berichten."],"ex":[["Es meldeten sich über hundert Bewerber.","Over a hundred applicants came forward."],["Es wird wieder Sommer sein im Buch.","It will be summer again in the book."]]}
  ],
  outro:[
    "Sehr gut! Das Feldermodell: Vorfeld, Mittelfeld, Nachfeld. Ins Vorfeld kommt, was anknüpft oder kontrastiert, sogar ein Partizip. Im Mittelfeld steht Bekanntes vor Neuem. Das Nachfeld nimmt Vergleiche und Nachträge auf. Und das Platzhalter-es schiebt das Subjekt nach hinten.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Woher kommt laut der Autorin ihr Schreiben?","o":["Aus dem Studium","Aus Einsamkeit im Internat","Von ihrer Großmutter"],"a":1,"why":"Es kam, wenn ich ehrlich bin, aus Einsamkeit … im Internat."},
    {"q":"„Gelesen habe ich das Buch, aber …“ – was folgt wahrscheinlich?","o":["… es war spannend.","… verstanden habe ich es nicht.","… gestern Abend."],"a":1,"why":"Das Partizip im Vorfeld kündigt einen Kontrast an."},
    {"q":"Was gilt im Mittelfeld normalerweise?","o":["Neues vor Bekanntem","Bekanntes vor Neuem","Nomen vor Pronomen"],"a":1,"why":"Bekanntes und Pronomen zuerst, das Neue und Betonte weiter hinten."},
    {"q":"Welche Funktion hat „es“ in „Es kamen viele Gäste“?","o":["Subjekt","Platzhalter im Vorfeld","Objekt"],"a":1,"why":"Das Subjekt ist „viele Gäste“; es füllt nur das Vorfeld."},
    {"q":"Wie beschreibt die Autorin ihren eigenen Stil?","o":["Karg","Genau","Verspielt"],"a":1,"why":"Karg finde ich ihn nicht. Genau ist er, hoffe ich."},
    {"say":"Stellen Sie um und betonen Sie „erfunden“: „Ich habe das Dorf nicht erfunden.“","de":"Erfunden habe ich das Dorf nicht."}
  ],
  notes:[
    ["Erfunden habe ich es aber auch nicht ganz.","Das Partizip im Vorfeld: Kontrast zu Das Dorf gibt es so nicht."],
    ["Ihr verdanke ich eigentlich alles.","Anschluss: Ihr knüpft an die Großmutter an."],
    ["Lesen hat sie mir beigebracht, lange bevor ich in die Schule kam.","Lesen im Vorfeld, als Thema. Der Nebensatz im Nachfeld."],
    ["Schwer war es schon.","Das Adjektiv im Vorfeld, weil es die Frage aufnimmt."],
    ["Karg finde ich ihn nicht. Genau ist er, hoffe ich.","Zwei Adjektive im Kontrast, beide im Vorfeld."],
    ["Es wird wieder Sommer sein im Buch. Und kälter.","Ein Nachtrag im Nachfeld, und eine Ellipse."]
  ]
},
{
  id:"g-c2-funktionsverbgefuege",
  n:5,
  level:"C2",
  kind:"grammar",
  title:"Zur Sprache bringen: Funktionsverbgefüge",
  en:"Noun-verb collocations (Funktionsverbgefüge)",
  topic:"Grammar · Style",
  intro:[
    "Willkommen! Ich bin Frau Weber. Heute lernen Sie feste Paare aus einem Nomen und einem Verb: in Frage stellen, zur Verfügung stehen, Kritik üben. Das Nomen ist hier wichtig. Das Verb sagt nicht mehr viel.",
    "Man nennt diese Paare Funktionsverbgefüge. Man hört sie in der Politik, im Amt und in der Wissenschaft. Sie lernen heute auch, wann ein einfaches Verb besser ist.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["zur Sprache bringen","ein Thema ansprechen","Sie brachte das Problem in der Sitzung zur Sprache."],
    ["in Frage stellen","bezweifeln","Niemand stellt seine Kompetenz in Frage."],
    ["zur Verfügung stehen oder stellen","verfügbar sein oder machen","Für Rückfragen stehe ich gern zur Verfügung."],
    ["Kritik üben an","kritisieren","Die Opposition übte scharfe Kritik an dem Entwurf."],
    ["in Kraft treten","gültig werden","Das Gesetz tritt am ersten Januar in Kraft."],
    ["zur Entscheidung kommen oder stehen","entschieden werden","Der Antrag steht morgen zur Entscheidung."],
    ["in Gang setzen oder kommen","beginnen lassen oder beginnen","Die Reform hat eine Debatte in Gang gesetzt."],
    ["Rücksicht nehmen auf","berücksichtigen","Wir müssen Rücksicht auf die Anwohner nehmen."],
    ["zum Abschluss bringen","beenden","Wir wollen das Projekt bis März zum Abschluss bringen."],
    ["unter Druck geraten oder setzen","in eine schwierige Lage kommen oder bringen","Die Regierung gerät zunehmend unter Druck."]
  ],
  scene:"Jetzt hören Sie einen Bericht über ein neues Gesetz. Es soll Mietern helfen. Achten Sie auf die festen Paare aus Nomen und Verb.",
  speakers:{"A":"Berichterstatterin","B":"Ministerin","C":"Abgeordneter"},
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
    {"title":"Mehr als Nomen-Verb-Verbindungen","say":["Auf B2-Niveau haben Sie Nomen-Verb-Verbindungen kennengelernt: eine Entscheidung treffen, eine Frage stellen. Auf C2-Niveau sehen wir genauer hin, besonders bei den Funktionsverbgefügen mit Präposition: zur Sprache bringen, in Kraft treten, unter Druck setzen.","Das Verb hat hier seine eigentliche Bedeutung fast verloren. Bringen bedeutet in zur Sprache bringen nicht mehr transportieren. Das Nomen trägt den Inhalt, das Verb gibt nur eine grammatische Funktion.","Diese Funktion ist der eigentliche Grund, warum es Funktionsverbgefüge gibt. Sie können Dinge ausdrücken, die das einfache Verb nicht kann."],"ex":[["Stellung nehmen zu","comment on, take a position on"],["in Kraft treten","come into force"]]},
    {"title":"Die Aktionsart: Zustand, Beginn, Veranlassung","say":["Viele Funktionsverbgefüge gibt es in Gruppen mit verschiedenen Verben. Die Wahl des Verbs zeigt die Aktionsart.","Mit stehen oder sein: ein Zustand. Die Regierung steht unter Druck. Mit kommen oder geraten: der Beginn, eine Veränderung. Die Regierung gerät unter Druck. Mit setzen oder bringen: jemand verursacht es. Die Opposition setzt die Regierung unter Druck.","Genauso: Die Debatte ist in Gang. Die Debatte kommt in Gang. Die Reform setzt die Debatte in Gang. Ein einfaches Verb wie debattieren kann diese Unterschiede nicht zeigen."],"ex":[["Die Regierung steht unter Druck.","The government is under pressure."],["Die Regierung gerät unter Druck.","The government comes under pressure."],["Die Opposition setzt die Regierung unter Druck.","The opposition puts the government under pressure."]]},
    {"title":"Passivbedeutung","say":["Einige Funktionsverbgefüge haben eine passive Bedeutung, ohne die Passivform. Das Thema kam zur Sprache. Das bedeutet: Das Thema wurde angesprochen.","Das Gesetz kommt zur Abstimmung: Es wird darüber abgestimmt. Der Vorschlag findet Zustimmung: Er wird akzeptiert. Die Pläne finden Anwendung: Sie werden angewendet.","Das ist eine elegante Alternative zum Passiv, besonders in Nachrichten und Berichten."],"ex":[["Das Thema kam zur Sprache.","The topic was raised."],["Das Gesetz ist zur Abstimmung gekommen.","The law came to a vote."]]},
    {"title":"Präzise oder aufgebläht?","say":["Funktionsverbgefüge haben einen schlechten Ruf. Man sagt, sie machen Texte schwer und bürokratisch. Das stimmt manchmal. Wir bringen den Antrag zur Abstimmung, ist länger als: Wir stimmen über den Antrag ab.","Aber oft sind sie präziser oder idiomatisch fest. In Kraft treten hat kein einfaches Synonym. Zur Verfügung stehen klingt höflicher als verfügbar sein.","Ein guter Stil auf C2-Niveau bedeutet: Funktionsverbgefüge bewusst wählen, wo sie etwas leisten, und vermeiden, wo sie nur aufblähen."],"ex":[["Wir bringen den Antrag zur Abstimmung.","We are bringing the motion to a vote."],["Wir stimmen über den Antrag ab.","We are voting on the motion."],["Ich stehe Ihnen für Fragen zur Verfügung.","I am available for questions."]]},
    {"title":"Typische Kontexte","say":["Funktionsverbgefüge sind das Markenzeichen der Sprache von Politik, Verwaltung, Recht und Journalismus. In einer Parlamentsdebatte hören Sie sie in fast jedem Satz.","Wenn Sie solche Texte verstehen wollen, hilft es, das Gefüge im Kopf in ein einfaches Verb zu übersetzen: Kritik üben an, kritisieren. Rücksicht nehmen auf, berücksichtigen. Zum Abschluss bringen, beenden."],"ex":[["Kritik üben an","criticise"],["zum Abschluss bringen","bring to a conclusion"]]}
  ],
  outro:[
    "Sehr gut! Funktionsverbgefüge: Das Nomen trägt die Bedeutung, das Verb die Funktion. Stehen für einen Zustand, kommen und geraten für den Beginn, setzen und bringen für die Ursache. Manche haben Passivbedeutung. Und guter Stil heißt: bewusst wählen.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Wann soll das Mieterschutzgesetz gelten?","o":["Ab Januar","Ab Juli","Sofort"],"a":1,"why":"Es soll im Juli in Kraft treten."},
    {"q":"Was kritisiert der Abgeordnete?","o":["Das Gesetz belaste kleine Vermieter, nicht große Konzerne","Das Gesetz sei zu schwach","Es gebe zu viel Neubau"],"a":0,"why":"Kleine private Vermieter geraten in Schwierigkeiten, während große Konzerne die Regeln umgehen."},
    {"q":"Welches Verb ist richtig? Kritik ___ an etwas","o":["machen","üben","geben"],"a":1,"why":"Feste Verbindung: Kritik üben an."},
    {"q":"„Die Debatte kommt in Gang“ drückt aus:","o":["einen Beginn","einen Zustand","ein Bewirken"],"a":0,"why":"in Gang kommen = beginnen."},
    {"q":"„Der Antrag kommt zur Abstimmung“ bedeutet:","o":["Jemand stimmt dem Antrag zu","Über den Antrag wird abgestimmt","Der Antrag wird abgelehnt"],"a":1,"why":"zur Abstimmung kommen hat passivische Bedeutung."},
    {"say":"Sagen Sie mit einem Funktionsverbgefüge: „Das Gesetz wird am ersten Juli gültig.“","de":"Das Gesetz tritt am ersten Juli in Kraft."}
  ],
  notes:[
    ["das neue Mieterschutzgesetz zur Abstimmung gekommen","Passivbedeutung: Es wurde darüber abgestimmt."],
    ["Es soll im Juli in Kraft treten.","In Kraft treten: gültig werden. Kein einfaches Synonym."],
    ["Die Ministerin für Bauen und Wohnen nahm vor der Abstimmung Stellung zu den Vorwürfen","Stellung nehmen zu: sich äußern."],
    ["Aber dieses Gesetz setzt die Falschen unter Druck.","Setzen: Jemand verursacht den Druck."],
    ["Kleine private Vermieter geraten in Schwierigkeiten","Geraten: der Beginn eines Zustands."],
    ["stellen wir im nächsten Haushalt zusätzlich dreihundert Millionen Euro zur Verfügung.","Zur Verfügung stellen: geben, damit man es nutzen kann."]
  ]
},
{
  id:"g-c2-konnektoren",
  n:7,
  level:"C2",
  kind:"grammar",
  title:"Zwar, allerdings, vielmehr: Konnektoren im gehobenen Stil",
  en:"Advanced connectors and argument structure",
  topic:"Grammar · Connectors",
  intro:[
    "Willkommen! Ich bin Frau Weber. Heute lernen Sie besondere Wörter, die Sätze und Argumente verbinden.",
    "Zwar, aber. Allerdings. Vielmehr. Insofern, als. Gleichwohl. Mithin. Im Alltag hört man manche von ihnen selten. In Reden und Zeitungen hört man sie oft. Mit ihnen kann man genau zeigen, wie zwei Gedanken zusammengehören.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie ein Gespräch und die wichtigen Wörter. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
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
  scene:"Jetzt hören Sie einen Text aus dem Radio. Die Frage ist: Verändert künstliche Intelligenz unsere Sprache? Achten Sie auf die Wörter, die die Argumente verbinden.",
  speakers:{"A":"Essayist"},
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
    {"title":"Argumente verknüpfen auf höchstem Niveau","say":["Auf C2-Niveau geht es nicht nur um die Bedeutung von Konnektoren, sondern um ihre feinen Unterschiede und ihren Stil. Einräumen, einschränken, korrigieren, folgern. Und das in einem gehobenen Register.","Sie hören diese Konnektoren in Essays, Kommentaren, Reden und wissenschaftlichen Vorträgen. Sie strukturieren lange Argumentationen."],"ex":[["Diese Sorge ist zwar verständlich, aber sie greift zu kurz.","This concern is understandable, but it falls short."]]},
    {"title":"Einräumen, einschränken, korrigieren","say":["Zwar aber räumt zuerst etwas ein, und widerspricht dann. Das Angebot ist zwar günstig, aber die Qualität ist schlecht. Das ist die klassische Struktur einer fairen Argumentation.","Allerdings schränkt ein: Der Plan ist gut. Allerdings ist er teuer. Es ist schwächer als aber, und steht oft auf Position eins oder im Mittelfeld.","Vielmehr korrigiert: Nicht das, sondern etwas anderes. Das ist kein Rückschritt, vielmehr eine Chance. Vielmehr steht oft nach einer Verneinung."],"ex":[["Das Angebot ist zwar günstig, aber die Qualität ist schlecht.","The offer may be cheap, but the quality is poor."],["Der Plan ist gut. Allerdings ist er teuer.","The plan is good. It is expensive, though."],["Das ist kein Rückschritt, vielmehr eine Chance.","That's not a step back, rather an opportunity."]]},
    {"title":"Insofern als und zu als dass","say":["Insofern, als bedeutet: in dem Maße, wie. Es erklärt, in welcher Hinsicht etwas gilt. Das ist insofern schwierig, als niemand zuständig ist.","Zu als dass drückt aus: so sehr, dass etwas nicht möglich ist. Der Fehler ist zu gravierend, als dass man ihn ignorieren könnte. Das bedeutet: Der Fehler ist so gravierend, dass man ihn nicht ignorieren kann.","Nach als dass steht meistens der Konjunktiv zwei, weil die Folge nicht real ist: könnte, hätte."],"ex":[["Das ist insofern schwierig, als niemand zuständig ist.","That's difficult insofar as nobody is responsible."],["Der Fehler ist zu gravierend, als dass man ihn ignorieren könnte.","The mistake is too serious to be ignored."]]},
    {"title":"Gehobene Varianten","say":["Viele Konnektoren haben gehobene Varianten. Gleichwohl bedeutet trotzdem: Die Daten sind eindeutig. Gleichwohl bleiben Zweifel.","Indes bedeutet jedoch oder währenddessen. Mithin bedeutet folglich: Alle Bedingungen sind erfüllt, mithin ist der Antrag gültig.","Und geschweige denn kennen Sie: und noch viel weniger. Er spricht kaum Englisch, geschweige denn Chinesisch.","Diese Wörter klingen elegant in Texten und Reden. Im Gespräch können sie aber gestelzt wirken."],"ex":[["Die Daten sind eindeutig. Gleichwohl bleiben Zweifel.","The data are clear. Nevertheless, doubts remain."],["Alle Bedingungen sind erfüllt, mithin ist der Antrag gültig.","All conditions are met; hence the application is valid."]]},
    {"title":"Sofern und die Logik der Argumentation","say":["Sofern nennt eine Bedingung, wie vorausgesetzt dass. Sofern wir lernen zu unterscheiden, verlieren wir nichts.","In einer guten Argumentation folgen die Konnektoren einer Logik: Zuerst wird eine These genannt. Dann zwar, ein Zugeständnis. Dann aber oder allerdings, das Gegenargument. Dann vielmehr, die eigene Position. Und am Ende mithin, die Schlussfolgerung.","Achten Sie beim Hören auf diese Signalwörter. Sie zeigen Ihnen den Weg durch einen langen Text."],"ex":[["Sofern wir lernen zu unterscheiden, verlieren wir nichts.","Provided we learn to distinguish, we lose nothing."]]}
  ],
  outro:[
    "Sehr gut! Zwar aber: einräumen und widersprechen. Allerdings: einschränken. Vielmehr: korrigieren. Insofern, als: in welcher Hinsicht. Zu als dass: so sehr, dass es nicht geht. Und die gehobenen Varianten gleichwohl, indes und mithin.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Worin sieht der Essayist die eigentliche Herausforderung?","o":["In der Technik","In unserer Aufmerksamkeit","In der Schule"],"a":1,"why":"Mithin liegt die eigentliche Herausforderung nicht in der Technik, sondern in unserer Aufmerksamkeit."},
    {"q":"Welcher Konnektor korrigiert eine falsche Annahme?","o":["allerdings","vielmehr","zwar"],"a":1,"why":"nicht X, vielmehr Y."},
    {"q":"Ergänzen Sie: Die Lage ist zu ernst, ___ man schweigen könnte.","o":["sodass","als dass","dass"],"a":1,"why":"zu …, als dass + Konjunktiv II."},
    {"q":"„Er spricht kaum Englisch, geschweige denn Chinesisch.“ bedeutet:","o":["Er spricht besser Chinesisch","Chinesisch spricht er noch viel weniger","Er lernt Chinesisch"],"a":1,"why":"geschweige denn = noch viel weniger."},
    {"q":"„Gleichwohl“ entspricht am ehesten…","o":["deshalb","trotzdem","außerdem"],"a":1,"why":"gleichwohl = gehobenes trotzdem."},
    {"say":"Verbinden Sie mit „zwar, aber“: „Die Idee ist gut. Sie ist kaum umsetzbar.“","de":"Die Idee ist zwar gut, aber kaum umsetzbar.","accept":["Die Idee ist zwar gut, aber sie ist kaum umsetzbar."]}
  ],
  notes:[
    ["Diese Sorge ist zwar verständlich, aber sie greift in einem entscheidenden Punkt zu kurz.","Zwar aber: einräumen, dann widersprechen."],
    ["Neu ist allerdings die Geschwindigkeit","Allerdings: eine Einschränkung."],
    ["Das ist insofern bemerkenswert, als wir Sprache bisher immer von anderen Menschen gelernt haben.","Insofern, als: in welcher Hinsicht."],
    ["vielmehr darum, wie wir mit ihren Texten umgehen.","Vielmehr: eine Korrektur nach der Verneinung."],
    ["Das Problem ist zu grundsätzlich, als dass man es Technikern allein überlassen könnte.","Zu als dass, mit Konjunktiv zwei: könnte."],
    ["Mithin liegt die eigentliche Herausforderung nicht in der Technik","Mithin: die Schlussfolgerung."]
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_CLASSES);
if (typeof module !== "undefined") module.exports = GRAMMAR_CLASSES;
