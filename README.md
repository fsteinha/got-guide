# Der Eiserne Thron - Runden-Guide

Ein mobiler Runden- und Hilfsguide für das Brettspiel **Der Eiserne Thron: Das Brettspiel** für 3 bis 6 Spieler.

Die Anwendung führt durch die zehn Spielrunden, zeigt die jeweiligen Phasen und bietet zwei zusätzliche Helfer für Wildlingsangriffe und Gefechte. Sie ist als reine statische Webanwendung umgesetzt und kann als Progressive Web App installiert werden.

Vorlage ist die Anleitung https://www.brettspiele-report.de/images/d/der-eiserne-thron/Spielanleitung-Der-Eiserne-Thron.pdf

## Funktionen

- Rundenfortschritt von 1 bis 10
- Westeros-Phase mit Kartenwahl aus den drei Westeros-Stapeln
- Anzeige der Karteneffekte und Wildlingsymbole
- Wildlingsangriffe mit Bedrohungsstärke, Kartenvorschau und Sieg-/Niederlagenresultat
- Übersichtliche Anleitung der Planungs- und Aktionsphase
- Kampfrechner mit Einheiten, Befehlsbonus, Unterstützung und Valyrischer-Stahl-Klinge
- Auswahl aller Hauskarten mit Stärke sowie Kartenfähigkeit
- Responsives, dunkles Design für Smartphones, Tablets und Desktop-Browser

## Spielablauf

Eine Runde besteht aus den folgenden drei Phasen:

1. **Westeros-Phase**
   - In Runde 1 wird diese Phase übersprungen.
   - Ab Runde 2 werden je eine Karte aus den Westeros-Stapeln I bis III gewählt und ausgeführt.
   - Manche Karten erhöhen die Bedrohung der Wildlinge.

2. **Planungsphase**
   - Befehlsmarker werden verdeckt auf Gebiete gelegt.
   - Anschließend werden alle Marker aufgedeckt.
   - Der Besitzer des Botenrabens darf einen eigenen Befehl austauschen oder die oberste Wildlingskarte einsehen.

3. **Aktionsphase**
   - Überfallbefehle werden in der Reihenfolge der Einflussleiste des Eisernen Throns ausgeführt.
   - Marschbefehle lösen Marschbewegungen und gegebenenfalls Kämpfe aus.
   - Machtzuwachsbefehle bringen Machtmarker oder erlauben je nach Spezialbefehl Rekrutierung.

Das Spiel endet nach Runde 10 oder sofort, wenn ein Haus sieben Gebiete mit einer Burg oder Festung kontrolliert.

## Bedienung

1. Öffne `src/index.html` über einen lokalen Webserver.
2. Mit **Weiter** gelangst du zur nächsten Etappe der Runde.
3. Mit **Zurück** kannst du eine Etappe korrigieren.
4. Unter **Wildlingsangriff** legst du die gezogene Wildlingskarte fest und siehst die Folgen für Sieg oder Niederlage.
5. Unter **Kampfrechner** wählst du für Angreifer und Verteidiger ein Haus und eine Hauskarte und trägst Einheiten, Boni und Unterstützung ein.

Der Kampfrechner unterstützt die Zahlenermittlung eines Gefechts. Hauskarten-Fähigkeiten und andere besondere Kampfregeln müssen weiterhin gemäß der Originalanleitung ausgeführt werden.

## Lokal starten

Da die Anwendung JavaScript-Module nicht benötigt, kann sie direkt als statische Seite bereitgestellt werden. Für einen lokalen Test eignet sich beispielsweise:

```bash
cd src
python3 -m http.server 8000
```

Danach ist der Guide unter <http://localhost:8000> erreichbar.

Als Alternative kann der Ordner `src` auf einen beliebigen statischen Webhost oder GitHub Pages veröffentlicht werden.

## Projektstruktur

```text
src/
├── index.html      Seitenstruktur und Modals
├── style.css       Responsives dunkles Layout
├── app.js          Rundenablauf, Wildlings- und Kampflogik
├── cards.js        Westeros-, Wildlings- und Hauskarten
├── manifest.json   Metadaten für die installierbare Web-App
├── sw.js           Service-Worker-Datei
└── img/            Kartenbilder
```

## Regeln und Quelle

Diese Anwendung ist ein Begleitguide und ersetzt nicht die vollständige Regelreferenz. Für die verbindlichen Regeln des Spiels gilt die Original-Spielanleitung:

- [Deutsche Anleitung: Der Eiserne Thron: Das Brettspiel](https://www.brettspiele-report.de/images/d/der-eiserne-thron/Spielanleitung-Der-Eiserne-Thron.pdf)

## Hinweis

„Der Eiserne Thron: Das Brettspiel“ sowie alle genannten Figuren, Häuser und Markennamen sind Bestandteile beziehungsweise Marken der jeweiligen Rechteinhaber. Dieses Projekt ist ein unabhängiger Hilfsguide und nicht offiziell mit dem Verlag oder den Rechteinhabern verbunden.
