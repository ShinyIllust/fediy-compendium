import { fediy } from "./module/config.js";
import FEDIYWeaponSheet from "./module/sheets/FEDIYWeaponSheet.js";
import FEDIYUnitSheet from "./module/sheets/FEDIYUnitSheet.js";
import FEDIYEquipmentSheet from "./module/sheets/FEDIYEquipmentSheet.js";
import FEDIYConsumableSheet from "./module/sheets/FEDIYConsumableSheet.js";
import FEDIYStaffSheet from "./module/sheets/FEDIYStaffSheet.js";
import FEDIYAbilitySheet from "./module/sheets/FEDIYAbilitySheet.js";
import UnitData from "./module/actor/UnitData.js";
import Unit from "./module/actor/Unit.js";
import GeneralItem from "./module/item/GeneralItem.js";
import WeaponData from "./module/item/WeaponData.js";
import StaffData from "./module/item/StaffData.js";
import EquipmentData from "./module/item/EquipmentData.js";
import ConsumableData from "./module/item/ConsumableData.js";
import AbilityData from "./module/item/AbilityData.js";
import CalculatorApp from "./calculators/stat-calculator-app.js";

Hooks.once("init", async function () {
  console.log("fediy | Initialising FE DIY System");

  Handlebars.registerHelper('semicolonToComma', function (text) {
    if (typeof text === 'string') {
      return text.replace(/;/g, ',');
    }
    return text;
  });

  Handlebars.registerHelper('removeNegative', function (number) {
    if (typeof number === 'number') {
      return Math.abs(number);
    }
    return number;
  });

  CONFIG.fediy = fediy;

  CONFIG.Actor.documentClass = Unit;
  CONFIG.Actor.dataModels.unit = UnitData;
  CONFIG.Actor.typeLabels = {
    unit: "Unit"
  };

  CONFIG.Item.documentClass = GeneralItem;

  CONFIG.Item.dataModels.weapon = WeaponData;
  CONFIG.Item.dataModels.staff = StaffData;
  CONFIG.Item.dataModels.equipment = EquipmentData;
  CONFIG.Item.dataModels.consumable = ConsumableData;
  CONFIG.Item.dataModels.ability = AbilityData;

  CONFIG.Item.typeLabels = {
    weapon: "Weapon",
    staff: "Staff",
    equipment: "Equipment",
    consumable: "Consumable",
    ability: "Ability"
  };

  CONFIG.Item.types = ["weapon", "staff", "equipment", "consumable", "ability"];
  CONFIG.Actor.types = ["unit"];

  CONFIG.statusEffects = [{
    id: "mobile",
    name: "Mobile",
    img: "systems/fediy-compendium/assets/statusicons/A_Mobile.png",
  }, {
    id: "stationary",
    name: "Stationary",
    img: "systems/fediy-compendium/assets/statusicons/A_Stationary.png",
  }, {
    id: "ballistician",
    name: "Ballistician Active",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Ballistician_Active.png",
  }, {
    id: "berserked",
    name: "Berserked",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Berserked.png",
  }, {
    id: "finesse",
    name: "Finesse",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Bracelet of Finesse.png",
  }, {
    id: "grace",
    name: "Grace",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Bracelet of Grace.png",
  }, {
    id: "haste",
    name: "Haste",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Bracelet of Haste.png",
  }, {
    id: "healing",
    name: "Healing",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Bracelet of Healing.png",
  }, {
    id: "ire",
    name: "Ire",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Bracelet of Ire.png",
  }, {
    id: "litany",
    name: "Litany",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Bracelet of Litany.png",
  }, {
    id: "might",
    name: "Might",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Bracelet of Might.png",
  }, {
    id: "calmagility",
    name: "Calm Agility",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Calm Agility.png",
  }, {
    id: "calmdefense",
    name: "Calm Defense",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Calm Defense.png",
  }, {
    id: "calmoffense",
    name: "Calm Offense",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Calm Offense.png",
  }, {
    id: "frozen",
    name: "Frozen",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Frozen.png",
  }, {
    id: "loweredcb",
    name: "Lowered CB",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Lowered CB.png",
  }, {
    id: "lowereddb",
    name: "Lowered DB",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Lowered DB.png",
  }, {
    id: "loweredas",
    name: "Lowered AS",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Lowered AS.png",
  }, {
    id: "luna",
    name: "Luna",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Luna.png",
  }, {
    id: "poisoned",
    name: "Poisoned",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Poisoned.png",
  }, {
    id: "rallyspeed",
    name: "Rally Speed",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Rally AS.png",
  }, {
    id: "rallypower",
    name: "Rally Power",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Rally CB.png",
  }, {
    id: "rallydefense",
    name: "Rally Defense",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Rally DB.png",
  }, {
    id: "rallyspectrum",
    name: "Rally Spectrum",
    img: "systems/fediy-compendium/assets/statusicons/Skill_Rally Spectrum.png",
  }, {
    id: "rallycrit",
    name: "Rally Critical",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Rally Crit.png",
  }, {
    id: "rallymove",
    name: "Rally Movement",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Rally Mov.png",
  }, {
    id: "sealed",
    name: "Sealed",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Sealed.png",
  }, {
    id: "silenced",
    name: "Silenced",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Silenced.png",
  }, {
    id: "sleeping",
    name: "Sleeping",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Sleeping.png",
  }, {
    id: "slowed",
    name: "Slowed",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Slowed.png",
  }, {
    id: "specialperformance",
    name: "Special Performance",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Special Performance.png",
  }, {
    id: "stunned",
    name: "Stunned",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Stunned.png",
  }, {
    id: "warded",
    name: "Warded",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Warded.png",
  }, {
    id: "acted",
    name: "Has Acted",
    img: "systems/fediy-compendium/assets/statusicons/Cond_Acted.png"
  }
  ];

  foundry.utils.mergeObject(CONFIG.Token.movement.actions, {
    infantry: { label: "Infantry", icon: "systems/fediy-compendium/assets/movementicons/infantry.png", img: "systems/fediy-compendium/assets/movementicons/infantry.png" },
    cavalry: { label: "Cavalry", icon: "systems/fediy-compendium/assets/movementicons/cavalry.png", img: "systems/fediy-compendium/assets/movementicons/cavalry.png" },
    armored: { label: "Armored", icon: "systems/fediy-compendium/assets/movementicons/armored.png", img: "systems/fediy-compendium/assets/movementicons/armored.png" },
    armoredcavalry: { label: "Armored Cavalry", icon: "systems/fediy-compendium/assets/movementicons/armoredcavalry.png", img: "systems/fediy-compendium/assets/movementicons/armoredcavalry.png" },
    flier: { label: "Flier", icon: "systems/fediy-compendium/assets/movementicons/flier.png", img: "systems/fediy-compendium/assets/movementicons/flier.png" }
  });

  delete CONFIG.Token.movement.actions.walk;
  delete CONFIG.Token.movement.actions.fly;
  delete CONFIG.Token.movement.actions.swim;
  delete CONFIG.Token.movement.actions.burrow;
  delete CONFIG.Token.movement.actions.climb;
  delete CONFIG.Token.movement.actions.crawl;
  delete CONFIG.Token.movement.actions.jump;

  CONFIG.Token.movement.defaultAction = "infantry";

  await foundry.applications.handlebars.loadTemplates([
    "systems/fediy-compendium/templates/sheets/weapon-sheet.html",
    "systems/fediy-compendium/templates/sheets/unit-sheet.html",
    "systems/fediy-compendium/templates/sheets/equipment-sheet.html",
    "systems/fediy-compendium/templates/sheets/consumable-sheet.html",
    "systems/fediy-compendium/templates/sheets/staff-sheet.html",
    "systems/fediy-compendium/templates/sheets/ability-sheet.html"
  ]);
  console.log("fediy | Templates loaded");

  foundry.documents.collections.Items.unregisterSheet("core", foundry.applications.sheets.ItemSheetV2);
  foundry.documents.collections.Actors.unregisterSheet("core", foundry.applications.sheets.ActorSheetV2);

  foundry.documents.collections.Items.registerSheet("fediy", FEDIYWeaponSheet, { makeDefault: true, types: ['weapon'] });
  foundry.documents.collections.Items.registerSheet("fediy", FEDIYEquipmentSheet, { makeDefault: true, types: ['equipment'] });
  foundry.documents.collections.Items.registerSheet("fediy", FEDIYConsumableSheet, { makeDefault: true, types: ['consumable'] });
  foundry.documents.collections.Items.registerSheet("fediy", FEDIYStaffSheet, { makeDefault: true, types: ['staff'] });
  foundry.documents.collections.Items.registerSheet("fediy", FEDIYAbilitySheet, { makeDefault: true, types: ['ability'] });

  foundry.documents.collections.Actors.registerSheet("fediy", FEDIYUnitSheet, {
    types: ["unit"],
    makeDefault: true
  });

  console.log("fediy | Custom sheets registered");

  CONFIG.fediy.classes = await foundry.utils.fetchJsonWithTimeout("systems/fediy-compendium/data/classes.json");
  console.log("fediy | Classes loaded");

  function updateTokenGreyscale(token) {
    if (!token?.mesh || !token.actor) return;

    const hasStatus = token.actor.statuses.has("acted");
    const currentFilters = token.mesh.filters ?? [];
    const hasGreyFilter = currentFilters.some(f => f._isStatusGreyscale);


    if (hasStatus && !hasGreyFilter) {
      const greyFilter = new PIXI.ColorMatrixFilter();
      greyFilter.desaturate();
      greyFilter._isStatusGreyscale = true;
      token.mesh.filters = [...currentFilters, greyFilter];
    } else if (!hasStatus && hasGreyFilter) {
      const remaining = currentFilters.filter(f => !f._isStatusGreyscale);
      token.mesh.filters = remaining.length ? remaining : null;
    }
  }

  async function updateEffect(effect, isDone) {
    const isPhaseDoneEffect =
      effect.statuses?.has("acted") ||
      effect.name === "Has Acted";
    if (!isPhaseDoneEffect) return;

    const actor = effect.parent;

    for (const token of actor.getActiveTokens()) {
      updateTokenGreyscale(token);
    }

    const combatant = game.combat?.combatants.find(c =>
      c.actor === actor || (actor.isToken && c.tokenId === actor.token?.id)
    );
    if (!combatant) return;

    if (Boolean(combatant.getFlag("fediy-compendium", "phaseDone")) === isDone) return;

    await combatant.setFlag("fediy-compendium", "phaseDone", isDone);

    ui.combat?.render();
  }


  Hooks.on("createActiveEffect", (effect) => {
    if (effect.statuses.has("acted")) updateEffect(effect, true);
  });

  Hooks.on("deleteActiveEffect", (effect) => {
    if (effect.statuses.has("acted")) updateEffect(effect, false);
  });

  Hooks.on("updateActiveEffect", (effect, changes) => {
    if (effect.statuses.has("acted") && ("disabled" in changes || "statuses" in changes)) {
      updateActorEffect(effect, true);
    }
  });

  Hooks.on("refreshToken", (token) => {
    updateTokenGreyscale(token);
  });

  Hooks.on("canvasReady", (canvas) => {
    for (const token of canvas.tokens.placeables) {
      updateTokenGreyscale(token);
    }
  });

});

