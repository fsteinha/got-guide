const HOUSE_CARDS = {
  stark: {
    name: "Haus Stark",
    color: "#8c9ba5",
    cards: [
      { id: "stark_eddard_stark", name: "Eddard Stark", str: 4, swords: 2, towers: 0, text: "Keine Spezialfähigkeit (2 Schwerter)." },
      { id: "stark_robb_stark", name: "Robb Stark", str: 3, swords: 0, towers: 0, text: "Wenn du diesen Kampf gewinnst, darfst du bestimmen, wohin sich der Gegner zurückzieht (muss ein legales Gebiet sein)." },
      { id: "stark_roose_bolton", name: "Roose Bolton", str: 2, swords: 0, towers: 0, text: "Wenn du diesen Kampf verlierst, nimmst du deinen gesamten Hauskarten-Ablagestapel (inkl. Roose Bolton) zurück auf die Hand." },
      { id: "stark_greatjon_umber", name: "Großjon Umber", str: 2, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "stark_ser_rodrick_cassel", name: "Ser Rodrik Cassel", str: 1, swords: 0, towers: 2, text: "Keine Spezialfähigkeit (2 Türme)." },
      { id: "stark_blackfish", name: "Der Schwarzfisch", str: 1, swords: 0, towers: 0, text: "Du erleidest in diesem Kampf keine Verluste durch Hauskarten-Fähigkeiten, Schwertsymbole oder Türme." },
      { id: "stark_catelyn_stark", name: "Catelyn Stark", str: 0, swords: 0, towers: 0, text: "Wenn du einen Verteidigungsbefehl im umkämpften Gebiet hast, wird dessen Bonus verdoppelt." }
    ]
  },
  lannister: {
    name: "Haus Lannister",
    color: "#c0392b",
    cards: [
      { id: "lannister_tywin_lannister", name: "Tywin Lannister", str: 4, swords: 0, towers: 0, text: "Wenn du diesen Kampf gewinnst, erhältst du sofort 2 Machtmarker." },
      { id: "lannister_ser_gregor_clegane", name: "Ser Gregor Clegane", str: 3, swords: 3, towers: 0, text: "Keine Spezialfähigkeit (3 Schwerter)." },
      { id: "lannister_the_hound", name: "Der Bluthund", str: 2, swords: 0, towers: 2, text: "Keine Spezialfähigkeit (2 Türme)." },
      { id: "lannister_jaime_lannister", name: "Jaime Lannister", str: 2, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "lannister_tyrion_lannister", name: "Tyrion Lannister", str: 1, swords: 0, towers: 0, text: "Du darfst die Hauskarte deines Gegners abbrechen. Er muss eine andere wählen (falls er keine hat, kämpft er ohne Hauskarte)." },
      { id: "lannister_ser_kevan_lannister", name: "Ser Kevan Lannister", str: 1, swords: 0, towers: 0, text: "Wenn du angreifst, zählen alle deine teilnehmenden und unterstützenden Fußsoldaten mit Kampfstärke 2 statt 1." },
      { id: "lannister_cersei_lannister", name: "Cersei Lannister", str: 0, swords: 0, towers: 0, text: "Wenn du diesen Kampf gewinnst, darfst du einen beliebigen Befehlsmarker des Verlierers vom Spielplan entfernen." }
    ]
  },
  baratheon: {
    name: "Haus Baratheon",
    color: "#d4ac0d",
    cards: [
      { id: "baratheon_stannis_baratheon", name: "Stannis Baratheon", str: 4, swords: 0, towers: 0, text: "Wenn dein Gegner auf der Leiste des Eisernen Throns über dir steht, erhält diese Karte +1 Kampfstärke (also 5)." },
      { id: "baratheon_renly_baratheon", name: "Renly Baratheon", str: 3, swords: 0, towers: 0, text: "Wenn du diesen Kampf gewinnst, darfst du 1 deiner teilnehmenden oder unterstützenden Fußsoldaten kostenlos zu einem Ritter aufwerten." },
      { id: "baratheon_ser_davos_seaworth", name: "Ser Davos Seaworth", str: 2, swords: 0, towers: 0, text: "Wenn „Stannis Baratheon“ auf deinem Ablagestapel liegt, erhält diese Karte +1 Kampfstärke und 1 Schwertsymbol." },
      { id: "baratheon_brienne_of_tarth", name: "Brienne von Tarth", str: 2, swords: 1, towers: 1, text: "Keine Spezialfähigkeit (1 Schwert, 1 Turm)." },
      { id: "baratheon_melisandre", name: "Melisandre", str: 1, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "baratheon_salladhor_saan", name: "Salladhor Saan", str: 1, swords: 0, towers: 0, text: "Wenn du in diesem Kampf unterstützt wirst, haben alle nicht-baratheonischen unterstützenden Schiffe Kampfstärke 0." },
      { id: "baratheon_patchface", name: "Flickenfratz", str: 0, swords: 0, towers: 0, text: "Nach dem Kampf darfst du dir die Handkarten des Gegners ansehen und 1 Karte davon auf seinen Ablagestapel legen." }
    ]
  },
  greyjoy: {
    name: "Haus Greyjoy",
    color: "#566573",
    cards: [
      { id: "greyjoy_euron_crows_eye", name: "Euron Krähenauge", str: 4, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "greyjoy_victarion_greyjoy", name: "Victarion Greyjoy", str: 3, swords: 0, towers: 0, text: "Wenn du angreifst, zählen alle deine teilnehmenden und unterstützenden Schiffe mit Kampfstärke 2 statt 1." },
      { id: "greyjoy_balon_greyjoy", name: "Balon Greyjoy", str: 2, swords: 0, towers: 0, text: "Die aufgedruckte Kampfstärke der gegnerischen Hauskarte wird auf 0 reduziert." },
      { id: "greyjoy_theon_greyjoy", name: "Theon Greyjoy", str: 2, swords: 0, towers: 0, text: "Wenn du ein Gebiet mit einer Burg oder Festung verteidigst, erhält diese Karte +1 Kampfstärke und 1 Schwertsymbol." },
      { id: "greyjoy_asha_greyjoy", name: "Asha Greyjoy", str: 1, swords: 0, towers: 0, text: "Wenn du in diesem Kampf nicht unterstützt wirst, erhält diese Karte 2 Schwertsymbole und 1 Turmsymbol." },
      { id: "greyjoy_dagmar_cleftjaw", name: "Dagmar Spaltkinn", str: 1, swords: 1, towers: 1, text: "Keine Spezialfähigkeit (1 Schwert, 1 Turm)." },
      { id: "greyjoy_aeron_damphair", name: "Aeron Feuchthaar", str: 0, swords: 0, towers: 0, text: "Du darfst sofort 2 Machtmarker abwerfen, um Aeron abzuwerfen und eine andere Hauskarte von deiner Hand zu spielen." }
    ]
  },
  tyrell: {
    name: "Haus Tyrell",
    color: "#27ae60",
    cards: [
      { id: "tyrell_mace_tyrell", name: "Mace Tyrell", str: 4, swords: 0, towers: 0, text: "Vernichte sofort 1 gegnerischen Fußsoldaten im umkämpften Gebiet." },
      { id: "tyrell_ser_loras_tyrell", name: "Ser Loras Tyrell", str: 3, swords: 0, towers: 0, text: "Wenn du angreifst und gewinnst, darfst du den Marschbefehl in das eroberte Gebiet mitnehmen und in dieser Runde erneut ausführen." },
      { id: "tyrell_ser_garlan_tyrell", name: "Ser Garlan Tyrell", str: 2, swords: 2, towers: 0, text: "Keine Spezialfähigkeit (2 Schwerter)." },
      { id: "tyrell_randyll_tarly", name: "Randyll Tarly", str: 2, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "tyrell_alester_florent", name: "Alester Florent", str: 1, swords: 0, towers: 1, text: "Keine Spezialfähigkeit (1 Turm)." },
      { id: "tyrell_margaery_tyrell", name: "Margaery Tyrell", str: 1, swords: 0, towers: 1, text: "Keine Spezialfähigkeit (1 Turm)." },
      { id: "tyrell_queen_of_thorns", name: "Königin der Dornen", str: 0, swords: 0, towers: 0, text: "Entferne sofort 1 gegnerischen Befehlsmarker in einem Gebiet, das an das umkämpfte Gebiet angrenzt (nicht den Marschbefehl)." }
    ]
  },
  martell: {
    name: "Haus Martell",
    color: "#d35400",
    cards: [
      { id: "martell_the_red_viper", name: "Die Rote Viper", str: 4, swords: 2, towers: 1, text: "Keine Spezialfähigkeit (2 Schwerter, 1 Turm)." },
      { id: "martell_areo_hotah", name: "Areo Hotah", str: 3, swords: 0, towers: 1, text: "Keine Spezialfähigkeit (1 Turm)." },
      { id: "martell_obara_sand", name: "Obara Sand", str: 2, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "martell_darkstar", name: "Dunkelstern", str: 2, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "martell_nymeria_sand", name: "Nymeria Sand", str: 1, swords: 0, towers: 0, text: "Wenn du verteidigst, erhält diese Karte 1 Turmsymbol. Wenn du angreifst, erhält sie 1 Schwertsymbol." },
      { id: "martell_arianne_martell", name: "Arianne Martell", str: 1, swords: 0, towers: 0, text: "Wenn du verteidigst und verlierst, darf der Angreifer nicht in das Gebiet einrücken (seine Einheiten kehren zurück)." },
      { id: "martell_doran_martell", name: "Doran Martell", str: 0, swords: 0, towers: 0, text: "Setze den Marker deines Gegners auf einer Einflussleiste deiner Wahl sofort ganz nach unten." }
    ]
  }
};
// ========================================================================
// WESTEROS-KARTEN (Stapel I/II/III – 10 Karten pro Stapel)
// IDs entsprechen den Bilddateien in src/img/ (<stapel>_<position>_<name>.jpg).
// Textlaut aus der Spielanleitung ("Die Westeroskarten im Detail"), leicht gekürzt.
// Wildlingsymbole: noch 0 – Anzahl hängt vom Kartenmaterial/der Bilddatei ab,
// bitte gezielt ergänzen, damit der Wildlingmarker korrekt vorgerückt wird.
// ========================================================================
const WESTEROS_DECKS = {
  1: [
    { id: "s1_1_letzte_tage_1", name: "Die letzten Tage des Sommers", wildling: 1, text: "Nichts passiert." },
    { id: "s1_2_winter_naht_1", name: "Der Winter naht", wildling: 0, text: "Diesen Stapel komplett mischen. Dann neue Karte ziehen und ausführen." },
    { id: "s1_3_rekrutierung", name: "Rekrutierung", wildling: 0, text: "In Zugreihenfolge rekrutieren die Spieler Einheiten in ihren Gebieten mit Burg oder Festung." },
    { id: "s1_4_rekrutierung", name: "Rekrutierung", wildling: 0, text: "In Zugreihenfolge rekrutieren die Spieler Einheiten in ihren Gebieten mit Burg oder Festung." },
    { id: "s1_5_rekrutierung", name: "Rekrutierung", wildling: 0, text: "In Zugreihenfolge rekrutieren die Spieler Einheiten in ihren Gebieten mit Burg oder Festung." },
    { id: "s1_6_thron_klingen", name: "Ein Thron aus Schwertern", wildling: 1, text: "Der Spieler mit dem Eisernen Thron wählt eine Option:\na) die Spieler aktualisieren die Versorgungsleiste und passen ihre Armeen an (wie bei der Karte \"Versorgung\")\nb) alle Spieler rekrutieren Einheiten (wie bei der Karte \"Rekrutierung\")\nc) nichts passiert" },
    { id: "s1_7_thron_klingen", name: "Ein Thron aus Schwertern", wildling: 1, text: "Der Spieler mit dem Eisernen Thron wählt eine Option:\na) die Spieler aktualisieren die Versorgungsleiste und passen ihre Armeen an (wie bei der Karte \"Versorgung\")\nb) alle Spieler rekrutieren Einheiten (wie bei der Karte \"Rekrutierung\")\nc) nichts passiert" },
    { id: "s1_8_versorgung", name: "Versorgung", wildling: 0, text: "Die Spieler aktualisieren die Versorgungsleiste. Dann passen die Spieler in Zugreihenfolge ihre Armeen an die neuen Beschränkungen an." },
    { id: "s1_9_versorgung", name: "Versorgung", wildling: 0, text: "Die Spieler aktualisieren die Versorgungsleiste. Dann passen die Spieler in Zugreihenfolge ihre Armeen an die neuen Beschränkungen an." },
    { id: "s1_10_versorgung", name: "Versorgung", wildling: 0, text: "Die Spieler aktualisieren die Versorgungsleiste. Dann passen die Spieler in Zugreihenfolge ihre Armeen an die neuen Beschränkungen an." },
  ],
  2: [
    { id: "s2_1_kampf_koenige", name: "Königsfehde", wildling: 0, text: "Alle Einflussmarker werden von den Einflussleisten genommen. Dann bieten die Spieler um die Positionen auf den Leisten (Thronfolge, dann Lehen, zuletzt Königshof)." },
    { id: "s2_2_kampf_koenige", name: "Königsfehde", wildling: 0, text: "Alle Einflussmarker werden von den Einflussleisten genommen. Dann bieten die Spieler um die Positionen auf den Leisten (Thronfolge, dann Lehen, zuletzt Königshof)." },
    { id: "s2_3_kampf_koenige", name: "Königsfehde", wildling: 0, text: "Alle Einflussmarker werden von den Einflussleisten genommen. Dann bieten die Spieler um die Positionen auf den Leisten (Thronfolge, dann Lehen, zuletzt Königshof)." },
    { id: "s2_4_letzte_tage_2", name: "Die letzten Tage des Sommers", wildling: 1, text: "Nichts passiert." },
    { id: "s2_5_machtspiel", name: "Spiel der Throne", wildling: 0, text: "Jeder Spieler erhält einen Machtmarker für jedes Machtsymbol in den Gebieten, die er kontrolliert, und einen Machtmarker für jeden eigenen Hafen, in dem mindestens ein Schiff steht (sofern im angrenzenden Seegebiet kein gegnerisches Schiff steht)." },
    { id: "s2_6_machtspiel", name: "Spiel der Throne", wildling: 0, text: "Jeder Spieler erhält einen Machtmarker für jedes Machtsymbol in den Gebieten, die er kontrolliert, und einen Machtmarker für jeden eigenen Hafen, in dem mindestens ein Schiff steht (sofern im angrenzenden Seegebiet kein gegnerisches Schiff steht)." },
    { id: "s2_7_machtspiel", name: "Spiel der Throne", wildling: 0, text: "Jeder Spieler erhält einen Machtmarker für jedes Machtsymbol in den Gebieten, die er kontrolliert, und einen Machtmarker für jeden eigenen Hafen, in dem mindestens ein Schiff steht (sofern im angrenzenden Seegebiet kein gegnerisches Schiff steht)." },
    { id: "s2_8_schwarze_schwingen", name: "Dunkle Schwingen, dunkle Worte", wildling: 1, text: "Der Spieler mit dem Botenraben wählt eine Option:\na) alle Spieler bieten um die Positionen auf den Einflussleisten (wie bei der Karte \"Königsfehde\")\nb) jeder erhält Machtmarker für Machtsymbole in eigenen Gebieten und für Häfen mit Schiff (wie bei der Karte \"Spiel der Throne\")\nc) nichts passiert (wie bei der Karte \"Die letzten Tage des Sommers\")." },
    { id: "s2_9_schwarze_schwingen", name: "Dunkle Schwingen, dunkle Worte", wildling: 1, text: "Der Spieler mit dem Botenraben wählt eine Option:\na) alle Spieler bieten um die Positionen auf den Einflussleisten (wie bei der Karte \"Königsfehde\")\nb) jeder erhält Machtmarker für Machtsymbole in eigenen Gebieten und für Häfen mit Schiff (wie bei der Karte \"Spiel der Throne\")\nc) nichts passiert (wie bei der Karte \"Die letzten Tage des Sommers\")." },
    { id: "s2_10_winter_naht_2", name: "Der Winter naht", wildling: 0, text: "Diesen Stapel komplett mischen. Dann neue Karte ziehen und ausführen." }
  ],
  3: [
    { id: "s3_1_fest_kraehen", name: "Ein Fressen für die Krähen", wildling: 1, text: "In dieser Planungsphase können keine Machtzuwachsbefehle erteilt werden (auch keine Machtzuwachsspezialbefehle)." },
    { id: "s3_2_meer_stuerme", name: "Stürmische See", wildling: 1, text: "In dieser Planungsphase können keine Überfallbefehle erteilt werden (auch keine Überfallspezialbefehle)." },
    { id: "s3_3_netz_luegen", name: "Lügen und Intrigen", wildling: 1, text: "In dieser Planungsphase können keine Unterstützungsbefehle erteilt werden (auch keine Unterstützungsspezialbefehle)." },
    { id: "s3_4_regen_herbst", name: "Herbstregen", wildling: 1, text: "In dieser Planungsphase können keine Marschbefehle mit Bonus +1 erteilt werden." },
    { id: "s3_5_sturm_schwerter", name: "Sturm der Schwerter", wildling: 1, text: "In dieser Planungsphase können keine Verteidigungsbefehle erteilt werden (auch keine Verteidigungsspezialbefehle)." },
    { id: "s3_6_wildlinge_greifen_an", name: "Wildlingangriff", wildling: 0, text: "Die Wildlinge greifen Westeros mit der Stärke an, die der Wildlingmarker anzeigt. Dann bieten alle Spieler Machtmarker, um die Nachtwache gegen die Wildlinge zu unterstützen.", triggersWildlingAttack: true },
    { id: "s3_7_wildlinge_greifen_an", name: "Wildlingangriff", wildling: 0, text: "Die Wildlinge greifen Westeros mit der Stärke an, die der Wildlingmarker anzeigt. Dann bieten alle Spieler Machtmarker, um die Nachtwache gegen die Wildlinge zu unterstützen.", triggersWildlingAttack: true },
    { id: "s3_8_dem_schwert_uebergeben", name: "Lasst die Schwerter sprechen", wildling: 0, text: "Der Spieler mit der Valyrischen Stahl-Klinge wählt eine Option für diese Planungsphase:\na) Verteidigungsbefehle können nicht erteilt werden (wie bei der Karte \"Sturm der Schwerter\")\nb) Marschbefehle mit Bonus +1 können nicht erteilt werden (wie bei der Karte \"Herbstregen\")\nc) nichts passiert (wie bei der Karte \"Die letzten Tage des Sommers\")." },
    { id: "s3_9_dem_schwert_uebergeben", name: "Lasst die Schwerter sprechen", wildling: 0, text: "Der Spieler mit der Valyrischen Stahl-Klinge wählt eine Option für diese Planungsphase:\na) Verteidigungsbefehle können nicht erteilt werden (wie bei der Karte \"Sturm der Schwerter\")\nb) Marschbefehle mit Bonus +1 können nicht erteilt werden (wie bei der Karte \"Herbstregen\")\nc) nichts passiert (wie bei der Karte \"Die letzten Tage des Sommers\")." },
    { id: "s3_10_wildlinge_greifen_an", name: "Wildlingangriff", wildling: 0, text: "Die Wildlinge greifen Westeros mit der Stärke an, die der Wildlingmarker anzeigt. Dann bieten alle Spieler Machtmarker, um die Nachtwache gegen die Wildlinge zu unterstützen.", triggersWildlingAttack: true }
  ]
};

