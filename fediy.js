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
    id: "block",
    name: "Block",
    img: "systems/fediy/assets/statusicons/A_Block.png",
  }, {
    id: "mobile",
    name: "Mobile",
    img: "systems/fediy/assets/statusicons/A_Mobile.png",
  }, {
    id: "stationary",
    name: "Stationary",
    img: "systems/fediy/assets/statusicons/A_Stationary.png",
  }, {
    id: "ballistician",
    name: "Ballistician Active",
    img: "systems/fediy/assets/statusicons/Cond_Ballistician_Active.png",
  }, {
    id: "berserked",
    name: "Berserked",
    img: "systems/fediy/assets/statusicons/Cond_Berserked.png",
  }, {
    id: "finesse",
    name: "Finesse",
    img: "systems/fediy/assets/statusicons/Cond_Bracelet of Finesse.png",
  }, {
    id: "grace",
    name: "Grace",
    img: "systems/fediy/assets/statusicons/Cond_Bracelet of Grace.png",
  }, {
    id: "haste",
    name: "Haste",
    img: "systems/fediy/assets/statusicons/Cond_Bracelet of Haste.png",
  }, {
    id: "healing",
    name: "Healing",
    img: "systems/fediy/assets/statusicons/Cond_Bracelet of Healing.png",
  }, {
    id: "ire",
    name: "Ire",
    img: "systems/fediy/assets/statusicons/Cond_Bracelet of Ire.png",
  }, {
    id: "litany",
    name: "Litany",
    img: "systems/fediy/assets/statusicons/Cond_Bracelet of Litany.png",
  }, {
    id: "might",
    name: "Might",
    img: "systems/fediy/assets/statusicons/Cond_Bracelet of Might.png",
  }, {
    id: "calmagility",
    name: "Calm Agility",
    img: "systems/fediy/assets/statusicons/Cond_Calm Agility.png",
  }, {
    id: "calmdefense",
    name: "Calm Defense",
    img: "systems/fediy/assets/statusicons/Cond_Calm Defense.png",
  }, {
    id: "calmoffense",
    name: "Calm Offense",
    img: "systems/fediy/assets/statusicons/Cond_Calm Offense.png",
  }, {
    id: "frozen",
    name: "Frozen",
    img: "systems/fediy/assets/statusicons/Cond_Frozen.png",
  }, {
    id: "loweredcb",
    name: "Lowered CB",
    img: "systems/fediy/assets/statusicons/Cond_Lowered CB.png",
  }, {
    id: "lowereddb",
    name: "Lowered DB",
    img: "systems/fediy/assets/statusicons/Cond_Lowered DB.png",
  }, {
    id: "luna",
    name: "Luna",
    img: "systems/fediy/assets/statusicons/Cond_Luna.png",
  }, {
    id: "poisoned",
    name: "Poisoned",
    img: "systems/fediy/assets/statusicons/Cond_Poisoned.png",
  }, {
    id: "rallyas",
    name: "Rally AS",
    img: "systems/fediy/assets/statusicons/Cond_Rally AS.png",
  }, {
    id: "rallycb",
    name: "Rally CB",
    img: "systems/fediy/assets/statusicons/Cond_Rally CB.png",
  }, {
    id: "rallydb",
    name: "Rally DB",
    img: "systems/fediy/assets/statusicons/Cond_Rally DB.png",
  }, {
    id: "sealed",
    name: "Sealed",
    img: "systems/fediy/assets/statusicons/Cond_Sealed.png",
  }, {
    id: "silenced",
    name: "Silenced",
    img: "systems/fediy/assets/statusicons/Cond_Silenced.png",
  }, {
    id: "sleeping",
    name: "Sleeping",
    img: "systems/fediy/assets/statusicons/Cond_Sleeping.png",
  }, {
    id: "slowed",
    name: "Slowed",
    img: "systems/fediy/assets/statusicons/Cond_Slowed.png",
  }, {
    id: "specialperformance",
    name: "Special Performance",
    img: "systems/fediy/assets/statusicons/Cond_Special Performance.png",
  }, {
    id: "stunned",
    name: "Stunned",
    img: "systems/fediy/assets/statusicons/Cond_Stunned.png",
  }, {
    id: "warded",
    name: "Warded",
    img: "systems/fediy/assets/statusicons/Cond_Warded.png",
  }, {
    id: "adept",
    name: "Adept",
    img: "systems/fediy/assets/statusicons/Skill_Adept.png",
  }, {
    id: "aether",
    name: "Aether",
    img: "systems/fediy/assets/statusicons/Skill_Aether.png",
  }, {
    id: "ambush",
    name: "Ambush",
    img: "systems/fediy/assets/statusicons/Skill_Ambush.png",
  }, {
    id: "astra",
    name: "Astra",
    img: "systems/fediy/assets/statusicons/Skill_Astra.png",
  }, {
    id: "colossus",
    name: "Colossus",
    img: "systems/fediy/assets/statusicons/Skill_Colossus.png",
  }, {
    id: "corona",
    name: "Corona",
    img: "systems/fediy/assets/statusicons/Skill_Corona.png",
  }, {
    id: "draconichex",
    name: "Draconic Hex",
    img: "systems/fediy/assets/statusicons/Skill_Draconic Hex.png",
  }, {
    id: "dualstrike",
    name: "Dual Strike",
    img: "systems/fediy/assets/statusicons/Skill_Dual Strike.png",
  }, {
    id: "flare",
    name: "Flare",
    img: "systems/fediy/assets/statusicons/Skill_Flare.png",
  }, {
    id: "flashstrike",
    name: "Flash Strike",
    img: "systems/fediy/assets/statusicons/Skill_Flash Strike.png",
  }, {
    id: "frenzu",
    name: "Frenzy",
    img: "systems/fediy/assets/statusicons/Skill_Frenzy.png",
  }, {
    id: "galeforce",
    name: "Galeforce",
    img: "systems/fediy/assets/statusicons/Skill_Galeforce.png",
  }, {
    id: "glacies",
    name: "Glacies",
    img: "systems/fediy/assets/statusicons/Skill_Glacies.png",
  }, {
    id: "ignis",
    name: "Ignis",
    img: "systems/fediy/assets/statusicons/Skill_Ignis.png",
  }, {
    id: "impale",
    name: "Impale",
    img: "systems/fediy/assets/statusicons/Skill_Impale.png",
  }, {
    id: "lethality",
    name: "Lethality",
    img: "systems/fediy/assets/statusicons/Skill_Lethality.png",
  }, {
    id: "overdrive",
    name: "Overdrive",
    img: "systems/fediy/assets/statusicons/Skill_Overdrive.png",
  }, {
    id: "rallyspectrum",
    name: "Rally Spectrum",
    img: "systems/fediy/assets/statusicons/Skill_Rally Spectrum.png",
  }, {
    id: "rampage",
    name: "Rampage",
    img: "systems/fediy/assets/statusicons/Skill_Rampage.png",
  }, {
    id: "rendheaven",
    name: "Rend Heaven",
    img: "systems/fediy/assets/statusicons/Skill_Rend Heaven.png",
  }, {
    id: "rightfulruler",
    name: "Rightful Ruler",
    img: "systems/fediy/assets/statusicons/Skill_Rightful Ruler.png",
  }, {
    id: "sol",
    name: "Sol",
    img: "systems/fediy/assets/statusicons/Skill_Sol.png",
  },];

  foundry.utils.mergeObject(CONFIG.Token.movement.actions, {
    infantry: { label: "Infantry", icon: "systems/fediy/assets/movementicons/infantry.png", img: "systems/fediy/assets/movementicons/infantry.png" },
    cavalry: { label: "Cavalry", icon: "systems/fediy/assets/movementicons/cavalry.png", img: "systems/fediy/assets/movementicons/cavalry.png" },
    armored: { label: "Armored", icon: "systems/fediy/assets/movementicons/armored.png", img: "systems/fediy/assets/movementicons/armored.png" },
    armoredcavalry: { label: "Armored Cavalry", icon: "systems/fediy/assets/movementicons/armoredcavalry.png", img: "systems/fediy/assets/movementicons/armoredcavalry.png" },
    flier: { label: "Flier", icon: "systems/fediy/assets/movementicons/flier.png", img: "systems/fediy/assets/movementicons/flier.png" }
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
  
});

