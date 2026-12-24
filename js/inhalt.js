// Der ganze Lernweg in zwölf Etappen, eine je Bund. Etappe 1 bis 3 sind ausgebaut, die übrigen sind als Vorschau angelegt.
// Eine Etappe ist etwa eine Woche, darf aber länger dauern. Die App nennt deshalb keine Wochen.
// Jede Lektion hat denselben Ablauf: warm werden, Neues, Musik machen, Ziel. "greif"/"schlag" statt linke/rechte Hand.
// echo: kurze Hörübung aus js/echo.js. youtube: mit werkzeuge/links_pruefen.mjs geprüft. sprache 'en' wird in der App gekennzeichnet.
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
          { titel: 'Finde die Teile', schritte: ['Zeig an deiner Gitarre auf Wirbel, Sattel, Bünde, Tonabnehmer, Steg, Regler und Buchse. Deine Gitarre kann etwas anders aussehen als im Video.'] },
        ],
        richtung: true,
        spielen: { text: 'Schlag auf jede Eins die tiefe E-Saite an. Das ist die dickste. Dein Daumen reicht dafür.', riff: 'einton', eigenes: 'Nimm eine andere Saite, die dir dazu gefällt.' },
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
          { titel: 'Merk dir die Saiten', schritte: ['Von dick nach dünn: E, A, D, G, H, E. Als Merksatz: Eine alte Dame geht heute einkaufen.'] },
          { titel: 'Stimm Saite für Saite', schritte: [
            'Mach es im Raum leise und leg das Handy nah an die Gitarre.',
            'Schalte unten das Stimmgerät ein und schlag eine einzelne Saite an.',
            'Folge der Saite bis zu ihrem Wirbel. Dreh ihn langsam und nur ein kleines Stück.',
            'Zu tief? Dreh, bis der Ton steigt und die Nadel in der Mitte steht.',
            'Zu hoch? Dreh erst etwas zu tief und dann von unten wieder hoch. So hält die Stimmung länger.'] },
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
            'Steck den Kopfhörer ein, aber setz ihn noch nicht auf. Dreh die Lautstärke langsam hoch, bis du die Gitarre leise hörst. Setz ihn erst dann auf.',
            'Für einen klaren Klang: Gain niedrig, Bass, Middle und Treble auf die Mitte.',
            'Am Ende: Lautstärke auf null, ausschalten, dann erst das Kabel ziehen.'] },
          { titel: 'Plektrum halten', schritte: [
            'Krümm den Zeigefinger deiner Schlaghand. Leg das Plektrum seitlich auf das vorderste Glied, die Spitze zeigt zu den Saiten.',
            'Leg den Daumen flach darauf. Etwa ein halber Zentimeter schaut heraus.',
            'Halt es locker. So fest, dass es nicht wegfliegt, aber ohne zu verkrampfen.',
            'Schlag nach unten an, Richtung Boden. Die Bewegung kommt aus dem Handgelenk.'] },
        ],
        achtung: 'Laute Kopfhörer schaden den Ohren, und zwar bleibend. Fang immer leise an.',
        werkzeug: 'metronom', tempo: 60,
        spielen: { text: 'Lass den Motor laufen: auf jeden Schlag ein Abschlag auf der tiefen E-Saite.', riff: 'motor', eigenes: 'Spiel erst ganz leise und werde immer lauter. Danach umgekehrt.' },
        ziel: 'Ich schaffe 16 gleichmäßige Abschläge mit dem Metronom.',
        hilfe: [
          ['Es kommt kein Ton.', 'Prüf der Reihe nach: Kabel ganz drin? Lautstärke an der Gitarre auf? Lautstärke und Gain am Verstärker auf? Steckt noch ein Kopfhörer? Dann ist der Lautsprecher meist stumm.'],
          ['Es brummt.', 'Etwas Brummen ist normal. Geh vom Fernseher und von Ladegeräten weg und dreh den Gain zurück.'],
          ['Das Plektrum dreht sich weg.', 'Das passiert allen. Schieb es zurecht und spiel weiter. Ein dünnes Plektrum ist am Anfang leichter.'],
          ['Mit Kopfhörer höre ich das Handy nicht.', 'Viele Verstärker haben einen Eingang für Musik, oft AUX genannt, oder Bluetooth. Dann kommt das Handy mit auf den Kopfhörer. Sonst leg ein Ohr frei.'],
        ],
        youtube: [
          { id: 'tzzy1CYEm8s', titel: 'Das Plektrum richtig halten, drei Tipps', kanal: 'Matthias Koop', dauer: '5 min' },
          { id: 'LJkEL_H5ido', titel: 'E-Gitarrenverstärker richtig einstellen', kanal: 'session', dauer: '9 min' },
        ],
      },
      {
        id: '1-4', titel: 'Tabs lesen', minuten: 15, film: 'tabs',
        kurz: 'Mit Tabs kannst du fast jedes Lied nachspielen, ganz ohne Noten.',
        neu: [
          { titel: 'Greif deinen ersten Ton', schritte: [
            'Such auf der dicksten Saite den dritten Bund. Zähl vom Sattel aus: eins, zwei, drei.',
            'Setz die Kuppe des Zeigefingers der Greifhand dicht ans dritte Bundstäbchen, aber nicht darauf.',
            'Der Daumen liegt locker hinten in der Mitte des Halses.',
            'Schlag an. Drück nur so fest, dass der Ton klar klingt.'] },
        ],
        werkzeug: 'quiz',
        spielen: { text: 'Such dir drei Zahlen aus 0, 3 und 5 aus und spiel sie auf der tiefen E-Saite. Wenn dir eine Reihe gefällt, schreib sie als Tab auf.', riff: 'einton', eigenes: 'Spiel dieselben Zahlen auf einer anderen Saite.' },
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
        id: '1-5', titel: 'Dein erstes Riff', minuten: 20, film: 'riff',
        kurz: 'Das Riff heißt „Nebelmaschine“. Du brauchst nur eine Saite und zwei Finger.',
        neu: [
          { titel: 'Bau es in kleinen Stücken auf', schritte: [
            'Finger 1 ist dein Zeigefinger. Er greift im dritten Bund. Finger 3 ist dein Ringfinger. Er greift im fünften Bund.',
            'Spiel zuerst nur Takt 1 und 2, ganz langsam. Wiederhole sie, bis du nicht mehr nachdenken musst.',
            'Dann kommen Takt 3 und 4 dazu.',
            'Klappt es dreimal hintereinander, stell das Tempo um fünf höher.'] },
        ],
        werkzeug: 'riff',
        spielen: { text: 'Schalte das Schlagzeug ein und die Gitarre aus dem Handy aus. Jetzt bist du die Gitarre in der Band.', riff: 'nebelmaschine', eigenes: 'Erfinde ein eigenes Riff aus 0, 3 und 5. Gib ihm einen Namen.' },
        ziel: 'Ich spiele „Nebelmaschine“ zweimal hintereinander mit Schlagzeug.',
        hilfe: [
          ['Ich komme nicht hinterher.', 'Stell das Tempo auf 50. Langsam und richtig bringt mehr als schnell und holprig.'],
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
        echo: { id: 'rhythmus', text: 'Jetzt sind deine Ohren dran. Die App spielt einen Takt, du spielst ihn nach. Erst danach schaust du auf den Tab.' },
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
        id: '2-3', titel: 'Vier Finger', minuten: 15, film: 'vierfinger',
        kurz: 'Jeder Finger bekommt seinen eigenen Bund. So kommst du an viele Töne, ohne die Hand zu bewegen.',
        neu: [
          { titel: 'Ein Finger pro Bund', schritte: [
            'Such den fünften Bund. Dort sitzt meist ein Punkt. So weit oben liegen die Bünde enger zusammen als am Sattel, das ist leichter.',
            'Zeigefinger in den fünften Bund, Mittelfinger in den sechsten, Ringfinger in den siebten, kleiner Finger in den achten.',
            'Geh Ton für Ton hoch. Lass dabei die Finger liegen, die schon greifen. Dann ist der kleine Finger nicht allein.',
            'Geh wieder herunter und heb einen Finger nach dem anderen ab. Heb sie nur ein kleines Stück.'] },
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
          ['Es brummt alles durcheinander.', 'Dreh den Gain am Verstärker herunter und üb zuerst nur das Stoppen, ganz ohne Takt.'],
        ],
        youtube: [
          { id: 'XVT7CQ3IQkg', titel: 'Wenn du die Saiten nicht triffst', kanal: 'Bernd Kiltz - Gitarrenvideos', dauer: '8 min' },
          { id: '6qyRsaYCOvw', titel: 'Die richtigen Saiten treffen', kanal: 'Fingerfux', dauer: '17 min' },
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
            'Nimm nun auch den siebten Bund dazu.'] },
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
          { titel: 'Der richtige Klang', schritte: ['Dreh am Verstärker den Gain etwas auf. Das Original klingt so tief, weil die Gitarre dort durch einen Effekt läuft. Deine klingt höher, und das ist richtig so.'] },
        ],
        spielen: { text: 'Spiel das Riff zum Schlagzeug. Fang bei 60 an und geh in kleinen Schritten höher. Das Original liegt bei etwa 120, aber das hat Zeit.', trommel: 60, eigenes: 'Spiel das Riff erst leise und beim zweiten Mal laut. Genau so baut auch der Song Spannung auf.' },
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
          ['„Come As You Are“ passt nicht zur Aufnahme.', 'Nirvana hat die Gitarren dort tiefer gestimmt. Die Griffe sind gleich, deine Gitarre klingt nur etwas höher. Spiel es einfach ohne die Aufnahme.'],
        ],
        youtube: [
          { id: 'p8GJ6es24jw', titel: 'Zugabe: „Come As You Are“ von Nirvana', kanal: 'Gitarre lernen (werdemusiker.de)', dauer: '4 min' },
          { id: 'WhTLHAQdSPA', titel: 'Muss man jeden Tag üben?', kanal: 'GitarrenTunes', dauer: '4 min' },
        ],
      },
    ],
  },
  { etappen: [4], titel: 'Runter und rauf', ziel: 'Das Riff von „Come As You Are“', inhalt: 'Wechselschlag, dein erster Akkord und zwei Powerchords' },
  { etappen: [5], titel: 'Powerchords', ziel: 'Ein Rocksong mit Begleitung', inhalt: 'Verschieben, abdämpfen, verzerren' },
  { etappen: [6, 7, 8], titel: 'Offene Akkorde', ziel: '„About a Girl“ und „Sweater Weather“', inhalt: 'Erst E, Am, A und D, dann G und C, Akkorde wechseln' },
  { etappen: [9, 10], titel: 'Solo', ziel: 'Über Musik improvisieren', inhalt: 'Moll-Pentatonik, schneller Wechselschlag, Hammer-on' },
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
export const ELTERN = [
  ['Du musst nicht Gitarre spielen können', ['Die App erklärt alles Schritt für Schritt. Am meisten hilfst du mit Interesse: Lass dir etwas vorspielen, frag nach dem Lieblingsriff, hör zu.']],
  ['So bleibt die Lust erhalten', [
    '15 bis 20 Minuten reichen. Lieber oft und kurz als selten und lang.',
    'Eine Etappe hat fünf Lektionen. Wer fast jeden Tag übt, braucht etwa eine Woche. Zwei oder drei Wochen sind genauso gut.',
    'Dein Kind entscheidet, wann geübt wird und welche Songs drankommen. Wer selbst bestimmt, bleibt eher dabei.',
    'Lob das Dranbleiben und nicht das Talent: „Das klang heute viel gleichmäßiger.“',
    'Pausentage gehören dazu. Die App zählt keine Serien und nichts geht verloren.',
    'Hinweise zu falschen Tönen sind meist nicht nötig. Sie sind beim Üben zu hören.',
    'Das Hör-Echo geht auch zu zweit: Klatsch einen kurzen Rhythmus vor, dein Kind spielt ihn auf einer Saite nach.']],
  ['Was ihr braucht', [
    'Kabel und Gurt.',
    'Ein paar Plektren, dünn bis mittel, etwa 0,5 bis 0,7 Millimeter.',
    'Einen Satz Ersatzsaiten. Dünne Saiten, Stärke 9 oder 10, lassen sich leichter drücken.',
    'Ab Etappe 6 einen Kapodaster. Das ist eine Klemme für den Gitarrenhals.']],
  ['Lohnt sich: einmal einstellen lassen', ['Liegen die Saiten zu hoch über dem Griffbrett, ist das Greifen unnötig schwer. Ein Musikgeschäft kann das prüfen und einstellen. Das macht am Anfang oft mehr aus als eine teurere Gitarre.']],
  ['Rechts- oder linksherum', ['Beides ist richtig. Probiert die vorhandene Gitarre ein bis zwei Wochen aus. Entscheidend ist, mit welcher Hand sich der Rhythmus gut anfühlt. Für linksherum braucht es eine echte Linkshänder-Gitarre. Eine normale Gitarre nur umzubespannen reicht nicht.']],
  ['Darauf bitte achten', [
    'Kopfhörer am Verstärker: erst leise drehen, dann aufsetzen.',
    'Empfindliche Fingerkuppen sind in den ersten Wochen normal. Schmerzen im Handgelenk, im Arm oder im Rücken sind es nicht. Dann Pause machen und die Haltung prüfen.',
    'Eine App kann die Haltung nicht sehen. Ein oder zwei Stunden bei einer Gitarrenlehrkraft lohnen sich, am besten früh.']],
];