Hooks.once("init", () => {
  game.fediy = {
    CalculatorApp
  };
});

Hooks.on("renderTokenHUD", (app, html, data) => {
  const token = canvas.tokens.get(data._id);
  if (!token?.actor) return;

  const statusIcons = html.querySelectorAll(".effect-control[data-status-id], [data-action='toggleStatus']");

  statusIcons.forEach(el => {
    // Prevent adding duplicate listeners
    if (el._statusCounterBound) return;
    el._statusCounterBound = true;

    el.addEventListener("pointerdown", async (ev) => {
      // Only intercept right mouse button
      if (ev.button !== 2) return;

      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();

      const statusId = el.dataset.statusId;
      const src = el.querySelector("img")?.src;

      const effect = token.actor.effects.find(e =>
        (statusId && e.statuses.has(statusId)) ||
        (src && (e.img === src || e.icon === src))
      );

      if (!effect) return;

      const current = effect.getFlag("world", "value") ?? 0;

      let value;
      if (ev.altKey) value = 0;
      else if (ev.shiftKey) value = current - 1;
      else value = current + 1;

      await effect.setFlag("world", "value", value);

      app.render(true);
    }, true);

    // Draw badge
    el.querySelector(".status-count-badge")?.remove();

    const statusId = el.dataset.statusId;
    const src = el.querySelector("img")?.src;

    const effect = token.actor.effects.find(e =>
      (statusId && e.statuses.has(statusId)) ||
      (src && (e.img === src || e.icon === src))
    );

    if (effect) {
      const count = effect.getFlag("world", "value");
      if (count !== undefined && count !== null) {
        const badge = document.createElement("div");
        badge.className = "status-count-badge";
        badge.textContent = count;
        badge.style.pointerEvents = "none";
        el.appendChild(badge);
      }
    }
  });
});

