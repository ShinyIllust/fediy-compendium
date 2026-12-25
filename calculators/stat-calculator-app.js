import { calculate, exportResult } from "./stat-calculator.js";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

export default class CalculatorApp extends HandlebarsApplicationMixin(ApplicationV2) {
    static DEFAULT_OPTIONS = {
        id: "generic-builder",

        tag: "form",

        window: {
            title: "Generic Builder",
            icon: "fa-solid fa-user-plus",
            resizable: true
        },

        position: {
            width: 700,
            height: 750
        }
    };

    static PARTS = {
        main: {
            template: "systems/fediy-compendium/calculators/stat-calculator.html"
        }
    };

    constructor(options = {}) {
        super(options);

        this.formData = {
            name: "Generic",
            level: 1,
            class: "Archer",
            color: "Red",
            sprite: "systems/fediy-compendium/assets/generics/Red/Archer.png",
            bonus: {
                hp: 0,
                strength: 0,
                magic: 0,
                skill: 0,
                speed: 0,
                luck: 0,
                defense: 0,
                resistance: 0,
                movement: 0,
            },
        };
    }
    get stats() {
        return calculate(this.formData);
    }
    async _prepareContext() {
        const classes = Object.entries(CONFIG.fediy.classes).map(([id, cls]) => {
            return {
                id,
                name: id,
                selected: id === this.formData.class
            };
        });

        console.log(this.stats)

        return {
            formData: this.formData,
            stats: this.stats,
            classes,
            classImage: "systems/fediy-compendium/assets/generics/" + this.formData.color + "/Generic" + this.stats.id + ".png"
        };
    }
    async _onRender(context, options) {
        await super._onRender(context, options);

        const html = this.element;

        html.querySelectorAll("input, select").forEach(element => {
            element.addEventListener("change", this.#onInput.bind(this));
        });

        html.querySelector("[data-action='export']")
            ?.addEventListener("click", this.#onExport.bind(this));
    }

    async #onInput(event) {

        const element = event.currentTarget;

        const path = element.name;
        let value = element.value;

        if (element.type === "number") {
            value = Number(value);
        }

        foundry.utils.setProperty(this.formData, path, value);

        this.render();
    }

    async #onExport() {

        const actorData = exportResult(this.formData);
        console.log(actorData)

        const actor = await Actor.create(actorData);

        await actor.update({
            "prototypeToken.actorLink": false,
            "prototypeToken.displayName": 30,
            "prototypeToken.disposition": -1,
            "prototypeToken.texture.src": "systems/fediy-compendium/assets/generics/" + actorData.system.color +  "/Generic" + this.stats.id + ".png",
            "img": "systems/fediy-compendium/assets/generics/" + actorData.system.color +  "/Generic" + this.stats.id + ".png"
        })

        actor.sheet.render(true);

        this.close();
    }
}