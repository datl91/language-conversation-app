/* C2 grammar classes (the rest of the C2 inventory; German narrator; see grammar-classes.js for the format). */
const GRAMMAR_C2 = [
{
  id:"g-c2-konj1-wendungen",
  n:1,
  level:"C2",
  kind:"grammar",
  title:"Man nehme, es lebe, sei es …: Konjunktiv I in festen Wendungen",
  en:"Konjunktiv I beyond reported speech: instructions, wishes and fixed phrases",
  topic:"Grammar · Verbs",
  intro:[
    "Willkommen! Hier ist Frau Weber. Den Konjunktiv eins kennen Sie aus der indirekten Rede. Auf C2-Niveau begegnet er Ihnen auch an ganz anderen Stellen: in Rezepten, in der Mathematik, in Wünschen und in festen Redewendungen.",
    "Man nehme drei Eier. Gegeben sei ein Dreieck. Es lebe die Freiheit. Gott sei Dank. Sei es, wie es sei. Diese Formen klingen gehoben, manchmal altmodisch, manchmal ironisch, und genau das macht sie stilistisch so wertvoll.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie die wichtigen Wörter und ein Gespräch. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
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
  scene:"Jetzt hören Sie eine Hochzeitsrede. Der Trauzeuge, Herr Falk, spricht über das Brautpaar Clara und Simon, mit einem Augenzwinkern. Achten Sie auf die Formen des Konjunktiv eins.",
  speakers:{"A":"Herr Falk","B":"Gäste"},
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
    {"title":"Der Konjunktiv eins außerhalb der indirekten Rede","say":["Den Konjunktiv eins kennen Sie aus der indirekten Rede: Er sagte, er sei krank. Aber er hat noch eine zweite, ältere Funktion. Er drückt einen Wunsch, eine Aufforderung oder eine Annahme aus.","Diese Funktion ist heute selten, aber sie lebt in vielen festen Wendungen weiter. In Rezepten, in der Mathematik, in Reden, in Gebeten und in idiomatischen Ausdrücken.","Wer diese Wendungen kennt, versteht gehobene Texte besser, und kann selbst mit Stil und Humor spielen."],"ex":[["Er sagte, er sei krank.","He said he was ill."],["Es lebe das Brautpaar!","Long live the bride and groom!"]]},
    {"title":"Anweisung: man nehme","say":["In alten Rezepten und Anleitungen steht die Aufforderung im Konjunktiv eins mit man: Man nehme zwei Eier und rühre sie schaumig. Das bedeutet: Nehmen Sie zwei Eier.","Heute schreibt man Rezepte meistens im Infinitiv: Zwei Eier schaumig rühren. Aber man nehme ist bekannt und wird oft humorvoll benutzt, wie in der Hochzeitsrede: Für eine glückliche Ehe nehme man eine Portion Geduld."],"ex":[["Man nehme zwei Eier und rühre sie schaumig.","Take two eggs and beat them until fluffy."]]},
    {"title":"Annahme: gegeben sei","say":["In der Mathematik und Logik formuliert man Annahmen im Konjunktiv eins: Gegeben sei ein Kreis mit dem Radius r. Es sei x größer als null.","Das bedeutet: Nehmen wir an, es gibt einen Kreis. Auch das wird manchmal spielerisch im Alltag benutzt: Gegeben sei ein Paar, das sich noch zum Lachen bringt."],"ex":[["Gegeben sei ein Kreis mit dem Radius r.","Let there be a circle with radius r."],["Es sei x größer als null.","Let x be greater than zero."]]},
    {"title":"Wünsche und Ausrufe","say":["Feierliche Wünsche stehen im Konjunktiv eins: Es lebe die Freiheit! Es lebe das Brautpaar! Lang lebe der König!","Mit mögen: Möge es dir gut gehen. Möge euer Leben bunt bleiben. Das klingt feierlich, fast wie ein Segen.","Und viele feste Ausdrücke des Alltags sind eigentlich Konjunktiv eins, ohne dass man es merkt: Gott sei Dank. Er ruhe in Frieden. Dem sei, wie ihm wolle."],"ex":[["Es lebe die Freiheit!","Long live freedom!"],["Möge es dir gut gehen.","May you be well."],["Gott sei Dank ist nichts passiert.","Thank God nothing happened."]]},
    {"title":"Konzessive Wendungen","say":["Eine wichtige Gruppe drückt aus: egal was, egal wie. Sei es aus Angst oder aus Höflichkeit, er schwieg. Das bedeutet: Egal ob aus Angst oder aus Höflichkeit.","Koste es, was es wolle: um jeden Preis. Komme, was wolle: egal was passiert. Wie dem auch sei: egal, jedenfalls, kommen wir zurück zum Thema.","Und es sei denn, das Sie schon kennen, ist auch eine solche Wendung: außer wenn."],"ex":[["Sei es aus Angst oder aus Höflichkeit, er schwieg.","Whether out of fear or politeness, he was silent."],["Wir halten durch, komme, was wolle.","We'll hold out, come what may."],["Wie dem auch sei, wir machen weiter.","Be that as it may, we'll carry on."]]},
    {"title":"Stil und Wirkung","say":["Diese Wendungen klingen gehoben, feierlich oder altmodisch. In einer Rede, einem Essay oder mit einem Augenzwinkern im Gespräch wirken sie elegant und witzig.","Im normalen Alltag sollte man sie sparsam benutzen. Aber man muss sie verstehen, denn sie sind fester Teil der Sprache."],"ex":[["koste es, was es wolle","whatever it takes"]]}
  ],
  outro:[
    "Sehr gut! Der Konjunktiv eins lebt in festen Wendungen: man nehme in Rezepten, gegeben sei in der Mathematik, es lebe und möge für feierliche Wünsche, und sei es, komme was wolle, koste es was es wolle und wie dem auch sei für egal was.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"'Man nehme zwei Eier' ist…","o":["indirekte Rede","eine Anweisung im Konjunktiv I","Konjunktiv II"],"a":1,"why":"Rezeptsprache: Konjunktiv I als Anweisung."},
    {"q":"'koste es, was es wolle' bedeutet…","o":["es ist teuer","um jeden Preis","es ist kostenlos"],"a":1,"why":"um jeden Preis."},
    {"q":"Was brachte Simon laut Rede in die Beziehung mit?","o":["Den Humor","Die Sturheit","Die Geduld"],"a":1,"why":"Simon die Sturheit."},
    {"q":"Wie lernten sich Clara und Simon kennen?","o":["Im Regen, Simon hatte einen Schirm","Auf einer Reise","Bei der Arbeit"],"a":0,"why":"Es regnete in Strömen. Simon hatte einen Schirm."},
    {"q":"'Wie dem auch sei' bedeutet…","o":["egal, jedenfalls","wie es früher war","so wie es sein soll"],"a":0,"why":"Wie dem auch sei = be that as it may."},
    {"say":"Formulieren Sie in Rezeptsprache: Nehmen Sie zwei Eier.","de":"Man nehme zwei Eier."}
  ],
  notes:[
    ["Kurz sei sie also.","Ein Wunsch oder eine Aufforderung im Konjunktiv eins: Sie soll kurz sein."],
    ["nehme man eine Portion Geduld, zwei Löffel Humor und eine Prise Sturheit.","Rezeptsprache, hier humorvoll."],
    ["sei es Zufall gewesen oder Schicksal","Konzessiv: egal ob Zufall oder Schicksal."],
    ["koste es, was es wolle, inklusive Tabellen und Notfallplänen.","Um jeden Preis."],
    ["Wie dem auch sei: Gegeben sei ein Paar","Zwei Wendungen: egal, jedenfalls. Und eine mathematische Annahme."],
    ["Möge euer Leben so bunt bleiben wie heute.","Ein feierlicher Wunsch mit möge."]
  ]
},
{
  id:"g-c2-partizipialsaetze",
  n:2,
  level:"C2",
  kind:"grammar",
  title:"In Berlin angekommen, …: Partizipialkonstruktionen",
  en:"Participle clauses",
  topic:"Grammar · Style",
  intro:[
    "Willkommen! Heute geht es um eine Konstruktion, die Texte verdichtet und literarisch wirken lässt: den Partizipialsatz. In Berlin angekommen, suchte sie zuerst ein Café. Vor Wut zitternd, verließ er den Raum.",
    "Statt eines ganzen Nebensatzes steht nur ein Partizip mit seinen Ergänzungen. Sie hören diese Form in Literatur, Reportagen und anspruchsvollen Reden, und auf C2-Niveau sollten Sie sie selbst verwenden können.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie die wichtigen Wörter und ein Gespräch. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["In Berlin angekommen, …","Nachdem sie in Berlin angekommen war.","In Berlin angekommen, rief sie ihn an."],
    ["Vor Wut zitternd, …","Während er vor Wut zitterte.","Vor Wut zitternd, verließ er den Raum."],
    ["genau genommen","Wenn man es genau nimmt.","Genau genommen hat er recht."],
    ["offen gesagt","Um es offen zu sagen.","Offen gesagt bin ich enttäuscht."],
    ["abgesehen von","Außer.","Abgesehen vom Wetter war alles perfekt."],
    ["verglichen mit","Im Vergleich zu.","Verglichen mit letztem Jahr ist das wenig."],
    ["vorausgesetzt, …","Unter der Bedingung.","Vorausgesetzt, das Wetter hält, fahren wir."]
  ],
  scene:"Jetzt hören Sie den Anfang eines Hörbuchs. Ein Erzähler berichtet von der Ankunft einer jungen Fotografin in Lissabon. Achten Sie auf die Partizipialsätze.",
  speakers:{"A":"Erzähler","B":"Inês"},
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
    {"title":"Was ist ein Partizipialsatz?","say":["Ein Partizipialsatz ist eine verkürzte Form eines Nebensatzes. Es gibt kein Subjekt und kein konjugiertes Verb, nur ein Partizip mit seinen Ergänzungen.","Nachdem sie in Berlin angekommen war, rief sie ihn an. Wird zu: In Berlin angekommen, rief sie ihn an.","Das Subjekt des Partizipialsatzes ist immer das gleiche wie im Hauptsatz. Diese Form ist typisch für literarische Texte, gehobene Berichte und Hörbücher."],"ex":[["Nachdem sie in Berlin angekommen war, rief sie ihn an.","After she had arrived in Berlin, she called him."],["In Berlin angekommen, rief sie ihn an.","Having arrived in Berlin, she called him."]]},
    {"title":"Partizip zwei: vorher oder passiv","say":["Mit dem Partizip zwei beschreibt man etwas, das vorher passiert ist, oder einen Zustand mit passiver Bedeutung.","In Lissabon angekommen, stellte Lena fest: Der Koffer ist weg. Zuerst ist sie angekommen, dann hat sie es festgestellt.","Von der Nachricht schockiert, sagte er nichts. Er war schockiert worden, das ist passiv. Von der langen Reise erschöpft, setzte sie sich."],"ex":[["Von der Nachricht schockiert, sagte er nichts.","Shocked by the news, he said nothing."],["Von der langen Reise erschöpft, setzte sie sich.","Exhausted from the long journey, she sat down."]]},
    {"title":"Partizip eins: gleichzeitig","say":["Mit dem Partizip eins beschreibt man eine Handlung, die gleichzeitig mit dem Hauptsatz passiert, aktiv.","Vor Wut zitternd, verließ er den Raum. Er zitterte, während er den Raum verließ. Leise singend, ging sie nach Hause.","Auch Begleitumstände kann man so beschreiben: Eine ältere Frau, eine Zeitung unter dem Arm tragend, setzte sich neben sie."],"ex":[["Vor Wut zitternd, verließ er den Raum.","Trembling with rage, he left the room."],["Leise singend, ging sie nach Hause.","Singing softly, she walked home."]]},
    {"title":"Position im Satz","say":["Der Partizipialsatz kann am Anfang stehen, dann folgt direkt das Verb des Hauptsatzes: In Berlin angekommen, rief sie an.","Er kann auch nach einem Nomen stehen, wie ein Relativsatz: Die Fotos, an diesem Nachmittag aufgenommen, wurden die besten ihrer Karriere. Das bedeutet: die Fotos, die an diesem Nachmittag aufgenommen wurden.","Oder eingeschoben: Im Café, den Blick auf den Fluss gerichtet, erzählte sie von ihrer Jugend."],"ex":[["Die Fotos, an diesem Nachmittag aufgenommen, wurden berühmt.","The photos, taken that afternoon, became famous."]]},
    {"title":"Feste Partizipialwendungen","say":["Einige Partizipialsätze sind zu festen Wendungen geworden, und die hört man auch im Alltag sehr oft.","Ehrlich gesagt, offen gesagt, genau genommen, streng genommen, kurz gesagt. Abgesehen von: außer. Verglichen mit: im Vergleich zu. Vorausgesetzt: unter der Bedingung.","Bei diesen Wendungen muss das Subjekt nicht gleich sein. Ehrlich gesagt habe ich keine Lust. Abgesehen vom Wetter war alles perfekt."],"ex":[["Ehrlich gesagt habe ich keine Lust.","To be honest, I don't feel like it."],["Abgesehen vom Wetter war alles perfekt.","Apart from the weather, everything was perfect."],["Verglichen mit Berlin ist Lissabon klein.","Compared to Berlin, Lisbon is small."]]},
    {"title":"Beim Hören auflösen","say":["Wenn Sie einen Partizipialsatz hören, stellen Sie im Kopf zwei Fragen: Wer? Das ist das Subjekt des Hauptsatzes. Und wann oder wie? Partizip zwei bedeutet meistens vorher, Partizip eins bedeutet gleichzeitig.","Dann können Sie den Satz in einen normalen Nebensatz übersetzen: In Lissabon angekommen. Als sie in Lissabon angekommen war."],"ex":[["In Lissabon angekommen, … Als sie in Lissabon angekommen war, …","Having arrived in Lisbon, … When she had arrived in Lisbon, …"]]}
  ],
  outro:[
    "Sehr gut! Partizipialsätze verkürzen Nebensätze. Partizip zwei: vorher oder passiv. Partizip eins: gleichzeitig. Das Subjekt ist das gleiche wie im Hauptsatz. Und feste Wendungen wie ehrlich gesagt, genau genommen und abgesehen von hört man jeden Tag.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"'In Berlin angekommen, rief sie an' bedeutet…","o":["Während sie ankam, rief sie an.","Nachdem sie angekommen war, rief sie an.","Bevor sie ankam, rief sie an."],"a":1,"why":"Partizip II = vorher."},
    {"q":"Kürzen Sie: Während er laut lachte, kam er herein.","o":["Laut gelacht, kam er herein.","Laut lachend, kam er herein.","Laut zu lachen, kam er herein."],"a":1,"why":"Gleichzeitig: Partizip I."},
    {"q":"Was war Lenas Problem in Lissabon?","o":["Sie hatte kein Hotel","Ihr Koffer war in Frankfurt geblieben","Sie sprach kein Portugiesisch"],"a":1,"why":"Ihr Koffer war in Frankfurt geblieben."},
    {"q":"Wo hat Inês zwanzig Jahre gelebt?","o":["In Frankfurt","In Hamburg","In Berlin"],"a":1,"why":"Ich habe zwanzig Jahre in Hamburg gelebt."},
    {"q":"'Abgesehen vom Wetter' bedeutet…","o":["wegen des Wetters","außer dem Wetter","trotz des Wetters"],"a":1,"why":"abgesehen von = außer."},
    {"say":"Kürzen Sie: Nachdem sie in Berlin angekommen war, rief sie ihn an.","de":"In Berlin angekommen, rief sie ihn an."}
  ],
  notes:[
    ["In Lissabon angekommen, stellte Lena fest, dass ihr Koffer in Frankfurt geblieben war.","Partizip zwei: Zuerst ist sie angekommen."],
    ["Von der langen Reise erschöpft und den Tränen nahe, setzte sie sich auf eine Bank","Partizip zwei, passiv: Die Reise hat sie erschöpft."],
    ["eine Zeitung unter dem Arm tragend","Partizip eins: gleichzeitig."],
    ["Von so viel Freundlichkeit überrascht, nahm Lena die Einladung an.","Partizip zwei: Sie war überrascht."],
    ["Abgesehen vom verlorenen Koffer","Eine feste Wendung: außer dem Koffer."],
    ["Die Fotos, an diesem Nachmittag aufgenommen","Nach dem Nomen, wie ein Relativsatz."]
  ]
},
{
  id:"g-c2-gesprochene-syntax",
  n:4,
  level:"C2",
  kind:"grammar",
  title:"Weil, ich hatte keine Zeit: Syntax der gesprochenen Sprache",
  en:"Spoken German syntax: weil + V2, left dislocation, ellipsis, afterthoughts",
  topic:"Grammar · Spoken German",
  intro:[
    "Willkommen! Lehrbücher beschreiben meistens die geschriebene Sprache. Muttersprachler sprechen aber anders. Sie sagen: weil, ich hatte keine Zeit, mit dem Verb auf Position zwei. Oder: Der Thomas, der kommt heute nicht.",
    "Auf C2-Niveau müssen Sie diese Strukturen nicht nur verstehen, sondern bewusst entscheiden, wann sie passen. Heute lernen Sie die wichtigsten Muster der gesprochenen Syntax.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie die wichtigen Wörter und ein Gespräch. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["weil plus Verbzweitstellung","Eine Begründung als eigene Aussage, im Gespräch.","Ich komme nicht, weil, ich bin krank."],
    ["obwohl plus Verbzweitstellung","Eine nachträgliche Einschränkung.","Ich mach's, obwohl, eigentlich hab ich keine Lust."],
    ["Linksherausstellung","Das Thema vorne, dann ein Pronomen.","Der Chef, der ist heute schlecht gelaunt."],
    ["Rechtsherausstellung","Ein Nachtrag am Ende.","Der ist echt gut, der Film."],
    ["Ellipse","Bekanntes wird weggelassen.","Kommst du mit? Klar, gern."],
    ["Nachfeld","Satzteile nach der Satzklammer.","Ich hab ihn getroffen gestern im Supermarkt."]
  ],
  scene:"Jetzt hören Sie ein ganz natürliches Gespräch zwischen zwei Freundinnen, Maren und Deniz, in der Mittagspause. Achten Sie auf die Wortstellung.",
  speakers:{"A":"Maren","B":"Deniz"},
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
    {"title":"Gesprochenes und geschriebenes Deutsch","say":["Die Grammatik, die man in Kursen lernt, ist meistens die Grammatik der geschriebenen Sprache. Aber Muttersprachler sprechen anders. Nicht falsch, sondern nach eigenen Regeln.","Die gesprochene Sprache entsteht in Echtzeit. Man plant den Satz nicht ganz voraus. Man fügt etwas hinzu, korrigiert sich, lässt Bekanntes weg.","Auf C2-Niveau ist es wichtig, diese Muster zu erkennen. Sonst klingt man zwar korrekt, aber steif. Und man versteht schnelle Gespräche schlechter."],"ex":[["Ich komme nicht, weil ich total müde bin.","I'm not coming because I'm really tired."],["Ich komme nicht, weil, ich bin total müde.","I'm not coming, 'cause, I'm really tired."]]},
    {"title":"Weil und obwohl mit Verbzweitstellung","say":["Im Gespräch hört man oft weil mit dem Verb auf Position zwei: Ich komme nicht, weil, ich bin total müde. Nach weil gibt es eine kleine Pause.","Das ist keine schlechte Grammatik, sondern hat eine Funktion. Weil mit Verbzweitstellung leitet eine eigene, neue Aussage ein, oft eine Begründung für die ganze Äußerung, nicht nur für den Inhalt.","Obwohl mit Verbzweitstellung hat eine besondere Bedeutung: Es korrigiert nachträglich. Klar mach ich's. Obwohl, eigentlich hab ich keine Zeit. Man schränkt das Gesagte ein, fast wie aber.","Im Schreiben und in Prüfungen bleibt das Verb nach weil und obwohl am Ende."],"ex":[["Klar mach ich's. Obwohl, eigentlich hab ich keine Zeit.","Sure, I'll do it. Although, actually I don't have time."]]},
    {"title":"Herausstellung nach links","say":["Ein sehr häufiges Muster: Man nennt zuerst das Thema, und greift es dann mit einem Pronomen wieder auf. Der Chef, der ist heute schlecht gelaunt.","Das Thema steht außerhalb des eigentlichen Satzes, vor dem Vorfeld. Danach folgt ein Pronomen, meistens der, die oder das.","Die Funktion: Man setzt ein Thema, damit der Zuhörer weiß, worum es geht. Das hilft beim Verstehen, besonders bei einem Themenwechsel."],"ex":[["Der Chef, der ist heute schlecht gelaunt.","The boss, he's in a bad mood today."],["Die Firma, die hat ja gerade Leute entlassen.","The company, it's just laid people off."]]},
    {"title":"Herausstellung nach rechts","say":["Das Gegenteil: Man beginnt mit einem Pronomen und nennt das Nomen erst am Ende, als Nachtrag. Die ist echt gut, die Pizza hier.","Das passiert oft, wenn der Sprecher merkt, dass das Pronomen nicht ganz klar war. Oder um das Thema am Ende noch einmal zu betonen.","Der ist irgendwie komisch in letzter Zeit, der Jonas."],"ex":[["Die ist echt gut, die Pizza hier.","It's really good, the pizza here."],["Der ist komisch in letzter Zeit, der Jonas.","He's been odd lately, Jonas."]]},
    {"title":"Ellipse und Nachfeld","say":["Im Gespräch lässt man weg, was aus dem Kontext klar ist. Das nennt man Ellipse. Kommst du mit? Klar, gern. Hab ihn gesehen. Das Subjekt ich fehlt.","Und das Nachfeld wird viel freier genutzt: Hab ihn getroffen gestern, im Supermarkt. Die Zeit und der Ort kommen als Nachtrag. Geschrieben wäre es: Ich habe ihn gestern im Supermarkt getroffen.","Diese Strukturen klingen locker und natürlich. In formellen Situationen vermeidet man sie."],"ex":[["Hab ihn getroffen gestern, im Supermarkt.","Met him yesterday, at the supermarket."],["Ich habe ihn gestern im Supermarkt getroffen.","I met him yesterday at the supermarket."]]},
    {"title":"Wann was?","say":["Ein guter Sprecher auf C2-Niveau kann zwischen den Registern wechseln. Mit Freunden: locker, mit Herausstellungen und Ellipsen. Im Vortrag oder Bewerbungsgespräch: vollständige Sätze, Verb am Ende nach weil.","Und beim Hören hilft das Wissen um diese Muster: Sie wissen, dass ein Satz nach weil, mit einer Pause, eine neue Hauptaussage bringt."],"ex":[["Kann ja nicht schaden.","Can't hurt."]]}
  ],
  outro:[
    "Sehr gut! Gesprochenes Deutsch hat eigene Regeln. Weil und obwohl mit Verbzweitstellung, Herausstellung nach links und rechts, Ellipsen und ein freies Nachfeld. Locker im Gespräch, aber im Schreiben und in Prüfungen nimmt man die Standardform.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"'Weil, ich hatte keine Zeit' ist…","o":["ein Fehler in jeder Situation","typisch gesprochen, im Schriftlichen nicht Standard","formelle Schriftsprache"],"a":1,"why":"weil + V2 ist mündlich üblich."},
    {"q":"'Der Chef, der ist heute schlecht gelaunt' ist ein Beispiel für…","o":["Rechtsherausstellung","Linksherausstellung","Ellipse"],"a":1,"why":"Thema vorn, dann Pronomen."},
    {"q":"Warum hat Jonas abgesagt?","o":["Er war krank","Sein Hund war krank","Er hatte Stress in der Firma"],"a":1,"why":"Weil, sein Hund war krank."},
    {"q":"Wo hat Deniz Jonas gestern gesehen?","o":["Beim Bäcker","Im Konzert","In der Firma"],"a":0,"why":"Hab ihn gesehen gestern, beim Bäcker."},
    {"q":"Welche Funktion hat 'obwohl' + Verbzweitstellung?","o":["Eine Begründung","Eine nachträgliche Einschränkung oder Korrektur","Eine Zeitangabe"],"a":1,"why":"Obwohl, … = Korrektur."},
    {"say":"Sagen Sie mit Linksherausstellung: Der Chef ist heute schlecht gelaunt.","de":"Der Chef, der ist heute schlecht gelaunt."}
  ],
  notes:[
    ["Weil, sein Hund war krank.","Weil mit Verbzweitstellung, nach einer Pause."],
    ["Ach, der Jonas, der hat abgesagt.","Herausstellung nach links: das Thema, dann der."],
    ["Obwohl, das ist jetzt das dritte Mal.","Obwohl als nachträgliche Einschränkung."],
    ["Der ist irgendwie komisch in letzter Zeit, der Jonas.","Herausstellung nach rechts: der Jonas am Ende."],
    ["Hab ihn übrigens gesehen gestern, beim Bäcker.","Ellipse ohne ich, und Zeit und Ort im Nachfeld."],
    ["Kann ja nicht schaden.","Ellipse: Das Subjekt das fehlt."]
  ]
},
{
  id:"g-c2-modalwoerter",
  n:6,
  level:"C2",
  kind:"grammar",
  title:"Angeblich, vermutlich, zweifellos: Modalwörter",
  en:"Modal adverbs: expressing certainty, doubt and attitude",
  topic:"Grammar · Style",
  intro:[
    "Willkommen! Auf C2-Niveau geht es nicht nur darum, was Sie sagen, sondern wie sicher Sie es sagen und wie Sie dazu stehen.",
    "Modalwörter wie angeblich, vermutlich, zweifellos, offenbar, anscheinend, bedauerlicherweise und erfreulicherweise kommentieren den ganzen Satz. Ein einziges Wort zeigt, ob Sie etwas für sicher halten, ob Sie Zweifel haben, oder ob Sie sich von einer Behauptung distanzieren.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie die wichtigen Wörter und ein Gespräch. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["zweifellos, zweifelsohne","sicher","Das ist zweifellos ein Erfolg."],
    ["vermutlich, wahrscheinlich","ziemlich wahrscheinlich","Er kommt vermutlich später."],
    ["möglicherweise, vielleicht","möglich, unsicher","Möglicherweise irre ich mich."],
    ["angeblich","man behauptet es, ich zweifle","Er ist angeblich krank."],
    ["offenbar, offensichtlich","man sieht es deutlich","Offenbar hat niemand zugehört."],
    ["anscheinend, scheinbar","es wirkt so oder es wirkt nur so","Anscheinend ist er weg. Er ist nur scheinbar ruhig."],
    ["bedauerlicherweise, erfreulicherweise","Bewertung des Sprechers","Erfreulicherweise sind die Zahlen gestiegen."]
  ],
  scene:"Jetzt hören Sie einen Kommentar in einer Kultursendung über einen angeblich wiederentdeckten Brief einer berühmten Schriftstellerin. Achten Sie auf die Modalwörter.",
  speakers:{"A":"Moderator","B":"Literaturkritikerin"},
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
    {"title":"Was sind Modalwörter?","say":["Modalwörter sind Adverbien, mit denen der Sprecher seine Haltung zu einer Aussage zeigt. Wie sicher ist er? Woher hat er die Information? Wie bewertet er sie?","Er kommt. Er kommt vermutlich. Er kommt angeblich. Er kommt erfreulicherweise. Der Inhalt ist gleich, aber die Haltung ist jedes Mal anders.","Ein Test: Man kann ein Modalwort mit es ist umschreiben. Vermutlich kommt er: Es ist zu vermuten, dass er kommt."],"ex":[["Er kommt vermutlich.","He's probably coming."],["Er kommt angeblich.","He's supposedly coming."]]},
    {"title":"Die Skala der Sicherheit","say":["Wie bei den Modalverben gibt es eine Skala. Zweifellos, zweifelsohne, sicherlich: sehr sicher. Vermutlich, wahrscheinlich: ziemlich sicher. Möglicherweise, vielleicht, eventuell: unsicher.","Das ist zweifellos ein Erfolg. Er kommt vermutlich später. Möglicherweise irre ich mich.","Achtung bei sicher: Er kommt sicher bedeutet nicht hundert Prozent, sondern: Ich bin ziemlich überzeugt. Für absolute Sicherheit sagt man bestimmt oder zweifellos."],"ex":[["Das ist zweifellos ein Erfolg.","That is undoubtedly a success."],["Er kommt vermutlich später.","He'll probably come later."],["Möglicherweise irre ich mich.","I may be wrong."]]},
    {"title":"Angeblich: Distanz","say":["Angeblich bedeutet: Man behauptet es, aber ich bin skeptisch. Er ist angeblich krank. Er sagt es, oder andere sagen es, aber ich glaube es nicht ganz.","Angeblich ist also wie soll in subjektiver Bedeutung, oder wie der Konjunktiv eins, aber mit deutlicher Skepsis. In Nachrichten zeigt es: Diese Information ist nicht bestätigt."],"ex":[["Er ist angeblich krank.","He's supposedly ill."],["Ein Antiquar hat angeblich einen Brief gefunden.","An antiquarian has allegedly found a letter."]]},
    {"title":"Offenbar, anscheinend, scheinbar","say":["Diese drei Wörter klingen ähnlich, bedeuten aber Verschiedenes. Offenbar und offensichtlich: Man sieht es deutlich, es gibt klare Zeichen. Offenbar ist der Zug weg.","Anscheinend: Es sieht so aus, und es ist wahrscheinlich auch so. Anscheinend ist der Zug weg.","Scheinbar: Es sieht nur so aus, aber in Wirklichkeit ist es anders. Er ist nur scheinbar ruhig. In Wahrheit ist er nervös.","Im Alltag verwechseln auch viele Muttersprachler anscheinend und scheinbar. Aber in gutem Deutsch ist der Unterschied wichtig."],"ex":[["Anscheinend ist der Zug weg.","Apparently the train has gone."],["Er ist nur scheinbar ruhig.","He only seems calm."],["Die Handschrift ist offenbar sehr ähnlich.","The handwriting is evidently very similar."]]},
    {"title":"Bewertende Modalwörter","say":["Eine weitere Gruppe bewertet die Aussage emotional oder sachlich. Sie werden oft mit erweise gebildet: bedauerlicherweise, erfreulicherweise, überraschenderweise, bezeichnenderweise, glücklicherweise.","Bedauerlicherweise fehlt jeder Hinweis. Das bedeutet: Es fehlt jeder Hinweis, und das ist bedauerlich.","Bezeichnenderweise ist besonders interessant: Es bedeutet, dass etwas typisch und aussagekräftig ist. Bezeichnenderweise schwieg der Minister. Das sagt viel über ihn."],"ex":[["Bedauerlicherweise fehlt jeder Hinweis.","Regrettably, there is no clue at all."],["Überraschenderweise hat niemand widersprochen.","Surprisingly, nobody objected."],["Bezeichnenderweise schwieg der Minister.","Tellingly, the minister remained silent."]]}
  ],
  outro:[
    "Sehr gut! Modalwörter zeigen die Haltung des Sprechers. Zweifellos, vermutlich, möglicherweise: die Skala der Sicherheit. Angeblich: Distanz. Offenbar: klar sichtbar. Anscheinend: wahrscheinlich so. Scheinbar: nur dem Schein nach. Und mit erweise: eine Bewertung.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"'Er ist angeblich krank' bedeutet…","o":["Er ist sicher krank.","Er behauptet es, ich bin skeptisch.","Er war krank."],"a":1,"why":"angeblich = Distanz."},
    {"q":"'Er ist nur scheinbar ruhig' bedeutet…","o":["Er ist wirklich ruhig.","Er wirkt ruhig, ist es aber nicht.","Er ist wahrscheinlich ruhig."],"a":1,"why":"scheinbar = nur dem Anschein nach."},
    {"q":"Was ist sicher am Brief?","o":["Die Handschrift","Das Papier stammt aus dem 19. Jahrhundert","Er ist echt"],"a":1,"why":"Das Papier stammt zweifellos aus dem neunzehnten Jahrhundert."},
    {"q":"Wann sollen die Ergebnisse vorliegen?","o":["Voraussichtlich im Frühjahr","Nächste Woche","Nie"],"a":0,"why":"Voraussichtlich im Frühjahr."},
    {"q":"Welches Wort ist am sichersten?","o":["vermutlich","möglicherweise","zweifellos"],"a":2,"why":"zweifellos = sicher."},
    {"say":"Formulieren Sie mit erfreulicherweise: Ich finde es erfreulich, dass die Zahlen gestiegen sind.","de":"Erfreulicherweise sind die Zahlen gestiegen."}
  ],
  notes:[
    ["Ein Antiquar in Weimar hat angeblich einen unbekannten Brief einer bedeutenden Dichterin gefunden.","Angeblich: unbestätigt, mit Skepsis."],
    ["Das Papier stammt zweifellos aus dem neunzehnten Jahrhundert.","Zweifellos: sehr sicher."],
    ["Scheinbar ja. Aber eben nur scheinbar.","Scheinbar: Es sieht nur so aus."],
    ["Bedauerlicherweise fehlt jeder Hinweis darauf","Eine Bewertung: Das ist schade."],
    ["Vermutlich aber wird man erst nach einer chemischen Analyse Gewissheit haben.","Vermutlich: ziemlich sicher."],
    ["Inhaltlich passt er anscheinend in die Zeit ihrer Italienreise.","Anscheinend: Es sieht so aus, und es ist wahrscheinlich so."]
  ]
},
{
  id:"g-c2-gehobene-praep",
  n:8,
  level:"C2",
  kind:"grammar",
  title:"Angesichts, mittels, ungeachtet: gehobene Präpositionen",
  en:"Formal prepositions in written and official German",
  topic:"Grammar · Prepositions",
  intro:[
    "Willkommen! Zum Abschluss lernen Sie Präpositionen, die man fast nur in gehobener Sprache findet: in Leitartikeln, Gesetzen, wissenschaftlichen Texten und offiziellen Reden.",
    "Angesichts, mittels, zwecks, ungeachtet, kraft, zufolge, seitens, hinsichtlich, gemäß. Fast alle verlangen den Genitiv, einige auch den Dativ. Wer sie beherrscht, versteht und schreibt Deutsch auf höchstem Niveau.",
    "Zuerst erkläre ich Ihnen die Regel ganz genau, mit vielen Beispielen. Danach hören Sie die wichtigen Wörter und ein Gespräch. Hören Sie einfach zu. Am Ende kommt ein kurzes Quiz."
  ],
  vocab:[
    ["angesichts plus Genitiv","wenn man … betrachtet","Angesichts der Lage ist Eile geboten."],
    ["mittels plus Genitiv","mit Hilfe von","Die Daten wurden mittels Software analysiert."],
    ["zwecks plus Genitiv","zum Zweck von","Zwecks Prüfung bitten wir um Unterlagen."],
    ["ungeachtet plus Genitiv","trotz","Ungeachtet aller Kritik hielt er fest."],
    ["kraft plus Genitiv","aufgrund der Autorität von","Kraft seines Amtes erklärte er …"],
    ["zufolge plus Dativ, nachgestellt","nach Angaben von","Dem Bericht zufolge ist die Zahl gestiegen."],
    ["seitens plus Genitiv","von Seiten","Seitens der Regierung gab es keine Stellungnahme."],
    ["hinsichtlich, gemäß","bezüglich; entsprechend","Gemäß Paragraf drei ist das erlaubt."]
  ],
  scene:"Jetzt hören Sie den Ausschnitt einer Rede der Präsidentin eines Bundesgerichts bei einem Festakt, gefolgt von einer kurzen Reaktion. Achten Sie auf die gehobenen Präpositionen.",
  speakers:{"A":"Präsidentin","B":"Journalist"},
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
    {"title":"Die Sprache der Institutionen","say":["In Reden, Gesetzen, Gerichtsurteilen und offiziellen Berichten hört man Präpositionen, die im Alltag fast nie vorkommen: angesichts, mittels, zwecks, ungeachtet, kraft, zufolge, seitens, hinsichtlich, gemäß.","Sie machen die Sprache kompakt, sachlich und formell. Wer sie versteht, versteht die Sprache von Politik, Recht und Verwaltung.","Die meisten haben den Genitiv. Zwei wichtige Ausnahmen lernen Sie gleich."],"ex":[["Angesichts der Lage ist Eile geboten.","In view of the situation, haste is needed."]]},
    {"title":"Grund und Umstand: angesichts, ungeachtet, kraft","say":["Angesichts bedeutet: wenn man die Situation betrachtet. Angesichts der Herausforderungen unserer Zeit. Es nennt einen Umstand, der eine Reaktion verlangt.","Ungeachtet bedeutet: trotz, ohne Rücksicht auf. Ungeachtet aller Kritik hielt er an dem Plan fest.","Kraft bedeutet: aufgrund der Autorität von. Kraft seines Amtes erklärte er die Sitzung für eröffnet. Das hört man fast nur in rechtlichen und feierlichen Zusammenhängen."],"ex":[["Ungeachtet aller Kritik hielt er an dem Plan fest.","Regardless of all criticism, he stuck to the plan."],["Kraft seines Amtes erklärte er die Sitzung für eröffnet.","By virtue of his office, he declared the session open."]]},
    {"title":"Mittel und Zweck: mittels, zwecks","say":["Mittels bedeutet: mit Hilfe von. Mittels digitaler Akten werden die Verfahren beschleunigt.","Zwecks bedeutet: zum Zweck von. Zwecks besserer Zusammenarbeit. Zwecks Klärung des Sachverhalts. Das ist sehr typisch für die Verwaltungssprache.","Im Alltag sagt man einfach mit und für."],"ex":[["mittels digitaler Akten","by means of digital files"],["zwecks besserer Zusammenarbeit","for the purpose of better cooperation"]]},
    {"title":"Quelle und Seite: zufolge, gemäß, seitens","say":["Zufolge ist besonders: Es hat den Dativ, und es steht nach dem Nomen. Einer aktuellen Umfrage zufolge. Dem Bericht zufolge ist die Zahl gestiegen. Die Bedeutung ist wie laut.","Gemäß hat auch den Dativ und bedeutet: entsprechend. Gemäß unserem Grundgesetz. Gemäß Paragraf drei. Es kann vor oder nach dem Nomen stehen.","Seitens plus Genitiv bedeutet: von der Seite von. Seitens der Politik wird mehr Effizienz gefordert. Hinsichtlich plus Genitiv bedeutet: was das betrifft. Hinsichtlich der Verfahrensdauer."],"ex":[["Dem Bericht zufolge ist die Zahl gestiegen.","According to the report, the number has risen."],["Gemäß Paragraf drei ist das erlaubt.","Under section three, that is permitted."],["Seitens der Politik wird mehr Effizienz gefordert.","Politicians are demanding more efficiency."]]},
    {"title":"Stil: wann und wann nicht","say":["Diese Präpositionen gehören in formelle Texte. Im Gespräch klingen sie bürokratisch oder ironisch. Niemand sagt beim Frühstück: Zwecks Kaffeezubereitung benötige ich Wasser.","Vergleichen Sie: Wegen des Wetters fällt das Spiel aus. Das ist neutral. Angesichts der Witterung wird die Veranstaltung abgesagt. Das ist eine offizielle Mitteilung.","Ein Sprecher auf C2-Niveau wählt bewusst: in der Rede die gehobene, im Gespräch die einfache Form."],"ex":[["Wegen des Wetters fällt das Spiel aus.","The game is cancelled because of the weather."],["Angesichts der Witterung wird die Veranstaltung abgesagt.","In view of the weather, the event is cancelled."]]}
  ],
  outro:[
    "Sehr gut! Gehobene Präpositionen: angesichts, ungeachtet, kraft, mittels, zwecks, seitens und hinsichtlich mit Genitiv. Zufolge mit Dativ, nach dem Nomen. Gemäß mit Dativ. Sie gehören in Reden, Berichte und Gesetze, nicht ins Alltagsgespräch.",
    "Jetzt kommt das Quiz. Viel Erfolg!"
  ],
  quiz:[
    {"q":"'ungeachtet der Kritik' bedeutet…","o":["wegen der Kritik","trotz der Kritik","ohne Kritik"],"a":1,"why":"ungeachtet = trotz."},
    {"q":"Ergänzen Sie: Dem Bericht ___ ist die Zahl gestiegen.","o":["gemäß","zufolge","mittels"],"a":1,"why":"zufolge, nachgestellt, mit Dativ."},
    {"q":"Wie viele Bürger vertrauen laut Umfrage den Gerichten?","o":["Die Hälfte","Zwei Drittel","Drei Viertel"],"a":1,"why":"Zwei Drittel."},
    {"q":"Wie sollen die Verfahren beschleunigt werden?","o":["Mittels digitaler Akten","Mit mehr Richtern","Durch kürzere Gesetze"],"a":0,"why":"Mittels digitaler Akten."},
    {"q":"Welcher Kasus folgt auf 'angesichts'?","o":["Dativ","Akkusativ","Genitiv"],"a":2,"why":"angesichts + Genitiv."},
    {"say":"Formulieren Sie gehoben mit zufolge: Laut dem Bericht ist die Zahl gestiegen.","de":"Dem Bericht zufolge ist die Zahl gestiegen."}
  ],
  notes:[
    ["angesichts der Herausforderungen unserer Zeit","Angesichts: wenn man die Herausforderungen betrachtet."],
    ["Einer aktuellen Umfrage zufolge vertrauen zwei Drittel der Bürgerinnen und Bürger den Gerichten.","Zufolge: mit Dativ, nach dem Nomen."],
    ["Ungeachtet dieser erfreulichen Zahl dürfen wir nicht selbstgefällig werden.","Ungeachtet: trotz."],
    ["mittels digitaler Akten die Verfahren zu beschleunigen.","Mittels: mit Hilfe von."],
    ["Gemäß unserem Grundgesetz sind die Richterinnen und Richter unabhängig.","Gemäß mit Dativ: entsprechend."],
    ["Kraft dieser Unabhängigkeit tragen sie eine besondere Verantwortung.","Kraft: aufgrund von, sehr feierlich."]
  ]
}
];
if (typeof AUDIO_CLASSES !== "undefined") AUDIO_CLASSES.push(...GRAMMAR_C2);
if (typeof module !== "undefined") module.exports = GRAMMAR_C2;
