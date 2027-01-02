let state = {
  round: 1,
  wildlings: 2,          // Wildlingmarker (Startstellung laut Anleitung: Feld 2)
  wildlingApplied: 0,    // in dieser Runde bereits vorgerückte Felder (zum Undo)
  stepIndex: 0,
  drawnCards: { 1: null, 2: null, 3: null }
};

const STEPS = [
  { phase: "1. Westeros-Phase", title: "Karten ziehen", type: "westeros_draw" },
  { phase: "1. Westeros-Phase", title: "Wildlingmarker vorrücken", type: "westeros_wildling" },
  { phase: "1. Westeros-Phase", title: "Karten ausführen (I → II → III)", type: "westeros_resolve" },
  { phase: "2. Planungsphase", title: "Befehle verdeckt legen", type: "info", desc: "Alle Spieler legen gleichzeitig verdeckte Befehlsmarker auf Gebiete mit eigenen Einheiten. Danach alle Marker gemeinsam aufdecken." },
  { phase: "2. Planungsphase", title: "Botenrabe einsetzen", type: "info", desc: "Der Inhaber des Botenraben darf jetzt einen eigenen Befehlsmarker austauschen ODER sich die oberste Wildlingskarte ansehen." },
  { phase: "3. Aktionsphase", title: "1. Überfallbefehle", type: "info", desc: "Reihum (nach Eisernem Thron) je 1 Überfallbefehl ausführen. Entfernt benachbarte Unterstützungs-, Machtzuwachs- oder Überfallbefehle (Spezial-Überfall entfernt auch Verteidigung)." },
  { phase: "3. Aktionsphase", title: "2. Marschbefehle & Kämpfe", type: "info", desc: "Reihum je 1 Marschbefehl ausführen. Pro Marschbefehl darf maximal 1 Kampf ausgelöst werden. Nutze unten den Kampfrechner bei Gefechten." },
  { phase: "3. Aktionsphase", title: "3. Machtzuwachs & Rundenende", type: "info", desc: "Machtmarker für Machtzuwachs-Befehle sammeln (1 + Kronensymbole; Spezialbefehl erlaubt alternativ Rekrutierung). Übrige Marker abräumen, Rundenmarker vorrücken." }
];

function init() {
  const select = document.getElementById("wildling-card-select");
  WILDLING_CARDS.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.name;
    select.appendChild(opt);
  });
  render();
}

// Lädt Bild direkt aus dem Repo-Ordner "img/<id>.jpg" mit Fallback auf Emoji
function getCardVisual(card, isLarge = false) {
  const repoPath = `img/${card.id}.jpg`;
  const fallbackIcon = card.icon || "🃏";
  const imgClass = isLarge ? "card-img-large" : "card-img";

  return `
    <img src="${repoPath}" alt="${card.name}" class="${imgClass}"
         onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
    <div class="card-icon" style="display:none;">${fallbackIcon}</div>
  `;
}

// Gruppiert Karten eines Stapels anhand von Name + Text (zwingende Darstellung:
// identische Karten werden als eine Auswahl dargestellt, z. B. Rekrutierung x3).
function groupedDeck(deck) {
  const groups = new Map();
  for (const c of WESTEROS_DECKS[deck]) {
    const key = `${c.name}|${c.text}`;
    if (!groups.has(key)) groups.set(key, { card: c, count: 0 });
    groups.get(key).count++;
  }
  return [...groups.values()];
}

function drawGroupKey(deck) {
  const drawn = state.drawnCards[deck];
  if (!drawn) return null;
  return `${drawn.name}|${drawn.text}`;
}

function drawnWildlingSymbols() {
  return [1, 2, 3].reduce((sum, deck) => {
    const c = state.drawnCards[deck];
    return sum + (c ? (c.wildling || 0) : 0);
  }, 0);
}

function applyWildlingAdvance() {
  const total = drawnWildlingSymbols();
  const headroom = 12 - state.wildlings; // wie viele Felder noch frei
  const applied = Math.min(headroom, Math.max(0, total));
  state.wildlings += applied;
  state.wildlingApplied = applied;
  return applied;
}

