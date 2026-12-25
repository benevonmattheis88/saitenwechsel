// Der ganze Lernweg in zwölf Etappen, eine je Bund. Etappe 1 bis 10 sind ausgebaut, die übrigen sind als Vorschau angelegt.
// Eine Etappe ist etwa eine Woche, darf aber länger dauern. Die App nennt deshalb keine Wochen.
// Jede Lektion hat denselben Ablauf: warm werden, Neues, Musik machen, Ziel. "greif"/"schlag" statt linke/rechte Hand.
// Grundsatz: Eine Lektion verlangt nur, was schon dran war, und bringt höchstens eine neue Sache. tests/inhalt.test.mjs prüft das an den Riffs.
// Die id bleibt fest, auch wenn sich die Reihenfolge ändert, sonst gehen Haken verloren. echo: kurze Hörübung aus js/echo.js. youtube: mit werkzeuge/links_pruefen.mjs geprüft. sprache 'en' wird in der App gekennzeichnet.
// klang: true zeigt den Link zur Seite „Klang und Kopfhörer“ (KLANG weiter unten).
// toene: 4 oder 5 zeigt das Tonbild zum Antippen. spielen.frage, spielen.band: Werkzeuge fürs Solo aus js/werkzeuge.js
// basis: [[Lektion, was von dort gebraucht wird]], steht ab Etappe 4 oben. griffe: Griffbilder aus js/akkorde.js
export const ETAPPEN = [
  {
    etappen: [1], titel: 'Start', ziel: 'Dein erstes Riff auf einer Saite',
    lektionen: [
      {
        id: '1-1', titel: 'Deine Gitarre und du', minuten: 15, film: 'teile',
        kurz: 'Du lernst die Teile kennen, findest eine bequeme Haltung und spielst schon mit einer Band.',
        neu: [
          { titel: 'So sitzt du gut', schritte: [
            'Setz dich auf einen Stuhl ohne Armlehnen. Beide Füße stehen auf dem Boden.',
            'Leg die Gitarre mit der Einbuchtung auf den Oberschenkel auf der Seite deiner Schlaghand.',
            'Leg den Unterarm der Schlaghand locker oben auf den Korpus. Er hält die Gitarre fest.',
            'Nimm die Greifhand kurz weg. Bleibt die Gitarre liegen? Dann sitzt du richtig. Die Greifhand soll nur greifen, nicht tragen.',
            'Rücken gerade, Schultern locker. Der Hals zeigt leicht nach oben.'] },
          { titel: 'Finde die Teile', schritte: ['Zeig an deiner Gitarre auf Wirbel, Sattel, Bünde, Tonabnehmer, Steg, Regler und Buchse. Deine Gitarre kann etwas anders aussehen als im Video.',
            'Hat deine Gitarre einen Hebel am Steg? Lass ihn am Anfang weg. Er verändert die Spannung der Saiten und verstimmt sie leicht.'] },
        ],
        richtung: true,
        spielen: { text: 'Greifen musst du heute noch nichts. Schlag nur die dickste Saite an, immer wenn die Eins aufleuchtet. Beim Spielen ist sie ganz oben, am nächsten an deinem Gesicht. Dein Daumen reicht dafür.', riff: 'einton', eigenes: 'Nimm eine andere Saite, die dir dazu gefällt.' },
        ziel: 'Ich sitze bequem und finde fünf Teile an meiner Gitarre.',
        hilfe: [
          ['Die Gitarre rutscht weg.', 'Nimm den Gurt, auch im Sitzen. Stell ihn so ein, dass die Gitarre auf derselben Höhe bleibt.'],
          ['Der Hals sinkt nach unten.', 'Drück den Unterarm der Schlaghand etwas fester auf den Korpus. Manche Gitarren sind am Kopf schwer, dann hilft auch hier der Gurt.'],
          ['Alles fühlt sich komisch an.', 'Das ist am Anfang bei allen so. Es wird mit jedem Tag normaler.'],
        ],
        youtube: [
          { id: '_IakdW7QOx0', titel: 'Zwei Arten, die E-Gitarre im Sitzen zu halten', kanal: 'Matthias Koop', dauer: '4 min' },
          { id: 'Prr6UntarSU', titel: 'Gitarre lernen für Linkshänder', kanal: 'Gitarre lernen (werdemusiker.de)', dauer: '9 min' },
        ],
      },
      {
        id: '1-2', titel: 'Stimmen', minuten: 15, film: 'stimmen',
        kurz: 'Eine gestimmte Gitarre klingt sofort besser. Das Stimmen gehört ab jetzt vor jedes Üben.',
        neu: [
          { titel: 'Merk dir die Saiten', schritte: ['Von dick nach dünn: E, A, D, G, H, E. Als Merksatz: Eine alte Dame geht heute einkaufen.', 'Es gibt also zwei E-Saiten: Die dickste heißt auch tiefes E, die dünnste hohes E.'] },
          { titel: 'Stimm Saite für Saite', schritte: [
            'Mach es im Raum leise und leg das Handy nah an die Gitarre.',
            'Schalte unten das Stimmgerät ein und schlag eine einzelne Saite an.',
            'Folge der Saite bis zu ihrem Wirbel. Dreh ihn langsam und nur ein kleines Stück.',
            'Zu tief? Dreh, bis der Ton steigt und die Nadel in der Mitte steht.',
            'Zu hoch? Dreh erst etwas zu tief und dann von unten wieder hoch. So hält die Stimmung länger.'] },
          { titel: 'Mit einem Stimmgerät zum Anklemmen', schritte: ['Klemm es an den Kopf der Gitarre. Es spürt, wie das Holz schwingt, und klappt deshalb auch, wenn es laut ist. Viele Geräte zeigen für die H-Saite ein B an. Das ist die englische Schreibweise für denselben Ton.'] },
        ],
        achtung: 'Wird der Ton viel zu hoch, dreh sofort zurück. Zu straffe Saiten können reißen. Halt dein Gesicht beim Stimmen nicht direkt über die Saiten.',
        werkzeug: 'stimmen',
        spielen: { text: 'Spiel wieder mit der Band. Hörst du, wie gut die gestimmte Saite dazu passt?', riff: 'einton', eigenes: 'Schlag alle sechs Saiten nacheinander an, von dick nach dünn und zurück.' },
        ziel: 'Alle sechs Saiten stehen in der Mitte.',
        hilfe: [
          ['Die Nadel springt hin und her.', 'Halt die anderen Saiten mit der Hand still und schlag die Saite einmal sanft an. Geh mit dem Handy näher heran.'],
          ['Die Nadel zeigt eine falsche Saite an.', 'Tippe die Saite an, die du stimmen willst. Dann hört das Stimmgerät nur auf diese.'],
          ['Ich drehe, aber der Ton ändert sich nicht.', 'Wahrscheinlich drehst du am falschen Wirbel. Fahr mit dem Finger an der Saite entlang bis zum Kopf.'],
          ['Die Saiten verstimmen sich immer wieder.', 'Neue Saiten dehnen sich ein paar Tage lang. Einfach öfter nachstimmen.'],
        ],
        youtube: [
          { id: 'jNSdVcOAJKM', titel: 'E-Gitarre stimmen mit Stimmgerät', kanal: 'Jimmy! Der Gitarren-Chef', dauer: '5 min' },
          { id: 'fk4PkYxC6HA', titel: 'Deine Gitarre richtig stimmen', kanal: 'Gitarrenspielerpunktcom', dauer: '7 min' },
        ],
      },
      {
        id: '1-3', titel: 'Verstärker und Plektrum', minuten: 20, film: 'anschlag',
        kurz: 'Heute wird es elektrisch. Du schließt den Verstärker an und schlägst mit dem Plektrum im Takt an.',
        neu: [
          { titel: 'Verstärker einschalten', schritte: [
            'Dreh die Lautstärke am Verstärker ganz auf null. Der Regler heißt meist Volume oder Master.',
            'Steck das Kabel in die Buchse deiner Gitarre und in den Eingang des Verstärkers. Er heißt oft Input.',
            'Schalte den Verstärker ein. Dreh den Lautstärkeregler an der Gitarre ganz auf.',
            'Steck den Kopfhörer in seine Buchse am Verstärker, aber setz ihn noch nicht auf. Dreh die Lautstärke langsam hoch, bis du die Gitarre leise hörst. Setz ihn erst dann auf.',
            'Für einen klaren Klang: Bass, Middle und Treble auf die Mitte, Gain niedrig. Gibt es einen Schalter für Overdrive, bleibt er aus.',
            'Hat deine Gitarre einen Schalter für den Klang? Stell ihn zum Steg hin. Das klingt hell und passt gut zu Rock.',
            'Am Ende: Lautstärke auf null, ausschalten, dann erst das Kabel ziehen.'] },
          { titel: 'Plektrum halten', schritte: [
            'Krümm den Zeigefinger deiner Schlaghand. Leg das Plektrum seitlich auf das vorderste Glied, die Spitze zeigt zu den Saiten.',
            'Leg den Daumen flach darauf. Etwa ein halber Zentimeter schaut heraus.',
            'Halt es locker. So fest, dass es nicht wegfliegt, aber ohne zu verkrampfen.',
            'Schlag nach unten an, Richtung Boden. Die Bewegung kommt aus dem Handgelenk.'] },
        ],
        achtung: 'Laute Kopfhörer schaden den Ohren, und zwar bleibend. Fang immer leise an.',
        klang: true,
        werkzeug: 'metronom', tempo: 60,
        spielen: { text: 'Lass den Motor laufen: Bei jeder Zahl schlägst du die dickste Saite einmal nach unten an. Die Greifhand hat noch Pause.', riff: 'motor', eigenes: 'Spiel erst ganz leise und werde immer lauter. Danach umgekehrt.' },
        ziel: 'Ich schaffe 16 gleichmäßige Abschläge mit dem Metronom.',
        hilfe: [
          ['Es kommt kein Ton.', 'Prüf der Reihe nach: Kabel ganz drin? Lautstärke an der Gitarre auf? Lautstärke und Gain am Verstärker auf? Steckt noch ein Kopfhörer? Dann ist der Lautsprecher meist stumm.'],
          ['Es brummt.', 'Etwas Brummen ist normal. Geh vom Fernseher und von Ladegeräten weg und dreh den Gain zurück.'],
          ['Das Plektrum dreht sich weg.', 'Das passiert allen. Schieb es zurecht und spiel weiter. Ein dünnes Plektrum ist am Anfang leichter.'],
          ['Mit Kopfhörer höre ich das Handy nicht.', 'Viele Verstärker haben einen Eingang für Musik, oft AUX genannt, oder Bluetooth. Dann kommt das Handy mit auf den Kopfhörer. Wie das geht, steht bei den Werkzeugen unter „Klang und Kopfhörer“. Sonst leg ein Ohr frei.'],
        ],
        youtube: [
          { id: 'tzzy1CYEm8s', titel: 'Das Plektrum richtig halten, drei Tipps', kanal: 'Matthias Koop', dauer: '5 min' },
          { id: 'LJkEL_H5ido', titel: 'E-Gitarrenverstärker richtig einstellen', kanal: 'session', dauer: '9 min' },
        ],
      },
      {
        id: '1-6', titel: 'Dein erster Griff', minuten: 15, film: 'erstergriff',
        kurz: 'Heute drückst du zum ersten Mal eine Saite herunter. Ein Finger, eine Saite, ein Ton. Mehr nicht.',
        neu: [
          { titel: 'Finde die Stelle', schritte: [
            'Beim Spielen ist die dickste Saite ganz oben, am nächsten an deinem Gesicht.',
            'Die Metallstäbchen teilen den Hals in Felder. Ein Feld heißt Bund.',
            'Zähl vom Kopf der Gitarre aus: erstes Feld, zweites Feld, drittes Feld. Im dritten sitzt meist ein Punkt.'] },
          { titel: 'So greifst du', schritte: [
            'Leg den Daumen der Greifhand hinten an den Hals, etwa in die Mitte. Er drückt nur leicht dagegen.',
            'Die Finger kommen von unten um den Hals herum nach vorn. Zwischen Hals und Handfläche bleibt Luft.',
            'Setz den Zeigefinger mit der Kuppe auf die dickste Saite, ins dritte Feld. Er macht einen Bogen und liegt nicht flach.',
            'Rück ihn dicht an das Stäbchen, das näher am Korpus ist. Aber nicht darauf.',
            'Drück die Saite herunter, bis sie das Stäbchen berührt. Halt sie unten.',
            'Schlag jetzt mit der anderen Hand nur diese Saite an. Das ist dein erster gegriffener Ton!'] },
          { titel: 'Leer oder gegriffen', schritte: ['Heb den Finger ab und schlag wieder an. Ohne Finger klingt die Saite tiefer. Das heißt „leere Saite“. Mach es ein paarmal im Wechsel, ganz ohne Takt.'] },
        ],
        achtung: 'Die Fingerkuppen tun am Anfang etwas weh. Das ist normal. Mach nach ein paar Minuten eine Pause.',
        spielen: { text: 'Bei „Ampel“ wechselst du zwischen leer und gegriffen. Geh es zuerst Schritt für Schritt durch und tippe weiter, wenn der Ton geklappt hat. Danach kannst du es im Takt probieren.', riff: 'ersterton', eigenes: 'Such dir ein anderes Feld für den Zeigefinger. Wie klingt es dort?' },
        ziel: 'Ich greife den dritten Bund auf der dicksten Saite, und der Ton klingt.',
        hilfe: [
          ['Ich weiß nicht, ob ich im richtigen Feld bin.', 'Tippe unten auf „Anhören“ und vergleiche. Klingt dein Ton genauso hoch? Dann stimmt es. Sonst zähl noch einmal vom Kopf aus.'],
          ['Der Ton schnarrt.', 'Rück mit dem Finger näher an das Stäbchen zum Korpus hin. Oft reicht das schon. Sonst drück ein wenig fester.'],
          ['Der Ton klingt dumpf.', 'Du sitzt vielleicht genau auf dem Stäbchen, oder du drückst noch nicht fest genug.'],
          ['Ich komme nicht bis zur dicksten Saite.', 'Schieb das Handgelenk etwas nach vorn, vom Hals weg, und den Daumen hinten ein Stück tiefer. Dann reicht der Finger weiter herum.'],
          ['Welche Hand ist die Greifhand?', 'Die Hand am Hals der Gitarre. Die andere ist die Schlaghand, sie zupft oder schlägt über dem Korpus an.'],
        ],
        youtube: [
          { id: 'VagI1yMPPoo', titel: 'So hältst du die Greifhand, mit echter Hand gezeigt', kanal: 'Sebastian Bluschke', dauer: '9 min' },
          { id: 'AsrXkC1qsUM', titel: 'Wie die Finger beim Greifen stehen', kanal: 'music2me', dauer: '18 min' },
        ],
      },
      {
        id: '1-4', titel: 'Tabs lesen', minuten: 15, film: 'tabs',
        kurz: 'Ein Tab sagt dir, welche Saite du in welchem Bund greifst. Damit kannst du fast jedes Lied nachspielen, ganz ohne Noten.',
        neu: [
          { titel: 'So liest du einen Tab', schritte: [
            'Jede Linie ist eine Saite. Die unterste Linie ist deine dickste Saite.',
            'Die Zahl nennt den Bund, also das Feld. Sie sagt nicht, welchen Finger du nimmst.',
            'Eine 3 auf der untersten Linie kennst du schon: dickste Saite, dritter Bund. Das ist der Ton aus „Dein erster Griff“.',
            'Eine 0 heißt: Kein Finger drückt. Du schlägst die Saite leer an.',
            'Lies von links nach rechts.'] },
        ],
        werkzeug: 'quiz',
        spielen: { text: '„Taschenlampe“ ist dein erstes Riff, also eine kurze Melodie, die sich wiederholt. Du brauchst nur den Zeigefinger und zwei Töne, die du schon kennst: leer und dritter Bund. Geh zuerst Schritt für Schritt.', riff: 'taschenlampe', eigenes: 'Denk dir eine eigene Reihe aus 0 und 3 aus und schreib sie als Tab auf.' },
        ziel: 'Ich habe fünf Tabs richtig gelesen.',
        hilfe: [
          ['Der Ton schnarrt.', 'Rück mit dem Finger näher ans Bundstäbchen. Oft reicht das schon. Sonst drück ein wenig fester.'],
          ['Der Ton klingt dumpf.', 'Du sitzt vielleicht genau auf dem Stäbchen, oder ein anderer Finger berührt die Saite.'],
          ['Oben und unten verwirren mich.', 'Beug dich über die Gitarre und schau darauf. Die dicke Saite ist dir am nächsten, also unten. Genau so ist es im Tab.'],
          ['Meine Fingerkuppen tun weh.', 'Das ist am Anfang normal und geht nach ein paar Wochen weg. Mach eine Pause und üb lieber öfter kurz.'],
        ],
        youtube: [
          { id: '7WFdQPe844Q', titel: 'Tabs richtig lesen, kurz erklärt', kanal: 'Fingerfux', dauer: '1 min' },
          { id: 'ci40wBEKLp4', titel: 'Tabs lesen lernen', kanal: 'music2me', dauer: '3 min' },
        ],
      },
      {
        id: '1-5', titel: 'Ein Riff mit zwei Fingern', minuten: 20, film: 'riff',
        kurz: 'Das Riff heißt „Nebelmaschine“. Du bleibst auf der dicksten Saite, aber ein zweiter Finger kommt dazu.',
        neu: [
          { titel: 'Der Ringfinger kommt dazu', schritte: [
            'Greif mit dem Zeigefinger den dritten Bund, wie du es kennst. Schlag an.',
            'Lass den Zeigefinger liegen. Setz den Ringfinger auf dieselbe Saite in den fünften Bund, wieder dicht ans Stäbchen. Schlag an.',
            'Heb nur den Ringfinger ab. Jetzt klingt wieder der dritte Bund.',
            'Wechsle ein paarmal hin und her, ganz ohne Takt.'] },
          { titel: 'Bau es in kleinen Stücken auf', schritte: [
            'Geh das Riff einmal Schritt für Schritt durch. Die App wartet, bis du weitertippst.',
            'Schalte dann auf „Im Takt“ und spiel nur Takt 1 und 2. Wiederhole sie, bis du nicht mehr nachdenken musst.',
            'Dann kommen Takt 3 und 4 dazu.',
            'Klappt es dreimal hintereinander, stell das Tempo um fünf höher.'] },
        ],
        werkzeug: 'riff',
        spielen: { text: 'Klappt es im Takt? Dann schalte oben die Gitarre aus dem Handy aus. Jetzt bist du die Gitarre in der Band.', riff: 'nebelmaschine', eigenes: 'Erfinde ein eigenes Riff aus 0, 3 und 5. Gib ihm einen Namen.' },
        ziel: 'Ich spiele „Nebelmaschine“ zweimal hintereinander mit Schlagzeug.',
        hilfe: [
          ['Ich komme nicht hinterher.', 'Geh zurück zu „Schritt für Schritt“. Dort gibt es keinen Takt. Danach stell das Tempo auf 45.'],
          ['Der Ringfinger kommt nicht hin.', 'Lass den Zeigefinger los und rutsch mit der ganzen Hand hoch. Du kannst am Anfang auch beide Töne mit dem Zeigefinger greifen.'],
          ['Andere Saiten klingen mit.', 'Lass die Finger der Greifhand flach und locker auf den dünneren Saiten liegen, ohne zu drücken. Dann bleiben sie still.'],
        ],
        youtube: [
          { id: 'tOrKqpeVRZY', titel: 'Einfaches Riff nur auf der E-Saite', kanal: 'Matthias Koop', dauer: '4 min' },
          { id: 'Q5YMQshJ6jk', titel: 'Wenn du mehr willst: zwei Riffs auf der A-Saite', kanal: 'Matthias Koop', dauer: '9 min' },
        ],
      },
    ],
  },
  {
    etappen: [2], titel: 'Riffs', ziel: 'Ein Riff auf zwei Saiten',
    lektionen: [
      {
        id: '2-1', titel: 'Sauber greifen', minuten: 15, film: 'greifen',
        kurz: 'Ein klarer Ton braucht wenig Kraft. Es kommt darauf an, wo dein Finger sitzt.',
        neu: [
          { titel: 'Finde die beste Stelle', schritte: [
            'Greif auf der tiefen E-Saite den fünften Bund mit dem Zeigefinger, erst weit weg vom Bundstäbchen. Schlag an und hör hin.',
            'Rück Stück für Stück näher ans Stäbchen. Ab wann klingt es klar?',
            'Bleib dort, direkt neben dem Stäbchen, aber nicht darauf.'] },
          { titel: 'Finde die kleinste Kraft', schritte: [
            'Leg den Finger nur auf die Saite, ohne zu drücken. Schlag an: Es klingt dumpf.',
            'Drück bei jedem Anschlag ein kleines bisschen fester.',
            'Sobald der Ton klar ist, hör auf fester zu drücken. Mehr brauchst du nie.',
            'Mach dasselbe mit dem Ringfinger.'] },
        ],
        achtung: 'Verkrampft die Hand oder tut das Handgelenk weh, mach eine Pause und schüttle die Hand aus.',
        spielen: { text: 'Bei „Riesenschritte“ hast du für jeden Ton viel Zeit. Hör bei jedem hin: Klingt er klar, bis der nächste kommt?', riff: 'riesenschritte', eigenes: 'Spiel dasselbe auf der A-Saite. Das ist die zweite von dick nach dünn.' },
        ziel: 'Fünf Töne hintereinander klingen klar.',
        hilfe: [
          ['Es schnarrt, obwohl ich richtig sitze.', 'Schau, ob der Finger beim Anschlagen wegrutscht. Schlag auch etwas sanfter an. Schnarrt es an einer Stelle immer, kann ein Musikgeschäft die Gitarre einstellen.'],
          ['Ich muss richtig fest drücken.', 'Prüf zuerst, ob du direkt neben dem Stäbchen sitzt. Dünnere Saiten oder eine bessere Einstellung helfen auch. Deine Hand muss sich nicht quälen.'],
          ['Der Finger knickt vorne ein.', 'Halt ihn rund, als würdest du einen kleinen Ball halten, und drück mit der Kuppe. Das wird mit der Zeit von allein stabiler.'],
        ],
        youtube: [
          { id: 'zkbWA9lEirI', titel: 'Fünf Tipps gegen schnarrende Saiten', kanal: 'Guitarschool - Gitarre lernen', dauer: '3 min' },
          { id: 'Hln77BGtMck', titel: 'Sechs häufige Fehler der Greifhand', kanal: 'Fingerstyle Gitarre Lernen', dauer: '10 min' },
        ],
      },
      {
        id: '2-2', titel: 'Der Puls', minuten: 20, film: 'puls',
        kurz: 'Fast jeder Song hat einen Puls. Dein Fuß klopft ihn, deine Schlaghand spielt dazu.',
        neu: [
          { titel: 'Erst ohne Gitarre', schritte: [
            'Mach ein Lied an, das du magst, und klopf mit dem Fuß mit. Das ist der Puls.',
            'Zähl laut dazu: eins, zwei, drei, vier. Und wieder von vorn.',
            'Sag jetzt zwischen den Zahlen „und“. Der Fuß klopft nur bei den Zahlen.'] },
          { titel: 'Jetzt mit Gitarre', schritte: [
            'Viertel: Schlag die tiefe E-Saite bei jeder Zahl einmal an.',
            'Achtel: Schlag bei jeder Zahl und bei jedem „und“ an. Immer nach unten.',
            'Wechsle: einen Takt Viertel, einen Takt Achtel. Der Fuß bleibt dabei immer gleich.'] },
        ],
        werkzeug: 'metronom', tempo: 60,
        echo: { id: 'rhythmus', text: 'Jetzt sind deine Ohren dran. Die App spielt einen Takt, du spielst ihn nach. Erst danach schaust du auf den Tab. Soll das Handy dir sagen, ob es stimmt? Dann schalte „Das Handy hört zu“ ein.' },
        spielen: { text: '„Herzschlag“ mischt beides: eins, zwei, drei und vier. Im Tab steht das Plus für „und“.', riff: 'herzschlag', eigenes: 'Setz die Achtel an eine andere Stelle, zum Beispiel auf die Eins.' },
        ziel: 'Ich spiele „Herzschlag“ einmal ganz durch und zähle laut mit.',
        hilfe: [
          ['Zählen und spielen gleichzeitig klappt nicht.', 'Das ist wirklich schwer. Klatsch den Rhythmus zuerst und zähl dazu. Nimm die Gitarre erst, wenn das sitzt.'],
          ['Mein Fuß spielt den Rhythmus der Hand mit.', 'Fang mit Vierteln an, da machen Fuß und Hand dasselbe. Schalte dann die Achtel langsam dazu.'],
          ['Bei den Achteln werde ich schneller.', 'Das passiert fast allen. Stell das Tempo auf 50 und mach kleine Bewegungen aus dem Handgelenk.'],
        ],
        youtube: [
          { id: 'HfSyYiiEZiQ', titel: 'Rhythmus laut mitzählen', kanal: 'Gitarre lernen (werdemusiker.de)', dauer: '7 min' },
          { id: 'XtvVjlVT_aw', titel: 'Rhythmus auf der Gitarre lernen', kanal: 'GitarrenTunes', dauer: '10 min' },
        ],
      },
      {
        id: '2-4', titel: 'Saitenwechsel', minuten: 20, film: 'saitenwechsel',
        kurz: 'Der Name der App ist heute dein Thema: von einer Saite zur nächsten, ohne Matsch.',
        neu: [
          { titel: 'Kurzer Weg', schritte: [
            'Schlag viermal das tiefe E an, dann viermal die A-Saite. Beide bleiben leer, du greifst also nichts.',
            'Lass das Plektrum nah an den Saiten. Es muss nur ein kleines Stück weiter.',
            'Versuch es ohne hinzuschauen.'] },
          { titel: 'Stille Saiten', schritte: [
            'Leg die Finger der Greifhand flach auf alle Saiten, ohne zu drücken. Schlag an: Es macht nur „tschk“. So stoppst du Saiten.',
            'Schlag das tiefe E an und lass es klingen. Berühr es dann mit der Greifhand. Sofort ist es still.',
            'Jetzt zusammen: tiefes E anschlagen, berühren, A-Saite anschlagen.'] },
        ],
        echo: { id: 'leer', text: 'Tief oder hoch? Die App spielt einen Takt auf zwei leeren Saiten, du spielst ihn nach.' },
        spielen: { text: 'Bei „Pingpong“ springt der Ton hin und her. In Takt 3 geht es am schnellsten.', riff: 'pingpong', eigenes: 'Spiel Pingpong mit zwei anderen Saiten, zum Beispiel A und D.' },
        ziel: 'Ich spiele „Pingpong“ und treffe immer die richtige Saite.',
        hilfe: [
          ['Ich treffe die falsche Saite.', 'Leg den Handballen der Schlaghand ganz leicht auf den Steg. Von dort findest du die Saiten auch ohne hinzuschauen.'],
          ['Das Plektrum bleibt hängen.', 'Nur die Spitze soll die Saite berühren. Halt es etwas kürzer und geh nicht so tief zwischen die Saiten.'],
          ['Es brummt alles durcheinander.', 'Stell den Verstärker auf klaren Klang, also Overdrive aus und Gain niedrig. Üb dann zuerst nur das Stoppen, ganz ohne Takt.'],
        ],
        youtube: [
          { id: 'XVT7CQ3IQkg', titel: 'Wenn du die Saiten nicht triffst', kanal: 'Bernd Kiltz - Gitarrenvideos', dauer: '8 min' },
          { id: '6qyRsaYCOvw', titel: 'Die richtigen Saiten treffen', kanal: 'Fingerfux', dauer: '17 min' },
        ],
      },
      {
        id: '2-3', titel: 'Vier Finger', minuten: 15, film: 'vierfinger',
        kurz: 'Jeder Finger bekommt seinen eigenen Bund. So kommst du an viele Töne, ohne die Hand zu bewegen.',
        neu: [
          { titel: 'Ein Finger pro Bund', schritte: [
            'Such den fünften Bund. Dort sitzt meist ein Punkt. So weit oben liegen die Bünde enger zusammen als am Sattel, das ist leichter.',
            'Zeigefinger in den fünften Bund, Mittelfinger in den sechsten, Ringfinger in den siebten, kleiner Finger in den achten.',
            'Geh Ton für Ton hoch. Lass dabei die Finger liegen, die schon greifen. Dann ist der kleine Finger nicht allein.',
            'Geh wieder herunter und heb einen Finger nach dem anderen ab. Heb sie nur ein kleines Stück.'] },
          { titel: 'Zahlen in den Punkten', schritte: [
            'Ab jetzt stehen in den Punkten auf dem Griffbrett Zahlen. Sie nennen den Finger: 1 Zeigefinger, 2 Mittelfinger, 3 Ringfinger, 4 kleiner Finger.',
            'Im Tab nennt die Zahl weiter den Bund. Merk dir: Tab gleich Bund, Punkt gleich Finger.'] },
        ],
        achtung: 'Schmerzt die Hand, hör auf und schüttle sie aus. Zwei Minuten am Tag reichen für diese Übung völlig.',
        spielen: { text: '„Treppenhaus“ ist eine Übung und kein Hit. Aber sie macht deine Finger schnell. Stell das Tempo ruhig auf 50.', riff: 'treppenhaus', eigenes: 'Erfinde eine andere Reihenfolge, zum Beispiel 5, 7, 6, 8.' },
        ziel: 'Ich spiele die Treppe auf einer Saite hoch und runter, mit allen vier Fingern.',
        hilfe: [
          ['Der kleine Finger ist viel zu schwach.', 'Das ist bei allen so. Lass die anderen drei Finger liegen, während er greift. In ein paar Wochen merkst du den Unterschied.'],
          ['Die Finger kommen nicht so weit auseinander.', 'Setz sie nacheinander und lass den vorherigen Finger los. Du kannst auch erst ab dem siebten Bund üben, da ist es noch enger.'],
          ['Meine Finger fliegen weit weg von der Saite.', 'Spiel im Zeitlupentempo und schau dabei auf die Finger. Sie sollen knapp über der Saite warten.'],
        ],
        youtube: [
          { id: 'iCbSgpgx0tg', titel: 'Übung für die Greifhand', kanal: 'Fingerstyle Gitarre Lernen', dauer: '8 min' },
        ],
      },
      {
        id: '2-5', titel: 'Riff auf zwei Saiten', minuten: 20, film: 'riff2',
        kurz: 'Das Riff heißt „Kellerlicht“. Alles aus dieser Etappe steckt darin.',
        neu: [
          { titel: 'Bau es in kleinen Stücken auf', schritte: [
            'Klatsch zuerst den Rhythmus von Takt 1: eins, zwei und drei, vier.',
            'Zeigefinger: A-Saite, zweiter Bund. Mittelfinger: tiefe E-Saite, dritter Bund.',
            'Spiel Takt 1 und 2 langsam, bis du nicht mehr nachdenken musst.',
            'Takt 3 ist wie Takt 1. Nur Takt 4 ist anders. Üb ihn einzeln.',
            'Klappt es dreimal hintereinander, stell das Tempo um fünf höher.'] },
        ],
        werkzeug: 'riff',
        spielen: { text: 'Schalte das Schlagzeug ein und die Gitarre aus dem Handy aus. Jetzt bist du dran.', riff: 'kellerlicht', eigenes: 'Erfinde ein eigenes Ende für Takt 4.' },
        ziel: 'Ich spiele „Kellerlicht“ zweimal hintereinander mit Schlagzeug.',
        hilfe: [
          ['Bei den zwei schnellen Tönen komme ich raus.', 'Zähl laut „zwei und“ und spiel genau diese beiden Töne dazu. Sonst nichts. Dann kommt der Rest wieder dazu.'],
          ['Die tiefe E-Saite klingt immer weiter.', 'Berühr sie leicht, sobald du auf der A-Saite spielst. Das geht mit der Spitze des Zeigefingers.'],
          ['Takt 4 klappt nie.', 'Spiel nur Takt 4, ganz ohne Schlagzeug. Danach die letzten beiden Töne von Takt 3 und gleich weiter in Takt 4.'],
        ],
        youtube: [
          { id: 'QrhQ0J4vfs4', titel: 'Riffs für Anfänger', kanal: 'Guitar Master Plan', dauer: '5 min' },
        ],
      },
    ],
  },
  {
    etappen: [3], titel: 'Dein erster Song', ziel: 'Das Riff von „Seven Nation Army“',
    lektionen: [
      {
        id: '3-1', titel: 'Den Hals hinauf', minuten: 20, film: 'lage',
        kurz: 'Heute wandert deine ganze Hand. Das brauchst du für „Seven Nation Army“.',
        neu: [
          { titel: 'So rutschst du', schritte: [
            'Greif auf der A-Saite den zweiten Bund mit dem Zeigefinger und schlag an.',
            'Schau zum fünften Bund, bevor du dich bewegst.',
            'Nimm den Druck weg, aber bleib leicht auf der Saite. Rutsch hinüber. Der Daumen wandert locker mit.',
            'Drück wieder und schlag an. Dann zurück.',
            'Nimm nun auch den siebten Bund dazu.',
            'Klappt das? Dann rutsch vom siebten einmal bis in den zehnten Bund, eins über dem Punkt bei neun. Diesen weiten Sprung brauchst du bald.'] },
          { titel: 'Finde die Bünde schneller', schritte: ['Viele Gitarren haben kleine Punkte oben auf der Kante des Halses, genau in deinem Blick. Sie sitzen meist bei 3, 5, 7 und 9. Schau, ob deine auch welche hat.'] },
        ],
        echo: { id: 'drei', text: 'So lernen viele Gitarristen ihre Songs: zuhören, suchen, nachspielen. Falsche Töne gehören beim Suchen dazu.' },
        spielen: { text: '„Fahrstuhl“ hat nur drei verschiedene Töne, und jeder klingt lang. So hast du Zeit zum Rutschen. Alles geht mit dem Zeigefinger.', riff: 'fahrstuhl', eigenes: 'Erfinde eine eigene Fahrt mit drei Bünden. Wo hält dein Fahrstuhl?' },
        ziel: 'Ich treffe den fünften und den siebten Bund, ohne vorher zu zählen.',
        hilfe: [
          ['Ich lande im falschen Bund.', 'Schau schon hin, solange der alte Ton noch klingt. Nicht auf den Finger schauen, sondern auf das Ziel.'],
          ['Beim Rutschen quietscht es.', 'Nimm mehr Druck weg. Ein bisschen Quietschen ist normal und auf vielen Aufnahmen zu hören.'],
          ['Meine Hand klebt am Hals.', 'Wasch dir die Hände und trockne sie gut ab. Und schau, ob der Daumen zu fest drückt.'],
        ],
        youtube: [
          { id: 'lKGH7BbV7ug', titel: 'Vier Tipps zum Verschieben der Hand', kanal: 'classical guitar flow', dauer: '10 min' },
        ],
      },
      {
        id: '3-2', titel: 'Lang und kurz', minuten: 20, film: 'punktiert', warm: '2-2',
        kurz: 'Ein langer Ton, ein kurzer hinterher. Dieser Rhythmus macht viele Riffs spannend.',
        neu: [
          { titel: 'Erst klatschen', schritte: [
            'Zähl laut: eins und zwei und drei und vier und.',
            'Klatsch nur auf die Eins und auf das „und“ nach der Zwei.',
            'Klatsch jetzt auch auf die Drei und auf die Vier.'] },
          { titel: 'Dann spielen', schritte: [
            'Spiel dasselbe auf der leeren A-Saite. Der erste Ton klingt weiter, bis der kurze kommt.',
            'Der kurze Ton ist gleich vorbei. Danach kommt sofort die Drei.',
            'Der Fuß klopft die ganze Zeit gleichmäßig weiter.'] },
        ],
        echo: { id: 'punktiert', text: 'Lang oder kurz? Hör dir den Takt an und spiel ihn nach.' },
        spielen: { text: '„Stolperstein“ ist nur Rhythmus auf einer Saite. Zähl die Achtel innerlich mit.', riff: 'stolperstein', eigenes: 'Such dir einen Bund aus und spiel den Rhythmus dort.' },
        ziel: 'Ich spiele „Stolperstein“ zweimal hintereinander, ohne aus dem Takt zu kommen.',
        hilfe: [
          ['Der kurze Ton kommt immer zu früh.', 'Das ist der häufigste Fehler. Sag laut „eins und zwei UND“ und spiel erst beim lauten UND.'],
          ['Beim Schlagzeug verliere ich den Anfang.', 'Die Eins erkennst du am tiefen Schlag der Bassdrum. Hör zuerst einen Durchgang nur zu.'],
          ['Ich kann nicht zählen und spielen.', 'Lass das Handy zuerst mitspielen und klatsch dazu. Dann ohne Handy klatschen, dann die Gitarre.'],
        ],
        youtube: [
          { id: 'lGYIcMoE6aw', titel: 'Punktierte Noten verstehen', kanal: 'Richard Filz', dauer: '7 min' },
        ],
      },
      {
        id: '3-3', titel: 'Riff mit Sprung', minuten: 20, film: 'riff3',
        kurz: '„Straßenlaterne“ verbindet beides: Die Hand wandert, und den Rhythmus kennst du schon.',
        neu: [
          { titel: 'Rhythmus kennst du, jetzt die Töne', schritte: [
            'Der Rhythmus ist fast derselbe wie bei „Stolperstein“. Klatsch ihn einmal zum Aufwärmen.',
            'Zeigefinger in den dritten Bund der A-Saite, dann rutscht er in den fünften. Der Ringfinger greift den siebten.',
            'Üb zuerst nur den Sprung vom dritten in den fünften Bund.',
            'Spiel Takt 1 und 2, dann Takt 3 und 4. Am Schluss alles.'] },
        ],
        werkzeug: 'riff',
        spielen: { text: 'Schalte die Gitarre aus dem Handy aus und spiel mit dem Schlagzeug.', riff: 'strassenlaterne', eigenes: 'Spiel es einmal ganz leise wie ein Geheimnis und einmal laut wie auf der Bühne.' },
        ziel: 'Ich spiele „Straßenlaterne“ einmal ganz durch, mit Schlagzeug.',
        hilfe: [
          ['Beim Rutschen komme ich zu spät.', 'Stell das Tempo auf 50. Lös den Finger einen kleinen Moment früher, das hört niemand.'],
          ['Der Ringfinger kommt nicht in den siebten Bund.', 'Rutsch auch dorthin mit dem Zeigefinger. Das ist genauso richtig.'],
          ['Der Schluss klingt nicht sauber.', 'Vor der leeren Saite muss der Finger ganz weg sein. Heb ihn gerade nach oben ab.'],
        ],
        youtube: [
          { id: 'P5rlz2j_VHo', titel: 'Vorbereitung auf „Seven Nation Army“', kanal: 'Gitarre lernen (werdemusiker.de)', dauer: '6 min' },
        ],
      },
      {
        id: '3-4', titel: 'Seven Nation Army', minuten: 20, film: 'ueben',
        kurz: 'Dein erster echter Song, von den White Stripes. Das Riff liegt ganz auf der A-Saite, ein einziger Finger genügt.',
        neu: [
          { titel: 'So gehst du vor', schritte: [
            'Hör dir den Song zweimal an, ohne Gitarre. Klopf den Puls mit und summ das Riff.',
            'Öffne unten eins der YouTube-Videos. Dort siehst du jeden Ton. Es geht im siebten Bund der A-Saite los.',
            'Schreib dir das Riff als Tab auf Papier. So merkst du es dir schneller.',
            'Teil es in zwei Hälften. Üb die erste, bis sie dreimal hintereinander klappt. Dann die zweite.',
            'Verbinde beide. Der Rhythmus fängt mit lang und kurz an, das kennst du schon.'] },
          { titel: 'Der richtige Klang', schritte: [
            'Dreh den Verstärker zuerst leiser. Verzerrt klingt es schnell viel lauter.',
            'Such am Verstärker den Schalter für Overdrive und schalte ihn ein. Oft sitzt er neben der Buchse für das Gitarrenkabel. Ist er aus, bewirkt der Gain-Regler bei manchen Verstärkern nichts.',
            'Dreh den Gain etwas auf und dann die Lautstärke langsam wieder hoch.',
            'Klingt es höher als im Original? Das ist richtig so. Dort läuft die Gitarre durch einen Effekt, der sie tiefer macht.'] },
        ],
        spielen: { text: 'Spiel das Riff zum Schlagzeug. Fang bei 60 an und geh in kleinen Schritten höher. Das Original liegt bei etwa 120, aber das hat Zeit.', trommel: 60, eigenes: 'Spiel das Riff erst leise und beim zweiten Mal laut. Genau so baut auch der Song Spannung auf.' },
        klang: true,
        ziel: 'Ich spiele das Riff von „Seven Nation Army“ einmal durch, egal wie langsam.',
        hilfe: [
          ['Das Video ist mir zu schnell.', 'Tippe bei YouTube auf das Zahnrad und stell die Geschwindigkeit auf 0,75 oder 0,5.'],
          ['Der weite Sprung klappt nicht.', 'Üb nur diese beiden Töne, hin und zurück. Schau zum Ziel, bevor du losrutschst.'],
          ['Es klingt nicht wie im Song.', 'Meist liegt es am Rhythmus und nicht an den Tönen. Hör noch einmal zu und sprich ihn mit: laaang, kurz.'],
          ['Heute klappt es nicht.', 'Dann ist heute nicht der Tag dafür. Mach morgen fünf Minuten weiter. Über Nacht wird es oft von allein besser.'],
        ],
        youtube: [
          { id: 'iQRk7Tto_UM', titel: '„Seven Nation Army“, ganz einfach', kanal: 'Gitarre lernen (werdemusiker.de)', dauer: '3 min' },
          { id: 'p7ZCRZ99FKo', titel: 'Das Riff Schritt für Schritt', kanal: 'GitarrenTunes', dauer: '8 min' },
          { id: 'gjm7mlwrDpc', titel: 'Mit einem Finger auf einer Saite', kanal: '★ Georg Norberg ► Der Gitarrenlehrer', dauer: '9 min' },
        ],
      },
      {
        id: '3-5', titel: 'Kleines Konzert', minuten: 20, film: 'schluss', warm: '3-4',
        kurz: 'Du kannst jetzt mehrere Riffs und einen echten Song. Zeit, sie jemandem vorzuspielen.',
        neu: [
          { titel: 'Dein Programm', schritte: [
            'Such dir drei Stücke aus, die du magst. Das leichteste kommt zuerst, dein bestes am Schluss.',
            'Spiel jedes zweimal hintereinander, ohne anzuhalten.',
            'Üb den Anfang: Zähl laut vier vor, dann geht es los.',
            'Üb den Schluss: ein letzter Ton auf die Eins, den du klingen lässt.'] },
          { titel: 'Auftritt', schritte: ['Hol dir Publikum: Familie, eine Freundin, einen Freund oder das Haustier. Geht etwas daneben, spiel einfach weiter. Die meisten merken es gar nicht.'] },
        ],
        spielen: { text: 'Hier sind alle deine Riffs mit Schlagzeug. Für „Seven Nation Army“ findest du ein Schlagzeug unter „Werkzeuge“ beim Metronom.', auswahl: true, eigenes: 'Nimm dich mit dem Handy auf und hör es dir in vier Wochen noch einmal an. Du wirst staunen.' },
        ziel: 'Ich habe jemandem drei Stücke vorgespielt.',
        hilfe: [
          ['Ich bin aufgeregt.', 'Das sind die Profis auch. Spiel zuerst dein leichtestes Stück, danach wird es ruhiger.'],
          ['Ich möchte niemandem vorspielen.', 'Dann nimm dich nur für dich auf. Das zählt genauso.'],
          ['Zu Hause klappt es, vor anderen nicht.', 'Vor anderen ist es immer etwas schwerer. Spiel ein bisschen langsamer als beim Üben.'],
        ],
        youtube: [
          { id: 'hh6K47tkNak', titel: 'Zugabe: „Smoke on the Water“ mit ein oder zwei Fingern', kanal: 'Clemens Gronmayer', dauer: '8 min' },
          { id: 'WhTLHAQdSPA', titel: 'Muss man jeden Tag üben?', kanal: 'GitarrenTunes', dauer: '4 min' },
        ],
      },
    ],
  },
  {
    etappen: [4], titel: 'Runter und rauf', ziel: 'Das Riff von „Come As You Are“',
    lektionen: [
      {
        id: '4-1', titel: 'Runter und rauf', minuten: 15, film: 'wechselschlag',
        kurz: 'Bisher ging jeder Schlag nach unten. Jetzt nutzt du auch den Rückweg. So spielst du doppelt so viele Töne mit derselben Bewegung.',
        basis: [['1-3', 'Abschläge mit dem Plektrum'], ['2-2', 'Achtel zählen: eins und zwei und']],
        neu: [
          { titel: 'Erst ohne Ton', schritte: [
            'Halt das Plektrum wie immer und lass die Hand über den Saiten locker pendeln: runter, rauf, runter, rauf.',
            'Zähl dazu. Bei der Zahl geht die Hand runter, beim „und“ geht sie rauf.'] },
          { titel: 'Dann auf der tiefen E-Saite', schritte: [
            'Schlag bei der Zahl nach unten an und beim „und“ nach oben.',
            'Nur die Spitze des Plektrums streift die Saite. Der Aufschlag fühlt sich am Anfang hakelig an, das ist normal.',
            'Kommt ein längerer Ton, pendelt die Hand trotzdem weiter. Beim „und“ geht sie dann ohne Ton an der Saite vorbei.'] },
          { titel: 'Zwei neue Zeichen im Tab', schritte: ['Das eckige Zeichen heißt Abschlag, das spitze heißt Aufschlag. Sie zeigen nur die Richtung. Welcher Ton es ist, sagt dir weiter die Zahl.'] },
        ],
        spielen: { text: 'Bei „Nähmaschine“ läuft dein Plektrum gleichmäßig wie eine Nadel. Stell das Tempo auf 50, wenn es holpert.', riff: 'naehmaschine', eigenes: 'Spiel es auf der A-Saite oder greif dazu einen Bund, der dir gefällt.' },
        ziel: 'Ich spiele zwei Takte im Wechselschlag, ohne dass es holpert.',
        hilfe: [
          ['Beim Aufschlag bleibt das Plektrum hängen.', 'Halt es kürzer, sodass nur die Spitze herausschaut. Halt es außerdem locker, dann gibt es beim Streifen ein wenig nach.'],
          ['Die Töne sind ungleich laut.', 'Schlag nach unten etwas sanfter an, bis beide Richtungen gleich klingen.'],
          ['Ich komme mit runter und rauf durcheinander.', 'Werde langsamer und sag laut mit: „runter, rauf“. Die Zahl ist immer runter.'],
          ['Mein Arm wird fest.', 'Mach eine Pause und schüttle ihn aus. Die Bewegung kommt aus dem Handgelenk und ist ganz klein.'],
        ],
        youtube: [
          { id: 'wqNDw-FKJCo', titel: 'Wechselschlag auf einer Saite', kanal: 'Gitarre lernen (werdemusiker.de)', dauer: '7 min' },
          { id: 'Y3rJ-1a-hew', titel: 'Wechselschlag für Anfänger', kanal: 'Guitar Master Plan', dauer: '11 min' },
        ],
      },
      {
        id: '4-2', titel: 'Das Pendel', minuten: 20, film: 'pendel',
        kurz: '„Nachtbus“ verbindet den Wechselschlag mit zwei Saiten. Deine Schlaghand pendelt durch, egal was die Greifhand macht.',
        basis: [['4-1', 'Wechselschlag'], ['2-4', 'Von Saite zu Saite'], ['2-3', 'Jeder Finger hat seinen eigenen Bund']],
        neu: [
          { titel: 'Ganz nah am Sattel', schritte: [
            'Heute kommt der erste Bund dazu. Zeigefinger in den ersten Bund, Mittelfinger in den zweiten. Das ist wie bei „Vier Finger“, nur dicht am Sattel.',
            'Im ersten Bund ist die Saite etwas straffer. Setz den Finger ganz nah ans Stäbchen, dann geht es leichter.'] },
          { titel: 'Erst die Greifhand, dann das Pendel', schritte: [
            'Spiel Takt 1 nur mit Abschlägen, bis die Finger den Weg kennen.',
            'Nimm dann den Wechselschlag dazu: bei der Zahl runter, beim „und“ rauf. Das gilt auch, wenn die Saite wechselt.',
            'Takt 3 ist wie Takt 1. Üb Takt 2 und Takt 4 einzeln.',
            'Klappt es dreimal hintereinander, stell das Tempo um fünf höher.'] },
        ],
        echo: { id: 'beide', text: 'Vier Töne auf zwei Saiten. Du kennst sie alle aus „Kellerlicht“. Spiel den Takt so nach, wie du ihn hörst.' },
        spielen: { text: 'Schalte die Gitarre aus dem Handy aus und spiel mit dem Schlagzeug. Dein Fuß klopft, deine Hand pendelt.', riff: 'nachtbus', eigenes: 'Erfinde einen anderen Takt 4. Nimm dafür nur Töne, die du schon kennst.' },
        ziel: 'Ich spiele „Nachtbus“ einmal durch, ohne dass das Pendel stockt.',
        hilfe: [
          ['Beim Saitenwechsel bleibe ich hängen.', 'Spiel nur diese zwei Töne, ganz langsam und immer wieder: tiefes E nach oben, dann A-Saite nach unten. Das ist der schwerste Moment im ganzen Riff.'],
          ['Im ersten Bund schnarrt es.', 'Dort musst du am genauesten sein. Rück ganz dicht ans erste Bundstäbchen. Wird die Hand müde, mach eine Pause.'],
          ['Ich schlage zweimal nach unten.', 'Das passiert leicht. Spiel eine Minute „Nähmaschine“, danach klappt das Pendel meist wieder.'],
        ],
        youtube: [
          { id: '2QhybD9REXo', titel: 'Wechselschlag bei Melodien und Riffs', kanal: 'Fingerfux', dauer: '8 min' },
        ],
      },
      {
        id: '4-3', titel: 'Dein erster Akkord', minuten: 20, film: 'akkord',
        kurz: 'Bisher kam ein Ton nach dem anderen. Jetzt klingen alle sechs Saiten auf einmal, und du brauchst dafür nur zwei Finger.',
        basis: [['2-1', 'Sauber greifen'], ['2-5', 'Die A-Saite im zweiten Bund'], ['1-3', 'Ein Abschlag durch alle Saiten']],
        neu: [
          { titel: 'E-Moll greifen', schritte: [
            'Mittelfinger auf die A-Saite, zweiter Bund.',
            'Ringfinger auf die D-Saite, auch zweiter Bund. Die D-Saite ist die dritte von dick nach dünn.',
            'Zupf jede Saite einzeln. Klingt eine dumpf, stell die Finger steiler auf.',
            'Streich mit dem Plektrum in einem Zug durch alle Saiten, vom tiefen bis zum hohen E.'] },
          { titel: 'So liest du ein Griffbild', schritte: [
            'Stell dir vor, die Gitarre steht aufrecht vor dir. Oben ist der Sattel, die senkrechten Linien sind die Saiten.',
            'Ein Punkt heißt: hier greifen. Die Zahl nennt den Finger. Zeigefinger ist 1, Mittelfinger 2, Ringfinger 3.',
            'Ein Kreis über der Saite heißt: leer mitspielen. Ein Kreuz heißt: nicht anschlagen.',
            'Em ist die Abkürzung für E-Moll. Tippe auf das Bild, dann hörst du den Akkord.'] },
        ],
        griffe: ['Em'],
        spielen: { text: 'Bei „Breitwand“ lässt du den Akkord lange klingen. Erst einmal pro Takt, dann öfter.', riff: 'breitwand', eigenes: 'Spiel den Akkord ganz langsam, Saite für Saite. Und danach einmal schnell und laut.' },
        ziel: 'Alle sechs Saiten von E-Moll klingen klar.',
        hilfe: [
          ['Eine Saite klingt dumpf.', 'Meist berührt sie ein Finger. Zupf die Saiten einzeln, such die dumpfe und stell den Finger daneben steiler auf.'],
          ['Meine Finger haben nebeneinander keinen Platz.', 'Der Mittelfinger darf ein kleines Stück weiter hinten sitzen als der Ringfinger. Zur Not nimm Zeige- und Mittelfinger.'],
          ['Es klingt wie sechs einzelne Töne.', 'Zieh das Plektrum zügiger durch, als würdest du Krümel vom Tisch wischen.'],
          ['Nach dem Loslassen finde ich den Griff nicht wieder.', 'Genau das ist die beste Übung: Finger abheben, ausschütteln, neu aufsetzen. Fünfmal am Tag reicht.'],
        ],
        youtube: [
          { id: 'cDLYenRO_U4', titel: 'Dein erster Akkord: E-Moll', kanal: 'Gitarren.Academy', dauer: '4 min' },
          { id: 'DWH55ytcnMI', titel: 'Griffbilder richtig lesen', kanal: 'Fingerfux', dauer: '3 min' },
        ],
      },
      {
        id: '4-4', titel: 'Zwei Powerchords', minuten: 20, film: 'powerchord',
        kurz: 'Powerchords sind die Akkorde der Rockmusik. Die ersten zwei sind leicht, denn den Griff hast du schon gelernt.',
        basis: [['4-3', 'Der Griff von E-Moll'], ['2-4', 'Saiten treffen und still halten'], ['3-4', 'Overdrive und Gain einstellen']],
        neu: [
          { titel: 'E5: die tiefe Hälfte von E-Moll', schritte: [
            'Greif E-Moll wie in der letzten Lektion.',
            'Schlag nur die drei tiefen Saiten an: E, A und D. Dann hör auf.',
            'Das ist E5, gesprochen „E fünf“.'] },
          { titel: 'A5: eine Saite weiter', schritte: [
            'Setz beide Finger zusammen eine Saite weiter, auf die D-Saite und die G-Saite. Der Bund bleibt gleich.',
            'Fang den Abschlag bei der leeren A-Saite an und hör nach der G-Saite auf.',
            'Üb den Wechsel erst ohne Anschlag, bis beide Finger gleichzeitig landen.'] },
          { titel: 'Etwas mehr Rock', schritte: ['Mach den Verstärker leiser, schalte Overdrive ein und dreh den Gain ein Stück auf, so wie bei „Seven Nation Army“.'] },
        ],
        griffe: ['E5', 'A5'], klang: true,
        spielen: { text: 'Bei „Starkstrom“ wechselst du viermal zwischen E5 und A5. Die Akkorde klingen lang, so hast du Zeit zum Umgreifen.', riff: 'starkstrom', eigenes: 'Erfinde eine eigene Reihenfolge aus E5 und A5.' },
        ziel: 'Ich wechsle viermal zwischen E5 und A5, ohne aus dem Takt zu kommen.',
        hilfe: [
          ['Ich treffe zu viele Saiten.', 'Mach den Abschlag kürzer. Der Ringfinger darf auch etwas flacher liegen. Dann berührt er die nächste dünne Saite und hält sie still.'],
          ['Bei A5 brummt die tiefe E-Saite mit.', 'Leg das Plektrum vor dem Schlag auf die A-Saite und starte von dort.'],
          ['Der Wechsel dauert zu lange.', 'Heb die Finger nur ganz wenig ab und behalte die Form, als wäre deine Hand eingefroren.'],
        ],
        youtube: [
          { id: 'YfpFQ_QHayk', titel: 'Dein erster Powerchord: E5', kanal: 'Gitarren.Academy', dauer: '6 min' },
        ],
      },
      {
        id: '4-5', titel: 'Come As You Are', minuten: 20, film: 'heraushoeren', warm: '4-2',
        kurz: 'Ein Riff von Nirvana auf den zwei dicksten Saiten. Die ersten Töne suchst du selbst, mit den Ohren.',
        basis: [['4-2', 'Wechselschlag auf zwei Saiten und der erste Bund'], ['3-1', 'Töne nach Gehör suchen'], ['3-4', 'Einen Song in Hälften üben']],
        neu: [
          { titel: 'Erst die Ohren', schritte: [
            'Hör dir den Song zweimal an und summ das Riff mit.',
            'Zupf die leere tiefe E-Saite und summ das Riff von diesem Ton aus.',
            'Such die ersten vier Töne auf der tiefen E-Saite. Falsche Töne gehören beim Suchen dazu.'] },
          { titel: 'Dann in Hälften', schritte: [
            'Öffne das erste Video und schau nach, ob deine Töne stimmen.',
            'Schreib dir das Riff als Tab auf.',
            'Üb die erste Hälfte, bis sie dreimal klappt. Dann die zweite. Dann beide zusammen.',
            'Spiel es im Wechselschlag. Nirvana spielt nur Abschläge, aber das ist anstrengender.'] },
        ],
        spielen: { text: 'Spiel das Riff zum Schlagzeug und fang bei 60 an. Das Original liegt bei etwa 120, aber langsam klingt es genauso düster.', trommel: 60, eigenes: 'Lass die Töne einmal lange klingen und einmal ganz kurz. Was gefällt dir besser?' },
        ziel: 'Ich spiele das Riff von „Come As You Are“ einmal durch, egal wie langsam.',
        hilfe: [
          ['Es passt nicht zur Aufnahme.', 'Nirvana hat die Gitarren dort tiefer gestimmt. Die Griffe sind gleich, deine Gitarre klingt nur etwas höher. Spiel es einfach ohne die Aufnahme.'],
          ['Ich finde die Töne nicht.', 'Dann schau ins Video. Auch so lernst du. Versuch danach, einen einzigen Ton mit geschlossenen Augen wiederzufinden.'],
          ['Meine Finger verheddern sich.', 'Zeigefinger für den ersten Bund, Mittelfinger für den zweiten, genau wie bei „Nachtbus“. Dann muss die Hand gar nicht wandern.'],
          ['Das Video ist mir zu schnell.', 'Tippe bei YouTube auf das Zahnrad und stell die Geschwindigkeit auf 0,75 oder 0,5.'],
        ],
        youtube: [
          { id: 'p8GJ6es24jw', titel: '„Come As You Are“ für Anfänger', kanal: 'Gitarre lernen (werdemusiker.de)', dauer: '4 min' },
          { id: '8z-U59mGPoo', titel: '„Come As You Are“, ausführlich', kanal: 'GitarrenTunes', dauer: '13 min' },
        ],
      },
    ],
  },
  {
    etappen: [5], titel: 'Powerchords', ziel: 'Der Refrain von „Westerland“',
    lektionen: [
      {
        id: '5-1', titel: 'Der Griff', minuten: 15, film: 'griff5',
        kurz: 'E5 und A5 brauchten eine leere Saite. Dieser Griff kommt ohne aus, darum kannst du ihn bald überall am Hals spielen.',
        basis: [['2-3', 'Zeigefinger im fünften, Ringfinger im siebten Bund'], ['4-4', 'Powerchords mit leerer Saite']],
        neu: [
          { titel: 'Bau den Griff auf', schritte: [
            'Zeigefinger auf die tiefe E-Saite, fünfter Bund.',
            'Ringfinger auf die A-Saite, siebter Bund. Mittelfinger und kleiner Finger ruhen sich aus.',
            'Schlag nur diese beiden Saiten an.',
            'Leg den Zeigefinger etwas flacher. Dann berührt er die dünnen Saiten und hält sie still.'] },
          { titel: 'Vergleich mit dem Ohr', schritte: ['Spiel erst das A5 mit der leeren Saite und dann das neue. Es ist derselbe Akkord, nur an einer anderen Stelle am Hals.'] },
        ],
        achtung: 'Der Griff ist am Anfang anstrengend. Lass nach jedem Akkord kurz locker. Schmerzt die Hand, mach eine Pause.',
        griffe: ['A5', 'A5hoch'],
        spielen: { text: 'Der Rhythmus von „Felsblock“ ist derselbe wie bei „Breitwand“. Neu ist nur der Griff.', riff: 'felsblock', eigenes: 'Nimm einen anderen Rhythmus, den du schon kennst, zum Beispiel den von „Herzschlag“.' },
        ziel: 'Beide Töne klingen klar zusammen.',
        hilfe: [
          ['Mein Ringfinger kommt nicht so weit.', 'Der Daumen gehört hinten in die Mitte des Halses, dann reichen die Finger weiter. Üb auch mal zwei Bünde höher, dort ist es enger.'],
          ['Nur ein Ton klingt.', 'Zupf beide Saiten einzeln. Rück den Finger, der nicht klingt, dichter an sein Bundstäbchen.'],
          ['Es rauscht und pfeift.', 'Das macht der Gain, wenn Saiten frei schwingen. Dreh ihn etwas zurück und leg den Zeigefinger flacher.'],
          ['Muss der kleine Finger mitspielen?', 'Nein. Viele nehmen ihn für einen dritten Ton dazu, aber zwei Töne reichen völlig.'],
        ],
        youtube: [
          { id: 'BDp9pVwQDxg', titel: 'Powerchords in drei Minuten', kanal: 'GitarrenDurchblick | Sebastian Jung', dauer: '3 min' },
          { id: '16-OzAKfnkw', titel: 'Powerchords für Anfänger', kanal: 'music2me', dauer: '8 min' },
        ],
      },
      {
        id: '5-2', titel: 'Verschieben', minuten: 20, film: 'schieben',
        kurz: 'Ein Griff, viele Akkorde: Du behältst die Form und schiebst die ganze Hand.',
        basis: [['3-1', 'Mit der Hand rutschen'], ['5-1', 'Der Griff ohne leere Saite']],
        neu: [
          { titel: 'Die Form bleibt', schritte: [
            'Greif den Powerchord im fünften Bund.',
            'Nimm den Druck weg, aber lass beide Finger auf den Saiten.',
            'Schau zum dritten Bund, rutsch mit dem Zeigefinger dorthin und drück wieder. Der Ringfinger wandert einfach mit.',
            'Rutsch zurück in den fünften und dann weiter in den siebten Bund.'] },
          { titel: 'So heißen die Akkorde', schritte: [
            'Der Ton unter dem Zeigefinger gibt den Namen: im dritten Bund G5, im fünften A5, im siebten H5.',
            'In englischen Liederbüchern steht B5 statt H5. Gemeint ist derselbe Akkord.'] },
        ],
        griffe: ['G5', 'A5hoch', 'H5'],
        spielen: { text: 'Bei „Gabelstapler“ nimmst du den Griff auf und setzt ihn woanders wieder ab. Die Akkorde klingen lang, du hast also Zeit.', riff: 'gabelstapler', eigenes: 'Such dir drei Bünde aus und bau daraus deinen eigenen Song.' },
        ziel: 'Ich spiele „Gabelstapler“ einmal durch.',
        hilfe: [
          ['Die Finger rutschen auseinander.', 'Lass sie beim Schieben auf den Saiten liegen. Die Saiten sind dann wie Schienen.'],
          ['Im dritten Bund ist der Griff zu weit.', 'Dort liegen die Bünde weiter auseinander. Üb erst zwischen dem fünften und dem siebten. Der dritte kommt in ein paar Tagen dazu.'],
          ['Beim Schieben quietscht oder brummt es.', 'Nimm den Druck ganz weg, bevor du losrutschst. Dann ist der Akkord still.'],
        ],
        youtube: [
          { id: 'n-1RbZIKsjU', titel: 'Tipps, um Powerchords schnell zu lernen', kanal: 'Gitarre lernen (werdemusiker.de)', dauer: '10 min' },
        ],
      },
      {
        id: '5-3', titel: 'Eine Saite weiter', minuten: 20, film: 'saiteweiter',
        kurz: 'Derselbe Griff, aber ab der A-Saite. So erreichst du viele Akkorde, ohne weit zu rutschen.',
        basis: [['5-2', 'G5 greifen und verschieben'], ['4-4', 'Einen Griff um eine Saite versetzen'], ['2-4', 'Saiten still halten']],
        neu: [
          { titel: 'Von G5 zu C5', schritte: [
            'Greif G5: Zeigefinger im dritten Bund, Ringfinger im fünften.',
            'Heb beide Finger ein wenig ab und setz sie eine Saite weiter wieder auf, also auf die A-Saite und die D-Saite. Die Bünde bleiben gleich. Das ist C5.',
            'Schieb die Spitze des Zeigefingers ein kleines Stück vor, bis sie die tiefe E-Saite berührt. So bleibt sie still.'] },
          { titel: 'Weiter zu D5', schritte: [
            'Rutsch mit C5 zwei Bünde höher. Das ist D5.',
            'Geh von dort zurück zu G5. Erst ohne Anschlag, dann mit.'] },
        ],
        griffe: ['G5', 'C5', 'D5'],
        spielen: { text: 'In „Doppeldecker“ stecken alle drei Akkorde. Takt für Takt, ganz in Ruhe.', riff: 'doppeldecker', eigenes: 'Vertausch die Reihenfolge der drei Akkorde. Welche gefällt dir am besten?' },
        ziel: 'Ich spiele „Doppeldecker“ einmal durch.',
        hilfe: [
          ['Die tiefe E-Saite brummt mit.', 'Fang den Abschlag bei der A-Saite an und prüf, ob die Spitze des Zeigefingers die tiefe E-Saite berührt.'],
          ['Beim Wechsel verliere ich die Form.', 'Üb ohne Anschlag: aufsetzen, abheben, eine Saite weiter, aufsetzen. Zehnmal langsam hilft mehr als dreißigmal schnell.'],
          ['Von D5 zurück zu G5 ist es mir zu weit.', 'Geh in zwei Schritten: erst zurück zu C5, dann eine Saite zurück zu G5. Später wird daraus eine einzige Bewegung.'],
        ],
        youtube: [
          { id: 'H-ZIbA5WsT8', titel: 'Powerchords sauber greifen', kanal: 'Gitarrenvideounterricht', dauer: '6 min' },
          { id: 'pIuIOZ0EINY', titel: 'Powerchords im Überblick', kanal: 'GitarrenTunes', dauer: '7 min' },
        ],
      },
      {
        id: '5-4', titel: 'Abdämpfen', minuten: 20, film: 'daempfen',
        kurz: 'Mit dem Handballen der Schlaghand machst du Töne kurz und knackig. Das hörst du in sehr vielen Rocksongs.',
        basis: [['2-2', 'Der Rhythmus von „Herzschlag“'], ['4-4', 'E5 und A5 mit leerer Saite']],
        neu: [
          { titel: 'Finde die Stelle', schritte: [
            'Leg den Handballen der Schlaghand leicht auf die Saiten, direkt vor dem Steg.',
            'Schlag die tiefe E-Saite an. Du willst ein kurzes „dugg“ hören, bei dem du den Ton noch erkennst.',
            'Klopft es nur noch, rück näher zum Steg. Klingt es zu lang, rück ein kleines Stück nach vorn.'] },
          { titel: 'Zu und auf', schritte: [
            'Spiel vier gedämpfte Töne. Heb dann den Handballen ein wenig an und lass E5 klingen.',
            'Im Tab steht dafür P.M. Das kommt vom englischen „palm mute“, also mit dem Handballen dämpfen.'] },
        ],
        echo: { id: 'rhythmus', text: 'Diese Übung kennst du aus „Der Puls“. Spiel die Töne heute gedämpft nach.' },
        spielen: { text: 'Bei „Lokomotive“ stampft ein Takt gedämpft, dann klingt der Akkord. Mit Overdrive und etwas mehr Gain hörst du den Unterschied am besten.', riff: 'lokomotive', eigenes: 'Werde im gedämpften Takt immer lauter und lass dann den Akkord krachen.' },
        ziel: 'Ich spiele einen Takt gedämpft und einen offen, und man hört den Unterschied.',
        hilfe: [
          ['Ich höre nur ein Klopfen.', 'Der Handballen liegt zu weit vorn oder zu schwer auf. Rück näher zum Steg und leg ihn nur ab, ohne zu drücken.'],
          ['Es klingt gar nicht gedämpft.', 'Du liegst auf dem Steg selbst. Rück ein winziges Stück zu den Tonabnehmern, bis der Ton kürzer wird.'],
          ['Meine Hand verkrampft.', 'Der Handballen ruht nur, er drückt nicht. Schüttle die Hand aus und fang leise wieder an.'],
        ],
        youtube: [
          { id: 'yTnIk3qkpio', titel: 'Grundlagen: Palm Mute', kanal: 'Bernd Kiltz - Gitarrenvideos', dauer: '8 min' },
          { id: 'EBKjRaA8A6U', titel: 'Abdämpfen mit der Schlaghand', kanal: 'Gitarrenvideounterricht', dauer: '8 min' },
        ],
      },
      {
        id: '5-5', titel: 'Westerland', minuten: 20, film: 'wechseln', warm: '5-3',
        kurz: 'Der Refrain von den Ärzten braucht nur vier Akkorde, und du kannst sie alle.',
        basis: [['5-3', 'G5, C5 und D5'], ['4-4', 'E5 mit leerer Saite'], ['3-4', 'So gehst du an einen neuen Song heran']],
        neu: [
          { titel: 'Hol dir die Griffe zurück', schritte: [
            'Spiel jeden der vier Akkorde einmal lang. Klingen alle?',
            'Üb die Wechsel in Paaren: G5 und D5 hin und her, dann D5 und E5, dann E5 und C5.'] },
          { titel: 'Jetzt der Song', schritte: [
            'Hör dir den Song zweimal an und klopf den Puls mit. Er ist sehr schnell.',
            'Schau dir im ersten Video an, in welcher Reihenfolge die Akkorde im Refrain kommen. Dort heißen sie G-Dur, C-Dur, D-Dur und E-Moll. Du spielst dafür G5, C5, D5 und E5, das passt genauso.',
            'Schreib dir die vier Namen der Reihe nach auf.',
            'Schlag jeden Akkord nur einmal an und lass ihn klingen. So hast du Zeit für den nächsten Griff.'] },
        ],
        griffe: ['G5', 'C5', 'D5', 'E5'],
        spielen: { text: 'Spiel den Refrain zum Schlagzeug und fang bei 60 an. Das Original ist etwa dreimal so schnell. Das muss nach fünf Etappen noch niemand können.', trommel: 60, eigenes: 'Spiel den Refrain einmal gedämpft und beim zweiten Mal offen. So wird er beim zweiten Mal richtig groß.' },
        ziel: 'Ich spiele den Refrain von „Westerland“ einmal durch, egal wie langsam.',
        hilfe: [
          ['Der Wechsel kommt immer zu spät.', 'Lass den letzten Schlag vor dem Wechsel weg. Diese kleine Pause gibt dir Zeit, und kaum jemand merkt sie.'],
          ['Im Video werden andere Griffe gezeigt.', 'Das sind volle Akkorde. Die lernst du ab Etappe 6. Powerchords sind die kurze Fassung davon: derselbe Grundton, weniger Finger.'],
          ['Es klingt dünn.', 'Ist Overdrive an? Dann dreh den Gain etwas auf und prüf, ob beide Finger wirklich drücken.'],
          ['Heute klappt es nicht.', 'Dann spiel zum Schluss etwas, das du gut kannst. Morgen fängst du mit nur zwei Akkorden wieder an.'],
        ],
        youtube: [
          { id: '2oNrevwuIcw', titel: 'Der Refrain von „Westerland“', kanal: 'Gitarre lernen (werdemusiker.de)', dauer: '8 min' },
          { id: 'K3uHAngctZ4', titel: '„Westerland“, der ganze Song', kanal: 'GitarrenTunes', dauer: '24 min' },
        ],
      },
    ],
  },
  {
    etappen: [6], titel: 'Offene Akkorde', ziel: '„Wild Thing“ mit drei Akkorden',
    lektionen: [
      {
        id: '6-1', titel: 'Akkorde mit Schwung', minuten: 20, film: 'schlagmuster',
        kurz: 'E-Moll kannst du schon. Heute schlägst du den Akkord runter und rauf, und daraus wird dein erstes Schlagmuster.',
        basis: [['4-3', 'E-Moll greifen'], ['4-1', 'Wechselschlag: runter auf die Zahl, rauf auf „und“'], ['2-2', '„Und“ mitzählen']],
        neu: [
          { titel: 'Rauf durch die dünnen Saiten', schritte: [
            'Greif E-Moll und schlag einmal runter durch alle sechs Saiten.',
            'Auf dem Rückweg streifst du nur die drei dünnen Saiten. Mehr brauchst du nicht zu treffen.',
            'Halt das Plektrum lockerer als bei einzelnen Tönen. Dann gleitet es über die Saiten.'] },
          { titel: 'Dein Schlagmuster', schritte: [
            'Zähl „eins, zwei und, drei, vier und“. Auf jede Zahl geht es runter, auf jedes „und“ rauf.',
            'Bei „eins“ und „drei“ geht die Hand auch wieder hoch, aber sie trifft nichts. So bleibt sie immer in Bewegung.',
            'Üb das Muster zuerst mit einem Akkord, bis du nicht mehr nachdenken musst.'] },
        ],
        griffe: ['Em'],
        spielen: { text: 'In „Scheinwerfer“ bleibt der Griff die ganze Zeit liegen. Du kannst dich nur um die Schlaghand kümmern.', riff: 'scheinwerfer', eigenes: 'Spiel einen Takt ganz leise und den nächsten laut. Dein Arm schwingt dabei immer gleich schnell.' },
        ziel: 'Ich spiele das Muster vier Takte lang, ohne dass meine Schlaghand stehen bleibt.',
        hilfe: [
          ['Das Plektrum bleibt beim Rauf hängen.', 'Es taucht zu tief ein. Lass nur die Spitze über die Saiten streifen und neig sie ein klein wenig nach unten.'],
          ['Ich komme mit runter und rauf durcheinander.', 'Dämpf alle Saiten mit der Greifhand ab und spiel nur den Rhythmus. Sprich laut mit: „runter, runter rauf, runter, runter rauf“.'],
          ['Beim Rauf treffe ich mal zwei und mal vier Saiten.', 'Das ist völlig in Ordnung. Wichtig ist, dass der Aufschlag im Takt kommt.'],
        ],
        youtube: [
          { id: 'M2_YFDC4fSE', titel: 'Ein erstes einfaches Schlagmuster', kanal: 'Gitarrenspielerpunktcom', dauer: '3 min' },
          { id: 'CXXOkRptY8Y', titel: 'Schlagmuster 1 von 20', kanal: 'Holger Esseling', dauer: '3 min' },
        ],
      },
      {
        id: '6-2', titel: 'E-Dur', minuten: 15, film: 'edur',
        kurz: 'Ein einziger Finger mehr, und aus dem dunklen E-Moll wird ein helles E-Dur.',
        basis: [['4-3', 'E-Moll greifen'], ['4-2', 'Der Zeigefinger im ersten Bund'], ['2-1', 'Dicht am Bundstäbchen greifen']],
        neu: [
          { titel: 'Der dritte Finger', schritte: [
            'Greif E-Moll: Mittelfinger und Ringfinger im zweiten Bund.',
            'Setz den Zeigefinger dazu, auf die G-Saite im ersten Bund. Das ist E-Dur.',
            'Zupf die sechs Saiten einzeln. Ist die H-Saite dumpf, stell den Zeigefinger steiler auf.'] },
          { titel: 'Hell oder dunkel?', schritte: [
            'Tippe unten abwechselnd auf Em und E und hör genau hin.',
            'Mach die Augen zu und heb den Zeigefinger beim Spielen ab und setz ihn wieder auf. Moll klingt eher dunkel, Dur eher hell.',
            'In Tabs und Liederbüchern steht für E-Dur nur ein großes E.'] },
        ],
        griffe: ['Em', 'E'],
        spielen: { text: '„Sonnenaufgang“ wechselt jeden Takt zwischen Em und E. Zwei Finger bleiben dabei einfach liegen.', riff: 'sonnenaufgang', eigenes: 'Welcher Akkord soll am Schluss stehen? Probier beide aus und such dir das Ende aus.' },
        ziel: 'Alle sechs Saiten von E-Dur klingen klar.',
        hilfe: [
          ['Die H-Saite klingt dumpf.', 'Der Zeigefinger liegt zu flach. Bieg das vorderste Gelenk mehr und schieb das Handgelenk ein wenig nach vorn.'],
          ['Der Zeigefinger kommt zu spät.', 'Üb nur ihn: aufsetzen, abheben, aufsetzen. Die beiden anderen Finger bleiben liegen.'],
          ['Meine Fingerkuppen tun weh.', 'Drei Finger drücken mehr als zwei, das spürst du am Anfang. Mach eine Pause, morgen geht es leichter.'],
        ],
        youtube: [
          { id: 'S45tI5K0N_c', titel: 'E-Moll und E-Dur greifen, dazu schon A-Moll und A-Dur', kanal: 'Gitarre Lernen', dauer: '6 min' },
          { id: '9HZd-qA463Q', titel: 'Der E-Dur-Akkord', kanal: 'Guitar Campus', dauer: '8 min' },
        ],
      },
      {
        id: '6-3', titel: 'A-Dur', minuten: 20, film: 'adur',
        kurz: 'A5 kennst du als Powerchord. Mit dem kleinen Finger dazu wird daraus ein voller Akkord.',
        basis: [['4-4', 'A5 greifen und von E5 zu A5 wechseln'], ['2-3', 'Den kleinen Finger einsetzen'], ['6-2', 'E-Dur greifen']],
        neu: [
          { titel: 'Aus A5 wird A-Dur', schritte: [
            'Greif A5: Mittelfinger auf der D-Saite, Ringfinger auf der G-Saite, beide im zweiten Bund.',
            'Setz den kleinen Finger dazu, auf die H-Saite, auch im zweiten Bund.',
            'Drei Finger in einem Bund sind eng. Stell sie etwas schräg hintereinander, dann passen sie.',
            'Schlag ab der A-Saite an. Die tiefe E-Saite bleibt still.'] },
          { titel: 'Von E zu A', schritte: [
            'Mittelfinger und Ringfinger rutschen zusammen eine Saite weiter, wie bei E5 und A5.',
            'Der Zeigefinger hebt ab, der kleine Finger setzt auf.',
            'Mach das fünfmal ohne Anschlag. Erst dann spielst du dazu.'] },
        ],
        griffe: ['E', 'A'],
        spielen: { text: 'In „Garagentor“ geht es zwischen E und A hin und her. Der letzte Schlag in jedem Takt klingt lange, damit du Zeit zum Umgreifen hast.', riff: 'garagentor', eigenes: 'Nimm statt der Abschläge dein Schlagmuster aus „Akkorde mit Schwung“. Nur wenn du Lust hast.' },
        ziel: 'Ich wechsle viermal zwischen E und A, ohne anzuhalten.',
        hilfe: [
          ['Drei Finger passen nicht in den Bund.', 'Nimm Zeigefinger, Mittelfinger und Ringfinger. Das klingt genau gleich. Bleib dann aber bei diesem Fingersatz.'],
          ['Die dünne E-Saite klingt nicht mit.', 'Der kleine Finger berührt sie. Stell ihn steiler auf. Im Song fällt das kaum auf, also halt dich damit nicht zu lange auf.'],
          ['Der kleine Finger ist zu schwach.', 'Er ist es nur nicht gewohnt. Setz ihn dicht an das Bundstäbchen, dann braucht er am wenigsten Kraft.'],
          ['Der Wechsel kommt zu spät.', 'Stell das Tempo auf 45 und lass den letzten Schlag vor dem Wechsel weg.'],
        ],
        youtube: [
          { id: 'zO1mlX72O28', titel: 'A-Dur greifen, drei Möglichkeiten', kanal: 'Matthias Koop', dauer: '4 min' },
          { id: 'i1TibrHCfM8', titel: 'A-Dur kurz erklärt', kanal: 'Freedomguitar', dauer: '2 min' },
        ],
      },
      {
        id: '6-4', titel: 'D-Dur', minuten: 20, film: 'ddur',
        kurz: 'Der dritte Akkord liegt ganz bei den dünnen Saiten. Mit E, A und D kannst du richtig viele Songs begleiten.',
        basis: [['6-2', 'Drei Finger zusammen aufsetzen'], ['4-4', 'Saiten auslassen'], ['5-5', 'Umgreifen ohne Anschlag']],
        neu: [
          { titel: 'Das kleine Dreieck', schritte: [
            'Zeigefinger auf die G-Saite, zweiter Bund.',
            'Mittelfinger auf die dünne E-Saite, auch zweiter Bund.',
            'Ringfinger dazwischen auf die H-Saite, dritter Bund. Die drei Finger bilden ein kleines Dreieck.',
            'Schlag erst ab der D-Saite an. Das tiefe E und die A-Saite bleiben still.'] },
          { titel: 'Zusammen aufsetzen', schritte: [
            'Heb alle drei Finger ein kleines Stück ab und behalt die Form in der Luft.',
            'Setz sie gleichzeitig wieder auf. Fünfmal, ganz in Ruhe.',
            'Dann wechselst du ohne Anschlag zwischen A und D, danach zwischen D und E.'] },
        ],
        griffe: ['A', 'D', 'E'],
        spielen: { text: 'In „Karussell“ kommen alle drei Akkorde vor, mit zwei Abschlägen pro Takt.', riff: 'karussell', eigenes: 'Leg deine eigene Reihenfolge aus E, A und D fest und schreib sie auf. Das ist dein erster eigener Song.' },
        ziel: 'Ich spiele „Karussell“ einmal durch, ohne anzuhalten.',
        hilfe: [
          ['Die dünne E-Saite ist dumpf.', 'Meist berührt sie der Ringfinger. Stell ihn steiler auf und zupf die Saite noch einmal einzeln.'],
          ['Ich treffe die dicken Saiten mit.', 'Fang den Schlag kleiner an und ziel auf die D-Saite. Ab und zu eine Saite zu viel ist am Anfang normal.'],
          ['Die Finger kommen nacheinander an.', 'Das geht allen so. Üb das Abheben und Aufsetzen ohne Anschlag, jeden Tag eine Minute.'],
          ['Der Wechsel dauert zu lange.', 'Such dir das schwerste Paar aus und wechsle eine Minute lang nur zwischen diesen beiden. Zähl mit, wie oft du es schaffst.'],
        ],
        youtube: [
          { id: 'YE4Y13_1PV4', titel: 'D-Dur schnell wechseln, zwei Übungen', kanal: 'Matthias Koop', dauer: '8 min' },
          { id: '9Eka2jMT9Js', titel: 'A-Dur, D-Dur und E-Dur im Überblick', kanal: 'Dennis-Gitarrenakademie', dauer: '5 min' },
        ],
      },
      {
        id: '6-5', titel: 'Wild Thing', minuten: 20, film: 'dreiakkorde', warm: '6-4',
        kurz: 'Ein Rocksong aus den Sechzigern mit genau deinen drei Akkorden.',
        basis: [['6-4', 'A, D und E im Wechsel'], ['5-2', 'Powerchords verschieben'], ['3-4', 'So gehst du an einen neuen Song heran']],
        neu: [
          { titel: 'Erst die Wechsel', schritte: [
            'Spiel A, D und E je einmal lang. Klingen alle?',
            'Wechsle ohne Anschlag zwischen A und D, dann zwischen D und E.',
            'Mit jedem Wechsel, der von allein klappt, wird der Song leichter.'] },
          { titel: 'Jetzt der Song', schritte: [
            'Hör dir den Song zweimal an und klopf den Puls mit.',
            'Schau dir im ersten Video an, in welcher Reihenfolge die drei Akkorde kommen. Schreib sie dir auf.',
            'Schlag jeden Akkord zuerst nur einmal an. Den Rhythmus aus dem Video nimmst du dazu, wenn die Wechsel sitzen.',
            'Zwischendurch wird der Song ruhiger, und zwei Akkorde rutschen hin und her. Dafür passen G5 und A5 aus „Verschieben“. Das ist die Zugabe.'] },
        ],
        griffe: ['A', 'D', 'E'],
        spielen: { text: 'Spiel die drei Akkorde aus dem Song zum Schlagzeug, immer im Kreis. Fang bei 60 an und werde erst schneller, wenn du nicht mehr hängen bleibst.', trommel: 60, eigenes: 'Spiel den Song einmal mit klarem Klang und einmal mit Overdrive. Was passt besser?' },
        ziel: 'Ich spiele die Akkorde von „Wild Thing“ viermal im Kreis, egal wie langsam.',
        hilfe: [
          ['Ich bleibe bei einem Wechsel hängen.', 'Üb nur diesen einen, eine Minute lang ohne Anschlag. Danach setzt du ihn wieder in den Song ein.'],
          ['Mit viel Gain klingt es matschig.', 'Volle Akkorde brauchen weniger Gain als Powerchords. Dreh ihn ein Stück zurück.'],
          ['Der Rhythmus im Video ist mir zu schwer.', 'Spiel nur auf „eins“ und „drei“ einen Abschlag. Den Song erkennt man trotzdem.'],
          ['Heute klappt es nicht.', 'Dann spiel zum Schluss etwas, das du gut kannst. Morgen fängst du mit nur zwei Akkorden wieder an.'],
        ],
        youtube: [
          { id: 'DW0xWWBQm_o', titel: '„Wild Thing“ und ein zweiter leichter Song', kanal: 'Gitarre lernen (werdemusiker.de)', dauer: '16 min' },
          { id: 'YHLfYmHgqBw', titel: '„Wild Thing“ für den Anfang', kanal: 'Gitarrenspielerpunktcom', dauer: '4 min' },
          { id: 'SJr0dq0rqFA', titel: 'Zugabe: mehr Songs mit A, D und E', kanal: 'Justin Guitar auf Deutsch', dauer: '4 min' },
        ],
      },
    ],
  },
  {
    etappen: [7], titel: 'Mehr Akkorde', ziel: '„About a Girl“ mit Strophe und Refrain',
    lektionen: [
      {
        id: '7-1', titel: 'A-Moll', minuten: 15, film: 'amoll',
        kurz: 'Diesen Griff hast du schon in den Fingern: A-Moll ist wie E-Dur, nur eine Saite weiter.',
        basis: [['6-2', 'E-Dur greifen'], ['4-4', 'Einen Griff eine Saite weiter setzen'], ['6-3', 'Erst ab der A-Saite anschlagen']],
        neu: [
          { titel: 'Von E zu Am', schritte: [
            'Greif E-Dur.',
            'Heb alle drei Finger ein kleines Stück ab und behalt die Form in der Luft.',
            'Setz sie eine Saite weiter wieder auf: Zeigefinger auf die H-Saite im ersten Bund, Mittelfinger auf die D-Saite und Ringfinger auf die G-Saite, beide im zweiten.',
            'Schlag ab der A-Saite an. Das ist A-Moll, kurz Am.'] },
          { titel: 'Zwei Geschwister', schritte: [
            'Tippe unten erst auf A und dann auf Am. Welcher Akkord klingt dunkler?',
            'Nur ein Ton ist anders: Auf der H-Saite greifst du bei A den zweiten Bund und bei Am den ersten.'] },
        ],
        griffe: ['E', 'Am', 'A'],
        spielen: { text: 'In „Mondlicht“ gehst du zwischen Am und E hin und her. Die Form deiner Hand bleibt immer gleich.', riff: 'mondlicht', eigenes: 'Fang „Mondlicht“ ganz leise an und werde bis zum Schluss immer lauter.' },
        ziel: 'Alle fünf Saiten von A-Moll klingen klar.',
        hilfe: [
          ['Die dünne E-Saite ist dumpf.', 'Der Zeigefinger liegt zu flach und berührt sie. Stell ihn steiler auf, dicht an das Bundstäbchen.'],
          ['Meine Finger verlieren in der Luft die Form.', 'Heb sie nur so weit ab, dass ein Blatt Papier darunter passt. Üb es erst ohne Anschlag.'],
          ['Die tiefe E-Saite brummt mit.', 'Fang den Abschlag bei der A-Saite an. Rutscht dir das E ab und zu dazwischen, ist das nicht schlimm. Der Ton passt zu A-Moll.'],
        ],
        youtube: [
          { id: '6NLQBDtTJbo', titel: 'Der Akkord A-Moll', kanal: 'Gitarren.Academy', dauer: '3 min' },
          { id: 'NPPcCvZURgU', titel: 'A-Moll greifen, mit drei Tipps', kanal: 'Matthias Koop', dauer: '4 min' },
        ],
      },
      {
        id: '7-2', titel: 'G-Dur', minuten: 20, film: 'gdur',
        kurz: 'Von E-Moll ist es nicht weit bis G-Dur, denn der Mittelfinger bleibt einfach liegen.',
        basis: [['4-3', 'E-Moll greifen'], ['2-3', 'Den kleinen Finger einsetzen'], ['7-1', 'A-Moll greifen']],
        neu: [
          { titel: 'Ein Finger bleibt liegen', schritte: [
            'Greif E-Moll. Der Mittelfinger liegt auf der A-Saite im zweiten Bund, und da bleibt er auch.',
            'Setz den Ringfinger auf die tiefe E-Saite in den dritten Bund.',
            'Der kleine Finger kommt auf die dünne E-Saite, auch in den dritten Bund. Das ist G-Dur, kurz G.',
            'Hier darfst du alle sechs Saiten anschlagen.'] },
          { titel: 'Hin und zurück', schritte: [
            'Wechsle ohne Anschlag zwischen Em und G. Der Mittelfinger rührt sich dabei nicht.',
            'Klappt das fünfmal, dann schlag nach jedem Wechsel einmal an.'] },
        ],
        griffe: ['Em', 'G', 'Am'],
        spielen: { text: 'In „Leuchtturm“ kommen G, Em und Am vor. Jeder Akkord bekommt einen ganzen Takt.', riff: 'leuchtturm', eigenes: 'Vertausch die Reihenfolge der drei Akkorde und such dir aus, welcher den Schluss macht.' },
        ziel: 'Ich wechsle viermal zwischen Em und G, und der Mittelfinger bleibt liegen.',
        hilfe: [
          ['Meine Hand ist zu klein für den Griff.', 'Lass den kleinen Finger erst einmal weg. Das klingt fast gleich. Nach ein paar Tagen nimmst du ihn dazu.'],
          ['Die A-Saite oder die D-Saite ist dumpf.', 'Stell Ringfinger und Mittelfinger steiler auf. Dabei hilft es, das Handgelenk ein wenig nach vorn zu schieben.'],
          ['Der kleine Finger drückt nicht fest genug.', 'Setz ihn auf die Fingerspitze und dicht an das Bundstäbchen. Dort braucht er am wenigsten Kraft.'],
          ['Im Video liegen die Finger anders.', 'Für G gibt es mehrere Möglichkeiten. Bleib bei deiner, denn damit ist der Weg von und zu E-Moll am kürzesten.'],
        ],
        youtube: [
          { id: 'hVUoKPQFR_g', titel: 'Der Akkord G-Dur', kanal: 'Gitarren.Academy', dauer: '4 min' },
          { id: 'RGwiEhZqh20', titel: 'Von E-Moll zu G-Dur wechseln', kanal: 'Gitarren.Academy', dauer: '4 min' },
        ],
      },
      {
        id: '7-3', titel: 'Wechseln ohne Pause', minuten: 20, film: 'ohnepause',
        kurz: 'Bisher durfte die Schlaghand beim Umgreifen warten. Heute schwingt sie einfach weiter.',
        basis: [['6-1', 'Dein Schlagmuster'], ['7-2', 'Zwischen Em und G wechseln'], ['7-1', 'A-Moll greifen']],
        neu: [
          { titel: 'Beim letzten „und“ loslassen', schritte: [
            'Spiel dein Schlagmuster mit Em und zähl „eins, zwei und, drei, vier und“.',
            'Beim letzten „und“ hebt die Greifhand schon ab. Die Schlaghand streift dabei die leeren dünnen Saiten.',
            'Auf „eins“ sitzt der neue Griff. So gewinnst du einen halben Schlag Zeit.'] },
          { titel: 'Nur die eine Stelle', schritte: [
            'Üb nur „vier und eins“: zehnmal von Em nach G, dann zehnmal zurück.',
            'Kommt der Griff zu spät, schlag trotzdem weiter. Die Schlaghand macht den Takt, die Greifhand holt auf.'] },
        ],
        griffe: ['Em', 'G', 'Am'],
        spielen: { text: 'In „Rückenwind“ wechselt der Akkord in jedem Takt, und dein Muster läuft durch. Fang ruhig bei Tempo 45 an.', riff: 'rueckenwind', eigenes: 'Nimm dein Schlagmuster mit zu „Leuchtturm“ und spiel die Akkorde von dort damit.' },
        ziel: 'Ich spiele vier Takte mit Akkordwechsel, ohne dass meine Schlaghand stehen bleibt.',
        hilfe: [
          ['Meine Schlaghand bleibt beim Wechsel stehen.', 'Lass die Greifhand erst einmal weg. Spiel das Muster auf den leeren Saiten und sag bei jeder Eins den nächsten Akkord laut. Dann nimmst du die Griffe dazu.'],
          ['Das „und“ mit den leeren Saiten klingt komisch.', 'Langsam hört man es deutlich, im Tempo kaum noch. Viele Gitarristen machen es genauso.'],
          ['Von G zurück zu Em verhake ich mich.', 'Achte nur auf den Mittelfinger. Er bleibt liegen, und die anderen richten sich nach ihm.'],
          ['Es ist alles zu viel auf einmal.', 'Spiel in jedem Takt nur den ersten Abschlag und lass die Hand danach ohne Ton weiterschwingen. Die anderen Schläge kommen nach und nach dazu.'],
        ],
        youtube: [
          { id: 'HwbwyfwjirE', titel: 'Akkorde schnell wechseln, mit Übung', kanal: 'Gitarre lernen (werdemusiker.de)', dauer: '7 min' },
          { id: 'hfs795MZpFM', titel: 'Acht Tipps für schnelle Wechsel', kanal: 'Fingerfux', dauer: '10 min' },
        ],
      },
      {
        id: '7-4', titel: 'Zwischen den Bünden', minuten: 20, film: 'zwischenbund',
        kurz: 'Den Griff kennst du, und verschieben kannst du ihn auch. Heute landest du in zwei neuen Bünden.',
        basis: [['5-2', 'Den Powerchord verschieben'], ['5-3', 'Eine Saite weiter und zurück']],
        neu: [
          { titel: 'Im vierten Bund', schritte: [
            'Greif G5 im dritten Bund und rutsch einen Bund höher. Das ist G#5, gesprochen „Gis fünf“.',
            'Das Zeichen # heißt: einen Bund höher als der Ton ohne Zeichen.',
            'Setz den Griff eine Saite weiter, der Zeigefinger bleibt im vierten Bund. Das ist C#5, gesprochen „Cis fünf“.'] },
          { titel: 'Im zweiten Bund', schritte: [
            'Geh zurück zu G#5 und rutsch zwei Bünde in Richtung Sattel. Das ist F#5, gesprochen „Fis fünf“.',
            'Hier sind die Bünde breiter. Stell den Daumen hinten an den Hals, dann reichen die Finger weiter.',
            'Zieht es in der Hand, mach eine Pause und üb zuerst nur im vierten Bund.'] },
        ],
        griffe: ['G5', 'Gis5', 'Cis5', 'Fis5'],
        spielen: { text: 'In „Zwischenstopp“ kommen alle drei neuen Akkorde vor. Fang mit Takt 1 und 2 an, dort bleibst du im vierten Bund.', riff: 'zwischenstopp', eigenes: 'Bau G5 oder A5 mit ein. Welche Reihenfolge klingt am gefährlichsten?' },
        ziel: 'Ich spiele „Zwischenstopp“ einmal durch.',
        hilfe: [
          ['Im zweiten Bund reicht mein Ringfinger nicht weit genug.', 'Nimm stattdessen den kleinen Finger. Bei kleinen Händen ist das oft sogar besser.'],
          ['Ich lande im falschen Bund.', 'Schau schon vor dem Rutschen dorthin, wo der Zeigefinger landen soll. Der Punkt auf dem Griffbrett zeigt dir den dritten Bund: Einer davor ist der zweite, einer dahinter der vierte.'],
          ['In einem Tab steht Ab5 oder Gb5.', 'Das sind andere Namen für G#5 und F#5. Du greifst genau dasselbe.'],
        ],
        youtube: [
          { id: 'bCFicjJY61Y', titel: 'Alles Wichtige über Powerchords', kanal: 'Guitar Master Plan', dauer: '8 min' },
          { id: 'h6a4M2JCQ5k', titel: 'Powerchords aufbauen und verschieben', kanal: 'Gitarre spielen lernen online', dauer: '8 min' },
        ],
      },
      {
        id: '7-5', titel: 'About a Girl', minuten: 20, film: 'zweiteile', warm: '7-4',
        kurz: 'Ein früher Song von Nirvana. Die Strophe spielst du mit offenen Akkorden, den Refrain mit Powerchords. Nimm dir dafür zwei Tage.',
        basis: [['7-3', 'Em und G ohne Pause wechseln'], ['7-4', 'G#5, C#5 und F#5'], ['5-5', 'Powerchords in einem Song'], ['3-4', 'So gehst du an einen neuen Song heran']],
        neu: [
          { titel: 'Erster Tag: die Strophe', schritte: [
            'Hör dir den Song zweimal an und klopf den Puls mit.',
            'Für die Strophe brauchst du nur Em und G. Gib jedem Akkord zuerst einen ganzen Takt, wie in „Rückenwind“.',
            'Im Song geht es doppelt so schnell hin und her: „eins, zwei und“ für den einen Akkord, „drei, vier und“ für den anderen. Das ist die Zugabe.'] },
          { titel: 'Zweiter Tag: der Refrain', schritte: [
            'Jetzt kommen die Powerchords. Du kennst sie alle. Schau dir im Video die Reihenfolge an und schreib sie dir auf.',
            'Steht dort nur C# oder G#, nimmst du einfach deinen Powerchord C#5 oder G#5.',
            'Üb zuerst die zwei schwersten Wechsel, so wie im Film.',
            'Dann hängst du alles aneinander, mit einem Abschlag für jeden Akkord.'] },
        ],
        achtung: 'Zum Mitspielen brauchst du die Fassung vom Album, sie ist unten verlinkt. Bei der bekannten Unplugged-Fassung sind die Gitarren tiefer gestimmt als deine.',
        griffe: ['Em', 'G', 'E5', 'A5', 'C5', 'Fis5', 'Gis5', 'Cis5'],
        spielen: { text: 'Spiel die Strophe zum Schlagzeug, immer im Kreis. Fang bei 60 an. Der Refrain kommt dazu, wenn du beide Teile einzeln kannst.', trommel: 60, eigenes: 'Spiel die Strophe leise und den Refrain laut. So bekommt der Song richtig Wucht.' },
        ziel: 'Ich spiele Strophe und Refrain je einmal durch, egal wie langsam.',
        hilfe: [
          ['Der Refrain geht mir zu schnell.', 'Bleib bei Tempo 60. Das Original ist mehr als doppelt so schnell, dahin musst du nicht.'],
          ['Zwischen Strophe und Refrain komme ich raus.', 'Üb nur den letzten Akkord der Strophe und den ersten vom Refrain, immer hin und her. Eine kleine Pause dazwischen ist erlaubt.'],
          ['Die Videos sind auf Englisch.', 'Du brauchst nur die Bilder. Halt das Video an, schau auf die Greifhand und vergleiche mit deinen Griffbildern hier.'],
          ['Im Video werden andere Griffe gezeigt.', 'Manche spielen den Refrain mit großen Griffen über alle Saiten. Deine Powerchords sind die kurze Fassung davon und passen genauso.'],
        ],
        youtube: [
          { id: '9FRCidANxPc', titel: '„About a Girl“ Schritt für Schritt', kanal: 'Andy Guitar', dauer: '7 min', sprache: 'en' },
          { id: 'Vc8PkSiA9Ds', titel: '„About a Girl“ ausführlich erklärt', kanal: 'JustinGuitar Songs', dauer: '12 min', sprache: 'en' },
          { id: 'R44ENb5G5j4', titel: 'Auf der E-Gitarre, mit Tab zum Mitlesen', kanal: 'Mr. Tabs', dauer: '3 min', sprache: 'en' },
          { id: 'JIx2H-plXdU', titel: 'Zum Mitspielen: der Song vom Album', kanal: 'Nirvana - Topic', dauer: '3 min' },
        ],
      },
    ],
  },
  {
    etappen: [8], titel: 'Akkorde im Fluss', ziel: '„Sweater Weather“ in einer leichten Fassung',
    lektionen: [
      {
        id: '8-1', titel: 'C-Dur', minuten: 15, film: 'cdur',
        kurz: 'Von A-Moll zu C-Dur wandert nur ein einziger Finger.',
        basis: [['7-1', 'A-Moll greifen'], ['7-2', 'Finger beim Wechsel liegen lassen'], ['6-3', 'Erst ab der A-Saite anschlagen']],
        neu: [
          { titel: 'Zwei Finger bleiben liegen', schritte: [
            'Greif A-Moll. Der Zeigefinger liegt auf der H-Saite, der Mittelfinger auf der D-Saite. Beide bleiben, wo sie sind.',
            'Heb nur den Ringfinger ab und setz ihn auf die A-Saite in den dritten Bund.',
            'Schlag ab der A-Saite an. Das ist C-Dur, kurz C.'] },
          { titel: 'Alle Töne zum Klingen bringen', schritte: [
            'Zupf die fünf Saiten einzeln, von der A-Saite bis zur dünnen E-Saite.',
            'Klingt die D-Saite dumpf, stell den Ringfinger steiler auf. Klingt die dünne E-Saite dumpf, liegt der Zeigefinger zu flach.'] },
        ],
        griffe: ['Am', 'C', 'Em'],
        spielen: { text: 'In „Heimweg“ wechseln sich Am und C ab, und am Ende kommt Em dazu. Jeder Akkord bekommt einen ganzen Takt.', riff: 'heimweg', eigenes: 'Hör genau hin: Welcher Akkord klingt für dich nach Ankommen? Lass „Heimweg“ mit dem aufhören.' },
        ziel: 'Ich wechsle viermal zwischen Am und C, und zwei Finger bleiben liegen.',
        hilfe: [
          ['Der Ringfinger kommt nicht bis zum dritten Bund.', 'Schieb das Handgelenk ein Stück nach vorn und stell den Daumen hinten an den Hals. Dann reichen die Finger weiter.'],
          ['Die D-Saite ist dumpf.', 'Der Ringfinger lehnt sich an sie an. Setz ihn auf die Fingerspitze, dicht an das Bundstäbchen.'],
          ['Die tiefe E-Saite brummt mit.', 'Fang den Abschlag bei der A-Saite an. Oder lass die Spitze vom Ringfinger die tiefe E-Saite ganz leicht berühren, dann bleibt sie still.'],
          ['Beim Wechsel hebe ich doch alle Finger ab.', 'Üb ohne Anschlag und ganz langsam. Schau dabei nur auf Zeigefinger und Mittelfinger: Sie kleben fest.'],
        ],
        youtube: [
          { id: 'Orn13yHZdA0', titel: 'Der C-Akkord und ein häufiger Fehler', kanal: 'Justin Guitar auf Deutsch', dauer: '6 min' },
          { id: 'rq0aXmiWdOk', titel: 'C-Dur greifen für Anfänger', kanal: 'Matthias Koop', dauer: '5 min' },
        ],
      },
      {
        id: '8-2', titel: 'Von G nach C', minuten: 20, film: 'gnachc',
        kurz: 'Dieser Wechsel kommt in sehr vielen Songs vor. Zwei Finger machen dabei genau dieselbe Bewegung.',
        basis: [['7-2', 'G-Dur greifen'], ['8-1', 'C-Dur greifen'], ['7-3', 'Beim letzten „und“ loslassen']],
        neu: [
          { titel: 'Zwei Finger, eine Bewegung', schritte: [
            'Greif G. Ringfinger und Mittelfinger liegen schräg nebeneinander.',
            'Schieb beide zusammen eine Saite weiter: den Ringfinger auf die A-Saite, den Mittelfinger auf die D-Saite. Die Form bleibt gleich.',
            'Der kleine Finger geht weg, und der Zeigefinger kommt auf die H-Saite in den ersten Bund. Das ist C.'] },
          { titel: 'Hin und zurück', schritte: [
            'Wechsle fünfmal ohne Anschlag. Ringfinger und Mittelfinger landen immer gleichzeitig.',
            'Dann nimmst du dein Schlagmuster dazu und lässt beim letzten „und“ los.'] },
        ],
        griffe: ['G', 'C', 'Em'],
        spielen: { text: 'In „Rolltreppe“ geht es von G nach C und zurück, dann kommt Em. Fang bei Tempo 45 an.', riff: 'rolltreppe', eigenes: 'Spiel jeden Akkord zwei Takte lang. Wie verändert sich die Stimmung?' },
        ziel: 'Ich wechsle viermal zwischen G und C, ohne dass meine Schlaghand stehen bleibt.',
        hilfe: [
          ['Ringfinger und Mittelfinger landen nacheinander.', 'Heb sie nur ganz wenig ab und beweg sie, als wären sie zusammengeklebt. Üb nur diese zwei Finger, ohne Zeigefinger und kleinen Finger.'],
          ['Der Zeigefinger kommt zu spät.', 'Schlag trotzdem an, sobald Ringfinger und Mittelfinger sitzen. Der Zeigefinger holt mit der Zeit auf.'],
          ['Von C zurück nach G finde ich die tiefe E-Saite nicht.', 'Achte zuerst auf den Ringfinger. Er geht genau eine Saite in Richtung der dicksten, und der Mittelfinger kommt mit.'],
          ['Das Schlagmuster ist noch zu viel.', 'Spiel in jedem Takt nur auf „eins“ und lass die Schlaghand danach ohne Ton weiterschwingen.'],
        ],
        youtube: [
          { id: '9tdpKDQFdzU', titel: 'Von G auf C und zurück, mit Tipps', kanal: 'ChristiansHowToPlays', dauer: '6 min' },
          { id: 'hr9z-wVAC0I', titel: 'Akkorde schnell greifen', kanal: 'Fingerfux', dauer: '10 min' },
        ],
      },
      {
        id: '8-3', titel: 'Ton für Ton', minuten: 20, film: 'tonfuerton',
        kurz: 'Du hältst einen Akkord fest und schlägst die Saiten einzeln an. Das klingt ruhig und passt gut zu leisen Strophen.',
        basis: [['2-4', 'Mit dem Plektrum die Saite wechseln'], ['7-2', 'G und Em greifen'], ['8-1', 'Am und C greifen']],
        neu: [
          { titel: 'Der Griff bleibt, die Saiten wechseln', schritte: [
            'Greif G und halt den Griff die ganze Zeit fest.',
            'Schlag vier Saiten nacheinander an: tiefe E-Saite, D-Saite, G-Saite, H-Saite. Auf jeden Schlag kommt ein Ton, immer mit einem Abschlag.',
            'Lass alles weiterklingen. Die Töne fließen ineinander, und du hörst trotzdem den ganzen Akkord.'] },
          { titel: 'Der erste Ton ist der tiefste', schritte: [
            'Bei G und Em beginnst du mit der tiefen E-Saite.',
            'Bei C und Am beginnst du mit der A-Saite. Danach kommen immer D-Saite, G-Saite und H-Saite.',
            'Musiker nennen das ein Arpeggio. Das Wort kommt von der Harfe.'] },
        ],
        griffe: ['G', 'Em', 'Am', 'C'],
        spielen: { text: 'In „Regentropfen“ spielst du vier Akkorde Ton für Ton. Über dem Tab steht, welchen Griff du gerade hältst.', riff: 'regentropfen', eigenes: 'Such dir eine andere Reihenfolge für die Saiten aus. Nur der erste Ton bleibt der tiefste.' },
        ziel: 'In „Regentropfen“ klingt jeder Ton einzeln und klar.',
        hilfe: [
          ['Ich treffe die falsche Saite.', 'Schau am Anfang auf die Schlaghand und stütz sie leicht am Steg ab. Üb erst mit nur einem Akkord.'],
          ['Ein Ton ist dumpf.', 'Jetzt hörst du jede Saite einzeln und findest schnell heraus, welcher Finger schuld ist. Stell ihn steiler auf.'],
          ['Die Töne reißen ab.', 'Die Greifhand lässt zu früh los. Halt den Griff, bis der letzte Ton im Takt gespielt ist, und wechsle erst dann.'],
        ],
        youtube: [
          { id: '6qyRsaYCOvw', titel: 'Mit dem Plektrum die richtige Saite treffen', kanal: 'Fingerfux', dauer: '17 min' },
          { id: '_3cihOUVblg', titel: 'Was ist ein Arpeggio?', kanal: 'meingitarrenvideokurs', dauer: '9 min' },
        ],
      },
      {
        id: '8-4', titel: 'Der Kapodaster', minuten: 15, film: 'kapodaster', werkzeug: 'stimmen', kapo: true,
        kurz: 'Eine Klemme am Hals, und alles klingt höher. Deine Griffe bleiben dieselben.',
        basis: [['1-2', 'Die Gitarre stimmen'], ['7-2', '„Leuchtturm“ mit G, Em und Am'], ['5-1', 'Dicht am Bundstäbchen greifen']],
        neu: [
          { titel: 'Richtig ansetzen', schritte: [
            'Stimm deine Gitarre zuerst ohne Kapodaster.',
            'Setz ihn in den dritten Bund, dicht an das Bundstäbchen und gerade über alle sechs Saiten.',
            'Zupf jede Saite einmal. Schnarrt eine, rück ihn näher an das Bundstäbchen oder stell ihn etwas fester.',
            'Prüf die Stimmung noch einmal. Schalte dafür unten beim Stimmgerät „Kapodaster im dritten Bund“ ein.'] },
          { titel: 'Neu zählen', schritte: [
            'Der Kapodaster ist jetzt dein Sattel. Der Bund direkt daneben ist für dich der erste.',
            'Greif G wie immer, nur vom Kapodaster aus gezählt. Du greifst dasselbe, und es klingt drei Bünde höher.'] },
        ],
        achtung: 'Nimm den Kapodaster nach dem Üben wieder ab. Das schont die Saiten, und die Gitarre bleibt besser gestimmt.',
        griffe: ['G', 'Em', 'Am', 'C'],
        spielen: { text: '„Leuchtturm“ kennst du schon. Spiel es mit Kapodaster und danach ohne. Mit dem Schalter klingt auch das Handy passend.', riff: 'leuchtturm', eigenes: 'Setz den Kapodaster in einen anderen Bund und spiel „Leuchtturm“ ohne Handy. Welche Höhe passt am besten zu deiner Stimme?' },
        ziel: 'Mein Kapodaster sitzt, und alle sechs leeren Saiten klingen klar.',
        hilfe: [
          ['Ich habe noch keinen Kapodaster.', 'Dann mach mit der nächsten Lektion weiter. „Sweater Weather“ geht auch ohne, es klingt nur tiefer als im Original.'],
          ['Eine Saite schnarrt.', 'Der Kapodaster sitzt zu weit weg vom Bundstäbchen oder schief. Setz ihn neu an, das hilft meistens schon.'],
          ['Alles klingt ein bisschen zu hoch.', 'Der Kapodaster drückt zu fest oder zieht die Saiten zur Seite. Nimm ihn ab und setz ihn gerade und lockerer neu an.'],
          ['Mit den Punkten auf dem Griffbrett komme ich durcheinander.', 'Zähl nur vom Kapodaster aus. Der Punkt im fünften Bund liegt für dich jetzt im zweiten.'],
        ],
        youtube: [
          { id: 'VtrgIADKWXo', titel: 'Den Kapodaster richtig anwenden', kanal: 'AndiT', dauer: '6 min' },
          { id: 'DKHBjzHQOM4', titel: 'Der Kapodaster, einfach erklärt', kanal: 'Jamflix', dauer: '6 min' },
        ],
      },
      {
        id: '8-5', titel: 'Sweater Weather', minuten: 20, film: 'leiselaut', warm: '8-3', kapo: true,
        kurz: 'Ein Song von The Neighbourhood in einer leichten Fassung: vier Akkorde, erst leise Ton für Ton, dann mit deinem Schlagmuster. Nimm dir dafür zwei Tage.',
        basis: [['8-2', 'Von G nach C wechseln'], ['8-3', 'Akkorde Ton für Ton'], ['8-4', 'Den Kapodaster ansetzen'], ['3-4', 'So gehst du an einen neuen Song heran']],
        neu: [
          { titel: 'Erster Tag: der Kreis', schritte: [
            'Hör dir den Song zweimal an und klopf den Puls mit.',
            'Setz den Kapodaster in den dritten Bund.',
            'Du brauchst C, Am, Em und G. Sie laufen immer im Kreis. Schau dir im Video die Reihenfolge an und schreib sie dir auf.',
            'Spiel den Kreis mit einem Abschlag pro Akkord. Jeder Akkord bekommt zuerst einen ganzen Takt.'] },
          { titel: 'Zweiter Tag: leise und laut', schritte: [
            'Spiel die Strophe leise, Ton für Ton wie in „Regentropfen“.',
            'Spiel den Refrain mit deinem Schlagmuster und etwas kräftiger.',
            'Üb den Übergang extra: den letzten Takt leise, den nächsten laut. Genau das zeigt der Film mit anderen Akkorden.'] },
        ],
        achtung: 'Im Song gibt es noch einen Zwischenteil mit Am, G und D. Den Wechsel von G nach D hast du noch nicht geübt. Lass ihn erst einmal weg oder nimm ihn als Zugabe.',
        griffe: ['C', 'Am', 'Em', 'G'],
        spielen: { text: 'Spiel den Kreis zum Schlagzeug und fang bei 56 an. Zähl beim Hören mit, wie lange jeder Akkord im Song klingt, und mach es dann genauso.', trommel: 56, eigenes: 'Fang ganz allein und leise an und lass das Schlagzeug erst beim Refrain dazukommen.' },
        ziel: 'Ich spiele eine leise Strophe und einen lauten Refrain, egal wie langsam.',
        hilfe: [
          ['Ich habe keinen Kapodaster.', 'Spiel genau dieselben Griffe ohne ihn. Das klingt tiefer, für dich allein passt es trotzdem. Nur zum Original kannst du so nicht mitspielen.'],
          ['Im Video ist die Reihenfolge in der Strophe anders.', 'Es gibt mehrere Fassungen. Nimm für Strophe und Refrain erst einmal denselben Kreis, das ist am leichtesten.'],
          ['Der Song ist mir zu schnell.', 'Das Original hat etwa 124 Schläge pro Minute. Spiel erst nur auf „eins“ mit, dann hast du Zeit für den nächsten Griff.'],
          ['Die Videos sind auf Englisch.', 'Du brauchst nur die Bilder. Halt das Video an und vergleiche die Greifhand mit deinen Griffbildern hier.'],
        ],
        youtube: [
          { id: 'yBZKhaPj6e0', titel: 'Zum Mitspielen, mit Kapodaster im dritten Bund', kanal: 'Planet Guitar', dauer: '4 min', sprache: 'en' },
          { id: 'zpzqwKDosU8', titel: '„Sweater Weather“ mit leichten Akkorden', kanal: '5 Minute Guitar', dauer: '7 min', sprache: 'en' },
          { id: 'O0zdis2BSD0', titel: 'Zwischen Schlagen und Zupfen wechseln', kanal: 'GitarrenTunes', dauer: '15 min' },
          { id: 'Ao81ziiXHhs', titel: 'Der Song vom Album', kanal: 'The Neighbourhood', dauer: '4 min' },
        ],
      },
    ],
  },
  {
    etappen: [9], titel: 'Dein erstes Solo', ziel: 'Ein eigenes Solo aus fünf Tönen',
    lektionen: [
      {
        id: '9-1', titel: 'Die hohen Saiten', minuten: 15, film: 'hohesaiten',
        kurz: 'Bisher hast du meistens begleitet. Ab heute spielst du die Melodie, und zwar auf den zwei dünnsten Saiten.',
        basis: [['8-3', 'Einzelne Saiten treffen'], ['7-2', 'In den dritten Bund greifen'], ['5-4', 'Den Handballen auflegen']],
        neu: [
          { titel: 'Vier Töne für eine Melodie', schritte: [
            'Schlag die dünne E-Saite leer an. Das ist der Ton E.',
            'Setz den Ringfinger auf derselben Saite in den dritten Bund. Das ist G.',
            'Mach auf der H-Saite daneben genau dasselbe: leer ist es H, im dritten Bund ist es D.',
            'Spiel alle vier nacheinander, immer mit einem Abschlag.'] },
          { titel: 'Die tiefen Saiten bleiben still', schritte: [
            'Leg den Handballen der Schlaghand locker auf die tiefe E-Saite, die A-Saite und die D-Saite.',
            'Die dünnen Saiten bleiben frei, denn sie sollen lange klingen.',
            'Drück mit dem Ringfinger dicht am Bundstäbchen und nur so fest wie nötig.'] },
        ],
        toene: 4,
        spielen: { text: '„Glühwürmchen“ ist deine erste Melodie. Sie kommt mit diesen vier Tönen aus.', riff: 'gluehwuermchen', eigenes: 'Spiel „Glühwürmchen“ rückwärts, vom letzten Ton zum ersten. Klingt das auch nach einer Melodie?' },
        ziel: 'Jeder Ton klingt klar, und die tiefen Saiten bleiben still.',
        hilfe: [
          ['Die Saite rutscht unter dem Finger weg.', 'Setz den Finger auf die Kuppe und nicht auf die Seite. Bei dünnen Saiten hilft es, von oben gerade nach unten zu drücken.'],
          ['Der gegriffene Ton klingt schief.', 'Du drückst zu fest oder ziehst die Saite zur Seite. Lass so weit locker, bis der Ton gerade noch klar ist.'],
          ['Meine Melodie ist auch dumpf.', 'Der Handballen liegt zu weit bei den dünnen Saiten. Schieb ihn ein Stück zurück, bis H-Saite und dünne E-Saite frei sind.'],
          ['Ich treffe die falsche Saite.', 'Stütz den Handballen auf den tiefen Saiten ab. Dann bleibt der Weg zum Plektrum immer gleich lang.'],
        ],
        youtube: [
          { id: 'XVT7CQ3IQkg', titel: 'Einzelne Saiten sicher treffen', kanal: 'Bernd Kiltz - Gitarrenvideos', dauer: '8 min' },
        ],
      },
      {
        id: '9-2', titel: 'Frage und Antwort', minuten: 15, film: 'frageantwort', warm: '9-1',
        kurz: 'Ein Solo ist wie ein Gespräch. Die App stellt eine Frage auf der Gitarre, und du erfindest die Antwort.',
        basis: [['9-1', 'Vier Töne auf den dünnen Saiten'], ['2-2', 'Im Takt bleiben'], ['4-2', 'Im Hör-Echo nachspielen']],
        neu: [
          { titel: 'Erst nur der Schluss', schritte: [
            'Hör dir unten die Frage an. Sie dauert genau einen Takt.',
            'Spiel im nächsten Takt fast dasselbe. Nur der letzte Ton ist ein anderer.',
            'Hör hin: Klingt deine Antwort fertig, oder will sie noch weiter?'] },
          { titel: 'Dann ganz frei', schritte: [
            'Stell auf „Frei antworten“. Du hast wieder einen Takt.',
            'Nimm höchstens vier Töne. Ein einziger langer Ton ist auch eine Antwort.',
            'Lass den letzten Ton klingen und hol Luft. Pausen gehören zur Musik.'] },
        ],
        echo: { id: 'hoch', text: 'Zum Einhören spielst du erst einmal nur nach. Es sind die vier Töne aus „Die hohen Saiten“.' },
        spielen: { text: 'Jetzt fragt die App viermal, und du antwortest viermal. Niemand bewertet das. Falsche Antworten gibt es hier nicht.', frage: true, eigenes: 'Tauscht die Rollen: Jemand summt dir eine kurze Frage vor, und du antwortest auf der Gitarre.' },
        ziel: 'Ich habe viermal geantwortet, jedes Mal ein bisschen anders.',
        hilfe: [
          ['Mir fällt nichts ein.', 'Nimm nur zwei Töne: die leere dünne E-Saite und ihren dritten Bund. Aus zweien lassen sich schon viele Antworten bauen.'],
          ['Der Takt ist zu schnell vorbei.', 'Stell das Tempo auf 50. Oder spiel nur einen Ton auf die Eins.'],
          ['Meine Antwort klingt komisch.', 'Mach den letzten Ton länger. Oft klingt eine Antwort erst dadurch nach Absicht.'],
          ['Im Video liegen die Töne woanders.', 'Das macht nichts. Schau dir die Idee ab und nimm dafür deine eigenen vier Töne.'],
        ],
        youtube: [
          { id: 'WVd_8jpz7-s', titel: 'Ein Solo aus nur vier Tönen', kanal: 'Fingerfux', dauer: '15 min' },
        ],
      },
      {
        id: '9-3', titel: 'Fünf Töne, die passen', minuten: 20, film: 'fuenftoene', warm: '9-1',
        kurz: 'Ein neuer Ton kommt dazu. Dann hast du fünf Töne, die immer gut zusammen klingen.',
        basis: [['9-1', 'Vier Töne auf den dünnen Saiten'], ['4-3', 'Mit dem Mittelfinger in den zweiten Bund'], ['2-4', 'Mit dem Plektrum die Saite wechseln']],
        neu: [
          { titel: 'Die G-Saite kommt dazu', schritte: [
            'Schlag die G-Saite leer an. Das ist wieder ein G, nur tiefer als das auf der dünnen E-Saite.',
            'Setz den Mittelfinger auf der G-Saite in den zweiten Bund. Das ist A, dein neuer Ton.',
            'Der Handballen liegt weiter auf den drei tiefen Saiten.'] },
          { titel: 'Rauf und runter', schritte: [
            'Spiel von unten nach oben: G-Saite leer und zweiter Bund, H-Saite leer und dritter Bund, dünne E-Saite leer und dritter Bund.',
            'Geh denselben Weg zurück.',
            'Merk dir: Zweiter Bund heißt Mittelfinger, dritter Bund heißt Ringfinger. Jeder Finger hat seinen Bund.',
            'So eine Reihe aus fünf Tönen heißt Pentatonik. „Penta“ ist Griechisch und bedeutet fünf.'] },
        ],
        toene: 5,
        spielen: { text: '„Achterbahn“ fährt alle fünf Töne hinauf und wieder hinunter. Am Ende landest du auf dem leeren E.', riff: 'achterbahn', eigenes: 'Bau eine Kurve ein: Dreh mitten in der „Achterbahn“ um und fahr ein Stück zurück.' },
        ziel: 'Ich spiele alle fünf Töne einmal rauf und runter, ohne zu stocken.',
        hilfe: [
          ['Ich verwechsle zweiten und dritten Bund.', 'Halt den Mittelfinger immer über dem zweiten Bund und den Ringfinger über dem dritten, auch wenn sie gerade Pause haben.'],
          ['Beim Saitenwechsel stocke ich.', 'Üb nur diese eine Stelle, zum Beispiel vom A auf der G-Saite zur leeren H-Saite. Zehnmal langsam hin und zurück.'],
          ['Der alte Ton klingt weiter.', 'Heb den Finger erst ab, wenn der neue Ton kommt, und lass die Fingerspitze dabei leicht an der Saite. Dann verstummt sie.'],
          ['Es klingt wie eine Übung und nicht wie Musik.', 'Lass Töne aus, wiederhole einen oder halte ihn doppelt so lang. Schon ist es eine Melodie.'],
        ],
        youtube: [
          { id: 'Lb_RAdEjUhY', titel: 'Die Pentatonik einfach erklärt', kanal: 'Fingerfux', dauer: '6 min' },
        ],
      },
      {
        id: '9-4', titel: 'Nach Hause kommen', minuten: 20, film: 'nachhause', warm: '9-3',
        kurz: 'Jetzt spielt eine Band für dich, und du spielst deine Melodie dazu. Du lernst, wie ein Solo gut aufhört.',
        basis: [['9-3', 'Alle fünf Töne'], ['9-2', 'Eigene Antworten erfinden'], ['8-2', 'Die Akkorde G und C'], ['6-4', 'Der Akkord D']],
        neu: [
          { titel: 'Hör die Band', schritte: [
            'Die Band spielt vier Akkorde im Kreis: Em, C, G und D. Du kennst sie alle.',
            'Starte sie unten und hör zwei Runden nur zu.',
            'Zähl mit. Jeder Akkord dauert einen Takt, dann kommt der nächste.'] },
          { titel: 'Dein Zuhause heißt E', schritte: [
            'Fängt der Kreis wieder bei Em an, schlag auf die Eins die leere dünne E-Saite an. Das klingt wie Ankommen.',
            'Mach das drei Runden lang und spiel sonst nichts.',
            'Füll danach den Takt davor mit ein paar von deinen fünf Tönen. Auf der Eins bist du wieder zu Hause.'] },
        ],
        spielen: { text: 'Der helle Ring zeigt dir dein Zuhause. Kurz bevor es so weit ist, fängt er an zu pulsieren.', band: true, eigenes: 'Such dir ein anderes Zuhause: Hör mit dem leeren H auf. Klingt das fertig oder eher offen?' },
        ziel: 'Ich bin dreimal auf E gelandet, genau wenn der Kreis neu beginnt.',
        hilfe: [
          ['Ich höre nicht, wann der Kreis neu beginnt.', 'Schau auf die vier Kästchen über den Zahlen. Leuchtet D, ist der letzte Takt dran. Danach kommt Em.'],
          ['Ich komme zu spät auf dem E an.', 'Hör schon auf Schlag drei mit deiner Melodie auf. Dann hast du Zeit und triffst die Eins.'],
          ['Ein Ton reibt sich mit der Band.', 'Das kommt vor und ist kein Fehler. Geh einfach zum nächsten Ton weiter, dann löst es sich auf.'],
          ['Ich spiele die ganze Zeit ohne Pause.', 'Sprich einen kurzen Satz und spiel ihn dann. Beim Sprechen holst du von allein Luft.'],
        ],
        youtube: [
          { id: '0CdcBLMLN5c', titel: 'Begleitmusik zum Mitspielen: Em, C, G, D in Tempo 70, ohne Sprache', kanal: 'TGuitar', dauer: '8 min' },
        ],
      },
      {
        id: '9-5', titel: 'Dein erstes Solo', minuten: 20, film: 'erstessolo', warm: '9-3', klang: true,
        kurz: 'Heute kommt nichts Neues dazu. Du baust aus allem, was du kannst, ein eigenes Solo. Nimm dir dafür ruhig zwei oder drei Tage.',
        basis: [['9-2', 'Frage und Antwort'], ['9-3', 'Fünf Töne'], ['9-4', 'Auf E nach Hause kommen'], ['3-4', 'Riff und Klang von „Seven Nation Army“']],
        neu: [
          { titel: 'Dein Bauplan: acht Takte', schritte: [
            'Takt 1 und 2: Erfinde eine kurze Frage.',
            'Takt 3 und 4: Gib eine Antwort darauf.',
            'Takt 5 und 6: Spiel deine Frage noch einmal. Dann erkennt man sie wieder.',
            'Takt 7 und 8: Komm nach Hause und lass das leere E lange klingen.'] },
          { titel: 'So bleibt es in deinem Kopf', schritte: [
            'Schreib deine Frage als Tab auf, sobald sie dir gefällt.',
            'Schalte Overdrive ein, wenn du magst. Verzerrt klingen die Töne länger.',
            'Nimm dich mit dem Handy auf und hör es dir morgen an. Mit etwas Abstand hörst du, was schon gut ist.'] },
        ],
        spielen: { text: '„Polarlicht“ ist nach diesem Bauplan gemacht. Spiel es nach, oder hör nur zu und klau dir eine Idee.', riff: 'polarlicht', band: 'Und jetzt dein eigenes Solo. Die Band spielt vier Takte im Kreis. Zwei Runden sind genau acht Takte.', eigenes: 'Deine fünf Töne passen auch zu „Seven Nation Army“. Spiel erst das Riff und dann dein Solo zum Original. Das ist schnell, also nimm wenige, lange Töne.' },
        ziel: 'Ich habe ein eigenes Solo gespielt oder aufgenommen, egal wie einfach.',
        hilfe: [
          ['Ich weiß nicht, womit ich anfangen soll.', 'Nimm eine Frage aus „Frage und Antwort“, die dir gefallen hat. Klauen ist erlaubt, das machen alle.'],
          ['Ich verliere mich in den acht Takten.', 'Spiel nur in jedem zweiten Takt und hör dazwischen der Band zu. Das klingt sogar entspannter.'],
          ['Mein Solo klingt langweilig.', 'Ändere nur den Rhythmus: ein Ton länger, einer doppelt, einmal Pause. Mehr Töne brauchst du dafür nicht.'],
          ['Mit Overdrive rauscht und brummt es.', 'Leg den Handballen auf die tiefen Saiten und dreh den Gain etwas zurück.'],
        ],
        youtube: [
          { id: '0J2QdDbelmY', titel: '„Seven Nation Army“ im Original', kanal: 'The White Stripes', dauer: '4 min' },
          { id: '0CdcBLMLN5c', titel: 'Begleitmusik zum Mitspielen, ohne Sprache', kanal: 'TGuitar', dauer: '8 min' },
        ],
      },
    ],
  },
  {
    etappen: [10], titel: 'Solo mit Schwung', ziel: 'Ein längeres Solo auf allen sechs Saiten',
    lektionen: [
      {
        id: '10-1', titel: 'Die tiefen Saiten', minuten: 20, film: 'tiefesaiten', warm: '9-3',
        kurz: 'Deine fünf Töne gibt es auch auf den dicken Saiten. Dort klingen sie tief und kräftig.',
        basis: [['9-3', 'Fünf Töne auf den dünnen Saiten'], ['7-2', 'Mittelfinger im zweiten und Ringfinger im dritten Bund wie bei G-Dur'], ['9-4', 'Auf E nach Hause kommen']],
        neu: [
          { titel: 'Dieselben Töne, nur tiefer', schritte: [
            'Spiel die dünne E-Saite leer und dann im dritten Bund. Das kennst du: E und G.',
            'Mach auf der tiefen E-Saite genau dasselbe. Es sind dieselben zwei Töne, nur viel tiefer.',
            'Auf der A-Saite und der D-Saite spielst du leer und dann den zweiten Bund mit dem Mittelfinger.',
            'Spiel die sechs tiefen Töne nacheinander, immer mit einem Abschlag.'] },
          { titel: 'Dreimal zu Hause', schritte: [
            'Dein Zuhause, das E, gibt es dreimal: die tiefe E-Saite leer, die D-Saite im zweiten Bund und die dünne E-Saite leer.',
            'Spiel alle drei nacheinander. Es ist immer ein E, nur jedes Mal höher.',
            'Unten auf dem Griffbrett haben sie einen hellen Ring.'] },
        ],
        achtung: 'In „Kellerlicht“ hast du auf den zwei tiefsten Saiten mit anderen Fingern gegriffen. Für deine Soli gilt ab jetzt überall: zweiter Bund Mittelfinger, dritter Bund Ringfinger.',
        toene: 12,
        echo: { id: 'mitte', text: 'Hier spielst du auf der A-Saite und der D-Saite nach. Beide zweiten Bünde greift der Mittelfinger.' },
        spielen: { text: '„Tiefgarage“ bleibt ganz unten und endet auf dem tiefsten E.', riff: 'tiefgarage', eigenes: 'Frag tief und antworte hoch: Spiel ein paar Töne auf den dicken Saiten und danach ein paar auf den dünnen.' },
        ziel: 'Ich finde alle drei E, ohne lange zu suchen.',
        hilfe: [
          ['Ich komme mit dem Ringfinger kaum bis zur tiefen E-Saite.', 'Schieb den Daumen hinter dem Hals etwas nach unten. Dann kommt die Hand weiter herum, genau wie bei G-Dur.'],
          ['Die dünnen Saiten klingen mit.', 'Leg den Mittelfinger etwas flacher auf. Dann berührt er die dünneren Saiten daneben ganz leicht, und sie bleiben still.'],
          ['Ich verwechsle zweiten und dritten Bund.', 'Nur die beiden E-Saiten und die H-Saite haben ihren Ton im dritten Bund. Bei A, D und G ist es der zweite.'],
          ['Im Video liegen die Töne woanders.', 'Dort geht es später den Hals hinauf. Für dich reicht der Anfang.'],
        ],
        youtube: [
          { id: 'n5hlWrAZ3ds', titel: 'Fünf Töne in E-Moll mit nur zwei Fingern', kanal: 'Carsten Finkenberg | Gitarrenhimmel', dauer: '10 min' },
        ],
      },
      {
        id: '10-2', titel: 'Die ganze Leiter', minuten: 20, film: 'ganzeleiter', warm: '4-2',
        kurz: 'Zwölf Töne, sechs Saiten, ein Pendel: Heute spielst du die ganze Tonleiter im Wechselschlag. Langsam ist dabei genau richtig.',
        basis: [['4-1', 'Wechselschlag: runter auf die Zahl, rauf auf das Und'], ['4-2', 'Beim Pendeln die Saite wechseln'], ['10-1', 'Die tiefen Töne'], ['9-3', 'Die hohen Töne']],
        neu: [
          { titel: 'Erst nur mit Abschlägen', schritte: [
            'Spiel von der tiefen E-Saite bis zur dünnen E-Saite. Auf jeder Saite kommen zwei Töne: erst leer, dann gegriffen.',
            'Geh denselben Weg zurück. Jetzt kommt auf jeder Saite zuerst der gegriffene Ton, dann der leere.',
            'Mach das so langsam, dass du nie anhalten musst.'] },
          { titel: 'Dann mit dem Pendel', schritte: [
            'Zwei Töne auf jeder Saite passen genau zum Pendel: runter und rauf.',
            'Jede neue Saite fängt also mit einem Abschlag an, auf dem Hinweg und auf dem Rückweg.',
            'Das Pendel bleibt klein. Nur der Arm rückt von Saite zu Saite ein Stück weiter.',
            'Fang bei Tempo 50 an. Klappt es zweimal hintereinander, geh fünf Schläge höher.'] },
        ],
        spielen: { text: '„Riesenrad“ dreht eine volle Runde über alle sechs Saiten.', riff: 'riesenrad', eigenes: 'Dreh das „Riesenrad“ andersherum: Fang oben an, fahr hinunter und dann wieder hinauf.' },
        ziel: 'Ich spiele die Leiter einmal rauf und runter, ohne dass mein Pendel stockt.',
        hilfe: [
          ['Ich weiß nicht mehr, ob runter oder rauf dran ist.', 'Halt an und zähl laut: „eins und zwei und“. Auf jede Zahl geht es runter, auf jedes „und“ rauf.'],
          ['Beim Saitenwechsel bleibe ich hängen.', 'Üb nur zwei Saiten, zum Beispiel A und D, viermal hin und zurück. Nimm dann die nächste dazu.'],
          ['Meine Finger kommen nicht hinterher.', 'Stell das Tempo auf 40. Halt Mittelfinger und Ringfinger dicht über den Saiten, dann ist ihr Weg kurz.'],
          ['Es klingt wie eine Übung und nicht wie Musik.', 'Spiel nur ein Stück der Leiter und lass den letzten Ton lange klingen. So fangen viele Soli an.'],
        ],
        youtube: [
          { id: 'wqNDw-FKJCo', titel: 'Wechselschlag auf einer Saite, zum Auffrischen', kanal: 'Gitarre lernen (werdemusiker.de)', dauer: '7 min' },
          { id: '2QhybD9REXo', titel: 'Wechselschlag bei Melodien und Riffs', kanal: 'Fingerfux', dauer: '8 min' },
        ],
      },
      {
        id: '10-3', titel: 'Hammer-on', minuten: 20, film: 'hammeron', warm: '10-1',
        kurz: 'Ein Anschlag, zwei Töne. Den zweiten macht dein Finger ganz allein, und das klingt schön weich.',
        basis: [['10-1', 'Leer und zweiter Bund auf A-Saite und D-Saite'], ['9-3', 'Leer und zweiter Bund auf der G-Saite'], ['2-2', 'Achtel gleichmäßig zählen'], ['4-1', 'Das Pendel der Schlaghand']],
        neu: [
          { titel: 'Wie eine Mausefalle', schritte: [
            'Halt den Mittelfinger dicht über den zweiten Bund der G-Saite.',
            'Schlag die leere G-Saite an und lass sie klingen.',
            'Lass den Finger auf die Saite schnellen, dicht vor das Bundstäbchen. Schlag dabei nicht noch einmal an.',
            'Der Finger bleibt liegen, und du hörst den höheren Ton.'] },
          { titel: 'Schnell, nicht fest', schritte: [
            'Setz den Finger zum Vergleich ganz langsam auf. Der Ton ist weg, denn der Finger hat die Saite gebremst.',
            'Lass ihn jetzt schnell aufkommen. Der Ton klingt weiter, obwohl du kaum Kraft brauchst.',
            'Üb dasselbe auf der D-Saite und auf der A-Saite.'] },
          { titel: 'Im Takt', schritte: [
            'Der Anschlag kommt auf die Zahl, der Hammer-on auf das „und“.',
            'Die Schlaghand pendelt auf „und“ wie immer nach oben, nur ohne die Saite zu treffen.',
            'Im Tab steht über dem Hammer-on ein h. Ein Bogen verbindet die beiden Töne.'] },
        ],
        spielen: { text: '„Mausefalle“ hat sieben Hammer-ons. Zähl laut mit, dann kommt der Finger genau auf „und“.', riff: 'mausefalle', eigenes: 'Nimm „Achterbahn“ und mach aus den ersten beiden Tönen einen Hammer-on.' },
        ziel: 'Fünf Hammer-ons hintereinander sind gut zu hören.',
        hilfe: [
          ['Der zweite Ton ist kaum zu hören.', 'Der Finger ist zu langsam oder landet zu weit weg vom Bundstäbchen. Hol nur ganz wenig Schwung und triff dicht davor.'],
          ['Der zweite Ton kommt zu früh.', 'Zähl laut „eins und“. Der Finger kommt erst auf „und“.'],
          ['Meine Fingerkuppe tut weh.', 'Mach für heute Schluss damit. Zehn Stück am Tag reichen, und du brauchst Tempo, keine Kraft.'],
          ['Es klappt heute gar nicht.', 'Das ist bei dieser Technik normal. Mach ruhig mit der nächsten Lektion weiter und probier jeden Tag ein paar. Dein Solo geht auch ohne.'],
          ['Das kann ich schon.', 'Dann nimm den Ringfinger: dünne E-Saite leer, danach der dritte Bund. Das ist deutlich schwerer.'],
        ],
        youtube: [
          { id: 'R8nTSlOsEsI', titel: 'Hammer-ons erklärt, mit Übung', kanal: 'Justin Guitar auf Deutsch', dauer: '5 min' },
          { id: 'Ot5Htgo-yVk', titel: 'Hammer-on, kurz gezeigt', kanal: 'GitarrenTunes', dauer: '3 min' },
        ],
      },
      {
        id: '10-4', titel: 'Eine Idee, viele Gesichter', minuten: 20, film: 'eineidee', warm: '9-3',
        kurz: 'Für ein langes Solo brauchst du nicht viele Ideen. Eine reicht, wenn du sie immer wieder ein bisschen veränderst.',
        basis: [['9-2', 'Eine kurze Frage erfinden'], ['10-1', 'Dieselben Töne tief und hoch'], ['10-3', 'Hammer-on']],
        neu: [
          { titel: 'Merk dir deine Idee', schritte: [
            'Erfinde eine Idee aus drei oder vier Tönen.',
            'Spiel sie dreimal genau gleich. Klappt das nicht, mach sie kürzer.',
            'So eine kleine Idee heißt in der Musik Motiv.'] },
          { titel: 'Ändere immer nur eine Sache', schritte: [
            'Langer Schluss: Lass vorn einen Ton weg und den letzten dafür länger klingen.',
            'Mit Pause: Lass einen Ton in der Mitte weg und bleib dort still.',
            'Tiefer: Spiel deine Idee auf den dicken Saiten. Ähnlich reicht.',
            'Mit Hammer-on: Fang mit der leeren G-Saite an und lass den Mittelfinger in den zweiten Bund schnellen.'] },
        ],
        spielen: { text: 'Die App spielt eine Idee und zeigt dir fünf Karten. Jede sagt dir, was du änderst. Niemand bewertet das.', ideen: true, eigenes: 'Stell auf „Meine Idee“ und spiel alle fünf Karten mit deiner eigenen.' },
        ziel: 'Ich habe eine Idee auf drei Arten gespielt.',
        hilfe: [
          ['Ich vergesse meine Idee.', 'Dann ist sie zu lang. Nimm nur zwei oder drei Töne oder schreib sie als Tab auf.'],
          ['Es geht mir zu schnell.', 'Stell das Tempo auf 50. Oder hör in einer Runde nur zu und steig in der nächsten wieder ein.'],
          ['Ich finde die tiefe Fassung nicht.', 'Das Griffbrett zeigt dir bei „Tiefer“ die passenden Töne. Achte nur darauf, ob es gerade hinauf oder hinunter geht.'],
          ['Der Hammer-on klappt noch nicht.', 'Schlag beide Töne einzeln an. Die Idee funktioniert genauso.'],
        ],
        youtube: [
          { id: 'B-YLMaH45q4', titel: 'Ein Solo aus nur drei Tönen, auch mit Hammer-on', kanal: 'GitarrenTunes', dauer: '11 min' },
        ],
      },
      {
        id: '10-5', titel: 'Dein großes Solo', minuten: 20, film: 'grossessolo', warm: '10-1', klang: true, kapo: false,
        kurz: 'Heute kommt nichts Neues dazu. Du baust aus einer einzigen Idee ein Solo mit 16 Takten und spielst es am Ende zu „Sweater Weather“. Nimm dir dafür ein paar Tage.',
        basis: [['10-4', 'Eine Idee verändern'], ['9-5', 'Ein Solo nach Bauplan'], ['10-1', 'Dreimal E als Zuhause'], ['8-4', 'Den Kapodaster ansetzen'], ['8-5', 'Der Song „Sweater Weather“']],
        neu: [
          { titel: 'Dein Bauplan: 16 Takte', schritte: [
            'Takt 1 bis 4: Spiel deine Idee und lass Platz für Pausen.',
            'Takt 5 bis 8: Spiel dieselbe Idee tiefer, auf den dicken Saiten.',
            'Takt 9 bis 12: Ändere eine Sache. Nimm eine Karte aus „Eine Idee, viele Gesichter“.',
            'Takt 13 bis 16: Werde ruhiger und komm auf einem E nach Hause.'] },
          { titel: 'Zum Original', schritte: [
            'Setz den Kapodaster in den dritten Bund. Deine Griffe bleiben gleich, und deine fünf Töne passen zum Song.',
            'Hör dir den Song zuerst einmal an, ohne zu spielen.',
            'Der Song ist schnell. Nimm wenige, lange Töne, am Anfang nur einen pro Takt.',
            'Spiel dein eigenes Solo. Es muss nicht so klingen wie etwas aus dem Song.'] },
        ],
        spielen: { text: '„Nordstern“ ist nach diesem Bauplan gemacht. Du musst nicht alles nachspielen. Tippe einen Teil an, hör zu und klau dir eine Idee.', riff: 'nordstern', band: 'Und jetzt dein eigenes Solo. Die Band spielt 16 Takte und zeigt dir, welcher Teil gerade dran ist. Danach hört sie von allein auf.', weit: true, eigenes: 'Nimm dich heute auf und in einer Woche noch einmal. Hör dir dann beide Aufnahmen an.' },
        ziel: 'Ich habe ein Solo mit 16 Takten gespielt oder aufgenommen, egal wie einfach.',
        hilfe: [
          ['16 Takte sind mir zu lang.', 'Spiel nur den ersten und den letzten Teil und hör dazwischen der Band zu. Beim nächsten Mal nimmst du einen Teil dazu.'],
          ['Ich habe keinen Kapodaster.', 'Dann spiel zur Begleitband, das ist genauso gut. Zum Original passen deine Töne nur mit Kapodaster.'],
          ['Ein Ton reibt sich mit dem Song.', 'Geh einfach zum nächsten Ton weiter. Lange Töne klingen auf E und G meistens am ruhigsten.'],
          ['Der Wechsel zu den dicken Saiten ist zu weit.', 'Lass den Takt davor mit einem langen Ton ausklingen. Dann hast du Zeit umzugreifen.'],
        ],
        youtube: [
          { id: 'FvL4hWbWZT0', titel: 'Fünf Schritte zu einem Solo', kanal: 'Gitarrenvideounterricht', dauer: '11 min' },
          { id: 'Ao81ziiXHhs', titel: '„Sweater Weather“ vom Album', kanal: 'The Neighbourhood', dauer: '4 min' },
        ],
      },
    ],
  },
  { etappen: [11, 12], titel: 'Auftritt', ziel: 'Dein Lieblingssong vor Publikum', inhalt: 'Üben, verfeinern, vorspielen' },
];
export const LEKTIONEN = ETAPPEN.flatMap(e => e.lektionen ?? []);
export const lektion = id => LEKTIONEN.find(l => l.id === id);

