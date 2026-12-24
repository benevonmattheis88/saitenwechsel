// Der ganze Lernweg. Woche 1 ist ausgebaut, die übrigen Stufen sind als Vorschau angelegt.
// Jede Lektion hat denselben Ablauf: warm werden, Neues, Musik machen, Ziel. "greif"/"schlag" statt linke/rechte Hand.
// youtube: mit werkzeuge/links_pruefen.mjs geprüft. sprache 'en' wird in der App gekennzeichnet.
export const WOCHEN = [
  {
    wochen: [1], titel: 'Start', ziel: 'Dein erstes Riff auf einer Saite',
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
  { wochen: [2, 3], titel: 'Riffs', ziel: 'Seven Nation Army', inhalt: 'Greiftechnik, Puls und Saitenwechsel' },
  { wochen: [4, 5], titel: 'Powerchords', ziel: 'Ein Rocksong mit Begleitung', inhalt: 'Verschieben, abdämpfen, verzerren' },
  { wochen: [6, 7, 8], titel: 'Offene Akkorde', ziel: 'Zwei ganze Songs', inhalt: 'Em, E, A und D, später Am, C und G' },
  { wochen: [9, 10], titel: 'Solo', ziel: 'Über Musik improvisieren', inhalt: 'Moll-Pentatonik, Wechselschlag, Hammer-on' },
  { wochen: [11, 12], titel: 'Auftritt', ziel: 'Dein Lieblingssong vor Publikum', inhalt: 'Üben, verfeinern, vorspielen' },
];
export const LEKTIONEN = WOCHEN.flatMap(w => w.lektionen ?? []);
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
    'Dein Kind entscheidet, wann geübt wird und welche Songs drankommen. Wer selbst bestimmt, bleibt eher dabei.',
    'Lob das Dranbleiben und nicht das Talent: „Das klang heute viel gleichmäßiger.“',
    'Pausentage gehören dazu. Die App zählt keine Serien und nichts geht verloren.',
    'Hinweise zu falschen Tönen sind meist nicht nötig. Sie sind beim Üben zu hören.']],
  ['Was ihr braucht', [
    'Kabel und Gurt.',
    'Ein paar Plektren, dünn bis mittel, etwa 0,5 bis 0,7 Millimeter.',
    'Einen Satz Ersatzsaiten. Dünne Saiten, Stärke 9 oder 10, lassen sich leichter drücken.',
    'Ab Woche 6 einen Kapodaster. Das ist eine Klemme für den Gitarrenhals.']],
  ['Lohnt sich: einmal einstellen lassen', ['Liegen die Saiten zu hoch über dem Griffbrett, ist das Greifen unnötig schwer. Ein Musikgeschäft kann das prüfen und einstellen. Das macht am Anfang oft mehr aus als eine teurere Gitarre.']],
  ['Rechts- oder linksherum', ['Beides ist richtig. Probiert die vorhandene Gitarre ein bis zwei Wochen aus. Entscheidend ist, mit welcher Hand sich der Rhythmus gut anfühlt. Für linksherum braucht es eine echte Linkshänder-Gitarre. Eine normale Gitarre nur umzubespannen reicht nicht.']],
  ['Darauf bitte achten', [
    'Kopfhörer am Verstärker: erst leise drehen, dann aufsetzen.',
    'Empfindliche Fingerkuppen sind in den ersten Wochen normal. Schmerzen im Handgelenk, im Arm oder im Rücken sind es nicht. Dann Pause machen und die Haltung prüfen.',
    'Eine App kann die Haltung nicht sehen. Ein oder zwei Stunden bei einer Gitarrenlehrkraft lohnen sich, am besten früh.']],
];
