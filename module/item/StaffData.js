const {
    HTMLField, SchemaField, NumberField, StringField, BooleanField
} = foundry.data.fields;

export default class StaffData extends foundry.abstract.TypeDataModel {
    static defineSchema() {
        return {
            type: new StringField({ required: true, initial: ""}),
            hit: new NumberField({ required: true, initial: 0 }),
            hittype: new NumberField({ required: true, initial: 0}),
            rng: new SchemaField({
                value: new NumberField({ required: true, integer: true, initial: 1 }),
                min: new NumberField({ required: true, integer: true, initial: 1 }),
                max: new NumberField({ required: true, integer: true, initial: 1 })
            }),
            worth: new NumberField({ required: true, initial: 0 }),
            rank: new NumberField({ required: true, initial: 0 }),
            effect: new StringField({ required: false, initial: "" }),
            pc: new NumberField({ required: false, initial: 0 }),
            cost: new NumberField({ required: true, initial: 0 }),
            exp: new NumberField({ required: true, initial: 0 }),
            baseheal: new NumberField({ required: false, initial: 0}),
            magratio: new NumberField({ required: false, initial: 0}),
            case: new StringField({ required: false, initial: ""}),
            target: new StringField({ required: false, initial: ""}),
        };
    }
}