Hooks.on("refreshToken", (token) => {

  if (!token.effects || !token.actor || token.destroyed) return;

  token.effects.children.filter(c => c.isStatusCounter).forEach(c => c.destroy());

  const effectsWithFlags = token.actor.effects.filter(e => {
    const val = e.getFlag("world", "value");
    return val !== undefined && val !== null;
  });

  if (effectsWithFlags.length === 0) return;

  const ratio = (token.document.width + token.document.height) / 2;
  const iconSize = 24 * ratio;
  const maxPerCol = 5;

  effectsWithFlags.forEach((effect, index) => {
    const count = effect.getFlag("world", "value");

    const style = new PIXI.TextStyle({
      fontFamily: "Signika",
      fontSize: 14 * ratio,
      fill: count < 0 ? "#ff4444" : "#ffffff",
      stroke: "#000000",
      strokeThickness: 3,
      fontWeight: "bold"
    });

    const text = new PIXI.Text(String(count), style);
    text.isStatusCounter = true;

    const row = index % maxPerCol;
    const col = Math.floor(index / maxPerCol);

    text.x = (col * iconSize) + (iconSize * 0.4);
    text.y = (row * iconSize) + (iconSize * 0.4);

    token.effects.addChild(text);
  });
});

Hooks.on("preCreateActor", (actor, data, options, userId) => {
  const prototypeToken = {
    bar1: { attribute: "attributes.hp" },
    bar2: { attribute: "attributes.exp" },
    displayBars: CONST.TOKEN_DISPLAY_MODES.ALWAYS,
    displayName: CONST.TOKEN_DISPLAY_MODES.ALWAYS,
    actorLink: true,
    disposition: 1,
    lockRotation: true
  };

  actor.updateSource({ "prototypeToken": prototypeToken });
});

