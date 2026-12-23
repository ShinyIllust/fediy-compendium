const { api, sheets } = foundry.applications;

export default class FEDIYConsumableSheet extends api.HandlebarsApplicationMixin(sheets.ItemSheetV2) {
    constructor(options = {}) {
        super(options);
    }

    static DEFAULT_OPTIONS = {
        ...super.DEFAULT_OPTIONS,
        classes: ["fediy", "sheet", "consumable"],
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
    };
    static PARTS = {
        sheet: {
            template: "systems/fediy-compendium/templates/sheets/consumable-sheet.html",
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
}