export const RICHTUNG = {
  rechts: { name: 'Rechtsherum', text: 'Die rechte Hand schlägt an, die linke greift. Passt zu einer normalen Gitarre.' },
  links: { name: 'Linkshänder-Gitarre', text: 'Die linke Hand schlägt an, die rechte greift. Griffbrett und Videos sind gespiegelt.' },
};
export const RICHTUNG_HINWEIS = [
  'Nimm „Linkshänder-Gitarre“ nur bei einer echten oder von Fachleuten umgebauten Linkshänder-Gitarre.',
  'Drehst du eine normale Gitarre einfach um, liegt die tiefe E-Saite unten statt oben. Dann stimmen die Bilder hier nicht.',
  'Nur die Saiten umzuspannen reicht nicht: Sattel und Steg sind für jede Saite passend gemacht und müssten mit umgebaut werden.',
  'Tabs sehen in beiden Richtungen gleich aus.',
];
export const RICHTUNG_FINDEN = {
  titel: 'Welche Richtung passt zu dir?',
  text: ['Viele Linkshänder spielen rechtsherum, viele linksherum. Beides ist richtig. Der Greifhand fällt es am Anfang immer schwer, daran kannst du die Richtung nicht erkennen. Achte lieber auf die Schlaghand, denn sie macht den Rhythmus.'],
  schritte: [
    'Klatsch zu einem Lied, das du magst. Welche Hand bewegt sich mehr?',
    'Spiel Luftgitarre, ohne nachzudenken. Welche Hand schlägt an?',
    'Spiel ein bis zwei Wochen rechtsherum auf deiner Gitarre. Wird der Rhythmus leichter, ist das deine Richtung.',
    'Fühlt sich der Rhythmus danach immer noch falsch an? Dann probier in einem Musikgeschäft eine echte Linkshänder-Gitarre aus.'],
};
// Seite zum Nachschlagen unter „Werkzeuge“. Bewusst ohne Marken, denn jeder Verstärker ist etwas anders beschriftet.
export const KLANG = [
  { titel: 'Kopfhörer anschließen', bild: true, schritte: [
    'Dreh die Lautstärke am Verstärker ganz auf null.',
    'Steck den Kopfhörer in die kleine Buchse am Verstärker. Oft steht dort Phones oder Headphones. Der Lautsprecher geht dann meist von selbst aus.',
    'Hat das Kabel am anderen Ende einen großen Stecker? Der kommt in den Kopfhörer.',
    'Schlag eine Saite an und dreh langsam lauter, bis du sie leise hörst. Setz den Kopfhörer erst dann auf.'],
    achtung: 'In die Buchse für das Gitarrenkabel gehört der Kopfhörer nie, auch wenn sein großer Stecker dort hineinpasst.' },
  { titel: 'Schütz deine Ohren', punkte: [
    'Stell die Gitarre nur so laut, dass du noch hörst, wenn dich jemand neben dir anspricht.',
    'Dreh immer erst leiser, bevor du ein Kabel steckst oder ziehst oder den Klang umschaltest. Sonst kann es plötzlich laut knallen.',
    'Nimm den Kopfhörer nach spätestens einer Stunde ab und mach eine Pause.',
    'Pfeift oder rauscht es danach in den Ohren? Dann war es zu laut. Sag es deinen Eltern und lass den Kopfhörer erst einmal weg.'] },
  { titel: 'Klar oder verzerrt', punkte: [
    'Klar: Der Schalter für Overdrive ist aus. Bass, Middle und Treble stehen auf der Mitte.',
    'Verzerrt: Dreh leiser, schalte Overdrive ein und dreh den Gain ein Stück auf. Danach langsam wieder lauter.',
    'Du findest den Schalter nicht? Oft ist er ein kleiner Knopf neben der Buchse für das Gitarrenkabel. Er kann auch Drive oder Channel heißen. Ist er aus, bewirkt der Gain-Regler bei manchen Verstärkern nichts.',
    'Rauscht es stark, dreh den Gain zurück. Klingt es schrill, dreh Treble zurück. Im Kopfhörer hörst du beides besonders deutlich.'] },
  { titel: 'App und Gitarre zusammen hören', schritte: [
    'Such am Verstärker die kleine Buchse mit der Aufschrift AUX. Dort kommt der Ton vom Handy hinein.',
    'Verbinde sie mit dem Handy. Dafür brauchst du ein Kabel mit zwei kleinen Klinkensteckern. Hat dein Handy keine Kopfhörerbuchse, kommt noch ein Adapter für USB-C dazu.',
    'Stell das Handy zuerst ganz leise. Wie laut die App ist, regelst du am Handy, die Gitarre am Verstärker.',
    'Bleibt das Stimmgerät oder das Hör-Echo stumm? Dann zieh das Kabel am Handy kurz ab, damit das Mikrofon wieder zuhört. Leg das Handy nah an die Gitarre.'],
    zusatz: 'Ohne dieses Kabel geht es auch: Lass ein Ohr frei und stell das Handy laut. Und hat dein Kopfhörer eine zweite Buchse, kann dort oft jemand mit einem eigenen Kopfhörer mithören.' },
  { titel: 'Schalter und Hebel an der Gitarre', punkte: [
    'Der Schalter wählt aus, welche Tonabnehmer arbeiten. Zum Steg hin klingt es hell und kräftig, gut für Riffs und Powerchords. Zum Hals hin klingt es weich.',
    'Spiel denselben Ton in jeder Stellung und hör auf den Unterschied. Kaputt machen kannst du dabei nichts.',
    'Den Hebel am Steg lässt du am Anfang weg. Er verändert die Spannung aller Saiten und verstimmt sie leicht. Heb ihn gut auf.'] },
  { titel: 'Wenn du fertig bist', schritte: [
    'Dreh die Lautstärke am Verstärker auf null und nimm den Kopfhörer ab.',
    'Schalte den Verstärker aus.',
    'Zieh erst jetzt die Kabel. Fass dabei am Stecker an, nicht am Kabel.'] },
];
export const ELTERN = [
  ['Du musst nicht Gitarre spielen können', ['Die App erklärt alles Schritt für Schritt. Weiß dein Kind nicht, wie es greifen soll, tippt beim Riff auf „Schritt für Schritt“. Dann zeigt eine gezeichnete Hand jeden Ton einzeln und wartet. Am meisten hilfst du mit Interesse: Lass dir etwas vorspielen, frag nach dem Lieblingsriff, hör zu.']],
  ['So bleibt die Lust erhalten', [
    '15 bis 20 Minuten reichen. Lieber oft und kurz als selten und lang.',
    'Eine Etappe hat fünf Lektionen, die erste hat sechs. Wer fast jeden Tag übt, braucht etwa eine Woche. Zwei oder drei Wochen sind genauso gut.',
    'Etappe 5 mit den Powerchords, die Etappen 6 bis 8 mit den vollen Akkorden und Etappe 10 mit dem großen Solo brauchen mehr Zeit. Rechnet dafür jeweils ruhig mit zwei bis drei Wochen.',
    'Dein Kind entscheidet, wann geübt wird und welche Songs drankommen. Wer selbst bestimmt, bleibt eher dabei.',
    'Ab Etappe 9 erfindet dein Kind eigene Melodien. Dabei gibt es kein Richtig und kein Falsch. Frag lieber: „Welche Stelle gefällt dir am besten?“',
    'Lob das Dranbleiben und nicht das Talent: „Das klang heute viel gleichmäßiger.“',
    'Pausentage gehören dazu. Die App zählt keine Serien und nichts geht verloren.',
    'Hinweise zu falschen Tönen sind meist nicht nötig. Sie sind beim Üben zu hören.',
    'Das Hör-Echo geht auch zu zweit: Klatsch einen kurzen Rhythmus vor, dein Kind spielt ihn auf einer Saite nach.',
    'Beim Hör-Echo kann das Handy zuhören und zeigen, welche Töne stimmen. Der Ton bleibt auf dem Handy und wird nicht gespeichert. Es kann sich verhören, dann zählt das eigene Ohr.']],
  ['Was ihr braucht', [
    'Kabel und Gurt.',
    'Einen Kopfhörer mit Kabel, der in die Kopfhörerbuchse des Verstärkers passt. Ein Kopfhörer nur mit Bluetooth geht an den meisten Verstärkern nicht.',
    'Wenn App und Gitarre zusammen im Kopfhörer klingen sollen: ein Klinkenkabel für den AUX-Eingang am Verstärker. Hat das Handy keine Kopfhörerbuchse, dazu einen Adapter von USB-C auf Klinke mit eingebautem Wandler. Auf der Packung steht dann „DAC“.',
    'Ein paar Plektren, dünn bis mittel, etwa 0,5 bis 0,7 Millimeter.',
    'Einen Satz Ersatzsaiten. Dünne Saiten, Stärke 9 oder 10, lassen sich leichter drücken.',
    'Ab Etappe 8 einen Kapodaster. Das ist eine Klemme für den Gitarrenhals. Nehmt einen für E- oder Westerngitarre, denn der ist leicht gewölbt. Am besten lässt sich der Druck einstellen.']],
  ['Lohnt sich: einmal einstellen lassen', ['Liegen die Saiten zu hoch über dem Griffbrett, ist das Greifen unnötig schwer. Ein Musikgeschäft kann das prüfen und einstellen. Das macht am Anfang oft mehr aus als eine teurere Gitarre.']],
  ['Rechts- oder linksherum', ['Beides ist richtig. Probiert die vorhandene Gitarre ein bis zwei Wochen aus. Entscheidend ist, mit welcher Hand sich der Rhythmus gut anfühlt. Für linksherum braucht es eine echte Linkshänder-Gitarre. Eine normale Gitarre nur umzubespannen reicht nicht.']],
  ['Darauf bitte achten', [
    'Kopfhörer am Verstärker: erst leise drehen, dann aufsetzen. Hört ihr die Gitarre daneben noch deutlich aus dem Kopfhörer, ist es zu laut. Alles dazu steht bei den Werkzeugen unter „Klang und Kopfhörer“.',
    'Pfeift oder rauscht es nach dem Üben in den Ohren, braucht das Gehör eine Pause. Ist es am nächsten Tag nicht weg, geht zum Arzt.',
    'Empfindliche Fingerkuppen sind in den ersten Wochen normal. Schmerzen im Handgelenk, im Arm oder im Rücken sind es nicht. Dann Pause machen und die Haltung prüfen.',
    'Eine App kann die Haltung nicht sehen. Ein oder zwei Stunden bei einer Gitarrenlehrkraft lohnen sich, am besten früh.']],
];