const CUSTOM_DISPOSITIONS = {
  none: { label: "Use Core Disposition", combatGroup: null, groupOrder: 99, targetable: true },
  player: { label: "Player Faction", combatGroup: "Players", groupOrder: 1, targetable: true },
  ally: { label: "Allied Faction", combatGroup: "Allies", groupOrder: 2, targetable: true },
  enemy: { label: "Enemy Faction", combatGroup: "Enemies", groupOrder: 3, targetable: true }
};

export function getCustomDisposition(entity) {
  const tokenDoc =
    entity?.document ??
    entity?.token ??
    entity?.prototypeToken ??
    entity;

  const key =
    foundry.utils.getProperty(tokenDoc, "flags.fediy-compendium.customDisposition") ??
    foundry.utils.getProperty(entity?.actor?.prototypeToken, "flags.fediy-compendium.customDisposition") ??
    "none";

  return {
    key,
    ...(CUSTOM_DISPOSITIONS[key] ?? CUSTOM_DISPOSITIONS.none)
  };
}

export class PhasedCombat extends Combat {

  async startCombat() {
    const ids = this.combatants.map(c => c.id);
    if (ids.length) {
      await this.rollInitiative(ids, { updateTurn: false });
    }
    return super.startCombat();
  }

  _onCreateDescendantDocuments(parent, collection, documents, data, options, userId) {
    super._onCreateDescendantDocuments(parent, collection, documents, data, options, userId);

    if (collection === "combatants" && userId === game.user.id) {
      const unrolledIds = documents
        .filter(c => c.initiative === null)
        .map(c => c.id);

      if (unrolledIds.length) {
        this.rollInitiative(unrolledIds, { updateTurn: false });
      }
    }
  }

