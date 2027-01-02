const HOUSE_CARDS = {
  stark: {
    name: "Haus Stark",
    color: "#8c9ba5",
    cards: [
      { id: "eddard_stark", name: "Eddard Stark", str: 4, swords: 2, towers: 0, text: "Keine Spezialfähigkeit (2 Schwerter)." },
      { id: "robb_stark", name: "Robb Stark", str: 3, swords: 0, towers: 0, text: "Wenn du diesen Kampf gewinnst, darfst du bestimmen, wohin sich der Gegner zurückzieht (muss ein legales Gebiet sein)." },
      { id: "roose_bolton", name: "Roose Bolton", str: 2, swords: 0, towers: 0, text: "Wenn du diesen Kampf verlierst, nimmst du deinen gesamten Hauskarten-Ablagestapel (inkl. Roose Bolton) zurück auf die Hand." },
      { id: "greatjon_umber", name: "Großjon Umber", str: 2, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "ser_rodrick_cassel", name: "Ser Rodrik Cassel", str: 1, swords: 0, towers: 2, text: "Keine Spezialfähigkeit (2 Türme)." },
      { id: "blackfish", name: "Der Schwarzfisch", str: 1, swords: 0, towers: 0, text: "Du erleidest in diesem Kampf keine Verluste durch Hauskarten-Fähigkeiten, Schwertsymbole oder Türme." },
      { id: "catelyn_stark", name: "Catelyn Stark", str: 0, swords: 0, towers: 0, text: "Wenn du einen Verteidigungsbefehl im umkämpften Gebiet hast, wird dessen Bonus verdoppelt." }
    ]
  },
  lannister: {
    name: "Haus Lannister",
    color: "#c0392b",
    cards: [
      { id: "tywin_lannister", name: "Tywin Lannister", str: 4, swords: 0, towers: 0, text: "Wenn du diesen Kampf gewinnst, erhältst du sofort 2 Machtmarker." },
      { id: "ser_gregor_clegane", name: "Ser Gregor Clegane", str: 3, swords: 3, towers: 0, text: "Keine Spezialfähigkeit (3 Schwerter)." },
      { id: "the_hound", name: "Der Bluthund", str: 2, swords: 0, towers: 2, text: "Keine Spezialfähigkeit (2 Türme)." },
      { id: "jaime_lannister", name: "Jaime Lannister", str: 2, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "tyrion_lannister", name: "Tyrion Lannister", str: 1, swords: 0, towers: 0, text: "Du darfst die Hauskarte deines Gegners abbrechen. Er muss eine andere wählen (falls er keine hat, kämpft er ohne Hauskarte)." },
      { id: "ser_kevan_lannister", name: "Ser Kevan Lannister", str: 1, swords: 0, towers: 0, text: "Wenn du angreifst, zählen alle deine teilnehmenden und unterstützenden Fußsoldaten mit Kampfstärke 2 statt 1." },
      { id: "cersei_lannister", name: "Cersei Lannister", str: 0, swords: 0, towers: 0, text: "Wenn du diesen Kampf gewinnst, darfst du einen beliebigen Befehlsmarker des Verlierers vom Spielplan entfernen." }
    ]
  },
  baratheon: {
    name: "Haus Baratheon",
    color: "#d4ac0d",
    cards: [
      { id: "stannis_baratheon", name: "Stannis Baratheon", str: 4, swords: 0, towers: 0, text: "Wenn dein Gegner auf der Leiste des Eisernen Throns über dir steht, erhält diese Karte +1 Kampfstärke (also 5)." },
      { id: "renly_baratheon", name: "Renly Baratheon", str: 3, swords: 0, towers: 0, text: "Wenn du diesen Kampf gewinnst, darfst du 1 deiner teilnehmenden oder unterstützenden Fußsoldaten kostenlos zu einem Ritter aufwerten." },
      { id: "ser_davos_seaworth", name: "Ser Davos Seaworth", str: 2, swords: 0, towers: 0, text: "Wenn „Stannis Baratheon“ auf deinem Ablagestapel liegt, erhält diese Karte +1 Kampfstärke und 1 Schwertsymbol." },
      { id: "brienne_of_tarth", name: "Brienne von Tarth", str: 2, swords: 1, towers: 1, text: "Keine Spezialfähigkeit (1 Schwert, 1 Turm)." },
      { id: "melisandre", name: "Melisandre", str: 1, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "salladhor_saan", name: "Salladhor Saan", str: 1, swords: 0, towers: 0, text: "Wenn du in diesem Kampf unterstützt wirst, haben alle nicht-baratheonischen unterstützenden Schiffe Kampfstärke 0." },
      { id: "patchface", name: "Flickenfratz", str: 0, swords: 0, towers: 0, text: "Nach dem Kampf darfst du dir die Handkarten des Gegners ansehen und 1 Karte davon auf seinen Ablagestapel legen." }
    ]
  },
  greyjoy: {
    name: "Haus Greyjoy",
    color: "#566573",
    cards: [
      { id: "euron_crows_eye", name: "Euron Krähenauge", str: 4, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "victarion_greyjoy", name: "Victarion Greyjoy", str: 3, swords: 0, towers: 0, text: "Wenn du angreifst, zählen alle deine teilnehmenden und unterstützenden Schiffe mit Kampfstärke 2 statt 1." },
      { id: "balon_greyjoy", name: "Balon Greyjoy", str: 2, swords: 0, towers: 0, text: "Die aufgedruckte Kampfstärke der gegnerischen Hauskarte wird auf 0 reduziert." },
      { id: "theon_greyjoy", name: "Theon Greyjoy", str: 2, swords: 0, towers: 0, text: "Wenn du ein Gebiet mit einer Burg oder Festung verteidigst, erhält diese Karte +1 Kampfstärke und 1 Schwertsymbol." },
      { id: "asha_greyjoy", name: "Asha Greyjoy", str: 1, swords: 0, towers: 0, text: "Wenn du in diesem Kampf nicht unterstützt wirst, erhält diese Karte 2 Schwertsymbole und 1 Turmsymbol." },
      { id: "dagmar_cleftjaw", name: "Dagmar Spaltkinn", str: 1, swords: 1, towers: 1, text: "Keine Spezialfähigkeit (1 Schwert, 1 Turm)." },
      { id: "aeron_damphair", name: "Aeron Feuchthaar", str: 0, swords: 0, towers: 0, text: "Du darfst sofort 2 Machtmarker abwerfen, um Aeron abzuwerfen und eine andere Hauskarte von deiner Hand zu spielen." }
    ]
  },
  tyrell: {
    name: "Haus Tyrell",
    color: "#27ae60",
    cards: [
      { id: "mace_tyrell", name: "Mace Tyrell", str: 4, swords: 0, towers: 0, text: "Vernichte sofort 1 gegnerischen Fußsoldaten im umkämpften Gebiet." },
      { id: "ser_loras_tyrell", name: "Ser Loras Tyrell", str: 3, swords: 0, towers: 0, text: "Wenn du angreifst und gewinnst, darfst du den Marschbefehl in das eroberte Gebiet mitnehmen und in dieser Runde erneut ausführen." },
      { id: "ser_garlan_tyrell", name: "Ser Garlan Tyrell", str: 2, swords: 2, towers: 0, text: "Keine Spezialfähigkeit (2 Schwerter)." },
      { id: "randyll_tarly", name: "Randyll Tarly", str: 2, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "alester_florent", name: "Alester Florent", str: 1, swords: 0, towers: 1, text: "Keine Spezialfähigkeit (1 Turm)." },
      { id: "margaery_tyrell", name: "Margaery Tyrell", str: 1, swords: 0, towers: 1, text: "Keine Spezialfähigkeit (1 Turm)." },
      { id: "queen_of_thorns", name: "Königin der Dornen", str: 0, swords: 0, towers: 0, text: "Entferne sofort 1 gegnerischen Befehlsmarker in einem Gebiet, das an das umkämpfte Gebiet angrenzt (nicht den Marschbefehl)." }
    ]
  },
  martell: {
    name: "Haus Martell",
    color: "#d35400",
    cards: [
      { id: "the_red_viper", name: "Die Rote Viper", str: 4, swords: 2, towers: 1, text: "Keine Spezialfähigkeit (2 Schwerter, 1 Turm)." },
      { id: "areo_hotah", name: "Areo Hotah", str: 3, swords: 0, towers: 1, text: "Keine Spezialfähigkeit (1 Turm)." },
      { id: "obara_sand", name: "Obara Sand", str: 2, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "darkstar", name: "Dunkelstern", str: 2, swords: 1, towers: 0, text: "Keine Spezialfähigkeit (1 Schwert)." },
      { id: "nymeria_sand", name: "Nymeria Sand", str: 1, swords: 0, towers: 0, text: "Wenn du verteidigst, erhält diese Karte 1 Turmsymbol. Wenn du angreifst, erhält sie 1 Schwertsymbol." },
      { id: "arianne_martell", name: "Arianne Martell", str: 1, swords: 0, towers: 0, text: "Wenn du verteidigst und verlierst, darf der Angreifer nicht in das Gebiet einrücken (seine Einheiten kehren zurück)." },
      { id: "doran_martell", name: "Doran Martell", str: 0, swords: 0, towers: 0, text: "Setze den Marker deines Gegners auf einer Einflussleiste deiner Wahl sofort ganz nach unten." }
    ]
  }
};