Hooks.once("init", () => {
  game.fediy = {
    CalculatorApp
  };
});


Hooks.on("createCombatant", groupCombatants);
Hooks.on("updateToken", groupCombatants);
Hooks.on("combatStart", groupCombatants);

Hooks.on("updateCombat", async (combat, changed) => {
  if (!("turn" in changed)) return;

  const current = combat.combatant;
  if (!current) return;

  const phase = getPhase(current);

  // Store last phase on the combat so we only announce on change
  if (combat.getFlag("world", "lastPhase") === phase) return;

  await combat.setFlag("world", "lastPhase", phase);

  ChatMessage.create({
    content: `<h2>${phase}</h2>`
  });
});


function getPhase(combatant) {
  const enemyPhase = combatant.actor.name === "Enemy Phase";
  const playerPhase = combatant.actor.name === "Player Phase";
  const allyPhase = combatant.actor.name === "Ally Phase";

  if (enemyPhase) return "==Enemy Phase==";
  if (playerPhase) return "==Player Phase==";
  if (allyPhase) return "==Ally Phase==";
  return "==Other Phase==";
}


async function groupCombatants() {
  const combat = game.combat;
  if (!combat) return;

  const updates = combat.combatants.map(c => {

    const enemyPhase = c.actor.name === "Enemy Phase";
    const playerPhase = c.actor.name === "Player Phase";
    const allyPhase = c.actor.name === "Ally Phase";

    let initiative;

    if (enemyPhase) initiative = 1;           // Hostile Phase
    else if (playerPhase) initiative = 3;     // Player Phase
    else if (allyPhase) initiative = 2;       // Ally Phase
    else initiative = 0;                      // Other Phase

    return {
      _id: c.id,
      initiative
    };
  });

  await combat.updateEmbeddedDocuments("Combatant", updates);
}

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