  async rollInitiative(ids, { formula = null, updateTurn = true, messageOptions = {} } = {}) {
    ids = typeof ids === "string" ? [ids] : ids;

    const updates = ids.map(id => {
      const combatant = this.combatants.get(id);
      let disposition = 0;
      switch (getCustomDisposition(combatant).key) {
        case "player":
          disposition = 3;
          break;
        case "ally":
          disposition = 2;
          break;
        case "enemy":
          disposition = 1;
          break;
      }
      return {
        _id: id,
        initiative: disposition
      };
    });

    await this.updateEmbeddedDocuments("Combatant", updates);

    if (updateTurn && this.started) {
      await this.update({ turn: 0 });
    }
    return this;
  }

  async nextTurn() {
    if (!this.started || !this.turns.length) return this;

    const currentPhase = getCustomDisposition(this.combatant).key;

    for (const combatant of this.combatants) {
      if (getCustomDisposition(combatant).key == currentPhase) {
        await combatant.setFlag("fediy-compendium", "phaseDone", false);
      }
    }

    const nextPhaseIndex = this.turns.findIndex((c, index) => {
      return index > this.turn && getCustomDisposition(c).key !== currentPhase;
    });

    if (nextPhaseIndex !== -1) {
      return this.update({ turn: nextPhaseIndex });
    }

    return this.nextRound();
  }

  async previousTurn() {
    if (!this.started || !this.turns.length) return this;

    if (this.turn === 0) {
      return this.previousRound();
    }

    const currentPhase = getCustomDisposition(this.combatant).key;

    let prevPhaseEnd = -1;
    for (let i = this.turn - 1; i >= 0; i--) {
      if (getCustomDisposition(this.turns[i]).key !== currentPhase) {
        prevPhaseEnd = i;
        break;
      }
    }

    if (prevPhaseEnd === -1) {
      return this.previousRound();
    }

    const prevPhase = getCustomDisposition(this.turns[prevPhaseEnd]);
    let prevPhaseStart = prevPhaseEnd;
    while (prevPhaseStart > 0 && getCustomDisposition(this.turns[prevPhaseStart - 1]) === prevPhase) {
      prevPhaseStart--;
    }

    return this.update({ turn: prevPhaseStart });
  }
}

