/* A2 grammar classes (the rest of the A2 inventory; see grammar-classes.js for the format). */
const GRAMMAR_A2 = [
{
  id:"g-a2-modal-praet",
  n:2,
  level:"A2",
  kind:"grammar",
  title:"Ich musste, ich konnte: Modalverben im Präteritum",
  en:"Modal verbs in the past",
  topic:"Grammar · Past tense",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir die Modalverben in der Vergangenheit: ich musste, ich konnte, ich wollte, ich durfte, ich sollte.",
    "Damit können Sie erzählen, was Sie früher machen mussten, was Sie konnten und was Sie wollten. Zum Beispiel über Ihre Kindheit."
  ],
  vocab:[
    ["müssen, ich musste","Präteritum von müssen: Es war nötig.","Ich musste lange arbeiten."],
    ["können, ich konnte","Präteritum von können: Ich hatte die Fähigkeit.","Ich konnte nicht schlafen."],
    ["wollen, ich wollte","Präteritum von wollen: Ich hatte den Wunsch.","Wir wollten ins Kino gehen."],
    ["dürfen, ich durfte","Präteritum von dürfen: Es war erlaubt.","Als Kind durfte ich nicht fernsehen."],
    ["sollen, ich sollte","Präteritum von sollen: Jemand hat es mir gesagt.","Ich sollte um acht da sein."],
    ["mögen, ich mochte","Präteritum von mögen: Ich fand es gut.","Ich mochte die Schule nicht."]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen Hanna und Daniel. Sie sprechen über ihre Kindheit. Achten Sie auf musste, konnte, durfte und wollte.",
  speakers:{"A":"Hanna","B":"Daniel"},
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
    {"title":"Warum das Präteritum?","say":["Für die meisten Verben benutzt man beim Sprechen das Perfekt. Aber bei den Modalverben ist es anders. Hier benutzt man auch im Gespräch das Präteritum, also die einfache Vergangenheit.","Ich musste gestern lange arbeiten. Das klingt ganz normal. Im Perfekt wäre es: Ich habe gestern lange arbeiten müssen. Das ist richtig, aber kompliziert und schwer.","Darum gilt: Sein, haben und die Modalverben nehmen Sie in der Vergangenheit im Präteritum."],"ex":[["Ich musste gestern lange arbeiten.","I had to work late yesterday."],["Wir konnten nicht kommen.","We couldn't come."]]},
    {"title":"Die Bildung: t e und kein Umlaut","say":["Das Präteritum der Modalverben ist einfach. Man nimmt den Stamm, entfernt den Umlaut, und hängt t e an.","Müssen: muss, ohne Umlaut, plus t e: musste. Können: konnte. Dürfen: durfte. Wollen: wollte. Sollen: sollte.","Mögen ist ein bisschen anders: mochte.","Der Umlaut verschwindet also. Das ist sehr wichtig, und Sie sehen gleich, warum."],"ex":[["müssen, ich musste","must, I had to"],["können, ich konnte","can, I could"],["dürfen, ich durfte","may, I was allowed to"],["mögen, ich mochte","like, I liked"]]},
    {"title":"Die Endungen","say":["Die Endungen im Präteritum: ich musste, du musstest, er musste, wir mussten, ihr musstet, sie mussten.","Wie bei war und hatte gilt: Ich und er haben die gleiche Form. Ich konnte, er konnte.","Die Satzklammer bleibt gleich wie im Präsens: Das Modalverb auf Position zwei, der Infinitiv am Ende. Ich musste jeden Samstag mein Zimmer aufräumen."],"ex":[["ich konnte, du konntest, sie konnte","I could, you could, she could"],["wir mussten, ihr musstet, sie mussten","we had to, you had to, they had to"],["Ich musste jeden Samstag mein Zimmer aufräumen.","I had to tidy my room every Saturday."]]},
    {"title":"Die Bedeutungen in der Vergangenheit","say":["Die Bedeutungen bleiben gleich. Musste: Es war nötig. Konnte: Ich hatte die Fähigkeit oder die Möglichkeit. Durfte: Es war erlaubt. Wollte: Ich hatte einen Wunsch oder einen Plan. Sollte: Eine andere Person hat gesagt, ich soll es machen.","Möchten hat kein eigenes Präteritum. Für die Vergangenheit nimmt man wollte: Heute möchte ich Kaffee. Gestern wollte ich Tee."],"ex":[["Als Kind durfte ich nicht lange fernsehen.","As a child I wasn't allowed to watch TV for long."],["Ich wollte Pilot werden.","I wanted to be a pilot."],["Ich sollte etwas Praktisches studieren.","I was supposed to study something practical."]]},
    {"title":"Vorsicht: konnte oder könnte?","say":["Jetzt verstehen Sie, warum der Umlaut so wichtig ist. Es gibt eine andere Form, die sehr ähnlich klingt: könnte, mit ö. Könnte ist der Konjunktiv zwei. Er beschreibt eine Möglichkeit, jetzt oder in der Zukunft, und klingt höflich.","Ich konnte nicht schlafen, ohne Umlaut: Das war gestern Nacht. Ich könnte morgen kommen, mit Umlaut: Das ist eine Möglichkeit für morgen.","Genauso bei müssen: Ich musste gehen, das war in der Vergangenheit. Ich müsste gehen, das bedeutet: Eigentlich sollte ich jetzt gehen.","Hören Sie also genau auf den Vokal. O oder ö, u oder ü. Der Umlaut verändert die ganze Bedeutung."],"ex":[["Ich konnte nicht kommen.","I couldn't come."],["Ich könnte morgen kommen.","I could come tomorrow."],["Ich musste gehen. Ich müsste gehen.","I had to go. I ought to go."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: ich müsste, wenn man ich musste meint. Denken Sie daran: Die Vergangenheit hat keinen Umlaut.","Ein zweiter Fehler: Ich habe gemusst arbeiten. Das ist falsch. Nehmen Sie einfach das Präteritum: Ich musste arbeiten."],"ex":[["Ich musste arbeiten.","I had to work."]]}
  ],
  outro:[
    "Sehr gut! Modalverben in der Vergangenheit: Stamm ohne Umlaut plus t e. Musste, konnte, durfte, wollte, sollte, mochte. Man benutzt sie auch im Gespräch. Und achten Sie auf den Unterschied: konnte ist Vergangenheit, könnte ist eine Möglichkeit.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Wie heißt „ich kann“ in der Vergangenheit?","o":["ich könnte","ich konnte","ich kannte"],"a":1,"why":"In der Vergangenheit gibt es kein ö: ich konnte.","en":{"q":"Past of 'ich kann':","why":"können → konnte, without umlaut."}},
    {"q":"Ergänzen Sie: Gestern ___ ich lange arbeiten.","o":["muss","musste","müsste"],"a":1,"why":"Gestern ist Vergangenheit: ich musste.","en":{"q":"Complete: Gestern ___ ich lange arbeiten.","why":"Past: musste."}},
    {"q":"Was wollte Daniel werden?","o":["Tierarzt","Pilot","Arzt"],"a":1,"why":"Ich wollte Pilot werden.","en":{"q":"What did Daniel want to be?","o":["A vet","A pilot","A doctor"]}},
    {"q":"Warum ist Hanna nicht Tierärztin geworden?","o":["Sie konnte kein Blut sehen.","Ihre Eltern waren dagegen.","Sie mochte keine Tiere."],"a":0,"why":"Ich konnte aber kein Blut sehen!","en":{"q":"Why didn't Hanna become a vet?","o":["She couldn't stand the sight of blood","Her parents said no","She didn't like animals"]}},
    {"q":"„Ich könnte morgen kommen“ spricht über:","o":["die Vergangenheit","eine Möglichkeit jetzt oder später"],"a":1,"why":"Könnte mit ö ist der Konjunktiv zwei. Es zeigt eine Möglichkeit.","en":{"q":"'Ich könnte morgen kommen' is about…","o":["the past","a possibility now or later"],"why":"könnte with umlaut = Konjunktiv II, a possibility."}},
    {"say":"Sagen Sie es für gestern: Ich kann nicht schlafen.","de":"Ich konnte nicht schlafen.","en":{"q":"Say in German: I couldn't sleep."}}
  ],
  notes:[
    ["Was durftest du als Kind nicht machen?","Durftest: dürfen im Präteritum mit du. Kein Umlaut, und die Endung s t."],
    ["Ich musste jeden Samstag mein Zimmer aufräumen.","Musste auf Position zwei, aufräumen am Ende. Die Satzklammer."],
    ["Das mochte ich gar nicht.","Mochte: das Präteritum von mögen."],
    ["Ich wollte Pilot werden. Aber ich konnte nicht gut sehen","Wollte: ein Wunsch. Konnte: eine Fähigkeit, ohne Umlaut, also Vergangenheit."],
    ["Meine Eltern sagten, ich sollte etwas Praktisches studieren.","Sollte: Die Eltern haben es gesagt."]
  ]
},
{
  id:"g-a2-dativ-verben",
  n:3,
  level:"A2",
  kind:"grammar",
  title:"Wem? Dativ, Dativpronomen und Verben mit Dativ",
  en:"The dative: articles, pronouns and dative verbs",
  topic:"Grammar · Cases",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir den Dativ genauer kennen. Der Dativ ist der dritte Fall im Deutschen.",
    "Sie lernen die Dativ-Artikel, die Pronomen mir, dir, ihm und ihr, und wichtige Verben, die immer den Dativ brauchen."
  ],
  vocab:[
    ["mir, dir","Dativ von ich und du.","Kannst du mir helfen?"],
    ["ihm, ihr","Dativ von er und sie.","Ich gebe ihm das Buch."],
    ["uns, euch, ihnen, Ihnen","Dativ von wir, ihr und sie. Ihnen mit großem I ist höflich.","Das gehört uns."],
    ["helfen","Ein Verb mit Dativ: Ich helfe dir.","Ich helfe meinem Bruder."],
    ["gefallen","Ein Verb mit Dativ. Die Sache gefällt der Person.","Die Jacke gefällt mir."],
    ["gehören","Ein Verb mit Dativ: Wem gehört das?","Das Auto gehört meiner Mutter."],
    ["schmecken","Ein Verb mit Dativ: Es schmeckt mir.","Schmeckt es dir?"],
    ["geben, schenken","Verben mit zwei Objekten: eine Person im Dativ, eine Sache im Akkusativ.","Ich schenke meiner Freundin Blumen."]
  ],
  scene:"Jetzt hören Sie ein Gespräch in einem Kaufhaus. Moritz und seine Schwester Lea suchen Geschenke für ihre Eltern. Achten Sie auf mir, dir, ihm, ihr und die Dativ-Artikel.",
  speakers:{"A":"Moritz","B":"Lea"},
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
    {"title":"Wofür braucht man den Dativ?","say":["Im Nominativ steht das Subjekt, im Akkusativ das direkte Objekt. Der Dativ zeigt meistens eine Person, die etwas bekommt, oder für die etwas passiert. Man fragt: Wem?","Ich gebe meinem Bruder ein Buch. Wer gibt? Ich, Nominativ. Was gebe ich? Ein Buch, Akkusativ. Wem gebe ich das Buch? Meinem Bruder, Dativ.","Der Dativ ist also oft die Person am Ziel einer Aktion: Sie bekommt etwas, man hilft ihr, man dankt ihr."],"ex":[["Ich gebe meinem Bruder ein Buch.","I give my brother a book."],["Wem gibst du das Buch?","Who are you giving the book to?"]]},
    {"title":"Die Artikel im Dativ","say":["Im Dativ ändern sich alle Artikel. Maskulin: der wird zu dem. Feminin: die wird zu der. Neutral: das wird zu dem. Plural: die wird zu den, und das Nomen bekommt ein n am Ende.","Ich helfe dem Mann, der Frau, dem Kind, den Kindern.","Mit ein und den Possessivartikeln: einem, einer, einem. Meinem Bruder, meiner Schwester, meinen Eltern.","Hören Sie auf diese Signale: m bei maskulin und neutral, r bei feminin, und n im Plural."],"ex":[["Ich helfe meinem Bruder.","I help my brother."],["Das gehört der Frau dort.","That belongs to the woman over there."],["Er gibt den Kindern Schokolade.","He gives the children chocolate."]]},
    {"title":"Die Pronomen im Dativ","say":["Die Personalpronomen im Dativ hören Sie jeden Tag: mir, dir, ihm, ihr, ihm, uns, euch, ihnen, und höflich Ihnen.","Viele feste Ausdrücke haben einen Dativ: Wie geht es dir? Es geht mir gut. Wie geht es Ihnen?","Achtung: Ihm ist für er und es. Ihr ist für sie, eine Frau. Und ihnen mit kleinem i ist für sie im Plural."],"ex":[["Wie geht es Ihnen?","How are you?"],["Das schmeckt mir.","That tastes good to me."],["Ich gebe es ihm.","I'll give it to him."]]},
    {"title":"Verben mit zwei Objekten","say":["Viele Verben des Gebens haben zwei Objekte: eine Person im Dativ und eine Sache im Akkusativ. Geben, schenken, zeigen, erklären, schicken, bringen.","Ich schenke meiner Mutter einen Schal. Meiner Mutter ist Dativ, einen Schal ist Akkusativ.","Die normale Reihenfolge: zuerst die Person im Dativ, dann die Sache. Aber wenn die Sache ein Pronomen ist, kommt sie zuerst: Ich schenke ihn meiner Mutter. Ich gebe es ihm."],"ex":[["Ich schenke meiner Mutter einen Schal.","I'm giving my mother a scarf."],["Kannst du mir das erklären?","Can you explain that to me?"],["Ich gebe es ihm.","I'll give it to him."]]},
    {"title":"Verben nur mit Dativ","say":["Einige wichtige Verben haben nur ein Objekt, und es steht im Dativ. Das muss man lernen: helfen, danken, gehören, gefallen, schmecken, passen, gratulieren, antworten.","Ich helfe dir. Ich danke Ihnen. Das gehört mir. Das passt mir nicht.","Ein Tipp: Bei vielen dieser Verben gibt es eine Person, die etwas Positives oder Negatives erlebt. Darum der Dativ."],"ex":[["Ich helfe dir.","I'll help you."],["Ich danke dir!","Thank you!"],["Das Auto gehört meinem Vater.","The car belongs to my father."]]},
    {"title":"Gefallen: andersherum","say":["Gefallen ist besonders interessant. Es funktioniert andersherum als in vielen Sprachen. Die Jacke gefällt mir. Wörtlich: Die Jacke macht mir Freude.","Die Sache ist das Subjekt, im Nominativ. Die Person steht im Dativ. Darum ändert sich das Verb mit der Sache: Die Jacke gefällt mir. Die Schuhe gefallen mir.","Genauso funktioniert schmecken: Die Suppe schmeckt mir. Die Kekse schmecken mir.","Vergleichen Sie mit mögen: Ich mag die Jacke. Hier bin ich das Subjekt. Beide Sätze bedeuten fast das Gleiche."],"ex":[["Die Jacke gefällt mir.","I like the jacket."],["Die Schuhe gefallen mir.","I like the shoes."],["Schmeckt dir die Suppe?","Do you like the soup?"]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Ich helfe dich. Helfen braucht den Dativ: Ich helfe dir.","Ein zweiter Fehler: Ich gefalle die Jacke. Das bedeutet: Die Jacke findet mich schön! Richtig ist: Die Jacke gefällt mir."],"ex":[["Ich helfe dir.","I'll help you."],["Die Jacke gefällt mir.","I like the jacket."]]}
  ],
  outro:[
    "Sehr gut! Der Dativ beantwortet die Frage wem. Die Artikel: dem, der, dem, den. Die Pronomen: mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen. Verben wie helfen, danken, gehören und gefallen brauchen den Dativ. Und bei gefallen ist die Sache das Subjekt.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Ich helfe ___ Bruder.","o":["mein","meinen","meinem"],"a":2,"why":"Nach helfen steht der Dativ: meinem Bruder.","en":{"q":"Complete: Ich helfe ___ Bruder.","why":"helfen + dative: meinem."}},
    {"q":"Sie finden die Schuhe schön. Was ist richtig?","o":["Ich gefalle die Schuhe.","Die Schuhe gefallen mir.","Mir gefällt die Schuhe."],"a":1,"why":"Die Schuhe sind das Subjekt. Die Person steht im Dativ: mir.","en":{"q":"'I like the shoes' is…","why":"The thing is the subject: die Schuhe gefallen mir."}},
    {"q":"Was schenkt Moritz seinem Vater?","o":["Einen Schal","Ein Kochbuch","Ein Geschichtsbuch"],"a":1,"why":"Dann schenke ich ihm ein Kochbuch.","en":{"q":"What does Moritz give his dad?","o":["A scarf","A cookbook","A history book"]}},
    {"q":"Ergänzen Sie höflich: Wie geht es ___?","o":["Sie","Ihnen","Ihr"],"a":1,"why":"Der Dativ von Sie ist Ihnen.","en":{"q":"Complete: Wie geht es ___? (polite)","why":"Dative polite: Ihnen."}},
    {"q":"Ergänzen Sie: Das Auto gehört ___ Frau.","o":["die","der","den"],"a":1,"why":"Nach gehören steht der Dativ. Feminin: der Frau.","en":{"q":"Complete: Das Auto gehört ___ Frau.","why":"Dative feminine: der."}},
    {"say":"Fragen Sie mit du: können / mir / helfen","de":"Kannst du mir helfen?","en":{"q":"Say in German: Can you help me? (du)"}}
  ],
  notes:[
    ["Lea, kannst du mir helfen?","Helfen braucht den Dativ: mir."],
    ["Was schenkst du ihm denn?","Ihm ist der Papa, also Dativ für er."],
    ["Ihm gefallen Bücher über Geschichte.","Gefallen: Die Bücher sind das Subjekt, darum gefallen im Plural. Ihm ist die Person im Dativ."],
    ["Ich schenke ihr einen Schal.","Zwei Objekte: ihr, die Mama, im Dativ, und einen Schal im Akkusativ."],
    ["die gehört der Frau dort.","Gehören mit Dativ. Die Frau wird zu der Frau."],
    ["gehört Ihnen die Tasche?","Höflich: Ihnen mit großem I."]
  ]
},
{
  id:"g-a2-praep-dat-akk",
  n:4,
  level:"A2",
  kind:"grammar",
  title:"Mit dem Bus, für dich: Präpositionen mit Dativ und Akkusativ",
  en:"Prepositions with the dative and the accusative",
  topic:"Grammar · Prepositions",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir Präpositionen, die immer den gleichen Fall haben: immer Dativ oder immer Akkusativ.",
    "Das sind sehr häufige kleine Wörter: mit, bei, von, zu, für, ohne und andere. Wenn Sie diese Listen kennen, werden viele Sätze viel leichter."
  ],
  vocab:[
    ["mit dem Bus","Mit plus Dativ: das Verkehrsmittel.","Ich fahre mit dem Bus."],
    ["von meiner Mutter","Von plus Dativ: Wer hat es gegeben?","Das Geschenk ist von meiner Mutter."],
    ["zum Arzt, zur Arbeit","Zu plus Dativ. Zu dem wird zum, zu der wird zur.","Ich gehe zur Arbeit."],
    ["bei der Arbeit","Bei plus Dativ: Wo bin ich?","Ich bin bei der Arbeit."],
    ["für dich","Für plus Akkusativ.","Das ist für dich."],
    ["ohne Zucker","Ohne plus Akkusativ.","Kaffee ohne Zucker, bitte."],
    ["durch den Park","Durch plus Akkusativ: von einer Seite zur anderen.","Wir gehen durch den Park."],
    ["um die Ecke","Um plus Akkusativ: nicht weit, nur kurz um die Ecke.","Der Bäcker ist um die Ecke."]
  ],
  scene:"Jetzt hören Sie ein Gespräch im Büro. Aylin und Felix sprechen über den Weg zur Arbeit. Achten Sie auf die Präpositionen und die Artikel danach.",
  speakers:{"A":"Aylin","B":"Felix"},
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
    {"title":"Was ist eine Präposition?","say":["Präpositionen sind kleine Wörter vor einem Nomen. Sie zeigen einen Ort, eine Zeit, einen Grund oder eine Art und Weise: mit dem Bus, für dich, nach der Arbeit.","Im Deutschen bestimmt die Präposition den Fall des Nomens danach. Das ist wie eine feste Regel, die zur Präposition gehört. Wer die Präposition kennt, kennt auch den Fall."],"ex":[["mit dem Bus","by bus"],["für dich","for you"],["nach der Arbeit","after work"]]},
    {"title":"Immer Dativ: aus, bei, mit, nach, seit, von, zu","say":["Diese sieben Präpositionen haben immer den Dativ. Aus, bei, mit, nach, seit, von, zu. Viele deutsche Schüler lernen sie als kleines Lied. Hören Sie sie noch einmal: aus, bei, mit, nach, seit, von, zu.","Aus: Ich komme aus dem Haus. Bei: Ich bin beim Arzt. Mit: Ich fahre mit dem Bus. Nach: Nach dem Essen gehe ich spazieren. Seit: Ich wohne seit einem Jahr hier. Von: Das Geschenk ist von meiner Mutter. Zu: Ich gehe zum Bahnhof.","Erinnern Sie sich an die Dativ-Artikel: dem, der, dem, den."],"ex":[["mit dem Fahrrad","by bike"],["seit einer Woche","for a week"],["beim Arzt","at the doctor's"]]},
    {"title":"Kurzformen","say":["Einige Präpositionen verbinden sich mit dem Artikel zu einem Wort. Das hören Sie sehr oft.","Zu dem wird zum. Zu der wird zur. Von dem wird vom. Bei dem wird beim.","Ich gehe zum Arzt. Ich fahre zur Arbeit. Ich komme vom Bahnhof. Ich bin beim Friseur."],"ex":[["vom Bahnhof zum Büro","from the station to the office"],["Ich fahre zur Arbeit.","I'm going to work."]]},
    {"title":"Immer Akkusativ: durch, für, gegen, ohne, um","say":["Diese fünf Präpositionen haben immer den Akkusativ: durch, für, gegen, ohne, um. Noch einmal: durch, für, gegen, ohne, um.","Durch: Wir laufen durch den Park. Für: Das ist für meinen Vater. Gegen: Ich habe nichts gegen den Plan. Ohne: Kaffee ohne Zucker. Um: Der Bäcker ist um die Ecke. Und um für die Uhrzeit: um acht Uhr.","Wie beim Akkusativ ändert sich nur das Maskulinum: den, einen, meinen."],"ex":[["Das ist für meinen Vater.","That's for my father."],["Ich trinke Kaffee ohne Milch.","I drink coffee without milk."],["Wir laufen durch den Wald.","We walk through the forest."]]},
    {"title":"Pronomen nach Präpositionen","say":["Auch Pronomen folgen dieser Regel. Nach mit, bei, von und zu steht der Dativ: mit mir, bei dir, von ihm, zu ihr.","Nach für, ohne und gegen steht der Akkusativ: für mich, ohne dich, gegen ihn.","Hören Sie den Unterschied: Kommst du mit mir? Das ist für dich."],"ex":[["Kommst du mit mir?","Are you coming with me?"],["Das ist für dich.","That's for you."],["Ohne ihn gehe ich nicht.","I'm not going without him."]]},
    {"title":"Wie lernt man das am besten?","say":["Lernen Sie die zwei Listen wie ein Lied, und wiederholen Sie sie oft. Dativ: aus, bei, mit, nach, seit, von, zu. Akkusativ: durch, für, gegen, ohne, um.","Ein zweiter Tipp: Lernen Sie ganze Ausdrücke, nicht einzelne Wörter. Mit dem Bus. Zum Arzt. Für dich. Ohne Zucker. So bekommen Sie ein Gefühl für die richtige Form.","Und es gibt noch eine dritte Gruppe: die Wechselpräpositionen wie in, auf und an. Sie haben manchmal Dativ und manchmal Akkusativ. Das lernen Sie im nächsten Kurs."],"ex":[["mit dem Bus, zum Arzt, für dich, ohne Zucker","by bus, to the doctor, for you, without sugar"]]}
  ],
  outro:[
    "Sehr gut! Immer Dativ: aus, bei, mit, nach, seit, von, zu. Immer Akkusativ: durch, für, gegen, ohne, um. Und die Kurzformen: zum, zur, vom, beim.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Ich fahre mit ___ Bus.","o":["den","dem","der"],"a":1,"why":"Nach mit steht der Dativ: mit dem Bus.","en":{"q":"Complete: Ich fahre mit ___ Bus.","why":"mit + dative: dem Bus."}},
    {"q":"Ergänzen Sie: Das Geschenk ist für ___ Vater.","o":["meinem","meinen","mein"],"a":1,"why":"Nach für steht der Akkusativ: für meinen Vater.","en":{"q":"Complete: Das Geschenk ist für ___ Vater.","why":"für + accusative: meinen."}},
    {"q":"Wie kommt Felix im Winter zur Arbeit?","o":["Mit dem Fahrrad","Mit der U-Bahn","Mit dem Auto"],"a":1,"why":"Im Winter fahre ich mit der U-Bahn.","en":{"q":"How does Felix get to work in winter?","o":["By bike","By underground","By car"]}},
    {"q":"Nach welcher Präposition steht der Akkusativ?","o":["mit","ohne","seit"],"a":1,"why":"Nach ohne steht der Akkusativ.","en":{"q":"Which preposition takes the accusative?","why":"ohne = accusative."}},
    {"q":"Wie sagt man „zu der Arbeit“ kürzer?","o":["zum Arbeit","zur Arbeit","zu Arbeit"],"a":1,"why":"Zu der wird zu: zur.","en":{"q":"'zu der Arbeit' is shortened to…","why":"zu der → zur."}},
    {"say":"Bilden Sie einen Satz: ich / fahren / mit / der Bus / zur Arbeit","de":"Ich fahre mit dem Bus zur Arbeit.","en":{"q":"Say in German: I go to work by bus."}}
  ],
  notes:[
    ["Wie kommst du eigentlich zur Arbeit?","Zur ist zu der. Zu hat immer den Dativ."],
    ["Ich fahre durch den Park","Durch hat immer den Akkusativ: den Park."],
    ["im Winter fahre ich mit der U-Bahn. Ohne Handschuhe ist es zu kalt!","Mit der U-Bahn, Dativ. Ohne Handschuhe, Akkusativ, hier ohne Artikel."],
    ["Ich habe ein altes Fahrrad für dich. Es ist von meinem Bruder.","Für dich, Akkusativ. Von meinem Bruder, Dativ."],
    ["Ich bringe es morgen nach der Arbeit zu dir.","Nach der Arbeit und zu dir: beide Dativ."]
  ]
},
{
  id:"g-a2-reflexiv",
  n:6,
  level:"A2",
  kind:"grammar",
  title:"Ich freue mich: reflexive Verben",
  en:"Reflexive verbs",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir die reflexiven Verben. Das sind Verben mit sich: sich freuen, sich treffen, sich anziehen.",
    "Diese Verben sind im Alltag sehr häufig. Und manche haben eine feste Präposition. Hören Sie zu."
  ],
  vocab:[
    ["sich freuen (auf oder über)","Auf: für die Zukunft. Über: für jetzt.","Ich freue mich auf den Urlaub."],
    ["sich treffen","Zwei oder mehr Personen kommen zusammen.","Wir treffen uns um acht."],
    ["sich anziehen","Kleidung auf den Körper bringen.","Ich ziehe mich schnell an."],
    ["sich beeilen","Schnell machen.","Beeil dich!"],
    ["sich interessieren für","Etwas interessant finden.","Interessierst du dich für Kunst?"],
    ["sich ärgern über","Böse sein wegen etwas.","Er ärgert sich über den Stau."],
    ["sich fühlen","Wie geht es mir?","Ich fühle mich nicht gut."],
    ["sich die Hände waschen","Mit Wasser und Seife. Hier mit mir im Dativ.","Ich wasche mir die Hände."]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen Sarah und Tom. Sie wollen zu einem Konzert, aber Tom braucht sehr lange. Achten Sie auf mich, dich, sich und uns.",
  speakers:{"A":"Sarah","B":"Tom"},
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
    {"title":"Was ist ein reflexives Verb?","say":["Reflexiv bedeutet: Die Aktion geht zurück zum Subjekt. Ich wasche mich. Ich wasche nicht eine andere Person, sondern mich selbst.","Manche Verben können reflexiv sein oder nicht: Ich wasche das Auto. Ich wasche mich.","Andere Verben sind immer reflexiv. Das sich gehört fest zum Verb, auch wenn es keine logische Bedeutung hat: sich freuen, sich beeilen, sich erholen. Man kann nicht sagen: Ich freue. Man muss sagen: Ich freue mich."],"ex":[["Ich wasche das Auto.","I wash the car."],["Ich wasche mich.","I wash (myself)."],["Ich freue mich.","I'm happy."]]},
    {"title":"Die Reflexivpronomen","say":["Das Reflexivpronomen ändert sich mit der Person. Ich, mich. Du, dich. Er, sie, es, sich. Wir, uns. Ihr, euch. Sie und sie, sich.","Sie sehen: Nur bei der dritten Person und bei Sie gibt es das Wort sich. Die anderen Formen kennen Sie schon aus dem Akkusativ: mich, dich, uns, euch.","Im Wörterbuch steht immer sich: sich freuen. Sie müssen dann die richtige Form wählen."],"ex":[["ich freue mich, du freust dich, er freut sich","I'm happy, you're happy, he's happy"],["wir treffen uns, ihr trefft euch","we meet, you meet"]]},
    {"title":"Die Position im Satz","say":["Das Reflexivpronomen steht normalerweise direkt nach dem konjugierten Verb: Ich freue mich. Wir treffen uns um acht.","Wenn das Subjekt nach dem Verb steht, zum Beispiel in einer Frage, kommt das Pronomen nach dem Subjekt: Freust du dich? Heute treffen wir uns.","Bei trennbaren Verben geht das Präfix wie immer ans Ende: Ich ziehe mich an."],"ex":[["Freust du dich?","Are you happy?"],["Heute treffen wir uns.","We're meeting today."],["Ich ziehe mich an.","I'm getting dressed."]]},
    {"title":"Reflexive Verben mit Präposition","say":["Viele reflexive Verben haben eine feste Präposition. Lernen Sie sie immer zusammen.","Sich freuen auf: für etwas in der Zukunft. Ich freue mich auf das Wochenende. Sich freuen über: für etwas, das jetzt da ist oder schon passiert ist. Ich freue mich über das Geschenk.","Weitere wichtige Verben: sich interessieren für, sich ärgern über, sich kümmern um, sich erinnern an.","Nach diesen Präpositionen steht meistens der Akkusativ."],"ex":[["Ich freue mich auf das Wochenende.","I'm looking forward to the weekend."],["Ich freue mich über das Geschenk.","I'm happy about the present."],["Sie interessiert sich für Musik.","She's interested in music."]]},
    {"title":"Mich oder mir?","say":["Jetzt ein Detail für Fortgeschrittene. Wenn der Satz noch ein anderes Objekt hat, zum Beispiel die Hände oder die Zähne, dann steht das Reflexivpronomen im Dativ.","Ich wasche mich. Aber: Ich wasche mir die Hände. Ich putze mir die Zähne. Zieh dir eine Jacke an!","Der Unterschied gibt es nur bei ich und du: mich und mir, dich und dir. Bei allen anderen Personen ist die Form gleich: Er wäscht sich. Er wäscht sich die Hände.","Übrigens: Im Deutschen sagt man nicht meine Hände, sondern mir die Hände. Das Pronomen zeigt schon, wem die Hände gehören."],"ex":[["Ich wasche mich.","I wash (myself)."],["Ich wasche mir die Hände.","I wash my hands."],["Zieh dir eine Jacke an!","Put on a jacket!"]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Das Reflexivpronomen wird vergessen. Ich freue auf den Urlaub. Richtig ist: Ich freue mich auf den Urlaub.","Ein zweiter Fehler: auf und über verwechseln. Für die Zukunft: auf. Für jetzt oder die Vergangenheit: über."],"ex":[["Ich freue mich auf den Urlaub.","I'm looking forward to the holiday."]]}
  ],
  outro:[
    "Sehr gut! Reflexive Verben haben ein Pronomen: mich, dich, sich, uns, euch, sich. Viele haben eine feste Präposition: freuen auf für die Zukunft, freuen über für jetzt. Und mit einem anderen Objekt sagt man mir und dir.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Wir treffen ___ um acht.","o":["sich","uns","euch"],"a":1,"why":"Zu wir gehört uns.","en":{"q":"Complete: Wir treffen ___ um acht.","why":"wir → uns."}},
    {"q":"Das Wochenende kommt bald und Sie sind froh. Was sagen Sie?","o":["Ich freue mich über das Wochenende.","Ich freue mich auf das Wochenende.","Ich freue mich für das Wochenende."],"a":1,"why":"Etwas kommt in der Zukunft: sich freuen auf.","en":{"q":"'I'm looking forward to the weekend':","why":"Future: sich freuen auf."}},
    {"q":"Ergänzen Sie: Ich putze ___ die Zähne.","o":["mich","mir","sich"],"a":1,"why":"Es gibt schon ein Objekt: die Zähne. Darum steht mir im Dativ.","en":{"q":"Complete: Ich putze ___ die Zähne.","why":"Another object (die Zähne) → dative: mir."}},
    {"q":"Warum wird Sarah ungeduldig?","o":["Tom braucht zu lange zum Anziehen.","Tom ist krank.","Das Konzert fällt aus."],"a":0,"why":"Du ziehst dich seit zwanzig Minuten an!","en":{"q":"Why is Sarah getting impatient?","o":["Tom takes too long to get ready","Tom is ill","The concert is cancelled"]}},
    {"q":"Wie fühlt sich Sarah heute?","o":["Noch krank","Viel besser","Müde"],"a":1,"why":"Ich fühle mich schon viel besser.","en":{"q":"How does Sarah feel today?","o":["Still ill","Much better","Tired"]}},
    {"say":"Bilden Sie einen Satz: ich / sich freuen / auf / der Urlaub","de":"Ich freue mich auf den Urlaub.","en":{"q":"Say in German: I'm looking forward to the holiday."}}
  ],
  notes:[
    ["Tom, beeil dich!","Ein Imperativ mit du: beeil dich."],
    ["Wir treffen uns um acht mit den anderen.","Wir, also uns."],
    ["Ich ziehe mich gerade an.","Ein trennbares reflexives Verb: ziehe mich an."],
    ["Ich freue mich so auf das Konzert.","Das Konzert ist in der Zukunft, also freuen auf."],
    ["Ich muss mir nur noch die Zähne putzen.","Mir im Dativ, weil es noch ein Objekt gibt: die Zähne."]
  ]
},
{
  id:"g-a2-verb-praep",
  n:7,
  level:"A2",
  kind:"grammar",
  title:"Worauf wartest du? Verben mit Präposition",
  en:"Verbs with prepositions, wo- and da-",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir Verben mit einer festen Präposition: warten auf, denken an, sprechen über.",
    "Und Sie lernen die kleinen Wörter, die dazu gehören: worauf, woran, darauf und daran."
  ],
  vocab:[
    ["warten auf plus Akkusativ","Man wartet auf etwas oder jemanden, mit Akkusativ.","Ich warte auf den Bus."],
    ["denken an plus Akkusativ","Man denkt an etwas oder jemanden, mit Akkusativ.","Ich denke oft an dich."],
    ["sprechen über plus Akkusativ","Man spricht über ein Thema, mit Akkusativ.","Wir sprechen über den Film."],
    ["Angst haben vor plus Dativ","Man hat Angst vor etwas, mit Dativ.","Ich habe Angst vor Hunden."],
    ["sich kümmern um","Man macht etwas für eine Person oder eine Sache.","Wer kümmert sich um die Katze?"],
    ["träumen von","Man träumt von etwas, mit Dativ.","Ich träume von einem Haus am Meer."],
    ["worauf? darauf","Die Frage und die Antwort für eine Sache.","Worauf wartest du? Ich warte darauf."],
    ["auf wen?","Die Frage für eine Person.","Auf wen wartest du?"]
  ],
  scene:"Jetzt hören Sie Ida und Malte in einem Café. Malte wartet auf eine wichtige Antwort. Achten Sie auf die Verben mit Präposition und auf worauf, darauf, woran und daran.",
  speakers:{"A":"Ida","B":"Malte"},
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
    {"title":"Verb und Präposition gehören zusammen","say":["Viele Verben haben eine feste Präposition. Sie gehört zum Verb wie ein Teil des Wortes. Warten auf. Denken an. Sprechen über. Angst haben vor. Sich kümmern um. Träumen von.","Die Präposition ist oft nicht logisch, und sie ist oft anders als in Ihrer Sprache. Darum gibt es nur einen guten Weg: Lernen Sie Verb und Präposition immer als Paar.","Wichtig: Die Präposition hat hier fast keine eigene Bedeutung. Auf in warten auf bedeutet nicht oben auf etwas. Es ist einfach Teil des Verbs."],"ex":[["Ich warte auf meine Freundin.","I'm waiting for my girlfriend."],["Sie denkt an ihre Familie.","She's thinking of her family."],["Wir sprechen über das Wetter.","We're talking about the weather."]]},
    {"title":"Der Fall nach der Präposition","say":["Die Präposition bestimmt auch den Fall. Bei Präpositionen wie mit, von und zu ist es immer der Dativ: träumen von dem Urlaub. Bei für und um immer der Akkusativ: sich kümmern um den Hund.","Bei auf, an und über ist es meistens der Akkusativ: warten auf den Bus, denken an dich, sprechen über das Problem.","Es gibt Ausnahmen, zum Beispiel Angst haben vor mit Dativ: Ich habe Angst vor dem Hund. Darum lernen Sie den Fall am besten gleich mit."],"ex":[["Ich warte auf den Bus.","I'm waiting for the bus."],["Ich habe Angst vor dem Hund.","I'm afraid of the dog."],["Ich träume von einem Haus am Meer.","I dream of a house by the sea."]]},
    {"title":"Fragen nach Dingen: wo plus Präposition","say":["Wie fragt man nach der Sache? Man nimmt wo und die Präposition: worauf, woran, worüber, wovon, womit, worum.","Wenn die Präposition mit einem Vokal beginnt, kommt ein r dazwischen, damit man es besser sprechen kann: wo, r, auf: worauf. Wo, r, an: woran. Aber: wovon, womit, ohne r.","Worauf wartest du? Auf den Bus. Worüber sprecht ihr? Über den Film."],"ex":[["Worauf wartest du? Auf den Bus.","What are you waiting for? The bus."],["Worüber sprecht ihr?","What are you talking about?"],["Wovon träumst du?","What do you dream of?"]]},
    {"title":"Fragen nach Personen: Präposition plus wen oder wem","say":["Bei Personen fragt man anders. Man nimmt die Präposition und wen für den Akkusativ, oder wem für den Dativ.","Auf wen wartest du? Auf Anna. An wen denkst du? An meine Mutter. Von wem träumst du?","Die Regel ist also: Sache, wo plus Präposition. Person, Präposition plus wen oder wem."],"ex":[["Auf wen wartest du? Auf Anna.","Who are you waiting for? Anna."],["An wen denkst du?","Who are you thinking of?"]]},
    {"title":"Antworten: da plus Präposition","say":["Wenn man nicht noch einmal das Nomen sagen will, benutzt man da plus Präposition: darauf, daran, darüber, davon, damit, darum.","Wartest du auf den Bus? Ja, ich warte darauf. Denkst du an den Termin? Ja, ich denke daran.","Auch hier kommt ein r vor einem Vokal: darauf, daran. Aber: davon, damit.","Bei Personen nimmt man wieder die Präposition und ein Pronomen: Denkst du an deinen Bruder? Ja, ich denke an ihn."],"ex":[["Ich freue mich darauf.","I'm looking forward to it."],["Darum kümmere ich mich.","I'll take care of that."],["Ich denke an ihn.","I'm thinking of him."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler ist eine falsche Präposition, oft aus der eigenen Sprache: Ich warte für den Bus. Richtig ist: Ich warte auf den Bus.","Ein zweiter Fehler: Auf was wartest du? Das hört man in der gesprochenen Sprache manchmal, aber die richtige Form ist: Worauf wartest du?"],"ex":[["Ich warte auf den Bus.","I'm waiting for the bus."],["Worauf wartest du?","What are you waiting for?"]]}
  ],
  outro:[
    "Sehr gut! Viele Verben haben eine feste Präposition. Lernen Sie sie immer als Paar. Fragen nach Sachen: worauf, woran, worüber. Nach Personen: auf wen, an wen. Und in Antworten: darauf, daran, darüber.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Ich warte ___ den Bus.","o":["für","auf","an"],"a":1,"why":"Das Verb heißt warten auf.","en":{"q":"Complete: Ich warte ___ den Bus.","why":"warten auf."}},
    {"q":"Sie fragen nach einer Sache: ___ denkst du?","o":["An wen","Woran","Wo"],"a":1,"why":"Bei Sachen fragt man mit wo und der Präposition: woran?","en":{"q":"Question about a thing: ___ denkst du?","why":"Things: wo(r) + preposition."}},
    {"q":"Worauf wartet Malte?","o":["Auf einen Bus","Auf eine Antwort von einer Firma","Auf seinen Nachbarn"],"a":1,"why":"Ich warte auf eine Antwort von der Firma.","en":{"q":"What is Malte waiting for?","o":["A bus","An answer from a company","His neighbour"]}},
    {"q":"Wer kümmert sich um den Hund?","o":["Ida","Der Nachbar von Malte","Die Mutter von Malte"],"a":1,"why":"Darum kümmert sich mein Nachbar.","en":{"q":"Who will take care of the dog?","o":["Ida","His neighbour","His mother"]}},
    {"q":"Bald ist Urlaub. Sie sind froh. Welcher Satz ist richtig?","o":["Ich freue mich auf es.","Ich freue mich darauf.","Ich freue mich worauf."],"a":1,"why":"Bei Sachen sagt man da und die Präposition: darauf.","en":{"q":"'I'm looking forward to it' is…","why":"Things: da(r) + preposition."}},
    {"say":"Fragen Sie mit du nach einer Sache: warten auf","de":"Worauf wartest du?","en":{"q":"Say in German: What are you waiting for? (du)"}}
  ],
  notes:[
    ["Worauf wartest du?","Warten auf. Eine Frage nach einer Sache: worauf."],
    ["Ich warte auf eine Antwort von der Firma.","Warten auf plus Akkusativ: eine Antwort."],
    ["Ah, und du denkst die ganze Zeit daran.","Daran steht für an die Antwort. So muss man das Nomen nicht wiederholen."],
    ["Ich träume schon lange von dieser Stelle.","Träumen von, mit Dativ: von dieser Stelle."],
    ["Davor hatte ich ein bisschen Angst.","Angst haben vor. Davor steht für vor dem Gehalt."],
    ["Darum kümmert sich mein Nachbar.","Sich kümmern um. Darum steht für um den Hund."]
  ]
},
{
  id:"g-a2-komparativ",
  n:8,
  level:"A2",
  kind:"grammar",
  title:"Größer, schneller, am besten: Komparativ und Superlativ",
  en:"Comparative and superlative",
  topic:"Grammar · Adjectives",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir, wie man vergleicht: groß, größer, am größten. Schnell, schneller, am schnellsten.",
    "Sie lernen den Komparativ, den Superlativ und die Wörter als und wie."
  ],
  vocab:[
    ["schnell, schneller, am schnellsten","Regelmäßig: e r und s t e n.","Der Zug ist schneller als das Auto."],
    ["groß, größer, am größten","Kurzes Adjektiv mit Umlaut.","Berlin ist größer als München."],
    ["gut, besser, am besten","Unregelmäßig: besser, am besten.","Ihr Deutsch ist besser als meins."],
    ["viel, mehr, am meisten","Unregelmäßig: mehr, am meisten.","Ich arbeite mehr als du."],
    ["gern, lieber, am liebsten","Unregelmäßig: lieber, am liebsten.","Ich trinke lieber Tee."],
    ["so … wie","Für Gleichheit.","Er ist so alt wie ich."],
    ["… als","Für einen Unterschied, nach dem Komparativ.","Sie ist älter als ich."]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen Jan und Miriam. Sie haben zwei Wohnungen angesehen und müssen sich entscheiden. Achten Sie auf die Vergleiche.",
  speakers:{"A":"Jan","B":"Miriam"},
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
    {"title":"Drei Stufen","say":["Adjektive haben drei Stufen. Die Grundform: Das Auto ist schnell. Den Komparativ, für einen Vergleich: Der Zug ist schneller. Und den Superlativ, für die Nummer eins: Das Flugzeug ist am schnellsten.","Mit diesen drei Stufen können Sie Dinge, Orte und Personen vergleichen. Das braucht man jeden Tag: beim Einkaufen, bei der Wohnungssuche, bei der Reiseplanung."],"ex":[["schnell, schneller, am schnellsten","fast, faster, fastest"]]},
    {"title":"Der Komparativ mit er","say":["Den Komparativ bildet man ganz einfach: Adjektiv plus e r. Schnell, schneller. Billig, billiger. Klein, kleiner.","Wichtig: Im Deutschen sagt man immer e r, auch bei langen Adjektiven. Interessant, interessanter. Teuer, teurer. Man sagt nie mehr interessant.","Viele kurze Adjektive mit a, o oder u bekommen einen Umlaut: alt, älter. Groß, größer. Jung, jünger. Warm, wärmer. Kalt, kälter."],"ex":[["billig, billiger","cheap, cheaper"],["interessant, interessanter","interesting, more interesting"],["alt, älter","old, older"],["groß, größer","big, bigger"]]},
    {"title":"Als und wie","say":["Wenn zwei Dinge verschieden sind, benutzt man den Komparativ mit als: Der Zug ist schneller als das Auto. Sie ist älter als ich.","Wenn zwei Dinge gleich sind, benutzt man die Grundform mit so und wie: Er ist so groß wie ich. Oder genauso: Die Wohnung ist genauso hell wie die andere.","Mit nicht so wie sagt man, dass etwas weniger ist: Mein Auto ist nicht so schnell wie deins.","Merken Sie sich: Komparativ plus als. So plus Grundform plus wie."],"ex":[["Sie ist älter als ich.","She's older than me."],["Er ist so groß wie ich.","He's as tall as me."],["Die Wohnung ist genauso hell wie die andere.","The flat is just as bright as the other one."]]},
    {"title":"Der Superlativ","say":["Der Superlativ hat zwei Formen. Nach einem Verb, zum Beispiel nach sein: am plus Adjektiv plus s t e n. Der ICE ist am schnellsten. Die Küche ist am schönsten.","Vor einem Nomen: der, die oder das plus Adjektiv plus s t e plus Endung. Der schnellste Zug. Die beste Idee. Das größte Zimmer.","Endet das Adjektiv auf d, t, s oder z, kommt ein e dazu, damit man es sprechen kann: alt, am ältesten. Heiß, am heißesten."],"ex":[["Der ICE ist am schnellsten.","The ICE is the fastest."],["Das ist die beste Idee.","That's the best idea."],["Wer kocht am meisten?","Who cooks the most?"]]},
    {"title":"Unregelmäßige Formen","say":["Einige sehr wichtige Adjektive sind unregelmäßig. Sie müssen sie auswendig lernen.","Gut, besser, am besten. Viel, mehr, am meisten. Gern, lieber, am liebsten. Hoch, höher, am höchsten. Nah, näher, am nächsten.","Diese Formen hören Sie ständig: Mein Deutsch wird besser. Ich möchte mehr Zeit. Am liebsten esse ich Pasta."],"ex":[["Mein Deutsch wird besser.","My German is getting better."],["Ich möchte mehr Zeit.","I'd like more time."],["Am liebsten esse ich Pasta.","I like pasta best."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: mehr schön oder mehr teuer. Im Deutschen immer: schöner, teurer.","Ein zweiter Fehler: Er ist größer wie ich. Bei einem Unterschied sagt man als: größer als ich.","Und ein dritter: Sie ist die am schönsten. Entweder: Sie ist am schönsten. Oder: Sie ist die schönste Frau."],"ex":[["Das ist schöner.","That's nicer."],["Er ist größer als ich.","He's taller than me."]]}
  ],
  outro:[
    "Sehr gut! Komparativ: Adjektiv plus e r, oft mit Umlaut, und als. Gleichheit: so oder genauso wie. Superlativ: am plus s t e n, oder der, die, das plus s t e. Und die unregelmäßigen Formen: besser, mehr, lieber, höher.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Der Zug ist schneller ___ das Auto.","o":["wie","als","so"],"a":1,"why":"Nach dem Komparativ steht als.","en":{"q":"Complete: Der Zug ist schneller ___ das Auto.","why":"Comparative + als."}},
    {"q":"Wie heißt der Komparativ von „gut“?","o":["guter","besser","güter"],"a":1,"why":"Gut ist unregelmäßig: gut, besser, am besten.","en":{"q":"Comparative of 'gut':","why":"gut, besser, am besten."}},
    {"q":"Wie heißt der Komparativ von „alt“?","o":["alter","älter","mehr alt"],"a":1,"why":"Kurze Adjektive bekommen oft einen Umlaut: älter.","en":{"q":"Comparative of 'alt':","why":"Short adjective with umlaut: älter."}},
    {"q":"Welche Wohnung nehmen sie?","o":["Die Wohnung in der Lindenstraße","Die Wohnung am Park"],"a":1,"why":"Die Wohnung am Park ist die beste Wahl.","en":{"q":"Which flat do they choose?","o":["Lindenstraße","The flat by the park"]}},
    {"q":"Warum ist die Wohnung am Park praktisch für Miriam?","o":["Sie ist näher an ihrer Arbeit.","Sie hat die beste Küche.","Sie ist größer."],"a":0,"why":"Sie ist näher an deiner Arbeit.","en":{"q":"Why is the park flat practical for Miriam?","o":["It's closer to her work","It has the best kitchen","It's bigger"]}},
    {"say":"Sie ist dreißig, ich bin zwanzig. Vergleichen Sie: sie / sein / alt / ich","de":"Sie ist älter als ich.","en":{"q":"Say in German: She's older than me."}}
  ],
  notes:[
    ["Die Wohnung in der Lindenstraße ist größer.","Komparativ von groß, mit Umlaut: größer."],
    ["sie ist auch viel teurer als die Wohnung am Park.","Teuer, teurer. Und als, weil die Wohnungen verschieden sind."],
    ["aber genauso hell wie die andere.","Gleichheit: genauso wie, mit der Grundform hell."],
    ["Aber die Küche in der Lindenstraße ist am schönsten.","Der Superlativ nach sein: am schönsten."],
    ["die Wohnung am Park ist die beste Wahl.","Der Superlativ vor einem Nomen: die beste Wahl. Gut ist unregelmäßig."]
  ]
},
{
  id:"g-a2-konj2-hoeflich",
  n:9,
  level:"A2",
  kind:"grammar",
  title:"Ich hätte gern, könnten Sie …: höflich bitten",
  en:"Polite requests and wishes with Konjunktiv II",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir, wie man höflich bittet und Wünsche sagt: ich hätte gern, ich würde gern, könnten Sie.",
    "Diese Formen heißen Konjunktiv zwei. Sie hören sie in jedem Geschäft, in jedem Restaurant und in jedem Hotel."
  ],
  vocab:[
    ["Ich hätte gern …","Höflich für einen Wunsch mit Nomen.","Ich hätte gern ein Kilo Äpfel."],
    ["Ich würde gern …","Höflich für einen Wunsch mit Verb.","Ich würde gern bezahlen."],
    ["Könnten Sie …?","Eine höfliche Bitte.","Könnten Sie mir helfen?"],
    ["Würden Sie …?","Auch eine höfliche Bitte.","Würden Sie bitte das Fenster schließen?"],
    ["Ich wäre gern …","Ein Wunsch für einen Ort oder Zustand.","Ich wäre gern am Meer."],
    ["Du solltest …","Ein Rat.","Du solltest mehr schlafen."],
    ["Wir könnten …","Ein Vorschlag.","Wir könnten ins Kino gehen."]
  ],
  scene:"Jetzt hören Sie Laura in einem Hotel in Wien. Zuerst spricht sie mit der Rezeption, dann telefoniert sie mit ihrem Freund Jonas. Achten Sie auf hätte, würde, könnte und wäre.",
  speakers:{"A":"Rezeption","B":"Laura","C":"Jonas"},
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
    {"title":"Warum Konjunktiv?","say":["Der Konjunktiv zwei ist eine besondere Form des Verbs. Er macht eine Aussage weniger direkt. Darum klingt er höflich und freundlich.","Vergleichen Sie: Ich will einen Kaffee. Das klingt sehr direkt, fast unhöflich. Ich hätte gern einen Kaffee. Das klingt freundlich und höflich.","Später lernen Sie, dass man mit dem Konjunktiv auch Träume und unreale Situationen beschreibt. Heute geht es um Höflichkeit."],"ex":[["Ich will einen Kaffee.","I want a coffee. (direct)"],["Ich hätte gern einen Kaffee.","I'd like a coffee. (polite)"]]},
    {"title":"Die wichtigsten Formen","say":["Sie brauchen nur ein paar Formen. Hätte, von haben. Wäre, von sein. Würde, von werden. Und die Modalverben könnte und sollte.","Die Endungen sind wie im Präteritum: ich hätte, du hättest, er hätte, wir hätten. Ich würde, du würdest, er würde.","Wichtig ist der Umlaut. Ich hatte ist Vergangenheit. Ich hätte ist Konjunktiv. Ich konnte ist Vergangenheit. Ich könnte ist Konjunktiv."],"ex":[["ich hatte, ich hätte","I had, I would have"],["ich konnte, ich könnte","I could (past), I could (possibly)"]]},
    {"title":"Bitten: könnten und würden","say":["Für eine höfliche Bitte sagt man: Könnten Sie, oder: Würden Sie. Der Infinitiv steht am Ende. Könnten Sie mir helfen? Würden Sie bitte das Fenster schließen?","Mit Freunden: Könntest du, würdest du. Würdest du mir das Salz geben?","Noch höflicher wird es mit bitte und vielleicht: Könnten Sie mir vielleicht ein ruhiges Zimmer geben?"],"ex":[["Könnten Sie das bitte wiederholen?","Could you repeat that, please?"],["Würdest du mir das Salz geben?","Would you pass me the salt?"],["Könnten Sie langsamer sprechen?","Could you speak more slowly?"]]},
    {"title":"Wünsche: hätte gern, würde gern, wäre gern","say":["Für einen Wunsch gibt es drei Formen. Ich hätte gern, plus ein Nomen: Ich hätte gern ein Zimmer. Ich hätte gern einen Kaffee. So bestellt man höflich.","Ich würde gern, plus ein Verb am Ende: Ich würde gern eine Tour machen. Ich würde gern bezahlen.","Ich wäre gern, für einen Ort oder einen Zustand: Ich wäre gern am Meer. Ich wäre gern länger hier."],"ex":[["Ich hätte gern einen Kaffee.","I'd like a coffee."],["Ich würde gern eine Tour machen.","I'd like to do a tour."],["Ich wäre gern jetzt am Strand.","I'd like to be at the beach now."]]},
    {"title":"Ratschläge und Vorschläge","say":["Für einen Rat sagt man sollte: Du solltest mehr schlafen. Sie sollten das Museum besuchen. Das ist freundlicher als du musst.","Für einen Vorschlag sagt man könnte: Wir könnten ins Kino gehen. Du könntest Sachertorte probieren.","Auch hier steht der Infinitiv am Ende, wie bei allen Modalverben."],"ex":[["Du solltest zum Arzt gehen.","You should go to the doctor."],["Wir könnten morgen schwimmen gehen.","We could go swimming tomorrow."],["Sie sollten das Museum besuchen.","You should visit the museum."]]},
    {"title":"Höflichkeit in Deutschland","say":["Ein Tipp für den Alltag: Im Geschäft oder im Restaurant sind Sätze mit Konjunktiv ganz normal. Ich hätte gern ist vielleicht der häufigste Satz beim Bäcker.","Auch Ich möchte ist höflich. Möchte ist übrigens eigentlich ein Konjunktiv von mögen. Darum klingt es so freundlich."],"ex":[["Ich hätte gern zwei Brötchen.","I'd like two bread rolls."],["Ich möchte bezahlen.","I'd like to pay."]]}
  ],
  outro:[
    "Sehr gut! Der Konjunktiv zwei macht Sätze höflich. Bitten: könnten Sie, würden Sie. Wünsche: hätte gern, würde gern, wäre gern. Ratschläge: solltest. Vorschläge: könnten.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Wie bestellen Sie sehr höflich?","o":["Ich will einen Kaffee.","Ich hätte gern einen Kaffee.","Gib mir einen Kaffee."],"a":1,"why":"Ich hätte gern ist sehr höflich.","en":{"q":"The most polite way to order:","why":"ich hätte gern = polite."}},
    {"q":"Ergänzen Sie: ___ Sie mir helfen?","o":["Könnten","Konnten","Können du"],"a":0,"why":"Eine höfliche Bitte beginnt mit: Könnten Sie?","en":{"q":"Complete: ___ Sie mir helfen?","why":"Polite request: Könnten Sie."}},
    {"q":"Sie geben einen Rat: Du ___ zum Arzt gehen.","o":["solltest","würdest","hättest"],"a":0,"why":"Für einen Rat benutzt man sollte: du solltest.","en":{"q":"Advice: Du ___ zum Arzt gehen.","why":"Advice: solltest."}},
    {"q":"Was empfiehlt die Freundin von Laura?","o":["Ein Museum","Ein Kaffeehaus und Sachertorte","Eine Fahrt mit dem Schiff"],"a":1,"why":"Du solltest ins Kaffeehaus gehen … Sachertorte probieren.","en":{"q":"What does Laura's friend recommend?","o":["A museum","A coffee house and Sachertorte","A boat trip"]}},
    {"q":"Wie lange bleibt Laura?","o":["Eine Nacht","Zwei Nächte","Eine Woche"],"a":1,"why":"Ein Zimmer für zwei Nächte.","en":{"q":"How long is Laura staying?","o":["One night","Two nights","A week"]}},
    {"say":"Fragen Sie sehr höflich mit Sie: können / mir / helfen","de":"Könnten Sie mir helfen?","accept":["Könnten Sie mir bitte helfen?"],"en":{"q":"Say politely: Could you help me? (Sie)"}}
  ],
  notes:[
    ["Ich hätte gern ein Zimmer für zwei Nächte.","Ein höflicher Wunsch mit Nomen: hätte gern."],
    ["könnten Sie mir vielleicht ein ruhiges Zimmer geben?","Eine Bitte mit könnten Sie, noch höflicher mit vielleicht."],
    ["Würden Sie bitte dieses Formular ausfüllen?","Auch die Rezeption ist höflich: würden Sie bitte."],
    ["Ich würde auch gern morgen eine Stadtführung machen.","Ein Wunsch mit Verb: würde gern, und machen am Ende."],
    ["Du solltest unbedingt ins Kaffeehaus gehen.","Ein Rat mit solltest."]
  ]
},
{
  id:"g-a2-indirekte-fragen",
  n:11,
  level:"A2",
  kind:"grammar",
  title:"Wissen Sie, wo …? Indirekte Fragen",
  en:"Indirect questions",
  topic:"Grammar · Sentence structure",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir indirekte Fragen. Zum Beispiel: Wissen Sie, wo der Bahnhof ist?",
    "Indirekte Fragen sind höflicher als direkte Fragen. Darum sind sie sehr nützlich, besonders mit fremden Menschen."
  ],
  vocab:[
    ["Wissen Sie, wo …?","Eine höfliche Frage nach einem Ort.","Wissen Sie, wo der Bahnhof ist?"],
    ["Können Sie mir sagen, wann …?","Eine höfliche Frage nach einer Zeit.","Können Sie mir sagen, wann der Zug fährt?"],
    ["Ich weiß nicht, ob …","Ich bin nicht sicher: ja oder nein?","Ich weiß nicht, ob er kommt."],
    ["Ich frage mich, warum …","Ich denke über eine Frage nach.","Ich frage mich, warum sie nicht anruft."],
    ["ob","Für Ja-Nein-Fragen im Nebensatz.","Weißt du, ob das Museum heute offen ist?"]
  ],
  scene:"Jetzt hören Sie Herrn Okafor, einen Touristen in München. Er fragt verschiedene Leute nach dem Weg zum Museum. Achten Sie auf die indirekten Fragen.",
  speakers:{"A":"Herr Okafor","B":"Passantin","C":"Verkäufer"},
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
    {"title":"Direkte und indirekte Fragen","say":["Eine direkte Frage ist kurz und direkt: Wo ist der Bahnhof? Das ist nicht falsch, aber es kann ein bisschen hart klingen.","Eine indirekte Frage steht in einem anderen Satz. Man beginnt mit einer höflichen Einleitung: Wissen Sie, … Können Sie mir sagen, … Und dann kommt die Frage als Nebensatz: Wissen Sie, wo der Bahnhof ist?","Indirekte Fragen benutzt man auch, wenn man über eine Frage spricht: Ich weiß nicht, wo er wohnt. Ich frage mich, warum sie nicht anruft."],"ex":[["Wo ist der Bahnhof?","Where is the station?"],["Wissen Sie, wo der Bahnhof ist?","Do you know where the station is?"]]},
    {"title":"Mit Fragewort: das Verb geht ans Ende","say":["Die indirekte Frage ist ein Nebensatz. Darum steht das Verb am Ende. Das Fragewort bleibt am Anfang des Nebensatzes.","Wann fährt der Zug? Wird zu: Wissen Sie, wann der Zug fährt? Was kostet das? Wird zu: Können Sie mir sagen, was das kostet?","Hören Sie den Unterschied: Wann fährt der Zug? Das Verb kommt früh. Wann der Zug fährt. Das Verb kommt am Ende."],"ex":[["Wissen Sie, wann der Zug fährt?","Do you know when the train leaves?"],["Können Sie mir sagen, was das kostet?","Can you tell me what that costs?"]]},
    {"title":"Ja-Nein-Fragen: ob","say":["Was macht man mit einer Ja-Nein-Frage, ohne Fragewort? Dann braucht man ob. Ob bedeutet: ja oder nein, wir wissen es nicht.","Ist das Museum offen? Wird zu: Wissen Sie, ob das Museum offen ist? Kommt er? Wird zu: Ich weiß nicht, ob er kommt.","Verwechseln Sie ob nicht mit wenn. Wenn ist eine Bedingung. Ob ist eine offene Frage."],"ex":[["Ich weiß nicht, ob er kommt.","I don't know whether he's coming."],["Wissen Sie, ob es Rabatt gibt?","Do you know if there's a discount?"]]},
    {"title":"Trennbare Verben und Modalverben","say":["Im Nebensatz kommt das trennbare Verb wieder zusammen: Wann kommt der Bus an? Wird zu: Wissen Sie, wann der Bus ankommt?","Mit einem Modalverb steht das Modalverb ganz am Ende: Wo kann ich parken? Wird zu: Wissen Sie, wo ich parken kann?"],"ex":[["Wissen Sie, wann der Bus ankommt?","Do you know when the bus arrives?"],["Wissen Sie, wo ich parken kann?","Do you know where I can park?"]]},
    {"title":"Nützliche Einleitungen","say":["Hier sind Einleitungen, die Sie oft hören. Höflich fragen: Wissen Sie, … Können Sie mir sagen, … Wissen Sie zufällig, …","Über Unsicherheit sprechen: Ich weiß nicht, … Ich bin nicht sicher, … Ich frage mich, …","Zufällig macht die Frage noch freundlicher. Es bedeutet: Vielleicht wissen Sie es, vielleicht nicht, das ist okay."],"ex":[["Wissen Sie zufällig, was der Eintritt kostet?","Do you happen to know what the entrance fee is?"],["Ich frage mich, warum er nicht anruft.","I wonder why he doesn't call."]]},
    {"title":"Typische Fehler","say":["Der häufigste Fehler: Wissen Sie, wo ist der Bahnhof? Das Verb muss ans Ende: wo der Bahnhof ist.","Ein zweiter Fehler: Ich weiß nicht, wenn er kommt. Für eine offene Frage sagt man ob: Ich weiß nicht, ob er kommt."],"ex":[["Wissen Sie, wo der Bahnhof ist?","Do you know where the station is?"],["Ich weiß nicht, ob er kommt.","I don't know whether he's coming."]]}
  ],
  outro:[
    "Sehr gut! Indirekte Fragen sind Nebensätze. Das Fragewort bleibt, das Verb geht ans Ende. Bei Ja-Nein-Fragen sagt man ob. Und mit Wissen Sie oder Können Sie mir sagen klingen Fragen höflich.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Welcher Satz ist richtig?","o":["Wissen Sie, wo ist die Post?","Wissen Sie, wo die Post ist?","Wissen Sie, die Post wo ist?"],"a":1,"why":"In der indirekten Frage steht das Verb am Ende.","en":{"q":"Which is correct?","why":"Verb to the end."}},
    {"q":"Wie fragt man indirekt: „Kommt er heute?“","o":["Weißt du, wenn er heute kommt?","Weißt du, ob er heute kommt?","Weißt du, kommt er heute?"],"a":1,"why":"Aus einer Ja-Nein-Frage macht man einen Satz mit ob.","en":{"q":"Indirect form of 'Kommt er heute?':","why":"Yes/no question → ob."}},
    {"q":"Wann ist das Museum offen?","o":["Nur am Wochenende","Jeden Tag von neun bis siebzehn Uhr","Nicht am Montag"],"a":1,"why":"Jeden Tag, von neun bis siebzehn Uhr.","en":{"q":"When is the museum open?","o":["Only on weekends","Every day, nine to five","Not on Mondays"]}},
    {"q":"Wie viel kostet der Eintritt?","o":["Ungefähr zehn Euro","Ungefähr fünfzehn Euro","Er ist kostenlos."],"a":1,"why":"Ich glaube, fünfzehn Euro.","en":{"q":"How much is the entrance fee?","o":["About ten euros","About fifteen euros","It's free"]}},
    {"q":"Ergänzen Sie: Wissen Sie, wann der Bus ___?","o":["ankommt","kommt an","an kommt"],"a":0,"why":"Am Ende steht das trennbare Verb wieder zusammen: ankommt.","en":{"q":"Complete: Wissen Sie, wann der Bus ___?","why":"Separable verb joins at the end: ankommt."}},
    {"say":"Fragen Sie indirekt: Wo ist der Bahnhof? Beginnen Sie mit: Wissen Sie …","de":"Wissen Sie, wo der Bahnhof ist?","en":{"q":"Make it indirect: Wo ist der Bahnhof? Start with 'Wissen Sie'."}}
  ],
  notes:[
    ["wissen Sie, wo das Deutsche Museum ist?","Das Fragewort wo bleibt, das Verb ist steht am Ende."],
    ["Können Sie mir auch sagen, wie lange das zu Fuß dauert?","Eine andere Einleitung, und dauert am Ende."],
    ["Ich weiß aber nicht, ob das Museum heute geöffnet ist.","Eine Ja-Nein-Frage, also ob."],
    ["Wissen Sie, wo ich das herausfinden kann?","Mit Modalverb: kann steht ganz am Ende."],
    ["Und wissen Sie zufällig, was der Eintritt kostet?","Zufällig macht die Frage noch freundlicher."]
  ]
},
{
  id:"g-a2-deshalb",
  n:12,
  level:"A2",
  kind:"grammar",
  title:"Deshalb und trotzdem",
  en:"Consequence and contrast: deshalb, trotzdem",
  topic:"Grammar · Connectors",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir zwei sehr nützliche Wörter: deshalb und trotzdem.",
    "Mit deshalb zeigen Sie eine Folge. Mit trotzdem zeigen Sie eine Überraschung. Und beide haben eine besondere Wortstellung."
  ],
  vocab:[
    ["deshalb, deswegen","Aus diesem Grund. Das Verb kommt direkt danach.","Ich war krank. Deshalb war ich nicht da."],
    ["darum","Auch aus diesem Grund, oft im Gespräch.","Ich habe keine Zeit, darum komme ich nicht."],
    ["trotzdem","Obwohl man das Gegenteil erwartet.","Es war kalt. Trotzdem sind wir geschwommen."],
    ["also","Eine logische Folge.","Ich bin müde, also gehe ich ins Bett."],
    ["dann","Danach, in einer Reihenfolge.","Zuerst esse ich, dann lerne ich."]
  ],
  scene:"Jetzt hören Sie ein Gespräch zwischen Sven und Clara. Sven erzählt von einer chaotischen Woche. Achten Sie auf deshalb und trotzdem.",
  speakers:{"A":"Clara","B":"Sven"},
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
    {"title":"Was sind Konnektoren?","say":["Sie kennen schon zwei Gruppen von Verbindungswörtern. Und, aber, denn: Danach kommt ein normaler Satz. Weil, dass, wenn: Danach geht das Verb ans Ende.","Heute lernen Sie eine dritte Gruppe: Adverbien wie deshalb und trotzdem. Sie verbinden auch zwei Sätze, aber sie haben ihre eigene Wortstellung."],"ex":[["Ich bin müde, aber ich arbeite.","I'm tired, but I'm working."],["Ich bin müde. Trotzdem arbeite ich.","I'm tired. I'm working anyway."]]},
    {"title":"Deshalb: die Folge","say":["Deshalb bedeutet: aus diesem Grund. Der erste Satz nennt den Grund, der zweite die Folge. Ich bin krank. Deshalb bleibe ich zu Hause.","Deswegen und darum bedeuten genau das Gleiche. Darum hört man besonders oft im Gespräch.","Vergleichen Sie mit weil. Ich bleibe zu Hause, weil ich krank bin. Ich bin krank, deshalb bleibe ich zu Hause. Die Bedeutung ist gleich, aber die Reihenfolge ist umgekehrt: Bei weil kommt zuerst die Folge, bei deshalb zuerst der Grund."],"ex":[["Ich bin krank. Deshalb bleibe ich zu Hause.","I'm ill. That's why I'm staying at home."],["Es ist spät, darum gehe ich jetzt.","It's late, so I'm going now."]]},
    {"title":"Trotzdem: die Überraschung","say":["Trotzdem zeigt: Etwas passiert, obwohl man das Gegenteil erwartet. Es hat geregnet. Trotzdem haben wir Fußball gespielt. Normalerweise spielt man bei Regen nicht. Aber wir haben trotzdem gespielt.","Trotzdem ist also das Gegenteil von deshalb. Deshalb: die erwartete Folge. Trotzdem: eine unerwartete Folge.","Ich war müde. Deshalb bin ich ins Bett gegangen. Das ist logisch. Ich war müde. Trotzdem habe ich gelernt. Das ist eine Überraschung."],"ex":[["Ich war müde. Trotzdem habe ich gelernt.","I was tired. I studied anyway."],["Das Essen war teuer. Wir sind trotzdem gegangen.","The food was expensive. We went anyway."]]},
    {"title":"Die Wortstellung: das Verb direkt danach","say":["Deshalb und trotzdem sind Adverbien. Sie stehen nicht auf Position null wie und oder aber, sondern auf Position eins. Darum kommt direkt danach das Verb, auf Position zwei. Und das Subjekt kommt nach dem Verb.","Deshalb fahre ich nach Köln. Trotzdem nehme ich den Zug.","Sie können deshalb und trotzdem auch in die Mitte stellen, nach dem Verb: Ich fahre deshalb nach Köln. Wir sind trotzdem gegangen. Das ist auch richtig und sehr häufig."],"ex":[["Deshalb fahre ich nach Köln.","That's why I'm going to Cologne."],["Trotzdem nehme ich den Zug.","I'll take the train anyway."],["Wir sind trotzdem gegangen.","We went anyway."]]},
    {"title":"Weitere Wörter dieser Gruppe","say":["Es gibt noch mehr Adverbien mit dieser Wortstellung. Also: Ich bin müde, also gehe ich ins Bett. Dann: Zuerst esse ich, dann lerne ich. Danach, sonst, außerdem.","Sonst bedeutet: wenn nicht. Beeil dich, sonst verpassen wir den Zug.","Alle funktionieren gleich: Adverb auf Position eins, dann das Verb."],"ex":[["Zuerst esse ich, dann lerne ich.","First I eat, then I study."],["Beeil dich, sonst verpassen wir den Zug.","Hurry up, or we'll miss the train."]]},
    {"title":"Typische Fehler","say":["Der häufigste Fehler: Deshalb ich bleibe zu Hause. Das Verb muss direkt nach deshalb kommen: Deshalb bleibe ich zu Hause.","Ein zweiter Fehler: deshalb und trotzdem verwechseln. Fragen Sie sich: Ist die Folge logisch, oder überraschend?"],"ex":[["Deshalb bleibe ich zu Hause.","That's why I'm staying at home."]]}
  ],
  outro:[
    "Sehr gut! Deshalb, deswegen und darum zeigen eine logische Folge. Trotzdem zeigt eine Überraschung. Beide stehen auf Position eins, und dann kommt direkt das Verb.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Welcher Satz ist richtig?","o":["Deshalb ich bleibe zu Hause.","Deshalb bleibe ich zu Hause.","Deshalb bleibe zu Hause ich."],"a":1,"why":"Direkt nach deshalb kommt das Verb.","en":{"q":"Which is correct?","why":"Verb right after deshalb."}},
    {"q":"Ergänzen Sie: Es war kalt. ___ sind wir geschwommen.","o":["Deshalb","Trotzdem","Weil"],"a":1,"why":"Das ist eine Überraschung. Darum sagt man trotzdem.","en":{"q":"'Es war kalt. ___ sind wir geschwommen.'","why":"Unexpected: trotzdem."}},
    {"q":"Warum war Sven zu spät im Büro?","o":["Er hat zu lange geschlafen.","Sein Auto war kaputt und der Bus war zu spät.","Er war krank."],"a":1,"why":"Mein Auto war kaputt … der Bus … deswegen war ich zu spät.","en":{"q":"Why was Sven late to the office?","o":["He overslept","His car was broken and the bus was late","He was ill"]}},
    {"q":"Warum fährt Sven nach Köln?","o":["Er arbeitet dort.","Seine Schwester hat Geburtstag.","Er geht zum Fußball."],"a":1,"why":"Meine Schwester hat Geburtstag. Deshalb fahre ich nach Köln.","en":{"q":"Why is Sven going to Cologne?","o":["For work","For his sister's birthday","For football"]}},
    {"q":"Welches Wort hat die gleiche Bedeutung wie deshalb?","o":["obwohl","darum","weil"],"a":1,"why":"Deshalb und darum zeigen eine Folge.","en":{"q":"Deshalb means…","o":["although","that's why","because"],"why":"Consequence: that's why."}},
    {"say":"Verbinden Sie die Sätze mit trotzdem: Es regnet. Wir spielen Fußball.","de":"Es regnet. Trotzdem spielen wir Fußball.","en":{"q":"Say in German: It's raining. We're playing football anyway. Use trotzdem."}}
  ],
  notes:[
    ["Am Montag war mein Auto kaputt, deshalb musste ich mit dem Bus fahren.","Der Grund: das Auto war kaputt. Die Folge mit deshalb: musste direkt danach."],
    ["Deswegen war ich zu spät im Büro.","Deswegen bedeutet das Gleiche wie deshalb."],
    ["Ja, es hat geregnet. Trotzdem haben wir gespielt.","Eine Überraschung: Bei Regen spielt man normalerweise nicht."],
    ["Deshalb fahre ich nach Köln.","Der Grund ist der Geburtstag der Schwester."],
    ["Trotzdem nehme ich lieber den Zug!","Das Auto ist repariert, aber er nimmt trotzdem den Zug. Unerwartet!"]
  ]
},
{
  id:"g-a2-passiv-praesens",
  n:13,
  level:"A2",
  kind:"grammar",
  title:"Hier wird gebaut: das Passiv im Präsens",
  en:"The present passive",
  topic:"Grammar · Verbs",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir das Passiv im Präsens. Zum Beispiel: Das Brot wird gebacken.",
    "Das Passiv hört man oft, wenn man einen Prozess beschreibt: in Rezepten, in Fabriken, in Regeln und auf Schildern."
  ],
  vocab:[
    ["wird gemacht","Eine Sache: wird plus Partizip.","Die Pizza wird frisch gemacht."],
    ["werden gebacken","Mehrere Sachen: werden plus Partizip.","Die Brötchen werden um vier Uhr gebacken."],
    ["wird verkauft","Das Brot wird im Laden verkauft.","Das Brot wird im Laden verkauft."],
    ["wird gesprochen","Hier spricht man diese Sprache.","Hier wird Deutsch gesprochen."],
    ["von","Damit sagt man, wer die Aktion macht.","Der Kuchen wird von meiner Oma gebacken."]
  ],
  scene:"Jetzt hören Sie Frau Huber, eine Bäckerin. Sie zeigt einer Schulklasse ihre Bäckerei und erklärt, wie das Brot gemacht wird. Achten Sie auf wird und werden mit dem Partizip.",
  speakers:{"A":"Frau Huber","B":"Schüler"},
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
    {"title":"Aktiv und Passiv","say":["Ein normaler Satz ist aktiv. Die Person, die etwas macht, ist das Subjekt: Der Bäcker backt das Brot.","Im Passiv ist es anders. Die Aktion und die Sache sind wichtig. Die Person ist nicht wichtig, oder man kennt sie nicht. Das Brot wird gebacken.","Wer backt das Brot? Im Passiv ist das egal. Wichtig ist nur: Es passiert."],"ex":[["Der Bäcker backt das Brot.","The baker bakes the bread."],["Das Brot wird gebacken.","The bread is baked."]]},
    {"title":"Die Bildung: werden plus Partizip","say":["Das Passiv bildet man mit werden und dem Partizip zwei. Das Partizip kennen Sie schon aus dem Perfekt: gebacken, gemacht, gesprochen.","Werden steht auf Position zwei, das Partizip am Ende. Wieder eine Satzklammer.","Bei einer Sache sagt man wird: Das Brot wird gebacken. Bei mehreren Sachen sagt man werden: Die Brötchen werden gebacken."],"ex":[["Der Teig wird gemacht.","The dough is made."],["Die Brötchen werden gebacken.","The rolls are baked."],["Hier wird Deutsch gesprochen.","German is spoken here."]]},
    {"title":"Vom Aktiv zum Passiv","say":["Wie macht man aus einem aktiven Satz einen passiven Satz? Das Objekt aus dem Aktiv wird das Subjekt im Passiv.","Aktiv: Der Bäcker backt das Brot. Das Brot ist das Objekt. Passiv: Das Brot wird gebacken. Jetzt ist das Brot das Subjekt.","Sehr oft steht im Aktiv das Wort man: Man spricht hier Deutsch. Im Passiv fällt man einfach weg: Hier wird Deutsch gesprochen."],"ex":[["Man spricht hier Deutsch.","People speak German here."],["Hier wird Deutsch gesprochen.","German is spoken here."]]},
    {"title":"Wer macht es? von plus Dativ","say":["Manchmal will man doch sagen, wer die Aktion macht. Dann benutzt man von plus Dativ.","Die Brezeln werden von meinem Mann gemacht. Die Brötchen werden von einer Maschine geformt.","Aber meistens lässt man die Person weg. Das ist ja gerade der Sinn des Passivs."],"ex":[["Die Brezeln werden von meinem Mann gemacht.","The pretzels are made by my husband."],["Der Kuchen wird von meiner Oma gebacken.","The cake is baked by my grandma."]]},
    {"title":"Werden hat drei Aufgaben","say":["Das Verb werden kennen Sie jetzt in drei Bedeutungen. Hören Sie immer auf das Wort am Ende.","Werden allein, mit einem Nomen oder Adjektiv: Er wird Bäcker. Es wird kalt. Das bedeutet: Etwas ändert sich.","Werden mit einem Infinitiv: Ich werde Brot backen. Das ist die Zukunft.","Werden mit einem Partizip: Das Brot wird gebacken. Das ist das Passiv."],"ex":[["Er wird Bäcker.","He's becoming a baker."],["Ich werde Brot backen.","I will bake bread."],["Das Brot wird gebacken.","The bread is being baked."]]},
    {"title":"Wo hört man das Passiv?","say":["Das Passiv hört man vor allem bei Prozessen und Abläufen. Zum Beispiel in Rezepten: Die Zwiebeln werden geschnitten. In Fabriken: Die Autos werden hier gebaut. Auf Schildern: Hier wird gebaut.","Im normalen Gespräch über sich selbst benutzt man eher das Aktiv. Aber wenn man erklärt, wie etwas funktioniert, ist das Passiv sehr natürlich."],"ex":[["Die Zwiebeln werden geschnitten.","The onions are chopped."],["Hier wird gebaut.","Construction work here."]]}
  ],
  outro:[
    "Sehr gut! Das Passiv: werden plus Partizip am Ende. Wird für eine Sache, werden für mehrere. Die Person ist meistens nicht wichtig. Wenn doch: von plus Dativ.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Ergänzen Sie: Das Brot ___ gebacken.","o":["wird","werden","ist"],"a":0,"why":"Ein Brot ist Singular: wird.","en":{"q":"Complete: Das Brot ___ gebacken.","why":"One thing: wird."}},
    {"q":"Ergänzen Sie: Die Brötchen ___ um fünf gebacken.","o":["wird","werden","sind"],"a":1,"why":"Mehrere Brötchen sind Plural: werden.","en":{"q":"Complete: Die Brötchen ___ um fünf gebacken.","why":"Several: werden."}},
    {"q":"Wer macht die Brezeln?","o":["Eine Maschine","Der Mann von Frau Huber","Frau Huber"],"a":1,"why":"Die Brezeln werden von meinem Mann gemacht.","en":{"q":"Who makes the pretzels?","o":["A machine","Frau Huber's husband","Frau Huber"]}},
    {"q":"Was passiert mit dem Brot von gestern?","o":["Man wirft es weg.","Man verkauft es billiger oder spendet es.","Die Bäcker essen es."],"a":1,"why":"Billiger verkauft oder an die Tafel gespendet.","en":{"q":"What happens to yesterday's bread?","o":["It's thrown away","It's sold cheaper or donated","It's eaten by the bakers"]}},
    {"q":"„Er wird Bäcker“ bedeutet:","o":["Jemand backt ihn.","Er lernt den Beruf Bäcker.","Er kauft beim Bäcker ein."],"a":1,"why":"Hier gibt es kein Partizip. Werden mit einem Beruf heißt: Er hat später diesen Beruf.","en":{"q":"'Er wird Bäcker' means…","o":["He's being baked","He's becoming a baker","He will bake"],"why":"werden alone = to become."}},
    {"say":"Sagen Sie es im Passiv und beginnen Sie mit Hier: Man spricht hier Deutsch.","de":"Hier wird Deutsch gesprochen.","en":{"q":"Make it passive: Man spricht hier Deutsch."}}
  ],
  notes:[
    ["Hier wird jeden Tag frisches Brot gebacken.","Wird gebacken: Passiv. Wer backt? Das ist nicht wichtig."],
    ["Zuerst werden Mehl, Wasser, Salz und Hefe gemischt.","Mehrere Sachen, also werden."],
    ["Die meisten werden von einer Maschine geformt","Von plus Dativ: Wer macht es? Eine Maschine."],
    ["aber die Brezeln werden von meinem Mann gemacht.","Von meinem Mann: Hier ist die Person wichtig, darum sagt sie es."],
    ["Und wo wird das Brot verkauft?","Eine Frage im Passiv: wird auf Position zwei, verkauft am Ende."]
  ]
},
{
  id:"g-a2-indefinit",
  n:14,
  level:"A2",
  kind:"grammar",
  title:"Man, jemand, niemand, etwas, nichts",
  en:"Indefinite pronouns",
  topic:"Grammar · Pronouns",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir kleine Wörter für unbekannte oder allgemeine Personen und Dinge: man, jemand, niemand, etwas, nichts, alle und alles.",
    "Diese Wörter braucht man jeden Tag, besonders für Fragen und für allgemeine Aussagen."
  ],
  vocab:[
    ["man","Die Menschen allgemein.","In Deutschland trinkt man viel Kaffee."],
    ["jemand","Eine Person, aber wir wissen nicht wer.","Hat jemand meinen Schlüssel gesehen?"],
    ["niemand","Keine Person.","Niemand war zu Hause."],
    ["etwas","Eine Sache, aber wir sagen nicht welche.","Möchtest du etwas trinken?"],
    ["nichts","Keine Sache.","Ich habe nichts gehört."],
    ["alle, alles","Alle Personen, alle Dinge.","Alle sind da. Alles ist gut."],
    ["einer, keiner","Ersetzen ein Nomen, damit man es nicht wiederholt.","Hast du einen Stift? Ja, ich habe einen."]
  ],
  scene:"Jetzt hören Sie ein Gespräch in einem Büro. Paula sucht ihren Schlüssel, und ihr Kollege Ole hilft ihr. Achten Sie auf jemand, niemand, etwas, nichts und man.",
  speakers:{"A":"Paula","B":"Ole"},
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
    {"title":"Was sind Indefinitpronomen?","say":["Indefinit bedeutet: nicht genau bestimmt. Wenn wir nicht wissen, wer etwas gemacht hat, oder wenn es egal ist, benutzen wir diese Pronomen.","Hat jemand meinen Schlüssel gesehen? Wer? Ich weiß es nicht. Irgendeine Person.","Man unterscheidet Wörter für Personen und Wörter für Dinge."],"ex":[["Hat jemand meinen Schlüssel gesehen?","Has anyone seen my key?"]]},
    {"title":"Man: die Menschen allgemein","say":["Man bedeutet: die Menschen allgemein, alle, oder irgendeine Person. In Deutschland trinkt man viel Kaffee. Wie sagt man das auf Deutsch?","Man hat immer die Verbform von er, sie, es: man trinkt, man kann, man muss.","Man hört man sehr oft in Regeln: Hier darf man nicht rauchen. Und bei Erklärungen: Wie macht man das?","Achtung: Man mit einem n ist ein Pronomen. Der Mann mit zwei n ist eine Person. Beim Hören klingen sie fast gleich, aber man hat nie einen Artikel."],"ex":[["Hier darf man nicht rauchen.","You can't smoke here."],["Wie sagt man das auf Deutsch?","How do you say that in German?"],["In Bayern isst man viel Brezeln.","In Bavaria people eat a lot of pretzels."]]},
    {"title":"Jemand und niemand","say":["Jemand bedeutet: eine Person, aber wir wissen nicht wer. Ist jemand da?","Niemand ist das Negativ: keine Person. Niemand ist da.","Auch hier gilt die Verbform von er: Jemand kommt. Niemand weiß es."],"ex":[["Ist jemand da?","Is anyone there?"],["Niemand ist da.","No one is there."],["Niemand weiß etwas.","Nobody knows anything."]]},
    {"title":"Etwas, nichts, alles, alle","say":["Für Dinge sagt man etwas: eine Sache, aber wir sagen nicht welche. Ich habe etwas gefunden. Möchtest du etwas trinken?","Nichts ist das Negativ: keine Sache. Ich habe nichts gehört.","Alles bedeutet: alle Dinge. Alles ist gut. Und alle bedeutet: alle Personen. Alle sind da.","Wichtig: Im Deutschen gibt es nur ein Negativ im Satz. Ich habe nichts gesehen. Nicht: Ich habe nicht nichts gesehen. Zwei Negative würden sich aufheben."],"ex":[["Ich habe etwas gefunden.","I found something."],["Alles ist gut.","Everything is fine."],["Ich habe nichts gehört.","I didn't hear anything."]]},
    {"title":"Einer, keiner, meiner","say":["Manchmal will man ein Nomen nicht wiederholen. Dann benutzt man einer oder keiner, mit der passenden Endung.","Hast du einen Stift? Ja, ich habe einen. Nein, ich habe keinen. Brauchst du eine Tasche? Ich habe eine. Hast du ein Auto? Nein, ich habe keins.","Genauso mit Possessivartikeln: Ist das dein Schlüssel? Ja, das ist meiner.","Die Endung zeigt das Genus und den Fall. Sie ist wie beim Artikel der, die, das: einer für der, eine für die, eins für das."],"ex":[["Brauchst du eine Tasche? Ich habe eine.","Do you need a bag? I have one."],["Hast du ein Auto? Nein, ich habe keins.","Do you have a car? No, I don't have one."],["Ist das deiner? Ja, das ist meiner.","Is that yours? Yes, it's mine."]]},
    {"title":"Typische Fehler","say":["Ein häufiger Fehler: Man können. Man ist wie er: man kann.","Ein zweiter Fehler: zwei Negative. Ich habe nicht nichts gemacht. Richtig ist: Ich habe nichts gemacht."],"ex":[["Man kann hier gut essen.","You can eat well here."],["Ich habe nichts gemacht.","I didn't do anything."]]}
  ],
  outro:[
    "Sehr gut! Man für Menschen allgemein, mit der er-Form. Jemand und niemand für Personen. Etwas und nichts für Dinge. Alle und alles. Und einer, keiner, meiner, damit man ein Nomen nicht wiederholt.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Das Haus ist leer. Was sagen Sie?","o":["Jemand ist nicht da.","Niemand ist da.","Nichts ist da."],"a":1,"why":"Keine Person ist da. Man sagt: niemand.","en":{"q":"'No one is there':","why":"No one = niemand."}},
    {"q":"Es war ganz still. Was sagen Sie?","o":["Ich habe nichts gehört.","Ich habe nicht nichts gehört.","Ich habe etwas nicht gehört."],"a":0,"why":"Man benutzt nur ein negatives Wort: nichts.","en":{"q":"'I didn't hear anything':","why":"Only one negative: nichts."}},
    {"q":"Wo war der Schlüssel von Paula?","o":["In ihrer Tasche","Unter dem Drucker","Beim Hausmeister"],"a":1,"why":"Da liegt etwas unter dem Drucker.","en":{"q":"Where was Paula's key?","o":["In her bag","Under the printer","With the caretaker"]}},
    {"q":"Ergänzen Sie: Hast du einen Schirm? Nein, ich habe ___.","o":["keine","keinen","nichts"],"a":1,"why":"Schirm ist maskulin, hier im Akkusativ: keinen.","en":{"q":"Hast du einen Schirm? — Nein, ich habe ___.","why":"Schirm is masculine: keinen."}},
    {"q":"Wer ist man in „Wie sagt man das?“","o":["Ein bestimmter Mann","Alle Menschen, die Leute","Der Lehrer"],"a":1,"why":"Man heißt: die Leute, alle Menschen.","en":{"q":"'Wie sagt man das?' means…","o":["How does the man say it?","How do you say that?","What does he say?"],"why":"man = people in general."}},
    {"say":"Fragen Sie im Perfekt: jemand / sehen / meinen Schlüssel","de":"Hat jemand meinen Schlüssel gesehen?","en":{"q":"Say in German: Has anyone seen my key?"}}
  ],
  notes:[
    ["Hat jemand meinen Schlüssel gesehen?","Jemand: irgendeine Person im Büro."],
    ["Nein, ich habe nichts gesehen.","Nichts: keine Sache. Nur ein Negativ im Satz."],
    ["aber niemand weiß etwas.","Niemand: keine Person. Und etwas: irgendeine Information."],
    ["ohne Schlüssel kann man das Büro nicht abschließen.","Man: jede Person, allgemein."],
    ["Nein, ich habe keinen.","Keinen ersetzt keinen Ersatzschlüssel."],
    ["Ist das deiner?","Deiner ersetzt dein Schlüssel."]
  ]
},
{
  id:"g-a2-zeitpraep",
  n:15,
  level:"A2",
  kind:"grammar",
  title:"Vor, seit, ab, nach, bis: Zeitpräpositionen",
  en:"Time prepositions: vor, seit, ab, nach, bis",
  topic:"Grammar · Prepositions",
  intro:[
    "Hallo! Ich bin Frau Weber. Heute lernen wir weitere Zeitpräpositionen: vor, seit, ab, nach, bis und in.",
    "Damit können Sie sagen, wann etwas passiert ist, wie lange es schon dauert, und wann etwas beginnt oder endet."
  ],
  vocab:[
    ["vor plus Dativ","Ein Punkt in der Vergangenheit, oder früher als ein Ereignis.","Vor zwei Jahren bin ich nach Berlin gezogen."],
    ["seit plus Dativ","Von der Vergangenheit bis heute. Mit Präsens.","Ich wohne seit drei Jahren hier."],
    ["ab","Ein Anfang.","Ab Montag habe ich Urlaub."],
    ["nach plus Dativ","Später als ein Ereignis.","Nach dem Essen gehen wir spazieren."],
    ["bis","Ein Ende.","Ich arbeite bis Freitag."],
    ["in plus Dativ","Ein Punkt in der Zukunft.","In einer Woche bin ich in Rom."],
    ["während plus Genitiv","Zur gleichen Zeit wie ein Ereignis.","Während des Films schlief er ein."]
  ],
  scene:"Jetzt hören Sie ein Gespräch beim Jobcenter. Herr Novak spricht mit einer Beraterin über sein Leben in Deutschland und seine Jobsuche. Achten Sie auf vor, seit, ab, nach, bis und in.",
  speakers:{"A":"Beraterin","B":"Herr Novak"},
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
    {"title":"Eine Zeitlinie","say":["Stellen Sie sich eine Linie vor: links die Vergangenheit, in der Mitte heute, rechts die Zukunft. Jede Präposition zeigt einen anderen Punkt oder einen anderen Abschnitt auf dieser Linie.","Vor zeigt einen Punkt in der Vergangenheit. In zeigt einen Punkt in der Zukunft. Seit zeigt einen Abschnitt von der Vergangenheit bis heute. Ab zeigt einen Anfang. Bis zeigt ein Ende. Und nach zeigt: später als etwas anderes."],"ex":[["vor zwei Jahren","two years ago"],["in zwei Wochen","in two weeks"],["seit vier Jahren","for four years"]]},
    {"title":"Vor: in der Vergangenheit","say":["Vor plus Dativ bedeutet: so viel Zeit zurück von heute. Vor zwei Jahren. Vor einer Woche. Vor einem Monat.","Achten Sie auf die Position: Vor steht vor der Zeitangabe, am Anfang. Vor zwei Jahren bin ich nach Berlin gezogen.","Der Satz steht normalerweise in der Vergangenheit, im Perfekt oder Präteritum. Die Sache ist vorbei."],"ex":[["Vor einem Jahr war ich in Japan.","A year ago I was in Japan."],["Vor zwei Jahren bin ich nach Berlin gezogen.","Two years ago I moved to Berlin."]]},
    {"title":"In: in der Zukunft","say":["In plus Dativ zeigt einen Punkt in der Zukunft: in zwei Wochen, in einer Stunde, in drei Tagen.","Der Satz steht meistens im Präsens. In einer Stunde bin ich da. In zwei Wochen gibt es eine Jobmesse."],"ex":[["In einer Stunde bin ich da.","I'll be there in an hour."],["In zwei Wochen gibt es eine Messe.","There's a fair in two weeks."]]},
    {"title":"Seit: es ist immer noch so","say":["Seit plus Dativ beschreibt etwas, das in der Vergangenheit begonnen hat und heute noch dauert.","Ganz wichtig: Mit seit benutzt man im Deutschen das Präsens, nicht die Vergangenheit. Ich wohne seit vier Jahren hier. Ich lerne seit zwei Jahren Deutsch. Die Sache ist nicht vorbei, sie dauert noch an.","Seit funktioniert mit einem Zeitraum, seit zwei Jahren, und mit einem Zeitpunkt, seit Montag. Die Frage dazu ist: Seit wann?"],"ex":[["Ich lerne seit zwei Jahren Deutsch.","I've been learning German for two years."],["Seit Montag bin ich krank.","I've been ill since Monday."],["Seit wann wohnst du hier?","How long have you lived here?"]]},
    {"title":"Ab und bis: Anfang und Ende","say":["Ab zeigt einen Anfang, meistens in der Zukunft: Ab Montag habe ich Urlaub. Ab April bin ich arbeitslos. Ab morgen mache ich Sport.","Bis zeigt ein Ende: Ich arbeite bis Freitag. Der Vertrag läuft bis Ende März. Und die bekannte Verabschiedung: Bis morgen!","Bis wann fragt nach einer Frist: Bis wann muss ich mich anmelden? Bis nächsten Freitag."],"ex":[["Ab morgen mache ich Sport.","From tomorrow I'll do sport."],["Bis morgen!","See you tomorrow!"],["Bis wann muss ich mich anmelden?","By when do I have to register?"]]},
    {"title":"Nach und vor mit Ereignissen","say":["Nach plus Dativ bedeutet: später als ein Ereignis. Nach dem Essen gehe ich spazieren. Nach der Arbeit gehe ich einkaufen.","Vor kann auch mit einem Ereignis stehen. Dann bedeutet es: früher als dieses Ereignis. Vor dem Essen wasche ich mir die Hände.","Und während plus Genitiv bedeutet: zur gleichen Zeit wie ein Ereignis. Während des Films schlief er ein."],"ex":[["Nach der Arbeit gehe ich einkaufen.","After work I go shopping."],["Vor dem Essen wasche ich mir die Hände.","Before eating I wash my hands."]]},
    {"title":"Typische Fehler","say":["Der häufigste Fehler: Ich wohne hier seit drei Jahren, aber im Perfekt: Ich habe hier seit drei Jahren gewohnt. Wenn es noch so ist, nehmen Sie das Präsens: Ich wohne seit drei Jahren hier.","Ein zweiter Fehler: Zwei Jahre vor. Im Deutschen steht vor am Anfang: vor zwei Jahren."],"ex":[["Ich wohne seit drei Jahren hier.","I've been living here for three years."],["vor zwei Jahren","two years ago"]]}
  ],
  outro:[
    "Sehr gut! Vor: ein Punkt in der Vergangenheit. In: ein Punkt in der Zukunft. Seit: von damals bis heute, mit Präsens. Ab: ein Anfang. Bis: ein Ende. Und nach: später als ein Ereignis.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"Sie wohnen immer noch hier. Was ist richtig?","o":["Ich wohne seit drei Jahren hier.","Ich wohne vor drei Jahren hier.","Ich habe drei Jahre hier gewohnt."],"a":0,"why":"Es ist jetzt noch so. Darum: seit und Präsens.","en":{"q":"'I've been living here for three years':","why":"Still true: seit + present."}},
    {"q":"Heute ist 2026. Es war 2024. Was sagt man?","o":["seit zwei Jahren","vor zwei Jahren","in zwei Jahren"],"a":1,"why":"Ein Moment in der Vergangenheit: vor zwei Jahren.","en":{"q":"'Two years ago':","why":"ago = vor."}},
    {"q":"Wie lange lernt Herr Novak schon Deutsch?","o":["Seit vier Jahren","Seit zwei Jahren","Seit April"],"a":1,"why":"Ich lerne seit zwei Jahren Deutsch.","en":{"q":"How long has Mr Novak been learning German?","o":["Four years","Two years","Since April"]}},
    {"q":"Wann endet sein Vertrag?","o":["Ende März","Im April","Am nächsten Freitag"],"a":0,"why":"Mein Vertrag läuft nur bis Ende März.","en":{"q":"When does his contract end?","o":["End of March","In April","Next Friday"]}},
    {"q":"Zuerst essen wir. Ergänzen Sie: ___ dem Essen gehen wir spazieren.","o":["Nach","Seit","Ab"],"a":0,"why":"Zuerst das Essen, dann der Spaziergang: nach dem Essen.","en":{"q":"Complete: ___ dem Essen gehen wir spazieren.","why":"after = nach."}},
    {"say":"Sie haben vor zwei Jahren begonnen und lernen immer noch. Bilden Sie einen Satz mit seit: ich / lernen / zwei Jahre / Deutsch","de":"Ich lerne seit zwei Jahren Deutsch.","en":{"q":"Say in German: I've been learning German for two years."}}
  ],
  notes:[
    ["Herr Novak, seit wann leben Sie in Deutschland?","Seit wann, mit Präsens: Er lebt immer noch hier."],
    ["Ich bin vor vier Jahren aus Tschechien gekommen.","Vor: ein Punkt in der Vergangenheit, mit Perfekt."],
    ["Ich lerne seit zwei Jahren Deutsch.","Seit mit Präsens: Er lernt immer noch."],
    ["Ab April bin ich arbeitslos.","Ab: ein Anfang in der Zukunft."],
    ["In zwei Wochen gibt es eine Jobmesse.","In: ein Punkt in der Zukunft."],
    ["Bis nächsten Freitag.","Bis: das Ende, die Frist."]
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_A2);
if (typeof module !== "undefined") module.exports = GRAMMAR_A2;