// ========================================================================
// WESTEROS-KARTEN (3 Stapel à 10 Karten = 30 Karten)
// Hinweis: Die exakten Kartentexte, Wildlingsymbole und die Stapelung
// (Stapel I/II/III) stehen nicht im Regeltext, sondern im Kartenmaterial.
// Die folgenden Einträge sind PLATZHALTER – Texte/Symbole nachträglich eintragen.
// ========================================================================
const WESTEROS_DECKS = {
  1: [
    { id: "versorgung", name: "Versorgung", wildling: 0, text: "Versorgungsleiste aktualisieren. Armeen entsprechend anpassen." },
    { id: "rekrutierung", name: "Rekrutierung", wildling: 0, text: "Neue Einheiten an Burgen und Festungen rekutieren." },
    { id: "machtspiel", name: "Machtspiel", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "koenig_jenseits_mauer", name: "König jenseits des Mauers", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "wildlinge_greifen_an", name: "Wildlinge greifen an", wildling: 0, text: "PLATZHALTER – Kartentext eintragen (löst Wildlingsangriff aus)." },
    { id: "placeholder_westeros_1_6", name: "Stapel 1 – Karte 6 (Platzhalter)", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "placeholder_westeros_1_7", name: "Stapel 1 – Karte 7 (Platzhalter)", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "placeholder_westeros_1_8", name: "Stapel 1 – Karte 8 (Platzhalter)", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "placeholder_westeros_1_9", name: "Stapel 1 – Karte 9 (Platzhalter)", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "placeholder_westeros_1_10", name: "Stapel 1 – Karte 10 (Platzhalter)", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." }
  ],
  2: [
    { id: "dem_schwert_uebergeben", name: "Dem Schwert übergeben", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "fest_kraehen", name: "Fest des Krähen", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "gestaltwandler", name: "Gestaltwandler", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "horde_faellt_ein", name: "Horde fällt ein", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "kampf_koenige", name: "Kampf der Könige", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "placeholder_westeros_2_6", name: "Stapel 2 – Karte 6 (Platzhalter)", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "placeholder_westeros_2_7", name: "Stapel 2 – Karte 7 (Platzhalter)", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "placeholder_westeros_2_8", name: "Stapel 2 – Karte 8 (Platzhalter)", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "placeholder_westeros_2_9", name: "Stapel 2 – Karte 9 (Platzhalter)", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "placeholder_westeros_2_10", name: "Stapel 2 – Karte 10 (Platzhalter)", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." }
  ],
  3: [
    { id: "kraehentoeter", name: "Krähentöter", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "letzte_tage_1", name: "Die letzten Tage", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "meer_stuerme", name: "Meer der Stürme", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "netz_luegen", name: "Netz der Lügen", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "praeventivschlag", name: "Präventivschlag", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "regen_herbst", name: "Regen Herbst", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "rasselhemds_raeuber", name: "Rasselhemds Räuber", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "sammlung_milchwasser", name: "Sammlung Milchwasser", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "stille_an_der_mauer", name: "Stille an der Mauer", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." },
    { id: "placeholder_westeros_3_10", name: "Stapel 3 – Karte 10 (Platzhalter)", wildling: 0, text: "PLATZHALTER – Kartentext eintragen." }
  ]
};

// ========================================================================
// WILDLINGSKARTEN (9 Karten)
// Hinweis: Exakte Kartennamen/-texte, Belohnungen und Strafen stehen nicht
// im Regeltext, sondern im Kartenmaterial. PLATZHALTER – nachträglich eintragen.
// ========================================================================
const WILDLING_CARDS = [
  { id: "wildling_1", name: "Wildlingskarte 1 (Platzhalter)", wildlingWin: "PLATZHALTER – Belohnung/Effekt bei Wildling-Sieg eintragen.", watchWin: "PLATZHALTER – Belohnung/Effekt bei Nachtwache-Sieg eintragen." },
  { id: "wildling_2", name: "Wildlingskarte 2 (Platzhalter)", wildlingWin: "PLATZHALTER – Belohnung/Effekt bei Wildling-Sieg eintragen.", watchWin: "PLATZHALTER – Belohnung/Effekt bei Nachtwache-Sieg eintragen." },
  { id: "wildling_3", name: "Wildlingskarte 3 (Platzhalter)", wildlingWin: "PLATZHALTER – Belohnung/Effekt bei Wildling-Sieg eintragen.", watchWin: "PLATZHALTER – Belohnung/Effekt bei Nachtwache-Sieg eintragen." },
  { id: "wildling_4", name: "Wildlingskarte 4 (Platzhalter)", wildlingWin: "PLATZHALTER – Belohnung/Effekt bei Wildling-Sieg eintragen.", watchWin: "PLATZHALTER – Belohnung/Effekt bei Nachtwache-Sieg eintragen." },
  { id: "wildling_5", name: "Wildlingskarte 5 (Platzhalter)", wildlingWin: "PLATZHALTER – Belohnung/Effekt bei Wildling-Sieg eintragen.", watchWin: "PLATZHALTER – Belohnung/Effekt bei Nachtwache-Sieg eintragen." },
  { id: "wildling_6", name: "Wildlingskarte 6 (Platzhalter)", wildlingWin: "PLATZHALTER – Belohnung/Effekt bei Wildling-Sieg eintragen.", watchWin: "PLATZHALTER – Belohnung/Effekt bei Nachtwache-Sieg eintragen." },
  { id: "wildling_7", name: "Wildlingskarte 7 (Platzhalter)", wildlingWin: "PLATZHALTER – Belohnung/Effekt bei Wildling-Sieg eintragen.", watchWin: "PLATZHALTER – Belohnung/Effekt bei Nachtwache-Sieg eintragen." },
  { id: "wildling_8", name: "Wildlingskarte 8 (Platzhalter)", wildlingWin: "PLATZHALTER – Belohnung/Effekt bei Wildling-Sieg eintragen.", watchWin: "PLATZHALTER – Belohnung/Effekt bei Nachtwache-Sieg eintragen." },
  { id: "wildling_9", name: "Wildlingskarte 9 (Platzhalter)", wildlingWin: "PLATZHALTER – Belohnung/Effekt bei Wildling-Sieg eintragen.", watchWin: "PLATZHALTER – Belohnung/Effekt bei Nachtwache-Sieg eintragen." }
];