function showPhaseSplash(phase, round) {

  document.getElementById("phased-combat-splash")?.remove();

  const overlay = document.createElement("div");
  overlay.id = "phased-combat-splash";
  let phaseName = "Unknown Phase";

  switch (phase.key) {
    case "player":
      phaseName = "Player Phase";
      overlay.className = "player-phase";
      break;
    case "ally":
      phaseName = "Ally Phase";
      overlay.className = "ally-phase";
      break;
    case "enemy":
      phaseName = "Enemy Phase";
      overlay.className = "enemy-phase";
      break;
  }

  overlay.innerHTML = `
    <div class="splash-bar">
      <div class="splash-subtitle">TURN ${round}</div>
      <div class="splash-title">${phaseName}</div>
    </div>
  `;

  document.body.appendChild(overlay);

  setTimeout(() => overlay.remove(), 2200);

  foundry.audio.AudioHelper.play({
    src: "systems/fediy-compendium/assets/sounds/" + phase.key + "phase.mp3",
    volume: 0.5,
    autoplay: true,
    loop: false
  }, false);
}

Hooks.on("combatStart", (combat) => {
  if (!combat.combatant) return;
  const phase = getCustomDisposition(combat.combatant);
  combat._lastSplashedPhase = phase;
  combat._lastSplashedRound = combat.round;
  showPhaseSplash(phase, combat.round);
});

Hooks.on("updateCombat", (combat, changed, options, userId) => {
  if (!combat.started || !combat.combatant) return;
  if (!("turn" in changed) && !("round" in changed)) return;

  const phase = getCustomDisposition(combat.combatant);

  if (combat._lastSplashedPhase === phase && combat._lastSplashedRound === combat.round) return;
  combat._lastSplashedPhase = phase;
  combat._lastSplashedRound = combat.round;

  showPhaseSplash(phase, combat.round);
});

Hooks.on("updateCombatant", async (combatant, changed, options, userId) => {
  if (userId !== game.user.id) return;

  const flagChanged = foundry.utils.getProperty(changed, `flags.fediy-compendium`);
  if (!flagChanged || (!("phaseDone" in flagChanged) && !("-=phaseDone" in flagChanged))) return;

  ui.combat?.render();

  if (userId !== game.user.id) return;

  const isDone = Boolean(combatant.getFlag("fediy-compendium", "phaseDone"));
  const actor = combatant.actor;
  if (!actor) return;

  const hasStatus = actor.statuses.has("acted");
  if (hasStatus !== isDone) {
    await actor.toggleStatusEffect("acted", { active: isDone });
  }
});

Hooks.on("renderCombatTracker", (app, html, data) => {

  html.querySelector(".phase-banner")?.remove();
  const combat = app.viewed;
  if (!combat || !combat.started || !combat.combatant) return;

  const banner = document.createElement("div");
  banner.classList.add("phase-banner", getCustomDisposition(combat.combatant).key + "-phase");
  banner.textContent = (getCustomDisposition(combat.combatant).key + " phase").toUpperCase();

  const combatantList = html.querySelector(".combat-tracker");
  if (combatantList) {
    html.querySelector(".phase-banner")?.remove();
    combatantList.before(banner);
  }

  for (const li of html.querySelectorAll(".combatant")) {
    const combatant = combat.combatants.get(li.dataset.combatantId);
    if (!combatant) continue;

    const isDone = Boolean(combatant.getFlag("fediy-compendium", "phaseDone"));
    li.classList.toggle("phase-done", isDone);

    const controls = li.querySelector(".combatant-controls");
    if (!controls) continue;

    controls.querySelector(".phase-done-toggle")?.remove();

    const btn = document.createElement("a");
    btn.classList.add("combatant-control", "phase-done-toggle");
    if (isDone) btn.classList.add("active");
    btn.dataset.tooltip = isDone ? "Done (Click to undo)" : "Mark Unit Done";
    btn.innerHTML = `<i class="fa-solid ${isDone ? "fa-circle-check" : "fa-circle"}"></i>`;

    btn.addEventListener("click", async (event) => {
      event.preventDefault();
      event.stopPropagation();
      await combatant.setFlag("fediy-compendium", "phaseDone", !isDone);
    });

    controls.prepend(btn);
  }

  Hooks.on("deleteCombat", async (combat, options, userId) => {
    if (userId !== game.user.id) return;

    for (const combatant of combat.combatants) {
      const actor = combatant.actor;
      if (actor?.statuses.has("acted")) {
        await actor.toggleStatusEffect("acted", { active: false });
      }
    }
  });
});

