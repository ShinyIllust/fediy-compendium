const {
    HTMLField, SchemaField, NumberField, StringField, BooleanField
} = foundry.data.fields;

export default class AbilityData extends foundry.abstract.TypeDataModel {
    static defineSchema() {
        return {
            type: new StringField({ required: true, initial: ""}),
            subtype: new StringField({ required: false, initial: ""}),
            weight: new NumberField({ required: true, initial: 0 }),
            recharge: new NumberField({ required: true, initial: 0 }),
            rechargevalue: new NumberField({ required: false, initial: 0 }),
            rechargemod: new NumberField({ required: false, initial: 0 }),
            effect: new HTMLField({ required: true, initial: "" }),
            trigger: new HTMLField({ required: false, initial: "" }),
            ready:  new BooleanField({ required: false, initial: true }),
            sp: new NumberField({ required: false, initial: 0 }),
        };
    }
}