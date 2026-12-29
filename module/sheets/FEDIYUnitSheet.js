const { api, sheets } = foundry.applications;

export default class FEDIYUnitSheet extends api.HandlebarsApplicationMixin(sheets.ActorSheetV2) {
    constructor(options = {}) {
        super(options);
    }

    static DEFAULT_OPTIONS = {
        ...super.DEFAULT_OPTIONS,
        classes: ["fediy", "sheet", "unit"],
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
            template: "systems/fediy-compendium/templates/sheets/unit-sheet.html",
        },
    };

    async _prepareContext(options) {
        const context = await super._prepareContext(options);

        context.system = this.actor.system;

        context.items = {
            weapons: this.actor.items.filter(i => i.type === "weapon"),
            equipment: this.actor.items.filter(i => i.type === "equipment"),
            consumables: this.actor.items.filter(i => i.type === "consumable"),
            staves: this.actor.items.filter(i => i.type === "staff"),
            abilities: this.actor.items.filter(i => i.type === "ability"),
        };


        context.system.typeLabels = [
            game.i18n.localize("fediy.unit.armored"),
            game.i18n.localize("fediy.unit.beast"),
            game.i18n.localize("fediy.unit.flier"),
            game.i18n.localize("fediy.unit.dragon"),
            game.i18n.localize("fediy.unit.magical"),
            game.i18n.localize("fediy.unit.feral"),
            game.i18n.localize("fediy.unit.monster"),
        ];


        return context;
    }

    async _onRender(context, options) {
        await super._onRender(context, options);

        if (!this.isEditable) return;

        const root = this.element instanceof HTMLElement
            ? this.element
            : this.element[0];

        root.querySelectorAll(".item-name").forEach(el => {
            el.addEventListener("click", this._onItemOpen.bind(this));
        });

        root.querySelectorAll(".item-delete").forEach(el => {
            el.addEventListener("click", this._onItemDelete.bind(this));
        });

    }

    _onItemOpen(event) {
        event.preventDefault();

        const itemElement = event.currentTarget.closest("[data-item-id]");
        const itemId = itemElement?.dataset.itemId;

        if (!itemId) return;

        const item = this.actor.items.get(itemId);
        if (!item) return;

        item.sheet.render(true);
    }


    async _onItemDelete(event) {
        event.preventDefault();

        const itemElement = event.currentTarget.closest("[data-item-id]");
        const itemId = itemElement?.dataset.itemId;

        const item = this.actor.items.get(itemId);
        if (!itemId) return;

        const confirmed = await foundry.applications.api.DialogV2.confirm({
            window: {
                title: "Delete Item"
            },
            content: `
            <p>Are you sure you want to delete <strong>${item.name}</strong>?</p>
        `,
            yes: {
                label: "Delete",
                icon: "fa-solid fa-trash"
            },
            no: {
                label: "Cancel",
                icon: "fa-solid fa-xmark"
            }
        });

        if (!confirmed) return;

        await this.actor.deleteEmbeddedDocuments("Item", [itemId]);
    }



    static async #onSubmitDraft(event, form, formData) {
        const expandedData = foundry.utils.expandObject(formData.object);
        await this.document.update(expandedData);
    }
}