class CustomToken extends foundry.canvas.placeables.Token {
  setTarget(targeted = true, { user = null, releaseOthers = true, groupSelection = false } = {}) {
    if (targeted && !(user ?? game.user).isGM) {
      const customKey = this.document.getFlag("fediy-compendium", "customDisposition") ?? "none";
      if (CUSTOM_DISPOSITIONS[customKey]?.targetable === false) {
        ui.notifications.warn(`${this.name} cannot be targeted.`);
        return;
      }
    }
    return super.setTarget(targeted, { user, releaseOthers, groupSelection });
  }
}

Hooks.once("init", () => {
  CONFIG.Combat.documentClass = PhasedCombat;
  CONFIG.Token.objectClass = CustomToken;
});

function renderCustomDispositionField(app, element) {

  if (element.querySelector('[name="flags.fediy-compendium.customDisposition"]')) return;

  const tokenData = app.token;
  const current =
    foundry.utils.getProperty(tokenData, "flags.fediy-compendium.customDisposition") ?? "none";

  const optionsHtml = Object.entries(CUSTOM_DISPOSITIONS)
    .map(([key, cfg]) => `<option value="${key}" ${current === key ? "selected" : ""}>${cfg.label}</option>`)
    .join("");

  const wrapper = document.createElement("div");
  wrapper.classList.add("form-group");
  wrapper.innerHTML = `
    <label>Custom Disposition</label>
    <div class="form-fields">
      <select name="flags.fediy-compendium.customDisposition">
        ${optionsHtml}
      </select>
    </div>
  `;

  const coreDispositionGroup = element
    .querySelector('[name$="disposition"]')
    ?.closest(".form-group");
  coreDispositionGroup?.after(wrapper);
}

Hooks.on("renderTokenConfig", renderCustomDispositionField);
Hooks.on("renderPrototypeTokenConfig", renderCustomDispositionField);

Hooks.on("renderChatMessage", (message, html) => {

  html.find(".damage-apply").off("click").on("click", async (ev) => {
    const btn = ev.currentTarget;
    btn.disabled = true;

    const targetToken = canvas.tokens.get(btn.dataset.target);
    const target = targetToken?.actor;
    if (!target) return;

    await GeneralItem.prototype.applyDamage(target, btn.dataset);
  });

  html.find(".follow-up").off("click").on("click", async (ev) => {
    const btn = ev.currentTarget;
    btn.disabled = true;

    const targetToken = canvas.tokens.get(btn.dataset.target);
    if (!targetToken) return;

    await GeneralItem.prototype.followUp(targetToken, btn.dataset);
  });

  html.find(".staff-apply").off("click").on("click", async (ev) => {
    const btn = ev.currentTarget;
    btn.disabled = true;

    const actorToken = canvas.tokens.get(btn.dataset.actor);
    const actor = actorToken?.actor;
    if (!actor) return;

    const targetToken = btn.dataset.target ? canvas.tokens.get(btn.dataset.target) : null;
    const target = targetToken?.actor ?? null;

    await GeneralItem.prototype.applyStaff(actor, target, btn.dataset);
  });

  html.find(".staff-multiapply").off("click").on("click", async (ev) => {
    const btn = ev.currentTarget;
    btn.disabled = true;

    const actorToken = canvas.tokens.get(btn.dataset.actor);
    const actor = actorToken?.actor;
    if (!actor) return;

    const targetIds = btn.dataset.targets ? JSON.parse(btn.dataset.targets) : [];
    const targetTokens = targetIds
      .map(id => canvas.tokens.get(id))
      .filter(t => t);

    await GeneralItem.prototype.applyMultiStaff(actor, targetTokens, btn.dataset);
  });
});
