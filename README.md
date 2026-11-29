# 24 kleine Momente für uns

Mobiler Adventskalender für Dezember 2026. Keine Abhängigkeiten, kein Backend, kein Build.

## Veröffentlichen

1. In GitHub unter **Settings → Pages** als Source **Deploy from a branch** wählen.
2. Branch **main** und Ordner **/ (root)** auswählen und speichern.
3. Sobald Pages den veröffentlichten Link anzeigt, diesen öffnen. Auf dem iPhone in Safari über Teilen → Zum Home-Bildschirm hinzufügen.

## Vorschau

An die veröffentlichte URL `?preview=1` anhängen, um alle 24 Türchen sofort zu öffnen. Der Vorschaufortschritt wird nicht gespeichert. Ohne Parameter gilt die Berliner Ortszeit: Die Türchen öffnen sich ab dem jeweiligen Dezembertag; nach dem 24.12. bleiben sie zugänglich. Der Fortschritt und der Gewinn des Glücksrads werden lokal im jeweiligen Browser gespeichert.

## Inhalte ändern

In `index.html` befindet sich oben im JavaScript das Array `DAYS`. Jeder Eintrag entspricht einem Dezembertag. Texte, Gutscheine und Rätsel sind erste Entwürfe. Passe sie vor dem jeweiligen Tag an. Fotos und weitere Medien sind optional. Für Memory genau sechs unterschiedliche Bild-URLs angeben. Texte werden als Klartext dargestellt; Zeilenumbrüche sind über `\n` möglich.

- `letter`: text, optional photo/audio/video/link
- `hearts`: items (fünf kurze Texte)
- `puzzle`: optional photo, text zur Lösung
- `word`: word, hint (nur Buchstaben)
- `scratch`: prize, text
- `memory`: photos (sechs unterschiedliche Bilder; sonst Weihnachtssymbole)
- `quiz`: questions mit q und a (Antwortoptionen)
- `gift`: prize, text, optionale Medien
- `safe`: code, hint, text
- `timeline`: items in korrekter Reihenfolge
- `wheel`: prizes (sechs Date-Ideen empfohlen)
- `hidden`, `catch`: fertige Minispiele
- `riddles`: questions mit q und a (richtige Antwort in Großbuchstaben)

## Privatsphäre

Das Repository ist öffentlich. Alle Inhalte einer statischen Website können im Quellcode eingesehen werden; Datumsfreischaltung und Vorschau sind kein Zugriffsschutz. Keine privaten Fotos, vertraulichen Nachrichten oder personenbezogenen Angaben veröffentlichen. Persönliche Medien nur bei entsprechender Einwilligung und geeigneter Zugriffskontrolle ergänzen. Ein privates Repo allein macht eine veröffentlichte Pages-Website nicht automatisch privat.

## Technische Grenzen

Die App ist für mobile Browser konzipiert und nutzt lokale Browserdaten; keine geräteübergreifende Synchronisierung oder Benutzerkonten. Vor dem Verschenken auf dem Zielgerät testen und die Gutscheintexte sowie Spielinhalte finalisieren.
