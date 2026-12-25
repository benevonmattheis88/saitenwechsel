# Saitenwechsel

Eine Web-App zum E-Gitarrelernen für Anfängerinnen und Anfänger, auf Deutsch und ohne Vorkenntnisse. Zwölf Etappen, 15 bis 20 Minuten am Tag. Eine Etappe dauert etwa eine Woche oder so lange, wie es eben braucht. Fertig sind bisher die Etappen 1 bis 10.

- kurze Filme, Übungen und ein kleines Ziel je Lektion
- „Schritt für Schritt“: Eine gezeichnete Hand zeigt jeden Griff einzeln, ein Satz nennt Finger, Saite und Bund, und die App wartet, bis man weitertippt
- Griffbrett, Tabs, Schlagzeug zum Mitspielen, Metronom, Stimmgerät und Referenztöne
- Seite „Klang und Kopfhörer“: Verstärker, Kopfhörer und Schalter an der Gitarre einfach erklärt
- Hör-Echo: einen Takt nach Gehör nachspielen. Auf Wunsch hört das Handy zu und zeigt, welche Töne stimmen. Der Ton wird nur im Arbeitsspeicher verglichen, nichts wird gespeichert oder verschickt.
- umschaltbar: rechtsherum oder Linkshänder-Gitarre. Gespiegelt werden Griffbrett und Filme, nie die Tabs.
- läuft nach dem ersten Besuch ohne Internet, ohne Anmeldung, Werbung und Tracking. Alles bleibt auf dem Gerät.

## Aufbau
Reines HTML, CSS und JavaScript, kein Baukasten nötig. Die Lerninhalte stehen in `js/inhalt.js`, die Riffs in `js/riffs.js`.

```bash
node werkzeuge/bauen.mjs
```
Nach jeder Änderung ausführen. Das Skript packt neue Filme, schreibt `js/medien.js` und `sw.js` und sorgt so dafür, dass Handys die neue Fassung bemerken.

```bash
node --test tests/*.mjs
```

```bash
node werkzeuge/links_pruefen.mjs
```

Filme mit gesprochener Erklärung liegen verschlüsselt vor (`medien/*.bin`) und öffnen sich nur mit einem privaten Link. Alle Töne, Riffs und Filme sind selbst erstellt.

Schrift: [Inter](https://rsms.me/inter/) von The Inter Project Authors, SIL Open Font License 1.1.
