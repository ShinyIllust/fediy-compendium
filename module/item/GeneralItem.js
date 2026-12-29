export default class GeneralItem extends Item {

  async use(tokenId) {

    const token = canvas.tokens.placeables.find(t => t.id === tokenId);
    const actor = token.actor;

    if (this.type == "weapon") {
      const targetToken = await this._selectTarget();
      if (!targetToken) return;

      const target = targetToken.actor;

      const mods = await this._askCombatBonus();
      if (mods === false) return;

      const hit = (actor.system.skill) * 3 + (this.system.hit) + (mods[0] * 10);
      const crit = (actor.system.skill) + (this.system.crit) + mods[1];
      const critMod = (this.system.critmod);

      let effectiveMultiplier = 1;
      let effectiveCount = 0;
      for (let i = 0; i < target.system.tags.length; i++) {
        if (target.system.tags[i]) {
          if (effectiveMultiplier < this.system.effective[i]) {
            effectiveMultiplier = this.system.effective[i];
          }
          effectiveCount++;
        }
      }
      if (effectiveCount === 0) {
        effectiveMultiplier = this.system.effective[7];
      }

      const power = this.system.stat === 0 ? (Math.ceil(target.system.hp.value / 2)) : ((this.system.stat > 0 ? (Math.floor(actor.system.strength / this.system.stat)) : (Math.ceil(actor.system.magic / this.system.stat) * -1)) + (this.system.might * effectiveMultiplier) + mods[0]);
      const protection = (this.system.damage === 2 ? 0 : (this.system.damage === 1 ? target.system.resistance : target.system.defense));

      const evasion = target.system.evasion;
      const critAvoid = target.system.criticalAvoid;

      const hitChance = Math.min(Math.max(this._calculateHitChance(hit, evasion), 0), 100);
      const critChance = Math.min(Math.max(this._calculateCritChance(crit, critAvoid), 0), 100);

      const damage = (Math.max(power - protection, 0));
      const damageCrit = ((damage * critMod));

      const confirmed = await this._confirmAttack(actor, target, this, hitChance, critChance, damage, mods[0], critMod);
      if (!confirmed) return;

      let hitRoll = await new Roll(`1d100`).evaluate();
      let critRoll = await new Roll(`1d100`).evaluate();

      const hitResult = hitRoll.total + hit >= evasion;
      const critResult = critRoll.total + crit >= critAvoid;

      const chatContent = `
    <p>${actor.name} attacks ${target.name} with ${this.name}. (${mods[0]} CB)</p>
    <p>Hit Roll: <b>${hitRoll.total}</b> + ${hit} ${hitResult ? "<b>(HIT)</b> " + damage + " damage!" : "(Miss, <b>" + (evasion - hit) + "</b> needed)"}</p>
    <p>Crit Roll: <b>${critRoll.total}</b> + ${crit} ${critResult ? "<b>(CRIT!)</b> " + damageCrit + " damage!" : "(No Crit, <b>" + (critAvoid - crit) + "</b> needed)"} </p>
    <p>${actor.name}'s Speed: <b>${actor.system.speed}</b> | ${target.name}'s Speed: <b>${target.system.speed}</b></p>
    <button class="damage-apply confirm-button"
              data-target="${targetToken.document.id}"
              data-damage="${hitResult ? (critResult ? damageCrit : damage) : 0}"
            >
      Confirm
    </button>
  `;

  // <button class="follow-up confirm-button"
  //             data-actor="${actor.name}"
  //             data-target="${targetToken.document.id}"
  //             data-damage="${damage}"
  //             data-damagecrit="${damageCrit}"
  //             data-hit="${hit}"
  //             data-crit="${crit}"
  //             data-evasion="${evasion}"
  //             data-critavoid="${critAvoid}"
  //             data-combatbonus="${mods[0]}"
  //             data-weapon="${this.name}"
  //   >
  //     Follow-Up
  //   </button>

      Hooks.off("renderChatMessage", window.staffHook);

      window.damageHook = Hooks.on("renderChatMessage", (message, html) => {

        html.find(".damage-apply").click(async (ev) => {

          const btn = ev.currentTarget;

          const targetToken = canvas.tokens.get(btn.dataset.target);
          const target = targetToken?.actor;
          if (!target) return;

          await this.applyDamage(target, btn.dataset);

          btn.disabled = true;
        });

        html.find(".follow-up").click(async (ev) => {

          const btn = ev.currentTarget;

          const targetToken = canvas.tokens.get(btn.dataset.target);
          if (!targetToken) return;

          await this.followUp(targetToken, btn.dataset);

          btn.disabled = true;
        })
      });

      ChatMessage.create({
        speaker: ChatMessage.getSpeaker({ actor }),
        content: chatContent
      });

      return { hitRoll: hitRoll.total, critRoll: critRoll.total, hit: hitResult, crit: critResult };
    } else if (this.type == "staff") {

      const expGain = Math.floor(this.system.exp / (1 + (actor.system.level > 40 ? 2 : actor.system.level > 20 ? 2 : 1)));

      Hooks.off("renderChatMessage", window.staffHook);

      window.staffHook = Hooks.on("renderChatMessage", (message, html) => {

        html.find(".staff-apply").click(async (ev) => {

          const btn = ev.currentTarget;

          const targetId = btn.dataset.target

          const targetToken = canvas.tokens.placeables.find(t => t.id === targetId);
          const target = targetToken?.actor;

          await this.applyStaff(actor, target, btn.dataset);

          btn.disabled = true;
        });

        html.find(".staff-multiapply").click(async (ev) => {

          const btn = ev.currentTarget;

          const targets = btn.dataset.targets
            ? JSON.parse(btn.dataset.targets)
            : [];

          let targetTokens = [];

          targets.forEach(target => {
            const targetToken = canvas.tokens.get(target);
            targetTokens.push(targetToken);
          })

          await this.applyMultiStaff(actor, targetTokens, btn.dataset);

          btn.disabled = true;
        });
      });
      let chatContent = ``;

      if (this.system.cost >= actor.system.hp.value) {
        ui.notifications.warn("You don't have enough HP to use that!");
        return;
      }

      if (this.system.hittype === 0) {

        chatContent = `
          <p>${actor.name} used their ${this.name}!</p>
          ${this.system.rng.max == null ? "<p>" + this.system.rng.min + " range.</p>" : "<p>" + this.system.rng.min + "~" + this.system.rng.max + " range.</p>"}
          <p>${actor.name} spends ${this.system.cost} HP and gains ${this.system.exp} Exp!</p>
          <p>${this.system.effect}</p>
          <button class="staff-apply"
              data-actor="${token.id}"
              data-hpcost="${this.system.cost}"
              data-expgain="${expGain}"
            >
      Confirm
    </button>
        `
      } else if (this.system.hittype === 1) {

        if (this.system.target == "All Allies") {

          const targetTokens = await this._selectAllAllyTarget();
          if (!targetTokens) return;

          const targetIds = targetTokens.map(t => t.id);
          const targets = JSON.stringify(targetIds);

          const healing = this.system.baseheal + (Math.floor(actor.system.magic / this.system.magratio))

          chatContent = `
            <p>${actor.name} used their ${this.name}!</p>
            <p>${actor.name} ${this.system.case == "self" ? "" : "spends " + this.system.cost + " HP and "} gains ${expGain} Exp!</p>
            ${this.system.baseheal >= 0 ? "<p>Allies in range recover " + healing + " HP!</p>" : ""}
            <p>${this.system.effect}</p>
            <button class="staff-multiapply"
              data-actor="${token.id}"
              data-targets='${targets}'
              data-hpcost="${this.system.case == "self" ? healing * -1 : this.system.cost}"
              data-expgain="${expGain}"
              data-healing="${healing}"
            >
              Confirm
            </button>
          `

        } else {
          const targetToken = await this._selectAllyTarget();
          if (!targetToken) return;

          const target = targetToken.actor;
          const healing = this.system.baseheal + (Math.floor(actor.system.magic / this.system.magratio))

          chatContent = `
            <p>${actor.name} used their ${this.name} on ${target.name}!</p>
            <p>${actor.name} ${this.system.case == "self" ? "" : "spends " + this.system.cost + " HP and "} gains ${expGain} Exp!</p>
            ${this.system.magratio > 0 ? "<p>" + target.name + " recovers " + healing + " HP!</p>" : ""}
            <p>${this.system.effect}</p>
            <button class="staff-apply"
              data-actor="${token.id}"
              data-target="${targetToken.document.id}"
              data-hpcost="${this.system.case == "self" ? healing * -1 : this.system.cost}"
              data-expgain="${expGain}"
              data-healing="${healing}"
            >
      Confirm
    </button>
          `
        }


      } else if (this.system.hittype === 2) {

        if (this.system.case === "ortile") {
          const targetTerrain = await this._askTarget()
          if (targetTerrain) {
            chatContent = `
          <p>${actor.name} used their ${this.name}!</p>
          ${this.system.rng.max == null ? "<p>" + this.system.rng.min + " range.</p>" : "<p>" + this.system.rng.min + "~" + this.system.rng.max + " range.</p>"}
          <p>${actor.name} spends ${this.system.cost} HP and gains ${this.system.exp} Exp!</p>
          <p>${this.system.effect2}</p>
          <button class="staff-apply"
              data-actor="${token.id}"
              data-hpcost="${this.system.cost}"
              data-expgain="${expGain}"
            >
      Confirm
    </button>
        `
            ChatMessage.create({
              speaker: ChatMessage.getSpeaker({ actor }),
              content: chatContent
            });
            return;
          }
        }

        if (this.system.case === "orally") {
          const targetToken = await this._selectAnyTarget();
          if (!targetToken) return;

          const target = targetToken.actor;

          const combatBonus = target.prototypeToken.disposition === this.actor.prototypeToken.disposition ? 0 : this.system.hit == 200 ? 0 : await this._askCombatBonus();
          if (combatBonus === false) return;
          const damage = 0;

          const hit = (actor.system.skill + actor.system.magic) + (this.system.hit) + (combatBonus * 10);
          const hitChance = this.system.hit == 200 ? 100 : target.prototypeToken.disposition === this.actor.prototypeToken.disposition ? 100 : this._calculateStaffHitChance(hit, target.system.staffResistance);
          const confirmed = await this._confirmStaffAttack(actor, target, this, hitChance, damage, combatBonus);
          if (!confirmed) return;

          let hitRoll = await new Roll(`1d100`).evaluate();
          const hitResult = hitRoll.total + hit >= (100 + target.system.staffResistance);

          chatContent = hitResult ? `
            <p>${actor.name} used their ${this.name} on ${target.name}! (${combatBonus} CB)</p>
            <p>${actor.name} spends ${this.system.cost} HP and gains ${expGain} Exp!</p>
            <p>Hit Roll: <b>${hitRoll.total}</b> + ${hit} ${hitResult ? "<b>(HIT)</b> " : "(Miss, <b>" + ((100 + target.system.staffResistance) - hit) + "</b> needed)"}</p>
            <p>${this.system.effect}</p>
            <button class="staff-apply confirm-button"
              data-actor="${token.id}"
              data-target="${targetToken.document.id}"
              data-hpcost="${this.system.cost}"
              data-expgain="${expGain}"
              data-healing=${healing}
            >
      Confirm
  ` : `
            <p>${actor.name} used their ${this.name} on ${target.name}!</p>
            <p>${actor.name} spends ${this.system.cost} HP</p>
            <p>Hit Roll: <b>${hitRoll.total}</b> + ${hit} ${hitResult ? "<b>(HIT)</b>" : "(Miss, <b>" + ((100 + target.system.staffResistance) - hit) + "</b> needed)"}</p>
            <button class="staff-apply"
              data-actor="${token.id}"
              data-target="${targetToken.document.id}"
              data-hpcost="${this.system.cost}"
              data-expgain="${1}"
              data-healing="${0}"
            >
      Confirm
    </button>
    `
          ChatMessage.create({
            speaker: ChatMessage.getSpeaker({ actor }),
            content: chatContent
          });
          return;
        }

        if (this.system.target == "All Enemies") {

          const targetTokens = await this._selectAllTarget();
          if (!targetTokens) return;

          const targetIds = targetTokens.map(t => t.id);
          const targets = JSON.stringify(targetIds);

          chatContent = `
            <p>${actor.name} used their ${this.name}!</p>
            <p>${actor.name} spends ${this.system.cost} HP and gains ${expGain} Exp!</p>
            <p>${this.system.effect}</p>
            <button class="staff-multiapply"
              data-actor="${token.id}"
              data-hpcost="${this.system.cost}"
              data-expgain="${expGain}"
            >
              Confirm
            </button>
          `
        } else {

          const targetToken = await this._selectTarget();
          if (!targetToken) return;

          const target = targetToken.actor;
          const damage = Math.max(this.system.baseheal + (Math.floor(actor.system.magic * this.system.magratio)) - target.system.resistance, 0);

          const mods = this.system.hit == 200 ? 0 : await this._askCombatBonus();
          if (mods === false) return;

          const hit = this.system.case == "specialhit" ? (actor.system.magic * 3) : (actor.system.skill + actor.system.magic) + (this.system.hit) + (mods[0] * 10);
          const hitChance = this.system.case == "specialhit" ? Math.round(((101 - ((actor.system.magic * 3) - target.system.speed)) / 100) * 100) : this._calculateStaffHitChance(hit, target.system.staffResistance);
          const confirmed = await this._confirmStaffAttack(actor, target, this, hitChance, damage, mods[0]);
          if (!confirmed) return;

          let hitRoll = await new Roll(`1d100`).evaluate();
          const hitResult = hitRoll.total + hit >= (100 + target.system.staffResistance) || hitRoll.total > 100;

          chatContent = hitResult ? `
            <p>${actor.name} used their ${this.name} on ${target.name}! ${damage !== 0 ? ("(" + damage + " damage.)") : ""}. (${mods[0]} CB)</p>
            <p>${actor.name} spends ${this.system.cost} HP and gains ${expGain} Exp!</p>
            <p>Hit Roll: <b>${hitRoll.total}</b> + ${hit} ${hitResult ? "<b>(HIT)</b> " : "(Miss, <b>" + ((100 + target.system.staffResistance) - hit) + "</b> needed)"}</p>
            <p>${this.system.effect}</p>
            <button class="staff-apply confirm-button"
              data-actor="${token.id}"
              data-target="${targetToken.document.id}"
              data-hpcost="${this.system.cost}"
              data-expgain="${expGain}"
              data-healing=${(damage * -1)}
            >
      Confirm
    </button>
  ` : `
            <p>${actor.name} used their ${this.name} on ${target.name}! ${damage !== 0 ? ("(" + damage + " damage.)") : ""}</p>
            <p>${actor.name} spends ${this.system.cost} HP</p>
            <p>Hit Roll: <b>${hitRoll.total}</b> ${hitResult ? "<b>(HIT)</b>" : "(Miss, <b>" + ((100 + target.system.staffResistance) - hit) + "</b> needed)"}</p>
            <button class="staff-apply"
              data-actor="${token.id}"
              data-target="${targetToken.document.id}"
              data-hpcost="${this.system.cost}"
              data-expgain="${1}"
              data-healing="${0}"
            >
      Confirm
    </button>
    `
        }
      } else {
        ui.notifications.warn("Invalid Hit Type!");
      }
      ChatMessage.create({
        speaker: ChatMessage.getSpeaker({ actor }),
        content: chatContent
      });
    } else {
      ui.notifications.warn("Not a weapon or staff!");
    }
  }

  _calculateHitChance(hit, evasion) {

    let toHit = evasion - hit;

    const successResults = 101 - toHit;
    return Math.round((successResults / 100) * 100);
  }

  _calculateCritChance(crit, critAvoid) {

    let toCrit = critAvoid - crit;

    const successResults = 101 - toCrit;
    return Math.round((successResults / 100) * 100);
  }

  _calculateStaffHitChance(hit, evasion) {

    let toHit = 100 + evasion - hit;

    const successResults = 101 - toHit;
    return Math.round((successResults / 100) * 100);
  }


  async _askTarget() {
    return new Promise(resolve => {
      new Dialog({
        title: `Choose Target (Unit or Terrain)`,
        content: `<p>Target Unit or Terrain?</b></p>`,
        buttons: {
          unit: {
            label: "Unit",
            callback: () => resolve(false)
          },
          terrain: {
            label: "Terrain",
            callback: () => resolve(true)
          }
        }
      }).render(true);
    })
  }

  async _selectAnyTarget() {

    const attackerToken = this.actor.getActiveTokens()[0];

    if (!attackerToken) {
      ui.notifications.warn("Actor must have an active token.");
      return null;
    }

    const minRange = this.system.rng?.min ?? 0;
    const maxRange = this.system.rng?.max ?? Infinity;

    ui.notifications.info("Select a target.");

    const targetToken = await new Promise(resolve => {

      const clickHandler = (event) => {

        const { x, y } = event.data.getLocalPosition(canvas.tokens);

        const clicked = [...canvas.tokens.placeables]
          .reverse()
          .find(t => {
            const { x: tx, y: ty } = t;
            return x >= tx && x <= tx + t.w &&
              y >= ty && y <= ty + t.h;
          });
        if (!clicked) return;
        if (clicked.id === attackerToken.id) return;

        canvas.stage.off('mousedown', clickHandler);
        resolve(clicked);
      };

      canvas.stage.on('mousedown', clickHandler);
    });

    if (!targetToken.actor || !targetToken.visible) {
      ui.notifications.warn("Invalid target.");
      return
    };
    if (targetToken.id === attackerToken.id) {
      ui.notifications.warn("You can't target yourself.");
      return
    }

    const distance = canvas.grid.measurePath([attackerToken.center, targetToken.center]);

    if (distance < minRange || distance > maxRange) {
      ui.notifications.warn("Target is out of range.");
      return
    };
    return targetToken;
  };

  async _selectTarget() {

    const attackerToken = this.actor.getActiveTokens()[0];

    if (!attackerToken) {
      ui.notifications.warn("Actor must have an active token.");
      return null;
    }

    const minRange = this.system.rng?.min ?? 0;
    const maxRange = this.system.rng?.max ?? Infinity;

    ui.notifications.info("Select a target.");

    const targetToken = await new Promise(resolve => {

      const clickHandler = (event) => {

        const { x, y } = event.data.getLocalPosition(canvas.tokens);

        const clicked = [...canvas.tokens.placeables]
          .reverse()
          .find(t => {
            const { x: tx, y: ty } = t;
            return x >= tx && x <= tx + t.w &&
              y >= ty && y <= ty + t.h;
          });

        if (!clicked) return;
        if (clicked.id === attackerToken.id) return;

        canvas.stage.off('mousedown', clickHandler);
        resolve(clicked);
      };

      canvas.stage.on('mousedown', clickHandler);
    });

    if (!targetToken.actor || !targetToken.visible) {
      ui.notifications.warn("Invalid target.");
      return
    };

    return targetToken;
  };

  async _selectAllyTarget() {

    const attackerToken = this.actor.getActiveTokens()[0];

    if (!attackerToken) {
      ui.notifications.warn("Actor must have an active token.");
      return null;
    }

    const minRange = this.system.rng?.min ?? 0;
    const maxRange = this.system.rng?.max ?? Infinity;

    ui.notifications.info("Select a target.");

    const targetToken = await new Promise(resolve => {

      const clickHandler = (event) => {

        const { x, y } = event.data.getLocalPosition(canvas.tokens);

        const clicked = [...canvas.tokens.placeables]
          .reverse()
          .find(t => {
            const { x: tx, y: ty } = t;
            return x >= tx && x <= tx + t.w &&
              y >= ty && y <= ty + t.h;
          });

        if (!clicked) return;
        if (clicked.id === attackerToken.id) return;

        canvas.stage.off('mousedown', clickHandler);
        resolve(clicked);
      };

      canvas.stage.on('mousedown', clickHandler);
    });

    if (!targetToken.actor || !targetToken.visible) {
      ui.notifications.warn("Invalid target.");
      return
    };

    return targetToken;
  };

  async _selectAllTarget() {

    const attackerToken = this.actor.getActiveTokens()[0];

    if (!attackerToken) {
      ui.notifications.warn("Actor must have an active token.");
      return null;
    }

    const minRange = this.system.rng?.min ?? 0;
    const maxRange = this.system.rng?.max ?? Infinity;

    // Collect tokens within range
    const tokens = canvas.tokens.placeables.filter(t => {

      if (!t.actor || !t.visible) return false;
      if (t.id === attackerToken.id) return false;
      if (t.document.disposition === this.actor.prototypeToken.disposition) return false;

      const distance = canvas.grid.measurePath(attackerToken, t);

      return distance >= minRange && distance <= maxRange;
    });

    if (!tokens.length) {
      ui.notifications.warn("No targets in range.");
      return null;
    }

    return tokens;
  }


  async _selectAllAllyTarget() {

    const attackerToken = this.actor.getActiveTokens()[0];

    if (!attackerToken) {
      ui.notifications.warn("Actor must have an active token.");
      return null;
    }

    const minRange = this.system.rng?.min ?? 0;
    const maxRange = this.system.rng?.max ?? Infinity;

    // Collect tokens within range
    const tokens = canvas.tokens.placeables.filter(t => {

      if (!t.actor || !t.visible) return false;
      if (t.id === attackerToken.id) return false;
      if (t.document.disposition !== this.actor.prototypeToken.disposition || t.document.disposition == 0) return false;

      const distance = canvas.grid.measurePath(attackerToken, t);

      return distance >= minRange && distance <= maxRange;
    });

    if (!tokens.length) {
      ui.notifications.warn("No targets in range.");
      return null;
    }

    return tokens;
  }

  async _confirmAttack(actor, target, weapon, hitChance, critChance, damage, combatBonus, critMod) {

    return new Promise(resolve => {

      ChatMessage.create({
        content: `
                <p><b>Attack Information: ${actor.name}</b></p>
                <p>Target: <b>${target.name}</b> with <b>${weapon.name}</b> (${combatBonus} CB)</p>
                <p>Chance to Hit: <b>${hitChance}%</b> for <b>${damage}</b> damage.</p>
                <p>Chance to Crit: <b>${critChance}%</b> for <b>${damage * critMod}</b> damage.</p>
                <p>${actor.name}'s Speed: <b>${actor.system.speed}</b> | ${target.name}'s Speed: <b>${target.system.speed}</b></p>
                `,
      })

      new Dialog({
        title: "Confirm Attack",
        content: `
        <p>Target: <b>${target.name}</b> (${combatBonus} CB)</p>
        <p>Chance to Hit: <b>${hitChance}%</b> for <b>${damage}</b> damage.</p>
        <p>Chance to Crit: <b>${critChance}%</b> for <b>${damage * critMod}</b> damage.</p>
        <p>${actor.name}'s Speed: <b>${actor.system.speed}</b> | ${target.name}'s Speed: <b>${target.system.speed}</b></p>
      `,
        buttons: {
          attack: {
            label: "Attack",
            callback: () => resolve(true)
          },
          cancel: {
            label: "Cancel",
            callback: () => resolve(false)
          }
        },
        default: "attack"
      }).render(true);

    });
  }

  async _confirmStaffAttack(actor, target, weapon, hitChance, damage, combatBonus) {

    return new Promise(resolve => {

      ChatMessage.create({
        content: `
                <p><b>Attack Information: ${actor.name}</b> (${combatBonus} CB)</p>
                <p>Target: <b>${target.name}</b> with <b>${weapon.name}</b> (${combatBonus} CB)</p>
                <p>Chance to Hit: <b>${hitChance}%</b> for <b>${damage}</b> damage.</p>
                `,
      })

      new Dialog({
        title: "Confirm Staff Attack",
        content: `
        <p>Target: <b>${target.name}</b> (${combatBonus} CB)</p>
        <p>Chance to Hit: <b>${hitChance}%</b> ${weapon.system.hit == 200 ? "" : "for <b>" + damage + "</b> damage.</p>"}
      `,
        buttons: {
          attack: {
            label: "Attack",
            callback: () => resolve(true)
          },
          cancel: {
            label: "Cancel",
            callback: () => resolve(false)
          }
        },
        default: "attack"
      }).render(true);

    });
  }

  async _askCombatBonus() {
    return new Promise(resolve => {
      new Dialog({
        title: "Enter Combat Bonus",
        content: `
        <form>
          <div class="form-group">
            <label>Combat Bonus:</label>
            <input id="bonus" name="bonus" type="number" value="0"/>
            <br/>
            <label>Crit Mod:</label>
            <input id="critmod" name="critmod" type="number" value="0"/>
          </div>
        </form>
      `,
        buttons: {
          ok: {
            label: "OK",
            callback: html => {
              const combatbonus = parseInt(html.find("#bonus").val(), 10) || 0;
              const critbonus = parseInt(html.find("#critmod").val(), 10) || 0;
              const mods = [combatbonus, critbonus];
              resolve(mods);
            }
          },
          cancel: {
            label: "Cancel",
            callback: () => resolve(false)
          }
        },
        default: "ok"
      }).render(true);
    });
  }

  async followUp(targetToken, data) {

    const target = targetToken?.actor;


    let hitRoll = await new Roll(`1d100`).evaluate();
    let critRoll = await new Roll(`1d100`).evaluate();

    const hitResult = hitRoll.total + parseInt(data.hit) >= parseInt(data.evasion);
    const critResult = critRoll.total + parseInt(data.crit) >= parseInt(data.critavoid);

    const chatContent = `
    <p>${data.actor} attacks ${target.name} with ${data.weapon}. (${data.combatbonus} CB)</p>
    <p>Hit Roll: <b>${hitRoll.total}</b> + ${data.hit} ${hitResult ? "<b>(HIT)</b> " + data.damage + " damage!" : "(Miss, <b>" + (data.evasion - data.hit) + "</b> needed)"}</p>
    <p>Crit Roll: <b>${critRoll.total}</b> + ${data.crit} ${critResult ? "<b>(CRIT!)</b> " + data.damagecrit + " damage!" : "(No Crit, <b>" + (data.critavoid - data.crit) + "</b> needed)"} </p>
    <button class="damage-apply confirm-button"
              data-target="${targetToken.document.id}"
              data-damage="${hitResult ? (critResult ? data.damageCrit : data.damage) : 0}"
            >
      Confirm
    </button>
  `;

    Hooks.off("renderChatMessage", window.staffHook);

    window.damageHook = Hooks.on("renderChatMessage", (message, html) => {

      html.find(".damage-apply").click(async (ev) => {

        const btn = ev.currentTarget;

        const targetToken = canvas.tokens.get(btn.dataset.target);
        const target = targetToken?.actor;
        if (!target) return;

        await this.applyDamage(target, btn.dataset);

        btn.disabled = true;
      });
    });

    ChatMessage.create({
      content: chatContent
    });
  }

  async applyDamage(target, data) {

    await target.update({
      "system.hp.value": target.system.hp.value - Number(data.damage)
    })

    // const soundEffect = await new Roll(`1d100`).evaluate();
    // if (soundEffect.total > 99 && target.system.hp.value === 0) {
    //   if (!target.system.tags[6]) {
    //     AudioHelper.play({ src: "systems/fediy/assets/sounds/death.mp3", volume: 0.2, autoplay: true, loop: false }, true);
    //   } else {
    //     AudioHelper.play({ src: "systems/fediy/assets/sounds/death2.wav", volume: 0.2, autoplay: true, loop: false }, true);
    //   }
    // }
  }

  async applyStaff(actor, target, data) {

    if (target) {
      await target.update({
        "system.hp.value": Math.min(target.system.hp.value + (data.healing ? Number(data.healing) : 0), target.system.hp.max)
      })
    }
    await actor.update({
      "system.hp.value": actor.system.hp.value - Number(data.hpcost),
      "system.exp.value": actor.system.exp.value + Number(data.expgain)
    })
  }

  async applyMultiStaff(actor, targetTokens, data) {


    targetTokens.forEach(targetToken => {
      const target = targetToken.actor;
      target.update({
        "system.hp.value": Math.min(target.system.hp.value + (data.healing ? Number(data.healing) : 0), target.system.hp.max)
      })
    })
    await actor.update({
      "system.hp.value": actor.system.hp.value - Number(data.hpcost),
      "system.exp.value": actor.system.exp.value + Number(data.expgain)
    })
  }
}