function render() {
  document.getElementById("round-num").textContent = state.round;
  document.getElementById("wildling-threat").textContent = state.wildlings;

  const current = STEPS[state.stepIndex];
  document.getElementById("phase-title").textContent = `${current.phase}: ${current.title}`;
  const container = document.getElementById("app-content");
  const round1Skip = state.round === 1;

  if (current.type === "westeros_draw") {
    if (round1Skip) {
      container.innerHTML = `<div class="info-box"><strong>Runde 1 Sonderregel:</strong><p>In der ersten Runde wird die Westeros-Phase komplett übersprungen. Klicke direkt auf „Weiter“ zur Planungsphase.</p></div>`;
      return;
    }
    container.innerHTML = [1, 2, 3].map(deck => {
      const drawnKey = drawGroupKey(deck);
      const drawn = state.drawnCards[deck];
      return `
      <div class="deck-section">
        <h3>Stapel ${deck}: ${drawn ? drawn.name : "Karte antippen"}</h3>
        <div class="card-grid">
          ${groupedDeck(deck).map(group => `
            <button class="card-btn ${drawnKey === `${group.card.name}|${group.card.text}` ? 'selected' : ''}"
                    onclick="selectCard(${deck}, '${group.card.id}')">
              ${group.count > 1 ? `<span class="count-badge">×${group.count}</span>` : ''}
              ${getCardVisual(group.card)}
              <span>${group.card.name}${group.card.wildling ? ' 🐺'.repeat(group.card.wildling) : ''}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `}).join("") + `<div class="info-box"><p>Alle drei Stapel wählen (doppelte Karten gruppiert), dann „Weiter“ für den Wildlingmarker.</p></div>`;
  } else if (current.type === "westeros_wildling") {
    if (round1Skip) {
      container.innerHTML = `<div class="info-box"><p>Westeros-Phase wird in Runde 1 übersprungen.</p></div>`;
      return;
    }
    const total = drawnWildlingSymbols();
    const newMarker = state.wildlings;
    const attackAt12 = newMarker >= 12;
    container.innerHTML = `
      <div class="info-box">
        <p><strong>Wildlingsymbol-Summe über die 3 aufgedeckten Karten:</strong> ${total}</p>
        <p><strong>Wildlingmarker:</strong> ${Math.max(0, newMarker - state.wildlingApplied)} → ${newMarker}</p>
        ${attackAt12 ? `<div class="alert-box">⚠️ <strong>Wildlingmarker erreicht Feld 12!</strong> Wildlinge greifen sofort an — vor Ausführung der Karten. <br><button onclick="openWildlingModal()">Jetzt Wildlingsangriff öffnen</button></div>` : ""}
      </div>
    `;
  } else if (current.type === "westeros_resolve") {
    if (round1Skip) {
      container.innerHTML = `<div class="info-box"><p>Weiter zur Planungsphase.</p></div>`;
      return;
    }
    let html = "";
    if (state.wildlings >= 12) {
      html += `<div class="alert-box">⚠️ <strong>Wildlingsbedrohung bei 12!</strong> Sofort Wildlingsangriff abhandeln (überschüssige Wildlingsymbole ignoriert). <br><button onclick="openWildlingModal()">Jetzt Wildlingsangriff öffnen</button></div>`;
    }
    html += [1, 2, 3].map(deck => {
      const c = state.drawnCards[deck];
      if (!c) return `<div class="effect-box">Stapel ${deck}: Keine Karte gewählt.</div>`;
      const actionBtn = c.triggersWildlingAttack ? `<br><button onclick="openWildlingModal()">Wildlingsangriff starten</button>` : "";
      return `<div class="effect-box"><strong>Stapel ${deck} – ${c.name}:</strong><p>${c.text}</p>${actionBtn}</div>`;
    }).join("");
    container.innerHTML = html;
  } else {
    container.innerHTML = `<div class="info-box"><p>${current.desc}</p></div>`;
  }
}

function selectCard(deck, cardId) {
  if (state.round === 1) return;
  // Bei Kartenänderung: bereits angewandten Wildling-Advance zurücksetzen und
  // auswählen neu berechnen (Marker bleibt so lange rückführbar)
  state.wildlings = Math.max(0, state.wildlings - state.wildlingApplied);
  state.wildlingApplied = 0;
  state.drawnCards[deck] = WESTEROS_DECKS[deck].find(c => c.id === cardId);
  render();
}

function nextStep() {
  const current = STEPS[state.stepIndex];
  // Runde 1: Westeros-Phase komplett überspringen, direkt zur Planungsphase
  if (current.type === "westeros_draw" && state.round === 1) {
    state.stepIndex = 3;
    render();
    return;
  }
  if (current.type === "westeros_draw" && state.round > 1) {
    const missing = [1, 2, 3].filter(d => !state.drawnCards[d]);
    if (missing.length) {
      alert(`Bitte eine Karte pro Stapel wählen (fehlende stapel: ${missing.join(", ")}).`);
      return;
    }
    applyWildlingAdvance();
  }
  if (state.stepIndex < STEPS.length - 1) {
    state.stepIndex++;
  } else if (state.round < 10) {
    state.round++;
    state.stepIndex = 0;
    state.drawnCards = { 1: null, 2: null, 3: null };
    state.wildlingApplied = 0;
  } else {
    alert("Spielende nach Runde 10! Der Spieler mit den meisten Burgen und Festungen gewinnt.");
    return;
  }
  render();
}

function prevStep() {
  if (state.stepIndex === 0) return;
  const current = STEPS[state.stepIndex];
  if (current.type === "info" && state.stepIndex === 3 && state.round === 1) {
    state.stepIndex = 0;
    render();
    return;
  }
  if (current.type === "westeros_wildling" || current.type === "westeros_resolve") {
    // Advance zurücknehmen (wenn noch nicht durch den Wildling-Modal bestätigt)
    if (state.wildlingApplied > 0) {
      state.wildlings = Math.max(0, state.wildlings - state.wildlingApplied);
      state.wildlingApplied = 0;
    }
  }
  state.stepIndex--;
  render();
}

// Wildling-Logik
function openWildlingModal() {
  document.getElementById("modal-wildling-str").textContent = state.wildlings;
  document.getElementById("wildling-modal").classList.remove("hidden");
}

function renderWildlingResult() {
  const id = document.getElementById("wildling-card-select").value;
  const box = document.getElementById("wildling-outcome-box");
  if (!id) {
    box.classList.add("hidden");
    return;
  }
  const card = WILDLING_CARDS.find(c => c.id === id);
  document.getElementById("wildling-card-preview").innerHTML = getCardVisual(card, true);
  document.getElementById("wildling-win-text").textContent = card.wildlingWin;
  document.getElementById("watch-win-text").textContent = card.watchWin;
  box.classList.remove("hidden");
}

function resolveWildlingTrack(outcome) {
  if (outcome === "win") {
    // Nachtwache siegt -> Wildlingmarker auf 0
    state.wildlings = 0;
  } else {
    // Wildlinge siegen -> Wildlingmarker 2 Felder zurück (mindestens 0)
    state.wildlings = Math.max(0, state.wildlings - 2);
  }
  // Advance ist nun durch den Angriff verbraucht – Undo-Schutz
  state.wildlingApplied = 0;
  document.getElementById("wildling-card-select").value = "";
  document.getElementById("wildling-outcome-box").classList.add("hidden");
  closeModal("wildling-modal");
  render();
}

// Kampfrechner & Hauskarten-Logik
function openCombatModal() {
  document.getElementById("combat-modal").classList.remove("hidden");
}

function updateHouseCards(side) {
  const houseKey = document.getElementById(`${side}-house`).value;
  const cardSelect = document.getElementById(`${side}-house-card`);
  const infoBox = document.getElementById(`${side}-card-info`);

  cardSelect.innerHTML = `<option value="">-- Hauskarte --</option>`;
  infoBox.classList.add("hidden");
  document.getElementById(`${side}-card`).value = 0;

  if (houseKey && HOUSE_CARDS[houseKey]) {
    HOUSE_CARDS[houseKey].cards.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = `(${c.str}) ${c.name}`;
      cardSelect.appendChild(opt);
    });
  }
  calcCombat();
}

function selectHouseCard(side) {
  const houseKey = document.getElementById(`${side}-house`).value;
  const cardId = document.getElementById(`${side}-house-card`).value;
  const infoBox = document.getElementById(`${side}-card-info`);

  if (!houseKey || !cardId) {
    infoBox.classList.add("hidden");
    document.getElementById(`${side}-card`).value = 0;
    calcCombat();
    return;
  }

  const card = HOUSE_CARDS[houseKey].cards.find(c => c.id === cardId);
  document.getElementById(`${side}-card`).value = card.str;

  const symbols = `${"⚔️".repeat(card.swords)} ${"🏰".repeat(card.towers)}`.trim();
  infoBox.innerHTML = `
    ${getCardVisual(card)}
    <strong>${card.name} (Stärke ${card.str}) ${symbols}</strong>
    <p>${card.text}</p>
  `;
  infoBox.classList.remove("hidden");
  calcCombat();
}

function calcCombat() {
  const getVal = id => parseInt(document.getElementById(id).value) || 0;
  const atk = getVal("atk-foot") * 1 + getVal("atk-knight") * 2 + getVal("atk-ship") * 1 +
              getVal("atk-siege") * 4 + getVal("atk-order") + getVal("atk-supp") + getVal("atk-card") +
              (document.getElementById("atk-blade").checked ? 1 : 0);

  const def = getVal("def-foot") * 1 + getVal("def-knight") * 2 + getVal("def-ship") * 1 +
              getVal("def-garrison") + getVal("def-order") + getVal("def-supp") + getVal("def-card") +
              (document.getElementById("def-blade").checked ? 1 : 0);

  document.getElementById("atk-total").textContent = atk;
  document.getElementById("def-total").textContent = def;
}

function resetCombat() {
  document.querySelectorAll("#combat-modal input[type='number']").forEach(i => i.value = 0);
  document.querySelectorAll("#combat-modal input[type='checkbox']").forEach(c => c.checked = false);
  document.getElementById("atk-house").value = "";
  document.getElementById("def-house").value = "";
  document.getElementById("atk-house-card").innerHTML = `<option value="">-- Hauskarte --</option>`;
  document.getElementById("def-house-card").innerHTML = `<option value="">-- Hauskarte --</option>`;
  document.querySelectorAll(".hc-preview").forEach(el => el.classList.add("hidden"));
  calcCombat();
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

init();
