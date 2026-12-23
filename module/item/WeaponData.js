const {
    HTMLField, SchemaField, NumberField, StringField, ArrayField
} = foundry.data.fields;

export default class WeaponData extends foundry.abstract.TypeDataModel {
    static defineSchema() {
        return {
            type: new StringField({ required: true, initial: "" }),
            stat: new NumberField({ required: true, integer: true, min: -3, max: 3, initial: 1 }),
            damage: new NumberField({ required: true, min: 0, max: 2, initial: 0 }),
            might: new NumberField({ required: true, initial: 0 }),
            hit: new NumberField({ required: true, initial: 0 }),
            crit: new NumberField({ required: true, initial: 0 }),
            critmod: new NumberField({ required: true, initial: 1}),
            rng: new SchemaField({
                value: new NumberField({ required: true, integer: true, min: 1, initial: 1 }),
                min: new NumberField({ required: true, integer: true, min: 1, max: 10, initial: 1 }),
                max: new NumberField({ required: true, integer: true, min: 1, max: 10, initial: 1 })
            }),
            worth: new NumberField({ required: true, initial: 0 }),
            rank: new NumberField({ required: true, initial: 0 }),
            effect: new HTMLField({ required: false, initial: "" }),
            effective: new ArrayField(new NumberField({
                integer: true,
                min: 1, max: 5,
                initial: 1
            }),
                {
                    required: true,
                    min: 8,
                    initial: [1, 1, 1, 1, 1, 1, 1, 1]
                })
        };
    }
}