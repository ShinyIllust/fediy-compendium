const { api, sheets } = foundry.applications;

export default class FEDIYAbilitySheet extends api.HandlebarsApplicationMixin(sheets.ItemSheetV2) {
    constructor(options = {}) {
        super(options);
    }

    static DEFAULT_OPTIONS = {
        ...super.DEFAULT_OPTIONS,
        classes: ["fediy", "sheet", "ability"],
        width: 600,
        height: 400,
        window: {
            ...super.DEFAULT_OPTIONS.window,
            resizable: true
        },
        editable: true,
        tag: "form",
        form: {
            handler: this.#onSubmitDraft,
            submitOnChange: true,
            closeOnSubmit: false,
        },
        actions: {
            recharge: FEDIYAbilitySheet.recharge
        }
    };

    static PARTS = {
        sheet: {
            template: "systems/fediy-compendium/templates/sheets/ability-sheet.html",
        },
    };

    async _prepareContext(options) {
        const context = await super._prepareContext(options);
        context.item = this.item;
        context.system = this.item.system;
        return context;
    }


    static async #onSubmitDraft(event, form, formData) {
        const expandedData = foundry.utils.expandObject(formData.object);
        await this.document.update(expandedData);
    }

    static async recharge(button) {
        const ability = this.document;

        if (!ability.parent) {
            ui.notifications.warn("<img src='systems/fediy-compendium/assets/nosire.png'/><p>This ability is not attached to a unit, so it cannot be recharged.</p>");
            return;
        }

        const unit = ability.parent;
        let roll = 0;
        if (ability.system.recharge == 2) {
            roll = new Roll(`d100 + ${ability.system.sp} + ${unit.system.luck} / ${ability.system.rechargemod}`);
        } else {
            roll = new Roll(`d100 + ${ability.system.rechargevalue} + ${unit.system.luck} * ${ability.system.rechargemod}`);
        }
        await roll.evaluate();
        if (roll.total >= 100) {
            await ability.update({ "system.ready": true });
            await ChatMessage.create({
                content: `${ability.name} has been recharged for ${unit.name}!<br/> (Roll: ${roll.result} = ${roll.total})`,
                speaker: { alias: unit.name }
            });
        } else {
            await ChatMessage.create({
                content: `${ability.name} failed to recharge for ${unit.name}.<br/> (Roll: ${roll.result} = ${roll.total})`,
                speaker: { alias: unit.name }
            });
        }
    }
}