// ========================================================================
// WILDLINGSKARTEN (9 Karten)
// IDs entsprechen den Bilddateien in src/img/ (w_*.jpg).
// Texte aus der Anleitung, leicht gekürzt (Sieg der Wildlinge / Sieg der Nachtwache).
// ========================================================================
const WILDLING_CARDS = [
  { id: "w_gestaltwandler", name: "Warg-Kundschafter", 
    wildlingWin: "Niedrigstes Gebot: Alle eigenen Machtmarker zurück in den Vorrat legen.\nAlle Anderen: 2 verfügbare Machtmarker (bzw. 1 oder 0, wenn nicht mehr verfügbar sind) zurück in den Vorrat legen.", 
    watchWin: "Höchstes Gebot: Du erhälst die gebotenen Machtmarker zurück." },
  { id: "w_horde_faellt_ein", name: "Horde naht", 
    wildlingWin: "Niedrigstes Gebot: Zwei eigene Einheiten an einer Burg oder Festung vernichten. Wenn nicht vorhanden 2 beliebige eigene Einheiten vernichten\nAlle Anderen: 1 beliebige eigene Einheit vernichten.", 
    watchWin: "Höchstes Gebot: Du darfst (nach normalen Regeln) Einheiten in einem eigenen Gebiet mit Burg oder Festung rekrutieren." },
  { id: "w_koenig_jenseits_mauer", name: "König jenseits des Mauers", 
    wildlingWin: "Niedrigstes Gebot: Alle Einflussmarker auf die schlechteste Position verschieben.\nAlle Anderen: In Zugreihenfolge verschiebt jeder seine Einflussmarker auf der Lehen oder der Königshof-Leiste auf die schlechteste Position (er schon unten ist braucht nichts zu tun).", 
    watchWin: "Einen beliebigen eigenen Einflussmarkerauf die beste Position verschieben und das entsprechende Herrschaftssymbol an sich nehmen." },
  { id: "w_kraehentoeter", name: "Krähenschlächter", 
    wildlingWin: "Niedrigstes Gebot: Alle eigenen Ritter durch Fußsoldaten aus dem Vorrat ersetzen. Jeder Ritter der nicht ersetzt werden kann, wird vernichtet.\nAlle Anderen: 2  eigene Ritter durch Fußsoldaten aus dem Vorrat ersetzen. Jeder Ritter der nicht ersetzt werden kann, wird vernichtet.", 
    watchWin: "Höchstes Gebot: Du darfst sofort 2 beliebige eigene Fußsoldaten durch Ritter aus dem eigenen Vorrat ersetzen." },
  { id: "w_mammutreiter", name: "Mammutreiter", 
    wildlingWin: "Niedrigstes Gebot: 3 beliebige eigene Einheiten vernichten.\nAlle Anderen: 2 beliebige eigene Einheit vernichten.", 
    watchWin: "Höchstes Gebot: Du darfst 1 beliebe Hauskarte aus dem eigenen Ablagestapel auf die Hand nehmen." },
  { id: "w_praeventivschlag", name: "Präventivschlag", 
    wildlingWin: "Niedrigstes Gebot: Eine Option wählen:\nA. 2 beliebe eigene Einheiten vernichten.\nB. 2 Positionen auf der eigene beste Einflussleiste zurückgehen", 
    watchWin: "Höchstes Gebot: Die Wildlinge greifen sofort noch einmal mit Stärke 6 an. Du bietest dieses Mal nicht mit. Dieser zweite Angriff hat keine Auswirkungen auf Dich." },
  { id: "w_rasselhemds_raeuber", name: "Rasselhemds Rotte", 
    wildlingWin: "Niedrigstes Gebot: Zwei der Positionen auf der Versorgungsleiste zurückgehen (nicht unter 0).\nAlle Anderen: Eine Positionen auf der Versorgungsleiste zurückgehen (nicht unter 0).", 
    watchWin: "Höchstes Gebot: Eine Positionen auf der Versorgungsleiste vorrücken (nicht über 6)."},
  { id: "w_sammlung_milchwasser", name: "Truppen am Milkwater", 
    wildlingWin: "Niedrigstes Gebot: Bei mehr als einer Hauskarte auf der Hand alle Hauskarten mit der größten Kampfstärke abwerfen.\nAlle Anderen: Bei mehr als einer Hauskarte auf der Hand eine beliebige Hauskarte abwerfen.", 
    watchWin: "Höchstes Gebot: Alle Hauskarten aus dem Ablagestapel auf die Hand nehmen." },
  { id: "w_stille_an_der_mauer", name: "Stille an der Mauer", 
    wildlingWin: "Niedrigstes Gebot: Nichts passiert\nAlle Anderen: nichts passiert.", 
    watchWin: "Höchstes Gebot: Nichts passiert." },
];
