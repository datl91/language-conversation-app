/* C2 grammar classes (the rest of the C2 inventory; German narrator; see grammar-classes.js for the format). */
const GRAMMAR_C2 = [
{
  id:"g-c2-konj1-wendungen", n:1, level:"C2", kind:"grammar", title:"Man nehme, es lebe, sei es …: Konjunktiv I in festen Wendungen", en:"Konjunktiv I beyond reported speech: instructions, wishes and fixed phrases", topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Hier ist Frau Weber. Den Konjunktiv eins kennen Sie aus der indirekten Rede. Auf C2-Niveau begegnet er Ihnen auch an ganz anderen Stellen: in Rezepten, in der Mathematik, in Wünschen und in festen Redewendungen.",
    "Man nehme drei Eier. Gegeben sei ein Dreieck. Es lebe die Freiheit. Gott sei Dank. Sei es, wie es sei. Diese Formen klingen gehoben, manchmal altmodisch, manchmal ironisch, und genau das macht sie stilistisch so wertvoll."
  ],
  vocab:[
    ["Man nehme …","Anweisung, Rezeptsprache","Man nehme zwei Eier und etwas Zucker."],
    ["Gegeben sei …","Annahme in Mathematik und Logik","Gegeben sei ein rechtwinkliges Dreieck."],
    ["Es lebe …!","feierlicher Wunsch","Es lebe das Brautpaar!"],
    ["Gott sei Dank","zum Glück","Gott sei Dank ist nichts passiert."],
    ["sei es … oder …","entweder … oder, egal ob","Sei es aus Faulheit oder aus Angst, er schwieg."],
    ["Es sei denn …","außer wenn","Ich komme, es sei denn, es regnet."],
    ["koste es, was es wolle","um jeden Preis","Er will gewinnen, koste es, was es wolle."],
    ["wie dem auch sei","egal, jedenfalls","Wie dem auch sei, wir machen weiter."]
  ],
  scene:"Hören Sie eine Hochzeitsrede. Der Trauzeuge, Herr Falk, spricht über das Brautpaar Clara und Simon, mit einem Augenzwinkern. Achten Sie auf die Formen des Konjunktiv eins.",
  speakers:{A:"Herr Falk",B:"Gäste"},
  dialogue:[
    ["A","Liebe Gäste, liebes Brautpaar! Ich wurde gebeten, eine kurze Rede zu halten. Kurz sei sie also."],
    ["A","Für eine glückliche Ehe, so habe ich gelesen, nehme man eine Portion Geduld, zwei Löffel Humor und eine Prise Sturheit. Clara bringe den Humor mit, Simon die Sturheit."],
    ["A","Als die beiden sich kennenlernten, sei es Zufall gewesen oder Schicksal, regnete es in Strömen. Simon hatte einen Schirm, Clara nicht. Gott sei Dank, muss man sagen."],
    ["A","Seitdem hat Simon gelernt, dass man mit Clara nicht diskutiert, es sei denn, man hat sehr viel Zeit."],
    ["A","Und Clara hat gelernt, dass Simon jede Reise plant, koste es, was es wolle, inklusive Tabellen und Notfallplänen."],
    ["A","Wie dem auch sei: Gegeben sei ein Paar, das sich auch nach zehn Jahren noch zum Lachen bringt. Was folgt daraus? Eine Hochzeit!"],
    ["A","Möge euer Leben so bunt bleiben wie heute. Und nun erhebt die Gläser. Es lebe das Brautpaar!"],
    ["B","Es lebe das Brautpaar! Hoch sollen sie leben!"]
  ],
  points:[
    {title:"Anweisung und Annahme",
     say:["In älteren Rezepten und Anleitungen steht der Konjunktiv eins mit man als Anweisung: Man nehme zwei Eier. Man schlage die Sahne steif. Heute klingt das nostalgisch oder ironisch.",
          "In Mathematik, Logik und Wissenschaft formuliert er eine Annahme: Gegeben sei ein Dreieck. Es sei x größer als null."],
     ex:[["Man nehme zwei Eier und rühre sie schaumig.","Take two eggs and whisk until frothy."],["Gegeben sei ein Kreis mit dem Radius r.","Let there be a circle with radius r."],["Es sei x größer als null.","Let x be greater than zero."]]},
    {title:"Wünsche und Ausrufe",
     say:["Der Konjunktiv eins drückt feierliche Wünsche aus: Es lebe die Freiheit! Gott sei Dank! Und mit mögen: Möge euer Leben glücklich sein. Möge die Macht mit dir sein. Diese Wendungen sind festgelegt und klingen bewusst gehoben."],
     ex:[["Es lebe die Freiheit!","Long live freedom!"],["Möge es dir gut gehen.","May you be well."],["Gott sei Dank ist nichts passiert.","Thank God nothing happened."]]},
    {title:"Konzessive Wendungen",
     say:["Sehr nützlich für argumentative Texte: sei es … sei es oder sei es … oder: egal ob. Koste es, was es wolle: um jeden Preis. Wie dem auch sei: egal, jedenfalls. Es sei denn: außer wenn. Komme, was wolle: egal, was passiert."],
     ex:[["Sei es aus Angst oder aus Höflichkeit, er schwieg.","Whether out of fear or politeness, he kept silent."],["Wir halten durch, komme, was wolle.","We'll persevere, come what may."],["Wie dem auch sei, wir machen weiter.","Be that as it may, we'll carry on."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist das eine Anweisung, ein Wunsch oder eine konzessive Wendung? Entscheiden Sie in der Pause.",
  decide:[
    ["Man nehme einen Liter Milch.","Eine Anweisung."],
    ["Es lebe der König!","Ein Wunsch."],
    ["Wie dem auch sei, ich bleibe dabei.","Konzessive Wendung: egal."],
    ["Möge das neue Jahr Frieden bringen.","Ein Wunsch."],
    ["Er will es schaffen, koste es, was es wolle.","Konzessive Wendung: um jeden Preis."]
  ],
  produceIntro:"Jetzt Sie. Formulieren Sie mit Konjunktiv eins.",
  produce:[
    ["Rezeptsprache: Nehmen Sie zwei Eier.","Man nehme zwei Eier."],
    ["Feierlich: Hoch lebe das Brautpaar!","Es lebe das Brautpaar!"],
    ["Mathematik: Wir nehmen an, es gibt ein Dreieck.","Gegeben sei ein Dreieck."],
    ["Um jeden Preis: Er will gewinnen.","Er will gewinnen, koste es, was es wolle."],
    ["Egal, jedenfalls: wir machen weiter.","Wie dem auch sei, wir machen weiter."]
  ],
  repeat:[
    ["Kurz sei sie also.","So let it be short."],
    ["Man nehme eine Portion Geduld und zwei Löffel Humor.","Take a portion of patience and two spoonfuls of humour."],
    ["Sei es Zufall oder Schicksal.","Be it chance or fate."],
    ["Koste es, was es wolle.","Whatever it costs."],
    ["Möge euer Leben so bunt bleiben wie heute.","May your life stay as colourful as today."],
    ["Es lebe das Brautpaar!","Long live the bride and groom!"]
  ],
  outro:[
    "Sehr gut. Der Konjunktiv eins als Anweisung, als Annahme, in feierlichen Wünschen und in festen konzessiven Wendungen: sei es, koste es was es wolle, wie dem auch sei, komme was wolle.",
    "Schreiben Sie in Gedanken ein Rezept für eine gute Freundschaft im Stil von man nehme, und sprechen Sie es laut. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"'Man nehme zwei Eier' ist…",o:["indirekte Rede","eine Anweisung im Konjunktiv I","Konjunktiv II"],a:1,why:"Rezeptsprache: Konjunktiv I als Anweisung."},
    {q:"'koste es, was es wolle' bedeutet…",o:["es ist teuer","um jeden Preis","es ist kostenlos"],a:1,why:"um jeden Preis."},
    {q:"Was brachte Simon laut Rede in die Beziehung mit?",o:["Den Humor","Die Sturheit","Die Geduld"],a:1,why:"Simon die Sturheit."},
    {q:"Wie lernten sich Clara und Simon kennen?",o:["Im Regen, Simon hatte einen Schirm","Auf einer Reise","Bei der Arbeit"],a:0,why:"Es regnete in Strömen. Simon hatte einen Schirm."},
    {q:"'Wie dem auch sei' bedeutet…",o:["egal, jedenfalls","wie es früher war","so wie es sein soll"],a:0,why:"Wie dem auch sei = be that as it may."},
    {say:"Formulieren Sie in Rezeptsprache: Nehmen Sie zwei Eier.",de:"Man nehme zwei Eier."}
  ]
},
{
  id:"g-c2-partizipialsaetze", n:2, level:"C2", kind:"grammar", title:"In Berlin angekommen, …: Partizipialkonstruktionen", en:"Participle clauses", topic:"Grammar · Style",
  intro:[
    "Willkommen! Heute geht es um eine Konstruktion, die Texte verdichtet und literarisch wirken lässt: den Partizipialsatz. In Berlin angekommen, suchte sie zuerst ein Café. Vor Wut zitternd, verließ er den Raum.",
    "Statt eines ganzen Nebensatzes steht nur ein Partizip mit seinen Ergänzungen. Sie hören diese Form in Literatur, Reportagen und anspruchsvollen Reden, und auf C2-Niveau sollten Sie sie selbst verwenden können."
  ],
  vocab:[
    ["In Berlin angekommen, …","Nachdem sie in Berlin angekommen war, …","In Berlin angekommen, rief sie ihn an."],
    ["Vor Wut zitternd, …","Während er vor Wut zitterte, …","Vor Wut zitternd, verließ er den Raum."],
    ["genau genommen","wenn man es genau nimmt","Genau genommen hat er recht."],
    ["offen gesagt","um es offen zu sagen","Offen gesagt bin ich enttäuscht."],
    ["abgesehen von","außer","Abgesehen vom Wetter war alles perfekt."],
    ["verglichen mit","im Vergleich zu","Verglichen mit letztem Jahr ist das wenig."],
    ["vorausgesetzt, …","unter der Bedingung","Vorausgesetzt, das Wetter hält, fahren wir."]
  ],
  scene:"Hören Sie den Anfang eines Hörbuchs. Ein Erzähler berichtet von der Ankunft einer jungen Fotografin in Lissabon. Achten Sie auf die Partizipialsätze.",
  speakers:{A:"Erzähler",B:"Inês"},
  dialogue:[
    ["A","In Lissabon angekommen, stellte Lena fest, dass ihr Koffer in Frankfurt geblieben war."],
    ["A","Von der langen Reise erschöpft und den Tränen nahe, setzte sie sich auf eine Bank vor dem Flughafen."],
    ["A","Eine ältere Frau, eine Zeitung unter dem Arm tragend, setzte sich neben sie und sprach sie auf Deutsch an."],
    ["B","Sie sehen aus, als bräuchten Sie einen Kaffee. Ich habe zwanzig Jahre in Hamburg gelebt."],
    ["A","Von so viel Freundlichkeit überrascht, nahm Lena die Einladung an. Abgesehen vom verlorenen Koffer, dachte sie, könnte dieser Tag noch gut werden."],
    ["A","Im Café, den Blick auf den Tejo gerichtet, erzählte Inês von ihrer Jugend in Hamburg und ihrer Rückkehr nach Portugal."],
    ["B","Genau genommen bin ich nie ganz zurückgekehrt. Ein Teil von mir ist immer noch an der Elbe."],
    ["A","Die Fotos, an diesem Nachmittag aufgenommen, sollten später die besten ihrer Karriere werden."]
  ],
  points:[
    {title:"Partizip II: vorher oder passiv",
     say:["Ein Partizipialsatz mit Partizip zwei ersetzt meist einen Nebensatz mit nachdem oder einen Passivsatz: In Lissabon angekommen, also: Nachdem sie in Lissabon angekommen war. Von der Reise erschöpft, also: Weil sie von der Reise erschöpft war.",
          "Das Partizip steht am Ende der Konstruktion, das Subjekt ist dasselbe wie im Hauptsatz. Danach folgt im Hauptsatz direkt das Verb."],
     ex:[["In Berlin angekommen, rief sie ihn an.","Having arrived in Berlin, she called him."],["Von der Nachricht schockiert, sagte er nichts.","Shocked by the news, he said nothing."]]},
    {title:"Partizip I: gleichzeitig",
     say:["Mit Partizip eins beschreibt die Konstruktion eine gleichzeitige Handlung: Eine Zeitung unter dem Arm tragend, setzte sie sich. Vor Wut zitternd, verließ er den Raum. Das klingt sehr literarisch.",
          "Auch nachgestellt möglich: Die Fotos, an diesem Nachmittag aufgenommen, wurden berühmt."],
     ex:[["Vor Wut zitternd, verließ er den Raum.","Trembling with rage, he left the room."],["Leise singend, ging sie nach Hause.","Singing quietly, she walked home."]]},
    {title:"Feste Partizipialwendungen",
     say:["Einige Partizipialsätze sind feste Formeln, die man auch im Alltag hört: genau genommen, offen gesagt, abgesehen von, verglichen mit, ehrlich gesagt, vorausgesetzt, streng genommen, im Grunde genommen. Hier muss das Subjekt nicht übereinstimmen."],
     ex:[["Ehrlich gesagt habe ich keine Lust.","To be honest, I don't feel like it."],["Abgesehen vom Wetter war alles perfekt.","Apart from the weather, everything was perfect."],["Verglichen mit Berlin ist Lissabon klein.","Compared to Berlin, Lisbon is small."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Passiert die Handlung im Partizipialsatz vorher, oder gleichzeitig? Entscheiden Sie in der Pause.",
  decide:[
    ["In Rom angekommen, suchte er ein Hotel.","Vorher: Partizip zwei."],
    ["Laut lachend, betrat sie die Küche.","Gleichzeitig: Partizip eins."],
    ["Vom Lärm geweckt, stand er auf.","Vorher: Partizip zwei."],
    ["Die Hände in den Taschen vergraben, wartete er.","Gleichzeitig: ein Zustand."],
    ["Ein Lied pfeifend, fuhr er los.","Gleichzeitig: Partizip eins."]
  ],
  produceIntro:"Jetzt Sie. Verkürzen Sie den Nebensatz zu einem Partizipialsatz.",
  produce:[
    ["Nachdem sie in Berlin angekommen war, rief sie ihn an.","In Berlin angekommen, rief sie ihn an."],
    ["Weil er von der Nachricht schockiert war, sagte er nichts.","Von der Nachricht schockiert, sagte er nichts."],
    ["Während er vor Wut zitterte, verließ er den Raum.","Vor Wut zitternd, verließ er den Raum."],
    ["Wenn man es genau nimmt, hat er recht.","Genau genommen hat er recht."],
    ["Wenn man vom Wetter absieht, war alles perfekt.","Abgesehen vom Wetter war alles perfekt."]
  ],
  repeat:[
    ["In Lissabon angekommen, stellte sie fest, dass ihr Koffer fehlte.","Having arrived in Lisbon, she noticed her suitcase was missing."],
    ["Von der langen Reise erschöpft, setzte sie sich.","Exhausted from the long journey, she sat down."],
    ["Von so viel Freundlichkeit überrascht, nahm sie die Einladung an.","Surprised by such kindness, she accepted the invitation."],
    ["Den Blick auf den Fluss gerichtet, erzählte sie.","Her gaze fixed on the river, she told her story."],
    ["Genau genommen bin ich nie ganz zurückgekehrt.","Strictly speaking, I never fully returned."]
  ],
  outro:[
    "Ausgezeichnet. Partizip zwei für vorher oder passiv, Partizip eins für gleichzeitig, das Subjekt wie im Hauptsatz, und die festen Wendungen genau genommen, offen gesagt, abgesehen von.",
    "Erzählen Sie laut die Ankunft in einer fremden Stadt, mit mindestens vier Partizipialsätzen. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"'In Berlin angekommen, rief sie an' bedeutet…",o:["Während sie ankam, rief sie an.","Nachdem sie angekommen war, rief sie an.","Bevor sie ankam, rief sie an."],a:1,why:"Partizip II = vorher."},
    {q:"Kürzen Sie: Während er laut lachte, kam er herein.",o:["Laut gelacht, kam er herein.","Laut lachend, kam er herein.","Laut zu lachen, kam er herein."],a:1,why:"Gleichzeitig: Partizip I."},
    {q:"Was war Lenas Problem in Lissabon?",o:["Sie hatte kein Hotel","Ihr Koffer war in Frankfurt geblieben","Sie sprach kein Portugiesisch"],a:1,why:"Ihr Koffer war in Frankfurt geblieben."},
    {q:"Wo hat Inês zwanzig Jahre gelebt?",o:["In Frankfurt","In Hamburg","In Berlin"],a:1,why:"Ich habe zwanzig Jahre in Hamburg gelebt."},
    {q:"'Abgesehen vom Wetter' bedeutet…",o:["wegen des Wetters","außer dem Wetter","trotz des Wetters"],a:1,why:"abgesehen von = außer."},
    {say:"Kürzen Sie: Nachdem sie in Berlin angekommen war, rief sie ihn an.",de:"In Berlin angekommen, rief sie ihn an."}
  ]
},
{
  id:"g-c2-gesprochene-syntax", n:4, level:"C2", kind:"grammar", title:"Weil, ich hatte keine Zeit: Syntax der gesprochenen Sprache", en:"Spoken German syntax: weil + V2, left dislocation, ellipsis, afterthoughts", topic:"Grammar · Spoken German",
  intro:[
    "Willkommen! Lehrbücher beschreiben meistens die geschriebene Sprache. Muttersprachler sprechen aber anders. Sie sagen: weil, ich hatte keine Zeit, mit dem Verb auf Position zwei. Oder: Der Thomas, der kommt heute nicht.",
    "Auf C2-Niveau müssen Sie diese Strukturen nicht nur verstehen, sondern bewusst entscheiden, wann sie passen. Heute lernen Sie die wichtigsten Muster der gesprochenen Syntax."
  ],
  vocab:[
    ["weil + Verbzweitstellung","Begründung als eigene Aussage, mündlich","Ich komme nicht, weil, ich bin krank."],
    ["obwohl + Verbzweitstellung","nachträgliche Einschränkung","Ich mach's, obwohl, eigentlich hab ich keine Lust."],
    ["Linksherausstellung","Thema vorn, dann Pronomen","Der Chef, der ist heute schlecht gelaunt."],
    ["Rechtsherausstellung","Nachtrag am Ende","Der ist echt gut, der Film."],
    ["Ellipse","Weglassen von Bekanntem","Kommst du mit? Klar, gern."],
    ["Nachfeld","Elemente nach der Satzklammer","Ich hab ihn getroffen gestern im Supermarkt."]
  ],
  scene:"Hören Sie ein ganz natürliches Gespräch zwischen zwei Freundinnen, Maren und Deniz, in der Mittagspause. Achten Sie auf die Wortstellung.",
  speakers:{A:"Maren",B:"Deniz"},
  dialogue:[
    ["A","Na, wie war's am Wochenende?"],
    ["B","Ganz okay. Also, Samstag war ich bei meinen Eltern. Sonntag dann nur Sofa."],
    ["A","Und der Konzertabend? Den wolltest du doch machen, mit Jonas."],
    ["B","Ach, der Jonas, der hat abgesagt. Weil, sein Hund war krank. Angeblich."],
    ["A","Angeblich? Glaubst du ihm nicht?"],
    ["B","Doch, schon. Obwohl, das ist jetzt das dritte Mal. Der ist irgendwie komisch in letzter Zeit, der Jonas."],
    ["A","Vielleicht hat er einfach viel Stress. Die Firma, die hat ja gerade Leute entlassen."],
    ["B","Stimmt, hab ich auch gehört. Hab ihn übrigens gesehen gestern, beim Bäcker."],
    ["A","Und? Gesprochen?"],
    ["B","Nee, nur gewinkt. Aber ich schreib ihm nachher mal. Kann ja nicht schaden."]
  ],
  points:[
    {title:"weil, obwohl und denn mit Verbzweitstellung",
     say:["In der gesprochenen Sprache steht nach weil oft das Verb auf Position zwei, mit einer kleinen Pause: Weil, sein Hund war krank. Das ist kein Fehler, sondern hat eine Funktion: Die Begründung wird als eigene, neue Aussage präsentiert, oft nachträglich.",
          "Bei obwohl ist die Funktion eine Korrektur: Obwohl, das ist jetzt das dritte Mal. Das bedeutet: Moment, ich schränke meine Aussage ein. In formellen Texten, Prüfungen und Briefen schreiben Sie aber immer mit Verb am Ende."],
     ex:[["Ich komme nicht, weil, ich bin total müde.","I'm not coming, because, I'm totally tired."],["Ich komme nicht, weil ich total müde bin.","I'm not coming because I'm totally tired."],["Klar mach ich's. Obwohl, eigentlich hab ich keine Zeit.","Sure, I'll do it. Although, actually I don't have time."]]},
    {title:"Herausstellung links und rechts",
     say:["Linksherausstellung: Das Thema wird vorangestellt und dann mit einem Pronomen wieder aufgenommen. Der Jonas, der hat abgesagt. Die Firma, die hat Leute entlassen. So markiert man im Gespräch: Darüber rede ich jetzt.",
          "Rechtsherausstellung: Das Pronomen kommt zuerst, das Nomen als Nachtrag am Ende: Der ist komisch in letzter Zeit, der Jonas. Typisch, um Missverständnisse zu vermeiden oder zu betonen."],
     ex:[["Der Chef, der ist heute schlecht gelaunt.","The boss, he's in a bad mood today."],["Die ist echt gut, die Pizza hier.","It's really good, the pizza here."]]},
    {title:"Ellipse und Nachfeld",
     say:["Im Gespräch lässt man weg, was klar ist: Sonntag dann nur Sofa. Und? Gesprochen? Hab ich auch gehört, ohne ich. Kann ja nicht schaden, ohne das.",
          "Und man stellt Informationen nach der Satzklammer nach, ins Nachfeld: Hab ihn gesehen gestern, beim Bäcker. In der Schriftsprache stünde: Ich habe ihn gestern beim Bäcker gesehen."],
     ex:[["Kommst du mit? Klar, gern.","Are you coming? Sure, happy to."],["Hab ihn getroffen gestern, im Supermarkt.","Met him yesterday, in the supermarket."],["Ich habe ihn gestern im Supermarkt getroffen.","I met him in the supermarket yesterday. (written)"]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Ist der Satz eher typisch für gesprochene oder für geschriebene Sprache? Entscheiden Sie in der Pause.",
  decide:[
    ["Der Peter, der kommt heute später.","Gesprochen: Linksherausstellung."],
    ["Ich habe abgesagt, weil ich krank war.","Beides möglich, Standard für geschriebene Sprache."],
    ["Ich hab abgesagt, weil, ich war krank.","Gesprochen: weil mit Verbzweitstellung."],
    ["Aufgrund einer Erkrankung musste ich absagen.","Geschrieben, formell."],
    ["War echt lustig gestern, die Party.","Gesprochen: Ellipse und Rechtsherausstellung."]
  ],
  produceIntro:"Jetzt Sie. Formulieren Sie den Satz so, wie man ihn locker im Gespräch sagen würde.",
  produce:[
    ["Der Chef ist heute schlecht gelaunt. Mit Linksherausstellung.","Der Chef, der ist heute schlecht gelaunt."],
    ["Ich komme nicht, weil ich krank bin. Mit weil und Verbzweitstellung.","Ich komme nicht, weil, ich bin krank."],
    ["Der Film ist echt gut. Mit Rechtsherausstellung.","Der ist echt gut, der Film."],
    ["Ich habe ihn gestern beim Bäcker gesehen. Mit Nachfeld und ohne ich.","Hab ihn gesehen gestern, beim Bäcker."]
  ],
  repeat:[
    ["Der Jonas, der hat abgesagt.","Jonas, he cancelled."],
    ["Weil, sein Hund war krank.","Because, his dog was ill."],
    ["Obwohl, das ist jetzt das dritte Mal.","Although, that's the third time now."],
    ["Der ist irgendwie komisch, der Jonas.","He's kind of strange, Jonas."],
    ["Kann ja nicht schaden.","Can't hurt."]
  ],
  outro:[
    "Sehr gut. Weil und obwohl mit Verbzweitstellung, Links- und Rechtsherausstellung, Ellipse und Nachfeld: Das ist echtes gesprochenes Deutsch. In der Schriftsprache und in Prüfungen bleiben Sie beim Standard.",
    "Erzählen Sie laut und ganz locker von Ihrem letzten Wochenende, so wie Sie es einer Freundin erzählen würden. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"'Weil, ich hatte keine Zeit' ist…",o:["ein Fehler in jeder Situation","typisch gesprochen, im Schriftlichen nicht Standard","formelle Schriftsprache"],a:1,why:"weil + V2 ist mündlich üblich."},
    {q:"'Der Chef, der ist heute schlecht gelaunt' ist ein Beispiel für…",o:["Rechtsherausstellung","Linksherausstellung","Ellipse"],a:1,why:"Thema vorn, dann Pronomen."},
    {q:"Warum hat Jonas abgesagt?",o:["Er war krank","Sein Hund war krank","Er hatte Stress in der Firma"],a:1,why:"Weil, sein Hund war krank."},
    {q:"Wo hat Deniz Jonas gestern gesehen?",o:["Beim Bäcker","Im Konzert","In der Firma"],a:0,why:"Hab ihn gesehen gestern, beim Bäcker."},
    {q:"Welche Funktion hat 'obwohl' + Verbzweitstellung?",o:["Eine Begründung","Eine nachträgliche Einschränkung oder Korrektur","Eine Zeitangabe"],a:1,why:"Obwohl, … = Korrektur."},
    {say:"Sagen Sie mit Linksherausstellung: Der Chef ist heute schlecht gelaunt.",de:"Der Chef, der ist heute schlecht gelaunt."}
  ]
},
{
  id:"g-c2-modalwoerter", n:6, level:"C2", kind:"grammar", title:"Angeblich, vermutlich, zweifellos: Modalwörter", en:"Modal adverbs: expressing certainty, doubt and attitude", topic:"Grammar · Style",
  intro:[
    "Willkommen! Auf C2-Niveau geht es nicht nur darum, was Sie sagen, sondern wie sicher Sie es sagen und wie Sie dazu stehen.",
    "Modalwörter wie angeblich, vermutlich, zweifellos, offenbar, anscheinend, bedauerlicherweise und erfreulicherweise kommentieren den ganzen Satz. Ein einziges Wort zeigt, ob Sie etwas für sicher halten, ob Sie Zweifel haben, oder ob Sie sich von einer Behauptung distanzieren."
  ],
  vocab:[
    ["zweifellos, zweifelsohne","sicher","Das ist zweifellos ein Erfolg."],
    ["vermutlich, wahrscheinlich","ziemlich wahrscheinlich","Er kommt vermutlich später."],
    ["möglicherweise, vielleicht","möglich, unsicher","Möglicherweise irre ich mich."],
    ["angeblich","man behauptet es, ich zweifle","Er ist angeblich krank."],
    ["offenbar, offensichtlich","man sieht es deutlich","Offenbar hat niemand zugehört."],
    ["anscheinend, scheinbar","es wirkt so / es wirkt nur so","Anscheinend ist er weg. Er ist nur scheinbar ruhig."],
    ["bedauerlicherweise, erfreulicherweise","Bewertung des Sprechers","Erfreulicherweise sind die Zahlen gestiegen."]
  ],
  scene:"Hören Sie einen Kommentar in einer Kultursendung über einen angeblich wiederentdeckten Brief einer berühmten Schriftstellerin. Achten Sie auf die Modalwörter.",
  speakers:{A:"Moderator",B:"Literaturkritikerin"},
  dialogue:[
    ["A","Ein Antiquar in Weimar hat angeblich einen unbekannten Brief einer bedeutenden Dichterin gefunden. Frau Dr. Meinhardt, ist der Brief echt?"],
    ["B","Das lässt sich noch nicht sagen. Das Papier stammt zweifellos aus dem neunzehnten Jahrhundert. Die Handschrift ist offenbar sehr ähnlich."],
    ["A","Also spricht vieles dafür?"],
    ["B","Scheinbar ja. Aber eben nur scheinbar. Bedauerlicherweise fehlt jeder Hinweis darauf, wie der Brief in den Besitz des Antiquars gekommen ist."],
    ["A","Der Antiquar sagt, er habe ihn auf einem Flohmarkt gekauft."],
    ["B","Das ist möglicherweise wahr. Vermutlich aber wird man erst nach einer chemischen Analyse Gewissheit haben."],
    ["A","Und inhaltlich?"],
    ["B","Erfreulicherweise ist der Text sehr gut erhalten. Inhaltlich passt er anscheinend in die Zeit ihrer Italienreise. Sollte er echt sein, wäre das zweifelsohne eine Sensation."],
    ["A","Wann wissen wir mehr?"],
    ["B","Die Ergebnisse sollen voraussichtlich im Frühjahr vorliegen."]
  ],
  points:[
    {title:"Die Skala der Sicherheit",
     say:["Von sicher bis unsicher: zweifellos, sicherlich, gewiss; dann wahrscheinlich, vermutlich, voraussichtlich; dann möglicherweise, vielleicht, eventuell. Mit diesen Wörtern zeigen Sie in einer Argumentation genau, wie stark Ihre Aussage ist."],
     ex:[["Das ist zweifellos ein Erfolg.","That's undoubtedly a success."],["Er kommt vermutlich später.","He's probably coming later."],["Möglicherweise irre ich mich.","I may be wrong."]]},
    {title:"angeblich, offenbar, anscheinend, scheinbar",
     say:["Angeblich distanziert sich: Jemand behauptet es, ich glaube es nicht unbedingt. Offenbar und offensichtlich: Die Beweise sind deutlich.",
          "Achtung, ein klassischer Fehler: Anscheinend bedeutet, es wirkt so und ist wahrscheinlich wahr. Scheinbar bedeutet, es wirkt nur so, ist aber nicht wahr. Er ist scheinbar ruhig: In Wirklichkeit ist er nervös. Im Alltag werden die beiden oft verwechselt, aber auf C2-Niveau sollten Sie sie unterscheiden."],
     ex:[["Er ist angeblich krank.","He's supposedly ill."],["Anscheinend ist der Zug weg.","Apparently the train's gone."],["Er ist nur scheinbar ruhig.","He only seems calm."]]},
    {title:"Bewertende Modalwörter",
     say:["Mit Wörtern auf -weise kommentieren Sie den ganzen Satz: bedauerlicherweise, erfreulicherweise, glücklicherweise, überraschenderweise, bezeichnenderweise. Sie sind elegant und ersetzen einen ganzen Satz wie: Ich finde es bedauerlich, dass …"],
     ex:[["Bedauerlicherweise fehlt jeder Hinweis.","Regrettably, there's no clue at all."],["Überraschenderweise hat niemand widersprochen.","Surprisingly, nobody objected."],["Bezeichnenderweise schwieg der Minister.","Tellingly, the minister kept silent."]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Hält der Sprecher die Aussage für sicher, für wahrscheinlich, oder distanziert er sich? Entscheiden Sie in der Pause.",
  decide:[
    ["Das ist zweifellos richtig.","Sicher."],
    ["Er ist angeblich Millionär.","Distanz: er behauptet es."],
    ["Sie kommt vermutlich morgen.","Wahrscheinlich."],
    ["Er ist nur scheinbar zufrieden.","Distanz: er wirkt nur so."],
    ["Offensichtlich hat der Plan funktioniert.","Sicher, es ist deutlich."]
  ],
  produceIntro:"Jetzt Sie. Formulieren Sie mit einem Modalwort.",
  produce:[
    ["Er behauptet, krank zu sein. Ich zweifle. Mit angeblich.","Er ist angeblich krank."],
    ["Ich finde es erfreulich, dass die Zahlen gestiegen sind.","Erfreulicherweise sind die Zahlen gestiegen."],
    ["Es ist sicher ein Erfolg. Mit zweifellos.","Das ist zweifellos ein Erfolg."],
    ["Er wirkt ruhig, ist es aber nicht.","Er ist nur scheinbar ruhig."],
    ["Es ist wahrscheinlich, dass er später kommt. Mit vermutlich.","Er kommt vermutlich später."]
  ],
  repeat:[
    ["Ein Antiquar hat angeblich einen Brief gefunden.","An antiquarian has supposedly found a letter."],
    ["Das Papier stammt zweifellos aus dem neunzehnten Jahrhundert.","The paper undoubtedly dates from the nineteenth century."],
    ["Scheinbar ja. Aber eben nur scheinbar.","Seemingly yes. But only seemingly."],
    ["Bedauerlicherweise fehlt jeder Hinweis.","Regrettably, there's no clue."],
    ["Das wäre zweifelsohne eine Sensation.","That would undoubtedly be a sensation."]
  ],
  outro:[
    "Ausgezeichnet. Modalwörter zeigen Sicherheit, Zweifel, Distanz und Bewertung. Und unterscheiden Sie anscheinend, es ist wohl so, und scheinbar, es wirkt nur so.",
    "Kommentieren Sie laut eine aktuelle Nachricht mit mindestens fünf Modalwörtern. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"'Er ist angeblich krank' bedeutet…",o:["Er ist sicher krank.","Er behauptet es, ich bin skeptisch.","Er war krank."],a:1,why:"angeblich = Distanz."},
    {q:"'Er ist nur scheinbar ruhig' bedeutet…",o:["Er ist wirklich ruhig.","Er wirkt ruhig, ist es aber nicht.","Er ist wahrscheinlich ruhig."],a:1,why:"scheinbar = nur dem Anschein nach."},
    {q:"Was ist sicher am Brief?",o:["Die Handschrift","Das Papier stammt aus dem 19. Jahrhundert","Er ist echt"],a:1,why:"Das Papier stammt zweifellos aus dem neunzehnten Jahrhundert."},
    {q:"Wann sollen die Ergebnisse vorliegen?",o:["Voraussichtlich im Frühjahr","Nächste Woche","Nie"],a:0,why:"Voraussichtlich im Frühjahr."},
    {q:"Welches Wort ist am sichersten?",o:["vermutlich","möglicherweise","zweifellos"],a:2,why:"zweifellos = sicher."},
    {say:"Formulieren Sie mit erfreulicherweise: Ich finde es erfreulich, dass die Zahlen gestiegen sind.",de:"Erfreulicherweise sind die Zahlen gestiegen."}
  ]
},
{
  id:"g-c2-gehobene-praep", n:8, level:"C2", kind:"grammar", title:"Angesichts, mittels, ungeachtet: gehobene Präpositionen", en:"Formal prepositions in written and official German", topic:"Grammar · Prepositions",
  intro:[
    "Willkommen! Zum Abschluss lernen Sie Präpositionen, die man fast nur in gehobener Sprache findet: in Leitartikeln, Gesetzen, wissenschaftlichen Texten und offiziellen Reden.",
    "Angesichts, mittels, zwecks, ungeachtet, kraft, zufolge, seitens, hinsichtlich, gemäß. Fast alle verlangen den Genitiv, einige auch den Dativ. Wer sie beherrscht, versteht und schreibt Deutsch auf höchstem Niveau."
  ],
  vocab:[
    ["angesichts + Gen.","wenn man … betrachtet","Angesichts der Lage ist Eile geboten."],
    ["mittels + Gen.","mit Hilfe von","Die Daten wurden mittels Software analysiert."],
    ["zwecks + Gen.","zum Zweck von","Zwecks Prüfung bitten wir um Unterlagen."],
    ["ungeachtet + Gen.","trotz","Ungeachtet aller Kritik hielt er fest."],
    ["kraft + Gen.","aufgrund der Autorität von","Kraft seines Amtes erklärte er …"],
    ["zufolge + Dat., nachgestellt","nach Angaben von","Dem Bericht zufolge ist die Zahl gestiegen."],
    ["seitens + Gen.","von Seiten","Seitens der Regierung gab es keine Stellungnahme."],
    ["hinsichtlich, gemäß","bezüglich; entsprechend","Gemäß Paragraf drei ist das erlaubt."]
  ],
  scene:"Hören Sie den Ausschnitt einer Rede der Präsidentin eines Bundesgerichts bei einem Festakt, gefolgt von einer kurzen Reaktion. Achten Sie auf die gehobenen Präpositionen.",
  speakers:{A:"Präsidentin",B:"Journalist"},
  dialogue:[
    ["A","Meine sehr verehrten Damen und Herren, angesichts der Herausforderungen unserer Zeit möchte ich heute über das Vertrauen in den Rechtsstaat sprechen."],
    ["A","Einer aktuellen Umfrage zufolge vertrauen zwei Drittel der Bürgerinnen und Bürger den Gerichten. Ungeachtet dieser erfreulichen Zahl dürfen wir nicht selbstgefällig werden."],
    ["A","Seitens der Politik wird häufig mehr Effizienz gefordert. Hinsichtlich der Verfahrensdauer ist diese Kritik berechtigt."],
    ["A","Wir prüfen daher, mittels digitaler Akten die Verfahren zu beschleunigen. Zwecks besserer Zusammenarbeit werden wir außerdem die Kommunikation zwischen den Instanzen verbessern."],
    ["A","Gemäß unserem Grundgesetz sind die Richterinnen und Richter unabhängig. Kraft dieser Unabhängigkeit tragen sie eine besondere Verantwortung."],
    ["B","Eine bemerkenswerte Rede. Angesichts der Kritik an langen Verfahren hat die Präsidentin klare Reformen angekündigt."],
    ["B","Ob diese Pläne seitens der Länder finanziert werden, bleibt allerdings offen."]
  ],
  points:[
    {title:"Genitiv-Präpositionen der Verwaltung und Presse",
     say:["Angesichts: wenn man etwas betrachtet. Ungeachtet: trotz, sehr formell. Mittels: mit Hilfe von. Zwecks: zum Zweck von, typisch für Behördenbriefe. Kraft: aufgrund der Autorität von. Seitens: von Seiten. Hinsichtlich: bezüglich.",
          "Bei Nomen ohne Artikel im Plural weicht man oft auf den Dativ aus oder vermeidet die Konstruktion: mittels Computern."],
     ex:[["Angesichts der Lage ist Eile geboten.","In view of the situation, haste is required."],["Ungeachtet aller Kritik hielt er an dem Plan fest.","Regardless of all criticism, he stuck to the plan."],["Kraft seines Amtes erklärte er die Sitzung für eröffnet.","By virtue of his office, he declared the session open."]]},
    {title:"zufolge und gemäß",
     say:["Zufolge steht meist nach dem Nomen und verlangt den Dativ: dem Bericht zufolge, einer Umfrage zufolge. Gemäß verlangt ebenfalls den Dativ und kann vor oder nach dem Nomen stehen: gemäß Paragraf drei, dem Gesetz gemäß."],
     ex:[["Dem Bericht zufolge ist die Zahl gestiegen.","According to the report, the number has risen."],["Gemäß Paragraf drei ist das erlaubt.","According to section three, that is permitted."]]},
    {title:"Stil: wann und wann nicht",
     say:["Diese Präpositionen klingen offiziell und distanziert. In einer Rede, einem Gutachten oder einem Leitartikel sind sie genau richtig. Im Gespräch mit Freunden wirken sie steif oder ironisch.",
          "Vergleichen Sie: Wegen des Wetters fällt das Spiel aus. Und: Angesichts der Witterungsverhältnisse wird die Veranstaltung abgesagt."],
     ex:[["Wegen des Wetters fällt das Spiel aus.","Because of the weather, the game is off. (neutral)"],["Angesichts der Witterung wird die Veranstaltung abgesagt.","In view of the weather, the event is cancelled. (formal)"]]}
  ],
  decideIntro:"Hören Sie und entscheiden Sie: Welche neutrale Präposition entspricht der gehobenen? Entscheiden Sie in der Pause.",
  decide:[
    ["ungeachtet der Kritik","Trotz der Kritik."],
    ["mittels einer App","Mit einer App."],
    ["dem Bericht zufolge","Laut Bericht, nach dem Bericht."],
    ["zwecks Überprüfung","Zur Überprüfung."],
    ["hinsichtlich der Kosten","Bezüglich der Kosten, was die Kosten betrifft."]
  ],
  produceIntro:"Jetzt Sie. Formulieren Sie gehoben mit der Präposition, die ich nenne.",
  produce:[
    ["Angesichts: Wenn man die Lage betrachtet, ist Eile geboten.","Angesichts der Lage ist Eile geboten."],
    ["Ungeachtet: Trotz aller Kritik hielt er am Plan fest.","Ungeachtet aller Kritik hielt er am Plan fest."],
    ["Zufolge: Laut dem Bericht ist die Zahl gestiegen.","Dem Bericht zufolge ist die Zahl gestiegen."],
    ["Mittels: Die Daten wurden mit einer Software analysiert.","Die Daten wurden mittels einer Software analysiert."],
    ["Seitens: Die Regierung hat keine Stellungnahme abgegeben.","Seitens der Regierung gab es keine Stellungnahme."]
  ],
  repeat:[
    ["Angesichts der Herausforderungen unserer Zeit …","In view of the challenges of our time …"],
    ["Einer aktuellen Umfrage zufolge …","According to a recent survey …"],
    ["Ungeachtet dieser erfreulichen Zahl …","Notwithstanding this pleasing figure …"],
    ["Hinsichtlich der Verfahrensdauer ist die Kritik berechtigt.","With regard to the length of proceedings, the criticism is justified."],
    ["Kraft dieser Unabhängigkeit tragen sie Verantwortung.","By virtue of this independence, they bear responsibility."]
  ],
  outro:[
    "Ausgezeichnet. Angesichts, ungeachtet, mittels, zwecks, kraft, seitens und hinsichtlich mit Genitiv; zufolge und gemäß mit Dativ. Und vor allem: Setzen Sie sie bewusst dort ein, wo der Stil sie verlangt.",
    "Halten Sie laut eine kurze, offizielle Ansprache zu einem Thema Ihrer Wahl, mit mindestens fünf dieser Präpositionen. Herzlichen Glückwunsch, damit haben Sie das gesamte Grammatikprogramm von A1 bis C2 durchgearbeitet. Danach geht es zum Quiz."
  ],
  quiz:[
    {q:"'ungeachtet der Kritik' bedeutet…",o:["wegen der Kritik","trotz der Kritik","ohne Kritik"],a:1,why:"ungeachtet = trotz."},
    {q:"Ergänzen Sie: Dem Bericht ___ ist die Zahl gestiegen.",o:["gemäß","zufolge","mittels"],a:1,why:"zufolge, nachgestellt, mit Dativ."},
    {q:"Wie viele Bürger vertrauen laut Umfrage den Gerichten?",o:["Die Hälfte","Zwei Drittel","Drei Viertel"],a:1,why:"Zwei Drittel."},
    {q:"Wie sollen die Verfahren beschleunigt werden?",o:["Mittels digitaler Akten","Mit mehr Richtern","Durch kürzere Gesetze"],a:0,why:"Mittels digitaler Akten."},
    {q:"Welcher Kasus folgt auf 'angesichts'?",o:["Dativ","Akkusativ","Genitiv"],a:2,why:"angesichts + Genitiv."},
    {say:"Formulieren Sie gehoben mit zufolge: Laut dem Bericht ist die Zahl gestiegen.",de:"Dem Bericht zufolge ist die Zahl gestiegen."}
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_C2);
if (typeof module !== "undefined") module.exports = GRAMMAR_C2;
